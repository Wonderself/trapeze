import assert from 'node:assert/strict';
import {createCourse,COURSE_SEED} from '../src/course.js';
import {SHOW_DEFINITIONS} from '../src/show-programme.js';
import {PHYSICS_DT as dt,REAL_GRAVITY as g,BODY_REST_LENGTH as rest,stepAttached,stepFreeBar,suspensionPoint,freeBarPoint,planReachLaunch,reachEnvelope,gripAlignmentAllowed,captureSuspension,applyReleaseReaction,bodyInertia,figureInertia,launchProfile} from '../src/flight.js';
import {STANCES,createRoutineController,beginRoutineFlight,chooseStance,openRoutine,stepRoutine,canCatchRoutine,bankRoutine,chargeEffort,routineSnapshot} from '../src/routine-controller.js';
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function run({show=SHOW_DEFINITIONS[0],variant=0,scale=.92,hz=60,hold=.02,stance=null,flow=true,leaveClosed=false,late=false,seed=COURSE_SEED,phase=0,onlyFirst=false}){
 const bars=createCourse(seed,show.variants[variant].route),air=createRoutineController();let active=show.startIndex,time=0,charge=.85,attitude=-.6,H=bodyInertia(0,scale),body={length:rest*scale,restLength:rest*scale,lengthV:0,angle:-.6,omega:1};bars[active].theta=-.65;bars[active].omega=1;
 let accumulator=0,flight=null,landedAt=0,releasedAt=null,requested=false,flights=0,completed=0,qualified=0,maxWait=0,maxJump=0,airtimes=[],apices=[];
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
     if(plan){maxWait=Math.max(maxWait,time-releasedAt);const oldH=H;H=bodyInertia(0,scale)*plan.angularVelocity;applyReleaseReaction(bars[active],body,plan.impulseVector,H-oldH);beginRoutineFlight(air,{flightId:++flights,duration:plan.duration,pitch:attitude,pitchRate:plan.angularVelocity,targetPitch:plan.reach.angle,autoOpen:flow});flight={...plan,origin:c,age:0,apex:c.y,selected:false,opened:false};airtimes.push(plan.duration);}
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
     if(onlyFirst||active===show.endIndex)return {completed,time,maxWait,maxJump,qualified,airtimes,apices};
    }else if(t>flight.duration+.35){if(leaveClosed||late)return {missed:true,completed,qualified,pending:air.pendingPoints};assert.fail(`open body failed actual receiver ${active+1}`);}
   }
  }
 }
 assert.fail('show did not reach a result');
}
const runs=[];
for(const scale of[.92,1.06]){
 for(const show of SHOW_DEFINITIONS)for(let variant=0;variant<3;variant++)for(const hold of[.02,.70]){const r=run({show,variant,hold,scale});assert.equal(r.completed,show.transfers);runs.push({...r,show:show.id,variant,hold,scale});}
 const firstFlip=run({scale,hold:.02,stance:'tuck',onlyFirst:true});assert.ok(firstFlip.completed===1&&firstFlip.qualified>=1,'the introductory tap flight offers one real Flip plus OPEN450ms');
 const rates=[30,60,120].map(hz=>run({scale,hz,hold:.70}));assert.ok(Math.max(...rates.map(r=>r.time))-Math.min(...rates.map(r=>r.time))<dt*2,'display frequency cannot decide a run');
 for(const stance of Object.keys(STANCES)){
  const r=run({scale,hold:.02,stance});assert.equal(r.completed,6);assert.ok(r.qualified>=6,'each chosen style can be banked on a Flow tap without an extra action');
  const manual=run({scale,hold:.70,stance,flow:false});assert.equal(manual.completed,6);assert.ok(manual.qualified>=6,'manual OPEN remains usable for all six shapes');
  assert.ok(run({scale,hold:.70,stance,flow:false,leaveClosed:true}).missed,'choosing manual mode and not opening is a real risk');assert.ok(run({scale,hold:.70,stance,flow:false,late:true}).missed,'a deliberately late manual opening can genuinely fail');
 }
 const waits=[];for(const phase of[0,.2,.4,.6,.8,.9,1,1.3,1.6,2,2.4,2.8,3.2,3.6,4])for(const hold of[.02,.70])waits.push(run({scale,phase,hold,onlyFirst:true}).maxWait);waits.sort((a,b)=>a-b);assert.ok(waits[Math.ceil(waits.length*.9)-1]<=.25,'90% of releases should launch within250ms, not wait for another swing');assert.ok(waits.at(-1)<=.5,'a physical launch cannot silently stall beyond500ms');
}
// Actual Claire state from the charged phase.9 regression. The receiver is
// already almost overhead: a true forward/vertical flight is available within
// the original force/reach bounds, so an arbitrary vx>=.2 cannot delay release.
const verticalTarget=createCourse()[1];for(let i=0;i<197;i++)stepFreeBar(verticalTarget,dt,i*dt);
const vertical=planReachLaunch({com:{x:3.8771867115289442,y:3.5071890128438543},velocity:{x:.06811541257238252,y:.09961477273025694},target:verticalTarget,time:197*dt,scale:1.06,skill:0,attitudeAngle:0,effort:1});
assert.ok(vertical&&vertical.vx>=.05-1e-8&&vertical.vx<.2,'a genuinely reachable charged vertical set must be accepted');assert.ok(vertical.impulse<=14&&Math.abs(vertical.impulseVector.x)<=12,'responsive vertical sets cannot add force or side assistance');
const target=createCourse()[1],args={com:{x:-.6,y:1.7},velocity:{x:3,y:1},target,time:0,scale:.92,attitudeAngle:-.2};
const tap=planReachLaunch({...args,effort:0}),charged=planReachLaunch({...args,effort:1});assert.ok(tap&&charged);assert.ok(tap.duration>=1.9&&charged.duration>=2.25,'the novice needs real time to compose figures');assert.ok(charged.duration-tap.duration>=.35-1e-8,'charge must buy real airtime from the same state');assert.ok(charged.vy**2/(2*g)-tap.vy**2/(2*g)>1.4,'charge must buy a real higher apex');
console.log('PASS',runs.length,'complete short shows, both bodies/all variants/tap+charge; actual catches, continuous COM, chosen figure risk and responsive releases');
console.log('SAME STATE tap/charged:',{air:[tap.duration,charged.duration],apex:[tap.vy**2/(2*g),charged.vy**2/(2*g)]});
console.log('SHOW runs',runs.map(r=>({show:r.show,variant:r.variant,scale:r.scale,hold:r.hold,seconds:+r.time.toFixed(2),maxLaunchWait:+r.maxWait.toFixed(3)})));
