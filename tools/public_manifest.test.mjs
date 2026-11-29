import {test} from 'node:test';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {buildPublicManifest,parsePublicManifest,sha256,PUBLIC_ROUTES} from './public_manifest.mjs';
import {checkPublicSite} from './public_smoke.mjs';
import viteConfig,{isPublicRuntimeAsset} from '../game3d/vite.config.js';
test('offline manifest includes every emitted lazy chunk, responsive photo and decoder once',()=>{
 const emitted=['assets/index-hash.js','assets/main-hash.js','assets/player-hash.js','assets/shared-hash.js','assets/menu-shared.js','assets/marc-320-hash.webp','assets/marc-640-hash.webp','assets/claire-320-hash.webp','assets/claire-640-hash.webp','assets/decoder-hash.wasm'];
 let result;viteConfig.plugins.find(plugin=>plugin.name==='trapeze-offline-assets').generateBundle.call({emitFile(asset){result=JSON.parse(asset.source)}},{},Object.fromEntries(emitted.map(fileName=>[fileName,{fileName,type:fileName.endsWith('.js')?'chunk':'asset',isEntry:fileName==='assets/index-hash.js',imports:fileName==='assets/index-hash.js'?['assets/menu-shared.js']:[],dynamicImports:fileName==='assets/index-hash.js'?['assets/main-hash.js']:[]}])));
 for(const file of emitted)assert(result.assets.includes('./'+file),`offline first Play omitted ${file}`);
 assert(result.assets.includes('./index.html'),'Vite emits HTML after generateBundle; welcome must still contain it');
 assert.equal(result.version,2);assert.equal(result.buildId,JSON.parse(viteConfig.define.__TRAPEZE_BUILD_ID__));
 for(const file of ['index.html','assets/index-hash.js','assets/menu-shared.js','assets/marc-320-hash.webp','assets/claire-640-hash.webp'])assert(result.welcome.includes('./'+file));
 for(const file of ['assets/main-hash.js','assets/player-hash.js','assets/shared-hash.js','assets/decoder-hash.wasm'])assert(!result.welcome.includes('./'+file),'welcome eagerly downloads engine '+file);
 assert(!result.welcome.some(file=>/^\.\/(?:textures|models|audio|sky)\//.test(file)),'welcome downloads game data before Play');
 assert(result.welcome.every(file=>result.assets.includes(file)));
 assert.equal(result.welcome.length,new Set(result.welcome).size);
 assert.equal(result.assets.length,new Set(result.assets).size,'precache duplicates emitted/public resources');
 const hiddenFixture='public/.nojekyll';assert.equal(isPublicRuntimeAsset(hiddenFixture),false);assert.equal(isPublicRuntimeAsset('public/assets/.DS_Store'),false);
 assert(!result.assets.includes('./.nojekyll')&&!result.welcome.includes('./.nojekyll'),'GitHub Pages metadata must never be fetched as a runtime resource');
 const characterImages=result.assets.filter(file=>/^\.\/textures\/characters\/[^/?]+\.webp/.test(file));assert.equal(characterImages.length,10);
 const buildId=JSON.parse(viteConfig.define.__TRAPEZE_BUILD_ID__);
 for(const file of characterImages)assert.equal(new URL(file,'https://asset.test').searchParams.get('v'),buildId);
 assert(!result.assets.some(file=>/^\.\/textures\/characters\/[^/?]+\.webp$/.test(file)),'plain and versioned atlases would download twice');
});
test('publication verifies the root game bundle and compatibility redirects',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'trapeze-artifact-'));
 try{
  const files=[...PUBLIC_ROUTES.map(r=>!r?'index.html':r.endsWith('/')?r+'index.html':r),'assets/new-build.js','assets/style-new.css','assets/lazy/player-hash.js','assets/portraits/marc-320-hash.webp','assets/portraits/marc-640-hash.webp','assets/portraits/claire-320-hash.webp','assets/portraits/claire-640-hash.webp','assets/decoder-hash.wasm','textures/characters/face.webp','audio/foley/rope.wav','audio/foley/LICENSE.txt','icon-192.png','icon-512.png','favicon.svg','.nojekyll','precache-assets.json','sky/coastal-dusk.webp','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json','3d/sw.js','2d/sw.js','3d/manifest.json','2d/manifest.json','404.html'];
  const contents=new Map();
  for(const file of files){await mkdir(path.dirname(path.join(dir,file)),{recursive:true});const body=file==='index.html'?'<script src="./assets/new-build.js"></script><link rel="stylesheet" href="./assets/style-new.css">':file==='precache-assets.json'?JSON.stringify({version:2,buildId:'abc123def456',assets:['./index.html','./assets/lazy/player-hash.js','./textures/characters/face.webp?v=abc123def456','./icon-192.png','./icon-512.png','./favicon.svg'],welcome:['./index.html','./icon-192.png','./icon-512.png','./favicon.svg']}):`synthetic ${file}`;await writeFile(path.join(dir,file),body);contents.set(file,body);}
  const manifest=parsePublicManifest(await buildPublicManifest(dir,'candidate-sha'));
  assert(manifest.files.some(r=>r.route==='assets/new-build.js'));
  assert(manifest.files.some(r=>r.route==='assets/style-new.css'));
  for(const route of files.filter(file=>file.startsWith('assets/')))assert(manifest.files.some(row=>row.route===route),`emitted lazy/photo/decoder omitted: ${route}`);
  assert(manifest.files.some(r=>r.route==='sky/coastal-dusk.webp'));
  assert(manifest.files.some(r=>r.route==='fonts/display.woff2'));
  assert(manifest.files.some(r=>r.route==='fonts/interface.woff2'));
  assert(manifest.files.some(r=>r.route==='licenses/makehuman-CC0.txt'));
  assert(manifest.files.some(r=>r.route==='textures/characters/face.webp'));
  assert(manifest.files.some(r=>r.route==='precache-assets.json'));
  assert(manifest.files.some(r=>r.route==='audio/foley/rope.wav'));
  assert(manifest.files.some(r=>r.route==='audio/foley/LICENSE.txt'));
  let poisonAtlas=false;
  const fetchImpl=async url=>{const u=new URL(url),route=u.pathname.replace('/trapeze/','');const file=route==='definitely-missing'?'404.html':!route?'index.html':route.endsWith('/')?route+'index.html':route;if(poisonAtlas&&u.searchParams.has('v'))return new Response('OLD QUERY ATLAS');return new Response(contents.get(file),{status:route==='definitely-missing'||route==='.nojekyll'||!contents.has(file)?404:200});};
  assert(manifest.offline.some(row=>row.route==='icon-192.png'));assert(manifest.offline.some(row=>row.route==='textures/characters/face.webp?v=abc123def456'));
  assert.deepEqual(await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl),[]);
  for(const route of ['textures/characters/face.webp?v=bad','textures/characters/face.webp?v=abc123def456&v=abc123def456','textures/characters/face.webp?v=def456abc123','icon-192.png?v=abc123def456','.nojekyll'])assert.throws(()=>parsePublicManifest({...manifest,offline:[...manifest.offline,{route,status:200,sha256:sha256('bad')}]}),'unsafe/off-build offline URL accepted');
  contents.set('assets/new-build.js','stale bundle');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,1);
  contents.set('3d/index.html','wrong old game');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,2);
  contents.set('assets/lazy/player-hash.js','stale lazy player');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,3);
  contents.set('assets/portraits/claire-640-hash.webp','stale offline portrait');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,4);
  contents.set('icon-192.png','stale offline icon');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,5);
  poisonAtlas=true;assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,6,'the versioned runtime query was never checked');
  const metadata={...manifest,offline:[{route:'.nojekyll',status:200,sha256:sha256(contents.get('.nojekyll'))}]};
  assert((await checkPublicSite(new URL('https://example.test/trapeze/'),metadata,fetchImpl)).some(error=>error.includes('.nojekyll')),'local metadata HTTP200 concealed a GitHub Pages HTTP404');
  const unknown={...manifest,offline:[{route:'missing-runtime.bin',status:200,sha256:sha256('missing')}]};assert((await checkPublicSite(new URL('https://example.test/trapeze/'),unknown,fetchImpl)).some(error=>error.includes('missing-runtime.bin')));
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('malformed and foreign-path manifests fail closed',()=>{
 assert.throws(()=>parsePublicManifest({version:1}));
 assert.throws(()=>parsePublicManifest({version:2,commit:'x',routes:8,assets:7,files:Array.from({length:16},(_,i)=>({route:i?'../foreign'+i:'',status:200,sha256:sha256('x')}))}));
});

