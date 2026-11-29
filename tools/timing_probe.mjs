// Focused native release-risk integration, not the full 96-bar/Gold matrix.
import assert from 'node:assert/strict';
import {createRoutineSuite,TAP_HOLD,CHARGED_HOLD,validatePhysical} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'timing-probe');let game;
suite.report.scope='Both bodies: three consecutive skilled native catches, clearly EARLY and LATE open-body releases, actual phone gauge geometry and the consumed release verdict. No warp or internal planner.';
async function gauge(){
 const value=await game.page.evaluate(()=>{
  const e=document.getElementById('jumpTiming'),track=e.querySelector('[role=meter]'),rect=e.getBoundingClientRect(),r=track.getBoundingClientRect();
  const controls=[...document.querySelectorAll('#gameActions button')].filter(button=>button.offsetWidth&&button.offsetHeight).map(button=>{const b=button.getBoundingClientRect();return{x:b.x,y:b.y,w:b.width,h:b.height};});
  return{timing:__game.launchTiming(),hidden:e.hidden,grade:e.dataset.grade,suitable:e.dataset.suitable,feedback:e.dataset.feedback,text:e.innerText,marker:Number(track.getAttribute('aria-valuenow')),rect:{x:rect.x,y:rect.y,w:rect.width,h:rect.height},track:{x:r.x,y:r.y,w:r.width,h:r.height},good:e.querySelector('.timing-good').style.transform,perfect:e.querySelector('.timing-perfect').style.transform,controls,width:innerWidth,height:innerHeight};
 });
 assert(!value.hidden);assert.equal(value.grade,value.timing.grade);assert.equal(value.suitable,String(value.timing.suitable));assert.equal(value.marker,Math.round(value.timing.cursor*100));
 const r=value.rect;assert(r.w>30&&r.w<=200&&r.h<=64,'the timing cue became a large panel');assert(r.x>=0&&r.y>=0&&r.x+r.w<=value.width&&r.y+r.h<=value.height);
 assert(!value.controls.some(b=>r.x<b.x+b.w&&r.x+r.w>b.x&&r.y<b.y+b.h&&r.y+r.h>b.y),'timing gauge overlaps a real action button');
 return value;
}
try{
 for(const character of['marc','claire']){
  game=await suite.open(character,true,{fullfx:true});await game.start('marina');await game.advance(1);
  const initialGauge=await gauge(),startImage=await game.capture('timing-gauge');
  for(const hold of[TAP_HOLD,CHARGED_HOLD,TAP_HOLD]){
   const launch=await game.launch(hold),trace=[...launch.trace,launch.flight,...await game.advance(600,'land')],end=await game.read();
   assert.equal(end.state,'swing');assert.equal(end.active,launch.before.active+1);assert.equal(end.lives,3);assert.equal(end.netSaves,0);assert.equal(end.routine.autoOpen,true);
   suite.report.runs.push({kind:'public green skilled release makes a real catch',character,hold,launch,end,initialGauge,startImage:hold===TAP_HOLD&&end.active===1?startImage:null,physical:validatePhysical(trace,'green gauge catch'),status:'PASS'});
   console.log(`TIMING ${character} green hold=${hold} catch=${end.active}`);
  }
  for(const grade of['early','late']){
   await game.start('marina');await game.down();const held=await game.advance(Math.ceil(CHARGED_HOLD*60));
   const waiting=await game.page.evaluate(grade=>{const trace=[];for(let i=0;i<720;i++){const sample=__routineRead(),t=sample.timing;if(t.ready&&t.grade===grade&&(grade==='early'?t.cursor<=.06:t.cursor>=.60))return trace;__routineTick();trace.push(__routineRead());}throw new Error(`no clear ${grade} phase`);},grade);
   const before=await game.read(),beforeGauge=await gauge();assert.equal(before.timing.suitable,false);assert.equal(before.routine.autoOpen,true);
   await game.up();const release=await game.read();assert.equal(release.state,'fly','bad release was delayed until another window');assert.equal(release.routine.lastReleaseTiming.grade,grade);assert.equal(release.routine.figure.type,null,'the risk witness accidentally selected a figure');
   const feedbackFrame=await game.capture(grade+'-release'),trace=[...held,...waiting,release,feedbackFrame.sample,...await game.advance(600,'land')],end=await game.read();
   assert.equal(end.state,'fumble',`${grade} release unexpectedly caught despite its clear timing error`);assert.equal(end.active,0);assert.equal(end.score,0);assert.equal(end.netSaves,0);assert.equal(end.routine.pending.score,0);assert.equal(end.show.progress.current,0);
   const feedback=await game.page.locator('#jumpTiming').evaluate(e=>({grade:e.dataset.grade,feedback:e.dataset.feedback,text:e.innerText}));
   suite.report.runs.push({kind:'clearly off-window native release genuinely misses in default Flow, no OPEN/figure fault',character,grade,beforeGauge,release,end,feedback,frame:feedbackFrame,physical:validatePhysical(trace,grade+' departure',{allowFall:true}),status:'PASS'});
   console.log(`TIMING ${character} ${grade} cursor=${before.timing.cursor} real miss PASS`);
  }
  assert.deepEqual(game.errors,[]);await game.context.close();game=null;
 }
}catch(error){suite.report.failures.push(error.stack||error.message);suite.report.runs.push({kind:'focused native failure',status:'FAIL',error:error.message,last:await game?.read().catch(()=>null),image:await game?.capture('FAIL').catch(()=>null)});console.error(error);}
finally{await game?.context.close();await suite.finish();}
