import assert from 'node:assert/strict';
import {createCourse} from '../src/course.js';
import {SHOW_DEFINITIONS} from '../src/show-programme.js';
import {PHYSICS_DT as dt,REAL_GRAVITY as g,BODY_REST_LENGTH as rest,stepAttached,stepFreeBar,suspensionPoint,freeBarPoint,bodyInertia,figureInertia,reachEnvelope,gripAlignmentAllowed,captureSuspension,applyReleaseReaction,launchProfile} from '../src/flight.js';
import {createRoutineController,beginRoutineFlight,stepRoutine,routineSnapshot,canCatchRoutine,chargeEffort} from '../src/routine-controller.js';
import {evaluateLaunchTiming,planTimedLaunch,LAUNCH_GOOD,LAUNCH_PERFECT} from '../src/launch-timing.js';

const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function initial(show,variant,scale){
 const bars=createCourse(undefined,show.variants[variant].route),active=show.startIndex;
 bars[active].theta=-.65;bars[active].omega=1;
 return {bars,active,time:0,charge:.85,attitude:-.6,H:bodyInertia(0,scale),body:{length:rest*scale,restLength:rest*scale,lengthV:0,angle:-.6,omega:1},scale,attachedAt:0};
}
function attached(s,holding=false){
 for(let i=0;i<s.bars.length;i++)if(i!==s.active)stepFreeBar(s.bars[i],dt,s.time);
 s.charge+=((holding?1:.55)-s.charge)*dt*2.5;
 const next=stepAttached(s.bars[s.active],s.body,dt,s.time,{attitude:s.attitude,momentum:s.H,drive:s.charge,holding,scale:s.scale});
 s.time+=dt;s.attitude=next.attitude;s.H=next.momentum;
 const com=suspensionPoint(s.bars[s.active],s.body,s.time);
 return {bar:s.bars[s.active],body:s.body,com,velocity:{x:com.vx,y:com.vy},target:s.bars[s.active+1],time:s.time,scale:s.scale,skill:s.active,attitudeAngle:s.attitude,attitudeOmega:s.H/bodyInertia(0,s.scale),charge:s.charge,encounter:s.bars[s.active].encounter,attachedAge:s.time-s.attachedAt};
}
function fly(args,plan,{fullCourse=null}={}){
 const target={...args.target},air=createRoutineController();
 beginRoutineFlight(air,{flightId:1,duration:plan.duration,pitch:args.attitudeAngle,pitchRate:plan.angularVelocity,targetPitch:plan.reach.angle});
 for(let i=1;i*dt<plan.duration+.4;i++){
  const t=i*dt,time=args.time+t;
  if(fullCourse)for(const bar of fullCourse)stepFreeBar(bar,dt,time-dt);else stepFreeBar(target,dt,time-dt);
  stepRoutine(air,dt);
  const com={x:args.com.x+plan.vx*t,y:args.com.y+plan.vy*t-.5*g*t*t},v={x:plan.vx,y:plan.vy-g*t};
  const receiver=fullCourse?fullCourse[args.skill+1]:target,r=reachEnvelope(freeBarPoint(receiver,time),com,v,args.skill,args.scale);
  // Search every physical contact time. A red flight may not be labelled a
  // genuine miss merely because it passed the bar before a predicted timer.
  if(canCatchRoutine(air)&&r.reachable&&gripAlignmentAllowed(r.radius,Math.abs(wrap(air.pitch-r.angle)),args.skill,args.scale)){
   const I=figureInertia(routineSnapshot(air),args.scale),capture=captureSuspension(receiver,com,v,time,3.3,{inertia:I,momentum:I*air.rates.pitch});
   assert(capture.displacement<1e-10);assert(capture.afterEnergy<=capture.beforeEnergy+1e-8);
   return {caught:true,time,capture,attitude:air.pitch};
  }
 }
 return {caught:false};
}

