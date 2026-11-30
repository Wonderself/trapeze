import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createEnvironmentLife} from '../src/environment-life.js';

const ROUTES = { marina: {startX:0,endX:120,startIndex:0,endIndex:20}, airshow: {startX:145,endX:320,startIndex:24,endIndex:52}, regatta: {startX:340,endX:560,startIndex:56,endIndex:92} };
function fixture(id='marina') {
  const group = new THREE.Group(), route = ROUTES[id];
  const boats = id === 'airshow' ? [] : Array.from({length:4},(_,i)=>{
    const g = new THREE.Group(); g.position.set(route.startX+i*26-22,-8.25,-15-i);g.scale.setScalar(.55);group.add(g);
    return {group:g,baseX:g.position.x,baseZ:g.position.z,baseYaw:.3+i,phase:i*.7,scale:.55,main:i===0,transit:i===0||i===1||i===3};
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute([-.8,0,0,0,0,.25,.8,0,0],3));geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial(), mesh = new THREE.InstancedMesh(geometry,material,6);
  group.add(mesh);
  const birds = {mesh,vectors:Array.from({length:6},()=>new THREE.Vector3()),calls:0,update(){this.calls++;}};
  const life = createEnvironmentLife({environmentId:id,group,boats,birds,route});
  const context = {mode:'playing',phase:'swing',active:route.startIndex,hero:{x:route.startX,y:0,z:0},velocity:{x:3,y:0,z:0},wind:1.2};
  const event = (type,time,index=0)=>({id:index+1,type,time,active:route.startIndex+index,position:{x:route.startX+index*6,y:0,z:0}});
  function dispose(){life.dispose();geometry.dispose();material.dispose();mesh.dispose();}
  return {life,group,route,boats,birds,context,event,dispose};
}
function near(a,b,tolerance=1e-5){assert(Math.abs(a-b)<=tolerance,`${a} differs from ${b}`);}

test('local life uses two finite batches, six borrowed birds and no network/player resources',()=>{
  const f=fixture();
  try {
    const before=f.group.children.length;f.life.update(0,f.context);
    const s=f.life.inspect();assert.equal(s.resources.ownedMeshes,2);assert.equal(s.resources.networkAssets,0);
    assert.equal(s.resources.navigationCapacity,2,'main landmark must never enter navigation');
    assert.equal(s.birds.length,6);assert.equal(s.fish.length,0);assert.equal(f.birds.calls,1);
    assert.equal(s.boats[0].transit,false);assert.equal(f.group.children.length,before);
    assert.equal(f.life.group.children[0].count,0);assert.equal(f.life.group.children[1].count,0);
  } finally {f.dispose();}
});

test('boats navigate smoothly in safe back lanes, moored anchors stay exact and wake vectors follow real motion',()=>{
  const f=fixture('regatta');
  try {
    f.life.update(4,f.context);const start=f.life.inspect();f.life.update(4.01,f.context);const next=f.life.inspect();
    assert.notEqual(start.boats[1].position.x,next.boats[1].position.x,'sailer merely bobbed at a fixed anchor');
    for(let i=0;i<next.boats.length;i++){
      const b=next.boats[i],old=start.boats[i];
      assert(b.position.z<=-11);assert(Math.abs(b.position.y+8.25)<.04);
      if(!b.transit){assert.equal(b.position.x,b.anchor.x);assert.equal(b.position.z,b.anchor.z);}
      else {assert(Math.abs(b.position.x-old.position.x)<.02);assert(Math.abs(b.yaw-old.yaw)<.02);}
    }
    const movers=next.boats.filter(b=>b.transit);
    movers.forEach((b,i)=>{
      const trail=f.life.boatTrails[i];near(trail.x,b.position.x);near(trail.y,b.position.z);
      near(Math.hypot(trail.z,trail.w),1);near(Math.atan2(trail.z,trail.w),b.yaw);
    });
    const roll=f.boats[1].group.rotation.z;f.life.update(4.01,{...f.context,wind:-1.2});
    assert.notEqual(f.boats[1].group.rotation.z,roll,'actual wind has no visual response');
    for(let t=0;t<360;t+=.5){f.life.update(t,f.context);for(const b of f.life.inspect().boats)assert(b.position.z<=-11);}
  } finally {f.dispose();}
});

test('real native event IDs cause bounded reactions, visible leaps above opaque water and recover',()=>{
  const f=fixture();
  try {
    f.life.update(1,f.context);const water=f.event('water',1.1), saved=structuredClone(water);
    f.life.update(1.1,f.context,[water,water]);f.life.update(1.7,f.context,[water]);
    const s=f.life.inspect();assert.deepEqual(s.counts,{release:0,catch:0,low:0,water:1});
    assert(s.totals.birdResponses>0);assert(s.totals.boatYields>0);assert.equal(s.totals.fishLeaps,1);
    assert.equal(s.fish.length,1);assert(s.fish[0].y>-7.1,'fish is concealed under the opaque sea');
    assert(s.fish[0].z<=-11);assert(s.birds.some(b=>b.reacting));assert(s.boats.some(b=>b.reacting));
    const matrix=new THREE.Matrix4(),v=new THREE.Vector3();
    for(let i=0;i<6;i++){f.birds.mesh.getMatrixAt(i,matrix);v.setFromMatrixPosition(matrix);near(v.x,s.birds[i].x);near(v.y,s.birds[i].y);near(v.z,s.birds[i].z);}
    assert.deepEqual(water,saved,'visual event input was mutated');
    f.life.update(12,f.context);const recovered=f.life.inspect();
    assert.equal(recovered.fish.length,0);assert.equal(recovered.spray.length,0);assert(recovered.birds.every(b=>!b.reacting));assert(recovered.boats.every(b=>!b.reacting));
  } finally {f.dispose();}
});

test('all three authored signatures are driven by catches and use different real activity',()=>{
  const reports=[];
  for(const id of ['marina','airshow','regatta']){
    const f=fixture(id);
    try {
      f.life.update(0,f.context);f.life.update(1,f.context,[f.event('catch',1)]);f.life.update(1.65,f.context);
      const s=f.life.inspect();assert.equal(s.signature.count,1);assert(s.signature.active);assert.equal(s.fish.length,{marina:1,airshow:2,regatta:3}[id]);
      assert.equal(s.counts.catch,1);assert.equal(s.resources.navigationCapacity,id==='airshow'?0:2);
      reports.push(s.signature.kind);
    } finally {f.dispose();}
  }
  assert.equal(new Set(reports).size,3);
});

test('quay birds rest on an actual transformed moored deck and beat/fold their borrowed wings',()=>{
  const f=fixture();
  try {
    const hook=f.birds.mesh.material.onBeforeCompile;
    const shader={uniforms:{},vertexShader:'#include <begin_vertex>'};hook.call(f.birds.mesh.material,shader,null);
    assert(shader.vertexShader.includes('lifeAngle'));assert(shader.uniforms.uEnvironmentLifeTime);
    f.life.update(0,f.context);const s=f.life.inspect(),boat=f.boats[0],v=new THREE.Vector3(.65,.40+.04/boat.scale,-1.4).applyMatrix4(boat.group.matrix);
    near(s.birds[0].x,v.x);near(s.birds[0].y,v.y);near(s.birds[0].z,v.z);assert(s.birds[0].perched);assert.equal(s.birds[0].wingbeat,0);
    f.life.update(25,f.context);assert.equal(f.life.inspect().birds[0].perched,false);
    assert(f.birds.mesh.geometry.getAttribute('lifeWing').getY(0)>0);
  } finally {f.dispose();}
});

test('deterministic time/event replay preserves actual positions and never advances while paused or in menu',()=>{
  const a=fixture('airshow'),b=fixture('airshow');
  try {
    for(let t=0;t<10;t+=.2){
      const events=t>1&&t<1.3?[a.event('low',1)]:[];a.life.update(t,a.context,events);b.life.update(t,b.context,events);
    }
    assert.deepEqual(a.life.inspect(),b.life.inspect());const before=a.life.inspect(),calls=a.birds.calls;
    a.life.update(30,{...a.context,mode:'paused'},[a.event('water',30)]);
    a.life.update(40,{...a.context,mode:'menu'},[a.event('catch',40)]);
    assert.deepEqual(a.life.inspect(),before);assert.equal(a.birds.calls,calls);
  } finally {a.dispose();b.dispose();}
});

test('thousands of real-event updates keep instance/resource/history counts fixed; disposal preserves borrowed resources',()=>{
  const f=fixture('regatta');
  const originalCompile=THREE.Material.prototype.onBeforeCompile,originalKey=THREE.Material.prototype.customProgramCacheKey;
  let geometryDisposed=0,materialDisposed=0;
  f.birds.mesh.geometry.addEventListener('dispose',()=>geometryDisposed++);f.birds.mesh.material.addEventListener('dispose',()=>materialDisposed++);
  const ownedIds=f.life.group.children.map(m=>[m.geometry.uuid,m.material.uuid,m.instanceMatrix.array.length]);
  for(let i=0;i<2400;i++){
    const t=i*.1,events=i%20===0?[f.event(i%60===0?'water':'catch',t,i)]:[];
    f.life.update(t,f.context,events);
    assert(f.life.group.children[0].count<=3);assert(f.life.group.children[1].count<=9);
  }
  const s=f.life.inspect();assert(s.recent.length<=8);assert.equal(s.resources.dedupCapacity,32);
  assert.deepEqual(f.life.group.children.map(m=>[m.geometry.uuid,m.material.uuid,m.instanceMatrix.array.length]),ownedIds);
  assert.equal(f.life.group.children.length,2);
  f.life.dispose();f.life.dispose();assert(f.life.inspect().disposed);assert.equal(f.life.group.children.length,0);
  assert.equal(f.life.inspect().resources.ownedMeshes,0);assert.deepEqual(f.life.inspect().fish,[]);assert.deepEqual(f.life.inspect().spray,[]);
  assert.equal(geometryDisposed,0);assert.equal(materialDisposed,0);assert(f.boats.every(b=>b.group.parent===f.group));
  assert.equal(f.birds.mesh.material.onBeforeCompile,originalCompile);assert.equal(f.birds.mesh.material.customProgramCacheKey,originalKey);
  assert.equal(f.birds.mesh.geometry.getAttribute('lifeWing'),undefined);
  f.birds.mesh.geometry.dispose();f.birds.mesh.material.dispose();f.birds.mesh.dispose();
});

test('new run clock resets stale effects and accepts the same interaction sequence again',()=>{
  const f=fixture();
  try {
    const e=f.event('water',5);f.life.update(4,f.context);f.life.update(5,f.context,[e]);f.life.update(5.5,f.context);assert(f.life.inspect().fish.length);
    f.life.update(0,f.context);assert.equal(f.life.inspect().fish.length,0);assert(f.life.inspect().birds.every(b=>!b.reacting));
    f.life.update(5,f.context,[e]);assert.equal(f.life.inspect().counts.water,2);
  } finally {f.dispose();}
});
