// CPU assertions shared by native QA. Downloaded bytes never prove decoded
// actors, an evaluated engine, GPU residency or a complete offline game.
import assert from 'node:assert/strict';

export function readColdMenuProof(){
 const game=window.__game;
 const routine=window.__routineGL,startup=window.__startupGL;
 return{
  documentURL:location.href,baseURL:document.baseURI,
  buildId:document.querySelector('meta[name="trapeze-build"]')?.content,
  menu:window.__menuShell?.snapshot?.(),prefetch:window.__menuPrefetch?.snapshot?.()??null,
  choice:{character:document.querySelector('.pick[aria-pressed="true"]')?.dataset.char,showId:document.querySelector('#showChoices [aria-pressed="true"]')?.dataset.show},
  enginePresent:!!game,actorPresent:!!game?.inspectFrame?.()?.hero,canvasCount:document.querySelectorAll('canvas').length,
  gl:routine??(startup?{attempts:startup.attempts,contexts:startup.count,firstAttemptAt:startup.firstAttemptAt??null}:{attempts:window.__swWelcomeGLAttempts,contexts:null}),
  importMarks:performance.getEntriesByName('trapeze-scene-import-start').length,
  readyMarks:performance.getEntriesByName('trapeze-scene-ready').length,
  importTimes:performance.getEntriesByName('trapeze-scene-import-start').map(entry=>entry.startTime),
  warmup:window.__menuWarmup?.snapshot?.()??null,
  runtime:game?{state:game.state?.(),boot:game.boot?.(),loop:game.loop?.(),environment:game.environment?.()}:null,
  menuVisible:!document.getElementById('menu')?.classList.contains('hidden'),
  appVisible:getComputedStyle(document.getElementById('app')).visibility!=='hidden',
  resources:performance.getEntriesByType('resource').map(entry=>({url:entry.name,type:entry.initiatorType})),
 };
}

// Swift13 deliberately replaces the old byte-only contract. Historical
// snapshots still pass through the unchanged strict zero-execution guard.
export const VISIBLE_WELCOME_PRELOAD_CONTRACT='visible-welcome-preload-v1';
export function hasVisibleWelcomePreload(proof){return proof?.warmup?.contract===VISIBLE_WELCOME_PRELOAD_CONTRACT;}

// Requesting preload is an intention, not engine execution. Native paint is
// compared with the actual dynamic-import mark, resource starts and GL call.
export function verifyWelcomeImportOrder({timing,importAt,resources,firstGLAttemptAt,warmup}={}){
 const fcp=timing?.paint?.find(entry=>entry.name==='first-contentful-paint'&&Number.isFinite(entry.startTime)&&entry.startTime>=0);
 const image=timing?.elementPaint?.find(entry=>(entry.poster||entry.portrait)&&Number.isFinite(entry.renderTime)&&entry.renderTime>0&&entry.width>0&&entry.height>0);
 assert(fcp&&image,'actual native welcome paint evidence is missing');
 const paintAt=Math.max(fcp.startTime,image.renderTime);
 assert(Number.isFinite(importAt)&&importAt>=paintAt,'actual engine import began before the native welcome paint');
 assert(Number.isFinite(firstGLAttemptAt)&&firstGLAttemptAt>=paintAt,'actual WebGL work began before the native welcome paint');
 assert(Array.isArray(resources),'actual resource timing entries are missing');
 const pathname=row=>new URL(row.url,'https://qa.invalid/').pathname;
 const mains=resources.filter(row=>/\/assets\/main-[^/]+\.js$/.test(pathname(row)));
 assert(mains.length>0,'actual dynamic main resource was not observed');
 const gameRows=resources.filter(row=>/\/assets\/(?:main|(?:pixel-)?player|scene|three|environment|character-(?:marc|claire))(?:-[^/]+)?\.js$|\/textures\/(?:characters|coast|environments|geology)\/|\/models\/|\/sky\/|\/audio\/(?:foley|crowd)\/|\.hdr$/.test(pathname(row)));
 for(const row of [...mains,...gameRows])assert(Number.isFinite(row.startTime)&&row.startTime>=paintAt,'an actual game resource began before the native welcome paint');
 assert(Number.isFinite(warmup?.welcomePaint?.observedAt)&&Number.isFinite(warmup?.firstStartedAt)&&warmup.firstStartedAt>=warmup.welcomePaint.observedAt,'preload request preceded its declared visible render opportunity');
 return{requestIntentAt:warmup.firstStartedAt,renderOpportunityAt:warmup.welcomePaint.observedAt,nativeFirstContentfulPaintAt:fcp.startTime,nativeWelcomeImagePaintAt:image.renderTime,actualImportAt:importAt,mainResourceStartAt:Math.min(...mains.map(row=>row.startTime)),earliestGameResourceAt:Math.min(...gameRows.map(row=>row.startTime)),firstGLAttemptAt,meaning:'Native paint precedes actual engine import, game resource requests and GL; scheduling the preload intention is recorded separately.'};
}

