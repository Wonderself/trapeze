import {environmentRadianceGLSL} from './environment-radiance.js';
// Sky and water must use exactly the same projection. New environment packs
// contain full 360-degree HDR-derived skies. horizon=-1 explicitly selects
// equirectangular projection in the existing vec3 mapping contract; nonnegative
// values retain compatibility with the historical forward-hemisphere photo.
export const coastalPanoramaGLSL = `
vec3 coastalPanoramaCoordinates(vec3 direction,float rotation,float horizon) {
  if(horizon<0.){
    // Identical to Three r160 common.glsl equirectUv, including PMREM input.
    float u=fract(.5+atan(direction.z,direction.x)/6.28318530718+rotation);
    float v=.5+asin(clamp(direction.y,-1.,1.))/3.14159265359;
    return vec3(u,clamp(v,.001,.999),1.);
  }
  float u=.5+atan(direction.x,-direction.z)/6.28318530718*2.0+rotation;
  float v=asin(clamp(direction.y,-1.,1.))/3.14159265359*2.5+1.-horizon;
  float edge=smoothstep(.005,.045,u)*(1.-smoothstep(.955,.995,u));
  return vec3(clamp(u,.005,.995),clamp(v,.005,.995),edge);
}
`;

// Runtime HDR samples are already linear radiance (legacy sRGB textures were
// hardware decoded too). Do not apply pow(2.2): OutputPass performs display
// conversion after lighting and the water's Fresnel mix.
export const coastalReflectionGLSL = coastalPanoramaGLSL + environmentRadianceGLSL + `
uniform float uSkyRGBMRange;
uniform vec4 uSkyRadianceResponse;
vec3 sampleEnvironmentRadiance(sampler2D skyMap,vec2 uv){
  vec4 encoded=texture2D(skyMap,uv);
  return environmentRadianceResponse(encoded.rgb*(uSkyRGBMRange>0.?encoded.a*uSkyRGBMRange:1.),uSkyRadianceResponse);
}
vec3 sampleCoastalReflection(
  sampler2D skyMap, vec3 reflectedDirection, vec3 fallbackSky,
  vec2 skyTexel, vec3 panoramaMapping, float roughness
) {
  vec3 direction=normalize(reflectedDirection);
  vec3 panorama=coastalPanoramaCoordinates(direction,panoramaMapping.x,panoramaMapping.y);
  vec2 uv=panorama.xy;
  vec2 spread=skyTexel*(1.5+clamp(roughness,0.,1.)*32.0);
  vec3 reflected=sampleEnvironmentRadiance(skyMap,uv)*.5;
  vec2 plus=uv+spread*vec2(.85,.65),minus=uv-spread*vec2(.85,.65);
  plus=panoramaMapping.y<0.?vec2(fract(plus.x),clamp(plus.y,.001,.999)):clamp(plus,.005,.995);
  minus=panoramaMapping.y<0.?vec2(fract(minus.x),clamp(minus.y,.001,.999)):clamp(minus,.005,.995);
  reflected+=sampleEnvironmentRadiance(skyMap,plus)*.25;
  reflected+=sampleEnvironmentRadiance(skyMap,minus)*.25;
  float front=panoramaMapping.y<0.?1.:1.-smoothstep(-.40,-.02,direction.z);
  float horizon=panoramaMapping.y<0.?1.:1.-smoothstep(.30,.76,abs(direction.y));
  return mix(fallbackSky,reflected,clamp(panoramaMapping.z,0.,1.)*front*horizon*panorama.z);
}
`;
