// CPU-only resize/encoding and provenance; does not paint, render or launch a server.
// node tools/import_character_illustrations.mjs --repo=REPO --spec=SPEC.json --output-root=NEW_PAYLOAD
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {characterIdentity} from './character_identity.mjs';
import {serializePortraitRuntime} from './portrait_runtime_projection.mjs';
const option=name=>process.argv.find(v=>v.startsWith(name+'='))?.slice(name.length+1);
const repo=path.resolve(option('--repo')||path.join(path.dirname(fileURLToPath(import.meta.url)),'..'));
if(!option('--spec')||!option('--output-root'))throw Error('Use --spec=SPEC.json --output-root=NEW_PAYLOAD');
const specPath=path.resolve(option('--spec')),spec=JSON.parse(await readFile(specPath,'utf8')),destination=path.resolve(option('--output-root'));
if(destination===repo)throw Error('Create a reviewable external payload, then promote its exact files');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const put=async(file,body)=>{const target=path.join(destination,file);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,body);};
const actors=['marc','claire'],license={kind:'original-generated-artwork',provider:'OpenAI',termsURL:'https://openai.com/policies/terms-of-use/',note:'Original images generated for this project. No third-party photograph or copied character artwork is used. This record does not assert a CC0 license.'};
if(spec.version!==1||Object.keys(spec.illustrations||{}).sort().join(',')!==[...actors].sort().join(','))throw Error('Spec requires exactly Marc and Claire');
const old=await readFile(path.join(repo,'game3d/src/assets/portraits/provenance.json'));
const historyFile='art/characters/menu-illustrations/history/previous-provenance.json';
await put(historyFile,old);
for(const actor of actors)for(const width of[320,640]){const file=`${actor}-${width}.webp`;await put('art/characters/menu-illustrations/history/'+file,await readFile(path.join(repo,'game3d/src/assets/portraits',file)));}
await put('art/characters/menu-illustrations/source-spec.json',JSON.stringify(spec,null,2)+'\n');
const portraits={},characters={};
for(const actor of actors){
 const row=spec.illustrations[actor],source=path.resolve(path.dirname(specPath),row.source),bytes=await readFile(source);
 if(row.casting?.character!==actor||!['10-12','about 10'].includes(row.casting.ageIntent)||row.casting.hair!=='blond'||typeof row.casting.outfit!=='string')throw Error(actor+': explicit child casting reference required');
 if(!row.generation?.provider||!row.generation.prompt?.trim()||!Number.isFinite(Date.parse(row.generation.createdAt)))throw Error(actor+': provide exact prompt/provider/date');
 if(!['exact-4:5','center-4:5'].includes(row.cropPolicy))throw Error(actor+': choose explicit exact-4:5 or center-4:5 cropPolicy');
 const sourceFile=`art/characters/menu-illustrations/sources/${actor}.png`;await put(sourceFile,bytes);
 const dimensions=JSON.parse(execFileSync('python',['-c',"from PIL import Image;import json,sys;im=Image.open(sys.argv[1]);assert im.format=='PNG','Original source must be PNG';print(json.dumps(list(im.size)))",source],{encoding:'utf8'}));
 const sourceImage={file:sourceFile,sha256:sha(bytes),bytes:bytes.length,width:dimensions[0],height:dimensions[1]};
 const identity={character:actor,source:'original-character-illustration',generation:row.generation,sourceImage,casting:row.casting,cropPolicy:row.cropPolicy};
 const artHash=sha(Buffer.from(JSON.stringify(identity))),variants=[];
 for(const width of[320,640]){
  const file=`${actor}-${width}.webp`,target=path.join(destination,'game3d/src/assets/portraits',file);await mkdir(path.dirname(target),{recursive:true});
  execFileSync('python',['-c',"from PIL import Image,ImageOps;import sys;im=Image.open(sys.argv[1]).convert('RGB');w=int(sys.argv[3]);assert sys.argv[4]!='exact-4:5' or abs(im.width/im.height-.8)<.001,'Use explicit center-4:5 to crop non4:5 source';im=ImageOps.fit(im,(w,w*5//4),method=Image.Resampling.LANCZOS,centering=(.5,.5));im.save(sys.argv[2],format='WEBP',quality=86,method=6)",source,target,String(width),row.cropPolicy]);
  const encoded=await readFile(target);variants.push({file,width,height:width*5/4,bytes:encoded.length,sha256:sha(encoded)});
 }
 portraits[actor]={...identity,artHash,variants};const model=characterIdentity(path.join(repo,'game3d'),actor);characters[actor]={character:actor,identityHash:model.hash,identitySources:model.sources};
}
const full={version:2,kind:'original-character-illustrations',license,history:[{file:historyFile,sha256:sha(old),kind:JSON.parse(old).kind}],note:'Original drawings reference the blond child casting. Artistic facial proportions and pixels are not claims of runtime 3D geometry identity. Runtime model identities are recorded separately.',portraits};
const fullJSON=JSON.stringify(full,null,2)+'\n',runtime=serializePortraitRuntime(full);
const total=Object.values(portraits).flatMap(p=>p.variants).reduce((n,v)=>n+v.bytes,0);if(total>180000)throw Error(`Illustration budget exceeded: ${total}>180000 bytes; tune source or encoder before promotion`);
await put('game3d/src/assets/portraits/provenance.json',fullJSON);await put('game3d/src/assets/portraits/runtime.json',runtime);await put('game3d/public/licenses/character-portraits.json',fullJSON);
await put('game3d/public/licenses/character-models.json',JSON.stringify({version:1,kind:'runtime-character-model-identities',characters},null,2)+'\n');
console.log(JSON.stringify({destination,totalBytes:total,runtimeBytes:Buffer.byteLength(runtime),artHashes:Object.fromEntries(actors.map(a=>[a,portraits[a].artHash]))}));
