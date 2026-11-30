import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import geometry from '../src/environment-geology.json' with{type:'json'};
const root=new URL('../public/',import.meta.url);
test('the two rock material packs contain six exact, distinct photographed maps with preserved linear data',async()=>{
 const provenance=JSON.parse(await readFile(new URL('textures/geology/provenance.json',root),'utf8')),used=new Set(),urls=new Set();
 assert.equal(provenance.license,'CC0-1.0');
 for(const id of['airshow','regatta']){
  const record=provenance.environments[id];assert.equal(record.author,'Rob Tuytel');assert.equal(record.license,'CC0-1.0');
  assert(record.normalCompression.p95Degrees<.3,'compressed normal map changes the measured lighting field');
  for(const source of Object.values(record.sources)){assert.match(source.sha256,/^[0-9a-f]{64}$/);assert(source.bytes>10000);assert(source.url.startsWith('https://dl.polyhaven.org/'));}
  for(const role of['albedo','normal','orm']){
   const entry=record.files[role];assert.equal(geometry[id][role],entry.url);assert(!urls.has(entry.url));urls.add(entry.url);
   const bytes=await readFile(new URL(entry.url.slice(2),root));assert.equal(bytes.length,entry.bytes);
   assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256);assert.equal(bytes.subarray(8,12).toString(),'WEBP');
   assert.equal(entry.colorSpace,role==='albedo'?'srgb':'linear-data');assert.equal(entry.width,512);assert.equal(entry.height,512);
   if(role!=='albedo')assert.equal(bytes.subarray(12,16).toString(),'VP8L','normals and packed data must remain lossless, not chroma-subsampled');
   used.add(entry.url.split('/').at(-1));
  }
 }
 const files=(await readdir(new URL('textures/geology/',root))).filter(file=>file.endsWith('.webp'));
 assert.deepEqual(files.sort(),[...used].sort(),'obsolete derived versions must not bloat offline installation');
});
