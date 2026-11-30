// Full native geometry + conserved head targets from ONE saved artistic source.
import fs from 'node:fs';
import {readNativeWardrobeBind} from './legacy_wardrobe_source.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {serializeFullHumanFloat32} from './bright_human_float32_text.mjs';
import {validateRenderPalette,validateInitialRenderBind} from './bright_human_render_contract.mjs';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {geometricBoundary,geometricTopology,assertCompleteNativeBody} from './bright_human_geometry_metrics.mjs';
import {createPointMatcher} from '../game3d/src/skin-seam.js';
const args=process.argv.slice(2),[rawPath,headPatchPath]=args,option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const output=option('--output'),reportPath=option('--report');
if(!rawPath||!headPatchPath||!output)throw Error('Usage: node tools/bright_human_full_compile.mjs FULL-RAW.json HEAD-SCULPT.json --output=SPORT.json [--report=REPORT.json]');
const raw=JSON.parse(fs.readFileSync(rawPath,'utf8')),sculpt=JSON.parse(fs.readFileSync(headPatchPath,'utf8'));
assert.equal(raw.kind,'bright-human-full-blender-export');assert.equal(raw.source.blendSHA256,sculpt.source.blendSHA256,'Head and body must come from the SAME saved source');
const legacy=readNativeWardrobeBind();
const boneCount=validateRenderPalette(raw.bones,raw,legacy.bones);
if(boneCount===21){validateInitialRenderBind(raw.renderBind,boneCount);assert.equal(raw.forearmStationWitness?.kind,'authored-forearm-four-roll-stations','Saved four-station artist intent required');}
assert.deepEqual(raw.bindArms,legacy.characters[raw.character].bindArms,'Full authoring preserves the exact legacy bind frame values');
assert.deepEqual(raw.headBaseline.neckProfile,{cut:-.235,tailorNeck:false},'Explicit native cervical factory profile required');
const {sha256:witnessSHA256,...witness}=raw.headBaseline.factoryWitness||{};
assert.equal(witness.kind,'assembled-head-factory-witness','A saved factory witness is required, not a guessed export profile');
assert.equal(createHash('sha256').update(JSON.stringify(witness)).digest('hex'),witnessSHA256,'Saved factory witness hash');
assert.equal(witness.geometrySHA256,raw.headBaseline.baseGeometrySHA256);
assert.deepEqual(witness.neckProfile,raw.headBaseline.neckProfile);
const f32=array=>Array.from(new Float32Array(array)),apply=(base,delta=[])=>{
 const array=new Float32Array(base);for(let i=0;i<delta.length;i+=4)for(let axis=0;axis<3;axis++)array[delta[i]*3+axis]+=delta[i+axis+1];return array;
};
const actor={source:raw.source,bindArms:raw.bindArms,buttons:[],footwear:raw.footwear||'legacy',
 headBaselineSHA256:raw.headBaseline.baseGeometrySHA256,
 headReference:{vertexCount:raw.headBaseline.vertexCount,morphNames:raw.headBaseline.morphNames,morphTargetsRelative:raw.headBaseline.morphTargetsRelative,
  landmarks:raw.headBaseline.landmarks,neckProfile:raw.headBaseline.neckProfile,factoryWitness:raw.headBaseline.factoryWitness,
  minimumY:Math.min(...raw.headBaseline.position.filter((_,index)=>index%3===1))}},report={schema:1,status:'EXPORTED_NOT_ARTISTICALLY_APPROVED',source:raw.source,parts:{}};
