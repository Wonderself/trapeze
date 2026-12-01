// Compile final runtime inputs only from two independently exported saved masters.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const args=process.argv.slice(2),option=k=>args.find(v=>v.startsWith(k+'='))?.slice(k.length+1),inputs=args.filter(v=>!v.startsWith('--'));
const output=option('--output'),profileOutput=option('--profile'),root=path.resolve(option('--repository')||fileURLToPath(new URL('../',import.meta.url)));
if(inputs.length!==2||!output||!profileOutput)throw Error('Usage: node compile_original_head.mjs MARC-FRESH.json CLAIRE-FRESH.json --output=PACK.json --profile=PROFILE.json [--repository=ROOT]');
const sha=b=>createHash('sha256').update(b).digest('hex'),exporterSHA256=sha(fs.readFileSync(new URL('./export_original_head.py',import.meta.url)));
const actors={},sources={},exports=[];
for(const file of inputs){
 const bytes=fs.readFileSync(file),raw=JSON.parse(bytes);assert.equal(raw.kind,'fresh-original-head-blender-export');assert.equal(raw.schema,'original-cartoon-head-v1');assert.equal(raw.sourceStatus,'SAVED_EDITABLE_MASTER');assert.equal(raw.exporterSHA256,exporterSHA256);
 assert.equal(raw.numericEncoding,'native-float32-runtime-coordinate-positive-zero-v1');assert.equal(Object.keys(raw.actors).length,1);
 const [character]=Object.keys(raw.actors);assert(['marc','claire'].includes(character)&&!actors[character],'Exactly one fresh export per actor');
 const source=raw.sources[character],master=path.isAbsolute(source.blend)?source.blend:path.join(root,source.blend);assert.equal(sha(fs.readFileSync(master)),source.blendSHA256,'Real saved master must still match its fresh export');
 const actor=raw.actors[character];
 for(const part of ['face','hair']){
  const g=actor[part],count=g.positions.length/3;assert(Number.isSafeInteger(count)&&count>0);if(part==='face')assert(count<=5120,'Retain the existing5KiB R8 source budget');
  for(const [key,length]of [['positions',count*3],['normals',count*3],['uvs',count*2],['displayMatrix',16]]){assert.equal(g[key].length,length);assert(g[key].every(Number.isFinite));}
  assert.equal(g.normalPolicy,'editable-native-normal-fields-v1');assert.equal(g.sourceDisplayBindPolicy,'exact-retained-native-part-display-bind-v1');
  assert(g.indices.length>0&&g.indices.length%3===0&&g.indices.every(i=>Number.isSafeInteger(i)&&i>=0&&i<count));
  let end=0;for(const group of g.groups){assert.equal(group.start,end);assert(Number.isSafeInteger(group.count)&&group.count>0&&group.count%3===0);end+=group.count;assert(Number.isSafeInteger(group.materialIndex)&&group.materialIndex>=0&&group.materialIndex<=(part==='face'?1:0));}assert.equal(end,g.indices.length);
  assert.deepEqual(g.morphs.map(m=>m.name),part==='face'?['Blink','Expression','Effort','Relief']:['Wind']);
  for(const morph of g.morphs)for(const key of ['positions','normals']){assert.equal(morph[key].length,count*3);assert(morph[key].every(Number.isFinite));}
 }
 assert(actor.face.landmarks&&actor.face.neckBoundary?.length>0&&actor.face.neckNormals?.length===actor.face.neckBoundary.length);assert(actor.face.renderOptics.eyeScale>=1&&actor.face.renderOptics.eyeScale<=2);
 actors[character]=actor;sources[character]=source;exports.push({character,file,sha256:sha(bytes),exporterSHA256});
}
assert.deepEqual(Object.keys(actors).sort(),['claire','marc']);
const pack={schema:'original-cartoon-head-v1',sourceStatus:'SAVED_EDITABLE_MASTER',numericEncoding:'native-float32-runtime-coordinate-positive-zero-v1',
 provenance:'Original Cartoon10 authored head/hair from actual editable Blender mesh, shape-key and normal-field datablocks; historical native reference objects retained separately',sources,actors,
 sourceExports:{kind:'fresh-original-head-blender-export',exporterSHA256,files:exports}};
const profile={schema:1,kind:'authored-cartoon-head-v1',geometryMode:'authored-final',geometryAsset:'original-cartoon-head.json',sourceStatus:'SAVED_EDITABLE_MASTER',diagnosticOnly:false,actors:['marc','claire']};
for(const [file,value]of [[output,pack],[profileOutput,profile]]){fs.mkdirSync(path.dirname(path.resolve(file)),{recursive:true});fs.writeFileSync(file,JSON.stringify(value)+'\n');}
console.log(JSON.stringify({status:'COMPILED_SAVED_SOURCE_ONLY',output,profile:profileOutput,packSHA256:sha(fs.readFileSync(output)),sources,sourceExports:exports,consumerProof:'required separately'}));
