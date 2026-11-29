import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createCoastalCity } from './coastal-city.js';
import { createCoastalFlock, createLagoonTraffic } from './living-coast.js';
import { createCoastalSurprises } from './coastal-surprises.js';
import {createCoastInteractions} from './coast-interactions.js';
import {createCoastalDetails} from './coastal-details.js';
import { coastalReflectionGLSL } from './coastal-reflection.js';

const SEA_Y = -8.35;
const QUAY_Y = -7.95;
const MENU_PLATFORM = { x: -7, y: -3.5, z: 0, width: 9, depth: 7 };
const SUN_DIRECTION = new THREE.Vector3(-0.35, 0.1, -0.93).normalize();

function surfaceTexture(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (kind === 'deck') {
    ctx.fillStyle = '#c6a17a'; ctx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 8; row++) {
      ctx.fillStyle = row % 2 ? '#ba946e' : '#c8a783';
      ctx.fillRect(0, row * 32 + 1, 256, 30);
      ctx.fillStyle = '#715c45'; ctx.fillRect(0, row * 32, 256, 1);
      for (let j = 0; j < 12; j++) {
        ctx.fillStyle = `rgba(86,62,40,${0.035 + (j % 3) * 0.012})`;
        ctx.fillRect((j * 37 + row * 13) % 256, row * 32 + 3 + j * 2, 40 + j * 8, 1);
      }
      ctx.fillStyle = 'rgba(82,60,38,.45)';
      ctx.fillRect((row % 2) * 128 + 10, row * 32 + 7, 2, 2);
      ctx.fillRect((row % 2) * 128 + 10, row * 32 + 24, 2, 2);
    }
  } else {
    ctx.fillStyle = kind === 'sand' ? '#d5c7a4' : kind === 'grass' ? '#8d9c79' : '#c1bfb3';
    ctx.fillRect(0, 0, 256, 256);
    let seed = kind === 'sand' ? 913 : 171;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 4200; i++) {
      const a = 0.018 + random() * 0.05;
      ctx.fillStyle = random() > 0.5 ? `rgba(255,250,226,${a})` : `rgba(61,66,59,${a})`;
      ctx.fillRect(random() * 256, random() * 256, 1 + random() * 2, 1 + random() * 2);
    }
    if (kind === 'stone') {
      ctx.strokeStyle = 'rgba(68,76,77,.2)'; ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, 256); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(256, i * 64); ctx.stroke();
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

// Relief and roughness share the albedo's seams, so the pier reads as timber
// under the moving light rather than a flat strip with lines painted on it.
function materialRelief(map, kind) {
  const source = map.image.getContext('2d').getImageData(0, 0, 256, 256).data;
  const height = new Uint8Array(256 * 256 * 4), rough = new Uint8Array(height.length);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    const i = (y * 256 + x) * 4;
    const luminance = (source[i] + source[i + 1] + source[i + 2]) / 765;
    const grain = Math.sin(x * .37 + Math.sin(y * .12) * 1.7) * Math.sin(x * .063 + y * .11);
    const ripple = kind === 'sand' ? Math.sin(x * .12 + y * .035 + Math.sin(y * .04)) * .10 : 0;
    const h = THREE.MathUtils.clamp(.48 + (luminance - .56) * .65 + grain * (kind === 'deck' ? .035 : .012) + ripple, 0, 1);
    const r = THREE.MathUtils.clamp((kind === 'deck' ? .68 : .88) + (1 - luminance) * .12 + grain * .04, 0, 1);
    height[i] = height[i + 1] = height[i + 2] = h * 255; height[i + 3] = 255;
    rough[i] = rough[i + 1] = rough[i + 2] = r * 255; rough[i + 3] = 255;
  }
  const texture = data => {
    const t = new THREE.DataTexture(data, 256, 256, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter; t.generateMipmaps = true;
    t.repeat.copy(map.repeat); t.anisotropy = 4; t.needsUpdate = true;
    return t;
  };
  return { bumpMap: texture(height), bumpScale: kind === 'deck' ? .065 : kind === 'sand' ? .11 : .045, roughnessMap: texture(rough) };
}

