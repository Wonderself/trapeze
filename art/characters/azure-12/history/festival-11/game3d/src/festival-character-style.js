// Original Festival11 styling on the existing editable character surfaces.
// No new geometry, texture, shader hook, renderer, animation allocation or draw.
import * as THREE from 'three';
import {createFrontSurfaceSampler} from './geometry-surface.js';

export const FESTIVAL_CHARACTER_STYLE='festival11-source-surface-pigment-v1';
export const FESTIVAL_FACE_BASE_POLICY='wholegame06-warm-neutral-neck-rgb8-v1';
export const FESTIVAL_FACE_OVERLAY_PARAMETERS=Object.freeze({maxFreckleStrength:.29,freckleRed:.32,freckleGreen:.68,freckleBlue:.79,cheekGreen:.026,cheekBlue:.041,protectedBelowY:-.05,protectedBehindZ:.16});
const clamp=THREE.MathUtils.clamp,smooth=THREE.MathUtils.smoothstep;
const bell=x=>Math.exp(-.5*x*x);
const actor=character=>{if(!['marc','claire'].includes(character))throw Error('Unknown festival character');return character;};
const rgb=hex=>new THREE.Color(hex).toArray();
const palettes=Object.freeze({
 marc:Object.freeze({base:rgb(0x13cad2),ink:rgb(0x153f68),cream:rgb(0xfff4ca),accent:rgb(0xffb83d),coral:rgb(0xff795f),trouser:rgb(0x27538c)}),
 claire:Object.freeze({base:rgb(0xb35cf4),ink:rgb(0x4b3a8c),cream:rgb(0xfff3cf),accent:rgb(0xffcd50),coral:rgb(0x29d7d0),trouser:rgb(0x495fd4)}),
});

// A pigment-only signature. The neutral cervical ring and back stay byte exact.
// The freckles use the saved cheek landmarks, not floating face decals.
export function applyFestivalFaceStyle(geometry,character){
 actor(character);
 const source=geometry.userData.authoredHead;
 if(source?.kind!=='authored-cartoon-head-v1'||source.geometryMode!=='authored-final')return geometry;
 const position=geometry.attributes.position,colour=geometry.attributes.color,landmarks=geometry.userData.landmarks;
 if(!position||!colour||colour.array.constructor!==Uint8Array||!colour.normalized||colour.count!==position.count||!landmarks?.leftCheek||!landmarks?.rightCheek)throw Error('Source-bound RGB8 face required before Festival11 pigment');
 if(geometry.userData.festivalFaceStyle?.policy===FESTIVAL_CHARACTER_STYLE)return geometry;
 if(geometry.userData.facePigmentation?.policy!==FESTIVAL_FACE_BASE_POLICY||geometry.attributes.skinRoughness?.array?.constructor!==Uint8Array)throw Error('Declared base face pigment and retained R8 required before Festival11 overlay');
 geometry.userData.festivalBaseColorRGB8=new Uint8Array(colour.array);
 geometry.userData.festivalBaseRoughnessR8=new Uint8Array(geometry.attributes.skinRoughness.array);
 let changed=0,freckleVertices=0;
 const freckles=character==='marc'?[[-.026,.011],[-.006,.017],[.018,.008]]:[[-.024,.007],[-.003,.018],[.020,.010]];
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
  const front=smooth(z,.16,.21)*smooth(y,-.05,.035);
  if(front===0)continue;
  let cheek=0,freckle=0;
  for(const [side,key]of [[-1,'leftCheek'],[1,'rightCheek']]){
   const c=landmarks[key],cx=c[0]*.77,cy=c[1]+.020;
   cheek=Math.max(cheek,bell((x-cx)/.048)*bell((y-cy)/.031));
   for(const [dx,dy]of freckles){
    const fx=cx+side*dx,fy=cy+dy+(character==='marc'&&side<0?.003:0);
    freckle=Math.max(freckle,bell((x-fx)/.0054)*bell((y-fy)/.0054));
   }
  }
  cheek*=front;freckle*=front;
  const old=[colour.array[i*3],colour.array[i*3+1],colour.array[i*3+2]];
  const strength=character==='marc'?.29:.23;
  colour.array[i*3]=Math.round(old[0]*(1-strength*.32*freckle));
  colour.array[i*3+1]=Math.round(old[1]*(1-.026*cheek-strength*.68*freckle));
  colour.array[i*3+2]=Math.round(old[2]*(1-.041*cheek-strength*.79*freckle));
  if(old.some((value,k)=>value!==colour.array[i*3+k]))changed++;
  if(freckle>.2)freckleVertices++;
 }
 colour.needsUpdate=true;
 geometry.userData.festivalFaceStyle={policy:FESTIVAL_CHARACTER_STYLE,basePolicy:FESTIVAL_FACE_BASE_POLICY,overlayPolicy:FESTIVAL_CHARACTER_STYLE,parameters:{...FESTIVAL_FACE_OVERLAY_PARAMETERS},character,sourceSHA256:source.sourceSHA256,mode:'once-only RGB8 multiplication on saved authored face positions',changedVertices:changed,freckleVertices,geometryUnchanged:true,neckAndBackNeutral:true,retainedR8Unchanged:true,addedTextures:0,addedDraws:0};
 Object.assign(geometry.userData.facePigmentation,{policy:FESTIVAL_CHARACTER_STYLE,basePolicy:FESTIVAL_FACE_BASE_POLICY,overlayPolicy:FESTIVAL_CHARACTER_STYLE});
 return geometry;
}

