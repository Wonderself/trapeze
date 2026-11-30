import test from 'node:test';
import assert from 'node:assert/strict';
import {checkRing,RING_CLEARANCE_THRESHOLD} from './ring_geometry_qa.mjs';
function event({bar=9,radius=bar<6?1.6:1.5,radial=1.3}={}){
 const clearance=radius-radial,passed=clearance>=.015;
 return{id:'0:'+bar,bar,scoreBefore:500,scoreAfter:500,clearance,passed,pending:passed?150:0,
  measurement:'visible-skinned-vertices',vertices:4,witness:{mesh:'actual-body',vertex:0,point:[0,radial,0]},
  bodyBounds:{min:[0,-radial,-radial],max:[0,radial,radial]},center:[0,0,0],radius};
}
test('real extreme body vertex replaces an unoccupied diagonal AABB corner',()=>{
 const e=event(),r=checkRing(e);
 assert.equal(r.clearance,.19999999999999996);assert(r.passed);
 assert(e.radius-Math.hypot(e.bodyBounds.max[1],e.bodyBounds.max[2])<0,'fixture must retain the old false miss');
 assert.deepEqual(r.witness,e.witness);assert.equal(r.vertices,4);
});
test('both authored apertures and the exact 0.015 threshold remain fixed',()=>{
 assert.equal(RING_CLEARANCE_THRESHOLD,.015);
 for(const bar of[3,9])for(const offset of[-1e-9,1e-9]){
  const e=event({bar,radial:(bar<6?1.6:1.5)-.015-offset}),r=checkRing(e);
  assert.equal(r.passed,offset>0);
 }
 for(const bar of[3,9])assert.throws(()=>checkRing(event({bar,radius:1.75})),/aperture changed/);
});
test('a claimed pass cannot hide actual rim contact or a stale box clearance',()=>{
 const rim=event({radial:1.51});assert.equal(checkRing(rim).passed,false);
 const fake=event();fake.clearance=fake.radius-Math.hypot(1.3,1.3);fake.passed=false;
 assert.throws(()=>checkRing(fake),/actual extreme body vertex/);
 const forged=event();forged.witness.point=[0,1.29,0];assert.throws(()=>checkRing(forged),/actual extreme body vertex/);
});
test('measurement flag alone is not evidence of a real visible body vertex',()=>{
 for(const mutate of[
  e=>delete e.witness,e=>e.vertices=0,e=>e.witness.vertex=-1,e=>e.witness.vertex=e.vertices,
  e=>e.witness.point=[0,Infinity,0],e=>e.witness.point=[0,8,8],e=>e.bodyBounds.min=[0,2,0],
 ]){const e=event();mutate(e);assert.throws(()=>checkRing(e));}
});
test('airborne reward stays pending until receiving-grip banking',()=>{
 const pass=event();assert.equal(checkRing(pass).passed,true);assert.equal(pass.pending,150);assert.equal(pass.scoreAfter,pass.scoreBefore);
 const premature=event();premature.scoreAfter+=150;assert.throws(()=>checkRing(premature),/before contact/);
 const lost=event();lost.pending=0;assert.throws(()=>checkRing(lost),/pending reward/);
 const rejected=event({radial:1.51});rejected.pending=150;assert.throws(()=>checkRing(rejected),/rejected ring/);
});
