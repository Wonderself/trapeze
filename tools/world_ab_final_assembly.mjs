// CPU-only final assembly check. Never records, renders, builds, or edits inputs.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import * as fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {assertABFrame, hashAB, makeABActorSourceWitness, worldABMatrix,
  WORLD_AB_SCHEMA, WORLD_AB_PHASES, WORLD_AB_TOOLCHAIN_FILES} from './world_ab_protocol.mjs';

const here=fileURLToPath(import.meta.url), toolRoot=path.resolve(path.dirname(here),'..');
export const FINAL_ASSEMBLY_PIN='710db68022428ef9309d87eca53cd844a402defefec9e43f6879df1fea2b3d7d';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const hex=value=>typeof value==='string'&&/^[0-9a-f]{64}$/.test(value);
const views=['game','face'], phases=[...WORLD_AB_PHASES], shows=['marina','airshow','regatta'];
const sourceNames=['game3d/src/scene.js','game3d/src/environment-profiles.js','game3d/src/environment-biomes.js','game3d/src/environment-geology.json','game3d/src/environment-assets.json','art/environments/biomes.source.json'];

async function digestFile(file){
  const hash=createHash('sha256');let bytes=0;
  for await(const chunk of createReadStream(file)){hash.update(chunk);bytes+=chunk.length;}
  return{sha256:hash.digest('hex'),bytes};
}
export function createInputAudit(){
  const watched=new Map();
  return{
    async read(file){
      const resolved=await fs.realpath(path.resolve(file)),stat=await fs.stat(resolved);
      assert(stat.isFile(),'Expected an actual input file: '+resolved);
      const bytes=await fs.readFile(resolved),record={file:resolved,sha256:sha(bytes),bytes:bytes.length};
      if(watched.has(resolved))assert.deepEqual(record,watched.get(resolved),'Input changed between reads: '+resolved);
      watched.set(resolved,record);return bytes;
    },
    async json(file){return JSON.parse((await this.read(file)).toString('utf8'));},
    async finish(){
      for(const row of watched.values())assert.deepEqual(await digestFile(row.file),{sha256:row.sha256,bytes:row.bytes},'Input changed during proof: '+row.file);
      return{status:'UNCHANGED_BYTES_AT_START_AND_END',files:[...watched.values()].sort((a,b)=>a.file.localeCompare(b.file))};
    },
    has(file){return watched.has(path.resolve(file));},
  };
}

export async function auditCurrentPin(audit=createInputAudit()){
  const entries=await Promise.all(WORLD_AB_TOOLCHAIN_FILES.map(async name=>{const bytes=await audit.read(path.join(toolRoot,name));return[name,{sha256:sha(bytes),bytes:bytes.length}];}));
  const files=Object.fromEntries(entries),pin={schema:1,files,sha256:hashAB(files)};
  assert.equal(pin.sha256,FINAL_ASSEMBLY_PIN,'The current five-file toolchain is not the accepted schema2 pin');
  return pin;
}

export function validateCoverage(cases,{show=null,final=false}={}){
  assert(Array.isArray(cases),'Report cases must be an array');
  const expected=worldABMatrix(show?{shows:[show]}:{}),ids=cases.map(row=>row.spec?.id);
  assert.equal(new Set(ids).size,ids.length,'Duplicate case ID cannot establish coverage');
  assert.deepEqual([...ids].sort(),expected.map(row=>row.id).sort(),final?'FINAL must contain exactly the 24 matrix cases':'Selected reference must contain exactly eight cases of '+show);
  const byID=new Map(expected.map(row=>[row.id,row]));
  for(const row of cases)assert.deepEqual(row.spec,byID.get(row.spec.id),'Case specification differs from worldABMatrix: '+row.spec.id);
  return expected;
}