// Preserve each group's culling/animation while submitting its static parts
// only once per material. Geometry is baked in local coordinates, not world
// coordinates, so the merged boats can still bob, pitch and rotate naturally.
function mergeStaticParts(root) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert(), batches = new Map(), originals = [];
  root.traverse(mesh => {
    if (!mesh.isMesh || mesh.isInstancedMesh || mesh.material.isShaderMaterial || Array.isArray(mesh.material)) return;
    for (let parent = mesh; parent && parent !== root; parent = parent.parent) if (parent.userData.animated) return;
    const key = mesh.material;
    if (!batches.has(key)) batches.set(key, { geometries: [], cast: false, receive: false });
    const batch = batches.get(key);
    let geometry = mesh.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, mesh.matrixWorld));
    if (geometry.index) { const flat = geometry.toNonIndexed(); geometry.dispose(); geometry = flat; }
    for (const attr of Object.keys(geometry.attributes)) if (!['position', 'normal', 'uv'].includes(attr)) geometry.deleteAttribute(attr);
    if (!geometry.attributes.uv) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count * 2), 2));
    batch.geometries.push(geometry); batch.cast ||= mesh.castShadow; batch.receive ||= mesh.receiveShadow;
    originals.push(mesh);
  });
  for (const mesh of originals) mesh.removeFromParent();
  for (const geometry of new Set(originals.map(mesh => mesh.geometry))) geometry.dispose();
  for (const [material, batch] of batches) {
    const geometry = mergeGeometries(batch.geometries, false);
    if (!geometry) throw new Error('Coastal material batch could not be merged');
    const mesh = new THREE.Mesh(geometry, material); mesh.castShadow = batch.cast; mesh.receiveShadow = batch.receive;
    root.add(mesh); for (const geo of batch.geometries) geo.dispose();
  }
  return { before: originals.length, after: batches.size };
}

