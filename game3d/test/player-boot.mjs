import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlayerBoot} from '../src/player-boot.js';
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r;});return {promise,resolve};};
const intent=character=>({character,show:'marina',variant:0,daily:false});
function fixture({gate={},failed=()=>false}={}){
 const events=[],activated=[];let imports=0;
 const module={
  async prepareCharacterSurfaces(chars){events.push(['textures',...chars]);return {expected:5,loaded:failed()?4:5,failed:failed()?['missing']:[]};},
  async createHeroAsync(character,{yieldControl,onProgress}){events.push(['build',character]);if(gate[character])await gate[character].promise;onProgress({progress:.5});await yieldControl();return {character};},
 };
 const boot=createPlayerBoot({loadModule:async()=>{imports++;return module;},yieldControl:async()=>{events.push(['yield']);},compileActor:async actor=>{events.push(['compile',actor.character]);},activate:(result,request)=>{events.push(['activate',request.character]);activated.push({result,request});}});
 return {boot,events,activated,imports:()=>imports};
}
test('a title menu does not import or construct any player before an intention',async()=>{
 const f=fixture();await Promise.resolve();assert.equal(f.imports(),0);assert.deepEqual(f.events,[]);assert.equal(f.boot.snapshot().phase,'idle');assert.equal(f.boot.preparedCount(),0);
});
test('only the chosen five maps and actor are prepared, warmed, then activated once',async()=>{
 const f=fixture();const first=f.boot.request(intent('claire'));assert.strictEqual(f.boot.request(intent('claire')),first);assert.strictEqual(f.boot.whenReady(),first);
 await first;assert.equal(f.imports(),1);assert.deepEqual(f.events.filter(e=>e[0]==='textures'),[['textures','claire']]);assert.deepEqual(f.events.map(e=>e[0]),['textures','build','yield','compile','activate']);
 assert.equal(f.activated.length,1);assert.equal(f.boot.snapshot().preparedCharacter,'claire');assert.equal(f.boot.snapshot().characterAssets.loaded,5);assert.equal(f.boot.snapshot().pendingPlay,false);
});
test('an older Marc preparation cannot start a run after the player chose Claire',async()=>{
 const marc=deferred(),claire=deferred(),f=fixture({gate:{marc,claire}});
 const old=f.boot.request(intent('marc'));await new Promise(r=>setTimeout(r,0));
 f.boot.cancel();const current=f.boot.request(intent('claire'));await new Promise(r=>setTimeout(r,0));
 marc.resolve();assert.equal(await old,null);assert.equal(f.activated.length,0);assert.equal(f.boot.snapshot().selectedCharacter,'claire');assert.equal(f.boot.snapshot().pendingPlay,true);
 claire.resolve();await current;assert.deepEqual(f.activated.map(x=>x.request.character),['claire']);assert.equal(f.imports(),1);
});
test('returning to the menu cancels activation but keeps a finished actor reusable',async()=>{
 const marc=deferred(),f=fixture({gate:{marc}}),pending=f.boot.request(intent('marc'));
 await new Promise(r=>setTimeout(r,0));f.boot.cancel();marc.resolve();assert.equal(await pending,null);assert.equal(f.activated.length,0);assert.equal(f.boot.snapshot().phase,'idle');
 await f.boot.request(intent('marc'));assert.equal(f.events.filter(e=>e[0]==='build').length,1);assert.equal(f.activated.length,1);
});
test('a failed selected texture never starts a run and a retry can recover',async()=>{
 let missing=true;const f=fixture({failed:()=>missing});assert.equal(await f.boot.request(intent('claire')),null);
 assert.equal(f.boot.snapshot().phase,'error');assert.equal(f.activated.length,0);assert.equal(f.events.some(e=>e[0]==='build'),false);
 missing=false;await f.boot.request(intent('claire'));assert.equal(f.boot.snapshot().phase,'ready');assert.equal(f.activated.length,1);
});
