// Actual engine + native touchscreen buttons at controlled simulation time.
// This is animation evidence, never a hardware/frame-rate performance claim.
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const source=path.resolve(process.argv[2]||'_site');
const output=path.resolve(process.argv[3]||'game3d/test/out/motion-review');
const action=process.argv[4]||'ordinary',encounter=action==='encounter',fall=action==='fall',dive=action==='dive',miss=action==='miss';
const waterStory=fall||dive||miss;
const salto=['salto','trick','prepared','encounter'].includes(action);
const fullfx=process.argv.includes('--fullfx'),phone=process.argv.includes('--phone'),landscape=process.argv.includes('--landscape');
const viewportText=process.argv.find(arg=>arg.startsWith('--viewport='))?.split('=')[1];
const dimensions=viewportText?.match(/^(\d+)x(\d+)$/);
if(viewportText&&!dimensions)throw new Error('Use --viewport=WIDTHxHEIGHT');
const viewport=dimensions?{width:Number(dimensions[1]),height:Number(dimensions[2])}:landscape?{width:844,height:390}:phone?{width:390,height:844}:{width:960,height:540};
if(viewport.width<1||viewport.height<1)throw new Error('Viewport dimensions must be positive');
const character=process.argv.includes('--claire')?'claire':'marc';
const option=(name,fallback)=>Number(process.argv.find(arg=>arg.startsWith(name+'='))?.split('=')[1]||fallback);
const fps=option('--fps',30),catches=option('--catches',1);
if(![15,30,60].includes(fps)||!Number.isInteger(catches)||catches<1||catches>47)throw new Error('Use --fps=15|30|60 and --catches=1..47');
const sourceBundle=(await readFile(path.join(source,'index.html'),'utf8')).match(/src="\.\/assets\/([^"\s]+\.js)"/)?.[1]||null;
await mkdir(output,{recursive:true});
const server=await startStaticServer(source);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const context=await browser.newContext({viewport,deviceScaleFactor:1,hasTouch:true,isMobile:phone||landscape,serviceWorkers:'block'});
await context.addInitScript(()=>{
 let callbacks=new Map(),id=0,time=0;
 requestAnimationFrame=callback=>{callbacks.set(++id,callback);return id};cancelAnimationFrame=id=>callbacks.delete(id);
 window.__captureClock={tick(dt){if(!time)time=performance.now();time+=dt*1000;const current=[...callbacks.values()];callbacks.clear();current.forEach(callback=>callback(time));}};
});
const page=await context.newPage(),errors=[],frames=[],inputs=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
let caughtAt=null,released=false,requestedFor=0,saltoRequested=false,assets=null;
let startingBar=0,targetBar=catches,faultInjected=false,waterComplete=false,diveRequested=false,waterSeen=false,recoveredAt=null;
try{
 await page.goto(server.origin+(fullfx?'/?capture':'/?lowfx'),{waitUntil:'load',timeout:60000});
 await page.waitForFunction(()=>!!window.__game,null,{polling:20});
 await page.evaluate(()=>{__game.skipIntro();__game.setRender(false)});
 for(let frame=0;frame<4;frame++)await page.evaluate(()=>__captureClock.tick(1/60));
 const deadline=Date.now()+60000;
 do{
  assets=await page.evaluate(()=>{
   __game.setRender(false);__captureClock.tick(1/60);__captureClock.tick(1/60);
   const d=document.documentElement.dataset;
   return {fonts:document.fonts.status,textures:d.characterTextures,count:Number(d.characterTextureCount),portraits:d.portraits,
    canvases:[...document.querySelectorAll('canvas[data-portrait]')].map(c=>({...c.dataset}))};
  });
  if(assets.textures==='fallback'||assets.portraits==='unavailable')throw new Error(`Capture assets failed: ${JSON.stringify(assets)}`);
  if(assets.fonts==='loaded'&&assets.textures==='ready'&&assets.count===6&&assets.portraits==='ready'&&assets.canvases.length===2&&assets.canvases.every(c=>c.rendered==='true'&&c.faceSource&&c.surfaceSource&&c.hairSource))break;
  await new Promise(resolve=>setTimeout(resolve,20));
 }while(Date.now()<deadline);
 if(assets.fonts!=='loaded'||assets.textures!=='ready'||assets.count!==6||assets.portraits!=='ready'||assets.canvases.length!==2||assets.canvases.some(c=>c.rendered!=='true'||!c.faceSource||!c.surfaceSource||!c.hairSource))throw new Error(`Capture assets were not ready before Play: ${JSON.stringify(assets)}`);
 await page.evaluate(()=>document.fonts.ready);
 await page.locator(`.pick[data-char="${character}"]`).click({force:true});await page.locator('#playBtn').click({force:true});
 const cdp=await context.newCDPSession(page);
 const tap=async(selector,label)=>{
  const box=await page.locator(selector).boundingBox();if(!box)throw new Error(`${label} button is not visible`);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  inputs.push({label,frame:frames.length,state:await page.evaluate(()=>__game.state())});
 };
 if(encounter){
  const staged=await page.evaluate(()=>{if(typeof __game.warp!=='function'||typeof __game.encounter!=='function')throw new Error('Encounter capture needs explicit QA staging hooks');__game.warp(5);return{state:__game.state(),encounter:__game.encounter()};});
  if((staged.encounter.current?.type||staged.encounter.current?.kind)!=='monkey')throw new Error('QA bar5 is not the authored monkey encounter');
  startingBar=staged.state.active;requestedFor=startingBar;targetBar=startingBar+catches;
  inputs.push({label:'QA_STAGE_MONKEY',frame:0,...staged});
 }
 if(!dive)await tap('#tapBtn','JUMP');
 for(let frame=0;frame<fps*Math.max(20,catches*12);frame++){
  for(let sub=0;sub<60/fps;sub++){
   const before=await page.evaluate(()=>({state:__game.state(),motion:__game.motion(),grab:__game.catchControl()}));
   if(dive&&!diveRequested&&frame>=Math.round(fps*.2)){
    await tap('#pauseBtn','PAUSE');await tap('#diveBtn','DIVE');diveRequested=true;
   }
   if(!waterStory&&before.state.active>requestedFor&&before.state.active<targetBar&&before.state.state==='swing'&&before.motion.catchAge>.35){
    await tap('#tapBtn','JUMP');requestedFor=before.state.active;
   }
   if(salto&&!saltoRequested&&before.state.state==='fly'&&before.motion.flightT>=.10&&before.state.flipAvailable){
    await tap('#flipBtn','SALTO');saltoRequested=true;
   }
   if(!waterStory&&before.state.state==='fly'&&before.state.grabReady&&!before.state.grabArmed&&
      before.motion.flightT>=before.grab.openAt+Math.min(.18,.35*(before.grab.closeAt-before.grab.openAt))){
    // React to the visible cue with a fresh native press. The palm trajectory
    // is free to prepare earlier; only this request authorizes the catch.
    await tap('#tapBtn','GRAB');
    if(!await page.evaluate(()=>__game.state().grabArmed))throw new Error('Native GRAB did not arm the announced reception');
   }
   if(fall&&!faultInjected&&before.state.state==='fly'&&before.motion.flightT>.2&&before.motion.velocity.y<-.5){
    const event=await page.evaluate(()=>{if(typeof __game.forceMissForTest!=='function')throw new Error('Fall capture needs the explicit QA fault hook');const before=__game.motion();__game.forceMissForTest();return{state:__game.state(),before,after:__game.motion()};});
    inputs.push({label:'QA_FORCE_MISS',frame,...event});faultInjected=true;
   }
   await page.evaluate(render=>{__game.setRender(render);__captureClock.tick(1/60);__game.setRender(false)},sub===60/fps-1);
  }
  const sample=await page.evaluate(()=>{
   const inspected=__game.inspectFrame?.();
   return {state:__game.state(),motion:__game.motion(),grab:__game.catchControl(),life:__game.coastLife?.()||null,flight:__game.flight(),encounter:__game.encounter?.()||null,water:__game.waterFall?.()||null,
    camera:inspected?{position:inspected.camera.position.toArray(),quaternion:inspected.camera.quaternion.toArray(),fov:inspected.camera.fov,heroVisible:inspected.hero.visible}:null};
  });
  released ||=sample.state.state==='fly'||(dive&&sample.state.state==='fumble');
  frames.push({frame,time:(frame+1)/fps,...sample});
  await page.screenshot({path:path.join(output,`frame-${String(frame).padStart(4,'0')}.png`)});
  if(sample.state.state==='swing'&&sample.motion.rig?.handErrors?.some(error=>error>.001))throw new Error(`Attached palm left the bar at frame ${frame}`);
  if(sample.motion.rig?.comError>.005)throw new Error(`Anatomical COM drift at frame ${frame}`);
  if(!waterStory&&(sample.state.lives<3||sample.state.netSaves>0))throw new Error('An input required a rescue or lost a life');
  if(!waterStory&&sample.state.active>=targetBar&&caughtAt===null)caughtAt=frame;
  waterSeen ||=sample.state.state==='water';
  if(fall&&sample.state.state==='water'&&sample.motion.waterAge>=2.25){waterComplete=true;break;}
  if((dive||miss)&&waterSeen&&sample.state.state==='swing'&&recoveredAt===null)recoveredAt=frame;
  if((dive||miss)&&recoveredAt!==null&&frame-recoveredAt>=Math.ceil(fps*1.1)){waterComplete=true;break;}
  if(caughtAt!==null&&frame-caughtAt>=Math.ceil(fps*.8))break;
 }
 if(waterStory){
  if(!released||!(fall?faultInjected:dive?diveRequested:miss)||!waterComplete)throw new Error('Fall did not complete its water/shark/recovery beat');
  if(!frames.some(frame=>frame.state.state==='water'&&frame.motion.waterAge>=.7&&frame.water?.heroVisible))throw new Error('The human vanished before the surface struggle');
  if(miss&&(!frames.some(frame=>frame.grab.lastFailure==='no-grab')||inputs.some(input=>input.label==='GRAB')||frames.some(frame=>frame.state.active!==startingBar)))throw new Error('Miss capture must be an actual omitted GRAB, without forced fall or automatic reception');
 }else if(!released||caughtAt===null)throw new Error('No actual release and catch within capture window');
 if(encounter&&!frames.some(frame=>frame.motion.launchPower>.5))throw new Error('The monkey did not provide a real higher launch');
 if(salto&&(!saltoRequested||!frames.some(frame=>frame.state.flips>0)))throw new Error('SALTO tap did not complete an actual figure');
 if(errors.length)throw new Error('Animation capture reported JavaScript/renderer errors');
 const encode=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',path.join(output,'frame-%04d.png'),'-frames:v',String(frames.length),'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',path.join(output,'jump.mp4')],{encoding:'utf8'});
 if(encode.status!==0)throw new Error(encode.stderr||'ffmpeg failed');
 console.log(JSON.stringify({source,sourceBundle,character,mode:action,viewport,startingBar,catches,frames:frames.length,catch:caughtAt,waterComplete,recoveredAt,errors,video:path.join(output,'jump.mp4')}));
}finally{
 await writeFile(path.join(output,'frames.json'),JSON.stringify({mode:action,character,fps,fullfx,viewport,mobile:phone||landscape,source,sourceBundle,startingBar,targetBar,qaFault:fall,qaStage:encounter,recoveredAt,assets,gripPolicy:miss?'intentionally omitted':waterStory?'water-story':'native GRAB after visible cue',rendering:'deterministic actual game simulation; not hardware FPS',inputs,errors,frames},null,2));
 await context.close();await browser.close();await server.close();
}
