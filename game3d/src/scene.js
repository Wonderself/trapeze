import {environmentRadianceGLSL,applyHalfFloatEnvironmentResponse} from './environment-radiance.js';
import {installPosedNormalObserver} from './posed-garment-normals.js';
import * as THREE from 'three';
import {waitForGPUFrame} from './renderer-compile.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { coastalPanoramaGLSL } from './coastal-reflection.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import {environmentProfile,normalizeEnvironmentId} from './environment-profiles.js';
import {createEnvironmentResources} from './environment-resources.js';

// The environment is deliberately local: the skyline's light, the water and
// reflective surfaces all share the same evening rather than unrelated colours.
const INITIAL=environmentProfile('marina');

export function stageQualityProfile(preset, touchScreen=false) {
  if(!['low','balanced','high'].includes(preset))throw new RangeError(`Unknown rendering quality: ${preset}`);
  // Touch devices favour a crisp silhouette over extra shaded pixels. Keep
  // desktop detail and the explicit HIGH bloom choice, with stable budgets
  // rather than oscillating resolution while the player times a release.
  return {preset,maxDpr:preset==='high'?(touchScreen?1.75:2):preset==='balanced'?(touchScreen?1.35:1.5):1,
    pixelBudget:touchScreen?2800000:4000000,bloom:preset==='high',
    shadowSize:preset==='low'?512:preset==='balanced'?(touchScreen?768:1024):touchScreen?1024:2048};
}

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
    uSun: { value: new THREE.Vector3().fromArray(INITIAL.sunDirection) },
    uHorizon: { value: new THREE.Color(INITIAL.horizon) },
    uZenith: { value: new THREE.Color(INITIAL.zenith) },
    uTop: { value: new THREE.Color(INITIAL.skyTop) },
    uLower: { value: new THREE.Color(INITIAL.lowerSky) },
    uSunColor: { value: new THREE.Color(INITIAL.sunColor) },
    uHalo: { value: INITIAL.sunHalo },
    uNoise: { value: cloudNoise() },
    uPanorama: { value: null },
    uPanoramaMix: { value: 0 },
    uPanoramaRotation: { value: 0 },
    uPanoramaHorizon: { value: -1 },
    uPanoramaRGBMRange: { value: 0 },
    uSkyRadianceResponse:{value:new THREE.Vector4(...INITIAL.radianceResponse)},
  };
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    toneMapped: true,
    uniforms,
    vertexShader: `varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      precision highp float;
      varying vec3 vDirection;
      uniform float uTime, uDistrict, uPanoramaMix, uPanoramaRotation, uPanoramaHorizon, uHalo, uPanoramaRGBMRange;
      uniform vec3 uSun, uHorizon, uZenith, uTop, uLower, uSunColor;
      uniform vec4 uSkyRadianceResponse;
      uniform sampler2D uNoise, uPanorama;
      const float PI = 3.14159265359;
      ${coastalPanoramaGLSL}
      ${environmentRadianceGLSL}
      float field(vec2 p) {
        float n = texture2D(uNoise,p).r * .54;
        n += texture2D(uNoise,p * 2.13 + .17).r * .27;
        n += texture2D(uNoise,p * 4.41 + .31).r * .13;
        return n / .94;
      }
      void main() {
        vec3 d = normalize(vDirection);
        // A prepared full-sphere HDR sky replaces the procedural sky exactly.
        // Skip all cloud-noise samples and procedural sun work in this case;
        // keep linear RGBM decode and the same single output conversion.
        if(uPanoramaMix>=1. && uPanoramaHorizon<0.) {
          vec3 mapped=coastalPanoramaCoordinates(d,uPanoramaRotation,uPanoramaHorizon);
          vec4 encoded=texture2D(uPanorama,mapped.xy);
          vec3 radiance=encoded.rgb*(uPanoramaRGBMRange>0.?encoded.a*uPanoramaRGBMRange:1.);
          radiance=environmentRadianceResponse(radiance,uSkyRadianceResponse);
          radiance=mix(radiance,uLower,(1.0-smoothstep(-.35,-.04,d.y)));
          gl_FragColor=vec4(radiance,1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          return;
        }
        float elevation = max(0.0, d.y);
        float towardsSun = max(0.0, dot(d,uSun));
        vec3 upper = mix(uZenith,uTop,smoothstep(.0,.88,elevation));
        vec3 horizon = uHorizon;
        vec3 sky = mix(horizon,upper,pow(smoothstep(-.045,.65,d.y),.63));
        // A warm lower atmosphere and broad scattering halo, not a flat colour.
        sky += uSunColor*uHalo * pow(towardsSun,5.0) * exp(-elevation*3.0);
        sky += uSunColor*uHalo*.6 * pow(towardsSun,35.0);
        float disk = smoothstep(cos(.025),cos(.021),towardsSun);
        sky += uSunColor*4.*uHalo * disk;
        sky += uSunColor*uHalo * pow(towardsSun,400.0);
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
          vec3 cloud = mix(uTop,uSunColor,sunlight*.5);
          cloud = mix(cloud,uHorizon,smoothstep(.52,.62,body)*.42);
          float silver = smoothstep(.48,.55,body)*(1.0-smoothstep(.55,.61,body));
          cloud += uSunColor*.15*silver*sunlight;
          sky = mix(sky,cloud,min(.82,layer*.66+cirrus));
        }
        // An optional authored panorama adds distant coastal detail while the
        // foreground, water, buildings and palms remain real moving geometry.
        if(uPanoramaMix>.001) {
          vec3 panorama=coastalPanoramaCoordinates(d,uPanoramaRotation,uPanoramaHorizon);
          vec4 encoded=texture2D(uPanorama,panorama.xy);
          vec3 coast=environmentRadianceResponse(encoded.rgb*(uPanoramaRGBMRange>0.?encoded.a*uPanoramaRGBMRange:1.),uSkyRadianceResponse);
          float horizonBand=uPanoramaHorizon<0.?1.:(1.0-smoothstep(.30,.76,abs(d.y)))*(1.0-smoothstep(-.40,-.02,d.z))*panorama.z;
          sky=mix(sky,coast,uPanoramaMix*horizonBand);
        }
        sky = mix(sky,uLower,(1.0-smoothstep(-.35,-.04,d.y)));
        gl_FragColor=vec4(sky,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(800, 40, 20), material);
  dome.name = 'showEnvironmentAtmosphere';
  dome.frustumCulled = false;
  dome.renderOrder = -100;
  scene.add(dome);
  return { dome, uniforms,dispose(){dome.removeFromParent();dome.geometry.dispose();material.dispose();uniforms.uNoise.value.dispose();} };
}

const yieldPreparation=()=>new Promise(resolve=>setTimeout(resolve,0));
function aborted(signal){if(signal.aborted)throw new DOMException('Environment intention superseded','AbortError');}
function disposeEnvironmentResource(resource){
  resource.sky?.dispose();resource.sky?.image?.close?.();resource.ibl?.dispose();resource.environment?.dispose();
}
async function rgbmTexture(buffer,signal){
  const blob=new Blob([buffer],{type:'image/webp'});let image;
  if(typeof createImageBitmap==='function')image=await createImageBitmap(blob,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});
  else{
    const url=URL.createObjectURL(blob);image=new Image();
    try{await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(Error('RGBM image decode failed'));image.src=url;});}
    finally{URL.revokeObjectURL(url);}
  }
  if(signal.aborted){image.close?.();aborted(signal);}
  const texture=new THREE.Texture(image);texture.flipY=!image.close;texture.colorSpace=THREE.NoColorSpace;texture.premultiplyAlpha=false;
  texture.wrapS=THREE.RepeatWrapping;texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.generateMipmaps=false;texture.needsUpdate=true;return texture;
}
async function loadEnvironmentResource(renderer,profile,{signal:requestedSignal}){
  const controller=new AbortController(),signal=controller.signal,cancel=()=>controller.abort();
  requestedSignal.addEventListener('abort',cancel,{once:true});if(requestedSignal.aborted)cancel();
  const timeout=setTimeout(cancel,20000);
  let sky,ibl,environment;
  try{
    const results=await Promise.allSettled([profile.sky,profile.lighting].map(async url=>{const response=await fetch(url,{signal});if(!response.ok)throw Error(`Atmosphere HTTP ${response.status}`);return response.arrayBuffer();}));
    const failure=results.find(row=>row.status==='rejected');if(failure)throw failure.reason;
    const skyBuffer=results[0].value,buffer=results[1].value;
    const hash=async bytes=>{const digest=globalThis.crypto?.subtle?await crypto.subtle.digest('SHA-256',bytes):null;return digest?[...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join(''):null;};
    const [sourceSHA256,lightingSHA256]=await Promise.all([hash(skyBuffer),hash(buffer)]);
    aborted(signal);await yieldPreparation();aborted(signal);
    const parsed=new RGBELoader().setDataType(THREE.HalfFloatType).parse(buffer);
    applyHalfFloatEnvironmentResponse(parsed.data,profile.radianceResponse,THREE.DataUtils.fromHalfFloat,THREE.DataUtils.toHalfFloat);
    ibl=new THREE.DataTexture(parsed.data,parsed.width,parsed.height,THREE.RGBAFormat,THREE.HalfFloatType);
    ibl.name=`${profile.id}-linear-IBL512`;ibl.colorSpace=THREE.LinearSRGBColorSpace;ibl.minFilter=ibl.magFilter=THREE.LinearFilter;ibl.generateMipmaps=false;ibl.flipY=true;ibl.mapping=THREE.EquirectangularReflectionMapping;ibl.needsUpdate=true;
    ibl.userData={environmentId:profile.id,sourceUrl:new URL(profile.lighting,document.baseURI).href,sourceSHA256:lightingSHA256,linearRadiance:true,runtimeRadianceResponse:[...profile.radianceResponse],borrowedEnvironment:true};
    sky=await rgbmTexture(skyBuffer,signal);sky.name=`${profile.id}-RGBM2k-linear-atmosphere`;
    sky.userData={environmentId:profile.id,sourceUrl:new URL(profile.sky,document.baseURI).href,sourceSHA256,linearRadiance:false,encoding:'rgbm',rgbmRange:profile.rgbmRange,runtimeRadianceResponse:[...profile.radianceResponse],borrowedEnvironment:true};
    await yieldPreparation();aborted(signal);
    const pmrem=new THREE.PMREMGenerator(renderer),started=performance.now();
    try{environment=pmrem.fromEquirectangular(ibl);}finally{pmrem.dispose();}
    environment.texture.userData={sourceUrl:ibl.userData.sourceUrl,sourceSHA256:lightingSHA256,generatedPMREM:true,sourceDimensions:[parsed.width,parsed.height],runtimeRadianceResponse:[...profile.radianceResponse]};
    const pmremSubmissionMs=performance.now()-started;
    await yieldPreparation();aborted(signal);
    renderer.initTexture(sky);
    return{id:profile.id,sky,ibl,environment,rgbmRange:profile.rgbmRange,pmremSubmissionMs,urls:[profile.sky,profile.lighting]};
  }catch(error){disposeEnvironmentResource({sky,ibl,environment});throw error;}
  finally{clearTimeout(timeout);requestedSignal.removeEventListener('abort',cancel);}
}

const CoastalGrade = {
  name: 'CoastalGrade',
  uniforms: {tDiffuse:{value:null},uAspect:{value:1}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;uniform float uAspect;varying vec2 vUv;
    void main(){
      vec3 c=texture2D(tDiffuse,vUv).rgb;
      float luminance=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(luminance),c,1.13);
      // Very light teal in shade and warm highlights; neutral whites survive.
      float shadows=1.-smoothstep(.02,.34,luminance);
      c+=vec3(-.002,.001,.003)*shadows;
      c*=.98+.035*smoothstep(.08,.80,luminance);
      c+=vec3(.004,.002,-.001)*smoothstep(.35,1.2,luminance);
      vec2 p=vUv-.5;p.x*=min(1.35,uAspect);
      float vignette=1.-smoothstep(.25,.88,length(p))*.075;
      gl_FragColor=vec4(max(vec3(0.),c*vignette),1.);
    }`,
};

