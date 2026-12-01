// Replay real native reports against fresh CPU-created source/pigment bytes.
// This reads recorded observations; it never opens a browser or fabricates GL.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL,fileURLToPath} from 'node:url';
const hash=bytes=>createHash('sha256').update(Uint8Array.from(bytes)).digest('hex');
const typedHairHash=(attribute,expected,label)=>{
 assert(attribute&&expected,label+': actual hair attribute missing');
 for(const key of ['arrayType','itemSize','normalized','count','byteLength'])assert.equal(attribute[key],expected[key],label+'/'+key);
 const types={Float32Array,Uint16Array,Uint32Array};const Type=types[attribute.arrayType];assert(Type,label+': unsupported actual source attribute type');
 assert(Array.isArray(attribute.values)&&attribute.values.length===attribute.count*attribute.itemSize,label+': actual source values missing');
 assert(attribute.values.every(value=>Number.isFinite(value)&&(attribute.arrayType==='Float32Array'?Math.fround(value)===value:Number.isInteger(value)&&value>=0&&value<=(attribute.arrayType==='Uint16Array'?65535:4294967295))),label+': invalid actual source scalar');
 const values=Type.from(attribute.values);assert.equal(values.byteLength,attribute.byteLength,label+': byte count');
 const actual=createHash('sha256').update(new Uint8Array(values.buffer,values.byteOffset,values.byteLength)).digest('hex');assert.equal(actual,expected.sha256,label+': actual native source attribute bits differ');return actual;
};
export function verifySwiftHairWitness(nativeHair,expectedHair,sourceSHA256,actor='actor'){
 assert(nativeHair&&expectedHair,'Actual current source hair observation required');
 for(const key of ['kind','geometryMode','character','part','sourceSHA256','sourceStatus'])assert.equal(nativeHair.source?.[key],expectedHair.source[key],'Actual source hair tag/'+key);
  assert.equal(nativeHair.source.sourceSHA256,sourceSHA256);assert.equal(nativeHair.morphTargetsRelative,false);assert.deepEqual(nativeHair.morphNames,['Wind']);
  const actualHair={};for(const key of ['position','normal','uv','index'])actualHair[key]=typedHairHash(nativeHair[key],expectedHair[key],actor+'/hair/'+key);
  actualHair.wind={position:typedHairHash(nativeHair.wind?.position,expectedHair.wind.position,actor+'/hair/Wind/position'),normal:typedHairHash(nativeHair.wind?.normal,expectedHair.wind.normal,actor+'/hair/Wind/normal')};
 return actualHair;
}
export async function verifySwift13NativeReports(cfg){
 const {verifyRuntimeCharacterAssets}=await import(pathToFileURL(path.join(cfg.repo,'tools/character_asset_contract.mjs')));
const observed={};
for(const file of cfg.files){
 const report=JSON.parse(fs.readFileSync(file));
 assert.equal(report.status,'PASS');assert(!report.failures?.length,'Native report contains failures');
 for(const runtime of report.actorReadiness||[]){
  const actor=runtime.character,cpu=cfg.current;
  assert(cpu.identities[actor],'Unexpected real actor');verifyRuntimeCharacterAssets(runtime,actor);
  assert.equal(runtime.identityHash,cpu.identities[actor].hash);assert.equal(runtime.modelIdentityHash,cpu.identities[actor].hash);
  const nativeHair=runtime.authoredHairGeometry,expectedHair=cpu.hairAttributes[actor];assert(nativeHair,'Actual current source hair observation required');
  const actualHair=verifySwiftHairWitness(nativeHair,expectedHair,cfg.expected[actor],actor);
  const face=runtime.facePigmentation,r8=runtime.skinSurfaceResponse,wardrobe=runtime.wardrobePigmentation;
  assert.equal(face.policy,'festival11-source-surface-pigment-v1');
  assert.equal(face.basePolicy,'wholegame06-warm-neutral-neck-rgb8-v1');assert.equal(face.overlayPolicy,face.policy);
  assert.deepEqual(face.geometrySource,{kind:'authored-cartoon-head-v1',geometryMode:'authored-final',sourceSHA256:cfg.expected[actor],sourceStatus:'SAVED_EDITABLE_MASTER'});
  assert.equal(face.sculptSourceSHA256,null);assert.equal(r8.sculptSourceSHA256,null);
  assert.equal(hash(face.colorBytes),cpu.pigmentation[actor].colorSHA256);assert.equal(hash(r8.roughnessBytes),cpu.surface[actor].roughnessSHA256);
  assert.equal(hash(face.festivalStyle.baseColorBytes),cpu.style[actor].baseColorSHA256);assert.equal(hash(face.festivalStyle.baseRoughnessBytes),cpu.style[actor].baseRoughnessSHA256);
  assert.equal(wardrobe.policy,face.policy);assert.equal(wardrobe.designId,'azure12-blue-white-team-v1');assert.equal(wardrobe.designId,cpu.style[actor].wardrobe.designId);assert.equal(wardrobe.totalBytes,cpu.style[actor].wardrobe.totalBytes);
  const garments=[];
  for(const part of ['top','bottom']){
   const native=wardrobe.parts.find(row=>row.part===part),expected=cpu.style[actor].garments.find(row=>row.part===part);
   assert(native&&expected,'Actual garment observations missing');
   assert.equal(native.geometrySource?.sourceSHA256,cfg.expected[actor]);assert.equal(native.materialVertexColors,true);assert.equal(native.materialType,'MeshToonMaterial');
   assert.equal(native.attributeByteLength,expected.byteLength);assert.equal(native.positionCount,expected.count);assert.equal(hash(native.colorBytes),expected.colorSHA256);
   garments.push({part,sourceSHA256:cfg.expected[actor],vertexColors:true,bytes:expected.byteLength,colorSHA256:expected.colorSHA256});
  }
  const toon=runtime.materials.filter(m=>m.type==='MeshToonMaterial');assert(toon.length>=4);
  for(const material of toon){assert.equal(hash(material.gradientMap.bytes),cpu.gradient.dataSHA256);assert.equal(material.gpuSkinRoughnessLocation,-1);assert.equal(material.toonCompiled?.realToonLighting,true);}
  const material=toon.find(m=>m.surfaceKind==='face');assert(material?.vertexColors);
  observed[actor]={actor,sourceSHA256:cfg.expected[actor],geometrySource:face.geometrySource,modelIdentityHash:runtime.identityHash,faceColorSHA256:cpu.pigmentation[actor].colorSHA256,baseColorSHA256:cpu.style[actor].baseColorSHA256,retainedR8SHA256:cpu.surface[actor].roughnessSHA256,legacySculptConsumed:false,garments,hair:{vertexCount:nativeHair.position.count,indexCount:nativeHair.index.count,source:nativeHair.source,attributeSHA256:actualHair},gradient:{policy:material.gradientMap.policy,uuid:material.gradientMap.uuid,width:material.gradientMap.width,height:material.gradientMap.height,bytes:material.gradientMap.byteLength,dataSHA256:cpu.gradient.dataSHA256},R8Location:-1,compiled:material.toonCompiled,scope:'Recorded actual source buffer arrays/program observations; not GPU attribute-byte readback'};
 }
}
assert.deepEqual(Object.keys(observed).sort(),['claire','marc'],'Both real current native actors required');
return ['marc','claire'].map(actor=>observed[actor]);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const cfg=JSON.parse(fs.readFileSync(0,'utf8'));console.log(JSON.stringify(await verifySwift13NativeReports(cfg)));
}
