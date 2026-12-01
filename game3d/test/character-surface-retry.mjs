// Historical authored-render reference; active Pixel14 is verified separately.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as THREE from 'three';
import {CHARACTER_RENDER_PROFILE,CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,CHARACTER_TEXTURE_SIZE,expectedCharacterTextureCount,requiredCharacterTextureFiles} from '../src/legacy-character-render-profile.js';
import {historicalCharacterAssetContract} from '../../tools/character_asset_contract.mjs';
const {captureCharacterTextureCount,verifyCharacterTextureRequests,verifyRuntimeCharacterAssets,expectedCharacterMaterialType}=historicalCharacterAssetContract('cartoon-09-soft-lit-toon-01');
import {createHero} from '../src/player.js';

function webpDimensions(bytes){
 assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
 for(let offset=12;offset+8<=bytes.length;){
  const kind=bytes.toString('ascii',offset,offset+4),size=bytes.readUInt32LE(offset+4),start=offset+8;
  assert(start+size<=bytes.length,'truncated WebP chunk');
  if(kind==='VP8X'){assert(size>=10);return[1+bytes.readUIntLE(start+4,3),1+bytes.readUIntLE(start+7,3)];}
  if(kind==='VP8 '){assert(size>=10);assert.equal(bytes.toString('hex',start+3,start+6),'9d012a');return[bytes.readUInt16LE(start+6)&0x3fff,bytes.readUInt16LE(start+8)&0x3fff];}
  if(kind==='VP8L'){assert(size>=5);assert.equal(bytes[start],0x2f);const bits=bytes.readUInt32LE(start+1);return[1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];}
  offset=start+size+(size&1);
 }
 throw Error('WebP dimensions missing');
}
async function localFileTexture(url){
 const file=new URL(url,'https://game.test/').pathname.split('/').pop();
 const bytes=await readFile(new URL('../public/textures/characters/'+file,import.meta.url));
 const [width,height]=webpDimensions(bytes);assert.deepEqual([width,height],[CHARACTER_TEXTURE_SIZE,CHARACTER_TEXTURE_SIZE],`${file}: actual encoded dimensions disagree with the active profile`);
 // Encoded dimensions and actual local bytes, with a controlled CPU image.
 // This is not browser image decode, GPU upload or native readiness proof.
 const map=new THREE.Texture({src:new URL(url,'https://game.test/').href,width,height});map.userData.file=file;return map;
}

