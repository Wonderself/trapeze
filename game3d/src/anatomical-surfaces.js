import * as THREE from 'three';
import {characterTextureUrl} from './asset-url.js';
import {makeStandardMaterial} from './character-standard-material.js';
import {makeSoftToonMaterial} from './character-soft-toon-material.js';
import {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_SIZE,CHARACTER_COLOURS,selectedCharacterIds,requiredCharacterTextureFiles,expectedCharacterTextureCount} from './character-render-profile.js';

// Native UV albedo and native hair alpha remain the only downloaded surfaces.
// Main surfaces use genuine, softly stepped Toon diffuse under real direct/hemi lights.
// Only the optical eye materials borrow the scene IBL; no new downloaded atlas.
const faces=new Map(),nativeHairs=new Map(),eyeMaps=new Map();let strandMap;
const colours=key=>CHARACTER_COLOURS[key]||CHARACTER_COLOURS.marc;
export const characterSkinTone=key=>colours(key).skin;
export const characterBrowTone=key=>colours(key).brow;
export const characterHairTone=key=>colours(key).hair;
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
function dataTexture(bytes,width,height=width,colour=false){
 const map=new THREE.DataTexture(bytes,width,height,THREE.RGBAFormat);
 map.colorSpace=colour?THREE.SRGBColorSpace:THREE.NoColorSpace;
 map.wrapS=map.wrapT=THREE.ClampToEdgeWrapping;
 map.minFilter=THREE.LinearMipmapLinearFilter;map.magFilter=THREE.LinearFilter;
 map.generateMipmaps=true;map.anisotropy=2;map.needsUpdate=true;return map;
}
function fallback(pigment){return dataTexture(new Uint8Array([pigment>>16&255,pigment>>8&255,pigment&255,255]),1,1,true);}
function surfaceRecord(character,kind,retryFailed=false){
 const key=character==='claire'?'claire':'marc',records=kind==='face-color'?faces:nativeHairs;
 let record=records.get(key);
 if(record&&(!retryFailed||record.ready||record.loading||!record.failed.length))return record;
 if(!record)record={key,kind,ready:false,failed:[],users:new Set(),assetCount:1,
  map:fallback(kind==='face-color'?colours(key).skin:colours(key).hair),promise:null,loading:false};
 records.set(key,record);record.failed=[];
 if(typeof document==='undefined'){record.promise=Promise.resolve(record);return record;}
 record.loading=true;
 const url=characterTextureUrl(`${key}-${kind}.webp`);
 record.promise=new THREE.TextureLoader().loadAsync(url).then(map=>{
  const width=map.image.naturalWidth||map.image.width,height=map.image.naturalHeight||map.image.height;
  if(width!==CHARACTER_TEXTURE_SIZE||height!==CHARACTER_TEXTURE_SIZE){map.dispose();throw Error('Wrong active character texture dimensions');}
  map.userData={...map.userData,sourceDimensions:[width,height],renderMode:CHARACTER_RENDER_MODE};
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=2;map.wrapS=map.wrapT=THREE.ClampToEdgeWrapping;
  const previous=record.map;record.map=map;record.ready=true;
  for(const material of record.users){material.map=map;material.needsUpdate=true;}
  previous.dispose();return record;
 }).catch(()=>{record.failed.push(url);return record;}).finally(()=>{record.loading=false;});
 return record;
}
export async function prepareCharacterSurfaces(selectedChars,{retryFailed=false}={}){
 const keys=selectedCharacterIds(selectedChars);
 const records=await Promise.all(keys.flatMap(key=>['face-color','hair'].map(kind=>surfaceRecord(key,kind,retryFailed).promise)));
 return{mode:CHARACTER_RENDER_MODE,loaded:records.filter(record=>record.ready).length,
  expected:expectedCharacterTextureCount(keys),failed:records.flatMap(record=>record.failed),files:requiredCharacterTextureFiles(keys)};
}
export function makeFaceMaterial(character,color=characterSkinTone(character),overrides={}){
 const record=surfaceRecord(character,'face-color'),reference=new THREE.Color(characterSkinTone(record.key)),tint=new THREE.Color(color);
 tint.setRGB(tint.r/reference.r,tint.g/reference.g,tint.b/reference.b);
 tint.multiply(new THREE.Color().setRGB(1,.985,.96));
 const material=makeSoftToonMaterial({color:tint,map:record.map,vertexColors:true},overrides);
 material.userData.regionalRoughness={generated:true,consumed:false,reason:'MeshToonMaterial has no roughness BRDF; retained source attribute is inactive'};
 material.name=`Soft cartoon skin ${record.key}`;material.userData={...material.userData,surfaceKind:'face',character:record.key,packing:'albedo-only',textureMode:CHARACTER_RENDER_MODE};
 record.users.add(material);return material;
}
export function makeBodySkinMaterial(character,overrides={}){
 const material=makeFaceMaterial(character,characterSkinTone(character),{vertexColors:false,...overrides});
 material.name=`Native soft cartoon body ${character}`;material.userData.surfaceKind='native-body-skin';material.userData.regionalRoughness.generated=false;return material;
}
function irisMap(character){
 const key=character==='claire'?'claire':'marc';if(eyeMaps.has(key))return eyeMaps.get(key);
 const size=64,bytes=new Uint8Array(size*size*4),base=key==='claire'?[67,139,120]:[62,125,151];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const px=(x+.5)/size*2-1,py=(y+.5)/size*2-1,r=Math.hypot(px,py),a=Math.atan2(py,px);
  const spokes=Math.sin(a*18+r*8)*.028,limbus=1-smooth(.84,1,r)*.34;
  const pupil=smooth(.27,.35,r),radial=.74+.20*Math.sin(Math.max(0,r-.28)/.72*Math.PI);
  const light=(radial+spokes)*limbus*pupil,i=(y*size+x)*4;
  for(let c=0;c<3;c++)bytes[i+c]=Math.round(Math.max(c===0?5:8,base[c]*light));
  bytes[i+3]=255;
 }
 const map=dataTexture(bytes,size,size,true);eyeMaps.set(key,map);return map;
}
export function makeEyeMaterial(kind,character='marc',overrides={}){
 let material;
 // Same four surfaces / optical mesh bindings. No rescaling of authored eyes.
 if(kind==='sclera')material=makeStandardMaterial({color:0xf0ede0,roughness:.42,envMapIntensity:.34},overrides);
 else if(kind==='iris')material=makeStandardMaterial({color:0xffffff,map:irisMap(character),roughness:.30,envMapIntensity:.40},overrides);
 else if(kind==='pupil')material=new THREE.MeshBasicMaterial({color:0x10191c,...basicParameters(overrides)});
 else if(kind==='cornea')material=new THREE.MeshPhongMaterial({color:0xffffff,specular:0xb7c3c2,shininess:110,
  transparent:true,opacity:.032,depthWrite:false,...basicParameters(overrides)});
 else throw new Error(`Unknown eye surface: ${kind}`);
 material.name=`Naturally lit eye ${kind}`;material.userData={...material.userData,surfaceKind:`eye-${kind}`,renderMode:CHARACTER_RENDER_MODE};return material;
}
function basicParameters(values){
 const allowed=new Set(['color','map','alphaMap','alphaTest','transparent','opacity','depthWrite','depthTest','side','fog','toneMapped','visible']);
 return Object.fromEntries(Object.entries(values).filter(([key])=>allowed.has(key)));
}
function hairStrands(){
 if(strandMap)return strandMap;
 const width=128,height=256,bytes=new Uint8Array(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const u=(x+.5)/width,v=y/(height-1);let coverage=0;
  for(let strand=0;strand<9;strand++){
   const centre=(strand+.5)/9+Math.sin(v*5+strand)*.005*v;
   coverage=Math.max(coverage,Math.exp(-(((u-centre)/(.012*(1-v*.6)))**2)*2.3)*(1-smooth(.76,1,v)));
  }
  bytes.set([245,243,236,Math.round(coverage*255)],(y*width+x)*4);
 }
 strandMap=dataTexture(bytes,width,height,true);return strandMap;
}
export function makeHairStrandMaterial(color,overrides={}){
 const material=makeSoftToonMaterial({color,map:hairStrands(),alphaTest:.36,side:THREE.DoubleSide,transparent:false,alphaToCoverage:true,roughness:.61,envMapIntensity:.45},overrides);
 material.name='Soft cartoon fine hair fibres';material.userData.surfaceKind='hair-strands';return material;
}
export function makeNativeHairMaterial(character,overrides={}){
 const record=surfaceRecord(character,'hair');
 // Multiplicative honey pigment preserves the native fibre/root contrasts.
 // Matte Toon diffuse retains fibres and alpha without a white specular cap.
 const pigment=new THREE.Color().setRGB(...(record.key==='claire'?[.97,.90,.83]:[.94,.86,.79]));
 const material=makeSoftToonMaterial({color:pigment,map:record.map,alphaTest:.33,side:THREE.DoubleSide,
  transparent:false,alphaToCoverage:true,depthWrite:true,roughness:.64,envMapIntensity:.50},overrides);
 material.name=`Native soft cartoon hair ${record.key}`;material.userData={...material.userData,surfaceKind:'native-hair',character:record.key};
 record.users.add(material);return material;
}
function nominalBytes(record){const dims=record.map.userData.sourceDimensions;return record.ready&&dims?dims[0]*dims[1]*4*4/3:4;}
export function anatomicalSurfaceStats(){return{
 mode:CHARACTER_RENDER_MODE,faceAtlases:[...faces.values()].map(record=>({character:record.key,loaded:record.ready,failed:[...record.failed],sourceDimensions:record.ready?record.map.userData.sourceDimensions:null})),
 nativeHairAtlases:[...nativeHairs.values()].map(record=>({character:record.key,loaded:record.ready,failed:[...record.failed],sourceDimensions:record.ready?record.map.userData.sourceDimensions:null})),
 eyeMaps:eyeMaps.size,eyeMapSize:64,scleraTexture:false,hairStrandMap:!!strandMap,facePacking:'albedo-only',faceSize:CHARACTER_TEXTURE_SIZE,nativeHairSize:CHARACTER_TEXTURE_SIZE,
 runtimeAssetCount:expectedCharacterTextureCount(),faceTextureBytesWithMips:[...faces.values()].reduce((n,r)=>n+nominalBytes(r),0),
 nativeHairTextureBytesWithMips:[...nativeHairs.values()].reduce((n,r)=>n+nominalBytes(r),0),nominalTextureStorageOnly:true};}
