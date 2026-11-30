import {configurePosedNormalMaterial} from './posed-garment-normals.js';
import * as THREE from 'three';
import {characterTextureUrl} from './asset-url.js';
import { anatomicalSurfaceStats,prepareCharacterSurfaces as prepareHeadSurfaces } from './anatomical-surfaces.js';
export { makeFaceMaterial, makeBodySkinMaterial, makeEyeMaterial, makeHairStrandMaterial, makeNativeHairMaterial, characterSkinTone, characterBrowTone, characterHairTone } from './anatomical-surfaces.js';

// Fine material information stays in shared textures rather than extra meshes.
// All patterns are seeded, generated locally and mipmapped to remain calm on a
// moving face or a small phone screen. No photographic skin is pasted on a rig.
const SIZE = 128;
const cache = new Map();
const garments=new Map(),garmentKeys=['marc-top','marc-bottom','claire-top','claire-bottom'];
const settings = {
  skin: {roughness:.59,metalness:0,ior:1.43,specularIntensity:.27,envMapIntensity:.32,normalScale:new THREE.Vector2(.34,.34),sheen:.08,sheenRoughness:.88},
  fabric: {roughness:.82,metalness:0,ior:1.46,specularIntensity:.22,envMapIntensity:.34,normalScale:new THREE.Vector2(.32,.32),sheen:.30,sheenRoughness:.80},
  hair: {roughness:.48,metalness:0,ior:1.48,specularIntensity:.44,envMapIntensity:.62,normalScale:new THREE.Vector2(.52,.52),anisotropy:.72,anisotropyRotation:Math.PI/2},
  leather: {roughness:.72,metalness:0,ior:1.47,specularIntensity:.25,envMapIntensity:.24,normalScale:new THREE.Vector2(.34,.34),sheen:.07,sheenRoughness:.9},
  metal: {roughness:.43,metalness:.92,envMapIntensity:.65,normalScale:new THREE.Vector2(.12,.12)},
};
function hash(x,y,seed) {
  let value=Math.imul(x+seed,374761393)^Math.imul(y+seed*3,668265263);
  value=Math.imul(value^(value>>>13),1274126177);
  return ((value^(value>>>16))>>>0)/4294967295;
}
function dataTexture(bytes,colour=false,size=SIZE) {
  const map=new THREE.DataTexture(bytes,size,size,THREE.RGBAFormat);
  if(colour)map.colorSpace=THREE.SRGBColorSpace;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.minFilter=THREE.LinearMipmapLinearFilter;map.magFilter=THREE.LinearFilter;
  map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;
  return map;
}
function mapsFor(kind) {
  if(cache.has(kind))return cache.get(kind);
  const size=kind==='hair'?256:SIZE;
  const heights=new Float32Array(size*size),normal=new Uint8Array(size*size*4);
  const albedo=new Uint8Array(normal.length),roughness=new Uint8Array(normal.length);
  const seed={skin:31,fabric:83,hair:117,leather:223,metal:371}[kind];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const index=y*size+x,i=index*4,n=hash(x,y,seed)-.5;
    const coarse=Math.sin(x*.17+Math.sin(y*.11))*Math.sin(y*.13);
    let height=.5+n*.035,rough=.92+n*.05,tint=.99+n*.005;
    if(kind==='skin'){
      const pore=Math.pow(Math.max(0,hash(x>>1,y>>1,seed+7)-.63)/.37,3);
      height=.5+n*.023-pore*.045;rough=.93+n*.06+pore*.035;tint=.99+coarse*.004+n*.004;
    }else if(kind==='fabric'){
      // Integer periods close exactly at tile edges: no larger repeating grid.
      const warp=Math.cos(x*Math.PI/2),weft=Math.cos(y*Math.PI/2);
      const over=Math.sin((x+y)*Math.PI/4);
      height=.5+warp*.012+weft*.012+over*.003+n*.003;
      rough=.94+Math.abs(over)*.018+n*.008;tint=.985+over*.002+n*.001;
    }else if(kind==='hair'){
      // UV v runs along each lock and from crown to hairline on the scalp.
      // Continuous fibres bend together rather than reading as random grain.
      const u=x/size,v=y/(size-1),flow=u+.008*Math.sin(v*Math.PI)+.003*Math.sin(v*6.28);
      const a=flow*Math.PI*2;
      const strand=Math.sin(a*86+.28*Math.sin(a*11)+.35*Math.sin(v*7));
      const secondary=Math.sin(a*137-.23*Math.sin(a*7)+v*3);
      const lock=Math.sin(a*13+.32*Math.sin(a*3)+.25*Math.sin(v*4));
      const roots=.84+.16*THREE.MathUtils.smoothstep(v,.015,.27);
      height=.5+strand*.042+secondary*.009+lock*.014+n*.006;
      rough=.88+lock*.05+strand*.025+n*.012;
      tint=(.945+lock*.035+strand*.012+n*.003)*roots;
    }else if(kind==='leather'){
      const cell=hash(x>>2,y>>2,seed+13)-.5;
      height=.5+n*.045+cell*.055;rough=.88+n*.06+cell*.06;tint=.985+coarse*.006+n*.006;
    }else{
      const brushed=Math.sin(x*.83)*.4+n*.6;
      height=.5+brushed*.025;rough=.88+brushed*.08;tint=.99+brushed*.004;
    }
    heights[index]=height;
    const colour=Math.round(THREE.MathUtils.clamp(tint,0,1)*255);
    albedo.set([colour,colour,colour,255],i);
    const r=Math.round(THREE.MathUtils.clamp(rough,0,1)*255);
    roughness.set([r,r,r,255],i);
  }
  const strength=kind==='fabric'?1.8:kind==='hair'?1.5:1;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const left=heights[y*size+(x+size-1)%size],right=heights[y*size+(x+1)%size];
    const down=heights[((y+size-1)%size)*size+x],up=heights[((y+1)%size)*size+x];
    const nx=(left-right)*strength,ny=(down-up)*strength,inv=1/Math.hypot(nx,ny,1),i=(y*size+x)*4;
    normal.set([Math.round((nx*inv*.5+.5)*255),Math.round((ny*inv*.5+.5)*255),Math.round((inv*.5+.5)*255),255],i);
  }
  const result={map:dataTexture(albedo,true,size),normalMap:dataTexture(normal,false,size),roughnessMap:dataTexture(roughness,false,size)};
  // Scalp UVs can extend a little beyond the crown. Wrapping along a lock
  // would put its light tip back at the root and expose a pale pole seam.
  if(kind==='hair')for(const map of Object.values(result)){map.wrapT=THREE.ClampToEdgeWrapping;map.repeat.set(2,1);}
  if(kind==='fabric')for(const map of Object.values(result))map.repeat.set(20,20);
  cache.set(kind,result);return result;
}

