import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const clamp=THREE.MathUtils.clamp;
function bodyGeometry(profile,rings=54,sides=32,cutMouth=false){
  const p=[],n=[],color=[],index=[];
  const curve=new THREE.CatmullRomCurve3(profile.map(([x,w,h,y=0])=>new THREE.Vector3(x,w,h)),false,'catmullrom',.25);
  for(let ring=0;ring<=rings;ring++){
    const v=ring/rings,s=curve.getPoint(v),x=s.x,w=Math.max(.006,s.y),h=Math.max(.006,s.z);
    for(let side=0;side<=sides;side++){
      const a=side/sides*Math.PI*2,up=Math.sin(a);let y=up*h;
      if(cutMouth&&x>.8&&y<-.09)y=THREE.MathUtils.lerp(y,-.09,THREE.MathUtils.smoothstep(x,.8,1.13));
      p.push(x,y,Math.cos(a)*w);
      if(ring<rings&&side<sides){const i=ring*(sides+1)+side,j=i+sides+1;index.push(i,j,i+1,j,j+1,i+1);}
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geometry.setIndex(index);geometry.computeVertexNormals();return geometry;
}
function fin(points,thickness=.055){
  const shape=new THREE.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:true,bevelSize:.018,bevelThickness:.012,bevelSegments:1,steps:1});geometry.translate(0,0,-thickness/2);return geometry;
}
function pectoral(side){
  const p=[.52,-.08,side*.40,-.22,-.22,side*1.44,-.62,-.24,side*1.30,-.48,-.12,side*.38];
  const thickness=.035,vertices=[...p,...p.map((v,i)=>i%3===1?v-thickness:v)];
  const index=[0,1,2,0,2,3,4,6,5,4,7,6];
  for(let i=0;i<4;i++){const j=(i+1)%4;index.push(i,j,i+4,j,j+4,i+4);}
  if(side>0)for(let i=0;i<index.length;i+=3)[index[i+1],index[i+2]]=[index[i+2],index[i+1]];
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(index);g.computeVertexNormals();return g;
}
function paint(geometry){
  const g=geometry.index?geometry.toNonIndexed():geometry;
  if(g.getAttribute('uv'))g.deleteAttribute('uv');
  const p=g.getAttribute('position'),col=new Float32Array(p.count*3);
  const back=new THREE.Color('#365565'),side=new THREE.Color('#77949b'),belly=new THREE.Color('#d8e0d8');
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),c=side.clone();
    c.lerp(back,THREE.MathUtils.smoothstep(y,.02,.50));
    c.lerp(belly,1-THREE.MathUtils.smoothstep(y,-.42,-.13));
    c.multiplyScalar(1+.018*Math.sin(x*19+z*31)*Math.sin(y*23));c.toArray(col,i*3);
  }
  g.setAttribute('color',new THREE.BufferAttribute(col,3));return g;
}
function mergePainted(list){return mergeGeometries(list.map(paint));}
function teeth(lower=false){
  const pieces=[];
  for(let i=0;i<15;i++){
    const a=-Math.PI/2+i/14*Math.PI,g=new THREE.ConeGeometry(.038,lower?.105:.135,3,1);
    if(!lower)g.rotateZ(Math.PI);
    g.translate((lower?.13:1.12)+(lower?.67:.65)*Math.cos(a),lower?.08:-.13,(lower?.265:.30)*Math.sin(a));pieces.push(g);
  }
  return mergeGeometries(pieces);
}
export function createSharkAssets(){
  const profile=[[-1.78,.055,.085],[-1.45,.13,.17],[-.95,.30,.32],[-.42,.48,.45],[.1,.58,.51],[.65,.56,.48],[1.12,.43,.38],[1.55,.32,.23],[1.84,.16,.13],[1.96,.008,.018]];
  const dorsal=fin([[-.75,.33],[-.33,1.25],[.31,.42],[-.75,.33]]);
  const small=fin([[-1.22,.09],[-1.30,.45],[-.88,.18]],.035);
  const left=pectoral(-1),right=pectoral(1);
  const body=mergePainted([bodyGeometry(profile,60,36,true),dorsal,small,left,right]);
  const tailStem=bodyGeometry([[-1.15,.05,.06],[-.65,.10,.13],[-.08,.14,.17],[.18,.14,.17]],18,20);
  const tailFin=fin([[-.48,.04],[-1.18,1.04],[-1.06,.34],[-.87,.02],[-1.20,-.65],[-.61,-.28],[-.34,-.04]],.07);
  const tail=mergePainted([tailStem,tailFin]);
  const lowerJaw=bodyGeometry([[0,.25,.07],[.25,.31,.12],[.59,.28,.10],[.87,.16,.055],[.93,.02,.025]],26,24);
  lowerJaw.translate(0,-.025,0);const jaw=paint(lowerJaw);
  const gills=[];
  for(const s of[-1,1])for(let i=0;i<5;i++){
    const x=.62-i*.115,curve=new THREE.CatmullRomCurve3([new THREE.Vector3(x,.23,s*.49),new THREE.Vector3(x-.035,.04,s*.568),new THREE.Vector3(x-.015,-.12,s*.525)]);
    gills.push(new THREE.TubeGeometry(curve,8,.010,4,false));
  }
  const materials={
    skin:new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.40,metalness:0,ior:1.4,specularIntensity:.45,clearcoat:.32,clearcoatRoughness:.18,envMapIntensity:.65}),
    dark:new THREE.MeshStandardMaterial({color:0x142d36,roughness:.62}),
    inside:new THREE.MeshStandardMaterial({color:0x0b1820,roughness:.68}),
    teeth:new THREE.MeshStandardMaterial({color:0xe2e4d6,roughness:.40}),
    eye:new THREE.MeshPhysicalMaterial({color:0x060c10,roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15}),
  };
  return {geometries:{body,tail,jaw,gills:mergeGeometries(gills),upperTeeth:teeth(),lowerTeeth:teeth(true),eye:new THREE.SphereGeometry(.064,12,8),mouth:new THREE.SphereGeometry(1,20,12)},materials};
}
export function createShark(assets){
  const {geometries:g,materials:m}=assets,root=new THREE.Group();root.name='coastalShark';
  const add=(geometry,material,parent=root)=>{const mesh=new THREE.Mesh(geometry,material);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;};
  add(g.body,m.skin);add(g.gills,m.dark);add(g.upperTeeth,m.teeth);
  const tail=new THREE.Group();tail.position.x=-1.60;root.add(tail);add(g.tail,m.skin,tail);
  const jaw=new THREE.Group();jaw.position.set(.95,-.12,0);root.add(jaw);add(g.jaw,m.skin,jaw);add(g.lowerTeeth,m.teeth,jaw);
  const mouth=add(g.mouth,m.inside);mouth.position.set(1.50,-.17,0);mouth.scale.set(.46,.045,.305);
  for(const side of[-1,1]){const eye=add(g.eye,m.eye);eye.position.set(1.28,.125,side*.365);eye.scale.set(1,.8,.64);}
  const mouthPoint=new THREE.Object3D();mouthPoint.position.copy(mouth.position);root.add(mouthPoint);
  const dorsalPoint=new THREE.Object3D();dorsalPoint.position.set(-.33,1.13,0);root.add(dorsalPoint);
  function pose(time,gape=0,energy=1){
    tail.rotation.y=Math.sin(time*8.5)*.28*energy;
    tail.rotation.x=Math.sin(time*8.5-.55)*.045*energy;
    jaw.rotation.z=-clamp(gape,0,1)*.88;
    mouth.position.y=-.17-gape*.15;mouth.scale.y=.045+gape*.26;
    mouthPoint.position.copy(mouth.position);
  }
  return {root,tail,jaw,mouth,mouthPoint,dorsalPoint,pose};
}
