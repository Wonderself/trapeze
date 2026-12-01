import assert from 'node:assert/strict';
import {historicalCharacterAssetContract} from './character_asset_contract.mjs';
const Toon=historicalCharacterAssetContract('cartoon-09-soft-lit-toon-01');
import test from 'node:test';
import vm from 'node:vm';
import{readRuntimeCharacter}from './routine_browser.mjs';
const policy='soft-diffuse-shelves-c09-v1',R8='wholegame06-regional-roughness-r8-v1';
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
function gradient(){const bytes=[];for(let i=0;i<256;i++){const d=i/255*2-1,r=Math.round(255*(.06+.23*smooth(-.45,-.05,d)+.29*smooth(.08,.34,d)+.23*smooth(.38,.65,d)+.14*smooth(.71,.94,d)));bytes.push(r,r,r,255);}return{uuid:'actual-shared-gradient-fixture',isDataTexture:true,width:256,height:1,arrayType:'Uint8Array',byteLength:1024,bytes,minFilter:1006,magFilter:1006,wrapS:1001,wrapT:1001,format:1023,type:1009,colorSpace:'',generateMipmaps:false,sourceURL:null,policy};}
export function valid(contract=Toon){
 const count=400,colorBytes=Array(count*3).fill(255),roughnessBytes=Array(count).fill(179);for(let i=150;i<300;i++){colorBytes[i*3+1]=250;colorBytes[i*3+2]=252;roughnessBytes[i]=170;}
 const shared={character:'marc',vertexCount:count,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',attributeNormalized:true,attributeCount:count,positionCount:count,sculptSourceSHA256:'a'.repeat(64),protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};
 const facePigmentation={...shared,policy:'wholegame06-warm-neutral-neck-rgb8-v1',itemSize:3,byteLength:count*3,attributeByteLength:count*3,colorBytes};
 const skinSurfaceResponse={...shared,policy:R8,attribute:'skinRoughness',storage:'Uint8 R, PBR roughness',baseRoughness:.70,itemSize:1,byteLength:count,attributeByteLength:count,roughnessBytes};
 const kinds=['face','native-body-skin','native-hair','native-garment','eye-sclera','eye-iris','eye-pupil','eye-cornea'];
 const materials=kinds.map(surfaceKind=>{const type=contract.expectedCharacterMaterialType(surfaceKind),face=surfaceKind==='face',body=surfaceKind==='native-body-skin',toon=type==='MeshToonMaterial';return{surfaceKind,type,isMeshToonMaterial:toon,isMeshStandardMaterial:type==='MeshStandardMaterial',isMeshPhongMaterial:type==='MeshPhongMaterial',isMeshBasicMaterial:type==='MeshBasicMaterial',isMeshPhysicalMaterial:false,vertexColors:face,normalMap:false,roughnessMap:false,bumpMap:false,roughness:toon?null:.70,gradientMap:toon?gradient():null,shadingPolicy:toon?policy:null,environmentIBL:toon?false:null,toonCompiled:toon?{policy,realToonLighting:true,sharedGradient:true}:null,emissive:[0,0,0],toneMapped:true,regionalRoughness:toon&&(face||body)?{generated:face,consumed:false,reason:'retained data only'}:null,gpuSkinRoughnessLocation:toon?-1:null,skinSurfaceResponse:!toon&&face?{policy:R8,attribute:'skinRoughness'}:null,skinSurfaceCompiled:!toon&&face?{policy:R8,attribute:'skinRoughness',afterRoughnessMap:true,normalShaderUnchanged:true}:null,skinRoughnessAttribute:face?{arrayType:'Uint8Array',itemSize:1,normalized:true,count,byteLength:count}:null};});
 const paths=contract.requiredCharacterTextureFiles('marc').map(f=>'/textures/characters/'+f+'?v=123456abcdef');
 return{character:'marc',paths,characterTextures:'ready',textureCount:2,dimensions:Object.fromEntries(paths.map(p=>[p,[512,512]])),requestedCharacterURLs:paths,facePigmentation,skinSurfaceResponse,materials};
}
function check(name,fn){test(name,fn);}
check('real mixed material declarations and retained R8+activeRGB8',()=>Toon.verifyRuntimeCharacterAssets(valid(),'marc'));
function reject(name,mutate,contract=Toon){check(name,()=>{const p=valid(contract);mutate(p);assert.throws(()=>contract.verifyRuntimeCharacterAssets(p,'marc'));});}
reject('Toon cannot be a relabelled Standard factory',p=>{p.materials[0].type='MeshStandardMaterial';p.materials[0].isMeshStandardMaterial=true;});
reject('optical classes remain Standard/Basic/Phong',p=>{p.materials[4].type='MeshToonMaterial';p.materials[4].isMeshToonMaterial=true;});
reject('missing actual gradient',p=>p.materials[0].gradientMap=null);
reject('not one shared gradient',p=>p.materials[1].gradientMap.uuid='another-actual-gradient');
reject('wrong gradient dimensions',p=>p.materials[0].gradientMap.width=32);
reject('wrong gradient storage',p=>p.materials[0].gradientMap.arrayType='Float32Array');
reject('wrong gradient byte count',p=>p.materials[0].gradientMap.byteLength=256);
reject('wrong gradient filter',p=>p.materials[0].gradientMap.minFilter=1003);
reject('gradient cannot have mip chain',p=>p.materials[0].gradientMap.generateMipmaps=true);
reject('gradient cannot be a downloaded fifth file',p=>p.materials[0].gradientMap.sourceURL='/textures/characters/ramp.webp');
reject('gradient must retain neutral grayscale',p=>p.materials[0].gradientMap.bytes[5]--);
reject('constant white gradient is not declared curve',p=>p.materials[0].gradientMap.bytes.fill(255));
reject('gradient cannot fall backward',p=>{p.materials[0].gradientMap.bytes.splice(400,4,15,15,15,255);});
reject('RGB8 source remains mandatory under Toon',p=>p.facePigmentation.sourceSHA256='b'.repeat(64));
reject('RGB8 still cannot tint neck',p=>p.facePigmentation.colorBytes[0]=254);
reject('R8 retained data cannot be a wrong master',p=>p.skinSurfaceResponse.sourceSHA256='b'.repeat(64));
reject('R8 cannot be reported consumed by Toon',p=>p.materials[0].regionalRoughness.consumed=true);
reject('R8 must be inactive in actual Toon program',p=>p.materials[0].gpuSkinRoughnessLocation=3);
reject('Toon must not advertise a PBR roughness hook',p=>p.materials[0].skinSurfaceCompiled={policy:R8});
reject('real compiled Toon shader is required',p=>p.materials[0].toonCompiled=null);
reject('hidden emissive fill prohibited',p=>p.materials[0].emissive=[.1,.1,.1]);
reject('Toon IBL claim prohibited',p=>p.materials[0].environmentIBL=true);
reject('same two512 files, no retired map exceptions',p=>p.paths.push('/textures/characters/marc-top.webp?v=123456abcdef'));

test('native reader observes actual gradient/attributes and rejects stale metadata labels (CPU WebGL stub)',()=>{
const runtime=valid(),g={userData:{facePigmentation:{...runtime.facePigmentation,arrayType:'Float32Array',attributeCount:999},skinSurfaceResponse:{...runtime.skinSurfaceResponse,arrayType:'Float32Array',attributeCount:999},sculpt:{sourceSHA256:'a'.repeat(64)}},attributes:{position:{count:400,getY:i=>i<150?-.135:.1,getZ:i=>i>=350?.065:.2},color:{array:Uint8Array.from(runtime.facePigmentation.colorBytes),itemSize:3,normalized:true,count:400},skinRoughness:{array:Uint8Array.from(runtime.skinSurfaceResponse.roughnessBytes),itemSize:1,normalized:true,count:400}}};
const materials=runtime.materials.map(m=>{const out={...m,emissive:{toArray:()=>[...m.emissive]},userData:{surfaceKind:m.surfaceKind,shadingPolicy:m.shadingPolicy,environmentIBL:m.environmentIBL,toonCompiled:m.toonCompiled,regionalRoughness:m.regionalRoughness,skinSurfaceResponse:m.skinSurfaceResponse,skinSurfaceCompiled:m.skinSurfaceCompiled}};if(m.gradientMap){const a=m.gradientMap;out.gradientMap={...a,isTexture:true,image:{width:a.width,height:a.height,data:Uint8Array.from(a.bytes)},userData:{policy:a.policy,nominalBytes:1}};}return out;});
for(const[kind,file]of[['face','marc-face-color.webp'],['native-hair','marc-hair.webp']]){const m=materials.find(m=>m.surfaceKind===kind);m.map={isTexture:true,image:{width:512,height:512},userData:{sourceUrl:'https://game.test/textures/characters/'+file+'?v=123456abcdef'}};}
let glReads=0;const hero={userData:{char:'marc',identityHash:'c'.repeat(64),face:{geometry:g}},traverse(fn){for(const m of materials)fn({isMesh:true,geometry:m.surfaceKind==='face'?g:{userData:{},attributes:{}},material:m});}};
const context={__game:{inspectFrame:()=>({hero,renderer:{properties:{get:()=>({currentProgram:{program:{actualProgram:true}}})},getContext:()=>({getAttribLocation:(p,n)=>{assert(p.actualProgram);assert.equal(n,'skinRoughness');glReads++;return-1;}})}}),boot:()=>({})},document:{baseURI:'https://game.test/',querySelector:()=>({dataset:{modelIdentityHash:'c'.repeat(64)}}),documentElement:{dataset:{characterTextures:'ready',characterTextureCount:'2'}}},performance:{getEntriesByType:()=>runtime.paths.map(name=>({name}))},URL};
const seen=JSON.parse(JSON.stringify(vm.runInNewContext('('+readRuntimeCharacter.toString()+')()',context)));Toon.verifyRuntimeCharacterAssets(seen,'marc');assert.equal(seen.facePigmentation.arrayType,'Uint8Array');assert.equal(seen.facePigmentation.attributeCount,400);assert.equal(seen.skinSurfaceResponse.attributeCount,400);assert.equal(seen.materials[0].gradientMap.byteLength,1024);assert.equal(seen.materials[0].gpuSkinRoughnessLocation,-1);assert(glReads>0);

});