export function makeCharacterMaterial(kind,color,overrides={}) {
  if(!settings[kind])throw new Error(`Unknown character surface: ${kind}`);
  const base=new THREE.Color(color);
  const physical={...settings[kind],...mapsFor(kind),color:base,...overrides};
  if(settings[kind].normalScale)physical.normalScale=(overrides.normalScale||settings[kind].normalScale).clone();
  if(kind==='skin'&&overrides.sheenColor===undefined)physical.sheenColor=new THREE.Color('#d6a18a');
  if(kind==='fabric'&&overrides.sheenColor===undefined)physical.sheenColor=base.clone().lerp(new THREE.Color('#a3b0bd'),.12);
  if(kind==='leather'&&overrides.sheenColor===undefined)physical.sheenColor=base.clone().multiplyScalar(.65);
  const material=new THREE.MeshPhysicalMaterial(physical);
  material.name=`Character ${kind}`;material.userData.surfaceKind=kind;
  return material;
}

function garmentRecord(key,retryFailed=false){
  if(!garmentKeys.includes(key))throw Error(`Unknown garment surface: ${key}`);
  let record=garments.get(key);
  if(record&&(!retryFailed||record.ready||record.loading||!record.failed.length))return record;
  if(!record)record={key,ready:false,failed:[],users:new Set(),map:dataTexture(new Uint8Array([220,220,220,255]),true,1),promise:null,loading:false};
  record.failed=[];garments.set(key,record);
  if(typeof document==='undefined')record.promise=Promise.resolve(record);
  else{
    record.loading=true;
    const url=characterTextureUrl(`${key}.webp`);
    record.promise=new THREE.TextureLoader().loadAsync(url).then(map=>{
      map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;map.wrapS=map.wrapT=THREE.ClampToEdgeWrapping;
      const previous=record.map;record.map=map;record.ready=true;
      for(const material of record.users){material.map=map;material.needsUpdate=true;}
      previous.dispose();
      return record;
    }).catch(()=>{record.failed.push(url);return record;}).finally(()=>{record.loading=false;});
  }
  return record;
}

// Native clothing pigment is sampled in its real UVs. The existing tiny weave
// supplies only micro-normal/roughness detail; no synthetic panel/grid tint.
export function makeGarmentMaterial(key,color=0xffffff,overrides={}){
  const record=garmentRecord(key),micro=mapsFor('fabric');
  const material=new THREE.MeshPhysicalMaterial({...settings.fabric,map:record.map,normalMap:micro.normalMap,roughnessMap:micro.roughnessMap,
    color,side:THREE.DoubleSide,roughness:.80,normalScale:new THREE.Vector2(.23,.23),sheen:.18,sheenColor:new THREE.Color('#c0c7cd'),sheenRoughness:.86,...overrides});
  material.name=`Native garment ${key}`;material.userData={surfaceKind:'native-garment',garment:key};record.users.add(material);return material;
}

export async function prepareCharacterSurfaces(selectedChars,{retryFailed=false}={}){
  const keys=[...new Set(selectedChars===undefined?['marc','claire']:Array.isArray(selectedChars)?selectedChars:[selectedChars])];
  if(keys.some(key=>key!=='marc'&&key!=='claire'))throw new TypeError('Unknown selected character');
  const selectedGarments=garmentKeys.filter(key=>keys.some(character=>key.startsWith(character+'-')));
  const [heads,clothes]=await Promise.all([prepareHeadSurfaces(keys,{retryFailed}),Promise.all(selectedGarments.map(key=>garmentRecord(key,retryFailed).promise))]);
  return {loaded:heads.loaded+clothes.filter(record=>record.ready).length,expected:keys.length*5,failed:[...heads.failed,...clothes.flatMap(record=>record.failed)],heads:heads.loaded,garments:clothes.filter(record=>record.ready).length};
}

export function characterSurfaceStats(){return {kinds:[...cache.keys()],textures:cache.size*3,size:SIZE,mapSizes:Object.fromEntries([...cache.keys()].map(kind=>[kind,kind==='hair'?256:SIZE])),deterministic:true,anatomical:anatomicalSurfaceStats(),garments:[...garments.values()].map(record=>({key:record.key,ready:record.ready,failed:[...record.failed]}))};}

export function enableGarmentPosedNormals(material){return configurePosedNormalMaterial(material);}