let green=0,misses={early:0,late:0},grid=0;
for(const scale of[.92,1.06])for(const show of SHOW_DEFINITIONS){
 const s=initial(show,0,scale);let forwardWindow=0;
 for(let frame=0;frame<960;frame++){
  const a=attached(s);if(frame%12!==11)continue;
  for(const effort of[0,1]){
   const args={...a,effort},before=structuredClone(args),timing=evaluateLaunchTiming(args),plan=planTimedLaunch(args);grid++;
   assert.deepEqual(args,before,'a preview must not advance the real bar/body/target');
   assert(timing.cursor>=0&&timing.cursor<=1);assert.deepEqual(timing.good,LAUNCH_GOOD);assert.deepEqual(timing.perfect,LAUNCH_PERFECT);
   const profile=launchProfile(args.encounter,effort);assert(plan.impulse<=profile.maxImpulse+1e-8);assert(Math.abs(plan.impulseVector.x)<=profile.maxSideImpulse+1e-8);
   assert(Math.abs(plan.vx-args.velocity.x-plan.impulseVector.x)<1e-10);assert(Math.abs(plan.vy-args.velocity.y-plan.impulseVector.y)<1e-10);
   const hit=fly(args,plan);
   if(timing.suitable){green++;assert(plan.timing.interceptAvailable);assert(hit.caught,`${show.id}/${scale}/${args.time}/${effort}: a green release must really reach the receiver`);if(args.time<2&&effort===0)forwardWindow+=.1;}
   else if(!hit.caught)misses[timing.grade]++;
  }
 }
 assert(forwardWindow>=.9,'the first green interval must allow a human release, not a tiny QTE');
}
assert(misses.early>20&&misses.late>100,'bad release moments must produce genuine ballistic misses, including early AND late');

// A press predicts movement of the same physical cursor; charge is neither a
// second timer-based green zone nor a request to wait automatically for it.
const preview=initial(SHOW_DEFINITIONS[0],0,.92);let args;
for(let i=0;i<40;i++)args=attached(preview);
const prediction=evaluateLaunchTiming({...args,predictSeconds:.28});
for(let i=0;i<34;i++)args=attached(preview);
assert(Math.abs(prediction.predicted.cursor-evaluateLaunchTiming(args).cursor)<.02);
const settling=planTimedLaunch({...args,attachedAge:.02,effort:0});assert.equal(settling.timing.grade,'early');assert.equal(settling.timing.assistance,0);
const still=evaluateLaunchTiming({...args,com:{x:args.bar.bx,y:args.bar.py-4.5},velocity:{x:0,y:0},bar:{...args.bar,mv:0},attachedAge:1});assert.equal(still.suitable,false,'an exactly motionless hanging body has no perfect swing phase');
for(const monkeyReady of[false,true]){
 const monkeyArgs={...args,encounter:{type:'monkey'},monkeyReady,attachedAge:.23};
 const evaluated=evaluateLaunchTiming(monkeyArgs),plan=planTimedLaunch(monkeyArgs);
 assert.equal(evaluated.ready,plan.timing.ready,'the cue and launch must use the same actual-contact profile');
 assert.equal(plan.timing.monkeyAssisted,monkeyReady);assert.equal(plan.launchMode==='monkey',monkeyReady);
}
const unavailable=planTimedLaunch({...args,target:{...args.target,bx:1e6,x:1e6}});
assert(!unavailable.timing.interceptAvailable&&!unavailable.timing.suitable);assert([unavailable.vx,unavailable.vy,unavailable.duration,unavailable.reach.angle,unavailable.target.x].every(Number.isFinite),'no intercept still produces a real finite flight immediately');

for(const scale of[.92,1.06])for(const phase of[.5,2.5,4]){
 const decisions=[];
 for(const hz of[30,60,120]){
  const s=initial(SHOW_DEFINITIONS[0],0,scale);let accumulated=0,a;
  for(let frame=0;frame<Math.round(phase*hz);frame++){
   accumulated+=1/hz;while(accumulated>=dt-1e-10){accumulated-=dt;a=attached(s);}
  }
  const plan=planTimedLaunch(a),timing=evaluateLaunchTiming(a);decisions.push({grade:timing.grade,cursor:timing.cursor,caught:fly(a,plan).caught});
 }
 assert.deepEqual(decisions[0],decisions[1]);assert.deepEqual(decisions[1],decisions[2],'display frequency must not decide a release or its true contact');
}

