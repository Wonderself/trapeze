import {BufferAttribute} from 'three';

// Original low-frequency pigment adaptation, NOT a scan or downloaded image.
// Run once on the final authored neutral head, after sculpt/landmark transport.
// Values multiply linear albedo. White is exactly neutral at neck/back seams.
export const FACE_PIGMENTATION_POLICY='sunny05-subtle-neutral-neck-rgb8-v1';
export const FACE_PIGMENTATION_PARAMETERS=Object.freeze({
 maxBytesPerActor:48*1024,
 cheekGreen:.025,cheekBlue:.035,noseGreen:.020,noseBlue:.025,
 lipGreen:.070,lipBlue:.035,
 neutralBelowY:-.135,fullAboveY:-.100,
});
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const bell=x=>Math.exp(-.5*x*x);
export function applyFacePigmentation(geometry,character){
 const p=geometry.attributes.position,landmarks=geometry.userData.landmarks;
 if(!p||!landmarks?.mouth||!landmarks?.noseTip||!landmarks?.leftCheek||!landmarks?.rightCheek)throw Error('Final head positions and authored landmarks required for pigmentation');
 if(p.count*3>FACE_PIGMENTATION_PARAMETERS.maxBytesPerActor)throw Error('Face pigment RGB8 exceeds48KiB per actor');
 const colour=new Uint8Array(p.count*3),mouth=landmarks.mouth,nose=landmarks.noseTip;
 const cheeks=[landmarks.leftCheek,landmarks.rightCheek];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  // Zero below the chin and on rear surfaces, independently of texture UVs.
  const gate=smooth(FACE_PIGMENTATION_PARAMETERS.neutralBelowY,FACE_PIGMENTATION_PARAMETERS.fullAboveY,y)*smooth(.065,.140,z);
  let cheek=0;
  for(const c of cheeks){
   // Broad oblique cheek warmth, not two hard circles or makeup discs.
   const cx=c[0]*.78,cy=c[1]+.018;
   cheek=Math.max(cheek,bell((x-cx)/.056)*bell((y-cy+.12*(Math.abs(x)-Math.abs(cx)))/.043));
  }
  const nasal=bell((x-nose[0])/.029)*bell((y-nose[1])/.033)*smooth(nose[2]-.044,nose[2]-.006,z);
  const dx=(x-mouth[0])/.053,dy=(y-mouth[1])/.010;
  const lip=Math.exp(-.5*(dx**4+dy**4))*smooth(mouth[2]-.019,mouth[2]-.004,z);
  const green=1-gate*(cheek*FACE_PIGMENTATION_PARAMETERS.cheekGreen+nasal*FACE_PIGMENTATION_PARAMETERS.noseGreen+lip*FACE_PIGMENTATION_PARAMETERS.lipGreen);
  const blue=1-gate*(cheek*FACE_PIGMENTATION_PARAMETERS.cheekBlue+nasal*FACE_PIGMENTATION_PARAMETERS.noseBlue+lip*FACE_PIGMENTATION_PARAMETERS.lipBlue);
  colour[i*3]=255;colour[i*3+1]=Math.round(255*green);colour[i*3+2]=Math.round(255*blue);
 }
 geometry.setAttribute('color',new BufferAttribute(colour,3,true));
 geometry.userData.facePigmentation={policy:FACE_PIGMENTATION_POLICY,character,vertexCount:p.count,byteLength:colour.byteLength,normalized:true,storage:'Uint8 RGB, linear-albedo multipliers',run:'Once after final sculpt; constant across morphs and gameplay',sourceSHA256:geometry.userData.sculpt?.sourceSHA256||null};
 return geometry;
}
