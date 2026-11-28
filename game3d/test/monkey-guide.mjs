import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,COM_Y} from '../src/player.js';
import {createMonkeyGuide} from '../src/monkey-guide.js';
import {BODY_REST_LENGTH} from '../src/flight.js';

const world=object=>object.getWorldPosition(new THREE.Vector3());
const context=(bar,contact)=>({mode:'playing',active:5,encounter:{type:'monkey',index:5},phase:'swing',barPosition:bar,barAxis:{x:0,y:0,z:1},heroPosition:{x:bar.x,y:bar.y-1.5,z:0},heroContact:contact});

test('the real two human rigs receive a sustained palm/shoulder contact before the monkey throw',()=>{
  for(const character of ['marc','claire']){
    const scene=new THREE.Scene(),guide=createMonkeyGuide(scene),human=createHero(character),size=human.userData.skeleton.size;
    human.rotation.y=Math.PI/2;
    let shoulder,bar;
    for(let frame=0;frame<=120;frame++){
      const t=frame/120,charge=THREE.MathUtils.smoothstep(t,0,.72),angle=.18*Math.sin(t*2.2),radius=(BODY_REST_LENGTH-.25*charge)*size;
      bar=new THREE.Vector3(4+t*.10,3+Math.sin(t*2)*.06,0);
      const com=bar.clone().add(new THREE.Vector3(radius*Math.sin(angle),-radius*Math.cos(angle),0));
      human.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
      const grips=[bar.clone().add(new THREE.Vector3(0,0,.34*size)),bar.clone().add(new THREE.Vector3(0,0,-.34*size))];
      poseHero(human,t,'swing',0,{phase:'swing',com,gripTargets:grips,attitudeAngle:angle,bodySwingAngle:angle,bodySwingOmega:.5,autoBalance:true,monkeyCharge:charge,catchAge:t});
      shoulder=world(human.userData.skeleton.shoulders[0]);const root=human.position.clone();
      guide.update(1/120,{...context(bar,shoulder),heroPosition:human.position,charge});
      const state=guide.debug();assert(state.supportGap<1e-6,'the supporting paw stays on the actual source bar');
      if(t>.3)assert(state.contactGap<1e-6,`${character}: the free palm actually meets the posed shoulder`);
      assert(human.position.distanceTo(root)<1e-12,'the monkey may never reposition the human');
    }
    assert(guide.debug().contactTime>.5,'contact is sustained before the impulse, not invented at release');
    guide.assist({position:human.position,heroContact:shoulder,velocity:{x:6,y:7.5,z:0},duration:1.45});
    assert(guide.debug().launchContactGap<1e-6,'the throw starts from the measured contact');
    for(let frame=0;frame<80;frame++){
      guide.update(1/120,{...context(bar,shoulder),charge:0});const state=guide.debug();
      assert(state.supportGap<1e-6,'reaction and follow-through preserve the supporting grip');
      assert(state.paws.flat().every(Number.isFinite));
    }
    guide.dispose();assert.equal(scene.children.length,0);
  }
});

test('an unreachable shoulder reports a gap and cannot stretch either monkey arm',()=>{
  const scene=new THREE.Scene(),guide=createMonkeyGuide(scene),bar=new THREE.Vector3(2,4,0),far=new THREE.Vector3(7,1,0);
  for(let frame=0;frame<120;frame++)guide.update(1/120,{...context(bar,far),charge:1});
  const state=guide.debug();assert(state.contactGap>1,'out-of-range contact remains a visible failure');assert.equal(state.contactTime,0);
  assert(state.supportGap<1e-6);
  for(const arm of state.arms){assert(Math.abs(arm.upperLength-.245)<1e-9);assert(Math.abs(arm.foreLength-.245)<1e-9);}
  guide.dispose();
});

test('reset, preview and throw reuse one bounded animal rig',()=>{
  const scene=new THREE.Scene(),guide=createMonkeyGuide(scene),bar=new THREE.Vector3(2,4,0),contact=new THREE.Vector3(2,3.35,.25);
  const count=()=>{let n=0;guide.group.traverse(()=>n++);return n;},initial=count();
  const geometries=new Set();guide.group.traverse(o=>{if(o.isMesh)geometries.add(o.geometry);});
  for(let attempt=0;attempt<25;attempt++){
    guide.reset();guide.update(.02,{...context(bar,contact),active:4});assert(guide.debug().visible,'the animal is already on the upcoming bar');
    for(let frame=0;frame<30;frame++)guide.update(1/60,{...context(bar,contact),charge:frame/30});
    guide.assist({position:{x:2,y:2.4,z:0},velocity:{x:6,y:8,z:0}});
    for(let frame=0;frame<20;frame++)guide.update(1/60,context(bar,contact));
    assert.equal(count(),initial,'no animal parts or effects spawn during repeated encounters');
    guide.group.traverse(o=>{if(o.isMesh)assert(geometries.has(o.geometry),'the same geometry buffers are reused');});
  }
  guide.reset();assert.equal(guide.debug().visible,false);guide.dispose();assert.equal(scene.children.length,0);
});
