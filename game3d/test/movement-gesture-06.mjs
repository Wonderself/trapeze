import test from 'node:test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import * as THREE from 'three';

// Explicit diagnostic override permits a baseline rejection witness without
// changing the frozen baseline or the implementation under normal CI.
const root=process.env.TRAPEZE_MOVEMENT_GAME_ROOT
  ?pathToFileURL(path.resolve(process.env.TRAPEZE_MOVEMENT_GAME_ROOT)+path.sep)
  :new URL('../',import.meta.url);
const {sampleMotion}=await import(new URL('src/motion.js',root));
const {advancePoseSample}=await import(new URL('src/lower-body-motion.js',root));
const {FIGURE_TYPES}=await import(new URL('src/trick-choreography.js',root));
const {createHero,poseHero,getCOM,COM_Y}=await import(new URL('src/player.js',root));
const {BODY_REST_LENGTH}=await import(new URL('src/flight.js',root));
const fold=type=>({tuck:1,pike:.65,corkscrew:.38}[type]||0),epsilon=1e-5;
const context=type=>({state:'fly',phase:'rise',character:'marc',duration:2.3,flightT:.8,reachAlpha:0,
  velocity:{x:6,y:3},figure:{type,phase:'active',age:.7,fold:fold(type),pitch:1.1,twist:1.1,rates:{pitch:1.2,twist:5.2}}});
const values=pose=>[pose.shoulderLift,pose.elbowBias,...pose.hands.flat(),...(pose.elbowHints||[]).flat()];
function assertUpperBoundary(previousContext,nextContext){
  const source=sampleMotion(previousContext),left=sampleMotion(advancePoseSample(previousContext,-epsilon));
  const next=nextContext(source),at=sampleMotion(next),right=sampleMotion(advancePoseSample(next,epsilon));
  assert.deepEqual(at.hands,source.actualHands||source.hands,'command boundary preserves measured hand position');
  const before=values(source),l=values(left),after=values(at),r=values(right);
  assert.equal(after.length,before.length);
  for(let i=0;i<before.length;i++){
    assert(Math.abs(after[i]-before[i])<1e-10,'joint target cannot reset at the command boundary');
    const incoming=(before[i]-l[i])/epsilon,outgoing=(r[i]-after[i])/epsilon;
    assert(Math.abs(incoming-outgoing)<.005,`upper target ${i} stops or jumps in velocity: ${incoming} -> ${outgoing}`);
  }
  assert.equal(at.pitch,source.pitch);assert.equal(at.twist,source.twist);
}

test('all thirty-six figure links retain incoming hand, elbow and shoulder velocity instead of a frozen first frame',()=>{
  for(const before of FIGURE_TYPES)for(const after of FIGURE_TYPES){
    const c=context(before);
    assertUpperBoundary(c,source=>({...c,figurePose:source,figure:{...c.figure,type:after,age:0,fold:fold(after)}}));
  }
});

test('OPEN carries the real upper gesture continuously for every figure family',()=>{
  for(const type of FIGURE_TYPES){const c=context(type);assertUpperBoundary(c,source=>({...c,openingPose:source,
    figure:{...c.figure,phase:'opening',openAge:0,openDuration:.4,opening:0}}));}
});

const release=sampleMotion({state:'swing',bodySwingAngle:.2,bodySwingOmega:1.4,charging:true,chargeProgress:1,catchAge:Infinity});
const ordinary=(age,extra={})=>sampleMotion({state:'fly',phase:'rise',duration:2.3,flightT:age,releasePose:release,
  launchEffort:1,launchImpulse:{x:3,y:6},velocity:{x:6,y:11.5-9.81*age},reachAlpha:0,...extra});
test('ordinary free arms have a bounded visible lead, mirror personal timing, and lose that difference at a true reach',()=>{
  let peak=0;
  for(let age=.1;age<2.25;age+=.01){
    const p=ordinary(age),d=Math.hypot(p.hands[0][1]-p.hands[1][1],p.hands[0][2]-p.hands[1][2]);peak=Math.max(peak,d);
    assert(d<.28,'a small shoulder lead must not become alternating windmill arms');
    for(const character of ['marc','claire']){
      const reached=ordinary(age,{character,reachAlpha:1});assert.deepEqual(reached.hands,[[-.34,1.74,0],[.34,1.74,0]],'receiver authority removes the free lead completely');
    }
  }
  assert(peak>.12,'the free lead must be visible at phone scale, not the former tiny recoil only');
  const a=ordinary(.95,{character:'marc'}),b=ordinary(.95,{character:'claire'});
  assert(Math.abs(a.hands[0][2]-a.hands[1][2])>.04,'the relaxed part retains a small stagger from the same gesture');
  assert((a.hands[0][2]-a.hands[1][2])*(b.hands[0][2]-b.hands[1][2])<0,'the two acrobats need not release in mechanical synchrony');
});

