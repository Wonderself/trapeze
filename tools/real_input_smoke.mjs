// Real keyboard and CDP touchscreen inputs drive the full charge / figures /
// OPEN loop. The shared fixed clock makes this input evidence, not phone FPS.
import assert from 'node:assert/strict';
import {readMenuPortraits,verifyMenuPortraits,verifyNativeMenuIdle,createRoutineSuite,validatePhysical} from './routine_browser.mjs';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
const suite=await createRoutineSuite(process.argv[2],process.argv[3]||'game3d/test/out/real-input','real-input');
const modes=process.env.TRAPEZE_INPUT_ONLY==='touch'?[true]:process.env.TRAPEZE_INPUT_ONLY==='keyboard'?[false]:[false,true];
const keys={tuck:'KeyF',layout:'Digit2',twist:'KeyT',pike:'KeyP',star:'Digit5',corkscrew:'KeyC'};
const buttons={tuck:'#flipBtn',layout:'#layoutBtn',twist:'#twistBtn',pike:'#pikeBtn',star:'#starBtn',corkscrew:'#corkscrewBtn'};
try{
 for(const touch of modes){
  const h=await suite.open('marc',touch),input=touch?'native-touch':'keyboard';
  let assets=null;
  try{
   assets={portraits:verifyMenuPortraits(await h.page.evaluate(readMenuPortraits)),menu:await h.menuState()};
   await verifyNativeMenuIdle(h.page);
   async function check(kind,fn){
    console.log(`CHECK ${input} ${kind}`);
    try{suite.report.runs.push({kind,input,character:'marc',status:'PASS',...await fn()});}
    catch(error){suite.report.failures.push({kind,input,error:error.message,snapshot:await h.read().catch(()=>null)});suite.report.runs.push({kind,input,status:'FAIL',error:error.message});throw error;}
   }
   async function takeoff(hold,key='Space',autoOpen=true){
    await h.setAutoOpen(autoOpen);await h.start('marina');if(!touch)await h.page.locator('#tapBtn').focus();
    const before=await h.read(),trace=hold<.28?await h.waitTiming('perfect'):[];await h.down('#tapBtn',key);
    trace.push(...await h.advance(Math.max(2,Math.round(hold*60))));if(hold>=.28)trace.push(...await h.waitTiming('perfect'));
    const held=await h.read();assert.equal(held.state,'swing','a charge cannot leave the bar before the finger/key is released');
    assert.equal(held.releaseCount,before.releaseCount,'holding LOAD cannot launch repeatedly');
    if(hold>=.28)assert.equal(held.routine.charge,1,'a brief .28–.30 second hold must already deliver full charge');
    if(hold<=.04)assert(held.routine.charge<.05,'a quick tap must remain a distinct light departure');
    if(!touch){for(let repeat=0;repeat<3;repeat++)await h.page.keyboard.down(key);}
    assert.equal((await h.read()).releaseCount,before.releaseCount,'native repeated keydown cannot release a charge');
    await h.up(key);trace.push(await h.read());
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
   if(touch)await check('cancelled-native-touch-keeps-bar-and-next-press-works',async()=>{
    await h.setAutoOpen(true);await h.start('marina');const before=await h.read(),cursor=await h.page.evaluate(()=>__routineInputs.length);
    await h.down();const trace=await h.advance(18),held=await h.read();assert.equal(held.state,'swing');assert.equal(held.releaseCount,before.releaseCount);
    await h.cancelPointer();const cancelled=await h.read(),inputState=await h.page.evaluate(()=>{const state=__game.state();return{holding:state.holding,jumpQueued:state.jumpQueued};});
    assert.equal(cancelled.state,'swing','native pointer cancellation launched the athlete');assert.equal(cancelled.releaseCount,before.releaseCount);assert.equal(inputState.holding,false);assert.equal(inputState.jumpQueued,false);
    trace.push(cancelled,...await h.advance(12));assert.equal((await h.read()).releaseCount,before.releaseCount,'cancelled touch queued a delayed departure');
    const events=await h.page.evaluate(cursor=>__routineInputs.slice(cursor),cursor);assert(events.some(event=>event.type==='pointercancel'&&event.trusted),'test did not dispatch an actual native pointercancel');
    const launched=await h.launch(.04);trace.push(...launched.trace);const result=await catchFlight(trace);
    assert.equal(result.caught.releaseCount,before.releaseCount+1,'a genuine successor press/release must launch exactly once');return{held,cancelled,inputState,events,...result};
   });
   for(const[hold,key,label]of[[.04,'Space','tap'],[.30,'Enter','quick-charge']]){
    await check(`normal-${label}`,async()=>{
     const launched=await takeoff(hold,key);const result=await catchFlight(launched.trace);
     assert.equal(result.caught.routine.pending.score,0,'ordinary flying cannot award an unchosen figure');
     if(label==='quick-charge')await h.capture('charged-catch');
     return{hold,duration:launched.flight.duration,key:touch?null:key,...result};
    });
   }
   for(const grade of['early','late'])await check(`default-FLOW-${grade}-release`,async()=>{
    await h.setAutoOpen(true);await h.start('marina');if(!touch)await h.page.locator('#tapBtn').focus();
    const before=await h.read();await h.down();const trace=await h.advance(18);
    trace.push(...await h.page.evaluate(grade=>{const trace=[];for(let i=0;i<720;i++){const s=__routineRead(),t=s.timing;if(t.ready&&t.grade===grade&&(grade==='early'?t.cursor<=.06:t.cursor>=.60))return trace;__routineTick();trace.push(__routineRead());}throw new Error('no clear '+grade+' phase');},grade));
    const offered=await h.read();await h.up();const released=await h.read();assert.equal(released.state,'fly');assert.equal(released.releaseCount,before.releaseCount+1);assert.equal(released.routine.lastReleaseTiming.grade,grade);assert.equal(released.routine.autoOpen,true);assert.equal(released.routine.figure.type,null);
    trace.push(released,...await h.advance(600,'land'));const missed=await h.read();assert(['fumble','water'].includes(missed.state),'mistimed native input did not cause a real miss');assert.equal(missed.score,before.score);assert.equal(missed.active,0);assert.equal(missed.netSaves,0);assert.equal(missed.show.falls,before.show.falls+1);assert.equal(missed.routine.pending.score,0);
    await h.capture(`native-${grade}-miss`);return{offered:offered.timing,consumed:released.routine.lastReleaseTiming,missed,physical:validatePhysical(trace,'mistimed '+input,{allowFall:true})};
   });
   for(const type of Object.keys(buttons)){
    await check(`${type}-FLOW`,async()=>{
     const launched=await takeoff(.30);const trace=launched.trace;
     trace.push(...await h.advance(120,'age',.12));
     const selected=await h.press(buttons[type],keys[type]);
     assert.equal(selected.routine.figure.type,type,'each native figure button must choose its own family');
     assert.equal(selected.routine.figure.phase,'active');
     trace.push(...await h.advance(240,'remaining',.65));
     assert.equal((await h.read()).routine.figure.phase,'active','the selected style remains active before the Flow boundary');
     const result=await catchFlight(trace);
     assert(result.caught.routine.autoOpenTriggered,'default Flow must recover the figure without an OPEN input');
     assert(result.caught.routine.lastBank.figures.includes(type),'only a genuinely completed native figure may be banked');
     await h.capture(`${type}-flow-catch`);
     return{type,selectedAt:selected.age,...result};
    });
   }
   await check('manual-FLIP-OPEN',async()=>{
    const launched=await takeoff(.30,'Space',false),trace=launched.trace;
    trace.push(...await h.advance(120,'age',.12));await h.figure('tuck');
    trace.push(...await h.advance(240,'remaining',.55));
    assert.equal((await h.read()).routine.figure.phase,'active','manual mode cannot recover without player input');
    const opened=await h.openBody();assert.equal(opened.routine.figure.phase,'opening');
    const result=await catchFlight(trace);assert.equal(result.caught.routine.autoOpenTriggered,false);
    return result;
   });
   if(touch){
    await check('change-family-FLOW',async()=>{
     const launched=await takeoff(.30);const trace=launched.trace;
     trace.push(...await h.advance(120,'age',.12));await h.figure('tuck');
     trace.push(...await h.advance(120,'age',.82));const before=await h.read();
     const changed=await h.figure('twist');assert.equal(changed.routine.figure.type,'twist');
     assert.equal(changed.routine.figure.pitch,before.routine.figure.pitch,'choosing another family cannot reset pitch');
     assert.equal(changed.routine.figure.twist,before.routine.figure.twist,'choosing another family cannot reset longitudinal twist');
     const result=await catchFlight(trace);assert(result.caught.routine.autoOpenTriggered);return result;
    });
    await check('manual-no-OPEN-water-RETRY',async()=>{
     const launched=await takeoff(.30,'Space',false);const trace=launched.trace;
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
 if(modes.length===2)assert.equal(suite.report.runs.length,25,'both paths need normal/charge, early/late timing misses, six Flow buttons and manual OPEN, plus phone cancellation, chain and failure/RETRY');
}catch(error){
 if(!suite.report.failures.length)suite.report.failures.push({kind:'setup-or-global',error:error.message});
 throw error;
}finally{await suite.finish();}
