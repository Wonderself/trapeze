import test from 'node:test';
import assert from 'node:assert/strict';
import {createWelcomeBackdrop} from '../src/welcome-environments.js';
const flush=async()=>{for(let i=0;i<6;i++)await Promise.resolve();};
function fixture(){
 const requests=[],listeners={},media={matches:false,addEventListener(type,fn){listeners[type]=fn;}},source={media:'(orientation: portrait)',srcset:'./assets/welcome/coast-portrait.webp'};
 class Image{
  constructor(initial=false){this.attributes=[{name:'src',value:'./assets/welcome/coast-landscape.webp'},{name:'width',value:'1600'},{name:'height',value:'900'},{name:'alt',value:''}];this.complete=initial;this.naturalWidth=initial?1600:0;this._src=initial?'./assets/welcome/coast-landscape.webp':'';this.events={};}
  setAttribute(name,value){this[name]=value;}addEventListener(type,fn){this.events[type]=fn;}
  set src(url){this._src=url;requests.push(this);}get src(){return this._src;}
  load(){this.complete=true;this.naturalWidth=1600;this.onload?.();}
  fail(){this.onerror?.();}
  decode(){return new Promise(resolve=>{this.decoded=resolve;});}
 }
 let painted=new Image(true);const original=painted;
 const picture={querySelector:selector=>selector==='source'?source:painted,replaceChild(next,old){assert.equal(old,painted);painted=next;}},doc={documentElement:{dataset:{}},querySelector:()=>picture,createElement:()=>new Image(),defaultView:{matchMedia:()=>media,addEventListener:(type,fn)=>{listeners[type]=fn;}}};
 return{doc,requests,source,original,painted:()=>painted,select:createWelcomeBackdrop(doc),orient(portrait){media.matches=portrait;listeners.change();},online:()=>listeners.online()};
}
test('failed cold-offline posters keep the last decoded background and request only the selected format',async()=>{
 const f=fixture();f.select('marina');assert.equal(f.requests.length,0);
 f.select('airshow');assert.equal(f.requests[0].src,'./assets/welcome/airshow-landscape.webp');assert.equal(f.painted(),f.original);
 f.requests[0].fail();await flush();assert.equal(f.painted(),f.original);assert.equal(f.doc.documentElement.dataset.welcomePosterState,'unavailable');
 f.select('regatta');f.requests[1].fail();await flush();assert.equal(f.painted(),f.original);assert.equal(f.doc.documentElement.dataset.welcomeEnvironment,'regatta');assert.equal(f.doc.documentElement.dataset.welcomePosterEnvironment,'marina');
 assert.deepEqual(f.requests.map(image=>image.src),['./assets/welcome/airshow-landscape.webp','./assets/welcome/regatta-landscape.webp']);
});
test('an older response cannot replace a newer selection and replacement waits for real decode',async()=>{
 const f=fixture();f.select('airshow');const stale=f.requests[0];f.select('regatta');const current=f.requests[1];
 stale.load();await flush();stale.decoded();await flush();assert.equal(f.painted(),f.original);
 current.load();await flush();assert.equal(f.painted(),f.original,'load alone is not decoded image readiness');current.decoded();await flush();
 assert.equal(f.painted(),current);assert.equal(f.source.srcset,current.src);assert.equal(f.doc.documentElement.dataset.welcomePosterEnvironment,'regatta');
});
test('orientation keeps the previous decoded picture coherent until the new current format is decoded',async()=>{
 const f=fixture();f.select('airshow');const landscape=f.requests[0];landscape.load();await flush();landscape.decoded();await flush();
 f.orient(true);const portrait=f.requests[1];assert.equal(portrait.src,'./assets/welcome/airshow-portrait.webp');assert.equal(f.painted(),landscape);assert.equal(f.source.srcset,landscape.src);
 f.select('regatta');const latest=f.requests[2];portrait.load();await flush();portrait.decoded();await flush();assert.equal(f.painted(),landscape);
 latest.load();await flush();latest.decoded();await flush();assert.equal(f.painted(),latest);assert.equal(f.source.srcset,latest.src);assert.equal(f.doc.documentElement.dataset.welcomePosterFormat,'portrait');
 f.orient(false);f.requests[3].fail();await flush();assert.equal(f.painted(),latest);assert.equal(f.source.srcset,latest.src);
 f.online();assert.equal(f.requests.at(-1).src,'./assets/welcome/regatta-landscape.webp');assert.equal(f.requests.length,5);
});
