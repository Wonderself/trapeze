import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as THREE from 'three';
import {createLegacyFaceGeometry} from '../src/face-geometry.js';
import {createHero} from '../src/player.js';
import {ACTIVE_HEAD_PROFILE} from '../src/original-head-geometry.js';
import originalHeads from '../src/data/original-cartoon-head.json' with {type:'json'};
import {geometricTopology} from '../../tools/bright_human_geometry_metrics.mjs';

function boundary(geometry,cut){
 const p=geometry.attributes.position,vertices=[],representatives=[],weld=new Map(),mapping=[];
 for(let i=0;i<p.count;i++){
  const v=[p.getX(i),p.getY(i),p.getZ(i)],key=v.map(n=>Math.round(n*1e6)).join(',');
  if(!weld.has(key)){weld.set(key,vertices.length);vertices.push(v);representatives.push(i);}mapping.push(weld.get(key));
 }
 const edges=new Map();
 for(let i=0;i<geometry.index.count;i+=3){
  const t=Array.from(geometry.index.array.slice(i,i+3),n=>mapping[n]);
  for(let side=0;side<3;side++){
   const a=t[side],b=t[(side+1)%3];if(a===b)continue;
   const key=[a,b].sort((a,b)=>a-b).join(','),edge=edges.get(key)||{a,b,count:0};edge.count++;edges.set(key,edge);
  }
 }
 const border=[...edges.values()].filter(e=>e.count===1&&[e.a,e.b].every(i=>Math.abs(vertices[i][1]-cut)<2e-6));
 const neighbours=new Map();for(const e of border)for(const[a,b]of[[e.a,e.b],[e.b,e.a]]){if(!neighbours.has(a))neighbours.set(a,new Set());neighbours.get(a).add(b);}
 let components=0;const visited=new Set();
 for(const id of neighbours.keys())if(!visited.has(id)){components++;const pending=[id];while(pending.length){const next=pending.pop();if(visited.has(next))continue;visited.add(next);pending.push(...neighbours.get(next));}}
 const orient=(a,b,c)=>(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);let crossings=0;
 for(let i=0;i<border.length;i++)for(let j=i+1;j<border.length;j++){
  const a=border[i],b=border[j];if([a.a,a.b].some(id=>id===b.a||id===b.b))continue;
  const u=orient(vertices[a.a],vertices[a.b],vertices[b.a])*orient(vertices[a.a],vertices[a.b],vertices[b.b]);
  const v=orient(vertices[b.a],vertices[b.b],vertices[a.a])*orient(vertices[b.a],vertices[b.b],vertices[a.b]);
  if(u< -1e-16&&v< -1e-16)crossings++;
 }
 return{border,neighbours,components,crossings,vertices,representatives};
}

