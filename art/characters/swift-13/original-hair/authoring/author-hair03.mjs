// Original Swift13 closed-volume cartoon hairstyles. Authoring only.
// Face, eyes, neck, body, wardrobe, binding and physics are never reconstructed.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as THREE from '../../../../../game3d/node_modules/three/build/three.module.js';
import {decodeOriginalHeadPart} from '../../../../../game3d/src/original-head-codec.js';
const here=path.dirname(fileURLToPath(import.meta.url));
const prior=JSON.parse(fs.readFileSync(path.join(here,'../../../../../game3d/src/data/original-cartoon-head.json')));
const TAU=Math.PI*2,clamp=THREE.MathUtils.clamp,smooth=THREE.MathUtils.smoothstep;
const bell=(x,s)=>Math.exp(-.5*(x/s)**2);
function mesh(){return{positions:[],normals:[],uvs:[],indices:[],groups:[],morphs:[]};}
function vertex(m,x,y,z,u,v){const i=m.positions.length/3;m.positions.push(x,y,z);m.uvs.push(u,v);return i;}
function triangle(m,a,b,c){
 const p=new THREE.Vector3().fromArray(m.positions,a*3),q=new THREE.Vector3().fromArray(m.positions,b*3),r=new THREE.Vector3().fromArray(m.positions,c*3);
 if(q.sub(p).cross(r.sub(p)).lengthSq()>1e-22)m.indices.push(a,b,c);
}
function leaf(m,points,{width=.08,depth=.03,sides=12,segments=14,widthPower=.62,depthPower=.55,roundedEnds=false}={}){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),start=m.positions.length/3;
 // A broad, flattened tapered hair plane with actual thickness. The frame is
 // deliberately fixed to the frontal plane, avoiding rotating tube sections.
 for(let j=0;j<=segments;j++){
  const t=roundedEnds?(1-Math.cos(Math.PI*j/segments))*.5:j/segments,c=curve.getPoint(t),tangent=curve.getTangent(t),cross=new THREE.Vector3(tangent.y,-tangent.x,0).normalize();
  const bulge=j===0||j===segments?0:Math.sin(Math.PI*t),w=width*Math.pow(Math.max(0,bulge),widthPower),d=depth*Math.pow(Math.max(0,bulge),depthPower);
  for(let i=0;i<=sides;i++){
   const a=TAU*i/sides,wide=Math.cos(a),deep=Math.sin(a);
   vertex(m,c.x+cross.x*w*wide,c.y+cross.y*w*wide,c.z+d*deep,i/sides,t);
  }
 }
 for(let j=0;j<segments;j++)for(let i=0;i<sides;i++){
  const a=start+j*(sides+1)+i,b=a+sides+1;
  triangle(m,a,b,a+1);triangle(m,a+1,b,b+1);
 }
}
function hair(actor){
 const female=actor==='claire',m=mesh(),nu=32,nv=12;
 // A close-fitting scalp cap leaves the forehead visible. Its hidden closure
 // stays inside the head; the long locks are independent closed tapered masses.
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  const u=i/nu,t=j/nv,phi=TAU*u,sin=Math.sin(phi),cos=Math.cos(phi),front=Math.max(0,cos),back=Math.max(0,-cos);
  const edge=.13+.19*front-.17*back;
  const maxTheta=Math.acos(clamp((edge-.20)/.355,-1,1)),theta=maxTheta*t;
  let x=.307*Math.sin(theta)*sin,y=.20+.355*Math.cos(theta),z=.250*Math.sin(theta)*cos;
  // A shallow off-centre part marks direction without inflating the silhouette.
  if(t>0){const sweep=Math.sin(Math.PI*t)*front;y+=.008*sweep*bell(x+.08,.11);}
  vertex(m,x,y,z,u,t);
 }
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
  const a=j*(nu+1)+i,b=a+nu+1;triangle(m,a,b,a+1);triangle(m,a+1,b,b+1);
 }
 const capEnd=nv*(nu+1),center=vertex(m,0,.20,-.015,.5,.5);
 for(let i=0;i<nu;i++)triangle(m,capEnd+i,center,capEnd+i+1);
 if(!female){
  // Two generous swept wedges, with tapered ends and unequal contours. Their
  // depth is much smaller than their width: no six sausage-shaped cylinders.
  leaf(m,[[-.205,.335,.135],[-.14,.445,.155],[.020,.535,.125],[.170,.525,.045]],{width:.080,depth:.022,segments:16,sides:12,widthPower:.62});
  leaf(m,[[-.235,.315,.115],[-.145,.370,.190],[.005,.450,.170],[.100,.475,.100]],{width:.060,depth:.0145,segments:14,sides:12,widthPower:.68});
 }else{
  // One broad backfall and two flattened side curtains frame an open face.
  // Rounded/tapered ends avoid both tube bundles and a flat bucket underside.
  leaf(m,[[0,.43,-.17],[0,.23,-.265],[0,-.12,-.255],[0,-.405,-.17]],{width:.286,depth:.060,segments:18,sides:16,widthPower:.31,depthPower:.36,roundedEnds:true});
  for(const side of [-1,1])leaf(m,[[side*.235,.385,.075],[side*.285,.18,.135],[side*.288,-.12,.112],[side*.252,-.325,.058]],{width:.063,depth:.046,segments:16,sides:12,widthPower:.42,depthPower:.48,roundedEnds:true});
  leaf(m,[[-.200,.375,.120],[-.120,.450,.155],[.055,.405,.185],[.200,.290,.145]],{width:.068,depth:.0145,segments:16,sides:12,widthPower:.62});
 }
 m.groups=[{start:0,count:m.indices.length,materialIndex:0}];
 const used=[...new Set(m.indices)].sort((a,b)=>a-b),map=new Map(used.map((v,i)=>[v,i]));
 m.positions=used.flatMap(i=>m.positions.slice(i*3,i*3+3));m.uvs=used.flatMap(i=>m.uvs.slice(i*2,i*2+2));m.indices=m.indices.map(i=>map.get(i));
 m.positions=m.positions.map(Math.fround);m.uvs=m.uvs.map(Math.fround);
 const normals=positions=>{
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(m.indices);g.computeVertexNormals();
  const n=Array.from(g.attributes.normal.array),coincident=new Map();
  for(let i=0;i<positions.length;i+=3){const k=positions.slice(i,i+3).map(v=>Math.round(v*1e6)).join(',');if(!coincident.has(k))coincident.set(k,[]);coincident.get(k).push(i);}
  for(const ids of coincident.values()){
   const v=new THREE.Vector3();for(const i of ids)v.add(new THREE.Vector3().fromArray(n,i));
   if(v.lengthSq()<1e-12){const i=ids[0];v.set(positions[i],positions[i+1]-.23,positions[i+2]);}v.normalize();
   for(const i of ids)n.splice(i,3,...v.toArray().map(Math.fround));
  }g.dispose();return n;
 };
 m.normals=normals(m.positions);const wind=m.positions.slice();
 for(let i=0;i<wind.length;i+=3){const w=clamp((.20-wind[i+1])/(female?.55:.30),0,1);wind[i]=Math.fround(wind[i]+.015*w*w);wind[i+2]=Math.fround(wind[i+2]+.010*w*w);}
 const wn=normals(wind),count=m.positions.length/3,adjacent=Array.from({length:count},(_,i)=>new Set([i])),same=new Map();
 for(let i=0;i<m.indices.length;i+=3){const t=m.indices.slice(i,i+3);for(const a of t)for(const b of t)adjacent[a].add(b);}
 for(let i=0;i<count;i++){const k=m.positions.slice(i*3,i*3+3).map(v=>Math.round(v*1e6)).join(',');if(!same.has(k))same.set(k,[]);same.get(k).push(i);}
 for(const ids of same.values()){
  const dependencies=new Set(ids.flatMap(i=>[...adjacent[i]]));
  if([...dependencies].every(i=>[0,1,2].every(a=>m.positions[i*3+a]===wind[i*3+a])))for(const i of ids)wn.splice(i*3,3,...m.normals.slice(i*3,i*3+3));
 }
 m.morphs=[{name:'Wind',positions:wind,normals:wn}];return m;
}
const actors={};
for(const actor of ['marc','claire']){
 const oldFace=decodeOriginalHeadPart(prior.actors[actor].face,prior);
 const face={...oldFace,positions:Array.from(oldFace.positions),normals:Array.from(oldFace.normals),uvs:Array.from(oldFace.uvs),morphs:oldFace.morphs.map(v=>({...v,positions:Array.from(v.positions),normals:Array.from(v.normals)}))};
 actors[actor]={face,hair:hair(actor)};
 console.log(actor,{vertices:actors[actor].hair.positions.length/3,triangles:actors[actor].hair.indices.length/3});
}
const result={schema:'original-cartoon-head-v1',sourceStatus:'PENDING_BLEND_IMPORT',mode:'authored-cartoon-head-v1',authoring:'Original Swift13 revision03 compact cap and broad tapered swept hair masses; exact retained C10 face and body. New editable saved sources and fresh native exports qualify runtime use.',actors};
fs.writeFileSync(path.join(here,'../prototype-hair03.json'),JSON.stringify(result));
