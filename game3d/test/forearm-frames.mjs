import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../src/player.js';
import {prepareAnatomicalArmFrames} from '../src/native-wardrobe.js';
import nativeContours from './fixtures/native-forearm-contours.json' with {type:'json'};
import nativeAuthorPoses from './fixtures/native-forearm-poses.json' with {type:'json'};
import childSourceBind from './fixtures/child-forearm-bind.json' with {type:'json'};
import {assertChildSourceBind} from './helpers/child-source-contract.mjs';
import {frozenNativePoseContext} from './helpers/frozen-native-pose.mjs';
import {createForearmContours,measureForearmContours,typedSkinGeometryHash} from './helpers/forearm-contours.mjs';

const physical=hero=>{const r=hero.userData.skeleton;return{matrices:[r.body,r.pelvis,r.torso,r.head,...r.shoulders,...r.elbows,...r.wrists,...r.hips,...r.knees,...r.ankles].map(n=>n.matrixWorld.toArray()),com:getCOM(hero).toArray(),inertia:[getInertia(hero),getInertiaAboutAxis(hero,[0,1,0]),getInertiaAboutAxis(hero,[0,0,1])]};};
function assertCurrentPalette(hero){
 const w=hero.userData.wardrobe,skin=w.parts[2],contract=nativeContours.renderPalette;
 assert.deepEqual(Object.keys(nativeContours.actors).sort(),['claire','marc'],'both actual actors must retain their own native witnesses');
 assert(w.authoredSource,'this regression requires the actual FULL authored skin, not a fallback');
 assert.equal(w.renderRigVersion,contract.version);assert.equal(w.bones.length,21);assert.equal(skin.skeleton.boneInverses.length,21);
 assert.deepEqual(w.bones,contract.sourceBoneNames);assert.deepEqual(skin.skeleton.bones.map(bone=>bone.name),contract.renderedBoneNames);
 for(const side of[0,1]){
  const twist=w.armFrames.find(frame=>frame.handTwist===hero.userData.skeleton.handMeshes[side]),proximal=twist?.proximal;
  assert(proximal,'palette21 has a separate proximal forearm render station');
  assert.equal(skin.skeleton.bones[19+side],proximal.helper);
  assert.equal(proximal.source,hero.userData.skeleton.elbows[side]);
  assert(!hero.userData.skeleton.matrixNodes.includes(proximal.helper),'the additional palette station is never a physical link');
 }
}
const create=()=>{const h=createHero('marc');assertCurrentPalette(h);h.rotation.y=Math.PI/2;poseHero(h,1,'fly',0,{phase:'apex',flightT:.8,duration:2.325,velocity:{x:5,y:2},reachAlpha:0});return h;};
function forearmSamples(hero,side=1){const mesh=hero.userData.wardrobe.parts[2],g=mesh.geometry,indices=[],bones=side?[7,8,18,20]:[4,5,17,19];for(let i=0;i<g.attributes.position.count;i++){let own=0;for(let k=0;k<4;k++)if(bones.includes(g.attributes.skinIndex.getComponent(i,k)))own+=g.attributes.skinWeight.getComponent(i,k);if(own>.9)indices.push(i);}assert(indices.length>80,'sample actual forearm vertices at every palette21 roll station');return{mesh,indices};}
const points=({mesh,indices})=>indices.map(i=>mesh.getVertexPosition(i,new THREE.Vector3()));
const maxMotion=(a,b)=>Math.max(...a.map((p,i)=>p.distanceTo(b[i])));

test('anatomical wrist reference is current-pose, reusable and render-only',()=>{
 const h=create(),w=h.userData.wardrobe,pose=h.userData.lastMotion,before=physical(h),refs=prepareAnatomicalArmFrames(w,pose),values=refs.map(q=>q.toArray());
 assert.equal(refs,prepareAnatomicalArmFrames(w,pose),'the reference pair is cached, not allocated for every update');assert.deepEqual(refs.map(q=>q.toArray()),values);assert.deepEqual(physical(h),before);
});

test('old revolution counters cannot affect a fixed real native forearm mesh',()=>{
 const h=create(),w=h.userData.wardrobe,samples=forearmSamples(h),before=points(samples),proxy=physical(h);
 for(const f of w.armFrames)f.roll=(f.side?1:-1)*Math.PI*2*19;
 w.refresh(h.userData.lastMotion);h.updateMatrixWorld(true);
 assert(maxMotion(before,points(samples))<1e-10,'same pose must not inherit a half-turn from an old full-turn counter');assert.deepEqual(physical(h),proxy);
 for(const f of w.armFrames.filter(f=>f.handTwist)){assert(Math.abs(f.roll)<=Math.PI+1e-12);assert(Math.abs(f.appliedRoll)<=Math.PI+1e-12);}
});

