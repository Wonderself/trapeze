// Read-only projection helpers for QA. Coordinates are CSS pixels, regardless
// of canvas DPR. Use actual mesh vertices for final evidence, or a world Box3
// for a fast conservative camera-fit estimate. These functions do not render.
function rectangle(points, width, height) {
  if (!points.length) return null;
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (const point of points) {
    const x = (point.x + 1) * width / 2, y = (1 - point.y) * height / 2;
    left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  return {left, top, right, bottom, width: right - left, height: bottom - top,
    maxExtent: Math.max(right - left, bottom - top),
    clipped: left < 0 || top < 0 || right > width || bottom > height,
    behindCamera: points.some(point => point.z < -1 || point.z > 1), samples: points.length};
}

export function projectWorldBounds(box, camera, width, height) {
  camera.updateMatrixWorld(true);
  const points = [];
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    points.push(box.min.clone().set(x, y, z).project(camera));
  }
  return rectangle(points, width, height);
}

export function measureObjectScreen(object, camera, width, height) {
  object.updateWorldMatrix(true, true); camera.updateMatrixWorld(true);
  const points = [], vertex = object.position.clone();
  object.traverseVisible(mesh => {
    if (!mesh.isMesh || !mesh.geometry?.attributes.position) return;
    const count = mesh.geometry.attributes.position.count;
    for (let index = 0; index < count; index++) {
      // getVertexPosition also applies the actual hand morph and, when present,
      // skeletal deformation. A raw geometry Box3 would miss those changes.
      if (mesh.getVertexPosition) mesh.getVertexPosition(index, vertex);
      else vertex.fromBufferAttribute(mesh.geometry.attributes.position, index);
      points.push(vertex.clone().applyMatrix4(mesh.matrixWorld).project(camera));
    }
  });
  return rectangle(points, width, height);
}

export function rectanglesOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}
