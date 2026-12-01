import test from 'node:test';
import assert from 'node:assert/strict';
import {createHero} from '../src/player.js';
import childSourceBind from './fixtures/child-forearm-bind.json' with {type:'json'};
import {assertChildSourceGeometry} from './helpers/child-source-contract.mjs';
import {readCurrentChildLineage,verifyRetainedChildLineage,assertCurrentChildSourceLineage,RETAINED_CHILD_BODY_BASELINE,qualifiedPhysicalToolPath,verifyQualifiedPhysicalTool} from './helpers/current-child-source-lineage.mjs';
import {readFileSync} from 'node:fs';
import pixelProfile from '../src/character-render-profile.json' with {type:'json'};

test('Pixel physical references retain the exact original verifier pin in an explicit namespace',()=>{
 const root=new URL('../../',import.meta.url),recorded=JSON.parse(readFileSync(new URL('art/characters/swift-13/source-verification/recorded-exports.json',root))),rel='tools/bright_human_full_verify.mjs';
 const original=readFileSync(new URL('tools/bright_human_full_reference_verify.mjs',root));
 const requests=[];assert.equal(verifyQualifiedPhysicalTool(rel,recorded.tools[rel],file=>{requests.push(file);return original;},pixelProfile),'tools/bright_human_full_reference_verify.mjs');
 assert.deepEqual(requests,['tools/bright_human_full_reference_verify.mjs']);
 assert.throws(()=>verifyQualifiedPhysicalTool(rel,recorded.tools[rel],()=>Buffer.concat([original,Buffer.from('\nchanged')]),pixelProfile),/source tool changed/);
 assert.throws(()=>verifyQualifiedPhysicalTool(rel,recorded.tools[rel],()=>readFileSync(new URL(rel,root)),pixelProfile),/source tool changed/);
 assert.equal(qualifiedPhysicalToolPath(rel,{id:'historical',mode:'toon'}),rel);
 assert.equal(qualifiedPhysicalToolPath('tools/export_original_head.py',pixelProfile),'tools/export_original_head.py');
 assert.throws(()=>qualifiedPhysicalToolPath(rel,{...pixelProfile,mode:'toon'}));
 assert.throws(()=>qualifiedPhysicalToolPath(rel,{...pixelProfile,id:'forged-pixel'}));
});

for(const character of ['marc','claire']){
 const baseline=childSourceBind.actors[character],facts=readCurrentChildLineage(character);
 const check=value=>verifyRetainedChildLineage(value,value.activeSource,baseline);
 test(character+' current hair-only master retains the independently known historical body witness',()=>{
  const hero=createHero(character),result=assertCurrentChildSourceLineage(hero,baseline);
  assert.equal(result.policy,'swift13-hair-only-same-body-lineage-v1');
  assert.equal(result.historicalBodySourceSHA256,RETAINED_CHILD_BODY_BASELINE[character].master);
  assert.notEqual(result.currentSourceSHA256,result.historicalBodySourceSHA256);
  for(const part of ['chest','top','bottom'])assertChildSourceGeometry(hero,childSourceBind,part);
 });
 test(character+' refuses new rendered or saved master identities outside the qualified same-master chain',()=>{
  assert.throws(()=>verifyRetainedChildLineage(facts,{...facts.activeSource,blendSHA256:'0'.repeat(64)},baseline),/rendered FULL source/);
  assert.throws(()=>verifyRetainedChildLineage(facts,{...facts.activeSource,blend:'art/characters/swift-13/original-hair/'+character+'/other.blend'},baseline));
  for(const mutate of [f=>f.actualMasterSHA256='0'.repeat(64),f=>f.savedSource.sha256='0'.repeat(64),f=>f.recordedSource.sha256='0'.repeat(64),f=>f.savedSource.retainedFromMaster.sha256='0'.repeat(64)]){
   const changed=structuredClone(facts);mutate(changed);assert.throws(()=>check(changed));
  }
 });
 test(character+' refuses changed body positions, normals, UVs, weights and bind data even with a coherent new source header',()=>{
  for(const field of ['positions','normal','uv','skinWeight']){
   const changed=structuredClone(facts);changed.fullActor.chest[field][0]+=.01;
   assert.throws(()=>check(changed),/known independent Azure12 source/);
  }
  const changed=structuredClone(facts);changed.fullActor.renderBind.boneInverses[0][0]+=.01;
  assert.throws(()=>check(changed),/known independent Azure12 source/);
 });
 test(character+' refuses changed historical references and independent fresh exports',()=>{
  const changedReference=structuredClone(facts);changedReference.referenceActor.hair.asset='not-the-independent-reference';
  assert.throws(()=>check(changedReference),/complete historical reference/);
  const changedFresh=structuredClone(facts);changedFresh.freshFull.value.characters[character].chest.positions[0]+=.01;
  assert.throws(()=>check(changedFresh),/actual independent current-master export/);
 });
 test(character+' refuses missing qualification links, fewer poses and differently sourced eyelids',()=>{
  for(const mutate of [f=>f.activeReplay='art/characters/other/source-verification/recorded-exports.json',f=>f.qualified.value.dependencies.activeHead.sha256='0'.repeat(64),f=>f.qualified.value.dependencies.sourceManifest.sha256='0'.repeat(64),f=>f.qualified.value.dependencies.actualGlobeClosure.sha256='0'.repeat(64),f=>f.full.value.poseCases=15,f=>f.full.value.verificationArgs=f.full.value.verificationArgs.filter(x=>x!=='--require-source-files'),f=>f.lids.value.characters[character].source.blendSHA256='0'.repeat(64),f=>f.freshPair.value.sourceUnchanged=false]){
   const changed=structuredClone(facts);mutate(changed);assert.throws(()=>check(changed));
  }
 });
 test(character+' preserves the exact historical master precondition and actual geometry refusals',()=>{
  const source={blend:baseline.canonicalBlend,blendSHA256:baseline.sourceBlendSHA256},historical={userData:{char:character,wardrobe:{authoredSource:source}}};
  assert.equal(assertCurrentChildSourceLineage(historical,baseline).policy,'historical-exact-child-master-v1');
  historical.userData.wardrobe.authoredSource.blend='art/characters/sculpt/'+character+'/wrong.blend';
  assert.throws(()=>assertCurrentChildSourceLineage(historical,baseline),/Historical source path remains exact/);
  assert.throws(()=>verifyRetainedChildLineage(facts,facts.activeSource,{...baseline,sourceBlendSHA256:'0'.repeat(64)}),/explicitly historical/);
  const hero=createHero(character),mesh=hero.userData.wardrobe.parts.find(part=>part.name==='Native chest');
  for(const name of ['position','uv','skinWeight']){
   const attribute=mesh.geometry.attributes[name],value=attribute.array[0];attribute.array[0]=value+.01;
   assert.throws(()=>assertChildSourceGeometry(hero,childSourceBind),{code:'ERR_ASSERTION'});
   attribute.array[0]=value;
  }
 });
}
