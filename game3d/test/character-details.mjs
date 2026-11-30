import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,COM_Y} from '../src/player.js';
import {poseCharacterDetails} from '../src/character-articulation.js';
import {updateNativeWardrobe} from '../src/native-wardrobe.js';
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

test('an ordinary spontaneous blink fully closes both real faces while attention remains active',()=>{
  for(const char of ['marc','claire']){
    const hero=createHero(char),peak=4.7-(char==='claire'?2.8:1.3)+.08;
    poseHero(hero,peak,'swing',0,{phase:'swing',bodySwingAngle:.25,bodySwingOmega:.2,catchAge:Infinity});
    assert(hero.userData.motionState.faceIntent.attention>0,'exercise the ordinary attentive pose, not a manually neutralized face');
    assert(hero.userData.motionState.eyeBlink>1-1e-12,'a completed ordinary blink must close fully rather than scale to an attentive squint');
    assert.equal(hero.userData.face.morphTargetInfluences[0],hero.userData.motionState.eyeBlink,'the actual native eyelid mesh receives the complete blink');
    poseHero(hero,peak+.10,'swing',0,{phase:'swing',bodySwingAngle:.25,bodySwingOmega:.2,catchAge:Infinity});
    assert.equal(hero.userData.motionState.eyeBlink,0,'the same native sequence reopens after its short blink');
  }
});

test('a periodic blink cannot close the eyes on release or contact; relief follows absorption',()=>{
  for(const char of ['marc','claire']){
    const hero=createHero(char),rig=hero.userData.skeleton;hero.rotation.y=Math.PI/2;
    const bar={x:2,y:4,z:0},com={x:2,y:4-BODY_REST_LENGTH*rig.size,z:0};
    const grips=[new THREE.Vector3(2,4,.34*rig.size),new THREE.Vector3(2,4,-.34*rig.size)];
    hero.position.set(com.x,com.y-COM_Y,0);
    const t=4.7-(char==='claire'?2.8:1.3)+.08;
    poseHero(hero,t,'fly',0,{com,gripTargets:grips,phase:'launch',flightT:0,duration:1.95,attitudeAngle:0,velocity:{x:6,y:3}});
    assert.equal(hero.userData.motionState.eyeBlink,0,'the stronger spontaneous blink remains suppressed on the actual release frame');
    poseHero(hero,t,'fly',0,{com,gripTargets:grips,flightT:1.9,duration:1.95,reachAlpha:1,attitudeAngle:0,velocity:{x:6,y:-3}});
    assert.equal(hero.userData.motionState.eyeBlink,0,'eyes remain open while the real pose reaches for its receiver');
    const incomingPose=structuredClone(hero.userData.motionState);
    poseHero(hero,t,'swing',0,{com,gripTargets:grips,phase:'catch',catchAge:0,incomingPose,bodySwingAngle:0,attitudeAngle:0});
    assert.equal(hero.userData.motionState.eyeBlink,0,'an unrelated global blink cycle cannot obscure the critical contact');
    poseHero(hero,t,'swing',0,{com,gripTargets:grips,phase:'catch',catchAge:.24,incomingPose,bodySwingAngle:0,attitudeAngle:0});
    assert(hero.userData.motionState.eyeBlink>.3,'the person can blink after the shoulder has absorbed contact');
  }
});

