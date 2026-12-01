// Finished shows and expressive native play. This intentionally replaces the
// former JUMP/WAIT/GRAB contract; a simple open flight needs no aerial QTE.
import assert from 'node:assert/strict';
import {createRoutineSuite,SHOWS,SHOW_PROGRESS_KEY,FIGURES,LEGACY_RECORDS,TAP_HOLD,CHARGED_HOLD,verifyShowProgramme,validatePhysical,measuredTurns,measuredBodyAxes,distance} from './routine_browser.mjs';

const focusedShow=process.argv.find(arg=>arg.startsWith('--show='))?.slice(7)||null;
assert(!focusedShow||SHOWS.some(show=>show.id===focusedShow),'unknown focused show');
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'experience');
suite.report.scope=focusedShow||'all three v3 shows20/28/36 and introductory open flights; skilled departures read only the visible timing gauge';
async function showApplause(game){const audio=await game.page.evaluate(()=>__game.audio());if(audio.ready&&!audio.muted)assert(audio.crowd?.shows>=1,'an actual finished show never reached its applause hook');return{checked:!!audio.ready&&!audio.muted,shows:audio.crowd?.shows??0};}
function checkBank(before,after,label){
  assert.equal(after.state,'swing',`${label}: did not make a real receiving grip`);
  assert.equal(after.active,before.active+1);assert.equal(after.lives,before.lives);assert.equal(after.netSaves,before.netSaves);
  assert(after.catchDisplacement<1e-9&&after.visualCatchCOMJump<.005,`${label}: capture moved COM`);
  assert(after.catchEnergyAfter<=after.catchEnergyBefore+1e-8,`${label}: catch injected energy`);
  assert(Number.isFinite(after.catchGap)&&after.catchGap<=.035+1e-9,`${label}: actual pre-admission palms were not at the receiving bar`);
  assert.equal(after.routine.banked,after.score);assert.equal(after.routine.pending.score,0,'pending points were not banked/cleared at contact');
}
async function transfer(game,index,{expressive=false}={}){
  const before=await game.read(),ringDeparture=before.show.route.ringLaunches.includes(before.active),compactRing=ringDeparture&&before.show.id==='regatta';
  const chooseFigure=expressive&&(!ringDeparture||compactRing);
  // The advanced hoop rewards a real compact shape on the low arc. Marina
  // introduces its ring with a plain open tap. Both bodies use the same inputs.
  const boosted=before.encounter.current.type==='monkey';
  // Two different, declared flights must each bank a real two-style chain.
  // Figure choices stay fixed; departure timing follows the public gauge,
  // never an internal interception planner or a catch-ready oracle.
  const easyChain=expressive&&before.show.id==='airshow'&&[0,6].includes(index);
  const hold=ringDeparture||easyChain?TAP_HOLD:chooseFigure&&(boosted||index%3===1)?CHARGED_HOLD:TAP_HOLD;
  // The optional Marina ring objective needs a lower open-body arc. Aim in
  // the leading visible green segment; ordinary and raw releases are unchanged.
  const gaugeAim=expressive&&ringDeparture&&before.show.id==='marina'?'early-green':'first';
  const launch=await game.launch(hold,{gaugeAim}),samples=[...launch.trace,launch.flight];
  const record={index,from:launch.before.active,hold,gaugeAim:launch.gaugeAim,actualHold:launch.actualHold,releaseTiming:launch.releaseTiming,policy:compactRing?'Flow compact flip through advanced ring':ringDeparture?'Flow open arc for introductory ring':chooseFigure?'Flow aerial routine without OPEN input':'simple open Flow flight',release:launch.released,launch:launch.flight,figures:[]};
  assert.equal(launch.flight.routine.figure.type,null,'an ordinary release started an unrequested figure');
  if(chooseFigure){
    samples.push(...await game.advance(240,'age',.08));
    const type=compactRing||easyChain?'tuck':boosted?'pike':Object.keys(FIGURES)[index%6];record.figures.push(type);samples.push(await game.figure(type));
    if(boosted||easyChain){const second=easyChain?'twist':'corkscrew';samples.push(...await game.advance(240,'age',easyChain?.75:.95));record.figures.push(second);samples.push(await game.figure(second));}
    samples.push(...await game.advance(240,'remaining',.58));
    const beforeOpen=await game.read();assert.equal(beforeOpen.state,'fly');record.pendingBeforeAutoOpen=beforeOpen.routine.pending;
    assert(beforeOpen.routine.pending.trickScore>0,'visible sustained figures never earned provisional points');
  }
  samples.push(...await game.advance(300,'land'));const caught=await game.read();
  // A final grip may already have entered the result screen. Its geometry and
  // bar index must still identify an actual contact rather than a warp.
  checkBank(launch.before,caught,`${game.character}/${launch.flight.show.id}/${index}`);
  record.physical=validatePhysical(samples,'successful show transfer');record.measuredRotation=measuredTurns(samples.filter(s=>s.state==='fly'));
  record.actualBodyAxes=measuredBodyAxes(samples.filter(s=>s.state==='fly'));
  record.compactness=samples.filter(s=>s.state==='fly').map(s=>(distance(s.joints.hips[0],s.joints.ankles[0])+distance(s.joints.hips[1],s.joints.ankles[1]))/2);
  record.bank=caught.show.lastBank;record.after=caught;
  assert.equal(caught.routine.autoOpen,true,'the main experience silently switched to harder Manual');
  if(record.figures.length){assert(samples.some(s=>s.routine.autoOpenTriggered),'Flow never opened the chosen routine');for(const type of new Set(record.figures))assert(record.bank.figures.includes(type),`the real ${type} was not qualified/banked`);}
  else assert.equal(record.bank.figures.length,0,'a simple open flight received an unrequested figure');
  return record;
}

