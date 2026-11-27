import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { sampleMotion } from './motion.js';
import { createFaceGeometry, createNeckTransitionGeometry, createScalpGeometry } from './face-geometry.js';
import { createTorsoGeometry, createPelvisGeometry, createLimbGeometry, createHandGeometry, createSleeveGeometry, createHairCapGeometry, createHairLockGeometry, createNeckGeometry, createHairCurtainGeometry } from './anatomy-geometry.js';
import { makeCharacterMaterial } from './character-surfaces.js';

// Both acrobats grip the same horizontal bar, even though Claire is taller.
// All body scaling happens about the hands, not about the feet.
export const GRIP_Y = 1.92;
export const COM_Y = 0.55;
export const SCAPULA_MAX = 0.035;

const sphere = new THREE.SphereGeometry(1, 20, 14);

function starGeometry(radius = 1) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const angle = Math.PI / 2 + i * Math.PI / 5;
    const r = radius * (i % 2 ? 0.44 : 1);
    const x = Math.cos(angle) * r, y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: 0.018, bevelEnabled: false });
}
const starGeo = starGeometry();

// Static details are merged by material within each animated part. A face can
// have eyebrows, eyes and a smile without making each detail a separate draw.
function mergeDetails(group, protectedObjects = new Set()) {
  const batches = new Map();
  for (const child of [...group.children]) {
    if (!child.isMesh || protectedObjects.has(child)) continue;
    child.updateMatrix();
    const geometry = child.geometry.clone().applyMatrix4(child.matrix);
    const key = child.material;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(geometry);
    group.remove(child);
  }
  for (const [material, geometries] of batches) {
    if (geometries.length === 1) {
      const merged = new THREE.Mesh(geometries[0], material); merged.castShadow = true; group.add(merged); continue;
    }
    // All meshes use position/normal/uv, but indexed primitive types differ.
    const flat = geometries.map(g => g.index ? g.toNonIndexed() : g);
    const merged = new THREE.Mesh(mergeGeometries(flat), material);
    merged.castShadow = true;
    group.add(merged);
    for (const geometry of new Set([...geometries, ...flat])) geometry.dispose();
  }
}

