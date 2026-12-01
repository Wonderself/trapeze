// Replay real native reports against fresh CPU-created source/pigment bytes.
// This reads recorded observations; it never opens a browser or fabricates GL.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const cfg=JSON.parse(fs.readFileSync(0,'utf8'));
const {verifyRuntimeCharacterAssets}=await import(pathToFileURL(path.join(cfg.repo,'tools/character_asset_contract.mjs')));
const hash=bytes=>createHash('sha256').update(Uint8Array.from(bytes)).digest('hex');
const observed={};
for(const file of cfg.files){
 const report=JSON.parse(fs.readFileSync(file));
 assert.equal(report.status,'PASS');assert(!report.failures?.length,'Native report contains failures');
 for(const runtime of report.actorReadiness||[]){
  const actor=runtime.character,cpu=cfg.current;
  assert(cpu.identities[actor],'Unexpected real actor');verifyRuntimeCharacterAssets(runtime,actor);
  assert.equal(runtime.identityHash,cpu.identities[actor].hash);assert.equal(runtime.modelIdentityHash,cpu.identities[actor].hash);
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
  observed[actor]={actor,sourceSHA256:cfg.expected[actor],geometrySource:face.geometrySource,modelIdentityHash:runtime.identityHash,faceColorSHA256:cpu.pigmentation[actor].colorSHA256,baseColorSHA256:cpu.style[actor].baseColorSHA256,retainedR8SHA256:cpu.surface[actor].roughnessSHA256,legacySculptConsumed:false,garments,gradient:{policy:material.gradientMap.policy,uuid:material.gradientMap.uuid,width:material.gradientMap.width,height:material.gradientMap.height,bytes:material.gradientMap.byteLength,dataSHA256:cpu.gradient.dataSHA256},R8Location:-1,compiled:material.toonCompiled,scope:'Recorded actual buffer arrays/program observations; not GPU attribute-byte readback'};
 }
}
assert.deepEqual(Object.keys(observed).sort(),['claire','marc'],'Both real current native actors required');
console.log(JSON.stringify(['marc','claire'].map(actor=>observed[actor])));
