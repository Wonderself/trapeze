import assets from './environment-assets.json' with {type:'json'};

const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
// One clear-sky source owns the dome, water reflection, IBL and sun direction.
// Warm direct sun and a quieter cool fill describe volumes; exposure stays 1.
export const ENVIRONMENT_PROFILES=freeze({
 marina:{id:'marina',...assets.marina,label:'Sunny Riviera afternoon',horizon:'#c7e9f6',zenith:'#3f9de0',fog:'#b4dce9',fogDensity:.00115,fogProgress:.00010,
  water:'#12afc5',deepWater:'#146f9d',shallowWater:'#62ddc8',skyTop:'#348fd4',lowerSky:'#a6d4e6',sunColor:'#fff0d0',sunHalo:.10,
  keyColor:'#fff0d8',keyIntensity:2.75,ambientSky:'#badcf5',ambientGround:'#8a856c',ambientIntensity:.46,
  rimColor:'#fff1db',rimIntensity:.26,fillColor:'#dfedfa',fillIntensity:.72,exposure:1.00},
 airshow:{id:'airshow',...assets.airshow,label:'Clear jade gorge morning',horizon:'#c7e8f5',zenith:'#4ba5df',fog:'#b4dcd4',fogDensity:.00205,fogProgress:.00018,
  water:'#19ad95',deepWater:'#247d83',shallowWater:'#78d9b4',skyTop:'#399bda',lowerSky:'#9ccbd8',sunColor:'#fff2d9',sunHalo:.08,
  keyColor:'#fff4df',keyIntensity:2.62,ambientSky:'#c0e0f6',ambientGround:'#829475',ambientIntensity:.48,
  rimColor:'#f4f3df',rimIntensity:.25,fillColor:'#e2eff8',fillIntensity:.70,exposure:1.00},
 regatta:{id:'regatta',...assets.regatta,label:'Sunny open-ocean regatta',horizon:'#bfdfef',zenith:'#3b98d8',fog:'#aed1e2',fogDensity:.00130,fogProgress:.00014,
  water:'#138fbb',deepWater:'#1c6999',shallowWater:'#4ec1cd',skyTop:'#2d8ccd',lowerSky:'#9cc9df',sunColor:'#fff2db',sunHalo:.08,
  keyColor:'#fff2df',keyIntensity:2.72,ambientSky:'#b8d9f2',ambientGround:'#7b8990',ambientIntensity:.46,
  rimColor:'#e9f1f6',rimIntensity:.28,fillColor:'#e2eff9',fillIntensity:.72,exposure:1.00},
});

export function normalizeEnvironmentId(value){
 const id=value==='boardwalk'?'airshow':value;
 if(!Object.prototype.hasOwnProperty.call(ENVIRONMENT_PROFILES,id))throw new RangeError(`Unknown environment: ${value}`);
 return id;
}
export const environmentProfile=value=>ENVIRONMENT_PROFILES[normalizeEnvironmentId(value)];
