// Native player-controlled risk. The timing sweep is a declared finite policy,
// never a claim about human success probability. No cue/planner selects its taps.
// Allocate the shared GPU before running. Controlled clock is not hardware FPS.
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';

const site=path.resolve(process.argv[2]||'_site');
const out=path.resolve(process.argv[3]||'game3d/test/out/grab-risk');
await mkdir(out,{recursive:true});
const startedAt=Date.now(),html=await readFile(path.join(site,'index.html'),'utf8');
const report={definition:'Native JUMP + intentional GRAB; explicit missing/mistimed/held-input failures and successful corrections. Sweep probability is the observed fraction under a uniform finite delay policy, not a human estimate. QA bar fixtures are disclosed.',
  site,bundle:html.match(/src="\.\/(assets\/[^"\s]+\.js)"/)?.[1],scenarios:[],timingSweeps:[],failures:[]};
const server=await startStaticServer(site);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});

async function open(character){
  const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});
  await context.addInitScript(()=>{
    let time=0,id=0;const callbacks=new Map();
    requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id;};cancelAnimationFrame=id=>callbacks.delete(id);
    window.__riskFrame=0;window.__riskEvents=[];
    window.__riskTick=()=>{if(!time)time=performance.now();time+=1000/60;__riskFrame++;const list=[...callbacks.values()];callbacks.clear();for(const fn of list)fn(time);};
    window.__riskRead=()=>{
      const s=__game.state(),m=__game.motion();return {frame:__riskFrame,s,age:m.flightT,duration:m.duration,control:__game.catchControl?.(),
        com:[m.com.x,m.com.y,m.com.z||0],ballistic:m.ballistic,bodyAngle:m.rig.bodyWorldAngle,
        hands:Math.max(...m.rig.handErrors),comError:m.rig.comError,catchDisplacement:m.catchDisplacement,visualCatchCOMJump:m.visualCatchCOMJump,
        water:__game.waterFall?.(),label:document.getElementById('tapBtn').innerText.trim()};
    };
    for(const type of['pointerdown','pointerup','click','keydown','keyup'])addEventListener(type,event=>{
      if(window.__game?.state().mode==='playing')__riskEvents.push({frame:__riskFrame,type,target:event.target?.closest?.('button')?.id||event.target?.id||null,code:event.code||null,repeat:!!event.repeat,state:__game.state().state});
    },true);
  });
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  await page.goto(server.origin+'/?lowfx',{timeout:60000});await page.waitForFunction(()=>!!window.__game,null,{polling:20});
  await page.evaluate(()=>{__game.skipIntro();__game.setRender(false);});
  let ready;const deadline=Date.now()+60000;
  do{
    ready=await page.evaluate(()=>{__riskTick();__riskTick();return {fonts:document.fonts.status,textures:document.documentElement.dataset.characterTextures,portraits:document.documentElement.dataset.portraits};});
    if(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.portraits==='ready')break;
    await page.waitForTimeout(20);
  }while(Date.now()<deadline);
  assert(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.portraits==='ready','real fonts/textures/portraits must precede PLAY');
  const cdp=await context.newCDPSession(page),read=()=>page.evaluate(()=>__riskRead());
  const step=async(kind,target=0)=>page.evaluate(({kind,target})=>{
    const trace=[];
    for(let i=0;i<600;i++){
      const current=__riskRead();
      if(kind==='fly'&&current.s.state==='fly')break;
      if(kind==='end'&&current.s.state!=='fly')break;
      if(kind==='age'&&(current.s.state!=='fly'||current.age>=target))break;
      if(kind==='last'&&(current.s.state!=='fly'||current.age+1/60>target-1e-7))break;
      if(kind==='impact'&&current.water?.impacted)break;
      __riskTick();trace.push(__riskRead());if(trace.at(-1).s.mode!=='playing')break;
    }return trace;
  },{kind,target});
  const down=async()=>{
    const box=await page.locator('#tapBtn').boundingBox();assert(box,'context action not visible');
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});
  };
  const up=()=>cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const tap=async()=>{await down();await up();return read();};
  const start=async(bar=0)=>{
    const s=await page.evaluate(()=>__game.state());
    if(s.mode==='playing')await page.locator('#pauseBtn').tap({force:true});
    if((await page.evaluate(()=>__game.state().mode))==='paused')await page.locator('#pauseMenuBtn').tap({force:true});
    if((await page.evaluate(()=>__game.state().mode))==='over'){
      if(await page.locator('#entry').evaluate(e=>!e.classList.contains('hidden'))){await page.locator('#entryInput').fill('QA');await page.locator('#entryOk').tap({force:true});}
      await page.locator('#againBtn').tap({force:true});
    }
    await page.locator(`.pick[data-char="${character}"]`).tap({force:true});await page.locator('#playBtn').tap({force:true});
    if(bar)await page.evaluate(bar=>__game.warp(bar),bar); // Explicit fixture, never represented as traversal.
    await page.evaluate(()=>{__riskEvents=[];});
    const before=await read();assert.equal(before.s.state,'swing');assert.equal(before.s.active,bar);return before;
  };
  const launch=async hold=>{
    if(hold)await down();else await tap();
    const response=await read();assert(response.s.jumpQueued||response.s.state==='fly','native JUMP lacks immediate acknowledgement');
    const trace=await step('fly'),flight=await read();assert.equal(flight.s.state,'fly','JUMP did not launch');
    assert.equal(!!flight.s.grabArmed,false,'launch/holding JUMP armed GRAB automatically');
    assert(flight.control&&Number.isFinite(flight.control.openAt)&&Number.isFinite(flight.control.closeAt),'declared GRAB window missing');
    return {flight,trace};
  };
  const capture=async name=>{
    await page.evaluate(()=>{__game.setRender(true);__riskTick();__game.setRender(false);});
    const file=path.join(out,`${character}-${name}.png`);await page.screenshot({path:file});return {file,sample:await read()};
  };
  return {context,page,errors,read,step,down,up,tap,start,launch,capture};
}

