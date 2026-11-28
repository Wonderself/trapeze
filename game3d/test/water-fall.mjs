import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createWaterFall} from '../src/water-fall.js';
import {sampleWaterEntry} from '../src/flight.js';
const SEA=-8.35;
const make=()=>createWaterFall({scene:new THREE.Scene()});
const context={position:{x:7,y:SEA-.3,z:0},headPosition:{x:7,y:SEA+.64,z:0}};
const tick=(fall,seconds,ctx=context)=>{for(let i=0;i<Math.ceil(seconds*120);i++)fall.update(1/120,ctx);};

test('water entry keeps impact position and velocity without unwinding completed saltos',()=>{
 for(const turns of [-2,-1,1,2]){
  const entry={position:{x:7,y:SEA+.15},velocity:{x:2.4,y:-8.2},angle:turns*Math.PI*2,omega:turns<0?-.8:.8};
  const first=sampleWaterEntry(entry,0,SEA),epsilon=1e-7,next=sampleWaterEntry(entry,epsilon,SEA);
  assert.equal(first.x,entry.position.x);assert.equal(first.y,entry.position.y);assert.equal(first.angle,entry.angle);
  assert(Math.abs(first.vx-entry.velocity.x)<1e-12);assert(Math.abs(first.vy-entry.velocity.y)<1e-12);assert(Math.abs(first.omega-entry.omega)<1e-12);
  assert(Math.abs((next.x-first.x)/epsilon-entry.velocity.x)<1e-4);assert(Math.abs((next.y-first.y)/epsilon-entry.velocity.y)<1e-4);assert(Math.abs((next.angle-first.angle)/epsilon-entry.omega)<1e-4);
  for(let i=0;i<=360;i++)assert(Math.abs(sampleWaterEntry(entry,i/120,SEA).angle-entry.angle)<=Math.PI,'water buoyancy must choose the nearest attitude, not unwind completed turns');
 }
});

test('water encounter preserves the visible human until actual impact then a real close bite',()=>{
 const f=make();f.begin({position:{x:7,y:-3,z:0},velocity:{x:2,y:-9,z:0}});tick(f,2,{position:{x:7,y:-5,z:0},headPosition:{x:7,y:-4.3,z:0}});
 assert.equal(f.state.impacted,false);assert.equal(f.state.hideHero,false);assert.equal(f.state.done,false);assert(f.state.sharkPosition.y<SEA);
 f.impact({position:{x:7,y:SEA,z:0}});tick(f,1.33);assert.equal(f.state.hideHero,false);assert.equal(f.state.events.bite,0);
 tick(f,.12);assert.equal(f.state.hideHero,true);assert.equal(f.state.events.bite,1);assert(f.state.biteDistance<1e-8);assert(f.state.bitePosition.distanceTo(new THREE.Vector3(7,SEA+.64,0))<1e-8);
 f.dispose();
});
test('actual incoming velocity makes a steep crown or a carried low splash without changing bite timing',()=>{
 const vertical=make(),skimming=make();
 for(const f of[vertical,skimming])f.begin({position:{x:7,y:-3,z:0},velocity:{x:0,y:-1,z:0}});
 vertical.impact({position:{x:7,y:SEA,z:0},velocity:{x:0,y:-16,z:0}});
 skimming.impact({position:{x:7,y:SEA,z:0},velocity:{x:15.6,y:-3.5,z:0}});
 const steep=vertical.debug(),low=skimming.debug();
 assert.equal(steep.entryStyle,'vertical');assert.equal(low.entryStyle,'skimming');
 assert(steep.meanSprayVelocity[1]>low.meanSprayVelocity[1]*1.6,'a steep dive must throw spray upward');
 assert(low.meanSprayVelocity[0]>steep.meanSprayVelocity[0]+1.5,'a shallow entry must carry spray in the actual travel direction');
 assert.equal(steep.liveDrops,low.liveDrops);assert.equal(steep.pooledDrops,48);
 for(const f of[vertical,skimming]){tick(f,1.45);assert(f.state.hideHero);assert.equal(f.state.events.bite,1);assert(f.state.biteDistance<1e-8);f.dispose();}
});
test('zero simulation delta freezes impact, jaws, particles and recovery',()=>{
 const f=make();f.begin({position:{x:7,y:-3,z:0}});f.impact({position:{x:7,y:SEA,z:0}});tick(f,.5);
 const before=JSON.stringify(f.debug());for(let i=0;i<100;i++)f.update(0,context);assert.equal(JSON.stringify(f.debug()),before);f.dispose();
});
test('camera return starts while the human is occluded and ends before recovery',()=>{
 const f=make();f.begin({position:{x:7,y:-3,z:0}});f.impact({position:{x:7,y:SEA,z:0}});tick(f,2.6);
 assert(f.state.hideHero&&f.state.recovering);assert(f.state.recoveryProgress>0&&f.state.recoveryProgress<1);assert(f.state.cameraWeight>0&&f.state.cameraWeight<1);assert.equal(f.state.done,false);
 tick(f,.6);assert.equal(f.state.done,true);assert.equal(f.state.active,false);assert.equal(f.group.visible,false);assert.equal(f.state.cameraWeight,0);f.dispose();
});
test('repeated encounters reuse finite geometry/effects and fully reset',()=>{
 const f=make();let count=0;f.group.traverse(()=>count++);
 for(let repeat=0;repeat<5;repeat++){
  f.begin({position:{x:7,y:-3,z:0}});f.impact({position:{x:7,y:SEA,z:0}});tick(f,3.3);f.reset();
  let now=0;f.group.traverse(()=>now++);assert.equal(now,count);assert.equal(f.debug().liveDrops,0);assert.equal(f.debug().liveMist,0);assert.equal(f.group.visible,false);
 }f.dispose();
});
test('reduced motion retains the shark story with a smaller finite spray budget',()=>{
 const f=make();f.begin({position:{x:7,y:-3,z:0},reducedMotion:true});f.impact({position:{x:7,y:SEA,z:0}});assert(f.debug().liveDrops<=10);assert.equal(f.debug().liveMist,0);
 tick(f,1.5,{...context,reducedMotion:true});assert.equal(f.state.hideHero,true);assert(f.state.biteDistance<1e-8);assert.equal(f.debug().liveMist,0);tick(f,2,{...context,reducedMotion:true});assert.equal(f.state.done,true);f.dispose();
});
