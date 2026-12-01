import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createWorld,createWorldAsync} from '../src/world.js';
import {createCourse} from '../src/course.js';
import {collectEnvironmentResources} from '../../tools/environment_audit.mjs';
import {ENVIRONMENT_SURFACE_PROFILE_ID} from '../src/environment-surface-profile.js';

const bytes=a=>createHash('sha256').update(Buffer.from(a.buffer,a.byteOffset,a.byteLength)).digest('hex');
function snapshot(root){
 const records=[];root.updateMatrixWorld(true);
 root.traverse(o=>{if(!o.isMesh)return;records.push({name:o.name,type:o.type,m:o.matrixWorld.toArray(),attributes:Object.fromEntries(Object.entries(o.geometry.attributes).map(([key,a])=>[key,{itemSize:a.itemSize,bytes:bytes(a.array)}])),index:o.geometry.index?bytes(o.geometry.index.array):null,instances:o.instanceMatrix?bytes(o.instanceMatrix.array):null,material:o.material.name,colour:o.material.color?.toArray(),roughness:o.material.roughness});});
 return records;
}
const bars=createCourse(),segs=Array.from({length:4},(_,i)=>({x0:i?bars[i*24].x:-16,x1:bars[Math.min(95,(i+1)*24-1)].x+14}));
for(const id of ['marina','airshow','regatta'])test(`cooperative ${id} preserves every actual mesh/attribute/instance through live updates`,async()=>{
 const a=new THREE.Scene(),b=new THREE.Scene(),sync=createWorld(a,segs,{environmentId:id}),stats={},slices=[];
 const asyncWorld=await createWorldAsync(b,segs,{environmentId:id,budgetMs:1,stats,onProgress:s=>slices.push(s),yieldControl:()=>new Promise(r=>setImmediate(r))});
 assert.deepEqual(snapshot(a),snapshot(b));
 for(const t of[0,1.2,3.8]){const index=id==='airshow'?24:id==='regatta'?56:0,c={mode:'playing',phase:'swing',active:index,hero:{x:bars[index].x,y:3,z:0},velocity:{x:2,y:1},bars,releaseCount:0,catchAt:-1e6};sync.update(t,c);asyncWorld.update(t,c);assert.deepEqual(snapshot(a),snapshot(b));}
 assert(stats.yields>0&&slices.length>1,'real host scheduling must occur during geometry construction');assert(stats.maxUnitMs>0);assert.equal(slices.at(-1).phase,'ready');
 assert.equal(asyncWorld.inspectEnvironment().activePacks,1);assert.equal(asyncWorld.group.children.length,1);
 assert.equal(asyncWorld.water.position.y,-8.35);assert.equal(asyncWorld.inspectEnvironment().pack.landmarks.length,3);
 console.log(JSON.stringify({environment:id,geometry:asyncWorld.inspectEnvironment().pack.geometry,cooperativeCPU:stats,definition:'Node construction timings, no texture decode or GPU/phone FPS claim'}));
 sync.dispose();asyncWorld.dispose();assert.equal(a.children.length,0);assert.equal(b.children.length,0);
});

test('deferred controller constructs no default coast, and cancellation prevents a stale pack attaching',async()=>{
 const scene=new THREE.Scene(),world=await createWorldAsync(scene,segs,{environmentId:null,deferEnvironment:true});
 assert.equal(world.group.children.length,0);assert.equal(world.water,null);assert.equal(world.inspectEnvironment().activeId,null);
 // Cancel after real materials exist, not at the initial empty yield. The
 // current albedo-only CPU path deliberately creates no unused grain maps.
 let resume,signal,hostYields=0;const allocated=new Promise(resolve=>{signal=resolve;});
 const dispatched=[],dispatch=THREE.EventDispatcher.prototype.dispatchEvent;
 THREE.EventDispatcher.prototype.dispatchEvent=function(event){if(event.type==='dispose')dispatched.push(this);return dispatch.call(this,event);};
 try{
  const first=world.prepareEnvironment('marina',{budgetMs:0,yieldControl:()=>{hostYields++;if(hostYields===2){signal();return new Promise(r=>{resume=r;});}return Promise.resolve();}});
  await allocated;assert.equal(world.inspectEnvironment().building,true,'cancellation witness never allocated a partial biome');
  world.cancelPreparation();const latest=world.prepareEnvironment('boardwalk',{yieldControl:()=>Promise.resolve()});resume();
  assert.equal(await first,false);assert.equal(await latest,true);
 }finally{THREE.EventDispatcher.prototype.dispatchEvent=dispatch;}
 assert(dispatched.some(value=>value.isMaterial),'partial build retained all allocated materials');
 assert(dispatched.filter(value=>value.isMaterial).every(value=>value.userData.environmentSurfaceProfile===ENVIRONMENT_SURFACE_PROFILE_ID),'partial disposal did not observe the actual current materials');
 assert.equal(dispatched.filter(value=>value.isTexture).length,0,'albedo-only Node construction allocated unused procedural relief textures');
 assert.equal(world.inspectEnvironment().activeId,'airshow');assert.equal(world.group.children.length,1);assert(!world.group.getObjectByName('environment-marina'));
 const before=bars.map(v=>[v.x,v.py,v.w]);world.update(1,{hero:{x:bars[48].x,y:3,z:0},wind:4});world.applyMood({setEnvironment:(id,{progress,wind})=>{assert.equal(id,'airshow');assert(progress>0&&progress<1);assert.equal(wind,4);}},bars[48].x);assert.deepEqual(bars.map(v=>[v.x,v.py,v.w]),before);
 world.dispose();assert.equal(scene.children.length,0);
});