test('selected profile atlases retry without reloading ready users or downloading retired maps',async()=>{
 const originalLoader=THREE.TextureLoader.prototype.loadAsync,originalDocument=globalThis.document;
 const requests=new Map(),failOnce=new Set(['marc-hair.webp','claire-face-color.webp']),loaded=[];
 globalThis.document={};
 THREE.TextureLoader.prototype.loadAsync=async function(url){
  const file=new URL(url,'https://game.test/').pathname.split('/').pop();requests.set(file,(requests.get(file)||0)+1);
  if(failOnce.delete(file))throw Error(`Temporary download failure: ${file}`);
  const map=await localFileTexture(url);
  const record={map,file,disposed:0};map.addEventListener('dispose',()=>record.disposed++);loaded.push(record);return map;
 };
 try{
  const surfaces=await import('../src/character-surfaces.js');
  const face=surfaces.makeFaceMaterial('marc'),body=surfaces.makeBodySkinMaterial('marc'),hair=surfaces.makeNativeHairMaterial('marc');
  const top=surfaces.makeGarmentMaterial('marc-top'),bottom=surfaces.makeGarmentMaterial('marc-bottom');
  for(const m of[face,body,hair,top,bottom])assert(m instanceof THREE[expectedCharacterMaterialType(m.userData.surfaceKind)]);
  for(const m of[top,bottom]){assert.equal(m.map,null);assert.equal(!!m.normalMap,false);assert.equal(!!m.roughnessMap,false);}
  const facePlaceholder=face.map,hairPlaceholder=hair.map,disposed=new Map([[facePlaceholder,0],[hairPlaceholder,0]]);
  for(const map of disposed.keys())map.addEventListener('dispose',()=>{assert(![face.map,body.map,hair.map].includes(map),'attached placeholder disposed before replacement');disposed.set(map,disposed.get(map)+1);});
  const failed=await surfaces.prepareCharacterSurfaces();
  assert.equal(failed.mode,CHARACTER_RENDER_MODE);assert.equal(failed.expected,expectedCharacterTextureCount());assert.equal(failed.loaded,expectedCharacterTextureCount()-2);assert.equal(failed.failed.length,2);
  assert.equal(disposed.get(facePlaceholder),1);assert.equal(disposed.get(hairPlaceholder),0);
  const readyFace=face.map;let readyDisposed=0;readyFace.addEventListener('dispose',()=>readyDisposed++);const beforeRetry=new Map(requests);
  const [a,b]=await Promise.all([surfaces.prepareCharacterSurfaces('marc',{retryFailed:true}),surfaces.prepareCharacterSurfaces(['marc'],{retryFailed:true})]);
  for(const result of[a,b]){assert.equal(result.loaded,expectedCharacterTextureCount('marc'));assert.equal(result.expected,expectedCharacterTextureCount('marc'));assert.deepEqual(result.failed,[]);}
  assert.equal(requests.get('marc-hair.webp'),beforeRetry.get('marc-hair.webp')+1,'one shared retry for the failed map');
  assert.equal(requests.get('marc-face-color.webp'),1,'ready face must not reload');assert.equal(requests.get('claire-face-color.webp'),1,'Marc retry cannot touch Claire');
  assert.equal(face.map,readyFace);assert.equal(body.map,face.map);assert.equal(readyDisposed,0);assert.equal(hair.map.userData.file,'marc-hair.webp');
  assert([...disposed.values()].every(count=>count===1),'replaced placeholders released exactly once');
  const readyCalls=[...requests];await surfaces.prepareCharacterSurfaces('marc',{retryFailed:true});assert.deepEqual([...requests],readyCalls);
  const partial=await surfaces.prepareCharacterSurfaces();assert.equal(partial.loaded,expectedCharacterTextureCount()-1);assert.equal(partial.failed.length,1);
  const claire=await surfaces.prepareCharacterSurfaces('claire',{retryFailed:true});assert.equal(claire.loaded,expectedCharacterTextureCount('claire'));assert.deepEqual(claire.failed,[]);
  assert.equal(requests.get('claire-face-color.webp'),2);assert.equal(requests.get('claire-hair.webp'),1);assert.equal(readyDisposed,0);
  assert.deepEqual([...requests.keys()].sort(),requiredCharacterTextureFiles().sort());
  verifyCharacterTextureRequests([...requests.keys()].map(file=>'./textures/characters/'+file));
  assert.deepEqual(surfaces.characterSurfaceStats().garments,[]);assert.equal(loaded.filter(item=>item.disposed).length,0,'no successful file map was discarded');
 }finally{THREE.TextureLoader.prototype.loadAsync=originalLoader;if(originalDocument===undefined)delete globalThis.document;else globalThis.document=originalDocument;}
});

