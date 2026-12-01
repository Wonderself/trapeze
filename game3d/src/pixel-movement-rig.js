import * as THREE from 'three';
import {GRIP_Y,UPPER_ARM,FOREARM,characterScale} from './player-metadata.js';

// The articulated gameplay proxy is unchanged by the pixel presentation. The
// wrist origins remain the real palm contacts; extra visual palm nodes cannot
// move those contacts, link lengths, mass markers or inertial reference frames.
export function createPixelMovementRig(character){
 if(!['marc','claire'].includes(character))throw new RangeError('Unknown pixel character');
 const hero=new THREE.Group(),body=new THREE.Group(),pelvis=new THREE.Group();
 pelvis.position.y=.20;body.add(pelvis);
 const torso=new THREE.Group();torso.position.y=.22;pelvis.add(torso);
 const torsoArt=new THREE.Group();torsoArt.position.y=-.42;torso.add(torsoArt);
 const pelvisArt=new THREE.Group();pelvisArt.position.y=-.20;pelvis.add(pelvisArt);
 const head=new THREE.Group();head.position.y=.70;torso.add(head);
 const headArt=new THREE.Group();headArt.position.y=-1.12;head.add(headArt);
 const shoulders=[],elbows=[],wrists=[],handMeshes=[],hips=[],knees=[],ankles=[];
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();shoulder.position.set(side*.25,.54,0);torso.add(shoulder);
  const elbow=new THREE.Group();elbow.position.y=UPPER_ARM;shoulder.add(elbow);
  const wrist=new THREE.Group();wrist.position.y=FOREARM;elbow.add(wrist);
  const palm=new THREE.Group();wrist.add(palm);
  shoulders.push(shoulder);elbows.push(elbow);wrists.push(wrist);handMeshes.push(palm);
  const hip=new THREE.Group();hip.position.set(side*.108,-.03,0);pelvis.add(hip);
  const knee=new THREE.Group();knee.position.y=-.46;hip.add(knee);
  const ankle=new THREE.Group();ankle.position.y=-.42;knee.add(ankle);
  hips.push(hip);knees.push(knee);ankles.push(ankle);
 }
 const size=characterScale(character);body.scale.setScalar(size);body.position.y=GRIP_Y*(1-size);hero.add(body);
 const skeleton={body,pelvis,pelvisArt,torso,torsoArt,head,headArt,shoulders,elbows,wrists,handMeshes,
  handNails:[],hips,knees,ankles,shorts:[],shoeMeshes:[],limbSurfaces:[],raglanSleeves:[],waistSurfaces:[],shirtSurface:null,size,upperArm:UPPER_ARM,forearm:FOREARM};
 body.name='Body';pelvis.name='Hips';torso.name='Chest';head.name='Head';
 for(let i=0;i<2;i++){
  const side=i?'Right':'Left';shoulders[i].name=side+'UpperArm';elbows[i].name=side+'ForeArm';wrists[i].name=side+'Hand';
  handMeshes[i].name=side+'PixelPalm';hips[i].name=side+'Thigh';knees[i].name=side+'Shin';ankles[i].name=side+'Foot';
 }
 const portraitTarget=new THREE.Object3D();portraitTarget.position.set(0,.075,.045);head.add(portraitTarget);
 Object.assign(hero.userData,{char:character,skeleton,legs:hips,arms:shoulders,hands:wrists,gripSpan:.34*size,
  pixelHands:handMeshes,portraitTarget,portraitFocus:[0,1.16,.02],portraitHead:[0,1.23,.02],portraitScale:1});
 return hero;
}
