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
function hair(actor){
 const female=actor==='claire',m=mesh(),nu=40,nv=female?18:15;
 // One connected rounded shell. Its long portion is a broad mantle, not tubes.
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  const u=i/nu,t=j/nv,phi=TAU*u,sin=Math.sin(phi),cos=Math.cos(phi),front=Math.max(0,cos),back=Math.max(0,-cos);
  const a=Math.acos(clamp(cos,-1,1));
  const edge=female?.12+.205*front-.115*back:.115+.205*front-.075*back;
  const maxTheta=Math.acos(clamp((edge-.23)/.38,-1,1)),theta=maxTheta*t;
  const sideBack=smooth(a,.78,1.32),sinTheta=Math.sin(theta);
  let rx=.312,rz=.257,y=.23+.38*Math.cos(theta);
  if(female){
   // A slight shoulder flare with a clean tapered hem leaves a single flowing
   // silhouette on each side. The face/eyes stay unobscured inside the opening.
   rx+=sideBack*(.017*Math.sin(Math.PI*t)-.013*t*t*t);
   y-=.455*sideBack*t**5;
   y+=.022*front*bell(sin,.18)*t**6;
  }
  let x=rx*sinTheta*sin,z=rz*sinTheta*cos;
  if(!female){
   // Sculpt one asymmetric swept forelock into the shell. Broad shallow
   // channels describe its sweep without separate sausage-shaped lobes.
   const quiff=front**3*bell(theta-.70,.42)*bell(x+.065,.21);
   y+=.084*quiff;x+=.030*quiff;z+=.032*quiff;
   const groove=.0055*front**2*bell(theta-.78,.45)*Math.cos((x+.28)*22+theta*.65);
   y+=groove;z+=groove*.5;
  }else{
   // The central part and two broad swept planes are one sculpted cap.
   const crown=bell(theta-.64,.62)*front;
   y+=.015*crown*bell(Math.abs(x)-.115,.09)-.006*crown*bell(x,.018);
   z+=.013*crown;
  }
  vertex(m,x,y,z,u,t);
 }
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
  const a=j*(nu+1)+i,b=a+nu+1;triangle(m,a,b,a+1);triangle(m,a+1,b,b+1);
 }
 // Close the hairline into an inset inner shell. It lies inside the retained
 // head except the long mantle, where a real 8mm thickness remains visible.
 const innerStart=m.positions.length/3,outerStart=nv*(nu+1);
 for(let i=0;i<=nu;i++){
  const p=m.positions.slice((outerStart+i)*3,(outerStart+i)*3+3);
  vertex(m,p[0]*.956,p[1]+.007,p[2]*.956,i/nu,1);
 }
 for(let i=0;i<nu;i++){
  const a=outerStart+i,b=innerStart+i;
  triangle(m,a,b,a+1);triangle(m,a+1,b,b+1);
 }
 // The interior cap closes a geometric solid. A single ring fan is entirely
 // hidden inside the head and never pretends to be a visible hair card.
 const center=vertex(m,0,female?-.045:.23,-.015,.5,.5);
 for(let i=0;i<nu;i++)triangle(m,innerStart+i,center,innerStart+i+1);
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
const result={schema:'original-cartoon-head-v1',sourceStatus:'PENDING_BLEND_IMPORT',mode:'authored-cartoon-head-v1',authoring:'Original Swift13 compact closed-volume cartoon hair; exact retained C10 face and body. New editable saved sources and fresh native exports qualify runtime use.',actors};
fs.writeFileSync(path.join(here,'../prototype-hair01.json'),JSON.stringify(result));
