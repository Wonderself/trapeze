import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {coastalLandform,coastalLandformHeight,createWorldLandscape} from '../src/world-landscape.js';

const segments=[[-16,129.46266450],[129.46266450,268.52834877],[268.52834877,415.20999518],[415.20999518,580.87769853]].map(([x0,x1])=>({x0,x1}));

test('sculpted shores are deterministic, upward-facing and share their anchor-height sampling',()=>{
  const settings={x:-250,z:-185,width:100,depth:48,height:11,seed:412};
  const a=coastalLandform(settings),b=coastalLandform(settings),p=a.attributes.position,n=a.attributes.normal;
  assert.deepEqual(p.array,b.attributes.position.array);assert.deepEqual(a.index.array,b.index.array);
  for(let i=0;i<p.count;i++){
    const v=new THREE.Vector3().fromBufferAttribute(p,i),normal=new THREE.Vector3().fromBufferAttribute(n,i);
    assert(v.toArray().every(Number.isFinite));assert(Math.abs(normal.length()-1)<1e-5);
    assert(normal.y>0,'terrain has an inverted face');
    assert(Math.abs(v.y-coastalLandformHeight(settings,v.x,v.z))<2e-5,'landmark/tree anchor drifts from its terrain');
  }
  a.dispose();b.dispose();
});

test('96-bar landscape covers the final coast, stays clear of flight and has bounded pooled geometry',()=>{
  const parent=new THREE.Group(),landscape=createWorldLandscape(parent,segments,{palmMaterial:new THREE.MeshStandardMaterial()});
  assert.equal(landscape.stats.zones,4);assert.equal(landscape.stats.palms,12);
  assert(landscape.stats.meshes<=30);assert(landscape.stats.triangles<=36000,'decoration exceeded its explicit geometry envelope');
  assert.equal(landscape.stats.networkTextures,0);
  const before=[];landscape.group.traverse(o=>{if(o.isMesh){before.push(o.geometry.uuid);assert(o.frustumCulled);const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)assert(p.getZ(i)<-20,'scenery entered the acrobat/water-fall lane');}});
  const finalPark=landscape.group.getObjectByName('coastal-park-3');assert(finalPark);
  assert(new THREE.Box3().setFromObject(finalPark).max.x>566,'last receiving bars have no shore detail');
  // A placement check for the portrait camera's actual front-quarter bearing,
  // not a substitute for the full-frame native screenshot review.
  const camera=new THREE.PerspectiveCamera(50,390/844,.1,1200),yaw=THREE.MathUtils.degToRad(52);
  for(const [index,feature]of landscape.stats.landmarks.entries()){
    const focus=segments[index+1].x0;
    camera.position.set(focus+Math.sin(yaw)*6.6,3.06,Math.cos(yaw)*6.6);camera.lookAt(focus,2,0);camera.updateMatrixWorld();
    const screen=new THREE.Vector3().fromArray(feature.position).project(camera);
    assert(Math.abs(screen.x)<.8&&Math.abs(screen.y)<.9,`${feature.kind} lies outside its intended ordinary-play vista`);
  }
  for(let i=0;i<240;i++)landscape.update(i/60,{hero:{x:i/239*566}});
  const after=[];landscape.group.traverse(o=>{if(o.isMesh)after.push(o.geometry.uuid);});assert.deepEqual(after,before);
  assert.equal(landscape.state().vista,3);
  assert.equal(landscape.group.getObjectByName('coastal-park-0').visible,false,'distant small details were never culled');
  assert.equal(landscape.group.getObjectByName('coastal-vista-0').visible,true,'LOD removed a real headland silhouette');
  landscape.group.traverse(o=>{if(o.isMesh)o.geometry.dispose();});
});
