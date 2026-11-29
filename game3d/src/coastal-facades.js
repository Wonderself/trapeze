import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Derived CC0 bays retain their photographic UVs and real deep frames. Baking
// all authored addresses by material adds three draws for the whole coast.
export function createCoastalFacades(parent,addresses){
  const group=new THREE.Group();group.name='native-coastal-facades';parent.add(group);
  document.documentElement.dataset.coastalFacade='loading';
  const ready=new GLTFLoader().loadAsync('./models/coastal-facade/facade-modules.glb').then(gltf=>{
    const prototypes=new Map(gltf.scene.children.map(node=>[node.name,node]));
    gltf.scene.updateMatrixWorld(true);
    const batches=new Map(),materials=new Map(),matrix=new THREE.Matrix4(),translation=new THREE.Matrix4();
    let bays=0,triangles=0;
    for(const address of addresses){
      for(let row=0;row<address.rows;row++)for(let col=0;col<address.cols;col++){
        const name=row===0&&col===Math.floor(address.cols/2)?'bay_entry':(row+col+address.index)%3===0?'bay_double_window':'bay_large_window';
        const prototype=prototypes.get(name);if(!prototype)throw new Error(`Missing coastal module ${name}`);
        const x=address.x-address.cols*1.5+(col+1)*3,y=-7.95+row*3+.025,z=address.z+address.depth/2+.27;
        translation.makeTranslation(x,y,z);
        prototype.traverse(mesh=>{
          if(!mesh.isMesh)return;
          const key=mesh.material.name;
          if(!materials.has(key)){
            const material=mesh.material.clone();material.vertexColors=true;material.envMapIntensity=.85;
            if(material.normalScale)material.normalScale.multiplyScalar(.65);
            material.name=`Native coastal ${key}`;materials.set(key,material);batches.set(key,[]);
          }
          matrix.multiplyMatrices(translation,mesh.matrixWorld);
          let geometry=mesh.geometry.clone().applyMatrix4(matrix);
          for(const attr of Object.keys(geometry.attributes))if(!['position','normal','uv','uv1','uv2','uv3','tangent'].includes(attr))geometry.deleteAttribute(attr);
          const count=geometry.attributes.position.count,colour=key.includes('plaster')?address.colour:new THREE.Color(1,1,1),colors=new Float32Array(count*3);
          for(let i=0;i<count;i++)colour.toArray(colors,i*3);
          geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));batches.get(key).push(geometry);
          triangles+=(geometry.index?.count||count)/3;
        });bays++;
      }
    }
    for(const[key,parts]of batches){
      const geometry=mergeGeometries(parts,false);if(!geometry)throw new Error('Coastal facade attributes do not match');
      const mesh=new THREE.Mesh(geometry,materials.get(key));mesh.name=key;mesh.receiveShadow=true;group.add(mesh);
      for(const part of parts)part.dispose();
    }
    gltf.scene.traverse(mesh=>{if(mesh.isMesh)mesh.geometry.dispose();});
    group.userData.asset={bays,triangles,draws:group.children.length,photographicTextures:6};
    document.documentElement.dataset.coastalFacade='ready';return true;
  }).catch(error=>{document.documentElement.dataset.coastalFacade='fallback';console.warn('Coastal facade fallback',error.message);return false;});
  return{group,ready};
}
