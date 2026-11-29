import * as THREE from 'three';

// Three photographed CC0 surfaces. Nine shared uploads serve the whole coast;
// geometry UVs are in metres so a large wall never stretches one tiny tile.
const packs = new Map(), pending = [];
let state = 'idle';
const mark = value => {
  state = value;
  if (typeof document !== 'undefined') document.documentElement.dataset.coastalTextures = value;
};
export function coastalSurface(name) {
  if (packs.has(name)) return packs.get(name);
  mark('loading');
  const loader = new THREE.TextureLoader();
  const load = (channel, colour = false) => {
    let done;
    const promise = new Promise(resolve => { done = resolve; });
    const texture = loader.load(`./textures/coast/${name}-${channel}.webp`, () => done(true), undefined, () => done(false));
    texture.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 4;
    pending.push(promise); return texture;
  };
  const arm = load('arm');
  const result = {map: load('albedo', true), normalMap: load('normal'),
    roughnessMap: arm, aoMap: arm, aoMapIntensity: .55,
    normalScale: new THREE.Vector2(name === 'timber' ? .65 : .36, name === 'timber' ? .65 : .36)};
  packs.set(name, result); return result;
}
export async function coastalSurfacesReady() {
  const results = await Promise.all(pending);
  mark(results.every(Boolean) ? 'ready' : 'fallback'); return results.every(Boolean);
}
export function coastalSurfaceState() { return {state, packs: packs.size, textures: packs.size * 3}; }

export function physicalSurfaceUV(geometry, metres = 2) {
  const p = geometry.attributes.position, n = geometry.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
    if (y >= x && y >= z) { uv[i * 2] = p.getX(i) / metres; uv[i * 2 + 1] = p.getZ(i) / metres; }
    else if (x > z) { uv[i * 2] = p.getZ(i) / metres; uv[i * 2 + 1] = p.getY(i) / metres; }
    else { uv[i * 2] = p.getX(i) / metres; uv[i * 2 + 1] = p.getY(i) / metres; }
  }
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return geometry;
}

// Recessed window interiors: view-dependent depth, ceiling/floor, curtains and
// a quiet lamp. The room is contained within its real pane UV; no extra pass.
export function interiorGlass(material, {warm = false, worldCells = false} = {}) {
  material.onBeforeCompile = shader => {
    shader.uniforms.coastRoomWarm = {value: warm ? 1 : 0};
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      varying vec2 coastPane; varying vec3 coastWorld; varying vec3 coastNormal;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      coastPane=uv; coastWorld=(modelMatrix*vec4(position,1.)).xyz;
      coastNormal=normalize(mat3(modelMatrix)*normal);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 coastPane; varying vec3 coastWorld; varying vec3 coastNormal;
      uniform float coastRoomWarm;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 cn=normalize(coastNormal), eye=normalize(cameraPosition-coastWorld);
      vec2 pane=${worldCells ? 'fract(vec2(abs(cn.x)>abs(cn.z)?coastWorld.z:coastWorld.x,coastWorld.y)/vec2(2.2,2.55))' : 'coastPane'};
      vec2 parallax=abs(cn.z)>abs(cn.x)?eye.xy:eye.zy;
      vec2 room=pane-parallax*.115/max(.25,abs(dot(cn,eye)));
      float edge=min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y));
      float reveal=smoothstep(.015,.09,edge);
      float floorLine=smoothstep(.22,.24,room.y);
      vec3 interior=mix(vec3(.13,.13,.12),vec3(.27,.28,.26),floorLine);
      interior*=.56+.44*smoothstep(0.,.7,room.y);
      float curtain=(1.-smoothstep(.08,.22,room.x))+smoothstep(.80,.94,room.x);
      interior=mix(interior,vec3(.25,.27,.25)*(.82+.18*sin(room.x*170.)),clamp(curtain,0.,1.));
      float lamp=exp(-length((room-vec2(.72,.52))*vec2(10.,18.)));
      interior+=vec3(.45,.23,.07)*lamp*(.2+.8*coastRoomWarm);
      diffuseColor.rgb=mix(diffuseColor.rgb*.40,interior,reveal*.72);
      totalEmissiveRadiance+=vec3(.10,.052,.018)*lamp*coastRoomWarm;`);
  };
  material.customProgramCacheKey = () => `coastal-interior-1-${Number(warm)}-${Number(worldCells)}`;
  return material;
}
