import test from 'node:test';
import assert from 'node:assert/strict';
import {createPrimaryInput} from '../src/primary-input.js';

function setup(){
 const events=[],captured=[],released=[];let active=true;
 const target={setPointerCapture:id=>captured.push(id),releasePointerCapture:id=>released.push(id)};
 const input=createPrimaryInput({enabled:()=>active,onDown:source=>events.push(['down',source]),onUp:source=>events.push(['up',source]),onCancel:(source,reason)=>events.push(['cancel',source,reason])});
 const pointer=(pointerId=7,extra={})=>({pointerId,pointerType:'touch',button:0,currentTarget:target,preventDefault(){this.prevented=true;},...extra});
 const key=(code='Space',extra={})=>({code,repeat:false,preventDefault(){this.prevented=true;},...extra});
 return{input,events,captured,released,pointer,key,disable:()=>{active=false;}};
}

test('a real owned touch releases exactly once, including capture loss following pointerup',()=>{
 const f=setup(),e=f.pointer();assert(f.input.pointerDown(e));assert(e.prevented);assert.deepEqual(f.captured,[7]);
 assert(f.input.pointerUp(e));assert.equal(f.input.lostPointerCapture(e),false);assert.equal(f.input.pointerUp(e),false);
 assert.deepEqual(f.events,[['down','pointer'],['up','pointer']]);assert.deepEqual(f.released,[7]);
});

test('browser cancellation and unexpected lost capture cancel charge without launching',()=>{
 for(const method of ['pointerCancel','lostPointerCapture']){
  const f=setup(),e=f.pointer();f.input.pointerDown(e);assert(f.input[method](e));assert.equal(f.input.pointerUp(e),false);
  assert.equal(f.events.filter(([kind])=>kind==='up').length,0);assert.deepEqual(f.events,[['down','pointer'],['cancel','pointer',method==='pointerCancel'?'pointercancel':'lostpointercapture']]);
  assert.equal(f.input.snapshot().pointerId,null);
 }
});

test('second fingers and unrelated releases cannot steal the primary jump gesture',()=>{
 const f=setup();f.input.pointerDown(f.pointer(1));assert.equal(f.input.pointerDown(f.pointer(2)),false);
 assert.equal(f.input.pointerUp(f.pointer(2)),false);assert.equal(f.input.pointerCancel(f.pointer(2)),false);
 assert.equal(f.input.snapshot().pointerId,1);f.input.pointerUp(f.pointer(1));assert.deepEqual(f.events,[['down','pointer'],['up','pointer']]);
});

test('disabled play and right mouse buttons never capture or begin a charge',()=>{
 const f=setup();assert.equal(f.input.pointerDown(f.pointer(1,{pointerType:'mouse',button:2})),false);f.disable();assert.equal(f.input.pointerDown(f.pointer()),false);assert.equal(f.input.keyDown(f.key()),false);assert.equal(f.input.activate({detail:0}),false);assert.deepEqual(f.events,[]);assert.deepEqual(f.captured,[]);
});

test('a genuine release outside the jump button still ends its owned capture',()=>{
 const f=setup();f.input.pointerDown(f.pointer());f.input.pointerUp(f.pointer(7,{currentTarget:{}}));assert.deepEqual(f.events,[['down','pointer'],['up','pointer']]);
});

test('keyboard repeats and duplicated bubbling do not add press/release pairs',()=>{
 const f=setup(),e=f.key();f.input.keyDown(e);assert(f.input.keyDown(f.key('Space',{repeat:true})));assert(f.input.keyDown(f.key()));f.input.keyUp(f.key());assert.equal(f.input.keyUp(f.key()),false);assert.deepEqual(f.events,[['down','space'],['up','space']]);
 const g=setup();assert.equal(g.input.keyDown(g.key('Space',{repeat:true})),false);assert.deepEqual(g.events,[]);
});

test('keyboard release keeps the original owner after focus moves between page and button',()=>{
 const f=setup();f.input.keyDown(f.key('Enter'),{source:'tap-keyboard'});f.input.keyUp(f.key('Enter'));assert.deepEqual(f.events,[['down','tap-keyboard'],['up','tap-keyboard']]);
});

test('Space and Enter have independent ownership, alongside a held touch',()=>{
 const f=setup();f.input.pointerDown(f.pointer());f.input.keyDown(f.key('Space'));f.input.keyDown(f.key('Enter'));f.input.keyUp(f.key('Space'));assert.deepEqual(f.input.snapshot().keys,[{code:'Enter',source:'enter'}]);assert.equal(f.input.snapshot().pointerId,7);f.input.pointerUp(f.pointer());f.input.keyUp(f.key('Enter'));assert.deepEqual(f.events,[['down','pointer'],['down','space'],['down','enter'],['up','space'],['up','pointer'],['up','enter']]);
});

test('two keys routed through one native jump button release only after its last owned key',()=>{
 const f=setup();f.input.keyDown(f.key('Space'),{source:'tap-keyboard'});f.input.keyDown(f.key('Enter'),{source:'tap-keyboard'});f.input.keyUp(f.key('Space'));assert.deepEqual(f.events,[['down','tap-keyboard']]);f.input.keyUp(f.key('Enter'));assert.deepEqual(f.events,[['down','tap-keyboard'],['up','tap-keyboard']]);
});

test('an input disabled during a hold cancels on release instead of launching',()=>{
 for(const kind of ['pointer','key']){
  const f=setup();if(kind==='pointer')f.input.pointerDown(f.pointer());else f.input.keyDown(f.key());f.disable();if(kind==='pointer')f.input.pointerUp(f.pointer());else f.input.keyUp(f.key());assert.equal(f.events.filter(([edge])=>edge==='up').length,0);assert.deepEqual(f.events.at(-1),['cancel',kind==='pointer'?'pointer':'space','disabled']);
 }
});

test('pause/blur cancellation clears every input without synthesizing a launch',()=>{
 const f=setup();f.input.pointerDown(f.pointer());f.input.keyDown(f.key());f.input.cancelAll('blur');f.input.pointerUp(f.pointer());f.input.keyUp(f.key());assert.equal(f.events.filter(([kind])=>kind==='up').length,0);assert.deepEqual(f.events.slice(2),[['cancel','pointer','blur'],['cancel','space','blur']]);assert.deepEqual(f.input.snapshot(),{pointerId:null,keys:[]});
});

test('assistive activation is available, while physical holds suppress duplicate synthetic clicks',()=>{
 const f=setup();assert.equal(f.input.activate({detail:1}),false);f.input.pointerDown(f.pointer());assert.equal(f.input.activate({detail:0}),false);f.input.pointerCancel(f.pointer());assert(f.input.activate({detail:0}));assert.deepEqual(f.events.slice(-2),[['down','assistive'],['up','assistive']]);
 const g=setup();g.input.keyDown(g.key());assert.equal(g.input.activate({detail:0}),false);
});

test('typing/other controls can reject a key without consuming its native event',()=>{
 const f=setup(),e=f.key();assert.equal(f.input.keyDown(e,{accept:false}),false);assert.equal(e.prevented,undefined);assert.deepEqual(f.events,[]);assert.equal(f.input.keyDown(f.key('KeyA')),false);
});

test('capture APIs may fail without losing a valid owned touch release',()=>{
 const f=setup(),e=f.pointer(7,{currentTarget:{setPointerCapture(){throw Error('not supported');},releasePointerCapture(){throw Error('not captured');}}});assert(f.input.pointerDown(e));assert(f.input.pointerUp(e));assert.deepEqual(f.events,[['down','pointer'],['up','pointer']]);
});
