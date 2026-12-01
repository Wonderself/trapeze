import * as THREE from 'three';
import {CHARACTER_RENDER_MODE} from './legacy-character-render-profile.js';

// Standard's ordinary diffuse/specular response, without Physical extensions.
// The existing scene environment is borrowed; this factory allocates no maps,
// geometry, gradient, render target, screen pass or custom lighting uniform.
const allowed=new Set(['color','map','roughness','metalness','envMapIntensity','alphaMap','alphaTest','alphaToCoverage','side','transparent','opacity','depthWrite','depthTest','vertexColors','flatShading','fog','wireframe','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','toneMapped','dithering','visible']);
export function standardParameters(values={}){return Object.fromEntries(Object.entries(values).filter(([key])=>allowed.has(key)));}
export function makeStandardMaterial(parameters={},overrides={}){
 const {onBeforeCompile,...values}=overrides;
 const material=new THREE.MeshStandardMaterial({metalness:0,roughness:.72,envMapIntensity:.38,...standardParameters(parameters),...standardParameters(values)});
 material.onBeforeCompile=(shader,renderer)=>{onBeforeCompile?.(shader,renderer);};
 material.customProgramCacheKey=()=>'character-simple-standard-sunny05-v1';
 material.userData.renderMode=CHARACTER_RENDER_MODE;return material;
}
export function characterStandardMaterialState(){return{mode:CHARACTER_RENDER_MODE,gradientAllocated:false,proceduralSurfaceTextures:0,normalMaps:false,roughnessMaps:false,physicalExtensions:false,screenPasses:0,environment:'Borrowed existing scene IBL'};}
