// Test-only CPU metrology. These helpers mutate disposable test actors; they
// never change runtime geometry, physical link lengths, or source assets.
import * as THREE from '../../node_modules/three/build/three.module.js';
import { GRIP_Y } from '../../src/player-metadata.js';

const point = () => new THREE.Vector3();
const zeroMorphs = mesh => mesh?.morphTargetInfluences?.fill(0);

/** Put the actual actor in a deterministic, straight, open-hand T-pose. */
export function neutralizeAnatomicalPose(hero) {
  const rig = hero.userData.skeleton;
  if (!rig || !hero.userData.wardrobe) throw new Error('An assembled native actor is required');
  hero.position.set(0, 0, 0);
  hero.quaternion.identity();
  hero.scale.setScalar(1);
  rig.body.position.set(0, GRIP_Y * (1 - rig.size), 0);
  rig.pelvis.position.set(0, .20, 0);
  for (const part of [rig.body, rig.pelvis, rig.torso, rig.head]) part.quaternion.identity();
  rig.torsoArt.scale.setScalar(1);
  rig.pelvisArt.scale.setScalar(1);
  for (let side = 0; side < 2; side++) {
    const shoulder = rig.shoulders[side];
    // Remove pose translation, retaining the actor's actual shoulder width.
    const carriedX = rig.scapularOffsets?.[side]?.x || 0;
    shoulder.position.set(shoulder.position.x - carriedX, .54, 0);
    shoulder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(side ? 1 : -1, 0, 0));
    for (const part of [rig.elbows[side], rig.wrists[side], rig.hips[side], rig.knees[side], rig.ankles[side], rig.handMeshes[side]]) part.quaternion.identity();
    zeroMorphs(rig.handMeshes[side]);
    zeroMorphs(rig.handNails?.[side]);
  }
  rig.scapularOffsets = [point(), point()];
  zeroMorphs(hero.userData.face);
  for (const shoe of rig.shoeMeshes || []) zeroMorphs(shoe);
  hero.updateMatrixWorld(true);
  // Clear roll history: a neutral reference must not inherit a prior turn.
  for (const frame of hero.userData.wardrobe.armFrames) frame.roll = undefined;
  hero.userData.wardrobe.refresh({clavicleLift: [0, 0], shoulderRoll: [0, 0], forearmPronation: [0, 0]});
  hero.updateMatrixWorld(true);
  for (const mesh of hero.userData.wardrobe.parts) mesh.skeleton.update();
  return hero;
}

/** Exact morph/skinning samples in actor coordinates, bypassing render bounds. */
export function sampleExactVertices(mesh, hero) {
  if (!mesh?.isMesh || !mesh.geometry?.attributes.position) throw new Error('A position-bearing mesh is required');
  mesh.skeleton?.update();
  const transform = hero.matrixWorld.clone().invert().multiply(mesh.matrixWorld);
  return Array.from({length: mesh.geometry.attributes.position.count}, (_, vertex) => mesh.getVertexPosition(vertex, point()).applyMatrix4(transform));
}

function extrema(mesh, hero, axis) {
  const vertices = sampleExactVertices(mesh, hero);
  let low = 0, high = 0;
  for (let i = 1; i < vertices.length; i++) {
    if (vertices[i][axis] < vertices[low][axis]) low = i;
    if (vertices[i][axis] > vertices[high][axis]) high = i;
  }
  return {minimum: vertices[low][axis], maximum: vertices[high][axis],
    minimumVertex: low, maximumVertex: high,
    minimumPoint: vertices[low].toArray(), maximumPoint: vertices[high].toArray(), vertexCount: vertices.length};
}

/**
 * Crown and plantar skin are measured on explicit anatomy meshes, never on
 * clothing, hair, shoes, nails, or a conservative SkinnedMesh bounding box.
 * Legacy Claire has no plantar skin mesh; report that absence, not a shoe sole.
 */
