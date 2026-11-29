import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import nativeHair from './data/human-hair.json' with { type: 'json' };

const clamp = THREE.MathUtils.clamp;
const eyebrowCache=new Map();

function softenCrownNormals(geometry){
  // Cards retain their fitted silhouette and alpha. A soft outward normal
  // near the crown removes the faceted paper-panel highlight without rounding
  // the actual haircut or changing the articulated ponytail.
  const normal=geometry.attributes.normal,position=geometry.attributes.position;
  for(let i=0;i<normal.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i),blend=THREE.MathUtils.smoothstep(y,-.025,.12)*.28;
    if(blend===0)continue;
    const outward=new THREE.Vector3(x/.18**2,(y-.035)/.23**2,(z+.015)/.155**2).normalize();
    const n=new THREE.Vector3().fromBufferAttribute(normal,i);if(n.dot(outward)<0)outward.negate();n.lerp(outward,blend).normalize();normal.setXYZ(i,n.x,n.y,n.z);
  }
}

export function createNativeHairGeometry(character) {
  const source=nativeHair[character==='claire'?'claire':'marc'];
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(source.positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(source.uv,2));
  geometry.setIndex(source.index);geometry.computeVertexNormals();softenCrownNormals(geometry);
  // The ponytail has a small continuous secondary-motion shape. Its roots stay
  // fitted exactly; this is hair deformation, never a body/grip displacement.
  const wind=geometry.attributes.position.clone();
  for(let i=0;i<wind.count;i++){
    const y=wind.getY(i),u=THREE.MathUtils.clamp((-y-.10)/.38,0,1);
    wind.setZ(i,wind.getZ(i)-u*u*.052);wind.setX(i,wind.getX(i)+u*u*.012);
  }
  const moved=geometry.clone();moved.setAttribute('position',wind);moved.computeVertexNormals();softenCrownNormals(moved);
  geometry.morphAttributes.position=[wind];geometry.morphAttributes.normal=[moved.attributes.normal];moved.dispose();
  geometry.userData.asset=source.asset;geometry.computeBoundingSphere();return geometry;
}

export function createEyebrowGeometry(landmark, side, female = false, head) {
  const cacheKey=`${female}:${side}:${landmark.join(',')}`;
  if(head&&eyebrowCache.has(cacheKey))return eyebrowCache.get(cacheKey).clone();
  const parts = [], [cx, cy, cz] = landmark;
  const probe=head?new THREE.Mesh(head,new THREE.MeshBasicMaterial()):null,ray=new THREE.Raycaster();probe?.updateMatrixWorld(true);
  const surface=(x,y)=>{
    if(!probe)return cz;
    ray.set(new THREE.Vector3(x,y,1),new THREE.Vector3(0,0,-1));return ray.intersectObject(probe,false)[0]?.point.z??cz;
  };
  const random=i=>{const n=Math.sin(i*127.1+(female?47:13)+side*9)*43758.5453;return n-Math.floor(n);};
  const root=t=>{const outer=side<0?1-t:t;return [cx+(t-.5)*.070,cy+.0065*Math.sin(t*Math.PI)-.003*outer-.0016];};
  // A tapered root bed joins the hairs into one natural mass at
  // phone size. It follows the native brow surface, not a floating tube/bar.
  const baseP=[],baseUV=[],baseIndex=[];
  for(let i=0;i<=36;i++){
    const t=i/36,[x,y]=root(t),outer=side<0?1-t:t;
    const width=Math.pow(Math.sin(Math.PI*t),.56)*(1-.30*outer)*(female?.00225:.0030);
    for(const s of[-1,1]){const yy=y+.00035+s*width;baseP.push(x,yy,surface(x,yy)+.00016);baseUV.push(t,s<0?.04:.68);}
    if(i){const a=i*2;baseIndex.push(a-2,a,a-1,a-1,a,a+1);}
  }
  const base=new THREE.BufferGeometry();base.setAttribute('position',new THREE.Float32BufferAttribute(baseP,3));base.setIndex(baseIndex);base.computeVertexNormals();base.setAttribute('uv',new THREE.Float32BufferAttribute(baseUV,2));parts.push(base.toNonIndexed());base.dispose();
  // Unequal lengths, spacing and directions replace the old regular chevrons.
  // Inner hairs grow up; the tapered outer tail gradually fans sideways.
  const count=female?96:120;
  for (let i = 0; i < count; i++) {
    const t=clamp((i+(random(i)-.5)*.62)/(count-1),.002,.998),[x,yy]=root(t),outer=side<0?1-t:t;
    const layer=(i%3-1)*(female?.00115:.00150);
    const y=yy+layer+(random(i+183)-.5)*.0020;
    const length=(female?.0065:.0080)*(.45+.55*Math.sin(t*Math.PI))*(.67+random(i+71)*.58);
    const dx=side*(.0013+outer*.0048)*( .75+random(i+331)*.5),dy=length*(1-.46*outer);
    const path=new THREE.CatmullRomCurve3([new THREE.Vector3(x,y,surface(x,y)+.00030),new THREE.Vector3(x+dx*.48,y+dy*.60,surface(x+dx*.48,y+dy*.60)+.00056),new THREE.Vector3(x+dx,y+dy,surface(x+dx,y+dy)+.00018)]);
    const radius=(female?.00024:.00029)*(.65+random(i+51)*.55)*(1-.42*outer);
    const geometry=new THREE.TubeGeometry(path,3,radius,3,false),p=geometry.attributes.position;
    for(let ring=2;ring<=3;ring++){
      const center=path.getPointAt(ring/3),factor=ring===3?.12:.72;
      for(let side=0;side<=3;side++){const j=ring*4+side;p.setXYZ(j,center.x+(p.getX(j)-center.x)*factor,center.y+(p.getY(j)-center.y)*factor,center.z+(p.getZ(j)-center.z)*factor);}
    }
    geometry.computeVertexNormals();parts.push(geometry.toNonIndexed());geometry.dispose();
  }
  const merged = mergeGeometries(parts); for (const part of parts) part.dispose();probe?.material.dispose();
  if(head&&eyebrowCache.size<4)eyebrowCache.set(cacheKey,merged.clone());return merged;
}

