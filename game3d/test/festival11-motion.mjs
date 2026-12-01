import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {sampleMotion} from '../src/motion.js';
import {createHero,poseHero,getCOM,COM_Y} from '../src/player.js';
import {BODY_REST_LENGTH} from '../src/flight.js';

const point=object=>object.getWorldPosition(new THREE.Vector3());
const bend=(a,b,c)=>point(b).sub(point(a)).angleTo(point(c).sub(point(b)));
const release=character=>sampleMotion({state:'swing',character,bodySwingAngle:.2,bodySwingOmega:1.4,
  anticipation:0,catchAge:Infinity});
const flight=(character,age,reachAlpha=0)=>({state:'fly',phase:'rise',character,flightT:age,duration:2.3,
  releasePose:release(character),launchEffort:1,launchImpulse:{x:3,y:6},velocity:{x:6,y:8-9.81*age},
  reachAlpha,attitudeAngle:.2,attitudeOmega:.3});

for(const character of ['marc','claire'])test(`${character}: visible knee and elbow give is present in the real supported skeleton`,()=>{
  const hero=createHero(character),rig=hero.userData.skeleton,size=rig.size;hero.rotation.y=Math.PI/2;
  const bar=new THREE.Vector3(4,3,0);
  for(const theta of [-.35,.2,.55]){
    const com=bar.clone().add(new THREE.Vector3(BODY_REST_LENGTH*size*Math.sin(theta),-BODY_REST_LENGTH*size*Math.cos(theta),0));
    const grips=[bar.clone().add(new THREE.Vector3(0,0,.34*size)),bar.clone().add(new THREE.Vector3(0,0,-.34*size))];
    hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,.4,'swing',0,{com,gripTargets:grips,bodySwingAngle:theta,bodySwingOmega:1.4,
      attitudeAngle:theta,anticipation:0,catchAge:Infinity});
    for(let i=0;i<2;i++){
      assert(bend(rig.hips[i],rig.knees[i],rig.ankles[i])>.34,'the visible suspension must keep a soft knee, not a straight board');
      assert(bend(rig.shoulders[i],rig.elbows[i],rig.wrists[i])>.20,'the real forearm must yield while both palms still support the bar');
      assert(point(hero.userData.hands[i]).distanceTo(grips[i])<1e-6,'elbow give cannot move the physical palm');
    }
    assert(getCOM(hero).distanceTo(com)<1e-6);
    assert.equal(hero.userData.wardrobe.renderRigVersion,21);
  }
});

for(const character of ['marc','claire'])test(`${character}: ordinary flight bends the actual free elbows and knees without stretching native limbs`,()=>{
  const hero=createHero(character),rig=hero.userData.skeleton,size=rig.size;hero.rotation.y=Math.PI/2;
  for(const age of [.5,.85,1.2]){
    const com=new THREE.Vector3(4+6*age,3+8*age-4.905*age*age,0);
    hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));poseHero(hero,age,'fly',0,{...flight(character,age),com});
    for(let i=0;i<2;i++){
      const elbow=bend(rig.shoulders[i],rig.elbows[i],rig.wrists[i]);
      const knee=bend(rig.hips[i],rig.knees[i],rig.ankles[i]);
      assert(elbow>.45&&elbow<.75,'relaxed free arms need visible soft elbows while retaining their long acrobatic line');
      assert(knee>.5&&knee<1.05,'free knees give visibly without starting an unrequested compact figure');
      assert(Math.abs(point(rig.shoulders[i]).distanceTo(point(rig.elbows[i]))-.43*size)<1e-9);
      assert(Math.abs(point(rig.elbows[i]).distanceTo(point(rig.wrists[i]))-.38*size)<1e-9);
    }
    assert(getCOM(hero).distanceTo(com)<1e-6);
    assert(hero.userData.motionRig.handErrors.every(value=>value<1e-6));
  }
});

test('one trailing leg gives the two acrobats distinct timing, then yields completely to receiving preparation',()=>{
  const marc=sampleMotion(flight('marc',1.1)),claire=sampleMotion(flight('claire',1.1));
  const differences=pose=>pose.knees[0]-pose.knees[1];
  assert(Math.abs(differences(marc))>.05,'a trailing leg must be legible at phone size');
  assert(differences(marc)*differences(claire)<0,'both children must not move like the same mirrored mannequin');
  for(const character of ['marc','claire']){
    const reached=sampleMotion(flight(character,1.1,1));
    for(const key of ['thighs','knees','ankles'])assert.equal(reached[key][0],reached[key][1],'the free trailing gesture must settle before the real receiver');
    const frozen=sampleMotion({...flight(character,1.1),t:100000});
    assert.deepEqual(frozen.knees,sampleMotion(flight(character,1.1)).knees,'the trailing action follows the flight, not a free-running kick clock');
  }
});
