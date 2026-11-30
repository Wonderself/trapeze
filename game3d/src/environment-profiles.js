import assets from './environment-assets.json' with {type:'json'};

const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
// Artistic identity belongs to the show, never to the four physical sectors.
// Key direction is extracted from the exact HDR used by the sky/reflections.
export const ENVIRONMENT_PROFILES=freeze({
 marina:{id:'marina',...assets.marina,label:'Sunlit Riviera bay',horizon:'#d7e9ed',zenith:'#80c5eb',fog:'#b7d8dc',fogDensity:.0015,fogProgress:.00016,
  water:'#0ba9c0',deepWater:'#146c99',shallowWater:'#59dcc8',skyTop:'#80c5eb',lowerSky:'#93bac4',sunColor:'#ffe5ba',sunHalo:.08,
  keyColor:'#fff0d7',keyIntensity:2.45,ambientSky:'#daeaf3',ambientGround:'#747b62',ambientIntensity:.60,
  rimColor:'#ffe8c9',rimIntensity:.45,fillColor:'#eaf0f1',fillIntensity:1.08,exposure:1.00},
 airshow:{id:'airshow',...assets.airshow,label:'Jade limestone morning',horizon:'#d3e7e4',zenith:'#a9d7e9',fog:'#b7d4cc',fogDensity:.0032,fogProgress:.00028,
  water:'#16ab91',deepWater:'#1e6e73',shallowWater:'#68d3ab',skyTop:'#8fa8bc',lowerSky:'#536e6b',sunColor:'#f2dec0',sunHalo:.06,
  keyColor:'#fff0d8',keyIntensity:2.25,ambientSky:'#d9edf0',ambientGround:'#647961',ambientIntensity:.60,
  rimColor:'#e2ede1',rimIntensity:.40,fillColor:'#edf1eb',fillIntensity:.95,exposure:1.00},
 regatta:{id:'regatta',...assets.regatta,label:'Daylit basalt ocean',horizon:'#c2dce7',zenith:'#7ebae2',fog:'#9abfcf',fogDensity:.0017,fogProgress:.00020,
  water:'#147dbe',deepWater:'#205b9a',shallowWater:'#43bbcf',skyTop:'#7ebae2',lowerSky:'#8eafc3',sunColor:'#fff0d4',sunHalo:.06,
  keyColor:'#fff1db',keyIntensity:2.45,ambientSky:'#d9e9f3',ambientGround:'#53646b',ambientIntensity:.58,
  rimColor:'#ddeaf1',rimIntensity:.50,fillColor:'#eef1ef',fillIntensity:1.05,exposure:1.02},
});

export function normalizeEnvironmentId(value){
 const id=value==='boardwalk'?'airshow':value;
 if(!Object.prototype.hasOwnProperty.call(ENVIRONMENT_PROFILES,id))throw new RangeError(`Unknown environment: ${value}`);
 return id;
}
export const environmentProfile=value=>ENVIRONMENT_PROFILES[normalizeEnvironmentId(value)];
