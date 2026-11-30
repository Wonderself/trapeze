import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Editable authored primitives, in metres. Geometry is baked per spatial zone,
// never merged across an entire 567 m rail. No runtime external model service.
export const SEA_Y=-8.35;
export const randomSeed=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
export function rockGeometry({rx=10,rz=8,height=18,seed=1,kind='karst',segments=32,rings=18}={}){
 const rnd=randomSeed(seed),phase=rnd()*6.28,p=[],uv=[],colors=[],index=[];
 const low=new THREE.Color(kind==='basalt'?'#303b42':'#626a62'),high=new THREE.Color(kind==='basalt'?'#69747a':'#b3ae92'),c=new THREE.Color();
 for(let j=0;j<=rings;j++){
  const t=j/rings;
  const tier=Math.floor(t*5)/5;
  const taper=kind==='basalt'?(1.02-.12*t-.13*tier+.075*Math.sin(t*27+phase)):(.78+.26*Math.sin(Math.min(1,t/.18)*Math.PI*.5)-.18*t*t*t+.045*Math.sin(t*8+phase));
  for(let i=0;i<=segments;i++){
   const a=i/segments*Math.PI*2,rough=kind==='basalt'?1+.15*Math.sin(a*5+phase)+.075*Math.cos(a*9-phase)+.04*Math.sin(a*17+t*5):1+.18*Math.sin(a*3+phase)+.08*Math.cos(a*5-phase)+.035*Math.sin(a*9+t*3);
   const top=.97+.045*Math.sin(a*3+phase)+.025*Math.cos(a*7)+.01*Math.sin(a*15);
   const fracture=kind==='basalt'?.045*Math.sin(a*11+phase)*Math.sin(t*17+phase):.045*Math.sin(a*7+phase)*Math.sin(t*9+phase);
   const x=Math.cos(a)*rx*(taper+fracture)*rough+.15*rx*t*t*Math.sin(phase),z=Math.sin(a)*rz*(taper-fracture)*rough;
   const y=t*height*top+.10*Math.sin(a*9+t*15)*Math.sin(t*Math.PI);
   p.push(x,y,z);uv.push(a*rx/3,y/3);
   const stratum=.45+.13*Math.sin(y*.82+Math.sin(a*4))+.10*Math.sin(a*3+phase)+.11*t;
   c.lerpColors(low,high,THREE.MathUtils.clamp(stratum,0,1));colors.push(c.r,c.g,c.b);
   if(j&&i){const k=j*(segments+1)+i;index.push(k-segments-2,k-1,k,k-segments-2,k,k-segments-1);}
  }
 }
 // Duplicate the eroded crown's rim. Side UVs unwrap around the cliff;
 // cap UVs are planar and cannot fold a whole photo across one giant fan.
 const center=p.length/3;p.push(.15*rx*Math.sin(phase),height*.965,0);uv.push(.15*rx*Math.sin(phase)/4,0);colors.push(high.r,high.g,high.b);
 const capStart=p.length/3;
 for(let i=0;i<=segments;i++){const k=(rings*(segments+1)+i)*3;p.push(p[k],p[k+1],p[k+2]);uv.push(p[k]/4,p[k+2]/4);colors.push(high.r,high.g,high.b);}
 for(let i=0;i<segments;i++)index.push(capStart+i,center,capStart+i+1);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(p.length),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(index);g.computeVertexNormals();const n=g.attributes.normal;for(let j=0;j<=rings;j++){const a=j*(segments+1),b=a+segments,v=new THREE.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z);}return g;
}
export function islandGeometry({rx=30,rz=20,height=5,seed=1,kind='basalt',segments=40,rings=8,arc=1}={}){
 const rnd=randomSeed(seed),phase=rnd()*6.28,p=[],uv=[],colors=[],idx=[],c=new THREE.Color();
 const aCol=new THREE.Color(kind==='basalt'?'#343e46':'#748976'),bCol=new THREE.Color(kind==='basalt'?'#788281':'#a5aa8a');
 for(let j=0;j<=rings;j++)for(let i=0;i<=segments;i++){
  const t=j/rings,a=i/segments*Math.PI*2*arc,r=t*(1+.16*Math.sin(a*3+phase)+.065*Math.sin(a*9)+.045*Math.cos(a*13));
  const plateau=t<.55?(.88-.16*t):t<.76?(.79-(t-.55)*1.2):(.53-(t-.76)*2.4);
  const h=kind==='basalt'?plateau*height*(.88+.16*Math.sin(a*3+phase))-.9:(1-t*t)**1.8*height*(.85+.20*Math.sin(a*3+phase))-.9;
  p.push(Math.cos(a)*rx*r,h,Math.sin(a)*rz*r);uv.push(Math.cos(a)*rx*r/3,Math.sin(a)*rz*r/3);
  c.lerpColors(aCol,bCol,.25+.45*(1-t)+.08*Math.sin(a*8));colors.push(c.r,c.g,c.b);
  if(j&&i){const k=j*(segments+1)+i;idx.push(k-segments-2,k,k-1,k-segments-2,k-segments-1,k);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
export function basaltColumnGeometry({radius=1,height=5,seed=1}={}){
 const rnd=randomSeed(seed),p=[],uv=[],idx=[],sides=6,rings=4,top=Array.from({length:sides},()=>height*(.96+rnd()*.08)),rr=Array.from({length:sides},()=>radius*(.86+rnd()*.28));
 for(let j=0;j<=rings;j++)for(let i=0;i<=sides;i++){
  // Reuse the same five rings for a tide-wet foot, long prism and small
  // chipped crown bevel, rather than four equally spaced cardboard bands.
  const n=i%sides,a=n/sides*Math.PI*2,t=[0,Math.min(.25,.8/height),Math.min(.55,1.6/height),.96,1][j],r=rr[n]*(j===rings?.84:j===1?1.06:1)+.025*Math.sin(n*3+j*5);
  p.push(Math.cos(a)*r+.08*radius*Math.sin(t*8+seed),top[n]*t,Math.sin(a)*r);uv.push(a*radius/3,top[n]*t/3);
  if(j&&i){const k=j*(sides+1)+i;idx.push(k-sides-2,k-1,k,k-sides-2,k,k-sides-1);}
 }
 const center=p.length/3;p.push(0,top.reduce((sum,value)=>sum+value,0)/sides*.985,0);uv.push(.5,.5);for(let i=0;i<sides;i++)idx.push(rings*(sides+1)+i,center,rings*(sides+1)+i+1);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);const flat=g.toNonIndexed();g.dispose();flat.computeVertexNormals();const fp=flat.attributes.position,fn=flat.attributes.normal,fu=flat.attributes.uv;for(let i=0;i<fp.count;i++)if(fn.getY(i)>.45)fu.setXY(i,fp.getX(i)/3,fp.getZ(i)/3);return flat;
}
export function hullGeometry(length=12,beam=3){
 const p=[],uv=[],ix=[],sides=8,steps=24;
 // Cross sections give a pointed bow, flare, chine, sheer and real gunwales.
 for(let j=0;j<=steps;j++){
  const t=j/steps,z=(t-.5)*length,width=Math.pow(Math.sin(Math.PI*(.06+t*.90)),.68)*beam*.5;
  for(let i=0;i<=sides;i++){
   const a=i/sides*Math.PI,x=-Math.cos(a)*width,y=.12-Math.sin(a)*beam*.24+.13*Math.pow(2*t-1,4);
   p.push(x,y,z);uv.push(i/sides,t);
   if(j&&i){const k=j*(sides+1)+i;ix.push(k-sides-2,k,k-1,k-sides-2,k-sides-1,k);}
  }
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
export function sailGeometry({height=15,foot=6.5,camber=.65,side=1,rows=12,columns=7}={}){
 const p=[],uv=[],ix=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
  const t=j/rows,u=i/columns,width=foot*(1-t),x=side*width*u;
  p.push(x,1.15+t*height,camber*Math.sin(u*Math.PI)*(1-t)*Math.sin(t*Math.PI*.9));uv.push(u,t);
  if(j&&i){const k=j*(columns+1)+i;ix.push(k-columns-2,k-1,k,k-columns-2,k,k-columns-1);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
export function leafGeometry(length=2,width=.55,bend=.4,rows=9){
 const p=[],uv=[],ix=[],n=rows;
 for(let j=0;j<=n;j++){
  const t=j/n,w=Math.sin(t*Math.PI)**.7*width;
  for(const s of[-1,0,1]){p.push(s*w,length*t,bend*t*t-Math.abs(s)*.14*w);uv.push((s+1)/2,t);}
  if(j)for(let i=0;i<2;i++){const k=j*3+i;ix.push(k-3,k,k+1,k-3,k+1,k-2);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
export function createKit(parent){
 const temp=new THREE.Object3D(),batches=new Map(),materials=new Set(),textures=new Set(),geometries=new Set(),zones=[],ownedObjects=[];
 const add=(geometry,material,x=0,y=0,z=0,sx=1,sy=1,sz=1,ry=0,rx=0,rz=0,zone='')=>{
  temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz);temp.scale.set(sx,sy,sz);temp.updateMatrix();
  let g=geometry.index?geometry.toNonIndexed():geometry.clone();g.applyMatrix4(temp.matrix);
  for(const key of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(key))g.deleteAttribute(key);
  if(!g.attributes.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
  if(material.userData.albedoVertexLift&&g.attributes.color){const c=g.attributes.color;for(let i=0;i<c.count;i++)c.setXYZ(i,.78+c.getX(i)*.22,.78+c.getY(i)*.22,.78+c.getZ(i)*.22);}
  if(material.userData.physicalUV){const p=g.attributes.position,n=g.attributes.normal,v=new Float32Array(p.count*2),metres=material.userData.physicalUV;for(let i=0;i<p.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));v[i*2]=(ny>=nx&&ny>=nz?p.getX(i):nx>nz?p.getZ(i):p.getX(i))/metres;v[i*2+1]=(ny>=nx&&ny>=nz?p.getZ(i):p.getY(i))/metres;}g.setAttribute('uv',new THREE.Float32BufferAttribute(v,2));}
  if(!g.attributes.color){const a=new Float32Array(g.attributes.position.count*3),c=new THREE.Color(material.userData.vertexFallback||'#ffffff');for(let i=0;i<a.length;i+=3){a[i]=c.r;a[i+1]=c.g;a[i+2]=c.b;}g.setAttribute('color',new THREE.Float32BufferAttribute(a,3));}
  if(material.userData.wetShoreline){
   // Actual baked world Y owns the water contact, including different island
   // heights. Authored once during construction: no decal, map or frame loop.
   const p=g.attributes.position,c=g.attributes.color;
   for(let i=0;i<p.count;i++){
    const dry=THREE.MathUtils.smoothstep(p.getY(i),SEA_Y+.05,SEA_Y+.90),wetGain=.64+.36*dry;
    c.setXYZ(i,c.getX(i)*wetGain,c.getY(i)*wetGain,c.getZ(i)*wetGain);
   }
  }
  const key=`${zone||Math.floor(x/42)}:${material.uuid}`;
  if(!batches.has(key))batches.set(key,{parts:[],material,zone:zone||Math.floor(x/42)});batches.get(key).parts.push(g);materials.add(material);
  geometry.dispose();return g;
 };
 const box=(m,x,y,z,w,h,d,ry=0,zone)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,1,1,1,ry,0,0,zone);
 const cylinder=(m,x,y,z,r,h,n=10,rTop=r,zone)=>add(new THREE.CylinderGeometry(rTop,r,h,n),m,x,y,z,1,1,1,0,0,0,zone);
 const beam=(m,a,b,r=.06,n=6,zone)=>{
  const from=new THREE.Vector3(...a),to=new THREE.Vector3(...b),d=to.clone().sub(from),g=new THREE.CylinderGeometry(r,r,d.length(),n);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));const c=from.add(to).multiplyScalar(.5);return add(g,m,c.x,c.y,c.z,1,1,1,0,0,0,zone);
 };
 function* finish(){
  for(const [key,b]of batches){
   const g=mergeGeometries(b.parts,false);for(const part of b.parts)part.dispose();
   g.computeBoundingSphere();const mesh=new THREE.Mesh(g,b.material);mesh.name=`authored-${key.split(':')[0]}-${b.material.name}`;
   mesh.castShadow=!!b.material.userData.castShadow;mesh.receiveShadow=true;parent.add(mesh);geometries.add(g);zones.push(mesh);yield `batch-${b.zone}`;
  }
  batches.clear();return zones;
 }
 const track=object=>{ownedObjects.push(object);return object;};
 function dispose(){
  for(const b of batches.values())for(const g of b.parts)g.dispose();batches.clear();
  parent.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material]))materials.add(m);});
  for(const g of geometries)g.dispose();for(const m of materials){for(const value of Object.values(m))if(value?.isTexture&&!value.userData.borrowedEnvironment)textures.add(value);m.dispose();}
  for(const t of textures)t.dispose();parent.removeFromParent();parent.clear();
 }
 return{add,box,cylinder,beam,finish,track,dispose,materials,textures,zones};
}
