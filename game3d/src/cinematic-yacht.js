import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {coastalSurface,physicalSurfaceUV} from './cinematic-materials.js';

// A small shared fleet uses one lofted hull and six material batches. The
// rounded chine, sheer line, sloping windscreen and open cockpit read as a
// vessel at normal game distance rather than stacked white/black boxes.
export function createCinematicYacht(mergeParts,surface=coastalSurface){
  const group=new THREE.Group();group.name='coastal-sport-yacht';
  const white=new THREE.MeshPhysicalMaterial({color:'#e7e6db',roughness:.29,metalness:0,clearcoat:.65,clearcoatRoughness:.22});
  const teak=new THREE.MeshStandardMaterial({color:'#cab18d',roughness:.84,...surface('timber')});
  const glass=new THREE.MeshPhysicalMaterial({color:'#244d58',metalness:.08,roughness:.12,clearcoat:.8,envMapIntensity:1.2});
  const chrome=new THREE.MeshStandardMaterial({color:'#b1bfc3',metalness:.88,roughness:.24});
  const cushion=new THREE.MeshPhysicalMaterial({color:'#cabca3',roughness:.91,sheen:.18,sheenRoughness:.8});
  const blue=new THREE.MeshStandardMaterial({color:'#244754',roughness:.42,metalness:.10});
  const stations=[[-5,1.23],[-4,1.48],[-2,1.61],[.5,1.55],[2.4,1.26],[4,.76],[5.15,.24],[5.55,.035]];
  const section=[[-1,.91],[-.97,.25],[-.74,-.34],[-.31,-.62],[0,-.67],[.31,-.62],[.74,-.34],[.97,.25],[1,.91]];
  const rows=56,segments=section.length,positions=[],indices=[];
  function widthAt(z){
    let i=0;while(i<stations.length-2&&z>stations[i+1][0])i++;
    const a=stations[i],b=stations[i+1],u=THREE.MathUtils.clamp((z-a[0])/(b[0]-a[0]),0,1),s=u*u*(3-2*u);
    return a[1]+(b[1]-a[1])*s;
  }
  const sheer=z=>.22*Math.max(0,(z-1)/4.55)**2;
  for(let r=0;r<=rows;r++){
    const z=-5+r/rows*10.55,w=widthAt(z);
    for(const [x,y]of section)positions.push(x*w,y+sheer(z),z);
    if(r)for(let j=0;j<segments;j++){
      const a=(r-1)*segments+j,b=(r-1)*segments+(j+1)%segments,c=r*segments+j,d=r*segments+(j+1)%segments;
      indices.push(a,b,c,b,d,c);
    }
  }
  const hull=new THREE.BufferGeometry();hull.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));hull.setIndex(indices);hull.computeVertexNormals();
  const hullMesh=new THREE.Mesh(hull,white);hullMesh.name='lofted-fibreglass-hull';group.add(hullMesh);
  const add=(geometry,material,x=0,y=0,z=0)=>{const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);group.add(mesh);return mesh;};
  const box=(material,x,y,z,w,h,d,r=.06)=>add(new RoundedBoxGeometry(w,h,d,2,r),material,x,y,z);
  const deckOutline=new THREE.Shape();
  for(let r=0;r<=rows;r++){const z=-5+r/rows*10.55,x=-widthAt(z)*.94;if(!r)deckOutline.moveTo(x,-z);else deckOutline.lineTo(x,-z);}
  for(let r=rows;r>=0;r--){const z=-5+r/rows*10.55;deckOutline.lineTo(widthAt(z)*.94,-z);}deckOutline.closePath();
  const deck=new THREE.ShapeGeometry(deckOutline);deck.rotateX(-Math.PI/2);physicalSurfaceUV(deck,1.5);add(deck,teak,0,.94,0);
  // A tapering cabin, with its front pane raked back toward the roof.
  const vertices=[-1.21,1.10,-2.15,1.21,1.10,-2.15,-1.02,2.15,-1.83,1.02,2.15,-1.83,-1.17,1.10,1.35,1.17,1.10,1.35,-.94,2.15,.76,.94,2.15,.76];
  const cabin=new THREE.BufferGeometry();cabin.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));cabin.setIndex([0,2,1,1,2,3,4,5,6,5,7,6,0,4,2,2,4,6,1,3,5,3,7,5,2,6,3,3,6,7]);cabin.computeVertexNormals();add(cabin,glass);
  box(white,0,2.22,-.49,2.60,.18,3.85,.08);
  box(white,0,1.08,-.42,2.50,.16,3.75,.06);
  // Fine mullions carry the windscreen, instead of a completely black block.
  const tube=(points,radius,material,steps=12)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),steps,radius,6,false),material);
  for(const side of[-1,1]){
    tube([[side*1.21,1.10,-2.15],[side*1.02,2.15,-1.83],[side*.94,2.15,.76],[side*1.17,1.10,1.35]],.026,chrome);
    tube([[side*1.19,1.12,.15],[side*.98,2.15,-.05]],.025,chrome,4);
  }
  tube([[0,1.10,1.36],[0,2.15,.77]],.026,chrome,4);
  // An open stern cockpit, benches and a sun pad make the decks inhabitable.
  box(white,0,1.05,-3.78,2.45,.22,1.50,.12);
  box(cushion,0,1.25,-3.93,2.13,.22,.77,.10);
  box(cushion,0,1.55,-4.31,2.13,.48,.16,.07);
  for(const side of[-1,1])box(cushion,side*.88,1.27,-2.90,.39,.24,1.06,.07);
  box(cushion,0,1.16,2.69,1.68,.17,1.58,.09);
  box(white,0,2.45,-1.08,.98,.20,.80,.08);
  box(blue,0,2.58,-1.08,.67,.06,.53,.025);
  tube([[-.93,2.30,-1.55],[-.88,2.87,-1.28],[.88,2.87,-1.28],[.93,2.30,-1.55]],.042,white,16);
  add(new THREE.CylinderGeometry(.045,.045,.45,8),chrome,0,3.07,-1.28);
  box(white,0,3.29,-1.28,.69,.11,.13,.04);
  // Continuous rails follow the sheer, with small real stanchions and cleats.
  for(const side of[-1,1]){
    const rail=[];
    for(let i=0;i<=20;i++){const z=-4.65+i/20*9.95;rail.push([side*widthAt(z)*.92,1.39+sheer(z),z]);}
    tube(rail,.021,chrome,32);
    for(let i=0;i<9;i++){
      const z=-4.4+i*1.15,x=side*widthAt(z)*.92,y=.95+sheer(z);
      add(new THREE.CylinderGeometry(.016,.016,.44,5),chrome,x,y+.22,z);
    }
    for(const z of[-4.4,2.2,4.5])box(chrome,side*widthAt(z)*.83,1.03+sheer(z),z,.10,.045,.30,.015);
    const stripe=[];
    for(let i=0;i<=18;i++){const z=-4.8+i/18*10.05;stripe.push([side*widthAt(z)*.985,.29+sheer(z),z]);}
    tube(stripe,.025,blue,24);
  }
  const stern=new THREE.Shape();stern.moveTo(-1.23,.91);for(const [x,y]of section.slice(1))stern.lineTo(x*1.23,y);stern.closePath();
  const sternGeo=new THREE.ShapeGeometry(stern);sternGeo.rotateY(Math.PI);add(sternGeo,white,0,0,-5);
  group.traverse(object=>{if(object.isMesh){object.castShadow=true;object.receiveShadow=true;}});
  mergeParts(group);group.userData.animated=true;return group;
}
