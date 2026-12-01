// Original Pixel14 characters. The small editable recipes own every visible
// block; one GPU-skinned mesh follows the existing acrobat rig without any
// per-frame CPU vertex deformation, image decoding, eye optics or cloth solve.
import * as THREE from 'three';
import recipes from './data/pixel-characters.json' with {type:'json'};

export const PIXEL_CHARACTER_PROFILE='pixel14-voxel-v1';
export const PIXEL_CHARACTER_SOURCE='pixel14-voxel-character-recipes';
const CHARACTERS=['marc','claire'];
const pixelMaterial=new THREE.MeshLambertMaterial({name:'Pixel14 shared sunny vertex colours',color:0xffffff,vertexColors:true});
pixelMaterial.userData={profile:PIXEL_CHARACTER_PROFILE,surfaceKind:'pixel-character',externalTextures:0,environmentIBL:false};
const isCharacter=character=>CHARACTERS.includes(character);
const assertCharacter=character=>{if(!isCharacter(character))throw new RangeError('Unknown pixel character');return character;};

export function getPixelRecipe(character){
 assertCharacter(character);
 const recipe=recipes.actors[character];
 if(!recipe)throw new Error('Selected pixel character recipe has not been prepared');
 return recipe;
}
export function pixelRecipeSHA256(character){
 assertCharacter(character);
 const hash=recipes.recipeHashes[character];
 if(!/^[a-f0-9]{64}$/.test(hash||''))throw new Error('Pixel recipe source hash is missing');
 return hash;
}
export async function preparePixelArt(character){
 assertCharacter(character);
 await recipes.__prepareCharacter?.(character);
 getPixelRecipe(character);return pixelRecipeSHA256(character);
}

// Each face has its own four vertices, so the tiny signed-byte normals retain
// exact hard voxel corners. RGB8 and rigid UNORM8 skin weights keep the complete
// character geometry small; no UV attribute or external colour texture exists.
const FACES=[
 {n:[1,0,0],v:[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]]},
 {n:[-1,0,0],v:[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]]},
 {n:[0,1,0],v:[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]]},
 {n:[0,-1,0],v:[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]]},
 {n:[0,0,1],v:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]},
 {n:[0,0,-1],v:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]},
];
function artBones(hero){
 const rig=hero.userData?.skeleton;
 if(!rig)throw new TypeError('An existing acrobat movement rig is required');
 const result={torso:rig.torsoArt,pelvis:rig.pelvisArt,head:rig.head};
 for(let i=0;i<2;i++){
  const side=i?'Right':'Left';
  result[side+'UpperArm']=rig.shoulders[i];result[side+'ForeArm']=rig.elbows[i];
  result[side+'Palm']=rig.handMeshes[i];result[side+'Thigh']=rig.hips[i];
  result[side+'Shin']=rig.knees[i];result[side+'Foot']=rig.ankles[i];
 }
 for(const [name,bone]of Object.entries(result))if(!bone?.isObject3D)throw new TypeError('Pixel visual bone is missing: '+name);
 return result;
}