test('OPEN completes hips then knees then ankles, while the final received pose stays exact',()=>{
  const c=context('tuck'),source=sampleMotion(c);
  const opened=u=>sampleMotion({...c,openingPose:source,figure:{...c.figure,phase:'opening',openAge:u*.4,openDuration:.4,opening:u,fold:1-u}});
  const middle=opened(.75),end=opened(1),ratio=key=>(middle[key][0]-source[key][0])/(end[key][0]-source[key][0]);
  assert(ratio('thighs')>ratio('knees'));
  assert(ratio('knees')>ratio('ankles')+.02,'feet finish after the knee instead of sharing its interpolation');
  for(const type of FIGURE_TYPES){
    const ctx=context(type),incoming=sampleMotion(ctx),without=structuredClone(incoming);delete without.upperBodyRates;
    for(const [phase,age]of [['active',.5],['opening',.4]]){
      const run=from=>sampleMotion({...ctx,figurePose:from,openingPose:from,figure:{...ctx.figure,age,phase,openAge:age,openDuration:.4,opening:1,fold:0}});
      const a=run(incoming),b=run(without);
      for(const key of ['hands','elbowHints','shoulderLift','elbowBias'])assert.deepEqual(a[key],b[key],'the measured upper tail must expire without changing the end pose');
    }
  }
});

test('upper follow-through remains a stateless gesture at30/60/120Hz, with no unrelated wall-clock arm cycle',()=>{
  const c=context('twist'),source=sampleMotion(c),frozen=structuredClone(source);
  const at=age=>sampleMotion({...c,figurePose:source,figure:{...c.figure,type:'pike',age,fold:.65}});
  for(const time of [.1,.2,.3,.4])for(const hz of [30,60,120]){
    let p;for(let step=0;step<=Math.round(time*hz);step++)p=at(step/hz);
    const expected=at(time);assert.deepEqual(values(p),values(expected));assert.deepEqual(p.upperBodyRates,expected.upperBodyRates);
  }
  assert.deepEqual(ordinary(.95,{t:0}).hands,ordinary(.95,{t:100000}).hands,'absolute rendering time cannot create a free-arm beat');
  assert.deepEqual(source,frozen,'sampling another gesture cannot mutate the captured source');
});

for(const character of ['marc','claire'])test(`${character}: gesture links and delayed OPEN preserve the real COM, native reach, fifteen links and actual receiver palms`,()=>{
  const hero=createHero(character),r=hero.userData.skeleton,size=r.size;hero.rotation.y=Math.PI/2;
  assert.equal(hero.userData.wardrobe.renderRigVersion,21);assert.equal(hero.userData.wardrobe.bones.length,21);
  const physical=[r.pelvis,r.torso,r.head,...r.shoulders,...r.elbows,...r.wrists,...r.hips,...r.knees,...r.ankles];assert.equal(physical.length,15);
  const com=new THREE.Vector3(4,3,0),draw=c=>{hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));poseHero(hero,.8,'fly',0,{...c,com});assert(getCOM(hero).distanceTo(com)<1e-6);assert(hero.userData.motionRig.handErrors.every(e=>e<1e-6));};
  for(const before of FIGURE_TYPES){
    const c={...context(before),character};draw(c);const source=structuredClone(hero.userData.motionState);
    for(const after of FIGURE_TYPES)for(const age of [0,.015,.04,.08,.16,.31,.42])draw({...c,figurePose:source,figure:{...c.figure,type:after,fold:fold(after),age}});
    for(const age of [0,.01,.04,.09,.16,.25,.33,.4])draw({...c,openingPose:source,figure:{...c.figure,phase:'opening',openAge:age,openDuration:.4,opening:age/.4}});
  }
  const bar=new THREE.Vector3(4,3,0),theta=.2,center=bar.clone().add(new THREE.Vector3(BODY_REST_LENGTH*size*Math.sin(theta),-BODY_REST_LENGTH*size*Math.cos(theta),0));
  const grips=[bar.clone().add(new THREE.Vector3(0,0,.34*size)),bar.clone().add(new THREE.Vector3(0,0,-.34*size))];
  for(const age of [0,.02,.075,.13,.185,.24,.4,.66,1]){
    hero.position.copy(center).add(new THREE.Vector3(0,-COM_Y,0));poseHero(hero,age,'swing',0,{state:'swing',phase:'catch',com:center,gripTargets:grips,bodySwingAngle:theta,bodySwingOmega:.4,attitudeAngle:theta,catchAge:age,impact:.85});
    assert(getCOM(hero).distanceTo(center)<1e-6);hero.userData.hands.forEach((h,i)=>assert(h.getWorldPosition(new THREE.Vector3()).distanceTo(grips[i])<1e-6));
  }
  assert.equal(r.upperArm,.43);assert.equal(r.forearm,.38);
  for(let i=0;i<2;i++){assert.equal(r.knees[i].position.y,-.46);assert.equal(r.ankles[i].position.y,-.42);}
});
