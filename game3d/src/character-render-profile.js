// Pure data: safe for the lightweight menu/preload registry. No Three import.
import definition from './character-render-profile.json' with {type:'json'};
import {validateCharacterRenderProfile} from './character-render-profile-contract.js';
validateCharacterRenderProfile(definition);
export const CHARACTER_RENDER_MODE=definition.mode;
export const CHARACTER_RENDER_PROFILE_ID=definition.id;
export const CHARACTER_IDS=Object.freeze([...definition.characterIds]);
export const CHARACTER_TEXTURE_KINDS=Object.freeze([...definition.textureKinds]);
export const CHARACTER_TEXTURE_SIZE=definition.textureSize;
export const CHARACTER_TEXTURES_PER_ACTOR=CHARACTER_TEXTURE_KINDS.length;
export function selectedCharacterIds(value){
 const keys=[...new Set(value===undefined?CHARACTER_IDS:Array.isArray(value)?value:[value])];
 if(keys.some(key=>!CHARACTER_IDS.includes(key)))throw new TypeError('Unknown selected character');
 return keys;
}
export const requiredCharacterTextureFiles=value=>selectedCharacterIds(value).flatMap(character=>CHARACTER_TEXTURE_KINDS.map(kind=>`${character}-${kind}.webp`));
export const expectedCharacterTextureCount=value=>requiredCharacterTextureFiles(value).length;
export const CHARACTER_RENDER_PROFILE=Object.freeze({
 id:CHARACTER_RENDER_PROFILE_ID,mode:CHARACTER_RENDER_MODE,textureKinds:CHARACTER_TEXTURE_KINDS,
 texturesPerActor:CHARACTER_TEXTURES_PER_ACTOR,totalTextures:expectedCharacterTextureCount(),textureSize:CHARACTER_TEXTURE_SIZE,
 skin:'MeshToonMaterial',fabric:'MeshToonMaterial',hair:'MeshToonMaterial',
 eyes:Object.freeze({sclera:'MeshToonMaterial',iris:'MeshBasicMaterial',pupil:'MeshBasicMaterial',cornea:'MeshPhongMaterial'}),
 gradient:Object.freeze([92,92,94,96,99,103,108,113,119,125,132,139,146,154,162,169,177,185,193,201,208,215,222,228,234,239,244,248,251,253,255,255]),lightGain:.90,
 colourSpace:'sRGB albedo; linear gradient data',normalMaps:false,roughnessMaps:false,clothMaps:false,
 eyeCatchlights:'Two designed iris pigment highlights, no emissive or extra geometry',
 opticalGeometry:'Authored source eyeScale; factory never resizes or rebinds eyes',
 skinNormals:'Native skinned normals',garmentNormals:'Existing posedNormal attribute hook retained',
});
export const TOON_CHARACTER_COLOURS=Object.freeze({
 marc:Object.freeze({skin:0xebc6ae,hair:0xc8b989,brow:0xa78f55,top:0x13cad2,bottom:0x27538c}),
 claire:Object.freeze({skin:0xf1cfb8,hair:0xd3c496,brow:0xb8a165,top:0xb35cf4,bottom:0x495fd4}),
});
// Authoring-only recommendation. Toon does not receive RectAreaLight or IBL.
export const TOON_PORTRAIT_LIGHTS=Object.freeze({key:2.0,fill:.50,hemisphere:.45,rim:.35,exposure:1.0});