// The saved Expression key previously ran near 0.12, concealing most of its
// authored 6mm smile. Use that existing key more clearly; closure keys are not
// changed, combined or replaced here. Legacy native reference keeps its pose.
export function festivalExpressionWeight({character='marc',idle=false,relief=0,effort=0,surprise=0,recentCatch=false,catchAge=Infinity}={}){
 actor(character);
 const finite=v=>Number.isFinite(v)?v:0;
 const catchPulse=recentCatch?smooth(finite(catchAge),.12,.23)*(1-smooth(finite(catchAge),.45,.70)):0;
 return clamp(.22+(idle?(character==='claire'?.16:.11):0)+.30*clamp(finite(relief),0,1)-.13*clamp(finite(effort),0,1)-.12*clamp(finite(surprise),0,1)+.18*catchPulse,0,.78);
}

// Distinct, gently asymmetric brows: Marc's little raised left brow and
// Claire's softer longer arch. Same145 vertices/224 triangles as current brows.
export function createFestivalEyebrowGeometry(landmark,side,female=false,head){
 if(!head?.attributes?.position||![-1,1].includes(side))throw Error('Saved head surface and brow side required');
 const [cx,cy,cz]=landmark,sample=createFrontSurfaceSampler(head),segments=28,rows=4;
 const width=female?.077:.080,thickness=female?.0068:.0086;
 const lift=female?(side<0?.003:.0015):(side<0?.006:-.001),arch=female?.016:.011;
 const positions=[],uv=[],indices=[];
 for(let i=0;i<=segments;i++){
  const t=i/segments,outer=side<0?1-t:t,x=cx+(t-.5)*width;
  const center=cy+lift+arch*Math.sin(Math.PI*t)-.0045*outer;
  const taper=Math.pow(Math.max(0,Math.sin(Math.PI*t)),.55)*(1-.34*outer);
  for(let j=0;j<=rows;j++){
   const cross=j/rows*2-1,y=center+cross*thickness*taper,z=sample(x,y,cz)+.00040+.0014*(1-cross*cross)*taper;
   positions.push(x,y,z);uv.push(t,j/rows);
   if(i&&j){const a=i*(rows+1)+j;indices.push(a-rows-2,a-1,a-rows-1,a-rows-1,a-1,a);}
  }
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();
 geometry.userData.design='festival11-asymmetric-personality-brow';geometry.userData.sourceSHA256=head.userData.authoredHead?.sourceSHA256||null;
 return geometry;
}

function starField(x,y,cx,cy,radius){
 const dx=x-cx,dy=y-cy,angle=Math.atan2(dx,dy),r=Math.hypot(dx,dy);
 // An original five-point star, not a downloaded badge or floating mesh.
 const edge=radius*(.70+.30*Math.cos(angle*5));return 1-smooth(r,edge-.006,edge+.006);
}

function writeGarmentPigment(colours,index,x,y,z,part,character){
 const p=palettes[character],front=smooth(z,.025,.075);
 if(part==='bottom'){
  const side=smooth(Math.abs(x),.125,.163);
  // A clean narrow side ribbon follows the real skinned trouser surface.
  const ink=side*.22,ribbon=side*.82*(1-smooth(y,.18,.24));
  for(let k=0;k<3;k++){
   const c=THREE.MathUtils.lerp(THREE.MathUtils.lerp(p.trouser[k],p.ink[k],ink),p.coral[k],ribbon);
   colours[index+k]=Math.round(clamp(c,0,1)*255);
  }
  return;
 }
 const shoulder=smooth(y,character==='marc'?.93:.96,character==='marc'?.985:1.015)*.94;
 const panel=(1-smooth(Math.abs(x+(character==='marc'?.13:-.13)),.030,.055))*(1-smooth(y,.77,.88))*.53;
 // A diagonal club sash, different handedness for each child.
 const diagonal=y-(character==='marc'?-.39:.39)*x;
 const sash=smooth(diagonal,.745,.760)*(1-smooth(diagonal,.800,.815))*front*.98;
 const cx=character==='marc'?.073:-.071,cy=character==='marc'?.866:.867;
 const star=starField(x,y,cx,cy,.063)*front;
 const outline=starField(x,y,cx,cy,.073)*front;
 for(let k=0;k<3;k++){
  let c=THREE.MathUtils.lerp(p.base[k],p.cream[k],shoulder);
  c=THREE.MathUtils.lerp(c,p.ink[k],panel);c=THREE.MathUtils.lerp(c,p.coral[k],sash);
  c=THREE.MathUtils.lerp(c,p.ink[k],outline);c=THREE.MathUtils.lerp(c,p.accent[k],star);
  colours[index+k]=Math.round(clamp(c,0,1)*255);
 }
}

export function applyFestivalWardrobeStyle(wardrobe,character){
 actor(character);if(!wardrobe?.parts)throw Error('Existing source-bound wardrobe required');
 if(wardrobe.festivalStyle?.policy===FESTIVAL_CHARACTER_STYLE&&wardrobe.festivalStyle.character===character)return wardrobe.festivalStyle;
 const records=[];
 for(const mesh of wardrobe.parts){
  const part=mesh.name==='Native top'?'top':mesh.name==='Native bottom'?'bottom':null;
  if(!part)continue;
  if(mesh.geometry.userData.festivalWardrobeStyle?.policy===FESTIVAL_CHARACTER_STYLE)continue;
  const geometry=mesh.geometry,p=geometry.attributes.position,source=geometry.userData.authoredHuman;
  if(!p||!source?.sourceSHA256||!mesh.material.isMeshToonMaterial)throw Error('Real source-bound Toon garment required');
  const colours=new Uint8Array(p.count*3);
  for(let i=0;i<p.count;i++)writeGarmentPigment(colours,i*3,p.getX(i),p.getY(i),p.getZ(i),part,character);
  geometry.setAttribute('color',new THREE.BufferAttribute(colours,3,true));
  mesh.material.color.set(0xffffff);mesh.material.vertexColors=true;mesh.material.needsUpdate=true;
  const record={policy:FESTIVAL_CHARACTER_STYLE,character,part,sourceSHA256:source.sourceSHA256,vertexCount:p.count,bytes:colours.byteLength,storage:'Uint8 RGB linear albedo',geometryUnchanged:true,addedTextures:0,addedDraws:0};
  geometry.userData.festivalWardrobeStyle=record;mesh.material.userData.festivalWardrobeStyle=FESTIVAL_CHARACTER_STYLE;records.push(record);
 }
 wardrobe.festivalStyle={policy:FESTIVAL_CHARACTER_STYLE,character,parts:records,totalBytes:records.reduce((sum,row)=>sum+row.bytes,0),addedTextures:0,addedDraws:0};
 return wardrobe.festivalStyle;
}
