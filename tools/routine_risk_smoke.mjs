// Chosen risk: charge, sustained figures, continuous OPEN and fast retry.
import assert from 'node:assert/strict';
import {createRoutineSuite,LEGACY_RECORDS,SAFE_OPEN_REMAINING,validatePhysical,measuredTurns,compactTrace,distance} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'routine-risk');
const last=samples=>samples.at(-1);
const compactness=s=>(distance(s.joints.hips[0],s.joints.ankles[0])+distance(s.joints.hips[1],s.joints.ankles[1]))/2;

async function landing(game,samples){samples.push(...await game.advance(360,'land'));const end=await game.read();return end;}
function caught(before,end){
  assert.equal(end.state,'swing');assert.equal(end.active,before.active+1);assert.equal(end.lives,before.lives);assert.equal(end.netSaves,before.netSaves);
  assert(end.catchDisplacement<1e-9&&end.visualCatchCOMJump<.005,'receiving grip projected COM');
  assert(end.catchEnergyAfter<=end.catchEnergyBefore+1e-8,'receiving grip injected energy');
}

async function chargeCase(game,phase,hold){
  await game.start('marina');await game.advance(Math.round(phase*60));const launch=await game.launch(hold);
  const row={kind:'charge and responsive release',character:game.character,phase,hold,before:launch.before,firstHeld:launch.held[0],released:launch.released,launch:launch.flight};
  assert(launch.held[0].routine.holdAge>0||launch.held[0].routine.charge>0,'the first held frame had no control response');
  assert.equal(launch.flight.routine.figure.type,null,'holding/releasing the primary button triggered an aerial figure');
  row.wait=launch.flight.routine.lastLaunchWait;assert(Number.isFinite(row.wait)&&row.wait>=0,'real release-to-takeoff delay missing');
  row.duration=launch.flight.duration;row.effort=launch.flight.routine.launchEffort;
  const samples=[...launch.trace,launch.flight],end=await landing(game,samples);caught(launch.before,end);
  row.rise=Math.max(...samples.filter(s=>s.state==='fly').map(s=>s.position[1]))-launch.flight.position[1];
  row.physical=validatePhysical(samples,'tap/charged flight');row.end=end;row.status='PASS';return row;
}

async function figureCase(game,type,remaining){
  await game.start('marina');const launch=await game.launch(.70),samples=[...launch.trace,launch.flight];
  samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure(type));
  const row={kind:'figure and chosen opening',character:game.character,type,remaining,launch:launch.flight};
  if(remaining!==null){
    samples.push(...await game.advance(300,'remaining',remaining===.45?SAFE_OPEN_REMAINING:remaining+1/60+.0001));
    row.beforeOpen=await game.read();assert.equal(row.beforeOpen.state,'fly');
    assert.equal(row.beforeOpen.score,launch.before.score,'provisional figure/collectible points entered the bank in midair');
    assert(row.beforeOpen.routine.pending.score>0,'a visible qualified figure produced no pending reward');
    row.openRemaining=row.beforeOpen.duration-row.beforeOpen.age;
    if(remaining>=.45)assert(row.openRemaining>=remaining,'test protocol pressed past the declared safe boundary');
    samples.push(await game.openBody());
  }
  const end=await landing(game,samples);row.end=end;row.caught=end.state==='swing'&&end.active===launch.before.active+1;
  row.physical=validatePhysical(samples,`${type} opening`,{allowFall:remaining===null||remaining<.45});
  const airborne=samples.filter(s=>s.state==='fly');row.rotation=measuredTurns(airborne);row.minimumLegLength=Math.min(...airborne.map(compactness));row.maximumLegLength=Math.max(...airborne.map(compactness));
  const completed=airborne.flatMap(s=>s.routine.figure.completed||[]),seen=new Set();
  row.completed=completed.filter(e=>!seen.has(e.id)&&seen.add(e.id));
  const repeats=row.completed.filter(e=>e.type===type);if(repeats.length>1)assert(repeats[1].points<repeats[0].points,'repeating the same completed figure was not discounted');
  if(remaining!==null&&remaining>=.45){
    caught(launch.before,end);assert(end.show.lastBank.figures.includes(type),'a completed real figure was not banked');
    assert(row.completed.some(e=>e.type===type&&e.qualified),'a style was banked without a qualified physical figure');
    const axis=type==='twist'?1:0;
    assert(Math.abs(row.rotation.signed[axis])>5.5,`${type} was counted without a real full ${axis===1?'axial':'somersault'} turn`);
    assert.equal(end.routine.pending.score,0);assert(end.score>launch.before.score);
  }
  if(!row.caught){
    assert.equal(end.state,'fumble','an unready body must continue into a real falling phase');assert.equal(end.active,launch.before.active);
    assert.equal(end.score,launch.before.score,'fall erased banked points or kept provisional points');assert.equal(end.routine.pending.score,0,'fall did not discard its pending rewards');
    assert.equal(end.show.figuresLanded,0,'unlanded figures completed a show objective');
    row.fallFrame=await game.capture(`${type}-${remaining===null?'no-open':'late-open'}-fall`);
    await game.advance(3);const beforeRetry=await game.read();assert.match(beforeRetry.primaryLabel,/RETRY/i,'a miss offers no immediate retry action');
    await game.press();await game.advance(30,'recovered');const retry=await game.read();assert.equal(retry.state,'swing');assert.equal(retry.active,launch.before.active);assert.equal(retry.score,launch.before.score);
    assert.equal(retry.netSaves,1,'the first free rescue must be per run');assert.equal(retry.lives,3);row.retry=retry;
  }
  row.trace=compactTrace(samples);row.status='PASS';return row;
}

