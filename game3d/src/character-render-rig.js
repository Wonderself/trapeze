import * as THREE from 'three';

// This adapter is deliberately downstream of the physical proxy. Secondary
// clavicle and forearm frames deform the continuous anatomy/textile only; no
// socket, body root, link length or mass marker can be written from here.
export function createCharacterRenderRig(hero){
  const proxy=hero.userData.skeleton,clavicles=[],twists=[],bones={};
  for(const [side,suffix,i]of[[-1,'Negative',0],[1,'Positive',1]]){
    const clavicle=new THREE.Group();clavicle.name='Render clavicle '+suffix;clavicle.position.set(side*.13,.54,0);proxy.torso.add(clavicle);
    const twist=new THREE.Group();twist.name='Render forearm twist '+suffix;proxy.elbows[i].add(twist);
    clavicles.push(clavicle);twists.push(twist);bones['clavicle'+suffix]=clavicle;bones['forearmTwist'+suffix]=twist;
  }
  const adapter={clavicles,twists,bones,proxy,pose:{clavicleLift:[0,0],shoulderRoll:[0,0],forearmPronation:[0,0]}};
  hero.userData.renderRig=adapter;return adapter;
}
export function poseCharacterRenderRig(adapter,pose={}){
  const finite=x=>Number.isFinite(x)?x:0,clamp=THREE.MathUtils.clamp;
  for(let i=0;i<2;i++){
    const lift=clamp(finite(pose.clavicleLift?.[i]),-.018,.018),roll=clamp(finite(pose.shoulderRoll?.[i]),-.16,.16),pronation=clamp(finite(pose.forearmPronation?.[i]),-.55,.55);
    const clavicle=adapter.clavicles[i],twist=adapter.twists[i];
    clavicle.position.y=.54+lift;clavicle.rotation.z=roll*.42;
    twist.rotation.y=pronation*.65;
    clavicle.updateWorldMatrix(false,false);twist.updateWorldMatrix(false,false);
    adapter.pose.clavicleLift[i]=lift;adapter.pose.shoulderRoll[i]=roll;adapter.pose.forearmPronation[i]=pronation;
  }
}
