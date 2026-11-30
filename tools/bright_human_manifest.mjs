// Refresh metadata after an explicitly accepted source is promoted. Never
// modifies a .blend or manufactures a review verdict from numeric tests.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),args=process.argv.slice(2);
const option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const output=option('--output')||path.join(root,'art/characters/sculpt/manifest.json');
const previous=fs.existsSync(output)?JSON.parse(fs.readFileSync(output,'utf8')):null;
const commonStatus=option('--status');
const runtimeFile=path.join(root,'game3d/src/data/human-sport.json'),runtime=fs.existsSync(runtimeFile)?JSON.parse(fs.readFileSync(runtimeFile,'utf8')):null;
const files=['marc','claire'].map(character=>{
 const file=`art/characters/sculpt/${character}/source.blend`,bytes=fs.readFileSync(path.join(root,file));
 const status=option('--'+character+'-status')||commonStatus||previous?.files?.find(entry=>entry.character===character)?.status||'editable seeded baseline; revised casting not yet accepted';
 const sha256=createHash('sha256').update(bytes).digest('hex'),result={character,file,bytes:bytes.length,sha256,status},actor=runtime?.characters?.[character];
 if(actor?.source?.blendSHA256===sha256)result.renderRigVersion=actor.renderRigVersion||19;
 for(const name of ['top-fit-map.json','bottom-fit-map.json']){const relative=`art/characters/sculpt/${character}/${name}`,sidecar=path.join(root,relative);if(fs.existsSync(sidecar)){result.authoringSidecars??={};result.authoringSidecars[name]={file:relative,sha256:createHash('sha256').update(fs.readFileSync(sidecar)).digest('hex')};}}
 return result;
});
const manifest={schema:1,kind:'authoritative-editable-sculpt-sources',historicalV1SeedRuntimeRevision:'f640ba38be3a0233a2a1e3e0592c4acc408aa376',
 sourceGenerator:'tools/bright_human_source.py (one-shot only)',exportCommand:'tools/bright_human_full_pipeline.mjs',conservedExportCommand:'tools/bright_human_pipeline.mjs',
 authoritativeGeometry:'saved source meshes and shape keys; no evaluated authoring modifier stack',physicalProxy:'unchanged 15 links',files};
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({output,files:files.map(({character,sha256,bytes})=>({character,sha256,bytes}))}));
