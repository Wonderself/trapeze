import {CHARACTER_TEXTURE_KINDS,expectedCharacterTextureCount} from '../game3d/src/character-render-profile.js';
import {test} from 'node:test';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildPublicManifest,parsePublicManifest,sha256,PUBLIC_ROUTES,PUBLIC_MANIFEST_LIMITS} from './public_manifest.mjs';
import {checkPublicSite} from './public_smoke.mjs';
import viteConfig,{isPublicRuntimeAsset} from '../game3d/vite.config.js';
import {createOfflinePackRegistry} from '../game3d/build/offline-packs.js';
import {INACTIVE_ENVIRONMENT_SURFACE_FILES} from '../game3d/src/environment-surface-profile.js';
import environmentGeology from '../game3d/src/environment-geology.json' with {type:'json'};
test('offline manifest includes every emitted lazy chunk, responsive photo and decoder once',()=>{
 const emitted=['assets/index-hash.js','assets/main-hash.js','assets/player-hash.js','assets/shared-hash.js','assets/menu-shared.js','assets/marc-320-hash.webp','assets/marc-640-hash.webp','assets/claire-320-hash.webp','assets/claire-640-hash.webp','assets/decoder-hash.wasm','assets/character-marc-hash.js','assets/character-claire-hash.js'];
 let result;viteConfig.plugins.find(plugin=>plugin.name==='trapeze-offline-assets').generateBundle.call({emitFile(asset){result=JSON.parse(asset.source)}},{},Object.fromEntries(emitted.map(fileName=>[fileName,{fileName,type:fileName.endsWith('.js')?'chunk':'asset',facadeModuleId:fileName==='assets/index-hash.js'?fileURLToPath(new URL('../game3d/index.html',import.meta.url)):fileName.startsWith('assets/character-')?'\0'+fileName.replace('assets/','').replace('-hash',''):undefined,isEntry:fileName==='assets/index-hash.js'||fileName.startsWith('assets/character-'),imports:fileName==='assets/index-hash.js'?['assets/menu-shared.js']:[],dynamicImports:fileName==='assets/index-hash.js'?['assets/main-hash.js']:[]}])));
 for(const file of emitted)assert(result.assets.includes('./'+file),`offline first Play omitted ${file}`);
 assert(result.assets.includes('./index.html'),'Vite emits HTML after generateBundle; welcome must still contain it');
 assert.equal(result.version,2);assert.equal(result.buildId,JSON.parse(viteConfig.define.__TRAPEZE_BUILD_ID__));
 for(const file of ['index.html','assets/index-hash.js','assets/menu-shared.js','assets/marc-320-hash.webp','assets/claire-640-hash.webp'])assert(result.welcome.includes('./'+file));
 for(const file of ['assets/main-hash.js','assets/player-hash.js','assets/shared-hash.js','assets/decoder-hash.wasm','assets/character-marc-hash.js','assets/character-claire-hash.js'])assert(!result.welcome.includes('./'+file),'welcome eagerly downloads engine '+file);
 assert(!result.welcome.some(file=>/^\.\/(?:textures|models|audio|sky)\//.test(file)),'welcome downloads game data before Play');
 assert(result.welcome.every(file=>result.assets.includes(file)));
 assert.equal(result.welcome.length,new Set(result.welcome).size);
 assert.equal(result.assets.length,new Set(result.assets).size,'precache duplicates emitted/public resources');
 const hiddenFixture='public/.nojekyll';assert.equal(isPublicRuntimeAsset(hiddenFixture),false);assert.equal(isPublicRuntimeAsset('public/assets/.DS_Store'),false);
 assert(!result.assets.includes('./.nojekyll')&&!result.welcome.includes('./.nojekyll'),'GitHub Pages metadata must never be fetched as a runtime resource');
 const characterImages=result.assets.filter(file=>/^\.\/textures\/characters\/[^/?]+\.webp/.test(file));assert.equal(characterImages.length,expectedCharacterTextureCount());
 const buildId=JSON.parse(viteConfig.define.__TRAPEZE_BUILD_ID__);
 for(const file of characterImages)assert.equal(new URL(file,'https://asset.test').searchParams.get('v'),buildId);
 assert(!result.assets.some(file=>/^\.\/textures\/characters\/[^/?]+\.webp$/.test(file)),'plain and versioned atlases would download twice');
});
test('publication verifies the root game bundle and compatibility redirects',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'trapeze-artifact-'));
 try{
  const files=[...PUBLIC_ROUTES.map(r=>!r?'index.html':r.endsWith('/')?r+'index.html':r),'assets/new-build.js','assets/style-new.css','assets/lazy/player-hash.js','assets/portraits/marc-320-hash.webp','assets/portraits/marc-640-hash.webp','assets/portraits/claire-320-hash.webp','assets/portraits/claire-640-hash.webp','assets/decoder-hash.wasm','decoders/basis/transcoder.wasm','environments/airshow/hash/rocks.glb',...Array.from({length:70},(_,i)=>`environments/airshow/hash/rock-${i}.ktx2`),'textures/characters/face.webp','audio/foley/rope.wav','audio/foley/LICENSE.txt','icon-192.png','icon-512.png','favicon.svg','.nojekyll','precache-assets.json','sky/coastal-dusk.webp','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json','3d/sw.js','2d/sw.js','3d/manifest.json','2d/manifest.json','404.html'];
  const contents=new Map();
  for(const file of files){await mkdir(path.dirname(path.join(dir,file)),{recursive:true});const body=file==='index.html'?'<script src="./assets/new-build.js"></script><link rel="stylesheet" href="./assets/style-new.css">':file==='precache-assets.json'?JSON.stringify({version:2,buildId:'abc123def456',assets:['./index.html','./assets/lazy/player-hash.js','./textures/characters/face.webp?v=abc123def456','./icon-192.png','./icon-512.png','./favicon.svg','./decoders/basis/transcoder.wasm','./environments/airshow/hash/rocks.glb',...Array.from({length:70},(_,i)=>`./environments/airshow/hash/rock-${i}.ktx2`)],welcome:['./index.html','./icon-192.png','./icon-512.png','./favicon.svg']}):`synthetic ${file}`;await writeFile(path.join(dir,file),body);contents.set(file,body);}
  const manifest=parsePublicManifest(await buildPublicManifest(dir,'candidate-sha'));
  assert(manifest.assets>64,'the fixture must exercise the obsolete coastal-only ceiling');
  for(const route of files.filter(file=>file.startsWith('environments/')||file.startsWith('decoders/')))assert(manifest.files.some(row=>row.route===route&&row.sha256===sha256(contents.get(route))),`new runtime directory omitted: ${route}`);
  assert(!manifest.files.some(row=>row.route==='.nojekyll'),'deployment metadata became a public runtime asset');
  const extra=Array.from({length:PUBLIC_MANIFEST_LIMITS.assets-manifest.assets+1},(_,i)=>({route:`environments/overflow-${i}.bin`,status:200,sha256:sha256('fixture')}));
  assert.throws(()=>parsePublicManifest({...manifest,assets:manifest.assets+extra.length,files:[...manifest.files,...extra]}),'unbounded public file count accepted');
  assert.throws(()=>parsePublicManifest({...manifest,commit:'x'.repeat(PUBLIC_MANIFEST_LIMITS.bytes)}),/CI output budget/,'unbounded CI-output payload accepted');
  assert.throws(()=>parsePublicManifest({...manifest,assets:manifest.assets+.5}),'fractional inventory count accepted');
  assert.throws(()=>parsePublicManifest({...manifest,files:manifest.files.map(row=>row.route==='assets/new-build.js'?{...row,status:404}:row)}),'missing runtime file was blessed as an expected404');
  assert.throws(()=>parsePublicManifest({...manifest,offline:manifest.offline.map((row,i)=>i===0?{...row,sha256:sha256('foreign bytes')}:row)}),/matching shipped file\/hash/,'offline URL bytes disagree with the physical artifact');
  assert.throws(()=>parsePublicManifest({...manifest,offline:[...manifest.offline,{route:'environments/absent.glb',status:200,sha256:sha256('absent')}]}),/matching shipped file\/hash/,'offline declaration refers to an unshipped file');
  assert.throws(()=>parsePublicManifest({...manifest,offline:[...manifest.offline,manifest.offline[0]]}),'duplicate offline URL accepted');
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
  const changed=new Set(),rows=[...new Map([...manifest.files,...manifest.offline].map(row=>[row.route,row])).values()];
  const physical=route=>!route?'index.html':route.endsWith('/')?route+'index.html':route.split('?')[0];
  async function verifyChanged(){
   const failures=await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl);
   const affected=rows.filter(row=>changed.has(physical(row.route))||poisonAtlas&&row.route.includes('?v='));assert.equal(failures.length,affected.length);
   for(const row of affected){const u=new URL(row.route,'https://example.test/trapeze/');u.searchParams.set('release',manifest.commit);assert(failures.some(error=>error.startsWith(u.pathname+u.search+':')),`drift was not detected at exact public URL ${row.route}`);}
  }
  for(const[file,body]of [['assets/new-build.js','stale bundle'],['3d/index.html','wrong old game'],['assets/lazy/player-hash.js','stale lazy player'],['assets/portraits/claire-640-hash.webp','stale offline portrait'],['icon-192.png','stale offline icon'],['environments/airshow/hash/rocks.glb','wrong biome'],['decoders/basis/transcoder.wasm','wrong decoder']]){contents.set(file,body);changed.add(file);await verifyChanged();}
  poisonAtlas=true;await verifyChanged();
  const metadata={...manifest,offline:[{route:'.nojekyll',status:200,sha256:sha256(contents.get('.nojekyll'))}]};
  assert((await checkPublicSite(new URL('https://example.test/trapeze/'),metadata,fetchImpl)).some(error=>error.includes('.nojekyll')),'local metadata HTTP200 concealed a GitHub Pages HTTP404');
  const unknown={...manifest,offline:[{route:'missing-runtime.bin',status:200,sha256:sha256('missing')}]};assert((await checkPublicSite(new URL('https://example.test/trapeze/'),unknown,fetchImpl)).some(error=>error.includes('missing-runtime.bin')));
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('malformed and foreign-path manifests fail closed',()=>{
 assert.throws(()=>parsePublicManifest({version:1}));
 assert.throws(()=>parsePublicManifest({version:2,commit:'x',routes:8,assets:7,files:Array.from({length:16},(_,i)=>({route:i?'../foreign'+i:'',status:200,sha256:sha256('x')}))}));
});

test('three shipped atmospheres replace the historical sky only with exact licensed pairs and offline hashes',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'trapeze-biome-artifact-'));
 try{
  const contents=new Map(),source={schemaVersion:1,license:'CC0-1.0',environments:{}};
  for(const id of ['marina','airshow','regatta']){
   const files={};
   for(const kind of ['sky','lighting']){
    const body=Buffer.from(`fixture ${id} ${kind}`),hash=sha256(body),file=`${id}-${kind==='sky'?'sky':'ibl'}-${hash.slice(0,12)}.${kind==='sky'?'webp':'hdr'}`,route='textures/environments/'+file;
    contents.set(route,body);files[kind]={url:'./'+route,file,sha256:hash,bytes:body.length,dimensions:kind==='sky'?[1024,512]:[512,256]};
   }
   source.environments[id]={id,source:{license:'CC0-1.0',sha256:sha256(id+' original'),assetUrl:'https://polyhaven.com/a/'+id},projection:'equirectangular',files};
  }
  contents.set('textures/environments/provenance.json',JSON.stringify(source));
  for(const route of [...PUBLIC_ROUTES.map(r=>!r?'index.html':r.endsWith('/')?r+'index.html':r),'assets/index-new.js','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json','404.html'])contents.set(route,route==='index.html'?'<script src="./assets/index-new.js"></script>':'fixture '+route);
  contents.set('precache-assets.json',JSON.stringify({version:2,buildId:'abc123def456',assets:[...contents.keys()].map(route=>'./'+route),welcome:['./index.html','./assets/index-new.js']}));
  for(const[route,body]of contents){await mkdir(path.dirname(path.join(dir,route)),{recursive:true});await writeFile(path.join(dir,route),body);}
  const manifest=await buildPublicManifest(dir,'three-worlds');
  assert(!manifest.files.some(row=>row.route==='sky/coastal-dusk.webp'),'new-world fixture must not depend on the obsolete coastal panorama');
  assert.deepEqual(Object.keys(manifest.environments.packs),['marina','airshow','regatta']);
  const marina=manifest.environments.packs.marina.sky;
  assert.throws(()=>parsePublicManifest({...manifest,environments:undefined}),/pairs and provenance/);
  assert.throws(()=>parsePublicManifest({...manifest,offline:manifest.offline.filter(row=>row.route!==marina.route)}),/Environment resource/);
  assert.throws(()=>parsePublicManifest({...manifest,environments:{...manifest.environments,packs:{...manifest.environments.packs,airshow:manifest.environments.packs.marina}}}),/exact airshow/,'recoloured/shared sky route was accepted as a distinct declared pair');
  await writeFile(path.join(dir,marina.route),'stale sky bytes');
  await assert.rejects(()=>buildPublicManifest(dir),/disagree with provenance/);
  await writeFile(path.join(dir,marina.route),contents.get(marina.route));
  source.environments.airshow.source.license='unverified';await writeFile(path.join(dir,'textures/environments/provenance.json'),JSON.stringify(source));
  await assert.rejects(()=>buildPublicManifest(dir),/source provenance/);
 }finally{await rm(dir,{recursive:true,force:true});}
});