function frameMap(record){
  assert.equal(record.status,'CAPTURED','Case is not a completed capture: '+record.spec?.id);
  assert.deepEqual(record.fixture?.views,views,'Both game and face views are required');
  assert.equal(record.frames?.length,6,'Exactly ready/air/catch × game/face are required');
  const map=new Map();
  for(const frame of record.frames){
    const key=frame.phase+'/'+frame.view;
    assert(phases.includes(frame.phase)&&views.includes(frame.view),'Unknown phase/view: '+key);
    assert(!map.has(key),'Duplicate phase/view: '+key);map.set(key,frame);
    assert.equal(frame.status,'CONTROLS_WITNESSED','Frame is not witnessed');
    assert.equal(frame.snapshot?.phase,frame.phase);assert.equal(frame.snapshot?.view,frame.view);
    const c=frame.snapshot.controls;
    assert.equal(c.caseId,record.spec.id);assert.equal(c.phase,frame.phase);assert.equal(c.view,frame.view);
    assert.equal(c.quality.preset,record.spec.preset);assert.equal(c.viewport.width,record.spec.viewport.width);assert.equal(c.viewport.height,record.spec.viewport.height);
    assert.equal(frame.snapshot.observed.contexts,1,'Capture requires the single real renderer');
    assert(Number.isFinite(frame.snapshot.observed.skyTime)&&Number.isFinite(c.simulation.animationTime),'Finite captured clocks required');
    assert(Math.abs(frame.snapshot.observed.skyTime-c.simulation.animationTime)<1e-8,'Captured sky clock is not aligned');
    assert.equal(c.clock.seed,record.fixture.seed);
    assert(Array.isArray(c.clock.nativeInputs));
    assert(c.clock.nativeInputs.every(event=>event.trusted),'Untrusted snapshot input');
    assert.deepEqual(c.clock.nativeInputs,record.nativeInputs.slice(0,c.clock.nativeInputs.length),'Snapshot input tape is not an ordered prefix of the captured case');
    if(frame.phase==='ready')assert.equal(c.clock.nativeInputs.length,0,'Ready occurs before native hold-down, even when both use frame1');
    else{
      assert.deepEqual(c.clock.nativeInputs,record.nativeInputs,'Air/catch tape must contain the witnessed case inputs');
      assert(c.clock.nativeInputs.some(e=>['pointerdown','keydown'].includes(e.type))&&c.clock.nativeInputs.some(e=>['pointerup','keyup'].includes(e.type)),'Missing real native down/up');
    }
    assertABFrame(frame.snapshot,frame.snapshot,'geometry');
  }
  for(const phase of phases)for(const view of views)assert(map.has(phase+'/'+view));
  return map;
}

function validateTape(record){
  assert(Array.isArray(record.events)&&record.events.length>0,'Missing native event tape');
  assert(Array.isArray(record.nativeInputs)&&record.nativeInputs.length>0,'Missing native inputs');
  assert(record.nativeInputs.every(event=>event.trusted===true&&event.armed===true),'Inputs must be trusted and armed');
  for(const key of ['holdFrames','airFrames','catchSettleFrames','gaugeWaitFrames','landFrames'])assert(Number.isInteger(record.fixture?.[key])&&record.fixture[key]>=0,'Invalid fixture count '+key);
  assert(Number.isInteger(record.fixture.seed)&&record.fixture.seed>=0&&record.fixture.seed<=0xffffffff);
}

function pngInfo(bytes,spec){
  assert(bytes.length>=33&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'Image bytes are not a PNG');
  assert.equal(bytes.toString('ascii',12,16),'IHDR');
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
  assert.equal(width,spec.viewport.width*spec.deviceScaleFactor,'PNG width differs from captured viewport');
  assert.equal(height,spec.viewport.height*spec.deviceScaleFactor,'PNG height differs from captured viewport');
  return{width,height,bytes:bytes.length,sha256:sha(bytes)};
}

async function readFrame(frame,spec,audit){
  assert(hex(frame.imageSHA256),'Missing recorded PNG SHA256');
  assert(typeof frame.file==='string'&&typeof frame.witnessFile==='string','Actual PNG and sidecar paths are required');
  const [bytes,sidecar,pngStat,rowStat]=await Promise.all([audit.read(frame.file),audit.json(frame.witnessFile),fs.lstat(frame.file),fs.lstat(frame.witnessFile)]);
  assert(pngStat.isFile()&&!pngStat.isSymbolicLink()&&rowStat.isFile()&&!rowStat.isSymbolicLink(),'Captured PNG/sidecar must be real local files, not links');
  assert.deepEqual(sidecar,frame,'Frame sidecar differs from embedded report row');
  const image=pngInfo(bytes,spec);assert.equal(image.sha256,frame.imageSHA256,'Real PNG SHA256 differs from its report');
  return{bytes,image};
}

