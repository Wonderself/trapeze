import assert from 'node:assert/strict';
import {createCourse,COURSE_SEED,BAR_COUNT} from '../src/course.js';
import {PHYSICS_DT as dt,REAL_GRAVITY as g,BODY_REST_LENGTH as rest,MIN_GRIP_TIME,JUMP_LOAD_TIME,
 stepAttached,stepFreeBar,suspensionPoint,freeBarPoint,planReachLaunch,reachEnvelope,gripAlignmentAllowed,
 captureSuspension,applyReleaseReaction,bodyInertia,createSalto,sampleSalto,launchProfile,sampleWaterEntry,diveClearsPlatform} from '../src/flight.js';
import {createCatchControl,beginCatchFlight,requestCatch,consumeCatch,missCatch} from '../src/catch-control.js';
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const DELAYS=[0,.15,.4,.8,1.4,2];
function run({hz=60,scale=.92,seed=COURSE_SEED,count=47,mode='chain',flipAt=null,grabMode='central',failAt=3}){
 const control=createCatchControl(),bars=createCourse(seed);bars[0].theta=-.65;bars[0].omega=1;
 let body={length:rest*scale,restLength:rest*scale,lengthV:0,angle:-.6,omega:1};
 let time=0,active=0,charge=.85,attitude=-.6,H=bodyInertia(0,scale),flight=null,acc=0,lastCatch=0,queuedAt=null,nextSpam=0,requested=false;
 const waits=[],impulses=[],flips=[],encounters=[];let maxComJump=0,maxEnergyGain=-Infinity,maxBallisticError=0;
 for(let frame=0;frame<hz*300&&active<count;frame++){
  acc+=1/hz;
  while(acc+1e-10>=dt&&active<count){
   acc-=dt;time+=dt;
   const delay=mode==='naive'?DELAYS[active%DELAYS.length]:0;
   if(mode==='spam'&&time>=nextSpam){if(flight)requestCatch(control,flight.age);else if(queuedAt===null)queuedAt=time;nextSpam=time+.12;}
   else if(!flight&&!requested&&time-lastCatch>=delay){queuedAt=time;requested=true;}
   for(let i=0;i<BAR_COUNT;i++)if(i!==active||flight)stepFreeBar(bars[i],dt,time-dt);
   charge+=((flight?.8:1)-charge)*dt*2.5;
   if(!flight){
    const state=stepAttached(bars[active],body,dt,time-dt,{attitude,momentum:H,drive:charge,holding:true,scale});attitude=state.attitude;H=state.momentum;
    const c=suspensionPoint(bars[active],body,time);
    const profile=launchProfile(bars[active].encounter);
    if(queuedAt!==null&&time-lastCatch>=profile.minGrip&&time-queuedAt>=profile.loadTime){
     const phase=Math.sin(time*.8),wind=bars[active].w===2&&Math.abs(phase)>.55?Math.sign(phase)*1.6*(Math.abs(phase)-.55)/.45*.12:0;
     const plan=planReachLaunch({com:c,velocity:{x:c.vx,y:c.vy},bodyAngle:body.angle,attitudeAngle:attitude,attitudeOmega:H/bodyInertia(0,scale),target:bars[active+1],time,charge,skill:active,scale,wind,encounter:bars[active].encounter});
     if(plan){
      waits.push(time-queuedAt);impulses.push(plan.impulse);encounters.push({type:profile.type,duration:plan.duration,vy:plan.vy,rise:bars[active+1].py-bars[active].py});assert.ok(plan.impulse<=profile.maxImpulse+1e-9,'takeoff assistance remains finite');
      const oldH=H;H=bodyInertia(0,scale)*plan.angularVelocity;applyReleaseReaction(bars[active],body,plan.impulseVector,H-oldH);
      flight={...plan,from:{x:c.x,y:c.y},age:0,wind,flip:null,flipStarted:0,flipAsked:false,grabAsked:false,earlyAsked:false};beginCatchFlight(control,active+1,plan.duration,active);queuedAt=null;
     }
    }
    assert.ok(time-lastCatch<12,`queued jump must recover instead of waiting indefinitely:bar${active}`);
   }else{
    const policy=['late','early-retry'].includes(grabMode)||active===failAt?grabMode:'central';
    if((policy==='early-only'||policy==='early-retry')&&!flight.earlyAsked&&flight.age>=.02){assert.equal(requestCatch(control,flight.age),false);flight.earlyAsked=true;}
    const grabAt=policy==='late'?control.closeAt-dt:policy==='too-late'?flight.duration+.10:flight.duration-.25;
    if(mode!=='spam'&&!flight.grabAsked&&!['none','early-only'].includes(policy)&&flight.age>=grabAt){requestCatch(control,flight.age);flight.grabAsked=true;}
    if(flipAt!==null&&!flight.flipAsked&&flight.age>=flight.duration*flipAt){
     flight.flipAsked=true;flight.flip=createSalto({angle:attitude,omega:H/bodyInertia(0,scale),targetAngle:flight.reach.angle,remaining:flight.duration-flight.age});flight.flipStarted=flight.age;
     if(flipAt<.5)assert.ok(flight.flip,'early/middle in-flight Salto must be available');else assert.equal(flight.flip,null,'unsafe late Salto is honestly unavailable');
    }
    flight.age+=dt;const t=flight.age;
    const movingX=freeBarPoint(bars[active+1],time).x,record=encounters.at(-1);record.minX=Math.min(record.minX??movingX,movingX);record.maxX=Math.max(record.maxX??movingX,movingX);record.excursion=record.maxX-record.minX;
    const p={x:flight.from.x+flight.vx*t+.5*flight.wind*t*t,y:flight.from.y+flight.vy*t-.5*g*t*t},v={x:flight.vx+flight.wind*t,y:flight.vy-g*t};
    let q=0,completed=false;
    if(flight.flip){const m=sampleSalto(flight.flip,t-flight.flipStarted);attitude=m.angle;q=m.tuck;H=bodyInertia(q,scale)*m.omega;completed=m.done;}
    else{H*=Math.exp(-.012*dt);attitude+=H/bodyInertia(0,scale)*dt;}
    const expected={x:flight.from.x+flight.vx*t+.5*flight.wind*t*t,y:flight.from.y+flight.vy*t-.5*g*t*t};maxBallisticError=Math.max(maxBallisticError,Math.hypot(p.x-expected.x,p.y-expected.y));
    const next=bars[active+1],r=reachEnvelope(freeBarPoint(next,time),p,v,active,scale);
    if(control.armed&&t>=flight.duration-.055&&r.reachable&&gripAlignmentAllowed(r.radius,Math.abs(wrap(attitude-r.angle)),active,scale)){
     assert.ok(consumeCatch(control,t),'every physical catch requires a fresh player intention');
     const theta=next.theta,cap=captureSuspension(next,p,v,time,3.3,{inertia:bodyInertia(q,scale),momentum:H});
     assert.equal(next.theta,theta,'catch cannot reposition a target');assert.ok(cap.displacement<1e-10,'catch cannot project COM');assert.ok(cap.afterEnergy<=cap.beforeEnergy+1e-9,'impact cannot inject energy');
     maxComJump=Math.max(maxComJump,cap.displacement);maxEnergyGain=Math.max(maxEnergyGain,cap.afterEnergy-cap.beforeEnergy);
     if(flight.flip)assert.ok(completed,'a Salto extends and completes before the real catch');flips.push(!!flight.flip&&completed);
     H=cap.angularMomentum;body=cap.body;body.restLength=rest*scale;active++;lastCatch=time;flight=null;requested=queuedAt!==null;
    }else if(t>flight.duration+.35){
     missCatch(control);
     if(active===failAt&&['none','early-only','too-late'].includes(policy))return {missed:true,active,reason:control.lastFailure,attempts:control.attempts,controlCatches:control.catches};
     assert.fail(`an intentionally armed catch must meet receiver ${active+1}`);
    }
   }
  }
 }
 assert.equal(active,count,'JUMP plus deliberate GRAB must complete the course');assert.equal(control.catches,count);
 const sorted=[...waits].sort((a,b)=>a-b);return{hz,scale,seed,mode,flipAt,catches:active,time,p90:sorted[Math.floor(sorted.length*.9)],maxWait:Math.max(...waits),maxImpulse:Math.max(...impulses),maxComJump,maxEnergyGain,maxBallisticError,encounters,flips:flips.filter(Boolean).length};
}
const base=createCourse();assert.equal(base.length,48);
for(const seed of[COURSE_SEED,20261128,20260101]){
 const a=createCourse(seed);assert.deepEqual(a,createCourse(seed),'seeded course and phases are deterministic');assert.deepEqual(a.map(b=>b.x),base.map(b=>b.x),'daily shares the authored coast anchors');
 for(let i=1;i<a.length;i++)assert.ok(a[i].py-a[i-1].py<=(a[i-1].encounter.type==='monkey'?1.35:.6),'only a visible monkey assist asks for an elevated receiver');
}
const runs=[];
for(const scale of[.92,1.06]){
 const rates=[30,60,120].map(hz=>run({hz,scale}));runs.push(...rates);
 assert.ok(Math.max(...rates.map(r=>r.time))-Math.min(...rates.map(r=>r.time))<dt*2,'fixed-step results do not depend on display frequency');
 for(const mode of['naive','spam']){const r=run({scale,mode,count:20});assert.ok(r.p90<=2.5,'naive taps must not require a narrow timing window');runs.push(r);}
 for(const seed of[20261128,20260101])runs.push(run({scale,seed}));
 for(const flipAt of[.12,.45,.88])runs.push(run({scale,flipAt,count:12}));
 for(const grabMode of['late','early-retry'])runs.push(run({scale,grabMode,count:14}));
 runs.push(run({scale,grabMode:'late',flipAt:.45,count:12}));
 for(const failAt of[0,3])for(const grabMode of['none','early-only','too-late']){const miss=run({scale,grabMode,failAt,count:failAt+1});assert.ok(miss.missed&&miss.active===failAt,'missing or invalid GRAB must really miss, including tutorial flights');}
}
for(const r of runs.filter(r=>r.catches===47)){
 const boosts=r.encounters.filter(e=>e.type==='monkey'),ordinary=r.encounters.slice(0,3),meanAir=ordinary.reduce((sum,e)=>sum+e.duration,0)/3,meanApex=ordinary.reduce((sum,e)=>sum+e.vy*e.vy/(2*g),0)/3;
 assert.equal(boosts.length,4);
 assert.ok(boosts.every(e=>e.duration>=1.28&&e.duration>=meanAir*1.30&&e.rise>.8&&e.vy*e.vy/(2*g)>meanApex*1.5),'monkey sets really produce longer, higher flights to elevated catches');
 assert.ok(r.encounters.some(e=>e.type==='traverse'&&e.duration>=.94),'traverse changes the actual airtime');
}
assert.ok(base.filter((bar,index)=>bar.encounter.type==='moving'&&index+1<base.length).every(bar=>base[bar.encounter.index+1].mv>=.60&&base[bar.encounter.index+1].mvSpd>=1.05),'each moving departure has a genuinely motorized receiver');
assert.equal(base.filter(bar=>bar.encounter.ringCenter).length,8,'precision gates have actual aperture geometry');
for(const r of runs.filter(r=>r.hz===60&&r.seed===COURSE_SEED&&r.mode==='chain'&&r.flipAt===null))console.log('Measured moving receiver excursions',r.scale,r.encounters.filter(e=>e.type==='moving').map(e=>+e.excursion.toFixed(3)));
for(const r of runs)console.log(`PASS ${r.scale}/${r.hz}Hz ${r.mode} seed${r.seed} flip${r.flipAt}: ${r.catches} catches in${r.time.toFixed(2)}s, tap-to-launch p90=${r.p90.toFixed(3)} max=${r.maxWait.toFixed(3)}, COMjump=${r.maxComJump.toExponential(1)}`);
const flip=createSalto({angle:.2,omega:.5,targetAngle:.1,remaining:.7});assert.ok(flip);
const first=sampleSalto(flip,0),last=sampleSalto(flip,flip.duration);
assert.ok(Math.abs(first.angle-.2)<1e-12&&Math.abs(first.omega-.5)<1e-12,'Salto begins without an attitude/velocity snap');
assert.ok(last.done&&last.tuck===0&&Math.abs(last.omega)<1e-9,'Salto finishes extended and without a forced final turn');
console.log('PASS assisted takeoff + voluntary GRAB, genuine no-input misses, late retry, optional Salto and unaltered ballistic COM');

