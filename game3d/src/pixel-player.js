import * as THREE from 'three';
import {createPixelMovementRig} from './pixel-movement-rig.js';
import {poseHero} from './player-motion-rig.js';
import {attachPixelArt,preparePixelArt,pixelRecipeSHA256,updatePixelRenderBounds} from './pixel-character-art.js';
export {poseHero,getCOM,getInertia,getInertiaAboutAxis} from './player-motion-rig.js';
export {GRIP_Y,COM_Y,SCAPULA_MAX,UPPER_ARM,FOREARM,CHARACTER_SCALES,characterScale,gripSpan} from './player-metadata.js';

const PROFILE='pixel14-voxel-v1';
const clamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;
const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*u*(10+u*(-15+u*6));};

// Two small presentation-only palm bones follow the same transported bar frame
// as the old detailed hands. Their rotation never writes a physical wrist node.
function posePixelAppearance(hero,t,state,pose,context,barTargets){
 const rig=hero.userData.skeleton,grip=clamp(finite(pose.handGrip,pose.anchor));
 const reach=clamp(finite(pose.reachIntent,pose.anchor)),load=clamp(finite(pose.catchLoad));
 const residual=Math.atan2(Math.sin(finite(pose.twist)),Math.cos(finite(pose.twist)));
 const preparation=reach*(1-smooth(.28,.60,Math.abs(residual)));
 const across=new THREE.Vector3(1,0,0).transformDirection(rig.body.matrixWorld),barAcross=barTargets?.length===2?barTargets[1].clone().sub(barTargets[0]).normalize():across.clone();
 if(barAcross.dot(across)<0)barAcross.negate();across.lerp(barAcross,clamp(preparation+grip)).normalize();
 const idle=state==='idle'||state==='salute'||pose.phase==='idle'||pose.phase==='salute',rotations=[];
 for(let i=0;i<2;i++){
  const palm=rig.handMeshes[i],wrist=rig.wrists[i],side=i?1:-1;
  const along=wrist.getWorldPosition(new THREE.Vector3()).sub(rig.elbows[i].getWorldPosition(new THREE.Vector3())).normalize();
  const aligned=along.clone().addScaledVector(across,-along.dot(across)).normalize();
  const y=along.clone().lerp(aligned,clamp(preparation+grip)).normalize();if(y.lengthSq()<.01)y.set(0,1,0);
  const z=new THREE.Vector3().crossVectors(across,y).normalize(),x=new THREE.Vector3().crossVectors(y,z).normalize();
  const frame=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));
  const relaxed=idle&&!(pose.phase==='salute'&&i===1)?Math.PI/2:state==='fly'?.32:.12;
  frame.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-side*relaxed*(1-grip)*(1-preparation)));
  frame.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),load*.028));
  palm.quaternion.copy(wrist.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(frame));rotations.push(palm.quaternion.toArray());
 }
 Object.assign(pose,{handRotations:rotations,eyeAngles:[],eyeBlink:0,faceExpression:0,hairWind:0,shoeFlex:0});
}

export async function prepareCharacterGeometry(character){await preparePixelArt(character);}
export async function prepareCharacterSurfaces(characters=['marc','claire']){
 const selected=[...new Set(Array.isArray(characters)?characters:[characters])];
 if(!selected.length)throw new RangeError('At least one selected pixel character is required');
 for(const character of selected)await preparePixelArt(character);
 return{mode:'pixel',profile:PROFILE,loaded:0,expected:0,failed:[],files:[],geometryReady:true,
  recipeSHA256:selected.length===1?pixelRecipeSHA256(selected[0]):null,
  recipes:Object.fromEntries(selected.map(character=>[character,pixelRecipeSHA256(character)]))};
}
export function createHero(character){
 const hero=createPixelMovementRig(character);
 attachPixelArt(hero,{character});hero.userData.poseAppearance=posePixelAppearance;hero.userData.afterPoseAppearance=updatePixelRenderBounds;
 poseHero(hero,0,'idle',0);return hero;
}
export async function createHeroAsync(character,{yieldControl=()=>new Promise(resolve=>setTimeout(resolve,0)),onProgress=()=>{}}={}){
 onProgress({stage:'prepare',completed:0,total:3,progress:0});await preparePixelArt(character);await yieldControl();
 const hero=createPixelMovementRig(character);onProgress({stage:'rig',completed:1,total:3,progress:1/3});await yieldControl();
 attachPixelArt(hero,{character});hero.userData.poseAppearance=posePixelAppearance;hero.userData.afterPoseAppearance=updatePixelRenderBounds;onProgress({stage:'pixel-art',completed:2,total:3,progress:2/3});await yieldControl();
 poseHero(hero,0,'idle',0);onProgress({stage:'pose',completed:3,total:3,progress:1});return hero;
}
// Explicit zero-optics presentation: no hidden globe geometry or LOD caches.
export async function prepareOpticalLOD(){return inspectOpticalLOD();}
export function updateOpticalLOD(){return false;}
export function suspendOpticalLOD(){}
export function disposeOpticalLOD(){}
export function inspectOpticalLOD(){return{profile:PROFILE,kind:'pixel-no-optical-geometry',level:'pixel',cacheLevels:[],cacheLimit:0,cachedCPUAttributeBytes:0,activeAttributeBytes:0};}