// Also used for the genuine pilot04 six-frame test. This never confers FINAL24 status.
export async function compareAssemblyCase(reference,candidate,{audit=createInputAudit()}={}){
  assert.deepEqual(candidate.spec,reference.spec,'Case spec drift');
  assert.deepEqual(candidate.fixture,reference.fixture,'Native fixture drift');
  assert.deepEqual(candidate.events,reference.events,'Native event drift');
  assert.deepEqual(candidate.nativeInputs,reference.nativeInputs,'Native input drift');
  validateTape(reference);validateTape(candidate);
  const old=frameMap(reference),next=frameMap(candidate),frames=[];
  for(const phase of phases)for(const view of views){
    const key=phase+'/'+view,a=old.get(key),b=next.get(key);
    assert.deepEqual(Object.keys(a.snapshot.domains).sort(),Object.keys(b.snapshot.domains).sort(),'All domains must match: domain keys differ');
    assertABFrame(a.snapshot,b.snapshot,'geometry');
    assert.equal(hashAB(a.snapshot.controls),hashAB(b.snapshot.controls),'All control witnesses must match');
    assert.equal(hashAB(a.snapshot.domains),hashAB(b.snapshot.domains),'All domains must match, including any domain allowed by assertABFrame');
    const [first,last]=await Promise.all([readFrame(a,reference.spec,audit),readFrame(b,candidate.spec,audit)]);
    assert.equal(a.imageSHA256,b.imageSHA256,'PNG hashes differ from the accepted world');
    assert(first.bytes.equals(last.bytes),'Actual PNG bytes differ from the accepted world');
    frames.push({phase,view,controlsSHA256:hashAB(b.snapshot.controls),allDomainsSHA256:hashAB(b.snapshot.domains),image:last.image,referencePNG:a.file,finalPNG:b.file});
  }
  return{status:'CASE_MATCHED',id:candidate.spec.id,frames};
}

async function readReport(file,pin,audit,{final=false}={}){
  const report=await audit.json(file);
  assert.equal(report.schema,WORLD_AB_SCHEMA,'Schema2 reports only');
  assert.deepEqual(report.toolchain,pin,'Reports must share the exact current accepted five-file pin');
  assert.equal(report.toolchainStable,true,'Capture toolchain was not closed stable');
  assert(['CAPTURED_REFERENCE','CONTROLS_MATCHED'].includes(report.status),'Incomplete/failed report: '+report.status);
  assert.deepEqual(report.failures,[],'Capture has failures');
  assert(Array.isArray(report.cases));
  if(final){assert.equal(report.command,'record','FINAL must be a separate real record');assert.equal(report.status,'CAPTURED_REFERENCE');assert.equal(report.coverageComplete,true,'FINAL coverageComplete must be true');assert.equal(report.plannedCoverageComplete,true,'FINAL must plan the complete24 matrix');assert.equal(report.reference,null,'FINAL must not be a comparison relabelled as a record');assert.equal(report.selfReplay,false,'FINAL must be an independent real record');validateCoverage(report.cases,{final:true});}
  assert(report.cases.every(row=>row.status==='CAPTURED'),'Report contains incomplete cases');
  assertReportFileLayout(report,await fs.realpath(file));
  return report;
}

export function assertReportFileLayout(report,file){
  const directory=path.dirname(path.resolve(file)),specs=new Map(worldABMatrix().map(spec=>[spec.id,spec])),seen=new Set();
  for(const record of report.cases){
    assert.deepEqual(record.spec,specs.get(record.spec?.id),'Report case is not a canonical matrix specification');
    for(const frame of record.frames){
      const stem=[record.spec.id,frame.phase,frame.view].join('--');
      for(const [key,extension]of [['file','.png'],['witnessFile','.json']]){
        const expected=path.join(directory,stem+extension);
        assert.equal(frame[key],expected,'Captured frame must be local to its own report, not borrowed from a reference');
        assert(!seen.has(expected),'Repeated capture path cannot establish separate frame coverage');seen.add(expected);
      }
    }
  }
}

