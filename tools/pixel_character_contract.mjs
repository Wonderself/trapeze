// CPU/native QA only. This module is never part of the browser game graph.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
import {CHARACTER_RENDER_MODE,CHARACTER_RENDER_PROFILE_ID} from '../game3d/src/character-render-profile.js';

export const PIXEL_CHARACTER_PROFILE='pixel14-voxel-v1';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const types={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array};
const attributes=['position','normal','color','skinIndex','skinWeight','index'];
let expectedPixels=null;

export function pixelAttributeSource(attribute){
 assert(attribute?.array&&attribute.array.buffer,'Expected actual CPU BufferAttribute');
 return{arrayType:attribute.array.constructor.name,itemSize:attribute.itemSize,normalized:attribute.normalized===true,count:attribute.count,byteLength:attribute.array.byteLength,sha256:hash(Buffer.from(attribute.array.buffer,attribute.array.byteOffset,attribute.array.byteLength))};
}
export async function preparePixelRuntimeContract(){
 if(expectedPixels)return expectedPixels;
 const source=JSON.parse(readFileSync(new URL('../game3d/src/data/pixel-characters.json',import.meta.url),'utf8'));
 assert.equal(source.schema,1);assert.equal(source.kind,'pixel14-voxel-character-recipes');assert.equal(source.profile,PIXEL_CHARACTER_PROFILE);
 const module=await import('../game3d/src/pixel-player.js');
 const prepared={};
 for(const character of ['marc','claire']){
  const recipeSHA256=hash(Buffer.from(JSON.stringify(source.actors[character])));
  assert.equal(source.recipeHashes[character],recipeSHA256,'Recorded recipe hash differs from the actual source JSON');
  await module.prepareCharacterGeometry(character);
  const hero=module.createHero(character),mesh=hero.userData.pixelMesh;
  assert(mesh?.isSkinnedMesh,'CPU source factory did not create its actual SkinnedMesh');
  const geometry=mesh.geometry;
  prepared[character]={profile:PIXEL_CHARACTER_PROFILE,character,recipeSHA256,metadata:structuredClone(geometry.userData.pixelCharacter),attributes:Object.fromEntries(attributes.map(name=>[name,pixelAttributeSource(name==='index'?geometry.index:geometry.attributes[name])])),boneNames:mesh.skeleton.bones.map(bone=>bone.name),boneInverses:mesh.skeleton.boneInverses.map(matrix=>matrix.toArray())};
 }
 expectedPixels=Object.freeze(prepared);return expectedPixels;
}

function verifyAttribute(actual,expected,name){
 assert(actual,`Missing actual pixel ${name} attribute`);
 for(const key of ['arrayType','itemSize','normalized','count','byteLength'])assert.deepEqual(actual[key],expected[key],`Actual ${name}.${key} differs from the fresh CPU source`);
 const ArrayType=types[actual.arrayType];assert(ArrayType,'Unknown actual typed attribute storage');
 assert(Array.isArray(actual.values)&&actual.values.length===actual.count*actual.itemSize,`Actual ${name} scalars are missing`);
 assert(actual.values.every(Number.isFinite),`Nonfinite ${name} source scalar`);
 const restored=ArrayType.from(actual.values);
 assert.deepEqual(Array.from(restored),actual.values,`Invalid/coerced ${name} source scalar`);
 assert.equal(hash(Buffer.from(restored.buffer,restored.byteOffset,restored.byteLength)),expected.sha256,`Actual raw ${name} bytes differ from the fresh source factory`);
}
const near=(a,b)=>Math.abs(a-b)<=1e-9;
function verifyMatrix(actual,expected,label){assert(Array.isArray(actual)&&actual.length===16&&actual.every(Number.isFinite),label+' must be an actual finite matrix');assert(actual.every((value,index)=>near(value,expected[index])),label+' differs from the source bind matrix');}
function multiply(a,b){const result=Array(16);for(let col=0;col<4;col++)for(let row=0;row<4;row++)result[col*4+row]=a[row]*b[col*4]+a[4+row]*b[col*4+1]+a[8+row]*b[col*4+2]+a[12+row]*b[col*4+3];return result;}