const entry={position:{x:7,y:-7.2},velocity:{x:3.5,y:-12},angle:.6,omega:.8},water=sampleWaterEntry(entry,0);
assert.ok([water.x-entry.position.x,water.y-entry.position.y,water.vx-entry.velocity.x,water.vy-entry.velocity.y,water.angle-entry.angle,water.omega-entry.omega].every(error=>Math.abs(error)<1e-12),'water entry preserves position and velocity');
const epsilon=1e-7,next=sampleWaterEntry(entry,epsilon);
assert.ok(Math.abs((next.y-water.y)/epsilon-water.vy)<1e-4,'buoyancy begins continuously, without placing the athlete on the surface');
const afloat=sampleWaterEntry(entry,2);assert.ok(Math.abs(afloat.y-(-8.35-.3))<.001&&Math.abs(afloat.vy)<.001,'the athlete resurfaces before the cartoon bite');
console.log('PASS continuous water-entry buoyancy and drag, no COM projection at impact');

const pier={x:-7,y:-3.5,width:9};
assert.ok(diveClearsPlatform({x:-2.7,y:2.5},{x:3.6,y:-2.5},pier).clear,'the initial moving athlete reaches open water');
assert.ok(!diveClearsPlatform({x:-7,y:2.5},{x:0,y:-2},pier).clear,'a dive straight through the pier must wait');
console.log('PASS voluntary dive clears the real pier without a lateral warp');

for(const turns of[-2,-1,1,2]){const rotated={...entry,angle:turns*2*Math.PI-.1,omega:.4},start=sampleWaterEntry(rotated,0);assert.ok(Math.abs(start.angle-rotated.angle)<1e-12&&Math.abs(start.omega-rotated.omega)<1e-12,'water entry retains the actual unwrapped attitude and angular speed');for(let i=0;i<=120;i++)assert.ok(Math.abs(sampleWaterEntry(rotated,i/60).angle-rotated.angle)<.4,'resurfacing cannot add a turn after Salto');}
console.log('PASS water buoyancy uses nearest equivalent orientation after any completed Salto');
