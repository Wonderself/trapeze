// Verify full native source consumption and the unchanged physical proxy.
import fs from 'node:fs';
import {readNativeWardrobeBind} from './legacy_wardrobe_source.mjs';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {validateRenderPalette,validateInitialRenderBind} from './bright_human_render_contract.mjs';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../game3d/src/player.js';
import {geometricBoundary,geometricTopology,assertCompleteNativeBody} from './bright_human_geometry_metrics.mjs';
const args=process.argv.slice(2),[fullPath,headPath]=args,option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const reportPath=option('--report');
if(!fullPath||!headPath)throw Error('Usage: node tools/bright_human_full_verify.mjs HUMAN-SPORT.json HEAD-SCULPT.json [--report=REPORT.json]');
const full=JSON.parse(fs.readFileSync(fullPath,'utf8')),sculpt=JSON.parse(fs.readFileSync(headPath,'utf8'));
assert.equal(full.schema,1);assert.equal(full.kind,'authored-full-human-geometry');
assert([1,2].includes(sculpt.schema));if(sculpt.schema===2)assert.equal(sculpt.morphDeltaEncoding,'common-addend-plus-residual-one-f32-v1');
assert.equal(full.normalPolicy,'skin-seam-neighbor-cells-2e-6-v2','Full asset must use the current source/runtime normal coupling policy');
if(args.includes('--require-casting')){
 assert.deepEqual(Object.keys(full.characters).sort(),['claire','marc'],'Two full authored actors required');
 for(const character of ['marc','claire']){
  assert(sculpt.characters?.[character]?.head?.positionDelta?.length>0,'Authored face volumes required for '+character);
  assert.equal(sculpt.characters[character].head.morphNormalPolicy,'basis-transport','Final casting requires source-derived Basis transport for every head morph');
  assert.equal(full.characters[character].wristInterface?.kind,'exact-native-hand-interface','Authored wrist interface witness required for '+character);
  for(const part of ['top','chest','bottom'])assert(full.characters[character][part]?.index?.length>0,'Authored full '+part+' required for '+character);
 }
}
const sourceFilesValidated=[];
if(args.includes('--require-source-files')){
 const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),manifest=JSON.parse(fs.readFileSync(path.join(root,'art/characters/sculpt/manifest.json'),'utf8'));
 for(const character of ['marc','claire']){
  const relative='art/characters/sculpt/'+character+'/source.blend',headSource=sculpt.sources?.[character]||sculpt.source;
  assert.equal(full.characters[character]?.source?.blend,relative,'Current full source must use the portable canonical repository path');
  assert.equal(headSource?.blend,relative,'Current head source must use the same portable canonical repository path');
  const file=path.join(root,'art/characters/sculpt',character,'source.blend'),actual=createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  assert.equal(full.characters[character]?.source?.blendSHA256,actual,'Committed full source must match '+character);
  assert.equal(manifest.files.find(entry=>entry.character===character)?.sha256,actual,'Full source manifest must match '+character);
  sourceFilesValidated.push({character,file:path.relative(root,file),sha256:actual});
 }
}
const installed=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sport.json',import.meta.url),'utf8'));
const installedHead=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url),'utf8'));
assert.deepEqual(installed,full,'Actual constructor must consume the exact full source pack');
assert.deepEqual(installedHead,sculpt,'Actual head must consume the exact paired source export and its provenance');
const conservedArgs=[fileURLToPath(new URL('./bright_human_verify.mjs',import.meta.url)),headPath,'--runtime'];
if(reportPath)conservedArgs.push('--report='+reportPath+'.conserved.json');
const conserved=spawnSync(process.execPath,conservedArgs,{encoding:'utf8',maxBuffer:2*1024*1024});
assert.equal(conserved.status,0,'Conserved source positions/normals/morphs/landmarks must actually be consumed: '+conserved.stdout+conserved.stderr);
const conservedReport=JSON.parse(conserved.stdout.trim().split('\n').at(-1));
const legacy=readNativeWardrobeBind();
for(const actor of Object.values(full.characters))validateRenderPalette(full.bones,actor,legacy.bones);
const requiredRenderRig=option('--require-render-rig');
if(requiredRenderRig!==undefined){assert(['19','21'].includes(requiredRenderRig),'Supported required render rig19/21');assert.equal(full.bones.length,Number(requiredRenderRig),'Final source gate requires the accepted render-palette version');for(const actor of Object.values(full.characters))assert.equal(actor.renderRigVersion||19,Number(requiredRenderRig));}
const report={schema:1,status:'PASS',consumer:'actual createHero full-native selection + conserved sculpt loader',sourceFilesValidated,
 conservedSourceVerification:{status:conservedReport.status,consumer:conservedReport.consumer,poseCases:conservedReport.poseCases,characters:conservedReport.characters},characters:{},poseCases:0};