test('welcome installs without an engine; voluntary warmup is atomic and preserves installed records/caches',async()=>{
 const origin='https://example.test/trapeze/',id='new-build',requests=[],stores=new Map(),listeners={};let offline=false,failed='./assets/player-new.js';
 const manifest={version:2,buildId:id,assets:['./index.html','./assets/welcome.js','./assets/marc-320-photo.webp','./assets/welcome/coast-landscape.webp','./assets/main-new.js','./assets/player-new.js','./textures/characters/claire-face-color.webp?v='+id],welcome:['./index.html','./assets/welcome.js','./assets/marc-320-photo.webp','./assets/welcome/coast-landscape.webp']};
 const key=input=>new URL(typeof input==='string'?input:input.url,origin).href;
 const caches={
  async open(name){if(!stores.has(name))stores.set(name,new Map());const rows=stores.get(name);return{async match(input){return rows.get(key(input))?.clone();},async put(input,response){rows.set(key(input),response.clone());}};},
  async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);},
  async match(input){for(const rows of stores.values()){const response=rows.get(key(input));if(response)return response.clone();}}
 };
 await(await caches.open('trapeze-stars-old')).put(origin+'index.html',new Response('OLD HTML'));
 await caches.open('unrelated-app-cache');
 const source=await readFile(new URL('../game3d/public/sw.js',import.meta.url),'utf8');
 const context=vm.createContext({URL,Request,Response,Map,Set,Promise,Error,JSON,caches,self:{location:{href:origin+'sw.js?v='+id,origin:new URL(origin).origin},addEventListener(type,handler){listeners[type]=handler;},async skipWaiting(){},clients:{async claim(){}}},async fetch(input){const url=key(input);requests.push(url);if(offline)throw Error('offline');if(url===origin+'precache-assets.json')return new Response(JSON.stringify(manifest));if(url===key(failed))return new Response('unavailable',{status:503});return new Response(url===origin+'index.html'?'NEW HTML':url);}});
 vm.runInContext(source,context);
 async function event(type,data={}){let pending;listeners[type]({...data,waitUntil(p){pending=p;}});await pending;}
 await event('install');await event('activate');
 assert.deepEqual(requests.filter(url=>url.endsWith('.js')).map(url=>url.slice(origin.length)),['assets/welcome.js'],'cold installation downloaded the engine');
 assert(!requests.some(url=>url.includes('/textures/')));
 assert((await caches.keys()).includes('trapeze-stars-old'),'welcome activation retired the installed complete game too early');
 offline=true;let navigation;listeners.fetch({request:{url:origin,method:'GET',mode:'navigate'},respondWith(value){navigation=value;}});assert.equal(await(await navigation).text(),'NEW HTML','offline welcome mixed old HTML with the current release');offline=false;
 const acknowledgements=[];
 const message=()=>event('message',{data:{type:'TRAPEZE_PREPARE_GAME',buildId:id},ports:[{postMessage(value){acknowledgements.push(value);}}]});
 await message();assert.equal(acknowledgements.at(-1).type,'TRAPEZE_GAME_UNAVAILABLE');assert((await caches.keys()).includes('trapeze-stars-old'),'failed warmup removed the old installation');
 const ready=origin+'__offline_game_ready__?v='+id;assert.equal(await(await caches.open('trapeze-stars-'+id)).match(ready),undefined,'partial warmup claimed offline readiness');
 failed='';await Promise.all([message(),message()]);assert.equal(acknowledgements.at(-1).type,'TRAPEZE_GAME_READY');assert(await(await caches.open('trapeze-stars-'+id)).match(ready));
 assert.deepEqual(await caches.keys(),['unrelated-app-cache','trapeze-stars-'+id]);
 const count=requests.length;await message();assert.equal(requests.length,count,'ready warmup downloaded the complete game twice');
 for(const asset of manifest.assets)assert(await(await caches.open('trapeze-stars-'+id)).match(key(asset)),'offline warmup omitted '+asset);
});