test('actual actor constructors attach only profile file maps and genuine profile-declared skin/hair/garments',async()=>{
 const originalLoader=THREE.TextureLoader.prototype.loadAsync,originalDocument=globalThis.document;
 globalThis.document={};THREE.TextureLoader.prototype.loadAsync=localFileTexture;
 try{
 const surfaces=await import('../src/character-surfaces.js');
 const prepared=await surfaces.prepareCharacterSurfaces(undefined,{retryFailed:true});
 assert.equal(prepared.loaded,expectedCharacterTextureCount());assert.deepEqual(prepared.failed,[]);
 for(const character of['marc','claire']){
  const h=createHero(character),files=new Set(),kinds=new Set();
  h.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){
   const kind=m.userData.surfaceKind;if(['face','native-body-skin','native-hair','native-garment'].includes(kind)){kinds.add(kind);assert(m instanceof THREE[expectedCharacterMaterialType(kind)],`${kind}: ${m.type}`);assert.equal(!!m.normalMap,false);assert.equal(!!m.roughnessMap,false);assert.equal(!!m.bumpMap,false);}
   if(kind==='native-garment')assert.equal(m.map,null);
   for(const t of Object.values(m))if(t?.isTexture){const url=t.userData?.sourceUrl||t.image?.currentSrc||t.image?.src;if(url&&new URL(url,'http://local').pathname.includes('/textures/characters/')){files.add(new URL(url,'http://local').pathname.split('/').pop());assert.deepEqual(t.userData.sourceDimensions,[CHARACTER_TEXTURE_SIZE,CHARACTER_TEXTURE_SIZE]);}}
  }});
  assert.deepEqual([...files].sort(),requiredCharacterTextureFiles(character).sort());assert.equal(files.size,expectedCharacterTextureCount(character));
  for(const kind of['face','native-body-skin','native-hair','native-garment'])assert(kinds.has(kind));
 }
 }finally{THREE.TextureLoader.prototype.loadAsync=originalLoader;if(originalDocument===undefined)delete globalThis.document;else globalThis.document=originalDocument;}
});

