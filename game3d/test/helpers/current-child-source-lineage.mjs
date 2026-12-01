// Source-precondition migration only. The original unposed child bind fixture,
// all geometry/UV/weight/bind/pose/ray/normal assertions and their limits remain
// unchanged. A new hair-only master may inherit that same body witness ONLY
// through the independently qualified same-body source chain below.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {validateCharacterRenderProfile} from '../../src/character-render-profile-contract.js';

const ROOT=fileURLToPath(new URL('../../../',import.meta.url));
const FAMILY='art/characters/swift-13/source-verification/';
const REPLAY=FAMILY+'recorded-exports.json';
const sha=b=>createHash('sha256').update(b).digest('hex');
// Independent known Azure12/C10 body/reference fingerprints, derived from the
// published6f9f9af inputs. They cover every FULL actor field except the actual
// saved-master source header, including normals, UVs, bind and skin weights.
export const RETAINED_CHILD_BODY_BASELINE=Object.freeze({
 marc:Object.freeze({master:'644939452e133f476f10fdda6f762ad44e8c4a04f739932123af269c17a2b777',full:'3c29166d38e83c978fb8b95a5aba8f988f77acc269d65096fb389c58aa208e70',reference:'79935c424088dd02d30f392c69066e5b7acde421a1f704b314c98aaf95e2b6d9'}),
 claire:Object.freeze({master:'1337b6d59717ba455bc27419178e0f86b02180ee7f77467a859b0e3dcc56630f',full:'6bac4389d90e2cf9c4c5f72e8b1f28f4fe4dfc5c437204292cce220cf995ae8e',reference:'054a9c25888722db015ef6544eb40e2bd0745f895646c1b3596d519eeacde57e'}),
});
const fingerprint=value=>sha(Buffer.from(JSON.stringify(value)));
function portable(root,relative){
 assert(typeof relative==='string'&&!path.isAbsolute(relative)&&!/[\\:#?%]/.test(relative)&&!relative.split('/').includes('..'),'Portable current source lineage path');
 const file=path.resolve(root,relative);assert(file.startsWith(path.resolve(root)+path.sep),'Current source lineage escaped repository');return file;
}
// Pixel14's public CLI combines two qualifications. This unchanged body fixture
// belongs to its explicitly retained FULL21 reference, whose original executable
// is archived byte-for-byte. Keep the recorded pin; only its namespace changes.
export function qualifiedPhysicalToolPath(relative,profile){
 if(profile?.id!=='pixel14-voxel-v1'&&profile?.mode!=='pixel')return relative;
 const checked=validateCharacterRenderProfile(profile);
 assert.equal(checked.id,'pixel14-voxel-v1');assert.equal(checked.mode,'pixel');
 return relative==='tools/bright_human_full_verify.mjs'?'tools/bright_human_full_reference_verify.mjs':relative;
}
export function verifyQualifiedPhysicalTool(relative,expected,readBytes,profile){
 const actual=qualifiedPhysicalToolPath(relative,profile);
 assert.equal(sha(readBytes(actual)),expected,'Qualified physical-reference source tool changed: '+actual);
 return actual;
}
export function readCurrentChildLineage(character,{repositoryRoot=ROOT}={}){
 const root=path.resolve(repositoryRoot),bytes=rel=>fs.readFileSync(portable(root,rel)),read=rel=>JSON.parse(bytes(rel));
 const packFile='game3d/src/data/original-cartoon-head.json',fullFile='game3d/src/data/human-sport.json',referenceFile='game3d/src/data/human-sculpt.json';
 const pack=read(packFile);assert.equal(pack.sourceExports?.recordedReplayManifest,REPLAY,'Only the explicit Swift13 hair-source lineage may replace the old master precondition');
 const recorded=read(REPLAY);assert.equal(recorded.kind,'recorded-independent-blender-character-exports-v1');assert.equal(recorded.freshBlenderExecutedThisReplay,false);
 for(const rel of [packFile,fullFile,referenceFile])assert.equal(sha(bytes(rel)),recorded.installed?.[rel],'Actual current source lineage input changed: '+rel);
 assert.equal(recorded.sourceManifest?.file,FAMILY+'manifest.json');assert.equal(sha(bytes(recorded.sourceManifest.file)),recorded.sourceManifest.sha256,'Actual current source master manifest changed');
 assert.equal(recorded.installed[recorded.sourceManifest.file],recorded.sourceManifest.sha256,'Current source master manifest is outside the qualified closure');
 const profileFile=portable(root,'game3d/src/character-render-profile.json');
 const profile=fs.existsSync(profileFile)?JSON.parse(fs.readFileSync(profileFile)):null;
 for(const [rel,expected]of Object.entries(recorded.tools))verifyQualifiedPhysicalTool(rel,expected,bytes,profile);
 const exports=new Map(recorded.exports.map(row=>[row.name,row]));
 const load=name=>{
  const row=exports.get(name);assert(row&&row.file.startsWith(FAMILY),'Independent current source export missing: '+name);assert(row.bytes>0&&row.bytes<32*1024*1024);
  const compressed=bytes(row.file);assert.equal(sha(compressed),row.gzipSHA256,'Independent source gzip changed');const value=gunzipSync(compressed,{maxOutputLength:row.bytes});assert.equal(value.length,row.bytes);assert.equal(sha(value),row.sha256,'Independent source export bytes changed');return{value:JSON.parse(value),sha256:row.sha256};
 };
 const full=read(fullFile),reference=read(referenceFile),saved=read(recorded.sourceManifest.file),master=pack.sources?.[character];assert(master);
 const actualMasterSHA256=sha(bytes(master.blend));
 return{character,activeReplay:pack.sourceExports.recordedReplayManifest,activePackSHA256:sha(bytes(packFile)),fullPackSHA256:sha(bytes(fullFile)),referencePackSHA256:sha(bytes(referenceFile)),sourceManifestSHA256:recorded.sourceManifest.sha256,activeSource:master,actualMasterSHA256,savedSource:saved.files.find(row=>row.character===character),recordedSource:recorded.sources[character],fullActor:full.characters[character],referenceActor:reference.characters[character],referenceSource:reference.sources[character],head:load('authoring/active-head.json'),full:load('authoring/full16.json'),lids:load('authoring/lids.json'),qualified:load('authoring/qualified-character.json'),freshFull:load('full/'+character+'/human-sport.json'),freshReference:load('full/'+character+'/head-sculpt.json'),freshPair:load('full/'+character+'/fresh-pair.json')};
}
export function verifyRetainedChildLineage(facts,currentSource,baselineActor){
 const {character}=facts,known=RETAINED_CHILD_BODY_BASELINE[character];assert(known);
 assert.equal(baselineActor.sourceBlendSHA256,known.master,'The original child source witness remains explicitly historical');
 assert.equal(facts.activeReplay,REPLAY);
 const master=facts.activeSource;
 assert(master.blend.startsWith('art/characters/swift-13/original-hair/'+character+'/'),'Only saved hair-only masters qualify this lineage');
 assert.equal(currentSource.blend,master.blend);assert.equal(currentSource.blendSHA256,master.blendSHA256,'Actual rendered FULL source differs from the current source master');assert.equal(facts.actualMasterSHA256,master.blendSHA256,'Actual saved current master bytes differ');
 for(const source of [facts.recordedSource,facts.savedSource]){assert.equal(source.file,master.blend);assert.equal(source.sha256,master.blendSHA256);}
 assert.deepEqual(facts.savedSource.retainedFromMaster,{file:baselineActor.canonicalBlend,sha256:known.master},'Hair-only master must preserve the exact known old body source lineage');
 assert.equal(facts.fullActor.source.blend,master.blend);assert.equal(facts.fullActor.source.blendSHA256,master.blendSHA256);assert.equal(facts.referenceSource.blend,master.blend);assert.equal(facts.referenceSource.blendSHA256,master.blendSHA256);
 const {source,...body}=facts.fullActor;
 assert.equal(fingerprint(body),known.full,'Every non-source body/garment/bind/normal field must remain the known independent Azure12 source');
 assert.equal(fingerprint(facts.referenceActor),known.reference,'The complete historical reference must remain the known independent source');
 const q=facts.qualified.value,h=facts.head.value,f=facts.full.value,l=facts.lids.value,pair=facts.freshPair.value;
 assert.equal(q.kind,'qualified-original-character-source-and-physical-gates');assert.equal(q.status,'PASS');assert.equal(q.packSHA256,facts.activePackSHA256);
 assert.equal(q.dependencies.actualFullPack.sha256,facts.fullPackSHA256);assert.equal(q.dependencies.actualHistoricalReferencePack.sha256,facts.referencePackSHA256);
 assert.equal(q.dependencies.activeHead.sha256,facts.head.sha256);assert.equal(q.dependencies.full.sha256,facts.full.sha256);
 assert.equal(q.dependencies.sourceManifest.file,FAMILY+'manifest.json');assert.equal(q.dependencies.sourceManifest.sha256,facts.sourceManifestSHA256);assert.equal(q.dependencies.actualGlobeClosure.sha256,facts.lids.sha256);
 assert.equal(h.status,'PASS');assert.equal(h.packSHA256,facts.activePackSHA256);assert.equal(h.sourceVerification.savedMasterHashesChecked,true);assert.equal(h.sourceVerification.pairedFullAndHistoricalReferenceChecked,true);assert.equal(h.sourceVerification.freshBlenderExportCount,2);assert.equal(h.characters[character].source.blend,master.blend);assert.equal(h.characters[character].source.blendSHA256,master.blendSHA256);
 assert.equal(f.status,'PASS');assert.equal(f.poseCases,16);assert.equal(f.activeHeadSourceVerification.sha256,facts.head.sha256);assert.equal(f.characters[character].source.blend,master.blend);assert.equal(f.characters[character].source.blendSHA256,master.blendSHA256);
 assert.equal(l.kind,'actual-four-target-lid-occlusion');assert.equal(l.status,'PASS');assert.equal(l.characters[character].status,'PASS');assert.equal(l.characters[character].source.blend,master.blend);assert.equal(l.characters[character].source.blendSHA256,master.blendSHA256);
 for(const required of ['--require-casting','--require-source-files','--require-render-rig=21'])assert(f.verificationArgs.includes(required));
 assert.equal(pair.kind,'same-source-full-human-export-pair');assert.equal(pair.sourceUnchanged,true);assert.equal(pair.sourceSHA256,master.blendSHA256);
 assert.equal(pair.outputs['human-sport.json'].sha256,facts.freshFull.sha256);assert.equal(pair.outputs['head-sculpt.json'].sha256,facts.freshReference.sha256);
 assert.deepEqual(facts.freshFull.value.characters[character],facts.fullActor,'Body must be the actual independent current-master export');assert.deepEqual(facts.freshReference.value.characters[character],facts.referenceActor,'Historical reference must be independently exported from the same new master');
 return{policy:'swift13-hair-only-same-body-lineage-v1',character,currentSourceSHA256:master.blendSHA256,historicalBodySourceSHA256:known.master,qualifiedPackSHA256:facts.activePackSHA256};
}
export function assertCurrentChildSourceLineage(hero,baselineActor){
 const source=hero.userData.wardrobe.authoredSource,known=RETAINED_CHILD_BODY_BASELINE[hero.userData.char];assert(known);assert.equal(baselineActor.sourceBlendSHA256,known.master);
 if(source.blendSHA256===known.master){assert.equal(source.blend,baselineActor.canonicalBlend,'Historical source path remains exact');return{policy:'historical-exact-child-master-v1',character:hero.userData.char,currentSourceSHA256:known.master};}
 return verifyRetainedChildLineage(readCurrentChildLineage(hero.userData.char),source,baselineActor);
}
