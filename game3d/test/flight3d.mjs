import assert from 'node:assert/strict';
import {createCourse, COURSE_SEED, BAR_COUNT} from '../src/course.js';
import {PHYSICS_DT as dt, REAL_GRAVITY as g, BODY_REST_LENGTH as rest,
  stepSuspension, suspensionPoint, stepFreeBar, freeBarPoint, planReachLaunch,
  reachEnvelope, captureSuspension, applyReleaseReaction, bodyInertia, stepAttached, gripAlignmentAllowed} from '../src/flight.js';
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const scaleFor={marc:.92,claire:1.06};

function tour(hz,character,seed=COURSE_SEED,firstReleaseDelay=0){
  const scale=scaleFor[character],bars=createCourse(seed);bars[0].theta=-1;
  let body={length:rest*scale,restLength:rest*scale,lengthV:0,angle:-.8,omega:0};
  let time=0,active=0,charge=0,attitude=-.8,momentum=0,flight=null,accumulator=0,steps=0,lastCatch=0,cycles=0,maxCycles=0;
  let readyAt=null; const holds=[];let maxPositionJump=0,maxEnergyGain=-Infinity,maxImpulse=0,barAngleJump=0,maxHold=0;
  for(let frame=0;frame<hz*650&&active<BAR_COUNT-1;frame++){
    accumulator+=1/hz;
    while(accumulator+1e-10>=dt&&active<BAR_COUNT-1){
      accumulator-=dt;steps++;time+=dt;
      const phase=Math.sin(time*.8),wind=bars[active].w===2&&Math.abs(phase)>.55?Math.sign(phase)*1.6*(Math.abs(phase)-.55)/.45*.12:0;
      charge+=((flight?0:1)-charge)*dt*2.5;
      for(let i=0;i<bars.length;i++)if(i!==active||flight)stepFreeBar(bars[i],dt,time-dt);
      const inertia=bodyInertia(0,scale);
      if(!flight){
        const priorOmega=bars[active].omega;
        const attached=stepAttached(bars[active],body,dt,time-dt,{attitude,momentum,drive:charge,holding:true,catchAge:active?time-lastCatch:Infinity,scale});
        attitude=attached.attitude;momentum=attached.momentum;
        if(priorOmega>0&&bars[active].omega<=0)cycles++;
        assert.ok(time-lastCatch<16,`${character}/${seed}: no transfer may require more than three ordinary swing cycles (bar${active})`);
        const com=suspensionPoint(bars[active],body,time);
        if(steps%4===0){
          const plan=planReachLaunch({com,velocity:{x:com.vx,y:com.vy},bodyAngle:body.angle,attitudeAngle:attitude,attitudeOmega:momentum/inertia,target:bars[active+1],time,charge,skill:active,scale,wind});
          if(!plan)readyAt=null;
          if(plan&&readyAt===null)readyAt=time;
          if(plan&&(active!==0||time-readyAt>=firstReleaseDelay)){
            const held=time-lastCatch;holds.push(held);maxHold=Math.max(maxHold,held);maxCycles=Math.max(maxCycles,cycles);
            maxImpulse=Math.max(maxImpulse,plan.impulse);
            assert.ok(plan.impulse<=2.6+1e-10,'muscle set has a finite one-axis budget');
            assert.ok(Math.abs(plan.impulseVector.x*Math.cos(body.angle)+plan.impulseVector.y*Math.sin(body.angle))<1e-10,'no independent sideways launch correction');
            applyReleaseReaction(bars[active],body,plan.impulseVector,0);
            flight={...plan,from:{x:com.x,y:com.y},age:0,wind};
          }
        }
      }else{
        flight.age+=dt;const t=flight.age;
        const com={x:flight.from.x+flight.vx*t+.5*flight.wind*t*t,y:flight.from.y+flight.vy*t-.5*g*t*t};
        const velocity={x:flight.vx+flight.wind*t,y:flight.vy-g*t};
        momentum*=Math.exp(-.012*dt);attitude+=momentum/inertia*dt;
        const next=bars[active+1],reach=reachEnvelope(freeBarPoint(next,time),com,velocity,active,scale);
        if(t>=flight.duration-.055&&reach.reachable&&gripAlignmentAllowed(reach.radius,Math.abs(wrap(attitude-reach.angle)),active,scale)){
          const theta=next.theta,capture=captureSuspension(next,com,velocity,time,3.3,{inertia,momentum});
          momentum=capture.angularMomentum;
          maxPositionJump=Math.max(maxPositionJump,capture.displacement);maxEnergyGain=Math.max(maxEnergyGain,capture.afterEnergy-capture.beforeEnergy);
          barAngleJump=Math.max(barAngleJump,Math.abs(next.theta-theta));
          assert.ok(capture.displacement<1e-10,'capture cannot move COM to meet a rope length');
          assert.ok(capture.afterEnergy<=capture.beforeEnergy+1e-9,'capture cannot add relative kinetic energy');
          body=capture.body;body.restLength=rest*scale;active++;flight=null;lastCatch=time;cycles=0;readyAt=null;
        }else assert.ok(t<=flight.duration+.35,`${character}/${seed}: finite ballistic trajectory missed bar${active+1}`);
      }
    }
  }
  assert.equal(active,47,`${character}/${hz}Hz/${seed}: all47 actual course transfers`);
  const sorted=[...holds].sort((a,b)=>a-b);
  return {hz,character,seed,firstReleaseDelay,catches:active,seconds:time,maxHold,medianHold:sorted[23],p95Hold:sorted[44],maxCycles,maxPositionJump,maxEnergyGain,maxImpulse,barAngleJump};
}
const base=createCourse();assert.equal(base.length,48);
for(const seed of[COURSE_SEED,20261127,20260101,20261231]){
  const a=createCourse(seed),b=createCourse(seed);assert.deepEqual(a,b,'UTC seed reproduces the exact rail, phases and moving pivots');
  assert.deepEqual(a.map(x=>x.x),base.map(x=>x.x),'daily preserves the authored world anchors');
  for(let i=1;i<a.length;i++){
    assert.ok(Math.abs(a[i].py-a[i-1].py)<=.6,'no random1.8m vertical wall');
    if(a[i].x-a[i-1].x>4.9)assert.ok(a[i].py<=a[i-1].py,'largest gaps are downhill');
  }
}
const runs=[];
for(const character of Object.keys(scaleFor)){
  const rates=[30,60,120].map(hz=>tour(hz,character));runs.push(...rates);
  assert.ok(Math.max(...rates.map(r=>r.seconds))-Math.min(...rates.map(r=>r.seconds))<dt*2,'display frequency cannot change the physical tour');
  for(const seed of[20261127,20260101,20261231])runs.push(tour(60,character,seed));
  runs.push(tour(60,character,COURSE_SEED,.15));
}
for(const r of runs)console.log(`PASS delay${Math.round(r.firstReleaseDelay*1000)}ms ${r.character} ${r.hz}Hz seed${r.seed}:47 catches/${r.seconds.toFixed(2)}s, hold median${r.medianHold.toFixed(2)}s p95${r.p95Hold.toFixed(2)}s max${r.maxHold.toFixed(2)}s (${r.maxCycles} apexes), COMjump${r.maxPositionJump.toExponential(1)} KEgain${r.maxEnergyGain.toExponential(1)}`);
const backward=planReachLaunch({com:{x:0,y:0},velocity:{x:-5,y:-3},bodyAngle:0,attitudeAngle:0,attitudeOmega:0,target:{x:6,bx:6,py:6.2,theta:0,omega:0},time:0});
assert.equal(backward,null,'backward release cannot be repaired with homing');
console.log('PASS finite axial impulse, real moving pivots, momentum-continuous normal release, ballistic flight, dissipative position-continuous capture');