function gardenGeometry(x0, x1) {
  const positions = [], uv = [], colours = [], indices = [], lengthSteps = 100, depthSteps = 18;
  const green = new THREE.Color('#738b58'), dry = new THREE.Color('#b0ac78'), tint = new THREE.Color();
  for (let i = 0; i <= lengthSteps; i++) {
    const x = THREE.MathUtils.lerp(x0, x1, i / lengthSteps);
    const near = -63.5 + Math.sin(x * .037) * 3.2 + Math.sin(x * .087) * .8;
    const far = -134 + Math.sin(x * .025 + 1) * 4.5;
    for (let j = 0; j <= depthSteps; j++) {
      const f = j / depthSteps, z = THREE.MathUtils.lerp(near, far, f);
      // Shallow dune hummocks beside the path flatten out again beneath the
      // buildings. The curved park edge has a real profile, not a painted band.
      const dune = Math.sin(Math.min(1, f * 4.8) * Math.PI) * (.34 + Math.sin(x * .071) * .15);
      const y = QUAY_Y + .035 + dune + Math.sin(f * Math.PI) * (.10 + Math.sin(x * .051) * .035);
      positions.push(x, y, z); uv.push(x / 14, z / 14);
      const weathered = .5 + Math.sin(x * .065 + z * .12) * .22 + Math.sin(x * .17 - z * .07) * .13;
      tint.lerpColors(green, dry, weathered * .48);
      colours.push(tint.r, tint.g, tint.b);
      if (i && j) { const k = i * (depthSteps + 1) + j; indices.push(k - depthSteps - 2, k, k - 1, k - depthSteps - 2, k - depthSteps - 1, k); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  g.setIndex(indices); g.computeVertexNormals();
  return g;
}

function coastalPlanting(x0, x1) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  // Coastal sea oats and broad agave-like leaves, with a transparent cutout.
  for (let i = 0; i < 17; i++) {
    const x = 12 + i * 6.2, top = 14 + (i * 31) % 59;
    ctx.strokeStyle = i % 3 ? '#5c7650' : '#a5aa6e'; ctx.lineWidth = i % 3 ? 3 : 1.6;
    ctx.beginPath(); ctx.moveTo(64, 128); ctx.quadraticCurveTo(60 + (x - 64) * .3, 70, x, top); ctx.stroke();
    if (i % 3 === 0) {
      ctx.fillStyle = '#b3aa74'; ctx.beginPath(); ctx.ellipse(x, top + 4, 2.4, 10, -.3, 0, Math.PI * 2); ctx.fill();
    }
  }
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace;
  const blade = new THREE.PlaneGeometry(2.8, 1.5); blade.translate(0, .75, 0);
  const crossed = [blade, blade.clone().rotateY(Math.PI / 3), blade.clone().rotateY(-Math.PI / 3)];
  const geometry = mergeGeometries(crossed, false); crossed.forEach(g => g.dispose());
  const material = new THREE.MeshStandardMaterial({ map, alphaTest: .4, side: THREE.DoubleSide, roughness: 1 });
  const count = Math.ceil((x1 - x0) / 3.6), plants = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D(), colour = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const x = x0 + i * 3.6, z = -64.8 + Math.sin(x * .037) * 3.2 + Math.sin(i * 1.77) * 2.4;
    dummy.position.set(x, QUAY_Y + .055, z);
    dummy.rotation.y = i * 2.39; dummy.scale.setScalar(.65 + (i % 5) * .11); dummy.updateMatrix(); plants.setMatrixAt(i, dummy.matrix);
    colour.setHSL(.21 + (i % 3) * .015, .13, .68 + (i % 4) * .035); plants.setColorAt(i, colour);
  }
  plants.receiveShadow = true;
  return plants;
}

/* The shoreline is a broad continuous shape, not a row of separate primitive
 * islands. Its low retaining wall meets the lagoon with a narrow tide stain. */
function coastRibbon(x0, x1, near, far, material) {
  const vertices = [], indices = [];
  const samples = 120;
  for (let i = 0; i <= samples; i++) {
    const x = THREE.MathUtils.lerp(x0, x1, i / samples);
    const edge = near(x);
    vertices.push(x, QUAY_Y, edge, x, QUAY_Y, far);
    if (i) { const k = i * 2; indices.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const uv = [];
  for (let i = 0; i < vertices.length; i += 3) uv.push(vertices[i] / 12, vertices[i + 2] / 12);
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  const top = new THREE.Mesh(geometry, material);
  top.receiveShadow = true;
  const sidePositions = [], sideIndices = [];
  for (let i = 0; i <= samples; i++) {
    const x = THREE.MathUtils.lerp(x0, x1, i / samples), z = near(x);
    sidePositions.push(x, QUAY_Y + 0.01, z, x, SEA_Y - 1.5, z);
    if (i) { const k = i * 2; sideIndices.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  }
  const sideGeo = new THREE.BufferGeometry();
  sideGeo.setAttribute('position', new THREE.Float32BufferAttribute(sidePositions, 3));
  sideGeo.setIndex(sideIndices); sideGeo.computeVertexNormals();
  const side = new THREE.Mesh(sideGeo, new THREE.MeshStandardMaterial({ color: 0x9caaa2, roughness: 0.92, side: THREE.DoubleSide }));
  const group = new THREE.Group(); group.add(top, side);
  return group;
}

function makeOcean(x0, x1) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDirection: { value: SUN_DIRECTION.clone() },
      uHorizon: { value: new THREE.Color('#f7a28d') },
      uZenith: { value: new THREE.Color('#7d9fb4') },
      uDeep: { value: new THREE.Color('#075465') },
      uShallow: { value: new THREE.Color('#209b9c') },
      uEvening: { value: 0 },
      uSkyMap: { value: null }, uHasSkyMap: { value: 0 },
      uSkyTexel: { value: new THREE.Vector2(1 / 1774, 1 / 887) },
      uSkyMapping: { value: new THREE.Vector3(0, .64, .27) },
      uBoatTrails: { value: [new THREE.Vector4(0, -500, 1, 0), new THREE.Vector4(0, -500, 1, 0)] },
    },
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * .24 + uTime * .7) * cos(p.z * .31 + uTime * .38) * .075;
        p.y += sin(p.x * .59 - p.z * .42 + uTime * .92) * .028;
        vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDirection, uHorizon, uZenith, uDeep, uShallow;
      uniform float uEvening;
      uniform sampler2D uSkyMap;
      uniform float uHasSkyMap;
      uniform vec2 uSkyTexel;
      uniform vec3 uSkyMapping;
      uniform vec4 uBoatTrails[2];
      varying vec3 vWorld;
      ${coastalReflectionGLSL}
      void main() {
        vec2 p = vWorld.xz;
        float a = dot(p, vec2(.34, .22)) + uTime * .55;
        float b = dot(p, vec2(3.1, .8)) - uTime;
        float c = dot(p, vec2(7.8, 2.4)) + uTime * 1.6;
        vec3 n = normalize(vec3(
          cos(a) * .006 + cos(b) * .013 + sin(c) * .005,
          1.0,
          cos(a) * .004 + cos(b) * .004 + cos(c) * .002
        ));
        vec3 view = normalize(cameraPosition - vWorld);
        vec3 reflection = reflect(-view, n);
        float fresnel = .11 + .79 * pow(1.0 - max(dot(n, view), 0.0), 3.5);
        float horizon = pow(1.0 - clamp(reflection.y, .0, 1.0), 3.0);
        vec3 sky = mix(uZenith, uHorizon, horizon);
        // Large cloud forms stay coherent while short wind ripples break up
        // sunlight. Warping both at the same strength made closed marble cells.
        vec3 skyReflection = reflect(-view, normalize(mix(vec3(0., 1., 0.), n, .20)));
        if (uHasSkyMap > .5) sky = sampleCoastalReflection(uSkyMap, skyReflection, sky, uSkyTexel, uSkyMapping, .55);
        float depth = (1.0 - smoothstep(-75.0, -13.0, p.y));
        vec3 water = mix(uShallow, uDeep, depth * .78 + .15);
        float caustic = pow(max(0.0, sin(p.x * 1.8 + uTime * .18) * sin(p.y * 2.1 - uTime * .13)), 7.0);
        water += vec3(.016, .045, .032) * caustic * (1.0 - depth);
        vec3 colour = mix(water, sky, fresnel * .73);
        float sun = max(0.0, dot(reflection, uSunDirection));
        float sparkle = pow(sun, 320.0) * 2.0 + pow(sun, 30.0) * .12;
        colour += vec3(1.0, .48, .2) * sparkle;
        // Stretch the sunset into a broken path across the small surface ripples.
        float sunTrack = pow(max(dot(normalize(reflection.xz), normalize(uSunDirection.xz)), 0.0), 54.0);
        sunTrack *= exp(-abs(reflection.y - uSunDirection.y) * 6.0);
        float broken = .2 + .8 * pow(max(0.0, sin(p.x * 5.1 + p.y * 7.4 + uTime * .65)), 4.0);
        colour += vec3(.72, .28, .095) * sunTrack * broken * .24;
        float backEdge = -41.5 - sin(p.x * .027) * 1.2 - sin(p.x * .069 + .4) * .6;
        float frontEdge = 18.0 + sin(p.x * .022 + .3) * 2.8;
        float shore = min(abs(p.y - backEdge), abs(p.y - frontEdge));
        float lap = sin(p.x * .8 + uTime * .78) * .2 + sin(p.x * 2.1 - uTime * .65) * .08;
        float foam = pow(1.0 - smoothstep(.0, .95, shore + lap), 2.0);
        colour = mix(colour, vec3(.46, .64, .58), foam * .30);
        // Kelvin-like wakes stay attached to the physical, moving hulls.
        float wake = 0.0;
        for (int i = 0; i < 2; i++) {
          vec2 delta = p - uBoatTrails[i].xy;
          vec2 direction = normalize(uBoatTrails[i].zw);
          float behind = -dot(delta, direction);
          float across = dot(delta, vec2(-direction.y, direction.x));
          float envelope = smoothstep(1.4, 3.8, behind) * (1.0 - smoothstep(19.0, 37.0, behind));
          float spread = .65 + max(0.0, behind) * .19;
          float edge = exp(-pow((abs(across) - spread) / (.24 + max(0.0, behind) * .018), 2.0));
          float wash = exp(-across * across / (.42 + max(0.0, behind) * .13));
          float broken = .60 + .4 * sin(behind * 3.8 - uTime * 2.4 + across * 2.1);
          wake += envelope * (edge * .43 + wash * .14) * broken;
        }
        colour = mix(colour, vec3(.64, .77, .71), clamp(wake, 0.0, .55));
        float ripple = sin(p.x * 4.1 + p.y * 2.9 + uTime * 1.2);
        colour += vec3(.04, .075, .07) * pow(max(ripple, 0.0), 20.0) * fresnel * .13;
        float haze = smoothstep(100.0, 410.0, distance(cameraPosition.xz, p));
        colour = mix(colour, uHorizon * .73 + uZenith * .27, haze * .78);
        colour *= 1.0 - uEvening * .12;
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.DoubleSide,
  });
  const geometry = new THREE.PlaneGeometry(x1 - x0 + 800, 1000, 200, 100);
  geometry.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(geometry, material);
  ocean.position.set((x0 + x1) / 2, SEA_Y, -100);
  ocean.frustumCulled = false;
  ocean.name = 'coastalLagoon';
  return { ocean, material };
}

