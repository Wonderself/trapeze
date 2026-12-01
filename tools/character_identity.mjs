// Build/authoring-only identity contract. It hashes the actual runtime inputs,
// so a stale studio photo cannot claim to represent a newly changed model.
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {validateCharacterRenderProfile} from '../game3d/src/character-render-profile-contract.js';

export const CHARACTER_IDENTITY_SOURCES=Object.freeze([
 'src/data/active-head-profile.json','src/data/original-cartoon-head.json','src/original-head-geometry.js','src/original-head-codec.js',
 'src/data/human-heads.json','src/data/human-hair.json','src/data/native-wardrobe-bind.json','src/data/human-hands.json',
 'src/player.js','src/optic-detail.js','src/optic-lod.js','src/player-metadata.js','src/anatomy-geometry.js','src/face-geometry.js',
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
const optionalOriginalFiles=new Set(['src/festival-character-style.js','src/data/active-head-profile.json','src/data/original-cartoon-head.json','src/original-head-geometry.js','src/original-head-codec.js']);
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export function characterIdentity(gameRoot,character){
 if(!['marc','claire'].includes(character))throw new RangeError('Unknown character identity');
 const profileFile=path.join(gameRoot,'src/character-render-profile.json');
 const profile=existsSync(profileFile)?validateCharacterRenderProfile(JSON.parse(readFileSync(profileFile,'utf8'))):null;
 const kinds=profile?.textureKinds??['face-color','face-surface','hair','top','bottom'];
 const files=[...CHARACTER_IDENTITY_SOURCES.filter(file=>(!optionalOriginalFiles.has(file)||existsSync(path.join(gameRoot,file)))&&(!['src/character-render-profile.js','src/character-render-profile.json','src/character-render-profile-contract.js','src/character-toon-material.js','src/character-soft-toon-material.js','src/character-standard-material.js','src/face-pigmentation.js','src/render-optics-contract.js'].includes(file)||existsSync(path.join(gameRoot,file)))),...kinds.map(kind=>`public/textures/characters/${character}-${kind}.webp`)];
 const sources=Object.fromEntries(files.map(file=>[file,hash(readFileSync(path.join(gameRoot,file)))]));
 return{hash:hash(Buffer.from(JSON.stringify(sources))),sources};
}
export const characterIdentities=gameRoot=>Object.fromEntries(['marc','claire'].map(id=>[id,characterIdentity(gameRoot,id).hash]));