function geometry(trace){
  for(const sample of trace){
    if(sample.s.state==='fly'){
      const b=sample.ballistic,t=b.age,expected=[b.origin[0]+b.velocity[0]*t+.5*b.wind*t*t,b.origin[1]+b.velocity[1]*t-.5*b.gravity*t*t,b.origin[2]];
      assert(Math.hypot(...sample.com.map((v,k)=>v-expected[k]))<1e-6,'GRAB timing changed the ballistic COM');
    }
    if(sample.s.state==='swing'){assert(sample.hands<=.001,'caught palms exceed 1mm');assert(sample.comError<=.005,'caught rendered COM exceeds5mm');}
  }
}
async function trial(game,character,kind,bar=0,delay=null){
  const result={character,kind,bar,fixture:bar?'explicit QA warp after native PLAY':'native PLAY',delay,trace:[],frames:[]};
  const before=await game.start(bar),held=kind==='hold';
  const {flight,trace}=await game.launch(held);result.trace.push(...trace,flight);result.window=flight.control;
  assert(flight.control.closeAt-flight.control.openAt>=.50,'the advertised GRAB opportunity is narrower than a generous half-second');
  if(kind==='absent')result.frames.push(await game.capture('WAIT-after-launch'));
  if(kind==='early'||kind==='corrected'){
    assert(flight.age<flight.control.openAt,'early fixture is not before opening');
    const early=await game.tap();assert(!early.s.grabArmed,'too-early GRAB was silently latched');result.early=early;
  }
  const successful=['central','first-valid','last-valid','corrected','duplicate','paused'].includes(kind);
  if(successful||kind==='late'||kind==='sweep'){
    if(kind==='last-valid')result.trace.push(...await game.step('last',flight.control.closeAt));
    else{
      const age=kind==='first-valid'?flight.control.openAt:kind==='late'?flight.control.closeAt+.04:kind==='sweep'?delay:flight.duration-.30;
      result.trace.push(...await game.step('age',age));
    }
    const moment=await game.read();result.request=moment;
    if(moment.s.state==='fly'){
      if(kind==='central'&&bar===0)result.frames.push(await game.capture('GRAB-open'));
      const scoreBeforeInput=(await game.read()).s.score;
      const response=await game.tap();result.response=response;
      assert.equal(response.s.score,scoreBeforeInput,'the GRAB button awarded score before real contact');
      if(successful)assert(response.s.grabArmed||response.s.state==='swing',`${kind}: a declared valid native GRAB was rejected`);
      if(successful&&Number.isFinite(moment.control.attempts)&&Number.isFinite(response.control?.attempts))assert.equal(response.control.attempts,moment.control.attempts+1,'one native GRAB produced duplicate attempts');
      if(kind==='late')assert(!response.s.grabArmed,'a closed-window GRAB was accepted');
      if(kind==='central'&&bar===0)result.frames.push(await game.capture('READY-armed'));
      if(kind==='late')result.frames.push(await game.capture('LATE-refused'));
      if(kind==='duplicate'){await game.tap();assert.equal((await game.read()).s.jumpQueued,false,'repeated GRAB queued the next JUMP');}
      if(kind==='paused'){
        await game.page.locator('#pauseBtn').tap({force:true});const paused=await game.read();assert.equal(paused.s.mode,'paused');
        await game.page.evaluate(()=>{for(let n=0;n<90;n++)__riskTick();});const still=await game.read();
        assert.equal(still.age,paused.age,'pause advanced the GRAB flight timer');assert(still.s.grabArmed,'pause erased the accepted GRAB');
        await game.page.locator('#resumeBtn').tap({force:true});assert((await game.read()).s.grabArmed,'resume erased the accepted GRAB');result.pauseVerified=true;
      }
    }else if(successful)assert.fail(`${kind}: flight ended before the announced request time`);
  }
  result.trace.push(...await game.step('end'));if(held)await game.up();
  const end=await game.read();result.end=end;geometry(result.trace);
  result.caught=end.s.state==='swing'&&end.s.active===before.s.active+1;
  if(successful){
    assert(result.caught,`${kind}: valid GRAB failed to make the real contact`);
    assert.equal(end.s.lives,3);assert.equal(end.s.netSaves,0);assert.equal(end.s.releaseCount,1);
    assert.equal(end.s.jumpQueued,false,'GRAB queued an unrequested following jump');
    assert(end.catchDisplacement<1e-9&&end.visualCatchCOMJump<.005,'GRAB teleported COM into the bar');
  }else if(kind!=='sweep'){
    assert.equal(end.s.state,'fumble',`${kind}: missing/invalid GRAB did not cause a real missed reception`);
    assert.equal(end.s.active,before.s.active);assert.equal(end.s.releaseCount,1);assert(!end.s.grabArmed);
    assert.equal(end.s.combo,0,'a missed reception was rewarded as a catch');
  }
  if(kind==='absent'&&character==='marc'){
    result.frames.push(await game.capture('missing-grab-fall'));
    result.trace.push(...await game.step('impact'));const impact=await game.read();
    assert(impact.water.impacted&&impact.s.state==='water','a genuine missed GRAB never reached the sea');
    assert(impact.water.heroVisible,'the missing-GRAB victim vanished before the shark sequence');
    result.frame=await game.capture('missing-grab-water');
  }
  if(kind==='last-valid')result.frame=await game.capture(`late-valid-bar${bar}`);
  result.events=await game.page.evaluate(()=>__riskEvents);result.status='PASS';return result;
}

