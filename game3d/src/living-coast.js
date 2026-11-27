import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// A small, spatially coherent flock, not an emitter. The birds cross the bay
// on fixed routes, alternate flapping and gliding, and never enter the rig.
export function createCoastalFlock(parent, firstX, lastX) {
  const group = new THREE.Group(); group.name = 'coastalSeabirds'; parent.add(group);
  const body = new THREE.CapsuleGeometry(.095, .34, 3, 7); body.rotateX(Math.PI / 2);
  const head = new THREE.SphereGeometry(.082, 7, 5); head.translate(0, .065, .25);
  const tail = new THREE.ConeGeometry(.10, .24, 3); tail.rotateX(-Math.PI / 2); tail.translate(0, 0, -.34);
  const bodyGeo = mergeGeometries([body, head, tail].map(g => g.index ? g.toNonIndexed() : g), false);
  body.dispose(); head.dispose(); tail.dispose();
  const wingPositions = [], wingColours = [], wingIndices = [];
  for (let i = 0; i <= 7; i++) {
    const f = i / 7, x = .07 + f * .95, bend = Math.sin(f * Math.PI) * .11;
    const chord = .32 * (1 - f * .66), sweep = -.15 * f * f;
    wingPositions.push(x, bend, sweep + chord * .4, x, bend, sweep - chord * .6);
    const c = new THREE.Color(i > 5 ? '#34454b' : '#e5e7dd');
    wingColours.push(c.r,c.g,c.b,c.r,c.g,c.b);
    if (i) { const k = i * 2; wingIndices.push(k - 2, k, k - 1, k - 1, k, k + 1); }
  }
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute(wingPositions, 3));
  wingGeo.setAttribute('color', new THREE.Float32BufferAttribute(wingColours, 3));
  wingGeo.setIndex(wingIndices); wingGeo.computeVertexNormals();
  const count = 12;
  const bodies = new THREE.InstancedMesh(bodyGeo, new THREE.MeshStandardMaterial({ color: '#e5e7dd', roughness: .8 }), count);
  const wings = new THREE.InstancedMesh(wingGeo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .8 }), count * 2);
  bodies.frustumCulled = wings.frustumCulled = false;
  group.add(bodies, wings);
  const dummy = new THREE.Object3D(), base = new THREE.Quaternion(), flapQ = new THREE.Quaternion();
  const zAxis = new THREE.Vector3(0,0,1), euler = new THREE.Euler();
  const positions = Array.from({ length: count }, () => new THREE.Vector3());
  const span = lastX - firstX + 160;
  function update(t) {
    for (let i = 0; i < count; i++) {
      const flock = Math.floor(i / 6), rank = i % 6;
      const leader = firstX + ((t * 2.8 + 50 + flock * span * .52) % span) - 40;
      const x = leader - Math.floor((rank + 1) / 2) * 2.2;
      const z = -27 - flock * 21 + Math.sin(t * .13 + flock * 2) * 4 + (rank % 2 ? 1 : -1) * Math.ceil(rank / 2) * 1.65;
      const y = 8.5 + flock * 4.5 + Math.sin(t * .32 + rank * .8) * .45;
      positions[i].set(x, y, z);
      const heading = Math.PI / 2 + Math.cos(t * .13 + flock * 2) * .035;
      const bank = Math.sin(t * .2 + rank) * .075;
      dummy.position.copy(positions[i]); dummy.rotation.set(.03, heading, bank); dummy.scale.setScalar(1); dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);
      base.setFromEuler(euler.set(.03, heading, bank));
      const gliding = Math.sin(t * .38 + rank * .7) > .38;
      const flap = gliding ? .035 + Math.sin(t * 2 + rank) * .04 : Math.sin(t * 5.4 + rank * .55) * .46;
      for (let side = 0; side < 2; side++) {
        const sign = side ? 1 : -1;
        flapQ.setFromAxisAngle(zAxis, sign * flap);
        dummy.position.copy(positions[i]); dummy.quaternion.copy(base).multiply(flapQ); dummy.scale.set(sign, 1, 1); dummy.updateMatrix();
        wings.setMatrixAt(i * 2 + side, dummy.matrix);
      }
    }
    bodies.instanceMatrix.needsUpdate = wings.instanceMatrix.needsUpdate = true;
  }
  update(0);
  return { group, update, positions: () => positions.map(p => p.toArray().map(n => +n.toFixed(3))) };
}

// Smooth closed shipping lane. Arc-length parametrisation keeps both launches
// travelling at a constant harbour speed through the bends as well as straights.
export function createLagoonTraffic(firstX, lastX, seaY) {
  const route = new THREE.CatmullRomCurve3([
    new THREE.Vector3(firstX - 40, seaY, -23),
    new THREE.Vector3(firstX + 10, seaY, -25),
    new THREE.Vector3(lastX - 35, seaY, -24),
    new THREE.Vector3(lastX + 15, seaY, -19),
    new THREE.Vector3(lastX - 20, seaY, -12),
    new THREE.Vector3(firstX + 30, seaY, -11),
    new THREE.Vector3(firstX - 35, seaY, -14),
  ], true, 'catmullrom', .16);
  route.arcLengthDivisions = 600;
  const point = new THREE.Vector3(), tangent = new THREE.Vector3();
  const period = route.getLength() / 2.8;
  return {
    sample(t, phase, group) {
      const u = ((t / period + phase) % 1 + 1) % 1;
      route.getPointAt(u, point); route.getTangentAt(u, tangent);
      group.position.copy(point);
      // The model's pointed bow faces its local -Z axis.
      group.rotation.y = Math.atan2(-tangent.x, -tangent.z);
      group.rotation.z = Math.sin(t * .52 + phase * 10) * .009;
      group.position.y += .035 + Math.sin(t * .85 + phase * 8) * .045;
      return { x: point.x, z: point.z, dx: tangent.x, dz: tangent.z };
    },
  };
}
