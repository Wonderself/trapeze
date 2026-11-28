import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,COM_Y} from '../src/player.js';
import {createShoeGeometry} from '../src/character-detail-geometry.js';
import {BODY_REST_LENGTH} from '../src/flight.js';

test('both real hand meshes align with the bar and stay open until a manual catch',()=>{
  for(const char of ['marc','claire']){
    const hero=createHero(char),rig=hero.userData.skeleton;hero.rotation.y=Math.PI/2;
    const bar=new THREE.Vector3(2,4,0),com=bar.clone().add(new THREE.Vector3(0,-BODY_REST_LENGTH*rig.size,0));
    const grips=[bar.clone().add(new THREE.Vector3(0,0,hero.userData.gripSpan)),bar.clone().add(new THREE.Vector3(0,0,-hero.userData.gripSpan))];
    hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    const attached={phase:'swing',bodySwingAngle:0,attitudeAngle:0,com,gripTargets:grips,catchAge:1};
    poseHero(hero,1,'swing',0,attached);const root=hero.position.clone();
    for(let i=0;i<2;i++){
      const x=new THREE.Vector3(1,0,0).transformDirection(rig.handMeshes[i].matrixWorld),barAxis=grips[1].clone().sub(grips[0]).normalize();
      assert(Math.abs(x.dot(barAxis))>.999,'the actual finger row follows the real bar axis');
      assert(rig.wrists[i].getWorldPosition(new THREE.Vector3()).distanceTo(grips[i])<1e-6);
    }
    poseHero(hero,2,'fly',0,{phase:'reach',flightT:.9,duration:1,com,gripTargets:grips,grabReady:true,grabArmed:true,reachAlpha:.8,velocity:{x:6,y:-3}});
    for(const part of [...rig.handMeshes,...rig.handNails])assert.equal(part.morphTargetInfluences[0],0,'arming GRAB does not close the hand before contact');
    const incomingPose=structuredClone(hero.userData.motionState);
    poseHero(hero,2,'swing',0,{...attached,phase:'catch',catchAge:0,incomingPose,grabArmed:true});
    for(const part of [...rig.handMeshes,...rig.handNails])assert.equal(part.morphTargetInfluences[0],0,'the first contact frame carries the open incoming fingers');
    poseHero(hero,2.07,'swing',0,{...attached,phase:'catch',catchAge:.07,incomingPose,grabArmed:true});
    for(const part of [...rig.handMeshes,...rig.handNails])assert.equal(part.morphTargetInfluences[0],1,'skin and nails close together after the real catch');
    assert(hero.position.distanceTo(root)<1e-12);assert(getCOM(hero).distanceTo(com)<1e-5);
  }
});

test('world-space eye attention leaves bones alone, and the catch carries incoming hair motion',()=>{
  const hero=createHero('claire'),target=hero.userData.portraitTarget.getWorldPosition(new THREE.Vector3());
  poseHero(hero,1,'idle',0,{eyeTarget:target.clone().add(new THREE.Vector3(-1,0,3))});
  const left=hero.userData.eyes[0].rotation.y,com=getCOM(hero),head=hero.userData.skeleton.head.getWorldPosition(new THREE.Vector3());
  poseHero(hero,1,'idle',0,{eyeTarget:target.clone().add(new THREE.Vector3(1,0,3))});
  assert(hero.userData.eyes[0].rotation.y-left>.2,'the real iris assemblies turn toward a changed target');
  assert(getCOM(hero).distanceTo(com)<1e-12);assert(hero.userData.skeleton.head.getWorldPosition(new THREE.Vector3()).distanceTo(head)<1e-12);
  poseHero(hero,2,'fly',0,{phase:'rise',flightT:.5,duration:1,grabArmed:false,velocity:{x:7,y:3}});
  const incomingPose=structuredClone(hero.userData.motionState),hair=hero.userData.nativeHair.morphTargetInfluences[0];
  poseHero(hero,2,'swing',0,{phase:'catch',catchAge:0,incomingPose,grabArmed:true});
  assert(Math.abs(hero.userData.nativeHair.morphTargetInfluences[0]-hair)<1e-12,'hair does not snap from a flight preset to a hanging preset at contact');
  poseHero(hero,2.2,'swing',0,{phase:'catch',catchAge:.2,incomingPose,grabArmed:true,impact:.6});
  const regularCatch=hero.userData.nativeHair.morphTargetInfluences[0];
  poseHero(hero,2.2,'swing',0,{phase:'catch',catchAge:.2,incomingPose,grabArmed:true,impact:.6,encounter:{type:'monkey'},monkeyCharge:.8});
  assert.equal(hero.userData.motionState.phase,'monkey-charge');
  assert(Math.abs(hero.userData.nativeHair.morphTargetInfluences[0]-regularCatch)<1e-12,'renaming the same recent catch to monkey-charge cannot discard its incoming hair motion');
});

test('the actual shoe surface is outward-facing and closed at its toe and heel',()=>{
  const shoe=new THREE.Mesh(createShoeGeometry(),new THREE.MeshBasicMaterial());shoe.updateMatrixWorld(true);
  const cast=(origin,direction)=>new THREE.Raycaster(origin,direction).intersectObject(shoe,false)[0];
  const top=cast(new THREE.Vector3(0,.2,.04),new THREE.Vector3(0,-1,0));assert(top&&top.face.normal.y>0,'the exterior upper faces the light, not the hollow interior');
  const toe=cast(new THREE.Vector3(0,-.128,.4),new THREE.Vector3(0,0,-1));assert(toe&&toe.face.normal.z>0,'the toe is a real closed surface');
  const heel=cast(new THREE.Vector3(0,-.113,-.4),new THREE.Vector3(0,0,1));assert(heel&&heel.face.normal.z<0,'the heel is closed too');
});
