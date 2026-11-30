// Integration acceptance for96 bars,20/28/36-transfer shows and deliberate
// release timing. Historical always-safe departures/GRAB are retired.
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRoutineSuite,SHOWS,SHOW_DAILY_KEY,FIGURES,LEGACY_RECORDS,SAFE_OPEN_REMAINING,validatePhysical,distance} from '../../tools/routine_browser.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));
// Match the deployable artifact exercised by the other acceptance suites.
const dist=process.env.TRAPEZE_DIST||path.resolve(here,'../../_site');
const out=process.env.DELIVER_DIR||path.join(here,'out');
const suite=await createRoutineSuite(dist,out,'fullsmoke');
const tailOnly=process.argv.includes('--tail-only');
suite.report.scope=tailOnly?'Targeted risk, held-touch pause, persistence and Daily20; the168 show transfers are explicitly omitted.':'Complete168 show transfers, risk/pause, persistence and Daily20.';
const results={shows:[],risk:null,storage:null,daily:null};let exitCode=0;
function healthyCatch(before,after,label){
 assert.equal(after.state,'swing',`${label}: no real receiving grip`);assert.equal(after.active,before.active+1);
 assert.equal(after.lives,before.lives);assert.equal(after.netSaves,before.netSaves);
 assert(after.catchDisplacement<1e-9&&after.visualCatchCOMJump<.005,'capture moved the athlete into place');
 assert(after.catchEnergyAfter<=after.catchEnergyBefore+1e-8,'capture injected energy');
 assert.equal(after.routine.pending.score,0,'a caught routine was not banked/cleared');assert.equal(after.routine.banked,after.score);
}
async function mountedEnvironment(game,showId){
 const value=await game.page.evaluate(()=>{
  const diagnostic=__game.environment(),frame=__game.inspectFrame(),root=frame.scene.getObjectByName('activeEnvironmentWorld');
  const groups=(root?.children||[]).filter(o=>o.visible),group=groups[0],geometry=new Set();let meshes=0,vertices=0,triangles=0;
  group?.traverse(o=>{if(o.isMesh){meshes++;if(!geometry.has(o.geometry)){geometry.add(o.geometry);const p=o.geometry.attributes.position;vertices+=p?.count||0;triangles+=(o.geometry.index?.count||p?.count||0)/3;}}});
  return{diagnostic,groups:groups.length,groupId:group?.userData.environmentId,uuid:group?.uuid,meshes,vertices,triangles,sector:__game.state().world};
 });
 const e=value.diagnostic,topology={marina:'horizontal-urban-quay',airshow:'vertical-karst-gorge',regatta:'disconnected-basalt-archipelago'};
 assert.equal(e.id,showId);assert.equal(e.assets,'ready');assert.equal(e.stage.id,showId);assert.equal(e.stage.status,'ready');
 assert.equal(e.world.activeId,showId);assert.equal(e.world.activePacks,1);assert.equal(e.world.building,false);
 assert.equal(value.groups,1);assert.equal(value.groupId,showId);assert(value.meshes>0&&value.vertices>1000,'environment metadata has no real mounted geometry');
 assert.equal(e.world.pack.topology,topology[showId]);assert.equal(e.world.pack.surfaceY,-8.35);
 assert.deepEqual(e.world.pack.assets.failed,[]);assert.equal(e.world.pack.assets.loaded,e.world.pack.assets.expected);
 return value;
}
try{
 for(const character of tailOnly?[]:['marc','claire']){
  const game=await suite.open(character,true);
  try{
   const original=await game.legacy();assert.deepEqual(original,LEGACY_RECORDS);
   for(const show of SHOWS){
    await game.start(show.id);const run={character,show:show.id,catches:0,figureBanks:0,physical:[],launchWait:[],result:null,environment:await mountedEnvironment(game,show.id),sectorBoundaries:[]};
    console.log('CHECK',character,show.id,'complete six-style Flow show');
    for(let index=0;index<show.end-show.start;index++){
     const launch=await game.launch(.02),samples=[...launch.trace,launch.flight];run.launchWait.push(launch.flight.routine.lastLaunchWait);
     assert(launch.flight.duration>=1.9,'a quick tap did not grant time to compose a figure');assert.equal(launch.flight.routine.autoOpen,true,'Flow is the beginner default');
     const style=Object.keys(FIGURES)[index%6];
     samples.push(...await game.advance(180,'age',.08));samples.push(await game.figure(style));
     // No OPEN action: each actual style must complete and recover in Flow.
     samples.push(...await game.advance(360,'land'));const caught=await game.read();healthyCatch(launch.before,caught,`${character}/${show.id}/${index}`);
     run.physical.push(validatePhysical(samples,'short show'));run.catches++;
     assert(caught.routine.autoOpenTriggered,'Flow did not recover the selected figure');assert(caught.show.lastBank.figures.includes(style),`the real ${style} never qualified/banked`);run.figureBanks+=caught.show.lastBank.figures.length;
     if(caught.active===48||caught.active===72){const environment=await mountedEnvironment(game,show.id);assert.equal(environment.uuid,run.environment.uuid,'crossing a physical sector rebuilt/replaced the selected artistic world');assert.equal(environment.sector,Math.floor(caught.active/24));run.sectorBoundaries.push({active:caught.active,environment});}
    }
    const final=await game.read();assert.equal(final.mode,'over');assert.equal(final.active,show.end);assert(final.result.finished&&final.result.stars>=1&&final.result.objectives.length===3);
    assert(final.result.objectives[0].done);assert.equal(final.result.score,final.score);assert.equal(final.show.progress.current,show.end-show.start);
    assert(await game.page.locator('#entry').evaluate(e=>e.classList.contains('hidden')),'legacy name entry blocks the result');
    assert(await game.page.locator('#nextShowBtn').isVisible());assert(await game.page.locator('#replayBtn').isVisible());
    assert.deepEqual(await game.legacy(),original,'short-show scores changed historical records');
    const audio=await game.page.evaluate(()=>__game.audio());if(audio.ready&&!audio.muted)assert(audio.crowd?.shows>=1,'finished show did not reach the real applause hook');
    run.showApplause={checked:!!audio.ready&&!audio.muted,shows:audio.crowd?.shows??0};run.result=final.result;run.frame=await game.capture(`${show.id}-complete`);run.status='PASS';results.shows.push(run);suite.report.runs.push(run);
   }
   // Reload real browser storage; no simulated save object or replacement of
   // localStorage. Loaded medals must be present on the next initial menu.
   const before=await game.read(),progress=before.progress;
   await game.reload();assert.equal((await game.menuState()).enginePresent,false,'reload imported the engine before Play');assert.deepEqual(await game.legacy(),original);
   await game.start('marina');const after=await game.read();assert.deepEqual(after.progress.shows,progress.shows,'show progress did not survive reload and native Play');await game.menu();
   const ratings=await game.page.locator('#showChoices .show-rating').allTextContents();assert(ratings.some(text=>text.includes('★')),'loaded progress is absent from the initial menu');
   results.storage={reload:true,legacyUnchanged:true,ratings};assert.equal(game.errors.length,0,game.errors.join('\n'));
  }finally{await game.context.close();}
 }
 console.log('CHECK chosen risk, pending loss, quick retry and pause');
 const game=await suite.open('marc',true);
 try{
  await game.click('#settingsBtn');await game.click('#autoOpenBtn');assert.equal(await game.page.locator('#autoOpenBtn').getAttribute('aria-pressed'),'false');await game.click('#settingsClose');
  await game.start('marina');const safe=await game.launch(.02);await game.advance(300,'land');const banked=await game.read();healthyCatch(safe.before,banked,'bank before risk');
  assert.equal(banked.routine.autoOpen,false,'manual risk setting was ignored');
  const baseline=banked.score,launch=await game.launch(.28),trace=[...launch.trace,launch.flight];
  trace.push(...await game.advance(180,'age',.08));trace.push(await game.figure('twist'));trace.push(...await game.advance(360,'land'));
  const missed=await game.read();assert.equal(missed.state,'fumble','a closed, spinning routine could not miss');assert(trace.some(s=>s.routine.pending.trickScore>0),'risk case never earned provisional figure points');
  assert.equal(missed.score,baseline,'fall changed already banked score');assert.equal(missed.routine.pending.score,0,'fall retained unbanked points');assert.equal(missed.routine.pending.items.length,0);assert.equal(missed.show.styles.length,0,'unlanded style unlocked a goal');
  validatePhysical(trace,'deliberate missed figure',{allowFall:true});
  assert.equal(missed.primaryLabel,'RETRY');await game.press();await game.advance(30,'recovered');const recovered=await game.read();
  assert.equal(recovered.state,'swing');assert.equal(recovered.lives,3);assert.equal(recovered.netSaves,1);assert.equal(recovered.active,missed.active);assert.equal(recovered.score,baseline);
  // Pause freezes physical time/charge. Resume cancels a held charge safely.
  await game.down();await game.advance(10);const heldBeforePause=await game.read();
  assert.equal(heldBeforePause.state,'swing');
  // A second single-finger locator.tap ends the existing CDP JUMP contact.
  // Escape is a real independent input and leaves that contact held until up().
  await game.page.keyboard.press('Escape');const paused=await game.read();
  assert.equal(paused.mode,'paused');assert.equal(paused.state,'swing');assert.equal(paused.releaseCount,heldBeforePause.releaseCount);
  // advance() deliberately stops at a non-playing mode. Drive thirty actual
  // queued animation frames here to verify a real half-second paused interval.
  const still=await game.page.evaluate(()=>{for(let i=0;i<30;i++)__routineTick();return __routineRead();});
  assert.equal(still.mode,'paused');assert.deepEqual(still.position,paused.position);assert.equal(still.releaseCount,paused.releaseCount);await game.up();await game.click('#resumeBtn');await game.advance(4);assert.equal((await game.read()).state,'swing');
  const second=await game.launch(.28);await game.advance(180,'age',.08);await game.figure('layout');await game.advance(360,'land');assert.equal((await game.read()).state,'fumble');await game.press();await game.advance(30,'recovered');const paid=await game.read();
  assert.equal(paid.lives,2,'only the first rescue of the RUN is free');assert.equal(paid.netSaves,1);assert.equal(paid.score,baseline);
  const manual=await game.launch(.02),manualSamples=[...manual.trace,manual.flight,...await game.advance(180,'age',.08)];manualSamples.push(await game.figure('tuck'));manualSamples.push(...await game.advance(240,'remaining',SAFE_OPEN_REMAINING));
  const beforeOpen=await game.read();assert(beforeOpen.duration-beforeOpen.age>=.45);const opened=await game.openBody();assert.equal(opened.routine.figure.pitch,beforeOpen.routine.figure.pitch);assert.equal(opened.routine.figure.twist,beforeOpen.routine.figure.twist);assert(distance(opened.position,beforeOpen.position)<1e-10,'manual OPEN moved COM');manualSamples.push(opened,...await game.advance(360,'land'));
  const manualCatch=await game.read();healthyCatch(manual.before,manualCatch,'manual safe OPEN');validatePhysical(manualSamples,'manual safe OPEN');assert(manualCatch.show.lastBank.figures.includes('tuck'));
  await game.menu();await game.reload();assert.equal((await game.menuState()).autoOpenPreference,false,'manual setting failed to survive reload in the shell');await game.start('marina');assert.equal((await game.read()).routine.autoOpen,false,'the reloaded manual preference did not reach the real game');assert.deepEqual(await game.legacy(),LEGACY_RECORDS);
  results.risk={status:'PASS',pendingLost:true,scorePreserved:baseline,firstRescueFree:true,secondCostsLife:true,pausedChargeCancelled:true};suite.report.runs.push(results.risk);
  assert.equal(game.errors.length,0,game.errors.join('\n'));
 }finally{await game.context.close();}
 console.log('CHECK native Daily show, separate scores and date-locked seed');
 const legacyDaily=JSON.stringify({d:19990101,s:543210}),previousShort=JSON.stringify({version:1,d:20261129,scores:{'marina:0':987654}}),previousLong=JSON.stringify({version:2,d:20261129,scores:{'marina:0':876543}}),dailyGame=await suite.open('marc',true,{initialStorage:{ts3d_daily:legacyDaily,ts3d_show_daily_v1:previousShort,ts3d_show_daily_v2:previousLong,[SHOW_DAILY_KEY]:'{malformed'}});
 try{
  await dailyGame.click('#showChoices [data-show="marina"]');await dailyGame.click('#settingsBtn');await dailyGame.click('#dailyBtn');
  const started=await dailyGame.page.evaluate(()=>__game.daily());assert(started.active);assert.equal((await dailyGame.read()).show.id,'marina');
  for(let index=0;index<SHOWS[0].end-SHOWS[0].start;index++){
   const launch=await dailyGame.launch(.02),samples=[...launch.trace,launch.flight,...await dailyGame.advance(360,'land')];
   const caught=await dailyGame.read();healthyCatch(launch.before,caught,`daily/${index}`);validatePhysical(samples,'Daily actual seeded course');
   assert.equal(await dailyGame.page.evaluate(()=>__game.daily().seed),started.seed,'Daily seed changed during its run');
  }
  const final=await dailyGame.read();assert.equal(final.mode,'over');assert(final.result.finished);
  const saved=await dailyGame.page.evaluate(()=>({short:JSON.parse(localStorage.getItem('ts3d_show_daily_v3')),previous:localStorage.getItem('ts3d_show_daily_v1'),previousLong:localStorage.getItem('ts3d_show_daily_v2'),legacy:localStorage.getItem('ts3d_daily'),daily:__game.daily()}));
  assert.equal(saved.short.version,3);assert.equal(saved.short.d,started.seed);assert.equal(saved.short.scores['marina:0'],final.score);assert.equal(saved.daily.best,final.score);assert.equal(saved.legacy,legacyDaily);assert.equal(saved.previous,previousShort);assert.equal(saved.previousLong,previousLong);
  await dailyGame.menu();const label=await dailyGame.page.locator('#dailyBtn').getAttribute('aria-label');assert(label.includes('MARINA')&&label.includes(String(final.score.toLocaleString('en'))),'Daily menu did not reflect the selected show and newly saved best');
  await dailyGame.reload();assert.equal((await dailyGame.menuState()).enginePresent,false,'Daily reload eagerly imported the engine');
  assert((await dailyGame.menuState()).dailyLabel.includes(String(final.score.toLocaleString('en'))),'reloaded shell omitted the Daily best');
  await dailyGame.click('#settingsBtn');await dailyGame.click('#dailyBtn');
  assert.equal(await dailyGame.page.evaluate(()=>__game.daily().best),final.score,'Daily best was not reloaded');assert.equal(await dailyGame.page.evaluate(()=>localStorage.getItem('ts3d_daily')),legacyDaily);
  assert.equal(await dailyGame.page.evaluate(()=>localStorage.getItem('ts3d_show_daily_v1')),previousShort);assert.equal(await dailyGame.page.evaluate(()=>localStorage.getItem('ts3d_show_daily_v2')),previousLong);
  results.daily={status:'PASS',show:'marina',seed:started.seed,score:final.score,legacyUnchanged:true,reload:true,label};suite.report.runs.push(results.daily);assert.equal(dailyGame.errors.length,0,dailyGame.errors.join('\n'));
 }finally{await dailyGame.context.close();}
}catch(error){exitCode=1;suite.report.failures.push({message:error.message,stack:error.stack});console.error('FULL SMOKE FAILURE',error.stack);}
finally{
 console.log('RESULTS',JSON.stringify(results,null,1));
 try{await suite.finish();}catch{exitCode=1;}
}
console.log('EXIT CODE',exitCode);process.exit(exitCode);
