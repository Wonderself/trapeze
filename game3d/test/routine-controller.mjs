import assert from 'node:assert/strict';
import {STANCES,FLOW_OPEN_REMAINING,FIGURE_LOCK_REMAINING,createRoutineController,beginRoutineFlight,chooseStance,openRoutine,stepRoutine,routineSnapshot,openingPlan,canCatchRoutine,bankRoutine,discardRoutine,chargeEffort,OPEN_LIMITS} from '../src/routine-controller.js';
import {planAngularRecovery,sampleAngularRecovery} from '../src/flow-recovery.js';
const dt=1/120,TAU=Math.PI*2,types=Object.keys(STANCES);
assert.equal(types.length,6);assert.equal(chargeEffort(0),0);assert.equal(chargeEffort(.02),0);assert.ok(chargeEffort(.12)>.3&&chargeEffort(.12)<.4);assert.equal(chargeEffort(.28),1);assert.equal(chargeEffort(.7),1);assert.equal(chargeEffort(4),1);
let budgets=0;
for(const stance of Object.values(STANCES))for(const nominal of[...(stance.pitchRate?[-Math.abs(stance.pitchRate),Math.abs(stance.pitchRate)]:[]),stance.twistRate].filter(Boolean))for(let phase=0;phase<128;phase++)for(const fraction of[0,.25,.5,1]){
 const angle=phase*TAU/128,rate=nominal*fraction,plan=planAngularRecovery({angle,rate,target:0,nominal,horizon:.875});assert(plan,'Flow reserves enough time for every forward stopping phase');budgets++;
 const start=sampleAngularRecovery(plan,0),end=sampleAngularRecovery(plan,plan.duration);assert(Math.abs(start.angle-angle)<1e-9&&Math.abs(start.rate-rate)<1e-9,'braking must preserve the entry angle and angular velocity');assert(Math.abs(end.angle-plan.goal)<1e-9&&Math.abs(end.rate)<1e-7);
 for(let i=0;i<=128;i++){const sample=sampleAngularRecovery(plan,plan.duration*i/128);assert(Math.sign(nominal)*sample.rate>=-1e-6,'a recovery cannot rewind the figure');assert(Math.abs(sample.rate)<=1.35*Math.abs(nominal)+1e-5,'a recovery cannot sprint through an extra turn');}
 const epsilon=1e-6;assert(Math.abs((sampleAngularRecovery(plan,epsilon).rate-rate)/epsilon)<.1&&Math.abs(sampleAngularRecovery(plan,plan.duration-epsilon).rate/epsilon)<.1,'angular acceleration is continuous at both joins');
}
// Every visible orientation, including a simultaneous pitch/twist, has an
// honest continuous exit. Checking the two axes independently catches a Cork
// that would appear aligned in pitch while still rotating around its length.
for(const type of types)for(let phase=0;phase<48;phase++)for(const twistPhase of[0,.7,2.4,4.8]){
 const s=createRoutineController({autoOpen:false});beginRoutineFlight(s,{flightId:1,duration:2,pitch:phase*TAU/48,pitchRate:0,twist:twistPhase,targetPitch:-.2,autoOpen:false});chooseStance(s,type);
 s.time=1.55;s.rates={pitch:STANCES[type].pitchRate,twist:STANCES[type].twistRate};s.fold=STANCES[type].fold;s.opening=0;
 const p=openingPlan(s,.45);assert.ok(p.feasible,'manual OPEN with450ms must remain honestly safe for every phase');assert.ok(p.peakSpeed<=OPEN_LIMITS.speed&&p.peakAcceleration<=OPEN_LIMITS.acceleration);
 const before={pitch:s.pitch,twist:s.twist,rates:{...s.rates},fold:s.fold};openRoutine(s);
 assert.deepEqual({pitch:s.pitch,twist:s.twist,rates:s.rates,fold:s.fold},before,'requesting OPEN cannot reset pose or angular velocity');
 for(let i=0;i<54;i++)stepRoutine(s,dt);
 assert.ok(canCatchRoutine(s),'the advertised safe opening reaches an aligned, extended body');
}
for(const type of types){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:1,duration:1.95,pitch:-.2,pitchRate:.4,targetPitch:-.3});
 for(let i=0;i<234;i++){if(i===10)chooseStance(s,type);stepRoutine(s,dt);}
 assert(s.autoOpenTriggered,'FLOW must finish the selected stunt without an extra QTE');assert.equal(s.openReason,'flow');assert(Math.abs(s.autoOpenedAt-(s.duration-FLOW_OPEN_REMAINING))<=dt+1e-8);
 assert(canCatchRoutine(s),'a first-flight Flow figure must be safe to receive');assert(s.events.some(e=>e.type===type&&e.rotation>5.9),'a qualified style requires an actual near-full rotation');assert(s.pendingPoints>0);
 if(type==='corkscrew')assert(s.events.every(e=>e.pitchRotation>5.9&&e.twistRotation>5.9),'Cork needs a real turn about both axes');
 assert.equal(chooseStance(s,'tuck'),false,'the last550ms cannot restart a closed stance');
 const result=bankRoutine(s);assert(result.points>0&&result.figures.includes(type));assert.equal(s.pendingPoints,0);assert.equal(bankRoutine(s).points,0,'one routine cannot bank twice');
}
for(const type of types){
 const s=createRoutineController({autoOpen:false});beginRoutineFlight(s,{flightId:2,duration:1.95,pitch:-.2,pitchRate:0,targetPitch:-.3,autoOpen:false});chooseStance(s,type);
 for(let i=0;i<234;i++)stepRoutine(s,dt);
 assert(!s.autoOpenTriggered&&!canCatchRoutine(s),'manual mode retains the chosen risk of forgetting to open');
 assert.equal(chooseStance(s,'twist'),false);assert(!openingPlan(s).feasible,'an already late exit must not be advertised as safe');
}
// A landing recovery must not award itself an extra turn at several times the
// selected style's speed. This is the observed Star/Tuck exit regression.
for(const [type,limit]of[['star',8],['tuck',12]]){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:20,duration:1.95,pitch:-.2,pitchRate:.4,targetPitch:-.3});let peak=0;
 for(let i=0;i<234;i++){if(i===10)chooseStance(s,type);stepRoutine(s,dt);if(s.phase==='opening')peak=Math.max(peak,Math.abs(type==='star'?s.rates.twist:s.rates.pitch));}
 assert(peak<limit,`${type} recovery cannot accelerate a gratuitous extra rotation`);assert(canCatchRoutine(s));
}
const chain=createRoutineController();beginRoutineFlight(chain,{flightId:8,duration:2.30,pitch:-.2,pitchRate:-.15,targetPitch:-.3});let a=false,b=false;
for(let i=0;i<276;i++){if(!a&&chain.time>=.08){chooseStance(chain,'tuck');a=true;}if(!b&&chain.time>=.80){const before=[chain.pitch,chain.twist,chain.fold];chooseStance(chain,'twist');assert.deepEqual([chain.pitch,chain.twist,chain.fold],before);b=true;}stepRoutine(chain,dt);}
assert.deepEqual(new Set(chain.events.map(e=>e.type)),new Set(['tuck','twist']),'two deliberately sustained styles can qualify on one charged flight');assert(canCatchRoutine(chain));
const quick=createRoutineController();beginRoutineFlight(quick,{flightId:2,duration:1.95,pitch:0,targetPitch:0});for(const type of types){chooseStance(quick,type);for(let i=0;i<6;i++)stepRoutine(quick,dt);}assert.equal(quick.events.length,0,'button selection alone cannot earn variety');
while(quick.duration-quick.time-dt>FLOW_OPEN_REMAINING+1e-8)stepRoutine(quick,dt);
assert.equal(chooseStance(quick,'layout'),false);const before=routineSnapshot(quick);stepRoutine(quick,dt,{openingPose:{phase:'figure',pitch:quick.pitch,twist:quick.twist}});assert(quick.autoOpenTriggered);assert.equal(quick.openingPose.pitch,before.pitch,'Flow takes the actual source pose rather than reconstructing a keyframe');
for(const first of types)for(const second of types)if(first!==second)for(const changeAt of[.50,.75]){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:30,duration:1.95,pitch:-.2,pitchRate:.4,targetPitch:-.3});let a=false,b=false;
 for(let i=0;i<234;i++){if(!a&&s.time>=.08){assert(chooseStance(s,first));a=true;}if(!b&&s.time>=changeAt){assert(chooseStance(s,second));b=true;}stepRoutine(s,dt);}
 assert(canCatchRoutine(s),`${first}→${second} cannot strand an unused axis away from the bar`);
}
// The first pitch command picks the somersault sense for this flight. A shape
// change cannot silently turn a backward somersault into a forward one.
let directionalChains=0;
for(const hz of[30,60,120])for(const first of types)for(const second of types)if(first!==second)for(const changeAt of[.10,.18,.50,.75]){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:40,duration:1.95,pitch:-.2,pitchRate:0,targetPitch:-.3});
 let accumulated=0,chosen=false,changed=false,expected=0;
 for(let frame=0;frame<Math.ceil(hz*s.duration);frame++){
  if(!chosen&&s.time>=.08){assert(chooseStance(s,first));chosen=true;expected=Math.sign(STANCES[first].pitchRate);}
  if(chosen&&!changed&&s.time>=changeAt){
   const before={pitch:s.pitch,twist:s.twist,rates:{...s.rates},fold:s.fold};assert(chooseStance(s,second));
   assert.deepEqual({pitch:s.pitch,twist:s.twist,rates:s.rates,fold:s.fold},before,'a new shape cannot jump either angle or angular velocity');
   if(!expected)expected=Math.sign(STANCES[second].pitchRate);changed=true;
  }
  accumulated+=1/hz;
  while(accumulated>=dt-1e-10){accumulated-=dt;stepRoutine(s,dt);
   assert.equal(s.pitchDirection,expected,'a shape or unused axis cannot replace the established direction');
   if(expected)assert(s.rates.pitch*expected>=-1e-6,`${first}→${second} reverses its somersault`);
   assert(s.rates.twist>=-1e-6,'pitch direction cannot reverse longitudinal handedness');
   const snap=routineSnapshot(s);
   if(s.phase==='active'&&STANCES[s.type].pitchRate)assert.equal(snap.nominalRates.pitch,expected*Math.abs(STANCES[s.type].pitchRate));
  }
 }
 assert(chosen&&changed&&canCatchRoutine(s),`${first}→${second}/${hz}Hz remains safe in Flow`);directionalChains++;
}
for(const initial of['tuck','layout']){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:41,duration:2.325,pitch:0,targetPitch:0});chooseStance(s,initial);
 for(let i=0;i<90;i++)stepRoutine(s,dt);
 const oldRate=s.rates.pitch,oldAngle=s.pitch,expected=Math.sign(STANCES[initial].pitchRate);
 chooseStance(s,initial==='tuck'?'layout':'tuck');assert.equal(s.rates.pitch,oldRate);assert.equal(s.pitch,oldAngle);
 for(let i=0;i<60;i++){stepRoutine(s,dt);assert(s.rates.pitch*expected>=0,'the observed 108ms shape-induced reversal cannot return');}
 beginRoutineFlight(s,{flightId:42,duration:1.95,pitch:0,targetPitch:0});assert.equal(s.pitchDirection,0,'a new flight is free to choose either initial sense');
 chooseStance(s,initial==='tuck'?'layout':'tuck');assert.equal(s.pitchDirection,-expected);
}
for(const type of types){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:31,duration:1.95,pitch:-.2,pitchRate:.4,targetPitch:-.3});let chosen=false,opened=false;
 for(let i=0;i<234;i++){if(!chosen&&s.time>=.08){chooseStance(s,type);chosen=true;}if(!opened&&s.time>=.17){openRoutine(s);opened=true;}stepRoutine(s,dt);}
 assert(canCatchRoutine(s),`an early Flow OPEN must remain safe for ${type}`);assert.equal(s.events.length,0,'a button held for90ms never showed the full shape and cannot receive figure credit');
}
discardRoutine(chain);assert.equal(chain.pendingPoints,0);assert.deepEqual(chain.events,[],'a fall loses unbanked aerial points');
console.log('PASS six actual styles, '+budgets+' forward budgets/C2joins, 60cross-axis chains, '+directionalChains+' interrupted directional chains at30/60/120Hz, Flow550ms, manual risk, continuous OPEN450ms across1152phases, physical two-axis Cork, real chain and one-time banking');
