import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import heads from '../src/data/human-heads.json' with {type:'json'};
import hair from '../src/data/human-hair.json' with {type:'json'};
import {createFaceGeometry} from '../src/face-geometry.js';
import {createNativeHairGeometry} from '../src/character-detail-geometry.js';
import {applyCharacterSculpt} from '../src/character-sculpt.js';

function nativeFace(female){
 const previous=globalThis.__TRAPEZE_SCULPT_DISABLED__;
 globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
 try{return createFaceGeometry({female});}
 finally{if(previous===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previous;}
}

for(const character of['marc','claire'])test(`${character}: native topology retains its anatomy and the source sculpt preserves UVs and coherent morph normals`,()=>{
 const base=nativeFace(character==='claire'),geometry=createFaceGeometry({female:character==='claire'}),position=base.attributes.position;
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
test('hair shading retains native fitted geometry and UVs for both hairstyles',()=>{
 for(const character of['marc','claire']){
  const geometry=createNativeHairGeometry(character),source=hair[character];
  for(const [name,values]of[['position',source.positions],['uv',source.uv]]){assert.equal(geometry.attributes[name].array.length,values.length);for(let i=0;i<values.length;i++)assert(Math.abs(geometry.attributes[name].array[i]-values[i])<1e-6);}
  assert([...geometry.attributes.normal.array].every(Number.isFinite));assert([...geometry.morphAttributes.normal[0].array].every(Number.isFinite));geometry.dispose();
 }
});
test('Claire hairstyle keeps both eyes, nose and mouth clear from frontal portrait angles',()=>{
 const geometry=applyCharacterSculpt(createNativeHairGeometry('claire'),'claire','hair'),material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),mesh=new THREE.Mesh(geometry,material);
 mesh.updateMatrixWorld(true);const face=createFaceGeometry({female:true}),landmarks=face.userData.landmarks;
 for(const x of[-.25,0,.25])for(const key of['leftEyeCenter','rightEyeCenter','noseTip','mouth']){
  const origin=new THREE.Vector3(x,.105,2.64),target=new THREE.Vector3(...landmarks[key]);if(key.includes('Eye'))target.z+=.025;
  const direction=target.clone().sub(origin),ray=new THREE.Raycaster(origin,direction.clone().normalize(),0,direction.length()-.0001);
  assert.equal(ray.intersectObject(mesh,false).length,0,`hair geometry covers ${key} from portrait angle ${x}`);
 }
 geometry.dispose();material.dispose();face.dispose();
});