function sourcePath(root,name){assert(typeof name==='string'&&!path.isAbsolute(name)&&!name.split(/[\\/]/).includes('..'),'Source audit path must remain relative');return path.join(root,name);}
async function checkSource(report,audit){
  const source=report.sourceAudit?.source;assert(typeof source==='string');
  assert.deepEqual(Object.keys(report.sourceAudit.files).sort(),[...sourceNames].sort(),'Unexpected source-audit contract');
  const entries=await Promise.all(sourceNames.map(async name=>{const bytes=await audit.read(sourcePath(source,name));assert.equal(sha(bytes),report.sourceAudit.files[name].sha256,'Declared source bytes changed: '+name);return[name,bytes];}));
  const files=new Map(entries),scene=files.get(sourceNames[0]).toString('utf8'),biomes=files.get(sourceNames[2]).toString('utf8');
  const pipeline=scene.slice(scene.indexOf('const CoastalGrade'),scene.indexOf('export function createStage(container)'));
  assert(pipeline.includes('createStagePostprocessing')&&pipeline.includes('OutputPass'),'Source pipeline boundary not found');assert.equal(sha(pipeline),report.sourceAudit.pipelineSHA256);
  const seeds={};for(const show of shows){const start=biomes.indexOf('function* '+show+'Steps');assert(start>=0);const match=biomes.slice(start).match(/randomSeed\((\d+)\)/);assert(match);seeds[show]=Number(match[1]);}assert.deepEqual(seeds,report.sourceAudit.biomeSeeds);
  const actor=report.actorSourceAudit;assert.equal(actor?.file,'game3d/src/data/human-sport.json');const bytes=await audit.read(sourcePath(source,actor.file));assert.equal(sha(bytes),actor.sha256,'Actor source dataset changed');
  const data=JSON.parse(bytes);assert.equal(data.schema,1);const actors={};for(const character of ['marc','claire'])actors[character]=makeABActorSourceWitness({character,bones:data.bones,actor:data.characters[character],sourceSHA256:sha(bytes)});
  assert.deepEqual(actors,actor.actors,'Actor source declarations changed');return{source,pipelineSHA256:sha(pipeline),biomeSeeds:seeds,actorSourceAudit:actor};
}

export function assertCaseSourceBindings(record,report){
  for(const frame of record.frames){
    const controls=frame.snapshot.controls;
    assert.equal(controls.sourcePipelineSHA256,report.sourceAudit.pipelineSHA256,'Frame pipeline witness is not bound to its audited source');
    assert.deepEqual(controls.biomeSeeds,report.sourceAudit.biomeSeeds,'Frame biome seeds differ from its source');
    assert.deepEqual(controls.actorRig.source,report.actorSourceAudit.actors[record.spec.character],'Frame actor source differs from its independent dataset audit');
  }
}

export async function auditFinalArtifact(report,site,audit=createInputAudit()){
  const actualSite=await fs.realpath(path.resolve(site||report.site)),files={},excludedHidden=[];
  async function walk(dir,prefix=''){
    for(const entry of(await fs.readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
      const name=prefix+entry.name;
      // Exactly the pinned capture inventory contract, including .nojekyll exclusion.
      if(entry.name.startsWith('.')){excludedHidden.push(name+(entry.isDirectory()?'/':''));continue;}
      if(entry.isDirectory())await walk(path.join(dir,entry.name),name+'/');
      else if(entry.isFile()){const bytes=await audit.read(path.join(dir,entry.name));files[name]={sha256:sha(bytes),bytes:bytes.length};}
      else throw Error('Final artifact cannot contain visible symlinks/special files: '+name);
    }
  }
  await walk(actualSite);
  const declared=report.assetFiles??report.artifactFiles;assert(declared&&typeof declared==='object','Report has no assetFiles/artifactFiles inventory');
  if(report.assetFiles&&report.artifactFiles)assert.deepEqual(report.assetFiles,report.artifactFiles);
  assert.deepEqual(files,declared,'Actual final artifact files/bytes/hashes differ from its report');assert.equal(hashAB(files),report.artifactSHA256,'Actual final artifactSHA256 differs');
  return{site:actualSite,reportedSite:report.site,artifactSHA256:hashAB(files),trackedFileCount:Object.keys(files).length,trackedBytes:Object.values(files).reduce((sum,row)=>sum+row.bytes,0),excludedHidden,inventoryPolicy:'Pinned capture inventory excludes names beginning with a dot; excluded paths are reported separately',files};
}

export function assemblyStageLabels(inputs={}){
  const labels={final:inputs['final-stage']??null,...Object.fromEntries(shows.map(show=>[show,inputs[show+'-stage']??null]))};
  for(const value of Object.values(labels))assert(value===null||typeof value==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,95}$/.test(value),'Stage labels must be explicit short Root-supplied metadata');
  return labels;
}

