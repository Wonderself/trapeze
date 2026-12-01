import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createFestivalCelebration,qualifiesFestivalCelebration,FESTIVAL_FIREWORK_CAPACITY} from '../src/festival-celebration.js';

const combo=(id='run1:flight2')=>({id,type:'combo',banked:true,perfect:true,styles:['tuck','twist'],position:{x:40,y:1,z:0},viewDirection:{x:-.8,y:0,z:-.6}});
test('only real banked varied perfect combinations and completed shows qualify',()=>{
 assert(qualifiesFestivalCelebration(combo()));
 assert(qualifiesFestivalCelebration({id:'run1:finish',type:'show-complete',finished:true,position:{x:0,y:1,z:0}}));
 for(const change of[{banked:false},{perfect:false},{styles:['tuck','tuck']},{styles:['tuck','invented']},{type:'figure-pressed'},{position:{x:NaN,y:0,z:0}},{id:''}])assert(!qualifiesFestivalCelebration({...combo(),...change}));
 assert(!qualifiesFestivalCelebration({id:'preview',type:'show-complete',finished:false,position:{x:0,y:1,z:0}}));
});
test('legacy world fallback keeps finite pooled particles and stable resources; pixel readability is separate',()=>{
 const parent=new THREE.Group(),effect=createFestivalCelebration({parent});
 try{
  assert.equal(parent.children.length,1);assert.equal(effect.inspect().visible,false);
  const geometry=effect.points.geometry,material=effect.points.material,arrays=Object.values(geometry.attributes).map(a=>a.array);
  assert(effect.trigger(combo()));assert(!effect.trigger(combo()),'one catch must not replay its celebration each frame');
  for(let n=0;n<20;n++)effect.update(1/60);
  const report=effect.inspect();assert.equal(report.activeShells,0);assert(report.activeParticles>=48);assert(report.visible);
  const p=geometry.attributes.position;let minX=Infinity,maxZ=-Infinity;
  for(let i=0;i<p.count;i++)if(geometry.attributes.aFestivalAlpha.getX(i)>0){minX=Math.min(minX,p.getX(i));maxZ=Math.max(maxZ,p.getZ(i));}
  assert(minX<26,'oblique camera sightline did not move the crown behind the hero');assert(maxZ<-11);
  for(let n=0;n<180;n++)effect.update(1/60);
  assert.equal(effect.inspect().activeParticles,0);assert.equal(effect.points.visible,false);
  assert.equal(effect.points.geometry,geometry);assert.equal(effect.points.material,material);
  Object.values(geometry.attributes).forEach((a,i)=>assert.equal(a.array,arrays[i]));
  assert.equal(report.resources.attributeArrayBytes,6144);assert.equal(report.resources.networkAssets,0);assert.equal(report.resources.lights,0);
 }finally{effect.dispose();}
});
test('actual live crown vertices stay inside the upper camera frustum in portrait and landscape',()=>{
 for(const aspect of[390/844,844/390])for(const fov of[44,50,58])for(const type of['combo','show-complete']){
  const camera=new THREE.PerspectiveCamera(fov,aspect,.03,600);camera.position.set(47.5,2.4,5.7);camera.lookAt(40,1,0);camera.rotateZ(.04);camera.updateMatrixWorld();
  const event={...combo(aspect+':'+fov+':'+type),type,finished:true,cameraPosition:camera.position,
   viewDirection:camera.getWorldDirection(new THREE.Vector3()),viewUp:new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion),fov,aspect};
  const saved=JSON.stringify(event),effect=createFestivalCelebration();
  try{
   assert(effect.trigger(event));assert.equal(JSON.stringify(event),saved,'visual framing mutated the source camera or athlete');
   for(let n=0;n<26;n++)effect.update(1/60);
   assert.equal(effect.inspect().framing,'camera-world-frustum-v2');const a=effect.points.geometry.attributes,p=new THREE.Vector3();let live=0;
   for(let i=0;i<a.position.count;i++)if(a.aFestivalAlpha.getX(i)>0){
    live++;p.fromBufferAttribute(a.position,i).project(camera);
    assert(Math.abs(p.x)<.90,'live petal is horizontally outside the useful viewport');
    assert(p.y>.20&&p.y<.90,'live petal is not in the unobstructed upper viewport');assert(p.z>-1&&p.z<1,'live petal is clipped by the camera depth range');
   }
   assert.equal(live,type==='show-complete'?144:48);
  }finally{effect.dispose();}
 }
});
test('camera anchors are copied at the earned event and do not follow later camera/input changes',()=>{
 const camera=new THREE.PerspectiveCamera(50,390/844,.03,600);camera.position.set(47.5,2.4,5.7);camera.lookAt(40,1,0);camera.updateMatrixWorld();
 const event={...combo('copy'),cameraPosition:camera.position,viewDirection:camera.getWorldDirection(new THREE.Vector3()),viewUp:new THREE.Vector3(0,1,0),fov:camera.fov,aspect:camera.aspect};
 const a=createFestivalCelebration(),b=createFestivalCelebration();
 try{
  a.trigger(event);b.trigger(event);event.cameraPosition.addScalar(100);event.viewDirection.set(0,1,0);event.viewUp.set(1,0,0);
  for(let n=0;n<26;n++){a.update(1/60);b.update(1/60);}
  assert.deepEqual(a.points.geometry.attributes.position.array,b.points.geometry.attributes.position.array);
 }finally{a.dispose();b.dispose();}
});
test('pause freezes actual particle positions; Home clears the pool and reduced motion avoids launch streaks',()=>{
 const effect=createFestivalCelebration();
 try{
  effect.trigger(combo(),{reducedMotion:true});const first=effect.inspect();assert.equal(first.activeParticles,12);assert.equal(first.activeShells,0);
  effect.update(1/60);const positions=effect.points.geometry.attributes.position.array.slice();
  effect.update(.1,{mode:'paused'});assert.deepEqual(effect.points.geometry.attributes.position.array,positions);
  effect.update(.1,{mode:'menu'});assert.equal(effect.inspect().activeParticles,0);assert.equal(effect.inspect().visible,false);
  assert(effect.trigger(combo('run2:finish'),{reducedFlashes:true}));assert.equal(effect.inspect().activeParticles,12);
 }finally{effect.dispose();}
});
test('repeated awards stay bounded and disposal releases the sole render objects once',()=>{
 const parent=new THREE.Group(),effect=createFestivalCelebration({parent}),geometry=effect.points.geometry,material=effect.points.material;
 let geo=0,mat=0;geometry.addEventListener('dispose',()=>geo++);material.addEventListener('dispose',()=>mat++);
 for(let n=0;n<100;n++){effect.trigger({...combo('run:'+n),type:'show-complete',finished:true});effect.update(.016);}
 const report=effect.inspect();assert(report.activeParticles<=FESTIVAL_FIREWORK_CAPACITY);assert(report.activeShells<=3);assert(report.dropped>0);assert.equal(parent.children.length,1);
 effect.dispose();effect.dispose();assert.equal(geo,1);assert.equal(mat,1);assert.equal(parent.children.length,0);assert.equal(effect.inspect().resources.drawCalls,0);assert(!effect.trigger(combo('after-disposal')));
});
