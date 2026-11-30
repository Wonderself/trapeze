import test from 'node:test';
import assert from 'node:assert/strict';
import {createFaceGeometry} from '../src/face-geometry.js';

function boundary(geometry,cut){
 const p=geometry.attributes.position,vertices=[],weld=new Map(),mapping=[];
 for(let i=0;i<p.count;i++){
  const v=[p.getX(i),p.getY(i),p.getZ(i)],key=v.map(n=>Math.round(n*1e6)).join(',');
  if(!weld.has(key)){weld.set(key,vertices.length);vertices.push(v);}mapping.push(weld.get(key));
 }
 const edges=new Map();
 for(let i=0;i<geometry.index.count;i+=3){
  const t=Array.from(geometry.index.array.slice(i,i+3),n=>mapping[n]);
  for(let side=0;side<3;side++){
   const a=t[side],b=t[(side+1)%3];if(a===b)continue;
   const key=[a,b].sort((a,b)=>a-b).join(','),edge=edges.get(key)||{a,b,count:0};edge.count++;edges.set(key,edge);
  }
 }
 const border=[...edges.values()].filter(e=>e.count===1&&[e.a,e.b].every(i=>Math.abs(vertices[i][1]-cut)<2e-6));
 const neighbours=new Map();for(const e of border)for(const[a,b]of[[e.a,e.b],[e.b,e.a]]){if(!neighbours.has(a))neighbours.set(a,new Set());neighbours.get(a).add(b);}
 let components=0;const visited=new Set();
 for(const id of neighbours.keys())if(!visited.has(id)){components++;const pending=[id];while(pending.length){const next=pending.pop();if(visited.has(next))continue;visited.add(next);pending.push(...neighbours.get(next));}}
 const orient=(a,b,c)=>(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);let crossings=0;
 for(let i=0;i<border.length;i++)for(let j=i+1;j<border.length;j++){
  const a=border[i],b=border[j];if([a.a,a.b].some(id=>id===b.a||id===b.b))continue;
  const u=orient(vertices[a.a],vertices[a.b],vertices[b.a])*orient(vertices[a.a],vertices[a.b],vertices[b.b]);
  const v=orient(vertices[b.a],vertices[b.b],vertices[a.a])*orient(vertices[b.a],vertices[b.b],vertices[a.b]);
  if(u< -1e-16&&v< -1e-16)crossings++;
 }
 return{border,neighbours,components,crossings};
}

test('the historical low cylindrical head cut retains its actual crossing witness',()=>{
 const previous=globalThis.__TRAPEZE_SCULPT_DISABLED__;globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
 let geometry;
 try{geometry=createFaceGeometry({cut:-.34,tailorNeck:true});assert.equal(boundary(geometry,-.34).crossings,6);}
 finally{geometry?.dispose();if(previous===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previous;}
});
for(const character of['marc','claire'])test(`${character}: the actual new cervical boundary is one simple closed contour`,()=>{
 const geometry=createFaceGeometry({female:character==='claire'});
 try{
  assert.deepEqual(geometry.userData.neckProfile,{cut:-.235,tailorNeck:false});
  const result=boundary(geometry,-.235);assert(result.border.length>30);assert.equal(result.components,1);
  assert([...result.neighbours.values()].every(neighbours=>neighbours.size===2),'no cut branches or open ends');
  assert.equal(result.crossings,0,'an exact but crossed render border is not a valid cervical connection');
 }finally{geometry.dispose();}
});
