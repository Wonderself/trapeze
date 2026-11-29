import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createHero,poseHero,getInertia,COM_Y} from '../src/player.js';
import {BODY_REST_LENGTH,figureInertia} from '../src/flight.js';

// Check the approximation against the real links at intermediate poses, not
// against another copy of the table. The same normalized model serves both
// adult sizes and both ordinary launch durations.
for(const character of ['marc','claire'])for(const duration of [1.95,2.3]){
 test(`ordinary inertia follows the relaxed ${character} rig over ${duration}s`,()=>{
  const hero=createHero(character),scale=hero.userData.skeleton.size;
  hero.rotation.y=Math.PI/2;
  const bar={x:4,y:3,z:0},angle=.2,r=BODY_REST_LENGTH*scale;
  const com={x:bar.x+r*Math.sin(angle),y:bar.y-r*Math.cos(angle),z:0};
  hero.position.set(com.x,com.y-COM_Y,0);
  poseHero(hero,0,'swing',0,{com,gripBar:bar,
   gripTargets:[new THREE.Vector3(bar.x,bar.y,.34*scale),new THREE.Vector3(bar.x,bar.y,-.34*scale)],
   bodySwingAngle:angle,bodySwingOmega:1.4,attitudeAngle:angle,attitudeOmega:.1,
   anticipation:.4,autoBalance:true,charging:true,chargeProgress:1,catchAge:Infinity});
  const releasePose=structuredClone(hero.userData.motionState);
  let relativeError=0,squaredError=0,maxRelativeError=0;
  for(let i=0;i<=64;i++){
   const age=duration*i/64,vy0=5*duration,com={x:4+6*age,y:3+vy0*age-5*age*age,z:0};
   const context={phase:'rise',com,flightT:age,duration,releasePose,
    velocity:{x:6,y:vy0-10*age},launchEffort:1,launchImpulse:{x:3,y:6},reachAlpha:0,
    attitudeAngle:.2+age*.05,attitudeOmega:.05};
   hero.position.set(com.x,com.y-COM_Y,0);poseHero(hero,age,'fly',0,context);
   const actual=getInertia(hero)/(scale*scale);
   const model=figureInertia({opening:1,flightT:age,duration},scale)/(scale*scale);
   const error=Math.abs(model-actual),relative=error/actual;
   relativeError+=relative;squaredError+=error*error;maxRelativeError=Math.max(maxRelativeError,relative);
   assert(hero.userData.skeleton.comError<5e-7,'a mass-centre error cannot explain the inertia fit');
  }
  assert(relativeError/65<.04,'average reference-pose error must remain below 4%');
  assert(Math.sqrt(squaredError/65)<.018,'normalized RMS must track the revised arm sweep');
  assert(maxRelativeError<.15,'the brief launch transition remains within the stated approximation');
 });
}
