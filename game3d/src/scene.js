import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { coastalPanoramaGLSL } from './coastal-reflection.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

// The environment is deliberately local: the skyline's light, the water and
// reflective surfaces all share the same evening rather than unrelated colours.
const HORIZON = '#f7a28d', ZENITH = '#7995bd';
const DISTANT_HAZE = '#a3a0ad';
const SUN = new THREE.Vector3(-0.35, 0.10, -0.93).normalize();

function cloudNoise() {
  const size = 128, bytes = new Uint8Array(size * size * 4);
  let seed = 4327;
  for (let i = 0; i < size * size; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const value = seed >>> 24;
    bytes.set([value, value, value, 255], i * 4);
  }
  const texture = new THREE.DataTexture(bytes, size, size, THREE.RGBAFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function createSky(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uDistrict: { value: 0 },
    uSun: { value: SUN },
    uHorizon: { value: new THREE.Color(HORIZON) },
    uZenith: { value: new THREE.Color(ZENITH) },
    uNoise: { value: cloudNoise() },
    uPanorama: { value: null },
    uPanoramaMix: { value: 0 },
    uPanoramaRotation: { value: 0 },
    uPanoramaHorizon: { value: 0.5 },
  };
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    toneMapped: false,
    uniforms,
    vertexShader: `varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      precision highp float;
      varying vec3 vDirection;
      uniform float uTime, uDistrict, uPanoramaMix, uPanoramaRotation, uPanoramaHorizon;
      uniform vec3 uSun, uHorizon, uZenith;
      uniform sampler2D uNoise, uPanorama;
      const float PI = 3.14159265359;
      ${coastalPanoramaGLSL}
      float field(vec2 p) {
        float n = texture2D(uNoise,p).r * .54;
        n += texture2D(uNoise,p * 2.13 + .17).r * .27;
        n += texture2D(uNoise,p * 4.41 + .31).r * .13;
        return n / .94;
      }
      void main() {
        vec3 d = normalize(vDirection);
        float elevation = max(0.0, d.y);
        float towardsSun = max(0.0, dot(d,uSun));
        vec3 upper = mix(uZenith,vec3(.12,.14,.28),smoothstep(.0,.88,elevation));
        vec3 horizon = mix(uHorizon,vec3(.66,.39,.52),uDistrict*.35);
        vec3 sky = mix(horizon,upper,pow(smoothstep(-.045,.65,d.y),.63));
        // A warm lower atmosphere and broad scattering halo, not a flat colour.
        sky += vec3(.29,.10,.035) * pow(towardsSun,5.0) * exp(-elevation*3.0);
        sky += vec3(.32,.13,.055) * pow(towardsSun,35.0);
        float disk = smoothstep(cos(.025),cos(.021),towardsSun);
        sky += vec3(2.9,1.7,.78) * disk;
        sky += vec3(.26,.08,.025) * pow(towardsSun,400.0);
        // Two distant layers of softly wind-sheared maritime cloud.
        if(d.y > .015 && d.y < .84) {
          vec2 plane = d.xz / (d.y + .12);
          vec2 drift = vec2(uTime*.00013,uTime*.000025);
          float body = field(plane*vec2(.021,.032)+drift);
          float wisps = field(plane*vec2(.047,.026)-drift*.7+vec2(.36,.19));
          float layer = smoothstep(.48,.69,body);
          layer *= smoothstep(.02,.12,d.y)*(1.0-smoothstep(.55,.82,d.y));
          float cirrus = smoothstep(.55,.76,wisps)*.20;
          cirrus *= smoothstep(.1,.3,d.y)*(1.0-smoothstep(.58,.82,d.y));
          float sunlight = pow(towardsSun,5.0);
          vec3 cloud = mix(vec3(.32,.31,.43),vec3(.91,.58,.38),sunlight);
          cloud = mix(cloud,vec3(.76,.66,.64),smoothstep(.52,.62,body)*.42);
          float silver = smoothstep(.48,.55,body)*(1.0-smoothstep(.55,.61,body));
          cloud += vec3(.32,.18,.08)*silver*sunlight;
          sky = mix(sky,cloud,min(.82,layer*.66+cirrus));
        }
        // An optional authored panorama adds distant coastal detail while the
        // foreground, water, buildings and palms remain real moving geometry.
        if(uPanoramaMix>.001) {
          vec3 panorama=coastalPanoramaCoordinates(d,uPanoramaRotation,uPanoramaHorizon);
          vec3 coast=texture2D(uPanorama,panorama.xy).rgb;
          float horizonBand=(1.0-smoothstep(.30,.76,abs(d.y)))*(1.0-smoothstep(-.40,-.02,d.z))*panorama.z;
          sky=mix(sky,coast,uPanoramaMix*horizonBand);
        }
        sky = mix(sky,vec3(.095,.17,.23),(1.0-smoothstep(-.25,.02,d.y)));
        gl_FragColor=vec4(sky,1.0);
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(800, 40, 20), material);
  dome.name = 'coastalAtmosphere';
  dome.frustumCulled = false;
  dome.renderOrder = -100;
  scene.add(dome);
  return { dome, uniforms };
}

function reflectionEnvironment() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0,0,0,128);
  gradient.addColorStop(0,'#354767'); gradient.addColorStop(.33,ZENITH);
  gradient.addColorStop(.50,HORIZON); gradient.addColorStop(.58,'#5d7d88');
  gradient.addColorStop(1,'#152c3b');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,256,128);
  const halo=ctx.createRadialGradient(51,60,1,51,60,22);
  halo.addColorStop(0,'rgba(255,228,178,1)');halo.addColorStop(.20,'rgba(255,202,153,.9)');halo.addColorStop(1,'rgba(255,170,128,0)');
  ctx.fillStyle=halo;ctx.fillRect(20,25,65,65);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.mapping=THREE.EquirectangularReflectionMapping;
  return map;
}

const CoastalGrade = {
  name: 'CoastalGrade',
  uniforms: {tDiffuse:{value:null},uAspect:{value:1}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;uniform float uAspect;varying vec2 vUv;
    void main(){
      vec3 c=texture2D(tDiffuse,vUv).rgb;
      float luminance=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(luminance),c,1.025);
      // Very light teal in shade and warm highlights; neutral whites survive.
      float shadows=1.-smoothstep(.02,.34,luminance);
      c+=vec3(-.002,.001,.003)*shadows;
      c*=.96+.06*smoothstep(.08,.80,luminance);
      c+=vec3(.004,.002,-.001)*smoothstep(.35,1.2,luminance);
      vec2 p=vUv-.5;p.x*=min(1.35,uAspect);
      float vignette=1.-smoothstep(.25,.88,length(p))*.13;
      gl_FragColor=vec4(max(vec3(0.),c*vignette),1.);
    }`,
};

// Kept separate from stage/DOM setup so the actual r160 passes and target
// configuration can also be checked without creating a WebGL context.
export function createStagePostprocessing(renderer, scene, camera, {lowfx=false,touchScreen=false,width,height}) {
  const msaaSamples=!lowfx&&!touchScreen&&renderer.capabilities.isWebGL2?Math.min(2,renderer.capabilities.maxSamples):0;
  const sceneTarget=msaaSamples?new THREE.WebGLRenderTarget(width,height,{type:THREE.HalfFloatType,samples:msaaSamples,depthBuffer:true}):undefined;
  const composer=new EffectComposer(renderer,sceneTarget);
  const scenePass=new RenderPass(scene,camera);composer.addPass(scenePass);
  const bloom=new UnrealBloomPass(new THREE.Vector2(width,height),.16,.46,1.38);
  const bloomTargets=[bloom.renderTargetBright,...bloom.renderTargetsHorizontal,...bloom.renderTargetsVertical];
  // These eleven targets only receive full-screen quads. r160 otherwise gives
  // them depth attachments by default; configure them before the first render.
  for(const target of bloomTargets){target.depthBuffer=false;target.stencilBuffer=false;}
  composer.addPass(bloom);
  const grade=new ShaderPass(CoastalGrade);composer.addPass(grade);
  // OutputPass applies ACES and linear-to-sRGB once. FXAA's luminance test
  // expects that display-space image, including on the touch/no-MSAA path.
  const output=new OutputPass();composer.addPass(output);
  const fxaa=new ShaderPass(FXAAShader);fxaa.enabled=msaaSamples===0;composer.addPass(fxaa);
  const labels=new Map([[scenePass,'RenderPass'],[bloom,'UnrealBloomPass'],[grade,'CoastalGrade'],[output,'OutputPass'],[fxaa,'FXAA']]);
  function postprocessing(){
    const targets=[composer.renderTarget1,composer.renderTarget2,...bloomTargets].map((target,index)=>({
      name:index<2?`composer-${index+1}`:target.texture.name,
      width:target.width,height:target.height,type:target.texture.type,samples:target.samples,
      depthBuffer:target.depthBuffer,stencilBuffer:target.stencilBuffer,
      // Texture storage only: excludes driver padding, depth, multisample
      // renderbuffers and the default framebuffer. It is not queried VRAM.
      estimatedColorTextureBytes:target.width*target.height*(target.texture.type===THREE.HalfFloatType?8:target.texture.type===THREE.FloatType?16:4),
    }));
    return {active:!lowfx,antialias:lowfx?'native':msaaSamples?'MSAA2':'FXAA',
      passOrder:composer.passes.map(pass=>labels.get(pass)||pass.constructor.name),
      enabledPasses:lowfx?[]:composer.passes.filter(pass=>pass.enabled).map(pass=>labels.get(pass)||pass.constructor.name),
      outputColorSpace:renderer.outputColorSpace,toneMapping:renderer.toneMapping,exposure:renderer.toneMappingExposure,
      targets,estimatedColorTextureBytes:targets.reduce((sum,target)=>sum+target.estimatedColorTextureBytes,0)};
  }
  return {composer,bloom,grade,fxaa,msaaSamples,postprocessing};
}

export function createStage(container) {
  const touchScreen=matchMedia('(hover: none), (pointer: coarse)').matches;
  const lowfx=new URLSearchParams(location.search).has('lowfx');
  const renderer=new THREE.WebGLRenderer({antialias:lowfx,powerPreference:'high-performance',preserveDrawingBuffer:true});
  const modestDevice=touchScreen&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4);
  const pixelBudget=touchScreen?2800000:4000000;
  const viewportDprLimit=()=>Math.min(window.devicePixelRatio||1,touchScreen?(modestDevice?1.5:2):2,Math.sqrt(pixelBudget/(innerWidth*innerHeight)));
  let maxDpr=viewportDprLimit(),qualityDpr=maxDpr;
  renderer.setPixelRatio(qualityDpr);
  renderer.setSize(innerWidth,innerHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.03;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(HORIZON);
  scene.fog=new THREE.FogExp2(DISTANT_HAZE,.0022);
  scene.environment=reflectionEnvironment();
  const lightingReady=new Promise(resolve=>new RGBELoader().load('./textures/coast/dusk-light.hdr',texture=>{
    const pmrem=new THREE.PMREMGenerator(renderer);
    const environment=pmrem.fromEquirectangular(texture);
    scene.environment=environment.texture;
    texture.dispose();pmrem.dispose();
    document.documentElement.dataset.coastalLighting='ready';resolve(true);
  },undefined,()=>{document.documentElement.dataset.coastalLighting='fallback';resolve(false);}));
  document.documentElement.dataset.coastalLighting='loading';
  const camera=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,1200);
  camera.position.set(-8,5,16);
  const sky=createSky(scene);

  const ambient=new THREE.HemisphereLight(0xa9c3dd,0x293d38,.38);scene.add(ambient);
  const key=new THREE.DirectionalLight(0xffdbad,3.0);
  key.position.set(-36,22,-50);key.castShadow=true;
  key.shadow.mapSize.set(touchScreen?1024:2048,touchScreen?1024:2048);
  Object.assign(key.shadow.camera,{near:1,far:170,left:-15,right:15,top:22,bottom:-18});
  key.shadow.bias=-.00008;key.shadow.normalBias=.008;
  scene.add(key,key.target);
  const rim=new THREE.DirectionalLight(0xffc4a5,.65);rim.position.set(25,18,-35);scene.add(rim);
  const fill=new THREE.DirectionalLight(0xc6dcff,1.25);fill.position.set(18,14,35);scene.add(fill);

  // Hardware coverage AA preserves eyelashes, fingers and fine fabric that a
  // broad post-process filter softens. Phones retain the lighter FXAA path.
  const {composer,grade,fxaa,msaaSamples,postprocessing}=createStagePostprocessing(renderer,scene,camera,{lowfx,touchScreen,width:innerWidth,height:innerHeight});
  const coastalSky={sunDirection:SUN,waterHorizon:new THREE.Color(HORIZON),waterZenith:new THREE.Color(ZENITH),
    texture:null,texelSize:new THREE.Vector2(1/1774,1/887),panoramaMapping:{rotation:0,horizon:.64,strength:.96}};
  let district=0,districtTarget=0,sceneCalls=0;
  // Ground the two title-scene acrobats without adding another light or a
  // full-screen AO pass. Airborne characters deliberately get no fake shadow.
  const contactActors=[],contactBounds=new THREE.Box3();
  const contactCanvas=document.createElement('canvas');contactCanvas.width=contactCanvas.height=128;
  const contactCtx=contactCanvas.getContext('2d');
  const contactGradient=contactCtx.createRadialGradient(64,64,2,64,64,62);
  contactGradient.addColorStop(0,'rgba(255,255,255,.85)');
  contactGradient.addColorStop(.34,'rgba(255,255,255,.45)');
  contactGradient.addColorStop(1,'rgba(255,255,255,0)');
  contactCtx.fillStyle=contactGradient;contactCtx.fillRect(0,0,128,128);
  const contactMap=new THREE.CanvasTexture(contactCanvas);
  const contactMaterial=new THREE.MeshBasicMaterial({color:0x233640,map:contactMap,transparent:true,opacity:.48,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const contactGeometry=new THREE.PlaneGeometry(1.2,.82);
  function updateContacts(){
    if(!contactActors.length)scene.traverse(object=>{
      if(object.userData.char&&Number.isFinite(object.userData.standingY)){
        const shadow=new THREE.Mesh(contactGeometry,contactMaterial);
        shadow.rotation.x=-Math.PI/2;shadow.renderOrder=2;scene.add(shadow);
        contactActors.push({actor:object,shadow});
      }
    });
    for(const {actor,shadow} of contactActors){
      let visible=true,parent=actor;
      while(parent){if(!parent.visible){visible=false;break;}parent=parent.parent;}
      shadow.visible=visible;
      if(visible){contactBounds.setFromObject(actor);shadow.position.set(actor.position.x,contactBounds.min.y+.015,actor.position.z);}
    }
  }

  const epoch=performance.now();
  let previousRender=0,frameSum=0,frameSamples=0,lastQualityChange=epoch;
  let viewportWidth=innerWidth,viewportHeight=innerHeight;
  function adaptQuality(now){
    const interval=now-previousRender;previousRender=now;
    // Ignore suspended tabs and the test harness's intentional render pauses.
    if(!touchScreen||interval<4||interval>500)return;
    frameSum+=interval;frameSamples++;
    if(frameSamples<90||now-lastQualityChange<8000)return;
    const average=frameSum/frameSamples;frameSum=0;frameSamples=0;
    const minimumDpr=Math.min(.85,maxDpr*.7);
    const next=THREE.MathUtils.clamp(average>30?qualityDpr-.15:average<18?qualityDpr+.10:qualityDpr,minimumDpr,maxDpr);
    if(Math.abs(next-qualityDpr)>.04){qualityDpr=next;resize();lastQualityChange=now;}
  }
  function updateAtmosphere(time=(performance.now()-epoch)/1000,focusX=camera.position.x) {
    sky.uniforms.uTime.value=time;
    district+=(districtTarget-district)*.025;
    sky.uniforms.uDistrict.value=district;
    sky.dome.position.copy(camera.position);
    // Keep a high quality shadow volume around the visible coastal course.
    const shadowX=Math.round(focusX*16)/16;
    key.target.position.set(shadowX,-3.5,0);
    key.position.set(shadowX-36,22,-50);
    scene.fog.density=.0022+district*.00035;
  }
  function setDistrict(value){districtTarget=THREE.MathUtils.clamp((Number(value)||0)/3,0,1);}
  function setPanorama(url,{rotation=0,horizon=.64,strength=.96}={}){
    return new Promise(resolve=>new THREE.TextureLoader().load(url,texture=>{
      texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=THREE.RepeatWrapping;
      texture.mapping=THREE.EquirectangularReflectionMapping;
      coastalSky.texture=texture;
      coastalSky.texelSize.set(1/texture.image.width,1/texture.image.height);
      Object.assign(coastalSky.panoramaMapping,{rotation,horizon,strength});
      texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
      sky.uniforms.uPanorama.value=texture;sky.uniforms.uPanoramaMix.value=strength;
      sky.uniforms.uPanoramaRotation.value=rotation;sky.uniforms.uPanoramaHorizon.value=horizon;
      resolve(true);
    },undefined,()=>resolve(false)));
  }
  function resize(){
    const w=innerWidth,h=innerHeight,relativeQuality=qualityDpr/maxDpr;
    if(w!==viewportWidth||h!==viewportHeight){frameSum=0;frameSamples=0;previousRender=0;lastQualityChange=performance.now();viewportWidth=w;viewportHeight=h;}
    maxDpr=viewportDprLimit();
    qualityDpr=THREE.MathUtils.clamp(maxDpr*relativeQuality,Math.min(.85,maxDpr*.7),maxDpr);
    renderer.setPixelRatio(qualityDpr);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    renderer.setSize(w,h);
    // Size post-processing in physical integer pixels exactly once. This also
    // avoids fractional render targets after an adaptive DPR or orientation change.
    composer.setPixelRatio(1);composer.setSize(renderer.domElement.width,renderer.domElement.height);
    fxaa.material.uniforms.resolution.value.set(1/renderer.domElement.width,1/renderer.domElement.height);
    grade.material.uniforms.uAspect.value=w/h;
  }
  resize();addEventListener('resize',resize);
  // The authored horizon is part of the shipped scene, cached with the game.
  const panoramaReady=setPanorama('./sky/coastal-dusk.webp',{strength:.74});
  renderer.info.autoReset=false;
  scene.onAfterRender=()=>{sceneCalls=renderer.info.render.calls;};
  function render(){
    adaptQuality(performance.now());updateAtmosphere();updateContacts();renderer.info.reset();
    if(lowfx)renderer.render(scene,camera);else composer.render();
  }
  return {renderer,scene,camera,composer,key,ambient,rim,fill,render,ready:Promise.all([lightingReady,panoramaReady]),
    calls:()=>sceneCalls,callsTotal:()=>renderer.info.render.calls,
    updateAtmosphere,setDistrict,setPanorama,coastalSky,postprocessing,
    quality:()=>({pixelRatio:qualityDpr,maxPixelRatio:maxDpr,touch:touchScreen,lowfx,antialias:lowfx?'native':msaaSamples?'MSAA2':'FXAA',pixelBudget,viewportSize:[innerWidth,innerHeight],canvasSize:[renderer.domElement.width,renderer.domElement.height],targetSize:[composer.readBuffer.width,composer.readBuffer.height]}),
    palette:{sunDirection:SUN,horizon:coastalSky.waterHorizon,zenith:coastalSky.waterZenith}};
}
