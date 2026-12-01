const unique=values=>[...new Set(values)].sort();
import {CHARACTER_TEXTURE_KINDS,CHARACTER_RENDER_PROFILE_ID,IS_PIXEL_CHARACTER_PROFILE,requiredCharacterTextureFiles,isInactiveCharacterAsset} from '../src/character-render-profile.js';
import {ENVIRONMENT_SURFACE_PROFILE_ID,activeEnvironmentSurfaceURLs,isInactiveEnvironmentSurfaceAsset} from '../src/environment-surface-profile.js';
export const OFFLINE_PACK_ORDER=['welcome','shared','character:marc','character:claire','environment:marina','environment:airshow','environment:regatta'];

// A byte-cache registry, not a promise that a texture has been decoded or is
// resident on the GPU. Procedural geometry/shaders belong to the shared code.
export function createOfflinePackRegistry({assets,welcome,environmentAssets,environmentGeology,characterGeometryAssets}){
 const all=new Set(assets),claimed=new Set(),packs={};
 const activeTextures=new Set(requiredCharacterTextureFiles().map(file=>'./textures/characters/'+file));
 for(const asset of assets)if(/^\.\/textures\/characters\/[^/?]+\.webp(?:\?|$)/.test(asset)&&!activeTextures.has(asset.split('?')[0]))throw Error('Inactive character texture leaked into offline/shared pack: '+asset);
 for(const asset of assets)if(isInactiveEnvironmentSurfaceAsset(asset))throw Error('Inactive environment relief map leaked into current public/shared pack: '+asset);
 for(const asset of assets)if(isInactiveCharacterAsset(asset))throw Error('Historical character art/provenance leaked into Pixel14 delivery: '+asset);
 if(!characterGeometryAssets||Object.keys(characterGeometryAssets).length!==2)throw Error('Exact selected character geometry assets required');
 const add=(id,definition)=>{
  const rows=unique(definition.assets);
  for(const asset of rows){if(!all.has(asset))throw Error(`${id}: missing emitted dependency ${asset}`);if(claimed.has(asset))throw Error(`${id}: dependency owned twice ${asset}`);claimed.add(asset);}
  packs[id]={...definition,assets:rows};
 };
 add('welcome',{kind:'welcome',dependsOn:[],assets:welcome});
 for(const character of ['marc','claire']){
  const textures=CHARACTER_TEXTURE_KINDS.map(kind=>{
   const base=`./textures/characters/${character}-${kind}.webp`,matches=assets.filter(asset=>asset.split('?')[0]===base);
   if(matches.length!==1)throw Error(`Character pack needs one exact ${character} ${kind} URL`);return matches[0];
  });
  const geometryAssets=characterGeometryAssets[character];
  if(!Array.isArray(geometryAssets)||geometryAssets.length!==1||!new RegExp(`^\\./assets/character-${character}-[A-Za-z0-9_-]+\\.js$`).test(geometryAssets[0]))throw Error(`One exact emitted geometry chunk required for ${character}`);
  add(`character:${character}`,{kind:'character',character,...(IS_PIXEL_CHARACTER_PROFILE?{renderProfile:CHARACTER_RENDER_PROFILE_ID,geometryKind:'pixel14-voxel-character-recipes'}:{}),dependsOn:['shared'],expectedTextures:CHARACTER_TEXTURE_KINDS.length,textureAssets:textures,geometryAssets:[...geometryAssets],assets:[...textures,...geometryAssets]});
 }
 for(const environment of ['marina','airshow','regatta']){
  const atmosphere=environmentAssets[environment];if(!atmosphere)throw Error(`Missing ${environment} atmosphere manifest`);
  const surfaces=activeEnvironmentSurfaceURLs(environment,environmentGeology);
  const previews=environment==='marina'?[]:assets.filter(asset=>new RegExp(`^\\./assets/welcome/${environment}-(?:portrait|landscape)\\.webp$`).test(asset));
  add(`environment:${environment}`,{kind:'environment',environment,materialProfile:ENVIRONMENT_SURFACE_PROFILE_ID,dependsOn:['shared'],
   requirements:{sky:atmosphere.sky,lighting:atmosphere.lighting,preview:atmosphere.preview,surfaces,surfaceProfile:ENVIRONMENT_SURFACE_PROFILE_ID,surfaceKinds:['albedo'],surfaceMaterialType:'MeshStandardMaterial',proceduralGeometry:true},
   assets:[atmosphere.sky,atmosphere.lighting,...(atmosphere.preview?[atmosphere.preview]:[]),...surfaces,...previews]});
 }
 add('shared',{kind:'shared',dependsOn:['welcome'],assets:assets.filter(asset=>!claimed.has(asset))});
 return{packsVersion:1,packOrder:[...OFFLINE_PACK_ORDER],packs:Object.fromEntries(OFFLINE_PACK_ORDER.map(id=>[id,packs[id]]))};
}
