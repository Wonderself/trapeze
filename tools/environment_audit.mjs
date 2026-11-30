// CPU structural evidence from real Three scene objects. Names, colours,
// metadata, UUIDs and a pack's global transform cannot create a new signature.
// This is NOT a test of artistic identity, view composition or GPU displacement.
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const digest=rows=>createHash('sha256').update(rows.join('\n')).digest('hex');
const scalar=value=>{assert(Number.isFinite(value),'environment geometry contains a non-finite number');return String(Math.round(value*1e6)/1e6);};
const matrix=elements=>Array.from(elements,scalar).join(',');
function shapeOf(geometry){
 const p=geometry.getAttribute('position'),index=geometry.index;
 assert(p&&p.itemSize>=3,'rendered environment mesh has no 3D position attribute');
 const vertex=i=>`${scalar(p.getX(i))},${scalar(p.getY(i))},${scalar(p.getZ(i))}`;
 const count=index?index.count:p.count,triangles=[];
 assert.equal(count%3,0,'environment mesh is not a triangle list');
 for(let i=0;i<count;i+=3){
  const face=[0,1,2].map(j=>vertex(index?index.getX(i+j):i+j)).sort();triangles.push(face.join(';'));
 }
 triangles.sort();return{signature:digest(triangles),triangles:triangles.length};
}
export function collectEnvironmentResources(root){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 root.traverse(object=>{if(object.geometry)geometries.add(object.geometry);for(const material of(Array.isArray(object.material)?object.material:[object.material]))if(material){materials.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);for(const uniform of Object.values(material.uniforms||{}))if(uniform?.value?.isTexture)textures.add(uniform.value);}});
 return{geometries,materials,textures};
}
export function environmentGeometrySnapshot(root,{excludeObjects=[],includeHidden=true}={}){
 assert(root?.isObject3D,'audit requires the actual environment Object3D, not debug metadata');root.updateWorldMatrix(true,true);
 const inverse=root.matrixWorld.clone().invert(),exclude=new Set(excludeObjects),cache=new Map(),rows=[],shapes=new Set();
 let meshCount=0,instanceCount=0,triangles=0;
 function visit(object,parentVisible){
  if(exclude.has(object))return;const visible=parentVisible&&object.visible;if(!includeHidden&&!visible)return;
  if(object.isMesh&&object.geometry){
   let shape=cache.get(object.geometry);if(!shape){shape=shapeOf(object.geometry);cache.set(object.geometry,shape);}
   const transform=object.matrixWorld.clone().premultiply(inverse),instances=[];
   if(object.isInstancedMesh){
    assert(Number.isInteger(object.count)&&object.count>=0,'invalid live instance count');
    for(let i=0;i<object.count;i++)instances.push(matrix(object.instanceMatrix.array.subarray(i*16,i*16+16)));
    instances.sort();instanceCount+=object.count;triangles+=shape.triangles*object.count;
   }else triangles+=shape.triangles;
   rows.push(`${shape.signature}|${matrix(transform.elements)}|${object.isInstancedMesh?instances.join('|'):'single'}`);shapes.add(shape.signature);meshCount++;
  }
  for(const child of object.children)visit(child,visible);
 }
 visit(root,true);rows.sort();const resources=collectEnvironmentResources(root);
 return{signature:digest(rows),meshCount,instanceCount,triangles,uniqueGeometryCount:cache.size,geometryShapes:[...shapes].sort(),residentGeometryCount:resources.geometries.size,residentMaterialCount:resources.materials.size,residentTextureCount:resources.textures.size,
  definition:'CPU triangle geometry and relative placements; all resident/hidden meshes by default. Excludes material/label differences and does not certify visual beauty or real GPU memory.'};
}
export function assertDistinctEnvironmentGeometry(records,ids=['marina','airshow','regatta']){
 assert.deepEqual(Object.keys(records).sort(),[...ids].sort(),'all three real environment roots must be audited');
 for(const id of ids)assert(records[id].meshCount>0&&records[id].triangles>0,`${id} has no actual mesh geometry`);
 for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)assert.notEqual(records[ids[i]].signature,records[ids[j]].signature,`${ids[i]} and ${ids[j]} differ only by labels/materials or a global pack transform`);
}
