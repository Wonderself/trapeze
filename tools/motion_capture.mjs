// Render the actual game at fixed simulation-time increments for animation review.
// This is an animation capture, not a measurement of hardware or real-time FPS.
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const source=path.resolve(process.argv[2]||'_site');
const output=path.resolve(process.argv[3]||'game3d/test/out/motion-review');
const action=process.argv[4]||'ordinary';
const prepared=action==='trick'||action==='prepared';
const fullfx=process.argv.includes('--fullfx');
const character=process.argv.includes('--claire')?'claire':'marc';
const sourceBundle=(await readFile(path.join(source,'index.html'),'utf8')).match(/src="\.\/assets\/([^"\s]+\.js)"/)?.[1]||null;
const fps=30;await mkdir(output,{recursive:true});
const server=await startStaticServer(source);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const context=await browser.newContext({viewport:{width:960,height:540},deviceScaleFactor:1,serviceWorkers:'block'});
await context.addInitScript(()=>{
 let callbacks=new Map(),next=1,time=0;
 window.requestAnimationFrame=callback=>{const id=next++;callbacks.set(id,callback);return id};
 window.cancelAnimationFrame=id=>callbacks.delete(id);
 window.__captureClock={reset(){time=performance.now()},tick(dt){time+=dt*1000;const current=[...callbacks.values()];callbacks.clear();for(const callback of current)callback(time);}};
});
const page=await context.newPage();const errors=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
try{
 await page.goto(server.origin+(fullfx?'/?capture':'/?lowfx'),{waitUntil:'load',timeout:60000});
 await page.waitForFunction(()=>!!window.__game);
 await page.evaluate(async({character})=>{await document.fonts.ready;window.__game.skipIntro();window.__captureClock.reset();window.__game.start(character);window.__game.setRender(false);window.__motionController={released:false,tucked:false,extended:false,landingAngle:0,turnSign:-1};},{character});
 let released=false,caughtAt=null;const frames=[];
 for(let frame=0;frame<fps*15;frame++){
  const sample=await page.evaluate(({dt,frame,trick})=>{
   const g=window.__game;
   const controller=window.__motionController;
   if(frame===0){g.down();if(trick)window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF'}));}
   let didRelease=false,didTrick=false;
   // Inputs are sampled at 60 Hz; the actual renderer is captured at 30 Hz.
   // Only real controls are called. No pose, angle or trajectory is overwritten.
   for(let sub=0;sub<2;sub++){
    const state=g.state(),motion=g.motion();
    const ready=state.state==='swing'&&document.querySelector('#timingCue')?.classList.contains('ready');
    if(!controller.released&&ready){
     g.up();controller.released=true;didRelease=true;
     if(trick){const launch=g.motion(),origin=launch.attitudeAngle;controller.turnSign=Math.sign(launch.angularMomentum)||-1;controller.landingAngle=origin+Math.atan2(Math.sin(launch.plannedCatchAngle-origin),Math.cos(launch.plannedCatchAngle-origin))+controller.turnSign*Math.PI*2;}
    }else if(controller.released&&state.state==='fly'&&trick){
     if(!controller.tucked){g.action();controller.tucked=true;didTrick=true;}
     else if(!controller.extended){
      let angle=motion.attitudeAngle,H=motion.angularMomentum,q=motion.tuckFraction,remaining=Math.max(0,motion.duration-motion.flightT);
      while(remaining>1e-8){const step=Math.min(1/120,remaining);q*=Math.exp(-10*step);H*=Math.exp(-.012*step);angle+=H/g.inertia(q)*step;remaining-=step;}
      if(controller.turnSign*(angle-controller.landingAngle)>=0){g.down();controller.extended=true;}
     }
    }
    g.setRender(sub===1);window.__captureClock.tick(dt/2);g.setRender(false);
   }
   return {state:g.state(),motion:g.motion(),life:g.coastLife?.()||null,flight:g.flight(),didRelease,didTrick,extended:controller.extended};
  },{dt:1/fps,frame,trick:prepared});
  if(sample.didRelease)released=true;
  frames.push({frame,time:frame/fps,...sample});
  await page.screenshot({path:path.join(output,`frame-${String(frame).padStart(4,'0')}.png`)});
  if(sample.state.state==='swing'&&sample.motion.rig?.handErrors?.some(error=>error>.001))throw new Error(`Attached palm left the bar at frame ${frame}`);
  if(sample.motion.rig?.comError>.005)throw new Error(`Rendered centre of mass drifted at frame ${frame}`);
  if(sample.state.active>0&&caughtAt===null)caughtAt=frame;
  if(caughtAt!==null&&frame-caughtAt>=Math.ceil(fps*1.5))break;
  if(sample.state.lives<3||sample.state.netSaves>0)throw new Error('Capture jump required a rescue or lost a life');
 }
 if(!released||caughtAt===null)throw new Error('No release and catch within capture window');
 if(prepared&&!frames.some(frame=>frame.state.flips>0))throw new Error('Prepared capture did not complete a real figure');
 await writeFile(path.join(output,'frames.json'),JSON.stringify({mode:action,character,fps,fullfx,source,sourceBundle,rendering:'deterministic actual game simulation; not hardware FPS',errors,frames},null,2));
 const encode=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',path.join(output,'frame-%04d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',path.join(output,'jump.mp4')],{encoding:'utf8'});
 if(encode.status!==0)throw new Error(encode.stderr||'ffmpeg failed');
 console.log(JSON.stringify({source,sourceBundle,character,mode:action,frames:frames.length,release:frames.find(f=>f.didRelease)?.frame,catch:caughtAt,errors,video:path.join(output,'jump.mp4')}));
 if(errors.length)throw new Error('Animation capture reported JavaScript/renderer errors');
}finally{await context.close();await browser.close();await server.close()}
