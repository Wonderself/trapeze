import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createFestivalLandmarks} from '../src/festival-landmarks.js';

const route={startX:0,endX:120};
test('three worlds have original distinct silhouettes with small shared colour geometry and no downloads',()=>{
 const kinds=new Set();
 for(const environmentId of['marina','airshow','regatta']){
  const parent=new THREE.Group(),details=createFestivalLandmarks({environmentId,route,parent});
  try{
   const report=details.inspect();kinds.add(report.kind);assert.equal(parent.children.length,1);assert.equal(report.resources.geometries,2);assert.equal(report.resources.materials,2);assert.equal(report.resources.meshes,12);
   assert(report.resources.uniqueTriangles<2300);assert(report.resources.attributeArrayBytes<250000);assert.equal(report.resources.networkAssets,0);assert.equal(report.resources.shadowCasters,0);
   const uniqueGeometry=new Set(),uniqueMaterials=new Set();details.group.traverse(object=>{if(object.isMesh){uniqueGeometry.add(object.geometry);uniqueMaterials.add(object.material);assert.equal(object.castShadow,false);assert(object.material.vertexColors);assert(!object.material.map);}});
   assert.equal(uniqueGeometry.size,2);assert.equal(uniqueMaterials.size,2);
   for(const station of report.stations){assert(station.z<=-14);assert.equal(station.baseY,-8.35);}
   assert.equal(report.stations.length,6);assert(report.stations[0].x<route.startX);assert(report.stations.at(-1).x<route.endX);
  }finally{details.dispose();}
 }
 assert.equal(kinds.size,3);
});
test('cloth motion is bounded, freezes in pause, becomes static with reduced motion and hides at Home',()=>{
 const details=createFestivalLandmarks({environmentId:'airshow',route});
 try{
  details.update(1,{wind:1});const first=details.inspect();details.update(2,{wind:-1});const second=details.inspect();
  assert.notDeepEqual(first.stations.map(s=>s.rotation),second.stations.map(s=>s.rotation));
  details.update(100,{mode:'paused',wind:3});assert.deepEqual(details.inspect().stations,second.stations);assert.equal(details.inspect().time,2);
  details.update(100,{reducedMotion:true});const reduced=details.inspect();for(const station of reduced.stations)assert.deepEqual(station.rotation,[0,0,0]);
  details.update(200,{mode:'menu'});assert.equal(details.inspect().visible,false);assert.equal(details.inspect().time,100);
  details.update(201,{mode:'playing'});assert.equal(details.inspect().visible,true);
  for(const child of details.group.children)assert(child.position.z<=-14);
 }finally{details.dispose();}
});
test('disposal owns exactly two shared geometries/materials and never disposes the parent scene',()=>{
 const parent=new THREE.Group(),other=new THREE.Group();parent.add(other);
 const details=createFestivalLandmarks({environmentId:'regatta',route,parent}),geometries=new Set(),materials=new Set();
 details.group.traverse(object=>{if(object.geometry)geometries.add(object.geometry);if(object.material)materials.add(object.material);});
 let geo=0,mat=0;for(const geometry of geometries)geometry.addEventListener('dispose',()=>geo++);for(const material of materials)material.addEventListener('dispose',()=>mat++);
 details.dispose();details.dispose();assert.equal(geo,2);assert.equal(mat,2);assert.deepEqual(parent.children,[other]);assert.equal(details.inspect().resources.meshes,0);
});
test('route identity and placement reject invented environments and unbounded coordinates',()=>{
 assert.throws(()=>createFestivalLandmarks({environmentId:'space',route}),/Unknown/);
 assert.throws(()=>createFestivalLandmarks({route:{startX:0,endX:Infinity}}),/Finite/);
 const details=createFestivalLandmarks({environmentId:'boardwalk',route});assert.equal(details.inspect().environmentId,'airshow');details.dispose();
});
