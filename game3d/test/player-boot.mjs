import {CHARACTER_TEXTURE_KINDS,CHARACTER_TEXTURES_PER_ACTOR as EXPECTED} from '../src/character-render-profile.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlayerBoot} from '../src/player-boot.js';
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r;});return {promise,resolve};};
const intent=character=>({character,show:'marina',variant:0,daily:false});
function fixture({gate={},failed=()=>false}={}){
 const events=[],activated=[];let imports=0;
 const module={
  async prepareCharacterSurfaces(chars){events.push(['textures',...chars]);return {expected:EXPECTED,loaded:failed()?EXPECTED-1:EXPECTED,failed:failed()?['missing']:[]};},
  async createHeroAsync(character,{yieldControl,onProgress}){events.push(['build',character]);if(gate[character])await gate[character].promise;onProgress({progress:.5});await yieldControl();return {character};},
 };
 const boot=createPlayerBoot({loadModule:async()=>{imports++;return module;},yieldControl:async()=>{events.push(['yield']);},compileActor:async actor=>{events.push(['compile',actor.character]);},activate:(result,request)=>{events.push(['activate',request.character]);activated.push({result,request});}});
 return {boot,events,activated,imports:()=>imports};
}
test('a title menu does not import or construct any player before an intention',async()=>{
 const f=fixture();await Promise.resolve();assert.equal(f.imports(),0);assert.deepEqual(f.events,[]);assert.equal(f.boot.snapshot().phase,'idle');assert.equal(f.boot.preparedCount(),0);
});
test('only the chosen profile maps and actor are prepared, warmed, then activated once',async()=>{
 const f=fixture();const first=f.boot.request(intent('claire'));assert.strictEqual(f.boot.request(intent('claire')),first);assert.strictEqual(f.boot.whenReady(),first);
 await first;assert.equal(f.imports(),1);assert.deepEqual(f.events.filter(e=>e[0]==='textures'),[['textures','claire']]);assert.deepEqual(f.events.map(e=>e[0]),['textures','build','yield','compile','activate']);
 assert.equal(f.activated.length,1);assert.equal(f.boot.snapshot().preparedCharacter,'claire');assert.equal(f.boot.snapshot().characterAssets.loaded,EXPECTED);assert.equal(f.boot.snapshot().pendingPlay,false);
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

test('an actor waits for its chosen world and compiles with that world ready',async()=>{
 const scene=deferred(),events=[];
 const boot=createPlayerBoot({
  loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>({})}),
  prepareScene:async()=>{events.push('world-start');await scene.promise;events.push('world-ready');return {cacheKey:'airshow'};},
  compileActor:async()=>events.push('compile'),activate:()=>events.push('activate'),
 });
 const start=boot.request({...intent('claire'),show:'airshow'});
 await new Promise(resolve=>setTimeout(resolve,0));
 assert.deepEqual(events,['world-start']);assert.equal(boot.snapshot().pendingPlay,true);
 scene.resolve();assert.ok(await start);
 assert.deepEqual(events,['world-start','world-ready','compile','activate']);
});

test('a delayed old environment cannot activate after a newer world is selected',async()=>{
 const old=deferred(),active=[];
 const boot=createPlayerBoot({
  loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>({})}),
  prepareScene:async request=>{if(request.show==='airshow')await old.promise;return {cacheKey:request.show};},
  activate:(_result,request)=>active.push(request.show),
 });
 const first=boot.request({...intent('marc'),show:'airshow'});
 await new Promise(resolve=>setTimeout(resolve,0));
 await boot.request({...intent('marc'),show:'regatta'});
 old.resolve();assert.equal(await first,null);assert.deepEqual(active,['regatta']);
});

test('a failed environment is a retryable boot error without a run',async()=>{
 let failed=true,started=0;
 const boot=createPlayerBoot({
  loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>({})}),
  prepareScene:async()=>{if(failed)throw new Error('Sky decode failed');return {cacheKey:'marina'};},
  activate:()=>started++,
 });
 assert.equal(await boot.request(intent('marc')),null);assert.equal(started,0);
 assert.equal(boot.snapshot().error,'Sky decode failed');
 failed=false;assert.ok(await boot.request(intent('marc')));assert.equal(started,1);
});

