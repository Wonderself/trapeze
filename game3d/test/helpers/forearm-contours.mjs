// Test-only independent material contours, reconstructed from actual bind
// triangles and evaluated with the real runtime CPU skinning. No renderer.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as T from '../../node_modules/three/build/three.module.js';
import {geometricBoundary} from '../../../tools/bright_human_geometry_metrics.mjs';
const mean=points=>points.reduce((sum,p)=>sum.add(p),new T.Vector3()).multiplyScalar(1/points.length);
function eigenvalues(matrix){
 const a=matrix.map(row=>[...row]);
 for(let iter=0;iter<30;iter++){
  let p=0,q=1;for(const [i,j]of [[0,2],[1,2]])if(Math.abs(a[i][j])>Math.abs(a[p][q])){p=i;q=j;}
  if(Math.abs(a[p][q])<1e-20)break;
  const angle=.5*Math.atan2(2*a[p][q],a[q][q]-a[p][p]),c=Math.cos(angle),s=Math.sin(angle);
  const app=c*c*a[p][p]-2*s*c*a[p][q]+s*s*a[q][q],aqq=s*s*a[p][p]+2*s*c*a[p][q]+c*c*a[q][q];
  for(let k=0;k<3;k++)if(k!==p&&k!==q){const kp=c*a[k][p]-s*a[k][q],kq=s*a[k][p]+c*a[k][q];a[k][p]=a[p][k]=kp;a[k][q]=a[q][k]=kq;}
  a[p][p]=app;a[q][q]=aqq;a[p][q]=a[q][p]=0;
 }
 return [a[0][0],a[1][1],a[2][2]].map(v=>Math.max(0,v)).sort((a,b)=>a-b);
}
function metrics(points,axis){
 const c=mean(points),cov=Array.from({length:3},()=>[0,0,0]),area=new T.Vector3();let radial=0,axial=0;
 const d=points.map(p=>p.clone().sub(c));
 for(let i=0;i<d.length;i++){
  const v=d[i],a=v.toArray();for(let j=0;j<3;j++)for(let k=0;k<3;k++)cov[j][k]+=a[j]*a[k]/d.length;
  const along=v.dot(axis);axial+=along*along/d.length;radial+=(v.lengthSq()-along*along)/d.length;
  area.add(new T.Vector3().crossVectors(v,d[(i+1)%d.length]));
 }
 const ev=eigenvalues(cov);return {centroid:c.toArray(),rms3D:Math.sqrt(Math.max(0,radial+axial)),radialRMS:Math.sqrt(Math.max(0,radial)),axialRMS:Math.sqrt(Math.max(0,axial)),vectorArea:area.length()/2,covarianceEigenvalues:ev,minorPlanarRMS:Math.sqrt(ev[1]),majorPlanarRMS:Math.sqrt(ev[2]),nonplanarityRMS:Math.sqrt(ev[0])};
}
function makeLoops(hero){
 const mesh=hero.userData.wardrobe.parts.find(p=>p.name==='Native chest'),g=mesh.geometry,p=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,index=g.index.array;
 const paletteSize=mesh.skeleton.boneInverses.length;
 assert(paletteSize===19||paletteSize===21,'material sections require an explicit authored 19/21 bind palette');
 const boundary=geometricBoundary(Array.from(p.array),Array.from(index)),all=[];
 for(const side of [0,1]){
  const sign=side?1:-1,elbowBone=side?7:4,owned=new Set([elbowBone,side?8:5,side?18:17,...(paletteSize===21?[19+side]:[])]);
  const cuffEdges=boundary.edges.filter(([a,b])=>p.getX(a)*sign>.45&&p.getX(b)*sign>.45),cuffIds=[...new Set(cuffEdges.flat())];assert(cuffIds.length>=22,'Real wrist boundary required');
  const cuff=mean(cuffIds.map(i=>new T.Vector3().fromBufferAttribute(p,i))),toLocal=mesh.bindMatrix.clone().invert();
  const elbow=new T.Vector3().setFromMatrixPosition(toLocal.clone().multiply(mesh.skeleton.boneInverses[elbowBone].clone().invert())),axis=cuff.clone().sub(elbow).normalize();
  const own=i=>[0,1,2,3].reduce((sum,k)=>sum+(owned.has(si.array[i*4+k])?sw.array[i*4+k]:0),0);
  for(const fraction of [.2,.35,.5,.65,.8,.9]){
   const center=elbow.clone().lerp(cuff,fraction),nodes=[],nodeKeys=new Map(),edges=new Map();
   const addNode=(position,a,b,t)=>{const key=position.toArray().map(v=>Math.round(v*1e7)).join(',');if(!nodeKeys.has(key)){nodeKeys.set(key,nodes.length);nodes.push({position,terms:[[a,1-t],[b,t]]});}return nodeKeys.get(key);};
   for(let f=0;f<index.length;f+=3){
    const ids=Array.from(index.slice(f,f+3));if(ids.reduce((s,i)=>s+own(i),0)/3<.15)continue;
    const pts=ids.map(i=>new T.Vector3().fromBufferAttribute(p,i)),ds=pts.map(v=>v.clone().sub(center).dot(axis)),cuts=[];
    if(ds.every(v=>v>1e-10)||ds.every(v=>v< -1e-10))continue;
    for(let k=0;k<3;k++){
     const j=(k+1)%3;if(Math.abs(ds[k])<1e-10)cuts.push(addNode(pts[k].clone(),ids[k],ids[k],0));
     if(ds[k]*ds[j]< -1e-20){const t=ds[k]/(ds[k]-ds[j]);cuts.push(addNode(pts[k].clone().lerp(pts[j],t),ids[k],ids[j],t));}
    }
    const unique=[...new Set(cuts)];if(unique.length===2){const [a,b]=unique,key=[a,b].sort((x,y)=>x-y).join(',');edges.set(key,[a,b]);}
   }
   const adj=new Map();for(const[a,b]of edges.values())for(const[x,y]of [[a,b],[b,a]]){if(!adj.has(x))adj.set(x,new Set());adj.get(x).add(y);}
   const unseen=new Set(adj.keys()),components=[];
   while(unseen.size){const queue=[unseen.values().next().value],component=[];while(queue.length){const i=queue.pop();if(!unseen.delete(i))continue;component.push(i);queue.push(...adj.get(i));}components.push(component);}
   const closed=components.filter(ids=>ids.length>=8&&ids.every(i=>adj.get(i).size===2)).sort((a,b)=>mean(a.map(i=>nodes[i].position)).distanceTo(center)-mean(b.map(i=>nodes[i].position)).distanceTo(center));
   if(!closed.length){all.push({side,fraction,status:'NO_CLOSED_MATERIAL_CONTOUR',componentSizes:components.map(c=>c.length)});continue;}
   const group=closed[0],order=[group[0]];let previous=-1,current=group[0];
   do{const next=[...adj.get(current)].find(i=>i!==previous);if(next===order[0])break;order.push(next);previous=current;current=next;assert(order.length<=group.length,'Contour walk must close');}while(true);
   assert.equal(order.length,group.length);
   const lengths=order.map((id,i)=>nodes[id].position.distanceTo(nodes[order[(i+1)%order.length]].position)),total=lengths.reduce((a,b)=>a+b,0),samples=[];
   for(let n=0;n<128;n++){let distance=n/128*total,edge=0;while(distance>=lengths[edge]&&edge<lengths.length-1)distance-=lengths[edge++];samples.push({a:nodes[order[edge]],b:nodes[order[(edge+1)%order.length]],t:distance/lengths[edge]});}
   const bindPoints=samples.map(s=>s.a.position.clone().lerp(s.b.position,s.t)),baseline=metrics(bindPoints,axis);
   all.push({side,fraction,status:'MEASURED',nodes:group.length,bindAxis:axis,bind:baseline,samples,bindPoints});
  }
 }
 return {mesh,loops:all};
}
function sample(hero,data){
 hero.updateMatrixWorld(true);data.mesh.skeleton.update();const cache=new Map(),point=i=>{if(!cache.has(i))cache.set(i,data.mesh.getVertexPosition(i,new T.Vector3()));return cache.get(i);};
 const evaluate=node=>node.terms.reduce((v,[i,w])=>v.addScaledVector(point(i),w),new T.Vector3());
 const inv=data.mesh.matrixWorld.clone().invert();return data.loops.map(loop=>{
  if(loop.status!=='MEASURED')return {side:loop.side,fraction:loop.fraction,status:loop.status};
  const points=loop.samples.map(s=>evaluate(s.a).lerp(evaluate(s.b),s.t)),r=hero.userData.skeleton,axis=r.wrists[loop.side].getWorldPosition(new T.Vector3()).applyMatrix4(inv).sub(r.elbows[loop.side].getWorldPosition(new T.Vector3()).applyMatrix4(inv)).normalize();
  const value=metrics(points,axis),ratio={};for(const key of ['rms3D','radialRMS','vectorArea','minorPlanarRMS','majorPlanarRMS'])ratio[key]=value[key]/loop.bind[key];
  return {side:loop.side,fraction:loop.fraction,status:'MEASURED',metrics:value,ratioToBind:ratio,points};
 });
}

