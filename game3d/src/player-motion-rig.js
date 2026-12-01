// Art-independent numerical movement shared by active pixel actors and historical
// authored references. Geometry callbacks cannot change the physical rig contract.
import * as THREE from 'three';
import {sampleMotion} from './motion.js';
import {GRIP_Y,COM_Y,SCAPULA_MAX} from './player-metadata.js';
const LOCAL_X=new THREE.Vector3(1,0,0),LOCAL_Y=new THREE.Vector3(0,1,0),LOCAL_Z=new THREE.Vector3(0,0,1);
const angle=value=>Number.isFinite(value)?value:0;

const Y_AXIS = new THREE.Vector3(0, 1, 0);

// COM/IK iterations need the articulated links, not every shoe, eye, nail and
// skinned surface. Refresh just this topological chain; the regular full tree
// update still runs before visual details and at the end of the pose.
function updateRigMatrices(hero){
  const rig=hero.userData.skeleton;
  if(!rig.matrixNodes)rig.matrixNodes=[rig.body,rig.pelvis,rig.torso,rig.head,
    ...[0,1].flatMap(i=>[rig.shoulders[i],rig.elbows[i],rig.wrists[i]]),
    ...[0,1].flatMap(i=>[rig.hips[i],rig.knees[i],rig.ankles[i]])];
  hero.updateWorldMatrix(true,false);
  for(const joint of rig.matrixNodes){
    if(joint.matrixAutoUpdate)joint.updateMatrix();
    joint.matrixWorld.multiplyMatrices(joint.parent.matrixWorld,joint.matrix);
    joint.matrixWorldNeedsUpdate=false;
  }
}

function readCOM(hero,target){
  const rig=hero.userData.skeleton;
  const scratch=rig.comScratch||(rig.comScratch=[new THREE.Vector3(),new THREE.Vector3()]);
  const [point,other]=scratch;target.set(0,0,0);
  const addPoint=(joint,x,y,z,weight)=>{point.set(x,y,z).applyMatrix4(joint.matrixWorld);target.addScaledVector(point,weight);};
  const addSpan=(a,b,weight)=>{point.setFromMatrixPosition(a.matrixWorld);other.setFromMatrixPosition(b.matrixWorld);point.add(other).multiplyScalar(.5);target.addScaledVector(point,weight);};
  addPoint(rig.head,0,.11,0,.081);addPoint(rig.torso,0,.25,0,.330);addPoint(rig.pelvis,0,.025,0,.167);
  for(let i=0;i<2;i++){
    addSpan(rig.shoulders[i],rig.elbows[i],.028);addSpan(rig.elbows[i],rig.wrists[i],.016);addPoint(rig.wrists[i],0,.012,.008,.006);
    addSpan(rig.hips[i],rig.knees[i],.100);addSpan(rig.knees[i],rig.ankles[i],.0465);addPoint(rig.ankles[i],0,-.10,.045,.0145);
  }
  return target;
}

