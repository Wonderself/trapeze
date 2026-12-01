// CPU/source qualification only. The current pixel renderer and its retained
// FULL21 physical reference are deliberately separate, independently run gates.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {recordedSourceManifestFile} from './replay_qualified_character_source.mjs';

const ROOT=path.resolve(fileURLToPath(new URL('../',import.meta.url)));
const PROFILE='pixel14-voxel-v1';
export const REFERENCE_CLI_SHA256='706fe77dfd01e2b8e0490f8303dd263067d161df30cc6e8d90d6c2489c84b35c';
export const REFERENCE_REPLAY_SHA256='90ead4b658da803bc92b0251184e1aa1157755c4df73345dfc1ac0beb704a4ba';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const option=(args,key)=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);

export function validatePixelQualificationFlags(args){
 assert(args[0]&&args[1]&&!args[0].startsWith('--')&&!args[1].startsWith('--'),'FULL and historical-head reference paths are required');
 for(const flag of ['--require-source-files','--require-casting','--require-render-rig=21'])assert(args.includes(flag),'Pixel14 retains mandatory physical-reference flag '+flag);
 assert.deepEqual(args.filter(value=>value.startsWith('--require-render-rig=')),['--require-render-rig=21'],'The physical reference must remain FULL21');
 assert(!args.includes('--prototype-active-head'),'A diagnostic historical head cannot qualify the current source gate');
}
export function validatePinnedReferenceTools(archive,replay,manifest){
 assert.equal(hash(archive),REFERENCE_CLI_SHA256,'The original FULL21 verifier must stay byte exact');
 assert.equal(hash(replay),REFERENCE_REPLAY_SHA256,'The original recorded-source replay must stay byte exact');
 assert.equal(manifest.tools['tools/bright_human_full_verify.mjs'],REFERENCE_CLI_SHA256,'Recorded source must pin that exact original verifier');
 assert.equal(manifest.tools['tools/replay_qualified_character_source.mjs'],REFERENCE_REPLAY_SHA256,'Recorded source must pin that exact original replay');
}
export function validatePhysicalReferenceReport(report){
 assert.equal(report.status,'PASS');assert.equal(report.poseCases,16);assert.equal(report.qualificationFlags.requiredRenderRig,'21');
 for(const flag of ['--require-source-files','--require-casting','--require-render-rig=21'])assert(report.verificationArgs.includes(flag));
 assert.equal(report.qualificationFlags.requireSourceFiles,true);assert.equal(report.qualificationFlags.requireCasting,true);
 assert.equal(report.sourceFilesValidated.length,2);assert.equal(report.freshFullDependencies.length,2);
 assert.equal(report.sourceReplay.mode,'recorded-independent-blender-exports');assert.equal(report.sourceReplay.freshBlenderExecutedThisRun,false);
 assert.deepEqual(Object.keys(report.characters).sort(),['claire','marc']);
 for(const character of ['marc','claire'])assert.equal(report.characters[character].renderRigVersion,21);
 return report;
}

// Only two small files are copied. Every other current source/tool/artifact is
// symlinked read-only into a temporary overlay. Copying the original replay is
// necessary: Node's symlink realpath would otherwise resolve its root back to
// the current wrapper and incorrectly compare that wrapper with the old pin.
export function runPhysicalReferenceQualification(args,{repositoryRoot=ROOT}={}){
 assert(args[0]&&args[1],'FULL and historical-head reference paths are required');
 const root=path.resolve(repositoryRoot),pack=JSON.parse(fs.readFileSync(path.join(root,'game3d/src/data/original-cartoon-head.json'),'utf8'));
 const manifestPath=recordedSourceManifestFile(pack),manifest=JSON.parse(fs.readFileSync(path.join(root,manifestPath),'utf8'));
 const archive=fs.readFileSync(path.join(root,'tools/bright_human_full_reference_verify.mjs')),replay=fs.readFileSync(path.join(root,'tools/replay_qualified_character_source.mjs'));
 validatePinnedReferenceTools(archive,replay,manifest);
 const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-pixel14-physical-reference-'));
 try{
  fs.symlinkSync(path.join(root,'game3d'),path.join(temporary,'game3d'),'dir');fs.symlinkSync(path.join(root,'art'),path.join(temporary,'art'),'dir');
  const tools=path.join(temporary,'tools');fs.mkdirSync(tools);
  for(const name of fs.readdirSync(path.join(root,'tools'))){
   if(['bright_human_full_verify.mjs','replay_qualified_character_source.mjs'].includes(name))continue;
   fs.symlinkSync(path.join(root,'tools',name),path.join(tools,name));
  }
  fs.writeFileSync(path.join(tools,'bright_human_full_verify.mjs'),archive);fs.writeFileSync(path.join(tools,'replay_qualified_character_source.mjs'),replay);
  const output=path.join(temporary,'physical-reference.json'),executed=[...args.filter(value=>!value.startsWith('--report='))];
  executed[0]=path.resolve(args[0]);executed[1]=path.resolve(args[1]);executed.push('--report='+output);
  const result=spawnSync(process.execPath,['tools/bright_human_full_verify.mjs',...executed],{cwd:temporary,encoding:'utf8',maxBuffer:16*1024*1024});
  if(result.error)throw result.error;
  assert.equal(result.status,0,'Exact original FULL21 source/reference gate failed:\n'+result.stdout+'\n'+result.stderr);
  const report=JSON.parse(fs.readFileSync(output,'utf8'));
  report.executionIsolation={kind:'pinned-original-CLI-and-replay-current-factory-overlay',sourceManifest:manifestPath,originalCLI_SHA256:hash(archive),originalReplaySHA256:hash(replay),stdoutSHA256:hash(Buffer.from(result.stdout)),otherSources:'Current repository sources, installed packs and saved masters; original guards and all thresholds unchanged',freshBlenderExecutedThisRun:false};
  return report;
 }finally{fs.rmSync(temporary,{recursive:true,force:true});}
}

