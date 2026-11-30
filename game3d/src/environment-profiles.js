import assets from './environment-assets.json' with {type:'json'};

const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
// Artistic identity belongs to the show, never to the four physical sectors.
// Key direction is extracted from the exact HDR used by the sky/reflections.
export const ENVIRONMENT_PROFILES=freeze({
 marina:{id:'marina',...assets.marina,label:'Sunlit Riviera bay',horizon:'#d7e9ed',zenith:'#80c5eb',fog:'#b7d8dc',fogDensity:.0015,fogProgress:.00016,
  water:'#279daa',deepWater:'#206c86',shallowWater:'#64cfc6',skyTop:'#80c5eb',lowerSky:'#93bac4',sunColor:'#ffe5ba',sunHalo:.08,
  keyColor:'#fff0d7',keyIntensity:2.60,ambientSky:'#daeaf3',ambientGround:'#747b62',ambientIntensity:.68,
  rimColor:'#ffe8c9',rimIntensity:.45,fillColor:'#eaf0f1',fillIntensity:1.55,exposure:1.03},
 airshow:{id:'airshow',...assets.airshow,label:'Jade limestone morning',horizon:'#d3e7e4',zenith:'#a9d7e9',fog:'#b7d4cc',fogDensity:.0032,fogProgress:.00028,
  water:'#329e92',deepWater:'#236f70',shallowWater:'#75cbb2',skyTop:'#8fa8bc',lowerSky:'#536e6b',sunColor:'#f2dec0',sunHalo:.06,
  keyColor:'#fff0d8',keyIntensity:2.20,ambientSky:'#d9edf0',ambientGround:'#647961',ambientIntensity:.68,
  rimColor:'#e2ede1',rimIntensity:.40,fillColor:'#edf1eb',fillIntensity:1.32,exposure:1.03},
 regatta:{id:'regatta',...assets.regatta,label:'Daylit basalt ocean',horizon:'#c2dce7',zenith:'#7ebae2',fog:'#9abfcf',fogDensity:.0017,fogProgress:.00020,
  water:'#287aa8',deepWater:'#205a84',shallowWater:'#45aebc',skyTop:'#7ebae2',lowerSky:'#8eafc3',sunColor:'#fff0d4',sunHalo:.06,
  keyColor:'#fff1db',keyIntensity:2.60,ambientSky:'#d9e9f3',ambientGround:'#53646b',ambientIntensity:.65,
  rimColor:'#ddeaf1',rimIntensity:.50,fillColor:'#eef1ef',fillIntensity:1.50,exposure:1.08},
});

export function normalizeEnvironmentId(value){
 const id=value==='boardwalk'?'airshow':value;
 if(!Object.prototype.hasOwnProperty.call(ENVIRONMENT_PROFILES,id))throw new RangeError(`Unknown environment: ${value}`);
 return id;
}
export const environmentProfile=value=>ENVIRONMENT_PROFILES[normalizeEnvironmentId(value)];
