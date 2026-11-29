import * as THREE from 'three';
import {createHero, poseHero} from './player.js';
import {prepareCharacterSurfaces} from './character-surfaces.js';
import {RectAreaLightUniformsLib} from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

// These are photographs of the exact in-game rigs, not separate character art.
// One temporary WebGL context lights both close-ups; the title screen keeps only
// two small 2D canvases afterwards, with no extra per-frame rendering cost.
let initialized;
export function initCharacterSelect() {
  if (initialized) return initialized;
  const canvases = [...document.querySelectorAll('canvas[data-portrait]')];
  if (!canvases.length) return Promise.resolve();
  document.documentElement.dataset.portraits='loading';
  initialized = (async () => {
    const textures = await prepareCharacterSurfaces();
    document.documentElement.dataset.characterTextureCount = String(textures.loaded);
    document.documentElement.dataset.characterTextures = textures.loaded===6 && textures.failed?.length===0 ? 'ready' : 'fallback';
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    renderPortraits(canvases);
  })();
  return initialized;
}

function renderPortraits(canvases) {
  let renderer, environment, pmrem;
  try {
    renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .98;
    renderer.setClearColor(0x000000,0);
    // Broad studio reflections support the same PBR skin/cloth used in play.
    // Direct cast shadows would exaggerate small nose/lip relief in a close-up.
    renderer.shadowMap.enabled = false;
    RectAreaLightUniformsLib.init();
    pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment(renderer);
    environment = pmrem.fromScene(room,.04);
    room.dispose();
    for (const canvas of canvases) {
      const char = canvas.dataset.portrait;
      const hero = createHero(char);
      poseHero(hero,0,'idle',0,{phase:'idle',holding:false});
      hero.rotation.y = char === 'claire' ? -0.24 : 0.11;
      hero.updateMatrixWorld(true);
      const rig = hero.userData.skeleton;
      // Claire keeps a slight three-quarter angle so her real ponytail reads;
      // the articulated eyes meet the lens without replacing any face artwork.
      if (rig?.head) rig.head.rotation.y += char==='claire' ? .04 : -hero.rotation.y;
      if(char==='claire')for(const eye of hero.userData.eyes||[])eye.rotation.y += .16;
      hero.updateMatrixWorld(true);
      const size = rig?.size || 1;
      const rawFocus = new THREE.Vector3(...(hero.userData.portraitFocus || [0,1.32,.02]));
      const focus = hero.userData.portraitTarget
        ? hero.userData.portraitTarget.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,-.045*size,0))
        : rig?.body ? rig.body.localToWorld(rawFocus) : rawFocus;
      const scale = hero.userData.portraitScale || 1;
      const frameHeight = .68 * size * scale;
      const width = 640, height = 800;
      const camera = new THREE.PerspectiveCamera(24,width/height,.1,10);
      const distance = frameHeight/(2*Math.tan(THREE.MathUtils.degToRad(12)));
      camera.position.copy(focus).add(new THREE.Vector3(0,.025*size,distance));
      camera.lookAt(focus);
      const scene = new THREE.Scene();
      scene.environment = environment.texture;
      scene.add(hero);
      scene.add(new THREE.HemisphereLight(0xfff4e9,0x293c61,.16));
      const key = new THREE.RectAreaLight(0xffece0,3.8,2.0,2.5);
      key.position.copy(focus).add(new THREE.Vector3(-2.4,1.1,2.0));
      key.lookAt(focus);scene.add(key);
      const fill = new THREE.RectAreaLight(0xc6d7e4,.48,3,3);
      fill.position.copy(focus).add(new THREE.Vector3(2,.4,2.2));
      fill.lookAt(focus);scene.add(fill);
      const rim = new THREE.DirectionalLight(char==='claire'?0xffb39b:0x91d5ef,.8);
      rim.position.copy(focus).add(new THREE.Vector3(1.8,1.6,-2));scene.add(rim);
      renderer.setSize(width,height,false);
      renderer.render(scene,camera);
      canvas.width=width;canvas.height=height;
      const context=canvas.getContext('2d');
      context.drawImage(renderer.domElement,0,0,width,height);
      canvas.dataset.rendered='true';
      canvas.dataset.source='game-model';
      canvas.dataset.character=char;
      canvas.dataset.textureCount=document.documentElement.dataset.characterTextureCount;
      const sources=portraitSources(hero);
      canvas.dataset.faceSource=sources.face;
      canvas.dataset.surfaceSource=sources.surface;
      canvas.dataset.hairSource=sources.hair;
      scene.clear();
    }
    document.documentElement.dataset.portraits='ready';
  } catch(error) {
    document.documentElement.dataset.portraits='unavailable';
    console.warn('Character portrait rendering unavailable',error);
  } finally {
    environment?.dispose(); pmrem?.dispose();
    if(renderer){renderer.dispose();renderer.forceContextLoss();}
  }
}

// QA records the maps actually attached to this photographed rig, not merely
// files that happened to download while a fallback material stayed visible.
function portraitSources(hero) {
  const sources={face:'',surface:'',hair:''};
  const mapPath=map=>{
    const image=map?.image;
    const url=image?.currentSrc||image?.src;
    return url ? new URL(url,document.baseURI).pathname : '';
  };
  hero.traverse(object=>{
    if(!object.isMesh)return;
    const materials=Array.isArray(object.material)?object.material:[object.material];
    for(const material of materials){
      if(material.userData.surfaceKind==='face'){
        sources.face=mapPath(material.map);sources.surface=mapPath(material.normalMap);
      }else if(material.userData.surfaceKind==='native-hair')sources.hair=mapPath(material.map);
    }
  });
  return sources;
}
