import * as THREE from 'three';

// These are scenery responses, never contacts, collectibles or physics inputs.
// The caller owns the borrowed boats/flock. This controller owns only its two
// small instance batches, and restores its bird shader hook on disposal.
const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const smooth = value => { const u = clamp(value, 0, 1); return u * u * (3 - 2 * u); };
const pulse = (age, duration) => age >= 0 && age < duration ? Math.sin(Math.PI * age / duration) ** 2 : 0;
const validPoint = p => p && [p.x, p.y, p.z].every(Number.isFinite);
const point = v => ({ x: v.x, y: v.y, z: v.z });
const PROFILES = Object.freeze({
  marina: { altitude: -1.2, depth: -24, radius: 12, birdRate: .14, fish: 1, fishHeight: 1.35, signature: 'quay-gulls-and-harbour-yield' },
  airshow: { altitude: 10.5, depth: -31, radius: 16, birdRate: .11, fish: 2, fishHeight: 1.8, signature: 'gorge-thermal-and-silver-leaps' },
  regatta: { altitude: .8, depth: -26, radius: 15, birdRate: .13, fish: 3, fishHeight: 1.6, signature: 'paired-tack-and-flying-fish' },
});

function fishGeometry() {
  const p = [], n = [], c = [], indices = [], sides = 8;
  const rings = [[-.38, .025], [-.27, .09], [-.08, .13], [.14, .115], [.31, .065], [.40, .01]];
  for (const [x, radius] of rings) for (let j = 0; j < sides; j++) {
    const a = j / sides * TAU;
    p.push(x, Math.cos(a) * radius, Math.sin(a) * radius * .64);
    n.push(0, Math.cos(a), Math.sin(a));
    // A dark back and pale belly read as a fish, rather than a bright pickup.
    const colour = new THREE.Color(Math.cos(a) > 0 ? '#527b7d' : '#d7ddd0');
    c.push(colour.r, colour.g, colour.b);
  }
  for (let i = 1; i < rings.length; i++) for (let j = 0; j < sides; j++) {
    const a = (i - 1) * sides + j, b = (i - 1) * sides + (j + 1) % sides;
    indices.push(a, a + sides, b, b, a + sides, b + sides);
  }
  const tail = p.length / 3;
  p.push(-.33, 0, 0, -.58, .17, 0, -.50, 0, 0, -.58, -.17, 0);
  n.push(0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1);
  for (let i = 0; i < 4; i++) c.push(.29, .43, .42);
  indices.push(tail, tail + 1, tail + 2, tail, tail + 2, tail + 3);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  geometry.setIndex(indices); geometry.computeVertexNormals(); geometry.computeBoundingSphere();
  return geometry;
}

