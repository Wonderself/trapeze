// CPU-only model identity refresh. Welcome art and its provenance stay independent.
import {writeFile,mkdir} from 'node:fs/promises';import path from 'node:path';
import {characterIdentity} from './character_identity.mjs';
const arg=name=>process.argv.find(v=>v.startsWith(name+'='))?.slice(name.length+1);
if(!arg('--repo')||!arg('--output'))throw Error('Use --repo=REPO --output=MODEL_MANIFEST.json');
const repo=path.resolve(arg('--repo')),output=path.resolve(arg('--output'));
const characters=Object.fromEntries(['marc','claire'].map(character=>{const identity=characterIdentity(path.join(repo,'game3d'),character);return[character,{character,identityHash:identity.hash,identitySources:identity.sources}];}));
await mkdir(path.dirname(output),{recursive:true});await writeFile(output,JSON.stringify({version:1,kind:'runtime-character-model-identities',characters},null,2)+'\n');
console.log(JSON.stringify({output,identities:Object.fromEntries(Object.entries(characters).map(([key,value])=>[key,value.identityHash]))}));