// Independent source-to-factory geometry binding: every source block's actual
// rest vertices are transformed back through its real saved inverse bind and
// must be exactly its eight recipe corners (three copies each). Colours and
// rigid weights must also come from that same source block, not a source label.
export function verifyPixelRecipeConsumption(recipe,hero){
 const mesh=hero.userData.pixelMesh,g=mesh.geometry,ranges=g.userData.pixelCharacter.ranges;
 assert.equal(ranges.length,recipe.blocks.length);assert.equal(mesh.skeleton.bones.length,15);
 const position=g.attributes.position,color=g.attributes.color,indices=g.attributes.skinIndex,weights=g.attributes.skinWeight;
 assert.equal(position.count,recipe.blocks.length*24);assert.equal(g.index.count,recipe.blocks.length*36);
 const point=new THREE.Vector3();let verticesChecked=0;
 for(let blockIndex=0;blockIndex<recipe.blocks.length;blockIndex++){
  const block=recipe.blocks[blockIndex],range=ranges[blockIndex],boneInverse=mesh.skeleton.boneInverses[range.boneIndex];
  assert.equal(range.id,block.id);assert.equal(range.bone,block.bone);assert.equal(range.firstVertex,blockIndex*24);assert.equal(range.vertexCount,24);assert.equal(range.firstIndex,blockIndex*36);assert.equal(range.indexCount,36);
  const corners=Array.from({length:8},(_,corner)=>block.position.map((center,axis)=>center+(corner&(1<<axis)?1:-1)*block.size[axis]/2)),counts=Array(8).fill(0);
  const axes=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],normalMatrix=new THREE.Matrix3().getNormalMatrix(boneInverse.clone().invert());
  const normals=axes.map(axis=>new THREE.Vector3(...axis).applyNormalMatrix(normalMatrix).toArray().map(value=>Math.round(value*127))),normalCounts=Array(6).fill(0);
  const rgb=new THREE.Color(recipe.palette[block.color]).toArray().map(value=>Math.round(value*255));
  for(let vertex=range.firstVertex;vertex<range.firstVertex+24;vertex++){
   point.fromBufferAttribute(position,vertex).applyMatrix4(boneInverse);
   const corner=corners.findIndex(expected=>point.toArray().every((value,axis)=>Math.abs(value-expected[axis])<2e-7));assert(corner>=0,'Actual pixel vertex does not consume its editable source block');counts[corner]++;
   const rawNormal=Array.from(mesh.geometry.attributes.normal.array.slice(vertex*3,vertex*3+3)),face=normals.findIndex(expected=>expected.every((value,axis)=>value===rawNormal[axis]));assert(face>=0,'Actual signed-byte normal does not consume an outward source face normal');normalCounts[face]++;
   const axis=axes[face].findIndex(value=>value!==0),edge=block.position[axis]+axes[face][axis]*block.size[axis]/2;assert(Math.abs(point.getComponent(axis)-edge)<2e-7,'Actual source face normal is assigned to a different cube plane');
   assert.deepEqual(Array.from(color.array.slice(vertex*3,vertex*3+3)),rgb,'Actual pixel pigment differs from its source palette');
   assert.deepEqual(Array.from(indices.array.slice(vertex*4,vertex*4+4)),[range.boneIndex,0,0,0]);assert.deepEqual(Array.from(weights.array.slice(vertex*4,vertex*4+4)),[255,0,0,0]);verticesChecked++;
  }
  assert.deepEqual(counts,Array(8).fill(3),'The actual source cube must include all eight corners with its six hard faces');
  assert.deepEqual(normalCounts,Array(6).fill(4),'All six outward source normals must be consumed by four face vertices');
  for(let offset=range.firstIndex;offset<range.firstIndex+36;offset++)assert(g.index.array[offset]>=range.firstVertex&&g.index.array[offset]<range.firstVertex+24,'A source block index escapes its own source vertices');
 }
 return{sourceBlocksChecked:recipe.blocks.length,actualVerticesChecked:verticesChecked,allSourceCornersAndRGB8AndRigidWeightsExact:true,allSixOutwardFaceNormalsExact:true,localCornerTolerance:2e-7};
}

