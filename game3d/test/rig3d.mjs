// These checks exercise actual Three.js bones and palm world transforms, not
// source-text patterns. Install game3d dependencies before invoking this suite.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import { createHero, poseHero, GRIP_Y, COM_Y, getCOM, getInertia, SCAPULA_MAX } from '../src/player.js';
import { BODY_REST_LENGTH } from '../src/flight.js';
import { readFileSync } from 'node:fs';
import { neutralizeAnatomicalPose, measureNeutralAnatomy, isWithinAnatomicalRatio, measureExactRenderBounds, addFootwearWitness } from './helpers/neutral-anthropometry.mjs';

const neutralAnthropometry = JSON.parse(readFileSync(new URL('./fixtures/neutral-anthropometry.json', import.meta.url)));

const worldPoint = object => object.getWorldPosition(new THREE.Vector3());
const transforms = [
  { yaw: 0, position: [0, 0, 0] },
  { yaw: Math.PI / 2, position: [6, 2, -3] },
  { yaw: Math.PI / 2, position: [-20, -5, 4] },
];

for (const char of ['marc', 'claire']) {
  test(`${char}: both palms remain on the bar in 810 loaded and absorbing poses`, () => {
    const hero = createHero(char), rig = hero.userData.skeleton;
    let poses = 0, worst = 0;
    for (const transform of transforms) {
      hero.rotation.y = transform.yaw; hero.position.set(...transform.position);
      for (const theta of [-1, -0.5, 0, 0.5, 1]) {
        for (const anticipation of [0, 0.5, 1]) {
          for (const catchAge of [Infinity, 0, 0.08, 0.18, 0.30, 0.49]) {
            for (const residualRoll of [-0.4, 0, 0.4]) {
              poseHero(hero, 2, 'swing', 0, {
                phase: catchAge === Infinity ? 'swing' : 'catch', theta, omega: 1.5,
                holding: true, anticipation, catchAge,
                incomingVelocity: { x: 7, y: -5 },
                catchOffset: { x: 0.12, y: 0.08 }, catchTrickAngle: residualRoll,
              });
              hero.updateMatrixWorld(true);
              for (let side = 0; side < 2; side++) {
                const barGrip = hero.localToWorld(new THREE.Vector3((side ? 1 : -1) * 0.34 * rig.size, GRIP_Y, 0));
                const palm = worldPoint(hero.userData.hands[side]);
                worst = Math.max(worst, palm.distanceTo(barGrip));
              }
              for (const joint of [...rig.shoulders, ...rig.elbows, ...rig.hips, ...rig.knees, ...rig.ankles, rig.head]) {
                const position = worldPoint(joint);
                assert(position.toArray().every(Number.isFinite), 'all anatomical joints stay finite');
                assert(Math.abs(joint.quaternion.length() - 1) < 1e-8, 'joint orientation stays normalized');
              }
              poses++;
            }
          }
        }
      }
    }
    assert.equal(poses, 810);
    assert(worst < 1e-6, `palm/bar gap ${worst} must stay below one micrometre`);
  });

  test(`${char}: reaching the bar flows into the catch without a torso snap`, () => {
    const hero = createHero(char), rig = hero.userData.skeleton;
    hero.rotation.y = Math.PI / 2; hero.position.set(4, 1.5, 2);
    poseHero(hero, 1, 'fly', 0, {
      phase: 'reach', flightT: 1, duration: 1, velocity: { x: 6, y: -5 }, trick: false,
    });
    const pelvisBefore = worldPoint(rig.pelvis), headBefore = worldPoint(rig.head);
    poseHero(hero, 1, 'swing', 0, {
      phase: 'catch', catchAge: 0, incomingPitch: hero.userData.motionState.pitch,
      incomingVelocity: { x: 6, y: -5 }, catchOffset: { x: 0, y: 0 }, theta: 0.2,
    });
    assert(worldPoint(rig.pelvis).distanceTo(pelvisBefore) < 0.035, 'hips continue through contact');
    assert(worldPoint(rig.head).distanceTo(headBefore) < 0.04, 'head does not snap upright at contact');
    assert(hero.userData.motionRig.handErrors.every(error => error < 1e-6));
  });

  test(`${char}: ordinary air movement ignores legacy spin and remains articulated`, () => {
    const hero = createHero(char), rig = hero.userData.skeleton;
    hero.rotation.y = Math.PI / 2;
    for (let frame = 0; frame <= 60; frame++) {
      const flightT = frame / 60;
      poseHero(hero, flightT, 'fly', flightT * 8, {
        phase: flightT < 0.5 ? 'rise' : 'reach', duration: 1, flightT,
        velocity: { x: 6, y: 5 - 10 * flightT }, trick: false, trickAngle: flightT * 8,
      });
      assert(Math.abs(rig.body.rotation.x) < 0.98, 'an ordinary jump must not somersault');
      assert.equal(hero.rotation.z, 0, 'animation must leave the stable physics root alone');
      assert(rig.elbows.every(elbow => Number.isFinite(elbow.quaternion.w)));
    }
  });
}

