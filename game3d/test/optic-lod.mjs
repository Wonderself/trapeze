// Optical geometry/cache invariants on the actual playable actors. No renderer,
// browser or fake claim of GPU disposal/residency. Native images remain required.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis,prepareOpticalLOD,updateOpticalLOD,suspendOpticalLOD,disposeOpticalLOD,inspectOpticalLOD} from '../src/player.js';
import {preparePosedNormals} from '../src/posed-garment-normals.js';

const HEIGHT=1266;
const opticalMeshes=h=>h.userData.eyes.flatMap(g=>[g.parent.children.find(o=>o.isMesh),...g.children.filter(o=>o.isMesh)]);
const allMeshes=h=>{const out=[];h.traverse(o=>{if(o.isMesh)out.push(o);});return out;};
const hashArray=a=>createHash('sha256').update(Buffer.from(a.buffer,a.byteOffset,a.byteLength)).digest('hex');
function geometrySignature(g){return{attributes:Object.fromEntries(Object.entries(g.attributes).map(([name,a])=>[name,{count:a.count,itemSize:a.itemSize,type:a.array.constructor.name,hash:hashArray(a.array)}])),index:g.index?hashArray(g.index.array):null,morphs:Object.fromEntries(Object.entries(g.morphAttributes).map(([name,list])=>[name,list.map(a=>hashArray(a.array))]))};}
function diameterCamera(h,diameter){const group=h.userData.eyes[0].parent;group.updateWorldMatrix(true,false);const top=HEIGHT*.025*group.matrixWorld.getMaxScaleOnAxis()/diameter,c=new THREE.OrthographicCamera(-top,top,top,-top,.01,1000);c.position.set(0,0,20);c.lookAt(0,0,0);c.updateMatrixWorld(true);return c;}
function prepared(h){h.updateMatrixWorld(true);return preparePosedNormals(h.userData.wardrobe);}
function invariant(h){h.updateMatrixWorld(true);const skip=new Set(opticalMeshes(h)),nodes=[],meshes=[];h.traverse(o=>{nodes.push({id:o.id,parent:o.parent?.id,position:o.position.toArray(),quaternion:o.quaternion.toArray(),scale:o.scale.toArray(),world:o.matrixWorld.toArray(),morphs:o.morphTargetInfluences?[...o.morphTargetInfluences]:null});if(o.isMesh&&!skip.has(o))meshes.push({id:o.id,geometry:geometrySignature(o.geometry)});});return{nodes,meshes,palms:h.userData.hands.map(o=>o.getWorldPosition(new THREE.Vector3()).toArray()),physical:h.userData.skeleton.matrixNodes.map(o=>o.matrixWorld.toArray()),com:getCOM(h).toArray(),inertias:[getInertia(h),getInertiaAboutAxis(h,[0,1,0]),getInertiaAboutAxis(h,[0,0,1])]};}
function bodySurface(h){const mesh=h.userData.wardrobe.parts.find(m=>m.name==='Native chest'),p=mesh.geometry.attributes.position,out=new Float64Array(p.count*3),v=new THREE.Vector3();for(let i=0;i<p.count;i++)mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld).toArray(out,i*3);return hashArray(out);}

test('two real actors prewarm three optical levels once without swapping meshes, materials or HIGH buffers',async()=>{
 for(const character of ['marc','claire']){
  const h=createHero(character),meshes=opticalMeshes(h),high=meshes.map(o=>o.geometry),signatures=high.map(geometrySignature),materials=meshes.map(o=>o.material),before=invariant(h);assert.equal(meshes.length,8);assert.equal(new Set(meshes).size,8);assert.deepEqual(inspectOpticalLOD(h).cacheLevels,['high']);let yields=0;
  await prepareOpticalLOD(h,{yieldControl:async()=>{yields++;}});await prepareOpticalLOD(h,{yieldControl:async()=>{yields++;}});
  assert.equal(yields,2,'each missing level should yield once, never rebuild on another preparation');assert.deepEqual(inspectOpticalLOD(h).generations,{high:1,medium:1,low:1});assert.equal(inspectOpticalLOD(h).disposalRequests,0);assert.deepEqual(opticalMeshes(h),meshes);assert.deepEqual(meshes.map(o=>o.geometry),high);assert.deepEqual(meshes.map(o=>geometrySignature(o.geometry)),signatures);assert.deepEqual(meshes.map(o=>o.material),materials);assert.deepEqual(invariant(h),before);disposeOpticalLOD(h);
 }
});

