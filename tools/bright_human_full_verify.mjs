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
import * as faceFactory from '../game3d/src/face-geometry.js';
import {replayQualifiedCharacterSource} from './replay_qualified_character_source.mjs';
const args=process.argv.slice(2),[fullPath,headPath]=args,option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const reportPath=option('--report');
if(!fullPath||!headPath)throw Error('Usage: node tools/bright_human_full_verify.mjs HUMAN-SPORT.json HEAD-SCULPT.json [--report=REPORT.json]');
const full=JSON.parse(fs.readFileSync(fullPath,'utf8')),sculpt=JSON.parse(fs.readFileSync(headPath,'utf8'));
assert.equal(full.schema,1);assert.equal(full.kind,'authored-full-human-geometry');
assert([1,2].includes(sculpt.schema));if(sculpt.schema===2)assert.equal(sculpt.morphDeltaEncoding,'common-addend-plus-residual-one-f32-v1');
assert.equal(full.normalPolicy,'skin-seam-neighbor-cells-2e-6-v2','Full asset must use the current source/runtime normal coupling policy');
const profileURL=new URL('../game3d/src/data/active-head-profile.json',import.meta.url),profile=fs.existsSync(profileURL)?JSON.parse(fs.readFileSync(profileURL,'utf8')):null;
const activeOriginal=profile?.kind==='authored-cartoon-head-v1',prototypeActive=args.includes('--prototype-active-head');
if(activeOriginal&&!prototypeActive&&!option('--active-head-proof')){
 replayQualifiedCharacterSource(args);
 process.exit(0);
}
if(profile)assert(['authored-cartoon-head-v1','legacy-native-head-v1'].includes(profile.kind),'Explicit supported active-head profile required');
assert(!prototypeActive||activeOriginal,'Prototype flag requires explicit authored head mode');
const originalURL=new URL('../game3d/src/data/original-cartoon-head.json',import.meta.url),original=activeOriginal?JSON.parse(fs.readFileSync(originalURL,'utf8')):null;
if(activeOriginal){assert.equal(profile.schema,1);assert.equal(profile.geometryMode,'authored-final');assert.equal(profile.geometryAsset,'original-cartoon-head.json');assert(['original-cartoon-head-v1','original-cartoon-head-v2'].includes(original.schema),'Supported original-head wire schema');if(original.schema==='original-cartoon-head-v2')assert.equal(original.geometryEncoding,'sparse-absolute-float32-v1');assert.deepEqual([...profile.actors].sort(),['claire','marc']);if(!prototypeActive){assert.equal(profile.sourceStatus,'SAVED_EDITABLE_MASTER');assert.equal(profile.diagnosticOnly,false);assert.equal(original.sourceStatus,'SAVED_EDITABLE_MASTER');}}
if(args.includes('--require-casting')){
 assert.deepEqual(Object.keys(full.characters).sort(),['claire','marc'],'Two full authored actors required');
 for(const character of ['marc','claire']){
  if(activeOriginal)assert(original.actors?.[character]?.face&&original.actors?.[character]?.hair,'Explicit original face/hair required');else{assert(sculpt.characters?.[character]?.head?.positionDelta?.length>0,'Authored face volumes required for '+character);assert.equal(sculpt.characters[character].head.morphNormalPolicy,'basis-transport','Final casting requires source-derived Basis transport for every head morph');}
  assert.equal(full.characters[character].wristInterface?.kind,'exact-native-hand-interface','Authored wrist interface witness required for '+character);
  for(const part of ['top','chest','bottom'])assert(full.characters[character][part]?.index?.length>0,'Authored full '+part+' required for '+character);
 }
}
const sourceFilesValidated=[];
if(args.includes('--require-source-files')){
 const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),manifest=JSON.parse(fs.readFileSync(option('--source-manifest')||path.join(root,'art/characters/sculpt/manifest.json'),'utf8'));
 for(const character of ['marc','claire']){
  const relative=activeOriginal?original.sources?.[character]?.blend:'art/characters/sculpt/'+character+'/source.blend',headSource=sculpt.sources?.[character]||sculpt.source;assert(typeof relative==='string'&&!path.isAbsolute(relative)&&relative.startsWith('art/')&&!relative.split('/').includes('..'),'Portable authoritative art source path');if(activeOriginal)assert.equal(manifest.files.find(entry=>entry.character===character)?.file,relative,'Active manifest must name the actual shared original/body master');
  assert.equal(full.characters[character]?.source?.blend,relative,'Current full source must use the portable canonical repository path');
  assert.equal(headSource?.blend,relative,'Current head source must use the same portable canonical repository path');
  const file=path.join(root,relative),actual=createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  assert.equal(full.characters[character]?.source?.blendSHA256,actual,'Committed full source must match '+character);
  assert.equal(manifest.files.find(entry=>entry.character===character)?.sha256,actual,'Full source manifest must match '+character);if(activeOriginal&&!prototypeActive){assert.equal(original.sources?.[character]?.blend,relative,'Active original uses the canonical current master');assert.equal(original.sources[character].blendSHA256,actual,'Active original and FULL use one actual current master');}
  sourceFilesValidated.push({character,file:path.relative(root,file),sha256:actual});
 }
}
const installed=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sport.json',import.meta.url),'utf8'));
const installedHead=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url),'utf8'));
assert.deepEqual(installed,full,'Actual constructor must consume the exact full source pack');
assert.deepEqual(installedHead,sculpt,activeOriginal?'Installed legacy reference pack is explicit, not claimed as active original geometry':'Actual head must consume the exact paired source export and its provenance');
let conservedReport,activeHeadProof=null,activeHeadProofFile=null;
if(activeOriginal){
 activeHeadProofFile=option('--active-head-proof');assert(activeHeadProofFile,'An independent actual-source active-head proof is mandatory');activeHeadProof=JSON.parse(fs.readFileSync(activeHeadProofFile,'utf8'));
 assert.equal(activeHeadProof.kind,'actual-authored-cartoon-head-consumption');assert.equal(activeHeadProof.status,prototypeActive?'DIAGNOSTIC':'PASS','Diagnostic prototype can never qualify a final source');assert.equal(activeHeadProof.packSHA256,createHash('sha256').update(fs.readFileSync(originalURL)).digest('hex'),'Active proof must match the actual installed original pack');if(!prototypeActive){assert.equal(activeHeadProof.sourceVerification?.status,'PASS');assert.equal(activeHeadProof.sourceVerification.freshBlenderExportCount,2);assert.equal(activeHeadProof.sourceVerification.savedMasterHashesChecked,true);assert.equal(activeHeadProof.sourceVerification.pairedFullAndHistoricalReferenceChecked,true);}
 for(const character of ['marc','claire']){const proof=activeHeadProof.characters?.[character];assert(proof?.parts?.face?.exactSourceAttributes&&proof?.parts?.hair?.exactSourceAttributes,'Both actual original parts must be source-proved');if(!prototypeActive){assert.equal(proof.source?.blendSHA256,full.characters[character].source.blendSHA256,'Active head proof and FULL must share the current saved master');assert.equal(original.sources[character].blendSHA256,proof.source.blendSHA256);}assert(proof.stationaryNormals.length===4&&proof.stationaryNormals.every(p=>p.stationaryNormalJumps===0&&p.cervicalNormalJumps===0));assert(proof.headSeam.matchedBoundaryVertices>0&&proof.headSeam.geometricBoundaryEdges>0);assert(proof.headSeam.maximumDistance<2e-6&&proof.headSeam.maximumNormalError<2e-7,'Unchanged strict active cervical seam tolerances');}
 const historicalArgs=[fileURLToPath(new URL('./verify_historical_head_reference.mjs',import.meta.url)),headPath];if(reportPath)historicalArgs.push('--report='+reportPath+'.historical-head.json');const historical=spawnSync(process.execPath,historicalArgs,{encoding:'utf8',maxBuffer:2*1024*1024});assert.equal(historical.status,0,'Independent historical constructors/sculpt source proof: '+historical.stdout+historical.stderr);conservedReport=JSON.parse(historical.stdout.trim().split('\n').at(-1));assert.equal(conservedReport.status,'PASS_HISTORICAL_REFERENCE_NOT_ACTIVE');
}else{
 const conservedArgs=[fileURLToPath(new URL('./bright_human_verify.mjs',import.meta.url)),headPath,'--runtime'];if(reportPath)conservedArgs.push('--report='+reportPath+'.conserved.json');const conserved=spawnSync(process.execPath,conservedArgs,{encoding:'utf8',maxBuffer:2*1024*1024});assert.equal(conserved.status,0,'Conserved source positions/normals/morphs/landmarks must actually be consumed: '+conserved.stdout+conserved.stderr);conservedReport=JSON.parse(conserved.stdout.trim().split('\n').at(-1));
}
const freshFullDependencies=[];
if(activeOriginal&&!prototypeActive){
 assert(args.includes('--require-source-files')&&args.includes('--require-casting')&&option('--require-render-rig')==='21','Strict original FULL qualification requires explicit source/casting/21 flags');
 const entries=args.filter(v=>v.startsWith('--fresh-full-pair=')).map(v=>v.slice('--fresh-full-pair='.length)),seen=new Set();assert.equal(entries.length,2,'Two actual same-source fresh FULL pair receipts required');
 const fileSHA=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 for(const entry of entries){const split=entry.indexOf('='),character=entry.slice(0,split),file=entry.slice(split+1);assert(split>0&&['marc','claire'].includes(character)&&!seen.has(character));seen.add(character);const pair=JSON.parse(fs.readFileSync(file,'utf8')),dir=path.dirname(path.resolve(file));assert.equal(pair.kind,'same-source-full-human-export-pair');assert.equal(pair.sourceUnchanged,true);assert.equal(pair.sourceSHA256,full.characters[character].source.blendSHA256);const fullFile=path.join(dir,'human-sport.json'),headFile=path.join(dir,'head-sculpt.json'),rawFile=path.join(dir,'raw-full.json');assert.equal(fileSHA(fullFile),pair.outputs['human-sport.json'].sha256);assert.equal(fileSHA(headFile),pair.outputs['head-sculpt.json'].sha256);const oneFull=JSON.parse(fs.readFileSync(fullFile,'utf8')),oneHead=JSON.parse(fs.readFileSync(headFile,'utf8')),raw=JSON.parse(fs.readFileSync(rawFile,'utf8'));assert.deepEqual(oneFull.characters[character],full.characters[character],'Merged FULL is the exact fresh individual actor');assert.deepEqual(oneHead.characters[character],sculpt.characters[character],'Historical reference is the exact fresh individual export');assert.equal(raw.source.blendSHA256,pair.sourceSHA256);assert.equal(raw.kind,'bright-human-full-blender-export');assert.deepEqual(raw.renderBind,full.characters[character].renderBind);assert.deepEqual(raw.bones,full.bones);for(const part of ['chest','top','bottom'])for(const key of ['positions','uv','index','skinIndex','skinWeight']){const a=raw.parts[part][key],b=full.characters[character][part][key];const aa=['index','skinIndex'].includes(key)?a:new Float32Array(a),bb=['index','skinIndex'].includes(key)?b:new Float32Array(b);assert.equal(aa.length,bb.length);for(let j=0;j<aa.length;j++)assert.equal(aa[j],bb[j],character+'/'+part+'/'+key+'/'+j+' fresh Blender body Float32 data');}freshFullDependencies.push({character,receipt:{file,sha256:fileSHA(file)},rawFull:{file:rawFile,sha256:fileSHA(rawFile)},individualFull:{file:fullFile,sha256:fileSHA(fullFile)},historicalHead:{file:headFile,sha256:fileSHA(headFile)},sourceSHA256:pair.sourceSHA256,sourceUnchanged:true,freshRawBodyBindAttributesExact:true});}
}
const legacy=readNativeWardrobeBind();
for(const actor of Object.values(full.characters))validateRenderPalette(full.bones,actor,legacy.bones);
const requiredRenderRig=option('--require-render-rig');
if(requiredRenderRig!==undefined){assert(['19','21'].includes(requiredRenderRig),'Supported required render rig19/21');assert.equal(full.bones.length,Number(requiredRenderRig),'Final source gate requires the accepted render-palette version');for(const actor of Object.values(full.characters))assert.equal(actor.renderRigVersion||19,Number(requiredRenderRig));}
const report={schema:1,status:prototypeActive?'DIAGNOSTIC_NOT_SOURCE_QUALIFIED':'PASS',consumer:activeOriginal?'actual createHero FULL body + explicit authored original head':'actual createHero full-native selection + conserved sculpt loader',headMode:activeOriginal?'authored-cartoon-head-v1':'legacy-native-head-v1',verificationArgs:[...args],sourceReplay:option('--recorded-source-replay')?{mode:'recorded-independent-blender-exports',freshBlenderExecutedThisRun:false,manifest:option('--recorded-source-replay'),manifestSHA256:option('--recorded-source-manifest-sha256')}:null,qualificationFlags:{requireSourceFiles:args.includes('--require-source-files'),requireCasting:args.includes('--require-casting'),requiredRenderRig:option('--require-render-rig')||null,sourceManifest:option('--source-manifest')||null,activeHeadProof:activeHeadProofFile,prototypeActiveHead:prototypeActive},freshFullDependencies,sourceFilesValidated,activeHeadSourceVerification:activeHeadProof?{file:activeHeadProofFile,sha256:createHash('sha256').update(fs.readFileSync(activeHeadProofFile)).digest('hex'),status:activeHeadProof.status,packSHA256:activeHeadProof.packSHA256}:null,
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
 globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;globalThis.__TRAPEZE_SCULPT_DISABLED__=true;const before=createHero(character,activeOriginal?{headProfile:'legacy-native-head-v1'}:{});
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
 let baselineHead=before.userData.face.geometry;if(activeOriginal){assert.equal(typeof faceFactory.createLegacyFaceGeometry,'function','Explicit legacy factory reference API required');const saved=globalThis.__TRAPEZE_SCULPT_DISABLED__;globalThis.__TRAPEZE_SCULPT_DISABLED__=true;try{baselineHead=faceFactory.createLegacyFaceGeometry({female:character==='claire'});}finally{globalThis.__TRAPEZE_SCULPT_DISABLED__=saved;}}const actualHead=after.userData.face.geometry,headPatch=sculpt.characters?.[character]?.head;
 let exactHeadNormalVerification=null;
 if(!activeOriginal&&headPatch?.morphNormalPolicy==='basis-transport'){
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
 else if(!activeOriginal)assert.equal(geometryHash(actualHead),actor.headBaselineSHA256,'No-op head source still requires actual complete head and morph consumption');
 if(activeOriginal){const tag=actualHead.userData.authoredHead;assert.equal(tag?.kind,'authored-cartoon-head-v1');assert.equal(tag.geometryMode,'authored-final');assert.equal(tag.part,'face');if(!prototypeActive)assert.equal(tag.sourceSHA256,actor.source.blendSHA256);exactHeadNormalVerification={scope:'actual original, independent fresh-source proof',...activeHeadProof.characters[character]};}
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
  if(activeOriginal&&part==='chest')assert(matches>=activeHeadProof.characters[character].headSeam.matchedBoundaryVertices,'Actual active cervical normal matches cannot be absent');else assert.equal(matches,source.finalHeadNormalCoupling.matchedVertices);
  partReport[part]={vertices:count,triangles:g.index.count/3,headNormalMatches:matches,maximumCoupledNormalError:maxNormalError,finiteSkinnedVertices:true,boundsContainAllPoses:true};
  if(part==='chest'){
   const topology=geometricTopology(Array.from(g.attributes.position.array),Array.from(g.index.array));assertCompleteNativeBody(topology);
   partReport[part].topology=topology;
   let actualHeadBoundary=geometricBoundary(Array.from(head.attributes.position.array),Array.from(head.index.array));let otherActiveBoundaryEdges=0;if(activeOriginal){const p=head.attributes.position,cut=Math.min(...Array.from(p.array).filter((_,i)=>i%3===1));assert(Math.abs(cut-actor.headReference.neckProfile.cut)<2e-7,'Active cut plane remains the actual protected cervical plane');const edges=actualHeadBoundary.edges.filter(([a,b])=>Math.abs(p.getY(a)-cut)<2e-7&&Math.abs(p.getY(b)-cut)<2e-7);otherActiveBoundaryEdges=actualHeadBoundary.edges.length-edges.length;actualHeadBoundary={edges,vertices:[...new Set(edges.flat())]};assert(actualHeadBoundary.edges.length>0,'A real selected active cervical ring is mandatory');for(const q of head.userData.neckBoundary||[])assert(actualHeadBoundary.vertices.some(i=>new THREE.Vector3().fromBufferAttribute(p,i).distanceTo(new THREE.Vector3(...q))<2e-6),'Declared cervical points must be on the actual boundary');}const mapping=new Map();let maximumDistance=0;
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
   partReport[part].headSeam={policy:activeOriginal?'actual-cervical-cut-ring-v1':'complete-native-head-boundary',matchedBoundaryVertices:mapping.size,geometricBoundaryEdges:requiredEdges.size,maximumDistance,otherActiveBoundaryEdges,independentCheck:true};if(activeOriginal){assert.equal(mapping.size,activeHeadProof.characters[character].headSeam.matchedBoundaryVertices,'Independent active cervical count agrees');assert.equal(requiredEdges.size,activeHeadProof.characters[character].headSeam.geometricBoundaryEdges,'Independent active cervical edges agree');}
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
  actualHeadVerified:true,activeHeadMode:activeOriginal?'authored-cartoon-head-v1':'legacy-native-head-v1',legacyFactoryReferenceVerified:true,legacyFactoryReferenceIsNotActive:activeOriginal,headVertexCount:actualHead.attributes.position.count,absoluteHeadMorphs:4,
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