export function assemblyPlan(inputs={}){
  const labels=assemblyStageLabels(inputs);
  return{schema:1,status:'NOT_RUN',reason:'Only an explicit prove using Root’s real FINAL record can establish assembly',expectedPin:FINAL_ASSEMBLY_PIN,expectedCases:worldABMatrix(),expectedImages:144,
    references:{marina:{stage:labels.marina,selectedCases:8,path:inputs.marina??null},airshow:{stage:labels.airshow,selectedCases:8,path:inputs.airshow??null},regatta:{stage:labels.regatta,selectedCases:8,path:inputs.regatta??null,unusedAirshowCasesNotClaimed:true}},final:inputs.final??null,finalStage:labels.final,
    sequence:{full24:['00','01','02b'],airshowRegatta16:['03a','03b'],marina8:['03c(ref02b)','04a(ref03c)'],airshow8:['04b(ref03b)','04c(ref04b)','07(ref04c; source05)'],regatta8:['05(ref03b)'],final:'One new real record24 on Root-selected final source; no report assembled from reference rows',filteredReportsCoverageComplete:false,FX:'Separate twelve balanced cases per artifact after final assembly; source07 versus08, not the unused private06 clone'},stageLabelPolicy:'Root-supplied labels are metadata; actual report paths, source bytes, controls, every domain and all144 PNG streams determine proof',artAcceptance:'EXTERNAL_ROOT_DECISION',continuousRoutes:'NOT_PROVED',phoneFPS:'NOT_MEASURED'};
}

export async function proveAssembly(inputs={}){
  const {final,marina,airshow,regatta,site}=inputs,labels=assemblyStageLabels(inputs);
  assert(final&&marina&&airshow&&regatta,'prove requires the real FINAL report and all three Root-selected references');
  const inputPaths=[final,marina,airshow,regatta].map(file=>path.resolve(file));assert.equal(new Set(inputPaths).size,4,'FINAL and the three accepted-world reports must be separate files');
  const audit=createInputAudit(),pin=await auditCurrentPin(audit);await audit.read(here);
  const report=await readReport(final,pin,audit,{final:true}),finalSource=await checkSource(report,audit),artifact=await auditFinalArtifact(report,site,audit),byID=new Map(report.cases.map(row=>[row.spec.id,row]));
  const cases=[],references={};
  for(const show of shows){
    const file={marina,airshow,regatta}[show],reference=await readReport(file,pin,audit),refSource=await checkSource(reference,audit);
    assert.deepEqual(refSource.actorSourceAudit,finalSource.actorSourceAudit,'Final actor source differs from accepted world');assert.equal(refSource.pipelineSHA256,finalSource.pipelineSHA256);assert.deepEqual(refSource.biomeSeeds,finalSource.biomeSeeds);
    const allowed=show==='regatta'?['airshow','regatta']:[show];assert(reference.cases.every(row=>allowed.includes(row.spec.show)),'Reference contains unexpected worlds');
    const selected=reference.cases.filter(row=>row.spec.show===show);validateCoverage(selected,{show});
    const ignored=reference.cases.filter(row=>row.spec.show!==show);if(ignored.length)validateCoverage(ignored,{show:'airshow'});
    assert.equal(new Set(reference.cases.map(row=>row.spec.id)).size,reference.cases.length,'Duplicate reference IDs');
    references[show]={report:path.resolve(file),acceptedStage:labels[show],source:refSource.source,artifactSHA256:reference.artifactSHA256,selectedCaseIDs:selected.map(row=>row.spec.id),ignoredCaseIDs:reference.cases.filter(row=>row.spec.show!==show).map(row=>row.spec.id),artAcceptance:'EXTERNAL_ROOT_DECISION'};
    for(const row of selected){const candidate=byID.get(row.spec.id);assertCaseSourceBindings(row,reference);assertCaseSourceBindings(candidate,report);cases.push({...await compareAssemblyCase(row,candidate,{audit}),show});}
  }
  assert.equal(cases.length,24);assert.equal(cases.reduce((sum,row)=>sum+row.frames.length,0),144);
  const immutability=await audit.finish();
  // Re-walk detects artifact additions/removals as well as changed tracked bytes.
  assert.deepEqual(await auditFinalArtifact(report,site,audit),artifact,'Final artifact changed during proof');
  const finalImmutability=await audit.finish();
  return{schema:1,status:'ASSEMBLY_MATCHED',pin,finalReport:path.resolve(final),finalStage:labels.final,references,artifact,cases,matchedCases:24,matchedImages:144,immutability:finalImmutability,
    checkedInputCountAtFirstReadback:immutability.files.length,artAcceptance:'EXTERNAL_ROOT_DECISION',continuousRoutes:'NOT_PROVED',phoneFPS:'NOT_MEASURED',scope:'One real final artifact matched the selected eight cases of each last accepted world. Source/build correspondence and art acceptance remain Root decisions.'};
}