if(raw.wristInterface)actor.wristInterface=raw.wristInterface;
if(raw.renderRigVersion!==undefined)actor.renderRigVersion=raw.renderRigVersion;
if(boneCount===21){actor.renderBind=raw.renderBind;actor.renderPaletteMigration=raw.renderPaletteMigration;assert(raw.forearmStationWitness,'A 21-entry source requires actual four-station artist authoring witness');actor.forearmStationWitness=raw.forearmStationWitness;}
for(const part of ['top','bottom','chest']){
 const geometry=raw.parts[part],count=geometry.positions.length/3;
 assert(Number.isInteger(count)&&count>0);assert.equal(geometry.normal.length,count*3);assert.equal(geometry.uv.length,count*2);
 assert.equal(geometry.skinIndex.length,count*4);assert.equal(geometry.skinWeight.length,count*4);
 assert(geometry.index.length%3===0&&geometry.index.every(value=>Number.isInteger(value)&&value>=0&&value<count));
 assert(geometry.skinIndex.every(value=>Number.isInteger(value)&&value>=0&&value<boneCount));
 for(const attr of ['positions','normal','uv','skinWeight'])assert(geometry[attr].every(Number.isFinite));
 const result={...geometry,positions:f32(geometry.positions),normal:f32(geometry.normal),uv:f32(geometry.uv),skinWeight:f32(geometry.skinWeight)};
 let minimumTriangleArea=Infinity;
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
 for(let offset=0;offset<result.index.length;offset+=3){
  a.fromArray(result.positions,result.index[offset]*3);b.fromArray(result.positions,result.index[offset+1]*3);c.fromArray(result.positions,result.index[offset+2]*3);
  const area=b.sub(a).cross(c.sub(a)).length()/2;minimumTriangleArea=Math.min(minimumTriangleArea,area);
  assert(area>1e-14,`Float32 source triangle must remain non-degenerate: ${part} face ${offset/3}, area ${area}`);
 }
 let maximumWeightError=0;for(let vertex=0;vertex<count;vertex++){
  const weights=result.skinWeight.slice(vertex*4,vertex*4+4);assert(weights.every(value=>value>=0));
  const sum=weights.reduce((a,b)=>a+b,0);assert(sum>0&&Math.abs(sum-1)<1e-5);maximumWeightError=Math.max(maximumWeightError,Math.abs(sum-1));
 }
 let matches=0;
 if(part==='chest'){
  const head=raw.headBaseline,patch=sculpt.characters?.[raw.character]?.head;
  const p=apply(head.position,patch?.positionDelta),n=apply(head.normal,patch?.normalDelta);
  const transform=new THREE.Matrix4().fromArray(head.displayMatrix),normalTransform=new THREE.Matrix3().getNormalMatrix(transform),entries=[];
  for(let vertex=0;vertex<head.vertexCount;vertex++){
   const point=new THREE.Vector3().fromArray(p,vertex*3).applyMatrix4(transform);if(point.y>1.13)continue;
   const normal=new THREE.Vector3().fromArray(n,vertex*3).applyMatrix3(normalTransform).normalize();
   entries.push({point,normal});
  }
  const matchHead=createPointMatcher(entries);
  for(let vertex=0;vertex<count;vertex++){
   const point=new THREE.Vector3().fromArray(result.positions,vertex*3),match=matchHead(point);
   if(match){for(let axis=0;axis<3;axis++)result.normal[vertex*3+axis]=Math.fround(match.normal.getComponent(axis));matches++;}
  }
  // The V1 head keeps its clipped boundary topology. A complete native body
  // may change elsewhere, but must actually close every point AND edge of
  // this boundary; merely reporting zero normal matches is never a pass.
  const actualHeadBoundary=geometricBoundary(Array.from(p),head.index),boundary=actualHeadBoundary.vertices,mapping=new Map();let maxDistance=0;
  for(const vertex of boundary){
   const hp=new THREE.Vector3().fromArray(p,vertex*3).applyMatrix4(transform);let closest=-1,distance=Infinity;
   for(let bodyVertex=0;bodyVertex<count;bodyVertex++){
    const value=hp.distanceToSquared(new THREE.Vector3().fromArray(result.positions,bodyVertex*3));
    if(value<distance){distance=value;closest=bodyVertex;}
   }
   assert(distance<4e-12,'Full native body must close each protected head-boundary point');mapping.set(vertex,closest);maxDistance=Math.max(maxDistance,Math.sqrt(distance));
  }
  const bodyPoint=vertex=>result.positions.slice(vertex*3,vertex*3+3).join(','),edge=(a,b)=>[a,b].sort().join('|'),bodyEdges=new Set(),requiredEdges=new Set();
  for(let offset=0;offset<result.index.length;offset+=3){const tri=result.index.slice(offset,offset+3);for(let side=0;side<3;side++)bodyEdges.add(edge(bodyPoint(tri[side]),bodyPoint(tri[(side+1)%3])));}
  for(const [a,b]of actualHeadBoundary.edges)requiredEdges.add(edge(bodyPoint(mapping.get(a)),bodyPoint(mapping.get(b))));
  assert(boundary.length>0&&requiredEdges.size>0,'A real cervical boundary is required');
  for(const value of requiredEdges)assert(bodyEdges.has(value),'Full native body must contain each edge closing the protected head boundary');
  result.headSeam={policy:'preserved V1 head boundary points and geometric edges; explicit migration required for neck retopology',
   geometricBoundaryVertices:boundary.length,geometricBoundaryEdges:requiredEdges.size,maximumDistance:maxDistance,tolerance:2e-6};
  result.topology=geometricTopology(result.positions,result.index);assertCompleteNativeBody(result.topology);
 }
 result.finalHeadNormalCoupling={matchedVertices:matches,policy:part==='chest'?'actual sculpted head bind-space correspondence':'not applicable'};
 actor[part]=result;
 report.parts[part]={...raw.report[part],vertices:count,triangles:geometry.index.length/3,minimumTriangleArea,maximumWeightError,headNormalMatches:matches};
}
if(boneCount===21)for(const bone of [19,20])assert(actor.chest.skinIndex.some((value,index)=>value===bone&&actor.chest.skinWeight[index]>0),'Source must actually use new proximal render station '+bone);
const pack={schema:1,kind:'authored-full-human-geometry',normalPolicy:'skin-seam-neighbor-cells-2e-6-v2',bones:raw.bones,characters:{[raw.character]:actor}};
for(const filename of [output,reportPath].filter(Boolean))fs.mkdirSync(path.dirname(path.resolve(filename)),{recursive:true});
// Text-only lossless Float32 encoding after every geometry/source metric.
fs.writeFileSync(output,(args.includes('--float32-text')?serializeFullHumanFloat32(pack):JSON.stringify(pack))+'\n');if(reportPath)fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({output,bytes:fs.statSync(output).size,source:raw.source,parts:report.parts}));
