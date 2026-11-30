import test from 'node:test';
import assert from 'node:assert/strict';
import {createTimingGauge,timingGaugeState} from '../src/timing-gauge.js';

// The component needs only DOM writes; no browser, layout, clock or WebGL is
// required to exercise the real update/visibility/accessibility behavior.
function container(){
  const document={createElement(){
    const element={ownerDocument:document,children:[],style:{},dataset:{},attributes:new Map(),textContent:'',hidden:false,
      append(child){this.children.push(child);child.parent=this;},
      remove(){this.parent.children.splice(this.parent.children.indexOf(this),1);},
      setAttribute(key,value){this.attributes.set(key,String(value));},getAttribute(key){return this.attributes.get(key)??null;}};
    const classes=new Set();element.classList={add:value=>classes.add(value),remove:value=>classes.delete(value)};
    return element;
  }};
  return document.createElement();
}

test('release windows and cursor stay finite without changing the gameplay input',()=>{
  const source=Object.freeze({visible:true,cursor:Infinity,good:Object.freeze([.8,-.1]),perfect:Object.freeze([.95,.9])});
  const state=timingGaugeState(source);
  assert.equal(state.cursor,0);assert.deepEqual(state.good,[0,.8]);assert.deepEqual(state.perfect,[.8,.8]);
  assert.deepEqual(source.good,[.8,-.1]);
});

test('only swing visibility shows the meter while brief release feedback can remain after launch',()=>{
  const host=container(),gauge=createTimingGauge({container:host}),[meter,feedback]=host.children;
  assert(host.hidden&&meter.hidden&&feedback.hidden);
  gauge.update({visible:true,cursor:.55,good:[.4,.7],perfect:[.5,.6],grade:'perfect'});
  assert(!host.hidden&&!meter.hidden&&feedback.hidden);
  assert.equal(meter.getAttribute('aria-valuenow'),'55');
  assert.equal(meter.getAttribute('aria-valuetext'),'Release now — green window.');
  assert.match(meter.children[2].style.transform,/^translateX\([\d.]+%\)$/);
  assert(Math.abs(parseFloat(meter.children[2].style.transform.slice(11)) - 55)<1e-10);
  gauge.update({visible:false,feedback:'early'});
  assert(!host.hidden&&meter.hidden&&!feedback.hidden);assert.equal(feedback.textContent,'EARLY');
  assert.equal(feedback.getAttribute('role'),'status');assert.match(feedback.getAttribute('aria-label'),/Too early/);
  gauge.update({visible:false,feedback:null});assert(host.hidden&&meter.hidden&&feedback.hidden);
  gauge.destroy();assert.equal(host.children.length,0);
});

test('charge cannot move the release marker or its green window',()=>{
  const host=container(),gauge=createTimingGauge({container:host});
  const state={visible:true,cursor:.3,good:[.4,.7],perfect:[.5,.6],direction:-1,suitable:false};
  gauge.update({...state,charge:0});const transforms=host.children[0].children.map(node=>node.style.transform);
  gauge.update({...state,charge:1});assert.deepEqual(host.children[0].children.map(node=>node.style.transform),transforms);
  assert.equal(host.dataset.direction,'backward');assert.equal(host.dataset.suitable,'false');
  assert(!transforms.some(value=>/NaN|Infinity/.test(value)));
});

test('a separate hollow pre-charge cue never replaces the actual release marker and disappears while held',()=>{
 const host=container(),gauge=createTimingGauge({container:host}),track=host.children[0];
 gauge.update({visible:true,cursor:.1,grade:'early',good:[.124,.416],prediction:{cursor:.28,grade:'perfect'}});
 assert.equal(track.children[2].style.transform,'translateX(10%)');
 assert.equal(track.children[3].hidden,false);assert(Math.abs(parseFloat(track.children[3].style.transform.slice(11))-28)<1e-10);
 assert.equal(host.dataset.chargeReady,'true');assert.match(track.getAttribute('aria-valuetext'),/Hold now/);
 gauge.update({visible:true,cursor:.28,grade:'perfect',charging:true,prediction:{cursor:.6,grade:'late'}});
 assert.equal(track.children[3].hidden,true);assert.equal(host.dataset.chargeReady,'false');
 assert.equal(track.getAttribute('aria-valuetext'),'Release now — green window.');
 gauge.destroy();
});
