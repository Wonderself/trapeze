import assert from 'node:assert/strict';
import {createRoutineController,beginRoutineFlight,chooseStance,openRoutine,stepRoutine,routineSnapshot,openingPlan,canCatchRoutine,bankRoutine,discardRoutine,chargeEffort,OPEN_LIMITS} from '../src/routine-controller.js';
const dt=1/120;
assert.equal(chargeEffort(0),0);assert.equal(chargeEffort(.12),0);assert.equal(chargeEffort(.7),1);assert.equal(chargeEffort(4),1);
for(const type of['tuck','layout','twist'])for(let phase=0;phase<48;phase++){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:1,duration:1.6,pitch:phase*Math.PI*2/48,pitchRate:0,twist:phase*Math.PI*2/48,targetPitch:-.2});chooseStance(s,type);
 s.time=1.15;s.rates={pitch:type==='tuck'?-10.8:type==='layout'?8.6:0,twist:type==='twist'?13.5:0};s.fold=type==='tuck'?1:.1;s.opening=0;
 const p=openingPlan(s,.45);assert.ok(p.feasible,'OPEN with450ms must be honestly safe for every phase');assert.ok(p.peakSpeed<=OPEN_LIMITS.speed&&p.peakAcceleration<=OPEN_LIMITS.acceleration);
 const before={pitch:s.pitch,twist:s.twist,rates:{...s.rates},fold:s.fold};openRoutine(s);
 assert.deepEqual({pitch:s.pitch,twist:s.twist,rates:s.rates,fold:s.fold},before,'requesting OPEN cannot reset pose or angular velocity');
 for(let i=0;i<54;i++)stepRoutine(s,dt);
 assert.ok(canCatchRoutine(s),'the advertised safe opening reaches an aligned, extended body');
}
for(const type of['tuck','layout','twist']){
 const s=createRoutineController();beginRoutineFlight(s,{flightId:1,duration:1.6,pitch:-.2,pitchRate:0,targetPitch:-.3});chooseStance(s,type);
 for(let i=0;i<138;i++)stepRoutine(s,dt);assert.ok(s.events.some(e=>e.type===type&&e.rotation>5.9),'a qualified style is an actual near-full rotation');assert.ok(s.pendingPoints>0);
 assert.ok(!canCatchRoutine(s),'remaining in a chosen stance does not secretly catch');
 openRoutine(s);for(let i=0;i<54;i++)stepRoutine(s,dt);assert.ok(canCatchRoutine(s));
 const result=bankRoutine(s);assert.ok(result.points>0&&result.figures.includes(type));assert.equal(s.pendingPoints,0);assert.equal(bankRoutine(s).points,0,'one routine cannot bank twice');
}
const chain=createRoutineController();beginRoutineFlight(chain,{flightId:8,duration:1.9,pitch:-.2,pitchRate:-.15,targetPitch:-.3});let a=false,b=false,c=false;
for(let i=0;i<228;i++){if(!a&&chain.time>=.08){chooseStance(chain,'tuck');a=true;}if(!b&&chain.time>=.75){const before=[chain.pitch,chain.twist,chain.fold];chooseStance(chain,'layout');assert.deepEqual([chain.pitch,chain.twist,chain.fold],before);b=true;}if(!c&&chain.time>=1.45){openRoutine(chain);c=true;}stepRoutine(chain,dt);}
assert.deepEqual(new Set(chain.events.map(e=>e.type)),new Set(['tuck','layout']),'two styles in one flight must both be genuinely qualified');assert.ok(canCatchRoutine(chain));
const quick=createRoutineController();beginRoutineFlight(quick,{flightId:2,duration:1.6,pitch:0,targetPitch:0});for(const type of['tuck','layout','twist']){chooseStance(quick,type);for(let i=0;i<6;i++)stepRoutine(quick,dt);}assert.equal(quick.events.length,0,'button selection alone cannot earn variety');
discardRoutine(chain);assert.equal(chain.pendingPoints,0);assert.deepEqual(chain.events,[],'a fall loses unbanked aerial points');
console.log('PASS charge, three actual styles, continuous OPEN450ms across144phases, chosen risk, real chain and one-time banking');
