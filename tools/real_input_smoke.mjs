// Real keyboard/CDP touch with a controlled animation clock, never harness grip calls.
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
 for(const touch of (process.env.TRAPEZE_INPUT_ONLY==='touch'?[true]:[false,true])){
  const context=await browser.newContext({viewport:touch?{width:390,height:844}:{width:1280,height:800},hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
  await context.addInitScript(()=>{
   let now=0,serial=0;const queued=new Map();
   requestAnimationFrame=callback=>{queued.set(++serial,callback);return serial;};
   cancelAnimationFrame=id=>queued.delete(id);
   window.__inputTick=()=>{if(!now)now=performance.now();now+=1000/60;const callbacks=[...queued.values()];queued.clear();for(const callback of callbacks)callback(now);};
   window.__inputTrace=[];
   window.__traceInput=label=>{
    if(!window.__game)return;
    const state=__game.state(),flight=__game.flight(),m=__game.motion();
    const row={label,wall:performance.now(),state,flight,motion:{phase:m.phase,age:m.flightT,duration:m.duration,com:m.com,velocity:m.velocity,angle:m.attitudeAngle,omega:m.attitudeOmega}};
    __inputTrace.push(row);return row;
   };
   for(const type of ['pointerdown','pointerup','keydown','keyup'])addEventListener(type,event=>{
    if(!window.__game||__game.state().mode!=='playing')return;
    __traceInput(type+':before');setTimeout(()=>__traceInput(type+':after'),0);
   },true);
  });
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(server.origin+'/?lowfx',{timeout:60000});await page.waitForFunction(()=>!!window.__game,null,{polling:20});
  await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false)});
  // Allow portrait/readback promises to settle between their initial frames.
  for(let frame=0;frame<4;frame++)await page.evaluate(()=>__inputTick());
  await page.locator('#playBtn').click({force:true});
  const cdp=touch?await context.newCDPSession(page):null;
  const rect=await page.locator('#tapBtn').boundingBox();
  const point=rect?{x:rect.x+rect.width/2,y:rect.y+rect.height/2}:null;
  const down=async()=>touch?cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...point,id:0}]}):page.keyboard.down('Space');
  const up=async()=>touch?cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}):page.keyboard.up('Space');
  const capture=async name=>{
   await page.evaluate(()=>{window.__game.setRender(true);__inputTick();});
   await page.screenshot({path:path.join(out,`${touch?'touch':'keyboard'}-${name}.png`)});
   await page.evaluate(()=>window.__game.setRender(false));
  };
  const untilReady=()=>page.evaluate(()=>{
   for(let frame=0;frame<60*24;frame++){
    __inputTick();const s=__game.state();
    if(s.state==='swing'&&s.holding&&document.querySelector('#timingCue').classList.contains('ready')&&__game.flight().planned)return;
   }
   __traceInput('readiness simulation timeout');throw new Error('No viable release within24 simulated seconds');
  });
  for(let jump=0;jump<Number(process.env.TRAPEZE_INPUT_JUMPS||3);jump++){
   console.log(`CHECK ${touch?'browser-touch':'keyboard'} jump ${jump+1}`);
   const before=await page.evaluate(()=>window.__game.state());
   // Freeze game time during native event delivery, then drive the actual engine.
   // GPU readback and CDP scheduling cannot consume a release window.
   await down();
   try{await untilReady();}
   catch(error){console.error(JSON.stringify({input:touch?'browser-touch':'keyboard',jump:jump+1,state:await page.evaluate(()=>window.__game.state()),flight:await page.evaluate(()=>window.__game.flight())}));throw error;}
   if(!jump)await capture('release');
   // Evidence advances one known frame, never an unpredictable wall-time gap.
   await untilReady();
   await page.evaluate(()=>__traceInput('before release dispatch'));
   await up();assert.equal(await page.evaluate(()=>__game.state().state),'fly','real release did not enter flight');
   await page.evaluate(()=>__traceInput('after release dispatch'));
   await down(); // Arm the next swing and keep the same finger/key through reception.
   try{await page.evaluate(active=>{
    for(let frame=0;frame<60*4;frame++){
     __inputTick();const s=__game.state();if(s.active>active)return;
     if(s.state==='fumble'||s.netSaves>0||s.lives<3)break;
    }
    throw new Error('Real input missed its ballistic catch within4 simulated seconds');
   },before.active);}
   catch(error){console.error(JSON.stringify({input:touch?'browser-touch':'keyboard',jump:jump+1,stage:'catch',trace:await page.evaluate(()=>{__traceInput('catch timeout');return __inputTrace;})}));throw error;}
   const caught=await page.evaluate(()=>({state:window.__game.state(),flight:window.__game.flight(),motion:window.__game.motion()}));
   assert(caught.state.holding,'held finger/key was lost at catch');
   assert(caught.flight.catchGap<=.035,'palms were not in reach when the catch was admitted');
   assert(caught.motion.catchHandGapAfter<=.001,'attached hands left the real bar');
   assert(caught.motion.catchDisplacement<1e-9,'catch repositioned the physical centre of mass');
   assert(caught.motion.visualCatchCOMJump<.005,'catch visibly repositioned the articulated model');
   assert.equal(caught.state.flips,0,'re-pressing the main control accidentally performed a figure');
   assert.equal(caught.flight.angleJump,0,'catch teleported the target bar');
   assert.equal(caught.state.lives,3,'guided first jumps consumed a life');
   assert.equal(caught.state.netSaves,0,'a hidden safety-net rescue replaced the guided catch');
   if(!jump)await capture('catch');
   // End this held input without causing a launch while resetting for the next loop.
   await page.locator('#pauseBtn').click({force:true});
   assert.equal(await page.evaluate(()=>__game.state().mode),'paused','native pause click did not pause');
   await up();await page.locator('#resumeBtn').click({force:true});
   assert.equal(await page.evaluate(()=>__game.state().mode),'playing','native resume click did not resume');
   results.push({input:touch?'browser-touch':'keyboard',jump:jump+1,active:caught.state.active,holding:true,gap:caught.flight.catchGap});
  }
  assert.deepEqual(errors,[]);await context.close();
 }
 if(!process.env.TRAPEZE_INPUT_ONLY&&!process.env.TRAPEZE_INPUT_JUMPS)assert.equal(results.length,6,'both real input paths must complete three catches');
 console.log(JSON.stringify({status:process.env.TRAPEZE_INPUT_ONLY||process.env.TRAPEZE_INPUT_JUMPS?'DIAGNOSTIC PASS':'PASS',results}));
}finally{await browser.close();await server.close()}
