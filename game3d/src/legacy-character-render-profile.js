// Historical authored reference only. Pixel14 production never imports this module.
// Pure data: safe for the lightweight menu/preload registry. No Three import.
const definition={"schema":1,"id":"cartoon-09-soft-lit-toon-01","mode":"toon","characterIds":["marc","claire"],"textureKinds":["face-color","hair"],"textureSize":512};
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
 eyes:Object.freeze({sclera:'MeshStandardMaterial',iris:'MeshStandardMaterial',pupil:'MeshBasicMaterial',cornea:'MeshPhongMaterial'}),
 toon:Object.freeze({policy:'soft-diffuse-shelves-c09-v1',gradientWidth:256,gradientHeight:1,gradientBytes:1024,sharedGradient:true,regionalRoughnessConsumed:false}),
 lighting:'True Toon diffuse with direct/hemi lights and shadow attenuation; actor skin/cloth/hair ignore IBL. Optical Standard eyes still use existing scene IBL',
 colourSpace:'sRGB albedo; no normal/roughness data maps',normalMaps:false,roughnessMaps:false,clothMaps:false,gradient:{shared:true,width:256,height:1,filter:'LinearFilter',colourSpace:'NoColorSpace',policy:'soft-diffuse-shelves-c09-v1'},
 eyeCatchlights:'Live restrained specular response; no painted iris catchlights',
 opticalGeometry:'Authored source eyeScale; factory never resizes or rebinds eyes',
 skinNormals:'Native skinned normals; no perturbation',skinResponse:'Regional R8 retained as inactive authoring data; not consumed by Toon. Body and face share the same diffuse ramp',facePigment:'Original warm low-frequency RGB8 vertex pigment over clear peach512 albedo; neck/back RGB8 exactly neutral',garmentNormals:'Existing posedNormal attribute hook retained',
});
export const CHARACTER_COLOURS=Object.freeze({
 marc:Object.freeze({skin:0xf1b9a8,hair:0xe3aa46,brow:0x8f5727,top:0x13cad2,bottom:0x27538c}),
 claire:Object.freeze({skin:0xf7c2b2,hair:0xeab553,brow:0x8f5727,top:0xb35cf4,bottom:0x495fd4}),
});
// Existing wardrobe pigment API; the declared current mode is genuinely Toon.
export const TOON_CHARACTER_COLOURS=CHARACTER_COLOURS;
// Historical API name, authoring-only recommendation; no runtime light changes.
export const TOON_PORTRAIT_LIGHTS=Object.freeze({key:2.0,fill:.50,hemisphere:.45,rim:.35,exposure:1.0});
