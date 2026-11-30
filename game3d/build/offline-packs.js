const unique=values=>[...new Set(values)].sort();
import {CHARACTER_TEXTURE_KINDS,requiredCharacterTextureFiles} from '../src/character-render-profile.js';
export const OFFLINE_PACK_ORDER=['welcome','shared','character:marc','character:claire','environment:marina','environment:airshow','environment:regatta'];

// A byte-cache registry, not a promise that a texture has been decoded or is
// resident on the GPU. Procedural geometry/shaders belong to the shared code.
export function createOfflinePackRegistry({assets,welcome,environmentAssets,environmentGeology,characterGeometryAssets}){
 const all=new Set(assets),claimed=new Set(),packs={};
 const activeTextures=new Set(requiredCharacterTextureFiles().map(file=>'./textures/characters/'+file));
 for(const asset of assets)if(/^\.\/textures\/characters\/[^/?]+\.webp(?:\?|$)/.test(asset)&&!activeTextures.has(asset.split('?')[0]))throw Error('Inactive character texture leaked into offline/shared pack: '+asset);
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
  add(`character:${character}`,{kind:'character',character,dependsOn:['shared'],expectedTextures:CHARACTER_TEXTURE_KINDS.length,textureAssets:textures,geometryAssets:[...geometryAssets],assets:[...textures,...geometryAssets]});
 }
 const coast=assets.filter(asset=>/^\.\/textures\/coast\/(?:stucco|timber|stone)-(?:albedo|normal|arm)\.webp$/.test(asset));
 if(coast.length!==9)throw Error('Marina requires its exact nine authored coastal material maps');
 for(const environment of ['marina','airshow','regatta']){
  const atmosphere=environmentAssets[environment];if(!atmosphere)throw Error(`Missing ${environment} atmosphere manifest`);
  const surfaces=environment==='marina'?coast:['albedo','normal','orm'].map(kind=>{
   const url=environmentGeology?.[environment]?.[kind];if(!url)throw Error(`Missing ${environment} ${kind} geological map`);return url;
  });
  const previews=environment==='marina'?[]:assets.filter(asset=>new RegExp(`^\\./assets/welcome/${environment}-(?:portrait|landscape)\\.webp$`).test(asset));
  add(`environment:${environment}`,{kind:'environment',environment,dependsOn:['shared'],
   requirements:{sky:atmosphere.sky,lighting:atmosphere.lighting,preview:atmosphere.preview,surfaces,proceduralGeometry:true},
   assets:[atmosphere.sky,atmosphere.lighting,...(atmosphere.preview?[atmosphere.preview]:[]),...surfaces,...previews]});
 }
 add('shared',{kind:'shared',dependsOn:['welcome'],assets:assets.filter(asset=>!claimed.has(asset))});
 return{packsVersion:1,packOrder:[...OFFLINE_PACK_ORDER],packs:Object.fromEntries(OFFLINE_PACK_ORDER.map(id=>[id,packs[id]]))};
}
