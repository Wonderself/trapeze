// Authoring-only archive of real Blender exports for a portable read-only CI replay.
// Does not execute Blender, manufacture an export, or modify production geometry.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
const root=path.resolve(fileURLToPath(new URL('../',import.meta.url))),args=process.argv.slice(2);
const option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const output=option('--output-dir'),fullFile=option('--full-report'),headFile=option('--head-report'),qualifiedFile=option('--qualification-report'),lidFile=option('--lid-report');
const sourceManifestFile=option('--source-manifest')||'art/characters/sculpt/manifest.json';
assert(typeof sourceManifestFile==='string'&&!path.isAbsolute(sourceManifestFile)&&/^art\/characters\/(?:sculpt|[a-z0-9][a-z0-9-]*\/source-verification)\/manifest\.json$/.test(sourceManifestFile),'Portable authoritative source manifest path');
assert(output&&fullFile&&headFile&&qualifiedFile&&lidFile,'Output and actual FULL, HEAD, qualified and lid reports required');
assert(!fs.existsSync(output),'Use a new immutable source-record directory');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex'),read=file=>JSON.parse(fs.readFileSync(file));
const full=read(fullFile),head=read(headFile);
assert.equal(full.status,'PASS');assert.equal(full.poseCases,16);assert.equal(full.headMode,'authored-cartoon-head-v1');
assert.equal(full.activeHeadSourceVerification.sha256,sha(fs.readFileSync(headFile)));
assert.equal(head.status,'PASS');assert.equal(head.sourceVerification.status,'PASS');
assert.equal(head.sourceVerification.savedMasterHashesChecked,true);assert.equal(head.sourceVerification.pairedFullAndHistoricalReferenceChecked,true);
assert.equal(head.sourceVerification.freshBlenderExportCount,2);
const qualified=read(qualifiedFile),lids=read(lidFile);
assert.equal(qualified.kind,'qualified-original-character-source-and-physical-gates');assert.equal(qualified.status,'PASS');
assert.equal(qualified.dependencies.full.sha256,sha(fs.readFileSync(fullFile)));
assert.equal(qualified.dependencies.activeHead.sha256,sha(fs.readFileSync(headFile)));
assert.equal(qualified.dependencies.actualGlobeClosure.sha256,sha(fs.readFileSync(lidFile)));
assert.equal(path.resolve(root,qualified.dependencies.sourceManifest.file),path.resolve(root,sourceManifestFile),'Archive must retain the actual qualified saved-master manifest');
assert.equal(qualified.dependencies.sourceManifest.sha256,sha(fs.readFileSync(path.join(root,sourceManifestFile))),'Qualified saved-master manifest changed');
assert.equal(lids.status,'PASS');
const installedFiles=['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','game3d/src/data/original-cartoon-head.json',
 'game3d/src/data/active-head-profile.json','game3d/src/data/posed-garment-normal-groups.json','game3d/test/fixtures/child-forearm-bind.json',
 sourceManifestFile,...['marc','claire'].flatMap(a=>['top-fit-map.json','bottom-fit-map.json','lineage.json'].map(n=>`art/characters/sculpt/${a}/${n}`))];
const toolFiles=['tools/export_original_head.py','tools/verify_original_head.mjs','tools/bright_human_export.py','tools/bright_human_full_export.py',
 'tools/bright_human_compile.mjs','tools/bright_human_full_compile.mjs','tools/bright_human_sculpt_codec.mjs','tools/bright_human_factory_bases.mjs',
 'tools/bright_human_snapshot.mjs','tools/bright_human_geometry_metrics.mjs','tools/verify_historical_head_reference.mjs'];
if(sourceManifestFile!=='art/characters/sculpt/manifest.json')toolFiles.push('tools/replay_qualified_character_source.mjs','tools/bright_human_full_verify.mjs','tools/record_qualified_character_exports.mjs','tools/qualify_original_character.mjs');
const snapshots=[['authoring/full16.json',fullFile],['authoring/active-head.json',headFile],['authoring/qualified-character.json',qualifiedFile],['authoring/lids.json',lidFile]];
for(const actor of ['marc','claire']){
 const row=full.freshFullDependencies.find(row=>row.character===actor);assert(row);
 const pair=read(row.receipt.file);assert.equal(pair.sourceUnchanged,true);assert.equal(pair.sourceSHA256,full.characters[actor].source.blendSHA256);
 for(const [name,file]of [['fresh-pair.json',row.receipt.file],['human-sport.json',row.individualFull.file],['head-sculpt.json',row.historicalHead.file],['raw-full.json',row.rawFull.file]])snapshots.push([`full/${actor}/${name}`,file]);
 const fresh=head.sourceVerification.freshExports.find(row=>read(row.file).sources?.[actor]);assert(fresh);assert.equal(sha(fs.readFileSync(fresh.file)),fresh.sha256);snapshots.push([`head/${actor}.json`,fresh.file]);
}
const manifest={schema:1,kind:'recorded-independent-blender-character-exports-v1',
 scope:'Pinned saved-master Blender exports replayed against actual current HEAD/FULL consumers; no new Blender execution during replay',
 freshBlenderExecutedThisReplay:false,sources:{},tools:Object.fromEntries(toolFiles.map(file=>[file,sha(fs.readFileSync(path.join(root,file)))])),
 installed:Object.fromEntries(installedFiles.map(file=>[file,sha(fs.readFileSync(path.join(root,file)))])),exports:[]};
if(sourceManifestFile!=='art/characters/sculpt/manifest.json')manifest.sourceManifest={file:sourceManifestFile,sha256:manifest.installed[sourceManifestFile]};
assert.equal(head.packSHA256,manifest.installed['game3d/src/data/original-cartoon-head.json']);
for(const actor of ['marc','claire']){
 const source=full.characters[actor].source,file=source.blend;
 assert(!path.isAbsolute(file)&&file.startsWith('art/characters/')&&!/[\\:#?%]/.test(file)&&!file.split('/').includes('..'));
 assert.equal(sha(fs.readFileSync(path.join(root,file))),source.blendSHA256);manifest.sources[actor]={file,sha256:source.blendSHA256};
}
fs.mkdirSync(output,{recursive:true});
for(const [name,original]of snapshots){
 const bytes=fs.readFileSync(original),compressed=gzipSync(bytes,{level:9}),file=path.join(output,name+'.gz');
 fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,compressed,{flag:'wx'});
 manifest.exports.push({name,file:path.relative(root,path.resolve(file)).split(path.sep).join('/'),bytes:bytes.length,sha256:sha(bytes),gzipSHA256:sha(compressed)});
}
fs.writeFileSync(path.join(output,'recorded-exports.json'),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({status:'PASS_RECORDED_AUTHORING_EXPORTS_NOT_NEW_BLENDER_EXECUTION',file:path.join(output,'recorded-exports.json'),exports:manifest.exports.length,bytes:manifest.exports.reduce((sum,row)=>sum+fs.statSync(path.join(root,row.file)).size,0)}));