// Analytic two-bone arm IK. Targets live in the stable hero root, so a leaning
// torso and catch absorption cannot detach either palm from a horizontal bar.
function solveArm(hero, side, targetWorld, bend = 0, allowScapula = false, elbowHint = null) {
  const rig = hero.userData.skeleton;
  const shoulder = rig.shoulders[side], elbow = rig.elbows[side];
  shoulder.quaternion.identity(); elbow.quaternion.identity();
  updateRigMatrices(hero);
  if (allowScapula) {
    // The clavicle/scapula can elevate/protract by a few centimetres. It cannot
    // widen the shoulders, lengthen an arm, rotate the physical body or move COM.
    const targetLocal = shoulder.parent.worldToLocal(targetWorld.clone());
    const delta = targetLocal.sub(shoulder.position), yz = Math.hypot(delta.y,delta.z);
    const armLength = rig.upperArm + rig.forearm - .001;
    const available = Math.sqrt(Math.max(.0001,armLength*armLength-delta.x*delta.x));
    if (yz > available) {
      const increment = new THREE.Vector3(0,delta.y,delta.z).multiplyScalar((yz-available+.00001)/Math.max(.001,yz));
      const previous = rig.scapularOffsets[side].clone(), offset = previous.clone().add(increment).clampLength(0,SCAPULA_MAX);
      shoulder.position.add(offset.clone().sub(previous)); rig.scapularOffsets[side].copy(offset);
      updateRigMatrices(hero);
    }
  }
  const origin = shoulder.getWorldPosition(new THREE.Vector3());
  const direction = targetWorld.clone().sub(origin);
  const distance = Math.max(0.001, direction.length()); direction.divideScalar(distance);
  const a = rig.upperArm * rig.size, b = rig.forearm * rig.size;
  const d = Math.min(distance, a + b - 0.00001);
  const along = Math.max(0, Math.min(a, (d * d + a * a - b * b) / (2 * d)));
  const height = Math.sqrt(Math.max(0, a * a - along * along));
  const preferred=elbowHint
    ?rig.body.localToWorld(new THREE.Vector3(...elbowHint)).sub(origin)
    :new THREE.Vector3(side ? 0.38 : -0.38, 0, 0.90 + bend).transformDirection(rig.torso.matrixWorld);
  preferred.addScaledVector(direction, -preferred.dot(direction)).normalize();
  if (preferred.lengthSq() < 0.01) {
    preferred.copy(LOCAL_X).transformDirection(rig.torso.matrixWorld);
    if(Math.abs(preferred.dot(direction))>.85)preferred.copy(LOCAL_Y).transformDirection(rig.torso.matrixWorld);
    preferred.addScaledVector(direction,-preferred.dot(direction)).normalize();
  }
  const elbowPoint = origin.clone().addScaledVector(direction, along).addScaledVector(preferred, height);
  // One transported hinge plane supplies both bone frames. Choosing each
  // quaternion independently from world-up loses arm roll during a 3D twist.
  const hinge=new THREE.Vector3().crossVectors(direction,preferred).normalize();
  const boneFrame=y=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(hinge,y,new THREE.Vector3().crossVectors(hinge,y).normalize()));
  const upperWorld=boneFrame(elbowPoint.clone().sub(origin).normalize());
  const parentWorld = shoulder.parent.getWorldQuaternion(new THREE.Quaternion());
  shoulder.quaternion.copy(parentWorld.invert().multiply(upperWorld));
  updateRigMatrices(hero);
  const actualElbow = elbow.getWorldPosition(new THREE.Vector3());
  const foreWorld=boneFrame(targetWorld.clone().sub(actualElbow).normalize());
  elbow.quaternion.copy(shoulder.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(foreWorld));
  updateRigMatrices(hero);
  // A relaxed hand follows the forearm; the target itself is the palm centre.
  rig.wrists[side].rotation.z = 0;
}

// Segment fractions follow standard whole-body anthropometry. These measure
// the posed anatomical links in world space, not the name of a render root.
function massSegments(hero,axisDetails=false) {
  const r = hero.userData.skeleton, parts = [], scale2 = r.size * r.size;
  hero.updateMatrixWorld(true);
  const point = (joint, local, weight, intrinsic = 0,radii=null) => {
    const part={center:joint.localToWorld(new THREE.Vector3(...local)),weight,intrinsic:intrinsic*scale2};
    if(axisDetails){part.orientation=joint.getWorldQuaternion(new THREE.Quaternion());part.radii=radii;}
    parts.push(part);
  };
  const span = (a, b, weight,radius) => {
    const from = a.getWorldPosition(new THREE.Vector3()), to = b.getWorldPosition(new THREE.Vector3());
    const part={center:from.clone().add(to).multiplyScalar(.5),weight,intrinsic:((to.x-from.x)**2+(to.y-from.y)**2)/12};
    if(axisDetails){part.link=to.sub(from);part.radius=radius*r.size;}
    parts.push(part);
  };
  point(r.head, [0, .11, 0], .081, (.115**2+.162**2)/5,[.115,.162,.105]);
  point(r.torso, [0, .25, 0], .330, (.22**2+.28**2)/5,[.22,.28,.14]);
  point(r.pelvis, [0, .025, 0], .167, (.18**2+.13**2)/5,[.18,.13,.12]);
  for (let i = 0; i < 2; i++) {
    span(r.shoulders[i], r.elbows[i], .028,.060);
    span(r.elbows[i], r.wrists[i], .016,.045);
    point(r.wrists[i], [0, .012, .008], .006, (.045**2+.060**2)/5,[.045,.060,.022]);
    span(r.hips[i], r.knees[i], .100,.090);
    span(r.knees[i], r.ankles[i], .0465,.060);
    point(r.ankles[i], [0, -.10, .045], .0145, (.10**2+.04**2)/5,[.050,.040,.100]);
  }
  return parts;
}
export function getCOM(hero, target = new THREE.Vector3()) {
  hero.updateMatrixWorld(true);
  return readCOM(hero,target);
}
// Unit total mass, world-Z rotation axis. Includes each link's rod/ellipsoid
// inertia as well as its distance from the actual posed COM (parallel-axis law).
export function getInertia(hero) {
  const parts = massSegments(hero), center = new THREE.Vector3();
  for (const part of parts) center.addScaledVector(part.center, part.weight);
  return parts.reduce((total, part) => total + part.weight * ((part.center.x-center.x)**2+(part.center.y-center.y)**2+part.intrinsic), 0);
}

