// Rejection witnesses for the native evidence reader; no browser is launched.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readActiveEnvironment,verifyActiveEnvironment,verifyRuntimeCharacter as verifyActiveRuntimeCharacter} from './routine_browser.mjs';
import {historicalCharacterAssetContract} from './character_asset_contract.mjs';
const historicalAssets=historicalCharacterAssetContract('cartoon-09-soft-lit-toon-01');
const {expectedCharacterMaterialType}=historicalAssets;
const verifyRuntimeCharacter=(runtime,character)=>verifyActiveRuntimeCharacter(runtime,character,{assetVerifier:historicalAssets.verifyRuntimeCharacterAssets});
import {observeImageBitmapDecodes} from './bitmap_decode_probe.mjs';
import {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,CHARACTER_TEXTURE_SIZE} from '../game3d/src/legacy-character-render-profile.js';
import {characterGradient} from '../game3d/src/character-soft-toon-material.js';
const baseURL='https://example.test/trapeze/',ids=['marina','airshow','regatta'],hash='a'.repeat(64);
const facePigmentationWitness=(character='marc')=>{const count=400,colorBytes=Array(count*3).fill(255);for(let i=150;i<300;i++){colorBytes[i*3+1]=250;colorBytes[i*3+2]=252;}return{policy:'wholegame06-warm-neutral-neck-rgb8-v1',character,vertexCount:count,byteLength:count*3,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:3,attributeNormalized:true,attributeCount:count,attributeByteLength:count*3,positionCount:count,sculptSourceSHA256:'a'.repeat(64),colorBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};};
const skinSurfaceWitness=(character='marc',count=400)=>{const roughnessBytes=Array(count).fill(179);for(let i=150;i<300;i++)roughnessBytes[i]=170;return{policy:'wholegame06-regional-roughness-r8-v1',character,attribute:'skinRoughness',storage:'Uint8 R, PBR roughness',baseRoughness:.70,vertexCount:count,byteLength:count,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:1,attributeNormalized:true,attributeCount:count,attributeByteLength:count,positionCount:count,sculptSourceSHA256:'a'.repeat(64),roughnessBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};};
const surfaceMaterialWitness=(surfaceKind,count=400)=>{const face=surfaceKind==='face',policy='wholegame06-regional-roughness-r8-v1';return{roughness:.70,skinSurfaceResponse:face?{policy,attribute:'skinRoughness'}:null,skinSurfaceCompiled:face?{policy,attribute:'skinRoughness',afterRoughnessMap:true,normalShaderUnchanged:true}:null,skinRoughnessAttribute:face?{arrayType:'Uint8Array',itemSize:1,normalized:true,count,byteLength:count}:null};};
const materialWitness=surfaceKind=>{const type=expectedCharacterMaterialType(surfaceKind);return{surfaceKind,type,isMeshToonMaterial:type==='MeshToonMaterial',isMeshStandardMaterial:type==='MeshStandardMaterial',isMeshPhongMaterial:type==='MeshPhongMaterial',isMeshBasicMaterial:type==='MeshBasicMaterial',isMeshPhysicalMaterial:false,vertexColors:surfaceKind==='face',normalMap:false,roughnessMap:false,bumpMap:false,...surfaceMaterialWitness(surfaceKind),...(type==='MeshToonMaterial'?toonMaterialWitness(surfaceKind):{})};};
// This is an identity/environment rejection fixture, not a GPU witness. Borrow
// the real CPU-authored gradient so its active profile stays coherent; the
// native reader separately observes actual program attributes and bindings.
function toonMaterialWitness(kind){
 const gradient=characterGradient(),image=gradient.image,policy=gradient.userData.policy;
 return{roughness:null,skinSurfaceResponse:null,skinSurfaceCompiled:null,regionalRoughness:['face','native-body-skin'].includes(kind)?{generated:kind==='face',consumed:false}:null,gpuSkinRoughnessLocation:-1,shadingPolicy:policy,environmentIBL:false,toonCompiled:{policy,realToonLighting:true,sharedGradient:true},emissive:[0,0,0],toneMapped:true,gradientMap:{uuid:gradient.uuid,isDataTexture:gradient.isDataTexture===true,width:image.width,height:image.height,arrayType:image.data.constructor.name,byteLength:image.data.byteLength,bytes:Array.from(image.data),minFilter:gradient.minFilter,magFilter:gradient.magFilter,wrapS:gradient.wrapS,wrapT:gradient.wrapT,format:gradient.format,type:gradient.type,colorSpace:gradient.colorSpace,generateMipmaps:gradient.generateMipmaps,sourceURL:null,policy}};
}
function witness(id='airshow'){
 const urls=id==='marina'?['stucco','timber','stone'].flatMap(surface=>['albedo','normal','arm'].map(kind=>`./textures/coast/${surface}-${kind}.webp`)):[`./textures/geology/${id}-albedo.webp`,`./textures/geology/${id}-normal.webp`,`./textures/geology/${id}-orm.webp`];
 const hdr=`./textures/environments/${id}-ibl-${hash.slice(0,12)}.hdr`,skyHash='b'.repeat(64),sky=`./textures/environments/${id}-sky-${skyHash.slice(0,12)}.webp`,absolute=url=>new URL(url,baseURL).href;
 const texture={isTexture:true,url:absolute(sky),width:2048,height:1024,dataTexture:false,dataLength:0,linearRadiance:false,sourceSHA256:skyHash,encoding:'rgbm',rgbmRange:16,colorSpace:'',format:1023,type:1009,premultiplyAlpha:false,flipY:false,imageBitmap:true,bitmapDecode:{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}};
 return{options:{baseURL,atmospheres:{environments:{[id]:{files:{sky:{url:sky,sha256:skyHash,dimensions:[2048,1024],encoding:{kind:'rgbm',range:16}},lighting:{url:hdr,sha256:hash,dimensions:[512,256]}}}}},precache:{packsVersion:1,assets:[hdr,sky,...urls],packs:{['environment:'+id]:{requirements:{sky,lighting:hdr,surfaces:urls}}}}},proof:{programme:{environment:id==='airshow'?'boardwalk':id},state:{id,assets:'ready',stage:{id,status:'ready',residentCount:1,skyUrl:sky,lightingUrl:hdr},world:{activeId:id,activePacks:1,building:false,pack:{environmentId:id,disposed:false,assets:{expected:urls.length,loaded:urls.length,failed:[],urls}}}},root:{attached:true,children:1,environmentId:id},actual:{meshes:4,triangles:400,textures:urls.map(url=>({isTexture:true,url:absolute(url),width:512,height:512}))},sky:texture,skyDecodeRange:16,bitmapDecodeSupported:true,lighting:{isTexture:true,width:384,height:512,url:absolute(hdr),sourceSHA256:hash,sourceDimensions:[512,256],generatedPMREM:true,renderTargetTexture:true,mapping:306},waterSkyReferences:[{sameAsDome:true,hasSkyMap:1,rgbmRange:16}],sceneId:id,gameAssets:'ready'}};
}
test('native environment gate accepts the real RGBM2k/IBL512 contract and rejects stale selected-world evidence',()=>{
 for(const id of ids){const {proof,options}=witness(id);assert.equal(verifyActiveEnvironment(proof,options),proof);}
 for(const edit of [p=>{p.root.children=2;},p=>{p.state.stage.id='marina';},p=>{p.state.world.pack.environmentId='marina';},p=>{p.actual.meshes=0;},p=>{p.state.stage.residentCount=2;}]){const {proof,options}=witness();edit(proof);assert.throws(()=>verifyActiveEnvironment(proof,options));}
});
test('native gate requires real RGBM channels, observed bitmap decode, shared water decoder and generated PMREM',()=>{
 for(const edit of [p=>{p.sky.sourceSHA256='c'.repeat(64);},p=>{p.sky.url=baseURL+'textures/environments/marina.webp';},p=>{p.sky.linearRadiance=true;},p=>{p.sky.width=1024;p.sky.height=512;},p=>{p.sky.dataTexture=true;},p=>{p.sky.premultiplyAlpha=true;},p=>{p.sky.colorSpace='srgb';},p=>{p.sky.type=1016;},p=>{p.sky.rgbmRange=8;},p=>{p.skyDecodeRange=0;},p=>{p.sky.imageBitmap=false;},p=>{p.sky.bitmapDecode=null;},p=>{p.sky.bitmapDecode.premultiplyAlpha='premultiply';},p=>{p.sky.bitmapDecode.colorSpaceConversion='default';},p=>{p.waterSkyReferences[0].rgbmRange=0;},p=>{p.actual.textures[0].width=1;},p=>{p.actual.textures.pop();},p=>{p.waterSkyReferences[0].sameAsDome=false;},p=>{p.lighting.isTexture=false;},p=>{p.lighting.generatedPMREM=false;},p=>{p.lighting.renderTargetTexture=false;},p=>{p.lighting.mapping=303;},p=>{p.lighting.sourceDimensions=[1024,512];},p=>{p.lighting.sourceSHA256='c'.repeat(64);}]){const {proof,options}=witness();edit(proof);assert.throws(()=>verifyActiveEnvironment(proof,options));}
});
test('a WebP without RGBM metadata cannot bypass the decoder/range/hash gate',()=>{
 for(const edit of [asset=>delete asset.encoding,asset=>asset.encoding.kind='display-srgb',asset=>asset.encoding.range=32]){const {proof,options}=witness();edit(options.atmospheres.environments.airshow.files.sky);assert.throws(()=>verifyActiveEnvironment(proof,options));}
});
test('matching zero ranges cannot disable RGBM decoding while claiming readiness',()=>{
 const {proof,options}=witness();options.atmospheres.environments.airshow.files.sky.encoding.range=0;proof.sky.rgbmRange=0;proof.skyDecodeRange=0;proof.waterSkyReferences[0].rgbmRange=0;
 assert.throws(()=>verifyActiveEnvironment(proof,options),/multiplier range/);
});
function cartoonWitness(id='marina'){
 const w=witness(id),p=w.proof,pack=p.state.world.pack,registry=w.options.precache.packs['environment:'+id],profile='swift13-cartoon-albedo-v1';
 const surfaces=pack.assets.urls.filter(url=>url.endsWith('-albedo.webp'));
 pack.assets={...pack.assets,urls:surfaces,expected:surfaces.length,loaded:surfaces.length,materialProfile:profile};
 pack.surfaceProfile={id:profile,materialType:'MeshStandardMaterial',activeTextureKinds:['albedo'],normalMaps:false,roughnessMaps:false,aoMaps:false,proceduralReliefMaps:false,vertexColors:true};
 registry.materialProfile=profile;registry.requirements.surfaces=surfaces;registry.requirements.surfaceProfile=profile;registry.requirements.surfaceKinds=['albedo'];registry.requirements.surfaceMaterialType='MeshStandardMaterial';
 w.options.precache.assets=w.options.precache.assets.filter(url=>!/-normal\.webp$|-arm\.webp$|-orm\.webp$/.test(url));
 p.actual.textures=p.actual.textures.filter(row=>row.url.endsWith('-albedo.webp'));
 p.actual.surfaceMaterials=p.actual.textures.map(map=>({type:'MeshStandardMaterial',profile,vertexColors:true,map,normalMap:false,roughnessMap:false,aoMap:false,bumpMap:false}));
 return w;
}
test('current cartoon profile proves actual albedo-only 3/1/1 materials while preserving HDR/geometry readiness',()=>{
 for(const id of ids){const w=cartoonWitness(id);w.proof.actual.surfaceMaterials.push({type:'MeshStandardMaterial',profile:null,vertexColors:false,map:null,normalMap:false,roughnessMap:false,aoMap:false,bumpMap:false},{type:'MeshStandardMaterial',profile:null,vertexColors:true,map:{url:null,dataTexture:true,dataLength:512},normalMap:false,roughnessMap:false,aoMap:false,bumpMap:false});assert.equal(verifyActiveEnvironment(w.proof,w.options),w.proof);}
});
test('cartoon profile rejects missing declarations, invisible material labels, packed maps and false vertex-colour use',()=>{
 for(const edit of [
  w=>delete w.proof.state.world.pack.surfaceProfile,
  w=>w.options.precache.packs['environment:marina'].requirements.surfaceProfile='old',
  w=>w.proof.state.world.pack.assets.materialProfile='old',
  w=>w.proof.state.world.pack.surfaceProfile.normalMaps=true,
  w=>w.proof.state.world.pack.surfaceProfile.proceduralReliefMaps=true,
  w=>w.proof.actual.surfaceMaterials=[],
  w=>w.proof.actual.surfaceMaterials[0].profile='unapplied-label',
  w=>w.proof.actual.surfaceMaterials.forEach(m=>m.vertexColors=false),
  ...['normalMap','roughnessMap','aoMap','bumpMap'].map(slot=>w=>w.proof.actual.surfaceMaterials[0][slot]=true),
 ]){const w=cartoonWitness();edit(w);assert.throws(()=>verifyActiveEnvironment(w.proof,w.options));}
});
function nativePalmCanvasWitness(){
 const w=cartoonWitness('marina');
 w.proof.actual.surfaceMaterials.push({type:'MeshStandardMaterial',profile:null,vertexColors:false,palmFrond:true,palmTimeValue:0,palmProgramCacheKey:'coast-palm-frond-v2',map:{url:null,dataTexture:false,dataLength:0,canvasTexture:true,canvasElement:true,width:512,height:1024},normalMap:false,roughnessMap:false,aoMap:false,bumpMap:false});
 return w;
}
test('actual historical palm canvas shader is valid local albedo in the cartoon profile',()=>{
 const w=nativePalmCanvasWitness();assert.equal(verifyActiveEnvironment(w.proof,w.options),w.proof);
});
test('native reader derives palm canvas ownership from the actual image instance and shader fields',()=>{
 class NativeCanvas{constructor(){this.width=512;this.height=1024;}}
 const image=new NativeCanvas(),map={isTexture:true,isCanvasTexture:true,image,userData:{}},material={isMeshStandardMaterial:true,type:'MeshStandardMaterial',userData:{palmTime:{value:0}},map,customProgramCacheKey:()=> 'coast-palm-frond-v2'};
 const mesh={isMesh:true,geometry:{index:{count:3},attributes:{position:{count:3}}},material},root={children:[],traverse:fn=>fn(mesh)},scene={getObjectByName:()=>null,userData:{}};root.parent=scene;
 const context={HTMLCanvasElement:NativeCanvas,window:{},document:{documentElement:{dataset:{}}},__game:{inspectFrame:()=>({scene,environment:root}),environment:()=>({}),showProgramme:()=>({snapshot:{}})}};
 const observe=()=>JSON.parse(JSON.stringify(vm.runInNewContext(`(${readActiveEnvironment.toString()})()`,context))).actual.surfaceMaterials[0];
 const actual=observe();assert.equal(actual.palmFrond,true);assert.equal(actual.palmTimeValue,0);assert.equal(actual.palmProgramCacheKey,'coast-palm-frond-v2');assert.equal(actual.map.canvasTexture,true);assert.equal(actual.map.canvasElement,true);assert.deepEqual([actual.map.width,actual.map.height],[512,1024]);assert.equal(actual.map.url,null);
 const valid=nativePalmCanvasWitness();valid.proof.actual.surfaceMaterials[valid.proof.actual.surfaceMaterials.length-1]=actual;verifyActiveEnvironment(valid.proof,valid.options);
 map.image={width:512,height:1024};assert.equal(observe().map.canvasElement,false,'metadata-sized plain image cannot claim native canvas ownership');
 material.userData.palmTime.value=NaN;assert.equal(observe().palmFrond,false,'declared palm cache key cannot replace the actual finite animation uniform');
});
test('palm flag alone, orphan canvas, downloaded texture, wrong dimensions and relief slots cannot claim the native canvas path',()=>{
 for(const edit of [
  m=>delete m.palmTimeValue,m=>m.palmTimeValue=NaN,m=>m.palmProgramCacheKey='fake-palm',m=>m.palmFrond=false,
  m=>m.map.canvasTexture=false,m=>m.map.canvasElement=false,m=>m.map.dataTexture=true,
  m=>m.map.width=256,m=>m.map.height=512,m=>m.map.width=0,
  m=>m.map.url=baseURL+'textures/coast/foreign-albedo.webp',
  ...['normalMap','roughnessMap','aoMap','bumpMap'].map(slot=>m=>m[slot]=true),
 ]){const w=nativePalmCanvasWitness();edit(w.proof.actual.surfaceMaterials.at(-1));assert.throws(()=>verifyActiveEnvironment(w.proof,w.options));}
});
test('bitmap QA observes options actually passed to the real decoder and keeps its returned bitmap',async()=>{
 const bitmap={},blob={size:4,type:'image/webp'},calls=[],window={createImageBitmap:function(...args){calls.push(args);return Promise.resolve(bitmap);}},context=vm.createContext({window});
 vm.runInContext(`(${observeImageBitmapDecodes.toString()})()`,context);const wrapped=window.createImageBitmap;
 const options={imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'},result=await window.createImageBitmap(blob,options);
 assert.equal(result,bitmap);assert.equal(calls.length,1);assert.equal(calls[0][0],blob);assert.equal(calls[0][1],options);
 assert.deepEqual(JSON.parse(JSON.stringify(window.__trapezeBitmapDecodes.get(bitmap))),options);
 vm.runInContext(`(${observeImageBitmapDecodes.toString()})()`,context);assert.equal(window.createImageBitmap,wrapped,'the native QA observer wrapped the decoder twice');
});
test('playable character must identify the current source model independently of its illustrated selection card',()=>{
 const paths=CHARACTER_TEXTURE_KINDS.map(kind=>`/trapeze/textures/characters/marc-${kind}.webp?v=abc123def456`),runtime={character:'marc',identityHash:hash,modelIdentityHash:hash,selectionArtHash:"d".repeat(64),characterTextures:'ready',textureCount:paths.length,paths,dimensions:Object.fromEntries(paths.map(url=>[url,[CHARACTER_TEXTURE_SIZE,CHARACTER_TEXTURE_SIZE]])),materials:['face','native-body-skin','native-hair','native-garment'].map(materialWitness),facePigmentation:facePigmentationWitness(),skinSurfaceResponse:skinSurfaceWitness()};
 verifyRuntimeCharacter(runtime,'marc');assert.throws(()=>verifyRuntimeCharacter({...runtime,identityHash:null},'marc'));assert.throws(()=>verifyRuntimeCharacter({...runtime,identityHash:'b'.repeat(64)},'marc'));
 assert.throws(()=>verifyRuntimeCharacter({...runtime,textureCount:5},'marc'),'obsolete five-map readiness must fail');
 assert.throws(()=>verifyRuntimeCharacter({...runtime,paths:[...paths,'/trapeze/textures/characters/marc-top.webp?v=abc123def456']},'marc'),'inactive cloth atlas must fail');
 for(const [label,edit] of[
  ['2x2 map',p=>{p.dimensions[p.paths[0]]=[2,2];}],
  ['missing height',p=>{p.dimensions[p.paths[0]]=[512];}],
  ['empty dimensions',p=>{p.dimensions[p.paths[0]]=[];}],
  ['retired 1024 map',p=>{p.dimensions[p.paths[0]]=[1024,1024];}],
  ['non-square map',p=>{p.dimensions[p.paths[0]]=[512,256];}],
  ['Toon and Standard flags',p=>{p.materials[0].isMeshToonMaterial=true;p.materials[0].isMeshStandardMaterial=true;}],
  ['Physical and Standard flags',p=>{p.materials[0].isMeshPhysicalMaterial=true;p.materials[0].isMeshStandardMaterial=true;}],
  ['missing observed flag',p=>{delete p.materials[0].isMeshPhysicalMaterial;}],
  ['non-boolean observed flag',p=>{p.materials[0].isMeshPhysicalMaterial=0;}],
  ...(CHARACTER_RENDER_MODE==='toon'?[
   ['retained R8 falsely claimed active',p=>{p.materials[0].regionalRoughness.consumed=true;}],
   ['per-material gradient instead of the shared ramp',p=>{p.materials[0].gradientMap.uuid='foreign-gradient-instance';}],
  ]:[]),
 ]){const wrong=structuredClone(runtime);edit(wrong);assert.throws(()=>verifyRuntimeCharacter(wrong,'marc'),label);}
});

test('radiance response is either historical identity absence or exact shared stage/dome/water/PMREM values',()=>{
 const make=()=>{const x=witness();const r=[.82,1.10,1.25,1.26];x.proof.state.stage.radianceResponse=r;x.proof.skyRadianceResponse=[...r];x.proof.sky.radianceResponse=[...r];x.proof.lighting.radianceResponse=[...r];x.proof.waterSkyReferences[0].radianceResponse=[...r];return x;};
 const good=make();verifyActiveEnvironment(good.proof,good.options);
 for(const change of[p=>p.skyRadianceResponse[0]+=.01,p=>p.lighting.radianceResponse=null,p=>p.waterSkyReferences[0].radianceResponse[3]+=.01,p=>delete p.state.stage.radianceResponse,p=>p.state.stage.radianceResponse=[1,1,1,Infinity]]){const x=make();change(x.proof);assert.throws(()=>verifyActiveEnvironment(x.proof,x.options));}
});
