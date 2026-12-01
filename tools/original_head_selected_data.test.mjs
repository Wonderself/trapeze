// CPU-only selected actor wire contract: execute actual generated ESM files
// with the unselected file absent. No browser/render/performance timing claim.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {splitCharacterData,actorModule,registryModule} from '../game3d/build/split-character-data.mjs';
import {decodeOriginalHeadPart} from '../game3d/src/original-head-codec.js';
const read=file=>JSON.parse(fs.readFileSync(new URL('../game3d/src/data/'+file,import.meta.url)));
const full=read('human-sport.json'),head=read('human-sculpt.json'),original=read('original-cartoon-head.json');
async function fixture({withhold='claire',change=()=>{}}={}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-original-selected-'));
 const parts=splitCharacterData(structuredClone(full),structuredClone(head),structuredClone(original),{omitLegacyHeadAndHair:true});change(parts);
 const files=Object.fromEntries(['marc','claire'].map(actor=>[actor,path.join(dir,actor+'.mjs')]));
 const urls=Object.fromEntries(Object.entries(files).map(([actor,file])=>[actor,pathToFileURL(file).href]));
 const writeActor=actor=>fs.writeFileSync(files[actor],actorModule(parts.actors[actor]));
 for(const actor of ['marc','claire'])if(actor!==withhold)writeActor(actor);
 fs.writeFileSync(path.join(dir,'registry.mjs'),registryModule(parts,urls));
 const registry=await import(pathToFileURL(path.join(dir,'registry.mjs')).href);
 return {registry,parts,writeActor,cleanup(){fs.rmSync(dir,{recursive:true,force:true});}};
}
const words=array=>Array.from(new Uint32Array(array.buffer,array.byteOffset,array.byteLength/4));
test('selected body, hands and original head load together without the other actor file',async()=>{
 const f=await fixture();try{
  assert.deepEqual(f.registry.originalHead.actors,{});
  await Promise.all([f.registry.prepareCharacter('marc'),f.registry.prepareCharacter('marc')]);
  assert.deepEqual(Object.keys(f.registry.originalHead.actors),['marc']);
  assert.equal(f.registry.full.characters.claire,undefined);
  assert.equal(f.registry.head.characters.claire,undefined);
  assert.deepEqual(f.registry.full.characters.marc,full.characters.marc);
  assert.deepEqual(f.registry.head.characters.marc.handNegative,head.characters.marc.handNegative);
  assert.deepEqual(f.registry.head.browserOmittedParts,['head','hair']);
  assert.equal(f.registry.head.characters.marc.head,undefined);
  assert.equal(f.registry.head.characters.marc.hair,undefined);
  for(const part of ['face','hair']){
   const options={schema:original.schema,geometryEncoding:original.geometryEncoding};
   const expected=decodeOriginalHeadPart(original.actors.marc[part],options),actual=decodeOriginalHeadPart(f.registry.originalHead.actors.marc[part],options);
   for(const attr of ['positions','normals','uvs'])assert.deepEqual(words(new Float32Array(actual[attr])),words(new Float32Array(expected[attr])));
   for(let i=0;i<expected.morphs.length;i++)for(const attr of ['positions','normals'])assert.deepEqual(words(new Float32Array(actual.morphs[i][attr])),words(new Float32Array(expected.morphs[i][attr])));
  }
  f.writeActor('claire');await f.registry.prepareCharacter('claire');
  assert.deepEqual(f.registry.originalHead,original);
  assert.deepEqual(f.registry.full,full);
 }finally{f.cleanup();}
});
test('foreign original head source fails atomically before publishing body, hand or head data',async()=>{
 const f=await fixture({change:parts=>{parts.actors.marc.originalHeadSource={blendSHA256:'0'.repeat(64)};}});try{
  await assert.rejects(f.registry.prepareCharacter('marc'),/original head data\/source mismatch/);
  assert.equal(f.registry.full.characters.marc,undefined);assert.equal(f.registry.head.characters.marc,undefined);assert.equal(f.registry.originalHead.actors.marc,undefined);
 }finally{f.cleanup();}
});
test('actor wire retains signed Float32 zero and dense legacy actor data remains untouched',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-original-wire-'));try{
  const file=path.join(dir,'actor.mjs');fs.writeFileSync(file,actorModule({positions:[0,-0,.5],metadata:'literal -0'}));
  const {default:data}=await import(pathToFileURL(file).href);
  assert(Object.is(data.positions[1],-0));assert.equal(data.metadata,'literal -0');
  const legacy=splitCharacterData(full,head);assert.deepEqual(legacy.actors.marc.head,head.characters.marc);assert.deepEqual(legacy.actors.claire.head,head.characters.claire);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
