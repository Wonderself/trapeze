// Historical authored-render reference; active Pixel14 is verified separately.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {CHARACTER_RENDER_MODE,CHARACTER_RENDER_PROFILE} from '../src/legacy-character-render-profile.js';
import heads from '../src/data/human-heads.json' with {type:'json'};
import hair from '../src/data/human-hair.json' with {type:'json'};
import {createFaceGeometry,createLegacyFaceGeometry} from '../src/face-geometry.js';
import {ACTIVE_HEAD_PROFILE} from '../src/original-head-geometry.js';
import originalHeads from '../src/data/original-cartoon-head.json' with {type:'json'};
import {createNativeHairGeometry} from '../src/character-detail-geometry.js';
import {applyCharacterSculpt} from '../src/character-sculpt.js';
import {createHero,poseHero} from '../src/player.js';
import {applyFacePigmentation} from '../src/face-pigmentation.js';
import sculpture from '../src/data/human-sculpt.json' with {type:'json'};

// Independent source expectation for the explicitly versioned sparse encoding.
function activeSourcePart(source){
 if(originalHeads.schema==='original-cartoon-head-v1')return source;
 assert.equal(originalHeads.schema,'original-cartoon-head-v2');assert.equal(originalHeads.geometryEncoding,'sparse-absolute-float32-v1');
 const expand=(basis,overrides)=>{const values=new Float32Array(basis);let previous=-1;assert.equal(overrides.length%4,0);for(let offset=0;offset<overrides.length;offset+=4){const id=overrides[offset];assert(Number.isInteger(id)&&id>previous&&id<values.length/3);previous=id;for(let axis=0;axis<3;axis++)values[id*3+axis]=overrides[offset+axis+1];}return values;};
 return{...source,morphs:source.morphs.map(morph=>({...morph,positions:expand(source.positions,morph.positionOverrides),normals:expand(source.normals,morph.normalOverrides)}))};
}

