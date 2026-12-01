import test from 'node:test';
import assert from 'node:assert/strict';
import {AERIAL_COMBOS,aerialComboSequence} from '../src/aerial-combo-catalog.js';
import {createAerialComboDirector,previewAerialCombo,aerialComboOptions} from '../src/aerial-combos.js';
import {createRoutineController,beginRoutineFlight,requestRoutineStance,stepRoutine,openRoutine,bankRoutine,discardRoutine,canCatchRoutine} from '../src/routine-controller.js';

function flight({duration=2.3,autoOpen=true,id=1,pitchRate=.4,pitch=-.2}={}){
 const routine=createRoutineController({autoOpen});
 beginRoutineFlight(routine,{flightId:id,duration,pitch,pitchRate,targetPitch:-.3,autoOpen});return routine;
}
function execute(id,{duration=2.3,hz=60,pitchRate=.4,pitch=-.2}={}){
 const routine=flight({duration,pitchRate,pitch}),director=createAerialComboDirector({selected:id}),requests=[];
 director.arm();director.beginFlight(routine);let accumulator=0;
 while(routine.time<duration-1e-8){
  accumulator+=1/hz;
  while(accumulator>=1/120-1e-10&&routine.time<duration-1e-8){
   accumulator-=1/120;
   director.update(routine,{request:type=>{const result=requestRoutineStance(routine,type,{at:routine.time});requests.push({type,result,at:routine.time,events:routine.events.length});return result;}});
   stepRoutine(routine,Math.min(1/120,duration-routine.time),{linkPose:()=>({at:routine.time})});
  }
 }
 director.update(routine);return{routine,director,requests};
}

test('recipes use all six actual figure types and expose six distinct readable combinations',()=>{
 assert.equal(AERIAL_COMBOS.length,6);assert.equal(new Set(AERIAL_COMBOS.map(item=>item.figures.join(':'))).size,6);
 assert.deepEqual(new Set(AERIAL_COMBOS.flatMap(item=>item.figures)),new Set(['tuck','layout','twist','pike','star','corkscrew']));
 assert.equal(aerialComboSequence('orbit'),'FLIP → TWIST');assert.equal(aerialComboSequence('unknown'),'');
});

test('all six recipes bank real, ordered and catchable turns across display cadences and release orientations',()=>{
 for(const hz of[30,60,120])for(const pitchRate of[-.5,.4,1.2])for(const recipe of AERIAL_COMBOS){
  const {routine,director,requests}=execute(recipe.id,{hz,pitchRate});
  assert.equal(requests.length,2,recipe.id);assert.equal(requests[0].result.kind,'started');assert.equal(requests[1].result.kind,'queued');
  assert.equal(requests[0].events,0);assert.equal(requests[1].events,0,'a queue press cannot grant a figure');
  assert(canCatchRoutine(routine),recipe.id+' recovery');assert(routine.lastLink,recipe.id+' actual handoff');
  assert(routine.events.every(event=>event.qualified&&event.rotation>5.9));
  const bank=bankRoutine(routine),result=director.bank(bank);assert(result.completed,recipe.id+' both banked');assert.equal(director.bank(bank),null,'combo landing notification is one-time');
  assert.deepEqual(result.figures,recipe.figures);assert(bank.points>0);assert.equal(bankRoutine(routine).points,0);
 }
});

test('an unavailable long-air recipe remains honest on a short tap without altering recovery or inventing credit',()=>{
 const {routine,director,requests}=execute('firefly',{duration:1.95});
 assert.equal(requests[1].result.kind,'rejected');assert(canCatchRoutine(routine));
 const bank=bankRoutine(routine),result=director.bank(bank);assert.equal(result.completed,false);assert.deepEqual(bank.styles,['star']);
 assert.equal(previewAerialCombo('firefly',{duration:1.95}).available,false);
 assert.equal(previewAerialCombo('firefly',{duration:2.3}).available,true);
});