export function createHero(char) {
  const claire = char === 'claire';
  const g = new THREE.Group();
  const body = new THREE.Group();
  const pelvis = new THREE.Group(); pelvis.position.y = 0.20; body.add(pelvis);
  const torsoPivot = new THREE.Group(); torsoPivot.position.y = 0.22; pelvis.add(torsoPivot);
  const torsoArt = new THREE.Group(); torsoArt.position.y = -0.42; torsoPivot.add(torsoArt);
  const pelvisArt = new THREE.Group(); pelvisArt.position.y = -0.20; pelvis.add(pelvisArt);
  const headPivot = new THREE.Group(); headPivot.position.y = 0.70; torsoPivot.add(headPivot);
  const headArt = new THREE.Group(); headArt.position.y = -1.12; headPivot.add(headArt);
  const skin = makeCharacterMaterial('skin', claire ? 0xd9b497 : 0xc99b79);
  const faceSkin = makeCharacterMaterial('skin', claire ? 0xd9b497 : 0xc99b79, { vertexColors: true });
  const suit = makeCharacterMaterial('fabric', claire ? 0xb95f62 : 0x24516b);
  const darkSuit = makeCharacterMaterial('fabric', claire ? 0x683f50 : 0x172f43);
  const gold = makeCharacterMaterial('metal', 0xb99b63);
  const ivory = makeCharacterMaterial('fabric', 0xe4d9c5);
  const hair = makeCharacterMaterial('hair', claire ? 0xcbb786 : 0xa58752);
  const hairShade = makeCharacterMaterial('hair', claire ? 0xaa9464 : 0x7d663e);
  const boot = makeCharacterMaterial('leather', claire ? 0x6c4149 : 0x233341);

  const ellipsoid = (parent, material, x, y, z, sx, sy, sz) => {
    const mesh = new THREE.Mesh(sphere, material);
    mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true; parent.add(mesh); return mesh;
  };
  const mesh = (parent, geometry, material, x, y, z) => {
    const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z);
    m.castShadow = true; parent.add(m); return m;
  };
  const trim = (parent, radius, y, mat = gold, thickness = 0.025) => {
    const m = mesh(parent, new THREE.TorusGeometry(radius, thickness, 5, 16), mat, 0, y, 0);
    m.rotation.x = Math.PI / 2; return m;
  };

  const curve = (parent, points, material, radius = 0.01, segments = 12) => {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    return mesh(parent, new THREE.TubeGeometry(path, segments, radius, 6, false), material, 0, 0, 0);
  };
  // A shoulder/ribcage/waist sculpt, not a cylinder or a pair of shoulder balls.
  mesh(torsoArt, createTorsoGeometry(claire), suit, 0, 0, 0);
  mesh(pelvisArt, createPelvisGeometry(), darkSuit, 0, 0, 0);
  // Native anatomical upper neck blends into this continuous collar raccord.

  const belt = trim(torsoArt, 0.175, 0.34, gold, 0.006); belt.scale.z = 0.73;
  const collar = trim(torsoArt, 0.091, 1.035, darkSuit, 0.011); collar.scale.z = 0.82;
  const badge = mesh(torsoArt, starGeo, gold, 0, 0.82, 0.169); badge.scale.setScalar(0.051);
  for (const side of [-1, 1]) {
    curve(torsoArt, [[side * 0.20, 0.955, 0.08], [side * 0.143, 0.78, 0.136], [side * 0.122, 0.53, 0.105], [side * 0.126, 0.35, 0.082]], ivory, 0.0031);
    // Sewn shoulder panels overlap the deltoid instead of ornamental joint caps.

  }

  if (claire) {
    // Faceted pleats give the tutu a fabric edge rather than a solid cone.
    const skirtGeo = new THREE.CylinderGeometry(0.18, 0.39, 0.27, 32, 1, true);
    const p = skirtGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) < 0) {
        const angle = Math.atan2(p.getZ(i), p.getX(i));
        const pleat = 1 + 0.08 * Math.cos(angle * 16);
        p.setX(i, p.getX(i) * pleat); p.setZ(i, p.getZ(i) * pleat);
      }
    }
    skirtGeo.computeVertexNormals();
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0xeac3bc, roughness: 0.94, side: THREE.DoubleSide });
    mesh(pelvisArt, skirtGeo, skirtMat, 0, 0.20, 0);
    const hem = trim(pelvisArt, 0.387, 0.065, suit, 0.012); hem.scale.z = 1;
  } else {
    // A small folded fabric cape. Its pivot sits on the shoulders and reacts to
    // flight, instead of intersecting the neck like a half-cone.
    const cape = new THREE.Group(); cape.position.set(0, 1.00, -0.16);
    const capeGeo = new THREE.BufferGeometry();
    capeGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      -0.20, 0, 0, -0.35, -0.94, -0.24, 0, -0.89, -0.35,
      -0.20, 0, 0, 0, -0.89, -0.35, 0, 0, -0.07,
      0, 0, -0.07, 0, -0.89, -0.35, 0.35, -0.94, -0.24,
      0, 0, -0.07, 0.35, -0.94, -0.24, 0.20, 0, 0,
    ], 3));
    capeGeo.computeVertexNormals();
    mesh(cape, capeGeo, new THREE.MeshStandardMaterial({ color: 0xa6474a, roughness: 0.95, side: THREE.DoubleSide }), 0, 0, 0);
    torsoArt.add(cape); g.userData.cape = cape;
  }

  // Unified face with a real jaw, orbital recesses, brow planes, nose and lips.
  // Its 0.364-unit cranium sits on a ~2.45-unit body: adult athletic proportions.
  const HEAD_Y = 1.23, HEAD_SCALE = 0.62;
  const faceGeometry = createFaceGeometry({ female: claire });
  const landmarks = faceGeometry.userData.landmarks;
  const face = mesh(headArt, faceGeometry, faceSkin, 0, HEAD_Y, 0); face.scale.setScalar(HEAD_SCALE);
  mesh(headArt, createNeckTransitionGeometry(faceGeometry.userData.neckBoundary,HEAD_SCALE,HEAD_Y,faceGeometry.userData.neckNormals),skin,0,0,0);
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xcac7b7, roughness: .45 });
  const iris = new THREE.MeshStandardMaterial({ color: claire ? 0x49645a : 0x47616a, roughness: .42 });
  const pupil = new THREE.MeshStandardMaterial({ color: 0x101519, roughness: .36 });
  const lidSkin = makeCharacterMaterial('skin', 0xb98a6e);
  for (const [index, side] of [-1, 1].entries()) {
    const eye = landmarks[index === 0 ? 'leftEyeCenter' : 'rightEyeCenter'];
    const x = eye[0] * HEAD_SCALE, y = HEAD_Y + eye[1] * HEAD_SCALE, z = eye[2] * HEAD_SCALE;
    // Full eyeballs sit behind the native eyelid aperture; the real head mesh
    // occludes them naturally. No procedural lid tubes or duplicate ears.
    const eyeRadius = .025 * HEAD_SCALE;
    ellipsoid(headArt, eyeWhite, x, y, z, eyeRadius, eyeRadius, eyeRadius);
    ellipsoid(headArt, iris, x, y, z + .0243*HEAD_SCALE, .0115*HEAD_SCALE, .0115*HEAD_SCALE, .0013*HEAD_SCALE);
    ellipsoid(headArt, pupil, x, y, z + .0253*HEAD_SCALE, .0050*HEAD_SCALE, .0050*HEAD_SCALE, .0013*HEAD_SCALE);
    ellipsoid(headArt, eyeWhite, x - .002, y + .002, z + .0262*HEAD_SCALE, .0013, .0013, .0006);
    const brow = landmarks[index === 0 ? 'leftBrow' : 'rightBrow'];
    curve(headArt, [[x - .023, HEAD_Y + brow[1] * HEAD_SCALE - .001, brow[2] * HEAD_SCALE], [x, HEAD_Y + brow[1] * HEAD_SCALE + .005, brow[2] * HEAD_SCALE + .004], [x + .022, HEAD_Y + brow[1] * HEAD_SCALE - .002, brow[2] * HEAD_SCALE - .003]], hairShade, .0032, 16);
  }
  const portraitTarget = new THREE.Object3D(); portraitTarget.position.set(0, HEAD_Y - .035, .045); headArt.add(portraitTarget); g.userData.portraitTarget = portraitTarget;
  // No sphere nose, painted smile or cheek stickers: all facial relief belongs
  // to the continuous face surface, with subdued lip/crease vertex colour.
  const hairGroup=new THREE.Group();hairGroup.position.y=HEAD_Y;hairGroup.scale.setScalar(HEAD_SCALE/.70);headArt.add(hairGroup);
  const scalp=mesh(headArt,createScalpGeometry(faceGeometry),hair,0,HEAD_Y,0);scalp.scale.setScalar(HEAD_SCALE);
  const mass=(points,width,depth,material=hair,parent=hairGroup)=>mesh(parent,createHairLockGeometry(parent===hairGroup?points.map(([x,y,z])=>[x,y-HEAD_Y,z]):points,width,depth),material,0,0,0);
  // Broad swept masses establish the hairstyle. Fine grooves live in the
  // material and sculpt, instead of a comb of independent round noodles.
  // A continuous swept scalp carries the silhouette and fine material strands.
  // No detached crown strips: the part and swept volume are sculpted in the cap.
  if (claire) {
    const loose = new THREE.Group(); loose.position.set(0, .12, -.093); hairGroup.add(loose);
    mesh(loose, createHairCurtainGeometry(), hair, 0, 0, 0);
    for (let i = 0; i < 9; i++) {
      const x = -.11 + i * .0275;
      mass([[x, .018, .005], [x * 1.12, -.16, -.032], [x * 1.08, -.34, -.025], [x * 1.03, -.48 + Math.abs(x) * .4, .007]], .015, .003, hair, loose);
    }
    mergeDetails(loose); g.userData.looseHair = loose;
    const pin = mesh(hairGroup, starGeo, gold, -.112, .123, .076); pin.scale.setScalar(.026); pin.rotation.y = -.42;
  } else {
    const braid = new THREE.Group(); braid.position.set(0, .11, -.117);
    for (let strand = 0; strand < 3; strand++) {
      const points = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20, angle = t * Math.PI * 8 + strand * Math.PI * 2 / 3;
        const radius = .018 * (1 - t * .70);
        points.push([Math.cos(angle) * radius, -.025 - t * .52, -.025 - t * .067 + Math.sin(angle) * radius]);
      }
      mass(points, .014, .011, strand === 0 ? hairShade : hair, braid);
    }
    const tie = mesh(braid, new THREE.TorusGeometry(.014, .005, 6, 12), darkSuit, 0, -.53, -.089); tie.rotation.x = Math.PI / 2;
    mergeDetails(braid); hairGroup.add(braid); g.userData.braid = braid;
  }

  // True two-segment limbs. Each articulated node owns a tapered anatomical
  // shell; elbows and knees overlap softly rather than looking like ball joints.
  const fleshSegment = (parent, material, kind, length) => mesh(parent, createLimbGeometry(kind, length), material, 0, 0, 0);
  const arms = [], elbows = [], hands = [], wrists = [], handMeshes = [];
  const UPPER_ARM = 0.43, FOREARM = 0.38;
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group(); shoulder.position.set(side * 0.25, 0.54, 0);
    fleshSegment(shoulder, skin, 'upperArm', UPPER_ARM);
    ellipsoid(shoulder, suit, 0, 0.012, 0, 0.065, 0.063, 0.064);
    mesh(shoulder, createSleeveGeometry(), suit, 0, 0, 0);
    const elbow = new THREE.Group(); elbow.position.y = UPPER_ARM; shoulder.add(elbow);
    fleshSegment(elbow, skin, 'forearm', FOREARM);
    ellipsoid(elbow, skin, 0, 0.010, 0, 0.048, 0.050, 0.044);
    mesh(elbow, new THREE.CylinderGeometry(0.039, 0.039, 0.065, 12), darkSuit, 0, FOREARM - 0.072, 0);
    mesh(elbow, new THREE.CylinderGeometry(0.041, 0.041, 0.013, 12), gold, 0, FOREARM - 0.035, 0);
    const wrist = new THREE.Group(); wrist.position.y = FOREARM; elbow.add(wrist);
    const hand = mesh(wrist, createHandGeometry(side), skin, 0, 0, 0);
    handMeshes.push(hand);
    mergeDetails(elbow); mergeDetails(shoulder);
    torsoPivot.add(shoulder); arms.push(shoulder); elbows.push(elbow); hands.push(wrist); wrists.push(wrist);
  }

  const legs = [], knees = [], ankles = [];
  for (const side of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(side * 0.108, -0.03, 0);
    fleshSegment(hip, suit, 'thigh', 0.46);
    const knee = new THREE.Group(); knee.position.y = -0.46; hip.add(knee);
    fleshSegment(knee, claire ? suit : darkSuit, 'calf', 0.42);
    ellipsoid(knee, darkSuit, 0, -0.015, 0, 0.057, 0.066, 0.054);
    const ankle = new THREE.Group(); ankle.position.y = -0.42; knee.add(ankle);
    mesh(ankle, new THREE.CylinderGeometry(0.047, 0.052, 0.16, 12), boot, 0, -0.03, 0);
    ellipsoid(ankle, boot, 0, -0.115, 0.045, 0.058, 0.042, 0.119);
    ellipsoid(ankle, darkSuit, 0, -0.145, 0.048, 0.060, 0.015, 0.122);
    curve(ankle, [[-0.022, -0.04, 0.046], [0, -0.07, 0.075], [0.028, -0.09, 0.045]], ivory, 0.005, 8);
    mesh(ankle, new THREE.CylinderGeometry(0.052, 0.052, 0.017, 12), gold, 0, 0.045, 0);
    mergeDetails(ankle); mergeDetails(knee); mergeDetails(hip);
    pelvis.add(hip); legs.push(hip); knees.push(knee); ankles.push(ankle);
  }

  mergeDetails(torsoArt); mergeDetails(pelvisArt); mergeDetails(hairGroup); mergeDetails(headArt);
  const size = claire ? 1.06 : 0.92;
  body.scale.setScalar(size); body.position.y = GRIP_Y * (1 - size); g.add(body);
  const skeleton = { body, pelvis, torso: torsoPivot, torsoArt, head: headPivot, shoulders: arms, elbows, wrists, handMeshes,
    hips: legs, knees, ankles, size, upperArm: UPPER_ARM, forearm: FOREARM };
  Object.assign(g.userData, { legs, arms, hands, char, skeleton, gripSpan: .34 * size,
    portraitFocus: [0, 1.16, .02], portraitHead: [0, HEAD_Y, .02], portraitScale: 1 });
  poseHero(g, 0, 'idle', 0);
  return g;
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

