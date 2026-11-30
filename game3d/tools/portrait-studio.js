import {installPosedNormalObserver} from '../src/posed-garment-normals.js';
// OFFLINE AUTHORING ONLY. Never imported by the game or character selection.
import * as THREE from 'three';
import {createHero, poseHero, inspectOpticalLOD} from '../src/player.js';
import {prepareCharacterSurfaces} from '../src/character-surfaces.js';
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
    document.documentElement.dataset.characterTextures = textures.loaded===textures.expected && textures.failed?.length===0 ? 'ready' : 'fallback';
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
    renderer.toneMappingExposure = .95;
    renderer.setClearColor(0x000000,0);
    // One static photographic setup: a large softbox plus a softly filtered
    // cast key. Unlike the old all-around white studio, lids, nose and collar
    // receive real contact/shadow depth. This renderer is destroyed afterwards.
    renderer.shadowMap.enabled = true;renderer.shadowMap.type=THREE.VSMShadowMap;
    RectAreaLightUniformsLib.init();
    pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment(renderer);
    environment = pmrem.fromScene(room,.04);
    room.dispose();
    for (const canvas of canvases) {
      const char = canvas.dataset.portrait;
      const hero = createHero(char,{opticalDetail:'high'});
      // The offline close-up has a tightly framed 2048 shadow map. Let the
      // actual nose, jaw, collar and fabric receive it; a cast-only human
      // stays artificially flat even in an otherwise photographic studio.
      hero.traverse(object=>{
        if(!object.isMesh)return;
        const materials=Array.isArray(object.material)?object.material:[object.material];
        const optical=materials.every(material=>material.transparent&&material.opacity<.1);
        object.receiveShadow=!optical;
        if(optical)object.castShadow=false;
      });
      hero.rotation.y = char === 'claire' ? -0.30 : 0.28;
      poseHero(hero,0,'idle',0,{phase:'idle',holding:false});
      hero.updateMatrixWorld(true);
      const rig = hero.userData.skeleton;
      // Claire keeps a slight three-quarter angle so her real ponytail reads;
      // the articulated eyes meet the lens without replacing any face artwork.
      if (rig?.head) rig.head.rotation.y += char==='claire' ? .08 : -.08;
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
      camera.position.copy(focus).add(new THREE.Vector3(0,.14*size,distance));
      camera.lookAt(focus);
      // Meet a real lens near eye height, with a tiny off-axis focus. Moving
      // the iris on its sphere lets the native upper lid cover it naturally.
      hero.updateMatrixWorld(true);
      const eyeTarget=camera.position.clone().add(new THREE.Vector3(char==='claire'?-.025:.025,-.010,0));
      for(const eye of hero.userData.eyes||[]){const p=eye.parent.worldToLocal(eyeTarget.clone());eye.rotation.set(THREE.MathUtils.clamp(-Math.atan2(p.y,Math.hypot(p.x,p.z)),-.16,.16),THREE.MathUtils.clamp(Math.atan2(p.x,p.z),-.23,.23),0);}
      const materials=new Set();hero.traverse(object=>{if(object.material)for(const m of Array.isArray(object.material)?object.material:[object.material])materials.add(m);});
      for(const material of materials)if(typeof material.envMapIntensity==='number')material.envMapIntensity*=.55;
      const scene = new THREE.Scene();
      installPosedNormalObserver(scene);
      scene.environment = environment.texture;
      scene.add(hero);
      scene.add(new THREE.HemisphereLight(0xfff4e9,0x293c61,.10));
      const key = new THREE.RectAreaLight(0xffece0,1.0,1.6,2.0);
      key.position.copy(focus).add(new THREE.Vector3(-1.8,1.4,2.2));
      key.lookAt(focus);scene.add(key);
      const castKey=new THREE.DirectionalLight(0xffebdb,1.65);castKey.position.copy(focus).add(new THREE.Vector3(-1.8,1.4,2.2));castKey.target.position.copy(focus);scene.add(castKey,castKey.target);
      castKey.castShadow=true;castKey.shadow.mapSize.set(2048,2048);castKey.shadow.camera.left=-.7;castKey.shadow.camera.right=.7;castKey.shadow.camera.top=.7;castKey.shadow.camera.bottom=-.7;castKey.shadow.camera.near=.1;castKey.shadow.camera.far=8;
      castKey.shadow.bias=-.00002;castKey.shadow.normalBias=.0005;castKey.shadow.radius=3;castKey.shadow.blurSamples=8;
      const fill = new THREE.RectAreaLight(0xc6d7e4,.65,3,3);
      fill.position.copy(focus).add(new THREE.Vector3(2,.4,2.2));
      fill.lookAt(focus);scene.add(fill);
      const rim = new THREE.DirectionalLight(char==='claire'?0xffb39b:0x91d5ef,.8);
      rim.position.copy(focus).add(new THREE.Vector3(1.8,1.6,-2));scene.add(rim);
      renderer.setSize(width,height,false);
      const opticalState=inspectOpticalLOD(hero);
      if(opticalState?.level!=='high')throw new Error('Portrait requires actual HIGH optical geometry');
      renderer.render(scene,camera);
      canvas.width=width;canvas.height=height;
      const context=canvas.getContext('2d');
      context.drawImage(renderer.domElement,0,0,width,height);
      canvas.dataset.rendered='true';
      canvas.dataset.source='game-model';
      canvas.dataset.opticalDetail=opticalState.level;
      canvas.dataset.opticalPolicy='offline-explicit-high';
      canvas.dataset.character=char;
      canvas.dataset.textureCount=document.documentElement.dataset.characterTextureCount;
      const sources=portraitSources(hero);
      canvas.dataset.faceSource=sources.face;
      canvas.dataset.surfaceSource=sources.surface;
      canvas.dataset.hairSource=sources.hair;
      canvas.dataset.garmentSources=JSON.stringify(sources.garments);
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
  const sources={face:'',surface:'',hair:'',garments:{}};
  const mapPath=map=>{
    const image=map?.image;
    const url=image?.currentSrc||image?.src;
    if(!url)return '';
    const source=new URL(url,document.baseURI);
    return source.pathname+source.search;
  };
  hero.traverse(object=>{
    if(!object.isMesh)return;
    const materials=Array.isArray(object.material)?object.material:[object.material];
    for(const material of materials){
      if(material.userData.surfaceKind==='face'){
        sources.face=mapPath(material.map);sources.surface=mapPath(material.normalMap);
      }else if(material.userData.surfaceKind==='native-hair')sources.hair=mapPath(material.map);
      else if(material.userData.surfaceKind==='native-garment')sources.garments[material.userData.garment]=mapPath(material.map);
    }
  });
  return sources;
}
