// CPU-only metadata assembly. Never promotes sources or certifies native art.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const args = Object.fromEntries(process.argv.slice(2).map(arg => {
  assert(arg.startsWith('--') && arg.includes('='), 'Use --name=value');
  const at = arg.indexOf('='); return [arg.slice(2, at), arg.slice(at + 1)];
}));
for (const key of Object.keys(args)) assert(['repo','family','output-dir'].includes(key), 'Unknown option: ' + key);
assert(args.repo && args['output-dir'], 'Required: --repo=ROOT --output-dir=FRESH_DIR [--family=ARCHIVE_DIR]');
const repo = path.resolve(args.repo), familyName = 'art/characters/child-cast-03';
const family = path.resolve(args.family || path.join(repo, familyName));
const out = path.resolve(args['output-dir']);
assert(!fs.existsSync(out), 'Output must be fresh; existing evidence is never overwritten');
assert(out !== repo && !out.startsWith(repo + path.sep), 'Use an external staging output directory');
const actors = ['marc','claire'], kinds = ['face-color','face-surface','hair','top','bottom'];
const mapNames = actors.flatMap(actor => kinds.map(kind => `${actor}-${kind}.webp`));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
function safe(base, name) {
  assert(typeof name === 'string' && name && !name.includes('\\') && !path.isAbsolute(name) && !name.split('/').some(v => !v || v === '.' || v === '..'), 'Invalid relative file: ' + name);
  const file = path.join(base, name); assert(fs.statSync(file).isFile(), 'Not a file: ' + file); return file;
}
function record(base, name) {
  const bytes = fs.readFileSync(safe(base, name)); return {file:name, bytes:bytes.length, sha256:hash(bytes)};
}
function checked(base, name, pin) {
  assert(pin && /^[a-f0-9]{64}$/.test(pin.sha256), 'Missing SHA256 pin: ' + name);
  const actual = record(base, name); assert.equal(actual.sha256, pin.sha256, 'SHA mismatch: ' + name);
  assert(Number.isInteger(pin.bytes) && pin.bytes >= 0, 'Missing byte-count pin: ' + name);
  assert.equal(actual.bytes, pin.bytes, 'Byte-count mismatch: ' + name); return actual;
}
const inputManifest = read(safe(family, 'inputs/manifest.json'));
assert.equal(inputManifest.schema, 1); assert(/^[a-f0-9]{40}$/.test(inputManifest.baseRevision));
const inputs = Object.fromEntries(Object.entries(inputManifest.files).map(([name,pin]) => [name,checked(path.join(family,'inputs'),name,pin)]));
for (const actor of actors) assert(inputs[`sculpt/${actor}/source.blend`], 'Archive actual adult source: ' + actor);
for (const name of mapNames) assert(inputs['maps/' + name], 'Archive all ten current input maps');
for (const name of ['atlas-provenance.json','animated-cast.json','HUMAN-HAIR-SOURCES.json']) assert(inputs[name], 'Missing historical record: ' + name);
const prior = read(safe(family,'inputs/atlas-provenance.json'));
const upstreamHair = read(safe(family,'inputs/HUMAN-HAIR-SOURCES.json'));

