// Exact geometry/proxy comparison allowing UV/normal-driven runtime splits.
// Uses actual createHero/poseHero skinning, no renderer or production mutation.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero} from '../game3d/src/player.js';
import {partGeometry,physical} from './bright_fit_checks.mjs';
const args=process.argv.slice(2),[beforePath,afterPath]=args,option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const character=option('--character')||'marc',output=option('--report');
if(!beforePath||!afterPath||!output)throw Error('Usage: node tools/bright_human_triangle_equivalence.mjs BEFORE.json AFTER.json --report=NEW.json');
assert(!fs.existsSync(output),'New evidence report required');
const read=file=>JSON.parse(fs.readFileSync(file)),before=read(beforePath),after=read(afterPath),a=before.characters[character],b=after.characters[character];
assert.deepEqual(before.bones,after.bones);assert.deepEqual(a.bindArms,b.bindArms);assert.equal(a.footwear,b.footwear);
const sha=value=>createHash('sha256').update(value).digest('hex');
const report={schema:1,status:'PASS',kind:'normal-split-independent-actual-triangle-equivalence',character,
 beforeSource:a.source,afterSource:b.source,parts:{},poses:[],
 method:'Exact ordered triangle coordinates/UVs/weights and actual world-deformed triangle buffers; physical proxies compared in eight poses'};
const flatten=(part,attribute,size)=>part.index.flatMap(id=>part[attribute].slice(id*size,id*size+size));
for(const part of ['top','chest','bottom']){
 assert.equal(a[part].index.length,b[part].index.length);
 for(const [attribute,size]of [['positions',3],['uv',2],['skinIndex',4],['skinWeight',4]])assert.deepEqual(flatten(a[part],attribute,size),flatten(b[part],attribute,size),part+' geometric '+attribute);
 report.parts[part]={triangles:a[part].index.length/3,beforeRuntimeVertices:a[part].positions.length/3,afterRuntimeVertices:b[part].positions.length/3,
  positionUVWeightsExact:true,beforeNormalSHA256:sha(JSON.stringify(flatten(a[part],'normal',3))),afterNormalSHA256:sha(JSON.stringify(flatten(b[part],'normal',3)))};
}
const make=actor=>{
 const hero=createHero(character),meshes=Object.fromEntries(hero.userData.wardrobe.parts.map(mesh=>[mesh.name.replace('Native ',''),mesh]));
 assert(hero.userData.wardrobe.authoredSource,'Actual FULL render adapter required');
 for(const part of ['top','chest','bottom'])meshes[part].geometry=partGeometry(actor[part]);
 return{hero,meshes};
};
const x=make(a),y=make(b);
function triangleBuffer(mesh){
 mesh.skeleton.update();const index=mesh.geometry.index.array,cache=Array.from({length:mesh.geometry.attributes.position.count},(_,id)=>mesh.getVertexPosition(id,new THREE.Vector3()).applyMatrix4(mesh.matrixWorld).toArray());
 const data=new Float64Array(index.length*3);for(let i=0;i<index.length;i++)data.set(cache[index[i]],i*3);return Buffer.from(data.buffer);
}
for(const [state,type]of [['idle',null],...['tuck','layout','twist','pike','star','corkscrew'].map(type=>['fly',type]),['swing',null]]){
 const context=state==='fly'?{phase:'apex',com:new THREE.Vector3(2,3,0),flightT:.5,duration:2.3,figure:{type,phase:'active',age:.4,fold:.8,pitch:.5,twist:.9}}:{phase:state==='idle'?'idle':'catch',catchAge:.35};
 for(const model of [x,y]){poseHero(model.hero,1,state,0,context);model.hero.updateMatrixWorld(true);model.hero.userData.wardrobe.refresh(model.hero.userData.motionState);model.hero.updateMatrixWorld(true);}
 assert.deepEqual(physical(x.hero),physical(y.hero),'All physical transforms/COM/inertia/palms remain exact');
 const hashes={};for(const part of ['top','chest','bottom']){
  const first=triangleBuffer(x.meshes[part]),second=triangleBuffer(y.meshes[part]);assert(first.equals(second),part+' actual deformed triangle coordinates must remain exact');hashes[part]=sha(first);
 }
 report.poses.push({state,type,actualTriangleSHA256:hashes,physicalProxyExact:true});
}
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({report:output,status:report.status,poses:report.poses.length,parts:report.parts}));
