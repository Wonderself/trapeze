// Merge independently reviewed complete actors; never replace an actor silently.
import fs from 'node:fs';
import {serializeFullHumanFloat32} from './bright_human_float32_text.mjs';
import {readNativeWardrobeBind} from './legacy_wardrobe_source.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {validateRenderPalette} from './bright_human_render_contract.mjs';
const args=process.argv.slice(2),output=args.find(value=>value.startsWith('--output='))?.slice(9),inputs=args.filter(value=>!value.startsWith('--'));
if(!output||!inputs.length)throw Error('Usage: node tools/bright_human_full_merge.mjs MARC.json CLAIRE.json --output=human-sport.json');
const legacy=readNativeWardrobeBind(),characters={};
const normalPolicy='skin-seam-neighbor-cells-2e-6-v2';let bones=null;
for(const input of inputs){
 const pack=JSON.parse(fs.readFileSync(input,'utf8'));assert.equal(pack.kind,'authored-full-human-geometry');assert.equal(pack.schema,1);assert.equal(pack.normalPolicy,normalPolicy);if(bones)assert.deepEqual(pack.bones,bones,'Do not silently combine different render palettes');else bones=pack.bones;
 for(const [character,actor]of Object.entries(pack.characters)){
  validateRenderPalette(pack.bones,actor,legacy.bones);
  assert(!characters[character],'Duplicate complete actor '+character);assert(actor.source?.blendSHA256);
  assert.deepEqual(actor.bindArms,legacy.characters[character].bindArms);characters[character]=actor;
 }
}
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,serializeFullHumanFloat32({schema:1,kind:'authored-full-human-geometry',normalPolicy,bones,characters})+'\n');
console.log(JSON.stringify({output,characters:Object.keys(characters),bytes:fs.statSync(output).size}));