const authoring = read(safe(family,'authoring-manifest.json'));
assert.equal(authoring.schema,1);
assert(Array.isArray(authoring.designs) && authoring.designs.length, 'Archive the actual child design');
assert(Array.isArray(authoring.scripts) && authoring.scripts.length, 'Archive actual authoring scripts');
assert(typeof authoring.palette === 'string', 'Archive the final palette');
const authored = Object.fromEntries(Object.entries(authoring.files).map(([name,pin]) => [name,checked(family,name,pin)]));
for(const name of [...authoring.designs,...authoring.scripts,authoring.palette]) assert(authored[name], 'Unpinned authoring file: ' + name);
const palette = read(safe(family,authoring.palette));
const expected = read(safe(family,'expected-outputs.json'));
assert.equal(expected.schema,1);
const required = [
  ...actors.map(a => `art/characters/sculpt/${a}/source.blend`),
  ...mapNames.map(n => 'game3d/public/textures/characters/' + n),
  'game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json',
  'game3d/src/data/posed-garment-normal-groups.json',
  ...['anatomical-surfaces.js','character-surfaces.js','native-wardrobe.js','player.js'].map(n => 'game3d/src/' + n),
];
for(const name of required) assert(expected.files[name], 'Missing reviewed output pin: ' + name);
const outputs = Object.fromEntries(Object.entries(expected.files).map(([name,pin]) => [name,checked(repo,name,pin)]));
const fullFile='game3d/src/data/human-sport.json', headFile='game3d/src/data/human-sculpt.json';
const full=read(path.join(repo,fullFile)), head=read(path.join(repo,headFile));
assert.equal(full.bones.length,21,'Current casting must use FULL21');
assert.deepEqual(Object.keys(full.characters).sort(),actors.slice().sort());
assert.deepEqual(Object.keys(head.characters).sort(),actors.slice().sort());
const sources={};
for(const actor of actors){
  const file=`art/characters/sculpt/${actor}/source.blend`, source=outputs[file];
  assert.notEqual(source.sha256,inputs[`sculpt/${actor}/source.blend`].sha256,'Child source must differ from adult input: '+actor);
  assert.equal(full.characters[actor].renderRigVersion,21);
  for(const ref of [full.characters[actor].source,head.sources[actor]]){
    assert.equal(ref.blend,file,'Canonical portable source path: '+actor);
    assert.equal(ref.blendSHA256,source.sha256,'Runtime/source mismatch: '+actor);
  }
  sources[actor]=source;
}
const archived = name => ({...record(family,name),file:familyName+'/'+name});
const maps = Object.fromEntries(mapNames.map(name=>{
  const r=outputs['game3d/public/textures/characters/'+name], old=inputs['maps/'+name];
  return [name,{bytes:r.bytes,sha256:r.sha256,inputSHA256:old.sha256,unchangedFromInput:r.sha256===old.sha256}];
}));
const pending={status:'CHILD_CAST_NATIVE_ART_REVIEW_PENDING',scope:'CPU lineage and runtime file integrity only. Native child appearance acceptance must be recorded separately by the reviewer; release QA is not certified.'};
const provenance={schema:1,license:'CC0-1.0',family:familyName,
  inputManifest:archived('inputs/manifest.json'),
  design:authoring.designs.map(archived),palette:archived(authoring.palette),
  authoringManifest:archived('authoring-manifest.json'),
  scripts:authoring.scripts.map(archived),
  reviewedOutputManifest:archived('expected-outputs.json'),sourceHashes:sources,
  reproduction:'Apply the archived child source operators to the pinned published adult input sources, then export each real saved child source as a fresh FULL/HEAD pair. Run palette recipes from archived input maps, never cumulatively from served outputs.',
};
const atlas={schema:1,authoring:'Original child-cast-03 source sculpt and pigment adaptation. The actual child body and head geometry are freshly exported from the two canonical editable sources; the archived adult casting is an input and historical record.',
  nativeSources:prior.nativeSources,detailSources:prior.detailSources,size:1024,
  skinTones:Object.fromEntries(actors.map(a=>[a,palette.skin[a].baseSRGB])),maps,
  runtimeAssetCount:mapNames.length,expectedCompleteRuntimeAssetCount:mapNames.length,
  runtimeSculptContext:{...outputs[headFile],schema:head.schema,role:'Actual child HEAD consumed by runtime'},
  bodyGeometrySources:Object.fromEntries(actors.map(a=>[a,{...outputs[fullFile],source:sources[a],authoredFullGeometry:true,renderRigVersion:21,role:'Actual newly authored child body geometry, not the adult body relabelled'}])),
  posedGarmentNormalBinding:outputs['game3d/src/data/posed-garment-normal-groups.json'],
  runtimeMaterialSources:required.filter(n=>n.endsWith('.js')).map(n=>outputs[n]),
  styleProvenance:provenance,nativeAcceptance:pending,
  historicalAdultInput:{baseRevision:inputManifest.baseRevision,atlas:archived('inputs/atlas-provenance.json'),license:archived('inputs/animated-cast.json'),scope:'Immutable adult metadata, including its native acceptance, preserved verbatim as history; no adult approval is transferred to this child casting.'},
  mapLineage:'Each map records its pinned adult input. Unchanged garment carriers remain unchanged images; this record does not claim a new garment bake or native art acceptance.',
  skinGeneratorHashMeaning:'The archived child palette/source recipes and their pinned inputs define this adaptation. Upstream adult texture generators are ancestors only.',
};
const license={schema:1,license:'CC0-1.0',title:'Child casting 03 — original source sculpt and pigment adaptation',notAScan:true,
  upstreamSkin:prior.nativeSources,detailSources:prior.detailSources,upstreamHair,
  authoring:provenance,maps,reviewScope:pending,historicalAdultInput:atlas.historicalAdultInput};
// Recheck all pins after assembly, before writing either wrapper.
for(const [name,pin] of Object.entries(inputManifest.files))checked(path.join(family,'inputs'),name,pin);
for(const [name,pin] of Object.entries(authoring.files))checked(family,name,pin);
for(const [name,pin] of Object.entries(expected.files))checked(repo,name,pin);
const write=(name,value)=>{const file=path.join(out,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(value,null,2)+'\n',{flag:'wx'});};
write('textures/characters/atlas-provenance.json',atlas);write('licenses/child-cast.json',license);
const result={schema:1,status:'CHILD_CAST_LINEAGE_VERIFIED_NATIVE_ART_PENDING',maps:mapNames.length,sources,
  recorder:{sha256:hash(fs.readFileSync(fileURLToPath(import.meta.url)))},
  inputManifest:archived('inputs/manifest.json'),authoringManifest:archived('authoring-manifest.json'),expectedOutputs:archived('expected-outputs.json'),
  outputs:['textures/characters/atlas-provenance.json','licenses/child-cast.json'].map(n=>record(out,n)),nativeAcceptance:pending};
write('result.json',result);console.log(JSON.stringify(result,null,2));
