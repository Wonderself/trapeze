// Native wall-clock evidence: static welcome paints first, then the actual
// selected game warms automatically. Only trusted PLAY begins gameplay.
import assert from 'node:assert/strict';
import {observeImageBitmapDecodes} from './bitmap_decode_probe.mjs';
import {readColdMenuProof,verifyWelcomeStartup,verifyPreparedWelcome,verifyWelcomeImportOrder} from './menu_prefetch_contract.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
import {LEGACY_RECORDS,readMenuState,readMenuPortraits,verifyMenuPortraits,waitForMenuShell,waitForPreparedWelcome,waitForNativePlay,isEngineResource,readActiveEnvironment,verifyActiveEnvironment} from './routine_browser.mjs';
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
async function instrument(context,{saveData=true,effectiveType='4g'}={}){
 await context.addInitScript(({saveData,effectiveType})=>{const connection=Object.assign(new EventTarget(),{saveData,effectiveType,downlink:effectiveType==='3g'?1:10,rtt:effectiveType==='3g'?550:30});Object.defineProperty(navigator,'connection',{configurable:true,value:connection});window.__startupNetworkFixture={saveData,effectiveType,downlink:connection.downlink,rtt:connection.rtt};},{saveData,effectiveType});
 await context.addInitScript(observeImageBitmapDecodes);
 await context.addInitScript(legacy=>{
  for(const[key,value]of Object.entries(legacy))localStorage.setItem(key,value);
  const get=HTMLCanvasElement.prototype.getContext,contexts=new WeakSet(),raf=requestAnimationFrame,cancel=cancelAnimationFrame,pending=new Set();
  window.__startupGL={attempts:0,count:0,kinds:[],firstAttemptAt:null};window.__startupRAF={requested:0,executed:0,pending:0};
  requestAnimationFrame=callback=>{__startupRAF.requested++;let id;id=raf(time=>{pending.delete(id);__startupRAF.pending=pending.size;__startupRAF.executed++;callback(time);});pending.add(id);__startupRAF.pending=pending.size;return id;};
  cancelAnimationFrame=id=>{pending.delete(id);__startupRAF.pending=pending.size;return cancel(id);};
  window.__startupTiming={paint:[],largestContentfulPaint:[],elementPaint:[],longTasks:[],intents:[]};
  for(const type of['paint','largest-contentful-paint','element','longtask'])if(PerformanceObserver.supportedEntryTypes?.includes(type))new PerformanceObserver(list=>{
   for(const entry of list.getEntries()){
    const data={startTime:entry.startTime,duration:entry.duration};
    if(type==='largest-contentful-paint')__startupTiming.largestContentfulPaint.push({...data,portrait:entry.element?.dataset?.portrait||null,poster:!!entry.element?.closest?.('#welcomeBackdrop'),url:entry.url||null});
    else if(type==='element')__startupTiming.elementPaint.push({...data,identifier:entry.identifier,renderTime:entry.renderTime,loadTime:entry.loadTime,portrait:entry.element?.dataset?.portrait||null,poster:!!entry.element?.closest?.('#welcomeBackdrop'),url:entry.url||null,width:entry.intersectionRect?.width||0,height:entry.intersectionRect?.height||0});
    else if(type==='paint')__startupTiming.paint.push({...data,name:entry.name});else __startupTiming.longTasks.push(data);
   }
  }).observe({type,buffered:true});
  addEventListener('click',event=>{const id=event.target.closest?.('button')?.id;if(['playBtn','dailyBtn'].includes(id))__startupTiming.intents.push({at:performance.now(),id,trusted:event.isTrusted});},true);
  HTMLCanvasElement.prototype.getContext=function(kind,...args){const gl=/^(webgl2?|experimental-webgl)$/.test(kind);if(gl){__startupGL.attempts++;__startupGL.firstAttemptAt??=performance.now();}const result=get.call(this,kind,...args);if(gl&&result&&!contexts.has(result)){contexts.add(result);__startupGL.count++;__startupGL.kinds.push(kind);}return result;};
 },LEGACY_RECORDS);
}
async function inspect(page){return page.evaluate(()=>({menu:window.__menuShell?.snapshot?.(),prefetch:window.__menuPrefetch?.snapshot?.(),warmup:window.__menuWarmup?.snapshot?.(),networkPolicyFixture:window.__startupNetworkFixture,enginePresent:!!window.__game,state:window.__game?.state(),boot:window.__game?.boot?.(),loop:window.__game?.loop?.(),construction:window.__game?.construction?.(),gl:__startupGL,raf:__startupRAF,sceneBoot:document.documentElement.dataset.sceneBoot,menuActive:document.documentElement.dataset.menuActive,
 poster:{src:document.querySelector('#welcomeBackdrop img')?.currentSrc,complete:document.querySelector('#welcomeBackdrop img')?.complete,width:document.querySelector('#welcomeBackdrop img')?.naturalWidth},
 birds:[...document.querySelectorAll('.welcome-bird')].map(b=>({transform:getComputedStyle(b).transform,wings:getComputedStyle(b.querySelector('svg')).transform})),
 infiniteAnimations:document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getTiming().iterations===Infinity).map(a=>({name:a.animationName,bird:!!a.effect.target.closest?.('.welcome-bird')}))}));}
