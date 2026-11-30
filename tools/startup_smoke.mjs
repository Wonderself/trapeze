// Native wall-clock evidence: the complete welcome shell works without a
// game module, renderer, character, HDR or 3D download. No controlled rAF.
import assert from 'node:assert/strict';
import {observeImageBitmapDecodes} from './bitmap_decode_probe.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
import {LEGACY_RECORDS,readMenuState,readMenuPortraits,verifyMenuPortraits,waitForMenuShell,waitForNativePlay,isEngineResource,readActiveEnvironment,verifyActiveEnvironment} from './routine_browser.mjs';
const root=path.resolve(process.argv[2]||'_site'),out=path.resolve(process.argv[3]||'game3d/test/out/startup');
await mkdir(out,{recursive:true});
const precache=JSON.parse(await readFile(path.join(root,'precache-assets.json'),'utf8'));assert.equal(precache.version,2);
const atmospheres=await readFile(path.join(root,'textures/environments/provenance.json'),'utf8').then(JSON.parse).catch(()=>null);
const hdrPaths=new Set(precache.assets.filter(url=>new URL(url,'https://qa.invalid/').pathname.endsWith('.hdr')).map(url=>new URL(url,'https://qa.invalid/').pathname));
const server=await startStaticServer(root),browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r;});return{promise,resolve};};
const mainGate=deferred(),actorGate=deferred(),hdrGate=deferred();
const report={status:'FAIL',definition:'Native wall-clock Chromium/SwiftShader shell/engine lifecycle and input races. These timings are not physical-phone FPS or VRAM measurements.',runs:[]};
const engineModule=url=>/\/assets\/main-[^/]+\.js$/.test(new URL(url).pathname);
async function instrument(context){
 await context.addInitScript(observeImageBitmapDecodes);
 await context.addInitScript(legacy=>{
  for(const[key,value]of Object.entries(legacy))localStorage.setItem(key,value);
  const get=HTMLCanvasElement.prototype.getContext,contexts=new WeakSet(),raf=requestAnimationFrame,cancel=cancelAnimationFrame,pending=new Set();
  window.__startupGL={attempts:0,count:0,kinds:[]};window.__startupRAF={requested:0,executed:0,pending:0};
  requestAnimationFrame=callback=>{__startupRAF.requested++;let id;id=raf(time=>{pending.delete(id);__startupRAF.pending=pending.size;__startupRAF.executed++;callback(time);});pending.add(id);__startupRAF.pending=pending.size;return id;};
  cancelAnimationFrame=id=>{pending.delete(id);__startupRAF.pending=pending.size;return cancel(id);};
  window.__startupTiming={paint:[],largestContentfulPaint:[],longTasks:[],intents:[]};
  for(const type of['paint','largest-contentful-paint','longtask'])if(PerformanceObserver.supportedEntryTypes?.includes(type))new PerformanceObserver(list=>{
   for(const entry of list.getEntries()){
    const data={startTime:entry.startTime,duration:entry.duration};
    if(type==='largest-contentful-paint')__startupTiming.largestContentfulPaint.push({...data,portrait:entry.element?.dataset?.portrait||null,poster:!!entry.element?.closest?.('#welcomeBackdrop'),url:entry.url||null});
    else if(type==='paint')__startupTiming.paint.push({...data,name:entry.name});else __startupTiming.longTasks.push(data);
   }
  }).observe({type,buffered:true});
  addEventListener('click',event=>{const id=event.target.closest?.('button')?.id;if(['playBtn','dailyBtn'].includes(id))__startupTiming.intents.push({at:performance.now(),id,trusted:event.isTrusted});},true);
  HTMLCanvasElement.prototype.getContext=function(kind,...args){const gl=/^(webgl2?|experimental-webgl)$/.test(kind);if(gl)__startupGL.attempts++;const result=get.call(this,kind,...args);if(gl&&result&&!contexts.has(result)){contexts.add(result);__startupGL.count++;__startupGL.kinds.push(kind);}return result;};
 },LEGACY_RECORDS);
}
async function inspect(page){return page.evaluate(()=>({menu:window.__menuShell?.snapshot?.(),enginePresent:!!window.__game,state:window.__game?.state(),boot:window.__game?.boot?.(),loop:window.__game?.loop?.(),construction:window.__game?.construction?.(),gl:__startupGL,raf:__startupRAF,sceneBoot:document.documentElement.dataset.sceneBoot,menuActive:document.documentElement.dataset.menuActive,
 poster:{src:document.querySelector('#welcomeBackdrop img')?.currentSrc,complete:document.querySelector('#welcomeBackdrop img')?.complete,width:document.querySelector('#welcomeBackdrop img')?.naturalWidth},
 birds:[...document.querySelectorAll('.welcome-bird')].map(b=>({transform:getComputedStyle(b).transform,wings:getComputedStyle(b.querySelector('svg')).transform})),
 infiniteAnimations:document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getTiming().iterations===Infinity).map(a=>({name:a.animationName,bird:!!a.effect.target.closest?.('.welcome-bird')}))}));}
