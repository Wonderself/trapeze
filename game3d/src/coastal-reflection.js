// The authored coast covers the forward hemisphere. Keep sky and water on the
// same projection; a narrow photo clamped outside its field becomes flat bands.
export const coastalPanoramaGLSL = `
vec3 coastalPanoramaCoordinates(vec3 direction,float rotation,float horizon) {
  float u=.5+atan(direction.x,-direction.z)/6.28318530718*2.0+rotation;
  float v=asin(clamp(direction.y,-1.,1.))/3.14159265359*2.5+1.-horizon;
  float edge=smoothstep(.005,.045,u)*(1.-smoothstep(.955,.995,u));
  return vec3(clamp(u,.005,.995),clamp(v,.005,.995),edge);
}
`;

// Colours sampled from the sRGB-tagged THREE.Texture are already linear in
// WebGL. Do not apply a second pow(2.2): the final OutputPass performs display
// conversion after lighting and the water's Fresnel mix.
export const coastalReflectionGLSL = coastalPanoramaGLSL + `
vec3 sampleCoastalReflection(
  sampler2D skyMap, vec3 reflectedDirection, vec3 fallbackSky,
  vec2 skyTexel, vec3 panoramaMapping, float roughness
) {
  vec3 direction=normalize(reflectedDirection);
  vec3 panorama=coastalPanoramaCoordinates(direction,panoramaMapping.x,panoramaMapping.y);
  vec2 uv=panorama.xy;
  vec2 spread=skyTexel*(1.5+clamp(roughness,0.,1.)*32.0);
  vec3 reflected=texture2D(skyMap,uv).rgb*.5;
  reflected+=texture2D(skyMap,clamp(uv+spread*vec2(.85,.65),.005,.995)).rgb*.25;
  reflected+=texture2D(skyMap,clamp(uv-spread*vec2(.85,.65),.005,.995)).rgb*.25;
  float front=1.-smoothstep(-.40,-.02,direction.z);
  float horizon=1.-smoothstep(.30,.76,abs(direction.y));
  return mix(fallbackSky,reflected,clamp(panoramaMapping.z,0.,1.)*front*horizon*panorama.z);
}
`;