test('pack resources dispose exactly once without disposing borrowed sky textures',async()=>{
 const scene=new THREE.Scene(),world=await createWorldAsync(scene,segs,{environmentId:'airshow'}),owned=collectEnvironmentResources(world.group),resources=new Set([...owned.geometries,...owned.materials,...owned.textures]),calls=new Map();
 for(const r of resources)r.addEventListener('dispose',()=>calls.set(r,(calls.get(r)||0)+1));
 const sky=new THREE.Texture();sky.userData.borrowedEnvironment=true;let skyDeletes=0;sky.addEventListener('dispose',()=>skyDeletes++);
 world.applyMood({coastalSky:{texture:sky,texelSize:new THREE.Vector2(1/100,1/50),panoramaMapping:{rotation:0,horizon:-1,strength:1}}},bars[25].x);
 assert.equal(world.water.material.uniforms.uSkyMap.value,sky,'borrowed-resource witness was never attached to the actual water material');
 await world.prepareEnvironment('regatta');for(const r of resources)assert.equal(calls.get(r),1,`${r.type} was retained or double disposed`);assert.equal(skyDeletes,0);
 const replacement=collectEnvironmentResources(world.group),replacementCalls=new Map();for(const value of new Set([...replacement.geometries,...replacement.materials,...replacement.textures].filter(value=>value!==sky)))value.addEventListener('dispose',()=>replacementCalls.set(value,(replacementCalls.get(value)||0)+1));
 world.dispose();world.dispose();assert.equal(skyDeletes,0);assert([...replacementCalls.values()].every(count=>count===1),'final disposal released a resource repeatedly');assert.equal(replacementCalls.size,replacement.geometries.size+replacement.materials.size+replacement.textures.size-(replacement.textures.has(sky)?1:0),'final controller retained a real resource');
});

test('repeated real biome swaps reach a stable resident-resource plateau',async()=>{
 const scene=new THREE.Scene(),world=await createWorldAsync(scene,segs,{environmentId:null,deferEnvironment:true}),container=world.group,baselines=new Map(),released=[];
 let previous=null;
 for(const id of ['marina','airshow','regatta','marina','airshow','regatta']){
  await world.prepareEnvironment(id,{yieldControl:()=>Promise.resolve()});
  if(previous)for(const [resource,count]of previous)assert.equal(count.value,1,`${resource.type} survived or was disposed twice across a biome switch`);
  assert.equal(world.group,container);assert.equal(scene.children.length,1);assert.equal(container.children.length,1);
  const actual=collectEnvironmentResources(scene),sizes=Object.fromEntries(Object.entries(actual).map(([key,set])=>[key,set.size]));
  if(baselines.has(id))assert.deepEqual(sizes,baselines.get(id),`${id} retained more resident resources after a round trip`);else baselines.set(id,sizes);
  previous=new Map();for(const resource of new Set([...actual.geometries,...actual.materials,...actual.textures])){const count={value:0};resource.addEventListener('dispose',()=>count.value++);previous.set(resource,count);}
  released.push(previous);
 }
 world.dispose();assert.equal(scene.children.length,0);
 for(const batch of released)for(const [resource,count]of batch)assert.equal(count.value,1,`${resource.type} resource was leaked/released repeatedly`);
 assert.equal(world.inspectEnvironment().preparedCount,6);assert.equal(world.inspectEnvironment().disposedCount,6);
});
