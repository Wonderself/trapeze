import test from 'node:test';
import assert from 'node:assert/strict';
import {createLaunchTimingCue} from '../src/launch-timing-cue.js';

test('pre-charge guidance forecasts once per bounded interval and leaves actual release timing intact',()=>{
 let calls=0;
 const prediction={cursor:.28,grade:'perfect'},timing=Object.freeze({cursor:.12,grade:'early',good:Object.freeze([.124,.416])});
 const cue=createLaunchTimingCue({forecast:()=>{calls++;return prediction;}});
 for(let frame=0;frame<5;frame++){
  const state=cue.update({visible:true,timing,time:frame/120,identity:'marc:0'});
  assert.equal(state.prediction,prediction);assert.equal(state.cursor,.12);assert.equal(state.grade,'early');assert.equal(state.good,timing.good);
 }
 assert.equal(calls,1);
 cue.update({visible:true,timing,time:.081,identity:'marc:0'});assert.equal(calls,2);
});

test('charging and hidden screens never run a forecast; release feedback always uses the current cursor',()=>{
 let calls=0;const cue=createLaunchTimingCue({forecast:()=>{calls++;return {cursor:.3,grade:'perfect'};}});
 const timing={cursor:.6,grade:'late'};
 for(const input of [{visible:false},{visible:true,charging:true}]){
  const state=cue.update({...input,timing,time:1,identity:'marc:0'});assert.equal(state.prediction,null);assert.equal(state.cursor,.6);assert.equal(state.grade,'late');
 }
 assert.equal(calls,0);
});

test('retries, changed actor/bar and returning from a hidden screen invalidate stale forecasts',()=>{
 let calls=0;const cue=createLaunchTimingCue({forecast:()=>({cursor:++calls/10,grade:'good'})});const timing={cursor:.1};
 const update=(time,identity)=>cue.update({visible:true,timing,time,identity});
 assert.equal(update(10,'marc:4').prediction.cursor,.1);
 assert.equal(update(10.01,'claire:4').prediction.cursor,.2);
 assert.equal(update(10.02,'claire:5').prediction.cursor,.3);
 assert.equal(update(2,'claire:5').prediction.cursor,.4);
 cue.update({visible:false,time:2.01});assert.equal(update(2.02,'claire:5').prediction.cursor,.5);
});
