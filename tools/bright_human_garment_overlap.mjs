// Separate cloth/cloth diagnostic on the actual authored rig. No art verdict,
// authoring mutation, body mask, renderer or production write.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero} from '../game3d/src/player.js';
import {Surface,triangleCrossing,poseCases,physical,loadSource,partGeometry} from './bright_fit_checks.mjs';
const args=process.argv.slice(2),option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const character=option('--character')||'marc',output=option('--report'),input=option('--input'),headPatch=option('--head-patch');
if(!output)throw Error('Usage: node tools/bright_human_garment_overlap.mjs --character=marc --report=NEW-REPORT.json [--input=FULL-RAW-OR-PACK.json --head-patch=PAIRED-HEAD.json]');
assert(!fs.existsSync(output),'Diagnostic report must use a new path');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const fullBytes=fs.readFileSync(new URL('../game3d/src/data/human-sport.json',import.meta.url));
const headBytes=fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url));
const hero=createHero(character),wardrobe=hero.userData.wardrobe;
assert(wardrobe.authoredSource,'Actual FULL runtime required');
const installed=JSON.parse(fullBytes),installedActor=installed.characters[character];
assert.deepEqual(wardrobe.authoredSource,installedActor.source,'Constructed rig must match the recorded installed template');
const parts=Object.fromEntries(wardrobe.parts.map(mesh=>[mesh.name.replace('Native ',''),mesh]));
const candidate=input?loadSource(input,character):null;
let pairedHead=null;
if(candidate){
 assert.equal(candidate.rigMode,'authored','Offline garment input must use the actual FULL render rig');
 assert.deepEqual(candidate.bones,installed.bones);assert.deepEqual(candidate.bindArms,installedActor.bindArms);
 for(const name of ['top','bottom'])parts[name].geometry=partGeometry(candidate.parts[name]);
 if(headPatch){
  const bytes=fs.readFileSync(headPatch),patch=JSON.parse(bytes),source=patch.sources?.[character]||patch.source;
  assert.equal(source.blendSHA256,candidate.source.blend.blendSHA256,'Garments and the supplied head witness must own the same saved source');
  pairedHead={file:path.resolve(headPatch),sha256:sha(bytes),source,scope:'paired source provenance; head geometry is not used by this cloth/cloth diagnostic'};
 }
}
const surface=(name,bind=false)=>{
 const mesh=parts[name],attribute=mesh.geometry.attributes.position;
 if(!bind)mesh.skeleton.update();
 const points=Array.from({length:attribute.count},(_,id)=>bind?new THREE.Vector3().fromBufferAttribute(attribute,id):mesh.getVertexPosition(id,new THREE.Vector3()).applyMatrix4(mesh.matrixWorld));
 return new Surface(name,points,Array.from(mesh.geometry.index.array));
};
const bind={top:surface('top',true),bottom:surface('bottom',true)};
const topIDs=new Map(bind.top.points.map((point,id)=>[point,id]));
const hemIDs=[...new Set(bind.top.boundary.filter(([a,b])=>a.y<.42&&b.y<.42).flat().map(point=>topIDs.get(point)))];
assert(hemIDs.length>0,'Actual top hem required');
const bottomIDs=new Map(bind.bottom.points.map((point,id)=>[point,id]));
const waistIDs=[...new Set(bind.bottom.boundary.filter(([a,b])=>a.y>.20&&b.y>.20).flat().map(point=>bottomIDs.get(point)))];
assert(waistIDs.length>0,'Actual trouser waist required');
const bounds=points=>{const box=new THREE.Box3().setFromPoints(points);return[box.min.toArray(),box.max.toArray()];};
const report={schema:1,status:'MEASURED_NOT_ARTISTIC_VERDICT',kind:'actual-top-versus-bottom-triangle-diagnostic',character,
 source:candidate?.source||wardrobe.authoredSource,fullSHA256:sha(fullBytes),headSHA256:sha(headBytes),pairedHead,
 toolSHA256:sha(fs.readFileSync(new URL(import.meta.url))),
 runtimeSourceSHA256:Object.fromEntries(['player.js','native-wardrobe.js','character-articulation.js'].map(name=>[name,sha(fs.readFileSync(new URL('../game3d/src/'+name,import.meta.url)))])),
 consumer:candidate?'offline exact exported garments on actual FULL createHero/poseHero rig; candidate not installed':'actual installed FULL geometry',
 constructorTemplate:wardrobe.authoredSource,
 method:['exact real triangle crossings without invented caps','same poseHero and recorded trouser fixtures as the skin-fit diagnostic','source hem/waist IDs retained through actual skinning'],
 limitations:['triangle-pair counts include separate front/back rim faces; they are not unique holes or visible pixel counts','cloth thickness and intentional tuck/contact are not evaluated','this report does not test skin fit and sets no automatic aesthetic threshold'],
 bind:{topHemVertices:hemIDs.length,bottomWaistVertices:waistIDs.length,topHemBounds:bounds(hemIDs.map(id=>bind.top.points[id])),bottomWaistBounds:bounds(waistIDs.map(id=>bind.bottom.points[id]))},poses:[]};