for (const char of ['marc', 'claire']) {
  test(`${char}: actual COM and both actual bar contacts agree throughout a physical swing`, () => {
    const hero = createHero(char), size = hero.userData.skeleton.size;
    hero.rotation.y = Math.PI / 2;
    for (const theta of [-.8, -.4, 0, .4, .8]) for (const holding of [false, true]) {
      const radius = BODY_REST_LENGTH * size, bar = new THREE.Vector3(2, 3, -.5);
      const com = new THREE.Vector3(bar.x + radius * Math.sin(theta), bar.y - radius * Math.cos(theta), bar.z);
      hero.position.copy(com).add(new THREE.Vector3(0, -COM_Y, 0));
      const rootBefore = hero.position.clone();
      const grips = [bar.clone().add(new THREE.Vector3(0,0,hero.userData.gripSpan)),bar.clone().add(new THREE.Vector3(0,0,-hero.userData.gripSpan))];
      poseHero(hero, 1, 'swing', 0, {phase:'swing',bodySwingAngle:theta,bodySwingOmega:1.2,holding,com,gripTargets:grips});
      assert(getCOM(hero).distanceTo(com) < .001, 'posed anatomical COM must match the simulated COM');
      assert(hero.position.distanceTo(rootBefore) < 1e-12, 'the renderer cannot move the physical root');
      for (let hand=0;hand<2;hand++) assert(worldPoint(hero.userData.hands[hand]).distanceTo(grips[hand]) < .00001, 'palm must meet the real world-space receiver');
    }
  });
  test(`${char}: articulated tuck reduces measured inertia without moving COM`, () => {
    const hero=createHero(char);hero.rotation.y=Math.PI/2;
    const com=new THREE.Vector3(4,2,-1);hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    const rootBefore=hero.position.clone();
    const context={phase:'rise',flightT:.40,duration:1,velocity:{x:6,y:2},com};
    poseHero(hero,1,'fly',0,context);const extended=getInertia(hero);
    poseHero(hero,1,'fly',0,{...context,trick:true,trickAngle:2});const tucked=getInertia(hero);
    assert(Number.isFinite(extended)&&Number.isFinite(tucked)&&tucked>0);
    assert(tucked < extended*.75, 'folding mass toward the centre reduces angular inertia');
    assert(getCOM(hero).distanceTo(com)<.001,'the tuck preserves the ballistic COM');
    assert(hero.position.distanceTo(rootBefore)<1e-12,'posture does not translate the physical root');
  });
}

