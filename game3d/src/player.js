import * as THREE from 'three';
import {createFestivalEyebrowGeometry,applyFestivalWardrobeStyle} from './festival-character-style.js';
import {opticalDetailProfile,OPTICAL_IRIS_RADIUS,OPTICAL_PUPIL_RADIUS} from './optic-detail.js';
import {registerOpticalLOD} from './optic-lod.js';
export {prepareOpticalLOD,updateOpticalLOD,suspendOpticalLOD,disposeOpticalLOD,inspectOpticalLOD} from './optic-lod.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {poseHero} from './player-motion-rig.js';
export {poseHero,getCOM,getInertia,getInertiaAboutAxis} from './player-motion-rig.js';
import { createFaceGeometrySteps } from './face-geometry.js';
import { createHandGeometry, createHandNailsGeometry } from './anatomy-geometry.js';
import { createNativeHairGeometry, createEyebrowGeometry, createIrisGeometry, poseShortsGeometry, createShoeGeometry, addShoeFlexMorph } from './character-detail-geometry.js';
import { poseCharacterDetails } from './character-articulation.js';
import {poseLimbSurface,poseRaglanSleeve,poseWaistSurfaces} from './body-surfaces.js';
import {createNativeWardrobeSteps,updateNativeWardrobe,characterFootwear} from './native-wardrobe.js';
import {applyCharacterSculpt} from './character-sculpt.js';
import {isAuthoredHeadGeometry,isAuthoredCartoonHeadProfile,createAuthoredHairGeometry} from './original-head-geometry.js';
import { makeCharacterMaterial, makeFaceMaterial, makeBodySkinMaterial, makeEyeMaterial, makeNativeHairMaterial, characterSkinTone, characterBrowTone } from './character-surfaces.js';

// Both acrobats grip the same horizontal bar, even though Claire is taller.
// All body scaling happens about the hands, not about the feet.
import {GRIP_Y,COM_Y,SCAPULA_MAX,UPPER_ARM,FOREARM,characterScale} from './player-metadata.js';
export {GRIP_Y,COM_Y,SCAPULA_MAX,UPPER_ARM,FOREARM,CHARACTER_SCALES,characterScale,gripSpan} from './player-metadata.js';
export {prepareCharacterSurfaces} from './character-surfaces.js';
export {prepareCharacterGeometry} from './native-wardrobe-source.js';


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

