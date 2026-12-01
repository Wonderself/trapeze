import assert from 'node:assert/strict';
// Deterministic CPU derivation of sparse runtime deltas from a saved .blend.
// Normal transport preserves the original clipped-head/UV-seam normal field.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {captureSculptFactoryBases} from './bright_human_factory_bases.mjs';
import {factorSculptDeltasV2} from './bright_human_sculpt_codec.mjs';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createPointMatcher} from '../game3d/src/skin-seam.js';
import {validateAuthoredEyeScale} from '../game3d/src/render-optics-contract.js';

const args=process.argv.slice(2),input=args[0];
const option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const output=option('--output'),reportPath=option('--report');
if(!input||!output)throw Error('Usage: node tools/bright_human_compile.mjs RAW.json --output=PATCH.json [--report=REPORT.json]');
const sculptSchema=Number(option('--sculpt-schema')||1);
if(![1,2].includes(sculptSchema))throw Error('Explicit sculpt schema 1 or 2 required');
const raw=JSON.parse(fs.readFileSync(input,'utf8'));
if(raw.schema!==1||raw.kind!=='bright-human-blender-export')throw Error('Unknown source export');
const quantize=value=>Math.round(value*1e7)/1e7;
const sparse=(base,edited)=>{
  if(base.length!==edited.length)throw Error('Attribute length changed');
  const result=[];
  for(let offset=0;offset<base.length;offset+=3){
    const delta=[0,1,2].map(axis=>quantize(edited[offset+axis]-base[offset+axis]));
    if(delta.some(value=>value!==0))result.push(offset/3,...delta);
  }
  return result;
};
const apply=(base,delta)=>{
  const result=new Float32Array(base);
  for(let i=0;i<delta.length;i+=4)for(let axis=0;axis<3;axis++)result[delta[i]*3+axis]+=delta[i+axis+1];
  return result;
};
// Preserve exact consumed Float32 targets for the explicit source normal
// policy. Decimal 1e-7 quantization can otherwise leave a one-ULP static jump.
const exactNormalSparse=(base,target)=>{
 const result=[];for(let offset=0;offset<base.length;offset+=3){
  const delta=[0,1,2].map(axis=>Math.fround(target[offset+axis])-Math.fround(base[offset+axis]));
  if(delta.some(value=>value!==0))result.push(offset/3,...delta);
 }
 const consumed=apply(base,result);
 if(consumed.some((value,index)=>value!==Math.fround(target[index])))throw Error('Normal target is not exactly additive in Float32');
 return result;
};
function normalNeighborhoods(index,groups,count){
 const adjacent=Array.from({length:count},(_,i)=>new Set([i]));
 for(let offset=0;offset<index.length;offset+=3){const triangle=index.slice(offset,offset+3);for(const vertex of triangle)for(const other of triangle)adjacent[vertex].add(other);}
 const result=new Map();for(const ids of groups.values()){
  const union=new Set();for(const id of ids)for(const neighbor of adjacent[id])union.add(neighbor);
  for(const id of ids)result.set(id,[...union]);
 }
 return result;
}
function normalField(position,index,normalGroups){
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));geometry.setIndex(index);geometry.computeVertexNormals();
  const normal=geometry.attributes.normal;
  for(const ids of normalGroups.values())if(ids.length>1){
    const average=new THREE.Vector3();for(const id of ids)average.add(new THREE.Vector3().fromBufferAttribute(normal,id));average.normalize();
    for(const id of ids)normal.setXYZ(id,average.x,average.y,average.z);
  }
  const result=Array.from(normal.array);geometry.dispose();return result;
}
function transportedNormals(referencePosition,editedPosition,referenceNormal,index,normalGroups,protectedVertices){
  const before=normalField(referencePosition,index,normalGroups),after=normalField(editedPosition,index,normalGroups);
  const result=new Float32Array(referenceNormal),a=new THREE.Vector3(),b=new THREE.Vector3(),n=new THREE.Vector3(),q=new THREE.Quaternion();
  for(let vertex=0;vertex<result.length/3;vertex++){
    if(protectedVertices.has(vertex))continue;
    a.fromArray(before,vertex*3);b.fromArray(after,vertex*3);
    if(a.distanceToSquared(b)<1e-18)continue;
    n.fromArray(referenceNormal,vertex*3).applyQuaternion(q.setFromUnitVectors(a,b)).normalize();n.toArray(result,vertex*3);
  }
  return result;
}
const parts={},report={schema:1,source:raw.source,parts:{},invariants:{topology:true,cornerUV:true,weights:true,objectTransforms:true,physicalProxy:'not exported or writable'}};
for(const [part,edited]of Object.entries(raw.parts)){
  const reference=raw.baseline.parts[part],delta=sparse(reference.position,edited.position);
  const basisTransport=edited.morphNormalPolicy==='basis-transport';
  if(basisTransport&&part!=='head')throw Error('Basis morph-normal transport is explicitly head-only');
  const patch={vertexCount:reference.vertexCount,baseGeometrySHA256:reference.baseGeometrySHA256,
    indexSHA256:reference.indexSHA256,uvSHA256:reference.uvSHA256,morphTargetsRelative:reference.morphTargetsRelative,
    positionDelta:delta,normalDelta:[],morphPositionDelta:[],morphNormalDelta:[]};
  if(part==='head'&&edited.renderOptics){
    const eyeScale=validateAuthoredEyeScale(edited.renderOptics.eyeScale);
    patch.renderOptics={eyeScale};
  }
  const groups=new Map();for(let index=0;index<reference.vertexCount;index++){
    const key=reference.position.slice(index*3,index*3+3).map(value=>Math.round(value*1e6)).join(',');
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(index);
  }
  const protectedVertices=new Set();
  if(part==='head'||part==='chest'){
    const head=raw.baseline.parts.head,cutY=Math.min(...head.position.filter((_,i)=>i%3===1)),seam=[];
    for(let offset=0;offset<head.position.length;offset+=3)if(Math.abs(head.position[offset+1]-cutY)<1e-6){
      seam.push(part==='head'?head.position.slice(offset,offset+3):[head.position[offset]*.62,1.23+head.position[offset+1]*.62,head.position[offset+2]*.62]);
    }
    for(let vertex=0;vertex<reference.vertexCount;vertex++){
      const point=reference.position.slice(vertex*3,vertex*3+3);
      if(seam.some(boundary=>boundary.reduce((sum,value,axis)=>sum+(point[axis]-value)**2,0)<4e-12))protectedVertices.add(vertex);
    }
  }
  if(delta.length){
    const editedPositions=apply(reference.position,delta);
    let normals=transportedNormals(reference.position,editedPositions,reference.normal,reference.index,groups,protectedVertices);
    if(part==='chest'){
      // geometryFor creates its raw normal field before the head/body adapter.
      // Seed only its differing reference values before adding sculpt deltas;
      // this remains correct when a sculpt moves a point out of correspondence.
      const rawGroups=new Map();for(let vertex=0;vertex<reference.vertexCount;vertex++){
        const key=reference.position.slice(vertex*3,vertex*3+3).map(value=>Math.round(value*1e5)).join(',');
        if(!rawGroups.has(key))rawGroups.set(key,[]);rawGroups.get(key).push(vertex);
      }
      const rawNormals=normalField(reference.position,reference.index,rawGroups),normalReference=[];
      for(let vertex=0;vertex<reference.vertexCount;vertex++)if([0,1,2].some(axis=>rawNormals[vertex*3+axis]!==reference.normal[vertex*3+axis])){
        normalReference.push(vertex,...reference.normal.slice(vertex*3,vertex*3+3));
      }
      patch.normalReference=normalReference;
      // Match the runtime's FINAL neck-normal coupling, rather than pretending
      // an independently recomputed body normal may override the actual head.
      const head=raw.baseline.parts.head,headPatch=parts.head;
      const headPosition=apply(head.position,headPatch?.positionDelta||[]),headNormal=apply(head.normal,headPatch?.normalDelta||[]);
      const transform=new THREE.Matrix4().fromArray(head.displayMatrix),normalTransform=new THREE.Matrix3().getNormalMatrix(transform);
      const entries=[],point=new THREE.Vector3(),normal=new THREE.Vector3();
      for(let vertex=0;vertex<head.vertexCount;vertex++){
        point.fromArray(headPosition,vertex*3).applyMatrix4(transform);if(point.y>1.13)continue;
        normal.fromArray(headNormal,vertex*3).applyMatrix3(normalTransform).normalize();
        entries.push({point:point.clone(),normal:normal.clone()});
      }
      const matchHead=createPointMatcher(entries);
      let coupled=0;
      for(let vertex=0;vertex<reference.vertexCount;vertex++){
        point.fromArray(editedPositions,vertex*3);
        const match=matchHead(point);
        if(match){match.normal.toArray(normals,vertex*3);coupled++;}
      }
      patch.finalHeadNormalCoupling={matchedVertices:coupled,policy:'skin-seam neighbor-cell 3D matcher and actual head normal transform'};
    }
    patch.normalDelta=sparse(reference.normal,normals);
  }
  const editedBasis=apply(reference.position,delta),consumedBasisNormal=apply(reference.normal,patch.normalDelta);
  const neighborhoods=basisTransport?normalNeighborhoods(reference.index,groups,reference.vertexCount):null;
  const morphNormalReport=[];
  if(basisTransport){patch.morphNormalPolicy='basis-transport';patch.morphNormalEncoding='exact-float32-difference';}
  for(let index=0;index<reference.morphPosition.length;index++){
    const name=reference.morphNames[index],morphDelta=sparse(reference.morphPosition[index],edited.morphPosition[index]);
    if(morphDelta.length)patch.morphPositionDelta.push({index,name,delta:morphDelta});
    if(basisTransport&&reference.morphNormal[index]){
      const targetPosition=apply(reference.morphPosition[index],morphDelta);
      const targetNormal=transportedNormals(reference.position,targetPosition,reference.normal,reference.index,groups,protectedVertices);
      let stationary=0;for(let vertex=0;vertex<reference.vertexCount;vertex++){
        if(neighborhoods.get(vertex).every(id=>[0,1,2].every(axis=>targetPosition[id*3+axis]===editedBasis[id*3+axis]))){
          targetNormal.set(consumedBasisNormal.slice(vertex*3,vertex*3+3),vertex*3);stationary++;
        }
      }
      const delta=exactNormalSparse(reference.morphNormal[index],targetNormal);
      if(delta.length)patch.morphNormalDelta.push({index,name,delta});
      morphNormalReport.push({index,name,stationaryOneRingVertices:stationary,changedNormals:delta.length/4});
    }else if(morphDelta.length){
      if(reference.morphNormal[index])patch.morphNormalDelta.push({index,name,delta:sparse(reference.morphNormal[index],
        transportedNormals(reference.morphPosition[index],apply(reference.morphPosition[index],morphDelta),reference.morphNormal[index],reference.index,groups,protectedVertices))});
    }
  }
  if(reference.landmarks&&edited.landmarks){
    const landmarks={};for(const [name,point]of Object.entries(edited.landmarks)){
      if(!reference.landmarks[name]||point.some((value,axis)=>Math.abs(value-reference.landmarks[name][axis])>1e-7))landmarks[name]=point.map(quantize);
    }
    if(Object.keys(landmarks).length)patch.landmarks=landmarks;
  }
  const changed=delta.length||patch.morphPositionDelta.length||patch.morphNormalDelta.some(value=>value.delta.length)||patch.landmarks||(patch.renderOptics?.eyeScale??1)!==1;
  if(changed)parts[part]=patch;
  let maximum=0;for(let i=0;i<delta.length;i+=4)maximum=Math.max(maximum,Math.hypot(...delta.slice(i+1,i+4)));
  report.parts[part]={changed:!!changed,vertices:reference.vertexCount,movedVertices:delta.length/4,maxBasisDisplacement:maximum,
    changedNormals:patch.normalDelta.length/4,morphs:patch.morphPositionDelta.map(value=>({index:value.index,name:value.name,movedVertices:value.delta.length/4})),
    protectedSeamVertices:protectedVertices.size,normalReferenceVertices:(patch.normalReference||[]).length/4,
    finalHeadNormalCoupledVertices:patch.finalHeadNormalCoupling?.matchedVertices||0,
    morphAuthoring:edited.morphAuthoring||null,morphNormalPolicy:edited.morphNormalPolicy||'reference-morph-transport',morphNormalReport};
}
let patch={schema:1,kind:'bright-human-sculpt-deltas',quantization:1e-7,
  normalPolicy:'source-derived differential rotation of area-weighted UV-welded normals; protected seam preserved',
  source:raw.source,characters:Object.keys(parts).length?{[raw.character]:parts}:{}};
if(sculptSchema===2){
 const originalText=JSON.stringify(patch),bases=captureSculptFactoryBases(patch),encoded=factorSculptDeltasV2(patch,bases,'basis');
 patch=JSON.parse(encoded.text);report.codec={schema:2,encoding:patch.morphDeltaEncoding,originalV1SHA256:createHash('sha256').update(originalText+'\n').digest('hex'),statistics:encoded.stats};
}
for(const filename of [output,reportPath].filter(Boolean))fs.mkdirSync(path.dirname(path.resolve(filename)),{recursive:true});
fs.writeFileSync(output,JSON.stringify(patch)+'\n');
if(reportPath)fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({output,bytes:fs.statSync(output).size,parts:report.parts}));