test('welcome client registers without warming; Play waits for its matching worker and deduplicates warmup',async()=>{
 const source=(await readFile(new URL('../game3d/src/service-worker-client.js',import.meta.url),'utf8')).replace(/^export /gm,'');
 const dataset={},messages=[];let registrations=0;
 const old={state:'activated',scriptURL:'https://example.test/trapeze/sw.js?v=old',postMessage(){throw Error('warmup went to the old worker');}};
 const current={state:'activated',scriptURL:'https://example.test/trapeze/sw.js?v=current',postMessage(data,ports){messages.push(data);ports[0].postMessage({type:'TRAPEZE_GAME_READY',buildId:'current'});}};
 const registration={active:old};
 class Channel{constructor(){const first={onmessage:null,close(){}};this.port1=first;this.port2={postMessage(data){queueMicrotask(()=>first.onmessage?.({data}));}};}}
 const context=vm.createContext({__TRAPEZE_BUILD_ID__:'current',URL,Date,Promise,Error,MessageChannel:Channel,setTimeout,clearTimeout,document:{documentElement:{dataset}},navigator:{serviceWorker:{async register(){registrations++;return registration;}}}});
 vm.runInContext(source,context);
 const installed=context.registerWelcomeServiceWorker();setTimeout(()=>{registration.active=current;},5);await installed;
 assert.equal(messages.length,0,'welcome registration prefetched the engine');assert.equal(registrations,1);
 const first=context.prepareOfflineGame(),second=context.prepareOfflineGame();assert.equal(dataset.offlineGame,'preparing');
 assert.deepEqual(await Promise.all([first,second]),[true,true]);assert.equal(messages.length,1);assert.equal(messages[0].type,'TRAPEZE_PREPARE_GAME');assert.equal(messages[0].buildId,'current');assert.equal(dataset.offlineGame,'ready');
 await context.prepareOfflineGame();assert.equal(messages.length,1);assert.equal(registrations,1);
});
