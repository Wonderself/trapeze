// Convert the isolated unmasked reference into the same editable source schema.
// This does not alter the baseline used by the game or authorize integration.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createPointMatcher} from '../game3d/src/skin-seam.js';
const [baselinePath,wardrobePath,output]=process.argv.slice(2);
if(!baselinePath||!wardrobePath||!output)throw Error('Usage: node tools/bright_human_fullbody_snapshot.mjs BASELINE.json STUDY-WARDROBE.json OUTPUT.json');
const snapshot=JSON.parse(fs.readFileSync(baselinePath,'utf8')),wardrobe=JSON.parse(fs.readFileSync(wardrobePath,'utf8'));
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const report={schema:1,kind:'unserved-full-body-source-snapshot',characters:{},status:'REFERENCE_ONLY_NOT_INTEGRATED'};
for(const character of ['marc','claire']){
 const partsReport={};
 const actor=snapshot.characters[character];
 if(JSON.stringify(actor.bones.map(entry=>entry.name))!==JSON.stringify(wardrobe.bones))throw Error('Explicit matching INITIAL render-palette snapshot required; never auto-upgrade19 to21');
 if(wardrobe.bones.length===21){if(actor.renderRigVersion!==21||wardrobe.characters[character].renderRigVersion!==21)throw Error('Explicit21 actor metadata required');}
 if(![19,21].includes(wardrobe.bones.length))throw Error('Unsupported render palette');
 for(const partName of ['chest','bottom','top']){
 const source=wardrobe.characters[character][partName],g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(source.positions,3));g.setIndex(source.index);g.computeVertexNormals();
 const groups=new Map(),normal=g.attributes.normal;
 for(let vertex=0;vertex<g.attributes.position.count;vertex++){
  const key=source.positions.slice(vertex*3,vertex*3+3).map(value=>Math.round(Math.fround(value)*1e5)).join(',');
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(vertex);
 }
 for(const ids of groups.values())if(ids.length>1){const average=new THREE.Vector3();for(const id of ids)average.add(new THREE.Vector3().fromBufferAttribute(normal,id));average.normalize();for(const id of ids)normal.setXYZ(id,average.x,average.y,average.z);}
 const head=snapshot.characters[character].parts.head,transform=new THREE.Matrix4().fromArray(head.displayMatrix),normalTransform=new THREE.Matrix3().getNormalMatrix(transform);
 const entries=[];
 for(let vertex=0;vertex<head.vertexCount;vertex++){
  const point=new THREE.Vector3().fromArray(head.position,vertex*3).applyMatrix4(transform);if(point.y>1.13)continue;
  const n=new THREE.Vector3().fromArray(head.normal,vertex*3).applyMatrix3(normalTransform).normalize();
  entries.push({point,normal:n});
 }
 const matchHead=createPointMatcher(entries);
 let matches=0;
 for(let vertex=0;vertex<g.attributes.position.count;vertex++){
  const point=new THREE.Vector3().fromBufferAttribute(g.attributes.position,vertex),match=partName==='chest'?matchHead(point):null;
  if(match){normal.setXYZ(vertex,...match.normal.toArray());matches++;}
 }
 const weights=new Float32Array(source.skinWeight);let maxWeightError=0;
 for(let vertex=0;vertex<weights.length/4;vertex++){
  const sum=[0,1,2,3].reduce((total,i)=>total+weights[vertex*4+i],0);
  if(!(sum>0))throw Error('Unweighted study vertex');
  for(let i=0;i<4;i++)weights[vertex*4+i]/=sum;
  maxWeightError=Math.max(maxWeightError,Math.abs([0,1,2,3].reduce((total,i)=>total+weights[vertex*4+i],0)-1));
 }
 const part={...snapshot.characters[character].parts[partName],position:Array.from(g.attributes.position.array),normal:Array.from(normal.array),
  uv:Array.from(new Float32Array(source.uv)),index:source.index,skinIndex:source.skinIndex,skinWeight:Array.from(weights),
  morphPosition:[],morphNormal:[],morphNames:[],vertexCount:g.attributes.position.count,asset:source.asset||'Source-native geometry; unserved authoring reference'};
 part.baseGeometrySHA256=sha({position:part.position,normal:part.normal,uv:part.uv,index:part.index,skinIndex:part.skinIndex,skinWeight:part.skinWeight,morphPosition:[],morphNormal:[]});
 part.indexSHA256=sha(part.index);part.uvSHA256=sha(part.uv);
 snapshot.characters[character].parts[partName]=part;
 snapshot.characters[character].bindArms=wardrobe.characters[character].bindArms;
 snapshot.characters[character].studyOnly=true;
 partsReport[partName]={vertices:part.vertexCount,triangles:part.index.length/3,headNormalMatches:matches,maxWeightError,
  boneEntries:wardrobe.bones.length,skinIndicesValid:part.skinIndex.every(value=>value>=0&&value<wardrobe.bones.length)};
 g.dispose();
 }
 report.characters[character]={...partsReport.chest,parts:partsReport};
 if(wardrobe.characters[character].wristInterface)snapshot.characters[character].wristInterface=wardrobe.characters[character].wristInterface;
}
snapshot.kind='bright-human-full-anatomy-study-not-runtime';snapshot.study={served:false,integrated:false,
 wardrobeSHA256:createHash('sha256').update(fs.readFileSync(wardrobePath)).digest('hex'),notes:report};
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(snapshot)+'\n');
fs.writeFileSync(output+'.report.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({output,bytes:fs.statSync(output).size,...report}));