// Kept separate from stage/DOM setup so the actual r160 passes and target
// configuration can also be checked without creating a WebGL context.
export function createStagePostprocessing(renderer, scene, camera, {lowfx=false,touchScreen=false,width,height,qualityPreset='high'}) {
  const msaaSamples=!lowfx&&!touchScreen&&renderer.capabilities.isWebGL2?Math.min(2,renderer.capabilities.maxSamples):0;
  const sceneTarget=msaaSamples?new THREE.WebGLRenderTarget(width,height,{type:THREE.HalfFloatType,samples:msaaSamples,depthBuffer:true}):undefined;
  const composer=new EffectComposer(renderer,sceneTarget);
  const scenePass=new RenderPass(scene,camera);composer.addPass(scenePass);
  const bloom=new UnrealBloomPass(new THREE.Vector2(width,height),.09,.46,1.45);
  bloom.enabled=stageQualityProfile(qualityPreset,touchScreen).bloom;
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
      active:!lowfx&&(index<2||bloom.enabled),role:index<2?'scene':'bloom',
      depthBuffer:target.depthBuffer,stencilBuffer:target.stencilBuffer,
      // Texture storage only: excludes driver padding, depth, multisample
      // renderbuffers and the default framebuffer. It is not queried VRAM.
      estimatedColorTextureBytes:target.width*target.height*(target.texture.type===THREE.HalfFloatType?8:target.texture.type===THREE.FloatType?16:4),
    }));
    return {active:!lowfx,antialias:lowfx?'native':msaaSamples?'MSAA2':'FXAA',
      passOrder:composer.passes.map(pass=>labels.get(pass)||pass.constructor.name),
      enabledPasses:lowfx?[]:composer.passes.filter(pass=>pass.enabled).map(pass=>labels.get(pass)||pass.constructor.name),
      outputColorSpace:renderer.outputColorSpace,toneMapping:renderer.toneMapping,exposure:renderer.toneMappingExposure,
      targets,estimatedColorTextureBytes:targets.reduce((sum,target)=>sum+target.estimatedColorTextureBytes,0),
      estimatedActiveColorTextureBytes:targets.filter(target=>target.active).reduce((sum,target)=>sum+target.estimatedColorTextureBytes,0)};
  }
  function setQualityPreset(preset){
    const enabled=stageQualityProfile(preset,touchScreen).bloom;
    if(bloom.enabled&&!enabled)for(const target of bloomTargets)target.dispose();
    bloom.enabled=enabled;
  }
  return {composer,bloom,grade,fxaa,msaaSamples,postprocessing,setQualityPreset};
}

