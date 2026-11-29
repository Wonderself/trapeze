import * as THREE from 'three';
import {createGarmentPanelGeometry} from './character-detail-geometry.js';

const IDENTITY=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0);
const smooth=t=>{t=THREE.MathUtils.clamp(t,0,1);return t*t*(3-2*t);};
function profileAt(profile,s){
  let k=0;while(k<profile.length-2&&s>profile[k+1][0])k++;
  const a=profile[k],b=profile[k+1],t=smooth((s-a[0])/(b[0]-a[0]));
  return [THREE.MathUtils.lerp(a[1],b[1],t),THREE.MathUtils.lerp(a[2],b[2],t)];
}
function closeNormals(geometry,rows,segments){
  const n=geometry.attributes.normal;
  for(let row=0;row<=rows;row++){
    const a=row*(segments+1),b=a+segments,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),d=Math.hypot(x,y,z)||1;
    n.setXYZ(a,x/d,y/d,z/d);n.setXYZ(b,x/d,y/d,z/d);
  }
}

// One continuous skin/fabric shell crosses the real hinge. The skeleton keeps
// its exact analytical lengths; only a short surface region rounds the joint.
export function createLimbSurface(kind,{covered=false}={}){
  const arm=kind==='arm',joint=arm?.43:.46,end=arm?.81:.88,sign=arm?1:-1;
  const start=arm?.168:covered?.168:0,blend=arm?.055:.070,rows=arm?48:64,segments=arm?24:28;
  const profile=arm?[[.168,.071,.064],[.30,.057,.051],[.38,.050,.046],[.43,.049,.044],[.49,.060,.053],[.59,.055,.047],[.715,.041,.035],[.81,.033,.029]]
    :[[0,.097,.105],[.092,.104,.111],[.202,.094,.099],[.345,.074,.078],[.46,.061,.063],[.561,.073,.076],[.662,.065,.072],[.775,.047,.053],[.88,.037,.039]];
  const positions=[],uv=[],indices=[],rings=[];
  for(let row=0;row<=rows;row++){
    const s=THREE.MathUtils.lerp(start,end,row/rows),[rx,rz]=profileAt(profile,s);
    rings.push({s,rx,rz});
    for(let seg=0;seg<=segments;seg++){
      const phi=seg/segments*Math.PI*2;positions.push(rx*Math.sin(phi),sign*s,rz*Math.cos(phi));uv.push(seg/segments,(s-start)/(end-start));
      if(row<rows&&seg<segments){const a=row*(segments+1)+seg,b=a+segments+1;indices.push(...(arm?[a,a+1,b,a+1,b+1,b]:[a,b,a+1,a+1,b,b+1]));}
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();closeNormals(geometry,rows,segments);
  geometry.userData.limbSurface={kind,joint,end,start,sign,blend,rows,segments,rings,lastQuaternion:null};
  geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,sign*end*.5,0),end*.65);
  return geometry;
}

export function poseLimbSurface(geometry,quaternion){
  const data=geometry.userData.limbSurface;
  if(data.lastQuaternion&&data.lastQuaternion.angleTo(quaternion)<1e-8)return;
  data.lastQuaternion=quaternion.clone();
  const {joint,sign,blend,rings,rows,segments}=data,p=geometry.attributes.position,axis=Y.clone().multiplyScalar(sign);
  const pivot=new THREE.Vector3(0,sign*joint,0),a=new THREE.Vector3(0,sign*(joint-blend),0),b=axis.clone().multiplyScalar(blend).applyQuaternion(quaternion).add(pivot);
  const tangentA=axis.clone().multiplyScalar(blend*2),tangentB=tangentA.clone().applyQuaternion(quaternion);
  const bend=quaternion.angleTo(IDENTITY),frame=new THREE.Quaternion(),center=new THREE.Vector3(),radial=new THREE.Vector3();
  const inward=axis.clone().applyQuaternion(quaternion).sub(axis);
  for(let row=0;row<=rows;row++){
    const {s,rx,rz}=rings[row],t=THREE.MathUtils.clamp((s-joint+blend)/(blend*2),0,1),w=smooth(t);
    frame.copy(IDENTITY).slerp(quaternion,w);
    if(s<=joint-blend)center.copy(axis).multiplyScalar(s);
    else if(s>=joint+blend)center.copy(axis).multiplyScalar(s-joint).applyQuaternion(quaternion).add(pivot);
    else{
      const t2=t*t,t3=t2*t;
      center.copy(a).multiplyScalar(2*t3-3*t2+1).addScaledVector(tangentA,t3-2*t2+t).addScaledVector(b,-2*t3+3*t2).addScaledVector(tangentB,t3-t2);
    }
    const localInward=inward.clone().applyQuaternion(frame.clone().invert());localInward.y=0;localInward.normalize();
    const jointWeight=Math.exp(-(((s-joint)/(blend*.85))**2)),compression=Math.min(.48,bend*.22)*jointWeight;
    for(let seg=0;seg<=segments;seg++){
      const phi=seg/segments*Math.PI*2;radial.set(rx*Math.sin(phi),0,rz*Math.cos(phi));
      // Skin and stretch cloth compress on the inside of a folded hinge,
      // rather than passing two capped tubes through a visible sphere.
      const inside=Math.max(0,radial.dot(localInward));radial.addScaledVector(localInward,-inside*compression);
      radial.applyQuaternion(frame).add(center);p.setXYZ(row*(segments+1)+seg,radial.x,radial.y,radial.z);
    }
  }
  p.needsUpdate=true;geometry.computeVertexNormals();closeNormals(geometry,rows,segments);
  if(geometry.boundingBox)geometry.computeBoundingBox();
}