export function typedSkinGeometryHash(mesh){
 const g=mesh.geometry,fields=[[g.attributes.position.array,4,'writeFloatLE'],[g.index.array,4,'writeUInt32LE'],[g.attributes.skinIndex.array,2,'writeUInt16LE'],[g.attributes.skinWeight.array,4,'writeFloatLE']];
 const chunks=fields.map(([values,width,write])=>{const bytes=Buffer.alloc(4+values.length*width);bytes.writeUInt32LE(values.length,0);for(let i=0;i<values.length;i++)bytes[write](values[i],4+i*width);return bytes;});
 return createHash('sha256').update(Buffer.concat(chunks)).digest('hex');
}
// Ordered triangle corners stay invariant when an authoring normal split
// duplicates a vertex/index. Normals are deliberately not geometry/coverage.
export function typedSkinTriangleHash(mesh){
 const g=mesh.geometry,fields=[['position',3,4,'writeFloatLE'],['uv',2,4,'writeFloatLE'],['skinIndex',4,2,'writeUInt16LE'],['skinWeight',4,4,'writeFloatLE']];
 const width=fields.reduce((sum,[,count,size])=>sum+count*size,0),bytes=Buffer.alloc(4+g.index.count*width);bytes.writeUInt32LE(g.index.count,0);let offset=4;
 for(const index of g.index.array)for(const [name,count,size,write]of fields)for(let k=0;k<count;k++){bytes[write](g.attributes[name].array[index*count+k],offset);offset+=size;}
 return createHash('sha256').update(bytes).digest('hex');
}
export {makeLoops as createForearmContours};
export function measureForearmContours(hero,contours){
 return sample(hero,contours).map(({points,...row})=>row);
}
