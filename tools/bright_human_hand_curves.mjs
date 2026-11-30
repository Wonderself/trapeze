// Prepare exact hand interface curves from a saved CPU authoring snapshot.
// Geometry is read-only. No hero/model construction, Blender or runtime write.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {geometricBoundary} from './bright_human_geometry_metrics.mjs';
const args=process.argv.slice(2),snapshotPath=args[0],option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const character=option('--character'),output=option('--output');
if(!snapshotPath||!['marc','claire'].includes(character)||!output)throw Error('Usage: node tools/bright_human_hand_curves.mjs SNAPSHOT.json --character=claire --output=NEW-CURVES.json');
assert(!fs.existsSync(output),'Curve witness must use a new output file');
const bytes=fs.readFileSync(snapshotPath),snapshot=JSON.parse(bytes),actor=snapshot.characters[character];
assert.equal(actor.renderBind?.policy,'inverse INITIAL mesh.bindMatrix times inverse boneInverse BIND','A snapshot retaining initial render bind matrices is required');
const result={schema:1,character,kind:'native-hand-interface-curves',source:{snapshot:path.resolve(snapshotPath),
 snapshotSHA256:createHash('sha256').update(bytes).digest('hex'),renderBindPolicy:actor.renderBind.policy},sides:[]};
for(const [side,part,boneIndex]of [[0,'handNegative',5],[1,'handPositive',8]]){
 const hand=actor.parts[part],boundary=geometricBoundary(hand.position,hand.index),adjacent=new Map();
 assert.equal(boundary.vertices.length,22,'Exact native hand opening has 22 geometric vertices');
 assert.equal(boundary.edges.length,22);
 for(const [a,b]of boundary.edges){
  if(!adjacent.has(a))adjacent.set(a,[]);if(!adjacent.has(b))adjacent.set(b,[]);
  adjacent.get(a).push(b);adjacent.get(b).push(a);
 }
 for(const neighbors of adjacent.values())assert.equal(neighbors.length,2,'Hand opening must be a simple closed contour');
 const ordered=[],first=Math.min(...boundary.vertices);let previous=null,current=first;
 while(!ordered.includes(current)){
  ordered.push(current);const following=adjacent.get(current).find(value=>value!==previous);previous=current;current=following;
 }
 assert.equal(current,first);assert.equal(ordered.length,22,'Exactly one hand boundary is required');
 const original22=ordered.map(index=>hand.position.slice(index*3,index*3+3));
 let maximumCorrectiveBoundaryDelta=0;
 for(const target of hand.morphPosition)for(const id of ordered)for(let axis=0;axis<3;axis++)maximumCorrectiveBoundaryDelta=Math.max(maximumCorrectiveBoundaryDelta,Math.abs(target[id*3+axis]-hand.position[id*3+axis]));
 assert.equal(maximumCorrectiveBoundaryDelta,0,'Grip must preserve the actual native hand opening exactly');
 const initialInverse=new THREE.Matrix4().fromArray(actor.renderBind.meshBindMatrix).invert(),boneInverse=new THREE.Matrix4().fromArray(actor.renderBind.boneInverses[boneIndex]);
 const sourceMatrix=initialInverse.multiply(boneInverse.invert()).toArray();
 assert.deepEqual(hand.displayMatrix,sourceMatrix,'Curve authoring must use initial bind space, not the current posed inverse');
 const samePolylineWith44Points=original22.flatMap((point,index)=>[point,point.map((value,axis)=>(value+original22[(index+1)%22][axis])/2)]);
 result.sides.push({side,part,boneIndex,frame:'native hand mesh local; initial source bind wrist local',
  handGeometrySHA256:hand.baseGeometrySHA256,handLocalToSourceBodyBind:sourceMatrix,originalRuntimeVertexIds:ordered,
  original22,samePolylineWith44Points,maximumCorrectiveBoundaryDelta});
}
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({output,character,source:result.source,sides:result.sides.map(side=>({side:side.side,vertices:side.original22.length,
 subdividedPoints:side.samePolylineWith44Points.length,correctiveBoundaryDelta:side.maximumCorrectiveBoundaryDelta,handGeometrySHA256:side.handGeometrySHA256}))}));
