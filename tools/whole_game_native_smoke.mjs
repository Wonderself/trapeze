// Native input/geometry regression. Preparation and syntax checks never open a browser.
import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRoutineSuite,FIGURES,TAP_HOLD,CHARGED_HOLD,validatePhysical,measuredBodyAxes,compactTrace,distance} from './routine_browser.mjs';

const args=process.argv.slice(2),option=name=>args.find(arg=>arg.startsWith(name+'='))?.slice(name.length+1);
const cases=(option('--cases')||'gauge,links,cancel,short').split(','),characters=(option('--characters')||'marc,claire').split(',');
assert(cases.every(value=>['gauge','links','cancel','short'].includes(value)),'Unknown case');
assert(characters.every(value=>['marc','claire'].includes(value)),'Unknown character');
if(!args.includes('--run')){
 console.log(JSON.stringify({status:'PREPARED_ONLY_NATIVE_NOT_RUN',GPU:false,characters,cases,run:'node whole-game-native-smoke.mjs IMMUTABLE_SITE FRESH_OUTPUT --run'}));
 process.exit(0);
}
assert(args[0]&&!args[0].startsWith('--')&&args[1]&&!args[1].startsWith('--'),'Immutable site and fresh output required');
await access(path.resolve(args[1])).then(()=>{throw Error('Use a fresh native output directory');},error=>{if(error.code!=='ENOENT')throw error;});
const suite=await createRoutineSuite(args[0],args[1],'whole-game-native');
suite.report.scope={characters,cases,kind:'Actual touch input and rendered-game geometry; charged forecast, buffered styles, OPEN priority and honest short-arc rejection',clock:'Controlled60Hz real application RAF, not phone FPS or human playtest',forbiddenMutations:'No internal state/position/COM/receiver/timing setters, catch force or fake input dispatch'};
suite.report.runner={file:fileURLToPath(import.meta.url),sha256:createHash('sha256').update(await readFile(fileURLToPath(import.meta.url))).digest('hex')};
let game,activeRun,activeSamples=[];
const circularDifference=(a,b)=>Math.abs(Math.atan2(Math.sin((a-b)*Math.PI*2),Math.cos((a-b)*Math.PI*2)))/(Math.PI*2);
const uniqueEvents=samples=>{const ids=new Set();return samples.flatMap(sample=>sample.routine.figure.completed||[]).filter(event=>!ids.has(event.id)&&ids.add(event.id));};
const trace=samples=>compactTrace(samples).map((row,index)=>({...row,queuedType:samples[index].routine.figure.queuedType,lastLink:samples[index].routine.figure.lastLink}));

