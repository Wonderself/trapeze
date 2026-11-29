import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createSupportOcclusion} from '../src/support-occlusion.js';

function fixture(z) {
  const camera = new THREE.PerspectiveCamera(); camera.position.set(0, .3, 10);
  camera.lookAt(0, .3, 0); camera.updateMatrixWorld();
  const actor = new THREE.Group(), head = new THREE.Group(), torso = new THREE.Group(), pelvis = new THREE.Group();
  head.position.y = .6; torso.position.y = .2;
  actor.add(head, torso, pelvis);
  actor.userData.skeleton = {head, torso, pelvis, shoulders: [], elbows: [], knees: [], ankles: []};
  actor.userData.motionRig = {com: [0, .3, 0]};
  const support = new THREE.Mesh(new THREE.BoxGeometry(1, 1.8, .1), new THREE.MeshStandardMaterial());
  support.position.set(0, .3, z); support.updateMatrixWorld();
  const controller = createSupportOcclusion(camera, [{mesh: support, label: 'gantry'}]);
  return {camera, actor, support, controller};
}

test('only a real foreground support fades, while physical transforms stay exact', () => {
  const {actor, support, controller} = fixture(3);
  const before = [actor.position.clone(), actor.quaternion.clone(), support.position.clone(), support.quaternion.clone()];
  for (let i = 0; i < 20; i++) controller.update(actor, 1 / 60);
  assert.deepEqual(controller.inspect().blocked, ['gantry']);
  assert(support.material.opacity >= .14 && support.material.opacity < .15);
  assert.equal(support.material.depthWrite, false);
  assert(actor.position.equals(before[0]) && actor.quaternion.equals(before[1]));
  assert(support.position.equals(before[2]) && support.quaternion.equals(before[3]));
});

test('a support behind the body never fades; exiting an occlusion restores it smoothly', () => {
  const {actor, support, controller} = fixture(-3);
  for (let i = 0; i < 20; i++) controller.update(actor, 1 / 60);
  assert.equal(support.material.opacity, 1); assert.deepEqual(controller.inspect().blocked, []);
  support.position.z = 3;
  for (let i = 0; i < 20; i++) controller.update(actor, 1 / 60);
  const faded = support.material.opacity;
  support.position.x = 3; controller.update(actor, 1 / 60);
  assert(support.material.opacity > faded && support.material.opacity < 1);
  for (let i = 0; i < 90; i++) controller.update(actor, 1 / 60);
  assert.equal(support.material.opacity, 1); assert.equal(support.material.depthWrite, true);
});

test('a paused update cannot advance a fade; menus restore supports immediately', () => {
  const {actor, support, controller} = fixture(3);
  controller.update(actor, 1 / 60); const alpha = support.material.opacity;
  controller.update(actor, 0); assert.equal(support.material.opacity, alpha);
  controller.update(actor, 0, {enabled: false});
  assert.equal(support.material.opacity, 1); assert.deepEqual(controller.inspect().blocked, []);
});

test('a departed grip can clear the silhouette, but becoming the receiver restores its material immediately', () => {
  const {camera, actor, support} = fixture(3);
  let departed = false;
  const controller = createSupportOcclusion(camera, [{mesh: support, label: 'old grip', eligible: () => departed}]);
  controller.update(actor, 1 / 60); assert.equal(support.material.opacity, 1);
  departed = true;
  for (let i = 0; i < 20; i++) controller.update(actor, 1 / 60);
  assert(support.material.opacity < .15);
  const receiving = new THREE.MeshStandardMaterial({color: '#e0b891'});
  support.material = receiving; departed = false;
  controller.update(actor, 0);
  assert.equal(support.material.opacity, 1);
  assert(support.material.color.equals(receiving.color));
  assert.equal(receiving.opacity, 1, 'shared game material must never be faded');
});