test('freestyle is the default and manual figures, OPEN, fall and a different flight retain priority',()=>{
 const s=flight(),free=createAerialComboDirector();free.beginFlight(s);
 for(let i=0;i<30;i++){free.update(s,{request:()=>{throw Error('Freestyle cannot request a move');}});stepRoutine(s,1/120);}
 assert.equal(s.events.length,0);assert.equal(s.type,null);
 for(const reason of['manual-figure','open','fall']){
  const routine=flight(),director=createAerialComboDirector({selected:'orbit'});director.arm();director.beginFlight(routine);director.cancel(reason);
  for(let i=0;i<60;i++){director.update(routine,{request:()=>{throw Error('Cancelled recipe cannot fire');}});stepRoutine(routine,1/120);}
  assert.equal(director.bank({flightId:1,events:[]}),null);assert.equal(routine.events.length,0);
 }
 const manual=flight(),director=createAerialComboDirector({selected:'orbit'});director.arm();director.beginFlight(manual);assert(requestRoutineStance(manual,'pike').accepted);
 while(manual.time<.12)stepRoutine(manual,1/120);director.update(manual);assert.equal(director.snapshot().active.reason,'manual-figure');assert.equal(manual.type,'pike');
 const next=flight({id:2});director.arm();director.beginFlight(next);beginRoutineFlight(next,{flightId:3,duration:2.3,pitch:0,targetPitch:0});director.update(next);assert.equal(director.snapshot().active.reason,'different-flight');
});

test('manual OPEN cancels the recipe, preserves the live body and cannot score an unlanded sequence',()=>{
 const routine=flight(),director=createAerialComboDirector({selected:'orbit'});director.arm();director.beginFlight(routine);
 while(routine.time<.3){director.update(routine);stepRoutine(routine,1/120);}
 const before={pitch:routine.pitch,twist:routine.twist,rates:{...routine.rates}};
 director.cancel('open');openRoutine(routine);assert.equal(routine.pitch,before.pitch);assert.equal(routine.twist,before.twist);assert.deepEqual(routine.rates,before.rates);
 discardRoutine(routine);assert.equal(director.bank(bankRoutine(routine)),null);assert.equal(routine.pendingPoints,0);
});

test('previews and UI snapshots are detached and cannot mutate a live controller or change score',()=>{
 const routine=flight(),director=createAerialComboDirector({selected:'orbit'});director.arm();director.beginFlight(routine);const before=structuredClone(routine);
 const options=aerialComboOptions({duration:2.3});assert(options.every(item=>item.available));assert.deepEqual(routine,before);
 options[0].figures[0]='fake';const snapshot=director.snapshot();snapshot.active.figures[0]='fake';assert.equal(director.snapshot().active.figures[0],'tuck');
 assert(director.select('orbit'));assert.equal(director.snapshot().active.status,'armed','an unrelated settings refresh cannot cancel the selected combo');
 assert.equal(director.select('unknown'),false);assert.equal(director.snapshot().selected,'orbit');assert.equal(director.select('freestyle'),true);
 assert.deepEqual(routine,before);
});

test('a chosen recipe never auto-runs every jump; CHAIN can arm one flight or start an untouched flight',()=>{
 const routine=flight(),director=createAerialComboDirector({selected:'orbit'});
 director.beginFlight(routine);assert.equal(director.snapshot().active,null,'selection alone cannot run a combo');
 director.arm();assert.equal(director.snapshot().armed,'orbit');director.arm();assert.equal(director.snapshot().armed,null,'second attached press disarms');
 director.arm();director.beginFlight(routine);assert(director.snapshot().active);assert.equal(director.snapshot().armed,null,'arming is consumed by one flight');
 beginRoutineFlight(routine,{flightId:2,duration:2.3,pitch:0,targetPitch:0});director.beginFlight(routine);assert.equal(director.snapshot().active,null);
 while(routine.time<.15)stepRoutine(routine,1/120);assert(director.start(routine));director.update(routine);assert.equal(routine.type,'tuck');
 assert.equal(director.start(routine),false,'CHAIN cannot restart an existing manual or recipe figure');
 const events=director.takeEvents();assert(events.some(event=>event.type==='started'));assert.deepEqual(director.takeEvents(),[]);
});

test('Manual previews label the required OPEN, while the live director never opens the athlete',()=>{
 const preview=previewAerialCombo('orbit',{duration:2.6,autoOpen:false});assert(preview.available);assert(preview.catchReady);assert(preview.requiresManualOpen);
 const routine=flight({duration:2.6,autoOpen:false}),director=createAerialComboDirector({selected:'orbit'});director.start(routine);
 while(routine.time<2.3){director.update(routine);stepRoutine(routine,1/120);}
 assert.equal(routine.autoOpen,false);assert.equal(routine.openRequestedAt,null);assert.equal(routine.autoOpenTriggered,false);
});
