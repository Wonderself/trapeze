// CPU geometry contract for the complete body with separate head and hands.
// UV/normal splits are welded spatially for topology inspection only.
import assert from 'node:assert/strict';
export function geometricBoundary(positions,index){
 const weld=new Map(),mapped=[],representatives=[];
 for(let vertex=0;vertex<positions.length/3;vertex++){
  const key=positions.slice(vertex*3,vertex*3+3).map(value=>Math.round(value*1e6)).join(',');
  if(!weld.has(key)){weld.set(key,representatives.length);representatives.push(vertex);}mapped.push(weld.get(key));
 }
 const counts=new Map();
 for(let offset=0;offset<index.length;offset+=3){const tri=index.slice(offset,offset+3).map(value=>mapped[value]);
  for(let side=0;side<3;side++){const a=tri[side],b=tri[(side+1)%3];if(a===b)continue;const key=[a,b].sort((x,y)=>x-y).join(',');counts.set(key,(counts.get(key)||0)+1);}
 }
 const edges=[];for(const [key,count]of counts)if(count===1)edges.push(key.split(',').map(value=>representatives[Number(value)]));
 return{vertices:[...new Set(edges.flat())],edges};
}
export function geometricTopology(positions,index){
 const weld=new Map(),mapped=[],points=[];
 for(let vertex=0;vertex<positions.length/3;vertex++){
  const p=positions.slice(vertex*3,vertex*3+3),key=p.map(value=>Math.round(value*1e6)).join(',');
  if(!weld.has(key)){weld.set(key,points.length);points.push(p);}mapped.push(weld.get(key));
 }
 const edges=new Map();
 for(let offset=0;offset<index.length;offset+=3){
  const tri=index.slice(offset,offset+3).map(value=>mapped[value]);
  for(let side=0;side<3;side++){const a=tri[side],b=tri[(side+1)%3];if(a===b)continue;const key=[a,b].sort((x,y)=>x-y).join(',');edges.set(key,(edges.get(key)||0)+1);}
 }
 const adjacent=new Map();let nonManifoldEdges=0;
 for(const [key,count]of edges){
  if(count>2)nonManifoldEdges++;
  if(count!==1)continue;const[a,b]=key.split(',').map(Number);
  if(!adjacent.has(a))adjacent.set(a,new Set());if(!adjacent.has(b))adjacent.set(b,new Set());adjacent.get(a).add(b);adjacent.get(b).add(a);
 }
 const pending=new Set(adjacent.keys()),boundaries=[];
 while(pending.size){
  const first=pending.values().next().value,stack=[first],ids=[];pending.delete(first);
  while(stack.length){const vertex=stack.pop();ids.push(vertex);for(const next of adjacent.get(vertex))if(pending.delete(next))stack.push(next);}
  boundaries.push({vertices:ids.length,degreeRange:[Math.min(...ids.map(id=>adjacent.get(id).size)),Math.max(...ids.map(id=>adjacent.get(id).size))],
   center:[0,1,2].map(axis=>ids.reduce((sum,id)=>sum+points[id][axis],0)/ids.length),
   bounds:[0,1,2].map(axis=>[Math.min(...ids.map(id=>points[id][axis])),Math.max(...ids.map(id=>points[id][axis]))])});
 }
 boundaries.sort((a,b)=>b.center[1]-a.center[1]);return{geometricVertices:points.length,nonManifoldEdges,boundaries};
}
export function assertCompleteNativeBody(topology){
 assert.equal(topology.nonManifoldEdges,0,'Complete native body cannot have non-manifold edges');
 assert.equal(topology.boundaries.length,3,'Complete native body must retain only the neck and two wrist openings; leg cuts are forbidden');
 for(const boundary of topology.boundaries)assert.deepEqual(boundary.degreeRange,[2,2],'Each anatomical opening must be a continuous simple loop');
 const neck=topology.boundaries.filter(loop=>loop.center[1]>.95&&Math.abs(loop.center[0])<.2);
 const wrists=topology.boundaries.filter(loop=>Math.abs(loop.center[0])>.45&&loop.center[1]<.9);
 assert.equal(neck.length,1,'One actual upper cervical opening required');assert.equal(wrists.length,2,'Both actual lateral wrist openings required');
 assert(wrists[0].center[0]*wrists[1].center[0]<0,'Wrist openings must belong to opposite arms');
}