// `expected` is supplied only by CPU rejection fixtures. Native callers use
// independently loaded recipe JSON and the fresh actual CPU source factory.
export function verifyPixelCharacterWitness(runtime,character,{expected}={}){
 assert(expected&&expected.character===character,'Current independently prepared Pixel14 source is required');
 assert.equal(expected.profile,PIXEL_CHARACTER_PROFILE);
 const pixel=runtime.pixelCharacter;
 assert.equal(pixel?.profile,PIXEL_CHARACTER_PROFILE);assert.equal(pixel.character,character);assert.equal(pixel.recipeSHA256,expected.recipeSHA256);
 assert.equal(runtime.characterTextures,'ready');assert.equal(runtime.textureCount,0);
 assert.deepEqual(runtime.paths,[]);assert.deepEqual(runtime.dimensions,{});
 assert.deepEqual(runtime.requestedCharacterURLs,[],'Pixel14 downloaded a retired detailed-character atlas');
 assert.equal(runtime.facePigmentation,null,'Pixel14 cannot claim the old authored face pigment');assert.equal(runtime.skinSurfaceResponse,null,'Pixel14 cannot claim inactive historical R8 as its new source');
 assert(!runtime.authoredHairGeometry&&!runtime.wardrobePigmentation,'Pixel14 cannot claim the rejected detailed source geometry');
 assert.equal(pixel.meshes.length,1,'Pixel14 must use its one actual skinned character mesh');
 const mesh=pixel.meshes[0];assert.equal(mesh.isSkinnedMesh,true);assert.equal(mesh.type,'SkinnedMesh');
 assert.deepEqual(mesh.source,expected.metadata,'Actual voxel geometry metadata differs from its qualified source');
 for(const name of attributes)verifyAttribute(mesh[name],expected.attributes[name],name);
 const vertices=mesh.position.count,triangles=mesh.index.count/3;
 assert(Number.isInteger(triangles)&&triangles>0&&triangles<=3000,'Pixel14 exceeds its lightweight geometry budget');
 assert(mesh.index.values.every(value=>value>=0&&value<vertices),'Pixel14 index escapes actual positions');
 assert.equal(mesh.normal.itemSize,3);assert.equal(mesh.normal.normalized,true);assert.equal(mesh.color.itemSize,3);assert.equal(mesh.color.normalized,true);
 assert.equal(mesh.skinIndex.itemSize,4);assert.equal(mesh.skinIndex.normalized,false);assert.equal(mesh.skinWeight.itemSize,4);assert.equal(mesh.skinWeight.normalized,true);
 const skeleton=mesh.skeleton;assert.deepEqual(skeleton.boneNames,expected.boneNames);assert.equal(skeleton.boneInverses.length,expected.boneInverses.length);
 skeleton.boneInverses.forEach((matrix,index)=>verifyMatrix(matrix,expected.boneInverses[index],`Bone inverse ${index}`));
 for(let vertex=0;vertex<vertices;vertex++){
  const indices=mesh.skinIndex.values.slice(vertex*4,vertex*4+4),weights=mesh.skinWeight.values.slice(vertex*4,vertex*4+4);
  assert(indices.every(index=>Number.isInteger(index)&&index>=0&&index<skeleton.boneNames.length),'Skin index escapes the actual logical rig');
  assert.equal(weights.reduce((sum,weight)=>sum+weight,0),255,'Actual quantized skin weights do not sum to one');
 }
 assert.equal(runtime.materials.length,1,'Pixel14 recreated the rejected multi-material detailed actor');
 const material=runtime.materials[0];assert.equal(material.surfaceKind,'pixel-character');assert.equal(material.type,'MeshLambertMaterial');assert.equal(material.isMeshLambertMaterial,true);
 for(const type of ['MeshToonMaterial','MeshStandardMaterial','MeshPhongMaterial','MeshBasicMaterial','MeshPhysicalMaterial'])assert.equal(material['is'+type],false,'Pixel Lambert cannot masquerade as another BRDF');
 assert.equal(material.vertexColors,true);assert.equal(material.toneMapped,true);assert.deepEqual(material.emissive,[0,0,0]);
 assert.equal(material.gradientMap,null);assert.equal(material.environmentIBL,false);assert.equal(material.skinRoughnessAttribute,null);
 for(const slot of ['normalMap','roughnessMap','bumpMap'])assert.equal(material[slot],false);
 assert.deepEqual(material.files,[]);assert.deepEqual(material.textureSlots,[],'Pixel14 attached an undeclared texture slot');
 const draw=mesh.draw;
 assert(draw&&Number.isInteger(draw.calls)&&draw.calls>0,'No actual native Pixel14 character draw was observed');
 assert.equal(draw.linked,true,'Actual Pixel14 program was not linked');assert.equal(draw.materialType,'MeshLambertMaterial');
 for(const name of ['position','normal','color','skinIndex','skinWeight'])assert(Number.isInteger(draw.attributes?.[name])&&draw.attributes[name]>=0,`Actual pixel shader did not consume ${name}`);
 assert.equal(draw.meshUUID,mesh.uuid);assert.equal(draw.geometryUUID,mesh.geometryUUID);assert.equal(draw.materialUUID,material.uuid);
 const boneTexture=draw.boneTexture;
 assert(boneTexture?.isDataTexture===true&&boneTexture.sameArray===true&&boneTexture.actualBinding===true,'Actual drawn skinning matrices were not bound as the real bone texture');
 assert.equal(boneTexture.arrayType,'Float32Array');assert.equal(boneTexture.type,1015);assert.equal(boneTexture.sourceURL,null);
 assert(Number.isInteger(boneTexture.width)&&boneTexture.width>0&&Number.isInteger(boneTexture.height)&&boneTexture.height>0);
 assert.equal(boneTexture.values.length,boneTexture.width*boneTexture.height*4);assert(boneTexture.values.length>=skeleton.boneNames.length*16);
 assert(boneTexture.values.every(Number.isFinite));assert.equal(draw.boneWorldMatrices.length,skeleton.boneNames.length);
 for(let index=0;index<skeleton.boneNames.length;index++){
  const matrix=draw.boneWorldMatrices[index];assert(Array.isArray(matrix)&&matrix.length===16&&matrix.every(Number.isFinite));
  const calculated=multiply(matrix,skeleton.boneInverses[index]);
  for(let value=0;value<16;value++)assert(Math.abs(Math.fround(calculated[value])-boneTexture.values[index*16+value])<=1e-6+Math.abs(calculated[value])*2e-7,'Actual skinning texture differs from the observed logical bone matrices');
 }
 return runtime;
}
export function verifyRuntimePixelCharacter(runtime,character){
 assert.equal(CHARACTER_RENDER_MODE,'pixel');assert.equal(CHARACTER_RENDER_PROFILE_ID,PIXEL_CHARACTER_PROFILE);
 assert(expectedPixels,'Fresh Pixel14 CPU source preparation was not completed');
 return verifyPixelCharacterWitness(runtime,character,{expected:expectedPixels[character]});
}

// All native QA is Node based. A historical-only unit run need not load the new
// factory; a current run qualifies its tiny CPU source before any browser use.
if(CHARACTER_RENDER_MODE==='pixel'&&existsSync(new URL('../game3d/src/pixel-player.js',import.meta.url)))await preparePixelRuntimeContract();
