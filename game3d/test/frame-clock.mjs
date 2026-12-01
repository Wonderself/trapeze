import test from 'node:test';
import assert from 'node:assert/strict';
import {createFixedStepClock} from '../src/frame-clock.js';
import {createCourse} from '../src/course.js';
import {PHYSICS_DT,REAL_GRAVITY,BODY_REST_LENGTH,stepAttached,stepFreeBar,suspensionPoint,bodyInertia} from '../src/flight.js';
import {evaluateLaunchTiming,planTimedLaunch} from '../src/launch-timing.js';
import {chargeEffort} from '../src/routine-controller.js';

function physicalRun(milliseconds,scale){
 const clock=createFixedStepClock(),bars=createCourse(),bar=bars[0],target=bars[1];
 bar.theta=-.65;bar.omega=1;
 const body={length:BODY_REST_LENGTH*scale,restLength:BODY_REST_LENGTH*scale,lengthV:0,angle:-.6,omega:1};
 let time=0,wall=0,accepted=0,attitude=-.6,momentum=bodyInertia(0,scale),charge=.85,totalSteps=0;
 clock.reset(0);
 for(const duration of milliseconds){
  wall+=duration;const frame=clock.advance(wall);accepted+=frame.elapsed;
  for(let i=0;i<frame.steps;i++){
   stepFreeBar(target,PHYSICS_DT,time);charge+=(1-charge)*PHYSICS_DT*2.5;
   const next=stepAttached(bar,body,PHYSICS_DT,time,{attitude,momentum,drive:charge,holding:true,scale});
   time+=PHYSICS_DT;attitude=next.attitude;momentum=next.momentum;totalSteps++;
  }
 }
 const com=suspensionPoint(bar,body,time),args={bar,body,com,velocity:{x:com.vx,y:com.vy},target,time,scale,skill:0,attitudeAngle:attitude,attitudeOmega:momentum/bodyInertia(0,scale),charge,attachedAge:time,effort:chargeEffort(time),gravity:REAL_GRAVITY};
 return{bar,body,time,attitude,momentum,charge,totalSteps,accepted,effort:args.effort,timing:evaluateLaunchTiming(args),launch:planTimedLaunch(args)};
}

test('10 FPS,60 FPS and irregular frames produce the same real charged release and physical launch for both actors',()=>{
 for(const scale of [.92,1.06]){
  const ten=physicalRun([100,100,100],scale),sixty=physicalRun(Array(18).fill(1000/60),scale),irregular=physicalRun([6,94,47,3,75,75],scale);
  assert.equal(ten.totalSteps,36);assert.equal(ten.effort,1);assert.equal(sixty.effort,1);assert.equal(irregular.effort,1);
  for(const other of [sixty,irregular]){
   for(const key of ['bar','body','time','attitude','momentum','charge','totalSteps','timing','launch'])assert.deepEqual(other[key],ten[key],key+' must be independent of display cadence');
   assert(Math.abs(other.accepted-.3)<1e-12);
  }
  // The former50ms clamp discarded half of this same intentional real hold.
  assert(chargeEffort(3*.05)<ten.effort);
 }
});

test('long hitches are bounded to100ms and12 real solver steps, with no debt spiral next frame',()=>{
 const clock=createFixedStepClock();clock.reset(0);
 const stalled=clock.advance(440);assert.equal(stalled.elapsed,.1);assert.equal(stalled.steps,12);assert(Math.abs(stalled.droppedElapsed-.34)<1e-12);assert(stalled.remainder<1e-9);
 const normal=clock.advance(440+1000/60);assert.equal(normal.steps,2);assert(normal.remainder<1e-9);assert.equal(normal.droppedElapsed,0);
});

test('pause and reset discard only unfinished fixed-step debt and never advance physical time',()=>{
 const clock=createFixedStepClock();clock.reset(0);assert.equal(clock.advance(5).steps,0);
 const paused=clock.advance(505,{running:false});assert.equal(paused.steps,0);assert.equal(paused.remainder,0);
 assert.equal(clock.advance(510).steps,0);clock.reset(2000);assert.equal(clock.advance(2005).steps,0);assert.equal(clock.advance(2010).steps,1);
 clock.reset();assert.equal(clock.advance(90000).elapsed,0);assert.equal(clock.advance(90000).steps,0);
});

test('fractional visual frames preserve the120Hz remainder instead of resetting it each RAF',()=>{
 const clock=createFixedStepClock();clock.reset(0);let steps=0;
 for(let i=1;i<=240;i++)steps+=clock.advance(i*1000/240).steps;
 assert.equal(steps,120);assert(clock.snapshot().remainder<1e-9);
});

test('explicit slow motion is bounded and paused/zero-scale frames cannot create steps',()=>{
 const clock=createFixedStepClock();clock.reset(0);assert.equal(clock.advance(100,{timeScale:.5}).steps,6);assert.equal(clock.advance(200,{timeScale:0}).steps,0);assert.equal(clock.advance(300,{running:false}).steps,0);
});

test('invalid clocks and timestamps fail clearly rather than generating unbounded loops',()=>{
 for(const options of [{step:0},{maxElapsed:Infinity},{maxSteps:0},{maxSteps:1},{step:NaN}])assert.throws(()=>createFixedStepClock(options));
 const clock=createFixedStepClock();for(const now of [NaN,Infinity,-Infinity])assert.throws(()=>clock.advance(now));assert.throws(()=>clock.advance(0,{timeScale:2}));
 clock.reset(100);const back=clock.advance(50);assert.equal(back.elapsed,0);assert.equal(back.steps,0);assert.equal(back.remainder,0);
});