let borderCases=0;
for(const scale of[.92,1.06])for(let index=0;index<95;index++){
 const s=initial({startIndex:index,variants:[{route:null}]},0,scale),monkey=s.bars[index].encounter.type==='monkey',edges=monkey?[.13,.35,.41]:[.13,.41],seen=new Set();
 for(let i=0;i<1200&&seen.size<edges.length;i++){
  const a=attached(s),timing=evaluateLaunchTiming({...a,monkeyReady:true});
  for(const edge of edges)if(!seen.has(edge)&&timing.ready&&timing.cursor>=edge&&timing.cursor<edge+.003){
   seen.add(edge);
   for(const effort of[0,1])for(const monkeyReady of monkey?(edge===.13?[true,false]:[edge===.35]):[false]){
    const args={...a,effort,monkeyReady},plan=planTimedLaunch(args);borderCases++;
    assert(plan.timing.suitable&&plan.timing.interceptAvailable,`green border cannot hide a power-limit failure: link${index}/${scale}/${edge}/${effort}/${monkeyReady}`);
    assert(fly(args,plan).caught,`actual green border misses link${index}/${scale}/${edge}/${effort}/${monkeyReady}`);
   }
  }
 }
 assert.equal(seen.size,edges.length,'each displayed green edge must recur during the actual swing');
}

let shows=0,transfers=0,maxWait=0;
const rail={id:'all-95-links',startIndex:0,endIndex:95,transfers:95,variants:[{route:null}]};
for(const scale of[.92,1.06])for(const show of[...SHOW_DEFINITIONS,rail])for(let variant=0;variant<show.variants.length;variant++)for(const hold of[.02,.28]){
 const s=initial(show,variant,scale);let pressedAt=null,landed=0;
 while(s.active<show.endIndex){
  const a=attached(s,pressedAt!==null),effort=chargeEffort(hold),timing=evaluateLaunchTiming({...a,effort,monkeyReady:true});
  // The skilled player reads only the same public phase cue as the gauge.
  if(pressedAt===null&&timing.suitable){const prediction=evaluateLaunchTiming({...a,effort,monkeyReady:true,predictSeconds:Math.ceil((hold-1e-8)/dt)*dt});if(['good','perfect'].includes(prediction.predicted.grade))pressedAt=s.time;}
  if(pressedAt!==null&&s.time-pressedAt>=hold-1e-8){
   const plan=planTimedLaunch({...a,effort,monkeyReady:true});assert(plan.timing.suitable,JSON.stringify({why:'the public press prediction cannot promise a red release',show:show.id,variant,scale,hold,active:s.active,time:s.time,timing:plan.timing}));
   const oldH=s.H;applyReleaseReaction(s.bars[s.active],s.body,plan.impulseVector,bodyInertia(0,scale)*plan.angularVelocity-oldH);
   const hit=fly({...a,skill:s.active},plan,{fullCourse:s.bars});assert(hit.caught,`${show.id}/${variant}/${scale}/${hold}: green release missed bar${s.active+1}`);
   s.time=hit.time;s.active++;s.body=hit.capture.body;s.body.restLength=rest*scale;s.H=hit.capture.angularMomentum;s.attitude=hit.attitude;s.attachedAt=s.time;pressedAt=null;landed++;transfers++;
  }
  maxWait=Math.max(maxWait,s.time-s.attachedAt);assert(s.time-s.attachedAt<8,'waiting for the visible swing phase cannot stall indefinitely');
 }
 assert.equal(landed,show.transfers);shows++;
}
console.log('PASS release timing',JSON.stringify({grid,green,genuineMisses:misses,borderCases,shows,transfers,maxAttachedWait:maxWait,good:LAUNCH_GOOD,perfect:LAUNCH_PERFECT,charge:.28}));
