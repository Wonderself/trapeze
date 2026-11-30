import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia} from '../src/player.js';
import fixture from './fixtures/native-trouser-panels.json' with {type:'json'};

function longestEdge(mesh,posed=false){
  const p=mesh.geometry.attributes.position,index=mesh.geometry.index.array;
  const points=Array.from({length:p.count},(_,i)=>posed?mesh.getVertexPosition(i,new THREE.Vector3()):new THREE.Vector3().fromBufferAttribute(p,i));
  let longest=0;
  for(let face=0;face<index.length;face+=3)for(let side=0;side<3;side++)longest=Math.max(longest,points[index[face+side]].distanceTo(points[index[face+(side+1)%3]]));
  return longest;
}

test('native trouser crotches use the thigh scale below the hip, without a malformed bind panel',()=>{
  for(const character of['marc','claire']){
    const mesh=createHero(character).userData.wardrobe.parts[1],p=mesh.geometry.attributes.position,weights=mesh.geometry.attributes.skinWeight,ids=mesh.geometry.attributes.skinIndex;
    assert(longestEdge(mesh)<.115,'the source crotch cannot contain the old 37.8cm edge before any animation');
    let crotch=0;
    for(let i=0;i<p.count;i++){
      let pelvis=0;for(let k=0;k<4;k++)if(ids.array[i*4+k]===0)pelvis+=weights.array[i*4+k];
      if(pelvis>.8&&Math.abs(p.getX(i))<.06){crotch++;assert(p.getY(i)>.025,'pelvis-owned native crotch stays anatomically above the knee, rather than hanging to y=-.40');}
    }
    assert(crotch>20,'measure the real native front and rear crotch vertices');
  }
});

test('recorded TUCK, PIKE and STAR deform the real trousers without long triangular panels or proxy changes',()=>{
  for(const frame of fixture.frames)for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton;
    hero.rotation.set(0,frame.rootYaw,frame.rootRotation);hero.position.fromArray(frame.root);
    poseHero(hero,frame.t,'fly',0,{phase:'apex',com:frame.com,figurePose:frame.pose,
      figure:{type:frame.type,phase:'active',age:0,pitch:frame.pose.pitch,twist:frame.pose.twist}});
    if(character===frame.character){
      assert(new THREE.Quaternion(...hero.userData.motionRig.bodyWorldQuaternion).angleTo(new THREE.Quaternion(...frame.rig.bodyWorldQuaternion))<1e-7);
      for(let i=0;i<2;i++)assert(new THREE.Quaternion(...rig.hips[i].quaternion.toArray()).angleTo(new THREE.Quaternion(...frame.rig.hipQuaternions[i]))<1e-7,'reproduce the real filmed hip rotations');
    }
    const bottom=hero.userData.wardrobe.parts[1];
    assert(longestEdge(bottom,true)<.20,`${character} ${frame.type}: actual skinned native triangles stay local at the crotch`);
    const proxy=rig.matrixNodes.map(joint=>joint.matrixWorld.toArray()),com=getCOM(hero),inertia=getInertia(hero),palms=hero.userData.hands.map(hand=>hand.getWorldPosition(new THREE.Vector3()).toArray());
    hero.userData.wardrobe.refresh(frame.pose);
    assert.deepEqual(rig.matrixNodes.map(joint=>joint.matrixWorld.toArray()),proxy,'garment fitting never writes a real joint');
    assert(getCOM(hero).distanceTo(com)<1e-12);assert.equal(getInertia(hero),inertia);
    assert.deepEqual(hero.userData.hands.map(hand=>hand.getWorldPosition(new THREE.Vector3()).toArray()),palms);
    assert(getCOM(hero).distanceTo(new THREE.Vector3(frame.com.x,frame.com.y,frame.com.z))<1e-6);
  }
});
