import * as THREE from 'three';
import {characterTextureUrl} from './asset-url.js';

// Local authoring output, sampled in the unmodified anatomical head UVs.
// Normal RGB + roughness A share one upload. No light/shadow is painted in.
const tones={marc:0xebc6ae,claire:0xf1cfb8};
const neckTones={marc:0xebc6ae,claire:0xf1cfb8};
const hairTones={marc:0xc8b989,claire:0xd3c496};
const browTones={marc:0xa78f55,claire:0xb8a165};
export const characterBrowTone=character=>browTones[character]||browTones.marc;
export const characterHairTone=character=>hairTones[character]||hairTones.marc;
const faces=new Map(),eyeMaps=new Map(),nativeHairs=new Map();
let strandMap;
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
const noise=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
function dataTexture(bytes,width,height=width,colour=false){
  const map=new THREE.DataTexture(bytes,width,height,THREE.RGBAFormat);
  map.colorSpace=colour?THREE.SRGBColorSpace:THREE.NoColorSpace;
  map.wrapS=map.wrapT=THREE.ClampToEdgeWrapping;
  map.minFilter=THREE.LinearMipmapLinearFilter;map.magFilter=THREE.LinearFilter;
  map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;return map;
}
function faceRecord(character,retryFailed=false){
  const key=character==='claire'?'claire':'marc';let record=faces.get(key);
  if(record&&(!retryFailed||record.ready||record.loading||!record.failed.length))return record;
  if(!record){
    const colour=new THREE.Color(tones[key]).convertLinearToSRGB();
    record={key,ready:false,failed:[],users:new Set(),assetCount:2,
      color:dataTexture(new Uint8Array([colour.r*252,colour.g*252,colour.b*252,255]),1,1,true),
      surface:dataTexture(new Uint8Array([128,128,255,146]),1),promise:null,loading:false};
  }
  // Reuse the failed record and its still-attached placeholders/users. Ready
  // records and in-flight requests are never replaced by a retry.
  record.failed=[];
  faces.set(key,record);
  if(typeof document!=='undefined'){
    record.loading=true;
    const loader=new THREE.TextureLoader();
    const paths=[characterTextureUrl(`${key}-face-color.webp`),characterTextureUrl(`${key}-face-surface.webp`)];
    record.promise=Promise.all(paths.map(url=>loader.loadAsync(url).catch(()=>{record.failed.push(url);return null;}))).then(([map,surface])=>{
      if(!map||!surface){map?.dispose();surface?.dispose();return record;}
      map.colorSpace=THREE.SRGBColorSpace;surface.colorSpace=THREE.NoColorSpace;
      for(const texture of[map,surface]){texture.wrapS=texture.wrapT=THREE.ClampToEdgeWrapping;texture.anisotropy=4;}
      const previous=[record.color,record.surface];record.color=map;record.surface=surface;record.ready=true;
      for(const material of record.users){material.map=map;material.normalMap=surface;material.roughnessMap=surface;material.needsUpdate=true;}
      for(const texture of previous)texture.dispose();
      return record;
    }).finally(()=>{record.loading=false;});
  }else record.promise=Promise.resolve(record);
  return record;
}
export async function prepareCharacterSurfaces(selectedChars,{retryFailed=false}={}){
  const keys=[...new Set(selectedChars===undefined?['marc','claire']:Array.isArray(selectedChars)?selectedChars:[selectedChars])];
  if(keys.some(key=>key!=='marc'&&key!=='claire'))throw new TypeError('Unknown selected character');
  const records=await Promise.all(keys.flatMap(key=>[faceRecord(key,retryFailed).promise,nativeHairRecord(key,retryFailed).promise]));
  return {loaded:records.reduce((n,record)=>n+(record.ready?record.assetCount:0),0),expected:keys.length*3,failed:records.flatMap(record=>record.failed)};
}
// Median exposed neck pigment from the native albedos, for the untextured body.
export const characterSkinTone=character=>neckTones[character]||neckTones.marc;
export function makeFaceMaterial(character,color=tones[character]||tones.marc,overrides={}){
  const record=faceRecord(character),reference=new THREE.Color(tones[record.key]),tint=new THREE.Color(color);
  tint.setRGB(tint.r/reference.r,tint.g/reference.g,tint.b/reference.b);
  const {onBeforeCompile,...physical}=overrides;
  const material=new THREE.MeshPhysicalMaterial({color:tint,map:record.color,normalMap:record.surface,roughnessMap:record.surface,
    roughness:1,metalness:0,ior:1.40,specularIntensity:.34,envMapIntensity:.34,
    normalScale:new THREE.Vector2(.10,.10),sheen:.025,sheenColor:new THREE.Color('#ecd0ba'),sheenRoughness:.90,
    vertexColors:false,...physical});
  material.onBeforeCompile=(shader,renderer)=>{
    shader.vertexShader='attribute vec4 faceRegion;varying vec4 vFaceRegion;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFaceRegion=faceRegion;');
    shader.fragmentShader='varying vec4 vFaceRegion;\n'+shader.fragmentShader;
    // These masks follow the real lip/orbital anatomy, not the screen or a
    // painted portrait. Keep local pigment and a moist lid/lip response while
    // the surrounding skin remains matte. No emissive or fake studio shadow.
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float lipZone=clamp(vFaceRegion.x,0.,1.),creaseZone=clamp(vFaceRegion.y,0.,1.);
      diffuseColor.rgb*=mix(vec3(.982,.978,.972),vec3(.98,.92,.90),lipZone*.08);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.69,.65),creaseZone*.025);
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',
      THREE.ShaderChunk.roughnessmap_fragment.replace('texelRoughness.g','texelRoughness.a')+`
      roughnessFactor=mix(roughnessFactor,.48,clamp(vFaceRegion.x,0.,1.)*.22);
      roughnessFactor=mix(roughnessFactor,.40,clamp(vFaceRegion.z,0.,1.)*.20);
    `);
    onBeforeCompile?.(shader,renderer);
  };
  material.customProgramCacheKey=()=>'anatomical-child-cast-skin-v3';
  material.name=`Anatomical skin ${record.key}`;material.userData={surfaceKind:'face',character:record.key,packing:'normalRGB-roughnessA'};
  record.users.add(material);return material;
}
export function makeBodySkinMaterial(character,overrides={}){
  const material=makeFaceMaterial(character,tones[character]||tones.marc,overrides);
  material.name=`Native upper-body skin ${character}`;material.userData.surfaceKind='native-body-skin';return material;
}