// The proximal cuff is sewn into the torso; the distal cuff follows the real
// humerus. This closes the underarm through overhead/cross-body/straddle poses.
export function createTailoredTorsoGeometry(source){
  const geometry=createGarmentPanelGeometry(source,(x,y,z)=>((y-.91)/.085)**2+(z/.105)**2-1,0);
  const p=geometry.attributes.position,n=geometry.attributes.normal,vertices=[],ids=new Map(),mapped=[],edges=new Map();
  for(let i=0;i<p.count;i++){
    const point=new THREE.Vector3().fromBufferAttribute(p,i),key=point.toArray().map(v=>Math.round(v*1e6)).join(',');
    if(!ids.has(key)){ids.set(key,vertices.length);vertices.push({point,normal:new THREE.Vector3().fromBufferAttribute(n,i)});}mapped.push(ids.get(key));
  }
  for(let i=0;i<mapped.length;i+=3)for(let j=0;j<3;j++){
    const a=mapped[i+j],b=mapped[i+(j+1)%3],key=[a,b].sort((x,y)=>x-y).join(',');edges.set(key,(edges.get(key)||0)+1);
  }
  const armholes={};
  for(const side of[-1,1]){
    const boundary=new Set();
    for(const [edge,count]of edges)if(count===1){const pair=edge.split(',').map(Number);if(pair.every(id=>{const p=vertices[id].point;return p.y>.82&&p.y<1&&p.x*side>.1;}))pair.forEach(id=>boundary.add(id));}
    armholes[side]=[...boundary].map(id=>vertices[id]).sort((a,b)=>{
      const phase=p=>(Math.atan2(-side*(p.y-.91)/.085,p.z/.105)+Math.PI*2)%(Math.PI*2);return phase(a.point)-phase(b.point);
    });
  }
  geometry.setIndex(Array.from({length:p.count},(_,i)=>i));geometry.userData.armholes=armholes;return geometry;
}
export function createRaglanSleeve(side,torsoGeometry){
  const boundary=torsoGeometry.userData.armholes[side],rows=12,segments=boundary.length,positions=[],uv=[],indices=[];
  const anchors=boundary.map(v=>v.point.clone()),anchorNormals=boundary.map(v=>v.normal.clone());
  anchors.push(anchors[0].clone());anchorNormals.push(anchorNormals[0].clone());
  // These are the actual cut edge vertices, not another surface overlapping a
  // closed shoulder cap. The first ring and the shirt share every edge exactly.
  const phase=(Math.atan2(-side*(anchors[0].y-.91)/.085,anchors[0].z/.105)+Math.PI*2)%(Math.PI*2);
  for(let row=0;row<=rows;row++)for(let seg=0;seg<=segments;seg++){
    positions.push(0,0,0);uv.push(seg/segments,row/rows);
    if(row<rows&&seg<segments){const a=row*(segments+1)+seg,b=a+segments+1;indices.push(a,a+1,b,a+1,b+1,b);}
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);
  geometry.userData.raglan={side,rows,segments,anchors,anchorNormals,phase};geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(side*.24,.54,0),.32);return geometry;
}
export function poseRaglanSleeve(geometry,shoulder,shirt){
  const {rows,segments,anchors,anchorNormals,phase}=geometry.userData.raglan,p=geometry.attributes.position,root=new THREE.Vector3(),end=new THREE.Vector3(),normal=new THREE.Vector3();
  const shirtMatrix=new THREE.Matrix4().copy(shoulder.parent.matrixWorld).invert().multiply(shirt.matrixWorld),normalMatrix=new THREE.Matrix3().getNormalMatrix(shirtMatrix);
  for(let row=0;row<=rows;row++){
    const t=row/rows,patch=THREE.MathUtils.clamp(t/.38,0,1),s=THREE.MathUtils.lerp(.035,.170,Math.max(0,(t-.38)/.62));
    for(let seg=0;seg<=segments;seg++){
      const phi=phase+seg/segments*Math.PI*2,along=Math.max(0,(t-.38)/.62),rx=THREE.MathUtils.lerp(.078,.074,along),rz=THREE.MathUtils.lerp(.073,.068,along);
      root.copy(anchors[seg]).applyMatrix4(shirtMatrix);normal.copy(anchorNormals[seg]).applyMatrix3(normalMatrix).normalize();
      end.set(rx*Math.sin(phi),s,rz*Math.cos(phi)).applyQuaternion(shoulder.quaternion).add(shoulder.position);
      let position;
      if(patch<1){
        // Match the rigid sleeve's derivative at the join. A zero-tangent
        // smoothstep plus an outward bulge used to double back here, leaving
        // a tiny reversed fold visible as a black slit in the portrait.
        const tangentIn=end.clone().sub(root);
        const tangentOut=new THREE.Vector3(-.004*.38/.62*Math.sin(phi),.135*.38/.62,-.005*.38/.62*Math.cos(phi)).applyQuaternion(shoulder.quaternion);
        const u2=patch*patch,u3=u2*patch;
        position=root.clone().multiplyScalar(2*u3-3*u2+1).addScaledVector(tangentIn,u3-2*u2+patch)
          .addScaledVector(end,-2*u3+3*u2).addScaledVector(tangentOut,u3-u2);
      }else position=end;
      p.setXYZ(row*(segments+1)+seg,position.x,position.y,position.z);
    }
  }
  p.needsUpdate=true;geometry.computeVertexNormals();closeNormals(geometry,rows,segments);
  const normals=geometry.attributes.normal;
  for(let row=0;row<3;row++)for(let seg=0;seg<=segments;seg++){
    const index=row*(segments+1)+seg,n=new THREE.Vector3().fromBufferAttribute(normals,index);
    normal.copy(anchorNormals[seg]).applyMatrix3(normalMatrix).normalize().lerp(n,smooth(row/3)).normalize();normals.setXYZ(index,normal.x,normal.y,normal.z);
  }
  if(geometry.boundingBox)geometry.computeBoundingBox();
}