function nativeFace(female){
 const previous=globalThis.__TRAPEZE_SCULPT_DISABLED__;
 globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
 try{return createLegacyFaceGeometry({female});}
 finally{if(previous===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previous;}
}

for(const character of['marc','claire'])test(`${character}: historical native reference retains its anatomy and source sculpt UVs and coherent morph normals`,()=>{
 const base=nativeFace(character==='claire'),geometry=createLegacyFaceGeometry({female:character==='claire'}),position=base.attributes.position;
 assert.deepEqual(geometry.index.array,base.index.array,'the authored sculpt cannot silently replace native topology');
 assert.deepEqual(geometry.attributes.uv.array,base.attributes.uv.array,'the authored sculpt keeps every native UV split');
 const key=(x,y,z)=>[x,y,z].map(v=>Math.round(v*1e6)).join(',');
 const originals=new Map(),source=heads.heads[character].positions;
 for(let i=0;i<source.length;i+=3)if(source[i+1]>=-.205){const k=key(...source.slice(i,i+3));if(!originals.has(k))originals.set(k,[]);originals.get(k).push(heads.uv.slice(i/3*2,i/3*2+2));}
 const groups=new Map();let maximum=0;
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i),k=key(x,y,z);
  if(y>=-.205){assert(originals.has(k),'native cranium/jaw coordinates changed');const uv=[geometry.attributes.uv.getX(i),geometry.attributes.uv.getY(i)];assert(originals.get(k).some(pair=>Math.hypot(pair[0]-uv[0],pair[1]-uv[1])<1e-6),'native skin UV changed');}
  if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i);
  const actual=geometry.attributes.position,expression=geometry.morphAttributes.position[1];maximum=Math.max(maximum,Math.hypot(actual.getX(i)-expression.getX(i),actual.getY(i)-expression.getY(i),actual.getZ(i)-expression.getZ(i)));
 }
 // The child source has a broader, rounded closed-mouth smile. Bound its
 // amplitude relative to the actual authored head, then independently reject
 // a moving skull or neck. The former raw adult 2–3.5mm cap did neither.
 const actual=geometry.attributes.position,expression=geometry.morphAttributes.position[1];
 let minX=Infinity,maxX=-Infinity;
 for(let i=0;i<actual.count;i++){minX=Math.min(minX,actual.getX(i));maxX=Math.max(maxX,actual.getX(i));}
 const width=maxX-minX,{mouth,noseTip,leftEyeCenter,rightEyeCenter}=geometry.userData.landmarks;
 const eyeY=Math.max(leftEyeCenter[1],rightEyeCenter[1]);let energy=0,mouthEnergy=0,protectedMaximum=0;
 for(let i=0;i<actual.count;i++){
  const x=actual.getX(i),y=actual.getY(i),z=actual.getZ(i);
  const d=Math.hypot(x-expression.getX(i),y-expression.getY(i),z-expression.getZ(i));energy+=d*d;
  if(Math.abs(x-mouth[0])<.36*width&&y>mouth[1]-.15*width&&y<mouth[1]+.22*width&&z>noseTip[2]-.20*width)mouthEnergy+=d*d;
  if(z<0||y>eyeY+.09*width||y<mouth[1]-.23*width||Math.abs(x-mouth[0])>.40*width)protectedMaximum=Math.max(protectedMaximum,d);
 }
 assert(maximum/width>.004&&maximum/width<.015,'expression stays below 1.5% of the authored head width');
 assert(mouthEnergy/energy>.99,'at least 99% of expression displacement energy stays in mouth and cheeks');
 assert(protectedMaximum/width<=1e-5,'expression cannot move the skull, sides or neck');
 for(const attribute of[geometry.attributes.faceRegion,...geometry.morphAttributes.position,...geometry.morphAttributes.normal])assert([...attribute.array].every(Number.isFinite));
 for(const normal of geometry.morphAttributes.normal)for(const duplicates of groups.values())for(const i of duplicates){const j=duplicates[0];assert(Math.hypot(normal.getX(i)-normal.getX(j),normal.getY(i)-normal.getY(j),normal.getZ(i)-normal.getZ(j))<1e-5,'blink/expression reopened a UV seam in the normals');}
 geometry.dispose();base.dispose();
});
test('historical hair reference retains native fitted geometry and UVs for both hairstyles',()=>{
 for(const character of['marc','claire']){
  const geometry=createNativeHairGeometry(character),source=hair[character];
  for(const [name,values]of[['position',source.positions],['uv',source.uv]]){assert.equal(geometry.attributes[name].array.length,values.length);for(let i=0;i<values.length;i++)assert(Math.abs(geometry.attributes[name].array[i]-values[i])<1e-6);}
  assert([...geometry.attributes.normal.array].every(Number.isFinite));assert([...geometry.morphAttributes.normal[0].array].every(Number.isFinite));geometry.dispose();
 }
});
test('Claire hairstyle keeps both eyes, nose and mouth clear from frontal portrait angles',()=>{
 const authored=ACTIVE_HEAD_PROFILE.kind==='authored-cartoon-head-v1',hero=authored?createHero('claire'):null;
 const geometry=authored?hero.userData.nativeHair.geometry:applyCharacterSculpt(createNativeHairGeometry('claire'),'claire','hair'),material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),mesh=new THREE.Mesh(geometry,material);
 mesh.updateMatrixWorld(true);const face=createFaceGeometry({female:true}),landmarks=face.userData.landmarks;
 for(const x of[-.25,0,.25])for(const key of['leftEyeCenter','rightEyeCenter','noseTip','mouth']){
  const origin=new THREE.Vector3(x,.105,2.64),target=new THREE.Vector3(...landmarks[key]);if(key.includes('Eye'))target.z+=.025;
  const direction=target.clone().sub(origin),ray=new THREE.Raycaster(origin,direction.clone().normalize(),0,direction.length()-.0001);
  assert.equal(ray.intersectObject(mesh,false).length,0,`hair geometry covers ${key} from portrait angle ${x}`);
 }
 geometry.dispose();material.dispose();face.dispose();
});

for(const character of ['marc','claire'])test(`${character}: active authored topology consumes its complete source independently of the historical native factory`,()=>{
 if(ACTIVE_HEAD_PROFILE.kind!=='authored-cartoon-head-v1')return;
 const hero=createHero(character),actor=originalHeads.actors[character],parts={face:hero.userData.face,hair:hero.userData.nativeHair};
 for(const part of ['face','hair']){
  const geometry=parts[part].geometry,source=activeSourcePart(actor[part]);
  assert.equal(geometry.userData.authoredHead.kind,'authored-cartoon-head-v1');assert.equal(geometry.userData.authoredHead.geometryMode,'authored-final');
  for(const [attribute,key]of [['position','positions'],['normal','normals'],['uv','uvs']])assert.deepEqual(geometry.attributes[attribute].array,new Float32Array(source[key]));
  assert.deepEqual(Array.from(geometry.index.array),source.indices);assert.deepEqual(geometry.groups,source.groups);assert.equal(geometry.morphTargetsRelative,false);
  for(let key=0;key<source.morphs.length;key++){
   assert.deepEqual(geometry.morphAttributes.position[key].array,new Float32Array(source.morphs[key].positions));assert.deepEqual(geometry.morphAttributes.normal[key].array,new Float32Array(source.morphs[key].normals));
  }
  assert.equal(geometry.morphAttributes.position.length,part==='face'?4:1);assert.equal(geometry.morphAttributes.normal.length,part==='face'?4:1);
 }
});

