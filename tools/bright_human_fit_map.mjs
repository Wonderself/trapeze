// Derive a new diagnostic map witness from the exact exported Float32 arrays.
// Original artist maps and runtime data remain unchanged.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {makeReferenceOffsetContract} from './bright_fit_checks.mjs';
const args=process.argv.slice(2),[packPath,mapPath]=args,option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const garment=option('--garment'),output=option('--output');
if(!packPath||!mapPath||!['top','bottom'].includes(garment)||!output)throw Error('Usage: node tools/bright_human_fit_map.mjs FULL.json ARTIST-MAP.json --garment=bottom [--character=marc] --output=NEW-MAP.json');
assert(!fs.existsSync(output),'A new map witness path is required');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex'),packBytes=fs.readFileSync(packPath),mapBytes=fs.readFileSync(mapPath);
const pack=JSON.parse(packBytes),map=JSON.parse(mapBytes),names=Object.keys(pack.characters||{});
assert.equal(pack.kind,'authored-full-human-geometry');
const character=option('--character')||(names.length===1?names[0]:null),actor=pack.characters[character];
assert(actor,'A specific exported actor is required');
if(map.character)assert.equal(map.character,character);if(map.garment)assert.equal(map.garment,garment);
map.character=character;map.garment=garment;
map.authoredReferenceOffset=makeReferenceOffsetContract(actor.chest,actor[garment],map,{
 blendSHA256:actor.source.blendSHA256,fullPackSHA256:hash(packBytes),originalMapSHA256:hash(mapBytes),
 character,garment,composedBodySource:actor.source.compositionSources?.bodySource||null});
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(map)+'\n');
console.log(JSON.stringify({output,character,garment,mapSHA256:hash(fs.readFileSync(output)),contract:map.authoredReferenceOffset}));