// The shirt is carried by the ribcage above the waist and by the pelvis at
// its hem. Stitching, zipper and inserts use exactly the same cloth transform.
export function bindWaistSurfaces(group){
  return group.children.filter(mesh=>mesh.isMesh).map(mesh=>{
    const p=mesh.geometry.attributes.position,n=mesh.geometry.attributes.normal,vertices=[];
    for(let i=0;i<p.count;i++)if(p.getY(i)<.59)vertices.push({i,p:new THREE.Vector3().fromBufferAttribute(p,i),n:new THREE.Vector3().fromBufferAttribute(n,i),w:1-smooth((p.getY(i)-.34)/.25)});
    return {mesh,vertices};
  }).filter(surface=>surface.vertices.length);
}
export function poseWaistSurfaces(surfaces,shirt,pelvis){
  const matrix=new THREE.Matrix4().copy(shirt.matrixWorld).invert().multiply(pelvis.matrixWorld),normalMatrix=new THREE.Matrix3().getNormalMatrix(matrix),position=new THREE.Vector3(),normal=new THREE.Vector3();
  for(const surface of surfaces){
    const p=surface.mesh.geometry.attributes.position,n=surface.mesh.geometry.attributes.normal;
    for(const vertex of surface.vertices){
      position.copy(vertex.p).applyMatrix4(matrix).lerp(vertex.p,1-vertex.w);normal.copy(vertex.n).applyMatrix3(normalMatrix).normalize().lerp(vertex.n,1-vertex.w).normalize();
      p.setXYZ(vertex.i,position.x,position.y,position.z);n.setXYZ(vertex.i,normal.x,normal.y,normal.z);
    }
    p.needsUpdate=n.needsUpdate=true;
    if(surface.mesh.geometry.boundingBox)surface.mesh.geometry.computeBoundingBox();
  }
}