export function verifyPreparedWelcome(proof,{ready=false,fresh=true}={}){
 assert.equal(proof.warmup?.contract,VISIBLE_WELCOME_PRELOAD_CONTRACT,'explicit prepared-welcome contract required');
 assert.equal(proof.menuVisible,true,'automatic warming hid the interactive menu');
 assert.equal(proof.appVisible,false,'automatic warming exposed the game canvas');
 assert.equal(proof.menu?.pending,false,'automatic warming manufactured a PLAY intention');
 assert.notEqual(proof.menu?.phase,'playing','automatic warming started a run');
 assert.equal(proof.choice.character,proof.menu?.character);assert.equal(proof.choice.showId,proof.menu?.showId);
 assert(proof.canvasCount<=1,'warming created duplicate rendering canvases');
 assert(proof.gl?.contexts===null||proof.gl?.contexts<=1,'warming created duplicate WebGL contexts');
 assert(proof.readyMarks<=1,'warming completed the engine more than once');
 if(proof.enginePresent){
  assert.equal(proof.runtime?.state?.mode,'menu','automatic warming advanced gameplay');
  if(fresh){assert.equal(proof.runtime.state.score,0);assert.equal(proof.runtime.state.releaseCount,0);assert.equal(proof.runtime.state.lives,3);}
 }
 if(ready){
  assert.equal(proof.warmup.phase,'ready','selected welcome preparation is incomplete');
  assert.equal(proof.menu?.warmup?.version,1);assert.equal(proof.menu.warmup.phase,'ready');
  assert.equal(proof.menu.warmup.character,proof.choice.character);assert.equal(proof.menu.warmup.showId,proof.choice.showId);
  assert.equal(proof.enginePresent,true);assert.equal(proof.canvasCount,1);assert(proof.importMarks>=1);assert.equal(proof.readyMarks,1);
  if(proof.gl.contexts!==null)assert.equal(proof.gl.contexts,1);
  const boot=proof.runtime.boot,environment=proof.runtime.environment;
  assert.equal(boot?.phase,'preloaded');assert.equal(boot.pendingPlay,false);assert.equal(boot.preparedCharacter,proof.choice.character);
  assert(typeof boot.preparedActorUUID==='string'&&boot.preparedActorUUID.length>20,'actual prepared actor UUID is missing');
  assert(/^[a-f0-9]{64}$/.test(boot.preparedIdentityHash||''),'actual prepared actor source identity is missing');
  assert(Number.isInteger(boot.preparedCount)&&boot.preparedCount>=1&&boot.preparedCount<=2,'preparation built an unbounded actor pool');
  const assets=boot.characterAssets,pixel=assets?.profile==='pixel14-voxel-v1';
  if(pixel){
   assert.equal(assets.mode,'pixel');assert.equal(assets.loaded,0);assert.equal(assets.expected,0);assert.deepEqual(assets.files,[]);
   assert.equal(assets.geometryReady,true,'zero-atlas Pixel14 must have its actual recipe geometry ready');
   assert(/^[a-f0-9]{64}$/.test(assets.recipeSHA256||''),'zero-atlas Pixel14 lacks its current recipe source hash');
  }else assert(assets?.loaded>0,'non-Pixel character assets cannot claim readiness with zero maps');
  assert.equal(assets.loaded,assets.expected);assert.deepEqual(assets.failed,[]);
  const firstFrame=boot.firstFramePreparation;
  assert.equal(firstFrame?.completed,true,'compile-only preparation did not complete the actual hidden game frame');
  for(const counter of ['frames','programs','geometries','calls'])assert(Number.isInteger(firstFrame[counter])&&firstFrame[counter]>0,`hidden first frame lacks actual positive ${counter}`);
  assert(Number.isFinite(firstFrame.elapsedMs)&&firstFrame.elapsedMs>=0,'hidden first-frame completion timing was not observed');
  assert.equal(environment?.id,proof.choice.showId);assert.equal(environment.assets,'ready');assert.equal(environment.world?.activePacks,1);assert.equal(environment.stage?.status,'ready');
  assert.equal(proof.runtime.loop?.scheduled,false,'ready welcome kept the gameplay loop running');
 }
 return{contract:VISIBLE_WELCOME_PRELOAD_CONTRACT,stage:ready?'selected-game-ready':'interactive-welcome',choice:proof.choice,warmup:proof.warmup,enginePresent:proof.enginePresent,gl:proof.gl,...(ready?{firstFramePreparation:proof.runtime.boot.firstFramePreparation}:{})};
}

