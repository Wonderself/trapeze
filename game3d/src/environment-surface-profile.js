import geology from './environment-geology.json' with {type:'json'};

// The source scans stay in the repository with their original provenance.
// The current cartoon world uses their broad albedo only: actual mesh normals,
// vertex colour, the sun and the unchanged HDR supply its readable form.
export const ENVIRONMENT_SURFACE_PROFILE_ID='swift13-cartoon-albedo-v1';
export const ENVIRONMENT_SURFACE_KINDS=Object.freeze(['albedo']);
const ids=Object.freeze(['marina','airshow','regatta']);
const coastalSurfaces=Object.freeze(['stone','stucco','timber']);
export const INACTIVE_ENVIRONMENT_SURFACE_FILES=Object.freeze([
 ...coastalSurfaces.flatMap(surface=>['normal','arm'].map(kind=>`textures/coast/${surface}-${kind}.webp`)),
 ...['airshow','regatta'].flatMap(id=>['normal','orm'].map(kind=>geology[id][kind].replace(/^\.\//,''))),
]);
const inactive=new Set(INACTIVE_ENVIRONMENT_SURFACE_FILES);
export function isInactiveEnvironmentSurfaceAsset(file){
 return typeof file==='string'&&inactive.has(file.replace(/^public\//,'').replace(/^\.\//,''));
}
export function activeEnvironmentSurfaceURLs(value,source=geology){
 const id=value==='boardwalk'?'airshow':value;
 if(!ids.includes(id))throw new RangeError(`Unknown environment surface profile: ${value}`);
 const urls=id==='marina'?coastalSurfaces.map(surface=>`./textures/coast/${surface}-albedo.webp`):[source?.[id]?.albedo];
 if(urls.some(url=>typeof url!=='string'||!url.startsWith('./textures/')||!url.endsWith('.webp')||!/(?:-albedo\.webp|-albedo-[a-f0-9]+\.webp)$/.test(url)))throw Error(`Missing exact ${id} cartoon albedo`);
 return urls;
}
export function environmentSurfaceProfile(value){
 return {id:ENVIRONMENT_SURFACE_PROFILE_ID,materialType:'MeshStandardMaterial',activeTextureKinds:[...ENVIRONMENT_SURFACE_KINDS],
  activeTextureURLs:activeEnvironmentSurfaceURLs(value),normalMaps:false,roughnessMaps:false,aoMaps:false,
  proceduralReliefMaps:false,vertexColors:true,lighting:'actual-geometric-normals-direct-sun-and-retained-HDR-IBL'};
}