function parse(argv){const known=new Set(['final','marina','airshow','regatta','site','out','final-stage','marina-stage','airshow-stage','regatta-stage']),out={};for(let i=0;i<argv.length;i++){const item=argv[i];assert(item.startsWith('--'),'Named options required');const at=item.indexOf('='),key=item.slice(2,at<0?undefined:at);assert(known.has(key)&&!(key in out),'Unknown/duplicate option: '+key);const value=at<0?argv[++i]:item.slice(at+1);assert(value&&!value.startsWith('--'),'Missing option value: '+key);out[key]=value;}return out;}
export async function main(argv=process.argv.slice(2)){
  if(argv.includes('--help')||argv.includes('-h')){console.log('CPU plan: node tools/world_ab_final_assembly.mjs plan --final-stage 07 --marina-stage 04a --airshow-stage 07 --regatta-stage 05 --out NEW.json\nCPU proof: node tools/world_ab_final_assembly.mjs prove --final FINAL/world-ab.json --marina MARINA/world-ab.json --airshow AIRSHOW/world-ab.json --regatta REGATTA/world-ab.json --final-stage 07 --marina-stage 04a --airshow-stage 07 --regatta-stage 05 [--site FINAL_SITE] --out NEW.json\nStage labels are Root-supplied metadata; strict source/control/all-domain/PNG comparisons do not depend on them.');return;}
  const command=argv[0]||'plan';assert(['plan','prove'].includes(command),'Use plan or prove');const opts=parse(argv.slice(1));let result;
  try{result=command==='plan'?assemblyPlan(opts):await proveAssembly(opts);}catch(error){result={schema:1,status:'NOT_PROVEN',error:error.message,artAcceptance:'EXTERNAL_ROOT_DECISION',continuousRoutes:'NOT_PROVED',phoneFPS:'NOT_MEASURED'};process.exitCode=1;}
  const bytes=await fs.readFile(here);result.tool={file:here,sha256:sha(bytes),bytes:bytes.length,command:[process.execPath,here,...argv]};
  if(opts.out){const target=path.resolve(opts.out);assert(![opts.final,opts.marina,opts.airshow,opts.regatta].filter(Boolean).some(file=>path.resolve(file)===target),'Output cannot overwrite an input report');if(result.artifact)assert(!(target===result.artifact.site||target.startsWith(result.artifact.site+path.sep)),'Output cannot mutate the immutable final artifact');await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,JSON.stringify(result,null,2)+'\n',{flag:'wx'});}
  console.log(JSON.stringify({status:result.status,output:opts.out?path.resolve(opts.out):null,matchedCases:result.matchedCases??0,matchedImages:result.matchedImages??0,error:result.error??null},null,2));return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await main();