export function verifyWelcomeStartup(proof,options={}){
 if(!hasVisibleWelcomePreload(proof))return verifyColdMenuPrefetch(proof,options);
 const {manifest,requests=[],cacheURLs=[],cacheName,choices=[proof.choice]}=options;
 const result=verifyPreparedWelcome(proof,options);assert.equal(manifest?.version,2);assert.equal(proof.buildId,manifest.buildId);
 if(proof.runtime?.boot?.characterAssets?.profile==='pixel14-voxel-v1'){
  const pack=manifest.packs?.['character:'+proof.choice.character];
  assert.equal(pack?.renderProfile,'pixel14-voxel-v1','zero-atlas readiness requires its explicit selected Pixel14 registry pack');
  assert.equal(pack.expectedTextures,0);assert.deepEqual(pack.textureAssets,[]);
  assert(Array.isArray(pack.geometryAssets)&&pack.geometryAssets.length===1,'Pixel14 requires its actual selected recipe chunk');
 }
 if(cacheName!==undefined)assert.equal(cacheName,'trapeze-stars-'+manifest.buildId);
 const base=new URL(proof.baseURL),allowed=new Set([new URL(proof.documentURL).href,new URL('./precache-assets.json',base).href]);
 const add=route=>{assert(typeof route==='string'&&manifest.assets.includes(route),'preparation pack escaped exact registry');const url=new URL(route,base);assert.equal(url.origin,base.origin);assert(url.pathname.startsWith(new URL('.',base).pathname));allowed.add(url.href);};
 for(const route of manifest.welcome)add(route);
 for(const choice of choices){
  assert(['marc','claire'].includes(choice.character)&&['marina','airshow','regatta'].includes(choice.showId),'unknown actual native selection');
  for(const id of ['shared','character:'+choice.character,'environment:'+choice.showId]){
   const pack=manifest.packs?.[id];assert(pack?.assets,'selected preparation pack is missing');for(const route of pack.assets)add(route);
  }
 }
 for(const [label,rows]of [['request',requests],['document resource',proof.resources],['cache',cacheURLs]])for(const row of rows){const url=new URL(typeof row==='string'?row:row.url,base).href;assert(allowed.has(url),`${label}: URL outside exact welcome/actual selected preparation packs: ${url}`);}
 return{...result,buildId:manifest.buildId,authorizedChoices:choices,requests:requests.length,documentResources:proof.resources.length};
}

export function verifyColdMenuPrefetch(proof,{manifest,requests=[],cacheURLs=[],cacheName,menuPrefetchPlan}={}){
 assert.equal(proof.enginePresent,false,'cold menu evaluated the engine');
 assert.equal(proof.actorPresent,false,'cold menu constructed an actor');
 assert.equal(proof.canvasCount,0,'cold menu created a rendering canvas');
 assert.equal(proof.gl?.attempts,0,'cold menu attempted WebGL');
 assert(proof.gl.contexts===0||proof.gl.contexts===null,'cold menu created WebGL');
 assert.equal(proof.importMarks,0,'cold menu began the real engine import');
 assert.equal(manifest?.version,2,'cold menu lacks its exact offline registry');
 if(cacheName!==undefined)assert.equal(cacheName,'trapeze-stars-'+manifest.buildId,'cold cache belongs to another release');
 const base=new URL(proof.baseURL),documentURL=new URL(proof.documentURL);
 assert.equal(documentURL.origin,base.origin);
 const welcome=new Set([documentURL.href,...manifest.welcome.map(url=>{const resolved=new URL(url,base);assert.equal(resolved.origin,base.origin,'foreign welcome resource');assert(resolved.pathname.startsWith(new URL('.',base).pathname),'welcome resource escaped site root');return resolved.href;})]);
 const registry=new URL('./precache-assets.json',base).href,optional=new Set();
 if(proof.prefetch!==null){
  assert.equal(proof.prefetch.kind,'byte-prefetch');
  assert.match(manifest.buildId,/^[a-f0-9]{12}$/);
  assert.equal(proof.buildId,manifest.buildId,'HTML and registry builds differ');
  assert.equal(proof.prefetch.buildId,manifest.buildId,'prefetch snapshot belongs to another build');
  assert.equal(proof.menu?.character,proof.choice.character,'DOM and shell character differ');
  assert.equal(proof.menu?.showId,proof.choice.showId,'DOM and shell show differ');
  assert.equal(proof.prefetch.character,proof.choice.character,'prefetch and current character differ');
  assert.equal(proof.prefetch.showId,proof.choice.showId,'prefetch and current show differ');
  assert.equal(typeof menuPrefetchPlan,'function','use the actual runtime prefetch plan');
  for(const row of menuPrefetchPlan(manifest,proof.choice,manifest.buildId,base.href))optional.add(row.url);
 }
 const allowed=new Set([...welcome,...optional]);if(proof.prefetch!==null)allowed.add(registry);
 const check=(rows,label)=>{
  for(const row of rows){
   const value=typeof row==='string'?{url:row}:row,url=new URL(value.url,base).href;
   assert(allowed.has(url),`${label}: URL outside exact welcome/selected prefetch plan: ${url}`);
   if(!welcome.has(url)&&(optional.has(url)||url===registry))assert.equal(value.type,'fetch',`${label}: optional bytes require an explicit fetch resource type`);
  }
 };
 check(requests,'request');check(proof.resources,'document resource');
 for(const url of cacheURLs)assert(allowed.has(new URL(url,base).href)||new URL(url,base).href===registry,'cold cache contains an unapproved/full-ready resource: '+url);
 return{kind:proof.prefetch===null?'legacy-zero-game-bytes':'exact-selected-byte-prefetch',buildId:manifest.buildId,choice:proof.choice,optionalURLs:[...optional],requests:requests.length,documentResources:proof.resources.length};
}
