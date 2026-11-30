// Root-operated offline authoring runner. `plan` and importing are CPU-only.
// Only explicit record/compare opens the existing game renderer, serially.
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {worldABMatrix,hashAB,assertABFrame,WORLD_AB_SCHEMA,WORLD_AB_PHASES,WORLD_AB_TOOLCHAIN_FILES,makeABActorSourceWitness,assertABActorWitness} from './world_ab_protocol.mjs';
import {installWorldABClock,captureWorldABFrame} from './world_ab_browser.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
function options(argv){const result={},known=new Set(['out','seed','characters','shows','orientations','presets','faces','site','source-root','reference','family']);for(let i=0;i<argv.length;i++){const arg=argv[i];if(!arg.startsWith('--'))throw Error('Expected named option: '+arg);const [key,inline]=arg.slice(2).split('=');if(!known.has(key)||key in result)throw Error('Unknown or duplicate A/B option: '+key);result[key]=inline??(argv[i+1]&&!argv[i+1].startsWith('--')?argv[++i]:true);}return result;}
function filterMatrix(opts){return worldABMatrix(Object.fromEntries([['characters','characters'],['shows','shows'],['orientations','orientations'],['presets','presets']].filter(([key])=>opts[key]).map(([key,value])=>[value,String(opts[key]).split(',')])));}
async function inventory(site){const files={};async function walk(dir,prefix=''){for(const entry of(await readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){if(entry.name.startsWith('.'))continue;const name=prefix+entry.name;if(entry.isDirectory())await walk(path.join(dir,entry.name),name+'/');else if(entry.isFile()){const bytes=await readFile(path.join(dir,entry.name));files[name]={sha256:sha(bytes),bytes:bytes.length};}else throw Error('Immutable capture artifact must not contain symlinks: '+name);}}await walk(site);return{files,sha256:hashAB(files)};}
async function auditToolchain(){const files={};for(const name of WORLD_AB_TOOLCHAIN_FILES){const bytes=await readFile(path.join(root,name));files[name]={sha256:sha(bytes),bytes:bytes.length};}return{schema:1,files,sha256:hashAB(files)};}
async function auditSource(source){
 const names=['game3d/src/scene.js','game3d/src/environment-profiles.js','game3d/src/environment-biomes.js','game3d/src/environment-geology.json','game3d/src/environment-assets.json','art/environments/biomes.source.json'];
 const rows={};for(const name of names)rows[name]={sha256:sha(await readFile(path.join(source,name)))};
 const scene=await readFile(path.join(source,names[0]),'utf8'),biomes=await readFile(path.join(source,names[2]),'utf8');
 const pipeline=scene.slice(scene.indexOf('const CoastalGrade'),scene.indexOf('export function createStage(container)'));
 assert(pipeline.includes('createStagePostprocessing')&&pipeline.includes('OutputPass'),'Source postprocessing block must be identified, not guessed');
 const biomeSeeds={};for(const id of['marina','airshow','regatta']){const block=biomes.slice(biomes.indexOf('function* '+id+'Steps'));const seed=block.match(/randomSeed\((\d+)\)/);assert(seed,'Missing actual biome seed: '+id);biomeSeeds[id]=Number(seed[1]);}
 return{source,files:rows,pipelineSHA256:sha(pipeline),biomeSeeds,note:'Source ownership witness; this alone does not prove a source tree produced an artifact. The integrator must supply its frozen matching source/build.'};
}
export async function auditABActorSources(source){
 const name='game3d/src/data/human-sport.json',bytes=await readFile(path.join(source,name)),data=JSON.parse(bytes);assert.equal(data.schema,1);const actors={};
 for(const character of['marc','claire'])actors[character]=makeABActorSourceWitness({character,bones:data.bones,actor:data.characters[character],sourceSHA256:sha(bytes)});
 return{file:name,sha256:sha(bytes),actors};
}
function validateWitness(snapshot,spec){
 const c=snapshot.controls;assert.equal(c.caseId,spec.id);assert.equal(c.quality.preset,spec.preset);assert.equal(c.viewport.width,spec.viewport.width);assert.equal(c.viewport.height,spec.viewport.height);assert.equal(snapshot.observed.contexts,1,'No second game/studio WebGL context allowed');
 assertABActorWitness(c);
 assert(c.clock.nativeInputs.every(event=>event.trusted),'Only witnessed native trusted input belongs in the replay');
 if(snapshot.phase!=='ready')assert(c.clock.nativeInputs.some(event=>event.type==='pointerdown'||event.type==='keydown')&&c.clock.nativeInputs.some(event=>event.type==='pointerup'||event.type==='keyup'),'Air/catch evidence lacks actual native down/up events');
 for(const node of c.actorPose.nodes)if(node.morphWeights)assert(Object.keys(node.morphNames||{}).length<=node.morphWeights.length,'Morph dictionary/influence witness incomplete');
 assert(Math.abs(snapshot.observed.skyTime-c.simulation.animationTime)<1e-8,'Wall-clock atmosphere drift was not neutralized');hashAB(c);hashAB(snapshot.domains);
}

export async function main(argv=process.argv.slice(2)){
 if(argv.includes('--help')||argv.includes('-h')){console.log('CPU-only: node tools/world_ab_capture.mjs plan [--faces] [--out PLAN.json]\nRoot capture: record --site SITE --source-root SOURCE --out OUT [--faces]\nRoot replay: compare --site SITE --source-root SOURCE --reference world-ab.json --family palette|light|material|geometry --out OUT\nOptional comma-separated filters: --characters marc,claire --shows marina,airshow,regatta --orientations portrait,landscape --presets balanced,low\nSchema2 native replay requires a fresh root pilot; schema1 pilot02 remains historical. See docs/WORLD-AB-CAPTURE.md.');return;}
 const command=argv[0]||'plan',opts=options(argv.slice(1));if(!['plan','record','compare'].includes(command))throw Error('Use plan, record, or compare');
 const matrix=filterMatrix(opts),seed=Number(opts.seed||20261130);assert(Number.isInteger(seed)&&seed>0,'Positive integer fixture seed required');
 if(command==='plan'){
  const plan={schema:WORLD_AB_SCHEMA,mode:'CPU PLAN ONLY — no browser/GPU opened',toolchain:await auditToolchain(),actorSourceAudit:await auditABActorSources(path.resolve(opts['source-root']||root)),cases:matrix,phases:WORLD_AB_PHASES,views:opts.faces?['game','face']:['game'],images:matrix.length*WORLD_AB_PHASES.length*(opts.faces?2:1),plannedCoverageComplete:matrix.length===24,coverageComplete:false,seed,exposure:'Reference-locked per show; comparison never uses an unannounced exposure change',artReview:'NOT AUTOMATED',nativeReplay:'NOT RUN — schema2 requires a fresh root pilot'};
  if(opts.out){await mkdir(path.dirname(path.resolve(opts.out)),{recursive:true});await writeFile(path.resolve(opts.out),JSON.stringify(plan,null,2)+'\n');}console.log(JSON.stringify(plan,null,2));return plan;
 }
 assert(opts.site&&opts['source-root']&&opts.out,'record/compare requires --site, --source-root and --out');
 if(command==='compare')assert(opts.reference&&['palette','light','material','geometry'].includes(opts.family),'compare requires --reference and explicit --family');
 const site=path.resolve(opts.site),out=path.resolve(opts.out),source=path.resolve(opts['source-root']);assert(out!==site&&!out.startsWith(site+path.sep),'Evidence cannot be written inside the immutable served artifact');
 const reference=command==='compare'?JSON.parse(await readFile(path.resolve(opts.reference),'utf8')):null;
 if(reference)assert.equal(reference.schema,WORLD_AB_SCHEMA,'Schema2 cannot reuse historical schema1 evidence; retain pilot02 and record a new schema2 reference');
 const toolchain=await auditToolchain();if(reference)assert.deepEqual(reference.toolchain,toolchain,'A/B toolchain differs from reference; record and replay must use the same pinned five files');
 const before=await inventory(site),sourceAudit=await auditSource(source),actorSourceAudit=await auditABActorSources(source),assetHashes=Object.fromEntries(Object.entries(before.files).map(([name,row])=>[name,row.sha256]));if(reference)assert.deepEqual(reference.actorSourceAudit,actorSourceAudit,'World comparison cannot change the independently declared actor dataset');await assert.rejects(readFile(path.join(out,'world-ab.json')),{code:'ENOENT'},'Use a fresh evidence directory; preserve prior references and failures');await mkdir(out,{recursive:true});
 const sameArtifact=!!reference&&reference.artifactSHA256===before.sha256;
 const report={schema:WORLD_AB_SCHEMA,command,family:opts.family||null,toolchain,toolchainStable:false,site,artifactSHA256:before.sha256,artifactFiles:before.files,sourceAudit,actorSourceAudit,reference:opts.reference?path.resolve(opts.reference):null,selfReplay:sameArtifact,plannedCoverageComplete:matrix.length===24,coverageComplete:false,cases:[],failures:[],status:'RUNNING',artReview:'NOT AUTOMATED',hardwarePerformance:'NOT MEASURED',fixturePolicy:'Real actor/world/renderer only. Native pause/alignment/resume and native launch inputs; fixed clocks/RNG; no warp, fake pose or second renderer.'};
 // Importing/plan/testing does not import or call a browser launcher.
 const {createRoutineSuite,compactTrace}=await import('./routine_browser.mjs');
 const suite=await createRoutineSuite(site,path.join(out,'bootstrap'),'world-ab-bootstrap');let game,primaryError=null;
 const save=()=>writeFile(path.join(out,'world-ab.json'),JSON.stringify(report,null,2)+'\n');
 try{
  for(const spec of matrix){
   const ref=reference?.cases.find(row=>row.spec.id===spec.id);if(reference)assert(ref&&ref.status==='CAPTURED','Reference case absent or not captured: '+spec.id);
   const fixture=ref?structuredClone(ref.fixture):{seed:(seed^parseInt(sha(spec.id).slice(0,8),16))>>>0,holdFrames:18,airFrames:39,catchSettleFrames:10,views:opts.faces?['game','face']:['game']};
   const record={spec,fixture,status:'PREPARING',frames:[]};report.cases.push(record);await save();
   game=await suite.open(spec.character,true,{fullfx:true,viewport:spec.viewport,deviceScaleFactor:spec.deviceScaleFactor,initialStorage:{ts3d_mute:'1'}});
   await game.page.evaluate(installWorldABClock,{seed:fixture.seed});await game.start(spec.show);
   assert.equal((await game.page.evaluate(()=>__game.state())).t,0,'Async readiness leaked simulation frames before alignment');
   await game.page.evaluate(preset=>{__game.setRender(false);__game.setQuality(preset);__worldAB.event('native-pause');},spec.preset);await game.click('#pauseBtn');
   await game.page.evaluate(()=>__worldAB.alignPaused());await game.page.evaluate(()=>__worldAB.event('native-resume'));await game.click('#resumeBtn');await game.page.evaluate(()=>__worldAB.arm());await game.advance(1);
   const trace=[];
   const capture=async phase=>{
    for(const view of fixture.views){
     const old=ref?.frames.find(frame=>frame.phase===phase&&frame.view===view);if(ref)assert(old,'Missing immutable reference camera/phase/view');
     const snapshot=JSON.parse(JSON.stringify(await game.page.evaluate(captureWorldABFrame,{caseSpec:spec,phase,view,lockedCamera:old?.snapshot.controls.camera||null,lockedExposure:old?.snapshot.controls.exposure??null,assetHashes,actorRigSource:actorSourceAudit.actors[spec.character]})));
     snapshot.controls.sourcePipelineSHA256=sourceAudit.pipelineSHA256;snapshot.controls.biomeSeeds=sourceAudit.biomeSeeds;
     snapshot.controls.trajectorySHA256=hashAB(compactTrace(trace).map(({frame,...rest})=>rest));validateWitness(snapshot,spec);
     const stem=[spec.id,phase,view].join('--'),witnessFile=path.join(out,stem+'.json');const row={phase,view,snapshot,witnessFile};record.frames.push(row);
     try{
      if(old){row.comparison=assertABFrame(old.snapshot,snapshot,opts.family);if(sameArtifact)assert.equal(hashAB(snapshot.domains),hashAB(old.snapshot.domains),'Same-artifact witness drifted in an otherwise allowed domain');}
      else row.comparison={referenceOnly:true,boneWitnesses:snapshot.controls.actorPose.palettes.reduce((n,p)=>n+p.bones.length,0),morphWitnesses:snapshot.controls.actorPose.nodes.reduce((n,p)=>n+(p.morphWeights?.length||0),0),artReview:'NOT AUTOMATED'};
      // No hidden frame/tick in capture: all bone/morph controls are asserted
      // before the PNG receives a comparable status.
      // Hide only during the photograph. Trusted controls must be visible
      // again before the next actual native pause/press/release operation.
      const style=await game.page.addStyleTag({content:'body>*:not(#app){visibility:hidden!important}#app{visibility:visible!important}'});
      try{row.file=path.join(out,stem+'.png');await game.page.screenshot({path:row.file,animations:'disabled',caret:'hide'});}finally{await style.evaluate(node=>node.remove());}
      row.imageSHA256=sha(await readFile(row.file));if(sameArtifact)assert.equal(row.imageSHA256,old.imageSHA256,'Same-artifact native PNG is not pixel/encoding-identical; fix the fixture before comparing art');row.status='CONTROLS_WITNESSED';
     }catch(error){row.status='NOT_COMPARABLE';row.comparison=error.comparison||{error:error.message};throw error;}
     finally{await writeFile(witnessFile,JSON.stringify(row,null,2)+'\n');await game.page.evaluate(()=>{window.__worldABRestore?.();delete window.__worldABRestore;});await save();}
    }
   };
   await capture('ready');
   await game.page.evaluate(()=>__worldAB.event('native-hold-down'));await game.down();trace.push(...await game.advance(fixture.holdFrames));
   if(ref)trace.push(...await game.advance(fixture.gaugeWaitFrames));else{const waiting=await game.waitTiming('perfect',720);fixture.gaugeWaitFrames=waiting.length;trace.push(...waiting);}
   assert((await game.read()).timing?.suitable,'Fixed native release tape no longer meets the same public gauge');await game.page.evaluate(()=>__worldAB.event('native-hold-up'));await game.up();assert.equal((await game.read()).state,'fly');
   trace.push(...await game.advance(fixture.airFrames));await capture('air');
   if(ref)trace.push(...await game.advance(fixture.landFrames));else{const landing=await game.advance(360,'land');fixture.landFrames=landing.length;trace.push(...landing);}
   assert.equal((await game.read()).state,'swing','Fixed landing tape did not return to a real suspension');trace.push(...await game.advance(fixture.catchSettleFrames));await capture('catch');
   assert.deepEqual(game.errors,[]);record.events=await game.page.evaluate(()=>__worldAB.inspect().events);if(ref)assert.deepEqual(record.events,ref.events,'Native input labels/frame tape drifted');
   record.nativeInputs=await game.page.evaluate(()=>__worldAB.inspect().nativeInputs.filter(e=>e.armed));if(ref)assert.deepEqual(record.nativeInputs,ref.nativeInputs,'Actual trusted DOM input/frame tape drifted');
   record.status='CAPTURED';record.artReview='PENDING';await game.context.close();game=null;await save();
  }
  assert.equal((await inventory(site)).sha256,before.sha256,'Served build changed during controlled captures');assert.deepEqual(await auditSource(source),sourceAudit,'Matching source tree changed during captures');assert.deepEqual(await auditABActorSources(source),actorSourceAudit,'Actor source declaration changed during captures');assert.deepEqual(await auditToolchain(),toolchain,'A/B five-file toolchain changed during captures');report.status=reference?'CONTROLS_MATCHED':'CAPTURED_REFERENCE';report.coverageComplete=report.cases.filter(row=>row.status==='CAPTURED').length===24;
 }catch(error){primaryError=error;report.failures.push({message:error.message,stack:error.stack,comparison:error.comparison||null});suite.report.failures.push(error.stack||error.message);report.status='NOT_COMPARABLE';console.error('A/B NOT COMPARABLE: '+error.message);throw error;}
 finally{
  await game?.context.close();let finalError=null;try{await suite.finish();}catch(error){if(!primaryError)finalError=error;}
  try{assert.deepEqual(await auditToolchain(),toolchain,'A/B five-file toolchain changed before final report');report.toolchainStable=true;}catch(error){report.status='NOT_COMPARABLE';report.failures.push({message:error.message,stack:error.stack});if(!primaryError)finalError=error;}
  await save();if(finalError)throw finalError;
 }
 console.log(JSON.stringify({report:path.join(out,'world-ab.json'),status:report.status,cases:report.cases.length,coverageComplete:report.coverageComplete,artReview:report.artReview,nativeReplay:'Observed in this explicit root run; CPU tests alone cannot assert it',hardwarePerformance:'NOT MEASURED'},null,2));return report;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await main();
