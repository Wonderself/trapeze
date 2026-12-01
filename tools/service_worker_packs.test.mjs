import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {CHARACTER_RENDER_PROFILE_ID,CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,PIXEL_RETIRED_CHARACTER_FILES,expectedCharacterTextureCount} from '../game3d/src/character-render-profile.js';
import viteConfig from '../game3d/vite.config.js';
import {createOfflinePackRegistry,OFFLINE_PACK_ORDER} from '../game3d/build/offline-packs.js';
import {ENVIRONMENT_SURFACE_PROFILE_ID,activeEnvironmentSurfaceURLs,isInactiveEnvironmentSurfaceAsset} from '../game3d/src/environment-surface-profile.js';

function emittedManifest({duplicateHTML=false}={}){
 const names=['assets/index-fixture.js','assets/main-fixture.js','assets/player-fixture.js','assets/marc-320-photo.webp','assets/claire-320-photo.webp','assets/character-marc-fixture.js','assets/character-claire-fixture.js'];let result;
 if(duplicateHTML)names.push('assets/second-html-fixture.js');
 const htmlFacade=fileURLToPath(new URL('../game3d/index.html',import.meta.url));
 const bundle=Object.fromEntries(names.map(name=>{
  const html=name==='assets/index-fixture.js'||name==='assets/second-html-fixture.js',actor=name.startsWith('assets/character-');
  return[name,{type:name.endsWith('.js')?'chunk':'asset',fileName:name,isEntry:html||actor,imports:[],
   facadeModuleId:html?htmlFacade:actor?'\0'+name.replace('assets/','').replace('-fixture',''):undefined,
   dynamicImports:html?['assets/main-fixture.js']:[]}];
 }));
 viteConfig.plugins.find(p=>p.name==='trapeze-offline-assets').generateBundle.call({emitFile(asset){result=JSON.parse(asset.source);}},{},bundle);return result;
}
const copy=value=>JSON.parse(JSON.stringify(value));
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));

async function workerHarness(manifest){
 const origin='https://example.test/trapeze/',id=manifest.buildId,stores=new Map(),handlers={},requests=[];let inflight=0,peak=0,failed=null,offline=false,htmlBuild=id;
 const key=value=>new URL(typeof value==='string'?value:value.url,origin).href;
 const caches={
  async open(name){if(!stores.has(name))stores.set(name,new Map());const rows=stores.get(name);return{
   async match(input){return rows.get(key(input))?.clone();},async put(input,response){rows.set(key(input),response.clone());},async delete(input){return rows.delete(key(input));},async keys(){return [...rows.keys()].map(url=>new Request(url));}
  };},async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);},
  async match(input){for(const rows of stores.values()){const value=rows.get(key(input));if(value)return value.clone();}}
 };
 await(await caches.open('trapeze-stars-old')).put('./index.html',new Response('old complete game'));await caches.open('foreign-cache');
 const context=vm.createContext({URL,Request,Response,Map,Set,Promise,Error,JSON,caches,self:{location:{href:origin+'sw.js?v='+id,origin:new URL(origin).origin},addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}},fetch:async(input,options={})=>{
  const url=key(input);requests.push({url,priority:options.priority});if(offline)throw Error('offline');if(url===origin+'precache-assets.json')return new Response(JSON.stringify(manifest));
  inflight++;peak=Math.max(peak,inflight);
  try{await delay(2);const body=url===origin||url===origin+'index.html'?`<meta name="trapeze-build" content="${htmlBuild}">${htmlBuild}`:url;return new Response(url===key(failed||'./never-fails')?'unavailable':body,{status:url===key(failed||'./never-fails')?503:200});}finally{inflight--;}
 }});
 vm.runInContext(await readFile(new URL('../game3d/public/sw.js',import.meta.url),'utf8'),context);
 async function event(type,extra={}){let pending;handlers[type]({...extra,waitUntil:value=>pending=value});await pending;}
 async function warm(priority){const replies=[];await event('message',{data:{type:'TRAPEZE_PREPARE_GAME',buildId:id,priority},ports:[{postMessage:value=>replies.push(copy(value))}]});return replies;}
 async function navigate(){let response;handlers.fetch({request:{url:origin,method:'GET',mode:'navigate'},respondWith:value=>response=value});return(await response).text();}
 return{origin,id,stores,caches,requests,event,warm,navigate,get inflight(){return inflight;},get peak(){return peak;},set failure(value){failed=value;},set offline(value){offline=value;},set htmlBuild(value){htmlBuild=value;}};
}