function* assembleHero(char,{opticalDetail='high',headProfile}={}) {
  const optics=opticalDetailProfile(opticalDetail);
  const claire = char === 'claire';
  const g = new THREE.Group();
  const body = new THREE.Group();
  const pelvis = new THREE.Group(); pelvis.position.y = 0.20; body.add(pelvis);
  const torsoPivot = new THREE.Group(); torsoPivot.position.y = 0.22; pelvis.add(torsoPivot);
  const torsoArt = new THREE.Group(); torsoArt.position.y = -0.42; torsoPivot.add(torsoArt);
  const pelvisArt = new THREE.Group(); pelvisArt.position.y = -0.20; pelvis.add(pelvisArt);
  const headPivot = new THREE.Group(); headPivot.position.y = 0.70; torsoPivot.add(headPivot);
  const headArt = new THREE.Group(); headArt.position.y = -1.12; headPivot.add(headArt);
  const skin = makeBodySkinMaterial(char);
  const nailColor=new THREE.Color(characterSkinTone(char)).lerp(new THREE.Color('#f0d8c8'),.18);
  const nailMaterial=makeCharacterMaterial('skin',nailColor,{roughness:.66,specularIntensity:.32,normalScale:new THREE.Vector2(.08,.08)});
  const faceSkin = makeFaceMaterial(char);
  yield 'skin-materials';
  const darkSuit = makeCharacterMaterial('fabric', claire ? 0x392d38 : 0x1a242d);
  const panelSuit = makeCharacterMaterial('fabric', claire ? 0x7c4446 : 0x3b505c);
  const ivory = makeCharacterMaterial('fabric', 0x9eaca9);
  yield 'cloth-materials';
  const hairShade = makeCharacterMaterial('hair', characterBrowTone(char),{roughness:.84,specularIntensity:.14,envMapIntensity:.20,anisotropy:0,normalScale:new THREE.Vector2(.10,.10)});
  yield 'hair-material';
  const boot = makeCharacterMaterial('leather', claire ? 0x42383a : 0x293036);

  yield 'footwear-material';
  const mesh = (parent, geometry, material, x, y, z) => {
    const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z);
    m.castShadow = true; parent.add(m); return m;
  };
  const curve = (parent, points, material, radius = 0.01, segments = 12) => {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    return mesh(parent, new THREE.TubeGeometry(path, segments, radius, 6, false), material, 0, 0, 0);
  };
  // The declared face source owns its silhouette, eye apertures and landmarks.
  // Authored-final originals and the explicit native reference use one assembly.
  const HEAD_Y = 1.23, HEAD_SCALE = 0.62;
  const faceGeometry = yield* createFaceGeometrySteps({ female: claire,headProfile });
  const landmarks = faceGeometry.userData.landmarks;
  const eyeScale = faceGeometry.userData.renderOptics?.eyeScale ?? 1;
  const authoredHead=isAuthoredHeadGeometry(faceGeometry);
  const faceLip=authoredHead?makeFaceMaterial(char):null;
  if(faceLip){faceLip.color.multiply(new THREE.Color().setRGB(.62,.28,.25));faceLip.name=`Original cartoon rose lip ${char}`;faceLip.userData.surfaceKind='face-lip';}
  const face = mesh(headArt, faceGeometry, authoredHead?[faceSkin,faceLip]:faceSkin, 0, HEAD_Y, 0); face.scale.setScalar(HEAD_SCALE);g.userData.face=face;
  yield 'head';
  const eyeWhite = makeEyeMaterial('sclera',char);
  const iris = makeEyeMaterial('iris',char);
  const cornea = makeEyeMaterial('cornea',char);
  yield 'eye-materials';
  const eyes=[];
  for (const [index, side] of [-1, 1].entries()) {
    const eye = landmarks[index === 0 ? 'leftEyeCenter' : 'rightEyeCenter'];
    const x = eye[0] * HEAD_SCALE, y = HEAD_Y + eye[1] * HEAD_SCALE, z = eye[2] * HEAD_SCALE;
    // Full eyeballs sit behind the native eyelid aperture; the real head mesh
    // occludes them naturally. No procedural lid tubes or duplicate ears.
    const eyeGroup=new THREE.Group();eyeGroup.position.set(x,y,z);eyeGroup.scale.setScalar(HEAD_SCALE*eyeScale);headArt.add(eyeGroup);
    const eyeball=mesh(eyeGroup,new THREE.SphereGeometry(.025,optics.scleraSegments,optics.scleraRows),eyeWhite,0,0,0);eyeball.castShadow=false;
    const gaze=new THREE.Group();eyeGroup.add(gaze);
    const irisMesh=mesh(gaze,createIrisGeometry(OPTICAL_IRIS_RADIUS,.025,{rows:optics.irisRows,segments:optics.irisSegments}),iris,0,0,0);irisMesh.castShadow=false;
    const pupil=mesh(gaze,new THREE.CircleGeometry(OPTICAL_PUPIL_RADIUS,optics.pupilSegments),makeEyeMaterial('pupil',char),0,0,.02525);pupil.castShadow=false;
    const cornealGeometry=new THREE.SphereGeometry(.0254,optics.corneaSegments,optics.corneaRows,0,Math.PI*2,0,.62);cornealGeometry.rotateX(Math.PI/2);
    const corneal=mesh(gaze,cornealGeometry,cornea,0,0,0);corneal.castShadow=false;corneal.renderOrder=2;
    eyes.push(gaze);
    const brow = landmarks[index === 0 ? 'leftBrow' : 'rightBrow'];
    const eyebrow=mesh(headArt,(authoredHead?createFestivalEyebrowGeometry:createEyebrowGeometry)(brow,side,claire,faceGeometry),hairShade,0,HEAD_Y,0);eyebrow.scale.setScalar(HEAD_SCALE);
    yield side<0?'eye-left':'eye-right';
  }
  g.userData.eyes=eyes;registerOpticalLOD(g,opticalDetail);
  const portraitTarget = new THREE.Object3D(); portraitTarget.position.set(0, HEAD_Y - .035, .045); headArt.add(portraitTarget); g.userData.portraitTarget = portraitTarget;
  // The original source supplies the rounded face and grouped rose mouth mesh.
  // Skin and lip groups retain the same bounded RGB8 face pigment.
  // Declared original geometry uses opaque authored volume locks in head space.
  // The explicit legacy path still consumes its fitted CC0 cards and sculpt.
  const hairGeometry=authoredHead?createAuthoredHairGeometry(char):applyCharacterSculpt(createNativeHairGeometry(char),char,'hair');
  const nativeHair=mesh(headArt,hairGeometry,makeNativeHairMaterial(char),0,HEAD_Y,0);
  nativeHair.scale.setScalar(HEAD_SCALE);g.userData.nativeHair=nativeHair;
  if(authoredHead)g.userData.activeOriginalHead={face:faceGeometry.userData.authoredHead,hair:hairGeometry.userData.authoredHead};
  yield 'hair';

  // The exact two-bone skeleton drives continuous skin/cloth surfaces.
  const arms = [], elbows = [], hands = [], wrists = [], handMeshes = [], handNails=[];
  const limbSurfaces=[],raglanSleeves=[],shorts=[],waistSurfaces=[],shirtSurface=null;
  const footwear=characterFootwear(char);g.userData.footwear=footwear;
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group(); shoulder.position.set(side * 0.25, 0.54, 0);
    const elbow = new THREE.Group(); elbow.position.y = UPPER_ARM; shoulder.add(elbow);
    // The authored acrobats expose the actual carpal/forearm transition.
    // Legacy rigid cuffs were sized for a forearm that covered the palm.
    if(footwear!=='barefoot'){
      mesh(elbow, new THREE.CylinderGeometry(.0355,.039,.050,28), darkSuit, 0, FOREARM - .055, 0);
      mesh(elbow,new THREE.CylinderGeometry(.037,.038,.018,28),ivory,0,FOREARM-.036,0);
      const tab=mesh(elbow,new THREE.BoxGeometry(.024,.018,.005),boot,side*.023,FOREARM-.052,.026);tab.rotation.y=side*.55;
    }
    const wrist = new THREE.Group(); wrist.position.y = FOREARM; elbow.add(wrist);
    const hand = mesh(wrist, applyCharacterSculpt(createHandGeometry(side),char,side<0?'handNegative':'handPositive'), skin, 0, 0, 0);
    const nails=mesh(hand,createHandNailsGeometry(side),nailMaterial,0,0,0);nails.castShadow=false;handNails.push(nails);
    handMeshes.push(hand);
    mergeDetails(elbow);
    torsoPivot.add(shoulder); arms.push(shoulder); elbows.push(elbow); hands.push(wrist); wrists.push(wrist);
    yield side<0?'arm-left':'arm-right';
  }

  const legs = [], knees = [], ankles = [],shoeMeshes=[];
  for (const side of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(side * 0.108, -0.03, 0);
    const knee = new THREE.Group(); knee.position.y = -0.46; hip.add(knee);
    const ankle = new THREE.Group(); ankle.position.y = -0.42; knee.add(ankle);
    if(footwear!=='barefoot'){
    mesh(ankle,new THREE.CylinderGeometry(.038,.049,.115,32),boot,0,-.033,0);
    mesh(ankle,createShoeGeometry(),boot,0,0,0);
    mesh(ankle,createShoeGeometry(true),darkSuit,0,0,0);
    for(let lace=0;lace<4;lace++) {
      const z=.016+lace*.020,y=-.068-lace*.005;
      curve(ankle,[[-.022,y,z-.005],[0,y+.001,z],[.022,y,z+.008]],ivory,.0015,8);
      curve(ankle,[[.022,y,z-.005],[0,y+.001,z],[-.022,y,z+.008]],ivory,.0015,8);
    }
    curve(ankle,[[-.044,-.123,-.029],[-.050,-.124,.040],[-.043,-.130,.119],[0,-.133,.155],[.043,-.130,.119],[.050,-.124,.040]],panelSuit,.0016,28);
    mesh(ankle,new THREE.BoxGeometry(.016,.038,.006),panelSuit,0,-.016,-.042);
    mergeDetails(ankle);
    for(const part of ankle.children)if(part.isMesh){addShoeFlexMorph(part.geometry);part.updateMorphTargets();shoeMeshes.push(part);}
    }
    pelvis.add(hip); legs.push(hip); knees.push(knee); ankles.push(ankle);
    yield side<0?'foot-left':'foot-right';
  }

  mergeDetails(headArt,new Set([face,nativeHair]));
  const size = characterScale(char);
  body.scale.setScalar(size); body.position.y = GRIP_Y * (1 - size); g.add(body);
  const skeleton = { body, pelvis,pelvisArt, torso: torsoPivot, torsoArt, head: headPivot, shoulders: arms, elbows, wrists, handMeshes,handNails,
    hips: legs, knees, ankles, shorts,shoeMeshes,limbSurfaces,raglanSleeves,waistSurfaces,shirtSurface, size, upperArm: UPPER_ARM, forearm: FOREARM };
  Object.assign(g.userData, { legs, arms, hands, char, skeleton, gripSpan: .34 * size,
    portraitFocus: [0, 1.16, .02], portraitHead: [0, HEAD_Y, .02], portraitScale: 1 });
  body.name='Body';pelvis.name='Hips';torsoPivot.name='Chest';headPivot.name='Head';
  for(let i=0;i<2;i++){
    const side=i?'Right':'Left';
    arms[i].name=`${side}UpperArm`;elbows[i].name=`${side}ForeArm`;wrists[i].name=`${side}Hand`;
    legs[i].name=`${side}Thigh`;knees[i].name=`${side}Shin`;ankles[i].name=`${side}Foot`;
  }
  yield 'rig';
  g.userData.wardrobe=yield* createNativeWardrobeSteps(g);
  if(authoredHead&&g.userData.wardrobe.authoredSource)applyFestivalWardrobeStyle(g.userData.wardrobe,char);
  g.userData.poseLimbAppearance=poseLegacyLimbAppearance;
  g.userData.poseAppearance=poseLegacyAppearance;
  poseHero(g, 0, 'idle', 0);
  yield 'pose';
  return g;
}

