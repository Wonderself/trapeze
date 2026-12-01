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

test('preloading prepares the actual chosen actor/world without activation and PLAY reuses both',async()=>{
 const events=[],actor={uuid:'actual-claire',userData:{identityHash:'current-claire'}};
 const boot=createPlayerBoot({loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>{events.push('build');return actor;}}),prepareScene:async()=>{events.push('scene');return{cacheKey:'airshow'};},compileActor:async()=>events.push('compile'),activate:(result,request)=>events.push(['activate',result.actor,request.daily])});
 const request={...intent('claire'),show:'airshow'};
 assert.equal((await boot.preload(request)).actor,actor);assert.deepEqual(events,['scene','build','compile']);
 assert.equal(boot.snapshot().phase,'preloaded');assert.equal(boot.snapshot().pendingPlay,false);assert.equal(boot.snapshot().preparedActorUUID,actor.uuid);assert.equal(boot.snapshot().preparedIdentityHash,'current-claire');assert.equal(boot.snapshot().preparedCount,1);
 assert.equal((await boot.request({...request,daily:true})).actor,actor);
 assert.deepEqual(events,['scene','build','compile',['activate',actor,true]]);assert.equal(boot.snapshot().phase,'ready');
});

test('PLAY promotes the same in-flight preload including the latest Daily choice',async()=>{
 const gate=deferred(),events=[];
 const boot=createPlayerBoot({loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>{events.push('build');await gate.promise;return{uuid:'warm-marc'};}}),prepareScene:async()=>{events.push('scene');return{cacheKey:'marina'};},compileActor:async()=>events.push('compile'),activate:(_result,request)=>events.push(['activate',request.daily])});
 const warm=boot.preload(intent('marc'));await new Promise(resolve=>setImmediate(resolve));
 assert.equal(boot.snapshot().pendingPlay,false);const play=boot.request({...intent('marc'),daily:true});assert.strictEqual(play,warm);assert.equal(boot.snapshot().pendingPlay,true);gate.resolve();await play;
 assert.deepEqual(events,['scene','build','compile',['activate',true]]);
});

test('an obsolete preload cannot activate, and a current preload stays idle until PLAY',async()=>{
 const first=deferred(),activated=[];
 const boot=createPlayerBoot({loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async character=>{if(character==='marc')await first.promise;return{character};}}),prepareScene:async request=>({cacheKey:request.show}),activate:(_result,request)=>activated.push(request.character)});
 const old=boot.preload(intent('marc'));await new Promise(resolve=>setImmediate(resolve));await boot.preload({...intent('claire'),show:'regatta'});first.resolve();assert.equal(await old,null);assert.deepEqual(activated,[]);assert.equal(boot.snapshot().phase,'preloaded');
 await boot.request({...intent('claire'),show:'regatta'});assert.deepEqual(activated,['claire']);
});

test('an unresolved preload or PLAY has a bounded visible error and no late activation',async()=>{
 for(const play of[false,true]){
  const gate=deferred(),timers=new Map(),activated=[];let id=0,cancelled=0;
  const boot=createPlayerBoot({loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>{await gate.promise;return{};}}),cancelScene:()=>cancelled++,activate:()=>activated.push(true),prepareTimeout:750,setTimer:(fn,delay)=>{assert.equal(delay,750);timers.set(++id,fn);return id;},clearTimer:key=>timers.delete(key)});
  const pending=play?boot.request(intent('marc')):boot.preload(intent('marc'));await new Promise(resolve=>setImmediate(resolve));assert.equal(timers.size,1);const timer=timers.values().next().value;timers.clear();timer();assert.equal(await pending,null);assert.equal(boot.snapshot().phase,'error');assert.equal(boot.snapshot().pendingPlay,false);assert.match(boot.snapshot().error,/too long/);assert.equal(cancelled,1);
  gate.resolve();await new Promise(resolve=>setImmediate(resolve));assert.deepEqual(activated,[]);
 }
});


test('revisiting a rebuilt world warms its fresh frame while immediate PLAY reuses that context',async()=>{
 const scenes=[],frames=[],actors=[],activations=[];
 let currentScene=null;
 const actor={uuid:'one-retained-marc',userData:{identityHash:'current-marc'}};
 const boot=createPlayerBoot({
  loadModule:async()=>({prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>{actors.push(actor);return actor;}}),
  prepareScene:async request=>{currentScene={cacheKey:request.show,frameId:scenes.length+1};scenes.push(currentScene);return currentScene;},
  compileActor:async prepared=>{assert.equal(prepared,actor);frames.push(currentScene.frameId);},
  activate:(prepared,request,scene)=>activations.push({actor:prepared.actor,show:request.show,frameId:scene.frameId}),
 });
 const marina=intent('marc'),airshow={...marina,show:'airshow'};
 await boot.preload(marina);await boot.preload(airshow);await boot.preload(marina);
 assert.equal(actors.length,1,'world choices retain the actual actor');
 assert.deepEqual(scenes.map(scene=>scene.cacheKey),['marina','airshow','marina']);
 assert.deepEqual(frames,[1,2,3],'a retained actor compile key cannot stand in for a newly rebuilt world frame');
 assert.deepEqual(activations,[],'all three preparations must remain menu-only');
 const context=boot.snapshot();assert.equal(context.phase,'preloaded');assert.equal(context.preparedActorUUID,actor.uuid);
 await boot.request(marina);
 assert.equal(scenes.length,3,'the immediate PLAY must not rebuild its already-preloaded world');
 assert.deepEqual(frames,[1,2,3],'the immediate PLAY must not redraw or recompile the prepared frame');
 assert.deepEqual(activations,[{actor,show:'marina',frameId:3}]);
});
