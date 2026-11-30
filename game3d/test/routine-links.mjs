import test from 'node:test';
import assert from 'node:assert/strict';
import {STANCES,createRoutineController,beginRoutineFlight,chooseStance,requestRoutineStance,routineStanceOptions,stepRoutine,routineSnapshot,openRoutine,bankRoutine,discardRoutine,canCatchRoutine} from '../src/routine-controller.js';

const dt=1/120,types=Object.keys(STANCES);
function flight({duration=2.3,autoOpen=true,id=1,first='tuck'}={}){
 const s=createRoutineController({autoOpen});
 beginRoutineFlight(s,{flightId:id,duration,pitch:-.2,pitchRate:.4,targetPitch:-.3,autoOpen});
 if(first)assert(chooseStance(s,first));return s;
}
const advance=(s,until,options={})=>{while(s.time<until-1e-9)stepRoutine(s,dt,options);return s;};
const physical=s=>({pitch:s.pitch,twist:s.twist,rates:{...s.rates},fold:s.fold,opening:s.opening});
const eventTypes=s=>new Set(s.events.map(event=>event.type));

test('a first figure starts immediately; a link acknowledges the next intent without changing the current body or score',()=>{
 const s=flight({first:null});const first=requestRoutineStance(s,'tuck',{token:'first'});
 assert.equal(first.kind,'started');assert.equal(s.figurePose.token,'first');
 advance(s,.25);const before=physical(s),episode={...s.episode};assert.equal(s.events.length,0);
 const result=requestRoutineStance(s,'twist',{token:'not-the-future-pose'});
 assert.deepEqual(result,{accepted:true,kind:'queued',type:'twist',reason:null,queuedType:'twist'});
 assert.deepEqual(physical(s),before);assert.deepEqual(s.episode,episode);assert.equal(s.type,'tuck');assert.equal(s.pendingPoints,0);
 const snap=routineSnapshot(s);assert.equal(snap.queuedType,'twist');assert.equal(snap.queuedLink.afterType,'tuck');
 assert(!Object.hasOwn(snap.queuedLink,'sourcePose'),'the press-time pose cannot be replayed at a later handoff');
});

test('the next figure begins only after the real first turn, using the pose callback at that instant',()=>{
 const s=flight();advance(s,.25);requestRoutineStance(s,'twist');let calls=0;
 while(!s.lastLink){
  const before=structuredClone(s),control=structuredClone(s);control.queuedStance=null;
  stepRoutine(control,dt);
  const willQualify=control.events.some(event=>event.type==='tuck');
  stepRoutine(s,dt,{linkPose:()=>{
   calls++;assert.equal(s.type,'tuck');assert(eventTypes(s).has('tuck'));assert.equal(s.events.length,1);
   assert.deepEqual(physical(s),physical(control),'linking preserves the integrated orientation and angular velocity exactly');
   return {token:'actual-handoff',time:s.time,pitch:s.pitch,twist:s.twist,upperBodyRates:{leftShoulder:.2}};
  }});
  if(!willQualify){assert.equal(s.type,'tuck');assert.equal(calls,0);assert.equal(s.events.length,0);assert.equal(s.pendingPoints,0);}
  assert(s.time<1.2,'the qualifying turn must not silently hang forever');
 }
 assert.equal(calls,1);assert.equal(s.type,'twist');assert.equal(s.figurePose.token,'actual-handoff');
 assert.equal(s.figurePose.time,s.lastLink.startedAt);assert.equal(s.lastCommand.source,'link');assert.equal(s.queuedStance,null);
 assert.equal(s.episode.activeTime,0,'the following figure has no invented elapsed time');
 assert(s.lastLink.startedAt>s.lastLink.requestedAt);advance(s,s.duration,{linkPose:()=>{calls++;}});assert.equal(calls,1);
 assert.deepEqual(eventTypes(s),new Set(['tuck','twist']));assert(canCatchRoutine(s));
 const result=bankRoutine(s);assert.equal(result.styles.length,2);assert(result.points>0);assert.equal(bankRoutine(s).points,0);
});

test('the latest accepted next intent replaces the buffer and the selected/current button cancels it without restarting',()=>{
 const s=flight({duration:2.6});advance(s,.25);requestRoutineStance(s,'twist');
 assert.equal(requestRoutineStance(s,'pike').kind,'queued');assert.equal(s.queuedStance.type,'pike');
 const before=physical(s),age=s.age;assert.equal(requestRoutineStance(s,'pike').kind,'cancelled');assert.equal(s.queuedStance,null);
 assert.deepEqual(physical(s),before);assert.equal(s.age,age);
 requestRoutineStance(s,'twist');assert.equal(requestRoutineStance(s,'tuck').kind,'cancelled');
 assert.equal(s.type,'tuck');assert.equal(s.age,age);assert.equal(s.queuedStance,null);
 requestRoutineStance(s,'twist');requestRoutineStance(s,'pike');advance(s,s.duration);
 assert.equal(s.lastLink.to,'pike');assert(!eventTypes(s).has('twist'));
});

test('slow first turns and last-moment requests are explicitly refused rather than silently starting an impossible link',()=>{
 const s=flight({duration:1.95,first:'star'});advance(s,.25);const before=structuredClone(s);
 const result=requestRoutineStance(s,'twist');assert.equal(result.kind,'rejected');assert.equal(result.reason,'not-enough-time-to-link');
 assert.deepEqual(s,before);advance(s,s.duration);assert.equal(s.lastLink,null);assert.deepEqual(eventTypes(s),new Set(['star']));assert(canCatchRoutine(s));
 const late=flight();advance(late,late.duration-.4);assert.equal(requestRoutineStance(late,'tuck').reason,'preparing-to-land');assert.equal(late.queuedStance,null);
});