test('render-only intentions leave every proxy joint, palm, mass centre and inertia unchanged',()=>{
  for(const char of ['marc','claire']){
    const hero=createHero(char),rig=hero.userData.skeleton;hero.rotation.y=Math.PI/2;
    const com=new THREE.Vector3(2,1.5,0),bar=new THREE.Vector3(2,1.5+BODY_REST_LENGTH*rig.size,0);
    const grips=[bar.clone().add(new THREE.Vector3(0,0,.34*rig.size)),bar.clone().add(new THREE.Vector3(0,0,-.34*rig.size))];
    hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,1,'swing',0,{com,gripTargets:grips,bodySwingAngle:0,attitudeAngle:0,catchAge:1});
    const nodes=[rig.body,rig.pelvis,rig.torso,rig.head,...rig.shoulders,...rig.elbows,...rig.wrists,...rig.hips,...rig.knees,...rig.ankles];
    const matrices=nodes.map(n=>n.matrixWorld.toArray()),center=getCOM(hero),inertia=getInertia(hero),root=hero.position.clone();
    const pose={...hero.userData.motionState,clavicleLift:[.018,-.018],shoulderRoll:[.16,-.16],forearmPronation:[.5,-.5],
      faceIntent:{attention:1,effort:1,relief:0,surprise:0}};
    const adapter=hero.userData.renderRig;
    assert(adapter&&adapter.clavicles.length===2&&adapter.twists.length===2,'the native actor must connect the render-only shoulder/forearm adapter');
    const renderBefore=[...adapter.clavicles,...adapter.twists].map(n=>n.matrixWorld.toArray());
    poseCharacterDetails(hero,3,'swing',pose,{catchAge:1},grips);
    if(hero.userData.wardrobe)updateNativeWardrobe(hero.userData.wardrobe,pose);
    hero.updateMatrixWorld(true);
    assert.notDeepEqual([...adapter.clavicles,...adapter.twists].map(n=>n.matrixWorld.toArray()),renderBefore,'the richer render joints must actually articulate');
    assert(Math.abs(adapter.clavicles[0].rotation.z+adapter.clavicles[1].rotation.z)<1e-12,'mirrored shoulder actions must not acquire the same clavicle rotation');
    assert.deepEqual(nodes.map(n=>n.matrixWorld.toArray()),matrices);
    assert(getCOM(hero).distanceTo(center)<1e-12);assert.equal(getInertia(hero),inertia);assert(hero.position.equals(root));
    assert(rig.wrists.every((w,i)=>w.getWorldPosition(new THREE.Vector3()).distanceTo(grips[i])<1e-6));
  }
});

test('native facial correctives show exertion and relief from the carried intention',()=>{
  for(const char of ['marc','claire']){
    const hero=createHero(char),face=hero.userData.face,indices=face.geometry.userData.intentMorphs;
    assert(Number.isInteger(indices?.effort)&&Number.isInteger(indices?.relief),'the native face must expose real intention correctives');
    poseHero(hero,1,'swing',0,{bodySwingAngle:.2,bodySwingOmega:1.4,charging:true,chargeProgress:1,setEffort:.8,anticipation:.4,catchAge:Infinity});
    assert(face.morphTargetInfluences[indices.effort]>.8,'real muscular loading must reach the face corrective');
    const source=structuredClone(hero.userData.motionState);
    poseHero(hero,1,'fly',0,{flightT:0,duration:2.3,releasePose:source,attitudeAngle:.2});
    assert.equal(face.morphTargetInfluences[indices.effort],source.faceIntent.effort,'release cannot reset an acquired expression');
    poseHero(hero,1.3,'swing',0,{phase:'catch',catchAge:.35,incomingPose:source,bodySwingAngle:.2,attitudeAngle:.2});
    assert(face.morphTargetInfluences[indices.relief]>.7,'relief is earned after a real receiving phase');
    const point=new THREE.Vector3(),before=[],after=[];
    for(let i=0;i<face.geometry.attributes.position.count;i+=19)before.push(face.getVertexPosition(i,point).toArray());
    const pose={...hero.userData.motionState,faceIntent:{attention:1,effort:1,relief:0,surprise:0}};
    poseCharacterDetails(hero,1.3,'swing',pose,{catchAge:.35},null);
    for(let i=0;i<face.geometry.attributes.position.count;i+=19)after.push(face.getVertexPosition(i,point).toArray());
    assert(before.some((p,i)=>p.some((v,k)=>Math.abs(v-after[i][k])>1e-5)),'an intention counter alone is not a facial deformation');
  }
});