// Analytic two-bone arm IK. Targets live in the stable hero root, so a leaning
// torso and catch absorption cannot detach either palm from a horizontal bar.
function solveArm(hero, side, targetWorld, bend = 0, allowScapula = false) {
  const rig = hero.userData.skeleton;
  const shoulder = rig.shoulders[side], elbow = rig.elbows[side];
  shoulder.quaternion.identity(); elbow.quaternion.identity();
  hero.updateMatrixWorld(true);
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
      hero.updateMatrixWorld(true);
    }
  }
  const origin = shoulder.getWorldPosition(new THREE.Vector3());
  const direction = targetWorld.clone().sub(origin);
  const distance = Math.max(0.001, direction.length()); direction.divideScalar(distance);
  const a = rig.upperArm * rig.size, b = rig.forearm * rig.size;
  const d = Math.min(distance, a + b - 0.00001);
  const along = Math.max(0, Math.min(a, (d * d + a * a - b * b) / (2 * d)));
  const height = Math.sqrt(Math.max(0, a * a - along * along));
  const preferred = new THREE.Vector3(side ? 0.38 : -0.38, 0, 0.90 + bend);
  preferred.transformDirection(hero.matrixWorld);
  preferred.addScaledVector(direction, -preferred.dot(direction)).normalize();
  if (preferred.lengthSq() < 0.01) preferred.set(0, 0, 1);
  const elbowPoint = origin.clone().addScaledVector(direction, along).addScaledVector(preferred, height);
  const upperWorld = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, elbowPoint.clone().sub(origin).normalize());
  const parentWorld = shoulder.parent.getWorldQuaternion(new THREE.Quaternion());
  shoulder.quaternion.copy(parentWorld.invert().multiply(upperWorld));
  hero.updateMatrixWorld(true);
  const actualElbow = elbow.getWorldPosition(new THREE.Vector3());
  const foreWorld = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, targetWorld.clone().sub(actualElbow).normalize());
  elbow.quaternion.copy(shoulder.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(foreWorld));
  hero.updateMatrixWorld(true);
  // A relaxed hand follows the forearm; the target itself is the palm centre.
  rig.wrists[side].rotation.z = 0;
}

