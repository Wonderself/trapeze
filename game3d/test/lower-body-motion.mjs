import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {sampleMotion} from '../src/motion.js';
import {advancePoseSample,LOWER_BODY_SCALARS,LOWER_BODY_PAIRS} from '../src/lower-body-motion.js';
import {FIGURE_TYPES} from '../src/trick-choreography.js';
import {createHero,poseHero,getCOM,COM_Y} from '../src/player.js';
import {BODY_REST_LENGTH} from '../src/flight.js';

const release=sampleMotion({state:'swing',bodySwingAngle:.2,bodySwingOmega:1.4,charging:true,chargeProgress:1,catchAge:Infinity});
const flight=(age,extra={})=>sampleMotion({state:'fly',phase:'rise',duration:2.3,flightT:age,releasePose:release,
  launchEffort:1,launchImpulse:{x:3,y:6},velocity:{x:6,y:11.5-9.81*age},reachAlpha:0,...extra});
const entries=pose=>[...LOWER_BODY_SCALARS.map(key=>[key,pose[key]]),...LOWER_BODY_PAIRS.flatMap(key=>pose[key].map((value,i)=>[`${key}.${i}`,value]))];
const figureContext=type=>({state:'fly',phase:'rise',duration:2.3,flightT:.8,reachAlpha:0,
  figure:{type,phase:'active',age:.8,fold:type==='tuck'?1:type==='pike'?.65:type==='corkscrew'?.38:0,pitch:1.1,twist:1.1,rates:{pitch:-8.8,twist:8.8}}});

test('ordinary legs keep one visible relaxation gesture and prepare hips, knees, then toes before reception',()=>{
  const samples=Array.from({length:116},(_,i)=>flight(.5+i*.01));
  const span=key=>Math.max(...samples.map(p=>p[key][0]))-Math.min(...samples.map(p=>p[key][0]));
  assert(span('thighs')>.08,'the middle of a long flight cannot freeze back to the former 2.6 degree hip excursion');
  assert(span('knees')>.10,'knee give stays visible after the initial force-out');
  assert(span('ankles')>.07,'feet finish the same connected gesture');
  const afterRelax=flight(1.9),preparing=flight(2.18),receiving=flight(2.3);
  assert(receiving.thighs[0]>afterRelax.thighs[0]+.055);
  assert(receiving.knees[0]<afterRelax.knees[0]-.07);
  assert(receiving.ankles[0]<afterRelax.ankles[0]-.055);
  const fraction=(key,p)=>(p[key][0]-afterRelax[key][0])/(receiving[key][0]-afterRelax[key][0]);
  assert(fraction('thighs',preparing)>fraction('knees',preparing)&&fraction('knees',preparing)>fraction('ankles',preparing),'preparation travels down the chain');
  for(const p of samples){
    assert(p.knees.every(k=>k<-.35&&k>-1.05),'free legs remain softly long, without an involuntary tuck');
    for(const key of LOWER_BODY_PAIRS)assert(Math.abs(p[key][0]-p[key][1])<.10,'no independent alternating leg kick');
  }
});

test('all figure changes preserve moving lower joints as well as their exact positions',()=>{
  const epsilon=.00001;
  for(const before of FIGURE_TYPES){
    const context=figureContext(before),incoming=sampleMotion(context),left=sampleMotion(advancePoseSample(context,-epsilon));
    for(const after of FIGURE_TYPES){
      const next={...context,figurePose:incoming,figure:{...context.figure,type:after,age:0}},at=sampleMotion(next),right=sampleMotion(advancePoseSample(next,epsilon));
      const a=entries(incoming),b=entries(at),l=entries(left),r=entries(right);
      for(let i=0;i<a.length;i++){
        assert.equal(b[i][1],a[i][1],`${before}→${after}: ${a[i][0]} cannot reset`);
        const previousRate=(a[i][1]-l[i][1])/epsilon,nextRate=(r[i][1]-b[i][1])/epsilon;
        assert(Math.abs(previousRate-nextRate)<.025,`${before}→${after}: ${a[i][0]} cannot stop at the command boundary (${previousRate}→${nextRate})`);
      }
    }
  }
});

