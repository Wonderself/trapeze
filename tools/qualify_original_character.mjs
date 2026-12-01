// Join independent gates without treating a shared source header as body proof.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const args=process.argv.slice(2),option=k=>args.find(v=>v.startsWith(k+'='))?.slice(k.length+1),root=path.resolve(option('--root')||'.');
const sha=b=>createHash('sha256').update(b).digest('hex');
const load=file=>{assert(file,'Required independent report path');const bytes=fs.readFileSync(file);return{file,sha256:sha(bytes),data:JSON.parse(bytes)};};
const head=load(option('--head-report')),full=load(option('--full-report')),lids=load(option('--lid-report')),pairFiles=args.filter(v=>v.startsWith('--full-pair=')).map(v=>v.slice(12)),output=option('--output');
assert(output&&pairFiles.length===2,'Output and two actual fresh FULL export-pair receipts required');
const packFile=path.join(root,'game3d/src/data/original-cartoon-head.json'),pack=load(packFile),profile=load(path.join(root,'game3d/src/data/active-head-profile.json'));
assert.equal(profile.data.kind,'authored-cartoon-head-v1');assert.equal(profile.data.diagnosticOnly,false);assert.equal(profile.data.sourceStatus,'SAVED_EDITABLE_MASTER');
assert.equal(head.data.status,'PASS');assert.equal(head.data.kind,'actual-authored-cartoon-head-consumption');assert.equal(head.data.packSHA256,pack.sha256);assert.equal(head.data.sourceVerification.status,'PASS');assert.equal(head.data.sourceVerification.freshBlenderExportCount,2);assert.equal(head.data.sourceVerification.savedMasterHashesChecked,true);assert.equal(head.data.sourceVerification.pairedFullAndHistoricalReferenceChecked,true);
assert.equal(full.data.status,'PASS');assert.equal(full.data.headMode,'authored-cartoon-head-v1');assert.equal(full.data.poseCases,16);assert.equal(full.data.activeHeadSourceVerification.sha256,head.sha256);assert.equal(full.data.activeHeadSourceVerification.packSHA256,pack.sha256);assert.equal(full.data.conservedSourceVerification.status,'PASS_HISTORICAL_REFERENCE_NOT_ACTIVE');
const flags=full.data.verificationArgs;assert(Array.isArray(flags),'FULL report must record its exact executed verification arguments');
for(const required of ['--require-source-files','--require-casting','--require-render-rig=21'])assert(flags.includes(required),'Mandatory full source/physical gate: '+required);assert(!flags.includes('--prototype-active-head'));
const manifestFlag=flags.find(v=>v.startsWith('--source-manifest='));assert(manifestFlag,'Explicit actual shared-master manifest required');const manifest=load(manifestFlag.slice('--source-manifest='.length));
const actualFull=load(path.join(root,'game3d/src/data/human-sport.json')),actualHistorical=load(path.join(root,'game3d/src/data/human-sculpt.json'));
const pairs=pairFiles.map(load),freshFull=[];
for(const [i,character]of ['marc','claire'].entries()){
 const source=head.data.characters[character].source;assert.equal(full.data.characters[character].source.blendSHA256,source.blendSHA256);assert(full.data.sourceFilesValidated.some(row=>row.character===character&&row.sha256===source.blendSHA256));
 const pair=pairs.find(p=>p.data.sourceSHA256===source.blendSHA256);assert(pair,'Real fresh FULL export-pair receipt for '+character);assert.equal(pair.data.kind,'same-source-full-human-export-pair');assert.equal(pair.data.sourceUnchanged,true);
 const dir=path.dirname(pair.file),body=load(path.join(dir,'human-sport.json')),historical=load(path.join(dir,'head-sculpt.json'));
 assert.equal(pair.data.outputs['human-sport.json'].sha256,body.sha256);assert.equal(pair.data.outputs['head-sculpt.json'].sha256,historical.sha256);
 assert.deepEqual(actualFull.data.characters[character],body.data.characters[character],'Actual FULL actor is exactly the freshly exported native source geometry, not relabelled old data');assert.deepEqual(actualHistorical.data.characters[character],historical.data.characters[character],'Actual historical patch is exactly the freshly exported native reference');
 assert(pair.data.commands.some(command=>command[0]==='blender'&&command.some(v=>v.endsWith('bright_human_full_export.py'))),'Receipt must record the real independent Blender FULL export');
 freshFull.push({character,file:pair.file,sha256:pair.sha256,sourceSHA256:source.blendSHA256,body:{file:body.file,sha256:body.sha256},historicalReference:{file:historical.file,sha256:historical.sha256},commands:pair.data.commands});
}
const freshHeads=head.data.sourceVerification.freshExports.map(entry=>{const item=load(entry.file);assert.equal(item.sha256,entry.sha256);assert.equal(item.data.exporterSHA256,head.data.sourceVerification.exporterSHA256);return{file:item.file,sha256:item.sha256,source:item.data.sources};});assert.equal(freshHeads.length,2);
assert.equal(lids.data.status,'PASS');assert.equal(lids.data.sourceFiles['game3d/src/data/original-cartoon-head.json'],pack.sha256,'Actual full eight-case globe proof must name this exact installed pack');
for(const character of ['marc','claire']){const actor=lids.data.characters[character],cases=actor.cases.filter(row=>row.kind==='full-closure');assert.equal(cases.length,8);assert.equal(actor.status,'PASS');assert(cases.every(row=>row.status==='PASS'&&row.eyes.length===2&&row.eyes.every(eye=>eye.globeVisible===0&&eye.samples>0)));assert(actor.cases[0].eyes.every(eye=>eye.globeVisible>0),'Open-eye controls must really see both globes');}
const result={schema:1,kind:'qualified-original-character-source-and-physical-gates',status:'PASS',headMode:'authored-cartoon-head-v1',packSHA256:pack.sha256,
 scope:'Active original head source consumption + independently fresh FULL and historical reference consumption + all16 unchanged physical poses + actual eight-combination closed globes',
 dependencies:{activeHead:{file:head.file,sha256:head.sha256},full:{file:full.file,sha256:full.sha256,verificationArgs:flags},actualGlobeClosure:{file:lids.file,sha256:lids.sha256},sourceManifest:{file:manifest.file,sha256:manifest.sha256},newHeadBlenderExports:freshHeads,freshFullBlenderPairs:freshFull,
 actualFullPack:{file:actualFull.file,sha256:actualFull.sha256},actualHistoricalReferencePack:{file:actualHistorical.file,sha256:actualHistorical.sha256}},
 limits:['Native artistic acceptance and GPU/profile/portrait publication gates remain separate; this receipt does not substitute for them']};
assert(!fs.existsSync(output),'Write a fresh qualified receipt');fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:'PASS',output,sha256:sha(fs.readFileSync(output)),packSHA256:pack.sha256,fullReportSHA256:full.sha256,newHeadExportSHA256:freshHeads.map(v=>v.sha256)}));
