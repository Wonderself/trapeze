import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const game=new URL('../game3d/',import.meta.url);
const hash=body=>createHash('sha256').update(body).digest('hex');
test('each visible portrait is derived from the exact current playable model, rig and five maps',async()=>{
 const provenance=JSON.parse(await readFile(new URL('src/assets/portraits/provenance.json',game),'utf8'));
 assert.equal(provenance.kind,'offline-rendered-game-model-stills');
 for(const identity of['marc','claire']){
  const record=provenance.portraits[identity],actual={};assert.equal(record.character,identity);
  assert(record.identitySources['src/native-hands.js']);assert(record.identitySources['src/character-render-rig.js']);
  for(const [file,expected]of Object.entries(record.identitySources)){
   actual[file]=hash(await readFile(new URL(file,game)));
   assert.equal(actual[file],expected,`${identity}: portrait is stale after changing ${file}; regenerate from the playable model`);
  }
  assert.equal(hash(Buffer.from(JSON.stringify(actual))),record.identityHash);
  assert.equal(Object.keys(actual).filter(path=>path.startsWith('public/textures/characters/')).length,5);
  assert.deepEqual(record.variants.map(v=>v.width),[320,640]);
  for(const variant of record.variants){
   const bytes=await readFile(new URL('src/assets/portraits/'+variant.file,game));
   assert.equal(hash(bytes),variant.sha256);assert.equal(bytes.length,variant.bytes);
   assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  }
 }
 assert.notEqual(provenance.portraits.marc.identityHash,provenance.portraits.claire.identityHash);
});