for (const char of ['marc','claire']) {
  test(`${char}: the production resting suspension is a long hang with 10–20 degree elbows`, () => {
    const hero=createHero(char),scale=hero.userData.skeleton.size;hero.rotation.y=Math.PI/2;
    for(const angle of [-.6,-.3,0,.3,.6]) {
      const bar=new THREE.Vector3(2,4,0),radius=BODY_REST_LENGTH*scale;
      const com=bar.clone().add(new THREE.Vector3(radius*Math.sin(angle),-radius*Math.cos(angle),0));
      const grips=[bar.clone().add(new THREE.Vector3(0,0,hero.userData.gripSpan)),bar.clone().add(new THREE.Vector3(0,0,-hero.userData.gripSpan))];
      hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));const root=hero.position.clone();
      poseHero(hero,2,'swing',0,{phase:'swing',attitudeAngle:angle,attitudeOmega:0,bodySwingAngle:angle,bodySwingOmega:0,holding:false,anticipation:0,catchAge:Infinity,com,gripTargets:grips});
      const rig=hero.userData.skeleton;
      for(let side=0;side<2;side++) {
        const shoulder=worldPoint(rig.shoulders[side]),elbow=worldPoint(rig.elbows[side]),wrist=worldPoint(rig.wrists[side]);
        const upper=elbow.clone().sub(shoulder).normalize(),forearm=wrist.clone().sub(elbow).normalize();
        const flexion=Math.acos(THREE.MathUtils.clamp(upper.dot(forearm),-1,1))*180/Math.PI;
        assert(flexion>=10&&flexion<=20,`a loaded long hang needs slightly soft, extended arms; got ${flexion}° at ${angle}rad`);
        assert(wrist.distanceTo(grips[side])<1e-6,'the long hang still meets the real bar');
      }
      assert(getCOM(hero).distanceTo(com)<1e-4,'arm extension cannot move the simulated COM');
      assert(hero.position.distanceTo(root)<1e-12,'arm extension cannot translate the physical root');
    }
  });
}

