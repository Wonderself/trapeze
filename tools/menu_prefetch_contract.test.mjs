import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {verifyColdMenuPrefetch,verifyWelcomeStartup,verifyPreparedWelcome,verifyWelcomeImportOrder,VISIBLE_WELCOME_PRELOAD_CONTRACT} from './menu_prefetch_contract.mjs';
const {menuPrefetchPlan:activeMenuPrefetchPlan}=await import(pathToFileURL(path.resolve(process.env.TRAPEZE_SOURCE_ROOT||process.cwd(),'game3d/src/menu-prefetch.js')).href);
const menuPrefetchPlan=(...args)=>activeMenuPrefetchPlan(...args,{historicalProfile:'cartoon-09-soft-lit-toon-01'});
const BUILD='012345abcdef',BASE='https://example.test/trapeze/';
function fixture(character='marc'){
 const shared={kind:'shared',assets:['./assets/main-code.js','./assets/player-data.js','./licenses/fixed.json']},packs={shared};
 for(const actor of ['marc','claire']){const assets=['face-color','hair'].map(k=>`./textures/characters/${actor}-${k}.webp?v=${BUILD}`);packs['character:'+actor]={kind:'character',character:actor,expectedTextures:2,textureAssets:assets,geometryAssets:[`./assets/character-${actor}-code.js`],assets:[...assets,`./assets/character-${actor}-code.js`]};}
 const manifest={version:2,packsVersion:1,buildId:BUILD,packs,assets:Object.values(packs).flatMap(p=>p.assets),welcome:['./index.html','./assets/welcome.js']};
 const choice={character,showId:'marina'},proof={documentURL:BASE+'?lowfx',baseURL:BASE+'?lowfx',buildId:BUILD,menu:{...choice},choice:{...choice},prefetch:{kind:'byte-prefetch',buildId:BUILD,...choice},enginePresent:false,actorPresent:false,canvasCount:0,gl:{attempts:0,contexts:0},importMarks:0,resources:[]};
 return{manifest,proof,options:{manifest,menuPrefetchPlan}};
}
const main={url:BASE+'assets/main-code.js',type:'fetch'};
test('allows exact fetched shared/selected bytes while retaining zero execution',()=>{const f=fixture();f.proof.resources=[main];const plan=menuPrefetchPlan(f.manifest,f.proof.choice,BUILD,BASE);const result=verifyColdMenuPrefetch(f.proof,{...f.options,requests:[{url:BASE+'?lowfx',type:'document'},main],cacheURLs:plan.map(x=>x.url)});assert.equal(result.optionalURLs.length,6);});
test('legacy API absence keeps the old zero-game-request contract',()=>{const f=fixture();f.proof.prefetch=null;verifyColdMenuPrefetch(f.proof,{...f.options,requests:[{url:BASE+'assets/welcome.js',type:'script'}]});assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,requests:[main]}),/outside exact/);});
test('unselected atlas and stale/extra query values are rejected',()=>{const f=fixture();for(const url of [BASE+'textures/characters/claire-hair.webp?v='+BUILD,BASE+'textures/characters/marc-hair.webp?v=old',BASE+'textures/characters/marc-hair.webp?v='+BUILD+'&x=1'])assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,requests:[{url,type:'fetch'}]}),/outside exact/);});
test('byte prefetch requires an explicit fetch type, never script/image/missing',()=>{const f=fixture();for(const type of ['script','image',undefined])assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,requests:[{...main,type}]}),/explicit fetch/);});
test('all three build witnesses must match',()=>{for(const field of ['html','snapshot','registry']){const f=fixture();if(field==='html')f.proof.buildId='fedcba543210';if(field==='snapshot')f.proof.prefetch.buildId='fedcba543210';if(field==='registry')f.manifest.buildId='fedcba543210';assert.throws(()=>verifyColdMenuPrefetch(f.proof,f.options),/build|builds/);}});
test('DOM, shell and prefetch selected character must agree',()=>{for(const target of ['menu','prefetch']){const f=fixture();f.proof[target].character='claire';assert.throws(()=>verifyColdMenuPrefetch(f.proof,f.options),/character differ/);}});
test('execution, actor, GL and import guards remain strict',()=>{for(const key of ['enginePresent','actorPresent','canvasCount','importMarks']){const f=fixture();f.proof[key]=key.endsWith('Present')?true:1;assert.throws(()=>verifyColdMenuPrefetch(f.proof,f.options));}const f=fixture();f.proof.gl.attempts=1;assert.throws(()=>verifyColdMenuPrefetch(f.proof,f.options),/WebGL/);});
test('full offline readiness and foreign cache resources cannot be inferred',()=>{const f=fixture();for(const url of [BASE+'__offline_game_ready__?v='+BUILD,'https://foreign.test/assets/main-code.js'])assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,cacheURLs:[url]}),/unapproved\/full-ready/);});
test('the exact registry requires the API and explicit fetch type',()=>{const f=fixture(),row={url:BASE+'precache-assets.json',type:'fetch'};verifyColdMenuPrefetch(f.proof,{...f.options,requests:[row]});for(const type of ['script',undefined])assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,requests:[{...row,type}]}),/explicit fetch/);f.proof.prefetch=null;assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,requests:[row]}),/outside exact/);});
test('cache namespace is exact and legacy cache registry storage remains legitimate',()=>{const f=fixture();assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,cacheName:'trapeze-stars-old'}),/another release/);f.proof.prefetch=null;verifyColdMenuPrefetch(f.proof,{...f.options,cacheName:'trapeze-stars-'+BUILD,cacheURLs:[BASE+'precache-assets.json']});});
test('a changed current selection does not retroactively authorize another character',()=>{const f=fixture('claire'),url=BASE+'textures/characters/marc-hair.webp?v='+BUILD;assert.throws(()=>verifyColdMenuPrefetch(f.proof,{...f.options,requests:[{url,type:'fetch'}]}),/outside exact/);});

