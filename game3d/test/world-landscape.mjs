// Structural gates for the actual three authored builders. Art fixtures are
// deliberately not frozen before native composition/identity review.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createWorld} from '../src/world.js';
import {createCourse} from '../src/course.js';
import {createShowProgramme} from '../src/show-programme.js';
import {environmentGeometrySnapshot,assertDistinctEnvironmentGeometry,collectEnvironmentResources} from '../../tools/environment_audit.mjs';

const ids=['marina','airshow','regatta'],bars=createCourse(),segs=Array.from({length:4},(_,i)=>({x0:i?bars[i*24].x:-16,x1:bars[Math.min(95,(i+1)*24-1)].x+14}));
const courseBefore=JSON.stringify(bars),programme=createShowProgramme({storage:null});

test('three real biomes have distinct triangle geometry, not renamed/recoloured coastal clones',async()=>{
 const records={};
 for(const id of ids){
  const scene=new THREE.Scene(),world=createWorld(scene,segs,{environmentId:id});await world.ready;
  const state=world.inspectEnvironment(),pack=world.group.children[0];
  assert.equal(state.activeId,id);assert.equal(world.group.children.length,1);assert.equal(pack.userData.environmentId,id);
  // The common ocean cannot be the evidence of a different landscape.
  records[id]=environmentGeometrySnapshot(pack,{excludeObjects:[world.water]});
  assert.equal(state.pack.surfaceY,-8.35,'presentation changed the physical impact plane');
  const resources=collectEnvironmentResources(pack);
  for(const geometry of resources.geometries){
   for(const attribute of Object.values(geometry.attributes))for(const value of attribute.array)assert(Number.isFinite(value),'actual authored attribute contains NaN/Infinity');
   // Collapsed tip triangles have no rendered area and can legitimately have
   // zero normals. Require usable normals on each actually rendered face.
   const n=geometry.getAttribute('normal'),p=geometry.getAttribute('position'),index=geometry.index,a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
   if(n)for(let offset=0;offset<(index?.count||p.count);offset+=3){const indices=[0,1,2].map(j=>index?index.getX(offset+j):offset+j);a.fromBufferAttribute(p,indices[0]);b.fromBufferAttribute(p,indices[1]).sub(a);c.fromBufferAttribute(p,indices[2]).sub(a);if(b.cross(c).lengthSq()<1e-16)continue;for(const i of indices){const length=Math.hypot(n.getX(i),n.getY(i),n.getZ(i));assert(length>.90&&length<1.10,'a non-degenerate rendered face has unusable normals');}}
  }
  const {geometryShapes,...evidence}=records[id];console.log(JSON.stringify({environment:id,actualGeometry:evidence,textureDecode:'Node has no DOM: no image decoding/GPU residency claim',artReview:'PENDING native silhouette/composition/human judgment'}));
  world.dispose();assert.equal(scene.children.length,0);
 }
 assertDistinctEnvironmentGeometry(records);assert.equal(JSON.stringify(bars),courseBefore,'a scenery builder changed course mechanics');
});

test('nine real programmes reuse only their biome, preserve the lane, and update finite pooled objects',async()=>{
 for(const id of ids){
  const scene=new THREE.Scene(),world=createWorld(scene,segs,{environmentId:id});await world.ready;
  const pack=world.group.children[0],owned=collectEnvironmentResources(pack),first=world.inspectEnvironment().preparedCount;
  pack.updateWorldMatrix(true,true);
  // Actual transformed vertices vs mechanical z=0 lane; original dock is below it.
  const vertex=new THREE.Vector3();pack.traverse(object=>{if(!object.isMesh||object===world.water||object.isInstancedMesh)return;const p=object.geometry.attributes.position;for(let i=0;i<p.count;i++){vertex.fromBufferAttribute(p,i).applyMatrix4(object.matrixWorld);if(Math.abs(vertex.z)<3)assert(vertex.y<-2,'landscape enters the athlete/receiving-bar lane');}});
  for(let variant=0;variant<3;variant++){
   const selected=programme.start({id,variant});world.setProgramme(selected);assert.equal(await world.prepareEnvironment(selected.environment,{programme:selected}),true);
   const inspection=world.inspectEnvironment();assert.equal(inspection.activeId,id);assert.equal(inspection.pack.variant,variant);assert.equal(inspection.pack.route.startIndex,selected.startIndex);assert.equal(inspection.pack.route.endIndex,selected.endIndex);assert.equal(world.group.children[0],pack);assert.equal(inspection.preparedCount,first,'variant rebuilt another hidden landscape');
   const before=world.lifeState().birds;
   for(let frame=0;frame<=120;frame++)world.update(variant*3+frame/60,{mode:'playing',phase:'swing',active:selected.startIndex,hero:{x:bars[selected.startIndex].x,y:3,z:0},bars,wind:.2,releaseCount:0,catchAt:-1e6});
   const after=world.lifeState().birds;assert(after.every(p=>[p.x,p.y,p.z].every(Number.isFinite)));assert.notDeepEqual(after,before,'authored flock never moves');
   const current=collectEnvironmentResources(pack);for(const key of ['geometries','materials','textures'])assert.deepEqual(current[key],owned[key],`update/variant appended ${key} instead of reusing its finite pool`);
  }
  assert.equal(world.inspectEnvironment().activePacks,1);assert.equal(scene.children.length,1);world.dispose();
 }
 assert.equal(JSON.stringify(bars),courseBefore);
});
