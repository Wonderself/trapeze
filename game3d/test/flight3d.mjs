import assert from 'node:assert/strict';
import {createCourse,COURSE_SEED,BAR_COUNT} from '../src/course.js';
import {PHYSICS_DT as dt,REAL_GRAVITY as g,BODY_REST_LENGTH as rest,MIN_GRIP_TIME,JUMP_LOAD_TIME,
 stepAttached,stepFreeBar,suspensionPoint,freeBarPoint,planReachLaunch,reachEnvelope,gripAlignmentAllowed,
 captureSuspension,applyReleaseReaction,bodyInertia,createSalto,sampleSalto} from '../src/flight.js';
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const DELAYS=[0,.15,.4,.8,1.4,2];
function run({hz=60,scale=.92,seed=COURSE_SEED,count=47,mode='chain',flipAt=null}){
 const bars=createCourse(seed);bars[0].theta=-.65;bars[0].omega=1;
 let body={length:rest*scale,restLength:rest*scale,lengthV:0,angle:-.6,omega:1};
 let time=0,active=0,charge=.85,attitude=-.6,H=bodyInertia(0,scale),flight=null,acc=0,lastCatch=0,queuedAt=null,nextSpam=0,requested=false;
 const waits=[],impulses=[],flips=[];let maxComJump=0,maxEnergyGain=-Infinity,maxBallisticError=0;
 for(let frame=0;frame<hz*300&&active<count;frame++){
  acc+=1/hz;
  while(acc+1e-10>=dt&&active<count){
   acc-=dt;time+=dt;
   const delay=mode==='naive'?DELAYS[active%DELAYS.length]:0;
   if(mode==='spam'&&time>=nextSpam){if(queuedAt===null)queuedAt=time;nextSpam=time+.12;}
   else if(!flight&&!requested&&time-lastCatch>=delay){queuedAt=time;requested=true;}
   for(let i=0;i<BAR_COUNT;i++)if(i!==active||flight)stepFreeBar(bars[i],dt,time-dt);
   charge+=((flight?.8:1)-charge)*dt*2.5;
   if(!flight){
    const state=stepAttached(bars[active],body,dt,time-dt,{attitude,momentum:H,drive:charge,holding:true,scale});attitude=state.attitude;H=state.momentum;
    const c=suspensionPoint(bars[active],body,time);
    if(queuedAt!==null&&time-lastCatch>=MIN_GRIP_TIME&&time-queuedAt>=JUMP_LOAD_TIME){
     const phase=Math.sin(time*.8),wind=bars[active].w===2&&Math.abs(phase)>.55?Math.sign(phase)*1.6*(Math.abs(phase)-.55)/.45*.12:0;
     const plan=planReachLaunch({com:c,velocity:{x:c.vx,y:c.vy},bodyAngle:body.angle,attitudeAngle:attitude,attitudeOmega:H/bodyInertia(0,scale),target:bars[active+1],time,charge,skill:active,scale,wind});
     if(plan){
      waits.push(time-queuedAt);impulses.push(plan.impulse);assert.ok(plan.impulse<=5.8+1e-9,'takeoff assistance remains finite');
      const oldH=H;H=bodyInertia(0,scale)*plan.angularVelocity;applyReleaseReaction(bars[active],body,plan.impulseVector,H-oldH);
      flight={...plan,from:{x:c.x,y:c.y},age:0,wind,flip:null,flipStarted:0,flipAsked:false};queuedAt=null;
     }
    }
    assert.ok(time-lastCatch<12,`queued jump must recover instead of waiting indefinitely:bar${active}`);
   }else{
    if(flipAt!==null&&!flight.flipAsked&&flight.age>=flight.duration*flipAt){
     flight.flipAsked=true;flight.flip=createSalto({angle:attitude,omega:H/bodyInertia(0,scale),targetAngle:flight.reach.angle,remaining:flight.duration-flight.age});flight.flipStarted=flight.age;
     if(flipAt<.5)assert.ok(flight.flip,'early/middle in-flight Salto must be available');else assert.equal(flight.flip,null,'unsafe late Salto is honestly unavailable');
    }
    flight.age+=dt;const t=flight.age;
    const p={x:flight.from.x+flight.vx*t+.5*flight.wind*t*t,y:flight.from.y+flight.vy*t-.5*g*t*t},v={x:flight.vx+flight.wind*t,y:flight.vy-g*t};
    let q=0,completed=false;
    if(flight.flip){const m=sampleSalto(flight.flip,t-flight.flipStarted);attitude=m.angle;q=m.tuck;H=bodyInertia(q,scale)*m.omega;completed=m.done;}
    else{H*=Math.exp(-.012*dt);attitude+=H/bodyInertia(0,scale)*dt;}
    const expected={x:flight.from.x+flight.vx*t+.5*flight.wind*t*t,y:flight.from.y+flight.vy*t-.5*g*t*t};maxBallisticError=Math.max(maxBallisticError,Math.hypot(p.x-expected.x,p.y-expected.y));
    const next=bars[active+1],r=reachEnvelope(freeBarPoint(next,time),p,v,active,scale);
    if(t>=flight.duration-.055&&r.reachable&&gripAlignmentAllowed(r.radius,Math.abs(wrap(attitude-r.angle)),active,scale)){
     const theta=next.theta,cap=captureSuspension(next,p,v,time,3.3,{inertia:bodyInertia(q,scale),momentum:H});
     assert.equal(next.theta,theta,'catch cannot reposition a target');assert.ok(cap.displacement<1e-10,'catch cannot project COM');assert.ok(cap.afterEnergy<=cap.beforeEnergy+1e-9,'impact cannot inject energy');
     maxComJump=Math.max(maxComJump,cap.displacement);maxEnergyGain=Math.max(maxEnergyGain,cap.afterEnergy-cap.beforeEnergy);
     if(flight.flip)assert.ok(completed,'a Salto extends and completes before the real catch');flips.push(!!flight.flip&&completed);
     H=cap.angularMomentum;body=cap.body;body.restLength=rest*scale;active++;lastCatch=time;flight=null;requested=queuedAt!==null;
    }else assert.ok(t<=flight.duration+.35,`actual ballistic arc must meet receiver ${active+1}`);
   }
  }
 }
 assert.equal(active,count,'all queued taps must lead to actual catches');
 const sorted=[...waits].sort((a,b)=>a-b);return{hz,scale,seed,mode,flipAt,catches:active,time,p90:sorted[Math.floor(sorted.length*.9)],maxWait:Math.max(...waits),maxImpulse:Math.max(...impulses),maxComJump,maxEnergyGain,maxBallisticError,flips:flips.filter(Boolean).length};
}
const base=createCourse();assert.equal(base.length,48);
for(const seed of[COURSE_SEED,20261128,20260101]){
 const a=createCourse(seed);assert.deepEqual(a,createCourse(seed),'seeded course and phases are deterministic');assert.deepEqual(a.map(b=>b.x),base.map(b=>b.x),'daily shares the authored coast anchors');
 for(let i=1;i<a.length;i++)assert.ok(Math.abs(a[i].py-a[i-1].py)<=.6,'height transitions stay approachable');
}
const runs=[];
for(const scale of[.92,1.06]){
 const rates=[30,60,120].map(hz=>run({hz,scale}));runs.push(...rates);
 assert.ok(Math.max(...rates.map(r=>r.time))-Math.min(...rates.map(r=>r.time))<dt*2,'fixed-step results do not depend on display frequency');
 for(const mode of['naive','spam']){const r=run({scale,mode,count:20});assert.ok(r.p90<=2.5,'naive taps must not require a narrow timing window');runs.push(r);}
 for(const seed of[20261128,20260101])runs.push(run({scale,seed}));
 for(const flipAt of[.12,.45,.88])runs.push(run({scale,flipAt,count:5}));
}
for(const r of runs)console.log(`PASS ${r.scale}/${r.hz}Hz ${r.mode} seed${r.seed} flip${r.flipAt}: ${r.catches} catches in${r.time.toFixed(2)}s, tap-to-launch p90=${r.p90.toFixed(3)} max=${r.maxWait.toFixed(3)}, COMjump=${r.maxComJump.toExponential(1)}`);
const flip=createSalto({angle:.2,omega:.5,targetAngle:.1,remaining:.7});assert.ok(flip);
const first=sampleSalto(flip,0),last=sampleSalto(flip,flip.duration);
assert.ok(Math.abs(first.angle-.2)<1e-12&&Math.abs(first.omega-.5)<1e-12,'Salto begins without an attitude/velocity snap');
assert.ok(last.done&&last.tuck===0&&Math.abs(last.omega)<1e-9,'Salto finishes extended and without a forced final turn');
console.log('PASS buffered jumps, finite takeoff assist, continuous optional in-flight Salto, unaltered ballistic COM and real moving-bar capture');
