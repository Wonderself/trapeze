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
 skin:'MeshStandardMaterial',fabric:'MeshStandardMaterial',hair:'MeshStandardMaterial',
 eyes:Object.freeze({sclera:'MeshStandardMaterial',iris:'MeshStandardMaterial',pupil:'MeshBasicMaterial',cornea:'MeshPhongMaterial'}),
 lighting:'Direct lights plus existing scene IBL; no toon wrap or ramp',
 colourSpace:'sRGB albedo; no normal/roughness data maps',normalMaps:false,roughnessMaps:false,clothMaps:false,
 eyeCatchlights:'Live restrained specular response; no painted iris catchlights',
 opticalGeometry:'Authored source eyeScale; factory never resizes or rebinds eyes',
 skinNormals:'Native skinned normals; no perturbation',skinResponse:'Face-only normalized R8 vertex roughness, once after final sculpt; body scalar roughness',facePigment:'Original warm low-frequency RGB8 vertex pigment; neck/back exactly neutral',garmentNormals:'Existing posedNormal attribute hook retained',
});
export const CHARACTER_COLOURS=Object.freeze({
 marc:Object.freeze({skin:0xebc6ae,hair:0xc8b989,brow:0xa78f55,top:0x13cad2,bottom:0x27538c}),
 claire:Object.freeze({skin:0xf1cfb8,hair:0xd3c496,brow:0xb8a165,top:0xb35cf4,bottom:0x495fd4}),
});
// Compatibility export for the existing wardrobe pigment lookup; mode remains standard.
export const TOON_CHARACTER_COLOURS=CHARACTER_COLOURS;
// Authoring-only recommendation. Standard receives the existing direct lights and scene IBL; no extra environment is allocated.
export const TOON_PORTRAIT_LIGHTS=Object.freeze({key:2.0,fill:.50,hemisphere:.45,rim:.35,exposure:1.0});
