// These checks exercise actual Three.js bones and palm world transforms, not
// source-text patterns. Install game3d dependencies before invoking this suite.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import { createHero, poseHero, GRIP_Y } from '../src/player.js';

const worldPoint = object => object.getWorldPosition(new THREE.Vector3());
const transforms = [
  { yaw: 0, position: [0, 0, 0] },
  { yaw: Math.PI / 2, position: [6, 2, -3] },
  { yaw: Math.PI / 2, position: [-20, -5, 4] },
];

for (const char of ['marc', 'claire']) {
  test(`${char}: both palms remain on the bar in 810 loaded and absorbing poses`, () => {
    const hero = createHero(char), rig = hero.userData.skeleton;
    let poses = 0, worst = 0;
    for (const transform of transforms) {
      hero.rotation.y = transform.yaw; hero.position.set(...transform.position);
      for (const theta of [-1, -0.5, 0, 0.5, 1]) {
        for (const anticipation of [0, 0.5, 1]) {
          for (const catchAge of [Infinity, 0, 0.08, 0.18, 0.30, 0.49]) {
            for (const residualRoll of [-0.4, 0, 0.4]) {
              poseHero(hero, 2, 'swing', 0, {
                phase: catchAge === Infinity ? 'swing' : 'catch', theta, omega: 1.5,
                holding: true, anticipation, catchAge,
                incomingVelocity: { x: 7, y: -5 },
                catchOffset: { x: 0.12, y: 0.08 }, catchTrickAngle: residualRoll,
              });
              hero.updateMatrixWorld(true);
              for (let side = 0; side < 2; side++) {
                const barGrip = hero.localToWorld(new THREE.Vector3((side ? 1 : -1) * 0.34 * rig.size, GRIP_Y, 0));
                const palm = worldPoint(hero.userData.hands[side]);
                worst = Math.max(worst, palm.distanceTo(barGrip));
              }
              for (const joint of [...rig.shoulders, ...rig.elbows, ...rig.hips, ...rig.knees, ...rig.ankles, rig.head]) {
                const position = worldPoint(joint);
                assert(position.toArray().every(Number.isFinite), 'all anatomical joints stay finite');
                assert(Math.abs(joint.quaternion.length() - 1) < 1e-8, 'joint orientation stays normalized');
              }
              poses++;
            }
          }
        }
      }
    }
    assert.equal(poses, 810);
    assert(worst < 1e-6, `palm/bar gap ${worst} must stay below one micrometre`);
  });

  test(`${char}: reaching the bar flows into the catch without a torso snap`, () => {
    const hero = createHero(char), rig = hero.userData.skeleton;
    hero.rotation.y = Math.PI / 2; hero.position.set(4, 1.5, 2);
    poseHero(hero, 1, 'fly', 0, {
      phase: 'reach', flightT: 1, duration: 1, velocity: { x: 6, y: -5 }, trick: false,
    });
    const pelvisBefore = worldPoint(rig.pelvis), headBefore = worldPoint(rig.head);
    poseHero(hero, 1, 'swing', 0, {
      phase: 'catch', catchAge: 0, incomingPitch: hero.userData.motionState.pitch,
      incomingVelocity: { x: 6, y: -5 }, catchOffset: { x: 0, y: 0 }, theta: 0.2,
    });
    assert(worldPoint(rig.pelvis).distanceTo(pelvisBefore) < 0.035, 'hips continue through contact');
    assert(worldPoint(rig.head).distanceTo(headBefore) < 0.04, 'head does not snap upright at contact');
    assert(hero.userData.motionRig.handErrors.every(error => error < 1e-6));
  });

  test(`${char}: ordinary air movement ignores legacy spin and remains articulated`, () => {
    const hero = createHero(char), rig = hero.userData.skeleton;
    hero.rotation.y = Math.PI / 2;
    for (let frame = 0; frame <= 60; frame++) {
      const flightT = frame / 60;
      poseHero(hero, flightT, 'fly', flightT * 8, {
        phase: flightT < 0.5 ? 'rise' : 'reach', duration: 1, flightT,
        velocity: { x: 6, y: 5 - 10 * flightT }, trick: false, trickAngle: flightT * 8,
      });
      assert(Math.abs(rig.body.rotation.x) < 0.98, 'an ordinary jump must not somersault');
      assert.equal(hero.rotation.z, 0, 'animation must leave the stable physics root alone');
      assert(rig.elbows.every(elbow => Number.isFinite(elbow.quaternion.w)));
    }
  });
}
