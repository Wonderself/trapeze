import * as THREE from 'three';
import {characterTextureUrl} from './asset-url.js';
import {makeToonMaterial} from './character-toon-material.js';
import {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_SIZE,TOON_CHARACTER_COLOURS,selectedCharacterIds,requiredCharacterTextureFiles,expectedCharacterTextureCount} from './character-render-profile.js';

// Native UV albedo and native hair alpha remain the only downloaded surfaces.
// No pore/normal/roughness atlas, skin specular, IBL or hair derivative relief.
const faces=new Map(),nativeHairs=new Map(),eyeMaps=new Map();let strandMap;
const colours=key=>TOON_CHARACTER_COLOURS[key]||TOON_CHARACTER_COLOURS.marc;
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
  if(width!==CHARACTER_TEXTURE_SIZE||height!==CHARACTER_TEXTURE_SIZE){map.dispose();throw Error('Wrong toon texture dimensions');}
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
 const material=makeToonMaterial({color:tint,map:record.map,vertexColors:false},overrides);
 material.name=`Toon skin ${record.key}`;material.userData={...material.userData,surfaceKind:'face',character:record.key,packing:'albedo-only',textureMode:CHARACTER_RENDER_MODE};
 record.users.add(material);return material;
}
export function makeBodySkinMaterial(character,overrides={}){
 const material=makeFaceMaterial(character,characterSkinTone(character),overrides);
 material.name=`Native toon body ${character}`;material.userData.surfaceKind='native-body-skin';return material;
}
function irisMap(character){
 const key=character==='claire'?'claire':'marc';if(eyeMaps.has(key))return eyeMaps.get(key);
 const size=64,bytes=new Uint8Array(size*size*4),base=key==='claire'?[41,141,132]:[53,139,181];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const px=(x+.5)/size*2-1,py=(y+.5)/size*2-1,r=Math.hypot(px,py),a=Math.atan2(py,px);
  const spokes=Math.sin(a*16+r*7)*.04,limbus=1-smooth(.82,1,r)*.38;
  const pupil=smooth(.27,.35,r),radial=.82+.14*Math.sin(Math.max(0,r-.3)/.7*Math.PI);
  const light=(radial+spokes)*limbus*pupil,i=(y*size+x)*4;
  const large=(1-smooth(.055,.115,Math.hypot(px+.33,py-.36)))*.96;
  const small=(1-smooth(.025,.055,Math.hypot(px-.43,py+.27)))*.78;
  // Deliberate cartoon iris pigment: not emissive, not a physical reflection.
  const glint=Math.max(large,small)*smooth(.35,.42,r)*(1-smooth(.94,1,r));
  const white=[248,250,245];
  for(let c=0;c<3;c++)bytes[i+c]=Math.round(Math.max(c===0?5:9,base[c]*light)*(1-glint)+white[c]*glint);
  bytes[i+3]=255;
 }
 const map=dataTexture(bytes,size,size,true);eyeMaps.set(key,map);return map;
}
export function makeEyeMaterial(kind,character='marc',overrides={}){
 let material;
 // Same four surfaces / optical mesh bindings. No rescaling of authored eyes.
 if(kind==='sclera')material=makeToonMaterial({color:0xf3f5eb},overrides);
 else if(kind==='iris')material=new THREE.MeshBasicMaterial({color:0xffffff,map:irisMap(character),...basicParameters(overrides)});
 else if(kind==='pupil')material=new THREE.MeshBasicMaterial({color:0x081321,...basicParameters(overrides)});
 else if(kind==='cornea')material=new THREE.MeshPhongMaterial({color:0xffffff,specular:0xa7bfca,shininess:90,
  transparent:true,opacity:.025,depthWrite:false,...basicParameters(overrides)});
 else throw new Error(`Unknown eye surface: ${kind}`);
 material.name=`Toon eye ${kind}`;material.userData={...material.userData,surfaceKind:`eye-${kind}`,renderMode:CHARACTER_RENDER_MODE};return material;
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
 const material=makeToonMaterial({color,map:hairStrands(),alphaTest:.36,side:THREE.DoubleSide,transparent:false,alphaToCoverage:true},overrides);
 material.name='Toon fine hair fibres';material.userData.surfaceKind='hair-strands';return material;
}
export function makeNativeHairMaterial(character,overrides={}){
 const record=surfaceRecord(character,'hair'),pigment=new THREE.Color(characterHairTone(character));
 const caller=overrides.onBeforeCompile;
 const material=makeToonMaterial({color:0xffffff,map:record.map,alphaTest:.33,side:THREE.DoubleSide,
  transparent:false,alphaToCoverage:true,depthWrite:true},{...overrides,onBeforeCompile(shader,renderer){
   shader.uniforms.uToonHairPigment={value:pigment};
   shader.fragmentShader='uniform vec3 uToonHairPigment;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(uToonHairPigment,diffuseColor.rgb,.45);');
   caller?.(shader,renderer);
  }});
 material.customProgramCacheKey=()=>'character-toon-soft-ramp-v2|native-hair-pigment-v2';
 material.name=`Native toon hair ${record.key}`;material.userData={...material.userData,surfaceKind:'native-hair',character:record.key};
 record.users.add(material);return material;
}
function nominalBytes(record){const dims=record.map.userData.sourceDimensions;return record.ready&&dims?dims[0]*dims[1]*4*4/3:4;}
export function anatomicalSurfaceStats(){return{
 mode:CHARACTER_RENDER_MODE,faceAtlases:[...faces.values()].map(record=>({character:record.key,loaded:record.ready,failed:[...record.failed],sourceDimensions:record.ready?record.map.userData.sourceDimensions:null})),
 nativeHairAtlases:[...nativeHairs.values()].map(record=>({character:record.key,loaded:record.ready,failed:[...record.failed],sourceDimensions:record.ready?record.map.userData.sourceDimensions:null})),
 eyeMaps:eyeMaps.size,eyeMapSize:64,scleraTexture:false,hairStrandMap:!!strandMap,facePacking:'albedo-only',faceSize:CHARACTER_TEXTURE_SIZE,nativeHairSize:CHARACTER_TEXTURE_SIZE,
 runtimeAssetCount:expectedCharacterTextureCount(),faceTextureBytesWithMips:[...faces.values()].reduce((n,r)=>n+nominalBytes(r),0),
 nativeHairTextureBytesWithMips:[...nativeHairs.values()].reduce((n,r)=>n+nominalBytes(r),0),nominalTextureStorageOnly:true};}