function irisMap(character){
  const key=`iris-${character}`;if(eyeMaps.has(key))return eyeMaps.get(key);
  const size=256,bytes=new Uint8Array(size*size*4),female=character==='claire',base=female?[66,130,125]:[70,133,166];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const px=(x+.5)/size*2-1,py=(y+.5)/size*2-1,r=Math.hypot(px,py),a=Math.atan2(py,px);
    const ray=.23*Math.sin(a*67+r*18)+.15*Math.sin(a*113-r*31)+.10*Math.sin(a*179+r*14);
    const crypt=Math.max(0,Math.sin(a*37+Math.sin(r*23)*1.4))**9;
    const limbus=1-smooth(.78,1,r)*(female?.48:.45),collarette=Math.exp(-(((r-.48)/.09)**2));
    const pupil=smooth(.25,.34,r),brightness=(.93+ray*.66+crypt*.08)*limbus*pupil;
    const i=(y*size+x)*4;
    bytes.set([Math.max(3,base[0]*brightness+collarette*8),Math.max(4,base[1]*brightness+collarette*7),Math.max(4,base[2]*brightness-collarette*3),255],i);
  }
  const map=dataTexture(bytes,size,size,true);eyeMaps.set(key,map);return map;
}
function scleraMap(){
  if(eyeMaps.has('sclera'))return eyeMaps.get('sclera');
  const size=256,bytes=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x/size,v=y/size,phi=u*Math.PI*2,theta=(1-v)*Math.PI;
    const nx=-Math.cos(phi)*Math.sin(theta),ny=Math.cos(theta),nz=Math.sin(phi)*Math.sin(theta);
    const outside=.18+.82*smooth(.24,.88,Math.hypot(nx,ny));
    const thread=Math.exp(-(((Math.sin(ny*27+Math.sin(nx*13)*1.2+nz*6))/.065)**2));
    const branch=Math.exp(-(((Math.sin(ny*43-nx*17+Math.sin(nx*19)*.5))/.05)**2))*.4;
    const vessels=(thread+branch)*outside*.10,shade=(1-Math.max(0,nz))*.7;
    const grain=(noise(x+y*size)-.5)*1.1,i=(y*size+x)*4;
    bytes.set([224+vessels*4-shade+grain,223-vessels*5-shade+grain,214-vessels*4-shade+grain,255],i);
  }
  const map=dataTexture(bytes,size,size,true);map.wrapS=THREE.RepeatWrapping;eyeMaps.set('sclera',map);return map;
}
export function makeEyeMaterial(kind,character='marc',overrides={}){
  const presets={
    sclera:{color:0xffffff,map:scleraMap(),roughness:.30,metalness:0,ior:1.38,specularIntensity:.46,envMapIntensity:.42},
    iris:{color:0xffffff,map:irisMap(character),roughness:.31,metalness:0,ior:1.4,specularIntensity:.32,envMapIntensity:.38},
    pupil:{color:0x080b0c,roughness:.38,metalness:0,specularIntensity:.25,envMapIntensity:.3},
    // A single thin shell, no transmission pass or off-screen render target.
    cornea:{color:0xffffff,roughness:.045,metalness:0,ior:1.38,specularIntensity:.94,envMapIntensity:.78,
      clearcoat:1,clearcoatRoughness:.025,transparent:true,opacity:.045,depthWrite:false},
  };
  if(!presets[kind])throw new Error(`Unknown eye surface: ${kind}`);
  const material=new THREE.MeshPhysicalMaterial({...presets[kind],...overrides});
  if(kind==='sclera'){
    material.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 vEyeLocal;\n'+shader.vertexShader;
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvEyeLocal=position;');
      shader.fragmentShader='varying vec3 vEyeLocal;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float lidShade=smoothstep(.000,.015,vEyeLocal.y)*smoothstep(.010,.020,vEyeLocal.z);
        diffuseColor.rgb*=1.-lidShade*.17;
      `);
    };
    material.customProgramCacheKey=()=>'native-child-sclera-occlusion-v2';
  }
  material.name=`Anatomical eye ${kind}`;material.userData.surfaceKind=`eye-${kind}`;return material;
}
function hairStrands(){
  if(strandMap)return strandMap;
  const width=256,height=512,bytes=new Uint8Array(width*height*4);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const u=(x+.5)/width,v=y/(height-1);let coverage=0,tone=0;
    for(let strand=0;strand<9;strand++){
      const seed=noise(strand+17),center=(strand+.5+(seed-.5)*.28)/9+Math.sin(v*(3+seed*5)+seed*9)*.008*v;
      const radius=(.008+noise(strand+53)*.006)*(1-v*.66);
      const alpha=Math.exp(-(((u-center)/radius)**2)*2.3)*(1-smooth(.76,1,v))*(.78+seed*.2);
      if(alpha>coverage){coverage=alpha;tone=.83+seed*.15;}
    }
    const roots=.75+.25*smooth(.015,.24,v),i=(y*width+x)*4;
    const tint=tone*roots*(.985+(noise(x+y*width)-.5)*.025)*255;
    bytes.set([tint,tint*.995,tint*.985,coverage*255],i);
  }
  strandMap=dataTexture(bytes,width,height,true);return strandMap;
}
export function makeHairStrandMaterial(color,overrides={}){
  const material=new THREE.MeshPhysicalMaterial({color,map:hairStrands(),alphaTest:.36,transparent:false,side:THREE.DoubleSide,
    alphaToCoverage:true,roughness:.47,metalness:0,ior:1.48,specularIntensity:.44,envMapIntensity:.58,
    anisotropy:.68,anisotropyRotation:Math.PI/2,...overrides});
  material.name='Fine hair fibres';material.userData.surfaceKind='hair-strands';return material;
}
function nativeHairRecord(character,retryFailed=false){
  const key=character==='claire'?'claire':'marc';let record=nativeHairs.get(key);
  if(record&&(!retryFailed||record.ready||record.loading||!record.failed.length))return record;
  if(!record)record={key,ready:false,failed:[],assetCount:1,users:new Set(),promise:null,loading:false,
    map:dataTexture(new Uint8Array([hairTones[key]>>16&255,hairTones[key]>>8&255,hairTones[key]&255,255]),1,1,true)};
  record.failed=[];
  nativeHairs.set(key,record);
  if(typeof document!=='undefined'){
    record.loading=true;
    const url=characterTextureUrl(`${key}-hair.webp`);
    record.promise=new THREE.TextureLoader().loadAsync(url).then(map=>{
      map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;map.wrapS=map.wrapT=THREE.ClampToEdgeWrapping;
      const previous=record.map;record.map=map;record.ready=true;
      for(const material of record.users){material.map=map;material.needsUpdate=true;}
      previous.dispose();
      return record;
    }).catch(()=>{record.failed.push(url);return record;}).finally(()=>{record.loading=false;});
  }else record.promise=Promise.resolve(record);
  return record;
}
export function makeNativeHairMaterial(character,overrides={}){
  const record=nativeHairRecord(character);
  const {onBeforeCompile,...physical}=overrides;
  const material=new THREE.MeshPhysicalMaterial({color:0xffffff,map:record.map,alphaTest:.33,
    side:THREE.DoubleSide,transparent:false,alphaToCoverage:true,depthWrite:true,
    roughness:.68,metalness:0,ior:1.46,specularIntensity:.25,envMapIntensity:.36,
    anisotropy:.24,anisotropyRotation:Math.PI/2,...physical});
  material.onBeforeCompile=(shader,renderer)=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      float fibreTone=dot(texture2D(map,vMapUv).rgb,vec3(.2126,.7152,.0722));
      roughnessFactor=clamp(roughnessFactor+(fibreTone-.42)*.06,.58,.78);
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      // Real native fibre pigment also supplies a very shallow, filtered
      // surface relief. It follows each hair card's actual UV flow and needs
      // no extra texture, transmission pass or offscreen render target.
      float fibreHeight=dot(texture2D(map,vMapUv).rgb,vec3(.2126,.7152,.0722))*.00007;
      vec3 fibreDx=dFdx(-vViewPosition),fibreDy=dFdy(-vViewPosition);
      vec3 fibreR1=cross(fibreDy,normal),fibreR2=cross(normal,fibreDx);
      float fibreDet=dot(fibreDx,fibreR1)*faceDirection;
      vec3 fibreGradient=sign(fibreDet)*(dFdx(fibreHeight)*fibreR1+dFdy(fibreHeight)*fibreR2);
      if(abs(fibreDet)>1.e-12)normal=normalize(abs(fibreDet)*normal-fibreGradient);
    `);
    onBeforeCompile?.(shader,renderer);
  };
  material.customProgramCacheKey=()=>'native-hair-fibre-relief-child-v4';
  material.name=`Native CC0 hair ${record.key}`;material.userData.surfaceKind='native-hair';
  record.users.add(material);return material;
}
export function anatomicalSurfaceStats(){
  return {faceAtlases:[...faces.values()].map(record=>({character:record.key,loaded:record.ready,failed:[...record.failed]})),
    nativeHairAtlases:[...nativeHairs.values()].map(record=>({character:record.key,loaded:record.ready,failed:[...record.failed]})),
    eyeMaps:eyeMaps.size,hairStrandMap:!!strandMap,facePacking:'normalRGB-roughnessA',faceSize:1024,
    runtimeAssetCount:6,faceTextureBytesWithMips:faces.size*1024*1024*4*2*4/3,
    nativeHairTextureBytesWithMips:nativeHairs.size*1024*1024*4*4/3};
}
