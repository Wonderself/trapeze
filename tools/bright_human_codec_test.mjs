// Numeric regression controls for the actual loader and source encoders.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {factorSculptDeltasV2,evaluateFactorV2} from './bright_human_sculpt_codec.mjs';
import {evaluatePart} from './bright_human_sculpt_scalars.mjs';
import {serializeFullHumanFloat32} from './bright_human_float32_text.mjs';
const loaderText=fs.readFileSync(new URL('../game3d/src/character-sculpt.js',import.meta.url),'utf8');
const bits=values=>Array.from(new Uint32Array(new Float32Array(values).buffer));
const geometry=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([1,0,0],3));g.setAttribute('normal',new THREE.Float32BufferAttribute([.1,.25,1],3));g.morphAttributes.position=[new THREE.Float32BufferAttribute([1,0,0],3)];g.morphAttributes.normal=[new THREE.Float32BufferAttribute([.5,.25,1],3)];return g;};
const part=()=>({vertexCount:1,baseGeometrySHA256:'test',positionDelta:[],normalDelta:[],morphPositionDelta:[],morphNormalDelta:[]});
async function actual(patch,callback){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bright-codec-control-'));
 try{fs.mkdirSync(path.join(dir,'data'));fs.writeFileSync(path.join(dir,'data/human-sculpt.json'),JSON.stringify(patch));fs.writeFileSync(path.join(dir,'character-sculpt.mjs'),loaderText);fs.copyFileSync(new URL('../game3d/src/render-optics-contract.js',import.meta.url),path.join(dir,'render-optics-contract.js'));const{applyCharacterSculpt}=await import(pathToFileURL(path.join(dir,'character-sculpt.mjs')).href);return callback(g=>applyCharacterSculpt(g,'marc','head'));}
 finally{fs.rmSync(dir,{recursive:true,force:true});}
}
const packed=(change,schema=2)=>({schema,kind:'bright-human-sculpt-deltas',...(schema===2?{morphDeltaEncoding:'common-addend-plus-residual-one-f32-v1'}:{}),source:{blendSHA256:'original'},characters:{marc:{head:change}}});
test('actual V2 loader rejects double rounding and preserves all morph metadata',async()=>{
 const p=part();p.positionDelta=[0,7e-8,0,0];p.morphPositionDelta=[{index:0,name:'absolute',delta:[0,7e-8,0,0]}];
 assert.notEqual(Math.fround(Math.fround(1+7e-8)+7e-8),Math.fround(1+1.4e-7));
 await actual(packed(p),apply=>{const g=apply(geometry());assert.equal(g.morphAttributes.position[0].getX(0),Math.fround(1+1.4e-7));assert.equal(g.attributes.position.getX(0),Math.fround(1+7e-8));assert.equal(g.userData.sculpt.schema,2);});
});
test('actual loader seeds normalReference before adding its basis delta',async()=>{
 const p=part(),n=Math.fround(.7312567);p.normalReference=[0,n,.25,1];p.normalDelta=[0,1.234567e-7,0,0];p.morphNormalDelta=[{index:0,delta:[0,4.321e-8,0,0]}];
 await actual(packed(p),apply=>{const g=apply(geometry());assert.equal(g.attributes.normal.getX(0),Math.fround(n+1.234567e-7));assert.equal(g.morphAttributes.normal[0].getX(0),Math.fround(.5+(1.234567e-7+4.321e-8)));});
});
test('schema 1 retains its original sequential repeated-edit behavior',async()=>{
 const p=part();p.positionDelta=[0,1e-7,0,0,0,2**-24,0,0];
 await actual(packed(p,1),apply=>assert.equal(apply(geometry()).attributes.position.getX(0),Math.fround(Math.fround(1+1e-7)+2**-24)));
});
test('V2 rejects malformed or unordered streams and missing morph slots',async()=>{
 for(const delta of [[0,1,2],[0,1,0,0,0,2,0,0],[-1,1,0,0],[1,1,0,0]]){const p=part();p.morphPositionDelta=[{index:0,delta}];await actual(packed(p),apply=>assert.throws(()=>apply(geometry()),/Invalid|strictly increasing/));}
 const p=part();p.morphPositionDelta=[{index:9,delta:[]}];await actual(packed(p),apply=>assert.throws(()=>apply(geometry()),/Missing/));
 const unknown=packed(part());unknown.morphDeltaEncoding='unknown';await actual(unknown,apply=>assert.throws(()=>apply(geometry()),/Unsupported/));
});
test('factorization preserves signed zero when a shared row touches an unedited morph vertex',()=>{
 const base={baseGeometrySHA256:'zero',position:[1,-0,0,1,0,0],normal:[0,0,1,0,0,1],morphPosition:[[1,-0,0,1,0,0]],morphNormal:[[0,0,1,0,0,1]]};
 const p={vertexCount:2,baseGeometrySHA256:'zero',positionDelta:[0,7e-8,0,0],normalDelta:[],morphPositionDelta:[{index:0,name:'zero',delta:[1,.1,0,0]}],morphNormalDelta:[]};
 const result=JSON.parse(factorSculptDeltasV2(packed(p,1),{marc:{head:base}}).text),r=result.characters.marc.head.morphPositionDelta[0].delta;
 const map=new Map();for(let i=0;i<r.length;i+=4)map.set(r[i],r.slice(i+1,i+4));const v=new Float32Array(base.morphPosition[0]);
 for(const id of new Set([0,...map.keys()]))for(let axis=0;axis<3;axis++)v[id*3+axis]=base.morphPosition[0][id*3+axis]+((id===0?p.positionDelta[axis+1]:0)+(map.get(id)?.[axis]??0));
 assert.equal(new Uint32Array(v.buffer)[1],0x80000000);assert.equal(v[3],Math.fround(1+.1));assert.deepEqual(result.source,{blendSHA256:'original'});
});
test('factorization compares against the schema 1 JSON wire normalization of -0',()=>{
 const base={baseGeometrySHA256:'test',position:[1,-0,0],normal:[0,0,1],morphPosition:[],morphNormal:[]};
 const p=part();p.positionDelta=[0,.1,-0,0];const wire=JSON.parse(JSON.stringify(p));
 assert.equal(bits(evaluatePart(base,p).position)[1],0x80000000);assert.equal(bits(evaluatePart(base,wire).position)[1],0);
 const result=JSON.parse(factorSculptDeltasV2(packed(p,1),{marc:{head:base}}).text);
 assert.deepEqual(bits(evaluateFactorV2(base,result.characters.marc.head).position),bits(evaluatePart(base,wire).position));
 assert.deepEqual(result.source,{blendSHA256:'original'});
});
test('unrepresentable signed-zero cancellation excludes common vertices for every morph key',()=>{
 const base={baseGeometrySHA256:'test',position:[1,-0,0],normal:[0,-0,1],morphPosition:[[1,-0,0],[1,-0,0]],morphNormal:[[0,-0,1],[0,-0,1]]};
 const p=part();p.positionDelta=[0,.1,.0001,0];p.normalDelta=[0,0,.0001,.1];
 p.morphPositionDelta=[{index:0,name:'untouched',delta:[]},{index:1,name:'authored',delta:[0,.1,.1,0]}];
 p.morphNormalDelta=[{index:0,name:'untouched',delta:[]},{index:1,name:'authored',delta:[0,.1,.1,0]}];
 const encoded=factorSculptDeltasV2(packed(p,1),{marc:{head:base}}),result=JSON.parse(encoded.text).characters.marc.head;
 assert.deepEqual(result.morphPositionCommonDelta,[]);assert.deepEqual(result.morphNormalCommonDelta,[]);assert.equal(encoded.stats.excludedCommonRows,2);
 for(const key of ['positionDelta','normalDelta','morphPositionDelta','morphNormalDelta'])assert.deepEqual(result[key],p[key]);
 const before=evaluatePart(base,p),after=evaluateFactorV2(base,result);
 for(const key of ['position','normal'])assert.deepEqual(bits(after[key]),bits(before[key]));
 for(const key of ['morphPosition','morphNormal'])assert.deepEqual(after[key].map(bits),before[key].map(bits));
 assert.equal(bits(after.morphPosition[0])[1],0x80000000);assert.equal(bits(after.morphNormal[0])[1],0x80000000);
});
test('factorization rejects NaN and both infinities in all numeric sculpt streams before JSON',()=>{
 const base={baseGeometrySHA256:'test',position:[1,0,0],normal:[0,0,1],morphPosition:[[1,0,0]],morphNormal:[[0,0,1]]};let cases=0;
 for(const value of [NaN,Infinity,-Infinity]){
  for(const key of ['positionDelta','normalDelta','normalReference','morphPositionCommonDelta','morphNormalCommonDelta']){const p=part();p[key]=[0,value,0,0];assert.throws(()=>factorSculptDeltasV2(packed(p,1),{marc:{head:base}}),/Finite sculpt input required before JSON serialization/);cases++;}
  for(const key of ['morphPositionDelta','morphNormalDelta']){const p=part();p[key]=[{index:0,delta:[0,value,0,0]}];assert.throws(()=>factorSculptDeltasV2(packed(p,1),{marc:{head:base}}),/Finite sculpt input required before JSON serialization/);cases++;}
 }
 assert.equal(cases,21);
});
test('a wrong source factory cannot be encoded',()=>{
 const p=part();p.baseGeometrySHA256='source';assert.throws(()=>factorSculptDeltasV2(packed(p,1),{marc:{head:{baseGeometrySHA256:'different'}}}),/Exact original factory/);
});
test('FULL decimal serialization keeps Float32 bits and metadata, rejecting non-finite attributes',()=>{
 const p={positions:[Math.fround(.1234567),Math.fround(-.7312345),0],normal:[0,0,1],uv:[1/3,2/3],skinWeight:[1/3,2/3,0,0],skinIndex:[0,1,0,0],index:[0,0,0]},pack={schema:1,bones:['kept'],characters:{marc:{source:{blendSHA256:'kept'},top:structuredClone(p),bottom:structuredClone(p),chest:structuredClone(p)}}};
 const parsed=JSON.parse(serializeFullHumanFloat32(pack));for(const name of ['top','bottom','chest'])for(const key of ['positions','normal','uv','skinWeight'])assert.deepEqual(bits(parsed.characters.marc[name][key]),bits(pack.characters.marc[name][key]));assert.deepEqual(parsed.bones,pack.bones);assert.deepEqual(parsed.characters.marc.source,pack.characters.marc.source);assert.deepEqual(parsed.characters.marc.top.index,p.index);
 pack.characters.marc.top.positions[0]=Infinity;assert.throws(()=>serializeFullHumanFloat32(pack),/finite|Cannot read|null/);
});
