import * as THREE from 'three';

// Authored on device, with no network request or external texture licence.
// Fine mineral variation belongs in the material, not in more skyline meshes.
export function createCoastalFinish() {
  const size = 128;
  const albedo = new Uint8Array(size * size * 4);
  const relief = new Uint8Array(size * size * 4);
  let seed = 7319;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4;
    const grain = random() - .5;
    const mineral = Math.sin(x * .13 + Math.sin(y * .08)) * Math.sin(y * .17) * .7;
    const value = Math.round(239 + grain * 8 + mineral * 2);
    albedo.set([value, value - 1, value - 3, 255], i);
    const height = Math.round(128 + grain * 36 + mineral * 6);
    relief.set([height, height, height, 255], i);
  }
  const texture = (data, colour = false) => {
    const map = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    if (colour) map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.magFilter = THREE.LinearFilter;
    map.generateMipmaps = true; map.anisotropy = 4; map.needsUpdate = true;
    return map;
  };
  return { map: texture(albedo, true), bumpMap: texture(relief), bumpScale: .018, roughness: .89 };
}
