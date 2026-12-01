import * as THREE from 'three';
import {CHARACTER_RENDER_PROFILE} from './legacy-character-render-profile.js';

let gradient;
const gain={value:CHARACTER_RENDER_PROFILE.lightGain};
const allowed=new Set(['color','map','alphaMap','alphaTest','alphaToCoverage','side','transparent','opacity','depthWrite','depthTest','vertexColors','flatShading','fog','wireframe','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','toneMapped','dithering','visible']);
export function toonParameters(values={}){return Object.fromEntries(Object.entries(values).filter(([key])=>allowed.has(key)));}
export function toonGradientMap(){
 if(gradient)return gradient;
 const ramp=CHARACTER_RENDER_PROFILE.gradient,bytes=new Uint8Array(ramp.length*4);
 for(let i=0;i<ramp.length;i++)bytes.set([ramp[i],ramp[i],ramp[i],255],i*4);
 gradient=new THREE.DataTexture(bytes,ramp.length,1,THREE.RGBAFormat);
 gradient.name='Shared soft 32-level character toon ramp';gradient.colorSpace=THREE.NoColorSpace;
 gradient.minFilter=gradient.magFilter=THREE.LinearFilter;gradient.generateMipmaps=false;
 gradient.wrapS=gradient.wrapT=THREE.ClampToEdgeWrapping;gradient.needsUpdate=true;return gradient;
}
export function makeToonMaterial(parameters={},overrides={}){
 const {onBeforeCompile,...values}=overrides;
 const material=new THREE.MeshToonMaterial({...toonParameters(parameters),gradientMap:toonGradientMap(),...toonParameters(values)});
 material.onBeforeCompile=(shader,renderer)=>{
  shader.uniforms.uCharacterToonLightGain=gain;
  shader.fragmentShader='uniform float uCharacterToonLightGain;\n'+shader.fragmentShader;
  const outgoing='vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;';
  if(!shader.fragmentShader.includes(outgoing))throw Error('Expected real r160 toon lighting accumulation');
  shader.fragmentShader=shader.fragmentShader.replace(outgoing,'vec3 outgoingLight = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) * uCharacterToonLightGain + totalEmissiveRadiance;');
  onBeforeCompile?.(shader,renderer);
 };
 material.customProgramCacheKey=()=>'character-toon-soft-ramp-v2';
 material.userData.renderMode='toon';return material;
}
export function setCharacterToonLightGain(value){if(!Number.isFinite(value)||value<.5||value>1.5)throw new RangeError('Toon light gain outside authored bounds');gain.value=value;}
export function characterToonMaterialState(){return{mode:'toon',gradientBytes:CHARACTER_RENDER_PROFILE.gradient.length*4,gradientAllocated:!!gradient,lightGain:gain.value,screenPasses:0};}
