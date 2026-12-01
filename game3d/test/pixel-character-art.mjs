import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {createHero,poseHero,COM_Y} from '../src/pixel-player.js';
import {getPixelRecipe,pixelRecipeSHA256,PIXEL_CHARACTER_PROFILE,updatePixelRenderBounds} from '../src/pixel-character-art.js';
import {BODY_REST_LENGTH} from '../src/flight.js';

const source=JSON.parse(readFileSync(new URL('../src/data/pixel-characters.json',import.meta.url)));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const attributeHashes=geometry=>Object.fromEntries([...Object.entries(geometry.attributes),['index',geometry.index]].map(([key,attribute])=>[key,sha(new Uint8Array(attribute.array.buffer,attribute.array.byteOffset,attribute.array.byteLength))]));

test('both original pixel recipe hashes cover their actual editable source payload',()=>{
 assert.equal(source.schema,1);assert.equal(source.kind,'pixel14-voxel-character-recipes');assert.equal(source.profile,PIXEL_CHARACTER_PROFILE);
 for(const character of ['marc','claire']){
  const actual=sha(Buffer.from(JSON.stringify(source.actors[character])));
  assert.equal(source.recipeHashes[character],actual);assert.equal(pixelRecipeSHA256(character),actual);
  assert.deepEqual(getPixelRecipe(character),source.actors[character]);
 }
 assert.throws(()=>getPixelRecipe('unknown'));assert.throws(()=>pixelRecipeSHA256('unknown'));
});

for(const character of ['marc','claire']){
 test(character+': one small genuinely skinned coloured mesh replaces every optical/texture layer',()=>{
  const hero=createHero(character),mesh=hero.userData.pixelMesh,geometry=mesh.geometry;
  const meshes=[];hero.traverse(object=>{if(object.isMesh)meshes.push(object);});
  assert.deepEqual(meshes,[mesh]);assert.equal(mesh.isSkinnedMesh,true);assert.equal(mesh.frustumCulled,false);
  assert.equal(mesh.material.type,'MeshLambertMaterial');assert.equal(mesh.material.vertexColors,true);assert.equal(mesh.material.transparent,false);
  assert.equal(mesh.material.userData.environmentIBL,false);assert.equal(mesh.material.envMap,null);
  assert.equal(Object.values(mesh.material).filter(value=>value?.isTexture).length,0);assert.equal(geometry.attributes.uv,undefined);
  assert.equal(geometry.morphAttributes.position,undefined);assert.equal(hero.userData.nativeHair,undefined);
  assert.equal(geometry.attributes.position.array.constructor,Float32Array);assert.equal(geometry.attributes.normal.array.constructor,Int8Array);
  assert.equal(geometry.attributes.normal.normalized,true);assert.equal(geometry.attributes.color.array.constructor,Uint8Array);assert.equal(geometry.attributes.color.normalized,true);
  assert.equal(geometry.attributes.skinIndex.array.constructor,Uint8Array);assert.equal(geometry.attributes.skinWeight.array.constructor,Uint8Array);assert.equal(geometry.attributes.skinWeight.normalized,true);
  assert(geometry.attributes.position.count<2400,'pixel mesh exceeded its original small vertex budget');
  assert(geometry.index.count/3<1300,'pixel mesh exceeded its original small triangle budget');
  assert(hero.userData.pixelArt.attributeBytes<70*1024,'pixel mesh attributes exceeded70KiB');
  assert.equal(hero.userData.pixelArt.recipeSHA256,pixelRecipeSHA256(character));
  assert.deepEqual(attributeHashes(geometry),attributeHashes(createHero(character).userData.pixelMesh.geometry),'factory source output must be deterministic');
 });

 test(character+': rigid visual weights address real articulated bones and every triangle is nondegenerate',()=>{
  const hero=createHero(character),mesh=hero.userData.pixelMesh,g=mesh.geometry,p=g.attributes.position,weights=g.attributes.skinWeight,indices=g.attributes.skinIndex;
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  for(let i=0;i<p.count;i++){
   assert([p.getX(i),p.getY(i),p.getZ(i)].every(Number.isFinite));
   assert.equal(weights.getX(i),1);assert.equal(weights.getY(i)+weights.getZ(i)+weights.getW(i),0);
   assert(indices.getX(i)<mesh.skeleton.bones.length);assert.equal(indices.getY(i)+indices.getZ(i)+indices.getW(i),0);
   assert(mesh.skeleton.bones[indices.getX(i)].isObject3D);
  }
  for(let i=0;i<g.index.count;i+=3){
   a.fromBufferAttribute(p,g.index.getX(i));b.fromBufferAttribute(p,g.index.getX(i+1));c.fromBufferAttribute(p,g.index.getX(i+2));
   assert(b.sub(a).cross(c.sub(a)).lengthSq()>1e-14,'pixel source emitted a zero-area triangle');
  }
  for(const range of g.userData.pixelCharacter.ranges){
   assert.equal(range.boneIndex,g.attributes.skinIndex.getX(range.firstVertex));
   if(range.bone.endsWith('Palm'))assert.equal(mesh.skeleton.bones[range.boneIndex].parent,hero.userData.skeleton.wrists[range.bone.startsWith('Right')?1:0],'visual palm bone must not replace/move the physical wrist');
  }
 });

 test(character+': actual CPU skinning follows elbows and knees while cached bounds contain every posed vertex',()=>{
  const hero=createHero(character),mesh=hero.userData.pixelMesh,rig=hero.userData.skeleton,size=rig.size;
  hero.rotation.y=Math.PI/2;
  const bar=new THREE.Vector3(4,3,-2),grips=[bar.clone().add(new THREE.Vector3(0,0,.34*size)),bar.clone().add(new THREE.Vector3(0,0,-.34*size))];
  const point=new THREE.Vector3();
  for(const theta of [-.5,.2,.55]){
   const com=bar.clone().add(new THREE.Vector3(BODY_REST_LENGTH*size*Math.sin(theta),-BODY_REST_LENGTH*size*Math.cos(theta),0));
   hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
   poseHero(hero,.4,'swing',0,{com,gripTargets:grips,bodySwingAngle:theta,bodySwingOmega:1.4,attitudeAngle:theta,anticipation:0,catchAge:Infinity});
   const bounds=updatePixelRenderBounds(hero).clone().expandByScalar(2e-6);
   for(let i=0;i<mesh.geometry.attributes.position.count;i++){
    mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld);assert(bounds.containsPoint(point),'bone bounds cropped an actual skinned vertex');
   }
   for(let i=0;i<2;i++)assert(hero.userData.hands[i].getWorldPosition(point).distanceTo(grips[i])<1e-6,'pixel skinning cannot change a true palm contact');
   assert(hero.userData.motionRig.kneeAngles.some(value=>Math.abs(value)>.25),'retained actual knees must bend');
  }
  const previous=mesh.getVertexPosition(0,new THREE.Vector3()).clone();
  poseHero(hero,.8,'fly',2,{phase:'rise',flightT:.8,duration:2.3,attitudeAngle:1.1,attitudeOmega:.4,velocity:{x:6,y:.15},com:{x:8,y:3,z:-2}});
  assert(mesh.getVertexPosition(0,new THREE.Vector3()).distanceTo(previous)>.05,'the actual skinned mesh remained frozen during a new body pose');
  const bounds=updatePixelRenderBounds(hero).clone().expandByScalar(2e-6);
  for(let i=0;i<mesh.geometry.attributes.position.count;i++){mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld);assert(bounds.containsPoint(point));}
 });
}

