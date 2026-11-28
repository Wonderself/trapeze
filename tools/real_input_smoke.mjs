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
 for(const touch of (process.env.TRAPEZE_INPUT_ONLY==='touch'?[true]:[false,true])){
  const context=await browser.newContext({viewport:touch?{width:390,height:844}:{width:1280,height:800},hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
  await context.addInitScript(()=>{
   let now=0,id=0;const callbacks=new Map();
   requestAnimationFrame=callback=>{callbacks.set(++id,callback);return id};cancelAnimationFrame=id=>callbacks.delete(id);
   window.__inputTick=()=>{if(!now)now=performance.now();now+=1000/60;const current=[...callbacks.values()];callbacks.clear();current.forEach(fn=>fn(now));};
   window.__inputTrace=[];
   window.__inputMaxTuck=0;
   for(const type of ['pointerdown','pointerup','click','keydown','keyup'])addEventListener(type,event=>{
    if(window.__game?.state().mode==='playing')__inputTrace.push({type,code:event.code||null,target:event.target?.id||null,state:__game.state()});
   },true);
  });
  const page=await context.newPage(),errors=[],events=[],assets=[];page.on('pageerror',e=>errors.push(e.message));
  const cdp=touch?await context.newCDPSession(page):null;
  const tickUntil=(kind,active=0)=>page.evaluate(({kind,active})=>{
   for(let frame=0;frame<60*30;frame++){
    const s=__game.state(),m=__game.motion();
    __inputMaxTuck=Math.max(__inputMaxTuck,m.tuckFraction||0);
    if(kind==='ready'&&s.state==='swing'&&__game.flight().planned)return {state:s,motion:m};
    if(kind==='later'&&s.state==='swing'&&m.catchAge>.5&&!__game.flight().planned)return {state:s,motion:m};
    if(kind==='air'&&s.state==='fly')return {state:s,motion:m};
    if(kind==='catch'&&s.active>active)return {state:s,motion:m,flight:__game.flight()};
    if(kind==='late'&&s.state==='fly'&&m.flightT>.65*m.duration&&!s.flipAvailable)return {state:s,motion:m};
    if(s.state==='fumble'||s.lives<3||s.netSaves>0)throw new Error(`${kind}: a life or net save replaced the requested jump`);
    __inputTick();
   }throw new Error(`Native-input timeout waiting for ${kind}`);
  },{kind,active});
  const tap=async(selector,key)=>{
   if(!touch){await page.keyboard.down(key);await page.keyboard.up(key);return;}
   const box=await page.locator(selector).boundingBox();assert(box,`${selector} must be visible for native touch`);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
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
   if(timing==='early'||timing==='later')assert.equal(before.planned,false,`${timing} tap must exercise the queue outside a viable window`);
   console.log(`CHECK ${touch?'native-touch':'keyboard'} JUMP ${jump+1} ${timing}`);
   await tap('#tapBtn','Space');
   const requested=await page.evaluate(()=>__game.state());
   assert(requested.jumpQueued||requested.state==='fly','one short JUMP tap must queue or launch without a hold');
   assert.equal(requested.holding,false,'a finished tap must leave no finger/key held');
   const caught=await tickUntil('catch',before.state.active);validateCatch(caught);
   assert.equal(caught.state.flips,0,'JUMP cannot accidentally request a salto');
   assert.equal(caught.state.jumpQueued,false,'one tap must not queue an extra jump after catch');
   results.push({input:touch?'native-touch':'keyboard',action:'JUMP',timing,active:caught.state.active,gap:caught.flight.catchGap});
   if(!jump)await capture('ordinary-catch');
  }
  if(!process.env.TRAPEZE_INPUT_JUMPS){
   if(touch){
    // One targeted phone case: an airborne JUMP queues exactly the next bar.
    // No held finger or second interaction is allowed between the two catches.
    await boot();await tap('#tapBtn','Space');await tickUntil('air');
    await tap('#tapBtn','Space');
    const queued=await page.evaluate(()=>__game.state());
    assert(queued.jumpQueued&&!queued.holding,'an airborne tap must buffer the next jump without a hold');
    validateCatch(await tickUntil('catch',0));
    const second=await tickUntil('catch',1);validateCatch(second);
    assert.equal(second.state.releaseCount,2,'two taps must produce exactly two launches');
    assert.equal(second.state.jumpQueued,false,'the airborne request must be consumed once');
    await page.evaluate(()=>{for(let frame=0;frame<60;frame++)__inputTick()});
    assert.equal(await page.evaluate(()=>__game.state().releaseCount),2,'the buffered jump cannot duplicate itself');
    results.push({input:'native-touch',action:'JUMP-AIR-QUEUE',active:second.state.active,releases:second.state.releaseCount,gap:second.flight.catchGap});
   }
   await boot();await tap('#tapBtn','Space');await tickUntil('air');
   // Leave a real 100 ms reaction interval after take-off, instead of requiring
   // the second control on the exact first airborne simulation step.
   await page.evaluate(()=>{for(let frame=0;frame<6;frame++)__inputTick()});
   assert.equal(await page.evaluate(()=>__game.state().flipAvailable),true,'SALTO should be offered early in flight');
   await tap('#flipBtn','KeyF');
   assert.equal(await page.evaluate(()=>__game.state().flipRequested),true,'native SALTO tap must request the figure');
   const late=await tickUntil('late');
   const before=late.state.flipRequested,queued=late.state.jumpQueued;
   // The same real button stays inert once extension must begin.
   if(await page.locator('#flipBtn').isVisible())await tap('#flipBtn','KeyF');
   assert.equal(await page.evaluate(()=>__game.state().flipRequested),before,'late SALTO must not restart or cram a rotation');
   assert.equal(await page.evaluate(()=>__game.state().jumpQueued),queued,'a disabled SALTO cannot leak through as a JUMP');
   const caught=await tickUntil('catch',0);validateCatch(caught);
   assert(caught.state.flips>=1,'an accepted SALTO must visibly complete a figure');
   assert(await page.evaluate(()=>__inputMaxTuck)>.5,'SALTO must group the actual articulated body');
   assert(caught.motion.tuckFraction<.2,'the flyer must extend before taking the bar');
   await capture('salto-catch');
   results.push({input:touch?'native-touch':'keyboard',action:'SALTO',active:caught.state.active,flips:caught.state.flips,gap:caught.flight.catchGap});
  }
  events.push(...await page.evaluate(()=>__inputTrace));
  await writeFile(path.join(out,`${touch?'touch':'keyboard'}-trace.json`),JSON.stringify({sourceBundle,assets,events,errors},null,2));
  assert.deepEqual(errors,[]);await context.close();
 }
 if(!process.env.TRAPEZE_INPUT_ONLY&&!process.env.TRAPEZE_INPUT_JUMPS){
  assert.equal(results.filter(row=>row.action==='JUMP').length,6,'both native input paths need three ordinary catches');
  assert.equal(results.filter(row=>row.action==='SALTO').length,2,'both native input paths need a salto');
  assert.equal(results.filter(row=>row.action==='JUMP-AIR-QUEUE').length,1,'one phone smoke must cover buffering a jump in the air');
 }
 console.log(JSON.stringify({status:process.env.TRAPEZE_INPUT_ONLY||process.env.TRAPEZE_INPUT_JUMPS?'DIAGNOSTIC PASS':'PASS',sourceBundle,results}));
}finally{await browser.close();await server.close()}
