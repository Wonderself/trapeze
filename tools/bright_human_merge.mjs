// Assemble reviewed per-actor exports without losing either artistic source.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const args=process.argv.slice(2),output=args.find(value=>value.startsWith('--output='))?.slice('--output='.length);
const inputs=args.filter(value=>!value.startsWith('--'));
if(!output||!inputs.length)throw Error('Usage: node tools/bright_human_merge.mjs MARC.json CLAIRE.json --output=human-sculpt.json');
const characters={},sources={};let normalPolicy=null,quantization=null,schema=null,morphDeltaEncoding=null;
for(const input of inputs){
 const patch=JSON.parse(fs.readFileSync(input,'utf8'));
 if(![1,2].includes(patch.schema)||patch.kind!=='bright-human-sculpt-deltas'||patch.schema===2&&patch.morphDeltaEncoding!=='common-addend-plus-residual-one-f32-v1')throw Error('Unknown sculpt export '+input);
 if(normalPolicy!==null&&(normalPolicy!==patch.normalPolicy||quantization!==patch.quantization))throw Error('Cannot merge incompatible normal/quantization policies');
 if(schema!==null&&(schema!==patch.schema||morphDeltaEncoding!==(patch.morphDeltaEncoding||null)))throw Error('Cannot merge different sculpt encodings');
 schema=patch.schema;morphDeltaEncoding=patch.morphDeltaEncoding||null;normalPolicy=patch.normalPolicy;quantization=patch.quantization;
 for(const [character,parts]of Object.entries(patch.characters)){
  if(characters[character])throw Error('Duplicate actor export '+character+'; choose one reviewed source');
  const source=patch.sources?.[character]||patch.source;
  if(!source?.blendSHA256)throw Error('Missing authoritative source hash '+character);
  characters[character]=parts;sources[character]=source;
 }
}
const sourceManifestSHA256=createHash('sha256').update(JSON.stringify(sources)).digest('hex');
const patch={schema,kind:'bright-human-sculpt-deltas',quantization,normalPolicy,...(morphDeltaEncoding?{morphDeltaEncoding}:{}),sources,sourceManifestSHA256,characters};
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(patch)+'\n');
console.log(JSON.stringify({output,characters:Object.keys(characters),sourceManifestSHA256,bytes:fs.statSync(output).size}));
