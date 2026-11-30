// Authoring metadata only. No asset generation, renderer or source promotion.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),folder='art/characters/animated-cast-02',read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8')),sha=file=>createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
const inputs=read(folder+'/inputs/manifest.json'),expected=read(folder+'/expected-outputs.json'),palette=read(folder+'/palette.json'),previous=read(folder+'/inputs/pre-style-atlas-provenance.json');
for(const [name,record]of Object.entries(inputs.files))assert.equal(sha(folder+'/inputs/'+name),record.sha256,'Immutable PRE-style input changed: '+name);
for(const [name,record]of Object.entries(expected.maps))assert.equal(sha('game3d/public/textures/characters/'+name),record.sha256,'Styled output differs from the reviewed candidate: '+name);
const sourceHashes=Object.fromEntries(['marc','claire'].map(char=>{const file='art/characters/sculpt/'+char+'/source.blend';assert.equal(sha(file),expected.sources[char]);return[char,{file,sha256:sha(file)}];}));
const record={...previous,authoring:'Original animated-adult pigment adaptation of pinned local CC0 MakeHuman derivatives. Native photo contrast is compressed; no light/AO is authored. Same UVs, normalRGB/roughnessA, 1024² and ten runtime maps.',
 priorNativeAcceptance:previous.nativeAcceptance,nativeAcceptance:{status:'PORTRAIT_KEEP_WARM_MARINA_NATIVE_REVIEW_PENDING',scope:'New face/hair appearance; no new animation or whole-game approval manufactured by this metadata tool'},
 styleProvenance:{schema:1,license:'CC0-1.0',method:'docs/ANIMATED-CAST-2026-11-30.md',inputManifest:{file:folder+'/inputs/manifest.json',sha256:sha(folder+'/inputs/manifest.json')},palette:{file:folder+'/palette.json',sha256:sha(folder+'/palette.json')},sculptDesign:{file:folder+'/sculpt-design.json',sha256:sha(folder+'/sculpt-design.json')},sourceHashes,reviewedOutputManifest:{file:folder+'/expected-outputs.json',sha256:sha(folder+'/expected-outputs.json')},reproduction:'Read immutable pre-style six WebPs, never current already-styled served maps. Head UV controls frozen before stylization; topology/UV unchanged.'},
 skinTones:Object.fromEntries(['marc','claire'].map(char=>[char,palette.skin[char].baseSRGB])),
 runtimeSculptContext:{file:'game3d/src/data/human-sculpt.json',sha256:sha('game3d/src/data/human-sculpt.json'),bytes:fs.statSync(path.join(root,'game3d/src/data/human-sculpt.json')).size,schema:2,role:'Actual paired canonical authored casting consumed by runtime'},
 bodyGeometrySources:Object.fromEntries(['marc','claire'].map(char=>[char,{file:'game3d/src/data/human-sport.json',sha256:sha('game3d/src/data/human-sport.json'),authoredFullGeometry:true,role:'Same body geometry; source provenance freshly exported with the revised head/hair'}])),
 skinGeneratorHashMeaning:'prepare_character_textures.py is an upstream ancestor only; current style maps are exactly replayed by bake_animated_cast_palette.py from immutable six derivative input images.'};
record.generatorCodeAtAssembly={...previous.generatorCodeAtAssembly};
for(const name of ['author_animated_cast.py','bake_animated_cast_palette.py','record_animated_cast_provenance.mjs'])record.generatorCodeAtAssembly[name]={file:'tools/'+name,sha256:sha('tools/'+name),bytes:fs.statSync(path.join(root,'tools/'+name)).size};
record.maps={};for(const char of ['marc','claire'])for(const kind of ['face-color','face-surface','hair','top','bottom']){const name=char+'-'+kind+'.webp',file='game3d/public/textures/characters/'+name;record.maps[name]={bytes:fs.statSync(path.join(root,file)).size,sha256:sha(file)};}
assert.equal(Object.keys(record.maps).length,10);record.runtimeAssetCount=record.expectedCompleteRuntimeAssetCount=10;
fs.writeFileSync(path.join(root,'game3d/public/textures/characters/atlas-provenance.json'),JSON.stringify(record,null,2)+'\n');
const license={schema:1,license:'CC0-1.0',title:'Animated adult casting 02 — original adaptation of pinned MakeHuman assets',notAScan:true,upstreamSkin:previous.nativeSources,detailSources:previous.detailSources,upstreamHair:read('docs/HUMAN-HAIR-SOURCES.json'),authoring:record.styleProvenance,maps:Object.fromEntries(Object.keys(expected.maps).map(name=>[name,record.maps[name]])),reviewScope:record.nativeAcceptance};
fs.writeFileSync(path.join(root,'game3d/public/licenses/animated-cast.json'),JSON.stringify(license,null,2)+'\n');
console.log(JSON.stringify({status:'PASS',maps:10,sources:sourceHashes,nativeAcceptance:record.nativeAcceptance.status}));