const f32=value=>new Float32Array(value),asArray=value=>Array.from(value);
const geometryHash=geometry=>{
 const a=geometry.attributes;
 return createHash('sha256').update(JSON.stringify({position:asArray(a.position.array),normal:asArray(a.normal.array),uv:asArray(a.uv.array),index:asArray(geometry.index.array),
  skinIndex:a.skinIndex?asArray(a.skinIndex.array):null,skinWeight:a.skinWeight?asArray(a.skinWeight.array):null,
  morphPosition:(geometry.morphAttributes.position||[]).map(value=>asArray(value.array)),morphNormal:(geometry.morphAttributes.normal||[]).map(value=>asArray(value.array))})).digest('hex');
};
const pointSegmentDistance=(point,start,end)=>{
 const delta=end.clone().sub(start),length=delta.lengthSq();
 const t=length?Math.max(0,Math.min(1,point.clone().sub(start).dot(delta)/length)):0;
 return point.distanceTo(start.clone().addScaledVector(delta,t));
};
function verifyActualWristCurves(hero,chest,witness){
 assert.equal(witness.kind,'exact-native-hand-interface');assert.equal(witness.sides.length,2);
 const boundary=geometricBoundary(Array.from(chest.geometry.attributes.position.array),Array.from(chest.geometry.index.array));
 const reports=[];
 for(const side of witness.sides){
  const sign=side.side===0?-1:1,hand=hero.userData.skeleton.handMeshes[side.side];
  const sourceTransform=chest.bindMatrix.clone().invert().multiply(chest.skeleton.boneInverses[side.side===0?5:8].clone().invert());
  assert.equal(side.sourceBindPolicy,'inverse INITIAL mesh.bindMatrix times inverse boneInverse BIND');
  assert.deepEqual(side.handLocalToSourceBodyBind,sourceTransform.toArray(),'Saved wrist mapping must use the initial bind matrix, never the current posed bindMatrixInverse');
  const handBoundary=geometricBoundary(Array.from(hand.geometry.attributes.position.array),Array.from(hand.geometry.index.array));
  assert.equal(handBoundary.vertices.length,22,'Actual unchanged native hand has its real 22-point opening');
  const position=chest.geometry.attributes.position,edges=boundary.edges.filter(([a,b])=>position.getX(a)*sign>.45&&position.getX(b)*sign>.45);
  assert.equal(edges.length,44,'Actual source must contain 44 geometric cuff edges');
  const ids=[...new Set(edges.flat())];assert.equal(ids.length,44);
  const handEdges=handBoundary.edges.map(([a,b])=>[hand.getVertexPosition(a,new THREE.Vector3()).applyMatrix4(hand.matrixWorld),hand.getVertexPosition(b,new THREE.Vector3()).applyMatrix4(hand.matrixWorld)]);
  const vertexWorld=id=>chest.getVertexPosition(id,new THREE.Vector3()).applyMatrix4(chest.matrixWorld);
  const samples=[...ids.map(vertexWorld),...edges.map(([a,b])=>vertexWorld(a).add(vertexWorld(b)).multiplyScalar(.5))];
  let maximumGap=0;
  for(const sample of samples){
   const gap=Math.min(...handEdges.map(([a,b])=>pointSegmentDistance(sample,a,b)));maximumGap=Math.max(maximumGap,gap);
   assert(gap<2e-6,'Actual skinned wrist curve and every cuff edge midpoint must close the actual morphing hand within 2um');
  }
  for(const id of ids){
   const indices=chest.geometry.attributes.skinIndex,weights=chest.geometry.attributes.skinWeight;
   assert.equal(indices.getX(id),side.side===0?5:8);assert.equal(weights.getX(id),1,'Exact cuff border follows the actual hand helper');
   assert.equal(weights.getY(id)+weights.getZ(id)+weights.getW(id),0);
  }
  reports.push({side:side.side,boundaryVertices:44,edgeMidpoints:44,maximumGap,tolerance:2e-6,independentActualRigCheck:true});
 }
 return reports;
}
const previousFull=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__,previousSculpt=globalThis.__TRAPEZE_SCULPT_DISABLED__;
const releaseLegacy=installLegacyWardrobeForAuthoring();
try{
for(const [character,actor]of Object.entries(full.characters)){
 assert.equal(actor.source.blendSHA256,sculpt.source?.blendSHA256||sculpt.sources?.[character]?.blendSHA256,'One saved source owns head and body');
 assert.deepEqual(actor.bindArms,legacy.characters[character].bindArms,'Exact bind frames, not an approximate reconstruction');
 globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;globalThis.__TRAPEZE_SCULPT_DISABLED__=true;const before=createHero(character);
 globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=false;globalThis.__TRAPEZE_SCULPT_DISABLED__=false;const after=createHero(character);
 const renderBoneCount=validateRenderPalette(full.bones,actor,legacy.bones);
 assert.deepEqual(after.userData.wardrobe.bones,full.bones,'Actual constructor consumes the explicit source palette');
 for(const mesh of after.userData.wardrobe.parts){assert.equal(mesh.skeleton.bones.length,renderBoneCount);assert.equal(mesh.skeleton.boneInverses.length,renderBoneCount);}
 let initialRenderBindVerification=null;
 if(renderBoneCount===21){
  validateInitialRenderBind(actor.renderBind,21);
  const actual=after.userData.wardrobe.skeleton.boneInverses.map(matrix=>matrix.toArray()),old=before.userData.wardrobe.skeleton.boneInverses.map(matrix=>matrix.toArray());
  assert.deepEqual(actual.slice(0,19),old,'All original nineteen INITIAL inverse matrices remain exactly unchanged');
  assert.deepEqual(actual[19],actual[4]);assert.deepEqual(actual[20],actual[7]);
  assert.equal(JSON.stringify(actual),JSON.stringify(actor.renderBind.boneInverses),'Source INITIAL21 inverse witness must equal the actual constructor');
  assert.equal(JSON.stringify(after.userData.wardrobe.parts[0].bindMatrix.toArray()),JSON.stringify(actor.renderBind.meshBindMatrix),'Initial source body bind matrix unchanged');
  assert.equal(actor.forearmStationWitness?.kind,'authored-forearm-four-roll-stations');
  for(const bone of [19,20])assert(actor.chest.skinIndex.some((value,index)=>value===bone&&actor.chest.skinWeight[index]>0),'New source proximal station is truly weighted');
  initialRenderBindVerification={renderBoneCount:21,preservedPrefix:19,duplicatedInverses:[[19,4],[20,7]],sourceAndActualInitialMatricesExact:true};
 }
 const baselineHead=before.userData.face.geometry,actualHead=after.userData.face.geometry,headPatch=sculpt.characters?.[character]?.head;
 let exactHeadNormalVerification=null;
 if(headPatch?.morphNormalPolicy==='basis-transport'){
  const normalArgs=[fileURLToPath(new URL('./bright_human_head_normal_checks.mjs',import.meta.url)),'--character='+character];
  if(reportPath)normalArgs.push('--report='+reportPath+'.'+character+'-head-normals.json');
  const proof=spawnSync(process.execPath,normalArgs,{encoding:'utf8',maxBuffer:1024*1024});
  assert.equal(proof.status,0,'Actual stationary one-rings and cervical morph normals must remain exactly Basis: '+proof.stdout+proof.stderr);
  exactHeadNormalVerification=JSON.parse(proof.stdout.trim().split('\n').at(-1));
 }
 assert.equal(geometryHash(baselineHead),actor.headBaselineSHA256,'Unsculpted factory must exactly match the saved source head baseline, including all four morphs');
 assert.equal(baselineHead.attributes.position.count,actor.headReference.vertexCount);
 assert.equal(actualHead.morphAttributes.position.length,4);assert.equal(actualHead.morphAttributes.normal.length,4);
 assert.equal(actualHead.morphTargetsRelative,actor.headReference.morphTargetsRelative);
 for(const attribute of [actualHead.attributes.position,actualHead.attributes.normal,...actualHead.morphAttributes.position,...actualHead.morphAttributes.normal])assert(attribute.array.every(Number.isFinite));
 assert.deepEqual(baselineHead.userData.landmarks,actor.headReference.landmarks);
 assert.deepEqual(actor.headReference.neckProfile,{cut:-.235,tailorNeck:false},'Explicit native cervical profile is mandatory');
 assert.deepEqual(baselineHead.userData.neckProfile,actor.headReference.neckProfile);
 const {sha256:witnessSHA256,...witness}=actor.headReference.factoryWitness||{};
 assert.equal(witness.kind,'assembled-head-factory-witness','The saved source must retain its head factory witness');
 assert.equal(createHash('sha256').update(JSON.stringify(witness)).digest('hex'),witnessSHA256,'Saved factory witness integrity');
 assert.equal(witness.geometrySHA256,geometryHash(baselineHead),'Factory witness must describe the actual unsculpted geometry and all four morphs');
 assert.deepEqual(witness.neckProfile,baselineHead.userData.neckProfile);
 for(const file of ['game3d/src/face-geometry.js','game3d/src/data/human-heads.json','art/characters/casting-master.json'])assert(/^[a-f0-9]{64}$/.test(witness.sourceFiles?.[file]||''),'Factory source hash missing: '+file);
 assert.equal(Math.min(...Array.from(baselineHead.attributes.position.array).filter((_,index)=>index%3===1)),actor.headReference.minimumY);
 if(headPatch)assert.equal(headPatch.baseGeometrySHA256,actor.headBaselineSHA256,'Conserved head delta must target this exact native baseline');
 else assert.equal(geometryHash(actualHead),actor.headBaselineSHA256,'No-op head source still requires actual complete head and morph consumption');
 assert.equal(after.userData.wardrobe.authoredSource.blendSHA256,actor.source.blendSHA256);
 if(actor.footwear==='barefoot'){
  assert.equal(after.userData.skeleton.shoeMeshes.length,0,'Barefoot source must actually omit shoe render meshes');
  assert(before.userData.skeleton.shoeMeshes.length>0,'The physical reference still exercises its historical shoe-render construction');
 }
 const parts=Object.fromEntries(after.userData.wardrobe.parts.map(mesh=>[mesh.name.replace('Native ',''),mesh])),partReport={};
 const head=after.userData.face.geometry,transform=new THREE.Matrix4().makeTranslation(0,1.23,0).scale(new THREE.Vector3(.62,.62,.62)),normalTransform=new THREE.Matrix3().getNormalMatrix(transform),headEntries=[],headBox=new THREE.Box3();
 for(let vertex=0;vertex<head.attributes.position.count;vertex++){
  const point=new THREE.Vector3().fromBufferAttribute(head.attributes.position,vertex).applyMatrix4(transform);if(point.y>1.13)continue;
  const normal=new THREE.Vector3().fromBufferAttribute(head.attributes.normal,vertex).applyMatrix3(normalTransform).normalize();
  headEntries.push({point,normal});headBox.expandByPoint(point);
 }
 headBox.expandByScalar(2e-6);
 for(const part of ['top','bottom','chest']){
  const source=actor[part],mesh=parts[part],g=mesh.geometry,count=g.attributes.position.count;
  assert.equal(g.userData.authoredHuman.sourceSHA256,actor.source.blendSHA256);
  assert.deepEqual(g.attributes.position.array,f32(source.positions),part+' complete positions consumed');
  assert.deepEqual(g.attributes.uv.array,f32(source.uv),part+' per-corner UV consumed');
  assert.deepEqual(asArray(g.index.array),source.index,part+' source triangle order consumed');
  assert(source.skinIndex.every(value=>Number.isInteger(value)&&value>=0&&value<renderBoneCount),'Source indices fit declared palette');
  assert.deepEqual(asArray(g.attributes.skinIndex.array),source.skinIndex,part+' skinning palette consumed');
  const weights=f32(source.skinWeight);
  for(let vertex=0;vertex<count;vertex++){
   const influence=Array.from(weights.slice(vertex*4,vertex*4+4));assert(influence.every(value=>value>=0));
   assert(Math.abs(influence.reduce((a,b)=>a+b,0)-1)<1e-6,'Authored Float32 weights remain normalized');
  }
  assert.deepEqual(g.attributes.skinWeight.array,weights,part+' authoritative source Float32 weights consumed exactly');
  let matches=0,maxNormalError=0;
  for(let vertex=0;vertex<count;vertex++){
   const p=new THREE.Vector3().fromBufferAttribute(g.attributes.position,vertex),match=part==='chest'&&headBox.containsPoint(p)?headEntries.find(entry=>entry.point.distanceTo(p)<2e-6):null;
   if(match){const error=match.normal.distanceTo(new THREE.Vector3().fromBufferAttribute(g.attributes.normal,vertex));assert(error<2e-7);maxNormalError=Math.max(maxNormalError,error);matches++;}
   else for(let axis=0;axis<3;axis++)assert.equal(g.attributes.normal.array[vertex*3+axis],Math.fround(source.normal[vertex*3+axis]),part+' absolute uncoupled source normal');
  }
  assert.equal(matches,source.finalHeadNormalCoupling.matchedVertices);
  partReport[part]={vertices:count,triangles:g.index.count/3,headNormalMatches:matches,maximumCoupledNormalError:maxNormalError,finiteSkinnedVertices:true,boundsContainAllPoses:true};
  if(part==='chest'){
   const topology=geometricTopology(Array.from(g.attributes.position.array),Array.from(g.index.array));assertCompleteNativeBody(topology);
   partReport[part].topology=topology;
   const actualHeadBoundary=geometricBoundary(Array.from(head.attributes.position.array),Array.from(head.index.array)),mapping=new Map();let maximumDistance=0;
   for(const vertex of actualHeadBoundary.vertices){
    const hp=new THREE.Vector3().fromBufferAttribute(head.attributes.position,vertex).applyMatrix4(transform);let closest=-1,distance=Infinity;
    for(let bodyVertex=0;bodyVertex<count;bodyVertex++){
     const d=hp.distanceToSquared(new THREE.Vector3().fromBufferAttribute(g.attributes.position,bodyVertex));if(d<distance){closest=bodyVertex;distance=d;}
    }
    assert(distance<4e-12,'Actual full body must close each actual head-boundary point');mapping.set(vertex,closest);maximumDistance=Math.max(maximumDistance,Math.sqrt(distance));
   }
   const bodyPoint=vertex=>Array.from(g.attributes.position.array.slice(vertex*3,vertex*3+3)).join(','),edge=(a,b)=>[a,b].sort().join('|'),bodyEdges=new Set(),requiredEdges=new Set();
   for(let offset=0;offset<g.index.count;offset+=3){const tri=Array.from(g.index.array.slice(offset,offset+3));for(let side=0;side<3;side++)bodyEdges.add(edge(bodyPoint(tri[side]),bodyPoint(tri[(side+1)%3])));}
   for(const [a,b]of actualHeadBoundary.edges)requiredEdges.add(edge(bodyPoint(mapping.get(a)),bodyPoint(mapping.get(b))));
   assert(mapping.size>0&&requiredEdges.size>0,'Real head boundary closure is mandatory, independently of normal counts');
   for(const value of requiredEdges)assert(bodyEdges.has(value),'Actual full body must contain each closing head-boundary edge');
   partReport[part].headSeam={matchedBoundaryVertices:mapping.size,geometricBoundaryEdges:requiredEdges.size,maximumDistance,independentCheck:true};
  }
 }
 const wristPoseReports=[];
 for(const [state,type]of [['idle',null],...['tuck','layout','twist','pike','star','corkscrew'].map(type=>['fly',type]),['swing',null]]){
  const context=state==='fly'?{phase:'apex',com:new THREE.Vector3(2,3,0),flightT:.5,duration:2.3,figure:{type,phase:'active',age:.4,fold:.8,pitch:.5,twist:.9}}:{phase:state==='idle'?'idle':'catch',catchAge:.35};
  for(const hero of [before,after])poseHero(hero,1,state,0,context);
  const a=before.userData.skeleton,b=after.userData.skeleton;
  assert.deepEqual(b.matrixNodes.map(node=>node.matrixWorld.toArray()),a.matrixNodes.map(node=>node.matrixWorld.toArray()),'All physical transform nodes remain exact');
  assert.deepEqual(getCOM(after).toArray(),getCOM(before).toArray());assert.equal(getInertia(after),getInertia(before));
  for(const axis of [new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1)])assert.equal(getInertiaAboutAxis(after,axis),getInertiaAboutAxis(before,axis));
  assert.deepEqual(b.wrists.map(node=>node.getWorldPosition(new THREE.Vector3()).toArray()),a.wrists.map(node=>node.getWorldPosition(new THREE.Vector3()).toArray()));
  if(actor.wristInterface)wristPoseReports.push({state,type,sides:verifyActualWristCurves(after,parts.chest,actor.wristInterface)});
  for(const [part,mesh]of Object.entries(parts)){
   const box=mesh.boundingBox.clone().expandByScalar(1e-6);
   for(let vertex=0;vertex<mesh.geometry.attributes.position.count;vertex++){
    const point=mesh.getVertexPosition(vertex,new THREE.Vector3());assert(point.toArray().every(Number.isFinite));assert(box.containsPoint(point),part+' conservative bone bounds contain the new source');
   }
  }
  report.poseCases++;
 }
 report.characters[character]={source:actor.source,footwear:actor.footwear||'legacy',headBaselineSHA256:actor.headBaselineSHA256,
  actualHeadVerified:true,headVertexCount:actualHead.attributes.position.count,absoluteHeadMorphs:4,
  headFactoryWitnessSHA256:witnessSHA256,neckProfile:actor.headReference.neckProfile,
  exactHeadNormalVerification,renderRigVersion:actor.renderRigVersion||19,initialRenderBindVerification,
  wristInterfacePoses:wristPoseReports,
  parts:partReport,physicalProxy:'exact matrices, COM, inertia about three axes and palms in all eight poses'};
}
}finally{
 releaseLegacy();
 if(previousFull===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previousFull;
 if(previousSculpt===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previousSculpt;
}
if(reportPath){fs.mkdirSync(path.dirname(path.resolve(reportPath)),{recursive:true});fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify(report));