for(const char of ['marc','claire']) {
  test(`${char}: neutral physical palm span retains the f640 arm contract`,()=>{
    const hero=neutralizeAnatomicalPose(createHero(char)),r=hero.userData.skeleton;
    const {shoulderHalfWidth,upperArm,forearm,characterScales}=neutralAnthropometry.physicalBaseline;
    assert.equal(r.size,characterScales[char]);
    assert.equal(r.upperArm,upperArm);assert.equal(r.forearm,forearm);
    for(let side=0;side<2;side++){
      assert.equal(Math.abs(r.shoulders[side].position.x),shoulderHalfWidth);
      assert.equal(r.elbows[side].position.y,upperArm);assert.equal(r.wrists[side].position.y,forearm);
      assert(Math.abs(worldPoint(r.shoulders[side]).distanceTo(worldPoint(r.elbows[side]))-upperArm*r.size)<1e-12);
      assert(Math.abs(worldPoint(r.elbows[side]).distanceTo(worldPoint(r.wrists[side]))-forearm*r.size)<1e-12);
    }
    const palms=hero.userData.hands.map(worldPoint),expected=2*(shoulderHalfWidth+upperArm+forearm)*r.size;
    assert(Math.abs(palms[0].distanceTo(palms[1])-expected)<1e-12,'actual neutral physical palms retain shoulder width plus both immutable arm segments');
  });

  test(`${char}: neutral anatomical proportion uses actual crown, plantar skin and fingertips`,t=>{
    const anatomy=measureNeutralAnatomy(createHero(char));
    if(!anatomy.available){
      assert.equal(char,'claire','a full-native actor must expose real plantar skin');
      t.skip(anatomy.reason);return;
    }
    assert(isWithinAnatomicalRatio(anatomy,neutralAnthropometry.artisticProjectCriterion),
      `project adult athletic proportion requires actual skin ratio in .96..1.10; got ${anatomy.ratio}`);
    assert.equal(isWithinAnatomicalRatio({available:true,ratio:neutralAnthropometry.historicalRejectedArmSpanRatio},neutralAnthropometry.artisticProjectCriterion),false,
      'the archived 1.269 long-arm counterexample remains outside this explicit project criterion');
    const longArms=neutralizeAnatomicalPose(createHero(char)),oldLinks=neutralAnthropometry.longArmCounterexample.bodyCoordinates;
    for(let side=0;side<2;side++){
      longArms.userData.skeleton.elbows[side].position.y=oldLinks.upperArm;
      longArms.userData.skeleton.wrists[side].position.y=oldLinks.forearm;
    }
    const replay=measureNeutralAnatomy(longArms);
    assert.equal(isWithinAnatomicalRatio(replay,neutralAnthropometry.artisticProjectCriterion),false,
      `actual archived .54/.54 offsets on the same current anatomy must remain rejected; got ${replay.ratio}`);
  });

  test(`${char}: five centimetres of footwear cannot change measured anatomical stature`,t=>{
    const hero=neutralizeAnatomicalPose(createHero(char)),before=measureNeutralAnatomy(hero,{neutralize:false});
    if(!before.available){t.skip(before.reason);return;}
    const renderBefore=measureExactRenderBounds(hero),witness=addFootwearWitness(hero);
    try{
      const renderAfter=measureExactRenderBounds(hero),after=measureNeutralAnatomy(hero,{neutralize:false});
      assert.equal(witness.sourceBlendSHA256,before.source.blendSHA256);
      assert.deepEqual(after,before,'same actual skin and source give exactly the same anatomical measurement with a lower shoe sole');
      assert(Math.abs(renderAfter.height-renderBefore.height-.05)<2e-7,'the same actor render envelope grows by five centimetres');
    }finally{witness.remove();}
  });

  test(`${char}: small attitude lag is absorbed by bounded scapulae, never longer arms`,()=>{
    const hero=createHero(char),r=hero.userData.skeleton,size=r.size;hero.rotation.y=Math.PI/2;
    const theta=-.387,R=BODY_REST_LENGTH*size,bar=new THREE.Vector3(2,4,0),com=bar.clone().add(new THREE.Vector3(R*Math.sin(theta),-R*Math.cos(theta),0));
    hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));const root=hero.position.clone();
    const grips=[bar.clone().add(new THREE.Vector3(0,0,hero.userData.gripSpan)),bar.clone().add(new THREE.Vector3(0,0,-hero.userData.gripSpan))];
    poseHero(hero,2,'swing',0,{phase:'swing',attitudeAngle:theta-.22,attitudeOmega:0,bodySwingAngle:theta,bodySwingOmega:0,holding:false,anticipation:0,com,gripTargets:grips});
    for(let i=0;i<2;i++){
      assert(worldPoint(r.wrists[i]).distanceTo(grips[i])<1e-6,'admissible support keeps each palm on the real bar');
      assert(Math.abs(worldPoint(r.shoulders[i]).distanceTo(worldPoint(r.elbows[i]))-r.upperArm*size)<1e-9,'humerus never stretches');
      assert(Math.abs(worldPoint(r.elbows[i]).distanceTo(worldPoint(r.wrists[i]))-r.forearm*size)<1e-9,'forearm never stretches');
      assert(r.scapularOffsets[i].length()<=SCAPULA_MAX+1e-12);assert.equal(r.scapularOffsets[i].x,0,'clavicular response cannot widen the shoulders');
    }
    assert(getCOM(hero).distanceTo(com)<1e-6);assert(hero.position.distanceTo(root)<1e-12);
    const releasePose=structuredClone(hero.userData.motionState),before=hero.userData.hands.map(worldPoint);
    poseHero(hero,2,'fly',0,{phase:'launch',flightT:0,duration:1,attitudeAngle:theta-.22,attitudeOmega:0,releasePose,reachAlpha:0,velocity:{x:6,y:4},com,gripBar:{x:bar.x+4,y:bar.y,z:0},gripTargets:grips.map(v=>v.clone().add(new THREE.Vector3(4,0,0)))});
    for(let i=0;i<2;i++)assert(worldPoint(hero.userData.hands[i]).distanceTo(before[i])<.002,'release starts from the measured source palms');
  });

  test(`${char}: an impossible support remains a reported reach failure`,()=>{
    const hero=createHero(char),r=hero.userData.skeleton,size=r.size;hero.rotation.y=Math.PI/2;
    const R=BODY_REST_LENGTH*size,bar=new THREE.Vector3(0,4,0),com=bar.clone().add(new THREE.Vector3(0,-R,0));hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,2,'swing',0,{phase:'swing',attitudeAngle:.60,bodySwingAngle:0,bodySwingOmega:0,holding:false,anticipation:0,com,gripBar:bar});
    assert.equal(hero.userData.motionRig.gripReachable,false,'out-of-range configurations cannot be disguised as a catch');
    assert(Math.max(...hero.userData.motionRig.handErrors)>.01*size);
    for(let i=0;i<2;i++){assert(r.scapularOffsets[i].length()<=SCAPULA_MAX+1e-12);assert(Math.abs(worldPoint(r.shoulders[i]).distanceTo(worldPoint(r.elbows[i]))-r.upperArm*size)<1e-9);}
    assert(getCOM(hero).distanceTo(com)<1e-6);
  });
}
