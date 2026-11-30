import * as THREE from 'three';
import hands from './data/human-hands.json' with {type:'json'};

// The contact origin is deliberately unchanged. Continuous CC0 anatomy replaces
// the old intersecting sphere-and-pipe palm. A baked native finger FK corrective
// supplies the grip, with identical topology/UVs for open and closed states.
export function createNativeHandGeometry(side,nails=false){
  const source=hands.characters[side<0?'negative':'positive'];
  const make=positions=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(source.uv,2));g.setAttribute('faceRegion',new THREE.Float32BufferAttribute(new Float32Array(positions.length/3*4),4));g.setIndex(source.index);g.computeVertexNormals();return g;};
  const open=make(source.positions),closed=make(source.closed);
  if(nails){
    for(const g of[open,closed]){const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*.00018,p.getY(i)+n.getY(i)*.00018,p.getZ(i)+n.getZ(i)*.00018);g.setIndex(source.nailIndex);}
  }
  open.morphAttributes.position=[closed.attributes.position.clone()];open.morphAttributes.normal=[closed.attributes.normal.clone()];open.morphTargetsRelative=false;
  open.computeBoundingSphere();open.boundingSphere.union(closed.boundingSphere||(closed.computeBoundingSphere(),closed.boundingSphere));
  open.userData.asset=hands.asset;open.userData.contactOrigin=[0,0,0];closed.dispose();return open;
}
