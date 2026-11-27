import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Both acrobats grip the same horizontal bar, even though Claire is taller.
// All body scaling happens about the hands, not about the feet.
export const GRIP_Y = 1.92;

const sphere = new THREE.SphereGeometry(1, 12, 10);
const capsule = new THREE.CapsuleGeometry(1, 1, 4, 10);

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
  const skin = new THREE.MeshStandardMaterial({ color: 0xf5c8a0, roughness: 0.73 });
  const suit = new THREE.MeshStandardMaterial({ color: claire ? 0xe34f8c : 0x286ba9, roughness: 0.54 });
  const darkSuit = new THREE.MeshStandardMaterial({ color: claire ? 0x9b2a5a : 0x17456f, roughness: 0.62 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf4d38a, metalness: 0.4, roughness: 0.37 });
  const ivory = new THREE.MeshStandardMaterial({ color: 0xfff3d7, roughness: 0.65 });
  const hair = new THREE.MeshStandardMaterial({ color: claire ? 0xf3d57d : 0xe8ba51, roughness: 0.61 });
  const hairShade = new THREE.MeshStandardMaterial({ color: claire ? 0xd6ad52 : 0xbe8b35, roughness: 0.68 });
  const ink = new THREE.MeshStandardMaterial({ color: 0x192a40, roughness: 0.7 });
  const rose = new THREE.MeshStandardMaterial({ color: 0xde927c, roughness: 0.8 });
  const boot = new THREE.MeshStandardMaterial({ color: claire ? 0xb33265 : 0x1b344e, roughness: 0.5 });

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

  // Tailored leotard: shoulders, tapering waist, belt, piping and a real star.
  const torso = mesh(body, new THREE.CylinderGeometry(0.31, 0.23, 0.72, 12), suit, 0, 0.62, 0);
  torso.scale.z = 0.72;
  ellipsoid(body, suit, 0, 0.94, 0, 0.31, 0.17, 0.23);
  ellipsoid(body, darkSuit, 0, 0.22, 0, 0.24, 0.17, 0.19);
  ellipsoid(body, skin, 0, 1.05, 0, 0.105, 0.16, 0.1);
  const belt = trim(body, 0.235, 0.28, gold, 0.035); belt.scale.z = 0.76;
  const collar = trim(body, 0.135, 1.015, ivory, 0.024); collar.scale.z = 0.78;
  const badge = mesh(body, starGeo, gold, 0, 0.72, 0.232); badge.scale.setScalar(0.145);
  for (const side of [-1, 1]) {
    const seam = mesh(body, new THREE.CylinderGeometry(0.012, 0.012, 0.48, 5), gold, side * 0.16, 0.59, 0.174);
    seam.rotation.z = side * -0.12;
  }

  if (claire) {
    // Faceted pleats give the tutu a fabric edge rather than a solid cone.
    const skirtGeo = new THREE.CylinderGeometry(0.23, 0.49, 0.28, 20, 1, true);
    const p = skirtGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) < 0) {
        const angle = Math.atan2(p.getZ(i), p.getX(i));
        const pleat = 1 + 0.045 * Math.cos(angle * 10);
        p.setX(i, p.getX(i) * pleat); p.setZ(i, p.getZ(i) * pleat);
      }
    }
    skirtGeo.computeVertexNormals();
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0xffd9df, roughness: 0.7, side: THREE.DoubleSide });
    mesh(body, skirtGeo, skirtMat, 0, 0.20, 0);
    const hem = trim(body, 0.487, 0.065, suit, 0.018); hem.scale.z = 1;
  } else {
    // A small folded fabric cape. Its pivot sits on the shoulders and reacts to
    // flight, instead of intersecting the neck like a half-cone.
    const cape = new THREE.Group(); cape.position.set(0, 0.98, -0.20);
    const capeGeo = new THREE.BufferGeometry();
    capeGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      -0.24, 0, 0, -0.43, -0.91, -0.24, 0, -0.84, -0.35,
      -0.24, 0, 0, 0, -0.84, -0.35, 0, 0, -0.07,
      0, 0, -0.07, 0, -0.84, -0.35, 0.43, -0.91, -0.24,
      0, 0, -0.07, 0.43, -0.91, -0.24, 0.24, 0, 0,
    ], 3));
    capeGeo.computeVertexNormals();
    mesh(cape, capeGeo, new THREE.MeshStandardMaterial({ color: 0xbe3343, roughness: 0.77, side: THREE.DoubleSide }), 0, 0, 0);
    body.add(cape); g.userData.cape = cape;
  }

  // A softly faceted face, warm nose/cheeks, brows and alert eyes. Eyes stay in
  // front of the hairline, so the characters read at a small gameplay size.
  ellipsoid(body, skin, 0, 1.33, 0, 0.315, 0.365, 0.285);
  for (const side of [-1, 1]) {
    ellipsoid(body, skin, side * 0.31, 1.33, -0.015, 0.065, 0.095, 0.065);
    ellipsoid(body, ivory, side * 0.113, 1.365, 0.262, 0.072, 0.083, 0.034);
    ellipsoid(body, ink, side * 0.113, 1.36, 0.295, 0.042, 0.054, 0.020);
    ellipsoid(body, ivory, side * 0.113 - 0.012, 1.382, 0.313, 0.014, 0.017, 0.007);
    ellipsoid(body, hairShade, side * 0.118, 1.47, 0.251, 0.078, 0.018, 0.025);
    ellipsoid(body, rose, side * 0.205, 1.265, 0.223, 0.054, 0.034, 0.011);
  }
  ellipsoid(body, skin, 0, 1.29, 0.296, 0.046, 0.053, 0.062);
  const smile = mesh(body, new THREE.TorusGeometry(0.075, 0.012, 5, 12, Math.PI), ink, 0, 1.245, 0.266);
  smile.rotation.z = Math.PI;

  const hairCap = mesh(body, new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, 1.30), hair, 0, 1.34, -0.005);
  hairCap.scale.set(0.337, 0.386, 0.31);
  const fringe = ellipsoid(body, hair, -0.095, 1.59, 0.19, 0.195, 0.095, 0.135);
  fringe.rotation.z = -0.23;
  ellipsoid(body, hair, 0.15, 1.57, 0.17, 0.14, 0.08, 0.14);
  if (claire) {
    ellipsoid(body, hairShade, 0, 1.10, -0.23, 0.27, 0.43, 0.13);
    for (const side of [-1, 1]) {
      const lock = ellipsoid(body, hair, side * 0.285, 1.16, -0.025, 0.105, 0.36, 0.12);
      lock.rotation.z = side * -0.10;
      ellipsoid(body, hair, side * 0.29, 0.90, 0.015, 0.11, 0.135, 0.12);
    }
    const pin = mesh(body, starGeo, gold, -0.255, 1.56, 0.20); pin.scale.setScalar(0.095); pin.rotation.y = -0.32;
  } else {
    for (const side of [-1, 1]) ellipsoid(body, hair, side * 0.285, 1.25, -0.03, 0.075, 0.22, 0.11);
    const braid = new THREE.Group(); braid.position.set(0, 1.45, -0.27);
    for (let i = 0; i < 6; i++) {
      const size = 0.11 - i * 0.009;
      ellipsoid(braid, i % 2 ? hairShade : hair, (i % 2 ? -1 : 1) * 0.028, -0.13 - i * 0.15, -0.025 * i, size, 0.11, size * 0.85);
    }
    const tie = mesh(braid, new THREE.TorusGeometry(0.057, 0.021, 5, 10), suit, 0, -0.91, -0.125);
    tie.rotation.x = Math.PI / 2;
    mergeDetails(braid); body.add(braid); g.userData.braid = braid;
  }

  const arms = [], hands = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.28, 0.98, 0);
    // Two slender sections and an elbow, with the hand exactly at y=1.92.
    const upper = mesh(pivot, capsule, skin, side * 0.015, 0.22, 0);
    upper.scale.set(0.09, 0.145, 0.09); upper.rotation.z = side * -0.065;
    ellipsoid(pivot, skin, side * 0.03, 0.46, 0, 0.09, 0.09, 0.09);
    const forearm = mesh(pivot, capsule, skin, side * 0.046, 0.67, 0);
    forearm.scale.set(0.075, 0.145, 0.075); forearm.rotation.z = side * -0.06;
    const cuff = mesh(pivot, new THREE.CylinderGeometry(0.085, 0.085, 0.095, 10), gold, side * 0.06, 0.83, 0);
    const hand = ellipsoid(pivot, skin, side * 0.06, GRIP_Y - 0.98, 0, 0.11, 0.105, 0.09);
    // Hands remain individual so the rig harness can measure their world pose.
    mergeDetails(pivot, new Set([hand]));
    body.add(pivot); arms.push(pivot); hands.push(hand);
  }

  const legs = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.14, 0.18, 0);
    const thigh = mesh(pivot, capsule, suit, 0, -0.23, 0);
    thigh.scale.set(0.11, 0.135, 0.11);
    ellipsoid(pivot, darkSuit, 0, -0.46, 0, 0.105, 0.105, 0.1);
    const shin = mesh(pivot, capsule, claire ? ivory : darkSuit, 0, -0.65, 0);
    shin.scale.set(0.085, 0.13, 0.085);
    mesh(pivot, new THREE.CylinderGeometry(0.10, 0.11, 0.23, 10), boot, 0, -0.88, 0);
    ellipsoid(pivot, boot, 0, -0.98, 0.07, 0.115, 0.065, 0.17);
    trim(pivot, 0.102, -0.78, gold, 0.016);
    mergeDetails(pivot); body.add(pivot); legs.push(pivot);
  }

  mergeDetails(body);
  const size = claire ? 1.06 : 0.92;
  body.scale.setScalar(size); body.position.y = GRIP_Y * (1 - size); g.add(body);
  Object.assign(g.userData, { legs, arms, hands, char });
  return g;
}

