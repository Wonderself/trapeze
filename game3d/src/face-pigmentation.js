import {BufferAttribute} from 'three';

// Original low-frequency pigment and PBR roughness, not scan/photo microdetail.
// Construct once after the FINAL authored sculpt. No animation-time work.
export const FACE_PIGMENTATION_POLICY='wholegame06-warm-neutral-neck-rgb8-v1';
export const FACE_SURFACE_POLICY='wholegame06-regional-roughness-r8-v1';
export const FACE_PIGMENTATION_PARAMETERS=Object.freeze({
 maxBytesPerActor:48*1024,maxRoughnessBytesPerActor:5*1024,
 cheekGreen:.040,cheekBlue:.060,noseGreen:.025,noseBlue:.035,
 lipRed:.040,lipGreen:.145,lipBlue:.105,
 neutralBelowY:-.135,fullAboveY:-.100,
 baseRoughness:.70,cheekRoughnessDelta:-.040,noseRoughnessDelta:-.120,lipRoughnessDelta:.120,
});
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const bell=x=>Math.exp(-.5*x*x);
export function applyFacePigmentation(geometry,character){
 const p=geometry.attributes.position,landmarks=geometry.userData.landmarks,P=FACE_PIGMENTATION_PARAMETERS;
 if(!p||!landmarks?.mouth||!landmarks?.noseTip||!landmarks?.leftCheek||!landmarks?.rightCheek)throw Error('Final head positions and authored landmarks required for pigmentation');
 if(p.count*3>P.maxBytesPerActor||p.count>P.maxRoughnessBytesPerActor)throw Error('Face surface RGB8/R8 exceeds bounded actor budget');
 const colour=new Uint8Array(p.count*3),roughness=new Uint8Array(p.count),mouth=landmarks.mouth,nose=landmarks.noseTip;
 const cheeks=[landmarks.leftCheek,landmarks.rightCheek];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const gate=smooth(P.neutralBelowY,P.fullAboveY,y)*smooth(.065,.140,z);
  let cheek=0;
  for(const c of cheeks){const cx=c[0]*.78,cy=c[1]+.018;cheek=Math.max(cheek,bell((x-cx)/.056)*bell((y-cy+.12*(Math.abs(x)-Math.abs(cx)))/.043));}
  const nasal=bell((x-nose[0])/.029)*bell((y-nose[1])/.033)*smooth(nose[2]-.044,nose[2]-.006,z);
  const dx=(x-mouth[0])/.053,dy=(y-mouth[1])/.010;
  const lip=Math.exp(-.5*(dx**4+dy**4))*smooth(mouth[2]-.019,mouth[2]-.004,z);
  colour[i*3]=Math.round(255*(1-gate*lip*P.lipRed));
  colour[i*3+1]=Math.round(255*(1-gate*(cheek*P.cheekGreen+nasal*P.noseGreen+lip*P.lipGreen)));
  colour[i*3+2]=Math.round(255*(1-gate*(cheek*P.cheekBlue+nasal*P.noseBlue+lip*P.lipBlue)));
  // A broad, softer cheek/nose reflection and more matte lip contour. This
  // changes BRDF response, never illumination, normals or surface position.
  const response=P.baseRoughness+gate*(cheek*P.cheekRoughnessDelta+nasal*P.noseRoughnessDelta+lip*P.lipRoughnessDelta);
  roughness[i]=Math.round(255*Math.max(.54,Math.min(.82,response)));
 }
 geometry.setAttribute('color',new BufferAttribute(colour,3,true));
 geometry.setAttribute('skinRoughness',new BufferAttribute(roughness,1,true));
 const authored=geometry.userData.authoredHead;
 const sourceSHA256=authored?.kind==='authored-cartoon-head-v1'&&authored.geometryMode==='authored-final'?authored.sourceSHA256||null:geometry.userData.sculpt?.sourceSHA256||null;
 geometry.userData.facePigmentation={policy:FACE_PIGMENTATION_POLICY,character,vertexCount:p.count,byteLength:colour.byteLength,normalized:true,storage:'Uint8 RGB, linear-albedo multipliers',run:'Once after final sculpt; constant across morphs and gameplay',sourceSHA256};
 geometry.userData.skinSurfaceResponse={policy:FACE_SURFACE_POLICY,character,attribute:'skinRoughness',vertexCount:p.count,byteLength:roughness.byteLength,normalized:true,storage:'Uint8 R, PBR roughness',baseRoughness:P.baseRoughness,run:'Once after final sculpt; constant across morphs and gameplay',sourceSHA256};
 return geometry;
}

export function configureFaceSurfaceMaterial(material){
 if(!material.isMeshStandardMaterial||material.isMeshPhysicalMaterial)throw Error('Regional skin response requires simple Standard');
 if(material.userData.skinSurfaceResponse)return material;
 const previous=material.onBeforeCompile,previousKey=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=(shader,renderer)=>{
  previous?.(shader,renderer);
  for(const [source,token]of[[shader.vertexShader,'#include <color_vertex>'],[shader.fragmentShader,'#include <roughnessmap_fragment>']])if(!source.includes(token))throw Error('Unsupported Standard shader for regional skin response');
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute float skinRoughness;\nvarying float vSkinRoughness;')
   .replace('#include <color_vertex>','#include <color_vertex>\nvSkinRoughness = skinRoughness;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vSkinRoughness;')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor = clamp(vSkinRoughness, 0.54, 0.82);');
  material.userData.skinSurfaceCompiled={policy:FACE_SURFACE_POLICY,attribute:'skinRoughness',afterRoughnessMap:true,normalShaderUnchanged:true};
 };
 material.customProgramCacheKey=()=>previousKey()+'|'+FACE_SURFACE_POLICY;
 material.userData.skinSurfaceResponse={policy:FACE_SURFACE_POLICY,attribute:'skinRoughness',role:'face-only; body retains ordinary scalar Standard'};
 return material;
}