function createYacht() {
  const group = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xe6e4d8, roughness: 0.28, metalness: 0.16 });
  const teak = new THREE.MeshStandardMaterial({ color: 0xa47b51, roughness: 0.72 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x152d3a, roughness: 0.14, metalness: 0.65 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xb6c4c7, roughness: 0.25, metalness: 0.8 });
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.5, -4.9); hullShape.lineTo(1.5, -4.9); hullShape.lineTo(1.65, 2.8);
  hullShape.quadraticCurveTo(1.55, 4.3, 0, 5.9); hullShape.quadraticCurveTo(-1.55, 4.3, -1.65, 2.8); hullShape.closePath();
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 1.05, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.22, bevelSegments: 2, steps: 1 });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, white); hull.position.y = -.05; group.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.55, .16, 6.4), teak); deck.position.set(0, 1.12, -.7); group.add(deck);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.3, 4), glass); cabin.position.set(0, 1.7, -.7); group.add(cabin);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.9, .18, 4.6), white); roof.position.set(0, 2.45, -.55); group.add(roof);
  const deck2 = new THREE.Mesh(new THREE.BoxGeometry(2.1, .15, 2.8), white); deck2.position.set(0, 1.28, 3.2); group.add(deck2);
  const rail = new THREE.Mesh(new THREE.TorusGeometry(1.35, .025, 4, 24, Math.PI), chrome);
  rail.rotation.x = Math.PI / 2; rail.position.set(0, 1.65, 3.7); group.add(rail);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.08, .12, 7.4), new THREE.MeshStandardMaterial({ color: 0x1d6370, roughness: .5 }));
  stripe.position.set(0, .38, -.4); group.add(stripe);
  group.traverse(obj => { if (obj.isMesh) { obj.castShadow = true; obj.receiveShadow = true; } });
  mergeStaticParts(group);
  group.userData.animated = true;
  return group;
}