test('the two children share one material but retain distinct source silhouettes and team signatures',()=>{
 const marc=createHero('marc'),claire=createHero('claire');assert.equal(marc.userData.pixelMesh.material,claire.userData.pixelMesh.material);
 assert.notEqual(pixelRecipeSHA256('marc'),pixelRecipeSHA256('claire'));
 assert(getPixelRecipe('marc').blocks.some(block=>block.id==='quiff-top'));
 assert(getPixelRecipe('claire').blocks.some(block=>block.id==='long-hair-back'));
 assert(getPixelRecipe('claire').blocks.some(block=>block.id==='ribbon-knot'));
 assert(getPixelRecipe('marc').blocks.some(block=>block.id==='lightning-0'));
 assert(getPixelRecipe('claire').blocks.some(block=>block.id==='star-center'));
});

test('different-colour source blocks never overlap on the same outward face plane',()=>{
 for(const character of ['marc','claire']){
  const blocks=getPixelRecipe(character).blocks;
  for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){
   const a=blocks[i],b=blocks[j];if(a.bone!==b.bone||a.color===b.color)continue;
   for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
    const plane=block=>block.position[axis]+sign*block.size[axis]/2;
    if(Math.abs(plane(a)-plane(b))>1e-10)continue;
    const overlap=[0,1,2].filter(k=>k!==axis).every(k=>Math.min(a.position[k]+a.size[k]/2,b.position[k]+b.size[k]/2)-Math.max(a.position[k]-a.size[k]/2,b.position[k]-b.size[k]/2)>1e-7);
    assert.equal(overlap,false,character+': coplanar differently-coloured surfaces can flicker: '+a.id+' / '+b.id);
   }
  }
 }
});
