// CPU-only execution of the generated ESM data chunks, no Vite build or renderer.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {splitCharacterData,actorModule,registryModule,splitPixelCharacterData,pixelActorModule,pixelRegistryModule,splitCharacterDataPlugin} from '../game3d/build/split-character-data.mjs';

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

function pixelPack(){
 const actors=Object.fromEntries(['marc','claire'].map(character=>[character,{id:`pixel14-${character}-original-01`,character,palette:{skin:'#ffd0a6',hair:'#ffd54b'},blocks:[{joint:'head',size:[.2,.2,.2],position:[0,1,0]}]}]));
 return{schema:1,kind:'pixel14-voxel-character-recipes',profile:'pixel14-voxel-v1',recipeHashes:Object.fromEntries(Object.entries(actors).map(([id,actor])=>[id,createHash('sha256').update(JSON.stringify(actor)).digest('hex')])),actors};
}
async function pixelFixture({withhold,changeWire=()=>{}}={}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-selected-pixel-')),source=pixelPack(),parts=splitPixelCharacterData(source),loads={marc:0,claire:0},key='pixel-split:'+dir;
 globalThis[key]=loads;const files=Object.fromEntries(['marc','claire'].map(id=>[id,path.join(dir,id+'.mjs')]));
 const write=id=>{const actor=structuredClone(parts.actors[id]);changeWire(actor,id);fs.writeFileSync(files[id],`globalThis[${JSON.stringify(key)}][${JSON.stringify(id)}]++;\n`+pixelActorModule(actor));};
 try{
  for(const id of ['marc','claire'])if(id!==withhold)write(id);
  fs.writeFileSync(path.join(dir,'registry.mjs'),pixelRegistryModule(parts,Object.fromEntries(Object.entries(files).map(([id,file])=>[id,pathToFileURL(file).href]))));
  const registry=await import(pathToFileURL(path.join(dir,'registry.mjs')).href);
  return{source,parts,registry,loads,write,cleanup(){delete globalThis[key];fs.rmSync(dir,{recursive:true,force:true});}};
 }catch(error){delete globalThis[key];fs.rmSync(dir,{recursive:true,force:true});throw error;}
}

test('Pixel14 wire loads only the selected tiny recipe, deduplicates preparation and round-trips its exact source',async()=>{
 const f=await pixelFixture({withhold:'claire'});
 try{
  assert.deepEqual(f.registry.pixel.actors,{});await Promise.all([f.registry.prepareCharacter('marc'),f.registry.prepareCharacter('marc')]);
  assert.deepEqual(f.loads,{marc:1,claire:0});assert.deepEqual(f.registry.pixel.actors.marc,f.source.actors.marc);assert.equal(f.registry.pixel.actors.claire,undefined);
  const actor=f.registry.pixel.actors.marc;await f.registry.prepareCharacter('marc');assert.equal(f.registry.pixel.actors.marc,actor);
  f.write('claire');await f.registry.prepareCharacter('claire');assert.deepEqual(f.registry.pixel,f.source);
 }finally{f.cleanup();}
});

test('Pixel14 rejects changed wire bytes/source labels and a failed or unknown selection cannot publish an actor',async()=>{
 for(const change of [actor=>actor.palette.skin='#ffffff',actor=>actor.character='other',actor=>actor.id='other']){
  const f=await pixelFixture({changeWire:(actor,id)=>{if(id==='marc')change(actor);}});
  try{await assert.rejects(f.registry.prepareCharacter('marc'),/data\/source mismatch/);assert.equal(f.registry.pixel.actors.marc,undefined);await f.registry.prepareCharacter('claire');assert.deepEqual(f.registry.pixel.actors.claire,f.source.actors.claire);}
  finally{f.cleanup();}
 }
 const f=await pixelFixture({withhold:'marc'});
 try{await assert.rejects(f.registry.prepareCharacter('other'),/Unknown/);assert.deepEqual(f.loads,{marc:0,claire:0});await assert.rejects(f.registry.prepareCharacter('marc'),{code:'ERR_MODULE_NOT_FOUND'});assert.deepEqual(f.registry.pixel.actors,{});f.write('marc');await f.registry.prepareCharacter('marc');assert.deepEqual(f.loads,{marc:1,claire:0});}
 finally{f.cleanup();}
 for(const change of [p=>p.recipeHashes.marc='0'.repeat(64),p=>p.profile='unknown',p=>p.actors.marc.character='claire',p=>p.actors.marc.id='other']){const p=pixelPack();change(p);assert.throws(()=>splitPixelCharacterData(p));}
});

test('Pixel14 plugin does not read or emit historical geometry and rejects a legacy import into the active graph',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-pixel-plugin-'));fs.mkdirSync(path.join(dir,'src/data'),{recursive:true});
 try{
  fs.writeFileSync(path.join(dir,'src/character-render-profile.json'),JSON.stringify({schema:1,id:'pixel14-voxel-v1',mode:'pixel',characterIds:['marc','claire'],textureKinds:[],textureSize:2}));
  fs.writeFileSync(path.join(dir,'src/data/pixel-characters.json'),JSON.stringify(pixelPack()));
  const emitted=[],plugin=splitCharacterDataPlugin();plugin.configResolved({root:dir});plugin.buildStart.call({emitFile:file=>emitted.push(file)});
  assert.equal(emitted.length,2);assert.deepEqual(emitted.map(x=>x.name),['character-marc','character-claire']);
  assert(plugin.transform('',path.join(dir,'src/data/pixel-characters.json')).code.includes('pixel as default'));
  for(const name of ['human-sport.json','human-sculpt.json','original-cartoon-head.json'])assert.throws(()=>plugin.transform('',path.join(dir,'src/data',name)),/Historical character geometry entered/);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
