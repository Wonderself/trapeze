import test from 'node:test';
import assert from 'node:assert/strict';
import {installRoutineInputClock} from './routine_input_clock.mjs';
import {elapsedChargeSeconds} from '../game3d/src/charge-clock.js';
import {chargeEffort} from '../game3d/src/routine-controller.js';
function fixture(){let wall=1000,frame=1000;const env={performance:{now:()=>wall},__routineVirtualNow:()=>frame};const clock=installRoutineInputClock(env);return{env,clock,wall:delta=>wall+=delta,frame:delta=>frame+=delta};}
test('slow protocol roundtrips cannot turn two declared RAF frames into a charged tap',()=>{
 const f=fixture();f.clock.begin('Space');const started=f.env.performance.now();f.wall(70.3);f.frame(1000/30);
 const age=elapsedChargeSeconds(0,1/30,started,f.env.performance.now());assert(Math.abs(age-1/30)<1e-12);assert(chargeEffort(age)<.05);
 assert(chargeEffort(elapsedChargeSeconds(0,1/30,1000,1070.3))>.05,'the former mixed clocks must reproduce the CI regression');
 f.clock.end('Space');assert.equal(f.env.performance.now(),1070.3);
});
test('eighteen declared frames still produce the real full charge with no app or launch override',()=>{
 const f=fixture();f.clock.begin('pointer');const started=f.env.performance.now();f.wall(17);for(let i=0;i<18;i++)f.frame(1000/60);
 assert.equal(chargeEffort(elapsedChargeSeconds(0,.3,started,f.env.performance.now())),1);f.clock.end('pointer');
});
test('paint, loading and GPU timeout intervals keep native time outside a held input',()=>{
 const f=fixture();assert.equal(f.env.performance.now(),1000);f.wall(4001);assert.equal(f.env.performance.now(),5001);
 f.clock.begin('pointer');f.clock.begin('KeyF');f.frame(50);f.clock.end('KeyF');assert.equal(f.env.performance.now(),1050);
 f.clock.end('pointer');assert.equal(f.env.performance.now(),5001);f.clock.begin('Space');f.clock.reset();f.wall(10001);assert.equal(f.env.performance.now(),15002);
 assert.equal(f.clock.snapshot().active,false);
});