function measure(name,current){
 const records=[];let count=0,localWaistCount=0,longest=0;
 for(const topFace of current.top.faces)for(const bottomFace of current.bottom.overlaps(topFace.box)){
  const crossing=triangleCrossing(topFace,bottomFace);if(!crossing)continue;count++;longest=Math.max(longest,crossing.length);
  const local=bind.top.faceByID.get(topFace.id).center.y<.36&&bind.bottom.faceByID.get(bottomFace.id).center.y>.20;
  if(local)localWaistCount++;
  records.push({topFace:topFace.id,bottomFace:bottomFace.id,localSourceWaist:local,...crossing});
 }
 records.sort((a,b)=>b.length-a.length);
 const gaps=hemIDs.map(id=>{const point=current.top.points[id],near=current.bottom.nearest(point);return {topVertex:id,distance:near.distance,signedAlongBottomNormal:near.signed,bottomFace:near.face.id,point:point.toArray(),nearest:near.point.toArray()};}).sort((a,b)=>a.distance-b.distance);
 report.poses.push({name,triangleCrossingPairs:count,localSourceWaistPairs:localWaistCount,longestCrossing:longest,
  minimumHemToBottomDistance:gaps[0].distance,hemSamplesBehindNearestBottomNormal:gaps.filter(value=>value.signedAlongBottomNormal<0).length,
  nearestHemSamples:gaps.slice(0,12),longestCrossings:records.slice(0,40)});
}
measure('bind',bind);
for(const pose of poseCases({full:false})){
 if(pose.openFrom){poseHero(hero,1,'fly',0,{phase:'apex',com:new THREE.Vector3(2,3,0),flightT:.5,duration:2.3,figure:{type:pose.openFrom,phase:'active',age:.45,fold:.8,pitch:.5,twist:.9}});pose.context.openingPose=structuredClone(hero.userData.motionState);pose.context.figure.openingPose=pose.context.openingPose;}
 poseHero(hero,pose.time,pose.state,0,pose.context);hero.updateMatrixWorld(true);const before=JSON.stringify(physical(hero));
 wardrobe.refresh(hero.userData.motionState);hero.updateMatrixWorld(true);assert.equal(JSON.stringify(physical(hero)),before,'Diagnostic refresh must not change the physical proxy');
 measure(pose.name,{top:surface('top'),bottom:surface('bottom')});
}
for(const filename of ['native-waist-transport.json','native-trouser-panels.json']){
 const fixture=JSON.parse(fs.readFileSync(new URL('../game3d/test/fixtures/'+filename,import.meta.url),'utf8'));
 for(const frame of fixture.frames){
  if(frame.character&&frame.character!==character)continue;
  hero.rotation.set(0,frame.rootYaw,frame.rootRotation);hero.position.fromArray(frame.root);
  poseHero(hero,frame.t,'fly',0,{phase:'apex',com:frame.com,figurePose:frame.pose,figure:{type:frame.type,phase:'active',age:0,pitch:frame.pose.pitch,twist:frame.pose.twist}});hero.updateMatrixWorld(true);
  const before=JSON.stringify(physical(hero));wardrobe.refresh(frame.pose);hero.updateMatrixWorld(true);assert.equal(JSON.stringify(physical(hero)),before);
  measure(filename+':'+frame.frame,{top:surface('top'),bottom:surface('bottom')});
 }
}
const ordinary=JSON.parse(fs.readFileSync(new URL('../game3d/test/fixtures/ordinary-sleeve-pierce.json',import.meta.url),'utf8'));
if(ordinary.character===character){
 const apply=(object,value)=>{object.position.fromArray(value.position);object.quaternion.fromArray(value.quaternion);object.scale.fromArray(value.scale);};
 apply(hero,ordinary.root);for(const [name,value]of Object.entries(ordinary.joints))apply(hero.getObjectByName(name),value);
 hero.updateMatrixWorld(true);const before=JSON.stringify(physical(hero));wardrobe.refresh(ordinary.renderPose);hero.updateMatrixWorld(true);assert.equal(JSON.stringify(physical(hero)),before);
 measure('ordinary-sleeve-pierce:exact-recorded-joints',{top:surface('top'),bottom:surface('bottom')});
}
report.summary={poses:report.poses.length,triangleCrossingPairs:report.poses.reduce((sum,pose)=>sum+pose.triangleCrossingPairs,0),localSourceWaistPairs:report.poses.reduce((sum,pose)=>sum+pose.localSourceWaistPairs,0),longestCrossing:Math.max(...report.poses.map(pose=>pose.longestCrossing))};
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({report:output,status:report.status,...report.summary,bind:report.poses[0]}));
