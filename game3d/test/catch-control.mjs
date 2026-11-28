import assert from 'node:assert/strict';
import {createCatchControl,beginCatchFlight,readCatchControl,requestCatch,consumeCatch,missCatch,catchWindow} from '../src/catch-control.js';
for(const duration of [.825,1.02,1.4333333333])for(const skill of [0,1,2,3,17]){
 const c=createCatchControl();beginCatchFlight(c,8,duration,skill);
 assert.ok(c.closeAt-c.openAt>=.60,'ordinary input offers at least600ms, not a small QTE');
 assert.equal(requestCatch(c,c.openAt-.05),false);assert.equal(c.reason,'too-early');assert.equal(c.armed,false,'WAIT does not secretly arm later');
 assert.equal(readCatchControl(c,c.openAt+.1).ready,true);assert.equal(c.armed,false);
 assert.equal(requestCatch(c,c.openAt),true);assert.equal(readCatchControl(c,c.closeAt).armed,true,'a valid intention survives until physical contact');
 assert.equal(requestCatch(c,c.closeAt),false,'repeated events cannot request another jump');assert.equal(c.catches,0);
 const result=consumeCatch(c,duration);assert.ok(result);assert.equal(result.quality,'good','repeated GRAB cannot rewrite an early intention into a precision bonus');assert.equal(c.catches,1);assert.equal(consumeCatch(c,duration),null,'one contact cannot score twice');
 beginCatchFlight(c,9,duration,skill);assert.equal(c.armed,false,'no grip intention crosses flights');
 assert.equal(requestCatch(c,c.closeAt),true);assert.equal(consumeCatch(c,duration).quality,'perfect','close input rewards precision without changing physical capture');
 beginCatchFlight(c,10,duration,skill);assert.equal(requestCatch(c,c.closeAt+.03),false);missCatch(c);assert.equal(c.lastFailure,'too-late');
 beginCatchFlight(c,11,duration,skill);missCatch(c);assert.equal(c.lastFailure,'no-grab','takeoff alone does not request reception');
}
assert.deepEqual(catchWindow(.825,0),{openAt:.12,closeAt:.8049999999999999});
console.log('PASS voluntary GRAB window, early retry, late rejection, one grip per flight and timing bonus');

const paused=createCatchControl();beginCatchFlight(paused,1,1.02,3);requestCatch(paused,.60);
assert.equal(readCatchControl(paused,.60,false).armed,true,'pausing retains a valid intention');
assert.equal(readCatchControl(paused,.60,false).ready,false,'pause never invites another physical action');
assert.equal(paused.catches,0,'no catch is scored while the clock is paused');
assert.ok(consumeCatch(paused,1.01),'the same intention survives resumption');
console.log('PASS pause preserves armed GRAB while physical time is frozen');
