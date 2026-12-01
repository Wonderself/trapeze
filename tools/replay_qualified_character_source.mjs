// Recompute actual consumers from pinned, independently exported Blender data.
// This is a replay of recorded authoring exports, never a new Blender CI run.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const defaultRoot=path.resolve(fileURLToPath(new URL('../',import.meta.url)));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export function recordedSourceManifestFile(pack){
 const current=pack?.sourceExports?.recordedReplayManifest;
 if(current===undefined)return'art/characters/cartoon-10/source-verification/recorded-exports.json';
 assert.equal(typeof current,'string','Explicit recorded source manifest path');
 assert(/^art\/characters\/[a-z0-9][a-z0-9-]*\/source-verification\/recorded-exports\.json$/.test(current),'Portable versioned recorded source manifest path');
 return current;
}
export function replayQualifiedCharacterSource(args,{repositoryRoot=defaultRoot}={}){
 const root=path.resolve(repositoryRoot);
 const relativeFile=value=>{
 assert.equal(typeof value,'string');
 assert(value&&!path.isAbsolute(value)&&!/[\\:#?%]/.test(value)&&!value.split('/').includes('..'),'Portable source record path');
 return path.join(root,value);
 };
 const originalFile=path.join(root,'game3d/src/data/original-cartoon-head.json');
 const activePack=fs.existsSync(originalFile)?JSON.parse(fs.readFileSync(originalFile,'utf8')):null;
 const manifestFile=recordedSourceManifestFile(activePack);
 const manifestBytes=fs.readFileSync(relativeFile(manifestFile)),manifest=JSON.parse(manifestBytes);
 assert.equal(manifest.kind,'recorded-independent-blender-character-exports-v1');
 assert.equal(manifest.freshBlenderExecutedThisReplay,false);
 assert.deepEqual(Object.keys(manifest.sources).sort(),['claire','marc']);
 const sourceManifestFile=manifest.sourceManifest?.file||'art/characters/sculpt/manifest.json';
 if(manifest.sourceManifest){
  assert(/^art\/characters\/[a-z0-9][a-z0-9-]*\/source-verification\/manifest\.json$/.test(sourceManifestFile),'Portable versioned saved-master manifest path');
  assert.equal(hash(fs.readFileSync(relativeFile(sourceManifestFile))),manifest.sourceManifest.sha256,'Current saved-master manifest changed');
  assert.equal(manifest.installed[sourceManifestFile],manifest.sourceManifest.sha256,'Saved-master manifest must belong to the installed source closure');
 }
 for(const row of Object.values(manifest.sources))assert.equal(hash(fs.readFileSync(relativeFile(row.file))),row.sha256,'Actual saved master must match its independent export');
 for(const [file,expected]of Object.entries({...manifest.tools,...manifest.installed}))assert.equal(hash(fs.readFileSync(relativeFile(file))),expected,'Recorded source dependency changed: '+file);
 const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'trapeze-recorded-source-'));
 const records=new Map();
 try{
  for(const row of manifest.exports){
   assert(!records.has(row.name),'Unique recorded source artifact');
   assert(row.bytes>0&&row.bytes<32*1024*1024,'Bounded source artifact');
   const compressed=fs.readFileSync(relativeFile(row.file));
   assert.equal(hash(compressed),row.gzipSHA256,'Exact recorded gzip bytes');
   const bytes=gunzipSync(compressed,{maxOutputLength:row.bytes});
   assert.equal(bytes.length,row.bytes);assert.equal(hash(bytes),row.sha256,'Exact independent Blender export bytes');
   const local=path.join(temporary,row.name);
   assert(local.startsWith(temporary+path.sep)&&!row.name.split(/[\\/]/).includes('..'));
   fs.mkdirSync(path.dirname(local),{recursive:true});fs.writeFileSync(local,bytes,{flag:'wx'});records.set(row.name,local);
  }
  const fullReport=JSON.parse(fs.readFileSync(records.get('authoring/full16.json'))),headReport=JSON.parse(fs.readFileSync(records.get('authoring/active-head.json')));
  assert.equal(fullReport.status,'PASS');assert.equal(fullReport.poseCases,16);
  assert.equal(headReport.status,'PASS');assert.equal(headReport.sourceVerification.status,'PASS');
  assert.equal(headReport.sourceVerification.freshBlenderExportCount,2);
  assert.equal(headReport.sourceVerification.savedMasterHashesChecked,true);
  assert.equal(headReport.sourceVerification.pairedFullAndHistoricalReferenceChecked,true);
  assert.equal(headReport.packSHA256,manifest.installed['game3d/src/data/original-cartoon-head.json']);
  const qualified=JSON.parse(fs.readFileSync(records.get('authoring/qualified-character.json'))),lids=JSON.parse(fs.readFileSync(records.get('authoring/lids.json')));
  assert.equal(qualified.kind,'qualified-original-character-source-and-physical-gates');assert.equal(qualified.status,'PASS');
  assert.equal(qualified.dependencies.full.sha256,hash(fs.readFileSync(records.get('authoring/full16.json'))));
  assert.equal(qualified.dependencies.activeHead.sha256,hash(fs.readFileSync(records.get('authoring/active-head.json'))));
  assert.equal(qualified.dependencies.actualGlobeClosure.sha256,hash(fs.readFileSync(records.get('authoring/lids.json'))));
  assert.equal(lids.status,'PASS');assert.equal(lids.sourceFiles['game3d/src/data/original-cartoon-head.json'],headReport.packSHA256);
  const run=argv=>{
   const result=spawnSync(process.execPath,argv,{cwd:root,stdio:'inherit'});
   if(result.error)throw result.error;
   assert.equal(result.status,0,'Actual source consumer replay failed');
  };
  const headProof=path.join(temporary,'actual-head-replay.json');
  run(['tools/verify_original_head.mjs','--root='+root,'--master-root='+root,
   '--fresh='+records.get('head/marc.json'),'--fresh='+records.get('head/claire.json'),
   '--recorded-source-replay','--report='+headProof]);
  const explicit=args.filter(value=>!value.startsWith('--active-head-proof=')&&!value.startsWith('--fresh-full-pair=')&&!value.startsWith('--source-manifest='));
  for(const flag of ['--require-source-files','--require-casting','--require-render-rig=21'])if(!explicit.includes(flag))explicit.push(flag);
  run(['tools/bright_human_full_verify.mjs',...explicit,
   '--source-manifest='+sourceManifestFile,'--active-head-proof='+headProof,
   '--fresh-full-pair=marc='+records.get('full/marc/fresh-pair.json'),
   '--fresh-full-pair=claire='+records.get('full/claire/fresh-pair.json'),
   '--recorded-source-replay='+manifestFile,'--recorded-source-manifest-sha256='+hash(manifestBytes)]);
 }finally{
  fs.rmSync(temporary,{recursive:true,force:true});
 }
}
