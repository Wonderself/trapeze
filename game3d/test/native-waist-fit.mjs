import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia} from '../src/player.js';
import {readLegacyWardrobeSource} from '../../tools/legacy_wardrobe_source.mjs';
import {installLegacyWardrobeForAuthoring} from '../../tools/legacy_wardrobe_authoring.mjs';
const wardrobeData=readLegacyWardrobeSource();
import fixture from './fixtures/native-waist-transport.json' with {type:'json'};

const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

function createHistoricalHero(character){
  const key='__TRAPEZE_FULL_HUMAN_DISABLED__',present=Object.hasOwn(globalThis,key),previous=globalThis[key];
  const releaseLegacy=installLegacyWardrobeForAuthoring();
  globalThis[key]=true;
  try{return createHero(character);}
  finally{releaseLegacy();if(present)globalThis[key]=previous;else delete globalThis[key];}
}

test('the tailored tee preserves the actual body, original UV islands and a bounded local refinement',()=>{
  const {top,chest}=wardrobeData.characters.claire;
  assert.equal(hash(chest),fixture.unchangedNativeChestSHA256,'no native skin position, mask, triangle or weight is removed to conceal a garment crossing');
  assert.equal(hash(top.uv.slice(0,fixture.originalNativeVertexCount*2)),fixture.originalNativeUVSHA256,'all original native UV vertices retain their exact atlas coordinates');
  assert(top.positions.length/3<2100,'resample the lower garment locally within the mobile geometry budget');
  assert(top.index.length/3<3500,'avoid subdividing the entire tee to repair its lower section');
});

// These films and rays belong to the historical tee. The authored sport
// casting's distinct high waist is guarded by authored-waist-ownership.json
// in rig-spatial.mjs, against its own actual surfaces.
test('the historical filmed TUCK, LAYOUT and STAR keep real waist skin behind their transported tee',()=>{
  for(const frame of fixture.frames){
    const hero=createHistoricalHero('claire'),rig=hero.userData.skeleton;
    assert.equal(!!hero.userData.wardrobe.authoredSource,false,'retain the exact historical garment witness');
    hero.rotation.set(0,frame.rootYaw,frame.rootRotation);hero.position.fromArray(frame.root);
    poseHero(hero,frame.t,'fly',0,{phase:'apex',com:frame.com,figurePose:frame.pose,
      figure:{type:frame.type,phase:'active',age:0,pitch:frame.pose.pitch,twist:frame.pose.twist}});
    assert(new THREE.Quaternion(...hero.userData.motionRig.bodyWorldQuaternion).angleTo(new THREE.Quaternion(...frame.rig.bodyWorldQuaternion))<1e-7);
    const proxy=rig.matrixNodes.map(joint=>joint.matrixWorld.toArray()),com=getCOM(hero),inertia=getInertia(hero);
    hero.userData.wardrobe.refresh(frame.pose);
    assert.deepEqual(rig.matrixNodes.map(joint=>joint.matrixWorld.toArray()),proxy);assert(getCOM(hero).distanceTo(com)<1e-12);assert.equal(getInertia(hero),inertia);
    const camera=new THREE.PerspectiveCamera(frame.camera.fov,390/844,.1,1000);
    camera.position.fromArray(frame.camera.position);camera.quaternion.fromArray(frame.camera.quaternion);camera.updateMatrixWorld(true);
    const ray=new THREE.Raycaster(),top=hero.userData.wardrobe.parts[0],skin=hero.userData.wardrobe.parts[2];
    for(const {x,y,oldSkinLeadMM}of frame.pixels){
      assert(oldSkinLeadMM>4,'the fixture covers real recorded fabric penetrations');
      ray.setFromCamera(new THREE.Vector2(x/195-1,1-y/422),camera);
      const clothHit=ray.intersectObject(top)[0],skinHit=ray.intersectObject(skin)[0];
      assert(clothHit&&skinHit,`film ${frame.frame} ${x},${y}: measure the actual two surfaces`);
      assert(clothHit.distance+.001<skinHit.distance,`film ${frame.frame} ${x},${y}: retain at least 1mm along the source camera ray without deleting skin`);
    }
  }
});
