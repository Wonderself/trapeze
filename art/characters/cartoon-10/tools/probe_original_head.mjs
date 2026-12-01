// CPU factories and active original geometry only. This never claims GPU proof.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve(process.argv.find(a=>a.startsWith('--root='))?.slice(7)||'/workspace/trapeze');
const mod=rel=>import(pathToFileURL(path.join(root,rel)).href);
const S=await mod('game3d/src/character-surfaces.js');
const {CHARACTER_RENDER_PROFILE:declared}=await mod('game3d/src/character-render-profile.js');
const {createAuthoredFaceGeometry,createAuthoredHairGeometry}=await mod('game3d/src/original-head-geometry.js');
const THREE=await mod('game3d/node_modules/three/build/three.module.js');
const {characterGradient,SOFT_TOON_POLICY}=await mod('game3d/src/character-soft-toon-material.js');
const hash=a=>createHash('sha256').update(new Uint8Array(a.buffer,a.byteOffset,a.byteLength)).digest('hex');
const roles={},pigmentation={},surface={},activeGeometry={};
for(const c of ['marc','claire']){
 const materials={skin:S.makeFaceMaterial(c),bodySkin:S.makeBodySkinMaterial(c),fabric:S.makeGarmentMaterial(c+'-top',0x13cad2),hair:S.makeNativeHairMaterial(c)};
 for(const k of ['sclera','iris','pupil','cornea'])materials['eye-'+k]=S.makeEyeMaterial(k,c);
 roles[c]=Object.fromEntries(Object.entries(materials).map(([k,v])=>[k,{type:v.type,vertexColors:v.vertexColors===true,skinSurfaceResponse:v.userData.skinSurfaceResponse||null,standard:v.isMeshStandardMaterial===true,physical:v.isMeshPhysicalMaterial===true,normalMap:!!v.normalMap,roughnessMap:!!v.roughnessMap,emissive:v.emissive?.getHex()??null,roughness:v.roughness??null,envMapIntensity:v.envMapIntensity??null,color:v.color.toArray(),opacity:v.opacity,gradient:!!v.gradientMap,gradientUUID:v.gradientMap?.uuid||null,shadingPolicy:v.userData.shadingPolicy||null,environmentIBL:v.userData.environmentIBL??null,regionalRoughness:v.userData.regionalRoughness||null,alphaTest:v.alphaTest,posedNormal:k==='fabric'?!!S.enableGarmentPosedNormals(v).defines?.USE_POSED_GARMENT_NORMALS:null}]));
 for(const m of Object.values(materials))m.dispose();
 const g=createAuthoredFaceGeometry(c),hair=createAuthoredHairGeometry(c),p=g.attributes.position,a=g.attributes.color,rho=g.attributes.skinRoughness;
 assert(!g.userData.sculpt,'Original active head must never carry fabricated legacy sculpt metadata');
 assert.equal(g.userData.authoredHead.kind,'authored-cartoon-head-v1');assert.equal(g.userData.authoredHead.geometryMode,'authored-final');
 assert.equal(hair.userData.authoredHead.kind,'authored-cartoon-head-v1');
 let neutral=0,changed=0,min=255,max=0;
 for(let i=0;i<p.count;i++){
  const rgb=Array.from(a.array.slice(i*3,i*3+3)),v=rho.array[i];min=Math.min(min,v);max=Math.max(max,v);
  if(p.getY(i)<=-.135||p.getZ(i)<=.065){neutral++;assert(rgb.every(x=>x===255),'Neutral real cervical/back pigment');assert.equal(v,179,'Neutral retained cervical/back R8');}
  if(rgb[1]<255||rgb[2]<255)changed++;
 }
 const geometrySource={kind:g.userData.authoredHead.kind,geometryMode:g.userData.authoredHead.geometryMode,sourceSHA256:g.userData.authoredHead.sourceSHA256,sourceStatus:g.userData.authoredHead.sourceStatus};
 pigmentation[c]={...g.userData.facePigmentation,geometrySource,sculptSourceSHA256:null,arrayType:a.array.constructor.name,itemSize:a.itemSize,normalized:a.normalized,count:a.count,byteLength:a.array.byteLength,neutralProtectedVertices:neutral,changedVertices:changed,colorSHA256:hash(a.array)};
 surface[c]={...g.userData.skinSurfaceResponse,geometrySource,sculptSourceSHA256:null,arrayType:rho.array.constructor.name,itemSize:rho.itemSize,normalized:rho.normalized,count:rho.count,byteLength:rho.array.byteLength,rawRange:[min,max],roughnessSHA256:hash(rho.array)};
 activeGeometry[c]=Object.fromEntries([['face',g],['hair',hair]].map(([part,x])=>[part,{source:x.userData.authoredHead,vertexCount:x.attributes.position.count,indexCount:x.index.count,positionSHA256:hash(x.attributes.position.array),normalSHA256:hash(x.attributes.normal.array),uvSHA256:hash(x.attributes.uv.array),indexSHA256:hash(x.index.array),groups:x.groups,morphTargetsRelative:x.morphTargetsRelative,morphs:x.morphAttributes.position.map((v,i)=>({name:v.name,positionSHA256:hash(v.array),normalSHA256:hash(x.morphAttributes.normal[i].array)}))}]));
 g.dispose();hair.dispose();
}
const gradient=characterGradient(),d=gradient.image.data;
const gradientData={policy:SOFT_TOON_POLICY,uuid:gradient.uuid,isDataTexture:gradient.isDataTexture===true,width:gradient.image.width,height:gradient.image.height,arrayType:d.constructor.name,byteLength:d.byteLength,dataSHA256:hash(d),bytes:Array.from(d),minFilter:gradient.minFilter,magFilter:gradient.magFilter,wrapS:gradient.wrapS,wrapT:gradient.wrapT,format:gradient.format,type:gradient.type,colorSpace:gradient.colorSpace,generateMipmaps:gradient.generateMipmaps};
const face=S.makeFaceMaterial('marc'),shader={vertexShader:THREE.ShaderLib.toon.vertexShader,fragmentShader:THREE.ShaderLib.toon.fragmentShader};face.onBeforeCompile(shader,{});
const cpuShader={scope:'CPU ShaderLib hook invocation only; not native GPU',compiled:face.userData.toonCompiled,vertexUnchanged:shader.vertexShader===THREE.ShaderLib.toon.vertexShader,fragmentUnchanged:shader.fragmentShader===THREE.ShaderLib.toon.fragmentShader,r8Declared:shader.vertexShader.includes('attribute float skinRoughness')};face.dispose();
console.log(JSON.stringify({declared,roles,pigmentation,surface,activeGeometry,gradient:gradientData,cpuShader}));
