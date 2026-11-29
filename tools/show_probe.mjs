// Short first-play audit of a prototype. Native inputs and fixed choices;
// only the public launch gauge schedules departures; no internal planner chooses actions.
import assert from 'node:assert/strict';
import path from 'node:path';
import {createRoutineSuite,SHOWS,CHARGED_HOLD,SAFE_OPEN_REMAINING,validatePhysical,measuredTurns} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'prototype-probe');
let game;
try{
  game=await suite.open('marc',true,{fullfx:true});
  const start=await game.start('marina');suite.report.runs.push({kind:'native start',character:'marc',status:'PASS',sample:start,frame:await game.capture('marina-start')});
  for(const type of['tuck','layout','twist']){
    if(type!=='tuck')await game.start('marina');
    const row={kind:`first play ${type}`,character:'marc',trace:[]};suite.report.runs.push(row);
    const launched=await game.launch(CHARGED_HOLD);row.trace.push(...launched.trace);row.launch=launched.flight;row.charging=launched.beforeRelease;
    assert.equal(row.launch.state,'fly');row.trace.push(...await game.advance(120,'age',.08));row.trace.push(await game.figure(type));
    row.trace.push(...await game.advance(24));row.figureFrame=await game.capture(`${type}-figure`);
    // Same actual rendered frame, with only HUD visibility changed for the
    // independent silhouette review. No pose/physics/camera changes.
    await game.page.evaluate(()=>{for(const id of['hud','gameActions','pauseBtn']){const e=document.getElementById(id);if(e){e.dataset.probeVisibility=e.style.visibility;e.style.visibility='hidden';}}});
    row.silhouette=path.join(suite.out,`marc-${type}-body.png`);await game.page.screenshot({path:row.silhouette});
    await game.page.evaluate(()=>{for(const id of['hud','gameActions','pauseBtn']){const e=document.getElementById(id);if(e){e.style.visibility=e.dataset.probeVisibility||'';delete e.dataset.probeVisibility;}}});
    row.trace.push(...await game.advance(240,'remaining',SAFE_OPEN_REMAINING));row.beforeOpen=await game.read();row.trace.push(await game.openBody());
    row.trace.push(...await game.advance(300,'land'));row.end=await game.read();assert.equal(row.end.state,'swing');assert.equal(row.end.active,1);
    row.physical=validatePhysical(row.trace,`${type} first play`);row.rotation=measuredTurns(row.trace.filter(s=>s.state==='fly'));row.status='PASS';
    console.log(`PROTOTYPE ${type}: ${row.launch.duration.toFixed(3)}s air, catch made`);
  }
  const completed={kind:'short finished show, native NEXT',character:'marc',flights:[]};suite.report.runs.push(completed);
  for(let i=1;i<start.show.transfers;i++){
    const flight=await game.launch(.02),trace=[...flight.trace,flight.flight,...await game.advance(300,'land')],end=await game.read();
    assert.equal(end.active,i+1);assert.equal(end.state,'swing');validatePhysical(trace,'simple open flight');completed.flights.push({duration:flight.flight.duration,end});
  }
  completed.result=(await game.read()).result;assert(completed.result?.finished);completed.frame=await game.capture('finished-marina');
  await game.click('#nextShowBtn');completed.next=await game.read();assert.equal(completed.next.show.id,'airshow');assert.equal(completed.next.active,SHOWS[1].start);completed.nextFrame=await game.capture('next-airshow');completed.status='PASS';
  await game.setAutoOpen(false);await game.start('marina');const launch=await game.launch(CHARGED_HOLD);await game.advance(120,'age',.08);await game.figure('tuck');await game.advance(360,'land');
  const miss=await game.read();assert.equal(miss.state,'fumble');const retry={kind:'chosen overcommit and immediate native retry',character:'marc',miss,frame:await game.capture('overcommit-miss')};suite.report.runs.push(retry);
  await game.press();await game.advance(30,'recovered');retry.end=await game.read();assert.equal(retry.end.state,'swing');assert.equal(retry.end.active,launch.before.active);retry.frameAfter=await game.capture('retry-ready');retry.status='PASS';
  assert.deepEqual(game.errors,[]);
}catch(error){suite.report.failures.push(error.message);suite.report.runs.push({kind:'first-play failure',status:'FAIL',error:error.message,errors:game?.errors,last:game?await game.read().catch(()=>null):null,frame:game?await game.capture('FAIL').catch(()=>null):null});console.error(error.stack);}
finally{await game?.context.close();await suite.finish();}