// Segment fractions follow standard whole-body anthropometry. These measure
// the posed anatomical links in world space, not the name of a render root.
function massSegments(hero) {
  const r = hero.userData.skeleton, parts = [], scale2 = r.size * r.size;
  hero.updateMatrixWorld(true);
  const point = (joint, local, weight, intrinsic = 0) => parts.push({ center: joint.localToWorld(new THREE.Vector3(...local)), weight, intrinsic: intrinsic * scale2 });
  const span = (a, b, weight) => {
    const from = a.getWorldPosition(new THREE.Vector3()), to = b.getWorldPosition(new THREE.Vector3());
    parts.push({ center: from.clone().add(to).multiplyScalar(.5), weight, intrinsic: ((to.x-from.x)**2+(to.y-from.y)**2)/12 });
  };
  point(r.head, [0, .11, 0], .081, (.115**2+.162**2)/5);
  point(r.torso, [0, .25, 0], .330, (.22**2+.28**2)/5);
  point(r.pelvis, [0, .025, 0], .167, (.18**2+.13**2)/5);
  for (let i = 0; i < 2; i++) {
    span(r.shoulders[i], r.elbows[i], .028);
    span(r.elbows[i], r.wrists[i], .016);
    point(r.wrists[i], [0, .012, .008], .006, (.045**2+.060**2)/5);
    span(r.hips[i], r.knees[i], .100);
    span(r.knees[i], r.ankles[i], .0465);
    point(r.ankles[i], [0, -.10, .045], .0145, (.10**2+.04**2)/5);
  }
  return parts;
}
export function getCOM(hero, target = new THREE.Vector3()) {
  target.set(0,0,0);
  for (const part of massSegments(hero)) target.addScaledVector(part.center, part.weight);
  return target;
}
// Unit total mass, world-Z rotation axis. Includes each link's rod/ellipsoid
// inertia as well as its distance from the actual posed COM (parallel-axis law).
export function getInertia(hero) {
  const parts = massSegments(hero), center = new THREE.Vector3();
  for (const part of parts) center.addScaledVector(part.center, part.weight);
  return parts.reduce((total, part) => total + part.weight * ((part.center.x-center.x)**2+(part.center.y-center.y)**2+part.intrinsic), 0);
}
function translateBodyWorld(hero, delta) {
  const origin = hero.getWorldPosition(new THREE.Vector3());
  hero.userData.skeleton.body.position.add(hero.worldToLocal(origin.add(delta)));
  hero.updateMatrixWorld(true);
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
  const { skeleton: rig, cape, braid } = hero.userData;
  if (!rig) return;
  const previous = hero.userData.lastMotion;
  if (context.phase === 'catch' && previous && previous.phase !== 'catch') rig.incomingPitch = previous.pitch;
  const pose = sampleMotion({ ...context, character: hero.userData.char, t, state, spin, incomingPitch: rig.incomingPitch });
  const { body, pelvis, torso, head, size } = rig;
  body.position.set(0, GRIP_Y * (1 - size), 0);
  body.rotation.set(-pose.pitch + pose.spin, pose.yaw, 0);
  pelvis.position.set(0, 0.20 + pose.lift, pose.hipShift);
  pelvis.rotation.set(0, 0, 0);
  torso.rotation.set(-pose.spine, 0, 0);
  head.rotation.set(-pose.headPitch, pose.headYaw, 0);
  rig.torsoArt.scale.set(1 + (pose.breath || 0) * .4, 1, 1 + (pose.breath || 0));
  const releaseCarry=state==='fly'?Math.exp(-Math.max(0,context.flightT||0)/.10):0;
  rig.scapularOffsets=[0,1].map(i=>new THREE.Vector3(...(context.releasePose?.scapularOffsets?.[i]||[0,0,0])).multiplyScalar(releaseCarry).clampLength(0,SCAPULA_MAX));
  rig.shoulders.forEach((shoulder,i)=>shoulder.position.set((i?1:-1)*.25,.54+(pose.shoulderLift||0),0).add(rig.scapularOffsets[i]));
  for (let i = 0; i < 2; i++) {
    rig.hips[i].rotation.set(-pose.thighs[i], 0, 0);
    rig.knees[i].rotation.set(-pose.knees[i], 0, 0);
    rig.ankles[i].rotation.set(-pose.ankles[i], 0, 0);
  }
  hero.updateMatrixWorld(true);
  const worldGrips = suppliedGrips(hero, context);
  const physical = !!worldGrips || !!context.com || context.physicalCOM === true;
  let targets;
  const gripTargets = () => worldGrips || [-1, 1].map(side => hero.localToWorld(new THREE.Vector3(side * .34 * size, GRIP_Y, 0)));
  const updateTargets = () => pose.hands.map((hand, index) => body.localToWorld(new THREE.Vector3(...hand)).lerp(gripTargets()[index], pose.anchor));
  if (physical) {
    const desiredCOM = context.com
      ? new THREE.Vector3(context.com.x, context.com.y, context.com.z || 0)
      : hero.localToWorld(new THREE.Vector3(0, COM_Y, 0));
    // Internal posture moves the limbs around the simulated mass centre. Arm
    // constraints move a little mass too, so alternate the two constraints until
    // the measured anatomical COM and real bar contacts agree.
    for (let iteration = 0; iteration < 8; iteration++) {
      const correction=desiredCOM.clone().sub(getCOM(hero));
      if(iteration>0&&correction.length()<5e-8)break;
      translateBodyWorld(hero, correction);
      targets = updateTargets();
      solveArm(hero, 0, targets[0], pose.tuck + (pose.elbowBias || 0), !!worldGrips&&pose.anchor>.50);
      solveArm(hero, 1, targets[1], pose.tuck + (pose.elbowBias || 0), !!worldGrips&&pose.anchor>.50);
    }
    rig.comTarget = desiredCOM; rig.comError = getCOM(hero).distanceTo(desiredCOM);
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
    solveArm(hero, 0, targets[0], pose.tuck + (pose.elbowBias || 0));
    solveArm(hero, 1, targets[1], pose.tuck + (pose.elbowBias || 0));
    rig.comError = 0;
  }
  for (const hand of rig.handMeshes) hand.morphTargetInfluences[0] = Math.max(0, Math.min(1, pose.handGrip ?? pose.anchor));
  if (hero.userData.looseHair) hero.userData.looseHair.rotation.x = (state === 'fly' ? -.16 : 0) + Math.sin(t * 2.4) * .018;
  if (cape) cape.rotation.x = -0.1 + Math.sin(t * 5) * 0.045 + (state === 'fly' ? 0.35 : 0);
  if (braid) {
    braid.rotation.x = (state === 'fly' ? -0.65 : -0.15) + Math.sin(t * 4) * 0.10;
    braid.rotation.z = -pose.pitch * 0.3 + Math.sin(t * 2) * 0.035;
  }
  pose.scapularOffsets=rig.scapularOffsets.map(v=>v.toArray());
  pose.actualHands = hero.userData.hands.map(hand => body.worldToLocal(hand.getWorldPosition(new THREE.Vector3())).toArray());
  pose.bodyPitch = pose.pitch;
  hero.userData.lastMotion = pose;
  hero.userData.motionState = pose;
  hero.updateMatrixWorld(true);
  const handErrors=hero.userData.hands.map((hand,i)=>hand.getWorldPosition(new THREE.Vector3()).distanceTo(targets[i]));
  hero.userData.motionRig = {
    com: getCOM(hero).toArray(), comError: rig.comError, scapularOffsets: rig.scapularOffsets.map(v=>v.toArray()), scapularLimit:SCAPULA_MAX,
    handErrors, gripReachable:handErrors.every(error=>error<1e-5),
    kneeAngles: [...pose.knees], elbowAngles: rig.elbows.map(elbow => elbow.quaternion.angleTo(new THREE.Quaternion())),
  };
}
