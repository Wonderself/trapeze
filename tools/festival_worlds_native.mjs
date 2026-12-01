// AUTHORING / ACCEPTANCE ONLY. Importing/preparing never opens a browser.
// Root owns the GPU lease. Every outcome below follows native UI and app RAF.
import assert from 'node:assert/strict';
import path from 'node:path';
import {access} from 'node:fs/promises';
import {pathToFileURL,fileURLToPath} from 'node:url';
const args=process.argv.slice(2),opt=name=>args.find(a=>a.startsWith(name+'='))?.slice(name.length+1);
if(!args.includes('--run')){
 console.log(JSON.stringify({status:'PREPARED_ONLY_NO_GPU',cases:['Marina earned ORBIT and show fireworks, pause/Home and real options','Airshow macaw manual OPEN cue and distinct kites','Regatta actual first five catches then dolphin ring demonstration'],run:'node festival-worlds-native.mjs IMMUTABLE_SITE FRESH_OUTPUT --run --gpu-exclusive',limits:'Controlled real RAF/native touch, not hardware FPS or subjective artistic acceptance.'}));process.exit(0);
}
assert(args.includes('--gpu-exclusive'),'Root exclusive GPU ownership required');
const repo=path.resolve(opt('--repo')||path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')),site=path.resolve(args[0]||'_site'),out=path.resolve(args[1]||'');
assert(args[1]&&!args[1].startsWith('--'),'Fresh external output required');
await access(out).then(()=>{throw Error('Preserve prior evidence: use a fresh output directory');},e=>{if(e.code!=='ENOENT')throw e;});
const {createRoutineSuite,TAP_HOLD,validatePhysical,distance}=await import(pathToFileURL(path.join(repo,'tools/routine_browser.mjs')));
const suite=await createRoutineSuite(site,out,'festival-worlds-native');
suite.report.scope={kind:'Actual UI, rendered scene and native receiving grips',forbidden:'No state/COM/receiver setters, injected figures, fake events or synthetic celebration triggers',clock:'Controlled60Hz real app RAF, not hardware FPS',character:'marc',source:'Current compiled artifact and current portrait guards'};
let game,run;const inputEpochs=[];

// Observation only. Original onAfterRender is always chained and later restored.
async function installDrawObserver(){
 await game.page.evaluate(()=>{
  const points=__game.inspectFrame().scene.getObjectByName('festival-earned-fireworks');if(!points)throw Error('Actual fireworks Points missing');
  if(window.__festivalDrawObserver)return;
  const previous=points.onAfterRender,proof={calls:0,linked:false,attributes:null,previousWasFunction:typeof previous==='function'};
  points.onAfterRender=function(renderer,scene,camera,geometry,material){
   previous?.apply(this,arguments);const gl=renderer.getContext(),program=renderer.properties.get(material).currentProgram?.program;
   proof.calls++;proof.linked=!!program&&gl.getProgramParameter(program,gl.LINK_STATUS);
   proof.attributes=program?Object.fromEntries(['position','aFestivalColor','aFestivalAlpha','aFestivalSize'].map(name=>[name,gl.getAttribLocation(program,name)])):null;
  };
  window.__festivalDrawObserver={points,previous,proof};
 });
}
async function inspect(){
 return game.page.evaluate(()=>{
  const frame=__game.inspectFrame(),festival=__game.festival(),environment=__game.environment(),id=environment.id;
  const visible=object=>{if(!object)return false;for(let p=object;p;p=p.parent)if(!p.visible)return false;return true;};
  const helpers=frame.scene.getObjectByName('festival-animal-guides'),landmarks=frame.scene.getObjectByName('festival-landmarks-'+id),points=frame.scene.getObjectByName('festival-earned-fireworks');
  const geometryIds=new Set(),materialIds=new Set();let helperMeshes=0;
  helpers?.traverse(o=>{if(o.isMesh){helperMeshes++;geometryIds.add(o.geometry.uuid);for(const m of Array.isArray(o.material)?o.material:[o.material])materialIds.add(m.uuid);}});
  const species=['pelican','macaw','dolphin'];
  const actualAnimals=Object.fromEntries(species.map(name=>{const o=helpers?.getObjectByName('festival-'+name);return[name,{visible:visible(o),position:o?.position.toArray()||null,meshes:o?(()=>{let n=0;o.traverse(c=>{if(c.isMesh)n++;});return n;})():0}];}));
  let landmarkMeshes=0,landmarkVertices=0;landmarks?.traverse(o=>{if(o.isMesh){landmarkMeshes++;landmarkVertices+=o.geometry.attributes.position.count;}});
  const alpha=points?.geometry.attributes.aFestivalAlpha.array||[],p=points?.geometry.attributes.position.array||[];
  let alive=0;for(const a of alpha)if(a>0)alive++;
  return{festival,environment,a11y:__game.a11y(),loop:__game.loop(),actualAnimals,
   helperResources:{meshes:helperMeshes,geometryIds:[...geometryIds].sort(),materialIds:[...materialIds].sort()},
   landmarks:{name:landmarks?.name||null,visible:visible(landmarks),meshes:landmarkMeshes,vertices:landmarkVertices},
   points:{exists:!!points,visible:visible(points),type:points?.type,materialType:points?.material.type,geometry:points?.geometry.uuid,material:points?.material.uuid,alive,alpha:[...alpha],positions:[...p]},
   draw:window.__festivalDrawObserver?{...window.__festivalDrawObserver.proof}:null};
 });
}
async function tick(count){return game.page.evaluate(count=>{for(let n=0;n<count;n++)__routineTick();return __routineRead();},count);}
async function shot(label){const capture=await game.capture(label);return{capture,observed:await inspect()};}
async function settings(edit){
 const mode=(await game.read()).mode;if(mode==='playing')await game.click('#pauseBtn');
 const paused=(await game.read()).mode==='paused';await game.click(paused?'#pauseSettingsBtn':'#settingsBtn');
 await edit();await game.click('#settingsClose');if(mode==='playing')await game.click('#resumeBtn');
}
async function toggle(id,value){const el=game.page.locator(id);assert(await el.isVisible(),id+' is not a real visible setting');if(await el.getAttribute('aria-pressed')!==String(value))await game.click(id);assert.equal(await el.getAttribute('aria-pressed'),String(value));}
async function orbitSettings({guides=true,celebrations=true,reduced=false}={}){
 await settings(async()=>{
  const select=game.page.locator('#comboRecipe');assert.equal(await select.locator('option').count(),7,'all six combos plus Freestyle must be selectable');
  await select.focus();await game.page.keyboard.press('Home');await game.page.keyboard.press('ArrowDown');await game.page.keyboard.press('Enter');assert.equal(await select.inputValue(),'orbit');
  await toggle('#animalGuidesBtn',guides);await toggle('#celebrationsBtn',celebrations);await toggle('#fxBtn',reduced);
 });
}
function healthy(before,after,samples,label){
 assert.equal(after.state,'swing',label+' missed a real receiving grip');assert.equal(after.active,before.active+1);assert.equal(after.lives,before.lives);assert.equal(after.netSaves,before.netSaves);
 assert(after.catchGap<=.035+1e-9);assert(after.catchDisplacement<1e-9);assert(after.visualCatchCOMJump<.005);assert(after.catchEnergyAfter<=after.catchEnergyBefore+1e-8);
 assert.equal(after.routine.pending.score,0);return validatePhysical(samples,label);
}
async function transfer({combo=false}={}){
 const before=await game.read();if(combo){await game.press('#chainBtn','Digit7');const armed=await inspect();assert.equal(armed.festival.combo.armed,'orbit','native combo button did not arm ORBIT');}
 const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight,...await game.advance(360,'land')],after=await game.read();
 const physical=healthy(before,after,samples,'festival native transfer');
 if(combo){const actual=after.routine.lastBank;assert(actual.figures.includes('tuck')&&actual.figures.includes('twist'),'ORBIT was not actually qualified and banked');assert.equal(launch.releaseTiming.grade,'perfect');assert.equal((await inspect()).festival.combo.lastLanding?.completed,true);}
 return{from:before.active,to:after.active,releaseTiming:launch.releaseTiming,bank:after.routine.lastBank,physical};
}
function checkWorld(s,id,species){
 assert.equal(s.environment.id,id);assert.equal(s.environment.world.activePacks,1);assert.equal(s.environment.world.pack.id,id);
 const festival=s.environment.world.pack.festival;assert.equal(festival.environmentId,id);assert.equal(festival.stations.length,6);assert.equal(festival.resources.networkAssets,0);
 assert.equal(s.landmarks.name,'festival-landmarks-'+id);assert(s.landmarks.visible&&s.landmarks.meshes===12&&s.landmarks.vertices>0);
 assert(s.actualAnimals[species].visible&&s.actualAnimals[species].meshes>0,'actual '+species+' geometry is not visible');assert(s.festival.animals.activeSpecies.includes(species));
 assert.equal(s.festival.animals.writesPhysics,false);assert.equal(s.festival.animals.writesScore,false);
}
function checkedFlower(s,{reduced=false,minimum=1}={}){
 assert(s.festival.celebration.activeParticles>=minimum);assert.equal(s.festival.celebration.reduced,reduced);
 assert(s.points.visible&&s.points.alive>=minimum&&s.points.type==='Points');assert.equal(s.points.materialType,'ShaderMaterial');
 assert(s.draw?.calls>0&&s.draw.linked,'actual firework material never drew a linked program');for(const location of Object.values(s.draw.attributes))assert(location>=0,'firework shader attribute was absent');
 if(reduced){assert(s.points.alive<=12);assert.equal(s.festival.celebration.activeShells,0);}
}
async function caseRun(kind,fn){
 run={kind,character:'marc',status:'RUNNING'};suite.report.runs.push(run);
 try{await fn(run);assert.deepEqual(game.errors,[]);run.status='PASS';}
 catch(error){run.status='FAIL';run.error=error.message;run.last=await inspect().catch(()=>null);run.failureFrame=await shot('FAIL-'+suite.report.runs.length).catch(()=>null);suite.report.failures.push(kind+': '+error.message);}
}
try{
 game=await suite.open('marc',true,{fullfx:true});
 await caseRun('Marina actual bank/show crowns, native options, pause and stopped Home',async r=>{
  await orbitSettings();await game.start('marina');await tick(1);await installDrawObserver();
  checkWorld(await inspect(),'marina','pelican');r.firstScene=await shot('marina-pelican-and-sun-pontoons');
  r.transfers=[await transfer({combo:true})];await tick(22);r.comboCrown=await shot('marina-earned-orbit-crown');checkedFlower(r.comboCrown.observed,{minimum:48});
  await game.click('#pauseBtn');const frozen=await inspect();await tick(36);const still=await inspect();
  assert.deepEqual(still.points.positions,frozen.points.positions);assert.deepEqual(still.points.alpha,frozen.points.alpha);assert.equal(still.festival.animals.time,frozen.festival.animals.time);assert.deepEqual(still.environment.world.pack.festival.stations,frozen.environment.world.pack.festival.stations);r.pause={frozen:true,frames:36};
  await settings(async()=>{await toggle('#animalGuidesBtn',false);await toggle('#celebrationsBtn',false);});
  const disabled=await inspect();assert.deepEqual(disabled.festival.animals.activeSpecies,[]);assert.equal(disabled.festival.celebration.activeParticles,0);assert.equal(disabled.points.visible,false);assert.deepEqual(disabled.helperResources,frozen.helperResources);
  await game.click('#resumeBtn');await tick(1);assert.deepEqual((await inspect()).festival.animals.activeSpecies,[]);
  await orbitSettings({reduced:true});await tick(1);const reducedMode=await inspect();assert(reducedMode.a11y.effective&&reducedMode.festival.options.guides&&reducedMode.festival.options.celebrations);
  r.transfers.push(await transfer({combo:true}));r.reducedCrown=await shot('marina-reduced-orbit-crown');checkedFlower(r.reducedCrown.observed,{reduced:true});assert.deepEqual(r.reducedCrown.observed.helperResources,frozen.helperResources);
  await orbitSettings({reduced:false});
  while((await game.read()).active<19)r.transfers.push(await transfer());
  const beforeFinish=await inspect();r.transfers.push(await transfer());const finished=await game.read();assert(finished.result?.finished&&finished.mode==='over'&&finished.active===20);
  await tick(24);r.showCrown=await shot('marina-earned-show-finale');checkedFlower(r.showCrown.observed,{minimum:120});assert.equal(r.showCrown.observed.festival.celebration.accepted,beforeFinish.festival.celebration.accepted+1);r.result=finished.result;
  await game.menu();const home=await inspect();assert.equal(home.loop.scheduled,false);assert.equal(home.festival.celebration.activeParticles,0);assert.deepEqual(home.festival.animals.activeSpecies,[]);await tick(30);assert.equal((await inspect()).loop.frames,home.loop.frames);r.home=home;
 });
 await caseRun('Airshow actual macaw OPEN cue and quilted gorge kite scene',async r=>{
  await orbitSettings();await game.setAutoOpen(false);await game.start('airshow');await tick(1);checkWorld(await inspect(),'airshow','macaw');r.perch=await shot('airshow-macaw-and-quilted-kites');
  const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight,...await game.advance(180,'age',.08)];samples.push(await game.figure('tuck'));samples.push(...await game.advance(240,'remaining',.80));
  const cue=await inspect();assert.equal(cue.festival.animals.cue,'open');assert.equal(cue.festival.animals.phase,'open-wing-cue');r.openCue=await shot('airshow-macaw-manual-open-cue');
  samples.push(await game.openBody(),...await game.advance(360,'land'));r.catch={sample:await game.read(),physical:healthy(launch.before,await game.read(),samples,'macaw manual OPEN')};await game.setAutoOpen(true);await game.menu();
 });
 await caseRun('Regatta five real approaches, visible dolphin ring demonstration and options persistence',async r=>{
  await orbitSettings();await game.start('regatta');await tick(1);r.approaches=[];
  for(let i=0;i<5;i++)r.approaches.push(await transfer());const atRing=await game.read();assert.equal(atRing.active,61);
  await game.waitTiming('good');await tick(42);const leap=await inspect();checkWorld(leap,'regatta','dolphin');
  assert(leap.festival.animals.demonstrations>=1);assert.equal(leap.festival.animals.cue,'ring');assert(leap.festival.animals.dolphin.pose&&leap.actualAnimals.dolphin.position[1]>-7.35,'dolphin did not visibly leave the actual sea');
  assert.equal((await game.read()).score,atRing.score,'guide demonstration awarded points');assert.equal((await game.read()).releaseCount,atRing.releaseCount,'guide demonstration launched the athlete');
  r.dolphin=await shot('regatta-dolphin-real-ring-demonstration');
  await game.menu();inputEpochs.push(await game.page.evaluate(()=>__routineInputs));await game.reload();const cold=await game.menuState();assert.equal(cold.enginePresent,false,'reload eagerly created a game');
  await game.click('#settingsBtn');assert.equal(await game.page.locator('#comboRecipe').inputValue(),'orbit');assert.equal(await game.page.locator('#animalGuidesBtn').getAttribute('aria-pressed'),'true');assert.equal(await game.page.locator('#celebrationsBtn').getAttribute('aria-pressed'),'true');await game.click('#settingsClose');r.reloadedMenu=cold;
 });
 inputEpochs.push(await game.page.evaluate(()=>__routineInputs));suite.report.nativeInputEpochs=inputEpochs;
 suite.report.nativeInputs=inputEpochs.flat();
 assert(suite.report.nativeInputs.some(e=>e.target==='chainBtn'&&e.trusted),'ORBIT lacked native trusted button input');
 assert(suite.report.nativeInputs.some(e=>e.target==='animalGuidesBtn'&&e.trusted),'guides lacked native trusted setting input');
 assert.deepEqual(game.errors,[]);
}catch(error){suite.report.failures.push('setup/final: '+error.message);}
finally{
 if(game){await game.page.evaluate(()=>{const observer=window.__festivalDrawObserver;if(observer){observer.points.onAfterRender=observer.previous;delete window.__festivalDrawObserver;}}).catch(()=>{});await game.context.close();}
 await suite.finish();
}
