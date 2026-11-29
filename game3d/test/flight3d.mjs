import assert from 'node:assert/strict';
import {createCourse,COURSE_SEED} from '../src/course.js';
import {SHOW_DEFINITIONS} from '../src/show-programme.js';
import {PHYSICS_DT as dt,REAL_GRAVITY as g,BODY_REST_LENGTH as rest,stepAttached,stepFreeBar,suspensionPoint,freeBarPoint,planReachLaunch,reachEnvelope,gripAlignmentAllowed,captureSuspension,applyReleaseReaction,bodyInertia,figureInertia,launchProfile,attachedAngleLimit} from '../src/flight.js';
import {STANCES,createRoutineController,beginRoutineFlight,chooseStance,openRoutine,stepRoutine,canCatchRoutine,bankRoutine,chargeEffort,routineSnapshot,CHARGE_FULL_TIME} from '../src/routine-controller.js';
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
// Deep loaded hangs need an earlier physical stop, while a long incoming
// grip keeps precisely the former geometric envelope and capture behaviour.
const formerLimit=r=>Math.max(.08,Math.acos(Math.max(-1,Math.min(1,(r*r+.5302**2-.845**2)/(2*r*.5302))))-.115);
for(const scale of[.92,1.06]){
 for(const r of[1.14,1.18,1.26,1.30,1.34])assert.equal(attachedAngleLimit({length:r*scale},scale),formerLimit(r),'long suspension/admission cannot change for a short-hang repair');
 for(const r of[1.03,1.04,1.06,1.08,1.10,1.12]){const extra=formerLimit(r)-attachedAngleLimit({length:r*scale},scale);assert(extra>0&&extra<=.04+1e-12,'short hangs gain a bounded reserve instead of longer arms');}
 const h=1e-6,left=(attachedAngleLimit({length:(1.14-h)*scale},scale)-attachedAngleLimit({length:1.14*scale},scale))/h,right=(attachedAngleLimit({length:1.14*scale},scale)-attachedAngleLimit({length:(1.14+h)*scale},scale))/h;
 assert(Math.abs(left-right)<1e-3,'the extra stop margin must enter without a derivative jump');
}
function run({show=SHOW_DEFINITIONS[0],variant=0,scale=.92,hz=60,hold=.02,stance=null,flow=true,leaveClosed=false,late=false,seed=COURSE_SEED,phase=0,onlyFirst=false}){
 const bars=createCourse(seed,show.variants[variant].route),air=createRoutineController();let active=show.startIndex,time=0,charge=.85,attitude=-.6,H=bodyInertia(0,scale),body={length:rest*scale,restLength:rest*scale,lengthV:0,angle:-.6,omega:1};bars[active].theta=-.65;bars[active].omega=1;
 let accumulator=0,flight=null,landedAt=0,releasedAt=null,requested=false,flights=0,completed=0,qualified=0,maxWait=0,maxJump=0,airtimes=[],apices=[],launches=[];
 for(let frame=0;frame<hz*180;frame++){
  accumulator+=1/hz;
  while(accumulator+1e-10>=dt){accumulator-=dt;time+=dt;
   const charging=!flight&&time-landedAt>=phase&&time-landedAt<phase+hold;
   if(!flight&&!requested&&time-landedAt>=phase+hold){releasedAt=time;requested=true;}
   charge+=((!flight?(charging?1:.55):.8)-charge)*dt*2.5;
   for(let i=0;i<bars.length;i++)if(i!==active||flight)stepFreeBar(bars[i],dt,time-dt);
   if(!flight){
    const state=stepAttached(bars[active],body,dt,time-dt,{attitude,momentum:H,drive:charge,holding:charging||requested,scale});attitude=state.attitude;H=state.momentum;
    const c=suspensionPoint(bars[active],body,time),effort=chargeEffort(hold),profile=launchProfile(bars[active].encounter,effort);
    if(requested&&time-landedAt>=profile.minGrip&&time-releasedAt>=profile.loadTime){
     const plan=planReachLaunch({com:c,velocity:{x:c.vx,y:c.vy},target:bars[active+1],time,scale,skill:active,attitudeAngle:attitude,effort,encounter:bars[active].encounter});
     if(plan){launches.push({duration:plan.duration,requestedAir:plan.requestedAir,fallback:plan.durationFallback,impulse:plan.impulse,side:Math.abs(plan.impulseVector.x),type:profile.type});maxWait=Math.max(maxWait,time-releasedAt);const oldH=H;H=bodyInertia(0,scale)*plan.angularVelocity;applyReleaseReaction(bars[active],body,plan.impulseVector,H-oldH);beginRoutineFlight(air,{flightId:++flights,duration:plan.duration,pitch:attitude,pitchRate:plan.angularVelocity,targetPitch:plan.reach.angle,autoOpen:flow});flight={...plan,origin:c,age:0,apex:c.y,selected:false,opened:false};airtimes.push(plan.duration);}
    }
    assert.ok(time-landedAt<6,JSON.stringify({why:'release stall',show:show.id,variant,active,hold,scale,c,body,attitude,profile}));
   }else{
    if(stance&&!flight.selected&&flight.age>=.08){chooseStance(air,stance);flight.selected=true;}
    if(stance&&!flow&&!leaveClosed&&!flight.opened&&flight.duration-flight.age<=(late?.12:.45)){openRoutine(air);flight.opened=true;}
    flight.age+=dt;stepRoutine(air,dt);attitude=air.pitch;H=figureInertia(routineSnapshot(air),scale)*air.rates.pitch;
    const t=flight.age,p={x:flight.origin.x+flight.vx*t,y:flight.origin.y+flight.vy*t-.5*g*t*t},v={x:flight.vx,y:flight.vy-g*t};flight.apex=Math.max(flight.apex,p.y);
    const next=bars[active+1],r=reachEnvelope(freeBarPoint(next,time),p,v,active,scale);
    if(canCatchRoutine(air)&&t>=flight.duration-.055&&r.reachable&&gripAlignmentAllowed(r.radius,Math.abs(wrap(attitude-r.angle)),active,scale)){
     const theta=next.theta,cap=captureSuspension(next,p,v,time,3.3,{inertia:figureInertia(routineSnapshot(air),scale),momentum:H});assert.equal(next.theta,theta);assert.ok(cap.afterEnergy<=cap.beforeEnergy+1e-8);maxJump=Math.max(maxJump,cap.displacement);assert.ok(cap.displacement<1e-10,'the COM cannot teleport into grip');
     const bank=bankRoutine(air);qualified+=bank.events.length;apices.push(flight.apex-flight.origin.y);H=cap.angularMomentum;body=cap.body;body.restLength=rest*scale;active++;completed++;landedAt=time;requested=false;flight=null;
     if(onlyFirst||active===show.endIndex)return {completed,time,maxWait,maxJump,qualified,airtimes,apices,launches};
    }else if(t>flight.duration+.35){if(leaveClosed||late)return {missed:true,completed,qualified,pending:air.pendingPoints};assert.fail(`open body failed actual receiver ${active+1}`);}
   }
  }
 }
 assert.fail('show did not reach a result');
}
const runs=[];
for(const scale of[.92,1.06]){
 for(const show of SHOW_DEFINITIONS)for(let variant=0;variant<3;variant++)for(const hold of[.02,CHARGE_FULL_TIME]){const r=run({show,variant,hold,scale});assert.equal(r.completed,show.transfers);for(const launch of r.launches){assert.ok(launch.impulse<=(launch.type==='monkey'?17:14)+1e-8);assert.ok(launch.side<=(launch.type==='monkey'?14:12)+1e-8);assert.ok(launch.duration>=1.95-1e-8);}runs.push({...r,show:show.id,variant,hold,scale});}
 const firstFlip=run({scale,hold:.02,stance:'tuck',onlyFirst:true});assert.ok(firstFlip.completed===1&&firstFlip.qualified>=1,'the introductory tap flight offers one real Flip plus OPEN450ms');
 const rates=[30,60,120].map(hz=>run({scale,hz,hold:CHARGE_FULL_TIME}));assert.ok(Math.max(...rates.map(r=>r.time))-Math.min(...rates.map(r=>r.time))<dt*2,'display frequency cannot decide a run');
 for(const stance of Object.keys(STANCES)){
  const r=run({scale,hold:.02,stance});assert.equal(r.completed,SHOW_DEFINITIONS[0].transfers);assert.ok(r.qualified>=SHOW_DEFINITIONS[0].transfers,'each chosen style can be banked on a Flow tap without an extra action');
  const manual=run({scale,hold:CHARGE_FULL_TIME,stance,flow:false});assert.equal(manual.completed,SHOW_DEFINITIONS[0].transfers);assert.ok(manual.qualified>=SHOW_DEFINITIONS[0].transfers,'manual OPEN remains usable for all six shapes');
  assert.ok(run({scale,hold:CHARGE_FULL_TIME,stance,flow:false,leaveClosed:true}).missed,'choosing manual mode and not opening is a real risk');assert.ok(run({scale,hold:CHARGE_FULL_TIME,stance,flow:false,late:true}).missed,'a deliberately late manual opening can genuinely fail');
 }
 for(const show of SHOW_DEFINITIONS){const waits=[];for(const phase of[0,.2,.4,.6,.8,.9,1,1.3,1.6,2,2.4,2.8,3.2,3.6,4])for(const hold of[.02,CHARGE_FULL_TIME])waits.push(run({scale,show,phase,hold,onlyFirst:true}).maxWait);waits.sort((a,b)=>a-b);assert.ok(waits[Math.ceil(waits.length*.9)-1]<=.25,'90% of releases should launch within250ms, not wait for another swing');assert.ok(waits.at(-1)<=.5,'a physical launch cannot silently stall beyond500ms');}
}
// A charged release late in the Airshow swing used to wait0.74s for a second
// chance. It must now leave promptly within the original impulse budget,
// using a real shorter arc only when the full charged arc is unavailable.
for(const scale of[.92,1.06]){const r=run({show:SHOW_DEFINITIONS[1],scale,phase:2,hold:CHARGE_FULL_TIME,onlyFirst:true});assert.ok(r.maxWait<=.20);assert.ok(r.launches[0].fallback);assert.ok(r.launches[0].duration<r.launches[0].requestedAir);assert.ok(r.launches[0].impulse<=14&&r.launches[0].side<=12);}
// Actual Claire state from the charged phase.9 regression. The receiver is
// already almost overhead: a true forward/vertical flight is available within
// the original force/reach bounds, so an arbitrary vx>=.2 cannot delay release.
const verticalTarget={x:3.681011437498964,bx:3.681011437498964,py:6.116781889679842,mv:0,theta:.017353505990467966,omega:0};for(let i=0;i<197;i++)stepFreeBar(verticalTarget,dt,i*dt);
const vertical=planReachLaunch({com:{x:3.8771867115289442,y:3.5071890128438543},velocity:{x:.06811541257238252,y:.09961477273025694},target:verticalTarget,time:197*dt,scale:1.06,skill:0,attitudeAngle:0,effort:1});
assert.ok(vertical&&vertical.vx>=.05-1e-8&&vertical.vx<.2,'a genuinely reachable charged vertical set must be accepted');assert.ok(vertical.impulse<=14&&Math.abs(vertical.impulseVector.x)<=12,'responsive vertical sets cannot add force or side assistance');
const target=createCourse()[1],args={com:{x:-.6,y:1.7},velocity:{x:3,y:1},target,time:0,scale:.92,attitudeAngle:-.2};
const tap=planReachLaunch({...args,effort:0}),charged=planReachLaunch({...args,effort:1});assert.ok(tap&&charged);assert.ok(tap.duration>=1.9&&charged.duration>=2.25,'the novice needs real time to compose figures');assert.ok(charged.duration-tap.duration>=.35-1e-8,'charge must buy real airtime from the same state');assert.ok(charged.vy**2/(2*g)-tap.vy**2/(2*g)>1.4,'charge must buy a real higher apex');
const newCourse=createCourse(),gaps=newCourse.slice(1).map((b,i)=>b.x-newCourse[i].x);assert.ok(Math.min(...gaps)>4.93&&Math.max(...gaps)<7.69,'longer gaps must be genuinely present in the played course');assert.ok(Math.abs(newCourse[95].x-566.8776985299646)<1e-8);assert.ok(Math.max(...newCourse.map(b=>b.py))-Math.min(...newCourse.map(b=>b.py))>1.5,'wider spacing cannot flatten the authored height changes');
const mean=values=>values.reduce((a,b)=>a+b,0)/values.length;console.log('QUICK CHARGE', {full:CHARGE_FULL_TIME,airtimeTap:mean(runs.filter(r=>r.hold===.02).flatMap(r=>r.airtimes)),airtimeCharged:mean(runs.filter(r=>r.hold===CHARGE_FULL_TIME).flatMap(r=>r.airtimes)),fallbacks:runs.reduce((n,r)=>n+r.launches.filter(l=>l.fallback).length,0),gaps:[Math.min(...gaps),Math.max(...gaps)]});
console.log('PASS',runs.length,'complete doubled shows, both bodies/all variants/tap+charge; actual catches, continuous COM, chosen figure risk and responsive releases');
console.log('SAME STATE tap/charged:',{air:[tap.duration,charged.duration],apex:[tap.vy**2/(2*g),charged.vy**2/(2*g)]});
console.log('SHOW runs',runs.map(r=>({show:r.show,variant:r.variant,scale:r.scale,hold:r.hold,seconds:+r.time.toFixed(2),maxLaunchWait:+r.maxWait.toFixed(3)})));
