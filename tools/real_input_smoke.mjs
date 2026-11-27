// Exercise the actual keyboard and browser touch event paths, not harness grip calls.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const site=path.resolve(process.argv[2]||'_site');
const out=path.resolve('game3d/test/out/real-input');await mkdir(out,{recursive:true});
const server=await startStaticServer(site);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
try{
 for(const touch of [false,true]){
  const context=await browser.newContext({viewport:touch?{width:390,height:844}:{width:1280,height:800},hasTouch:touch,isMobile:touch});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(server.origin+'/?lowfx');await page.waitForFunction(()=>!!window.__game);
  await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false)});
  await page.locator('#playBtn').click();
  const cdp=touch?await context.newCDPSession(page):null;
  const rect=await page.locator('#tapBtn').boundingBox();
  const point=rect?{x:rect.x+rect.width/2,y:rect.y+rect.height/2}:null;
  const down=async()=>touch?cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...point,id:0}]}):page.keyboard.down('Space');
  const up=async()=>touch?cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}):page.keyboard.up('Space');
  const capture=async name=>{
   await page.evaluate(()=>window.__game.setRender(true));await page.waitForTimeout(160);
   await page.screenshot({path:path.join(out,`${touch?'touch':'keyboard'}-${name}.png`)});
   await page.evaluate(()=>window.__game.setRender(false));
  };
  for(let jump=0;jump<3;jump++){
   const before=await page.evaluate(()=>window.__game.state());
   await down();await page.waitForFunction(()=>document.querySelector('#timingCue').classList.contains('ready'),null,{timeout:16000});
   if(!jump)await capture('release');
   // Recheck readiness after the evidence frame; simulation advances during capture.
   await page.waitForFunction(()=>document.querySelector('#timingCue').classList.contains('ready'),null,{timeout:16000});
   await up();await page.waitForFunction(()=>window.__game.state().state==='fly');
   await down(); // flip and keep the same finger/key down through reception
   await page.waitForFunction(active=>window.__game.state().active>active,before.active,{timeout:6000});
   const caught=await page.evaluate(()=>({state:window.__game.state(),flight:window.__game.flight()}));
   assert(caught.state.holding,'held finger/key was lost at catch');
   assert(caught.flight.catchGap<=.30,'catch occurred away from moving bar');
   assert.equal(caught.flight.angleJump,0,'catch teleported the target bar');
   assert.equal(caught.state.lives,3,'guided first jumps consumed a life');
   if(!jump)await capture('catch');
   // End this held input without causing a launch while resetting for the next loop.
   await page.locator('#pauseBtn').click();await up();await page.locator('#resumeBtn').click();
   results.push({input:touch?'browser-touch':'keyboard',jump:jump+1,active:caught.state.active,holding:true,gap:caught.flight.catchGap});
  }
  assert.deepEqual(errors,[]);await context.close();
 }
 console.log(JSON.stringify({status:'PASS',results}));
}finally{await browser.close();await server.close()}