const facePigmentationWitness=(character='marc')=>{const count=400,colorBytes=Array(count*3).fill(255);for(let i=150;i<300;i++){colorBytes[i*3+1]=250;colorBytes[i*3+2]=252;}return{policy:'wholegame06-warm-neutral-neck-rgb8-v1',character,vertexCount:count,byteLength:count*3,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:3,attributeNormalized:true,attributeCount:count,attributeByteLength:count*3,positionCount:count,sculptSourceSHA256:'a'.repeat(64),colorBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};};
const skinSurfaceWitness=(character='marc',count=400)=>{const roughnessBytes=Array(count).fill(179);for(let i=150;i<300;i++)roughnessBytes[i]=170;return{policy:'wholegame06-regional-roughness-r8-v1',character,attribute:'skinRoughness',storage:'Uint8 R, PBR roughness',baseRoughness:.70,vertexCount:count,byteLength:count,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:1,attributeNormalized:true,attributeCount:count,attributeByteLength:count,positionCount:count,sculptSourceSHA256:'a'.repeat(64),roughnessBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};};
const surfaceMaterialWitness=(surfaceKind,count=400)=>{const face=surfaceKind==='face',policy='wholegame06-regional-roughness-r8-v1';return{roughness:.70,skinSurfaceResponse:face?{policy,attribute:'skinRoughness'}:null,skinSurfaceCompiled:face?{policy,attribute:'skinRoughness',afterRoughnessMap:true,normalShaderUnchanged:true}:null,skinRoughnessAttribute:face?{arrayType:'Uint8Array',itemSize:1,normalized:true,count,byteLength:count}:null};};
const proof=()=>{const paths=requiredCharacterTextureFiles('marc').map(file=>'/textures/characters/'+file+'?v=123456abcdef');return{paths,characterTextures:'ready',textureCount:expectedCharacterTextureCount('marc'),dimensions:Object.fromEntries(paths.map(p=>[p,[CHARACTER_TEXTURE_SIZE,CHARACTER_TEXTURE_SIZE]])),materials:['face','native-body-skin','native-hair','native-garment'].map(surfaceKind=>{const type=expectedCharacterMaterialType(surfaceKind),toon=type==='MeshToonMaterial';return{surfaceKind,type,isMeshToonMaterial:toon,isMeshStandardMaterial:type==='MeshStandardMaterial',isMeshPhongMaterial:type==='MeshPhongMaterial',isMeshBasicMaterial:type==='MeshBasicMaterial',isMeshPhysicalMaterial:false,vertexColors:surfaceKind==='face',normalMap:false,roughnessMap:false,bumpMap:false,...surfaceMaterialWitness(surfaceKind),...(toon?toonMaterialWitness(surfaceKind):{})};}),requestedCharacterURLs:paths,facePigmentation:facePigmentationWitness(),skinSurfaceResponse:skinSurfaceWitness()};};
function toonMaterialWitness(kind){
 const policy='soft-diffuse-shelves-c09-v1',smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},bytes=[];
 for(let i=0;i<256;i++){const d=i/255*2-1,v=Math.round(255*(.06+.23*smooth(-.45,-.05,d)+.29*smooth(.08,.34,d)+.23*smooth(.38,.65,d)+.14*smooth(.71,.94,d)));bytes.push(v,v,v,255);}
 return{roughness:null,skinSurfaceResponse:null,skinSurfaceCompiled:null,regionalRoughness:['face','native-body-skin'].includes(kind)?{generated:kind==='face',consumed:false}:null,gpuSkinRoughnessLocation:-1,shadingPolicy:policy,environmentIBL:false,toonCompiled:{policy,realToonLighting:true,sharedGradient:true},emissive:[0,0,0],toneMapped:true,gradientMap:{uuid:'synthetic-shared-ramp',isDataTexture:true,width:256,height:1,arrayType:'Uint8Array',byteLength:1024,bytes,minFilter:1006,magFilter:1006,wrapS:1001,wrapT:1001,format:1023,type:1009,colorSpace:'',generateMipmaps:false,sourceURL:null,policy}};
}
test('browser contract rejects fake counts, retired attachments/downloads, missing files and false material labels',()=>{
 verifyRuntimeCharacterAssets(proof(),'marc');
 for(const change of[
  p=>{p.textureCount=5;},p=>{p.paths.pop();},p=>{p.paths.push('/textures/characters/marc-top.webp?v=123456abcdef');},
  p=>{p.materials[0].type='MeshPhysicalMaterial';},p=>{p.materials[0]['is'+expectedCharacterMaterialType(p.materials[0].surfaceKind)]=false;},p=>{p.materials[0].normalMap=true;},
  p=>{p.materials[0].isMeshToonMaterial=true;p.materials[0].isMeshStandardMaterial=true;},
  p=>{p.materials[0].isMeshPhysicalMaterial=true;p.materials[0].isMeshStandardMaterial=true;},
  p=>{delete p.materials[0].isMeshPhysicalMaterial;},p=>{p.materials[0].isMeshPhysicalMaterial=0;},
  p=>{p.requestedCharacterURLs.push('/textures/characters/marc-face-surface.webp?v=123456abcdef');},
  p=>{p.requestedCharacterURLs.push('/textures/characters/claire-bottom.webp?v=123456abcdef');},p=>{p.requestedCharacterURLs.push('/textures/characters/marc-face-surface.png');},p=>{p.dimensions[p.paths[0]]=[1,1];},
  p=>{p.dimensions[p.paths[0]]=[2,2];},p=>{p.dimensions[p.paths[0]]=[512];},p=>{p.dimensions[p.paths[0]]=[];},p=>{p.dimensions[p.paths[0]]=[1024,1024];},
 ]){const p=proof();change(p);assert.throws(()=>verifyRuntimeCharacterAssets(p,'marc'));}
});
test('only pinned historical six/ten capture flags bypass the active per-actor profile count',()=>{
 assert.equal(captureCharacterTextureCount({legacyAssets:true,character:'marc'}),6);
 assert.equal(captureCharacterTextureCount({eagerAssets:true,character:'claire'}),10);
 assert.equal(captureCharacterTextureCount({character:'marc'}),expectedCharacterTextureCount('marc'));
 assert.equal(captureCharacterTextureCount({character:'claire'}),CHARACTER_TEXTURE_KINDS.length);
});