// Unit-mass inertia about an arbitrary WORLD axis through the posed COM.
// Rod/cylinder limb inertias and rotated ellipsoid principal inertias are
// included. The old getInertia() keeps its calibrated world-Z approximation.
export function getInertiaAboutAxis(hero,axisWorld) {
  const axis=axisWorld?.isVector3?axisWorld.clone():Array.isArray(axisWorld)?new THREE.Vector3(...axisWorld):new THREE.Vector3(axisWorld?.x??0,axisWorld?.y??0,axisWorld?.z??0);
  if(!axis.toArray().every(Number.isFinite)||axis.lengthSq()<1e-12)throw new RangeError('Inertia axis must be a finite non-zero world vector.');
  axis.normalize();const parts=massSegments(hero,true),center=new THREE.Vector3();
  for(const part of parts)center.addScaledVector(part.center,part.weight);
  return parts.reduce((sum,part)=>{
    let intrinsic=0;
    if(part.link){
      const length2=part.link.lengthSq(),projection=part.link.dot(axis),cos2=length2>1e-12?projection*projection/length2:0;
      intrinsic=Math.max(0,length2-projection*projection)/12+part.radius**2*(.25+.25*cos2);
    }else{
      const local=axis.clone().applyQuaternion(part.orientation.clone().invert()),[x,y,z]=part.radii.map(value=>value*hero.userData.skeleton.size);
      intrinsic=(local.x**2*(y*y+z*z)+local.y**2*(x*x+z*z)+local.z**2*(x*x+y*y))/5;
    }
    const offset=part.center.clone().sub(center),parallel=offset.dot(axis);
    return sum+part.weight*(Math.max(0,offset.lengthSq()-parallel*parallel)+intrinsic);
  },0);
}
function translateBodyWorld(hero, delta) {
  const origin = hero.getWorldPosition(new THREE.Vector3());
  hero.userData.skeleton.body.position.add(hero.worldToLocal(origin.add(delta)));
  updateRigMatrices(hero);
}
function suppliedGrips(hero, context) {
  if (Array.isArray(context.gripTargets) && context.gripTargets.length === 2) {
    return context.gripTargets.map(point => Array.isArray(point) ? new THREE.Vector3(...point) : new THREE.Vector3(point.x, point.y, point.z || 0));
  }
  if (context.gripBar) {
    const bar = context.gripBar;
    const center = new THREE.Vector3(bar.x, bar.y, bar.z || 0);
    const across = new THREE.Vector3(1, 0, 0).transformDirection(hero.matrixWorld);
    return [-1, 1].map(side => center.clone().addScaledVector(across, side * hero.userData.gripSpan));
  }
  return null;
}

