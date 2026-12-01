import * as THREE from 'three';
import {festivalExpressionWeight} from './festival-character-style.js';
import {prepareAnatomicalArmFrames} from './native-wardrobe.js';

const clamp=THREE.MathUtils.clamp;
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
const number=(value,fallback=0)=>Number.isFinite(value)?value:fallback;
const read=value=>Array.isArray(value)?new THREE.Vector3(...value):new THREE.Vector3(value?.x||0,value?.y||0,value?.z||0);
const mix=THREE.MathUtils.lerp;

// These are visual articulations around existing pivots. They do not change
// bones, contact targets, mass markers, the physical root, or body attitude.
export function poseCharacterDetails(hero,t,state,pose,context,barTargets) {
  const rig=hero.userData.skeleton,grip=clamp(number(pose.handGrip,pose.anchor),0,1);
  const reach=clamp(number(pose.reachIntent,pose.anchor),0,1),load=clamp(number(pose.catchLoad),0,1);
  const idle=state==='idle'||state==='salute'||pose.phase==='idle'||pose.phase==='salute';
  const twistResidual=Math.atan2(Math.sin(number(pose.twist)),Math.cos(number(pose.twist)));
  const palmPreparation=reach*(1-smooth(.28,.60,Math.abs(twistResidual)));
  const bodyAcross=new THREE.Vector3(1,0,0).transformDirection(rig.body.matrixWorld);
  const barAcross=barTargets?.length===2?barTargets[1].clone().sub(barTargets[0]).normalize():bodyAcross.clone();
  if(barAcross.dot(bodyAcross)<0)barAcross.negate();
  const across=bodyAcross.clone().lerp(barAcross,clamp(palmPreparation+grip,0,1)).normalize();
  const freeFrames=hero.userData.wardrobe?prepareAnatomicalArmFrames(hero.userData.wardrobe,pose):null;
  const handRotations=[];
  for(let i=0;i<2;i++){
    const hand=rig.handMeshes[i],wrist=rig.wrists[i],side=i?1:-1;
    const along=wrist.getWorldPosition(new THREE.Vector3()).sub(rig.elbows[i].getWorldPosition(new THREE.Vector3())).normalize();
    const aligned=along.clone().addScaledVector(across,-along.dot(across)).normalize();
    const y=along.clone().lerp(aligned,clamp(palmPreparation+grip,0,1)).normalize();
    if(y.lengthSq()<.01)y.set(0,1,0);
    const z=new THREE.Vector3().crossVectors(across,y).normalize(),x=new THREE.Vector3().crossVectors(y,z).normalize();
    const barFrame=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));
    const frame=freeFrames?freeFrames[i].clone().slerp(barFrame,clamp(palmPreparation+grip,0,1)):barFrame;
    const relaxed=freeFrames?(idle||state==='fly'?.20:.12):idle&&!(pose.phase==='salute'&&i===1)?Math.PI/2:state==='fly'?.32:.12;
    const twist=-side*relaxed*(1-grip)*(1-palmPreparation);
    frame.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),twist));
    frame.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),load*.028));
    hand.quaternion.copy(wrist.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(frame));
    hand.morphTargetInfluences[0]=grip;
    if(rig.handNails?.[i])rig.handNails[i].morphTargetInfluences[0]=grip;
    handRotations.push(hand.quaternion.toArray());
  }

  const intention=pose.faceIntent||{},attention=clamp(number(intention.attention,reach),0,1);
  const personal=hero.userData.char==='claire'?1.7:.8,cycle=(t+personal)/1.9,k=Math.floor(cycle),saccade=smooth(0,.075,cycle-k);
  const steady=1-.75*attention;
  const microYaw=mix(Math.sin((k-1)*17.47),Math.sin(k*17.47),saccade)*.008*steady;
  const microPitch=mix(Math.sin((k-1)*11.31),Math.sin(k*11.31),saccade)*.003*steady;
  const wet=state==='water'||['water-impact','swim','panic'].includes(pose.phase);
  const worldTarget=context.eyeTarget||(state==='fly'?context.gripBar:wet?context.sharkTarget:context.lookTarget)
    ||(pose.phase==='catch'?context.gripBar:null);
  const target=worldTarget?read(worldTarget):idle?null:hero.localToWorld(new THREE.Vector3(0,1.30,3));
  const source=state==='fly'?context.releasePose:pose.phase==='catch'?context.incomingPose:null;
  const eyeCarry=state==='fly'?smooth(0,.16,number(context.flightT)):smooth(0,.20,number(context.catchAge,1));
  const angles=[];
  hero.updateMatrixWorld(true);
  for(let i=0;i<(hero.userData.eyes||[]).length;i++){
    const eye=hero.userData.eyes[i];let pitch=0,yaw=0;
    if(target){const local=eye.parent.worldToLocal(target.clone());yaw=clamp(Math.atan2(local.x,local.z),-.22,.22);pitch=clamp(-Math.atan2(local.y,Math.hypot(local.x,local.z)),-.16,.16);}
    pitch=clamp(pitch+number(pose.eyePitch)+microPitch,-.18,.18);yaw=clamp(yaw+number(pose.eyeYaw)+microYaw,-.24,.24);
    if(source?.eyeAngles?.[i]){pitch=mix(number(source.eyeAngles[i][0],pitch),pitch,eyeCarry);yaw=mix(number(source.eyeAngles[i][1],yaw),yaw,eyeCarry);}
    eye.rotation.set(pitch,yaw,0);angles.push([pitch,yaw]);
  }
  const blinkPhase=(Math.max(0,t)+(hero.userData.char==='claire'?2.8:1.3))%4.7;
  const catchAge=number(context.catchAge,Infinity),recentCatch=state==='swing'&&catchAge>=0&&catchAge<.65;
  const releaseProtection=state==='fly'?1-smooth(.04,.20,number(context.flightT)):0;
  const contactProtection=recentCatch?1-smooth(.12,.22,catchAge):0;
  const protection=Math.max(releaseProtection,contactProtection,state==='fly'?reach:0);
  // Once a spontaneous blink occurs, the lids complete their closure. Scaling
  // its amplitude with attention left a permanent slit at the peak; release,
  // receiver reach and initial contact still suppress unsafe blink timing.
  const spontaneous=(blinkPhase<.16?Math.sin(blinkPhase/.16*Math.PI)**2:0)*(1-protection);
  // A short relief blink follows absorption; it never lands on the contact
  // frame just because a free-running period happened to expire there.
  const reliefBlink=recentCatch?.48*smooth(.16,.23,catchAge)*(1-smooth(.25,.34,catchAge)):0;
  const blink=clamp(Math.max(spontaneous,reliefBlink,.13*load*(1-contactProtection)),0,1);
  if(hero.userData.face)hero.userData.face.morphTargetInfluences[0]=blink;
  // A tiny corner/cheek motion on the same native face; no fixed mannequin
  // smile and no change to skull, jaw, landmarks, contacts or mass markers.
  const facialEffort=clamp(number(intention.effort,number(context.setEffort)+.45*number(context.anticipation)+.18*load),0,1);
  const expression=hero.userData.face?.geometry.userData.authoredHead
    ?festivalExpressionWeight({character:hero.userData.char,idle,relief:number(intention.relief),effort:facialEffort,surprise:number(intention.surprise),recentCatch,catchAge})
    :clamp(.12+(idle?.045:0)+.12*number(intention.relief)-.07*facialEffort-.06*number(intention.surprise),0,.34);
  if(hero.userData.face?.morphTargetInfluences.length>1)hero.userData.face.morphTargetInfluences[1]=expression;
  const intentMorphs=hero.userData.face?.geometry.userData.intentMorphs||{};
  for(const [name,index]of Object.entries(intentMorphs))if(index>=2&&index<hero.userData.face.morphTargetInfluences.length){
    hero.userData.face.morphTargetInfluences[index]=clamp(number(intention[name]),0,1);
  }

  const attached=.12+.035*Math.sin(t*2.4+personal)+.045*clamp(Math.abs(number(context.bodySwingOmega))/3,0,1);
  const speed=clamp(Math.hypot(number(context.velocity?.x),number(context.velocity?.y))/12,0,1);
  const recentHairCatch=state==='swing'&&context.incomingPose&&number(context.catchAge,Infinity)>=0&&number(context.catchAge,Infinity)<.48;
  let hair=attached;
  if(state==='fly')hair=mix(number(context.releasePose?.hairWind,attached),.37+.18*speed,smooth(0,.20,number(context.flightT)));
  else if(pose.phase==='catch'||recentHairCatch)hair=mix(number(context.incomingPose?.hairWind,attached),attached,smooth(0,.48,number(context.catchAge)))+.08*load;
  else if(state==='water'||['water-impact','swim','panic'].includes(pose.phase))hair=mix(number(context.waterPose?.hairWind,attached),.06,smooth(0,.55,number(context.waterAge)));
  else if(state==='fumble')hair=mix(number(context.fallPose?.hairWind,attached),.38+.12*speed,smooth(0,.25,number(context.fallAge)));
  hair=clamp(hair,0,.85);if(hero.userData.nativeHair)hero.userData.nativeHair.morphTargetInfluences[0]=hair;
  const shoeFlex=clamp(.65*load+.12*reach,0,.85);
  for(const shoe of rig.shoeMeshes||[])shoe.morphTargetInfluences[0]=shoeFlex;
  Object.assign(pose,{handRotations,eyeAngles:angles,eyeBlink:blink,faceExpression:expression,hairWind:hair,shoeFlex});
}
