import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Both acrobats grip the same horizontal bar, even though Claire is taller.
// All body scaling happens about the hands, not about the feet.
export const GRIP_Y = 1.92;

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
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8b993, roughness: 0.86 });
  const suit = new THREE.MeshStandardMaterial({ color: claire ? 0xcc716f : 0x276b83, roughness: 0.86 });
  const darkSuit = new THREE.MeshStandardMaterial({ color: claire ? 0x854b58 : 0x1a405c, roughness: 0.88 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd4b479, metalness: 0.58, roughness: 0.43 });
  const ivory = new THREE.MeshStandardMaterial({ color: 0xfff3d7, roughness: 0.65 });
  const hair = new THREE.MeshStandardMaterial({ color: claire ? 0xe3c991 : 0xc89f59, roughness: 0.88 });
  const hairShade = new THREE.MeshStandardMaterial({ color: claire ? 0xc4ab79 : 0xaf8b51, roughness: 0.90 });
  const ink = new THREE.MeshStandardMaterial({ color: 0x192a40, roughness: 0.7 });
  const boot = new THREE.MeshStandardMaterial({ color: claire ? 0x83545a : 0x203345, roughness: 0.81 });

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
  const limb = (parent, material, a, b, radiusA, radiusB) => {
    const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b);
    const direction = to.clone().sub(from);
    const m = mesh(parent, new THREE.CylinderGeometry(radiusB, radiusA, direction.length(), 12), material, ...from.clone().add(to).multiplyScalar(0.5).toArray());
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    return m;
  };
  const lock = (parent, points, material, width = 0.045) => {
    // An individually tapered swept lock catches a thin sunset highlight while
    // retaining a defined hair silhouette. No bead-chain or plastic helmet.
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    const geometry = new THREE.TubeGeometry(path, 14, width, 6, false);
    const position = geometry.attributes.position;
    for (let ring = 0; ring <= 14; ring++) {
      const center = path.getPointAt(ring / 14);
      const taper = 0.30 + 0.70 * Math.sin(Math.PI * (0.16 + ring / 14 * 0.80));
      for (let side = 0; side <= 6; side++) {
        const index = ring * 7 + side;
        const vertex = new THREE.Vector3().fromBufferAttribute(position, index).sub(center).multiplyScalar(taper).add(center);
        position.setXYZ(index, vertex.x, vertex.y, vertex.z);
      }
    }
    geometry.computeVertexNormals();
    return mesh(parent, geometry, material, 0, 0, 0);
  };

  // Anatomical leotard: broad shoulders flow into the ribcage, a narrow waist
  // and natural hip line. Matte panels, sewn piping and quiet metal accents.
  const profile = [
    [0.16, 0.15], [0.19, 0.24], [0.175, 0.36], [0.16, 0.48],
    [0.185, 0.64], [0.235, 0.82], [0.25, 0.93], [0.205, 1.0],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = mesh(body, new THREE.LatheGeometry(profile, 24), suit, 0, 0, 0);
  torso.scale.z = 0.69;
  ellipsoid(body, darkSuit, 0, 0.22, 0, 0.19, 0.11, 0.145);
  ellipsoid(body, skin, 0, 1.07, 0, 0.079, 0.12, 0.075);
  const belt = trim(body, 0.176, 0.34, gold, 0.012); belt.scale.z = 0.76;
  const collar = trim(body, 0.095, 1.025, darkSuit, 0.019); collar.scale.z = 0.80;
  const badge = mesh(body, starGeo, gold, 0, 0.79, 0.175); badge.scale.setScalar(0.081);
  for (const side of [-1, 1]) {
    curve(body, [[side * 0.19, 0.94, 0.09], [side * 0.125, 0.72, 0.13], [side * 0.10, 0.48, 0.09], [side * 0.12, 0.35, 0.085]], ivory, 0.007);
    // Small epaulettes read as performance costume, without oversized armor.
    const shoulder = ellipsoid(body, darkSuit, side * 0.215, 0.98, 0, 0.067, 0.049, 0.105);
    shoulder.rotation.z = side * -0.2;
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
    mesh(body, skirtGeo, skirtMat, 0, 0.20, 0);
    const hem = trim(body, 0.387, 0.065, suit, 0.012); hem.scale.z = 1;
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
    body.add(cape); g.userData.cape = cape;
  }

  // Smaller, naturally proportioned face: real eyelids, restrained expression,
  // a shaped jaw and nose. Details remain legible without oversized doll eyes.
  ellipsoid(body, skin, 0, 1.39, 0, 0.222, 0.267, 0.208);
  for (const side of [-1, 1]) {
    ellipsoid(body, skin, side * 0.219, 1.39, -0.01, 0.040, 0.062, 0.035);
    ellipsoid(body, ivory, side * 0.083, 1.423, 0.188, 0.041, 0.024, 0.015);
    ellipsoid(body, ink, side * 0.083, 1.421, 0.202, 0.017, 0.019, 0.008);
    ellipsoid(body, ivory, side * 0.083 - 0.004, 1.427, 0.209, 0.005, 0.006, 0.003);
    curve(body, [[side * 0.045, 1.442, 0.197], [side * 0.082, 1.449, 0.201], [side * 0.122, 1.439, 0.181]], hairShade, 0.0065, 10);
    curve(body, [[side * 0.045, 1.481, 0.172], [side * 0.083, 1.489, 0.181], [side * 0.126, 1.477, 0.164]], hairShade, 0.010, 10);
  }
  ellipsoid(body, skin, 0, 1.368, 0.202, 0.027, 0.056, 0.035);
  ellipsoid(body, skin, 0, 1.333, 0.226, 0.026, 0.022, 0.021);
  curve(body, [[-0.048, 1.283, 0.173], [0, 1.278, 0.186], [0.048, 1.286, 0.172]], new THREE.MeshStandardMaterial({ color: 0x99665a, roughness: 0.9 }), 0.0055, 12);

  const hairCap = mesh(body, new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, 1.34), hair, 0, 1.40, -0.008);
  hairCap.scale.set(0.233, 0.283, 0.219);
  // Swept strands break up the crown instead of a smooth spherical helmet.
  for (let i = 0; i < 15; i++) {
    const x = -0.19 + i * 0.027;
    lock(body, [[x, 1.57, -0.10], [x - 0.015, 1.681 - Math.abs(x) * 0.42, 0.005], [x - 0.06, 1.59 - Math.abs(x) * 0.15, 0.176], [x - 0.08, 1.525 - Math.abs(x) * 0.10, 0.18]], i % 5 ? hair : hairShade, 0.011);
  }
  if (claire) {
    for (let i = 0; i < 11; i++) {
      const angle = Math.PI * 0.12 + i / 10 * Math.PI * 0.76;
      const x = Math.cos(angle) * 0.20, z = -Math.sin(angle) * 0.18;
      const side = x < 0 ? -1 : 1;
      lock(body, [[x, 1.57, z], [x * 1.14, 1.34, z - 0.055], [x * 1.22, 1.08, z - 0.045], [x * 1.10 + side * 0.025, 0.87 + Math.abs(x) * 0.35, z + 0.018]], i % 3 ? hair : hairShade, 0.026);
    }
    for (const side of [-1, 1]) lock(body, [[side * 0.19, 1.55, 0.07], [side * 0.231, 1.30, 0.053], [side * 0.234, 1.08, 0.014], [side * 0.25, 0.96, 0.08]], hair, 0.024);
    const pin = mesh(body, starGeo, gold, -0.19, 1.585, 0.14); pin.scale.setScalar(0.058); pin.rotation.y = -0.32;
  } else {
    for (const side of [-1, 1]) lock(body, [[side * 0.19, 1.55, 0], [side * 0.232, 1.35, -0.03], [side * 0.21, 1.22, -0.06]], hair, 0.025);
    const braid = new THREE.Group(); braid.position.set(0, 1.51, -0.195);
    for (let strand = 0; strand < 3; strand++) {
      const points = [];
      for (let i = 0; i <= 15; i++) {
        const f = i / 15, angle = f * Math.PI * 5 + strand * Math.PI * 2 / 3;
        const radius = 0.036 * (1 - f * 0.60);
        points.push([Math.cos(angle) * radius, -0.06 - f * 0.79, -f * 0.11 + Math.sin(angle) * radius]);
      }
      lock(braid, points, strand === 0 ? hairShade : hair, 0.028);
    }
    const tie = mesh(braid, new THREE.TorusGeometry(0.026, 0.012, 6, 12), suit, 0, -0.84, -0.11);
    tie.rotation.x = Math.PI / 2;
    mergeDetails(braid); body.add(braid); g.userData.braid = braid;
  }

  const arms = [], hands = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.25, 0.96, 0);
    limb(pivot, skin, [0, 0.01, 0], [side * 0.045, 0.46, 0], 0.059, 0.048);
    ellipsoid(pivot, skin, side * 0.045, 0.46, 0, 0.049, 0.051, 0.047);
    limb(pivot, skin, [side * 0.045, 0.46, 0], [side * 0.09, 0.86, 0], 0.047, 0.034);
    mesh(pivot, new THREE.CylinderGeometry(0.039, 0.039, 0.07, 12), darkSuit, side * 0.09, 0.87, 0);
    mesh(pivot, new THREE.CylinderGeometry(0.041, 0.041, 0.014, 12), gold, side * 0.09, 0.90, 0);
    const hand = ellipsoid(pivot, skin, side * 0.09, GRIP_Y - 0.96, 0, 0.063, 0.072, 0.046);
    ellipsoid(pivot, skin, side * 0.09 - side * 0.050, 0.945, 0.025, 0.022, 0.042, 0.023);
    mergeDetails(pivot, new Set([hand]));
    body.add(pivot); arms.push(pivot); hands.push(hand);
  }

  const legs = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.108, 0.17, 0);
    limb(pivot, suit, [0, 0, 0], [side * 0.014, -0.45, 0.01], 0.085, 0.059);
    ellipsoid(pivot, darkSuit, side * 0.014, -0.46, 0.01, 0.060, 0.063, 0.057);
    limb(pivot, claire ? suit : darkSuit, [side * 0.014, -0.47, 0.01], [side * 0.012, -0.87, 0], 0.059, 0.037);
    mesh(pivot, new THREE.CylinderGeometry(0.047, 0.052, 0.16, 12), boot, side * 0.012, -0.91, 0);
    ellipsoid(pivot, boot, side * 0.012, -0.995, 0.045, 0.058, 0.042, 0.119);
    const sole = ellipsoid(pivot, darkSuit, side * 0.012, -1.025, 0.048, 0.060, 0.015, 0.122);
    curve(pivot, [[-0.022, -0.92, 0.046], [0, -0.95, 0.075], [0.028, -0.97, 0.045]], ivory, 0.005, 8);
    mesh(pivot, new THREE.CylinderGeometry(0.052, 0.052, 0.017, 12), gold, side * 0.012, -0.835, 0);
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
    arms[0].rotation.z = 2.95; arms[0].rotation.x = 0;
    arms[1].rotation.z = -0.16 + Math.sin(t * 8) * 0.23; arms[1].rotation.x = -0.15;
  } else if (state === 'idle') {
    legs[0].rotation.x = Math.sin(t * 2) * 0.035; legs[1].rotation.x = -Math.sin(t * 2) * 0.035;
    arms[0].rotation.z = 2.95; arms[1].rotation.z = -2.95;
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