try{
  for(const character of['marc','claire']){
    const game=await suite.open(character,true);
    try{
      const rows=[];
      for(const phase of[0,.6,1.2,1.8,2.4,3,3.6,4.2])for(const hold of[.02,.70]){
        try{const row=await chargeCase(game,phase,hold);suite.report.runs.push(row);rows.push(row);}
        catch(error){suite.report.failures.push(`${character}/charge ${phase}/${hold}: ${error.message}`);suite.report.runs.push({kind:'charge failure',character,status:'FAIL',error:error.message,last:await game.read()});}
      }
      const delays=rows.map(r=>r.wait).sort((a,b)=>a-b),p90=delays[Math.ceil(delays.length*.90)-1];
      const average=(items,key)=>items.reduce((n,r)=>n+r[key],0)/items.length;
      const taps=rows.filter(r=>r.hold<.1),charged=rows.filter(r=>r.hold>.6);
      const response={kind:'measured control response',character,p90LaunchDelay:p90,maxLaunchDelay:Math.max(...delays),tapAir:average(taps,'duration'),chargedAir:average(charged,'duration'),tapRise:average(taps,'rise'),chargedRise:average(charged,'rise')};suite.report.runs.push(response);
      try{
        assert(rows.length===16&&p90<=.25,'90% of release phases must take off within250ms');
        assert(response.chargedAir>=response.tapAir+.25,'charge did not produce meaningfully more real airtime');
        assert(response.chargedRise>=response.tapRise+.45,'charged flight is not visibly higher');response.status='PASS';
      }catch(error){response.status='FAIL';response.error=error.message;suite.report.failures.push(`${character}/response: ${error.message}`);}
      const identities={};let voluntaryMisses=0;
      for(const type of['tuck','layout','twist'])for(const remaining of[.65,.45,.06,null]){
        try{const row=await figureCase(game,type,remaining);suite.report.runs.push(row);if(remaining===.45)identities[type]=row;if(!row.caught)voluntaryMisses++;}
        catch(error){suite.report.failures.push(`${character}/${type}/open${remaining}: ${error.message}`);suite.report.runs.push({kind:'figure failure',character,type,remaining,status:'FAIL',error:error.message,last:await game.read(),frame:await game.capture(`${type}-FAIL`).catch(()=>null)});}
      }
      assert(voluntaryMisses>=3,'sustaining figures too long never creates real chosen risk');
      assert(identities.layout.minimumLegLength>identities.tuck.minimumLegLength+.25,'compact flip and straight layout have indistinguishable real limb shapes');
      assert(identities.layout.rotation.signed[0]*identities.tuck.rotation.signed[0]<0,'FLIP and LAYOUT did not turn in opposite actual somersault directions');
      assert(Object.values(identities).some(row=>row.completed.filter(e=>e.type===row.type).length>1),'no real repeated turn exercised scoring decay');
      assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);
    }catch(error){suite.report.failures.push(`${character}: ${error.message}`);}
    finally{await game.context.close();}
  }
}catch(error){suite.report.failures.push(`setup: ${error.message}`);}
finally{await suite.finish();}