async function recordInitialJS(page){
 const resources=await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>new URL(e.name).pathname.endsWith('.js')).map(e=>({path:new URL(e.name).pathname,startTime:e.startTime,responseEnd:e.responseEnd,transferSize:e.transferSize,encodedBodySize:e.encodedBodySize})));
 const files=[];for(const file of[...new Set(resources.map(e=>e.path))]){const bytes=await readFile(path.join(root,file.replace(/^\//,'')));assert(!/THREE\.WebGLRenderer|THREE\.WebGLProgram/.test(bytes.toString('utf8')),'welcome JavaScript contains the Three renderer implementation');files.push({path:file,bytes:bytes.length,gzipBytes:gzipSync(bytes).length,sha256:createHash('sha256').update(bytes).digest('hex')});}
 return{definition:'All JS actually fetched before Play, including shell and shared imports. Local gzip totals are not measured HTTP transfer bytes.',resources,files,totalBytes:files.reduce((sum,f)=>sum+f.bytes,0),totalGzipBytes:files.reduce((sum,f)=>sum+f.gzipBytes,0)};
}
let context;
try{
 context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await instrument(context);
 const errors=[],requests=[];report.active={scenario:'cold shell and latest intent',errors,requests};await context.route('**/*',async route=>{
  const url=route.request().url(),pathname=new URL(url).pathname;requests.push({url,pathname,at:Date.now()});
  if(engineModule(url))await mainGate.promise;
  else if(/\/assets\/player-[^/]+\.js$|\/textures\/characters\/[^/]+\.webp$/.test(pathname))await actorGate.promise;
  else if(hdrPaths.has(pathname))await hdrGate.promise;
  await route.continue();
 });
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'||/Shader Error|THREE\.WebGLProgram|GL_INVALID_OPERATION/i.test(m.text()))errors.push(m.text());});page.on('response',r=>{if(r.status()>=400)errors.push(`HTTP${r.status()} ${r.url()}`);});
 const cdp=await context.newCDPSession(page);await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
 const began=Date.now();await page.goto(server.origin+'/?capture',{waitUntil:'domcontentloaded',timeout:60000});await waitForMenuShell(page);
 await page.waitForFunction(()=>{const img=document.querySelector('#welcomeBackdrop img');return img?.complete&&img.naturalWidth>100;},null,{timeout:10000});
 await page.waitForFunction(()=>__startupTiming.paint.some(p=>p.name==='first-contentful-paint')&&__startupTiming.largestContentfulPaint.some(p=>p.poster||p.portrait),null,{timeout:15000});
 const portraitsReadyWallMs=Date.now()-began;const first=await inspect(page),initialJS=await recordInitialJS(page);assert.equal(first.enginePresent,false);assert.equal(first.gl.attempts,0);assert.equal(first.gl.count,0);assert.deepEqual(requests.filter(r=>isEngineResource(r.url)),[],'welcome requested 3D code/assets');
 const welcomePaths=new Set(['/',...precache.welcome.map(url=>new URL(url,server.origin+'/').pathname)]);assert.deepEqual(requests.filter(r=>!welcomePaths.has(r.pathname)),[],'cold menu requested a resource outside the welcome manifest');
 const photos=verifyMenuPortraits(await page.evaluate(readMenuPortraits));assert.equal(await page.locator('canvas').count(),0,'welcome created a renderer canvas');
 await page.screenshot({path:path.join(out,'cold-menu.png')});const beforeBirds=await inspect(page);await page.waitForTimeout(450);const afterBirds=await inspect(page);
 assert.notDeepEqual(beforeBirds.birds,afterBirds.birds,'CSS birds did not move');assert(afterBirds.infiniteAnimations.length>0&&afterBirds.infiniteAnimations.every(a=>a.bird),'something other than birds keeps animating on the welcome screen');
 await page.screenshot({path:path.join(out,'cold-menu-birds-after.png')});
 // The entire native menu remains interactive while no engine exists.
 await page.locator('.pick[data-char="claire"]').tap();await page.locator('#showChoices [data-show="regatta"]').tap();
 assert.equal((await page.evaluate(readMenuState)).character,'claire');assert.equal((await page.evaluate(readMenuState)).showId,'regatta');
 await page.locator('#settingsBtn').tap();await page.locator('#autoOpenBtn').tap();assert.equal(await page.locator('#autoOpenBtn').getAttribute('aria-pressed'),'false');await page.locator('#autoOpenBtn').tap();
 const muted=await page.locator('#muteBtn').getAttribute('aria-pressed');await page.locator('#muteBtn').tap();assert.notEqual(await page.locator('#muteBtn').getAttribute('aria-pressed'),muted);await page.locator('#muteBtn').tap();
 await page.locator('#recordsDetails summary').tap();const archive=await page.locator('.previous-record').evaluateAll(rows=>rows.map(r=>`${r.dataset.version}:${r.dataset.show}`).sort());
 assert.deepEqual(archive,[1,2].flatMap(v=>['marina','airshow','regatta'].map(id=>`${v}:${id}`)).sort());await page.locator('#settingsClose').tap();
 assert.equal((await inspect(page)).enginePresent,false);assert.deepEqual(requests.filter(r=>isEngineResource(r.url)),[],'a menu setting/score/selection loaded the engine');
 const beforeIntent=await inspect(page);await page.locator('.pick[data-char="marc"]').tap();await page.locator('#showChoices [data-show="marina"]').tap();await page.locator('#playBtn').tap();
 await page.waitForFunction(()=>__menuShell.snapshot().pending,null,{timeout:10000});
 await page.locator('.pick[data-char="claire"]').tap();await page.locator('#showChoices [data-show="airshow"]').tap();
 const box=await page.locator('#playBtn').boundingBox();assert(box);for(let i=0;i<3;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 const heldMain=await inspect(page);assert(await page.locator('#sceneStatus').isVisible());assert.equal(await page.locator('#playBtn').getAttribute('aria-busy'),'true');assert.equal(heldMain.enginePresent,false);assert.equal(heldMain.gl.attempts,0);assert.equal(requests.filter(r=>engineModule(r.url)).length,1,'duplicate Play imported main more than once');
 await page.screenshot({path:path.join(out,'pending-main-latest-claire.png')});mainGate.resolve();
 await page.waitForFunction(()=>!!window.__game,null,{timeout:60000});const heldActor=await inspect(page);assert.equal(heldActor.state.mode,'menu','gameplay started before the chosen actor was ready');assert.equal(heldActor.gl.count,1);
 actorGate.resolve();hdrGate.resolve();const ready=await waitForNativePlay(page,{tick:'',character:'claire'});const playing=await inspect(page);
 assert.equal(playing.state.score,0);assert.equal(playing.state.lives,3);assert.equal(playing.state.releaseCount,0);assert.equal(await page.evaluate(()=>__game.showProgramme().snapshot.id),'airshow','the most recent show intent was ignored');
 assert.equal(playing.gl.count,1);
 const environment=atmospheres?verifyActiveEnvironment(await page.evaluate(readActiveEnvironment),{atmospheres,precache,baseURL:server.origin+'/'}):null;
 if(!atmospheres)await page.waitForFunction(()=>['gameAssets','coastalTextures','coastalLighting','coastalFacade'].every(key=>document.documentElement.dataset[key]==='ready'),null,{timeout:60000});
 const runId=await page.evaluate(()=>__game.showProgramme().snapshot.runId);await page.waitForTimeout(250);assert.equal(await page.evaluate(()=>__game.showProgramme().snapshot.runId),runId,'duplicate Play taps created multiple runs');
 await page.locator('#pauseBtn').tap();await page.locator('#pauseMenuBtn').tap();await page.waitForFunction(()=>__game.state().mode==='menu'&&!__game.loop().scheduled,null,{timeout:10000});await page.waitForTimeout(150);
 const stopped=await inspect(page);await page.waitForTimeout(450);const stoppedAfter=await inspect(page);
 assert.deepEqual(stoppedAfter.loop,stopped.loop,'engine frames/renders continued behind the returned welcome screen');assert.equal(stoppedAfter.raf.executed,stopped.raf.executed,'application rAF callbacks continued in the returned menu');assert.equal(stoppedAfter.raf.pending,0);assert.equal(stoppedAfter.gl.count,1);
 await page.screenshot({path:path.join(out,'returned-menu-stopped-loop.png')});
 await page.locator('.pick[data-char="marc"]').tap();await page.locator('#showChoices [data-show="marina"]').tap();await page.locator('#settingsBtn').tap();await page.locator('#dailyBtn').tap();
 const dailyReady=await waitForNativePlay(page,{tick:'',character:'marc'});assert(await page.evaluate(()=>__game.daily().active));assert.equal(await page.evaluate(()=>__game.showProgramme().snapshot.id),'marina');assert.equal(requests.filter(r=>engineModule(r.url)).length,1,'warm Daily reimported the engine');
 const timing=await page.evaluate(()=>({...__startupTiming,marks:performance.getEntriesByType('mark').map(e=>({name:e.name,startTime:e.startTime})),resources:performance.getEntriesByType('resource').map(e=>({url:e.name,startTime:e.startTime,responseEnd:e.responseEnd}))}));
 const firstIntent=timing.intents[0],fcp=timing.paint.find(p=>p.name==='first-contentful-paint'),photoPaint=timing.largestContentfulPaint.find(p=>p.poster||p.portrait),firstMain=timing.resources.find(r=>/\/assets\/main-[^/]+\.js$/.test(new URL(r.url).pathname));
 assert(firstIntent?.trusted&&fcp&&photoPaint&&fcp.startTime<firstIntent.at&&photoPaint.startTime<firstIntent.at,'welcome photos were not painted before the first real Play intent');assert(firstMain&&firstMain.startTime>=firstIntent.at,'main was prefetched before Play');
 assert.deepEqual(errors,[]);report.runs.push({kind:'cold interactive shell, deferred engine, latest intent, warm Daily and stopped return loop',status:'PASS',portraitsReadyWallMs,photos,initialJavaScript:initialJS,first,beforeBirds,afterBirds,archive,beforeIntent,heldMain,heldActor,ready,playing,environment,stopped,stoppedAfter,dailyReady,timing,errors,requests});
 await context.close();context=null;
 // A real failed import is visible/retryable. No invented bootstrap object.
 context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await instrument(context);let failedMain=false;const retryRequests=[],retryErrors=[],expectedNetworkErrors=[];
 await context.route('**/*',async route=>{const url=route.request().url();retryRequests.push(url);if(engineModule(url)&&!failedMain){failedMain=true;await route.fulfill({status:503,contentType:'application/javascript',body:'/* deliberate test-only import failure */'});return;}await route.continue();});
 const retryPage=await context.newPage();report.active={scenario:'failed import retry',errors:retryErrors,requests:retryRequests,expectedNetworkErrors};retryPage.on('pageerror',e=>retryErrors.push(e.message));retryPage.on('console',m=>{if(m.type()==='error'){if(/503|Failed to fetch dynamically imported module/.test(m.text()))expectedNetworkErrors.push(m.text());else retryErrors.push(m.text());}});
 await retryPage.goto(server.origin+'/?lowfx',{waitUntil:'domcontentloaded',timeout:60000});await waitForMenuShell(retryPage);await retryPage.locator('#playBtn').tap();
 await retryPage.waitForFunction(()=>document.documentElement.dataset.sceneBoot==='error'&&!!__menuShell.snapshot().error,null,{timeout:15000});const failed=await inspect(retryPage);assert.equal(failed.enginePresent,false);assert.equal(failed.gl.count,0);assert(/RETRY/i.test(await retryPage.locator('#playBtn').innerText()));assert(await retryPage.locator('#sceneStatus').isVisible());
 await retryPage.screenshot({path:path.join(out,'failed-import-retry.png')});await retryPage.locator('#playBtn').tap();const recovered=await waitForNativePlay(retryPage,{tick:'',character:'marc'});assert.equal((await inspect(retryPage)).gl.count,1);assert(failedMain&&retryRequests.filter(engineModule).length>=2,'retry did not make a real second import request');assert.deepEqual(retryErrors,[]);
 report.runs.push({kind:'real failed main import and native retry',status:'PASS',failed,recovered,requests:retryRequests,expectedNetworkErrors,errors:retryErrors});await context.close();context=null;report.status='PASS';
}catch(error){report.error=error.stack||error.message;process.exitCode=1;}
finally{mainGate.resolve();actorGate.resolve();hdrGate.resolve();await context?.close();await browser.close();await server.close();await writeFile(path.join(out,'startup.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,runs:report.runs.map(r=>({kind:r.kind,status:r.status})),error:report.error,report:path.join(out,'startup.json')}));}
