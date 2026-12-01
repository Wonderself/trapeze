// Build-only split. The authoritative JSON stays synchronously readable in Node
// and dev/authoring. Production acquires just the selected actor before createHero.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const registry='\0trapeze-character-registry',ids={marc:'\0character-marc.js',claire:'\0character-claire.js'};
const PIXEL_PROFILE='pixel14-voxel-v1';
const recipeHash=actor=>createHash('sha256').update(JSON.stringify(actor)).digest('hex');
export function splitPixelCharacterData(pack){
 assert.equal(pack?.schema,1);assert.equal(pack.kind,'pixel14-voxel-character-recipes');assert.equal(pack.profile,PIXEL_PROFILE);
 assert.deepEqual(Object.keys(pack.actors||{}).sort(),['claire','marc']);
 assert.deepEqual(Object.keys(pack.recipeHashes||{}).sort(),['claire','marc']);
 for(const actor of ['marc','claire']){
  if(Object.hasOwn(pack.actors[actor]||{},'character'))assert.equal(pack.actors[actor].character,actor,'Pixel recipe belongs to another actor');
  assert(new RegExp('^pixel14-'+actor+'-original-[0-9]{2}$').test(pack.actors[actor]?.id||''),'Pixel recipe original source ID is invalid');
  assert.equal(pack.recipeHashes[actor],recipeHash(pack.actors[actor]),'Pixel recipe source hash mismatch');
 }
 const {actors,...pixelMeta}=pack;
 return {pixelMeta,actors};
}
export function pixelActorModule(actor){return actorModule(actor);}
export function pixelRegistryModule(parts,urls=ids){
 return `export const pixel=${stringifyActorData({...parts.pixelMeta,actors:{}})};
const pending=new Map();
const loaders={marc:()=>import(${JSON.stringify(urls.marc)}),claire:()=>import(${JSON.stringify(urls.claire)})};
async function hashRecipe(recipe){
 const bytes=new TextEncoder().encode(JSON.stringify(recipe));
 const hash=await crypto.subtle.digest('SHA-256',bytes);
 return [...new Uint8Array(hash)].map(value=>value.toString(16).padStart(2,'0')).join('');
}
async function prepareCharacter(character){
 if(!Object.prototype.hasOwnProperty.call(loaders,character))throw Error('Unknown selected actor');
 if(pixel.actors[character])return;
 if(!pending.has(character)){
  const task=loaders[character]().then(async module=>{
   const data=module.default;
   if(!data||(Object.hasOwn(data,'character')&&data.character!==character)||!new RegExp('^pixel14-'+character+'-original-[0-9]{2}$').test(data.id||'')||await hashRecipe(data)!==pixel.recipeHashes[character])throw Error('Selected pixel recipe data/source mismatch');
   pixel.actors[character]=data;
  }).catch(error=>{pending.delete(character);throw error;});pending.set(character,task);
 }
 await pending.get(character);
}
Object.defineProperty(pixel,'__prepareCharacter',{value:prepareCharacter});
export {prepareCharacter};\n`;
}
export function splitCharacterData(full,head,originalHead=null,{omitLegacyHeadAndHair=false}={}){
 assert.deepEqual(Object.keys(full.characters).sort(),['claire','marc']);
 assert.deepEqual(Object.keys(head.characters).sort(),['claire','marc']);
 const {characters:fullActors,...fullMeta}=full,{characters:headActors,...headMeta}=head;
 let originalHeadMeta=null,originalActors=null;
 if(originalHead){
  assert(['original-cartoon-head-v1','original-cartoon-head-v2'].includes(originalHead.schema),'Supported original head schema required');
  assert.deepEqual(Object.keys(originalHead.actors).sort(),['claire','marc']);
  const {actors,...metadata}=originalHead;originalHeadMeta=metadata;originalActors=actors;
 }
 if(omitLegacyHeadAndHair){
  assert(originalActors,'Retired head sculpt omission requires the declared original geometry');
  headMeta.browserOmittedParts=['head','hair'];
 }
 const actors=Object.fromEntries(['marc','claire'].map(actor=>{
  const actorHead=omitLegacyHeadAndHair?Object.fromEntries(Object.entries(headActors[actor]).filter(([part])=>part!=='head'&&part!=='hair')):headActors[actor];
  return[actor,{full:fullActors[actor],head:actorHead,...(originalActors?{originalHead:originalActors[actor],originalHeadSource:originalHead.sources?.[actor]||null}:{})}];
 }));
 return {fullMeta,headMeta,originalHeadMeta,actors};
}
// JSON.stringify normalizes -0. Preserve every Float32 word from the original
// codec through the selected-actor wire file, including an explicit signed zero.
export function stringifyActorData(value){
 if(typeof value==='number'){if(!Number.isFinite(value))throw Error('Finite actor data required');return Object.is(value,-0)?'-0':JSON.stringify(value);}
 if(value===null||typeof value==='string'||typeof value==='boolean')return JSON.stringify(value);
 if(Array.isArray(value))return '['+value.map(stringifyActorData).join(',')+']';
 if(value&&typeof value==='object')return '{'+Object.entries(value).map(([key,item])=>JSON.stringify(key)+':'+stringifyActorData(item)).join(',')+'}';
 throw Error('JSON actor data required');
}
export function actorModule(actor){return 'export default JSON.parse('+JSON.stringify(stringifyActorData(actor))+');\n';}
export function registryModule(parts,urls=ids){
 return `export const full=${stringifyActorData({...parts.fullMeta,characters:{}})};\nexport const head=${stringifyActorData({...parts.headMeta,characters:{}})};\nexport const originalHead=${stringifyActorData(parts.originalHeadMeta?{...parts.originalHeadMeta,actors:{}}:null)};
const pending=new Map();
const loaders={marc:()=>import(${JSON.stringify(urls.marc)}),claire:()=>import(${JSON.stringify(urls.claire)})};
async function prepareCharacter(character){
 if(!Object.prototype.hasOwnProperty.call(loaders,character))throw Error('Unknown selected actor');
 if(full.characters[character]&&head.characters[character]&&(!originalHead||originalHead.actors[character]))return;
 if(!pending.has(character)){
  const task=loaders[character]().then(module=>{
   const data=module.default;
   if(!data?.full||!data?.head||data.full.renderRigVersion!==21||data.full.source?.blendSHA256!==head.sources?.[character]?.blendSHA256)throw Error('Selected character data/source mismatch');
   if(originalHead&&(!data.originalHead?.face||!data.originalHead?.hair||JSON.stringify(data.originalHeadSource)!==JSON.stringify(originalHead.sources?.[character]||null)))throw Error('Selected original head data/source mismatch');
   full.characters[character]=data.full;head.characters[character]=data.head;
   if(originalHead)originalHead.actors[character]=data.originalHead;
  }).catch(error=>{pending.delete(character);throw error;});pending.set(character,task);
 }
 await pending.get(character);
}
Object.defineProperty(full,'__prepareCharacter',{value:prepareCharacter});
export {prepareCharacter};\n`;
}
export function getCharacterGeometryAssets(bundle){
 const actors={};for(const actor of ['marc','claire']){
  const rows=Object.values(bundle).filter(v=>v.type==='chunk'&&v.facadeModuleId===ids[actor]);assert.equal(rows.length,1,'One exact split chunk per actor');actors[actor]=['./'+rows[0].fileName];
 }
 return actors;
}
export function splitCharacterDataPlugin({onManifest=()=>{}}={}){
 let root,parts,sourceHashes,pixel=false;
 return {name:'trapeze-selected-character-data',enforce:'post',apply:'build',
  configResolved(config){root=config.root;},
  buildStart(){
   const read=name=>{const bytes=fs.readFileSync(path.join(root,'src/data',name));return{data:JSON.parse(bytes),sha256:createHash('sha256').update(bytes).digest('hex')};};
   const renderProfile=JSON.parse(fs.readFileSync(path.join(root,'src/character-render-profile.json'),'utf8'));
   pixel=renderProfile.id===PIXEL_PROFILE&&renderProfile.mode==='pixel';
   if(pixel){
    assert.deepEqual(renderProfile.textureKinds,[],'Pixel14 cannot retain external character atlases');
    const recipes=read('pixel-characters.json');parts=splitPixelCharacterData(recipes.data);sourceHashes={pixelRecipes:recipes.sha256};
    for(const actor of ['marc','claire'])this.emitFile({type:'chunk',id:ids[actor],name:'character-'+actor});
    return;
   }
   const full=read('human-sport.json'),head=read('human-sculpt.json');
   const profilePath=path.join(root,'src/data/active-head-profile.json');
   const profile=fs.existsSync(profilePath)?read('active-head-profile.json'):null;
   const original=profile?.data.kind==='authored-cartoon-head-v1'?read('original-cartoon-head.json'):null;
   if(original)assert(profile.data.geometryMode==='authored-final'&&profile.data.geometryAsset==='original-cartoon-head.json','Exact original head asset declaration required');
   parts=splitCharacterData(full.data,head.data,original?.data||null,{omitLegacyHeadAndHair:!!original});
   sourceHashes={full:full.sha256,head:head.sha256,...(original?{originalHead:original.sha256,activeHeadProfile:profile.sha256}:{})};
   for(const actor of ['marc','claire'])this.emitFile({type:'chunk',id:ids[actor],name:'character-'+actor});
  },
  resolveId(id){if(id===registry||Object.values(ids).includes(id))return id;},
  load(id){if(id===registry)return pixel?pixelRegistryModule(parts):registryModule(parts);for(const actor of ['marc','claire'])if(id===ids[actor])return pixel?pixelActorModule(parts.actors[actor]):actorModule(parts.actors[actor]);},
  transform(_code,id){
   const clean=id.split('?')[0].replaceAll('\\','/');if(id.includes('?'))return null;
   if(pixel){
    if(clean===path.join(root,'src/data/pixel-characters.json').replaceAll('\\','/'))return {code:`export {pixel as default} from ${JSON.stringify(registry)};`,map:null};
    // The rejected render graph must not silently return as a shared chunk.
    if(['human-sport.json','human-sculpt.json','original-cartoon-head.json'].some(name=>clean===path.join(root,'src/data',name).replaceAll('\\','/')))throw Error('Historical character geometry entered the Pixel14 production graph: '+clean);
    return null;
   }
   if(clean===path.join(root,'src/data/human-sport.json').replaceAll('\\','/'))return {code:`export {full as default} from ${JSON.stringify(registry)};`,map:null};
   if(clean===path.join(root,'src/data/human-sculpt.json').replaceAll('\\','/'))return {code:`export {head as default} from ${JSON.stringify(registry)};`,map:null};
   if(parts.originalHeadMeta&&clean===path.join(root,'src/data/original-cartoon-head.json').replaceAll('\\','/'))return {code:`export {originalHead as default} from ${JSON.stringify(registry)};`,map:null};
  },
  generateBundle(_options,bundle){
   if(pixel){onManifest({schema:1,kind:'source-verified-selected-pixel-recipes',profile:PIXEL_PROFILE,sourceSHA256:sourceHashes,actors:getCharacterGeometryAssets(bundle),externalCharacterTextures:0});return;}
   onManifest({schema:1,kind:'lossless-selected-character-data',sourceSHA256:sourceHashes,actors:getCharacterGeometryAssets(bundle),originalHeadPerActor:!!parts.originalHeadMeta,omittedLegacyBrowserParts:parts.headMeta.browserOmittedParts||[]});
  },
 };
}