export function createIrisGeometry(radius = .0115, eyeballRadius = .025) {
  const positions = [], uv = [], index = [], rows = 8, segments = 48;
  for (let row = 0; row <= rows; row++) for (let seg = 0; seg <= segments; seg++) {
    const r = radius * row / rows, phi = seg / segments * Math.PI * 2;
    const x = Math.cos(phi) * r, y = Math.sin(phi) * r;
    positions.push(x, y, Math.sqrt(eyeballRadius * eyeballRadius - r * r) + .00012);
    uv.push(.5 + x / (radius * 2), .5 + y / (radius * 2));
    if (row < rows && seg < segments) { const a = row * (segments + 1) + seg, b = a + segments + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geometry.setIndex(index); geometry.computeVertexNormals(); return geometry;
}

export function createGarmentPanelGeometry(source, predicate, offset = .002) {
  const position = source.attributes.position, normal = source.attributes.normal, uv = source.attributes.uv;
  const positions=[],normals=[],coords=[],array = source.index.array;
  const vertex=id=>({p:new THREE.Vector3().fromBufferAttribute(position,id),n:new THREE.Vector3().fromBufferAttribute(normal,id),uv:new THREE.Vector2().fromBufferAttribute(uv,id)});
  const distance=v=>{const d=predicate(v.p.x,v.p.y,v.p.z);return typeof d==='number'?d:d?1:-1;};
  const crossing=(a,b,da,db)=>{const t=da/(da-db);return {p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize(),uv:a.uv.clone().lerp(b.uv,t)};};
  const add=v=>{positions.push(...v.p.clone().addScaledVector(v.n,offset));normals.push(...v.n);coords.push(...v.uv);};
  for (let i = 0; i < array.length; i += 3) {
    const triangle=[array[i],array[i+1],array[i+2]].map(vertex),polygon=[];
    for(let side=0;side<3;side++) {
      const a=triangle[(side+2)%3],b=triangle[side],da=distance(a),db=distance(b);
      if((da>=0)!==(db>=0))polygon.push(crossing(a,b,da,db));if(db>=0)polygon.push(b);
    }
    for(let corner=1;corner<polygon.length-1;corner++){add(polygon[0]);add(polygon[corner]);add(polygon[corner+1]);}
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(coords,2));return geometry;
}

// Two tailored halves meet at the front/back rise, rather than layering a
// rounded pelvis over two unrelated thigh tubes (which reads as underwear).
export function createShortsGeometry(side) {
  const positions=[],uv=[],indices=[],weights=[],rows=22,segments=40;
  for(let row=0;row<=rows;row++)for(let seg=0;seg<=segments;seg++) {
    const t=row/rows,u=seg/segments,angle=u*Math.PI*2,s=Math.sin(angle),c=Math.cos(angle);
    const blend=t*t*(3-2*t),waist=THREE.MathUtils.smoothstep(t,0,.30);
    const upperX=side*THREE.MathUtils.lerp(.160,.199,waist)*Math.max(0,s),lowerX=side*(.108+s*.104);
    const y=.345-t*.354;
    const x=THREE.MathUtils.lerp(upperX,lowerX,blend),z=c*THREE.MathUtils.lerp(THREE.MathUtils.lerp(.117,.146,waist),.108,blend)-.002;
    positions.push(x,y,z);uv.push(u,t);weights.push(THREE.MathUtils.smoothstep(.32-y,0,.30));
    if(row<rows&&seg<segments){const a=row*(segments+1)+seg,b=a+segments+1;indices.push(a,a+1,b,a+1,b+1,b);}
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);
  if(side>0){const ids=geometry.index.array;for(let i=0;i<ids.length;i+=3){const swap=ids[i];ids[i]=ids[i+1];ids[i+1]=swap;}}
  geometry.computeVertexNormals();
  geometry.userData.cloth={side,positions:new Float32Array(geometry.attributes.position.array),normals:new Float32Array(geometry.attributes.normal.array),weights:new Float32Array(weights)};
  geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.18,0),.45);return geometry;
}

