import test from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {assemblyPlan,auditCurrentPin,auditFinalArtifact,assertCaseSourceBindings,
  assertReportFileLayout,compareAssemblyCase,createInputAudit,proveAssembly,validateCoverage,FINAL_ASSEMBLY_PIN} from './world_ab_final_assembly.mjs';

const pilot=process.env.TRAPEZE_AB_PILOT_ROOT||path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../trapeze-evidence/bright-human/world-ab-tool-pilot-04');
const reference=JSON.parse(await fs.readFile(path.join(pilot,'reference/world-ab.json'),'utf8'));
const replay=JSON.parse(await fs.readFile(path.join(pilot,'replay/world-ab.json'),'utf8'));
const old=reference.cases[0],next=replay.cases[0];

test('capture paths belong to their own genuine report and cannot borrow reference PNGs',()=>{
  assertReportFileLayout(reference,path.join(pilot,'reference/world-ab.json'));
  assertReportFileLayout(replay,path.join(pilot,'replay/world-ab.json'));
  const report=structuredClone(replay);report.cases[0].frames[0].file=old.frames[0].file;
  assert.throws(()=>assertReportFileLayout(report,path.join(pilot,'replay/world-ab.json')),/own report/);
});

test('the real immutable pilot04 compares six real PNG byte streams, not a fabricated final24',async()=>{
  assert.equal(reference.cases.length,1);assert.equal(replay.cases.length,1);
  const audit=createInputAudit();
  assertCaseSourceBindings(old,reference);assertCaseSourceBindings(next,replay);
  const result=await compareAssemblyCase(old,next,{audit});
  assert.equal(result.status,'CASE_MATCHED');assert.equal(result.frames.length,6);
  assert(result.frames.every(row=>row.image.bytes>0&&row.image.width===780&&row.image.height===1688));
  assert.equal((await audit.finish()).status,'UNCHANGED_BYTES_AT_START_AND_END');
});

test('the accepted five-file pin is checked against current actual tool bytes',async()=>{
  const audit=createInputAudit(),pin=await auditCurrentPin(audit);
  assert.equal(pin.sha256,FINAL_ASSEMBLY_PIN);assert.deepEqual(pin,reference.toolchain);
  assert.equal((await audit.finish()).files.length,5);
});

test('the real artifact inventory is verified with its derived count and pinned hidden-file policy',async()=>{
  const audit=createInputAudit(),artifact=await auditFinalArtifact(reference,null,audit);
  assert.equal(artifact.trackedFileCount,Object.keys(reference.artifactFiles).length);
  assert.equal(artifact.artifactSHA256,reference.artifactSHA256);
  assert(artifact.excludedHidden.includes('.nojekyll'));
  await audit.finish();
});

test('controls, fixtures, events and native input drift are each rejected',async()=>{
  for(const change of [row=>row.fixture.holdFrames++,row=>row.events[0].label='changed',row=>row.nativeInputs[0].trusted=false,row=>row.frames[0].snapshot.controls.exposure+=.01]){
    const candidate=structuredClone(next);change(candidate);
    await assert.rejects(compareAssemblyCase(old,candidate));
  }
});

test('all-domain hash rejects geometry changes even though the imported family comparator permits them',async()=>{
  const candidate=structuredClone(next);candidate.frames[0].snapshot.domains.geometry[0].attributes.position.sha256='0'.repeat(64);
  await assert.rejects(compareAssemblyCase(old,candidate),/All domains must match/);
});

test('unknown extra domains cannot escape the all-domain check',async()=>{
  const candidate=structuredClone(next);candidate.frames[0].snapshot.domains.futureDomain={changed:true};
  await assert.rejects(compareAssemblyCase(old,candidate),/All domains must match/);
});

test('missing/duplicated phase-view images and false 24-case coverage are rejected',async()=>{
  const missing=structuredClone(next);missing.frames.pop();await assert.rejects(compareAssemblyCase(old,missing),/Exactly ready/);
  const duplicate=structuredClone(next);duplicate.frames[1]=structuredClone(duplicate.frames[0]);await assert.rejects(compareAssemblyCase(old,duplicate),/Duplicate phase/);
  assert.throws(()=>validateCoverage(reference.cases,{final:true}),/24 matrix/);
  assert.throws(()=>validateCoverage([old,old],{final:true}),/Duplicate case/);
});

test('source declarations must actually bind each frame to the audited pipeline, seed and actor dataset',()=>{
  for(const change of [report=>report.sourceAudit.pipelineSHA256='0'.repeat(64),report=>report.sourceAudit.biomeSeeds.marina++,report=>report.actorSourceAudit.actors.marc.datasetSHA256='0'.repeat(64)]){
    const report=structuredClone(reference);change(report);assert.throws(()=>assertCaseSourceBindings(old,report));
  }
});

test('a changed PNG hash cannot pass even while all controls/domains remain genuine',async()=>{
  const candidate=structuredClone(next);candidate.frames[0].imageSHA256='0'.repeat(64);
  await assert.rejects(compareAssemblyCase(old,candidate),/sidecar|SHA256/i);
});

test('actual corrupted PNG bytes with an otherwise genuine copied sidecar are rejected',async()=>{
  const directory=await fs.mkdtemp(path.join(tmpdir(),'ab-assembly-png-'));
  try{
    const candidate=structuredClone(next),row=candidate.frames[0];
    row.file=path.join(directory,'corrupt.png');row.witnessFile=path.join(directory,'row.json');
    const original=await fs.readFile(next.frames[0].file);await fs.writeFile(row.file,Buffer.concat([original,Buffer.from([0])]));
    await fs.writeFile(row.witnessFile,JSON.stringify(row));
    await assert.rejects(compareAssemblyCase(old,candidate),/Real PNG SHA256/);
  }finally{await fs.rm(directory,{recursive:true,force:true});}
});

test('a forged artifact digest is rejected against actual build bytes',async()=>{
  const changed=structuredClone(reference);changed.artifactSHA256='0'.repeat(64);
  await assert.rejects(auditFinalArtifact(changed),/artifactSHA256/);
});

test('start/end byte readbacks catch input changes without altering any real capture',async()=>{
  const directory=await fs.mkdtemp(path.join(tmpdir(),'ab-assembly-watch-'));
  try{const file=path.join(directory,'temporary-input');await fs.writeFile(file,'before');const audit=createInputAudit();await audit.read(file);await fs.writeFile(file,'after');await assert.rejects(audit.finish(),/changed during proof/);}
  finally{await fs.rm(directory,{recursive:true,force:true});}
});

test('plan remains NOT_RUN and cannot relabel the one-case real pilot as FINAL24',async()=>{
  const plan=assemblyPlan();assert.equal(plan.status,'NOT_RUN');assert.equal(plan.expectedCases.length,24);assert.equal(plan.expectedImages,144);
  await assert.rejects(proveAssembly({final:path.join(pilot,'reference/world-ab.json'),marina:path.join(pilot,'replay/world-ab.json'),airshow:'/does/not/exist/04c/world-ab.json',regatta:'/does/not/exist/03b/world-ab.json'}),/FINAL coverageComplete/);
});