function instanceFleet(parent, boats) {
  const parts = boats[0].group.children.filter(part => part.isMesh);
  const fleet = parts.map(part => {
    const mesh = new THREE.InstancedMesh(part.geometry, part.material, boats.length);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    parent.add(mesh);
    return mesh;
  });
  const usedGeometry = new Set(parts.map(part => part.geometry));
  const usedMaterials = new Set(parts.map(part => part.material));
  const discardedGeometry = new Set(), discardedMaterials = new Set();
  for (const boat of boats) for (const part of [...boat.group.children]) {
    if (!usedGeometry.has(part.geometry)) discardedGeometry.add(part.geometry);
    if (!usedMaterials.has(part.material)) discardedMaterials.add(part.material);
    part.removeFromParent();
  }
  discardedGeometry.forEach(geometry => geometry.dispose());
  discardedMaterials.forEach(material => material.dispose());
  function update() {
    boats.forEach((boat, i) => {
      boat.group.updateMatrix();
      fleet.forEach(mesh => mesh.setMatrixAt(i, boat.group.matrix));
    });
    fleet.forEach(mesh => { mesh.instanceMatrix.needsUpdate = true; });
  }
  update();
  return { update, parts: fleet.length, instances: boats.length };
}

function makePier(group, x, z, w, d, y, deckMat, pilingMat) {
  const deck = new THREE.Mesh(new THREE.BoxGeometry(w, .32, d), deckMat);
  deck.position.set(x, y - .16, z); deck.castShadow = deck.receiveShadow = true; group.add(deck);
  const pileGeo = new THREE.CylinderGeometry(.16, .2, y - SEA_Y + 1.3, 8);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pile = new THREE.Mesh(pileGeo, pilingMat);
    pile.position.set(x + sx * (w / 2 - .35), SEA_Y - .65 + (y - SEA_Y + 1.3) / 2, z + sz * (d / 2 - .5));
    group.add(pile);
  }
  return deck;
}