test('selected geometry must resolve before any textures, construction, warmup or activation',async()=>{
 const geometry=deferred(),events=[],activated=[];let imports=0,geometryReady=false;
 const requested={...intent('claire'),show:'airshow',variant:2};
 const module={
  async prepareCharacterGeometry(character){events.push(['geometry',character]);await geometry.promise;geometryReady=true;events.push(['geometry-ready',character]);},
  async prepareCharacterSurfaces(chars){assert(geometryReady,'textures raced ahead of geometry');events.push(['textures',...chars]);return{expected:EXPECTED,loaded:EXPECTED,failed:[]};},
  async createHeroAsync(character){assert(geometryReady,'construction raced ahead of geometry');events.push(['build',character]);return{character};},
 };
 const boot=createPlayerBoot({loadModule:async()=>{imports++;return module;},compileActor:async actor=>events.push(['compile',actor.character]),activate:(result,request)=>{events.push(['activate',request.character]);activated.push({actor:result.actor,request});}});
 const pending=boot.request(requested);assert.strictEqual(boot.request(requested),pending);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(imports,1);assert.deepEqual(events,[['geometry','claire']]);assert.equal(activated.length,0);assert.equal(boot.preparedCount(),0);
 assert.equal(boot.snapshot().phase,'module');assert.equal(boot.snapshot().pendingPlay,true);assert.equal(boot.snapshot().selectedCharacter,'claire');
 geometry.resolve();const result=await pending;
 assert.deepEqual(events,[['geometry','claire'],['geometry-ready','claire'],['textures','claire'],['build','claire'],['compile','claire'],['activate','claire']]);
 assert.equal(result.actor.character,'claire');assert.deepEqual(activated,[{actor:result.actor,request:requested}]);assert.equal(boot.preparedCount(),1);
 assert.equal(boot.snapshot().phase,'ready');assert.equal(boot.snapshot().preparedCharacter,'claire');
});

test('a selected geometry rejection is visible and a real subsequent preparation retries the intended actor',async()=>{
 const events=[],states=[],activated=[],retryGeometry=deferred();let imports=0,attempts=0;
 const module={
  async prepareCharacterGeometry(character){events.push(['geometry',character]);if(++attempts===1)throw Error('Selected Claire geometry temporarily unavailable');await retryGeometry.promise;events.push(['geometry-ready',character]);},
  async prepareCharacterSurfaces(chars){events.push(['textures',...chars]);return{expected:EXPECTED,loaded:EXPECTED,failed:[]};},
  async createHeroAsync(character){events.push(['build',character]);return{character};},
 };
 const boot=createPlayerBoot({loadModule:async()=>{imports++;return module;},onState:state=>states.push(state),compileActor:async actor=>events.push(['compile',actor.character]),activate:(result,request)=>activated.push({actor:result.actor,request})});
 assert.equal(await boot.request(intent('claire')),null);
 assert.deepEqual(events,[['geometry','claire']]);assert.equal(boot.preparedCount(),0);assert.equal(activated.length,0);
 assert.equal(boot.snapshot().phase,'error');assert.equal(boot.snapshot().pendingPlay,false);assert.equal(boot.snapshot().error,'Selected Claire geometry temporarily unavailable');
 assert(states.some(state=>state.phase==='error'&&state.selectedCharacter==='claire'&&state.error==='Selected Claire geometry temporarily unavailable'),'the geometry error must reach the UI state observer');
 const requested={...intent('claire'),show:'regatta',variant:2},pending=boot.request(requested);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(imports,2);assert.equal(attempts,2);assert.deepEqual(events,[['geometry','claire'],['geometry','claire']]);assert.equal(activated.length,0);assert.equal(boot.snapshot().error,null);
 retryGeometry.resolve();const result=await pending;
 assert.deepEqual(events,[['geometry','claire'],['geometry','claire'],['geometry-ready','claire'],['textures','claire'],['build','claire'],['compile','claire']]);
 assert.equal(result.actor.character,'claire');assert.deepEqual(activated,[{actor:result.actor,request:requested}]);
 assert.equal(boot.snapshot().phase,'ready');assert.equal(boot.snapshot().preparedCharacter,'claire');assert.equal(boot.snapshot().pendingPlay,false);assert.equal(boot.snapshot().error,null);
});
