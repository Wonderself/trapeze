import * as THREE from 'three';

// A foreground gantry may cross the acrobat on the higher freestyle arcs.
// Supports and already-departed rig parts can fade. The current grip/receiver
// stays opaque; no athlete, bar, cable or physical course transform is changed.
export function createSupportOcclusion(camera, supports = []) {
  const entries = supports.map(({mesh, label, eligible}, index) => {
    const original = mesh.material;
    const material = original.clone();
    material.transparent = true;
    mesh.material = material;
    return {mesh, material, eligible, label: label || `support-${index}`, alpha: 1};
  });
  const ray = new THREE.Raycaster(), origin = new THREE.Vector3();
  const centre = new THREE.Vector3(), direction = new THREE.Vector3();
  const points = Array.from({length: 16}, () => new THREE.Vector3());
  let blockers = [], sampled = 0;

  function restore() {
    blockers = []; sampled = 0;
    for (const entry of entries) {
      entry.alpha = entry.material.opacity = 1;
      entry.material.depthWrite = true;
    }
  }

  function update(subject, dt, {enabled = true} = {}) {
    if (!enabled || !subject?.visible || !subject.userData?.skeleton) {
      restore(); return;
    }
    const rig = subject.userData.skeleton;
    subject.updateWorldMatrix(true, true);
    camera.getWorldPosition(origin);
    if (subject.userData.motionRig?.com) centre.fromArray(subject.userData.motionRig.com);
    else subject.getWorldPosition(centre);
    let count = 0;
    const add = (node, x = 0, y = 0, z = 0) => {
      if (node && count < points.length) {
        points[count++].set(x, y, z); node.localToWorld(points[count - 1]);
      }
    };
    add(rig.head, 0, .16, .015);
    add(rig.torso, 0, .30, .025);
    add(rig.pelvis, 0, .12, 0);
    for (const field of ['shoulders', 'elbows', 'knees', 'ankles']) {
      for (const node of rig[field] || []) add(node);
    }
    points[count++].copy(centre);
    const available = new Set(entries.filter(entry => !entry.eligible || entry.eligible()));
    const nearby = entries.filter(entry => {
      entry.mesh.updateWorldMatrix(true, false);
      return available.has(entry) && Math.abs(entry.mesh.matrixWorld.elements[12] - centre.x) < 8;
    });
    const meshes = nearby.map(entry => entry.mesh), hit = new Set();
    for (let i = 0; i < count; i++) {
      direction.copy(points[i]).sub(origin);
      const distance = direction.length();
      if (distance < .2) continue;
      ray.set(origin, direction.multiplyScalar(1 / distance));
      ray.near = .05; ray.far = distance - .10;
      for (const intersection of ray.intersectObjects(meshes, false)) hit.add(intersection.object);
    }
    sampled = count;
    blockers = nearby.filter(entry => hit.has(entry.mesh)).map(entry => entry.label);
    const elapsed = Math.max(0, Math.min(.05, Number.isFinite(dt) ? dt : 0));
    for (const entry of entries) {
      // The game changes the receiving bar's material as its role changes.
      // Preserve that authored colour while keeping fading local to this mesh.
      if (entry.mesh.material !== entry.material) {
        entry.material.copy(entry.mesh.material);
        entry.material.transparent = true;
        entry.mesh.material = entry.material;
      }
      if (!available.has(entry)) {
        entry.alpha = entry.material.opacity = 1;
        entry.material.depthWrite = true;
        continue;
      }
      const target = hit.has(entry.mesh) ? .14 : 1;
      const rate = target < entry.alpha ? 32 : 8;
      entry.alpha += (target - entry.alpha) * (1 - Math.exp(-rate * elapsed));
      if (Math.abs(entry.alpha - target) < .001) entry.alpha = target;
      entry.material.opacity = entry.alpha;
      entry.material.depthWrite = entry.alpha > .995;
    }
  }

  function inspect() {
    return {registered: entries.length, sampled, blocked: [...blockers],
      faded: entries.filter(entry => entry.alpha < .995).map(entry => ({label: entry.label, opacity: entry.alpha})),
      minimumOpacity: Math.min(1, ...entries.map(entry => entry.alpha))};
  }

  return {update, reset: restore, inspect};
}
