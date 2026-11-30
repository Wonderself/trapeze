// CPU-only, fail-closed flight-trail comparison. No browser import or launch.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {hashAB,exactABHash,assertABFrame,worldABMatrix} from './world_ab_protocol.mjs';
import {auditABActorSources} from './world_ab_capture.mjs';
import {createInputAudit,auditCurrentPin,auditFinalArtifact,assertReportFileLayout,assertCaseSourceBindings} from './world_ab_final_assembly.mjs';

const here=fileURLToPath(import.meta.url);
export const FX_CONTRACT='flight-trail-source-and-scene-v1';
export const FX_MAIN_SHA=Object.freeze({legacy:'3a6f5faa4f1d668e2bb73e2150f03f77161955c2409f6d214a5384b08456d811',cool:'bd2800e63e1f81e3b013f7bf3cf0fb8ceb8aef0fabc4d9dffc4d21bfc1fcc19f'});
export const FX_PATCH_SHA='b4be4d72a5fcf43377db7e1d67408fc9e02e26b6fe04d1e3035085213766a6ab';
export const FX_TOOL_FILES=['tools/world_fx_browser.mjs','tools/world_fx_compare.mjs','tools/world_fx_capture.mjs'];
export const FX_BIND_KEYS=['caseId','phase','view','viewport','quality','camera','clock','simulation','actorIdentity','actorPose','actorGeometry','actorMaterials'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const fxMatrix=()=>worldABMatrix({presets:['balanced']});
export const fxBinding=controls=>exactABHash(Object.fromEntries(FX_BIND_KEYS.map(key=>[key,controls[key]])));

export async function auditFXTools(audit=createInputAudit()){
  const root=path.resolve(path.dirname(here),'..'),files={};
  for(const name of FX_TOOL_FILES){const bytes=await audit.read(path.join(root,name));files[name]={sha256:sha(bytes),bytes:bytes.length};}
  return{schema:1,contract:FX_CONTRACT,files,sha256:hashAB(files)};
}

export async function auditFXSource(source,audit=createInputAudit()){
  source=await fs.realpath(source);const files={};
  async function walk(folder){
    for(const entry of(await fs.readdir(path.join(source,folder),{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
      if(entry.name.startsWith('.')||entry.name==='__pycache__')continue;
      const name=folder+'/'+entry.name;
      if(entry.isDirectory())await walk(name);
      else if(entry.isFile()){const bytes=await audit.read(path.join(source,name));files[name]={sha256:sha(bytes),bytes:bytes.length};}
      else throw Error('Protected source may not contain symlinks/special files: '+name);
    }
  }
  for(const folder of ['game3d/src','game3d/public','art/environments','tools','docs'])await walk(folder);
  for(const name of ['package.json','game3d/package.json','game3d/package-lock.json']){const bytes=await audit.read(path.join(source,name));files[name]={sha256:sha(bytes),bytes:bytes.length};}
  const scene=(await audit.read(path.join(source,'game3d/src/scene.js'))).toString('utf8'),biomes=(await audit.read(path.join(source,'game3d/src/environment-biomes.js'))).toString('utf8');
  const pipeline=scene.slice(scene.indexOf('const CoastalGrade'),scene.indexOf('export function createStage(container)'));
  assert(pipeline.includes('createStagePostprocessing')&&pipeline.includes('OutputPass'));
  const biomeSeeds={};for(const id of ['marina','airshow','regatta']){const match=biomes.slice(biomes.indexOf('function* '+id+'Steps')).match(/randomSeed\((\d+)\)/);assert(match);biomeSeeds[id]=Number(match[1]);}
  const names=['game3d/src/scene.js','game3d/src/environment-profiles.js','game3d/src/environment-biomes.js','game3d/src/environment-geology.json','game3d/src/environment-assets.json','art/environments/biomes.source.json'];
  const sourceAudit={source,files:Object.fromEntries(names.map(name=>[name,{sha256:files[name].sha256}])),pipelineSHA256:sha(pipeline),biomeSeeds};
  return{source,files,sha256:hashAB(files),sourceAudit,actorSourceAudit:await auditABActorSources(source)};
}

export function assertFXSources(before,after){
  assert.equal(before.files['game3d/src/main.js']?.sha256,FX_MAIN_SHA.legacy,'Before main.js is not the approved actual legacy source');
  assert.equal(after.files['game3d/src/main.js']?.sha256,FX_MAIN_SHA.cool,'After main.js is not the approved bounded FX patch');
  const rest=value=>Object.fromEntries(Object.entries(value.files).filter(([name])=>name!=='game3d/src/main.js'));
  assert.deepEqual(rest(before),rest(after),'Only main.js may change; other source/public/tool/docs bytes drifted');
  assert.deepEqual(before.actorSourceAudit,after.actorSourceAudit,'Actor dataset must remain exact');
  return{beforeMainSHA256:FX_MAIN_SHA.legacy,afterMainSHA256:FX_MAIN_SHA.cool,approvedPatchSHA256:FX_PATCH_SHA,unchangedProtectedFiles:Object.keys(rest(before)).length};
}

export function assertFXCoverage(cases){
  const expected=fxMatrix(),ids=cases.map(row=>row.spec?.id);assert.equal(new Set(ids).size,ids.length,'Duplicate FX case');
  assert.deepEqual([...ids].sort(),expected.map(row=>row.id).sort(),'Exactly 12 balanced actor/show/orientation cases required');
  const specs=new Map(expected.map(row=>[row.id,row]));for(const row of cases)assert.deepEqual(row.spec,specs.get(row.spec.id),'FX specification drift');
}

function frames(record){
  assert.equal(record.status,'CAPTURED');assert.deepEqual(record.fixture.views,['game','face']);assert.equal(record.frames.length,6,'Six real phase/view frames required');
  for(const[key,value]of Object.entries({holdFrames:18,airFrames:39,catchSettleFrames:10}))assert.equal(record.fixture[key],value,'Fixed fixture changed: '+key);
  for(const key of ['gaugeWaitFrames','landFrames'])assert(Number.isInteger(record.fixture[key])&&record.fixture[key]>=0);
  assert(record.events?.length>0&&record.nativeInputs?.length>0,'Actual native events/inputs required');
  assert(record.nativeInputs.every(event=>event.trusted===true&&event.armed===true),'Native trusted armed input required');
  const result=new Map();for(const row of record.frames){
    const key=row.phase+'/'+row.view;assert(['ready','air','catch'].includes(row.phase)&&['game','face'].includes(row.view));assert(!result.has(key),'Duplicate FX phase/view');result.set(key,row);
    assert.equal(row.status,'CONTROLS_WITNESSED');assert.equal(row.snapshot.phase,row.phase);assert.equal(row.snapshot.view,row.view);
    const c=row.snapshot.controls;assert.equal(c.caseId,record.spec.id);assert.equal(c.phase,row.phase);assert.equal(c.view,row.view);assert.equal(c.clock.seed,record.fixture.seed);
    assert.deepEqual(c.clock.nativeInputs,row.phase==='ready'?[]:record.nativeInputs,'Captured native input tape drift');
    assert.equal(row.snapshot.observed.contexts,1);assert(Math.abs(row.snapshot.observed.skyTime-c.simulation.animationTime)<1e-8);
    assertABFrame(row.snapshot,row.snapshot,'geometry');
  }return result;
}

export function assertFXWitness(snapshot,witness,mode){
  assert(witness,'Contemporaneous FX sidecar missing; pinned snapshots do not observe Points');
  assert.equal(witness.schema,1);assert.equal(witness.mode,mode);assert.equal(witness.caseId,snapshot.controls.caseId);assert.equal(witness.phase,snapshot.phase);assert.equal(witness.view,snapshot.view);
  assert.equal(witness.controlsBinding,fxBinding(snapshot.controls),'FX sidecar is not bound to this exact rendered frame');
  assert.deepEqual(witness.clockStart,witness.clockEnd,'A simulation/input tick occurred during FX witness');
  assert.equal(witness.clockStart.activeFrame,snapshot.controls.clock.activeFrame);assert.equal(witness.clockStart.seed,snapshot.controls.clock.seed);
  assert.deepEqual(witness.clockStart.nativeInputs.filter(event=>event.armed),snapshot.controls.clock.nativeInputs);
  for(const key of ['com','velocity'])assert(Array.isArray(witness[key])&&witness[key].length===3&&witness[key].every(Number.isFinite),'Finite true '+key+' required');
  assert(Array.isArray(witness.nodes)&&witness.nodes.length>0);const paths=witness.nodes.map(node=>node.path);assert.equal(new Set(paths).size,paths.length,'Repeated scene node path');
  const trail=witness.nodes.filter(node=>node.path===witness.trailPath);assert.equal(trail.length,1,'Exactly one explicit scene path must be excluded');
  const node=trail[0];assert.equal(node.type,'Points');assert.equal(node.children,0);assert.equal(node.geometry?.attributes?.position?.count,36);assert.equal(node.geometry.attributes.position.itemSize,3);
  assert.equal(node.materials?.length,1);const m=node.materials[0];
  for(const row of Object.values(node.geometry.attributes))assert(/^[0-9a-f]{64}$/.test(row.sha256)&&Number.isInteger(row.count)&&row.count>=0,'Actual finite typed attribute witness required');
  assert.equal(m.transparent,true);assert.equal(m.depthWrite,false);assert.equal(m.depthTest,true);assert.equal(m.blending,2);
  if(mode==='legacy'){
    assert.equal(m.type,'PointsMaterial');assert.equal(m.size,.09);assert.equal(m.opacity,.35);assert.equal(m.vertexColors,true);assert.equal(m.sizeAttenuation,true);
    assert.deepEqual(Object.keys(node.geometry.attributes).sort(),['color','position']);assert.equal(node.effectId,null);
    assert.equal(witness.nodes.filter(n=>n.type==='Points'&&n.geometry?.attributes?.position?.count===36&&n.materials?.some(x=>x.type==='PointsMaterial'&&x.size===.09&&x.opacity===.35&&x.blending===2)).length,1,'Legacy signature ambiguous');
  }else{
    assert.equal(node.name,'flightTrail');assert.equal(node.effectId,'flight-trail');assert.equal(node.poolSize,36);assert.equal(node.frustumCulled,false);assert.equal(m.type,'ShaderMaterial');assert.equal(m.opacity,.14);
    assert.deepEqual(Object.keys(node.geometry.attributes).sort(),['aFade','position']);assert.equal(node.geometry.attributes.aFade.count,36);assert.equal(node.geometry.attributes.aFade.itemSize,1);
    assert.equal(m.uniforms.uOpacity,.14);assert.equal(m.uniforms.uSize,.04);
    const fade=node.geometry.attributes.aFade;
    const hiddenInitializedEmpty=node.visible===false&&fade.arrayType==='Float32Array'&&fade.length===36&&fade.byteLength===144&&fade.interleaved===false&&fade.normalized===false&&fade.sha256==='81c611f35bff79491538b2f7cf201c7597a661a5c549633541c62bdc8af1613f';
    // Three skips onBeforeRender for the initially hidden empty trail. Its
    // approved initial uniform1 is valid only with the exact36zero Float32s.
    // Every visible/nonempty trail still requires this canvas's actual height.
    assert(m.uniforms.uViewportHeight===snapshot.controls.viewport.canvasHeight||hiddenInitializedEmpty&&m.uniforms.uViewportHeight===1,'Trail viewport height differs from the actual canvas outside its hidden empty initial state');
    assert.deepEqual(m.uniforms.uColor,[0.5647115056965487,0.7835377915215659,0.8631572134510892]);
    assert.equal(sha(m.vertexShader),'4d1a4046930ac922e1d400130a21bde8455186293bf9f37d3bc85b1ba95ccf7d','Unexpected trail vertex shader');
    assert.equal(sha(m.fragmentShader),'39ddb7e0c627078159ee593ed3530cd70d5b1a861d19278ab42b523831957bd0','Unexpected trail fragment shader');
    assert.equal(witness.nodes.filter(n=>n.effectId==='flight-trail').length,1,'Candidate effectId ambiguous');
  }
  hashAB(witness);return node;
}

export function compareFXSnapshots(before,after,oldFX,newFX){
  assert.deepEqual(Object.keys(before.domains).sort(),Object.keys(after.domains).sort(),'Domain inventory drift');
  assertABFrame(before,after,'geometry');
  assert.equal(hashAB(before.controls),hashAB(after.controls),'Every pinned control must remain exact');
  assert.equal(hashAB(before.domains),hashAB(after.domains),'Every pinned domain must remain exact; no family exemptions');
  const a=assertFXWitness(before,oldFX,'legacy'),b=assertFXWitness(after,newFX,'cool');assert.equal(a.path,b.path,'Trail moved to a different scene path');
  assert.deepEqual(oldFX.clockStart,newFX.clockStart,'Complete native clock/event/input history changed, including unarmed setup events');
  const stable=value=>value.nodes.filter(node=>node.path!==value.trailPath);
  assert.equal(hashAB(stable(oldFX)),hashAB(stable(newFX)),'A scene node other than the one explicit flight trail changed');
  for(const key of ['position','quaternion','scale','matrixWorld','visible','renderOrder','castShadow','receiveShadow','children'])assert.deepEqual(a[key],b[key],'Trail object transform/visibility/topology drift: '+key);
  assert.deepEqual(oldFX.com,newFX.com,'True COM changed');assert.deepEqual(oldFX.velocity,newFX.velocity,'True COM velocity changed');
  return{controlsSHA256:hashAB(after.controls),allDomainsSHA256:hashAB(after.domains),unchangedExtraSceneSHA256:hashAB(stable(newFX)),excludedScenePath:a.path,excludedNodeCount:1};
}

async function readImage(row,spec,audit){
  for(const file of [row.file,row.witnessFile,row.fxWitnessFile]){const stat=await fs.lstat(file);assert(stat.isFile()&&!stat.isSymbolicLink(),'PNG and sidecars must be real files, not links');}
  assert.deepEqual(await audit.json(row.witnessFile),row,'Embedded frame differs from actual sidecar');
  const bytes=await audit.read(row.file);assert.equal(sha(bytes),row.imageSHA256,'Actual PNG SHA mismatch');
  assert(bytes.length>=33&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&bytes.toString('ascii',12,16)==='IHDR','Real PNG required');
  assert.equal(bytes.readUInt32BE(16),spec.viewport.width*spec.deviceScaleFactor);assert.equal(bytes.readUInt32BE(20),spec.viewport.height*spec.deviceScaleFactor);
  const witness=await audit.json(row.fxWitnessFile);assert.equal(sha(Buffer.from(JSON.stringify(witness))),row.fxWitnessSHA256,'FX sidecar digest mismatch');
  return{png:{sha256:sha(bytes),bytes:bytes.length},fx:witness};
}

export async function compareFXCase(before,after,{audit=createInputAudit()}={}){
  assert.deepEqual(before.spec,after.spec);assert.deepEqual(before.fixture,after.fixture);assert.deepEqual(before.events,after.events);assert.deepEqual(before.nativeInputs,after.nativeInputs);
  const a=frames(before),b=frames(after),out=[];for(const phase of ['ready','air','catch'])for(const view of ['game','face']){
    const old=a.get(phase+'/'+view),next=b.get(phase+'/'+view);const first=await readImage(old,before.spec,audit),last=await readImage(next,after.spec,audit);
    out.push({phase,view,...compareFXSnapshots(old.snapshot,next.snapshot,first.fx,last.fx),beforePNG:first.png,afterPNG:last.png,pngEqualityRequired:false});
  }return{id:before.spec.id,status:'FX_CASE_CONTROLS_MATCHED',frames:out};
}

export function fxPlan(){return{schema:1,contract:FX_CONTRACT,status:'NOT_RUN',cases:fxMatrix(),contextsPerArtifact:12,totalContexts:24,framesPerArtifact:72,totalImages:144,pinnedDomainsExempted:[],extraSceneNodesExempted:1,fixture:{holdFrames:18,airFrames:39,catchSettleFrames:10,views:['game','face'],adaptiveOnlyInBefore:['gaugeWaitFrames','landFrames']},expectedMainSHA256:FX_MAIN_SHA,artAcceptance:'EXTERNAL_ROOT_DECISION',phoneFPS:'NOT_MEASURED',legacyReportsWithoutFXSidecars:'INSUFFICIENT_EVIDENCE'};}

export async function proveFX({before,after}={}){
  assert(before&&after&&path.resolve(before)!==path.resolve(after),'Two separate genuine FX capture reports required');
  const audit=createInputAudit(),pin=await auditCurrentPin(audit),tools=await auditFXTools(audit),old=await audit.json(before),next=await audit.json(after);
  for(const[report,file,mode]of [[old,before,'legacy'],[next,after,'cool']]){
    assert.equal(report.schema,2);assert.equal(report.fxContract,FX_CONTRACT);assert.equal(report.fxMode,mode);assert.deepEqual(report.toolchain,pin);assert.deepEqual(report.fxToolchain,tools);assert.equal(report.toolchainStable,true);
    assert.deepEqual(report.failures,[]);assert(['CAPTURED_REFERENCE','FX_CONTROLS_MATCHED'].includes(report.status));assert.equal(report.coverageComplete,true);assertFXCoverage(report.cases);assertReportFileLayout(report,file);
    for(const record of report.cases)for(const row of record.frames){assert.equal(row.fxWitnessFile,path.join(path.dirname(path.resolve(file)),[record.spec.id,row.phase,row.view].join('--')+'.fx.json'),'FX sidecar must belong to its actual report');assertCaseSourceBindings(record,report);}
  }
  assert.equal(old.command,'record');assert.equal(old.reference,null);assert.equal(next.command,'compare');assert.equal(path.resolve(next.reference),path.resolve(before));assert.equal(old.selfReplay,false);assert.equal(next.selfReplay,false);
  const oldSource=await auditFXSource(old.sourceAudit.source,audit),nextSource=await auditFXSource(next.sourceAudit.source,audit);
  for(const [report,source]of [[old,oldSource],[next,nextSource]]){assert.deepEqual(source.sourceAudit,report.sourceAudit);assert.deepEqual(source.actorSourceAudit,report.actorSourceAudit);assert.deepEqual(source.files,report.protectedSource.files);assert.equal(source.sha256,report.protectedSource.sha256);}
  const sourceProof=assertFXSources(oldSource,nextSource),artifacts={before:await auditFinalArtifact(old,null,audit),after:await auditFinalArtifact(next,null,audit)};
  assert.notEqual(artifacts.before.artifactSHA256,artifacts.after.artifactSHA256,'Distinct patched artifact required');
  const byID=new Map(next.cases.map(row=>[row.spec.id,row])),cases=[];for(const row of old.cases)cases.push(await compareFXCase(row,byID.get(row.spec.id),{audit}));
  assert.equal(cases.length,12);assert.equal(cases.reduce((sum,row)=>sum+row.frames.length,0),72);
  const immutability=await audit.finish();assert.deepEqual(await auditFinalArtifact(old,null,audit),artifacts.before);assert.deepEqual(await auditFinalArtifact(next,null,audit),artifacts.after);
  assert.deepEqual(await auditFXSource(old.sourceAudit.source,audit),oldSource,'Before source inventory changed during proof');assert.deepEqual(await auditFXSource(next.sourceAudit.source,audit),nextSource,'After source inventory changed during proof');await audit.finish();
  return{schema:1,contract:FX_CONTRACT,status:'FX_CONTROLS_MATCHED',toolchain:pin,fxToolchain:tools,before:path.resolve(before),after:path.resolve(after),sourceProof,artifacts,cases,matchedCases:12,checkedBeforeImages:72,checkedAfterImages:72,pinnedDomainsExempted:[],extraSceneNodesExempted:1,immutability,artAcceptance:'EXTERNAL_ROOT_DECISION',phoneFPS:'NOT_MEASURED',sourceBuildCorrespondence:'ROOT_SUPPLIED_FROZEN_MATCHING_SOURCE_AND_ARTIFACT',scope:'Pinned controls/all domains unchanged; supplemental scene differs only at the unique approved flight-trail path. PNG bytes are checked individually, not required equal.'};
}

export async function main(argv=process.argv.slice(2)){
  const command=argv[0]||'plan',opts={};for(let i=1;i<argv.length;i++){const key=argv[i];assert(['--before','--after','--out'].includes(key)&&!Object.hasOwn(opts,key.slice(2)));const value=argv[++i];assert(value&&!value.startsWith('--'),'Missing option value');opts[key.slice(2)]=value;}
  assert(['plan','prove'].includes(command));const result=command==='plan'?fxPlan():await proveFX(opts);
  if(opts.out){await fs.mkdir(path.dirname(path.resolve(opts.out)),{recursive:true});await fs.writeFile(path.resolve(opts.out),JSON.stringify(result,null,2)+'\n',{flag:'wx'});}console.log(JSON.stringify(result,null,2));return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await main();
