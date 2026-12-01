import * as THREE from 'three';
import {CHARACTER_RENDER_MODE} from './legacy-character-render-profile.js';
export const SOFT_TOON_POLICY='soft-diffuse-shelves-c09-v1';
let gradient;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
// Domain is actual dot(N,L), because r160 gradientMap coordinates are .5*dot+.5.
// Broad shelves overlap gently. Light colour, shadow attenuation and Lambert 1/pi
// remain real; there is no emissive term, exposure multiplier or screen-space fill.
export function softToonResponse(dot){return .06+.23*smooth(-.45,-.05,dot)+.29*smooth(.08,.34,dot)+.23*smooth(.38,.65,dot)+.14*smooth(.71,.94,dot);}
export function characterGradient(){
 if(gradient)return gradient;
 const bytes=new Uint8Array(256*4);
 for(let i=0;i<256;i++){const v=Math.round(255*softToonResponse(i/255*2-1));bytes.set([v,v,v,255],i*4);}
 gradient=new THREE.DataTexture(bytes,256,1,THREE.RGBAFormat,THREE.UnsignedByteType);
 gradient.name=SOFT_TOON_POLICY;gradient.colorSpace=THREE.NoColorSpace;
 gradient.minFilter=gradient.magFilter=THREE.LinearFilter;gradient.generateMipmaps=false;
 gradient.wrapS=gradient.wrapT=THREE.ClampToEdgeWrapping;gradient.needsUpdate=true;
 gradient.userData={policy:SOFT_TOON_POLICY,shared:true,domain:'dot(N,L) -1..1',nominalBytes:1024};return gradient;
}
const allowed=new Set(['color','map','alphaMap','alphaTest','alphaToCoverage','side','transparent','opacity','depthWrite','depthTest','vertexColors','flatShading','fog','wireframe','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','toneMapped','dithering','visible']);
export function toonParameters(values={}){return Object.fromEntries(Object.entries(values).filter(([key])=>allowed.has(key)));}
export function makeSoftToonMaterial(parameters={},overrides={}){
 const {onBeforeCompile,...values}=overrides;
 const material=new THREE.MeshToonMaterial({gradientMap:characterGradient(),...toonParameters(parameters),...toonParameters(values)});
 material.onBeforeCompile=function(shader,renderer){
  if(!shader.fragmentShader.includes('#include <lights_toon_fragment>'))throw Error('Expected genuine Three Toon lighting');
  onBeforeCompile?.call(this,shader,renderer);
  material.userData.toonCompiled={policy:SOFT_TOON_POLICY,realToonLighting:true,sharedGradient:true};
 };
 material.customProgramCacheKey=()=>SOFT_TOON_POLICY;
 material.userData={...material.userData,renderMode:CHARACTER_RENDER_MODE,shadingPolicy:SOFT_TOON_POLICY,environmentIBL:false};return material;
}
export function characterSoftToonState(){return{mode:CHARACTER_RENDER_MODE,gradientAllocated:!!gradient,gradientCount:gradient?1:0,gradientNominalBytes:gradient?1024:0,proceduralSurfaceTextures:gradient?1:0,normalMaps:false,roughnessMaps:false,regionalRoughnessConsumed:false,physicalExtensions:false,screenPasses:0,renderTargets:0,environment:'No IBL on Toon surfaces; real scene direct/hemi/shadow lighting'};}
