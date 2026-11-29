// Real keyboard and CDP touchscreen inputs drive the full charge / figures /
// OPEN loop. The shared fixed clock makes this input evidence, not phone FPS.
import assert from 'node:assert/strict';
import {createRoutineSuite,validatePhysical} from './routine_browser.mjs';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
const suite=await createRoutineSuite(process.argv[2],process.argv[3]||'game3d/test/out/real-input','real-input');
const modes=process.env.TRAPEZE_INPUT_ONLY==='touch'?[true]:process.env.TRAPEZE_INPUT_ONLY==='keyboard'?[false]:[false,true];
const keys={tuck:'KeyF',layout:'Digit2',twist:'KeyT'};
try{
 for(const touch of modes){
  const h=await suite.open('marc',touch),input=touch?'native-touch':'keyboard';
  let assets=null;
  try{
   assets=await h.page.evaluate(()=>({count:Number(document.documentElement.dataset.characterTextureCount),
    canvases:[...document.querySelectorAll('canvas[data-portrait]')].map(canvas=>({...canvas.dataset}))}));
   assert.equal(assets.count,6,'all six native character maps must be loaded');
   assert.equal(assets.canvases.length,2);assert(assets.canvases.every(c=>c.rendered==='true'&&c.faceSource&&c.surfaceSource&&c.hairSource),'both portraits must use the real native maps');
   async function check(kind,fn){
    console.log(`CHECK ${input} ${kind}`);
    try{suite.report.runs.push({kind,input,character:'marc',status:'PASS',...await fn()});}
    catch(error){suite.report.failures.push({kind,input,error:error.message});suite.report.runs.push({kind,input,status:'FAIL',error:error.message});throw error;}
   }
   async function takeoff(hold,key='Space'){
    await h.start('marina');if(!touch)await h.page.locator('#tapBtn').focus();
    const before=await h.read();await h.down('#tapBtn',key);
    const trace=await h.advance(Math.max(2,Math.round(hold*60)));
    const held=await h.read();assert.equal(held.state,'swing','a charge cannot leave the bar before the finger/key is released');
    assert.equal(held.releaseCount,before.releaseCount,'holding LOAD cannot launch repeatedly');
    if(!touch){for(let repeat=0;repeat<3;repeat++)await h.page.keyboard.down(key);}
    assert.equal((await h.read()).releaseCount,before.releaseCount,'native repeated keydown cannot release a charge');
    await h.up(key);trace.push(...await h.advance(240,'fly'));
    const flight=await h.read();assert.equal(flight.state,'fly');assert.equal(flight.releaseCount,before.releaseCount+1);
    assert.equal(flight.routine.figure.phase,'open','a normal departure starts open, without a hidden figure or OPEN request');
    return{before,flight,trace};
   }
   async function catchFlight(trace){
    trace.push(...await h.advance(240,'land'));const caught=await h.read();
    assert.equal(caught.state,'swing','an opened body should catch the receiver');
    assert.equal(caught.active,1);assert.equal(caught.releaseCount,1);assert.equal(caught.lives,3);assert.equal(caught.netSaves,0);
    assert(caught.catchDisplacement<1e-9,'a reception cannot teleport the physical COM');
    assert(caught.visualCatchCOMJump<.005,'the rendered acrobat must continue through contact');
    const physical=validatePhysical(trace,input);
    await h.advance(30);assert.equal((await h.read()).releaseCount,1,'OPEN and keyup cannot queue a phantom second launch');
    return{caught,physical};
   }
   for(const[hold,key,label]of[[.04,'Space','tap'],[.72,'Enter','charge']]){
    await check(`normal-${label}`,async()=>{
     const launched=await takeoff(hold,key);const result=await catchFlight(launched.trace);
     assert.equal(result.caught.routine.pending.score,0,'ordinary flying cannot award an unchosen figure');
     if(label==='charge')await h.capture('charged-catch');
     return{hold,duration:launched.flight.duration,key:touch?null:key,...result};
    });
   }
   for(const type of ['tuck','layout','twist']){
    await check(`${type}-OPEN`,async()=>{
     const launched=await takeoff(.72);const trace=launched.trace;
     trace.push(...await h.advance(120,'age',.12));
     const selected=await h.press(type==='tuck'?'#flipBtn':type==='layout'?'#layoutBtn':'#twistBtn',keys[type]);
     assert.equal(selected.routine.figure.type,type,'the separate native figure control must select its own family');
     assert.equal(selected.routine.figure.phase,'active');
     trace.push(...await h.advance(180,'remaining',.55));
     const active=await h.read();assert.equal(active.routine.figure.phase,'active','a figure cannot secretly OPEN itself');
     const opened=await h.openBody();assert.equal(opened.routine.figure.phase,'opening','a fresh primary press must start OPEN');
     const result=await catchFlight(trace);await h.capture(`${type}-catch`);
     return{type,selectedAt:selected.age,openedAt:opened.age,remaining:opened.duration-opened.age,...result};
    });
   }
   if(touch){
    await check('change-family-OPEN',async()=>{
     const launched=await takeoff(.72);const trace=launched.trace;
     trace.push(...await h.advance(120,'age',.12));await h.figure('tuck');
     trace.push(...await h.advance(120,'age',.48));const before=await h.read();
     const changed=await h.figure('twist');assert.equal(changed.routine.figure.type,'twist');
     assert.equal(changed.routine.figure.pitch,before.routine.figure.pitch,'choosing another family cannot reset pitch');
     assert.equal(changed.routine.figure.twist,before.routine.figure.twist,'choosing another family cannot reset longitudinal twist');
     trace.push(...await h.advance(180,'remaining',.55));await h.openBody();
     return catchFlight(trace);
    });
    await check('no-OPEN-water-RETRY',async()=>{
     const launched=await takeoff(.72);const trace=launched.trace;
     trace.push(...await h.advance(120,'age',.12));await h.figure('tuck');
     trace.push(...await h.advance(480,'impact'));const missed=await h.read();
     assert.equal(missed.state,'water','a figure kept compact must miss and fall naturally');
     assert.equal(missed.active,0);assert.equal(missed.releaseCount,1);
     assert(trace.some(f=>f.state==='fumble'),'the water entry must follow the real ballistic descent');
     await h.capture('no-open-water');await h.press('#tapBtn','Space');
     trace.push(...await h.advance(30));const recovered=await h.read();
     assert.equal(recovered.state,'swing','native RETRY must return to a playable bar');
     assert.equal(recovered.active,0);assert.equal(recovered.releaseCount,1);
     return{missed,recovered,physical:validatePhysical(trace,'no OPEN',{allowFall:true})};
    });
   }
   assert.deepEqual(h.errors,[],'no JavaScript or shader error is allowed');
   const events=await h.page.evaluate(()=>__routineInputs);
   if(!touch)for(const key of ['Space','Enter'])assert(events.some(e=>e.type==='keydown'&&e.code===key&&e.repeat),'native repeated Space and Enter must actually be dispatched');
  }finally{
   try{
    const events=await h.page.evaluate(()=>__routineInputs);
    await writeFile(path.join(suite.out,`${touch?'touch':'keyboard'}-trace.json`),JSON.stringify({bundle:suite.report.bundle,assets,events,errors:h.errors},null,2));
   }finally{await h.context.close();}
  }
 }
 if(modes.length===2)assert.equal(suite.report.runs.length,12,'both input paths need normal/charge and all three families, plus phone chain and real failure/RETRY');
}catch(error){
 if(!suite.report.failures.length)suite.report.failures.push({kind:'setup-or-global',error:error.message});
 throw error;
}finally{await suite.finish();}