test('welcome installs without an engine; voluntary warmup is atomic and preserves installed records/caches',async()=>{
 const origin='https://example.test/trapeze/',id='new-build',requests=[],stores=new Map(),listeners={};let offline=false,failed='./assets/player-new.js';
 const atmosphere=Object.fromEntries(['marina','airshow','regatta'].map(name=>[name,{sky:`./textures/environments/${name}-sky.webp`,lighting:`./textures/environments/${name}-ibl.hdr`}]));
 const geology=Object.fromEntries(['airshow','regatta'].map(name=>[name,{albedo:environmentGeology[name].albedo}]));
 const manifest={version:2,buildId:id,assets:['./index.html','./assets/welcome.js','./assets/marc-320-photo.webp','./assets/welcome/coast-landscape.webp','./assets/main-new.js','./assets/player-new.js',...['marc','claire'].flatMap(character=>CHARACTER_TEXTURE_KINDS.map(kind=>`./textures/characters/${character}-${kind}.webp?v=${id}`)),...['stone','stucco','timber'].map(material=>`./textures/coast/${material}-albedo.webp`),...Object.values(atmosphere).flatMap(value=>[value.sky,value.lighting])],welcome:['./index.html','./assets/welcome.js','./assets/marc-320-photo.webp','./assets/welcome/coast-landscape.webp']};
 manifest.assets.push(...Object.values(geology).flatMap(value=>Object.values(value)));
 const characterGeometryAssets=Object.fromEntries(['marc','claire'].map(character=>[character,[`./assets/character-${character}-fixture.js`]]));manifest.assets.push(...Object.values(characterGeometryAssets).flat());
 const registryOptions={assets:manifest.assets,welcome:manifest.welcome,environmentAssets:atmosphere,environmentGeology:geology,characterGeometryAssets};
 // This exercises the current albedo-only registry. Historical complete PBR
 // environment-manifest witnesses above keep their independent 9/3 contract;
 // their retired relief files must not leak into the current shared pack.
 assert.equal(INACTIVE_ENVIRONMENT_SURFACE_FILES.length,10);
 for(const retired of INACTIVE_ENVIRONMENT_SURFACE_FILES)assert.throws(()=>createOfflinePackRegistry({...registryOptions,assets:[...manifest.assets,'./'+retired]}),/Inactive environment relief map/);
 Object.assign(manifest,createOfflinePackRegistry(registryOptions));
 for(const name of ['marina','airshow','regatta']){
  const pack=manifest.packs['environment:'+name];assert.equal(pack.materialProfile,'swift13-cartoon-albedo-v1');assert.equal(pack.requirements.surfaceProfile,'swift13-cartoon-albedo-v1');assert.deepEqual(pack.requirements.surfaceKinds,['albedo']);assert.equal(pack.requirements.surfaceMaterialType,'MeshStandardMaterial');
  assert.deepEqual([...pack.requirements.surfaces].sort(),name==='marina'?['stone','stucco','timber'].map(surface=>`./textures/coast/${surface}-albedo.webp`).sort():[geology[name].albedo]);
 }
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
 const packs=['welcome','shared','character:marc','character:claire','environment:marina','environment:airshow','environment:regatta'];
 const current={state:'activated',scriptURL:'https://example.test/trapeze/sw.js?v=current',postMessage(data,ports){messages.push(data);ports[0].postMessage({type:'TRAPEZE_GAME_READY',buildId:'current',packs});}};
 const registration={active:old};
 class Channel{constructor(){const first={onmessage:null,close(){}};this.port1=first;this.port2={postMessage(data){queueMicrotask(()=>first.onmessage?.({data}));}};}}
 const context=vm.createContext({__TRAPEZE_BUILD_ID__:'current',URL,Date,Promise,Error,MessageChannel:Channel,setTimeout,clearTimeout,document:{documentElement:{dataset}},navigator:{serviceWorker:{async register(){registrations++;return registration;}}}});
 vm.runInContext(source,context);
 const installed=context.registerWelcomeServiceWorker();setTimeout(()=>{registration.active=current;},5);await installed;
 assert.equal(messages.length,0,'welcome registration prefetched the engine');assert.equal(registrations,1);
 const first=context.prepareOfflineGame(),second=context.prepareOfflineGame();assert.equal(dataset.offlineGame,'preparing');
 assert.deepEqual(await Promise.all([first,second]),[true,true]);assert.equal(messages.length,1);assert.equal(messages[0].type,'TRAPEZE_PREPARE_GAME');assert.equal(messages[0].buildId,'current');assert.equal(dataset.offlineGame,'ready');
 // A subsequent intent revalidates the worker's cache markers: eviction after
 // an earlier READY must not leave a permanently false client-ready flag.
 await context.prepareOfflineGame();assert.equal(messages.length,2);assert.equal(registrations,1);
 const state=JSON.parse(vm.runInContext('JSON.stringify(offlineGameState())',context));assert.equal(state.kind,'byte-cache');assert.equal(state.complete,true);assert.deepEqual(state.cachedPacks,packs);assert.equal(new Set(state.cachedPacks).size,packs.length);
});