test('OPEN carries incoming knee velocity briefly, then unfolds without restarting a tuck',()=>{
  const context=figureContext('tuck'),incoming=sampleMotion(context),epsilon=.00001;
  const open=age=>sampleMotion({...context,openingPose:incoming,figure:{...context.figure,phase:'opening',openAge:age,openDuration:.4,opening:age/.4}});
  const start=open(0),next=open(epsilon);
  assert.deepEqual(start.knees,incoming.knees);
  assert(Math.abs((next.knees[0]-start.knees[0])/epsilon-incoming.lowerBodyRates.knees[0])<.025,'OPEN does not cancel the moving leg velocity');
  const nativeCarryBound=Math.abs(incoming.lowerBodyRates.knees[0])*.07/Math.E;
  let last=open(.06).knees[0];
  for(let age=.001;age<=.4;age+=.001){
    const p=open(age);assert(p.knees[0]>=incoming.knees[0]-nativeCarryBound-1e-7,'only the measured short momentum tail may continue closing');
    if(age>=.061){assert(p.knees[0]>=last-1e-7,'after the tail, OPEN extends instead of restarting a fold');last=p.knees[0];}
  }
});

test('lower-body targets and captured rates are independent of rendering cadence and call history',()=>{
  const reference=Array.from({length:24},(_,i)=>flight((i+1)/10));
  for(const hz of[30,60,120]){
    const observed=[];
    for(let frame=1;frame<=hz*2.4;frame++){
      const p=flight(frame/hz);
      if(frame%(hz/10)===0)observed.push(p);
    }
    for(let i=0;i<observed.length;i++){
      for(const [key,value]of entries(observed[i]))assert(Math.abs(value-entries(reference[i]).find(v=>v[0]===key)[1])<1e-12);
      for(const key of LOWER_BODY_PAIRS)observed[i].lowerBodyRates[key].forEach((v,k)=>assert(Math.abs(v-reference[i].lowerBodyRates[key][k])<1e-8));
    }
  }
});

for(const character of['marc','claire'])test(`${character}: the changed leg chain keeps fifteen physical links, native lengths, COM and both real contacts`,()=>{
  const hero=createHero(character),rig=hero.userData.skeleton,size=rig.size;
  const physical=[rig.pelvis,rig.torso,rig.head,...rig.shoulders,...rig.elbows,...rig.wrists,...rig.hips,...rig.knees,...rig.ankles];
  assert.equal(physical.length,15);hero.rotation.y=Math.PI/2;
  for(const angle of[-.5,.2,.5])for(const charge of[0,.5,1]){
    const bar=new THREE.Vector3(4,3,0),com=bar.clone().add(new THREE.Vector3(BODY_REST_LENGTH*size*Math.sin(angle),-BODY_REST_LENGTH*size*Math.cos(angle),0));
    const grips=[bar.clone().add(new THREE.Vector3(0,0,.34*size)),bar.clone().add(new THREE.Vector3(0,0,-.34*size))];
    hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,.2,'swing',0,{phase:'swing',com,gripTargets:grips,bodySwingAngle:angle,bodySwingOmega:1.4,attitudeAngle:angle,charging:true,chargeProgress:charge,catchAge:Infinity});
    const captured=structuredClone(hero.userData.motionState);
    hero.userData.hands.forEach((hand,i)=>assert(hand.getWorldPosition(new THREE.Vector3()).distanceTo(grips[i])<1e-6));
    for(const duration of[1.2,1.95,2.3])for(const fraction of[0,.18,.45,.72]){
      const age=duration*fraction,center=com.clone().add(new THREE.Vector3(6*age,8*age-4.905*age*age,0));
      hero.position.copy(center).add(new THREE.Vector3(0,-COM_Y,0));
      poseHero(hero,age,'fly',0,{phase:'rise',com:center,flightT:age,duration,releasePose:captured,launchEffort:charge,launchImpulse:{x:3,y:6},velocity:{x:6,y:8-9.81*age},reachAlpha:0,attitudeAngle:angle,attitudeOmega:.3});
      assert(getCOM(hero).distanceTo(center)<1e-6);assert(hero.userData.motionRig.handErrors.every(error=>error<1e-6));
      assert.equal(hero.userData.motionState.pitch,angle);assert.equal(hero.userData.motionState.pitchRate,.3);
      for(let side=0;side<2;side++){
        assert.equal(rig.knees[side].position.y,-.46);assert.equal(rig.ankles[side].position.y,-.42);
        const h=rig.hips[side].getWorldPosition(new THREE.Vector3()),k=rig.knees[side].getWorldPosition(new THREE.Vector3()),a=rig.ankles[side].getWorldPosition(new THREE.Vector3());
        assert(Math.abs(h.distanceTo(k)-.46*size)<1e-9);assert(Math.abs(k.distanceTo(a)-.42*size)<1e-9);
      }
    }
  }
});
