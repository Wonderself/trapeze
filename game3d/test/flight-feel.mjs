import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createFlightFeel} from '../src/flight-feel.js';

const make=()=>createFlightFeel({scene:new THREE.Scene()});
const position={x:4,y:1,z:0},velocity={x:8,y:9,z:0};
function flight(feel,mode,dt=1/60){
  feel.release({position,velocity,launchMode:mode,effort:.8});
  const frames=[];
  for(let age=dt;age<=1.3;age+=dt){
    const vy=velocity.y-15*age;
    feel.update(dt,{phase:Math.abs(vy)<1.2?'apex':vy>0?'rise':'reach',position:{x:4+8*age,y:1+9*age-7.5*age*age,z:0},velocity:{x:8,y:vy,z:0}});
    frames.push({age,...feel.debug()});
  }
  return frames;
}

test('high and fast launches have distinct bounded departure and hang-time envelopes',()=>{
  const fast=make(),high=make();const a=flight(fast,'tap'),b=flight(high,'charged');
  const at=(frames,time)=>frames.find(f=>f.age>=time);
  assert(at(b,.65).fovKick>at(a,.65).fovKick+.7,'the high launch must sustain its breath beyond the quick departure');
  for(const f of[...a,...b]){
    assert(Number.isFinite(f.fovKick));assert(f.fovKick>=0&&f.fovKick<=6);
    assert(Math.hypot(...f.cameraOffset)<=.600001);assert(Math.hypot(...f.lookAhead)<=.550001);assert(Math.abs(f.bank)<=.008001);
  }
  assert(a[5].cameraOffset[0]<0,'camera inertia must trail the real forward velocity');
  fast.dispose();high.dispose();
});
test('contact absorbs the departure continuously then settles with no persistent shake or wind',()=>{
  const feel=make();flight(feel,'monkey');const before=feel.debug();
  feel.catch({impact:11,position,quality:'perfect'});
  assert.deepEqual(feel.debug().cameraOffset,before.cameraOffset,'event itself must not teleport the camera');
  for(let i=0;i<150;i++)feel.update(1/60,{phase:'catch',position,velocity:{x:0,y:0,z:0}});
  const after=feel.debug();assert(Math.hypot(...after.cameraOffset)<.001);assert(after.fovKick<.001);assert.equal(after.windVisible,false);assert.equal(after.liveChalk,0);assert(feel.haptic('catch')>0);feel.dispose();
});
test('pause and zero simulation delta freeze flight feedback; reduced motion removes it',()=>{
  const feel=make();feel.release({position,velocity,launchMode:'charged'});feel.update(1/60,{phase:'rise',position,velocity});
  const before=JSON.stringify(feel.debug());for(let i=0;i<120;i++)feel.update(0,{phase:'rise',position,velocity});assert.equal(JSON.stringify(feel.debug()),before);
  feel.setReducedMotion(true);feel.release({position,velocity,launchMode:'monkey'});feel.catch({impact:14,position});feel.update(1/60,{phase:'rise',position,velocity,reducedMotion:true});
  const reduced=feel.debug();assert.equal(reduced.fovKick,0);assert.deepEqual(reduced.cameraOffset,[0,0,0]);assert.deepEqual(reduced.lookAhead,[0,0,0]);assert.equal(reduced.bank,0);assert.equal(reduced.windVisible,false);assert.equal(reduced.liveChalk,0);assert.equal(feel.haptic('launch'),0);feel.dispose();
});