function readControls(){
 const gauge=document.getElementById('jumpTiming'),button=document.getElementById('tapBtn');
 const number=element=>{const match=element?.style.transform.match(/translateX\(([-.0-9e+]+)%\)/i);return match?Number(match[1])/100:null;};
 const cursor=gauge?.querySelector('.timing-cursor'),prediction=gauge?.querySelector('.timing-prediction');
 const visible=element=>!!element&&!element.hidden&&getComputedStyle(element).display!=='none'&&getComputedStyle(element).visibility!=='hidden'&&element.getBoundingClientRect().width>0;
 return{frame:__routineFrame,current:__game.launchTiming(),forecast:__game.launchTiming(.28)?.predicted,
  currentCursor:number(cursor),predictionCursor:number(prediction),predictionVisible:visible(prediction),gaugeVisible:visible(gauge),
  chargeReady:gauge?.dataset.chargeReady,pressReady:button?.classList.contains('press-ready'),charging:button?.classList.contains('charging'),
  meterValue:Number(gauge?.querySelector('[role="meter"]')?.getAttribute('aria-valuenow')),
  labels:[...document.querySelectorAll('#gameActions .figure-button')].map(button=>({id:button.id,disabled:button.disabled,queued:button.classList.contains('figure-queued'),pressed:button.getAttribute('aria-pressed'),label:button.getAttribute('aria-label')}))};
}
async function screenshot(name){
 // Render the current actual frame without advancing its clock or changing
 // camera, pose, physics or quality. The initial cold menu has no engine.
 await game.page.evaluate(()=>{if(window.__game&&__game.state().mode!=='menu')__game.inspectFrame().render({opticalReason:'whole-game06-native-smoke'});});
 const file=path.join(suite.out,`${game.character}-${name}.png`);await game.page.screenshot({path:file,timeout:60000});return{file,sample:await game.read()};
}
function checkCatch(before,end,samples,label){
 assert.equal(end.state,'swing',label+': no real receiving grip');assert.equal(end.active,before.active+1);
 assert.equal(end.lives,before.lives);assert.equal(end.netSaves,before.netSaves);
 assert(end.catchDisplacement<1e-9&&end.visualCatchCOMJump<.005,label+': capture moved COM');
 assert(end.catchEnergyAfter<=end.catchEnergyBefore+1e-8,label+': capture injected energy');
 assert(Number.isFinite(end.catchGap)&&end.catchGap<=.035+1e-9,label+': actual palms were outside the receiving bar at admission');
 assert(distance(end.capture.comBefore,end.capture.comAfter)<1e-9&&distance(end.capture.renderedBefore,end.capture.renderedAfter)<.005,label+': physical/rendered capture snapshots jumped');
 assert.equal(end.routine.pending.score,0);for(const sample of samples.filter(sample=>sample.state==='fly'))assert.equal(sample.score,before.score,label+': provisional score banked before contact');
 return validatePhysical(samples,label);
}
async function finishFlight(before,samples,label){
 samples.push(...await game.advance(360,'land'));const catchSample=await game.read();
 const physical=checkCatch(before,catchSample,samples,label);
 samples.push(...await game.advance(12));validatePhysical(samples,label+' including attached absorption');
 return{catch:catchSample,afterAbsorption:await game.read(),physical};
}
async function startRun(kind){
 activeRun={kind,character:game.character,status:'RUNNING'};activeSamples=[];suite.report.runs.push(activeRun);
 const start=await game.start('marina');assert.equal(start.routine.autoOpen,true,'Flow default changed');return start;
}
async function proveQueued(first='tuck',next='twist'){
 await startRun('Two real linked styles from an early next touch');
 const launch=await game.launch(CHARGED_HOLD),samples=activeSamples;samples.push(...launch.trace,launch.flight);
 samples.push(...await game.advance(240,'age',.08));const chosen=await game.figure(first);samples.push(chosen);
 assert.equal(chosen.routine.figure.type,first);assert.equal(chosen.routine.figure.phase,'active');
 samples.push(...await game.advance(240,'age',.25));const beforeRequest=await game.read(),queued=await game.figure(next);samples.push(queued);
 assert.equal(queued.routine.figure.type,first,'next touch prematurely interrupted the current first turn');
 assert.equal(queued.routine.figure.queuedType,next);assert.equal(queued.routine.queuedFigure,next);
 assert.equal(queued.routine.figure.completed.length,0,'quarter-second next touch manufactured a completed turn');
 assert.equal(queued.routine.pending.score,beforeRequest.routine.pending.score);
 const controls=await game.page.evaluate(readControls),button=controls.labels.find(row=>row.id===FIGURES[next].selector.slice(1));
 assert(button?.queued&&button.pressed==='true'&&!button.disabled,'native next touch has no immediate visible queued acknowledgment');
 activeRun.queue=await screenshot('linked-next-queued');activeRun.queueControls=controls;
 let handoff;
 for(let frame=0;frame<120;frame++){
  const rows=await game.advance(1);samples.push(...rows);const current=await game.read();
  if(current.routine.figure.type===next){handoff=current;break;}
  assert.equal(current.routine.figure.type,first);assert.equal(current.routine.figure.lastLink,null);
 }
 assert(handoff,'queued figure never started');const link=handoff.routine.figure.lastLink,firstEvent=handoff.routine.figure.completed.find(event=>event.type===first);
 assert(firstEvent?.qualified&&firstEvent.rotation>=Math.PI*2-.35-1e-5,'next style began before a real first turn');
 assert.equal(link.from,first);assert.equal(link.to,next);assert(link.startedAt>link.requestedAt);
 assert(firstEvent.at<=link.startedAt+1e-10);assert.equal(handoff.routine.figure.queuedType,null);
 const sourcePose=handoff.routine.figure.sourcePose;assert(sourcePose&&Number.isFinite(sourcePose.pitch));
 const direction=Math.sign(FIGURES[first].nominal.pitch),expectedPitch=chosen.routine.figure.pitch+direction*firstEvent.pitchRotation;
 assert(Math.abs(sourcePose.pitch-expectedPitch)<1e-7,'handoff did not use the actual first-turn source pose');
 activeRun.handoff=handoff;activeRun.handoffImage=await screenshot('linked-actual-handoff');
 const completed=await finishFlight(launch.before,samples,'buffered linked catch'),events=uniqueEvents(samples);
 for(const type of[first,next]){assert(events.some(event=>event.type===type&&event.qualified));assert(completed.catch.show.lastBank.figures.includes(type),'real receiving grip did not bank '+type);}
 const axes=measuredBodyAxes(samples.filter(sample=>sample.state==='fly'));
 assert(axes.pitchTravel>5.5&&axes.twistTravel>5.5,'the actual body mesh did not complete the two independent rotations');
 activeRun.catchImage=await screenshot('linked-banked-catch');Object.assign(activeRun,{launch,events,axes,...completed,trace:trace(samples),status:'PASS'});
}
async function proveOpenPriority(){
 await startRun('Native OPEN cancels a visible pending next style');
 const launch=await game.launch(CHARGED_HOLD),samples=activeSamples;samples.push(...launch.trace,launch.flight);
 samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure('tuck'));
 samples.push(...await game.advance(240,'age',.25));const queued=await game.figure('twist');samples.push(queued);assert.equal(queued.routine.figure.queuedType,'twist');
 const opened=await game.openBody();samples.push(opened);assert.equal(opened.routine.figure.queuedType,null);assert.equal(opened.routine.figure.phase,'opening');
 const controls=await game.page.evaluate(readControls);assert(!controls.labels.find(row=>row.id==='twistBtn').queued,'OPEN left a stale next-style selection');
 activeRun.opened=opened;activeRun.openImage=await screenshot('open-cancelled-link');
 const completed=await finishFlight(launch.before,samples,'OPEN-priority catch');
 assert(!samples.some(sample=>sample.routine.figure.lastLink),'cancelled link sampled a later handoff');
 assert(!completed.catch.show.lastBank.figures.includes('twist'),'OPEN cancellation banked the unperformed next style');
 activeRun.catchImage=await screenshot('open-cancelled-catch');Object.assign(activeRun,{launch,...completed,events:uniqueEvents(samples),trace:trace(samples),status:'PASS'});
}
async function proveShortArc(){
 await startRun('A short STAR arc explicitly refuses an impossible next turn');
 const launch=await game.launch(TAP_HOLD),samples=activeSamples;samples.push(...launch.trace,launch.flight);
 assert(launch.flight.duration<2.2,'short-arc witness unexpectedly used a long/boosted launch');
 // Delaying STAR to250ms leaves an honest first turn, but not a second one
 // and its recovery. No state or duration is forced by this witness.
 samples.push(...await game.advance(240,'age',.25));samples.push(await game.figure('star'));
 samples.push(...await game.advance(240,'age',.45));const before=await game.read(),controls=await game.page.evaluate(readControls),button=controls.labels.find(row=>row.id==='twistBtn');
 assert(button.disabled&&!button.queued&&/not enough airtime/i.test(button.label),'an impossible next turn is not visibly explained by the native control');
 const after=await game.figure('twist');samples.push(after);assert.equal(after.routine.figure.commandCount,before.routine.figure.commandCount);assert.equal(after.routine.figure.queuedType,null);assert.equal(after.routine.figure.type,'star');
 activeRun.refusal=controls;activeRun.refusalImage=await screenshot('short-star-refused-next');
 const completed=await finishFlight(launch.before,samples,'honest short-arc catch');
 assert(!completed.catch.show.lastBank.figures.includes('twist'));assert(!samples.some(sample=>sample.routine.figure.lastLink));
 Object.assign(activeRun,{launch,...completed,events:uniqueEvents(samples),trace:trace(samples),status:'PASS'});
}
async function proveGauge(){
 await startRun('Visible current marker and full-charge forecast guide a real charged touch release');
 const samples=activeSamples,observations=[];let previous=null,ready=null,freshMatches=0;
 for(let frame=0;frame<720;frame++){
  const control=await game.page.evaluate(readControls),state=await game.read();samples.push(state);
  assert.equal(state.state,'swing');assert(control.gaugeVisible&&control.predictionVisible&&!control.charging);
  assert(circularDifference(control.currentCursor,control.current.cursor)<2e-6,'white release marker differs from the real current timing');
  assert.equal(control.meterValue,Math.round(control.current.cursor*100));
  const readyClass=control.chargeReady==='true';assert.equal(control.pressReady,readyClass,'primary button and forecast disagree');
  const fresh=previous!==null&&control.predictionCursor!==previous;
  if(fresh){
   freshMatches++;assert(circularDifference(control.predictionCursor,control.forecast.cursor)<2e-6,'fresh hollow marker differs from the actual280ms forecast');
   assert.equal(readyClass,['good','perfect'].includes(control.forecast.grade));
  }
  observations.push({...control,fresh});previous=control.predictionCursor;
  if(fresh&&freshMatches>=3&&control.forecast.grade==='perfect'&&control.forecast.cursor>.25&&control.forecast.cursor<.31){ready={state,control};break;}
  samples.push(...await game.advance(1));
 }
 assert(ready&&freshMatches>=3,'no fresh visible full-charge opportunity within a natural swing');
 activeRun.ready=ready;activeRun.gaugeImage=await screenshot('gauge-forecast-ready');
 const before=await game.read();await game.down();samples.push(...await game.advance(1));
 const charging=await game.page.evaluate(readControls);assert(charging.charging&&!charging.predictionVisible,'full-charge ghost remained during real charging');
 assert(circularDifference(charging.currentCursor,charging.current.cursor)<2e-6,'charging moved the current release cursor away from physics');
 samples.push(...await game.advance(16));const beforeRelease=await game.read();assert(beforeRelease.timing.suitable,'visible full-charge cue did not lead to the actual green release window');
 assert(Math.abs(beforeRelease.routine.holdAge-.28)<=1/60+.0001);
 await game.up();const released=await game.read();samples.push(released);assert.equal(released.state,'fly');assert.equal(released.releaseCount,before.releaseCount+1);
 assert.equal(released.routine.lastReleaseTiming.grade,beforeRelease.timing.grade,'release used the forecast instead of its actual current grade');
 assert(released.routine.lastReleaseTiming.suitable);assert(released.routine.lastLaunchWait<=1/60+1e-8,'a guided release secretly waited for a later timing window');
 const completed=await finishFlight(before,samples,'forecast-guided physical catch');
 activeRun.catchImage=await screenshot('gauge-guided-catch');Object.assign(activeRun,{observations,freshMatches,charging,beforeRelease,released,...completed,trace:trace(samples),status:'PASS'});
}
try{
 for(const character of characters){
  game=await suite.open(character,true,{fullfx:true,viewport:{width:390,height:844},deviceScaleFactor:2});
  const cold=suite.report.startup.at(-1);assert(cold.deferredEngine&&cold.enginePresent===false&&cold.gl.attempts===0&&cold.gl.contexts===0,'cold illustrated menu created an engine or WebGL context');
  await screenshot('cold-illustrated-menu');
  for(const name of cases){if(name==='gauge')await proveGauge();else if(name==='links')await proveQueued();else if(name==='cancel')await proveOpenPriority();else await proveShortArc();}
  const inputs=await game.page.evaluate(()=>__routineInputs),touches=inputs.filter(input=>input.type==='pointerdown');
  assert(touches.filter(input=>input.target==='tapBtn').length>=cases.length,'native primary-touch inventory is incomplete');assert(touches.every(input=>input.trusted),'untrusted synthetic pointer command was used');
  suite.report.runs.push({kind:'Trusted native touch command inventory',character,status:'PASS',inputs});assert.deepEqual(game.errors,[]);
  await game.context.close();game=null;
 }
}catch(error){
 if(activeRun){activeRun.status='FAIL';activeRun.error=error.stack||error.message;activeRun.trace=trace(activeSamples);}
 suite.report.failures.push(error.stack||error.message);console.error(error);process.exitCode=1;
}finally{await game?.context.close();await suite.finish();}