async function recordInitialJS(page){
 const resources=await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>new URL(e.name).pathname.endsWith('.js')&&e.initiatorType==='script'&&e.startTime<(performance.getEntriesByName('trapeze-scene-import-start')[0]?.startTime??Infinity)).map(e=>({path:new URL(e.name).pathname,initiatorType:e.initiatorType,startTime:e.startTime,responseEnd:e.responseEnd,transferSize:e.transferSize,encodedBodySize:e.encodedBodySize})));
 const files=[];for(const file of[...new Set(resources.map(e=>e.path))]){const bytes=await readFile(path.join(root,file.replace(/^\//,'')));assert(!/THREE\.WebGLRenderer|THREE\.WebGLProgram/.test(bytes.toString('utf8')),'welcome JavaScript contains the Three renderer implementation');files.push({path:file,bytes:bytes.length,gzipBytes:gzipSync(bytes).length,sha256:createHash('sha256').update(bytes).digest('hex')});}
 return{definition:'Welcome JavaScript requested before the first automatic engine import; background game requests are reported separately. Local gzip totals are not HTTP transfer bytes.',resources,files,totalBytes:files.reduce((sum,f)=>sum+f.bytes,0),totalGzipBytes:files.reduce((sum,f)=>sum+f.gzipBytes,0)};
}
let context,activePage;
try{
 // The normal arrival prepares the actual selected game, without a gesture.
 // Do not route these requests: native HTTP/SW caching remains available.
 context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'allow'});await instrument(context,{saveData:false});
 const preloadPage=await context.newPage();activePage=preloadPage;const preloadErrors=[],preloadRequests=[];report.active={scenario:'automatic selected game preparation before PLAY',errors:preloadErrors,requests:preloadRequests};
 preloadPage.on('pageerror',error=>preloadErrors.push(error.message));preloadPage.on('request',request=>preloadRequests.push({url:request.url(),type:request.resourceType()}));preloadPage.on('console',message=>{if(message.type()==='error'||/Shader Error|THREE\.WebGLProgram|GL_INVALID_OPERATION/i.test(message.text()))preloadErrors.push(message.text());});preloadPage.on('response',response=>{if(response.status()>=400)preloadErrors.push(`HTTP${response.status()} ${response.url()}`);});
 await preloadPage.goto(server.origin+'/',{waitUntil:'domcontentloaded',timeout:60000});await waitForMenuShell(preloadPage);
 await preloadPage.waitForFunction(()=>__startupTiming.paint.some(p=>p.name==='first-contentful-paint')&&__startupTiming.elementPaint.some(p=>(p.poster||p.portrait)&&p.renderTime>0&&p.width>0&&p.height>0),null,{timeout:15000});
 const welcomeBeforeChoice=await preloadPage.evaluate(()=>structuredClone(__startupTiming));report.active.welcomeBeforeChoice=welcomeBeforeChoice;
 await preloadPage.locator('.pick[data-char="claire"]').tap();await preloadPage.locator('#showChoices [data-show="regatta"]').tap();
 const preparedProof=await waitForPreparedWelcome(preloadPage,{tick:''});
 const preparation=verifyWelcomeStartup(preparedProof,{manifest:precache,requests:preloadRequests,choices:[{character:'marc',showId:'marina'},{character:'claire',showId:'marina'},{character:'claire',showId:'regatta'}],ready:true});
 const beforePlay=await inspect(preloadPage);report.active.beforePlay=beforePlay;
 const beforeTiming=await preloadPage.evaluate(()=>({timing:__startupTiming,engineImportMarks:performance.getEntriesByName('trapeze-scene-import-start').length,importAt:performance.getEntriesByName('trapeze-scene-import-start')[0]?.startTime,resources:performance.getEntriesByType('resource').map(r=>({url:r.name,type:r.initiatorType,startTime:r.startTime,responseEnd:r.responseEnd,transferSize:r.transferSize,encodedBodySize:r.encodedBodySize}))}));
 assert.equal(beforeTiming.timing.intents.length,0,'background preparation required a PLAY gesture');assert.equal(beforeTiming.engineImportMarks,1);
 report.active.beforeTiming=beforeTiming;
 const importOrdering=verifyWelcomeImportOrder({timing:beforeTiming.timing,importAt:beforeTiming.importAt,resources:beforeTiming.resources,firstGLAttemptAt:beforePlay.gl.firstAttemptAt,warmup:beforePlay.warmup});report.active.importOrdering=importOrdering;
 const preparedUUID=beforePlay.boot.preparedActorUUID;assert(typeof preparedUUID==='string'&&preparedUUID.length>20,'actual prepared actor UUID missing');
 await preloadPage.waitForTimeout(150);const stillPrepared=await inspect(preloadPage);assert.deepEqual(stillPrepared.loop,beforePlay.loop,'warm menu kept ticking the game');assert.equal(stillPrepared.state.score,0);assert.equal(stillPrepared.state.releaseCount,0);
 await preloadPage.locator('#playBtn').tap();await waitForNativePlay(preloadPage,{tick:'',character:'claire'});const afterPlay=await inspect(preloadPage);
 assert.equal(await preloadPage.evaluate(()=>__game.inspectFrame().hero.uuid),preparedUUID,'PLAY rebuilt the already prepared actor');assert.equal(afterPlay.gl.count,1);assert.equal(afterPlay.state.score,0);assert.equal(afterPlay.state.lives,3);assert.equal(afterPlay.state.releaseCount,0);
 const importEvidence=await preloadPage.evaluate(()=>({intent:__startupTiming.intents[0],mark:performance.getEntriesByName('trapeze-scene-import-start')[0]?.startTime}));assert(importEvidence.intent?.trusted&&importEvidence.mark<importEvidence.intent.at,'the game was not prepared before the real native PLAY');assert.deepEqual(preloadErrors,[]);
 report.runs.push({kind:'paint first, automatic selected game preparation, stopped clock and actual actor reuse by trusted PLAY',status:'PASS',welcomeBeforeChoice,beforePlay,afterPlay,preparation,preparedUUID,beforeTiming,importOrdering,importEvidence,requests:preloadRequests,errors:preloadErrors,hardwarePerformance:'NOT_MEASURED'});await context.close();context=null;
 // The new default also warms on SaveData/3G. Hold its real module response
 // so the static menu and rapid latest-intent input remain observable.
 context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await instrument(context,{saveData:true,effectiveType:'3g'});
 const errors=[],requests=[];report.active={scenario:'cold shell and latest intent',errors,requests};await context.route('**/*',async route=>{
  const url=route.request().url(),pathname=new URL(url).pathname;requests.push({url,pathname,at:Date.now()});
  if(engineModule(url))await mainGate.promise;
  else if(/\/assets\/(?:pixel-)?player-[^/]+\.js$|\/assets\/character-(?:marc|claire)-[^/]+\.js$|\/textures\/characters\/[^/]+\.webp$/.test(pathname))await actorGate.promise;
  else if(hdrPaths.has(pathname))await hdrGate.promise;
  await route.continue();
 });
 const page=await context.newPage();activePage=page;page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'||/Shader Error|THREE\.WebGLProgram|GL_INVALID_OPERATION/i.test(m.text()))errors.push(m.text());});page.on('response',r=>{if(r.status()>=400)errors.push(`HTTP${r.status()} ${r.url()}`);});
 const cdp=await context.newCDPSession(page);await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
 const began=Date.now();await page.goto(server.origin+'/?capture',{waitUntil:'domcontentloaded',timeout:60000});await waitForMenuShell(page);
 await page.waitForFunction(()=>{const img=document.querySelector('#welcomeBackdrop img');return img?.complete&&img.naturalWidth>100;},null,{timeout:10000});
 await page.waitForFunction(()=>__startupTiming.paint.some(p=>p.name==='first-contentful-paint')&&__startupTiming.elementPaint.some(p=>(p.poster||p.portrait)&&p.renderTime>0&&p.width>0&&p.height>0),null,{timeout:15000});
 const portraitsReadyWallMs=Date.now()-began;const first=await inspect(page),initialJS=await recordInitialJS(page);assert.equal(first.enginePresent,false);assert.equal(first.gl.attempts,0);assert.equal(first.gl.count,0);await page.waitForFunction(()=>performance.getEntriesByName('trapeze-scene-import-start').length===1,null,{timeout:10000});
 const welcomePaths=new Set(['/',...precache.welcome.map(url=>new URL(url,server.origin+'/').pathname)]);assert(requests.filter(r=>!welcomePaths.has(r.pathname)).every(r=>engineModule(r.url)),'blocked warm menu requested resources beyond its one automatic main import');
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
 assert.equal((await inspect(page)).enginePresent,false);assert.equal(requests.filter(r=>engineModule(r.url)).length,1,'interactive menu duplicated the automatic main import');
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
 const firstIntent=timing.intents[0],fcp=timing.paint.find(p=>p.name==='first-contentful-paint'),photoPaint=timing.elementPaint.find(p=>(p.poster||p.portrait)&&p.renderTime>0&&p.width>0&&p.height>0),firstMain=timing.resources.find(r=>/\/assets\/main-[^/]+\.js$/.test(new URL(r.url).pathname));
 assert(firstIntent?.trusted&&fcp&&photoPaint&&fcp.startTime<firstIntent.at&&photoPaint.renderTime<firstIntent.at,'welcome photos were not painted before the first real Play intent');assert(firstMain&&firstMain.startTime<firstIntent.at,'SaveData/3G arrival did not start the automatic main import');
 assert.deepEqual(errors,[]);report.runs.push({kind:'SaveData/3G automatic loading behind interactive shell, latest PLAY intent, warm Daily and stopped return loop',status:'PASS',portraitsReadyWallMs,photos,initialJavaScript:initialJS,first,beforeBirds,afterBirds,archive,beforeIntent,heldMain,heldActor,ready,playing,environment,stopped,stoppedAfter,dailyReady,timing,errors,requests});
 await context.close();context=null;
 // A real failed import is visible/retryable. No invented bootstrap object.
 context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await instrument(context);let failedMain=false;const retryRequests=[],retryErrors=[],expectedNetworkErrors=[];
 await context.route('**/*',async route=>{const url=route.request().url();retryRequests.push(url);if(engineModule(url)&&!failedMain){failedMain=true;await route.fulfill({status:503,contentType:'application/javascript',body:'/* deliberate test-only import failure */'});return;}await route.continue();});
 const retryPage=await context.newPage();activePage=retryPage;report.active={scenario:'failed import retry',errors:retryErrors,requests:retryRequests,expectedNetworkErrors};retryPage.on('pageerror',e=>retryErrors.push(e.message));retryPage.on('console',m=>{if(m.type()==='error'){if(/503|Failed to fetch dynamically imported module/.test(m.text()))expectedNetworkErrors.push(m.text());else retryErrors.push(m.text());}});
 await retryPage.goto(server.origin+'/?lowfx',{waitUntil:'domcontentloaded',timeout:60000});await waitForMenuShell(retryPage);
 await retryPage.waitForFunction(()=>__menuShell.snapshot().warmup?.phase==='error',null,{timeout:15000});
 await retryPage.waitForFunction(()=>document.documentElement.dataset.sceneBoot==='error'&&!!__menuShell.snapshot().error,null,{timeout:15000});const failed=await inspect(retryPage);assert.equal(failed.enginePresent,false);assert.equal(failed.gl.count,0);assert(/RETRY/i.test(await retryPage.locator('#playBtn').innerText()));assert(await retryPage.locator('#sceneStatus').isVisible());
 await retryPage.screenshot({path:path.join(out,'failed-import-retry.png')});await retryPage.locator('#playBtn').tap();const recovered=await waitForNativePlay(retryPage,{tick:'',character:'marc'});assert.equal((await inspect(retryPage)).gl.count,1);assert(failedMain&&retryRequests.filter(engineModule).length>=2,'retry did not make a real second import request');assert.deepEqual(retryErrors,[]);
 report.runs.push({kind:'real failed main import and native retry',status:'PASS',failed,recovered,requests:retryRequests,expectedNetworkErrors,errors:retryErrors});await context.close();context=null;report.status='PASS';
}catch(error){
 report.error=error.stack||error.message;process.exitCode=1;
 // Preserve native timing/state even when an assertion or wait fails before
 // a completed scenario can be appended. Failed evidence remains FAIL.
 if(activePage&&!activePage.isClosed()){
  report.failureSnapshot=await inspect(activePage).catch(failure=>({error:failure.message}));
  report.failureTiming=await activePage.evaluate(()=>({timing:__startupTiming,marks:performance.getEntriesByType('mark').map(e=>({name:e.name,startTime:e.startTime})),resources:performance.getEntriesByType('resource').map(e=>({url:e.name,type:e.initiatorType,startTime:e.startTime,responseEnd:e.responseEnd}))})).catch(failure=>({error:failure.message}));
 }
}
finally{mainGate.resolve();actorGate.resolve();hdrGate.resolve();await context?.close();await browser.close();await server.close();await writeFile(path.join(out,'startup.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,runs:report.runs.map(r=>({kind:r.kind,status:r.status})),error:report.error,report:path.join(out,'startup.json')}));}
