import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export function createStage(container) {
  // preserveDrawingBuffer: needed so canvas.toBlob() (photo-finish capture) can read back
  // the frame right after it's rendered, instead of a possibly-cleared buffer.
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  const touchScreen = matchMedia('(hover: none), (pointer: coarse)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touchScreen ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.17;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x081426);
  scene.fog = new THREE.FogExp2(0x081426, 0.011);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 400);
  camera.position.set(-8, 6, 12);

  // --- lighting ---
  const ambient = new THREE.HemisphereLight(0xc2d5f2, 0x342331, 0.78);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffefd6, 1.15);
  key.position.set(-12, 26, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1; key.shadow.camera.far = 90;
  key.shadow.camera.left = -40; key.shadow.camera.right = 40;
  key.shadow.camera.top = 40; key.shadow.camera.bottom = -40;
  key.shadow.bias = -0.0008;
  scene.add(key);
  scene.add(key.target);

  // rim / back light — cool edge highlight to separate characters from the dark tent
  const rim = new THREE.DirectionalLight(0x9fcfff, 0.65);
  rim.position.set(16, 12, -16);
  scene.add(rim);
  // warm fill from the ring, lifts shadowed fronts
  const fill = new THREE.DirectionalLight(0xffd4a0, 0.6);
  fill.position.set(6, -4, 14);
  scene.add(fill);

  // --- post-processing (bloom) ---
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.45,  // strength: light around gold and bulbs, readable ivory fabric
    0.65,  // radius
    1.04   // threshold
  );
  composer.addPass(bloom);

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  }
  window.addEventListener('resize', resize);

  // ?lowfx -> skip post-processing (slow GPUs / software rendering fallback)
  const lowfx = new URLSearchParams(location.search).has('lowfx');
  // Draw-call budget (3D-9A). The composer calls renderer.render() several times per frame,
  // so auto-reset would only ever report the last pass. Reset once per frame, then snapshot
  // the counter when the scene itself is done: that gives the SCENE cost (shadow map + main
  // pass), which is the number the < 120 mobile budget is about. The fixed handful of
  // fullscreen bloom quads that follow are post-processing, not scene complexity.
  renderer.info.autoReset = false;
  let sceneCalls = 0;
  scene.onAfterRender = () => { sceneCalls = renderer.info.render.calls; };
  const render = lowfx
    ? () => { renderer.info.reset(); renderer.render(scene, camera); }
    : () => { renderer.info.reset(); composer.render(); };
  const calls = () => sceneCalls;
  const callsTotal = () => renderer.info.render.calls;
  return { renderer, scene, camera, composer, key, ambient, rim, fill, render, calls, callsTotal };
}
