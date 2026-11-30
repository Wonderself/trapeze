// Build-only split. The authoritative JSON stays synchronously readable in Node
// and dev/authoring. Production acquires just the selected actor before createHero.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const registry='\0trapeze-character-registry',ids={marc:'\0character-marc.js',claire:'\0character-claire.js'};
export function splitCharacterData(full,head){
 assert.deepEqual(Object.keys(full.characters).sort(),['claire','marc']);
 assert.deepEqual(Object.keys(head.characters).sort(),['claire','marc']);
 const {characters:fullActors,...fullMeta}=full,{characters:headActors,...headMeta}=head;
 return {fullMeta,headMeta,actors:Object.fromEntries(['marc','claire'].map(actor=>[actor,{full:fullActors[actor],head:headActors[actor]}]))};
}
export function actorModule(actor){return 'export default JSON.parse('+JSON.stringify(JSON.stringify(actor))+');\n';}
export function registryModule(parts,urls=ids){
 return `export const full=${JSON.stringify({...parts.fullMeta,characters:{}})};\nexport const head=${JSON.stringify({...parts.headMeta,characters:{}})};
const pending=new Map();
const loaders={marc:()=>import(${JSON.stringify(urls.marc)}),claire:()=>import(${JSON.stringify(urls.claire)})};
async function prepareCharacter(character){
 if(!Object.prototype.hasOwnProperty.call(loaders,character))throw Error('Unknown selected actor');
 if(full.characters[character]&&head.characters[character])return;
 if(!pending.has(character)){
  const task=loaders[character]().then(module=>{
   const data=module.default;
   if(!data?.full||!data?.head||data.full.renderRigVersion!==21||data.full.source?.blendSHA256!==head.sources?.[character]?.blendSHA256)throw Error('Selected character data/source mismatch');
   full.characters[character]=data.full;head.characters[character]=data.head;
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
 let root,parts,sourceHashes;
 return {name:'trapeze-selected-character-data',enforce:'post',apply:'build',
  configResolved(config){root=config.root;},
  buildStart(){
   const read=name=>{const bytes=fs.readFileSync(path.join(root,'src/data',name));return{data:JSON.parse(bytes),sha256:createHash('sha256').update(bytes).digest('hex')};};
   const full=read('human-sport.json'),head=read('human-sculpt.json');parts=splitCharacterData(full.data,head.data);sourceHashes={full:full.sha256,head:head.sha256};
   for(const actor of ['marc','claire'])this.emitFile({type:'chunk',id:ids[actor],name:'character-'+actor});
  },
  resolveId(id){if(id===registry||Object.values(ids).includes(id))return id;},
  load(id){if(id===registry)return registryModule(parts);for(const actor of ['marc','claire'])if(id===ids[actor])return actorModule(parts.actors[actor]);},
  transform(_code,id){
   const clean=id.split('?')[0].replaceAll('\\','/');if(id.includes('?'))return null;
   if(clean===path.join(root,'src/data/human-sport.json').replaceAll('\\','/'))return {code:`export {full as default} from ${JSON.stringify(registry)};`,map:null};
   if(clean===path.join(root,'src/data/human-sculpt.json').replaceAll('\\','/'))return {code:`export {head as default} from ${JSON.stringify(registry)};`,map:null};
  },
  generateBundle(_options,bundle){
   onManifest({schema:1,kind:'lossless-selected-character-data',sourceSHA256:sourceHashes,actors:getCharacterGeometryAssets(bundle)});
  },
 };
}
