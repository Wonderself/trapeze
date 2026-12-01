import {cp,mkdir,mkdtemp,readdir,readFile,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
import {observeImageBitmapDecodes} from './bitmap_decode_probe.mjs';
import {expectedCharacterTextureCount,requiredCharacterTextureFiles,IS_PIXEL_CHARACTER_PROFILE} from '../game3d/src/character-render-profile.js';
import {menuPrefetchPlan} from '../game3d/src/menu-prefetch.js';
import {readColdMenuProof,verifyWelcomeStartup,verifyPreparedWelcome,hasVisibleWelcomePreload} from './menu_prefetch_contract.mjs';
import {readActiveEnvironment,verifyActiveEnvironment,isEngineResource,observeRuntimePixelCharacter,verifyRuntimeCharacter} from './routine_browser.mjs';

const source=path.resolve(process.argv[2]||'_site');
const localFile=asset=>path.join(source,new URL(asset,'https://asset.test/').pathname.slice(1));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const pixelCharacterProofs=[];
async function playCharacter(page,character,environment='marina'){
 await page.locator(`[data-show="${environment}"]`).click();await page.locator(`.pick[data-char="${character}"]`).click();await page.locator('#playBtn').click();
 await page.waitForFunction(()=>!!window.__game,null,{timeout:60000});
 await page.evaluate(async()=>{await window.__game.whenReady();});
 await page.waitForFunction(character=>window.__game?.state().mode==='playing'&&window.__game.inspectFrame()?.hero?.userData.char===character,character,{timeout:60000});
 const boot=await page.evaluate(()=>window.__game.boot());
 assert.equal(boot.phase,'ready');assert.equal(boot.preparedCharacter,character);assert.equal(boot.characterAssets.expected,expectedCharacterTextureCount(character));assert.equal(boot.characterAssets.loaded,expectedCharacterTextureCount(character));assert.deepEqual(boot.characterAssets.failed,[]);
 const maps=await page.evaluate(()=>{
  const urls=new Set(),hero=window.__game.inspectFrame().hero;
  hero.traverse(object=>{for(const material of Array.isArray(object.material)?object.material:[object.material])if(material)for(const map of[material.map,material.normalMap]){
   const src=map?.image?.currentSrc||map?.image?.src;if(src&&new URL(src,location.href).pathname.startsWith('/textures/characters/'))urls.add(src);
  }});return[...urls];
 });
 assert.equal(maps.length,expectedCharacterTextureCount(character),`${character} must attach only its active real character textures`);
 if(IS_PIXEL_CHARACTER_PROFILE){
  const runtime=await observeRuntimePixelCharacter(page);verifyRuntimeCharacter(runtime,character);
  assert.equal(boot.characterAssets.profile,'pixel14-voxel-v1');assert.equal(boot.characterAssets.geometryReady,true);
  assert.equal(boot.characterAssets.recipeSHA256,runtime.pixelCharacter.recipeSHA256);
  pixelCharacterProofs.push({character,environment,runtime});
 }
 return maps;
}
async function drawableEnvironment(page,manifest,id){
 await page.waitForFunction(id=>{const e=window.__game?.environment();return e?.id===id&&e.assets==='ready'&&e.stage.id===id&&e.stage.status==='ready'&&e.world.activeId===id&&window.__game.loop().renders>0;},id,{timeout:60000});
 const proof=await page.evaluate(readActiveEnvironment),atmospheres=JSON.parse(await readFile(path.join(source,'textures/environments/provenance.json'),'utf8'));
 verifyActiveEnvironment(proof,{atmospheres,precache:manifest,baseURL:new URL('./',page.url()).href});return proof;
}
// Playwright's traffic emulation alone can report online=true after a cached
// SW navigation. Set Chromium's native reported state too, before navigation.
async function setNativeOffline(context,session,offline){
 await context.setOffline(offline);await session.send('Network.enable');
 await session.send('Network.overrideNetworkState',{offline,latency:0,downloadThroughput:-1,uploadThroughput:-1,connectionType:offline?'none':'wifi'});
}
async function welcomeReady(page,{assertEngine=true}={}){
 await page.waitForFunction(()=>document.documentElement.dataset.welcomeReady==='true'&&document.documentElement.dataset.portraits==='ready'&&document.fonts.status==='loaded'&&document.querySelector('#welcomeBackdrop img')?.complete&&document.querySelector('#welcomeBackdrop img')?.naturalWidth>100&&[...document.querySelectorAll('img[data-portrait]')].every(image=>image.complete&&image.naturalWidth>0),null,{timeout:60000});
 if(assertEngine){const proof=await page.evaluate(readColdMenuProof);if(hasVisibleWelcomePreload(proof))verifyPreparedWelcome(proof);else assert.equal(proof.enginePresent,false,'legacy welcome imported the engine before Play');}
}
// Evidence is collected before cold assertions and retained if any later gate fails.
const offlineEvidence={schema:1,status:'NOT_RUN'},offlineEvidenceFile=path.join(path.resolve(process.env.DELIVER_DIR||'game3d/test/out/sw'),'offline-cold-boundary.json');
let evidencePage=null,evidenceRequests=[];
function readOfflineBoundary(){return{url:location.href,timeOrigin:performance.timeOrigin,online:navigator.onLine,initialNetwork:window.__swInitialNetwork,prefetch:window.__menuPrefetch?.snapshot?.()??null,warmup:window.__menuWarmup?.snapshot?.()??null,menu:window.__menuShell?.snapshot?.(),runtimeMode:window.__game?.state().mode,engine:!!window.__game,actor:!!window.__game?.inspectFrame?.()?.hero,glAttempts:window.__swWelcomeGLAttempts,importMarks:performance.getEntriesByName('trapeze-scene-import-start').length,resources:performance.getEntriesByType('resource').map(row=>({url:row.name,type:row.initiatorType,startTime:row.startTime,responseEnd:row.responseEnd}))};}
async function saveOfflineEvidence(){await mkdir(path.dirname(offlineEvidenceFile),{recursive:true});await writeFile(offlineEvidenceFile,JSON.stringify(offlineEvidence,null,2)+'\n');}
const temporary=await mkdtemp(path.join(os.tmpdir(),'trapeze-single-sw-'));
await cp(source,temporary,{recursive:true});
const server=await startStaticServer(temporary);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const originalManifest=JSON.parse(await readFile(path.join(source,'precache-assets.json'),'utf8'));
 assert.equal(originalManifest.version,2,'the welcome/full-game offline contract must be version2');
 assert.equal(originalManifest.packsVersion,1);assert.equal(originalManifest.packOrder.length,7);
 assert(originalManifest.welcome.length>0&&originalManifest.welcome.length<originalManifest.assets.length);
 const context=await browser.newContext({viewport:{width:960,height:560}});
 await context.addInitScript(observeImageBitmapDecodes);
 await context.addInitScript(()=>{window.__swInitialNetwork={online:navigator.onLine,timeOrigin:performance.timeOrigin,at:performance.now()};const native=HTMLCanvasElement.prototype.getContext;window.__swWelcomeGLAttempts=0;HTMLCanvasElement.prototype.getContext=function(kind,...args){if(/^(webgl2?|experimental-webgl)$/.test(kind))__swWelcomeGLAttempts++;return native.call(this,kind,...args);};});
 const page=await context.newPage();evidencePage=page;
 const errors=[],requested=[],requestedResources=[];evidenceRequests=requestedResources;page.on('pageerror',error=>errors.push(error.message));page.on('request',request=>{requested.push(request.url());requestedResources.push({url:request.url(),type:request.resourceType()});});
 await page.goto(`${server.origin}/?lowfx`,{waitUntil:'load'});
 await welcomeReady(page);
 // The worker installs only welcome; the optional client may fetch exact
 // common/selected bytes without evaluating the engine or decoding an actor.
 // Dynamic bootstrap can import main after window.load. Bound the actual
 // installation check so a missed registration fails instead of hanging.
 await page.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated',null,{timeout:60000});
 const coldCache=await page.evaluate(async()=>{const names=await caches.keys(),name=names.find(value=>value.startsWith('trapeze-stars-'));return{name,urls:(await(await caches.open(name)).keys()).map(request=>request.url)};});
 const coldGameAssets=originalManifest.assets.filter(asset=>!originalManifest.welcome.includes(asset)).filter(asset=>coldCache.urls.includes(new URL(asset,server.origin).href));
 const coldProof=await page.evaluate(readColdMenuProof),coldRequestResources=[...requestedResources];
 const coldMenuBytes=verifyWelcomeStartup(coldProof,{manifest:originalManifest,requests:coldRequestResources,cacheURLs:coldCache.urls,cacheName:coldCache.name,menuPrefetchPlan});
 if(!hasVisibleWelcomePreload(coldProof)&&coldProof.prefetch===null)assert.deepEqual(coldGameAssets,[],'legacy cold welcome installed game data before Play');
 const welcomeScripts=await page.evaluate(()=>performance.getEntriesByType('resource').map(entry=>new URL(entry.name).pathname).filter(path=>path.endsWith('.js')));
 if(!hasVisibleWelcomePreload(coldProof)&&coldProof.prefetch===null)assert(welcomeScripts.every(script=>originalManifest.welcome.some(asset=>new URL(asset,server.origin).pathname===script)),'legacy cold welcome downloaded a dynamic engine module');
 const coldCDP=await context.newCDPSession(page);await coldCDP.send('Network.clearBrowserCache');
 // Switch the native browser offline first, then let the real client cancel/drain
 // optional online transfers. Only the following document belongs to this gate.
 await setNativeOffline(context,coldCDP,true);
 await page.waitForFunction(()=>navigator.onLine===false&&(!window.__menuPrefetch||window.__menuPrefetch.snapshot().active===0),null,{timeout:30000,polling:20});
 offlineEvidence.boundary=await page.evaluate(readOfflineBoundary);
 const offlineRequestStart=requested.length;offlineEvidence.requestCursor=offlineRequestStart;offlineEvidence.status='OFFLINE_DRAINED';await saveOfflineEvidence();
 await page.reload({waitUntil:'load'});await welcomeReady(page,{assertEngine:false});
 offlineEvidence.newDocument=await page.evaluate(readOfflineBoundary);offlineEvidence.status='OFFLINE_NEW_DOCUMENT_OBSERVED';await saveOfflineEvidence();
 assert.equal(offlineEvidence.newDocument.online,false,'new offline document is online');assert.equal(offlineEvidence.newDocument.initialNetwork?.online,false,'first script in the offline document reported online');assert.equal(offlineEvidence.newDocument.prefetch?.requested??0,0,'offline document prefetched game bytes');assert(offlineEvidence.newDocument.timeOrigin>offlineEvidence.boundary.timeOrigin,'offline reload did not create a fresh document');
 if(offlineEvidence.newDocument.warmup?.contract==='visible-welcome-preload-v1')verifyPreparedWelcome(await page.evaluate(readColdMenuProof));
 else{assert.equal(offlineEvidence.newDocument.engine,false,'legacy offline welcome imported the engine before Play');assert.equal(offlineEvidence.newDocument.actor,false,'legacy offline welcome constructed an actor');assert.equal(offlineEvidence.newDocument.glAttempts,0,'legacy offline welcome attempted WebGL');assert.equal(offlineEvidence.newDocument.importMarks,0,'legacy offline welcome began the engine import');}
 assert.equal(await page.locator('#playBtn').isEnabled(),true,'cold offline welcome lost its Play control');
 for(const asset of originalManifest.welcome){
  const expected=digest(await readFile(localFile(asset)));
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return{ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`cold offline welcome lost ${asset}`);
 }
 // An unvisited show's poster is intentionally absent from welcome-only cache.
 // Its failed offline request must leave the decoded, visible current still.
 const coldOfflinePosters=[],painted=await page.locator('#welcomeBackdrop img').evaluate(image=>({src:image.currentSrc,width:image.naturalWidth,height:image.naturalHeight})),posterOut=path.resolve(process.env.DELIVER_DIR||'game3d/test/out/sw');
 await mkdir(posterOut,{recursive:true});
 const beforePosterRequests=requested.length;
 for(const show of ['airshow','regatta']){
  await page.locator(`[data-show="${show}"]`).click();
  await page.waitForFunction(show=>document.documentElement.dataset.welcomeEnvironment===show&&document.documentElement.dataset.welcomePosterState==='unavailable',show,{timeout:15000});
  const actual=await page.locator('#welcomeBackdrop img').evaluate(image=>{const box=image.getBoundingClientRect(),style=getComputedStyle(image);return{src:image.currentSrc,width:image.naturalWidth,height:image.naturalHeight,complete:image.complete,visible:style.visibility==='visible'&&style.opacity!=='0'&&box.width>100&&box.height>100,engine:!!window.__game,glAttempts:__swWelcomeGLAttempts};});
  assert.equal(actual.src,painted.src,'a failed offline selection replaced the last decoded poster');assert.equal(actual.width,painted.width);assert.equal(actual.height,painted.height);assert(actual.complete&&actual.visible,'the preserved still is not drawable/visible');
  const menuProof=await page.evaluate(readColdMenuProof);if(hasVisibleWelcomePreload(menuProof))verifyPreparedWelcome(menuProof);else{assert.equal(actual.engine,false);assert.equal(actual.glAttempts,0,'legacy offline menu created a GL context');}
  await page.screenshot({path:path.join(posterOut,`cold-offline-${show}-preserved.png`)});coldOfflinePosters.push({show,...actual});
 }
 const posterRequests=requested.slice(beforePosterRequests).map(url=>new URL(url).pathname);
 assert.deepEqual(posterRequests.filter(url=>/\/assets\/welcome\/(?:airshow|regatta)-/.test(url)),['/assets/welcome/airshow-landscape.webp','/assets/welcome/regatta-landscape.webp'],'selection fetched an alternate/unused poster format');
 offlineEvidence.beforeAssertions=await page.evaluate(readOfflineBoundary);offlineEvidence.offlineRequestResources=requestedResources.slice(offlineRequestStart);offlineEvidence.status='OFFLINE_COLD_ASSERTIONS_PENDING';await saveOfflineEvidence();
 const offlineWelcomeProof=await page.evaluate(readColdMenuProof);
 if(hasVisibleWelcomePreload(offlineWelcomeProof))offlineEvidence.preparedWelcome=verifyWelcomeStartup(offlineWelcomeProof,{manifest:originalManifest,requests:requestedResources.slice(offlineRequestStart),choices:['marina','airshow','regatta'].map(showId=>({character:'marc',showId}))});
 else assert.deepEqual(requested.slice(offlineRequestStart).filter(isEngineResource),[],'legacy offline welcome/show choice requested new 3D resources before Play');
 const eagerCharacters=await page.evaluate(()=>performance.getEntriesByType('resource').filter(entry=>/\/textures\/characters\/[^/]+\.webp/.test(new URL(entry.name).pathname)).map(entry=>entry.name));
 if(!hasVisibleWelcomePreload(offlineWelcomeProof))assert.deepEqual(eagerCharacters,[],'legacy offline welcome fetched character bytes before Play');
 offlineEvidence.status='OFFLINE_COLD_GATES_PASSED';await saveOfflineEvidence();
 await setNativeOffline(context,coldCDP,false);
 await playCharacter(page,'marc');
 await page.waitForFunction(()=>document.documentElement.dataset.offlineGame==='ready',null,{timeout:120000});
 await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
 // Preserve unrelated origin caches; retire both former games' namespaces.
 await page.evaluate(async()=>{
  localStorage.setItem('ts3d_high','12345');
  for(const name of ['unrelated-app-cache','trapeze-2d-old','trapeze-3d-old','trapeze3d-v2','trapeze-stars-v2'])await caches.open(name);
 });
 const initialCaches=await page.evaluate(()=>caches.keys());
 const oldId=initialCaches.find(name=>name.startsWith('trapeze-stars-')&&name!=='trapeze-stars-v2')?.slice('trapeze-stars-'.length);
 assert(oldId,'initial single-game cache was not created');
 // A previous installed worker can still hold unversioned atlases with old UVs.
 // Poison those old keys only, leaving the server and versioned images intact.
 if(IS_PIXEL_CHARACTER_PROFILE){
  const recipe=originalManifest.packs['character:marc'].geometryAssets[0];
  assert.equal(originalManifest.packs['character:marc'].renderProfile,'pixel14-voxel-v1');
  await page.evaluate(async({id,recipe})=>{const cache=await caches.open(`trapeze-stars-${id}`);await cache.put(new URL(recipe,location.href),new Response('OLD_PIXEL_RECIPE',{headers:{'content-type':'text/javascript'}}));if(await(await fetch(recipe)).text()!=='OLD_PIXEL_RECIPE')throw Error('stale pixel recipe fixture is not active');},{id:oldId,recipe});
 }else{
 await page.evaluate(async id=>{
  const cache=await caches.open(`trapeze-stars-${id}`);
  for(const character of ['marc','claire'])await cache.put(new URL(`./textures/characters/${character}-face-color.webp`,location.href),new Response('OLD_ATLAS',{headers:{'content-type':'image/webp'}}));
  if(await(await fetch('./textures/characters/marc-face-color.webp')).text()!=='OLD_ATLAS')throw Error('stale atlas fixture is not active');
 },oldId);
 }
 const html=await readFile(path.join(temporary,'index.html'),'utf8');
 const oldAsset=html.match(/src="\.\/assets\/([^"\s/]+\.js)"/)?.[1];
 assert(oldAsset,'root game has no hashed JS bundle');
 const newAsset='index-redeploy-test.js'; const nextId='single-redeploy-test';
 const offlineManifest=JSON.parse(await readFile(path.join(temporary,'precache-assets.json'),'utf8'));
 const oldCharacterPaths=offlineManifest.assets.filter(asset=>/^\.\/textures\/characters\/[^/?]+\.webp/.test(asset));
 assert.equal(oldCharacterPaths.length,expectedCharacterTextureCount(),'the build must precache all active character images once');
 for(const asset of oldCharacterPaths)assert.equal(new URL(asset,server.origin).searchParams.get('v'),oldId,'character precache and runtime build IDs disagree');
 const jsFiles=(await readdir(path.join(temporary,'assets'),{recursive:true})).filter(file=>file.endsWith('.js')).map(file=>'assets/'+file.split(path.sep).join('/'));
 const renamed=new Map(jsFiles.map(file=>[file,file===`assets/${oldAsset}`?`assets/${newAsset}`:path.posix.join(path.posix.dirname(file),'redeploy-'+path.posix.basename(file))]));
 const names=new Map([...renamed].map(([from,to])=>[path.posix.basename(from),path.posix.basename(to)]));
 assert.equal(names.size,renamed.size,'redeploy fixture requires unique emitted JS basenames');
 const pattern=new RegExp([...names.keys()].map(name=>name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
 const rewrite=value=>value.replace(pattern,name=>names.get(name)).replaceAll(oldId,nextId);
 Object.assign(offlineManifest,JSON.parse(rewrite(JSON.stringify(offlineManifest))));offlineManifest.buildId=nextId;
 await writeFile(path.join(temporary,'precache-assets.json'),JSON.stringify(offlineManifest));
 // Keep the real old controller active while the new game first requests its
 // images. Only registration is deferred; image responses remain native.
 await context.addInitScript(id=>{
  if(sessionStorage.getItem('__redeployWorkerReleased'))return;
  const register=navigator.serviceWorker.register.bind(navigator.serviceWorker),pending=[];
  navigator.serviceWorker.register=(url,options)=>new URL(url,location.href).searchParams.get('v')===id
   ?new Promise((resolve,reject)=>pending.push(()=>register(url,options).then(resolve,reject))):register(url,options);
  window.__releaseRedeployWorker=()=>{sessionStorage.setItem('__redeployWorkerReleased','1');for(const start of pending)start();};
 },nextId);
 const firstTextures=new Map(),firstRecipes=new Map(),responseReads=[];let captureUpgradeTextures=true;
 const recipePaths=new Set(['marc','claire'].flatMap(character=>offlineManifest.packs['character:'+character].geometryAssets).map(asset=>new URL(asset,server.origin).pathname));
 page.on('response',response=>{
  const url=new URL(response.url());
  if(IS_PIXEL_CHARACTER_PROFILE&&captureUpgradeTextures&&recipePaths.has(url.pathname))responseReads.push(response.body().then(bytes=>firstRecipes.set(url.pathname,{hash:digest(bytes),ok:response.ok()})));
  if(!captureUpgradeTextures||!/^\/textures\/characters\/[^/]+\.webp$/.test(url.pathname)||url.searchParams.get('v')!==nextId)return;
  responseReads.push(response.body().then(bytes=>firstTextures.set(url.pathname,{version:url.searchParams.get('v'),hash:digest(bytes),ok:response.ok()})));
 });
 const originals=await Promise.all([...renamed].map(async([from,to])=>({from,to,js:await readFile(path.join(temporary,from),'utf8')})));
 assert(originals.some(file=>file.js.includes(oldId)),'source fingerprint absent from emitted JS');
 for(const file of originals){await mkdir(path.dirname(path.join(temporary,file.to)),{recursive:true});await writeFile(path.join(temporary,file.to),rewrite(file.js));await rm(path.join(temporary,file.from));}
 await writeFile(path.join(temporary,'index.html'),rewrite(html).replace('</body>','<div id="redeploy-marker" hidden>fresh</div></body>'));
 await page.reload({waitUntil:'load'});
 await welcomeReady(page);
 const firstMarcMaps=await playCharacter(page,'marc');
 await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
 await Promise.all(responseReads);
 assert.equal(await page.evaluate(()=>new URL(navigator.serviceWorker.controller.scriptURL).searchParams.get('v')),oldId,'first-upgrade atlas check ran after worker activation');
 for(const asset of oldCharacterPaths.filter(asset=>new URL(asset,server.origin).pathname.includes('/marc-'))){
  const pathname=new URL(asset,server.origin).pathname,received=firstTextures.get(pathname);
  assert(received?.ok&&received.version===nextId&&received.hash===digest(await readFile(localFile(asset))),`first upgraded game used an old/fallback atlas: ${pathname}`);
 }
 assert.equal(firstTextures.size,expectedCharacterTextureCount('marc'),'the first upgraded Marc run must not eagerly fetch Claire');
 if(IS_PIXEL_CHARACTER_PROFILE){
  const asset=offlineManifest.packs['character:marc'].geometryAssets[0],pathname=new URL(asset,server.origin).pathname,received=firstRecipes.get(pathname);
  assert(received?.ok&&received.hash===digest(await readFile(path.join(temporary,pathname.slice(1)))),'first upgraded pixel actor used an old/fallback recipe chunk');
  assert.equal(firstRecipes.size,1,'first upgraded Marc loaded an unselected pixel recipe');
 }

 assert(firstMarcMaps.every(url=>new URL(url).searchParams.get('v')===nextId),'the upgraded Marc material still used an old atlas version');
 captureUpgradeTextures=false;
 await page.evaluate(()=>window.__releaseRedeployWorker());
 await page.waitForFunction(id=>caches.keys().then(keys=>keys.includes(`trapeze-stars-${id}`)),nextId,{timeout:30000});
 // Opening a cache starts installation; it does not mean the new worker has
 // finished downloading all active character maps or retired the old caches.
 // Going offline here must follow the actual activated-controller handoff.
 await page.waitForFunction(id=>{
  const controller=navigator.serviceWorker.controller;
  return controller?.state==='activated'&&new URL(controller.scriptURL).searchParams.get('v')===id;
 },nextId,{timeout:60000});
 await page.waitForFunction(()=>document.documentElement.dataset.offlineGame==='ready',null,{timeout:120000});
 const online=await page.evaluate(()=>({marker:!!document.getElementById('redeploy-marker'),score:localStorage.getItem('ts3d_high'),asset:[...document.scripts].some(s=>s.src.endsWith('index-redeploy-test.js'))}));
 assert(online.marker&&online.asset,'online reload did not use newly built root HTML/bundle');
 assert.equal(online.score,'12345','update lost the player record');
 const installedAssets=offlineManifest.assets.filter(asset=>asset.startsWith('./assets/'));
 assert(installedAssets.some(asset=>asset.endsWith('.js')&&!asset.endsWith(newAsset)),'the lazy player/shared chunks are absent from the offline manifest');
 const cachedMissing=await page.evaluate(async({assets,id})=>{const cache=await caches.open(`trapeze-stars-${id}`);return(await Promise.all(assets.map(async asset=>(await cache.match(asset))?null:asset))).filter(Boolean);},{assets:installedAssets,id:nextId});
 assert.deepEqual(cachedMissing,[],'activation omitted emitted lazy chunks or portrait images');
 const cdp=coldCDP;await cdp.send('Network.clearBrowserCache');
 await setNativeOffline(context,coldCDP,true);
 await page.reload({waitUntil:'load'});
 await welcomeReady(page);
 assert(await page.locator('#redeploy-marker').count(),'offline reload lost latest build');
 const claireMaps=await playCharacter(page,'claire','airshow');
 const offlineEnvironments=[await drawableEnvironment(page,offlineManifest,'airshow')];
 await page.waitForFunction(()=>document.documentElement.dataset.offlineGame==='ready',null,{timeout:120000});
 await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
 for(const url of claireMaps){const parsed=new URL(url);assert(parsed.pathname.includes('/claire-')&&parsed.searchParams.get('v')===nextId,'first offline Claire used another character or an old atlas');}
 // Neither natural biome was opened online. Clear the HTTP cache again so a
 // first Regatta decode must use the installed worker, not a preceding fetch.
 await cdp.send('Network.clearBrowserCache');await page.reload({waitUntil:'load'});await welcomeReady(page);
 await playCharacter(page,'claire','regatta');offlineEnvironments.push(await drawableEnvironment(page,offlineManifest,'regatta'));
 await page.waitForFunction(()=>document.documentElement.dataset.offlineGame==='ready',null,{timeout:120000});
 await page.evaluate(()=>window.__game.setRender(false));
 for(const asset of installedAssets){
  const expected=digest(await readFile(path.join(temporary,new URL(asset,server.origin).pathname.slice(1))));
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return{ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline load lost an emitted chunk/photo ${asset}`);
 }
 for(const id of ['marina','airshow','regatta'])for(const asset of new Set([offlineManifest.packs['environment:'+id].requirements.sky,offlineManifest.packs['environment:'+id].requirements.lighting])){
  const expected=digest(await readFile(localFile(asset))),actual=await page.evaluate(async asset=>{const response=await fetch(asset);const bytes=await response.arrayBuffer();const hash=await crypto.subtle.digest('SHA-256',bytes);return{ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline reload lost the exact ${id} atmosphere`);
 }
 for(const font of ['display','interface']){
  const expected=createHash('sha256').update(await readFile(path.join(source,`fonts/${font}.woff2`))).digest('hex');
  const actual=await page.evaluate(async font=>{const r=await fetch(`./fonts/${font}.woff2`);const hash=await crypto.subtle.digest('SHA-256',await r.arrayBuffer());return {ok:r.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},font);
  assert(actual.ok&&actual.hash===expected,`offline reload lost ${font} typography`);
 }
 const texturePaths=offlineManifest.assets.filter(asset=>asset.startsWith('./textures/'));
 const cachedCharacterFiles=texturePaths.filter(asset=>new URL(asset,server.origin).pathname.startsWith('/textures/characters/')&&asset.split('?')[0].endsWith('.webp')).map(asset=>new URL(asset,server.origin).pathname.split('/').pop());
 assert.deepEqual(cachedCharacterFiles.sort(),requiredCharacterTextureFiles().sort(),'offline manifest must contain exactly the active character maps, without retired atlases');
 for(const asset of texturePaths){
  const expected=digest(await readFile(localFile(asset)));
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return {ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline reload lost character detail ${asset}`);
 }
 const audioPaths=offlineManifest.assets.filter(asset=>asset.startsWith('./audio/foley/')&&asset.endsWith('.wav'));
 assert.equal(audioPaths.length,6,'offline manifest must contain all six local Foley samples');
 for(const asset of audioPaths){
  const expected=createHash('sha256').update(await readFile(path.join(source,asset))).digest('hex');
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return {ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline reload lost Foley sample ${asset}`);
 }
 const crowdPaths=offlineManifest.assets.filter(asset=>asset.startsWith('./audio/crowd/'));
 assert.equal(crowdPaths.filter(asset=>asset.endsWith('.mp3')).length,3,'all three crowd recordings must be available offline');
 assert(crowdPaths.includes('./audio/crowd/CROWD-ASSETS.json'),'offline crowd provenance is missing');
 for(const asset of crowdPaths){
  const expected=digest(await readFile(localFile(asset)));
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return{ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline reload lost crowd recording/provenance ${asset}`);
 }

 await setNativeOffline(context,coldCDP,false);
 const finalCaches=await page.evaluate(()=>caches.keys());
 assert(finalCaches.includes('unrelated-app-cache'),'migration deleted an unrelated cache');
 assert.deepEqual(finalCaches.filter(name=>name.startsWith('trapeze')&&name!=='unrelated-app-cache'),[`trapeze-stars-${nextId}`]);
 if(IS_PIXEL_CHARACTER_PROFILE){
  await mkdir(path.dirname(offlineEvidenceFile),{recursive:true});
  await writeFile(path.join(path.dirname(offlineEvidenceFile),'pixel-recipe-native-proof.json'),JSON.stringify({profile:'pixel14-voxel-v1',firstUpgradeRecipeChunks:firstRecipes.size,poisonedOldRecipeBypassed:true,recordsPreserved:true,actors:pixelCharacterProofs},null,2)+'\n');
 }
 await context.close();
 // Install an actual old scoped worker first, then replace its bytes and update.
 // This exercises the upgrade path rather than merely visiting a redirect.
 for(const scope of ['2d','3d']){
  const workerPath=path.join(temporary,scope,'sw.js');
  const entryPath=path.join(temporary,scope,'index.html');
  const migration=await readFile(workerPath,'utf8');
  const alias=await readFile(entryPath,'utf8');
  const legacyHTML=`<!doctype html><html><body><div id="legacy-install">Old ${scope} game</div><script>navigator.serviceWorker.register('./sw.js')</script></body></html>`;
  await writeFile(entryPath,legacyHTML);
  await writeFile(workerPath,`self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await caches.open('trapeze-${scope}-legacy');await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(Promise.resolve(new Response(${JSON.stringify(legacyHTML)},{headers:{'content-type':'text/html'}})));});`);
  const legacy=await browser.newContext({viewport:{width:960,height:560}});const tab=await legacy.newPage();
  await tab.goto(`${server.origin}/${scope}/?lowfx`);
  await tab.evaluate(()=>navigator.serviceWorker.ready);
  await tab.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert(await tab.locator('#legacy-install').count(),'old installation was not active before migration');
  await tab.evaluate(()=>localStorage.setItem('ts3d_high','54321'));
  await writeFile(entryPath,alias);
  await writeFile(workerPath,migration);
  await tab.evaluate(async()=>{const registration=await navigator.serviceWorker.getRegistration();await registration.update();});
  await tab.waitForURL(url=>url.pathname==='/');
  await welcomeReady(tab);
  assert.equal(await tab.evaluate(()=>localStorage.getItem('ts3d_high')),'54321');
  await tab.evaluate(()=>navigator.serviceWorker.ready);
  await tab.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert(!(await tab.evaluate(()=>caches.keys())).includes(`trapeze-${scope}-legacy`),'legacy scoped cache survived upgrade');
  const legacyCDP=await legacy.newCDPSession(tab);await setNativeOffline(legacy,legacyCDP,true);
  await tab.reload({waitUntil:'load'});
  await welcomeReady(tab);
  await legacy.close();
 }
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({onlineAndOffline:'PASS',coldWelcomeOffline:true,coldOfflinePosters,coldMenuBytes,coldRequestResources,gameBytesCachedBeforePlay:coldGameAssets,engineEvaluatedBeforePlay:coldProof.enginePresent,welcomePreparationContract:coldProof.warmup?.contract||'legacy-byte-only',welcomeCachedAssets:originalManifest.welcome.length,fullGameRequiresVoluntaryPlay:true,cachedPackIds:offlineManifest.packOrder,firstUpgradeVersionedTextures:firstTextures.size,firstOfflineClaireTextures:claireMaps.length,firstOfflineNeverVisitedEnvironments:offlineEnvironments,offlineEmittedAssets:installedAssets.length,staleAtlasBypassed:true,staleAtlasProtocol:IS_PIXEL_CHARACTER_PROFILE?'inactive-atlases-never-requested':'poisoned-atlas-versioned-upgrade',stalePixelRecipeBypassed:IS_PIXEL_CHARACTER_PROFILE,firstUpgradeRecipeChunks:firstRecipes.size,offlineFoleySamples:audioPaths.length,offlineCrowdAssets:crowdPaths.length,renamedBundle:[oldAsset,newAsset],legacyInstallMigration:['2d','3d'],savedRecords:'preserved',finalCaches}));
}catch(error){offlineEvidence.status='FAIL';offlineEvidence.error=error.stack||String(error);offlineEvidence.last=evidencePage?await evidencePage.evaluate(readOfflineBoundary).catch(()=>null):null;offlineEvidence.requests=evidenceRequests;await saveOfflineEvidence().catch(()=>{});throw error;
}finally{await browser.close();await server.close();await rm(temporary,{recursive:true,force:true});}