export function createStage(container) {
  const touchScreen=matchMedia('(hover: none), (pointer: coarse)').matches;
  const parameters=new URLSearchParams(location.search),lowfx=parameters.has('lowfx');
  const requested=parameters.get('quality');
  let profile=stageQualityProfile(['low','balanced','high'].includes(requested)?requested:lowfx?'low':touchScreen?'balanced':'high',touchScreen);
  // Photo readback/encoding is owned by the bounded asynchronous photo module.
  // The browser can discard the displayed drawing buffer between frames.
  const renderer=new THREE.WebGLRenderer({antialias:lowfx,powerPreference:'high-performance',preserveDrawingBuffer:false});
  const viewportDprLimit=()=>Math.min(window.devicePixelRatio||1,profile.maxDpr,Math.sqrt(profile.pixelBudget/(innerWidth*innerHeight)));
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
  installPosedNormalObserver(scene);
  scene.background=new THREE.Color(INITIAL.horizon);
  scene.fog=new THREE.FogExp2(INITIAL.fog,INITIAL.fogDensity);
  // Construction has no default biome download. Main prepares the selected
  // show explicitly; a Regatta start never requests a hidden Marina skyline.
  scene.environment=null;
  document.documentElement.dataset.coastalLighting='unprepared';
  const camera=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,1200);
  camera.position.set(-8,5,16);
  const sky=createSky(scene);

  const ambient=new THREE.HemisphereLight(0xa9c3dd,0x293d38,.38);scene.add(ambient);
  const key=new THREE.DirectionalLight(0xffdbad,3.0);
  key.position.set(-36,22,-50);key.castShadow=true;
  key.shadow.mapSize.set(profile.shadowSize,profile.shadowSize);
  Object.assign(key.shadow.camera,{near:1,far:170,left:-15,right:15,top:22,bottom:-18});
  key.shadow.bias=-.00008;key.shadow.normalBias=.008;
  scene.add(key,key.target);
  const rim=new THREE.DirectionalLight(0xffc4a5,.65);rim.position.set(25,18,-35);scene.add(rim);
  const fill=new THREE.DirectionalLight(0xc6dcff,1.25);fill.position.set(18,14,35);scene.add(fill);

  // Hardware coverage AA preserves eyelashes, fingers and fine fabric that a
  // broad post-process filter softens. Phones retain the lighter FXAA path.
  const post=createStagePostprocessing(renderer,scene,camera,{lowfx,touchScreen,width:innerWidth,height:innerHeight,qualityPreset:profile.preset});
  const {composer,grade,fxaa,msaaSamples,postprocessing}=post;
  const sunDirection=new THREE.Vector3().fromArray(INITIAL.sunDirection);
  const coastalSky={environmentId:null,status:'unprepared',projection:'equirectangular',encoding:'rgbm',rgbmRange:0,radianceResponse:new THREE.Vector4(...INITIAL.radianceResponse),sunDirection,waterHorizon:new THREE.Color(INITIAL.horizon),waterZenith:new THREE.Color(INITIAL.zenith),
    texture:null,texelSize:new THREE.Vector2(1/1024,1/512),panoramaMapping:{rotation:0,horizon:-1,strength:1}};
  const palette={sunDirection,sunColor:new THREE.Color(INITIAL.sunColor),horizon:coastalSky.waterHorizon,zenith:coastalSky.waterZenith,water:new THREE.Color(INITIAL.water),deepWater:new THREE.Color(INITIAL.deepWater),shallowWater:new THREE.Color(INITIAL.shallowWater),fog:new THREE.Color(INITIAL.fog)};
  palette.deep=palette.deepWater;palette.shallow=palette.shallowWater;
  let activeId=null,currentProfile=INITIAL,progress=0,wind=0,sceneCalls=0,disposed=false;
  const resources=createEnvironmentResources({load:(id,options)=>loadEnvironmentResource(renderer,environmentProfile(id),options),dispose:disposeEnvironmentResource,
    onChange:state=>{
      if(disposed)return;
      const record=state.records.find(item=>item.id===state.requested),status=record?.status||'unprepared';
      document.documentElement.dataset.environmentReady=status==='ready'?(state.active===state.requested?'ready':'prepared'):status;
      document.documentElement.dataset.stageEnvironment=activeId||state.requested||'';
      document.documentElement.dataset.coastalLighting=status==='ready'&&state.active===state.requested?'ready':status==='error'?'fallback':status==='ready'?'prepared':status;
    }});
  function prepareEnvironment(value){return resources.prepare(normalizeEnvironmentId(value));}
  function setEnvironment(value,context={}){
    const id=normalizeEnvironmentId(value),options=typeof context==='number'?{progress:context}:context||{},state=resources.state();
    // A late old intention must never replace a newer selected show.
    if(id!==activeId&&state.requested!==id)return false;
    const resource=id===activeId?resources.get(id):resources.activate(id);
    if(!resource)return false;
    if(activeId!==id){
      activeId=id;currentProfile=environmentProfile(id);const p=currentProfile;
      scene.userData.environmentId=id;coastalSky.environmentId=id;coastalSky.status='ready';
      palette.sunDirection.fromArray(p.sunDirection).normalize();palette.sunColor.set(p.sunColor);palette.horizon.set(p.horizon);palette.zenith.set(p.zenith);palette.water.set(p.water);palette.deepWater.set(p.deepWater);palette.shallowWater.set(p.shallowWater);palette.fog.set(p.fog);
      scene.background.set(p.horizon);scene.fog.color.set(p.fog);scene.environment=resource.environment.texture;
      ambient.color.set(p.ambientSky);ambient.groundColor.set(p.ambientGround);ambient.intensity=p.ambientIntensity;
      key.color.set(p.keyColor);key.intensity=p.keyIntensity;rim.color.set(p.rimColor);rim.intensity=p.rimIntensity;fill.color.set(p.fillColor);fill.intensity=p.fillIntensity;renderer.toneMappingExposure=p.exposure;
      sky.uniforms.uSun.value.copy(palette.sunDirection);sky.uniforms.uHorizon.value.copy(palette.horizon);sky.uniforms.uZenith.value.copy(palette.zenith);
      sky.uniforms.uTop.value.set(p.skyTop);sky.uniforms.uLower.value.set(p.lowerSky);sky.uniforms.uSunColor.value.set(p.sunColor);sky.uniforms.uHalo.value=p.sunHalo;
      coastalSky.texture=resource.sky;coastalSky.texelSize.set(1/resource.sky.image.width,1/resource.sky.image.height);
      coastalSky.rgbmRange=resource.rgbmRange;sky.uniforms.uPanoramaRGBMRange.value=resource.rgbmRange;
      coastalSky.radianceResponse.fromArray(p.radianceResponse);sky.uniforms.uSkyRadianceResponse.value.copy(coastalSky.radianceResponse);
      sky.uniforms.uPanorama.value=resource.sky;sky.uniforms.uPanoramaMix.value=1;sky.uniforms.uPanoramaRotation.value=0;sky.uniforms.uPanoramaHorizon.value=-1;
      progress=0;wind=0;
    }
    if(Number.isFinite(options.progress))progress=THREE.MathUtils.clamp(options.progress,0,1);
    const incomingWind=typeof options.wind==='number'?options.wind:options.wind?.x;
    if(Number.isFinite(incomingWind))wind=incomingWind;
    scene.fog.density=currentProfile.fogDensity+progress*currentProfile.fogProgress;
    document.documentElement.dataset.coastalLighting='ready';document.documentElement.dataset.environmentReady='ready';document.documentElement.dataset.stageEnvironment=id;
    return true;
  }
  function environmentState(){
    const state=resources.state(),record=state.records.find(item=>item.id===(state.requested||activeId)),resource=resources.get(activeId);
    return{id:activeId,requested:state.requested,status:record?.status||'unprepared',progress,wind,projection:coastalSky.projection,encoding:coastalSky.encoding,rgbmRange:coastalSky.rgbmRange,
      radianceResponse:activeId?[...currentProfile.radianceResponse]:null,sourceAsset:activeId?currentProfile.sourceAsset:null,skyUrl:activeId?currentProfile.sky:null,lightingUrl:activeId?currentProfile.lighting:null,
      residentEnvironments:state.resident,residentCount:state.resident.length,pmremSubmissionMs:resource?.pmremSubmissionMs??null,error:record?.error||null};
  }

  const epoch=performance.now();
  function updateAtmosphere(time=(performance.now()-epoch)/1000,focusX=camera.position.x) {
    sky.uniforms.uTime.value=time;
    sky.uniforms.uDistrict.value=progress;
    sky.dome.position.copy(camera.position);
    // Keep a high quality shadow volume around the visible coastal course.
    const shadowX=Math.round(focusX*16)/16;
    key.target.position.set(shadowX,-3.5,0);
    key.position.copy(palette.sunDirection).multiplyScalar(90).add(key.target.position);
    scene.fog.density=currentProfile.fogDensity+progress*currentProfile.fogProgress;
  }
  // Historical API is progress only. It can never select a biome or restore
  // the old coast on physical-sector boundaries.
  function setDistrict(value){if(activeId)setEnvironment(activeId,{progress:THREE.MathUtils.clamp((Number(value)||0)/3,0,1)});}
  function resize(){
    const w=innerWidth,h=innerHeight;
    maxDpr=viewportDprLimit();
    qualityDpr=maxDpr;
    renderer.setPixelRatio(qualityDpr);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    renderer.setSize(w,h);
    // Size post-processing in physical integer pixels exactly once. This also
    // avoids fractional render targets after an adaptive DPR or orientation change.
    composer.setPixelRatio(1);composer.setSize(renderer.domElement.width,renderer.domElement.height);
    fxaa.material.uniforms.resolution.value.set(1/renderer.domElement.width,1/renderer.domElement.height);
    grade.material.uniforms.uAspect.value=w/h;
  }
  function quality(){return {preset:profile.preset,pixelRatio:qualityDpr,maxPixelRatio:maxDpr,touch:touchScreen,lowfx,antialias:lowfx?'native':msaaSamples?'MSAA2':'FXAA',
    pixelBudget:profile.pixelBudget,bloom:post.bloom.enabled,shadowSize:key.shadow.mapSize.x,adaptive:false,preserveDrawingBuffer:renderer.getContextAttributes().preserveDrawingBuffer,
    viewportSize:[innerWidth,innerHeight],canvasSize:[renderer.domElement.width,renderer.domElement.height],targetSize:[composer.readBuffer.width,composer.readBuffer.height]};}
  function setQualityPreset(preset){
    const next=stageQualityProfile(preset,touchScreen);if(next.preset===profile.preset)return quality();
    profile=next;post.setQualityPreset(preset);
    if(key.shadow.mapSize.x!==profile.shadowSize){key.shadow.map?.dispose();key.shadow.map=null;key.shadow.mapSize.set(profile.shadowSize,profile.shadowSize);renderer.shadowMap.needsUpdate=true;}
    resize();return quality();
  }
  resize();addEventListener('resize',resize);
  renderer.info.autoReset=false;
  scene.onAfterRender=()=>{sceneCalls=renderer.info.render.calls;};
  let beforeRender=null;
  function setBeforeRender(callback){if(callback!==null&&typeof callback!=='function')throw new TypeError('Before-render hook must be a function or null');beforeRender=callback;}
  function render(options={}){
    updateAtmosphere();renderer.info.reset();
    beforeRender?.(options);
    if(lowfx)renderer.render(scene,camera);else composer.render();
  }
  const firstFramePreparation={frames:0,completed:false,elapsedMs:0,programs:0,geometries:0,calls:0,shadowMap:null};
  async function prepareFirstFrame(options={}){
    const {isCurrent=()=>true,...renderOptions}=options;
    if(!isCurrent())return false;
    const started=performance.now();firstFramePreparation.completed=false;
    performance.mark('trapeze-preload-stage-render-start');
    render({...renderOptions,opticalReason:'welcome-preload'});
    firstFramePreparation.frames++;
    const complete=await waitForGPUFrame(renderer,{isCurrent});
    firstFramePreparation.elapsedMs=performance.now()-started;
    firstFramePreparation.programs=renderer.info.programs.length;
    firstFramePreparation.geometries=renderer.info.memory.geometries;
    firstFramePreparation.calls=renderer.info.render.calls;
    firstFramePreparation.shadowMap=key.shadow.map?.uuid||null;
    firstFramePreparation.completed=complete;
    performance.mark('trapeze-preload-stage-render-end');
    return complete;
  }
  function dispose(){beforeRender=null;disposed=true;removeEventListener('resize',resize);scene.environment=null;sky.uniforms.uPanorama.value=null;coastalSky.texture=null;resources.dispose();sky.dispose();for(const pass of composer.passes)pass.dispose?.();composer.dispose();key.shadow.map?.dispose();renderer.dispose();renderer.domElement.remove();}
  return {renderer,scene,camera,composer,key,ambient,rim,fill,render,prepareFirstFrame,firstFramePreparation:()=>({...firstFramePreparation}),get ready(){return resources.ready();},
    calls:()=>sceneCalls,callsTotal:()=>renderer.info.render.calls,
    updateAtmosphere,setBeforeRender,setDistrict,prepareEnvironment,setEnvironment,environmentState,cancelPreparation:resources.cancel,coastalSky,postprocessing,setQualityPreset,quality,palette,dispose};
}