// Both entry points consume the exact same assembly. The async path yields
// real completed work between small model/material chunks, never just wraps
// the full constructor in a promise or one idle callback.
// headProfile is an explicit CPU authoring/reference option. Actual game callers
// use the declared active head; the menu exposes no profile override.
const HERO_STAGE_COUNTS=Object.freeze({authored:20,legacy:31});
export function createHero(char,{opticalDetail='high',headProfile}={}){
  const steps=assembleHero(char,{opticalDetail,headProfile});let step;
  do{step=steps.next();}while(!step.done);
  return step.value;
}
const yieldToEventLoop=()=>new Promise(resolve=>setTimeout(resolve,0));
export async function createHeroAsync(char,{yieldControl=yieldToEventLoop,onProgress=()=>{},opticalDetail='high',headProfile}={}){
  const steps=assembleHero(char,{opticalDetail,headProfile});let completed=0;
  const total=isAuthoredCartoonHeadProfile(headProfile)?HERO_STAGE_COUNTS.authored:HERO_STAGE_COUNTS.legacy;
  onProgress({stage:'prepare',completed,total,progress:0});
  await yieldControl();
  for(;;){
    const step=steps.next();
    if(step.done)return step.value;
    completed++;
    onProgress({stage:step.value,completed,total,progress:completed/total});
    await yieldControl();
  }
}


