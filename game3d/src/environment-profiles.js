import assets from './environment-assets.json' with {type:'json'};

const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
// One clear-sky source owns the dome, water reflection, IBL and sun direction.
// The same authored cool-sky radiance response is applied to dome, water and
// HDR512 before its existing PMREM. Original files/alpha and sun stay pinned.
// Warm key and neutral sand bounce open the scene; exposure stays exactly1.
export const ENVIRONMENT_PROFILES=freeze({
 marina:{id:'marina',...assets.marina,label:'Clear azure Riviera sun',radianceResponse:[.82,1.10,1.25,1.26],horizon:'#a3e2f0',zenith:'#258fdf',fog:'#9ed7e6',fogDensity:.00090,fogProgress:.00008,
  water:'#12afc5',deepWater:'#146f9d',shallowWater:'#62ddc8',skyTop:'#198bd8',lowerSky:'#87cddf',sunColor:'#fff0d0',sunHalo:.10,
  keyColor:'#fff5df',keyIntensity:3.20,ambientSky:'#b4dff7',ambientGround:'#c9bfa8',ambientIntensity:.55,
  rimColor:'#fff1db',rimIntensity:.28,fillColor:'#e5f1fa',fillIntensity:.65,exposure:1.00},
 airshow:{id:'airshow',...assets.airshow,label:'Sunlit clear jade gorge',radianceResponse:[.85,1.11,1.22,1.23],horizon:'#a9e5e9',zenith:'#249bdd',fog:'#9acfc6',fogDensity:.00155,fogProgress:.00014,
  water:'#19ad95',deepWater:'#247d83',shallowWater:'#78d9b4',skyTop:'#2297d8',lowerSky:'#8acfd2',sunColor:'#fff2d9',sunHalo:.08,
  keyColor:'#fff6e3',keyIntensity:3.10,ambientSky:'#b8e0f4',ambientGround:'#bdc5a9',ambientIntensity:.57,
  rimColor:'#f4f3df',rimIntensity:.27,fillColor:'#e6f2f8',fillIntensity:.66,exposure:1.00},
 regatta:{id:'regatta',...assets.regatta,label:'Bright cobalt ocean regatta',radianceResponse:[.80,1.08,1.27,1.25],horizon:'#9ddbe9',zenith:'#188fda',fog:'#98ccdf',fogDensity:.00100,fogProgress:.00010,
  water:'#138fbb',deepWater:'#1c6999',shallowWater:'#4ec1cd',skyTop:'#1483d0',lowerSky:'#83c6dc',sunColor:'#fff2db',sunHalo:.08,
  keyColor:'#fff5e3',keyIntensity:3.15,ambientSky:'#b3dcf4',ambientGround:'#bfc2b4',ambientIntensity:.54,
  rimColor:'#e9f1f6',rimIntensity:.30,fillColor:'#e5f1fa',fillIntensity:.67,exposure:1.00},
});

export function normalizeEnvironmentId(value){
 const id=value==='boardwalk'?'airshow':value;
 if(!Object.prototype.hasOwnProperty.call(ENVIRONMENT_PROFILES,id))throw new RangeError(`Unknown environment: ${value}`);
 return id;
}
export const environmentProfile=value=>ENVIRONMENT_PROFILES[normalizeEnvironmentId(value)];