export function createWorld(scene, segs) {
  const group = new THREE.Group(); group.name = 'coastalWorld'; scene.add(group);
  const x0 = segs[0].x0 - 50, x1 = segs[3].x1 + 85;
  const deckTexture = surfaceTexture('deck'); deckTexture.repeat.set(2, 6);
  const stoneTexture = surfaceTexture('stone'); stoneTexture.repeat.set(1, 1);
  const sandTexture = surfaceTexture('sand'); sandTexture.repeat.set(1, 1);
  const grassTexture = surfaceTexture('grass'); grassTexture.repeat.set(1, 1);
  const deckMat = new THREE.MeshStandardMaterial({ map: deckTexture, color: 0xd5c5af, roughness: .8, metalness: .02, ...materialRelief(deckTexture, 'deck') });
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTexture, color: 0xe8e2cf, roughness: .85, side: THREE.DoubleSide, ...materialRelief(stoneTexture, 'stone') });
  const sandMat = new THREE.MeshStandardMaterial({ map: sandTexture, color: 0xf2ddb1, roughness: 1, side: THREE.DoubleSide, ...materialRelief(sandTexture, 'sand') });
  const pilingMat = new THREE.MeshStandardMaterial({ color: 0x576b68, roughness: .8 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xc4d2cc, roughness: .34, metalness: .65 });
  const { ocean, material: waterMat } = makeOcean(x0, x1); group.add(ocean);

  const backEdge = x => -41.5 - Math.sin(x * .027) * 1.2 - Math.sin(x * .069 + .4) * .6;
  const frontEdge = x => 18 + Math.sin(x * .022 + .3) * 2.8;
  group.add(coastRibbon(x0, x1, backEdge, -160, stoneMat));
  group.add(coastRibbon(x0, x1, frontEdge, 140, sandMat));
  const coastalGardens = new THREE.Mesh(
    gardenGeometry(x0, x1),
    new THREE.MeshStandardMaterial({ map: grassTexture, color: 0xffffff, vertexColors: true, roughness: 1, side: THREE.DoubleSide, ...materialRelief(grassTexture, 'grass') })
  );
  coastalGardens.receiveShadow = true;
  group.add(coastalGardens, coastalPlanting(x0, x1));

  // The pale stone waterfront and its teak edge define a single continuous route.
  const promenade = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, .4, 5), deckMat);
  promenade.position.set((x0 + x1) / 2, QUAY_Y - .08, 21); promenade.receiveShadow = true; group.add(promenade);
  const rearWalk = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, .35, 3.5), stoneMat);
  rearWalk.position.set((x0 + x1) / 2, QUAY_Y + .05, -52); rearWalk.receiveShadow = true; group.add(rearWalk);

  const pierGroup = new THREE.Group(); pierGroup.name = 'marina'; group.add(pierGroup);
  const boats = [];
  for (const [i, x] of [-34, 13, 33, 54].entries()) {
    makePier(pierGroup, x, -44.5, 1.55, 15, QUAY_Y + .2, deckMat, pilingMat);
    const yacht = createYacht(); yacht.position.set(x + 4, SEA_Y + .06, -33.5 - i % 2 * 1.2);
    yacht.rotation.y = Math.PI * (i % 2 ? .93 : 1.05); yacht.scale.setScalar(i === 2 ? .86 : .72);
    pierGroup.add(yacht); boats.push({ group: yacht, y: yacht.position.y, phase: i * 1.7, transit: i >= 2 });
  }
  const fleet = instanceFleet(group, boats);
  const navigation = createLagoonTraffic(segs[0].x0, segs[3].x1, SEA_Y);
  const flock = createCoastalFlock(group, segs[0].x0, segs[3].x1);
  const surprises = createCoastalSurprises(group,segs,SEA_Y);
  const interactions=createCoastInteractions();
  const details=createCoastalDetails(group,segs,SEA_Y);
  let lifeTime = 0;
  let programme=null,finalePending=false,finaleAt=-Infinity,celebrating=false;
  // The physical routes keep their real coastal coordinates. Selecting a show
  // changes its authored course in main, without rebuilding this pooled world.
  function setProgramme(snapshot){
    if(!snapshot?.id){programme=null;finalePending=false;finaleAt=-Infinity;celebrating=false;return;}
    const token=`${snapshot.id}:${snapshot.variant||0}:${snapshot.runId||0}`;
    const same=programme?.token===token;
    if(!same){finaleAt=-Infinity;finalePending=false;celebrating=false;}
    if(snapshot.status==='completed'&&(!same||programme.status!=='completed'))finalePending=true;
    programme={token,id:snapshot.id,variant:snapshot.variant||0,environment:snapshot.environment,startIndex:snapshot.startIndex,endIndex:snapshot.endIndex,status:snapshot.status};
  }
  const movingBoats = [];

  // Menu dock: the acrobats stand on a real platform above the same lagoon.
  const platform = new THREE.Group(); platform.name = 'coastalMenuPier'; group.add(platform);
  makePier(platform, MENU_PLATFORM.x, 0, 9, 7, MENU_PLATFORM.y, deckMat, pilingMat);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(9.2, .08, .1), metalMat);
  edge.position.set(-7, MENU_PLATFORM.y + .01, -3.42); platform.add(edge);
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(3.1, .22, 17.8), deckMat);
  ramp.position.set(-7, -5.68, 11.8); ramp.rotation.x = Math.atan2(4.45, 17.3); ramp.receiveShadow = true; platform.add(ramp);
  const edgeMetal = new THREE.MeshStandardMaterial({ color: 0xa4b5b3, metalness: .65, roughness: .3 });
  for (const x of [-11.55, -2.45]) {
    const handrail = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 5.8, 6), edgeMetal);
    handrail.rotation.x = Math.PI / 2; handrail.position.set(x, -2.5, 0); platform.add(handrail);
    for (const z of [-2.8, 0, 2.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .95, 6), edgeMetal);
      post.position.set(x, -2.98, z); platform.add(post);
    }
  }

  // Warm practical lights keep the waterfront alive as the route reaches dusk.
  const bollards = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(.085, .12, 1.2, 6),
    new THREE.MeshStandardMaterial({ color: 0x203738, roughness: .6, metalness: .45 }),
    Math.ceil((x1 - x0) / 9)
  );
  const lampCaps = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(.105, .105, .13, 6),
    new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffbc77, emissiveIntensity: .8, roughness: .4 }),
    bollards.count
  );
  const matrix = new THREE.Object3D();
  for (let i = 0; i < bollards.count; i++) {
    matrix.position.set(x0 + i * 9, QUAY_Y + .6, 18.6); matrix.updateMatrix(); bollards.setMatrixAt(i, matrix.matrix);
    matrix.position.y += .48; matrix.updateMatrix(); lampCaps.setMatrixAt(i, matrix.matrix);
  }
  group.add(bollards, lampCaps);

  // The distant barrier island gives the water a horizon and keeps the skyline grounded.
  const island = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 250, 1.2, 22), new THREE.MeshStandardMaterial({ color: 0x526d65, roughness: 1 }));
  island.position.set((x0 + x1) / 2, -7.95, -145); group.add(island);

  const marinaBatches = mergeStaticParts(pierGroup);
  const platformBatches = mergeStaticParts(platform);
  const city = createCoastalCity(group, segs);
  city.group.position.z = -24;
  let focusX = MENU_PLATFORM.x;
  function update(t,context={}) {
    lifeTime = t;
    const events=interactions.update(t,context);
    if(finalePending&&context.hero){
      finalePending=false;finaleAt=t;
      if(!events.some(event=>event.type==='catch'&&event.active===programme.endIndex))events.push({type:'catch',id:`show:${programme.token}`,time:t,active:programme.endIndex,position:{x:context.hero.x,y:context.hero.y,z:context.hero.z||0},source:'completed-show'});
    }
    // Celebration lives behind immediately usable results/retry controls. It
    // never holds the run open or changes the athlete/physics/camera.
    celebrating=!!(programme?.status==='completed'&&t-finaleAt<2.2&&context.mode!=='menu');
    const decorContext=celebrating?{...context,mode:'playing'}:context;
    waterMat.uniforms.uTime.value = t;
    movingBoats.length = 0;
    let trail = 0;
    for (const boat of boats) {
      if (boat.transit) {
        const motion = navigation.sample(t, trail === 0 ? .075 : .58, boat.group);
        waterMat.uniforms.uBoatTrails.value[trail++].set(motion.x, motion.z, motion.dx, motion.dz);
        movingBoats.push(motion);
      } else {
        boat.group.position.y = boat.y + Math.sin(t * .7 + boat.phase) * .065;
        boat.group.rotation.z = Math.sin(t * .48 + boat.phase) * .014;
      }
    }
    fleet.update();
    flock.update(t,decorContext,events);
    surprises.update(t,decorContext,boats,events);
    details.update(t,decorContext,events);
    city.update?.(t,decorContext,events);
  }
  function applyMood(stage, x) {
    focusX = x;
    const f = THREE.MathUtils.clamp((x - segs[0].x0) / (segs[3].x1 - segs[0].x0), 0, 1);
    waterMat.uniforms.uEvening.value = f;
    // The renderer owns the sky and lighting; the world only shares their palette.
    const palette = stage.palette;
    if (palette?.sunDirection?.isVector3) waterMat.uniforms.uSunDirection.value.copy(palette.sunDirection);
    if (palette?.horizon?.isColor) waterMat.uniforms.uHorizon.value.copy(palette.horizon);
    if (palette?.zenith?.isColor) waterMat.uniforms.uZenith.value.copy(palette.zenith);
    if (stage.coastalSky?.texture) {
      const sky = stage.coastalSky;
      waterMat.uniforms.uSkyMap.value = sky.texture;
      waterMat.uniforms.uHasSkyMap.value = 1;
      waterMat.uniforms.uSkyTexel.value.copy(sky.texelSize);
      waterMat.uniforms.uSkyMapping.value.set(sky.panoramaMapping.rotation, sky.panoramaMapping.horizon, sky.panoramaMapping.strength * .28);
    }
    stage.setDistrict?.(f * 3);
    city.setFocus?.(focusX);
    pierGroup.visible = x < segs[1].x1 + 35;
    platform.visible = x < segs[0].x1;
  }
  return { group, update, applyMood, setProgramme, perchBar:surprises.perchBar, spots: [], marquee: null, bulbCount: 0, menuPlatform: MENU_PLATFORM, water: ocean, lifeState: () => ({ time: +lifeTime.toFixed(3),programme:programme?{...programme,celebrating}:null, movingBoats: movingBoats.map(boat => Object.fromEntries(Object.entries(boat).map(([k, v]) => [k, +v.toFixed(3)]))), birds: flock.positions(), birdReactions:flock.reactions(), interactions:interactions.state(), details:details.state(), city: city.lifeState?.(), surprises:surprises.state() }), batches: { marina: marinaBatches, platform: platformBatches, boats: { materials: fleet.parts, instances: fleet.instances }, surprises:surprises.stats } };
}
