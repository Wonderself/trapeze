// CPU rejection fixtures only. Synthetic draw fields below never claim GPU
// acceptance; Root executes the same native observer against the actual game.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHero,prepareCharacterGeometry} from '../game3d/src/pixel-player.js';
import {preparePixelRuntimeContract,verifyPixelCharacterWitness} from './pixel_character_contract.mjs';
import {readRuntimeCharacter,observeRuntimePixelCharacter} from './routine_browser.mjs';

const expected=await preparePixelRuntimeContract();
const attribute=value=>({name:value.name||'',arrayType:value.array.constructor.name,itemSize:value.itemSize,normalized:value.normalized,count:value.count,byteLength:value.array.byteLength,values:Array.from(value.array)});
function fixture(character='marc'){
 const hero=createHero(character),mesh=hero.userData.pixelMesh,g=mesh.geometry,m=mesh.material;
 hero.updateMatrixWorld(true);mesh.skeleton.computeBoneTexture();mesh.skeleton.update();
 const draw={calls:1,meshUUID:mesh.uuid,geometryUUID:g.uuid,materialUUID:m.uuid,materialType:m.type,linked:true,attributes:{position:0,normal:1,color:2,skinIndex:3,skinWeight:4},boneWorldMatrices:mesh.skeleton.bones.map(bone=>bone.matrixWorld.toArray()),boneTexture:{isDataTexture:true,type:1015,width:mesh.skeleton.boneTexture.image.width,height:mesh.skeleton.boneTexture.image.height,arrayType:'Float32Array',sameArray:true,sourceURL:null,actualBinding:true,values:Array.from(mesh.skeleton.boneMatrices)}};
 const seen={uuid:mesh.uuid,type:mesh.type,isSkinnedMesh:mesh.isSkinnedMesh,geometryUUID:g.uuid,source:structuredClone(g.userData.pixelCharacter),...Object.fromEntries(['position','normal','color','skinIndex','skinWeight'].map(name=>[name,attribute(g.attributes[name])])),index:attribute(g.index),skeleton:{boneNames:mesh.skeleton.bones.map(bone=>bone.name),boneInverses:mesh.skeleton.boneInverses.map(matrix=>matrix.toArray())},draw};
 const material={uuid:m.uuid,surfaceKind:'pixel-character',type:m.type,isMeshLambertMaterial:true,isMeshToonMaterial:false,isMeshStandardMaterial:false,isMeshPhongMaterial:false,isMeshBasicMaterial:false,isMeshPhysicalMaterial:false,vertexColors:true,toneMapped:true,emissive:[0,0,0],gradientMap:null,environmentIBL:false,skinRoughnessAttribute:null,normalMap:false,roughnessMap:false,bumpMap:false,files:[],textureSlots:[]};
 const runtime={character,characterTextures:'ready',textureCount:0,paths:[],dimensions:{},requestedCharacterURLs:[],facePigmentation:null,skinSurfaceResponse:null,materials:[material],pixelCharacter:{...structuredClone(hero.userData.pixelCharacter),meshes:[seen]}};
 return{hero,mesh,runtime};
}
for(const character of ['marc','claire'])test('Pixel14 '+character+' binds tiny actual CPU factory geometry to independent source JSON',()=>{
 const {runtime}=fixture(character);assert.equal(verifyPixelCharacterWitness(runtime,character,{expected:expected[character]}),runtime);
});
test('Pixel14 refuses labels, legacy geometry/atlases and missing genuine skinning draw',()=>{
 for(const edit of[
  p=>p.pixelCharacter.profile='toon',p=>p.pixelCharacter.character='claire',p=>p.pixelCharacter.recipeSHA256='a'.repeat(64),
  p=>p.paths.push('/textures/characters/marc-hair.webp'),p=>p.requestedCharacterURLs.push('/textures/characters/claire-hair.webp'),p=>p.textureCount=2,
  p=>p.facePigmentation={},p=>p.skinSurfaceResponse={},p=>p.authoredHairGeometry={},p=>p.pixelCharacter.meshes.push(p.pixelCharacter.meshes[0]),
  p=>p.pixelCharacter.meshes[0].draw=null,p=>p.pixelCharacter.meshes[0].draw.calls=0,p=>p.pixelCharacter.meshes[0].draw.linked=false,
  p=>p.pixelCharacter.meshes[0].draw.boneTexture.actualBinding=false,p=>p.pixelCharacter.meshes[0].draw.boneTexture.sameArray=false,
  p=>p.pixelCharacter.meshes[0].draw.attributes.skinIndex=-1,p=>p.pixelCharacter.meshes[0].draw.attributes.color=-1,
  p=>p.pixelCharacter.meshes[0].draw.meshUUID='fake-mesh',p=>p.pixelCharacter.meshes[0].draw.boneWorldMatrices[0][0]+=1,
 ]){const {runtime}=fixture();edit(runtime);assert.throws(()=>verifyPixelCharacterWitness(runtime,'marc',{expected:expected.marc}));}
});
test('Pixel14 checks every actual typed source scalar rather than a source hash label',()=>{
 for(const name of ['position','normal','color','skinIndex','skinWeight','index'])for(const edit of[
  a=>a.values[0]+=1,a=>a.arrayType='Float64Array',a=>a.itemSize++,a=>a.count++,a=>a.byteLength--,a=>a.normalized=!a.normalized,a=>a.values.pop(),a=>a.values[0]=NaN,
 ]){const {runtime}=fixture();edit(runtime.pixelCharacter.meshes[0][name]);assert.throws(()=>verifyPixelCharacterWitness(runtime,'marc',{expected:expected.marc}),name);}
});
test('Pixel14 shader/material and observed bone texture cannot be relabelled Toon or PBR',()=>{
 for(const edit of[
  p=>p.materials[0].type='MeshToonMaterial',p=>p.materials[0].isMeshStandardMaterial=true,p=>p.materials[0].vertexColors=false,
  p=>p.materials[0].textureSlots=['map'],p=>p.materials[0].emissive=[1,1,1],p=>p.materials[0].gradientMap={},p=>p.materials[0].environmentIBL=true,
  p=>p.pixelCharacter.meshes[0].skeleton.boneNames[0]='invented',p=>p.pixelCharacter.meshes[0].skeleton.boneInverses[0][0]+=1,
  p=>p.pixelCharacter.meshes[0].draw.boneTexture.values[0]+=1,p=>p.pixelCharacter.meshes[0].draw.boneTexture.arrayType='Uint8Array',
 ]){const {runtime}=fixture();edit(runtime);assert.throws(()=>verifyPixelCharacterWitness(runtime,'marc',{expected:expected.marc}));}
});
test('native Pixel14 reader observes typed arrays and real draw callback, restores hooks and preserves actor geometry',async()=>{
 await prepareCharacterGeometry('marc');const {hero,mesh}=fixture(),geometry=mesh.geometry,original=mesh.onAfterRender,program={};
 const textureObject={},material=mesh.material,texture=mesh.skeleton.boneTexture;
 const gl={ACTIVE_TEXTURE:1,TEXTURE0:100,TEXTURE_BINDING_2D:2,LINK_STATUS:3,getUniformLocation:(p,n)=>{assert.equal(p,program);assert.equal(n,'boneTexture');return{};},getUniform:()=>5,getParameter:key=>key===1?100:textureObject,activeTexture:()=>{},getProgramParameter:()=>true,getAttribLocation:(_,name)=>({position:0,normal:1,color:2,skinIndex:3,skinWeight:4}[name]??-1)};
 const renderer={getContext:()=>gl,properties:{get:value=>value===material?{currentProgram:{program}}:value===texture?{__webglTexture:textureObject}:{}}};
 const previous={game:globalThis.__game,document:globalThis.document,performance:globalThis.performance,draw:globalThis.__routinePixelDrawWitness};
 globalThis.__game={inspectFrame:()=>({hero,renderer,render(){hero.updateMatrixWorld(true);mesh.skeleton.update();mesh.onAfterRender(renderer,null,null,geometry,material);}}),boot:()=>({})};
 globalThis.document={baseURI:'https://pixel.test/',querySelector:()=>({dataset:{modelIdentityHash:'a'.repeat(64)}}),documentElement:{dataset:{characterTextures:'ready',characterTextureCount:'0'}}};
 Object.defineProperty(globalThis,'performance',{configurable:true,value:{getEntriesByType:()=>[]}});
 try{
  const page={evaluate:async fn=>fn()};const observed=await observeRuntimePixelCharacter(page);
  assert.equal(mesh.onAfterRender,original);assert.equal(mesh.geometry,geometry);assert.equal(observed.pixelCharacter.meshes[0].draw.boneTexture.actualBinding,true);
  verifyPixelCharacterWitness(observed,'marc',{expected:expected.marc});
  mesh.geometry.attributes.position.array[0]+=1;assert.throws(()=>verifyPixelCharacterWitness(readRuntimeCharacter(),'marc',{expected:expected.marc}));
 }finally{globalThis.__game=previous.game;globalThis.document=previous.document;Object.defineProperty(globalThis,'performance',{configurable:true,value:previous.performance});globalThis.__routinePixelDrawWitness=previous.draw;}
});