// Historical source/authoring presentation only. The active pixel player imports
// the art-independent movement module without this detailed mesh dependency graph.
function poseLegacyLimbAppearance(hero,i){
  const rig=hero.userData.skeleton;
  if(rig.shorts[i])poseShortsGeometry(rig.shorts[i].geometry,rig.hips[i].quaternion);
}
function poseLegacyAppearance(hero,t,state,pose,context,gripTargets){
  const {skeleton:rig,cape,braid}=hero.userData;
  for(const surface of rig.limbSurfaces)poseLimbSurface(surface.mesh.geometry,surface.joint.quaternion);
  for(const sleeve of rig.raglanSleeves)poseRaglanSleeve(sleeve.mesh.geometry,sleeve.shoulder,rig.torsoArt);
  poseWaistSurfaces(rig.waistSurfaces,rig.torsoArt,rig.pelvisArt);
  poseCharacterDetails(hero,t,state,pose,context,gripTargets);
  if(hero.userData.wardrobe)updateNativeWardrobe(hero.userData.wardrobe,pose);
  if (hero.userData.looseHair) hero.userData.looseHair.rotation.x = (state === 'fly' ? -.16 : 0) + Math.sin(t * 2.4) * .018;
  if (cape) cape.rotation.x = -0.1 + Math.sin(t * 5) * 0.045 + (state === 'fly' ? 0.35 : 0);
  if (braid) {
    braid.rotation.x = (state === 'fly' ? -0.65 : -0.15) + Math.sin(t * 4) * 0.10;
    braid.rotation.z = -pose.pitch * 0.3 + Math.sin(t * 2) * 0.035;
  }
}