test('the historical low cylindrical head cut retains its actual crossing witness',()=>{
 const previous=globalThis.__TRAPEZE_SCULPT_DISABLED__;globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
 let geometry;
 try{geometry=createLegacyFaceGeometry({cut:-.34,tailorNeck:true});assert.equal(boundary(geometry,-.34).crossings,6);}
 finally{geometry?.dispose();if(previous===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previous;}
});
for(const character of['marc','claire'])test(`${character}: the historical native cervical boundary is one simple closed contour`,()=>{
 const geometry=createLegacyFaceGeometry({female:character==='claire'});
 try{
  assert.deepEqual(geometry.userData.neckProfile,{cut:-.235,tailorNeck:false});
  const result=boundary(geometry,-.235);assert(result.border.length>30);assert.equal(result.components,1);
  assert([...result.neighbours.values()].every(neighbours=>neighbours.size===2),'no cut branches or open ends');
  assert.equal(result.crossings,0,'an exact but crossed render border is not a valid cervical connection');
 }finally{geometry.dispose();}
});

for(const character of['marc','claire'])test(`${character}: the actual authored face has two eye apertures and a source-exact cervical contour closing the real body`,()=>{
 assert(['legacy-native-head-v1','authored-cartoon-head-v1'].includes(ACTIVE_HEAD_PROFILE.kind));
 if(ACTIVE_HEAD_PROFILE.kind!=='authored-cartoon-head-v1')return;
 assert.equal(ACTIVE_HEAD_PROFILE.diagnosticOnly,false);assert.equal(originalHeads.sourceStatus,'SAVED_EDITABLE_MASTER');
 const hero=createHero(character),geometry=hero.userData.face.geometry,source=originalHeads.actors[character].face,record=originalHeads.sources[character];
 try{
  assert.equal(geometry.userData.authoredHead?.kind,'authored-cartoon-head-v1');assert.equal(geometry.userData.authoredHead.geometryMode,'authored-final');assert.equal(geometry.userData.authoredHead.sourceSHA256,record.blendSHA256);
  const repository=fileURLToPath(new URL('../../',import.meta.url));
  assert(!path.isAbsolute(record.blend)&&record.blend.startsWith('art/')&&!record.blend.split('/').includes('..'),'The source is a portable actual editable master');
  assert.equal(createHash('sha256').update(fs.readFileSync(path.join(repository,record.blend))).digest('hex'),record.blendSHA256,'The consumed face names the real current saved master');
  assert.equal(source.normalPolicy,'editable-native-normal-fields-v1');
  for(const [attribute,key]of[['position','positions'],['normal','normals'],['uv','uvs']])assert.deepEqual(geometry.attributes[attribute].array,new Float32Array(source[key]),'Actual authored '+attribute+' must equal the exported native source fields');
  assert.deepEqual(Array.from(geometry.index.array),source.indices);assert.deepEqual(geometry.groups,source.groups);
  const topology=geometricTopology(Array.from(geometry.attributes.position.array),Array.from(geometry.index.array));
  assert.equal(topology.nonManifoldEdges,0);assert.equal(topology.boundaries.length,3,'Exactly two eye apertures and one cervical opening belong to this versioned authored topology');
  for(const loop of topology.boundaries)assert.deepEqual(loop.degreeRange,[2,2],'Every actual authored aperture is a simple contour');
  const cut=-.235,neck=topology.boundaries.filter(loop=>loop.bounds[1].every(y=>Math.abs(y-cut)<2e-6)),eyes=topology.boundaries.filter(loop=>loop.center[1]>cut+.05);
  assert.equal(neck.length,1);assert.equal(eyes.length,2);assert(eyes[0].center[0]*eyes[1].center[0]<0,'The two actual eye apertures lie on opposite face sides');
  const result=boundary(geometry,cut);assert(result.border.length>30);assert.equal(result.components,1);assert.equal(result.crossings,0);assert([...result.neighbours.values()].every(neighbours=>neighbours.size===2));
  const chest=hero.userData.wardrobe.parts.find(mesh=>mesh.name==='Native chest');assert(chest,'The actual authored full body supplies the cervical counterpart');
  const body=chest.geometry,transform=new THREE.Matrix4().makeTranslation(0,1.23,0).scale(new THREE.Vector3(.62,.62,.62)),normalTransform=new THREE.Matrix3().getNormalMatrix(transform),mapping=new Map();
  const bodyPoint=new THREE.Vector3(),headNormal=new THREE.Vector3(),bodyNormal=new THREE.Vector3();
  assert.equal(geometry.morphAttributes.position.length,4);assert.equal(geometry.morphAttributes.normal.length,4);
  for(const id of result.neighbours.keys()){
   const vertex=result.representatives[id],point=new THREE.Vector3(...result.vertices[id]).applyMatrix4(transform);let closest=-1,distance=Infinity;
   for(let i=0;i<body.attributes.position.count;i++){const d=point.distanceToSquared(bodyPoint.fromBufferAttribute(body.attributes.position,i));if(d<distance){distance=d;closest=i;}}
   assert(distance<4e-12,'Every actual active cervical boundary point closes the body within2um');mapping.set(id,closest);
   headNormal.fromBufferAttribute(geometry.attributes.normal,vertex).applyMatrix3(normalTransform).normalize();bodyNormal.fromBufferAttribute(body.attributes.normal,closest);
   assert(headNormal.distanceTo(bodyNormal)<2e-7,'Actual current head/body cervical normals retain the unchanged strict coupling');
   for(let key=0;key<4;key++)for(let axis=0;axis<3;axis++){
    assert.equal(geometry.morphAttributes.position[key].array[vertex*3+axis],geometry.attributes.position.array[vertex*3+axis],'Acting cannot move the actual cervical cut');
    assert.equal(geometry.morphAttributes.normal[key].array[vertex*3+axis],geometry.attributes.normal.array[vertex*3+axis],'Acting cannot change the exact cervical Basis normal');
   }
  }
  const key=id=>[body.attributes.position.getX(id),body.attributes.position.getY(id),body.attributes.position.getZ(id)].join(','),edge=(a,b)=>[a,b].sort().join('|'),edges=new Set();
  for(let offset=0;offset<body.index.count;offset+=3){const tri=Array.from(body.index.array.slice(offset,offset+3));for(let side=0;side<3;side++)edges.add(edge(key(tri[side]),key(tri[(side+1)%3])));}
  for(const {a,b}of result.border)assert(edges.has(edge(key(mapping.get(a)),key(mapping.get(b)))),'Every active cut edge has a genuine closing edge on the actual body');
 }finally{hero.traverse(object=>{if(object.isMesh)object.geometry.dispose();});}
});
