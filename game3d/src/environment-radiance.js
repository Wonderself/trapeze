// One bounded linear-radiance response: shared by sky, water and HDR->PMREM.
// Original RGBM alpha/source bytes stay unchanged. Warm/neutral and hot solar
// radiance are protected. This is an authored response, not another HDR source.
export const IDENTITY_ENVIRONMENT_RESPONSE=Object.freeze([1,1,1,1]);
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function environmentRadianceRGB(r,g,b,response,target=[0,0,0]){
 const luma=.2126*r+.7152*g+.0722*b,peak=Math.max(r,g,b);
 const cool=smooth(.015,.18,(b-r)/Math.max(luma,.02));
 const weight=cool*(1-smooth(1.5,4,peak)),sat=1+(response[3]-1)*weight;
 target[0]=Math.max(0,luma+(r-luma)*sat)*(1+(response[0]-1)*weight);
 target[1]=Math.max(0,luma+(g-luma)*sat)*(1+(response[1]-1)*weight);
 target[2]=Math.max(0,luma+(b-luma)*sat)*(1+(response[2]-1)*weight);
 return target;
}
export function applyHalfFloatEnvironmentResponse(data,response,fromHalf,toHalf){
 const scratch=[0,0,0];
 for(let i=0;i<data.length;i+=4){
  environmentRadianceRGB(fromHalf(data[i]),fromHalf(data[i+1]),fromHalf(data[i+2]),response,scratch);
  data[i]=toHalf(scratch[0]);data[i+1]=toHalf(scratch[1]);data[i+2]=toHalf(scratch[2]);
 }
 return data;
}
export const environmentRadianceGLSL=`
vec3 environmentRadianceResponse(vec3 radiance,vec4 response){
 float luma=dot(radiance,vec3(.2126,.7152,.0722));
 float peak=max(radiance.r,max(radiance.g,radiance.b));
 float cool=smoothstep(.015,.18,(radiance.b-radiance.r)/max(luma,.02));
 float weight=cool*(1.-smoothstep(1.5,4.,peak));
 float sat=1.+(response.a-1.)*weight;
 return max(vec3(0.),vec3(luma)+(radiance-vec3(luma))*sat)*mix(vec3(1.),response.rgb,weight);
}
`;