function preparedFixture(){
 const f=fixture(),p=f.proof;
 for(const id of ['marina','airshow','regatta']){const assets=[`./textures/environments/${id}.webp`];f.manifest.packs['environment:'+id]={kind:'environment',environment:id,assets};f.manifest.assets.push(...assets);}
 f.manifest.assets.push(...f.manifest.welcome);
 Object.assign(p,{warmup:{contract:VISIBLE_WELCOME_PRELOAD_CONTRACT,phase:'ready'},menu:{...p.menu,pending:false,phase:'ready',warmup:{version:1,phase:'ready',...p.choice}},menuVisible:true,appVisible:false,enginePresent:true,canvasCount:1,gl:{attempts:1,contexts:1},importMarks:1,readyMarks:1,runtime:{state:{mode:'menu',score:0,releaseCount:0,lives:3},boot:{phase:'preloaded',pendingPlay:false,preparedCharacter:'marc',preparedActorUUID:'12345678-1234-1234-1234-123456789abc',preparedIdentityHash:'a'.repeat(64),preparedCount:1,firstFramePreparation:{frames:1,completed:true,elapsedMs:24.5,programs:85,geometries:95,calls:122,shadowMap:null},characterAssets:{loaded:2,expected:2,failed:[]}},loop:{scheduled:false},environment:{id:'marina',assets:'ready',world:{activePacks:1},stage:{status:'ready'}}}});
 return f;
}
test('explicit prepared-welcome contract proves real selected readiness before PLAY',()=>{
 const f=preparedFixture();const url=BASE+'assets/main-code.js';f.proof.resources=[{url,type:'script'}];
 const result=verifyWelcomeStartup(f.proof,{...f.options,ready:true,requests:[{url,type:'script'}]});assert.equal(result.stage,'selected-game-ready');
 assert.throws(()=>verifyColdMenuPrefetch(f.proof,f.options),/evaluated the engine/,'historical zero-execution guard remains strict');
});
test('prepared welcome rejects auto-play, duplicates, wrong actor/world and invented readiness',()=>{
 for(const edit of [p=>p.menu.pending=true,p=>p.menu.phase='playing',p=>p.menuVisible=false,p=>p.appVisible=true,p=>p.canvasCount=2,p=>p.gl.contexts=2,p=>p.readyMarks=2,p=>p.runtime.state.mode='playing',p=>p.runtime.state.score=1,p=>p.runtime.state.releaseCount=1,p=>p.runtime.boot.phase='ready',p=>p.runtime.boot.preparedCharacter='claire',p=>p.runtime.boot.pendingPlay=true,p=>p.runtime.boot.characterAssets.loaded=0,p=>p.runtime.boot.characterAssets.failed=['hair'],p=>p.runtime.environment.id='regatta',p=>p.runtime.environment.world.activePacks=2,p=>p.runtime.loop.scheduled=true]){
  const f=preparedFixture();edit(f.proof);assert.throws(()=>verifyPreparedWelcome(f.proof,{ready:true}));
 }
});
test('compile-only or unfinished GPU preparation cannot claim a ready welcome',()=>{
 for(const edit of [
  p=>delete p.runtime.boot.firstFramePreparation,
  p=>p.runtime.boot.firstFramePreparation.completed=false,
  ...['frames','programs','geometries','calls'].flatMap(counter=>[p=>p.runtime.boot.firstFramePreparation[counter]=0,p=>p.runtime.boot.firstFramePreparation[counter]='1',p=>p.runtime.boot.firstFramePreparation[counter]=.5]),
  p=>p.runtime.boot.firstFramePreparation.elapsedMs=NaN,
 ]){const f=preparedFixture();edit(f.proof);assert.throws(()=>verifyPreparedWelcome(f.proof,{ready:true}));}
 const f=preparedFixture(),result=verifyPreparedWelcome(f.proof,{ready:true});assert.deepEqual(result.firstFramePreparation,f.proof.runtime.boot.firstFramePreparation);
});
test('automatic warm resources require actual native selection history and exact current registry',()=>{
 const f=preparedFixture(),claire={url:BASE+'textures/characters/claire-hair.webp?v='+BUILD,type:'image'};
 assert.throws(()=>verifyWelcomeStartup(f.proof,{...f.options,requests:[claire]}),/outside exact/);
 verifyWelcomeStartup(f.proof,{...f.options,requests:[claire],choices:[f.proof.choice,{character:'claire',showId:'airshow'}]});
 for(const url of [BASE+'textures/characters/marc-hair.webp?v=stale',BASE+'textures/environments/regatta.webp','https://foreign.test/assets/main-code.js'])assert.throws(()=>verifyWelcomeStartup(f.proof,{...f.options,requests:[{url,type:'script'}]}),/outside exact/);
 const wrong=preparedFixture();wrong.proof.buildId='fedcba654321';assert.throws(()=>verifyWelcomeStartup(wrong.proof,wrong.options));
});
test('missing explicit contract cannot silently bypass old zero-engine proof',()=>{
 const f=preparedFixture();f.proof.warmup.contract='unknown';assert.throws(()=>verifyWelcomeStartup(f.proof,f.options),/evaluated the engine/);
});

