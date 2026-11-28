// Native keyboard/CDP taps drive the actual game. Game time is frozen while
// events travel through the browser, so GPU readback cannot eat a jump window.
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const site=path.resolve(process.argv[2]||'_site');
const out=path.resolve(process.argv[3]||'game3d/test/out/real-input');await mkdir(out,{recursive:true});
const sourceBundle=(await readFile(path.join(site,'index.html'),'utf8')).match(/src="\.\/assets\/([^"\s]+\.js)"/)?.[1]||null;
const server=await startStaticServer(site);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
try{
 for(const touch of (process.env.TRAPEZE_INPUT_ONLY==='touch'?[true]:process.env.TRAPEZE_INPUT_ONLY==='keyboard'?[false]:[false,true])){
  const context=await browser.newContext({viewport:touch?{width:390,height:844}:{width:1280,height:800},hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
  await context.addInitScript(()=>{
   let now=0,id=0;const callbacks=new Map();
   requestAnimationFrame=callback=>{callbacks.set(++id,callback);return id};cancelAnimationFrame=id=>callbacks.delete(id);
   window.__inputTick=()=>{if(!now)now=performance.now();now+=1000/60;const current=[...callbacks.values()];callbacks.clear();current.forEach(fn=>fn(now));};
   window.__inputTrace=[];
   window.__inputMaxTuck=0;
   for(const type of ['pointerdown','pointerup','click','keydown','keyup'])addEventListener(type,event=>{
    if(window.__game?.state().mode==='playing')__inputTrace.push({type,code:event.code||null,repeat:!!event.repeat,target:event.target?.id||null,state:__game.state()});
   },true);
  });
  const page=await context.newPage(),errors=[],events=[],assets=[];page.on('pageerror',e=>errors.push(e.message));
  const cdp=touch?await context.newCDPSession(page):null;
  const tickUntil=(kind,active=0,fraction=0)=>page.evaluate(({kind,active,fraction})=>{
   for(let frame=0;frame<60*30;frame++){
    const s=__game.state(),m=__game.motion(),grab=__game.catchControl();
    __inputMaxTuck=Math.max(__inputMaxTuck,m.tuckFraction||0);
    if(kind==='ready'&&s.state==='swing'&&__game.flight().planned)return {state:s,motion:m,grab};
    if(kind==='later'&&s.state==='swing'&&m.catchAge>.5&&!__game.flight().planned)return {state:s,motion:m,grab};
    if(kind==='air'&&s.state==='fly')return {state:s,motion:m,grab};
    if(kind==='grab'&&s.state==='fly'&&s.grabReady&&m.flightT>=grab.openAt+fraction*(grab.closeAt-grab.openAt))return {state:s,motion:m,grab};
    if(kind==='catch'&&s.active>active)return {state:s,motion:m,flight:__game.flight(),grab};
    if(kind==='late'&&s.state==='fly'&&m.flightT>.65*m.duration&&!s.flipAvailable)return {state:s,motion:m,grab};
    if(s.state==='fumble'||s.state==='water'||s.lives<3||s.netSaves>0)throw new Error(`${kind}: a life, fall or net save replaced the requested jump`);
    __inputTick();
   }throw new Error(`Native-input timeout waiting for ${kind}`);
  },{kind,active,fraction});
  const press=async(selector,key)=>{
   if(!touch){await page.keyboard.down(key);return;}
   const box=await page.locator(selector).boundingBox();assert(box,`${selector} must be visible for native touch`);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});
  };
  const release=async key=>{
   if(!touch){await page.keyboard.up(key);return;}
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const tap=async(selector,key)=>{await press(selector,key);await release(key)};
  const armGrab=async(fraction=0)=>{
   const cue=await tickUntil('grab',0,fraction);
   await tap('#tapBtn','Space');
   const requested=await page.evaluate(()=>({state:__game.state(),grab:__game.catchControl()}));
   assert(requested.state.grabArmed,'a fresh native GRAB in the displayed window must arm reception');
   assert.equal(requested.state.jumpQueued,false,'GRAB cannot buffer the next launch');
   assert.equal(requested.state.holding,false,'GRAB needs no sustained finger/key hold');
   return {cue,requested};
  };
  const boot=async()=>{
   if(page.url()!=='about:blank')events.push(...await page.evaluate(()=>window.__inputTrace||[]));
   await page.goto(server.origin+'/?lowfx',{timeout:60000});await page.waitForFunction(()=>!!window.__game,null,{polling:20});
   await page.evaluate(()=>{__game.skipIntro();__game.setRender(false)});
   for(let n=0;n<4;n++)await page.evaluate(()=>__inputTick());
   const deadline=Date.now()+60000;let ready;
   do{
    ready=await page.evaluate(()=>{
     __game.setRender(false);__inputTick();__inputTick();
     const d=document.documentElement.dataset;
     return {fonts:document.fonts.status,textures:d.characterTextures,count:Number(d.characterTextureCount),portraits:d.portraits,
      canvases:[...document.querySelectorAll('canvas[data-portrait]')].map(c=>({...c.dataset}))};
    });
    if(ready.textures==='fallback'||ready.portraits==='unavailable')throw new Error(`Native input assets failed: ${JSON.stringify(ready)}`);
    if(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.count===6&&ready.portraits==='ready'&&ready.canvases.length===2&&ready.canvases.every(c=>c.rendered==='true'&&c.faceSource&&c.surfaceSource&&c.hairSource))break;
    await new Promise(resolve=>setTimeout(resolve,20));
   }while(Date.now()<deadline);
   assert(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.count===6&&ready.portraits==='ready','fonts, six real texture maps and rendered portraits must be ready before Play');
   assert(ready.canvases.length===2&&ready.canvases.every(c=>c.rendered==='true'&&c.faceSource&&c.surfaceSource&&c.hairSource),'both portrait rigs must actually use the new character maps');
   await page.evaluate(()=>document.fonts.ready);assets.push(ready);
   await page.locator('#playBtn').click({force:true});
   assert.equal(await page.evaluate(()=>__game.state().mode),'playing');
  };
  const capture=async name=>{
   await page.evaluate(()=>{__game.setRender(true);__inputTick()});
   await page.screenshot({path:path.join(out,`${touch?'touch':'keyboard'}-${name}.png`)});
   await page.evaluate(()=>__game.setRender(false));
  };
  const validateCatch=caught=>{
   assert.equal(caught.state.lives,3);assert.equal(caught.state.netSaves,0);
   assert(caught.flight.catchGap<=.035,'both actual palms must be in reach before admission');
   assert(caught.motion.catchHandGapAfter<=.001,'attached palms must meet the actual bar');
   assert(caught.motion.catchDisplacement<1e-9,'a catch cannot move the physical COM');
   assert(caught.motion.visualCatchCOMJump<.005,'the model must continue through contact');
  };
  await boot();
  for(let jump=0;jump<Number(process.env.TRAPEZE_INPUT_JUMPS||3);jump++){
   const timing=['early','ready','later'][jump%3];
   if(timing==='ready')await tickUntil('ready');
   if(timing==='later')await tickUntil('later');
   const before=await page.evaluate(()=>({state:__game.state(),planned:__game.flight().planned}));
   if(timing==='early'||timing==='later')assert.equal(before.planned,false,`${timing} JUMP tap must exercise the departure queue outside a viable launch window`);
   console.log(`CHECK ${touch?'native-touch':'keyboard'} JUMP + GRAB ${jump+1} ${timing}`);
   if(!jump||(!touch&&jump%3===2)){
    // Keep the original JUMP finger/key down through takeoff and the GRAB cue.
    // Native repeated keydown has repeat=true and must never become a new grip.
    const heldKey=!touch&&jump%3===2?'Enter':'Space';
    if(!touch)await page.locator('#tapBtn').focus();
    await press('#tapBtn',heldKey);await tickUntil('air');await tickUntil('grab');
    if(!touch){for(let repeat=0;repeat<3;repeat++)await page.keyboard.down(heldKey);}
    const held=await page.evaluate(()=>({state:__game.state(),grab:__game.catchControl()}));
    assert(held.state.holding&&!held.state.grabArmed,`holding JUMP or key repeat through takeoff cannot arm GRAB: ${JSON.stringify({heldKey,...held})}`);
    assert.equal(held.grab.attempts,0,'a held JUMP cannot create a second action');
    if(!touch)assert(await page.evaluate(key=>__inputTrace.some(e=>e.code===key&&e.type==='keydown'&&e.repeat),heldKey),'the focused-button keyboard test must dispatch actual native repeated keydowns');
    await release(heldKey);
    const lifted=await page.evaluate(()=>({state:__game.state(),grab:__game.catchControl()}));
    assert.equal(lifted.state.grabArmed,false,'releasing held JUMP, including its native keyboard click, cannot arm reception');
    assert.equal(lifted.grab.attempts,0,'focused Space/Enter keyup cannot synthesize a second primary action');
   }else{
    await tap('#tapBtn','Space');
    const requested=await page.evaluate(()=>__game.state());
    assert(requested.jumpQueued||requested.state==='fly','one short JUMP tap must queue or launch without a hold');
    assert.equal(requested.holding,false,'a finished tap must leave no finger/key held');
    await tickUntil('air');
    if(jump%3===1){
     const waiting=await page.evaluate(()=>__game.catchControl());
     assert.equal(waiting.ready,false,'the early-air test must press during WAIT');
     await tap('#tapBtn','Space');
     const early=await page.evaluate(()=>({state:__game.state(),grab:__game.catchControl()}));
     assert.equal(early.grab.reason,'too-early','WAIT must reject an early request');
     assert(!early.state.grabArmed&&!early.state.jumpQueued,'an early GRAB cannot arm or queue a jump');
    }
   }
   const intent=await armGrab(jump%3===2?.8:0);
   const caught=await tickUntil('catch',before.state.active);validateCatch(caught);
   assert.equal(caught.state.flips,0,'ordinary JUMP + GRAB cannot request a salto');
   assert.equal(caught.state.jumpQueued,false,'GRAB must not queue another jump after catch');
   assert.equal(caught.state.releaseCount,before.state.releaseCount+1,'JUMP + GRAB must create exactly one launch');
   assert.equal(caught.grab.lastCatch.flightId,intent.requested.grab.flightId,'the actual catch must consume this flight’s requested grip');
   await page.evaluate(()=>{for(let frame=0;frame<30;frame++)__inputTick()});
   assert.equal(await page.evaluate(()=>__game.state().releaseCount),caught.state.releaseCount,'GRAB cannot trigger a phantom launch after contact');
   results.push({input:touch?'native-touch':'keyboard',action:'JUMP-GRAB',timing,active:caught.state.active,gap:caught.flight.catchGap,grab:intent.requested.grab,lastCatch:caught.grab.lastCatch});
   if(!jump)await capture('ordinary-catch');
  }
  if(!process.env.TRAPEZE_INPUT_JUMPS){
   if(touch){
    // A real omission, with no QA force hook: the palms may seek the bar but
    // the game must let the human fall if the player never requests GRAB.
    await boot();await tap('#tapBtn','Space');await tickUntil('air');
    const missed=await page.evaluate(()=>{
     let sawFall=false;
     for(let frame=0;frame<60*15;frame++){
      const state=__game.state();sawFall ||=state.state==='fumble';
      if(state.state==='water')return {state,grab:__game.catchControl(),motion:__game.motion(),sawFall};
      if(state.active>0)throw new Error('Omitting GRAB still produced an automatic catch');
      __inputTick();
     }throw new Error('Missing GRAB did not produce a natural fall into water');
    });
    assert(missed.sawFall,'the water entry must follow the real descending fall');
    assert.equal(missed.state.active,0);assert.equal(missed.state.releaseCount,1);
    assert.equal(missed.grab.catches,0);assert.equal(missed.grab.attempts,0);
    assert.equal(missed.grab.lastFailure,'no-grab');
    await capture('missed-grab-water');
    results.push({input:'native-touch',action:'NO-GRAB-MISS',state:missed.state.state,releases:missed.state.releaseCount,reason:missed.grab.lastFailure});
   }
   await boot();await tap('#tapBtn','Space');await tickUntil('air');
   // A genuine reaction interval after takeoff precedes the separate SALTO.
   await page.evaluate(()=>{for(let frame=0;frame<6;frame++)__inputTick()});
   assert.equal(await page.evaluate(()=>__game.state().flipAvailable),true,'SALTO should be offered early in flight');
   await tap('#flipBtn','KeyF');
   assert.equal(await page.evaluate(()=>__game.state().flipRequested),true,'native SALTO must request the figure');
   const late=await tickUntil('late');
   const before=late.state.flipRequested,queued=late.state.jumpQueued;
   if(await page.locator('#flipBtn').isVisible())await tap('#flipBtn','KeyF');
   assert.equal(await page.evaluate(()=>__game.state().flipRequested),before,'late SALTO must not restart or cram a rotation');
   assert.equal(await page.evaluate(()=>__game.state().jumpQueued),queued,'a disabled SALTO cannot leak through as JUMP');
   const intent=await armGrab();
   const caught=await tickUntil('catch',0);validateCatch(caught);
   assert(caught.state.flips>=1,'accepted SALTO + GRAB must complete a figure and a real catch');
   assert(await page.evaluate(()=>__inputMaxTuck)>.5,'SALTO must group the actual articulated body');
   assert(caught.motion.tuckFraction<.2,'the flyer must extend before taking the bar');
   assert.equal(caught.state.releaseCount,1,'SALTO and GRAB cannot create another launch');
   await capture('salto-catch');
   results.push({input:touch?'native-touch':'keyboard',action:'SALTO-GRAB',active:caught.state.active,flips:caught.state.flips,gap:caught.flight.catchGap,grab:intent.requested.grab});
  }
  events.push(...await page.evaluate(()=>__inputTrace));
  await writeFile(path.join(out,`${touch?'touch':'keyboard'}-trace.json`),JSON.stringify({sourceBundle,assets,events,errors},null,2));
  assert.deepEqual(errors,[]);await context.close();
 }
 if(!process.env.TRAPEZE_INPUT_ONLY&&!process.env.TRAPEZE_INPUT_JUMPS){
  assert.equal(results.filter(row=>row.action==='JUMP-GRAB').length,6,'both native input paths need three ordinary catches');
  assert.equal(results.filter(row=>row.action==='SALTO-GRAB').length,2,'both native input paths need a salto');
  assert.equal(results.filter(row=>row.action==='NO-GRAB-MISS').length,1,'one phone smoke must prove omitting GRAB produces a natural fall');
 }
 console.log(JSON.stringify({status:process.env.TRAPEZE_INPUT_ONLY||process.env.TRAPEZE_INPUT_JUMPS?'DIAGNOSTIC PASS':'PASS',sourceBundle,results}));
}finally{await browser.close();await server.close()}