export function poseHero(hero, t, state, spin) {
  const { legs, arms, cape, braid } = hero.userData;
  if (state === 'fly') {
    legs[0].rotation.x = -1.05; legs[1].rotation.x = -0.9;
    arms[0].rotation.z = 1.03; arms[1].rotation.z = -1.03;
    arms[0].rotation.x = arms[1].rotation.x = 0;
  } else if (state === 'salute') {
    legs[0].rotation.x = 0.12; legs[1].rotation.x = -0.08;
    arms[0].rotation.z = 0.15; arms[0].rotation.x = 0;
    arms[1].rotation.z = -0.16 + Math.sin(t * 8) * 0.23; arms[1].rotation.x = -0.15;
  } else if (state === 'idle') {
    legs[0].rotation.x = Math.sin(t * 2) * 0.035; legs[1].rotation.x = -Math.sin(t * 2) * 0.035;
    arms[0].rotation.z = 0.28; arms[1].rotation.z = -0.28;
    arms[0].rotation.x = arms[1].rotation.x = 0.08;
  } else {
    legs[0].rotation.x = Math.sin(t * 3) * 0.15; legs[1].rotation.x = -Math.sin(t * 3) * 0.15;
    // The grip is a hard constraint. Animation belongs below the shoulders.
    arms[0].rotation.z = arms[1].rotation.z = 0;
    arms[0].rotation.x = arms[1].rotation.x = 0;
  }
  if (cape) cape.rotation.x = -0.10 + Math.sin(t * 5) * 0.08 + (state === 'fly' ? 0.6 : 0);
  if (braid) {
    braid.rotation.x = state === 'fly' ? -1.0 + Math.sin(t * 9) * 0.08 : -0.15 + Math.sin(t * 3) * 0.18;
    braid.rotation.z = state === 'fly' ? Math.sin(t * 7) * 0.12 : Math.sin(t * 1.8) * 0.05;
  }
}