for(const character of['marc','claire'])test(`${character}: historical native reference keeps its original low-frequency skin budget`,()=>{
 const hero=createHero(character,{headProfile:'legacy-native-head-v1'}),g=hero.userData.face.geometry,p=g.attributes.position,rgb=g.attributes.color.array,rho=g.attributes.skinRoughness.array;
 assert.equal(g.userData.facePigmentation.policy,'wholegame06-warm-neutral-neck-rgb8-v1');
 assert.equal(g.userData.festivalFaceStyle,undefined,'historical native skin cannot inherit the new cartoon pigment');
 for(let i=0;i<p.count;i++){
  const colour=Array.from(rgb.subarray(i*3,i*3+3));
  assert(colour.every((value,k)=>value>=[245,201,204][k]&&value<=255),'historical low-frequency albedo budget remains unchanged');
  assert(rho[i]>=138&&rho[i]<=209);
  if(p.getY(i)<=-.135||p.getZ(i)<=.065){assert.deepEqual(colour,[255,255,255]);assert.equal(rho[i],179);}
 }
 hero.traverse(object=>{if(object.isMesh)object.geometry.dispose();});
});

for(const character of['marc','claire'])test(`${character}: current layered RGB8 and generated R8 stay source-bound and stable through actual acting morphs`,()=>{
 const hero=createHero(character),face=hero.userData.face,g=face.geometry,p=g.attributes.position,colour=g.attributes.color;
 // Rebuild the original producer independently on a geometry clone. The old
 // skin budget remains strict; only the explicitly declared, localized overlay
 // gets its own bounded pigment envelope on the current cartoon face.
 const baseGeometry=g.clone();baseGeometry.userData={...g.userData};applyFacePigmentation(baseGeometry,character);
 const baseColour=baseGeometry.attributes.color.array,baseRoughness=baseGeometry.attributes.skinRoughness.array;
 const before=colour.array.slice(),meta=structuredClone(g.userData.facePigmentation),version=colour.version;
 const rough=g.attributes.skinRoughness,roughBefore=rough.array.slice(),roughMeta=structuredClone(g.userData.skinSurfaceResponse),roughVersion=rough.version;
 assert(rough.array instanceof Uint8Array);assert.equal(rough.itemSize,1);assert.equal(rough.normalized,true);assert.equal(rough.count,p.count);assert.equal(rough.array.byteLength,p.count);assert(rough.array.byteLength<=5120);
 assert.equal(roughMeta.policy,'wholegame06-regional-roughness-r8-v1');assert.equal(roughMeta.sourceSHA256,sculpture.sources[character].blendSHA256);assert.equal(roughMeta.baseRoughness,.70);assert.equal(roughMeta.byteLength,p.count);assert.equal(roughMeta.vertexCount,p.count);assert.equal(roughMeta.normalized,true);
 assert(colour.array instanceof Uint8Array,'pigment is actual RGB8, not Float32 or a metadata claim');
 assert.equal(colour.itemSize,3);assert.equal(colour.normalized,true);assert.equal(colour.count,p.count);
 assert.equal(colour.array.byteLength,p.count*3);assert(colour.array.byteLength<=48*1024);
 assert.equal(meta.policy,'festival11-source-surface-pigment-v1');assert.equal(meta.basePolicy,'wholegame06-warm-neutral-neck-rgb8-v1');assert.equal(meta.overlayPolicy,'festival11-source-surface-pigment-v1');assert.equal(meta.character,character);
 assert.equal(meta.sourceSHA256,sculpture.sources[character].blendSHA256,'pigment must be generated after the current authored sculpt');
 assert.equal(meta.vertexCount,p.count);assert.equal(meta.byteLength,colour.array.byteLength);assert.equal(meta.normalized,true);
 assert.deepEqual(roughBefore,baseRoughness,'the colour overlay cannot alter regional roughness source data');
 let neutral=0,changed=0,roughChanged=0,redChanged=0,seams=0,overlayChanged=0,strongFreckles=0;const byPosition=new Map();
 for(let i=0;i<p.count;i++){
  const rgb=Array.from(before.subarray(i*3,i*3+3)),base=Array.from(baseColour.subarray(i*3,i*3+3)),rho=roughBefore[i];
  assert(base.every((value,k)=>value>=[245,201,204][k]&&value<=255),'base low-frequency pigment stays within its original albedo budget');
  assert(rgb.every((value,k)=>value>=[222,156,149][k]&&value<=base[k]),'declared cheek/freckle overlay stays within its independent albedo budget');
  if(rgb.some((value,k)=>value!==base[k]))overlayChanged++;
  if(base[0]-rgb[0]>=5)strongFreckles++;
  if(p.getY(i)<=-.05||p.getZ(i)<=.16)assert.deepEqual(rgb,base,'the overlay cannot reach the protected cervical/back region');
  assert(rho>=138&&rho<=209,'PBR roughness stays within the accepted .54–.82 interval');if(rgb[0]<255)redChanged++;if(rho!==179)roughChanged++;
  if(rgb[1]<255||rgb[2]<255)changed++;
  // Independent seam contract: changing helper parameters cannot silently
  // tint the neck/back by changing both implementation and expected values.
  if(p.getY(i)<=-.135||p.getZ(i)<=.065){neutral++;assert.deepEqual(rgb,[255,255,255],'neck/back must be exactly neutral');assert.equal(rho,179,'neck/back must retain neutral quantized roughness');}
  const key=[p.getX(i),p.getY(i),p.getZ(i)].join(','),uv=[g.attributes.uv.getX(i),g.attributes.uv.getY(i)];
  if(byPosition.has(key)){
   const previous=byPosition.get(key);assert.deepEqual(rgb,previous.rgb,'spatially identical UV splits cannot have a pigment seam');assert.equal(rho,previous.rho,'UV splits cannot acquire a roughness seam');
   if(uv[0]!==previous.uv[0]||uv[1]!==previous.uv[1])seams++;
  }else byPosition.set(key,{rgb,uv,rho});
 }
 assert(overlayChanged>100&&overlayChanged<=600,'the new pigment is a localized cheek/freckle treatment, not a global skin replacement');
 assert(strongFreckles>=3&&strongFreckles<=12,'the actual RGB8 contains a small set of visible freckle vertices');
 assert(neutral>100,'the protected seam check must cover actual geometry');
 assert(changed>100,'a constant white fallback is not face pigmentation');assert(redChanged>10,'the accepted warm lip response must be present');assert(roughChanged>100,'a constant roughness fallback is not a regional response');assert(seams>0,'actual UV splits must be exercised');
 const faceMaterials=Array.isArray(face.material)?face.material:[face.material],bodyMaterials=[];
 hero.traverse(object=>{if(!object.isMesh)return;for(const material of(Array.isArray(object.material)?object.material:[object.material]))if(material.userData.surfaceKind==='native-body-skin')bodyMaterials.push(material);});
 for(const material of faceMaterials){assert.equal(material.type,CHARACTER_RENDER_PROFILE.skin);assert.equal(material.isMeshPhysicalMaterial===true,false);assert.equal(material.vertexColors,true);
  if(CHARACTER_RENDER_MODE==='toon'){
   assert.equal(material.isMeshToonMaterial,true);assert.equal(material.roughness,undefined);assert.equal(material.userData.skinSurfaceResponse,undefined);assert.equal(material.userData.skinSurfaceCompiled,undefined);
   assert.equal(material.userData.regionalRoughness.generated,true);assert.equal(material.userData.regionalRoughness.consumed,false);
   const original=THREE.ShaderLib.toon,shader={vertexShader:original.vertexShader,fragmentShader:original.fragmentShader};material.onBeforeCompile(shader,{});
   assert.deepEqual(material.userData.toonCompiled,{policy:'soft-diffuse-shelves-c09-v1',realToonLighting:true,sharedGradient:true});
   assert.equal(shader.vertexShader,original.vertexShader,'Toon face cannot replace source/morph/skin/normal stages');assert.equal(shader.fragmentShader,original.fragmentShader,'The Toon ramp uses genuine existing lighting, no hidden shader fill');assert(!shader.vertexShader.includes('attribute float skinRoughness'),'Retained R8 must not become a Toon shader input');
   assert(material.gradientMap.isDataTexture);assert.equal(material.gradientMap.image.width,256);assert.equal(material.gradientMap.image.height,1);assert.equal(material.gradientMap.image.data.byteLength,1024);
   continue;
  }
  assert.equal(material.isMeshStandardMaterial,true);assert.equal(material.userData.skinSurfaceResponse.policy,'wholegame06-regional-roughness-r8-v1');
  const original=THREE.ShaderLib.standard,shader={vertexShader:original.vertexShader,fragmentShader:original.fragmentShader};material.onBeforeCompile(shader,{});
  assert.equal(shader.fragmentShader.split('roughnessFactor = clamp(vSkinRoughness, 0.54, 0.82);').length,2);assert(shader.fragmentShader.indexOf('roughnessFactor = clamp(vSkinRoughness')>shader.fragmentShader.indexOf('#include <roughnessmap_fragment>'));
  for(const token of ['#include <beginnormal_vertex>','#include <morphnormal_vertex>','#include <skinnormal_vertex>','#include <defaultnormal_vertex>','#include <begin_vertex>','#include <morphtarget_vertex>','#include <skinning_vertex>','#include <project_vertex>'])assert.equal(shader.vertexShader.split(token).length,original.vertexShader.split(token).length,'regional response cannot replace position/normal stages');
  assert.equal(shader.vertexShader.replace('\nattribute float skinRoughness;\nvarying float vSkinRoughness;','').replace('\nvSkinRoughness = skinRoughness;',''),original.vertexShader,'regional roughness cannot change any original Standard vertex code');
  assert.equal(shader.fragmentShader.replace('\nvarying float vSkinRoughness;','').replace('\nroughnessFactor = clamp(vSkinRoughness, 0.54, 0.82);',''),original.fragmentShader,'only the approved roughness response may change Standard fragment code');
 }
 assert(bodyMaterials.length>0);for(const material of bodyMaterials){assert.equal(material.vertexColors,false,'head-only RGB8 must not alter the body material');assert.equal(material.type,CHARACTER_RENDER_PROFILE.skin);assert.equal(material.roughness,CHARACTER_RENDER_MODE==='toon'?undefined:.70);assert.equal(material.userData.skinSurfaceResponse,undefined);assert.equal(material.userData.skinSurfaceCompiled,undefined);if(CHARACTER_RENDER_MODE==='toon'){assert.equal(material.userData.regionalRoughness.generated,false);assert.equal(material.userData.regionalRoughness.consumed,false);assert.equal(material.gradientMap,faceMaterials[0].gradientMap,'Body borrows the same single Toon ramp');}}
 assert.equal(face.morphTargetInfluences.length,4);assert.equal(g.morphAttributes.position.length,4);
 for(let morph=0;morph<4;morph++){
  poseHero(hero,.4+morph*.23,morph?'fly':'swing',0,morph?{phase:'apex',flightT:.6,duration:1.9,figure:{type:['tuck','layout','twist'][morph-1],phase:'active',age:.6,pitch:.4,twist:.6}}:{phase:'swing'});
  face.morphTargetInfluences.fill(0);face.morphTargetInfluences[morph]=.8;
  let displaced=false;
  for(let i=0;i<p.count&&!displaced;i++){
   const actual=face.getVertexPosition(i,new THREE.Vector3());
   displaced=actual.distanceTo(new THREE.Vector3().fromBufferAttribute(p,i))>1e-8;
  }
  assert(displaced,`actual source morph ${morph} must move vertices`);
  assert.equal(g.attributes.skinRoughness,rough,'acting cannot allocate a new roughness buffer');assert.deepEqual(rough.array,roughBefore);assert.equal(rough.version,roughVersion);assert.deepEqual(g.userData.skinSurfaceResponse,roughMeta);
  assert.equal(g.attributes.color,colour,'acting cannot allocate a new pigment buffer');
  assert.equal(colour.version,version,'acting cannot request per-frame pigment uploads');
  assert.deepEqual(colour.array,before,'all acting shapes retain the same source-bound pigment bytes');
  assert.deepEqual(g.userData.facePigmentation,meta);
 }
 baseGeometry.dispose();hero.traverse(object=>{if(object.isMesh)object.geometry.dispose();});
});
