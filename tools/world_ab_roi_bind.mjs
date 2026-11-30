// CPU-only: rebind explicitly root-approved BASE rectangles to exact A/B PNGs.
// No renderer, automatic segmentation, inferred ROI, or input report mutation.
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {hashAB,assertABFrame,WORLD_AB_TOOLCHAIN_FILES} from './world_ab_protocol.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
async function load(file){const p=path.resolve(file),bytes=await readFile(p);return{path:p,sha256:sha(bytes),data:JSON.parse(bytes)};}
function rows(report){const result=new Map();for(const record of report.cases){assert.equal(record.status,'CAPTURED');for(const frame of record.frames){const id=[record.spec.id,frame.phase,frame.view].join('|');assert(!result.has(id),'Duplicate captured frame');result.set(id,{record,frame});}}return result;}
async function png(frame){const bytes=await readFile(frame.file);assert.equal(sha(bytes),frame.imageSHA256,'Actual PNG differs from captured SHA');assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');return{sha256:frame.imageSHA256,size:[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]};}
async function toolchain(){const files={};for(const name of WORLD_AB_TOOLCHAIN_FILES){const bytes=await readFile(path.join(root,name));files[name]={sha256:sha(bytes),bytes:bytes.length};}return{files,sha256:hashAB(files)};}

export async function main(argv=process.argv.slice(2)){
 const opts={};for(let i=0;i<argv.length;i++){assert(argv[i].startsWith('--'));const name=argv[i].slice(2);assert(['policy','reference','candidate','stage','out'].includes(name)&&!opts[name],'Unknown/duplicate option');opts[name]=argv[++i];assert(opts[name]);}
 assert(Object.keys(opts).length===5,'Use --policy ROOT_POLICY.json --reference before/world-ab.json --candidate after/world-ab.json --stage STAGE --out NEW.json');
 const policy=await load(opts.policy),p=policy.data;assert.equal(p.schema,1);assert.equal(p.kind,'root-approved-base-rectangles');assert.equal(p.status,'ROOT_VALIDATED','No semantic rectangle may be inherited before root validates its actual crops');assert.equal(p.validatedBy,'root');assert(p.validationEvidence?.length);assert(p.allowedStages.includes(opts.stage),'Root has not authorized ROI reuse for this stage');
 const base=await load(p.baseReport.path),before=await load(opts.reference),after=await load(opts.candidate);assert.equal(base.sha256,p.baseReport.sha256,'Approved BASE report changed');assert.equal(base.data.status,'CAPTURED_REFERENCE');assert.equal(base.data.coverageComplete,true);assert.equal(base.data.cases.length,24);assert.equal(after.data.status,'CONTROLS_MATCHED');assert.deepEqual(after.data.failures,[]);assert.equal(after.data.family,p.stageFamilies[opts.stage]);assert.equal(after.data.schema,2);assert.equal(before.data.schema,2);assert.equal(base.data.schema,2);
 const capturedReference=await load(after.data.reference);assert.equal(capturedReference.sha256,before.sha256,'This candidate did not compare against the supplied exact reference');
 assert.deepEqual(base.data.toolchain,before.data.toolchain);assert.deepEqual(before.data.toolchain,after.data.toolchain);const pin=await toolchain();assert.equal(pin.sha256,after.data.toolchain.sha256,'Current imported comparison contract differs from capture pin');assert.deepEqual(pin.files,after.data.toolchain.files);
 assert.deepEqual(base.data.actorSourceAudit,before.data.actorSourceAudit);assert.deepEqual(before.data.actorSourceAudit,after.data.actorSourceAudit);
 const b=rows(base.data),old=rows(before.data),next=rows(after.data),bound=[],skipped=[];
 for(const regionFrame of p.frames){
  const id=[regionFrame.caseId,regionFrame.phase,regionFrame.view].join('|'),reference=b.get(id);assert(reference,'Approved rectangle refers to an absent BASE frame');
  const basePNG=await png(reference.frame);assert.equal(basePNG.sha256,regionFrame.basePNG_SHA256);assert.deepEqual(basePNG.size,regionFrame.size);
  if(!next.has(id)){skipped.push({caseId:regionFrame.caseId,phase:regionFrame.phase,view:regionFrame.view,reason:'Candidate subset does not measure this approved frame'});continue;}
  assert(old.has(id));const a=old.get(id),z=next.get(id);assert.equal(z.frame.status,'CONTROLS_WITNESSED');assert.equal(z.frame.comparison?.comparable,true);assert.deepEqual(a.record.spec,z.record.spec);assertABFrame(a.frame.snapshot,z.frame.snapshot,after.data.family);
  const controlSHA256=hashAB(reference.frame.snapshot.controls);assert.equal(hashAB(a.frame.snapshot.controls),controlSHA256,'Approved BASE coordinates cannot move to changed camera/pose/actor controls');assert.equal(hashAB(z.frame.snapshot.controls),controlSHA256);assert.equal(hashAB(reference.frame.snapshot.domains.geometry),hashAB(a.frame.snapshot.domains.geometry),'This root approval requires unchanged geometry');assert.equal(hashAB(a.frame.snapshot.domains.geometry),hashAB(z.frame.snapshot.domains.geometry));
  const aPNG=await png(a.frame),zPNG=await png(z.frame);assert.deepEqual(aPNG.size,basePNG.size);assert.deepEqual(zPNG.size,basePNG.size);
  for(const region of regionFrame.regions){assert(p.allowedRoles.includes(region.role));assert(region.notes?.length);assert.equal(region.box.length,4);assert(region.box.every(Number.isInteger));const[x0,y0,x1,y1]=region.box;assert(0<=x0&&x0<x1&&x1<=basePNG.size[0]&&0<=y0&&y0<y1&&y1<=basePNG.size[1]);}
  bound.push({caseId:regionFrame.caseId,phase:regionFrame.phase,view:regionFrame.view,size:basePNG.size,referenceSHA256:aPNG.sha256,candidateSHA256:zPNG.sha256,basePNG_SHA256:basePNG.sha256,approvedBaseControlsSHA256:controlSHA256,regions:regionFrame.regions,contrastPairs:[],bindingNote:'Exact root-approved BASE pixel coordinates retained. Both actual pair PNG SHA/dimensions revalidated and explicitly retied. No mask or new semantic boundary inferred.'});
 }
 assert(bound.length,'No approved common frame to bind');
 const out=path.resolve(opts.out);await assert.rejects(readFile(out),{code:'ENOENT'},'Use a fresh bound ROI file');
 const result={schema:1,status:'ROOT_VALIDATED',validatedBy:'root',validationEvidence:p.validationEvidence+' Explicit coordinate reuse for '+opts.stage+' under unchanged camera/pose/actor/geometry, bound to both actual pair SHA; source policy SHA '+policy.sha256+'.',coordinateConvention:p.coordinateConvention,frames:bound,binding:{schema:1,stage:opts.stage,family:after.data.family,policy:{path:policy.path,sha256:policy.sha256},baseReport:{path:base.path,sha256:base.sha256},referenceReport:{path:before.path,sha256:before.sha256},candidateReport:{path:after.path,sha256:after.sha256},toolchainSHA256:pin.sha256,bindingToolSHA256:sha(await readFile(fileURLToPath(import.meta.url))),approvedFrames:p.frames.length,boundFrames:bound.length,boundRegions:bound.reduce((n,f)=>n+f.regions.length,0),skippedCandidateSubsetFrames:skipped,scope:p.scope,artReview:'NOT AUTOMATED'}};
 for(const input of[policy,base,before,after,capturedReference])assert.equal(sha(await readFile(input.path)),input.sha256,'Input changed during CPU binding');assert.equal((await toolchain()).sha256,pin.sha256);
 await mkdir(path.dirname(out),{recursive:true});await writeFile(out,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({out,stage:opts.stage,boundFrames:bound.length,boundRegions:result.binding.boundRegions,skippedCandidateSubsetFrames:skipped.length,status:'ROOT_VALIDATED_COORDINATES_RETIED_TO_EXACT_PAIR'},null,2));return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await main();
