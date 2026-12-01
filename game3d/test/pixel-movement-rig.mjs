import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createHero as createHistoricalHero} from '../src/player.js';
import {createPixelMovementRig} from '../src/pixel-movement-rig.js';
import {createHero as createPixelHero} from '../src/pixel-player.js';
import {poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../src/player-motion-rig.js';
import {COM_Y} from '../src/player-metadata.js';
import {BODY_REST_LENGTH} from '../src/flight.js';

const joints=hero=>{const r=hero.userData.skeleton;return[r.body,r.pelvis,r.torso,r.head,...r.shoulders,...r.elbows,...r.wrists,...r.hips,...r.knees,...r.ankles];};
function samePhysical(oldHero,pixel,label){
 const old=joints(oldHero),current=joints(pixel);assert.equal(current.length,old.length);
 for(let i=0;i<old.length;i++)assert.deepEqual(current[i].matrixWorld.elements,old[i].matrixWorld.elements,label+': '+old[i].name);
 assert.deepEqual(getCOM(pixel).toArray(),getCOM(oldHero).toArray(),label+': COM');
 assert.equal(getInertia(pixel),getInertia(oldHero),label+': planar inertia');
 for(const axis of [[1,0,0],[0,1,0],[0,0,1],[.2,.7,.3]])assert.equal(getInertiaAboutAxis(pixel,axis),getInertiaAboutAxis(oldHero,axis),label+': axis inertia');
 assert.deepEqual(pixel.userData.motionRig,oldHero.userData.motionRig,label+': actual physical diagnostics');
}

for(const character of ['marc','claire']){
 test(character+': new geometry-free proxy preserves every physical joint, COM and inertia in supported, free and catch motion',()=>{
  const oldHero=createHistoricalHero(character),pixel=createPixelMovementRig(character);poseHero(pixel,0,'idle',0);
  for(const hero of [oldHero,pixel]){hero.rotation.y=Math.PI/2;hero.position.set(4,2,-3);}
  const size=pixel.userData.skeleton.size,bar=new THREE.Vector3(4,4,-3),grips=[bar.clone().add(new THREE.Vector3(0,0,.34*size)),bar.clone().add(new THREE.Vector3(0,0,-.34*size))];
  for(const theta of [-.6,.2,.55])for(const anticipation of [0,.5,1])for(const age of [Infinity,0,.08,.18,.3,.49]){
   const com=bar.clone().add(new THREE.Vector3(BODY_REST_LENGTH*size*Math.sin(theta),-BODY_REST_LENGTH*size*Math.cos(theta),0));
   const context={com,gripTargets:grips,bodySwingAngle:theta,bodySwingOmega:1.4,attitudeAngle:theta,anticipation,catchAge:age,incomingVelocity:{x:7,y:-5}};
   for(const hero of [oldHero,pixel]){hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));poseHero(hero,.4,'swing',0,context);}
   samePhysical(oldHero,pixel,'supported '+theta+'/'+anticipation+'/'+age);
   for(let i=0;i<2;i++)assert(pixel.userData.hands[i].getWorldPosition(new THREE.Vector3()).distanceTo(grips[i])<1e-6,'real palm must remain at the bar');
  }
  const releasePose=structuredClone(oldHero.userData.motionState);
  for(let frame=0;frame<=48;frame++){
   const age=frame/24,com=new THREE.Vector3(4+6*age,4+8*age-4.905*age*age,-3);
   const context={phase:age<1?'rise':'reach',com,flightT:age,duration:2.3,releasePose,velocity:{x:6,y:8-9.81*age},attitudeAngle:.2+age*.3,attitudeOmega:.3,reachAlpha:Math.max(0,(age-1.5)*2)};
   for(const hero of [oldHero,pixel]){hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));poseHero(hero,age,'fly',0,context);}
   samePhysical(oldHero,pixel,'flight frame '+frame);
  }
 });
 test(character+': presentation callbacks cannot be required for grips or mass',()=>{
  const hero=createPixelMovementRig(character);let limbs=0,details=0,after=0;
  hero.userData.poseLimbAppearance=()=>limbs++;hero.userData.poseAppearance=()=>details++;hero.userData.afterPoseAppearance=()=>after++;
  poseHero(hero,0,'idle',0);assert.equal(limbs,2);assert.equal(details,1);assert.equal(after,1);
  assert(hero.userData.hands.every((hand,i)=>hand===hero.userData.skeleton.wrists[i]));
  assert(hero.userData.skeleton.handMeshes.every((palm,i)=>palm.parent===hero.userData.hands[i]));
  assert(Number.isFinite(getInertia(hero)));assert(getCOM(hero).toArray().every(Number.isFinite));
 });
 test(character+': real skinned pixel art, palm rotations and animated bounds preserve all six figures physically',()=>{
  const rendered=createPixelHero(character),logical=createPixelMovementRig(character);poseHero(logical,0,'idle',0);
  for(const hero of [rendered,logical]){hero.rotation.y=Math.PI/2;hero.position.set(7,3,-2);}
  for(const type of ['tuck','layout','twist','pike','star','cork'])for(const age of [.12,.4,.8]){
   const com=new THREE.Vector3(7+6*age,3+8*age-4.905*age*age,-2);
   const context={phase:'rise',com,flightT:age,duration:2.3,velocity:{x:6,y:8-9.81*age},reachAlpha:0,
    figure:{type,phase:'active',age,fold:type==='tuck'?1:0,pitch:age*7,twist:['twist','star','cork'].includes(type)?age*6:0,rates:{pitch:7,twist:6}}};
   for(const hero of [rendered,logical]){hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));poseHero(hero,age,'fly',0,context);}
   samePhysical(logical,rendered,type+'/'+age);
   assert.equal(rendered.userData.pixelMesh.isSkinnedMesh,true);
   assert.equal(rendered.userData.pixelRenderBoundsSpace,'world');assert(!rendered.userData.renderBounds.isEmpty());
   assert.equal(rendered.userData.motionState.handRotations.length,2);
  }
 });
}
