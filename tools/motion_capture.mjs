// Render the actual game at fixed simulation-time increments for animation review.
// This is an animation capture, not a measurement of hardware or real-time FPS.
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const source=path.resolve(process.argv[2]||'_site');
const output=path.resolve(process.argv[3]||'game3d/test/out/motion-review');
const action=process.argv[4]||'ordinary';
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
 await page.goto(server.origin+'/?lowfx',{waitUntil:'load'});
 await page.waitForFunction(()=>!!window.__game);
 await page.evaluate(async()=>{await document.fonts.ready;window.__game.skipIntro();window.__captureClock.reset();window.__game.start('marc');window.__game.setRender(false);});
 let released=false,caughtAt=null,pressedTrick=false;const frames=[];
 for(let frame=0;frame<180;frame++){
  const sample=await page.evaluate(({dt,frame,released,trick,pressedTrick})=>{
   const g=window.__game;
   if(frame===0)g.down('capture');
   let state=g.state(),didRelease=false,didTrick=false;
   const ready=state.state==='swing'&&document.querySelector('#timingCue')?.classList.contains('ready');
   if(!released&&ready){g.up('capture');didRelease=true;}
   if(trick&&released&&!pressedTrick&&state.state==='fly'){g.down('capture-trick');didTrick=true;}
   g.setRender(true);window.__captureClock.tick(dt);g.setRender(false);
   state=g.state();
   return {state,motion:g.motion?.()||null,life:g.coastLife?.()||null,flight:g.flight?.()||null,didRelease,didTrick};
  },{dt:1/fps,frame,released,trick:action==='trick',pressedTrick});
  if(sample.didRelease)released=true;
  if(sample.didTrick)pressedTrick=true;
  frames.push({frame,time:frame/fps,...sample});
  await page.screenshot({path:path.join(output,`frame-${String(frame).padStart(4,'0')}.png`)});
  if(sample.state.active>0&&caughtAt===null)caughtAt=frame;
  if(caughtAt!==null&&frame-caughtAt>=Math.ceil(fps*.65))break;
  if(sample.state.lives<3)throw new Error('Capture jump lost a life');
 }
 if(!released||caughtAt===null)throw new Error('No ordinary release and catch within capture window');
 await writeFile(path.join(output,'frames.json'),JSON.stringify({mode:action,fps,source,rendering:'deterministic actual game simulation; not hardware FPS',errors,frames},null,2));
 const encode=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',path.join(output,'frame-%04d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',path.join(output,'jump.mp4')],{encoding:'utf8'});
 if(encode.status!==0)throw new Error(encode.stderr||'ffmpeg failed');
 console.log(JSON.stringify({source,mode:action,frames:frames.length,release:frames.find(f=>f.didRelease)?.frame,catch:caughtAt,errors,video:path.join(output,'jump.mp4')}));
 if(errors.length)throw new Error('Animation capture reported JavaScript/renderer errors');
}finally{await context.close();await browser.close();await server.close()}