try{
  for(const character of['marc','claire']){
    const game=await open(character);
    try{
      const cases=[...['absent','hold','early','late','corrected','central','first-valid','last-valid','duplicate','paused'].map(kind=>({kind,bar:0})),
        ...[3,5,10].flatMap(bar=>['central','last-valid'].map(kind=>({kind,bar})))];
      for(const {kind,bar}of cases){
        const row={character,kind,bar};report.scenarios.push(row);
        try{Object.assign(row,await trial(game,character,kind,bar));}
        catch(error){row.status='FAIL';row.error=error.message;row.last=await game.read();row.frame=await game.capture(`${kind}-bar${bar}-FAIL`).catch(()=>null);report.failures.push(`${character}/${kind}/bar${bar}: ${error.message}`);}
      }
      // Sweep timings are fixed beforehand. No catchControl.ready/openAt or
      // planner/cue is consulted to select the sweep's native GRAB action.
      for(const bar of[0,3,5,10]){
        const delays=bar===5?[.15,.35,.55,.75,.95,1.15,1.35,1.55]:[.06,.18,.30,.42,.54,.66,.78,.90];
        const sweep={character,bar,policy:'uniform distribution over declared fixed seconds after takeoff',delays,attempts:[]};report.timingSweeps.push(sweep);
        for(const delay of delays){
          try{sweep.attempts.push(await trial(game,character,'sweep',bar,delay));}
          catch(error){sweep.attempts.push({delay,status:'FAIL',error:error.message,last:await game.read()});report.failures.push(`${character}/sweep${bar}/${delay}: ${error.message}`);}
        }
        sweep.successes=sweep.attempts.filter(a=>a.caught).length;sweep.sampleSize=sweep.attempts.length;sweep.observedSuccessFraction=sweep.successes/sweep.sampleSize;
        console.log(`GRAB RISK ${character}/bar${bar}: ${sweep.successes}/${sweep.sampleSize} fixed-delay catches`);
      }
      assert.deepEqual(game.errors,[],'browser errors');
    }finally{await game.context.close();}
  }
}catch(error){report.failures.push(`setup: ${error.message}`);}
finally{
  report.elapsedSeconds=(Date.now()-startedAt)/1000;report.status=report.failures.length?'FAIL':'PASS';
  await writeFile(path.join(out,'grab-risk.json'),JSON.stringify(report,null,2));await browser.close();await server.close();
}
console.log(JSON.stringify({status:report.status,bundle:report.bundle,elapsedSeconds:report.elapsedSeconds,
  scenarios:report.scenarios.map(r=>({character:r.character,kind:r.kind,bar:r.bar,status:r.status,error:r.error})),
  timingSweeps:report.timingSweeps.map(r=>({character:r.character,bar:r.bar,successes:r.successes,n:r.sampleSize,fraction:r.observedSuccessFraction})),
  failures:report.failures,report:path.join(out,'grab-risk.json')},null,2));
assert.equal(report.failures.length,0,'native GRAB risk acceptance failed');