export function measureNeutralAnatomy(hero, {neutralize = true} = {}) {
  if (neutralize) neutralizeAnatomicalPose(hero);
  const rig = hero.userData.skeleton;
  const chest = hero.userData.wardrobe.parts.find(mesh => mesh.name === 'Native chest');
  const crown = extrema(hero.userData.face, hero, 'y');
  const fingertips = rig.handMeshes.map(mesh => extrema(mesh, hero, 'x'));
  const armSpan = fingertips[1].maximum - fingertips[0].minimum;
  const toActor = hero.matrixWorld.clone().invert();
  const joint = part => part.getWorldPosition(point()).applyMatrix4(toActor);
  const shoulders = rig.shoulders.map(joint);
  const upperArms = [0, 1].map(side => shoulders[side].distanceTo(joint(rig.elbows[side])));
  const forearms = [0, 1].map(side => joint(rig.elbows[side]).distanceTo(joint(rig.wrists[side])));
  const source = hero.userData.wardrobe.authoredSource;
  const common = {character: hero.userData.char, coordinates: 'actor metres; neutral T-pose; open unrolled hands',
    armSpan, crown, fingertips, shoulderSpan: shoulders[0].distanceTo(shoulders[1]), upperArms, forearms,
    source: source ? {...source} : null, anatomyMesh: chest?.name || null};
  // Authored fullbody chest is a skin surface with actual feet. The legacy
  // chest ends above the legs; its bottom is not an anatomical plantar point.
  const skinIndex = chest?.geometry.attributes.skinIndex;
  const skinWeight = chest?.geometry.attributes.skinWeight;
  let ankleSkin = false;
  if (chest?.geometry.userData.authoredHuman && skinIndex && skinWeight) {
    for (let i = 0; i < skinIndex.array.length && !ankleSkin; i++) {
      ankleSkin = skinWeight.array[i] > 0 && [11, 14].includes(skinIndex.array[i]);
    }
  }
  if (!ankleSkin) return {...common, available: false, height: null, ratio: null, plantar: null,
    reason: 'No actual plantar skin surface exists in this actor; clothing and shoe geometry are excluded'};
  const plantar = extrema(chest, hero, 'y');
  const height = crown.maximum - plantar.minimum;
  if (!(height > 0 && armSpan > 0)) throw new Error('Neutral anatomy has a non-positive dimension');
  return {...common, available: true, height, ratio: armSpan / height, plantar};
}

export function isWithinAnatomicalRatio(measurement, {minimum = .96, maximum = 1.10} = {}) {
  return measurement.available === true && Number.isFinite(measurement.ratio)
    && measurement.ratio >= minimum && measurement.ratio <= maximum;
}

/** Exact full-render bounds are a diagnostic only, never anatomical stature. */
export function measureExactRenderBounds(hero) {
  hero.updateMatrixWorld(true);
  const bounds = new THREE.Box3();
  hero.traverseVisible(object => {
    if (object.isMesh) for (const vertex of sampleExactVertices(object, hero)) bounds.expandByPoint(vertex);
  });
  return {minimum: bounds.min.toArray(), maximum: bounds.max.toArray(), height: bounds.max.y - bounds.min.y};
}

/**
 * A controlled five-centimetre footwear witness on this exact actor/source.
 * This synthetic sole tests measurement independence; it does not claim to
 * reconstruct historical boots. Call remove() in a finally block.
 */
export function addFootwearWitness(hero, {soleDropMetres = .05} = {}) {
  if (!(Number.isFinite(soleDropMetres) && soleDropMetres > 0)) throw new RangeError('The sole extension must be positive metres');
  const anatomy = measureNeutralAnatomy(hero, {neutralize: false});
  if (!anatomy.available) throw new Error(anatomy.reason);
  const geometry = new THREE.BoxGeometry(.12 * hero.userData.skeleton.size, .004, .24 * hero.userData.skeleton.size);
  const material = new THREE.MeshBasicMaterial();
  const mesh = new THREE.Group();
  mesh.name = 'Test-only controlled footwear soles';
  mesh.userData.testOnlyFootwearWitness = true;
  const toActor = hero.matrixWorld.clone().invert();
  for (const ankle of hero.userData.skeleton.ankles) {
    const sole = new THREE.Mesh(geometry, material);
    const center = ankle.getWorldPosition(point()).applyMatrix4(toActor);
    sole.position.set(center.x, anatomy.plantar.minimum - soleDropMetres + .002, center.z + .05 * hero.userData.skeleton.size);
    mesh.add(sole);
  }
  hero.add(mesh);
  hero.updateMatrixWorld(true);
  return {mesh, soleDropMetres, sourceBlendSHA256: anatomy.source.blendSHA256,
    remove() {hero.remove(mesh); geometry.dispose(); material.dispose(); hero.updateMatrixWorld(true);}};
}
