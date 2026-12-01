import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import test from 'node:test';
import {replayQualifiedCharacterSource,recordedSourceManifestFile} from './replay_qualified_character_source.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
function fixture(callback){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-source-negative-'));
 const write=(file,bytes)=>{const p=path.join(root,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,bytes);return sha(bytes);};
 const manifest={kind:'recorded-independent-blender-character-exports-v1',freshBlenderExecutedThisReplay:false,sources:{},tools:{},installed:{},exports:[]};
 for(const actor of ['marc','claire']){const file=`art/${actor}.blend`,bytes=Buffer.from('saved '+actor);manifest.sources[actor]={file,sha256:write(file,bytes)};}
 manifest.tools['tools/export.py']=write('tools/export.py',Buffer.from('independent exporter'));
 manifest.installed['game3d/src/data/head.json']=write('game3d/src/data/head.json',Buffer.from('{}'));
 const bytes=Buffer.from('{}'),compressed=gzipSync(bytes),file='art/export.json.gz';
 manifest.exports.push({name:'authoring/full16.json',file,bytes:bytes.length,sha256:sha(bytes),gzipSHA256:write(file,compressed)});
 const run=()=>{write('art/characters/cartoon-10/source-verification/recorded-exports.json',Buffer.from(JSON.stringify(manifest)));return replayQualifiedCharacterSource([],{repositoryRoot:root});};
 try{callback({root,manifest,write,run});}finally{fs.rmSync(root,{recursive:true,force:true});}
}
test('recorded source rejects a different actual master before reading geometry',()=>fixture(({manifest,run})=>{
 manifest.sources.marc.sha256='0'.repeat(64);assert.throws(run,/Actual saved master/);
}));
test('recorded source rejects a changed exporter or installed asset',()=>fixture(({manifest,run})=>{
 manifest.tools['tools/export.py']='0'.repeat(64);assert.throws(run,/Recorded source dependency changed/);
 delete manifest.tools['tools/export.py'];manifest.installed['game3d/src/data/head.json']='0'.repeat(64);assert.throws(run,/Recorded source dependency changed/);
}));
test('recorded source rejects corrupt gzip and changed decoded geometry bits',()=>fixture(({manifest,run})=>{
 const row=manifest.exports[0],original=row.gzipSHA256;row.gzipSHA256='0'.repeat(64);assert.throws(run,/Exact recorded gzip bytes/);
 row.gzipSHA256=original;row.sha256='0'.repeat(64);assert.throws(run,/Exact independent Blender export bytes/);
}));
test('recorded source rejects archive traversal and oversized decompression',()=>fixture(({manifest,run})=>{
 const row=manifest.exports[0],file=row.file;row.file='../export.json.gz';assert.throws(run,/Portable source record path/);
 row.file=file;row.bytes=1;assert.throws(run,/larger than|Cannot create a Buffer|output length/i);
}));

test('explicit current family selects its own source archive while historical packs keep the exact C10 path',()=>{
 assert.equal(recordedSourceManifestFile(null),'art/characters/cartoon-10/source-verification/recorded-exports.json');
 assert.equal(recordedSourceManifestFile({sourceExports:{}}),'art/characters/cartoon-10/source-verification/recorded-exports.json');
 assert.equal(recordedSourceManifestFile({sourceExports:{recordedReplayManifest:'art/characters/swift-13/source-verification/recorded-exports.json'}}),'art/characters/swift-13/source-verification/recorded-exports.json');
 for(const pointer of ['',null,1,'../recorded-exports.json','/tmp/recorded-exports.json','https://example.test/a.json','art/characters/swift-13/../source-verification/recorded-exports.json','art\\characters\\swift-13\\source-verification\\recorded-exports.json','art/characters/swift-13/source-verification/recorded-exports.json?x=1'])assert.throws(()=>recordedSourceManifestFile({sourceExports:{recordedReplayManifest:pointer}}));
});

test('current versioned master manifest must be pinned in the installed closure',()=>fixture(({manifest,write,run})=>{
 const file='art/characters/swift-13/source-verification/manifest.json',bytes=Buffer.from('{"kind":"actual-current-master-manifest"}');
 manifest.sourceManifest={file,sha256:write(file,bytes)};manifest.installed[file]='0'.repeat(64);
 assert.throws(run,/installed source closure/);
 manifest.installed[file]=manifest.sourceManifest.sha256;manifest.sourceManifest.sha256='0'.repeat(64);
 assert.throws(run,/Current saved-master manifest changed/);
}));
