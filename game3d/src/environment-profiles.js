import assets from './environment-assets.json' with {type:'json'};

const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
// Artistic identity belongs to the show, never to the four physical sectors.
// Key direction is extracted from the exact HDR used by the sky/reflections.
export const ENVIRONMENT_PROFILES=freeze({
 marina:{id:'marina',...assets.marina,label:'Golden urban bay',horizon:'#e8b593',zenith:'#8c98b0',fog:'#a7b3b9',fogDensity:.0022,fogProgress:.00022,
  water:'#277d86',deepWater:'#174f65',shallowWater:'#4b9796',skyTop:'#455c83',lowerSky:'#244750',sunColor:'#ffd7a6',sunHalo:.20,
  keyColor:'#ffe1bc',keyIntensity:3.0,ambientSky:'#b8c9d9',ambientGround:'#3b4840',ambientIntensity:.48,
  rimColor:'#ffd0ab',rimIntensity:.60,fillColor:'#d9e5ef',fillIntensity:1.25,exposure:1.03},
 airshow:{id:'airshow',...assets.airshow,label:'Misty limestone dawn',horizon:'#cad8d7',zenith:'#a9bec7',fog:'#b8ccca',fogDensity:.0062,fogProgress:.00055,
  water:'#235d5c',deepWater:'#183e46',shallowWater:'#54807a',skyTop:'#8fa8bc',lowerSky:'#536e6b',sunColor:'#f2dec0',sunHalo:.06,
  keyColor:'#f2e3cb',keyIntensity:1.85,ambientSky:'#d6e5e6',ambientGround:'#3a5144',ambientIntensity:.63,
  rimColor:'#d2e0d9',rimIntensity:.48,fillColor:'#e4ebed',fillIntensity:1.20,exposure:1.03},
 regatta:{id:'regatta',...assets.regatta,label:'Basalt blue-hour ocean',horizon:'#a4b5c9',zenith:'#405775',fog:'#6f89a3',fogDensity:.0027,fogProgress:.00035,
  water:'#244f70',deepWater:'#102a48',shallowWater:'#527c91',skyTop:'#233853',lowerSky:'#203c52',sunColor:'#c6d7ef',sunHalo:.045,
  keyColor:'#d1e0f2',keyIntensity:2.10,ambientSky:'#acc3dc',ambientGround:'#243644',ambientIntensity:.59,
  rimColor:'#b8d5f1',rimIntensity:.90,fillColor:'#e1e6ef',fillIntensity:1.32,exposure:1.08},
});

export function normalizeEnvironmentId(value){
 const id=value==='boardwalk'?'airshow':value;
 if(!Object.prototype.hasOwnProperty.call(ENVIRONMENT_PROFILES,id))throw new RangeError(`Unknown environment: ${value}`);
 return id;
}
export const environmentProfile=value=>ENVIRONMENT_PROFILES[normalizeEnvironmentId(value)];
