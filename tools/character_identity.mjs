// Build/authoring-only identity contract. It hashes the actual runtime inputs,
// so a stale studio photo cannot claim to represent a newly changed model.
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {validateCharacterRenderProfile} from '../game3d/src/character-render-profile-contract.js';

export const HISTORICAL_CHARACTER_IDENTITY_SOURCES=Object.freeze([
 'src/data/active-head-profile.json','src/data/original-cartoon-head.json','src/original-head-geometry.js','src/original-head-codec.js',
 'src/data/human-heads.json','src/data/human-hair.json','src/data/native-wardrobe-bind.json','src/data/human-hands.json',
 'src/player.js','src/player-motion-rig.js','src/legacy-character-render-profile.js','src/optic-detail.js','src/optic-lod.js','src/player-metadata.js','src/anatomy-geometry.js','src/face-geometry.js',
 'src/native-wardrobe.js','src/native-wardrobe-source.js','src/native-hands.js','src/character-render-rig.js',
 'src/character-detail-geometry.js','src/anatomical-surfaces.js','src/character-surfaces.js','src/face-pigmentation.js',
 'src/body-surfaces.js','src/character-articulation.js','src/geometry-surface.js','src/festival-character-style.js',
 'src/motion.js','src/lower-body-motion.js','src/trick-choreography.js','src/asset-url.js',
 'tools/portrait-studio.js',
 'src/character-sculpt.js','src/render-optics-contract.js','src/data/human-sculpt.json',
 'src/character-render-profile.js','src/character-render-profile.json','src/character-render-profile-contract.js','src/character-toon-material.js','src/character-soft-toon-material.js','src/character-standard-material.js',
 'src/data/human-sport.json',
 'src/skin-seam.js',
 'src/posed-garment-normals.js','src/data/posed-garment-normal-groups.json',
]);
// The rejected authored faces remain verifiable as historical physical/art
// references, but neither their meshes nor their maps identify a Pixel14 hero.
export const PIXEL_CHARACTER_IDENTITY_SOURCES=Object.freeze([
 'src/pixel-player.js','src/player-motion-rig.js','src/pixel-movement-rig.js',
 'src/pixel-character-art.js','src/data/pixel-characters.json','src/player-metadata.js',
 'src/motion.js','src/lower-body-motion.js','src/trick-choreography.js',
 'src/character-render-profile.js','src/character-render-profile.json','src/character-render-profile-contract.js',
]);
// Historical tooling imports this exact table; current identities choose the
// explicit profile below, rather than silently expanding old proof graphs.
export const CHARACTER_IDENTITY_SOURCES=HISTORICAL_CHARACTER_IDENTITY_SOURCES;
export function characterIdentitySources(profile){return profile?.mode==='pixel'&&profile.id==='pixel14-voxel-v1'?PIXEL_CHARACTER_IDENTITY_SOURCES:HISTORICAL_CHARACTER_IDENTITY_SOURCES;}
const optionalOriginalFiles=new Set(['src/player-motion-rig.js','src/legacy-character-render-profile.js','src/festival-character-style.js','src/data/active-head-profile.json','src/data/original-cartoon-head.json','src/original-head-geometry.js','src/original-head-codec.js']);
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export const PIXEL_CHARACTER_IDENTITY_SCHEME='pixel14-character-and-sources-sha256-v1';
export function characterIdentity(gameRoot,character){
 if(!['marc','claire'].includes(character))throw new RangeError('Unknown character identity');
 const profileFile=path.join(gameRoot,'src/character-render-profile.json');
 const profile=existsSync(profileFile)?validateCharacterRenderProfile(JSON.parse(readFileSync(profileFile,'utf8'))):null;
 const kinds=profile?.textureKinds??['face-color','face-surface','hair','top','bottom'];
 const selectedSources=characterIdentitySources(profile);
 const files=[...selectedSources.filter(file=>(!optionalOriginalFiles.has(file)||existsSync(path.join(gameRoot,file)))&&(!['src/character-render-profile.js','src/character-render-profile.json','src/character-render-profile-contract.js','src/character-toon-material.js','src/character-soft-toon-material.js','src/character-standard-material.js','src/face-pigmentation.js','src/render-optics-contract.js'].includes(file)||existsSync(path.join(gameRoot,file)))),...kinds.map(kind=>`public/textures/characters/${character}-${kind}.webp`)];
 const sources=Object.fromEntries(files.map(file=>[file,hash(readFileSync(path.join(gameRoot,file)))]));
 const pixel=profile?.mode==='pixel'&&profile.id==='pixel14-voxel-v1';
 return{hash:hash(Buffer.from(JSON.stringify(pixel?{character,sources}:sources))),sources};
}
export const characterIdentities=gameRoot=>Object.fromEntries(['marc','claire'].map(id=>[id,characterIdentity(gameRoot,id).hash]));