function pixelPreparedFixture(){
 const f=preparedFixture(),pack=f.manifest.packs['character:marc'];
 const oldMaps=pack.textureAssets;
 Object.assign(pack,{renderProfile:'pixel14-voxel-v1',expectedTextures:0,textureAssets:[],assets:[...pack.geometryAssets]});
 f.manifest.assets=f.manifest.assets.filter(url=>!oldMaps.includes(url));
 f.proof.runtime.boot.characterAssets={mode:'pixel',profile:'pixel14-voxel-v1',loaded:0,expected:0,failed:[],files:[],geometryReady:true,recipeSHA256:'b'.repeat(64)};
 return f;
}
test('zero-atlas Pixel14 preparation needs its explicit recipe source, registry pack and completed real frame',()=>{
 const f=pixelPreparedFixture();assert.equal(verifyWelcomeStartup(f.proof,{...f.options,ready:true}).stage,'selected-game-ready');
 for(const edit of [
  x=>delete x.proof.runtime.boot.characterAssets.profile,
  x=>x.proof.runtime.boot.characterAssets.profile='unknown-pixel',
  x=>x.proof.runtime.boot.characterAssets.mode='toon',
  x=>x.proof.runtime.boot.characterAssets.geometryReady=false,
  x=>x.proof.runtime.boot.characterAssets.recipeSHA256='label-only',
  x=>x.proof.runtime.boot.characterAssets.loaded=1,
  x=>x.proof.runtime.boot.characterAssets.files=['retired-face.webp'],
  x=>delete x.manifest.packs['character:marc'].renderProfile,
  x=>x.manifest.packs['character:marc'].textureAssets.push('./old-face.webp'),
  x=>x.manifest.packs['character:marc'].geometryAssets=[],
  x=>x.proof.runtime.boot.firstFramePreparation.completed=false,
 ]){const x=pixelPreparedFixture();edit(x);assert.throws(()=>verifyWelcomeStartup(x.proof,{...x.options,ready:true}));}
});

function importTimingFixture(){return{timing:{paint:[{name:'first-contentful-paint',startTime:3112}],elementPaint:[{poster:true,renderTime:3112,width:390,height:844}]},importAt:3132.3,resources:[{url:BASE+'assets/main-current.js',startTime:3133.4},{url:BASE+'assets/player-current.js',startTime:3134}],firstGLAttemptAt:3293.4,warmup:{firstStartedAt:969,welcomePaint:{observedAt:847.4}}};}
test('preload request may precede observed paint while actual import, game resource and GL work remain after it',()=>{
 const f=importTimingFixture(),result=verifyWelcomeImportOrder(f);assert(result.requestIntentAt<result.nativeWelcomeImagePaintAt);assert(result.actualImportAt>result.nativeWelcomeImagePaintAt);assert(result.mainResourceStartAt>result.nativeWelcomeImagePaintAt);
});
test('real import/resource/GL work before native paint is still rejected independently of scheduling intent',()=>{
 for(const edit of [
  f=>f.importAt=3111,f=>f.resources[0].startTime=3111,f=>f.firstGLAttemptAt=3111,
  f=>f.resources.push({url:BASE+'assets/player-eager.js',startTime:3100}),
  f=>f.resources.push({url:BASE+'assets/pixel-player-eager.js',startTime:3100}),
  f=>f.resources.push({url:BASE+'assets/character-marc-eager.js',startTime:3100}),
  f=>f.timing.paint=[],f=>f.timing.elementPaint=[],f=>f.resources=[],
  f=>f.warmup.firstStartedAt=846,f=>f.importAt=NaN,
 ]){const f=importTimingFixture();edit(f);assert.throws(()=>verifyWelcomeImportOrder(f));}
});
