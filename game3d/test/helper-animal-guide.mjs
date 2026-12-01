import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {animalGuidance,dolphinDemonstration,DOLPHIN_DEMO_SECONDS} from '../src/helper-animal-policy.js';
import {createHelperAnimalGuide} from '../src/helper-animal-guide.js';

const base=overrides=>({mode:'playing',phase:'swing',environmentId:'marina',active:3,releaseId:0,
 barPosition:{x:20,y:3,z:0},receiverPosition:{x:26,y:3.2,z:0},ringCenter:{x:23,y:2.3,z:0},
 heroPosition:{x:20,y:1.5,z:0},timing:{suitable:false,direction:1,cursor:.08},duration:2.1,flightT:0,autoOpen:true,...overrides});
const freeze=value=>{if(value&&typeof value==='object'){Object.freeze(value);for(const child of Object.values(value))freeze(child);}return value;};

test('the pelican gives its wing cue only on the actual forward public green verdict',()=>{
 const scene=new THREE.Scene(),guide=createHelperAnimalGuide(scene),context=base();
 guide.update(1/60,context);assert.deepEqual(guide.debug().activeSpecies,['pelican']);assert.equal(guide.debug().cue,null);
 const left=guide.group.getObjectByName('pelican-wing-left'),quiet=Math.abs(left.rotation.x);
 guide.update(1/60,{...context,timing:{suitable:true,direction:1}});assert.equal(guide.debug().cue,'release');assert(Math.abs(left.rotation.x)>quiet+.5);
 guide.update(1/60,{...context,timing:{suitable:true,direction:-1}});assert.equal(guide.debug().cue,null);
 guide.update(1/60,{...context,timing:{suitable:false,direction:1}});assert.equal(guide.debug().cue,null);
 // Perched feet follow the current physical bar rather than a stale world anchor.
 const moved=base({barPosition:{x:20.4,y:3.1,z:0}});guide.update(1/60,moved);
 assert.deepEqual(guide.debug().positions.pelican,[20.4,3.133, .52]);
 guide.dispose();
});

test('the macaw points at the actual receiver and indicates the manual opening interval only',()=>{
 const context=base({environmentId:'boardwalk',phase:'fly',autoOpen:false,flightT:1.45});
 const cue=animalGuidance(context);assert.equal(cue.species,'macaw');assert.equal(cue.cue,'open');assert.equal(cue.target.x,context.receiverPosition.x-.60);
 assert.equal(animalGuidance({...context,autoOpen:true}).cue,'receiver');
 assert.equal(animalGuidance({...context,flightT:.3}).cue,'receiver');
 assert.equal(animalGuidance({...context,flightT:2.0}).cue,'receiver');
 assert.equal(animalGuidance({...context,phase:'water'}).active,false);
});

test('the dolphin demonstrates the real ring centre from the real sea level without a player prediction',()=>{
 const ring={x:43,y:2.7,z:.2},start=dolphinDemonstration(ring,0),apex=dolphinDemonstration(ring,DOLPHIN_DEMO_SECONDS/2),end=dolphinDemonstration(ring,DOLPHIN_DEMO_SECONDS);
 assert.equal(start.y,-8.35+.16);assert.equal(end.complete,true);assert(Math.abs(end.y-start.y)<1e-12);
 assert.equal(apex.x,ring.x);assert(Math.abs(apex.y-ring.y)<1e-12);assert.equal(apex.z,ring.z-.48);
 assert(Math.abs(apex.pitch)<1e-12,'the dolphin is horizontal as it points through the hoop');
 const scene=new THREE.Scene(),guide=createHelperAnimalGuide(scene),context=base({environmentId:'regatta',ringCenter:ring,timing:{suitable:true,direction:1}});
 guide.update(.01,context);const first=guide.debug();assert.equal(first.demonstrations,1);assert.deepEqual(first.dolphin.ring,[43,2.7,.2]);
 for(let i=0;i<7;i++)guide.update(.1,context);
 assert.equal(guide.debug().demonstrations,1,'a single cue does not respawn or restart its dolphin every frame');
 assert.equal(guide.debug().dolphin.athleteTrajectoryPrediction,false);assert.equal(guide.debug().writesPhysics,false);assert.equal(guide.debug().writesScore,false);
 const before=guide.debug();guide.update(.1,{...context,mode:'paused'});const after=guide.debug();assert.equal(after.time,before.time);assert.equal(after.dolphin.age,before.dolphin.age);assert.deepEqual(after.positions,before.positions);
 guide.update(.1,{...context,mode:'paused',enabled:false});assert.deepEqual(guide.debug().activeSpecies,[]);assert.equal(guide.debug().time,before.time);
 guide.dispose();
});

test('guides read frozen public context without moving the hero or mutating the actual ring/gauge',()=>{
 const context=freeze(base({environmentId:'regatta',timing:{suitable:true,direction:1}})),before=JSON.stringify(context),scene=new THREE.Scene(),guide=createHelperAnimalGuide(scene);
 for(let frame=0;frame<120;frame++)guide.update(1/60,context);
 assert.equal(JSON.stringify(context),before);assert.equal(guide.debug().demonstrations,1);
 guide.update(.1,base({enabled:false}));assert.deepEqual(guide.debug().activeSpecies,[]);assert.equal(guide.debug().foamInstances,0);
 guide.update(.1,base({mode:'menu'}));assert.deepEqual(guide.debug().activeSpecies,[]);
 guide.dispose();
});

test('one active biome species and all animal buffers stay bounded across repeated swaps, releases and resets',()=>{
 const scene=new THREE.Scene(),guide=createHelperAnimalGuide(scene),initial=guide.debug(),geometries=new Set(),materials=new Set();let objects=0;
 guide.group.traverse(o=>{objects++;if(o.isMesh){geometries.add(o.geometry);materials.add(o.material);}});
 assert(initial.meshes<40&&initial.vertices<20000&&initial.triangles<18000,'pooled guides exceed their mobile geometry budget');
 for(let cycle=0;cycle<60;cycle++){
  const environmentId=['marina','airshow','regatta'][cycle%3],context=base({environmentId,active:cycle,releaseId:cycle,timing:{suitable:true,direction:1}});
  guide.update(.03,context);assert.equal(guide.debug().activeSpecies.length,1);
  guide.update(.03,{...context,phase:'fly',releaseId:cycle+1,flightT:.2});
  if(cycle%7===0)guide.reset();
  let count=0;guide.group.traverse(o=>{count++;if(o.isMesh){assert(geometries.has(o.geometry));assert(materials.has(o.material));}});assert.equal(count,objects);
 }
 guide.update(.05,base({environmentId:'regatta',timing:{suitable:true,direction:1},lowFx:true}));assert.equal(guide.debug().foamInstances,0);
 guide.dispose();assert.equal(scene.children.length,0);
});

test('disposal releases only owned buffers once and leaves the borrowed scene intact',()=>{
 const scene=new THREE.Scene(),sentinel=new THREE.Object3D();scene.add(sentinel);const guide=createHelperAnimalGuide(scene),geometries=new Set(),materials=new Set();
 guide.group.traverse(o=>{if(o.isMesh){geometries.add(o.geometry);materials.add(o.material);}});
 const counts=new Map();for(const resource of [...geometries,...materials])resource.addEventListener('dispose',()=>counts.set(resource,(counts.get(resource)||0)+1));
 guide.dispose();guide.dispose();assert.deepEqual(scene.children,[sentinel]);assert.equal(counts.size,geometries.size+materials.size);for(const value of counts.values())assert.equal(value,1);
});
