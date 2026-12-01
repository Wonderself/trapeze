import test from 'node:test';
import assert from 'node:assert/strict';
import {elapsedChargeSeconds} from '../src/charge-clock.js';
import {chargeEffort} from '../src/routine-controller.js';

test('a native 280ms hold reaches full charge between slow display frames',()=>{
 const held=elapsedChargeSeconds(2,2.2,1000,1280);
 assert.equal(held,.28);assert.equal(chargeEffort(held),1);
 assert(chargeEffort(elapsedChargeSeconds(2,2.1,1000,1100))<1);
});
test('deterministic physical steps and native high-rate input share the same charge duration',()=>{
 assert.equal(elapsedChargeSeconds(2,2.3,1000,1010),2.3-2);
 assert.equal(elapsedChargeSeconds(2,2.25,1000,1280),.28);
 assert.equal(elapsedChargeSeconds(2,2.3,null,undefined),2.3-2);
});
test('invalid or backwards clocks cannot create a negative or nonfinite charge',()=>{
 assert.equal(elapsedChargeSeconds(2,1,1000,900),0);
 assert.equal(elapsedChargeSeconds(NaN,Infinity,undefined,undefined),0);
 assert.equal(elapsedChargeSeconds(2,2.1,1000,NaN),2.1-2);
});
