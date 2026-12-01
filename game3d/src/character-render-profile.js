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
export const PIXEL_CHARACTER_PROFILE_ID='pixel14-voxel-v1';
export const IS_PIXEL_CHARACTER_PROFILE=CHARACTER_RENDER_MODE==='pixel'&&CHARACTER_RENDER_PROFILE_ID===PIXEL_CHARACTER_PROFILE_ID;
// Exact obsolete delivery files only. Authoring originals stay in the repo.
export const PIXEL_RETIRED_CHARACTER_FILES=Object.freeze([
 ...['marc','claire'].flatMap(actor=>['face-color','face-surface','hair','top','bottom'].map(kind=>`textures/characters/${actor}-${kind}.webp`)),
 'textures/characters/atlas-provenance.json','licenses/child-cast.json','licenses/sport-textiles.json',
]);
export const isInactiveCharacterAsset=value=>IS_PIXEL_CHARACTER_PROFILE&&PIXEL_RETIRED_CHARACTER_FILES.includes(String(value).replace(/^\.\//,'').replace(/^public\//,'').split('?')[0]);
export function selectedCharacterIds(value){
 const keys=[...new Set(value===undefined?CHARACTER_IDS:Array.isArray(value)?value:[value])];
 if(keys.some(key=>!CHARACTER_IDS.includes(key)))throw new TypeError('Unknown selected character');
 return keys;
}
export const requiredCharacterTextureFiles=value=>selectedCharacterIds(value).flatMap(character=>CHARACTER_TEXTURE_KINDS.map(kind=>`${character}-${kind}.webp`));
export const expectedCharacterTextureCount=value=>requiredCharacterTextureFiles(value).length;
const PIXEL_RENDER_PROFILE={
 id:CHARACTER_RENDER_PROFILE_ID,mode:CHARACTER_RENDER_MODE,textureKinds:CHARACTER_TEXTURE_KINDS,
 texturesPerActor:0,totalTextures:0,textureSize:CHARACTER_TEXTURE_SIZE,
 skin:'MeshLambertMaterial',fabric:'MeshLambertMaterial',hair:'MeshLambertMaterial',
 eyes:Object.freeze({pixel:'MeshLambertMaterial'}),vertexColors:true,
 geometry:'source-bound-pixel-skinned-mesh-v1',lighting:'Lambert direct and hemisphere diffuse with existing shadows; no environment IBL or optical layers',
 colourSpace:'sRGB palette converted to linear normalized RGB8 vertex colours',
 normalMaps:false,roughnessMaps:false,clothMaps:false,gradient:null,toon:null,
 opticalGeometry:'Flat source-authored pixel features; no eyeball or cornea meshes',
 skinResponse:'Lambert vertex colours; no regional roughness attributes or PBR claims',
};
export const CHARACTER_RENDER_PROFILE=Object.freeze(IS_PIXEL_CHARACTER_PROFILE?PIXEL_RENDER_PROFILE:{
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