export function buildPixelGeometry(hero,{character=hero.userData?.char}={}){
 const recipe=getPixelRecipe(character),namedBones=artBones(hero),names=Object.keys(namedBones),bones=Object.values(namedBones);
 hero.updateMatrixWorld(true);
 const inverseRoot=hero.matrixWorld.clone().invert();
 const matrices=bones.map(bone=>new THREE.Matrix4().multiplyMatrices(inverseRoot,bone.matrixWorld));
 const normalMatrices=matrices.map(matrix=>new THREE.Matrix3().getNormalMatrix(matrix));
 const positions=[],normals=[],colors=[],skinIndices=[],skinWeights=[],indices=[],ranges=[];
 const localBounds=bones.map(()=>new THREE.Box3());
 const point=new THREE.Vector3(),normal=new THREE.Vector3(),colour=new THREE.Color();
 for(const block of recipe.blocks){
  const boneIndex=names.indexOf(block.bone);
  if(boneIndex<0)throw new Error('Unknown recipe bone: '+block.bone);
  if(!Array.isArray(block.position)||!Array.isArray(block.size)||block.position.length!==3||block.size.length!==3||!block.position.every(Number.isFinite)||!block.size.every(n=>Number.isFinite(n)&&n>0))throw new Error('Invalid source block: '+block.id);
  const tint=recipe.palette[block.color];if(!/^#[a-f0-9]{6}$/i.test(tint||''))throw new Error('Unknown source colour: '+block.color);
  colour.set(tint);const rgb=colour.toArray().map(value=>Math.round(value*255));
  const halfSize=new THREE.Vector3(...block.size).multiplyScalar(.5),center=new THREE.Vector3(...block.position);
  localBounds[boneIndex].expandByPoint(center.clone().sub(halfSize));localBounds[boneIndex].expandByPoint(center.clone().add(halfSize));
  const firstVertex=positions.length/3,firstIndex=indices.length;
  for(const face of FACES){
   normal.fromArray(face.n).applyNormalMatrix(normalMatrices[boneIndex]);
   const packedNormal=normal.toArray().map(value=>Math.round(value*127));
   const start=positions.length/3;
   for(const corner of face.v){
    point.set(...corner).multiply(halfSize).add(center).applyMatrix4(matrices[boneIndex]);
    positions.push(point.x,point.y,point.z);normals.push(...packedNormal);colors.push(...rgb);
    skinIndices.push(boneIndex,0,0,0);skinWeights.push(255,0,0,0);
   }
   indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  ranges.push({id:block.id,bone:block.bone,boneIndex,firstVertex,vertexCount:24,firstIndex,indexCount:36});
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.setAttribute('normal',new THREE.Int8BufferAttribute(normals,3,true));
 geometry.setAttribute('color',new THREE.Uint8BufferAttribute(colors,3,true));
 geometry.setAttribute('skinIndex',new THREE.Uint8BufferAttribute(skinIndices,4));
 geometry.setAttribute('skinWeight',new THREE.Uint8BufferAttribute(skinWeights,4,true));
 geometry.setIndex(new THREE.Uint16BufferAttribute(indices,1));geometry.computeBoundingBox();geometry.computeBoundingSphere();
 const attributeBytes=Object.values(geometry.attributes).reduce((sum,attribute)=>sum+attribute.array.byteLength,0)+geometry.index.array.byteLength;
 const localBoneBounds=localBounds.map((box,index)=>({bone:names[index],min:box.min.toArray(),max:box.max.toArray()}));
 const metadata={profile:PIXEL_CHARACTER_PROFILE,character,sourceKind:PIXEL_CHARACTER_SOURCE,recipeSHA256:pixelRecipeSHA256(character),recipeId:recipe.id,design:recipe.design,geometryRevision:1,blocks:recipe.blocks.length,vertices:positions.length/3,triangles:indices.length/3,attributeBytes,boneCount:bones.length,boneNames:names,draws:1,textures:0,rigidSkinWeights:true,materialType:'MeshLambertMaterial',localBoneBounds};
 geometry.userData.pixelCharacter={...metadata,ranges};
 return{geometry,bones,metadata};
}

export function attachPixelArt(hero,{character=hero.userData?.char}={}){
 if(hero.userData.pixelMesh)throw new Error('Pixel character art is already attached');
 const {geometry,bones,metadata}=buildPixelGeometry(hero,{character});
 const mesh=new THREE.SkinnedMesh(geometry,pixelMaterial);mesh.name='pixel14-character-'+character;
 mesh.castShadow=true;mesh.receiveShadow=false;mesh.frustumCulled=false;
 mesh.userData.pixelCharacter={...metadata};
 hero.add(mesh);hero.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton(bones));
 hero.userData.pixelMesh=mesh;hero.userData.pixelArt={...metadata};hero.userData.pixelCharacter={...metadata};
 hero.userData.pixelSource={kind:PIXEL_CHARACTER_SOURCE,profile:PIXEL_CHARACTER_PROFILE,character,recipeSHA256:metadata.recipeSHA256};
 hero.userData.pixelHead=hero.userData.skeleton.head;
 hero.userData.pixelBoundBones=bones;
 hero.userData.renderBounds=new THREE.Box3();hero.userData.pixelRenderBoundsSpace='world';
 updatePixelRenderBounds(hero);
 return mesh;
}

// Conservative animated world bounds, bounded at eight corners per visual
// bone. This avoids Box3 scanning every skinned vertex in a camera update.
export function updatePixelRenderBounds(hero){
 const data=hero.userData,source=data.pixelArt?.localBoneBounds,bones=data.pixelBoundBones;
 if(!source||!bones)return null;
 hero.updateMatrixWorld(true);
 const box=data.renderBounds||(data.renderBounds=new THREE.Box3());box.makeEmpty();
 const point=data.pixelBoundScratch||(data.pixelBoundScratch=new THREE.Vector3());
 for(let i=0;i<source.length;i++){
  const {min,max}=source[i];
  for(let corner=0;corner<8;corner++){
   point.set(corner&1?max[0]:min[0],corner&2?max[1]:min[1],corner&4?max[2]:min[2]).applyMatrix4(bones[i].matrixWorld);
   box.expandByPoint(point);
  }
 }
 return box;
}
