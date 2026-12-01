import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {CHARACTER_IDENTITY_SOURCES,PIXEL_CHARACTER_IDENTITY_SOURCES,PIXEL_CHARACTER_IDENTITY_SCHEME,characterIdentity} from './character_identity.mjs';
import {projectPortraitRuntime,serializePortraitRuntime,portraitRenderRecipe,PORTRAIT_SCENE_SOURCES} from './portrait_runtime_projection.mjs';
const game=new URL('../game3d/',import.meta.url),repo=new URL('../',import.meta.url);
const hash=body=>createHash('sha256').update(body).digest('hex');
test('historical authored identity retains the complete reference model, animation and studio dependency graph',async()=>{
 const declared=new Set(CHARACTER_IDENTITY_SOURCES),visited=new Set();
 async function visit(file){
  if(visited.has(file))return;visited.add(file);
  assert(declared.has(file),`appearance dependency missing from runtime model identity: ${file}`);
  if(!file.endsWith('.js'))return;
  const source=await readFile(new URL(file,game),'utf8');
  for(const match of source.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)['"](\.[^'"]+)['"]/g)){
   const dependency=path.posix.normalize(path.posix.join(path.posix.dirname(file),match[1]));
   await visit(dependency);
  }
 }
 await visit('src/player.js');await visit('tools/portrait-studio.js');
 assert(visited.has('src/body-surfaces.js'));assert(visited.has('src/character-articulation.js'));
 assert(visited.has('src/data/human-sculpt.json'));
});
test('Pixel14 identity closes its actual factory, pixel recipe and shared motion graph without old authored geometry',async()=>{
 const declared=new Set(PIXEL_CHARACTER_IDENTITY_SOURCES),visited=new Set();
 async function visit(file){
  if(visited.has(file))return;visited.add(file);assert(declared.has(file),`active pixel appearance dependency missing from identity: ${file}`);
  if(!file.endsWith('.js'))return;
  const source=await readFile(new URL(file,game),'utf8');
  for(const match of source.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)['"](\.[^'"]+)['"]/g))await visit(path.posix.normalize(path.posix.join(path.posix.dirname(file),match[1])));
 }
 await visit('src/pixel-player.js');await visit('src/character-render-profile.js');
 assert(visited.has('src/data/pixel-characters.json'));assert(visited.has('src/player-motion-rig.js'));
 assert(![...visited].some(file=>/human-sport|human-sculpt|original-cartoon|optic-|native-wardrobe/.test(file)));
});
test('runtime model identity stays pinned to the current playable geometry, rig and actual maps independently of menu art',async()=>{
 const manifest=JSON.parse(await readFile(new URL('public/licenses/character-models.json',game),'utf8'));
 assert.equal(manifest.kind,'runtime-character-model-identities');
 for(const actor of['marc','claire']){
  const record=manifest.characters[actor],actual={};assert.equal(record.character,actor);
  const pixel=manifest.renderProfile==='pixel14-voxel-v1';
  if(pixel){assert.equal(manifest.identityScheme,PIXEL_CHARACTER_IDENTITY_SCHEME);assert(record.identitySources['src/pixel-player.js']);assert(record.identitySources['src/player-motion-rig.js']);}
  else{assert(record.identitySources['src/native-hands.js']);assert(record.identitySources['src/character-render-rig.js']);}
  for(const[file,expected]of Object.entries(record.identitySources)){actual[file]=hash(await readFile(new URL(file,game)));assert.equal(actual[file],expected,`${actor}: runtime identity stale after ${file}`);}
  assert.equal(hash(Buffer.from(JSON.stringify(pixel?{character:actor,sources:actual}:actual))),record.identityHash);
  assert.deepEqual(record.identitySources,characterIdentity(new URL('../game3d/',import.meta.url).pathname,actor).sources);
 }
});
test('welcome illustrations pin original generated art, history and encoded variants without claiming runtime pixel identity',async()=>{
 const full=JSON.parse(await readFile(new URL('src/assets/portraits/provenance.json',game),'utf8'));assert(['original-character-illustrations','offline-game-renderer-portraits'].includes(full.kind));projectPortraitRuntime(full);
 for(const actor of['marc','claire']){
  const r=full.portraits[actor];assert(!('identityHash'in r));
  const native=full.kind==='offline-game-renderer-portraits';
  if(native){const actual=characterIdentity(new URL('../game3d/',import.meta.url).pathname,actor);assert.equal(r.modelIdentityHash,actual.hash);assert.deepEqual(r.identitySources,actual.sources);assert.equal(hash(Buffer.from(JSON.stringify(portraitRenderRecipe(r)))),r.renderHash);}
  else assert(!('identitySources'in r));
  const source=await readFile(new URL(r.sourceImage.file,repo));assert.equal(hash(source),r.sourceImage.sha256);assert.equal(source.length,r.sourceImage.bytes);assert.equal(source.subarray(1,4).toString(),'PNG');
  if(native){assert.equal(source.readUInt32BE(16),r.sourceImage.width);assert.equal(source.readUInt32BE(20),r.sourceImage.height);assert.deepEqual(Object.keys(r.capture.sourceHashes).sort(),[...PORTRAIT_SCENE_SOURCES].sort());for(const file of PORTRAIT_SCENE_SOURCES)assert.equal(hash(await readFile(new URL(file,repo))),r.capture.sourceHashes[file],`native portrait visual source stale: ${file}`);}
  if(!native){const identity={character:r.character,source:r.source,generation:r.generation,sourceImage:r.sourceImage,casting:r.casting,cropPolicy:r.cropPolicy};assert.equal(hash(Buffer.from(JSON.stringify(identity))),r.artHash);}
  for(const v of r.variants){const bytes=await readFile(new URL('src/assets/portraits/'+v.file,game));assert.equal(hash(bytes),v.sha256);assert.equal(bytes.length,v.bytes);assert.equal(bytes.subarray(8,12).toString(),'WEBP');}
 }
 for(const item of full.history)assert.equal(hash(await readFile(new URL(item.file,repo))),item.sha256);
});
test('welcome gets only the exact small illustration runtime projection, not model/source data',async()=>{
 const folder=new URL('src/assets/portraits/',game),full=JSON.parse(await readFile(new URL('provenance.json',folder),'utf8')),raw=await readFile(new URL('runtime.json',folder),'utf8');
 assert.deepEqual(JSON.parse(raw),projectPortraitRuntime(full));assert.equal(raw,serializePortraitRuntime(full));assert(Buffer.byteLength(raw)<2048);
 for(const r of Object.values(JSON.parse(raw).portraits)){assert(!('identitySources'in r));assert(!('generation'in r));assert(!('identityHash'in r));if(full.kind==='offline-game-renderer-portraits'){assert(!('artHash'in r));assert(r.modelIdentityHash&&r.renderHash);} }
});
