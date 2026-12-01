// CPU-only input policy. Importing the shared harness never opens a browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesPublicLaunchGauge as matches,openRingGaugeAim} from './routine_browser.mjs';
import {SHOW_DEFINITIONS} from '../game3d/src/show-programme.js';
const cue={good:[.124,.416],perfect:[.24,.32],suitable:true,direction:1,grade:'good'};
test('ring aim follows the leading visible green segment and rejects its outside/backward/unready frames',()=>{
 for(const cursor of [.172,.182,.192])assert(matches({...cue,cursor},'good','early-green'));
 for(const cursor of [.12,.16,.21,.24,.28,.42])assert(!matches({...cue,cursor},'good','early-green'));
 assert(!matches({...cue,cursor:.182,suitable:false},'good','early-green'));
 assert(!matches({...cue,cursor:.182,direction:-1},'good','early-green'));
 assert(!matches(null,'good','early-green'));
});
test('aim derives from the displayed windows rather than a fixed course/actor coordinate',()=>{
 assert(matches({...cue,good:[.20,.50],perfect:[.30,.40],cursor:.25},'good','early-green'));
 assert(!matches({...cue,good:[.20,.50],perfect:[.30,.40],cursor:.182},'good','early-green'));
});
test('default perfect/good policy remains unchanged',()=>{
 assert(matches({...cue,cursor:.28,grade:'perfect'},'perfect','first'));
 assert(!matches({...cue,cursor:.182},'perfect','first'));
 assert(matches({...cue,cursor:.182},'good','first'));
 assert(!matches({...cue,cursor:.28,grade:'perfect',suitable:false},'perfect','first'));
});
test('ring inputs read only the public cursor, windows, grade, suitability and direction',()=>{
 const allowed=new Set(['cursor','good','perfect','grade','suitable','direction']);
 const visible=new Proxy({...cue,cursor:.182},{get(target,key){assert(allowed.has(key),'input policy read a trajectory or interception oracle: '+String(key));return target[key];}});
 assert(matches(visible,'good','early-green'));
});

test('all authored Marina ring variants use the shared low/open policy while other bars/shows keep the default',()=>{
 let marinaRings=0;
 for(const show of SHOW_DEFINITIONS)for(const variant of show.variants){
  for(let active=show.startIndex;active<show.endIndex;active++){
   const intended=show.id==='marina'&&variant.route.ringLaunches.includes(active);
   assert.equal(openRingGaugeAim({show:{id:show.id,route:variant.route},active}),intended?'early-green':'first',show.id+'/'+active);
   if(intended)marinaRings++;
  }
 }
 assert.equal(marinaRings,9,'all three actual Marina route variants must be covered');
 assert.equal(openRingGaugeAim({}), 'first');
});
test('open-ring route selection reads public programme metadata and no actor/trajectory oracle',()=>{
 const sample=new Proxy({show:{id:'marina',route:{ringLaunches:[2,8,15]}},active:8},{get(target,key){assert(['show','active'].includes(key));return target[key];}});
 assert.equal(openRingGaugeAim(sample),'early-green');
});
