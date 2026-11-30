import * as THREE from 'three';
import {coastalReflectionGLSL} from './coastal-reflection.js';
const SEA_Y=-8.35;
const SUN_DIRECTION=new THREE.Vector3(-.35,.1,-.93).normalize();

export function createBiomeOcean(x0, x1, {id, deep, shallow, waveScale = 1}) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uWaveScale: {value:waveScale},
      uSunColor:{value:new THREE.Color(id==='marina'?'#ffd7a6':id==='airshow'?'#f2dec0':'#c6d7ef')},
      uSunDirection: { value: SUN_DIRECTION.clone() },
      uHorizon: { value: new THREE.Color('#f7a28d') },
      uZenith: { value: new THREE.Color('#7d9fb4') },
      uDeep: { value: new THREE.Color(deep) },
      uShallow: { value: new THREE.Color(shallow) },
      uEvening: { value: 0 },
      uSkyMap: { value: null }, uHasSkyMap: { value: 0 },
      uSkyRGBMRange:{value:0},uSkyRadianceResponse:{value:new THREE.Vector4(1,1,1,1)},
      uSkyTexel: { value: new THREE.Vector2(1 / 1774, 1 / 887) },
      uSkyMapping: { value: new THREE.Vector3(0, .64, .27) },
      uBoatTrails: { value: [new THREE.Vector4(0, -500, 1, 0), new THREE.Vector4(0, -500, 1, 0)] },
      ...(id==='marina'?{
        uFacadeBoxes:{value:Array.from({length:4},()=>new THREE.Vector4())},
        uFacadeColours:{value:Array.from({length:4},()=>new THREE.Color())},
        uFacadeCount:{value:0},
      }:{}),
    },
    vertexShader: `
      uniform float uTime, uWaveScale;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * .24 + uTime * .7) * cos(p.z * .31 + uTime * .38) * .075 * uWaveScale;
        p.y += sin(p.x * .59 - p.z * .42 + uTime * .92) * .028 * uWaveScale;
        vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime, uWaveScale;
      uniform vec3 uSunDirection, uSunColor, uHorizon, uZenith, uDeep, uShallow;
      uniform float uEvening;
      uniform sampler2D uSkyMap;
      uniform float uHasSkyMap;
      uniform vec2 uSkyTexel;
      uniform vec3 uSkyMapping;
      uniform vec4 uBoatTrails[2];
      ${id==='marina'?'uniform vec4 uFacadeBoxes[4]; uniform vec3 uFacadeColours[4]; uniform float uFacadeCount;':''}
      varying vec3 vWorld;
      ${coastalReflectionGLSL}
      void main() {
        vec2 p = vWorld.xz;
        float a = dot(p, vec2(.34, .22)) + uTime * .55;
        float b = dot(p, vec2(3.1, .8)) - uTime;
        float c = dot(p, vec2(7.8, 2.4)) + uTime * 1.6;
        float swell=sin(a),surfaceScale=.75+.70*uWaveScale;
        vec3 n = normalize(vec3(
          (cos(a) * .014 + cos(b) * .024 + sin(c) * .007)*surfaceScale,
          1.0,
          (cos(a) * .010 + cos(b) * .010 + cos(c) * .004)*surfaceScale
        ));
        vec3 view = normalize(cameraPosition - vWorld);
        vec3 reflection = reflect(-view, n);
        float fresnel = .11 + .79 * pow(1.0 - max(dot(n, view), 0.0), 3.5);
        float horizon = pow(1.0 - clamp(reflection.y, .0, 1.0), 3.0);
        vec3 sky = mix(uZenith, uHorizon, horizon);
        // Large cloud forms stay coherent while short wind ripples break up
        // sunlight. Warping both at the same strength made closed marble cells.
        vec3 skyReflection = reflect(-view, normalize(mix(vec3(0., 1., 0.), n, .45)));
        if (uHasSkyMap > .5) sky = sampleCoastalReflection(uSkyMap, skyReflection, sky, uSkyTexel, uSkyMapping, .55);
        // Authored bathymetric pigment: a light shore shelf, then the deeper
        // foreground channel. No collision/depth buffer or underwater mesh.
        float bed=sin(p.x*.045+sin(p.y*.065)*.65);
        float shoreDistance=abs(p.y+${id==='marina'?'21.0':id==='airshow'?'34.0':'29.0'}+1.2*bed);
        float depth=clamp(smoothstep(1.5,${id==='marina'?'25.0':id==='airshow'?'37.0':'31.0'},shoreDistance)+.055*bed,0.0,1.0);
        vec3 water=mix(uShallow*.96,uDeep*${id==='airshow'?'.70':'.60'},depth);
        float caustic = pow(max(0.0, sin(p.x * 1.8 + uTime * .18) * sin(p.y * 2.1 - uTime * .13)), 7.0);
        water += vec3(.022, .060, .040) * caustic * (1.0 - depth);
        vec3 colour = mix(water, sky, fresnel * .84);
        ${id==='marina'?`
        // Four static facade proxies, synchronized once with real authored
        // footprints. A stylized water reflection, not SSR or a scene capture.
        if(reflection.z<-.04){
          float facadeRipple=.70+.30*sin(p.y*5.0+swell*.8);
          for(int i=0;i<4;i++){
            if(float(i)<uFacadeCount){
              vec4 facade=uFacadeBoxes[i];
              float travel=(facade.y-vWorld.z)/reflection.z;
              vec2 hit=vec2(vWorld.x+reflection.x*travel,reflection.y*travel);
              float edge=.15+max(travel,0.0)*.004;
              float mask=(1.0-smoothstep(facade.z*.5-edge,facade.z*.5+edge,abs(hit.x-facade.x)))*smoothstep(.35,.65,hit.y)*(1.0-smoothstep(facade.w-.12,facade.w+.30,hit.y))*step(0.0,travel);
              float glazing=step(.72,fract((hit.x-facade.x)*.32+.5))*step(.22,fract(hit.y/2.95));
              vec3 reflectedFacade=mix(uFacadeColours[i]*.72,vec3(.055,.14,.17),glazing*.58);
              colour=mix(colour,reflectedFacade,mask*facadeRipple*(.36+.45*fresnel));
            }
          }
        }`:''}
        float sun = max(0.0, dot(reflection, uSunDirection));
        float sparkle = pow(sun, 320.0) * 2.0 + pow(sun, 30.0) * .12;
        colour += uSunColor * sparkle;
        // Stretch the sunset into a broken path across the small surface ripples.
        float sunTrack = pow(max(dot(normalize(reflection.xz), normalize(uSunDirection.xz)), 0.0), 54.0);
        sunTrack *= exp(-abs(reflection.y - uSunDirection.y) * 6.0);
        float broken = .2 + .8 * pow(max(0.0, sin(p.x * 5.1 + p.y * 7.4 + uTime * .65)), 4.0);
        colour += uSunColor * sunTrack * broken * .18;
        // Kelvin-like wakes stay attached to the physical, moving hulls.
        float wake = 0.0;
        for (int i = 0; i < 2; i++) {
          vec2 delta = p - uBoatTrails[i].xy;
          vec2 direction = normalize(uBoatTrails[i].zw);
          float behind = -dot(delta, direction);
          float across = dot(delta, vec2(-direction.y, direction.x));
          float envelope = smoothstep(1.4, 3.8, behind) * (1.0 - smoothstep(19.0, 37.0, behind));
          float spread = .65 + max(0.0, behind) * .19;
          float edge = exp(-pow((abs(across) - spread) / (.24 + max(0.0, behind) * .018), 2.0));
          float wash = exp(-across * across / (.42 + max(0.0, behind) * .13));
          float broken = .60 + .4 * sin(behind * 3.8 - uTime * 2.4 + across * 2.1);
          wake += envelope * (edge * .43 + wash * .14) * broken;
        }
        colour = mix(colour, vec3(.64, .77, .71), clamp(wake, 0.0, .55));
        float ripple = sin(b+.45*swell); // wind-aligned, gently broken crests
        colour += vec3(.025,.055,.060)*pow(max(ripple,0.0),12.0)*(.18+.82*fresnel)*.34;
        float haze = smoothstep(100.0, 410.0, distance(cameraPosition.xz, p));
        colour = mix(colour, uHorizon * .73 + uZenith * .27, haze * .78);
        colour *= 1.0 - uEvening * .12;
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.DoubleSide,
  });
  const geometry = new THREE.PlaneGeometry(x1 - x0 + 800, 1000, 80, 48);
  geometry.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(geometry, material);
  ocean.position.set((x0 + x1) / 2, SEA_Y, -100);
  ocean.frustumCulled = false;
  ocean.name = `${id}Water`; ocean.userData.environmentId=id;
  // Called once after real Marina facade construction, never each frame.
  const setFacadeReflections=records=>{
    if(id!=='marina')return;
    const used=records.slice(0,4),u=material.uniforms;
    u.uFacadeCount.value=used.length;
    for(const [i,r]of used.entries()){
      u.uFacadeBoxes.value[i].set(r.x,r.z,r.width,r.height+.55);
      u.uFacadeColours.value[i].copy(r.colour);
    }
    material.userData.facadeReflectionSources=used.map(({x,z,width,height,kind})=>({x,z,width,height,kind}));
  };
  return { ocean, material, setFacadeReflections };
}