export async function verifyPixel14Source(args){
 validatePixelQualificationFlags(args);
 const physicalReference=validatePhysicalReferenceReport(runPhysicalReferenceQualification(args));
 const profile=JSON.parse(fs.readFileSync(path.join(ROOT,'game3d/src/character-render-profile.json'),'utf8'));assert.equal(profile.mode,'pixel');assert.equal(profile.id,PROFILE);assert.deepEqual(profile.textureKinds,[]);
 const sourceBytes=fs.readFileSync(path.join(ROOT,'game3d/src/data/pixel-characters.json')),source=JSON.parse(sourceBytes);
 const {preparePixelRuntimeContract,pixelAttributeSource}=await import('./pixel_character_contract.mjs'),expected=await preparePixelRuntimeContract(),module=await import('../game3d/src/pixel-player.js');
 assert.equal(source.kind,'pixel14-voxel-character-recipes');assert.equal(source.profile,PROFILE);assert.deepEqual(Object.keys(source.actors).sort(),['claire','marc']);
 const characters={};
 for(const character of ['marc','claire']){
  const recipe=source.actors[character],recipeSHA256=hash(Buffer.from(JSON.stringify(recipe)));assert.equal(source.recipeHashes[character],recipeSHA256);
  const hero=module.createHero(character),mesh=hero.userData.pixelMesh;assert.equal(mesh.isSkinnedMesh,true);assert.equal(mesh.material.type,'MeshLambertMaterial');assert.equal(mesh.skeleton.bones.length,15);
  const actual=Object.fromEntries(['position','normal','color','skinIndex','skinWeight','index'].map(name=>[name,pixelAttributeSource(name==='index'?mesh.geometry.index:mesh.geometry.attributes[name])]));
  assert.deepEqual(actual,expected[character].attributes);assert.equal(expected[character].recipeSHA256,recipeSHA256);
  characters[character]={recipeSHA256,recipeId:recipe.id,visualBoneCount:15,rawAttributes:actual,recipeConsumption:verifyPixelRecipeConsumption(recipe,hero),boneNames:expected[character].boneNames,boneInverses:expected[character].boneInverses,material:'MeshLambertMaterial',draws:1,externalTextures:0};
 }
 const tests=spawnSync(process.execPath,['--test','game3d/test/pixel-movement-rig.mjs','game3d/test/pixel-character-art.mjs'],{cwd:ROOT,encoding:'utf8',maxBuffer:4*1024*1024});if(tests.error)throw tests.error;assert.equal(tests.status,0,'Current pixel source/skin/motion equivalence tests failed:\n'+tests.stdout+'\n'+tests.stderr);
 const output=tests.stdout.replace(/\x1b\[[0-9;]*m/g,''),passed=Number(output.match(/(?:#|ℹ) pass (\d+)/)?.[1]),failed=Number(output.match(/(?:#|ℹ) fail (\d+)/)?.[1]);assert(Number.isInteger(passed)&&passed>=15);assert.equal(failed,0);
 return{schema:2,status:'PASS',kind:'pixel14-active-source-and-retained-full21-physical-reference',consumer:'Actual active Pixel14 recipe/factory source plus unchanged strict FULL21 physical-reference consumers',headMode:PROFILE,verificationArgs:[...args],poseCases:physicalReference.poseCases,poseCaseScope:'retained-FULL21-physical-reference',sourceReplay:physicalReference.sourceReplay,qualificationFlags:{requireSourceFiles:true,requireCasting:true,requiredRenderRig:'21',requiredRenderRigScope:'retained physical-reference palette; current visual palette is15'},physicalReference:{scope:'Historical detailed model, head, hands and full source palette21 remain calibrated physical/source references; none is claimed as the active pixel visual',activePixelVisual:false,...physicalReference},activePixel:{profile:PROFILE,source:'game3d/src/data/pixel-characters.json',sourceSHA256:hash(sourceBytes),visualBoneCount:15,externalTextures:0,oldHeadAndOpticsConsumed:false,characters},motionAndSkinEquivalence:{status:'PASS',passed,failed,tests:['game3d/test/pixel-movement-rig.mjs','game3d/test/pixel-character-art.mjs'],motionTests:6,physicalSamplesPerActor:121,figures:6,stdoutSHA256:hash(Buffer.from(tests.stdout))},limits:['CPU source and physical qualification. Current native draw attributes/bone-texture bindings, portraits, public deployment and visual acceptance remain separate.','Recorded independent Blender exports are replayed only for the retained FULL21 reference. No fresh Blender execution or old head/eyelid consumption is claimed for Pixel14.']};
}
