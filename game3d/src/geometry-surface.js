import * as THREE from 'three';

const cache=new WeakMap();

// Exact front-facing -Z ray queries, accelerated only by an XY broad phase.
// Triangle order, Float32 source positions and Three's intersection algorithm
// are unchanged. This avoids rescanning a whole anatomical head for each brow
// fibre without introducing a fitted surface or changing its rendered shape.
export function createFrontSurfaceSampler(geometry){
  if(cache.has(geometry))return cache.get(geometry);
  const p=geometry.attributes.position,index=geometry.index.array,box=new THREE.Box3().setFromBufferAttribute(p),resolution=32;
  const sx=resolution/Math.max(1e-9,box.max.x-box.min.x),sy=resolution/Math.max(1e-9,box.max.y-box.min.y);
  const cellX=x=>Math.min(resolution-1,Math.max(0,Math.floor((x-box.min.x)*sx)));
  const cellY=y=>Math.min(resolution-1,Math.max(0,Math.floor((y-box.min.y)*sy)));
  const cells=Array.from({length:resolution*resolution},()=>[]);
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2];
    const x0=cellX(Math.min(p.getX(a),p.getX(b),p.getX(c))),x1=cellX(Math.max(p.getX(a),p.getX(b),p.getX(c)));
    const y0=cellY(Math.min(p.getY(a),p.getY(b),p.getY(c))),y1=cellY(Math.max(p.getY(a),p.getY(b),p.getY(c)));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)cells[y*resolution+x].push(i);
  }
  const ray=new THREE.Ray(new THREE.Vector3(),new THREE.Vector3(0,0,-1)),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),hit=new THREE.Vector3();
  const sample=(x,y,fallback=0)=>{
    if(x<box.min.x||x>box.max.x||y<box.min.y||y>box.max.y)return fallback;
    ray.origin.set(x,y,1);let nearest=-Infinity;
    for(const i of cells[cellY(y)*resolution+cellX(x)]){
      a.fromBufferAttribute(p,index[i]);b.fromBufferAttribute(p,index[i+1]);c.fromBufferAttribute(p,index[i+2]);
      if(ray.intersectTriangle(a,b,c,true,hit))nearest=Math.max(nearest,hit.z);
    }
    return nearest===-Infinity?fallback:nearest;
  };
  cache.set(geometry,sample);return sample;
}