function attachWingbeats(birds, count) {
  const mesh = birds?.mesh, geometry = mesh?.geometry, material = mesh?.material;
  if (!geometry || !material || Array.isArray(material)) return null;
  const previousAttribute = geometry.getAttribute('lifeWing');
  const previousCompile = material.onBeforeCompile, previousKey = material.customProgramCacheKey;
  const phases = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
  phases.setUsage(THREE.DynamicDrawUsage); geometry.setAttribute('lifeWing', phases);
  const time = { value: 0 };
  material.onBeforeCompile = function (shader, renderer) {
    previousCompile.call(this, shader, renderer);
    shader.uniforms.uEnvironmentLifeTime = time;
    shader.vertexShader = `uniform float uEnvironmentLifeTime;\nattribute vec3 lifeWing;\n${shader.vertexShader}`;
    shader.vertexShader = shader.vertexShader.replace('#include <beginnormal_vertex>', `
      #include <beginnormal_vertex>
      float lifeNormalAngle = sign(position.x) * smoothstep(.08, .72, abs(position.x)) * lifeWing.y * (.08 + .34 * sin(uEnvironmentLifeTime * 7.4 + lifeWing.x));
      float lifeNormalX = objectNormal.x;
      objectNormal.x = cos(lifeNormalAngle) * lifeNormalX - sin(lifeNormalAngle) * objectNormal.y;
      objectNormal.y = sin(lifeNormalAngle) * lifeNormalX + cos(lifeNormalAngle) * objectNormal.y;
    `);
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float lifeReach = smoothstep(.08, .72, abs(position.x));
      float lifeBeat = sin(uEnvironmentLifeTime * 7.4 + lifeWing.x);
      float lifeAngle = sign(position.x) * lifeReach * lifeWing.y * (.08 + .34 * lifeBeat);
      float lifeX = transformed.x;
      transformed.x = cos(lifeAngle) * lifeX - sin(lifeAngle) * transformed.y;
      transformed.y = sin(lifeAngle) * lifeX + cos(lifeAngle) * transformed.y;
      transformed.x *= 1.0 - lifeWing.z * lifeReach * .78;
      transformed.z -= abs(position.x) * lifeWing.z * .35;
    `);
  };
  material.customProgramCacheKey = function () { return `${previousKey.call(this)}|environment-life-wings-v1`; };
  material.needsUpdate = true;
  return {
    time, phases,
    dispose() {
      if (previousAttribute) geometry.setAttribute('lifeWing', previousAttribute); else geometry.deleteAttribute('lifeWing');
      material.onBeforeCompile = previousCompile; material.customProgramCacheKey = previousKey; material.needsUpdate = true;
    },
  };
}

/** Bounded local activity for one resident environment, in unchanged world metres.
 * events: createCoastInteractions output ({id,type,time,active,position}).
 * boatTrails is a stable pair of Vector4(x,z,headingX,headingZ), suitable for
 * the biome ocean's existing uBoatTrails uniform: it adds no wake mesh/pass.
 */
export function createEnvironmentLife({ environmentId = 'marina', group, boats = [], birds = null, route, seaY = -8.35 } = {}) {
  if (!group?.isObject3D) throw new TypeError('Environment life needs its owning group');
  if (!route || !Number.isFinite(route.startX) || !Number.isFinite(route.endX) || route.endX <= route.startX) throw new TypeError('Environment life needs a finite route');
  const id = PROFILES[environmentId] ? environmentId : 'marina', profile = PROFILES[id];
  const ownGroup = new THREE.Group(); ownGroup.name = `${id}-local-life`; group.add(ownGroup);
  const dummy = new THREE.Object3D(), matrix = new THREE.Matrix4();
  const fishMaterial = new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: .58, metalness: .08, side: THREE.DoubleSide });
  const fish = new THREE.InstancedMesh(fishGeometry(), fishMaterial, 3); fish.name = `${id}-leaping-fish`; fish.frustumCulled = false; fish.count = 0;
  const sprayMaterial = new THREE.MeshBasicMaterial({ color: '#d4e2dd', transparent: true, opacity: .32, depthWrite: false });
  const spray = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(.085), sprayMaterial, 9); spray.name = `${id}-fish-spray`; spray.frustumCulled = false; spray.count = 0;
  fish.instanceMatrix.setUsage(THREE.DynamicDrawUsage); spray.instanceMatrix.setUsage(THREE.DynamicDrawUsage); ownGroup.add(fish, spray);
  const birdCount = Math.min(6, birds?.mesh?.count ?? birds?.vectors?.length ?? 0);
  const birdPositions = birds?.vectors ?? Array.from({ length: birdCount }, () => new THREE.Vector3());
  const wings = attachWingbeats(birds, birdCount);
  const borrowedBoats = boats.filter(b => b?.group?.isObject3D).map((b, i) => ({
    ...b, phase: Number.isFinite(b.phase) ? b.phase : i * .81,
    baseX: Number.isFinite(b.baseX) ? b.baseX : b.group.position.x,
    baseZ: Number.isFinite(b.baseZ) ? b.baseZ : b.group.position.z,
    baseYaw: Number.isFinite(b.baseYaw) ? b.baseYaw : b.group.rotation.y,
    scale: Number.isFinite(b.scale) ? b.scale : b.group.scale.x,
    // The landmark and all moored boats retain their real anchors.
    transit: b.transit === true && !b.main,
    velocity: new THREE.Vector3(), reactionAt: -Infinity, reactionSide: 1,
  }));
  const mobileBoats = borrowedBoats.filter(b => b.transit).slice(0, 2);
  for (const boat of borrowedBoats) if (boat.transit && !mobileBoats.includes(boat)) boat.transit = false;
  const boatTrails = [new THREE.Vector4(0, -500, 1, 0), new THREE.Vector4(0, -500, 1, 0)];
  const moored = borrowedBoats.filter(b => !b.transit);
  const reactions = Array.from({ length: birdCount }, () => ({ at: -Infinity, duration: 4.6, strength: 0, kind: null }));
  const jumps = Array.from({ length: 3 }, () => ({ at: -Infinity, x: 0, z: -13, direction: 1, height: 1, duration: 1.25, delay: 0 }));
  const seen = new Set(), eventKeys = [], recent = [], counts = { release: 0, catch: 0, low: 0, water: 0 };
  const span = route.endX - route.startX;
  let time = 0, lastTime = null, wind = 0, disposed = false, lastFish = -Infinity;
  let fishTotal = 0, boatYields = 0, birdResponses = 0, signatureAt = -Infinity, signatureCount = 0, lastEvent = null;

  function acceptEvent(event, context) {
    if (!event || !Object.hasOwn(counts, event.type) || !Number.isFinite(event.time) || !validPoint(event.position)) return;
    const key = `${event.id ?? ''}:${event.time}:${event.type}`;
    if (seen.has(key)) return;
    seen.add(key); eventKeys.push(key); if (eventKeys.length > 32) seen.delete(eventKeys.shift());
    counts[event.type]++; lastEvent = { type: event.type, time: event.time, active: event.active, id: event.id, position: point(event.position) };
    recent.push(lastEvent); if (recent.length > 8) recent.shift();
    // Prefer the nearest two actual individuals; never spawn a replacement
    // bird at the athlete or turn a bird into an object to catch.
    const focus = event.position.x - 24;
    let nearest = -1, next = -1, d1 = Infinity, d2 = Infinity;
    for (let i = 0; i < birdCount; i++) {
      const d = Math.abs(birdPositions[i].x - focus);
      if (d < d1) { next = nearest; d2 = d1; nearest = i; d1 = d; } else if (d < d2) { next = i; d2 = d; }
    }
    if (event.type !== 'release' || (counts.release % 3 === 1)) {
      for (const i of [nearest, next]) if (i >= 0 && Math.abs(birdPositions[i].x - focus) < 65) {
        reactions[i].at = event.time; reactions[i].strength = event.type === 'water' ? 1.25 : event.type === 'low' ? 1 : .65;
        reactions[i].kind = event.type; birdResponses++;
      }
    }
    if (event.type === 'water' || event.type === 'low' || id === 'regatta' && event.type === 'catch' && counts.catch % 3 === 0) {
      for (const boat of mobileBoats) if (Math.abs(boat.group.position.x - focus) < 52) {
        boat.reactionAt = event.time; boat.reactionSide = boat.group.position.x < focus ? -1 : 1; boatYields++;
      }
    }
    // Authored cadence, independent of frame count. A missed GRAB and a chosen
    // DIVE both produce the same genuine water response through the event API.
    const signature = event.type === 'catch' && counts.catch % (id === 'marina' ? 4 : id === 'airshow' ? 3 : 5) === 1;
    if (signature) { signatureAt = event.time; signatureCount++; }
    const leap = event.type === 'low' || event.type === 'water' || signature;
    if (leap && event.time - lastFish >= 4.5) {
      lastFish = event.time;
      const direction = Number.isFinite(context.velocity?.x) && context.velocity.x < 0 ? -1 : 1;
      for (let i = 0; i < profile.fish; i++) {
        Object.assign(jumps[i], { at: event.time, x: event.position.x - 16.5 + i * .62, z: -13.5 - i * .6, direction,
          height: profile.fishHeight + i * .13, duration: 1.2 + i * .05, delay: i * .17 });
        fishTotal++;
      }
    }
  }

  function updateBoats(t) {
    const windHeel = clamp(wind / 4, -1, 1);
    for (const boat of borrowedBoats) {
      const p = boat.group.position, r = boat.group.rotation, age = t - boat.reactionAt;
      const response = pulse(age, 7), responseD = age >= 0 && age < 7 ? Math.sin(2 * Math.PI * age / 7) * Math.PI / 7 : 0;
      if (boat.transit) {
        const radius = Math.min(id === 'regatta' ? 17 : 12, span / 9), speed = id === 'regatta' ? .041 : .034;
        const a = t * speed + boat.phase;
        p.x = boat.baseX + Math.sin(a) * radius + response * boat.reactionSide * 2;
        p.z = Math.min(-12, boat.baseZ - 3.3 - Math.cos(a) * 1.5 - response * 2.4);
        boat.velocity.set(Math.cos(a) * radius * speed + responseD * boat.reactionSide * 2, 0, Math.sin(a) * 1.5 * speed - responseD * 2.4);
        r.y = Math.atan2(boat.velocity.x, boat.velocity.z);
      } else {
        p.x = boat.baseX; p.z = boat.baseZ; boat.velocity.set(0, 0, 0);
        r.y = boat.baseYaw + Math.sin(t * .18 + boat.phase) * .009;
      }
      p.y = seaY + .10 + Math.sin(t * .68 + boat.phase) * .035;
      r.x = Math.cos(t * .39 + boat.phase) * .008;
      r.z = Math.sin(t * .55 + boat.phase) * .009 + windHeel * (boat.main ? .006 : .018);
      boat.group.updateMatrix();
    }
    for (let i = 0; i < boatTrails.length; i++) {
      const boat = mobileBoats[i];
      if (!boat || boat.velocity.lengthSq() < .0025) { boatTrails[i].set(0, -500, 1, 0); continue; }
      const length = boat.velocity.length();
      boatTrails[i].set(boat.group.position.x, boat.group.position.z, boat.velocity.x / length, boat.velocity.z / length);
    }
  }

  function updateBirds(t, callBorrowed = true) {
    if (!birdCount) return;
    // The borrowed implementation may update its own common animation state;
    // there is exactly one call, and our matrices/vectors are the final poses.
    if (callBorrowed) birds.update?.(t, (route.startX + route.endX) / 2);
    if (wings) wings.time.value = t;
    for (let i = 0; i < birdCount; i++) {
      const phase = i * 1.71, a = t * profile.birdRate + phase;
      const anchor = route.startX + span * (i + .5) / birdCount - 27;
      const reaction = reactions[i], response = pulse(t - reaction.at, reaction.duration) * reaction.strength;
      const sig = id === 'airshow' ? pulse(t - signatureAt - i * .10, 7) : 0;
      const p = birdPositions[i];
      p.set(anchor + Math.sin(a) * profile.radius, profile.altitude + i % 2 * 2.5 + Math.sin(a * .71) * 1.5,
        profile.depth - i % 3 * 2.4 + Math.cos(a) * 3);
      p.x += response * (i % 2 ? -3 : 3); p.y += response * 3.4 + sig * 4.5; p.z -= response * 3;
      let perch = 0;
      // Actual deck contact on a borrowed moored hull, never an invented
      // floating ledge. Flight/landing blends are smooth and event-responsive.
      if (id === 'marina' && i % 3 === 0 && moored.length) {
        const boat = moored[(i / 3) % moored.length], cycle = (t + i * 4.7) % 42;
        perch = cycle < 18 ? 1 : cycle < 22 ? 1 - smooth((cycle - 18) / 4) : cycle > 38 ? smooth((cycle - 38) / 4) : 0;
        perch *= 1 - clamp(response * 1.5, 0, 1);
        dummy.position.set(.65, .40 + .04 / boat.scale, -1.4).applyMatrix4(boat.group.matrix);
        p.lerp(dummy.position, perch);
      }
      const vx = Math.cos(a) * profile.radius * profile.birdRate, vz = -Math.sin(a) * 3 * profile.birdRate;
      const heading = Math.atan2(vx, vz), bank = Math.sin(a) * .30 + response * (i % 2 ? -.28 : .28);
      dummy.position.copy(p); dummy.rotation.set(-.035 + sig * .12, heading, bank * (1 - perch));
      dummy.scale.setScalar((id === 'airshow' ? 1.12 : .86) * (1 - perch * .05)); dummy.updateMatrix();
      birds.mesh?.setMatrixAt(i, dummy.matrix);
      if (wings) {
        const beatBurst = ((t + i * .37) % 6 < 1.65 || response > .1) ? 1 : .14;
        wings.phases.setXYZ(i, phase, beatBurst * (1 - perch), perch);
      }
    }
    if (birds.mesh) birds.mesh.instanceMatrix.needsUpdate = true;
    if (wings) wings.phases.needsUpdate = true;
  }

  function updateFish(t) {
    let count = 0, drops = 0;
    for (let i = 0; i < jumps.length; i++) {
      const jump = jumps[i], age = t - jump.at - jump.delay, u = age / jump.duration;
      if (u < 0 || u > 1) continue;
      const distance = id === 'regatta' ? 2.5 : 1.9;
      const x = jump.x + jump.direction * distance * u, y = seaY + .09 + Math.sin(u * Math.PI) * jump.height;
      const vy = Math.cos(u * Math.PI) * Math.PI * jump.height / jump.duration;
      dummy.position.set(x, y, jump.z - Math.sin(u * Math.PI) * .24);
      dummy.rotation.set(0, jump.direction < 0 ? Math.PI : 0, Math.atan2(vy, distance / jump.duration));
      dummy.scale.setScalar(.95 + i * .06); dummy.updateMatrix(); fish.setMatrixAt(count++, dummy.matrix);
      // A few short droplets on re-entry, not conspicuous closed white rings.
      if (u > .77) for (let j = 0; j < 3; j++) {
        const s = (u - .77) / .23, a = j * TAU / 3 + i;
        dummy.position.set(jump.x + jump.direction * distance + Math.cos(a) * s * .45,
          seaY + .12 + Math.sin(s * Math.PI) * .36, jump.z + Math.sin(a) * s * .45);
        dummy.rotation.set(a, s * 2, a * .7); dummy.scale.setScalar((1 - s) * .6);
        dummy.updateMatrix(); spray.setMatrixAt(drops++, dummy.matrix);
      }
    }
    fish.count = count; spray.count = drops;
    if (count) fish.instanceMatrix.needsUpdate = true;
    if (drops) spray.instanceMatrix.needsUpdate = true;
  }

  function update(t, context = {}, events = []) {
    if (disposed || !Number.isFinite(t) || context.mode && context.mode !== 'playing') return;
    if (lastTime !== null && t < lastTime - .01) {
      // New run/retry clocks can reset; no old flock panic or fish is replayed.
      seen.clear(); eventKeys.length = 0; lastFish = -Infinity; signatureAt = -Infinity;
      for (const reaction of reactions) reaction.at = -Infinity;
      for (const jump of jumps) jump.at = -Infinity;
      for (const boat of mobileBoats) boat.reactionAt = -Infinity;
    }
    time = t; wind = Number.isFinite(context.wind) ? context.wind : 0;
    // Establish actual positions before choosing the nearest individuals on the
    // first frame, then react using this same frame's native event coordinates.
    if (lastTime === null && events.length) { updateBoats(t); updateBirds(t, false); }
    for (const event of events) acceptEvent(event, context);
    updateBoats(t); updateBirds(t); updateFish(t); lastTime = t;
  }

  function inspect() {
    const instances = mesh => {
      const positions = [];
      for (let i = 0; i < mesh.count; i++) { mesh.getMatrixAt(i, matrix); positions.push(point(new THREE.Vector3().setFromMatrixPosition(matrix))); }
      return positions;
    };
    return {
      environmentId: id, disposed, time, wind, counts: { ...counts }, recent: recent.map(e => ({ ...e, position: { ...e.position } })),
      lastEvent: lastEvent ? { ...lastEvent, position: { ...lastEvent.position } } : null,
      signature: { kind: profile.signature, count: signatureCount, active: pulse(time - signatureAt, 7) > 0 },
      boats: borrowedBoats.map(b => ({ main: !!b.main, transit: b.transit, anchor: { x: b.baseX, z: b.baseZ }, position: point(b.group.position),
        yaw: b.group.rotation.y, velocity: point(b.velocity), reacting: pulse(time - b.reactionAt, 7) > 0 })),
      birds: birdPositions.slice(0, birdCount).map((p, i) => ({ ...point(p), reacting: pulse(time - reactions[i].at, reactions[i].duration) > 0,
        perched: wings ? wings.phases.getZ(i) > .95 : false, wingbeat: wings ? wings.phases.getY(i) : null })),
      fish: instances(fish), spray: instances(spray), boatTrails: boatTrails.map(v => v.toArray()),
      totals: { fishLeaps: fishTotal, boatYields, birdResponses },
      resources: { ownedMeshes: disposed ? 0 : 2, ownedGeometries: disposed ? 0 : 2, ownedMaterials: disposed ? 0 : 2, fishCapacity: 3, sprayCapacity: 9,
        birdCapacity: birdCount, navigationCapacity: mobileBoats.length, historyCapacity: 8, dedupCapacity: 32, networkAssets: 0 },
    };
  }

  function dispose() {
    if (disposed) return; disposed = true;
    wings?.dispose();
    for (const mesh of [fish, spray]) { mesh.count = 0; mesh.geometry.dispose(); mesh.material.dispose(); mesh.dispose(); }
    ownGroup.removeFromParent(); ownGroup.clear();
    for (const v of boatTrails) v.set(0, -500, 1, 0);
  }
  return { update, inspect, dispose, group: ownGroup, boatTrails };
}
