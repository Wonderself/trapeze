// CPU-only model identity refresh. Welcome art and its provenance stay independent.
import {writeFile,mkdir,readFile} from 'node:fs/promises';import path from 'node:path';
import {characterIdentity,PIXEL_CHARACTER_IDENTITY_SCHEME} from './character_identity.mjs';
const arg=name=>process.argv.find(v=>v.startsWith(name+'='))?.slice(name.length+1);
if(!arg('--repo')||!arg('--output'))throw Error('Use --repo=REPO --output=MODEL_MANIFEST.json');
const repo=path.resolve(arg('--repo')),output=path.resolve(arg('--output'));
const characters=Object.fromEntries(['marc','claire'].map(character=>{const identity=characterIdentity(path.join(repo,'game3d'),character);return[character,{character,identityHash:identity.hash,identitySources:identity.sources}];}));
const profile=JSON.parse(await readFile(path.join(repo,'game3d/src/character-render-profile.json'),'utf8')),pixel=profile.id==='pixel14-voxel-v1'&&profile.mode==='pixel';
await mkdir(path.dirname(output),{recursive:true});await writeFile(output,JSON.stringify({version:1,kind:'runtime-character-model-identities',...(pixel?{renderProfile:profile.id,identityScheme:PIXEL_CHARACTER_IDENTITY_SCHEME}:{}),characters},null,2)+'\n');
console.log(JSON.stringify({output,identities:Object.fromEntries(Object.entries(characters).map(([key,value])=>[key,value.identityHash]))}));