export function poseShortsGeometry(geometry,orientation) {
  const cloth=geometry.userData.cloth;if(!cloth)return;
  const q=typeof orientation==='number'?new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),orientation):orientation;
  const p=geometry.attributes.position,n=geometry.attributes.normal,origin=new THREE.Vector3(cloth.side*.108,.17,0),rotated=new THREE.Vector3(),normal=new THREE.Vector3();
  for(let vertex=0;vertex<p.count;vertex++) {
    const i=vertex*3,x=cloth.positions[i],y=cloth.positions[i+1],z=cloth.positions[i+2],w=cloth.weights[vertex];
    rotated.set(x,y,z).sub(origin).applyQuaternion(q).add(origin);
    p.setXYZ(vertex,x+(rotated.x-x)*w,y+(rotated.y-y)*w,z+(rotated.z-z)*w);
    normal.fromArray(cloth.normals,i);rotated.copy(normal).applyQuaternion(q);normal.lerp(rotated,w).normalize();n.setXYZ(vertex,normal.x,normal.y,normal.z);
  }
  p.needsUpdate=n.needsUpdate=true;
}

export function createShoeGeometry(sole = false) {
  const positions = [], uv = [], index = [], rings = 24, segments = 28;
  const profile = [[-.075, .035, .025, -.113], [-.040, .048, .036, -.111], [.005, .051, .040, -.106], [.075, .053, .036, -.111], [.125, .049, .027, -.119], [.163, .013, .011, -.128]];
  for (let ring = 0; ring <= rings; ring++) {
    const t = ring / rings, z = -.075 + .238 * t;
    let k = 0; while (k < profile.length - 2 && z > profile[k + 1][0]) k++;
    const a = profile[k], b = profile[k + 1], f = clamp((z - a[0]) / (b[0] - a[0]), 0, 1);
    const rx = THREE.MathUtils.lerp(a[1], b[1], f), ry = THREE.MathUtils.lerp(a[2], b[2], f), cy = THREE.MathUtils.lerp(a[3], b[3], f);
    for (let seg = 0; seg <= segments; seg++) {
      const u = seg / segments, phi = u * Math.PI * 2;
      const y = sole ? -.145 + .007 * Math.cos(phi) : Math.max(-.143, cy + ry * Math.cos(phi));
      positions.push(rx * Math.sin(phi) * (sole ? 1.018 : 1), y, z); uv.push(u, t);
      if (ring < rings && seg < segments) { const a = ring * (segments + 1) + seg, b = a + segments + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
    }
  }
  // Heel and toe are actual closed surfaces. The old open, inward-facing
  // longitudinal shell could read as a black hole when the sole faced camera.
  for(const end of[0,1]){
    const center=positions.length/3,z=end?.163:-.075,cy=sole?-.145:end?-.128:-.113;
    positions.push(0,cy,z);uv.push(.5,end);
    const start=end?rings*(segments+1):0;
    for(let seg=0;seg<segments;seg++){
      if(end)index.push(center,start+seg+1,start+seg);else index.push(center,start+seg,start+seg+1);
    }
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geometry.setIndex(index); geometry.computeVertexNormals(); return geometry;
}

export function addShoeFlexMorph(geometry) {
  const position=geometry.attributes.position,flex=position.clone();
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i),weight=THREE.MathUtils.smoothstep(z,.055,.115),angle=-.12*weight,c=Math.cos(angle),s=Math.sin(angle),dy=y+.126,dz=z-.075;
    flex.setXYZ(i,x,-.126+dy*c-dz*s,.075+dy*s+dz*c);
  }
  const bent=geometry.clone();bent.setAttribute('position',flex);bent.computeVertexNormals();
  geometry.morphAttributes.position=[flex];geometry.morphAttributes.normal=[bent.attributes.normal];geometry.morphTargetsRelative=false;bent.dispose();return geometry;
}
