import test from 'node:test';import fs from 'node:fs';import assert from 'node:assert/strict';import {performance} from 'node:perf_hooks';import {createHash} from 'node:crypto';import * as THREE from '../node_modules/three/build/three.module.js';import {GLTFLoader} from '../node_modules/three/examples/jsm/loaders/GLTFLoader.js';
test('cooperative world preserves the independently recorded geometry and live scene',async()=>{
const grad=()=>({addColorStop(){}}),ctx=new Proxy({getImageData:(_x,_y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:grad,createRadialGradient:grad,measureText:()=>({width:30})},{get:(o,k)=>k in o?o[k]:(..._args)=>{}});
globalThis.self=globalThis;
globalThis.Image=class{constructor(){this.width=this.height=1;}set src(value){this.url=value;queueMicrotask(()=>this.onload?.());}};
globalThis.document={documentElement:{dataset:{}},createElement:()=>({width:1,height:1,getContext:()=>ctx})};
THREE.TextureLoader.prototype.load=function(url,onLoad){const t=new THREE.Texture({width:1,height:1});t.name=url;queueMicrotask(()=>onLoad?.(t));return t;};
const glb=fs.readFileSync(new URL('../public/models/coastal-facade/facade-modules.glb',import.meta.url));GLTFLoader.prototype.loadAsync=function(){return this.parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'./models/coastal-facade/');};
const A=await import('../src/world.js'),B=A,{createCourse,BARS_PER_WORLD,WORLD_COUNT,BAR_COUNT}=await import('../src/course.js');
const bars=createCourse(),length=bars[BAR_COUNT-1].x,segs=Array.from({length:WORLD_COUNT},(_,w)=>({x0:w===0?-16:(bars[w*BARS_PER_WORLD-1].x+bars[w*BARS_PER_WORLD].x)/2,x1:w===WORLD_COUNT-1?length+14:(bars[(w+1)*BARS_PER_WORLD-1].x+bars[(w+1)*BARS_PER_WORLD].x)/2}));
const hash=x=>createHash('sha256').update(x).digest('hex'),bytes=a=>hash(Buffer.from(a.buffer,a.byteOffset,a.byteLength));
function value(v,seen=new Set()){
 if(v===null||typeof v==='number'||typeof v==='string'||typeof v==='boolean')return v;
 if(typeof v==='function')return v.toString();if(v===undefined)return null;
 if(ArrayBuffer.isView(v))return{type:v.constructor.name,sha:bytes(v),length:v.length};
 if(v.isTexture)return{type:'Texture',name:v.name,repeat:v.repeat.toArray(),offset:v.offset.toArray(),wrapS:v.wrapS,wrapT:v.wrapT,anisotropy:v.anisotropy,colour:v.colorSpace,data:v.image?.data?bytes(v.image.data):null,width:v.image?.width,height:v.image?.height};
 if(v.toArray&&['Vector2','Vector3','Vector4','Color','Matrix3','Matrix4','Quaternion','Euler'].includes(v.constructor.name))return v.toArray();
 if(seen.has(v))return'[cycle]';seen.add(v);let r;
 if(Array.isArray(v))r=v.map(x=>value(x,new Set(seen)));else{r={};for(const k of Object.keys(v).sort())if(!['uuid','id','version','_listeners','_maxInstanceCount'].includes(k))r[k]=value(v[k],new Set(seen));}return r;
}
function sceneSnapshot(root){let vertices=0,meshes=0;const records=[];root.updateMatrixWorld(true);root.traverse(o=>{const r={type:o.type,name:o.name,position:o.position.toArray(),q:o.quaternion.toArray(),scale:o.scale.toArray(),visible:o.visible,layers:o.layers.mask,cast:o.castShadow,receive:o.receiveShadow,order:o.renderOrder,cull:o.frustumCulled,children:o.children.length,userData:value(o.userData)};if(o.isMesh){meshes++;const g=o.geometry;vertices+=g.attributes.position?.count||0;r.geometry={attributes:Object.fromEntries(Object.entries(g.attributes).map(([k,a])=>[k,{size:a.itemSize,normalized:a.normalized,type:a.array.constructor.name,bytes:bytes(a.array)}])),index:g.index?bytes(g.index.array):null,groups:g.groups,drawRange:g.drawRange};r.material=value(Array.isArray(o.material)?o.material:[o.material]);if(o.instanceMatrix){r.instanceMatrix=bytes(o.instanceMatrix.array);r.instanceColor=o.instanceColor?bytes(o.instanceColor.array):null;r.count=o.count;}}records.push(r);});return{meshes,vertices,records};}
function digest(s){return hash(JSON.stringify(s));}
const oldScene=new THREE.Scene(),beforeStart=performance.now(),old=A.createWorld(oldScene,segs),syncMs=performance.now()-beforeStart;await old.ready;const before=sceneSnapshot(oldScene),stats={},slices=[],newScene=new THREE.Scene(),newer=await B.createWorldAsync(newScene,segs,{budgetMs:8,stats,onProgress:s=>slices.push({...s}),yieldControl:()=>new Promise(r=>setImmediate(r))});await newer.ready;const after=sceneSnapshot(newScene);

assert.equal(digest(before),digest(after),'finished scene differs');
for(const t of[0,1.2,3.8]){const context={mode:'playing',phase:'swing',active:0,hero:{x:5,y:3,z:0},velocity:{x:2,y:1},bars,releaseCount:0,catchAt:-1e6};old.update(t,context);newer.update(t,context);assert.deepEqual(old.lifeState(),newer.lifeState());assert.equal(digest(sceneSnapshot(oldScene)),digest(sceneSnapshot(newScene)),'live scene differs after identical updates');}
const report={definition:'Exact CPU geometry/material/transform/instance/state proof, including actual local GLB facade geometry. Texture decode and canvas raster mocked, no GL/phone timing claim.',syncMs,geometrySHA:hash(JSON.stringify(before.records.map(r=>({type:r.type,name:r.name,position:r.position,q:r.q,scale:r.scale,geometry:r.geometry,instanceMatrix:r.instanceMatrix,instanceColor:r.instanceColor,count:r.count})))),sceneSHA:digest(before),records:before.records.length,meshes:before.meshes,vertices:before.vertices,stats,slices};// Recorded independently from the former 7accb4c synchronous constructor,
// including the real local GLB facade. This is not a hash of source code.
assert.equal(report.geometrySHA,'8c8cdc6c88e76a159ec4cfef5688efc597843878133e8ea29b5b4e781c64ed5f');
assert.equal(report.meshes,139);assert.equal(report.vertices,883659);
assert(stats.yields>0&&slices.length>1,'assembly must actually return control to the host');
assert(stats.maxUnitMs>0&&stats.maxUnitMs<=stats.maxSliceMs,'unit diagnostics must describe measured work inside a slice');
assert.equal(typeof stats.slowestPhase,'string');
assert.equal(slices.at(-1).phase,'ready');
console.log(JSON.stringify({worldConstruction:'PASS',meshes:report.meshes,vertices:report.vertices,yields:stats.yields,maxSliceMs:stats.maxSliceMs,maxUnitMs:stats.maxUnitMs,slowestPhase:stats.slowestPhase,geometrySHA:report.geometrySHA}));
});