test('manual links reserve a genuine turn and an OPEN budget while leaving direct manual risk available',()=>{
 const short=flight({autoOpen:false,duration:1.95,first:'star'});advance(short,.25);
 assert.equal(requestRoutineStance(short,'twist').kind,'rejected');assert.equal(short.queuedStance,null);
 const s=flight({autoOpen:false,duration:2.6});advance(s,.25);assert.equal(requestRoutineStance(s,'twist').kind,'queued');
 advance(s,s.duration-.55);assert(eventTypes(s).has('tuck')&&eventTypes(s).has('twist'));assert(openRoutine(s));advance(s,s.duration);assert(canCatchRoutine(s));
 const direct=flight({autoOpen:false,duration:.65,first:null});assert(chooseStance(direct,'star'),'the existing authoring/manual risk API stays immediate');
});

test('OPEN, automatic recovery, bank, discard and a new flight cannot carry an old linked intention',()=>{
 for(const action of ['open','bank','discard','new']){
  const s=flight();advance(s,.25);requestRoutineStance(s,'twist');assert(s.queuedStance);
  if(action==='open')assert(openRoutine(s));else if(action==='bank')bankRoutine(s);else if(action==='discard')discardRoutine(s);else beginRoutineFlight(s,{flightId:2,duration:1.95,pitch:0,targetPitch:0});
  assert.equal(s.queuedStance,null,action);
  // Bank/fall end the episode; main starts the next flight before stepping it.
  if(action==='bank'||action==='discard')beginRoutineFlight(s,{flightId:2,duration:1.95,pitch:0,targetPitch:0});
  advance(s,Math.min(s.duration,1.2),{linkPose:()=>{throw Error('Cancelled/ended links cannot sample a pose');}});assert.equal(s.lastLink,null,action);
 }
 const brake=flight();advance(brake,.25);requestRoutineStance(brake,'twist');
 // A capture horizon can be shortened by a caller; this diagnostic proves
 // recovery still cancels rather than overriding an OPEN once it begins.
 brake.duration=brake.time+.89;stepRoutine(brake,dt);assert(brake.flowPlan);assert.equal(brake.queuedStance,null);assert.equal(brake.lastLink,null);
});

test('choice previews are private, detached, deterministic and distinguish short-arc STAR from a viable long-arc link',()=>{
 const s=flight({duration:1.95,first:'star'});advance(s,.25);const before=structuredClone(s),options=routineStanceOptions(s);
 assert.deepEqual(s,before);assert.equal(options.length,6);assert(options.every(option=>Number.isFinite(option.remaining)&&option.minimumTime>0));
 assert.equal(options.find(option=>option.type==='twist').available,false);
 options[0].available='mutated';assert.notEqual(routineStanceOptions(s)[0].available,'mutated');assert.deepEqual(s,before);
 beginRoutineFlight(s,{flightId:2,duration:2.6,pitch:-.2,pitchRate:.4,targetPitch:-.3});chooseStance(s,'star');advance(s,.25);
 const long=routineStanceOptions(s).find(option=>option.type==='twist');assert(long.available&&long.linkable);assert(long.wait>0&&long.remaining>=long.minimumTime);
});

test('early request spam does not manufacture rotations, elapsed time or score',()=>{
 const s=flight({duration:2.6});
 for(let frame=0;frame<10;frame++){requestRoutineStance(s,types[(frame%5)+1]);stepRoutine(s,dt);}
 assert(s.time<.09);assert.equal(s.events.length,0);assert.equal(s.pendingPoints,0);assert.equal(s.episode.type,'tuck');
 discardRoutine(s);assert.equal(bankRoutine(s).points,0);
});

test('linked figures preserve both directions and remain real, catchable and one-time banked across30/60/120Hz',()=>{
 let accepted=0,rejected=0;
 for(const hz of[30,60,120])for(const duration of[1.95,2.3,2.6])for(const first of types)for(const next of types)if(first!==next){
  const s=flight({duration,first});let accumulated=0,requested=false,result;
  for(let frame=0;frame<Math.ceil(duration*hz)+1;frame++){
   if(!requested&&s.time>=.25-1e-9){result=requestRoutineStance(s,next);requested=true;}
   accumulated+=1/hz;
   while(accumulated>=dt-1e-10&&s.time<duration){accumulated-=dt;stepRoutine(s,dt);}
  }
  assert(requested);assert(canCatchRoutine(s),`${hz}/${duration}/${first}→${next}: recovery`);
  if(result.kind==='queued'){
   accepted++;assert(s.lastLink);assert.equal(s.lastLink.from,first);assert.equal(s.lastLink.to,next);
   assert(eventTypes(s).has(first)&&eventTypes(s).has(next),`${hz}/${duration}/${first}→${next}: both real turns`);
   const pitchEvents=s.events.filter(event=>STANCES[event.type].pitchRate);
   if(pitchEvents.length)assert(s.pitchDirection===Math.sign(STANCES[first].pitchRate||STANCES[next].pitchRate));
   const bank=bankRoutine(s);assert(bank.events.every(event=>event.qualified&&event.rotation>5.9));assert.equal(bankRoutine(s).points,0);
  }else{rejected++;assert.equal(s.lastLink,null);assert(!eventTypes(s).has(next));}
 }
 assert(accepted>200&&rejected>0);
});