test('external render-hand probes cross pi continuously and return exactly without moving the proxy',()=>{
 const h=create(),w=h.userData.wardrobe,side=1,hand=h.userData.skeleton.handMeshes[side],frame=w.armFrames.find(f=>f.handTwist===hand),samples=forearmSamples(h,side),proxy=physical(h);
 prepareAnatomicalArmFrames(w,h.userData.lastMotion);
 const upper=frame.upper.helper.matrixWorld.toArray();
 const lower=frame.lower.helper.matrixWorld.clone(),base=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(lower)),parent=hand.parent.getWorldQuaternion(new THREE.Quaternion()).invert(),axis=new THREE.Vector3(0,1,0);
 let zero,previous;
 for(const degrees of[0,170,179,181,190,181,179,170,0]){
  hand.quaternion.copy(parent).multiply(base).multiply(new THREE.Quaternion().setFromAxisAngle(axis,degrees*Math.PI/180));h.updateMatrixWorld(true);w.refresh(h.userData.lastMotion);h.updateMatrixWorld(true);
  const current=points(samples);if(degrees===0){if(zero)assert(maxMotion(zero,current)<1e-10);else zero=current;}
  if(previous&&Math.abs(degrees-previous.degrees)===2)assert(maxMotion(previous.points,current)<.0015,'a two-degree crossing cannot produce a branch jump');
  previous={degrees,points:current};assert.deepEqual(physical(h),proxy);
  assert(Math.max(...frame.upper.helper.matrixWorld.toArray().map((value,i)=>Math.abs(value-upper[i])))<1e-12,'palette21 hand pronation cannot rotate the humerus or its sleeve cap');
 }
 // This is a continuity/contact/proxy test. It deliberately makes no claim
 // about section area/volume under a forced, non-anatomical 180 degree wrist.
});

for(const [character,actor]of Object.entries(nativeContours.actors))test(`${character}: child forearms retain 95–105 percent of their independent source bind in original physical witness poses`,()=>{
 const V=()=>new THREE.Vector3(),matrixError=(actual,expected)=>Math.max(...actual.map((v,i)=>Math.abs(v-expected[i])));
  const initial=createHero(character),contours=createForearmContours(initial);
  assertCurrentPalette(initial);
  assert.equal(actor.provenance.renderRigVersion,21,'native references must belong to this explicit palette, not a relabelled historical19 capture');
  const recorded=nativeAuthorPoses.actors[character];
  assert.equal(recorded.sourceFramesSHA256,actor.provenance.nativeFramesSHA256,'the author poses come from this exact existing native archive');
  assert.equal(recorded.sourceBlendSHA256,actor.provenance.blendSHA256);
  assert.equal(recorded.cases.length,actor.cases.length);
  assert(initial.userData.wardrobe.authoredSource,'a FULL anatomical source is required');
  // These cases retain their old source/capture provenance. The NEW child
  // source supplies only its independent UNPOSED bind reference, never a posed golden.
  assertChildSourceBind(initial,childSourceBind);
  assert.deepEqual(contours.mesh.bindMatrix.toArray(),actor.bindMatrix);
  assert.equal(contours.loops.length,12);assert(contours.loops.every(loop=>loop.status==='MEASURED'),'six closed material sections per actual forearm');
  for(const fixture of actor.cases){
   const hero=createHero(character),rig=hero.userData.skeleton;
   hero.position.fromArray(fixture.rootPosition);hero.rotation.set(0,fixture.rootYaw,fixture.rootRoll);
   const authored=recorded.cases.find(row=>row.nativeFrame===fixture.nativeFrame);assert(authored,'every measured native case has its own recorded author pose');
   // Metrology of a fixed historical body, not a golden for evolving motion.
   // The original matrices/arms/palms/COM and 95–105% bounds remain untouched.
   poseHero(hero,fixture.time,fixture.state,fixture.spin,frozenNativePoseContext(fixture,authored));
   for(const key of['thighs','knees','ankles','hipAbduction','hipTurnout'])assert.deepEqual(hero.userData.lastMotion[key],authored.pose[key],'replay the final recorded '+key+' instead of resampling its old event time');
   const mesh=hero.userData.wardrobe.parts[2],native=fixture.nativePhysicalReference;
   assert(matrixError(mesh.matrixWorld.toArray(),native.meshWorld)<1e-6,'the frozen authored pose reproduces its actual native body, without resampling old event times or sparse helper history');
   for(const [index,expected]of Object.entries(native.worldMatrices))assert(matrixError(mesh.skeleton.bones[index].matrixWorld.toArray(),expected)<1e-6,'recorded physical matrix is an independent pose reference');
   for(const [index,reference]of Object.entries(native.armAxesAndOrigins)){
    const node=Number(index)===3?rig.shoulders[0]:Number(index)===4?rig.elbows[0]:Number(index)===6?rig.shoulders[1]:rig.elbows[1];
    assert(node.getWorldPosition(V()).distanceTo(new THREE.Vector3(...reference.origin))<1e-6);
    assert(new THREE.Vector3(0,1,0).transformDirection(node.matrixWorld).distanceTo(new THREE.Vector3(...reference.longitudinal).normalize())<1e-6);
   }
   for(const [index,point]of Object.entries(native.palms))assert(hero.userData.hands[Number(index)===5?0:1].getWorldPosition(V()).distanceTo(new THREE.Vector3(...point))<1e-6);
   assert(getCOM(hero).distanceTo(new THREE.Vector3(...native.com))<1e-6);
   const current={...contours,mesh},proxy=physical(hero),rows=measureForearmContours(hero,current);
   assert.deepEqual(physical(hero),proxy,'metrology never changes physical links, palms, COM or inertia');
   for(const row of rows){
    const radius=row.ratioToBind.radialRMS,areaRadius=Math.sqrt(row.ratioToBind.vectorArea);
    assert(radius>.95&&radius<1.05,`${character} native frame${fixture.nativeFrame}, side${row.side}, station${row.fraction}: radial ratio${radius}`);
    assert(areaRadius>.95&&areaRadius<1.05,`${character} native frame${fixture.nativeFrame}, side${row.side}, station${row.fraction}: area-equivalent radius${areaRadius}`);
   }
  }
 // Area-equivalent radius uses sqrt(area/bindArea), the same 95–105 percent
 // radius criterion. Neither this nor material-loop RMS is a closed volume.
});