try{
  for(const character of['marc','claire']){
    const game=await suite.open(character,true);
    try{
      assert.equal((await game.menuState()).autoOpenPreference,true,'a fresh player does not start in accessible Flow');
      if(!focusedShow){
      const basic={kind:'first show without mandatory aerial QTE',character,flights:[]};suite.report.runs.push(basic);
      const basicRun=await game.start('marina');basic.start=await game.capture('basic-start');
      for(let i=0;i<basicRun.show.transfers;i++)basic.flights.push(await transfer(game,i));
      const firstResult=await game.read();assert(firstResult.result?.finished);assert(firstResult.result.stars>=1);assert.equal(firstResult.show.progress.current,basicRun.show.transfers);
      basic.result=firstResult.result;basic.showApplause=await showApplause(game);basic.frame=await game.capture('basic-result');basic.status='PASS';
      }
      for(const show of SHOWS.filter(show=>!focusedShow||show.id===focusedShow)){
        const run={kind:'expressive finished show',character,show:show.id,flights:[]};suite.report.runs.push(run);
        try{
        await game.start(show.id);const began=await game.read();verifyShowProgramme(began.show);assert.equal(began.active,began.show.startIndex);
        for(let i=0;i<began.show.transfers;i++){
          run.flights.push(await transfer(game,i,{expressive:true}));
          if(i===0&&show.id==='airshow')run.firstCatch=await game.capture('airshow-catch');
        }
        const end=await game.read();assert(end.result?.finished,'show never reached a real finished result');assert.equal(end.result.id,show.id);
        assert.equal(end.show.progress.current,end.show.progress.total);assert.equal(end.result.stars,1+Number(end.result.objectives[1].done)+Number(end.result.objectives[2].done));
        assert(end.result.objectives[0].done);assert(end.result.objectives[1].done,'the deliberate figure/style objective was not completed');
        assert.equal(end.result.stars,3,'the chosen figure/low-ring route did not physically earn GOLD');
        if(show.id==='airshow'){
          const genuineChains=run.flights.filter(f=>new Set(f.bank.figures).size>=2);
          assert(genuineChains.length>=2,'Airshow did not physically bank two distinct two-style flights');
          assert(end.result.objectives.find(g=>g.id==='chains')?.done,'two genuine linked flights did not complete the chain objective');
        }
        assert.equal(end.progress.key,SHOW_PROGRESS_KEY,'new96-bar shows reused a historical progress key');
        run.result=end.result;run.showApplause=await showApplause(game);run.frame=await game.capture(`${show.id}-result`);
        const saved=end.progress.shows.find(s=>s.id===show.id);assert(saved.stars>=end.result.stars);assert(saved.bestScore>=end.score);
        if(show.id!=='regatta'){
          await game.click('#nextShowBtn');const next=await game.read();assert.equal(next.state,'swing');assert.equal(next.show.id,SHOWS[SHOWS.findIndex(s=>s.id===show.id)+1].id,'NEXT did not start the next show immediately');
        }else{
          await game.click('#replayBtn');const retry=await game.read();assert.equal(retry.state,'swing');assert.equal(retry.show.id,show.id);assert.equal(retry.active,show.start);assert.equal(retry.score,0);
        }
        run.status='PASS';
        console.log(`EXPERIENCE ${character}/${show.id}: GOLD with ${run.flights.length} real receiving grips`);
        }catch(error){
          run.status='FAIL';run.error=error.message;run.last=await game.read();run.frame=await game.capture(`${show.id}-FAIL`).catch(()=>null);
          suite.report.failures.push(`${character}/${show.id}: ${error.message}`);console.error(`EXPERIENCE ${character}/${show.id}: ${error.message}`);
        }
      }
      if(!focusedShow){const banked=new Set(suite.report.runs.filter(r=>r.character===character&&r.kind==='expressive finished show').flatMap(r=>r.flights.flatMap(f=>f.bank.figures)));for(const type of Object.keys(FIGURES))assert(banked.has(type),`${character} never physically landed the new ${type}`);}
      assert.deepEqual(await game.legacy(),LEGACY_RECORDS,'new show statistics overwrote historical records');assert.deepEqual(game.errors,[]);
    }catch(error){suite.report.failures.push(`${character}: ${error.message}`);suite.report.runs.push({kind:'failure',character,status:'FAIL',error:error.message,last:await game.read(),frame:await game.capture('FAIL').catch(()=>null)});}
    finally{await game.context.close();}
  }
}catch(error){suite.report.failures.push(`setup: ${error.message}`);}
finally{await suite.finish();}
