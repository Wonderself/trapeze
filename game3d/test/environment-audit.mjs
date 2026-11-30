// These witnesses verify the independent gate can reject cosmetic-only packs.
// Real builders/controllers are exercised separately once their API is stable.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {environmentGeometrySnapshot,assertDistinctEnvironmentGeometry,collectEnvironmentResources} from '../../tools/environment_audit.mjs';
function pack(colour=0xff0000){const root=new THREE.Group();root.add(new THREE.Mesh(new THREE.BoxGeometry(3,4,2),new THREE.MeshStandardMaterial({color:colour})));return root;}
function dispose(root){const r=collectEnvironmentResources(root);for(const item of[...r.geometries,...r.materials,...r.textures])item.dispose();}
test('renaming, recolouring and global pack transforms cannot masquerade as three biomes',()=>{
 const roots=[pack(),pack(0x00ff00),pack(0x0000ff)];
 try{
  roots.forEach((root,i)=>{root.name=['marina','airshow','regatta'][i];root.userData.environmentId=root.name;root.position.set(i*100,7*i,-12*i);root.rotation.y=i*.4;root.scale.setScalar(1+i*.2);});
  const reports=Object.fromEntries(roots.map(root=>[root.name,environmentGeometrySnapshot(root)]));
  assert.throws(()=>assertDistinctEnvironmentGeometry(reports),/differ only/);
 }finally{roots.forEach(dispose);}
});
test('actual shape and local composition changes produce distinct structural evidence',()=>{
 const roots=[pack(),pack(),pack()];
 try{
  roots[1].children[0].geometry.dispose();roots[1].children[0].geometry=new THREE.ConeGeometry(3,8,9);
  roots[2].add(new THREE.Mesh(new THREE.BoxGeometry(1,2,9),new THREE.MeshStandardMaterial()));roots[2].children[1].position.set(5,0,-7);
  const reports=Object.fromEntries(roots.map((root,i)=>[['marina','airshow','regatta'][i],environmentGeometrySnapshot(root)]));assertDistinctEnvironmentGeometry(reports);
 }finally{roots.forEach(dispose);}
});
test('a hidden pack still contributes resident geometry and resources',()=>{
 const root=pack();try{root.children[0].visible=false;const resident=environmentGeometrySnapshot(root),visible=environmentGeometrySnapshot(root,{includeHidden:false});assert.equal(resident.meshCount,1);assert.equal(visible.meshCount,0);assert.equal(visible.residentGeometryCount,1,'visibility was confused with disposal');}finally{dispose(root);}
});
test('instance placements count as real composition, while names and unused capacity do not',()=>{
 const root=new THREE.Group(),mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial(),4),m=new THREE.Matrix4();root.add(mesh);mesh.count=2;mesh.setMatrixAt(0,m.identity());mesh.setMatrixAt(1,m.makeTranslation(3,0,0));
 try{const a=environmentGeometrySnapshot(root);assert.equal(a.instanceCount,2);assert.equal(a.triangles,24);mesh.setMatrixAt(2,m.makeTranslation(999,0,0));assert.equal(environmentGeometrySnapshot(root).signature,a.signature);mesh.setMatrixAt(1,m.makeTranslation(6,0,0));assert.notEqual(environmentGeometrySnapshot(root).signature,a.signature);}finally{dispose(root);}
});
test('vertex/index reordering alone preserves a mesh shape signature',()=>{
 const root=new THREE.Group(),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,2,0,0,0,3,0],3));g.setIndex([0,1,2]);root.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial()));
 try{const a=environmentGeometrySnapshot(root);g.setAttribute('position',new THREE.Float32BufferAttribute([0,3,0,0,0,0,2,0,0],3));g.setIndex([1,2,0]);assert.equal(environmentGeometrySnapshot(root).signature,a.signature);g.attributes.position.setY(0,4);assert.notEqual(environmentGeometrySnapshot(root).signature,a.signature);}finally{dispose(root);}
});