test('two exact HTML entry facades reject an ambiguous welcome build',()=>{
 assert.throws(()=>emittedManifest({duplicateHTML:true}),/One exact HTML welcome entry required/);
});

test('registry covers exact selected dependencies and excludes every 3D pack from welcome',()=>{
 assert.equal(CHARACTER_RENDER_PROFILE_ID,'pixel14-voxel-v1');assert.equal(CHARACTER_RENDER_MODE,'pixel');assert.deepEqual(CHARACTER_TEXTURE_KINDS,[]);assert.equal(expectedCharacterTextureCount(),0);
 const manifest=emittedManifest();assert.equal(manifest.packsVersion,1);assert.deepEqual(manifest.packOrder,OFFLINE_PACK_ORDER);
 const owned=Object.values(manifest.packs).flatMap(p=>p.assets);assert.equal(new Set(owned).size,owned.length);assert.deepEqual([...owned].sort(),manifest.assets);
 assert.deepEqual(manifest.packs.welcome.assets,manifest.welcome);
 assert(!manifest.welcome.some(url=>/^\.\/(?:textures|audio|models|sky)\//.test(url)));
 for(const id of ['marc','claire']){const pack=manifest.packs['character:'+id];assert.equal(pack.renderProfile,'pixel14-voxel-v1');assert.equal(pack.geometryKind,'pixel14-voxel-character-recipes');assert.equal(pack.expectedTextures,0);assert.equal(pack.textureAssets.length,0);assert.equal(pack.geometryAssets.length,1);assert.equal(pack.assets.length,1);assert.deepEqual(pack.assets.slice().sort(),[...pack.textureAssets,...pack.geometryAssets].sort());assert(!manifest.packs.shared.assets.includes(pack.geometryAssets[0]),'selected actor chunk must never leak into shared preload');assert(!manifest.welcome.includes(pack.geometryAssets[0]),'an emitted actor entry is not the HTML welcome entry');}
 for(const id of ['marina','airshow','regatta']){
  const pack=manifest.packs['environment:'+id],r=pack.requirements;assert.notEqual(r.sky,r.lighting,'RGBM sky must stay distinct from linear HDR IBL');assert(r.sky.endsWith('.webp')&&r.lighting.endsWith('.hdr'));assert(pack.assets.includes(r.sky)&&pack.assets.includes(r.lighting));assert.equal(r.surfaces.length,id==='marina'?3:1);
  assert.equal(r.surfaceProfile,ENVIRONMENT_SURFACE_PROFILE_ID);assert.equal(pack.materialProfile,ENVIRONMENT_SURFACE_PROFILE_ID);assert.equal(r.surfaceMaterialType,'MeshStandardMaterial');assert.deepEqual(r.surfaceKinds,['albedo']);assert.deepEqual([...r.surfaces].sort(),activeEnvironmentSurfaceURLs(id).sort());
  for(const url of pack.assets)assert(!/coastal-dusk|dusk-light|facade-modules/.test(url));
 }
 const source=copy(manifest);source.assets.push('./.nojekyll');assert(!manifest.assets.includes('./.nojekyll'));
 assert(!manifest.assets.some(isInactiveEnvironmentSurfaceAsset),'historical relief maps leaked into another current pack');
 const env=Object.fromEntries(['marina','airshow','regatta'].map(id=>[id,{sky:manifest.packs['environment:'+id].requirements.sky,lighting:manifest.packs['environment:'+id].requirements.lighting,preview:manifest.packs['environment:'+id].requirements.preview}]));
 assert.throws(()=>createOfflinePackRegistry({assets:manifest.assets.filter(url=>url!==manifest.packs['character:claire'].geometryAssets[0]),welcome:manifest.welcome,environmentAssets:env,characterGeometryAssets:Object.fromEntries(['marc','claire'].map(id=>[id,manifest.packs['character:'+id].geometryAssets]))}),/missing emitted dependency/);
 for(const file of PIXEL_RETIRED_CHARACTER_FILES)assert(!manifest.assets.includes('./'+file),'rejected authored art/provenance leaked into a Pixel14 pack');
});

test('welcome-only install, failed worker pool drain, exact pack retry and atomic old-cache retirement',async()=>{
 const manifest=emittedManifest(),h=await workerHarness(manifest);await h.event('install');await h.event('activate');
 const cold=h.stores.get('trapeze-stars-'+h.id);assert(cold);assert.deepEqual([...cold.keys()].filter(url=>!url.endsWith('precache-assets.json')).sort(),manifest.welcome.map(asset=>new URL(asset,h.origin).href).sort());
 assert(h.stores.has('trapeze-stars-old'),'welcome alone retired the old complete game');assert(h.requests.every(row=>!row.url.includes('/textures/')));
 h.failure='./assets/main-fixture.js';let replies=await h.warm({character:'claire',environment:'airshow'});
 assert.equal(replies.at(-1).type,'TRAPEZE_GAME_UNAVAILABLE');assert.equal(h.inflight,0,'failure returned while orphaned workers still ran');assert(h.peak<=3);assert(h.stores.has('trapeze-stars-old'));assert(![...cold.keys()].some(url=>url.includes('__offline_game_ready__')));
 const firstAttempt=h.requests.length;h.failure=null;replies=await h.warm({character:'claire',environment:'airshow'});
 assert.equal(replies.at(-1).type,'TRAPEZE_GAME_READY');assert.equal(replies.at(-1).kind,'byte-cache');assert.equal(replies.at(-1).packs.length,7);assert.equal(h.inflight,0);assert(h.peak<=3);
 const notifications=replies.filter(row=>row.type==='TRAPEZE_PACK_READY').map(row=>row.pack);assert.deepEqual(notifications.slice(0,4),['welcome','shared','character:claire','environment:airshow']);
 assert(h.requests.slice(firstAttempt).some(row=>row.priority==='low'),'background requests have no low-priority hint');
 assert(!h.stores.has('trapeze-stars-old'));assert(h.stores.has('foreign-cache'));
 for(const asset of manifest.assets)assert(cold.has(new URL(asset,h.origin).href),`full READY omitted ${asset}`);
 const fetched=h.requests.length;replies=await h.warm();assert.equal(replies.at(-1).type,'TRAPEZE_GAME_READY');assert.equal(h.requests.length,fetched,'ready packs downloaded a second time');
 // Simulate a browser evicting one cached file despite an old completion
 // marker. A failed repair must not claim global READY or retire another old
 // installed cache. Successful repair must restore the exact missing URL.
 const missing=manifest.packs['environment:regatta'].requirements.lighting;cold.delete(new URL(missing,h.origin).href);await h.caches.open('trapeze-stars-other-old');h.failure=missing;
 replies=await h.warm();assert.equal(replies.at(-1).type,'TRAPEZE_GAME_UNAVAILABLE');assert(h.stores.has('trapeze-stars-other-old'));assert(![...cold.keys()].some(url=>url.includes('__offline_game_ready__')));
 h.failure=null;replies=await h.warm();assert.equal(replies.at(-1).type,'TRAPEZE_GAME_READY');assert(cold.has(new URL(missing,h.origin).href));assert(!h.stores.has('trapeze-stars-other-old'));
});

test('malformed pack ownership/dependencies and missing exact material maps fail installation',async()=>{
 const base=emittedManifest();
 for(const corrupt of [
  m=>delete m.packs,
  m=>m.packs['environment:airshow'].dependsOn=['environment:regatta'],
  m=>m.packs['character:claire'].textureAssets[0]=m.packs['character:marc'].textureAssets[0],
  m=>m.packs['character:marc'].geometryAssets=[],
  m=>m.packs['character:marc'].geometryAssets=[m.packs['character:claire'].geometryAssets[0]],
  m=>delete m.packs['character:marc'].renderProfile,
  m=>m.packs['character:marc'].renderProfile='unknown-pixel',
  m=>m.packs['character:marc'].geometryKind='old-human',
  m=>{const file='./textures/characters/marc-hair.webp?v='+m.buildId;m.assets.push(file);m.packs.shared.assets.push(file);},
  m=>{const file='./textures/characters/atlas-provenance.json';m.assets.push(file);m.packs.shared.assets.push(file);},
  m=>{const url=`./textures/characters/marc-top.webp?v=${m.buildId}`;m.assets.push(url);m.packs.shared.assets.push(url);},
  m=>m.packs['character:claire'].geometryAssets[0]=m.packs['character:marc'].geometryAssets[0],
  m=>delete m.packs['character:marc'].geometryAssets,
  m=>m.packs['environment:regatta'].requirements.surfaces.pop(),
  m=>m.packs['environment:marina'].requirements.surfaceProfile='unknown-profile',
  m=>m.packs['environment:marina'].requirements.surfaceKinds=['albedo','normal'],
  m=>m.packs['environment:marina'].requirements.surfaceMaterialType='MeshBasicMaterial',
  m=>m.packs['environment:marina'].materialProfile='historical-pbr',
  m=>{const bad='./textures/coast/stone-normal.webp';m.assets.push(bad);m.packs.shared.assets.push(bad);},
  m=>m.packs.shared.assets.push(m.welcome[0]),
  m=>m.assets.push('./.nojekyll'),
 ]){const manifest=copy(base);corrupt(manifest);const h=await workerHarness(manifest);await assert.rejects(h.event('install'));assert.equal(h.requests.length,1,'invalid registry downloaded game bytes');assert(h.stores.has('trapeze-stars-old'));}
});

test('an old controller can display new online HTML without poisoning the old offline entry',async()=>{
 const h=await workerHarness(emittedManifest());await h.event('install');await h.event('activate');
 h.htmlBuild='next-release';assert((await h.navigate()).includes('next-release'));
 h.offline=true;const offline=await h.navigate();assert(offline.includes(h.id));assert(!offline.includes('next-release'));
});

test('the lightweight client distinguishes byte-cache progress from a complete seven-pack acknowledgement',async()=>{
 const dataset={},messages=[];let complete=false,registrations=0;
 class Channel{constructor(){const first={onmessage:null,close(){}};this.port1=first;this.port2={postMessage(data){queueMicrotask(()=>first.onmessage?.({data}));}};}}
 const worker={state:'activated',scriptURL:'https://example.test/trapeze/sw.js?v=fixture',postMessage(data,ports){messages.push(data);ports[0].postMessage({type:'TRAPEZE_PACK_READY',buildId:'fixture',completed:['welcome','shared']});ports[0].postMessage({type:'TRAPEZE_GAME_READY',buildId:'fixture',packs:complete?OFFLINE_PACK_ORDER:['welcome','shared']});}};
 const context=vm.createContext({URL,Promise,Error,Date,MessageChannel:Channel,setTimeout,clearTimeout,__TRAPEZE_BUILD_ID__:'fixture',document:{documentElement:{dataset}},navigator:{serviceWorker:{register:async()=>{registrations++;return{active:worker};}}}});
 vm.runInContext((await readFile(new URL('../game3d/src/service-worker-client.js',import.meta.url),'utf8')).replace(/^export /gm,''),context);
 await context.registerWelcomeServiceWorker();assert.equal(messages.length,0,'welcome registration started a game warmup');
 const first=context.prepareOfflineGame({character:'claire',environment:'regatta'}),duplicate=context.prepareOfflineGame();assert.equal(first,duplicate);assert.equal(await first,false);assert.equal(dataset.offlineGame,'unavailable');assert.equal(context.offlineGameState().complete,false);
 assert.equal(messages[0].priority.character,'claire');assert.equal(messages[0].priority.environment,'regatta');
 complete=true;assert.equal(await context.prepareOfflineGame(),true);assert.equal(dataset.offlineCache,'ready');assert.equal(context.offlineGameState().kind,'byte-cache');assert.equal(JSON.parse(dataset.offlinePacks).length,7);assert.equal(registrations,1);
 assert.equal(await context.prepareOfflineGame(),true);assert.equal(messages.length,3,'new requests must revalidate cached completeness without another registration');
});
