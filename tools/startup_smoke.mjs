// Native wall-clock startup evidence. This never replaces rAF or constructs
// a QA character: cards and animated scenery must work while Play is pending.
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
import {readMenuPortraits,verifyMenuPortraits,waitForNativePlay} from './routine_browser.mjs';
const root=path.resolve(process.argv[2]||'_site'),out=path.resolve(process.argv[3]||'game3d/test/out/startup');
await mkdir(out,{recursive:true});
const server=await startStaticServer(root),browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r;});return{promise,resolve};};
const actorGate=deferred(),hdrGate=deferred(),errors=[],requests={modules:[],characters:[],hdr:[]};
const report={status:'FAIL',definition:'Native wall-clock Chromium/SwiftShader startup and pending-Play races; not physical-phone FPS.',scenario:'static cards and one animated WebGL world while player module, atlases and HDR are held'};
try{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});
 await context.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext,contexts=new WeakSet();
  window.__startupGL={count:0,kinds:[]};
  window.__startupTiming={paint:[],largestContentfulPaint:[],longTasks:[],frameIntervals:[],phases:[]};
  for(const type of ['paint','largest-contentful-paint','longtask'])if(PerformanceObserver.supportedEntryTypes?.includes(type)){
   new PerformanceObserver(list=>{for(const entry of list.getEntries()){
    const data={startTime:entry.startTime,duration:entry.duration};
    if(type==='largest-contentful-paint')__startupTiming.largestContentfulPaint.push({...data,portrait:entry.element?.dataset?.portrait||null,url:entry.url||null});
    else if(type==='paint')__startupTiming.paint.push({...data,name:entry.name});else __startupTiming.longTasks.push(data);
   }}).observe({type,buffered:true});
  }
  let previous=0,phase='';function frame(time){if(previous&&__startupTiming.frameIntervals.length<3000)__startupTiming.frameIntervals.push(time-previous);previous=time;
   const current=window.__game?.boot?.().phase;if(current&&current!==phase){phase=current;__startupTiming.phases.push({at:time,phase});}requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
  HTMLCanvasElement.prototype.getContext=function(kind,...args){const result=get.call(this,kind,...args);if(result&&/^webgl2?$|^experimental-webgl$/.test(kind)&&!contexts.has(result)){contexts.add(result);__startupGL.count++;__startupGL.kinds.push(kind);}return result;};
 });
 await context.route('**/*',async route=>{
  const pathname=new URL(route.request().url()).pathname;
  if(/\/assets\/player-[^/]+\.js$/.test(pathname)){requests.modules.push(pathname);await actorGate.promise;}
  else if(/\/textures\/characters\/[^/]+\.webp$/.test(pathname)){requests.characters.push(pathname);await actorGate.promise;}
  else if(pathname.endsWith('/textures/coast/dusk-light.hdr')){requests.hdr.push(pathname);await hdrGate.promise;}
  await route.continue();
 });
 const page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error'||/Shader Error|THREE\.WebGLProgram|GL_INVALID_OPERATION/i.test(message.text()))errors.push(message.text());});
 page.on('response',response=>{if(response.status()>=400)errors.push(`HTTP${response.status()} ${response.url()}`);});
 const began=Date.now();await page.goto(server.origin+'/?capture',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>document.documentElement.dataset.portraits==='ready',null,{timeout:60000});
 report.portraitsReadyWallMs=Date.now()-began;report.portraits=verifyMenuPortraits(await page.evaluate(readMenuPortraits));
 await page.waitForFunction(()=>!!window.__game,null,{timeout:60000});
 if(await page.locator('#intro').isVisible())await page.locator('#intro').tap({force:true});
 await page.waitForFunction(()=>!document.getElementById('playBtn').disabled,null,{timeout:60000});
 report.beforePlay=await page.evaluate(()=>({boot:__game.boot(),mode:__game.state().mode,heroPresent:!!__game.inspectFrame().hero,gl:__startupGL,lighting:document.documentElement.dataset.coastalLighting,assets:document.documentElement.dataset.gameAssets,
  initialScripts:performance.getEntriesByType('resource').filter(entry=>new URL(entry.name).pathname.endsWith('.js')).map(entry=>({path:new URL(entry.name).pathname,startTime:entry.startTime,responseEnd:entry.responseEnd,encodedBodySize:entry.encodedBodySize,decodedBodySize:entry.decodedBodySize}))}));
 report.initialJavaScript={definition:'All JS resources actually loaded before Play: bootstrap + main + shared dependencies; local gzip is not the HTTP transfer size',files:[]};
 for(const file of [...new Set(report.beforePlay.initialScripts.map(entry=>entry.path))]){const bytes=await readFile(path.join(root,file.replace(/^\//,'')));report.initialJavaScript.files.push({path:file,bytes:bytes.length,gzipBytes:gzipSync(bytes).length,sha256:createHash('sha256').update(bytes).digest('hex')});}
 report.initialJavaScript.totalBytes=report.initialJavaScript.files.reduce((sum,file)=>sum+file.bytes,0);report.initialJavaScript.totalGzipBytes=report.initialJavaScript.files.reduce((sum,file)=>sum+file.gzipBytes,0);
 assert.equal(report.beforePlay.heroPresent,false);assert.equal(report.beforePlay.gl.count,1,'static menu opened a second WebGL context');
 assert.notEqual(report.beforePlay.lighting,'ready','HDR delay did not take effect');
 assert.equal(requests.modules.length,0,'player module eagerly fetched before Play');assert.equal(requests.characters.length,0,'atlases eagerly fetched before Play');
 const sceneSample=()=>page.evaluate(()=>({life:__game.coastLife(),boot:__game.boot(),gl:__startupGL,mode:__game.state().mode}));
 report.animationBefore=await sceneSample();const first=await page.screenshot({path:path.join(out,'held-assets-background-before.png'),clip:{x:0,y:180,width:390,height:140}});
 await page.waitForTimeout(400);report.animationAfter=await sceneSample();const second=await page.screenshot({path:path.join(out,'held-assets-background-after.png'),clip:{x:0,y:180,width:390,height:140}});
 assert.notDeepEqual(report.animationAfter.life,report.animationBefore.life,'world clock stopped behind the menu');assert(!first.equals(second),'rendered background pixels stayed frozen with assets held');
 await page.locator('.pick[data-char="marc"]').tap({force:true});await page.locator('#playBtn').tap({force:true});
 await page.waitForFunction(()=>__game.boot().pendingPlay,null,{timeout:10000});
 await page.locator('.pick[data-char="claire"]').tap({force:true});
 // A second physical tap at the same Play target is deliberate. A disabled
 // pending control may ignore it; it must never create another run later.
 const box=await page.locator('#playBtn').boundingBox();assert(box);const cdp=await context.newCDPSession(page);
 for(let i=0;i<3;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 report.pending=await sceneSample();assert.equal(report.pending.boot.selectedCharacter,'claire');assert.equal(report.pending.mode,'menu','physics started before the requested actor was ready');
 assert(requests.modules.length>0,'no actual lazy player module was held');
 await page.screenshot({path:path.join(out,'pending-claire-static-cards.png')});
 actorGate.resolve();report.playReady=await waitForNativePlay(page,{tick:'',character:'claire'});
 assert.notEqual(await page.evaluate(()=>document.documentElement.dataset.coastalLighting),'ready','slow HDR blocked or escaped the Play test');
 report.afterPlay=await page.evaluate(()=>({state:__game.state(),boot:__game.boot(),show:__game.showProgramme(),gl:__startupGL}));
 assert.equal(report.afterPlay.gl.count,1);assert.equal(report.afterPlay.state.score,0);assert.equal(report.afterPlay.state.lives,3);assert.equal(report.afterPlay.state.releaseCount,0);
 const runId=report.afterPlay.show.snapshot.runId;await page.waitForTimeout(300);
 assert.equal(await page.evaluate(()=>__game.showProgramme().snapshot.runId),runId,'duplicate Play taps created multiple runs');
 hdrGate.resolve();await page.waitForFunction(()=>document.documentElement.dataset.gameAssets==='ready',null,{timeout:60000});
 report.final=await sceneSample();report.browserTiming=await page.evaluate(()=>({...__startupTiming,marks:performance.getEntriesByType('mark').filter(entry=>entry.name.startsWith('trapeze-')).map(entry=>({name:entry.name,startTime:entry.startTime})),portraitResources:performance.getEntriesByType('resource').filter(entry=>/\/(marc|claire)-(320|640)-[^/]+\.webp$/.test(new URL(entry.name).pathname)).map(entry=>({url:entry.name,startTime:entry.startTime,responseEnd:entry.responseEnd,duration:entry.duration,transferSize:entry.transferSize}))}));
 const sceneImport=report.browserTiming.marks.find(mark=>mark.name==='trapeze-scene-import-start');
 if(sceneImport){
  const firstPhoto=report.browserTiming.largestContentfulPaint.find(entry=>entry.portrait),fcp=report.browserTiming.paint.find(entry=>entry.name==='first-contentful-paint');
  report.photoPaintBeforeSceneImport={photo:firstPhoto||null,fcp:fcp||null,sceneImport};
  assert(firstPhoto&&firstPhoto.startTime<sceneImport.startTime,'static portrait was not actually painted before importing the heavy scene');
  assert(fcp&&fcp.startTime<sceneImport.startTime,'scene import blocked the first contentful paint');
 }
 assert.equal(report.final.gl.count,1);assert.deepEqual(errors,[]);report.status='PASS';report.errors=errors;report.requests=requests;
 await page.screenshot({path:path.join(out,'chosen-claire-ready.png')});await context.close();
}catch(error){report.error=error.stack||error.message;report.errors=errors;report.requests=requests;process.exitCode=1;}
finally{actorGate.resolve();hdrGate.resolve();await browser.close();await server.close();await writeFile(path.join(out,'startup.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));}