export function poseHero(hero, t, state, spin, context = {}) {
  const { skeleton: rig } = hero.userData;
  if (!rig) return;
  const previous = hero.userData.lastMotion;
  if (context.phase === 'catch' && previous && previous.phase !== 'catch') rig.incomingPitch = previous.pitch;
  const pose = sampleMotion({ ...context, character: hero.userData.char, t, state, spin, incomingPitch: rig.incomingPitch });
  const { body, pelvis, torso, head, size } = rig;
  body.position.set(0, GRIP_Y * (1 - size), 0);
  body.quaternion.setFromAxisAngle(LOCAL_X,-pose.pitch+pose.spin).multiply(new THREE.Quaternion().setFromAxisAngle(LOCAL_Y,angle(pose.twist)+pose.yaw));
  pelvis.position.set(0, 0.20 + pose.lift, pose.hipShift);
  pelvis.quaternion.setFromAxisAngle(LOCAL_Y,angle(pose.pelvisTwist));
  torso.quaternion.setFromAxisAngle(LOCAL_X,-pose.spine).multiply(new THREE.Quaternion().setFromAxisAngle(LOCAL_Y,angle(pose.spineTwist)));
  head.rotation.set(-pose.headPitch, pose.headYaw, 0);
  rig.torsoArt.scale.set(1 + (pose.breath || 0) * .4, 1, 1 + (pose.breath || 0));
  const releaseCarry=state==='fly'?Math.exp(-Math.max(0,context.flightT||0)/.10):0;
  rig.scapularOffsets=[0,1].map(i=>new THREE.Vector3(...(context.releasePose?.scapularOffsets?.[i]||[0,0,0])).multiplyScalar(releaseCarry).clampLength(0,SCAPULA_MAX));
  rig.shoulders.forEach((shoulder,i)=>shoulder.position.set((i?1:-1)*.25,.54+(pose.shoulderLift||0),0).add(rig.scapularOffsets[i]));
  for (let i = 0; i < 2; i++) {
    const side=i?1:-1;
    rig.hips[i].quaternion.setFromAxisAngle(LOCAL_X,-pose.thighs[i])
      .multiply(new THREE.Quaternion().setFromAxisAngle(LOCAL_Z,side*angle(pose.hipAbduction?.[i])))
      .multiply(new THREE.Quaternion().setFromAxisAngle(LOCAL_Y,side*angle(pose.hipTurnout?.[i])));
    rig.knees[i].rotation.set(-pose.knees[i], 0, 0);
    rig.ankles[i].rotation.set(-pose.ankles[i], 0, 0);
    hero.userData.poseLimbAppearance?.(hero,i);
  }
  updateRigMatrices(hero);
  const worldGrips = suppliedGrips(hero, context);
  const physical = !!worldGrips || !!context.com || context.physicalCOM === true;
  let targets;
  const contactTargets=worldGrips||[-1,1].map(side=>hero.localToWorld(new THREE.Vector3(side*.34*size,GRIP_Y,0)));
  const gripTargets = () => contactTargets;
  const targetScratch=rig.targetScratch||(rig.targetScratch=[new THREE.Vector3(),new THREE.Vector3()]);
  const comScratch=rig.poseCOMScratch||(rig.poseCOMScratch=new THREE.Vector3());
  const correctionScratch=rig.poseCorrectionScratch||(rig.poseCorrectionScratch=new THREE.Vector3());
  const updateTargets = () => pose.hands.map((hand,index)=>targetScratch[index].set(...hand).applyMatrix4(body.matrixWorld).lerp(contactTargets[index],pose.anchor));
  if (physical) {
    const desiredCOM = context.com
      ? new THREE.Vector3(context.com.x, context.com.y, context.com.z || 0)
      : hero.localToWorld(new THREE.Vector3(0, COM_Y, 0));
    // Internal posture moves the limbs around the simulated mass centre. Arm
    // constraints move a little mass too, so alternate the two constraints until
    // the measured anatomical COM and real bar contacts agree.
    for (let iteration = 0; iteration < 8; iteration++) {
      const correction=correctionScratch.copy(desiredCOM).sub(readCOM(hero,comScratch));
      if(iteration>0&&correction.length()<5e-8)break;
      translateBodyWorld(hero, correction);
      targets = updateTargets();
      solveArm(hero, 0, targets[0], pose.tuck + (pose.elbowBias || 0), !!worldGrips&&pose.anchor>.50,pose.elbowHints?.[0]);
      solveArm(hero, 1, targets[1], pose.tuck + (pose.elbowBias || 0), !!worldGrips&&pose.anchor>.50,pose.elbowHints?.[1]);
    }
    rig.comTarget = desiredCOM; rig.comError = readCOM(hero,comScratch).distanceTo(desiredCOM);
  } else {
    // Compatibility for old isolated pose callers. The physical game always
    // passes its actual world-space grip and mass centre above.
    if (pose.anchor > 0) {
      const actual = rig.shoulders[0].getWorldPosition(new THREE.Vector3()).add(rig.shoulders[1].getWorldPosition(new THREE.Vector3())).multiplyScalar(.5);
      const desired = hero.localToWorld(new THREE.Vector3(0, GRIP_Y - (Math.sqrt((rig.upperArm+rig.forearm)**2-.09**2)*.985 - pose.lift) * size, 0));
      const correction = hero.worldToLocal(desired.clone()).sub(hero.worldToLocal(actual.clone()));
      body.position.addScaledVector(correction, pose.anchor); hero.updateMatrixWorld(true);
    }
    const offsetOrigin = hero.getWorldPosition(new THREE.Vector3());
    body.position.add(hero.worldToLocal(offsetOrigin.add(new THREE.Vector3(...pose.offset))));
    hero.updateMatrixWorld(true); targets = updateTargets();
    if (pose.anchor > .98) {
      for (let pass = 0; pass < 8; pass++) {
        const longest = Math.max(...rig.shoulders.map((shoulder, i) => shoulder.getWorldPosition(new THREE.Vector3()).distanceTo(targets[i])));
        if (longest <= (rig.upperArm + rig.forearm) * size - .01) break;
        body.position.y += .025 * size; hero.updateMatrixWorld(true);
      }
    }
    solveArm(hero, 0, targets[0], pose.tuck + (pose.elbowBias || 0),false,pose.elbowHints?.[0]);
    solveArm(hero, 1, targets[1], pose.tuck + (pose.elbowBias || 0),false,pose.elbowHints?.[1]);
    rig.comError = 0;
  }
  hero.userData.poseAppearance?.(hero,t,state,pose,context,gripTargets());
  pose.scapularOffsets=rig.scapularOffsets.map(v=>v.toArray());
  pose.actualHands = hero.userData.hands.map(hand => body.worldToLocal(hand.getWorldPosition(new THREE.Vector3())).toArray());
  pose.bodyPitch = pose.pitch;
  hero.userData.lastMotion = pose;
  hero.userData.motionState = pose;
  hero.updateMatrixWorld(true);
  const handErrors=hero.userData.hands.map((hand,i)=>hand.getWorldPosition(new THREE.Vector3()).distanceTo(targets[i]));
  hero.userData.motionRig = {
    com: readCOM(hero,comScratch).toArray(), comError: rig.comError, scapularOffsets: rig.scapularOffsets.map(v=>v.toArray()), scapularLimit:SCAPULA_MAX,
    handErrors, gripReachable:handErrors.every(error=>error<1e-5),
    kneeAngles: [...pose.knees], elbowAngles: rig.elbows.map(elbow => elbow.quaternion.angleTo(new THREE.Quaternion())),
    twist:angle(pose.twist),bodyQuaternion:body.quaternion.toArray(),bodyWorldQuaternion:body.getWorldQuaternion(new THREE.Quaternion()).toArray(),
    pelvisWorldQuaternion:pelvis.getWorldQuaternion(new THREE.Quaternion()).toArray(),torsoWorldQuaternion:torso.getWorldQuaternion(new THREE.Quaternion()).toArray(),
    hipQuaternions:rig.hips.map(hip=>hip.quaternion.toArray()),hipAbduction:pose.hipAbduction?[...pose.hipAbduction]:[0,0],hipTurnout:pose.hipTurnout?[...pose.hipTurnout]:[0,0],
  };
  hero.userData.afterPoseAppearance?.(hero,t,state,pose,context);
}
