import * as THREE from 'three';
import {BODY_REST_LENGTH} from './flight.js';
import {RING_ARC_HEIGHT} from './course.js';

// Authored on the same airborne arc as the hoops, rather than the obsolete
// low arc of the original short-gap course. Objects stay fixed during a run.
export function starPosition(a,b,f,{ropeLength=3.3,bodyLength=BODY_REST_LENGTH,arcHeight=RING_ARC_HEIGHT}={}){
  return {x:a.x+(b.x-a.x)*f,y:a.py+(b.py-a.py)*f-ropeLength-bodyLength+4*arcHeight*f*(1-f),z:0};
}

export function segmentDistanceSquared(point,a,b){
  const dx=b.x-a.x,dy=b.y-a.y,dz=(b.z||0)-(a.z||0),length=dx*dx+dy*dy+dz*dz;
  const u=length?Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy+((point.z||0)-(a.z||0))*dz)/length)):0;
  return (point.x-a.x-u*dx)**2+(point.y-a.y-u*dy)**2+((point.z||0)-(a.z||0)-u*dz)**2;
}

// A body-sized pickup envelope includes the visible star radius (about0.20m).
// It follows the real centre of mass. Sweeping it keeps
// a visible star collectible even when a fast frame straddles its position.
export function touchesStar(point,previousCOM,currentCOM,pickupRadius=1.05){
  return segmentDistanceSquared(point,previousCOM,currentCOM)<=pickupRadius*pickupRadius;
}

// A rotated body does not fill the empty corners of its axis-aligned box.
// Measure the actual skinned/morphed visible vertices in the hoop's YZ plane.
// This replaces the previous precise Box3 traversal at the same single crossing;
// no per-frame mesh scans, extra render, GPU readback or larger aperture.
export function measureRingClearance(hero,center,radius,translation={x:0,y:0,z:0}){
  const point=new THREE.Vector3(),bounds=new THREE.Box3();let radial=0,vertices=0,witness=null;
  hero.updateWorldMatrix(true,true);
  function visit(object){
    if(!object.visible)return;
    if(object.isMesh&&object.geometry?.attributes.position){
      const count=object.geometry.attributes.position.count;
      for(let i=0;i<count;i++){
        object.getVertexPosition(i,point).applyMatrix4(object.matrixWorld);
        point.x+=translation.x;point.y+=translation.y;point.z+=translation.z;
        bounds.expandByPoint(point);
        const distance=Math.hypot(point.y-center.y,point.z-center.z);
        if(!witness||distance>radial){radial=distance;witness={mesh:object.name,vertex:i,point:point.toArray()};}
        vertices++;
      }
    }
    for(const child of object.children)visit(child);
  }
  visit(hero);
  return {clearance:vertices?radius-radial:-Infinity,radial,vertices,bounds,witness};
}
