import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const SEA_Y=-8.35,STATIONS=6,C={mint:0x38ddc4,coral:0xff756f,gold:0xffd35d,violet:0x8f82eb,navy:0x23425a,cream:0xfff1c9};
const COLORS=[C.mint,C.coral,C.gold,C.violet];
const normalized=id=>id==='boardwalk'?'airshow':id;
function add(parts,geometry,color,position=[0,0,0],rotation=[0,0,0],scale=[1,1,1]){
 const mesh=new THREE.Object3D();mesh.position.fromArray(position);mesh.rotation.set(...rotation);mesh.scale.fromArray(scale);mesh.updateMatrix();
 const g=geometry.index?geometry.toNonIndexed():geometry.clone();geometry.dispose();g.applyMatrix4(mesh.matrix);
 for(const name of Object.keys(g.attributes))if(!['position','normal'].includes(name))g.deleteAttribute(name);
 const tint=new THREE.Color(color),data=new Float32Array(g.attributes.position.count*3);
 for(let i=0;i<data.length;i+=3){data[i]=tint.r;data[i+1]=tint.g;data[i+2]=tint.b;}
 g.setAttribute('color',new THREE.BufferAttribute(data,3));parts.push(g);
}
function box(parts,color,x,y,z,w,h,d){add(parts,new THREE.BoxGeometry(w,h,d),color,[x,y,z]);}
function beam(parts,color,a,b,r=.045){
 const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start),g=new THREE.CylinderGeometry(r,r,delta.length(),6);
 g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize()));add(parts,g,color,start.add(end).multiplyScalar(.5).toArray());
}
function triangle(parts,color,a,b,c){
 if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0)[b,c]=[c,b];
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c],3));g.computeVertexNormals();add(parts,g,color);
}
function sphere(parts,color,x,y,z,rx,ry,rz){add(parts,new THREE.SphereGeometry(1,10,7),color,[x,y,z],[0,0,0],[rx,ry,rz]);}
function finish(parts){const geometry=mergeGeometries(parts,false);for(const part of parts)part.dispose();geometry.computeBoundingBox();geometry.computeBoundingSphere();return geometry;}
function ribbon(parts,color,{length=2.8,width=.17,startY=0,phase=0}={}){
 const rows=14,p=[],idx=[];
 for(let j=0;j<=rows;j++){
  const t=j/rows,x=Math.sin(t*7+phase)*.20*t,z=Math.sin(t*4.5)*.11;
  p.push(x-width*.5,startY-t*length,z,x+width*.5,startY-t*length,z);
  if(j){const i=j*2;idx.push(i-2,i,i+1,i-2,i+1,i-1);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();add(parts,g,color);
}
function marina(staticParts,movingParts){
 box(staticParts,C.navy,0,.16,0,4,.32,2);box(staticParts,C.mint,0,.40,0,3.75,.16,1.85);
 for(const side of[-1,1]){
  beam(staticParts,C.cream,[side*1.6,.45,0],[side*1.6,10.25,0],.10);
  sphere(staticParts,C.coral,side*1.6,10.35,0,.16,.23,.16);
  for(const z of[-.65,.65])sphere(staticParts,C.coral,side*1.65,.10,z,.47,.35,.37);
 }
 beam(staticParts,C.cream,[-1.6,10.22,0],[1.6,10.22,0],.09);
 sphere(staticParts,C.gold,0,11.15,0,.54,.54,.14);
 for(let i=0;i<8;i++){
  const a=i/8*Math.PI*2,s=Math.sin(a),c=Math.cos(a);
  triangle(staticParts,C.gold,[s*.67,11.15+c*.67,0],[s*1.0-c*.13,11.15+c*1.0+s*.13,0],[s*1.0+c*.13,11.15+c*1.0-s*.13,0]);
 }
 for(let i=0;i<7;i++){
  const x=-1.55+i*.44,y=-.10-.23*Math.sin(i/6*Math.PI);
  triangle(movingParts,COLORS[i%4],[x,y,0],[x+.39,y,0],[x+.19,y-.59,.06]);
  beam(movingParts,C.navy,[x,y-.015,0],[x+.44,y-.03,0],.012);
 }
 return{anchorY:10.12,kind:'sun-pontoon-and-bunting',motion:'bunting'};
}
function airshow(staticParts,movingParts){
 add(staticParts,new THREE.CylinderGeometry(.65,.85,.42,8),C.gold,[0,.25,0]);
 sphere(staticParts,C.mint,0,.25,0,.92,.20,.66);
 beam(staticParts,C.cream,[0,.4,0],[0,3.6,0],.085);
 beam(staticParts,C.navy,[0,3.6,0],[0,10.4,0],.019);
 const bottom=[0,0,0],left=[-1.32,1.15,.12],top=[0,3.0,0],right=[1.32,1.15,.12],center=[0,1.15,.28];
 triangle(movingParts,C.gold,bottom,left,center);triangle(movingParts,C.mint,left,top,center);
 triangle(movingParts,C.coral,top,right,center);triangle(movingParts,C.violet,right,bottom,center);
 beam(movingParts,C.cream,bottom,top,.026);beam(movingParts,C.cream,left,right,.026);
 ribbon(movingParts,C.coral,{phase:0});ribbon(movingParts,C.gold,{length:2.2,width:.12,phase:1.4});
 for(let i=0;i<4;i++){
  const y=-.35-i*.55,x=Math.sin((i+1)*.8)*.12;
  triangle(movingParts,COLORS[i],[x,y,0],[x-.23,y+.12,.02],[x-.23,y-.12,.02]);
  triangle(movingParts,COLORS[i],[x,y,0],[x+.23,y+.12,.02],[x+.23,y-.12,.02]);
 }
 return{anchorY:10.4,kind:'quilted-gorge-kites',motion:'kite'};
}
function sail(parts,color,side){
 const rows=7,columns=4,p=[],ix=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
  const t=j/rows,u=i/columns,width=Math.sin(t*Math.PI)*2.0+.12;
  p.push(side*(.08+u*width),t*3.7,.30*Math.sin(u*Math.PI)*Math.sin(t*Math.PI));
  if(j&&i){const k=j*(columns+1)+i;ix.push(k-columns-2,k-1,k,k-columns-2,k,k-columns-1);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();add(parts,g,color);
}
function regatta(staticParts,movingParts){
 sphere(staticParts,C.coral,-.78,.20,0,.68,.42,.54);sphere(staticParts,C.mint,.78,.20,0,.68,.42,.54);
 box(staticParts,C.cream,0,.43,0,2.3,.18,.65);
 beam(staticParts,C.navy,[0,.45,0],[0,11.35,0],.085);
 for(let i=0;i<3;i++)box(staticParts,i%2?C.gold:C.cream,0,1.2+i*.37,0,.20,.15,.20);
 sphere(staticParts,C.gold,0,11.6,0,.22,.30,.22);
 sail(movingParts,C.coral,-1);sail(movingParts,C.mint,1);
 ribbon(movingParts,C.gold,{length:1.8,width:.14,startY:3.7,phase:2.2});
 return{anchorY:7.55,kind:'twin-sail-tide-totems',motion:'sail'};
}

// Only the active biome owns a finite set. These original colour forms add no
// downloaded map/model and stay behind the complete athlete/receiving lane.
export function createFestivalLandmarks({environmentId='marina',route,parent=null}={}){
 const id=normalized(environmentId);if(!['marina','airshow','regatta'].includes(id))throw Error('Unknown festival environment');
 if(!route||!Number.isFinite(route.startX)||!Number.isFinite(route.endX)||route.endX<=route.startX)throw Error('Finite ascending environment route required');
 const staticParts=[],movingParts=[],design={marina,airshow,regatta}[id](staticParts,movingParts),staticGeometry=finish(staticParts),movingGeometry=finish(movingParts);
 const staticMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:0});staticMaterial.name=`festival-${id}-landmark-colours`;
 const movingMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.91,metalness:0,side:THREE.DoubleSide});movingMaterial.name=`festival-${id}-fabric-colours`;
 const group=new THREE.Group();group.name=`festival-landmarks-${id}`;group.userData={environmentId:id,festivalKind:design.kind,decorativeOnly:true,networkAssets:0};parent?.add(group);
 const stations=[];
 for(let i=0;i<STATIONS;i++){
  const x=route.startX-16+i*(route.endX-route.startX+12)/(STATIONS-1),z=-14-(i%2)*3;
  const structure=new THREE.Mesh(staticGeometry,staticMaterial),fabric=new THREE.Mesh(movingGeometry,movingMaterial);
  structure.name=`festival-${id}-station-${i}`;fabric.name=`festival-${id}-${design.motion}-${i}`;
  structure.position.set(x,SEA_Y,z);fabric.position.set(x,SEA_Y+design.anchorY,z);
  structure.castShadow=fabric.castShadow=false;structure.receiveShadow=true;group.add(structure,fabric);
  stations.push({structure,fabric,x,z,phase:i*1.37});
 }
 let disposed=false,time=0,wind=0,reducedMotion=false;
 function update(t,{mode='playing',wind:nextWind=0,reducedMotion:reduce=false}={}){
  if(disposed)return;group.visible=mode!=='menu';if(mode==='paused'||mode==='menu'||!Number.isFinite(t))return;
  time=t;wind=Number.isFinite(nextWind)?THREE.MathUtils.clamp(nextWind,-3,3):0;reducedMotion=!!reduce;
  for(const item of stations){
   const flutter=reducedMotion?0:Math.sin(t*(id==='airshow'?.85:1.25)+item.phase),sway=reducedMotion?0:Math.sin(t*.34+item.phase);
   const motionWind=reducedMotion?0:wind;
   item.fabric.rotation.set(id==='regatta'?.05*sway:0,id==='regatta'?.10*flutter+motionWind*.025:.045*flutter,id==='airshow'?.10*flutter+motionWind*.015:.032*flutter);
   item.fabric.position.y=SEA_Y+design.anchorY+(reducedMotion?0:id==='regatta'?.05*sway:0);
  }
 }
 function inspect(){
  return{environmentId:id,kind:design.kind,disposed,time,wind,reducedMotion,visible:group.visible,
   stations:stations.map(s=>({x:s.x,z:s.z,baseY:SEA_Y,rotation:s.fabric.rotation.toArray().slice(0,3)})),
   resources:{meshes:disposed?0:STATIONS*2,geometries:disposed?0:2,materials:disposed?0:2,maximumDrawCalls:disposed?0:STATIONS*2,networkAssets:0,shadowCasters:0,
    uniqueTriangles:(staticGeometry.attributes.position.count+movingGeometry.attributes.position.count)/3,stationCapacity:STATIONS,
    attributeArrayBytes:[staticGeometry,movingGeometry].reduce((sum,g)=>sum+Object.values(g.attributes).reduce((s,a)=>s+a.array.byteLength,0),0)}};
 }
 function dispose(){if(disposed)return;disposed=true;group.removeFromParent();group.clear();staticGeometry.dispose();movingGeometry.dispose();staticMaterial.dispose();movingMaterial.dispose();}
 return{group,update,inspect,dispose};
}
