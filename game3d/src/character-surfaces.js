import * as THREE from 'three';
import {configurePosedNormalMaterial} from './posed-garment-normals.js';
import {makeSoftToonMaterial,characterSoftToonState} from './character-soft-toon-material.js';
import {CHARACTER_RENDER_MODE,TOON_CHARACTER_COLOURS,selectedCharacterIds,expectedCharacterTextureCount,requiredCharacterTextureFiles} from './legacy-character-render-profile.js';
import {anatomicalSurfaceStats,prepareCharacterSurfaces as prepareHeadSurfaces} from './anatomical-surfaces.js';
export {makeFaceMaterial,makeBodySkinMaterial,makeEyeMaterial,makeHairStrandMaterial,makeNativeHairMaterial,characterSkinTone,characterBrowTone,characterHairTone} from './anatomical-surfaces.js';
export {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,CHARACTER_RENDER_PROFILE,requiredCharacterTextureFiles,expectedCharacterTextureCount} from './legacy-character-render-profile.js';

const kinds=new Set(['skin','fabric','hair','leather','metal']);
const materials=new Set();
export function makeCharacterMaterial(kind,color,overrides={}){
 if(!kinds.has(kind))throw new Error(`Unknown character surface: ${kind}`);
 const response={skin:{roughness:.72,envMapIntensity:.35},fabric:{roughness:.88,envMapIntensity:.22},hair:{roughness:.64,envMapIntensity:.4},leather:{roughness:.76,envMapIntensity:.25},metal:{roughness:.46,metalness:.65,envMapIntensity:.5}}[kind];
 const material=makeSoftToonMaterial({color,...response},overrides);
 material.name=`Character naturally lit ${kind}`;material.userData.surfaceKind=kind;materials.add(kind);return material;
}
export function makeGarmentMaterial(key,color=0xffffff,overrides={}){
 const match=/^(marc|claire)-(top|bottom)$/.exec(key);
 if(!match)throw Error(`Unknown garment surface: ${key}`);
 // No downloaded cloth carrier or microdetail maps. One deliberate pigment.
 // The real source geometry and live posed normals still supply every fold.
 const material=makeSoftToonMaterial({color,side:THREE.DoubleSide,roughness:.88,envMapIntensity:.22},overrides);
 material.name=`Native naturally lit garment ${key}`;material.userData={...material.userData,surfaceKind:'native-garment',garment:key,textureMode:'solid-'+CHARACTER_RENDER_MODE};return material;
}
export async function prepareCharacterSurfaces(selectedChars,options={}){
 const keys=selectedCharacterIds(selectedChars),heads=await prepareHeadSurfaces(keys,options);
 return{...heads,mode:CHARACTER_RENDER_MODE,expected:expectedCharacterTextureCount(keys),files:requiredCharacterTextureFiles(keys),heads:heads.loaded,garments:0};
}
export function characterSurfaceStats(){return{
 mode:CHARACTER_RENDER_MODE,kinds:[...materials],textures:0,size:0,mapSizes:{},deterministic:true,
 anatomical:anatomicalSurfaceStats(),garments:[],garmentTextureMode:'solid-'+CHARACTER_RENDER_MODE,toon:characterSoftToonState()};}
export function enableGarmentPosedNormals(material){return configurePosedNormalMaterial(material);}