test('camera-driven hysteresis reuses HIGH and requests disposal once per switched or suspended optical mesh',async()=>{
 for(const character of ['marc','claire']){
  const h=createHero(character);await prepareOpticalLOD(h);const meshes=opticalMeshes(h),high=meshes.map(o=>o.geometry),highHash=high.map(geometrySignature),observed=new Set();let events=0;
  const watch=()=>{for(const o of meshes)if(!observed.has(o.geometry)){observed.add(o.geometry);o.geometry.addEventListener('dispose',()=>{events++;});}};watch();
  for(const [diameter,expected]of [[2,'low'],[3.5,'low'],[4.5,'medium'],[11,'medium'],[12.5,'high'],[10.5,'high'],[9.5,'medium'],[3.5,'medium'],[2.5,'low']]){
   const old=inspectOpticalLOD(h).level,count=events;updateOpticalLOD(h,diameterCamera(h,diameter),HEIGHT);watch();assert.equal(inspectOpticalLOD(h).level,expected);assert.equal(events-count,old===expected?0:8,'requests are CPU dispose events, not proof of nativeGL deletion');assert.deepEqual(inspectOpticalLOD(h).generations,{high:1,medium:1,low:1});
  }
  const count=events;suspendOpticalLOD(h);suspendOpticalLOD(h);assert.equal(events-count,8,'repeat suspension cannot double-dispose an inactive upload');assert.equal(inspectOpticalLOD(h).suspended,true);assert.equal(inspectOpticalLOD(h).activeAttributeBytes,0);
  updateOpticalLOD(h,diameterCamera(h,20),HEIGHT);assert.deepEqual(meshes.map(o=>o.geometry),high);assert.deepEqual(high.map(geometrySignature),highHash);assert.equal(inspectOpticalLOD(h).suspended,false);assert.equal(inspectOpticalLOD(h).cacheLevels.length,3);
  disposeOpticalLOD(h);const disposed=events;assert.equal(inspectOpticalLOD(h),null);disposeOpticalLOD(h);assert.equal(events,disposed,'teardown is idempotent');
 }
});

test('LOD changes neither source body and posed normals nor physical frames and real palms in eight actual poses',async()=>{
 for(const character of ['marc','claire']){
  const h=createHero(character);assert(h.userData.wardrobe.authoredSource,'FULL actor required');await prepareOpticalLOD(h);const meshes=allMeshes(h),materials=meshes.map(o=>o.material);
  for(const [state,type]of [['idle',null],...['tuck','layout','twist','pike','star','corkscrew'].map(type=>['fly',type]),['swing',null]]){
   const context=state==='fly'?{phase:'apex',com:new THREE.Vector3(2,3,0),flightT:.5,duration:2.3,figure:{type,phase:'active',age:.4,fold:.8,pitch:.5,twist:.9}}:{phase:state==='idle'?'idle':'catch',catchAge:.35};poseHero(h,1,state,0,context);prepared(h);const before=invariant(h),surface=bodySurface(h);
   for(const diameter of [2,8,20]){updateOpticalLOD(h,diameterCamera(h,diameter),HEIGHT);assert.equal(prepared(h).updates,0,'optical geometry must not dirty accepted garment normal inputs');assert.deepEqual(invariant(h),before,character+'/'+(type||state));assert.equal(bodySurface(h),surface,'actual getVertexPosition body surface must stay exact');assert.deepEqual(allMeshes(h),meshes);assert.deepEqual(meshes.map(o=>o.material),materials);}
  }
  disposeOpticalLOD(h);
 }
});

test('actual perspective close views, invalid/near cameras and explicit photo HIGH override distant automatic detail',()=>{
 for(const character of ['marc','claire']){
  const h=createHero(character),high=opticalMeshes(h).map(o=>o.geometry),group=h.userData.eyes[0].parent,focus=group.getWorldPosition(new THREE.Vector3()),camera=new THREE.PerspectiveCamera(45,390/844,.01,1000);
  // Distant means a sub-three-pixel actual globe, including authored eyeScale.
  // A fixed25-unit camera was only distant enough for the former smaller eyes.
  h.updateMatrixWorld(true);const scale=Math.max(...h.userData.eyes.map(g=>g.parent.matrixWorld.getMaxScaleOnAxis()));
  const distantDepth=HEIGHT*Math.abs(camera.projectionMatrix.elements[5])*.025*scale/2;
  camera.position.copy(focus).add(new THREE.Vector3(0,0,Math.max(25,distantDepth*1.1)));camera.lookAt(focus);camera.updateMatrixWorld(true);updateOpticalLOD(h,camera,HEIGHT);assert(inspectOpticalLOD(h).effectiveGlobeDiameterPx<3,'actual authored globes are distant before requesting LOW');assert.equal(inspectOpticalLOD(h).level,'low');
  const before=invariant(h);updateOpticalLOD(h,camera,HEIGHT,{forceHigh:true,reason:'photo-capture'});assert.equal(inspectOpticalLOD(h).level,'high');assert.equal(inspectOpticalLOD(h).forcedHigh,true);assert.equal(inspectOpticalLOD(h).policyContext,'photo-capture');assert.deepEqual(opticalMeshes(h).map(o=>o.geometry),high);assert.deepEqual(invariant(h),before);
  updateOpticalLOD(h,camera,HEIGHT);assert.equal(inspectOpticalLOD(h).level,'low','normal camera policy resumes after forced inspection');camera.near=.1;camera.position.copy(focus).add(new THREE.Vector3(0,0,.105));camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);updateOpticalLOD(h,camera,HEIGHT);assert.equal(inspectOpticalLOD(h).level,'high');assert.equal(inspectOpticalLOD(h).projectionReason,'near-plane-high');updateOpticalLOD(h,diameterCamera(h,2),0);assert.equal(inspectOpticalLOD(h).level,'high');assert.equal(inspectOpticalLOD(h).projectionReason,'invalid-viewport-high');disposeOpticalLOD(h);
 }
});
