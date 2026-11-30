// CPU-only execution of the generated ESM data chunks, no Vite build or renderer.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {splitCharacterData,actorModule,registryModule} from '../game3d/build/split-character-data.mjs';

const originalFull=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sport.json',import.meta.url)));
const originalHead=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url)));

async function fixture({withhold,change=()=>{}}={}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-selected-character-'));
 const parts=splitCharacterData(structuredClone(originalFull),structuredClone(originalHead));
 change(parts);
 const loads={marc:0,claire:0};
 const counterKey='trapeze-split-test:'+dir;
 globalThis[counterKey]=loads;
 const files=Object.fromEntries(['marc','claire'].map(actor=>[actor,path.join(dir,actor+'.mjs')]));
 const writeActor=actor=>fs.writeFileSync(files[actor],
  `globalThis[${JSON.stringify(counterKey)}][${JSON.stringify(actor)}]++;\n`+actorModule(parts.actors[actor]));
 try{
  for(const actor of ['marc','claire'])if(actor!==withhold)writeActor(actor);
  const urls=Object.fromEntries(Object.entries(files).map(([actor,file])=>[actor,pathToFileURL(file).href]));
  fs.writeFileSync(path.join(dir,'registry.mjs'),registryModule(parts,urls));
  const registry=await import(pathToFileURL(path.join(dir,'registry.mjs')).href);
  return {registry,loads,writeActor,cleanup(){delete globalThis[counterKey];fs.rmSync(dir,{recursive:true,force:true});}};
 }catch(error){delete globalThis[counterKey];fs.rmSync(dir,{recursive:true,force:true});throw error;}
}

test('first selection needs no other actor file; both actual canonical packs round-trip strictly',async()=>{
 const f=await fixture({withhold:'claire'});
 try{
  assert.deepEqual(f.registry.full.characters,{});
  assert.deepEqual(f.registry.head.characters,{});
  await f.registry.prepareCharacter('marc');
  assert.deepEqual(f.loads,{marc:1,claire:0});
  assert.equal(f.registry.full.characters.claire,undefined);
  assert.equal(f.registry.head.characters.claire,undefined);
  assert.deepEqual(f.registry.full.characters.marc,originalFull.characters.marc);
  assert.deepEqual(f.registry.head.characters.marc,originalHead.characters.marc);
  f.writeActor('claire');
  await f.registry.prepareCharacter('claire');
  // Covers all scalar metadata, bind matrices, topology/UV, weights, normals,
  // source hashes, factorized Float64 deltas, landmarks and four morphs.
  assert.deepEqual(f.registry.full,originalFull);
  assert.deepEqual(f.registry.head,originalHead);
 }finally{f.cleanup();}
});

test('concurrent and warm requests retain the same decoded actor, and unknown selection loads nothing',async()=>{
 const f=await fixture();
 try{
  await assert.rejects(f.registry.prepareCharacter('other'),/Unknown selected actor/);
  assert.deepEqual(f.loads,{marc:0,claire:0});
  await Promise.all([f.registry.prepareCharacter('marc'),f.registry.prepareCharacter('marc')]);
  const body=f.registry.full.characters.marc,head=f.registry.head.characters.marc;
  await f.registry.prepareCharacter('marc');
  assert.deepEqual(f.loads,{marc:1,claire:0});
  assert.equal(f.registry.full.characters.marc,body);
  assert.equal(f.registry.head.characters.marc,head);
 }finally{f.cleanup();}
});

test('a real failed module load can retry after the same selected file becomes available',async()=>{
 const f=await fixture({withhold:'marc'});
 try{
  await assert.rejects(f.registry.prepareCharacter('marc'),{code:'ERR_MODULE_NOT_FOUND'});
  assert.equal(f.registry.full.characters.marc,undefined);
  assert.equal(f.registry.head.characters.marc,undefined);
  f.writeActor('marc');
  await f.registry.prepareCharacter('marc');
  assert.deepEqual(f.loads,{marc:1,claire:0});
  assert.deepEqual(f.registry.full.characters.marc,originalFull.characters.marc);
  assert.deepEqual(f.registry.head.characters.marc,originalHead.characters.marc);
 }finally{f.cleanup();}
});

test('foreign source data fails closed and cannot publish a body or head',async()=>{
 const f=await fixture({change:parts=>{parts.actors.marc.full.source.blendSHA256='0'.repeat(64);}});
 try{
  await assert.rejects(f.registry.prepareCharacter('marc'),/data\/source mismatch/);
  assert.equal(f.registry.full.characters.marc,undefined);
  assert.equal(f.registry.head.characters.marc,undefined);
  assert.equal(f.registry.full.characters.claire,undefined);
  await f.registry.prepareCharacter('claire');
  assert.deepEqual(f.registry.full.characters.claire,originalFull.characters.claire);
  assert.deepEqual(f.registry.head.characters.claire,originalHead.characters.claire);
 }finally{f.cleanup();}
});
