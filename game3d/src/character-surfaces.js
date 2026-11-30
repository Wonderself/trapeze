import * as THREE from 'three';
import {configurePosedNormalMaterial} from './posed-garment-normals.js';
import {makeToonMaterial,characterToonMaterialState} from './character-toon-material.js';
import {CHARACTER_RENDER_MODE,TOON_CHARACTER_COLOURS,selectedCharacterIds,expectedCharacterTextureCount,requiredCharacterTextureFiles} from './character-render-profile.js';
import {anatomicalSurfaceStats,prepareCharacterSurfaces as prepareHeadSurfaces} from './anatomical-surfaces.js';
export {makeFaceMaterial,makeBodySkinMaterial,makeEyeMaterial,makeHairStrandMaterial,makeNativeHairMaterial,characterSkinTone,characterBrowTone,characterHairTone} from './anatomical-surfaces.js';
export {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,CHARACTER_RENDER_PROFILE,requiredCharacterTextureFiles,expectedCharacterTextureCount} from './character-render-profile.js';

const kinds=new Set(['skin','fabric','hair','leather','metal']);
const materials=new Set();
export function makeCharacterMaterial(kind,color,overrides={}){
 if(!kinds.has(kind))throw new Error(`Unknown character surface: ${kind}`);
 const material=makeToonMaterial({color},overrides);
 material.name=`Character toon ${kind}`;material.userData.surfaceKind=kind;materials.add(kind);return material;
}
export function makeGarmentMaterial(key,color=0xffffff,overrides={}){
 const match=/^(marc|claire)-(top|bottom)$/.exec(key);
 if(!match)throw Error(`Unknown garment surface: ${key}`);
 // No downloaded cloth carrier or microdetail maps. One deliberate pigment.
 // The real source geometry and live posed normals still supply every fold.
 const material=makeToonMaterial({color,side:THREE.DoubleSide},overrides);
 material.name=`Native toon garment ${key}`;material.userData={...material.userData,surfaceKind:'native-garment',garment:key,textureMode:'solid-toon'};return material;
}
export async function prepareCharacterSurfaces(selectedChars,options={}){
 const keys=selectedCharacterIds(selectedChars),heads=await prepareHeadSurfaces(keys,options);
 return{...heads,mode:CHARACTER_RENDER_MODE,expected:expectedCharacterTextureCount(keys),files:requiredCharacterTextureFiles(keys),heads:heads.loaded,garments:0};
}
export function characterSurfaceStats(){return{
 mode:CHARACTER_RENDER_MODE,kinds:[...materials],textures:0,size:0,mapSizes:{},deterministic:true,
 anatomical:anatomicalSurfaceStats(),garments:[],garmentTextureMode:'solid-toon',toon:characterToonMaterialState()};}
export function enableGarmentPosedNormals(material){return configurePosedNormalMaterial(material);}
