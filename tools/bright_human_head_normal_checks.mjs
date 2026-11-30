// Independent consumer check: unchanged complete geometric neighborhoods must
// retain the actual Basis normal in every absolute head morph.
import fs from 'node:fs';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createHero} from '../game3d/src/player.js';
const args=process.argv.slice(2),option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const character=option('--character')||'marc',output=option('--report'),diagnose=args.includes('--diagnose-reference');
const sculpture=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url)));
const patch=sculpture.characters?.[character]?.head;
if(!diagnose)assert.equal(patch?.morphNormalPolicy,'basis-transport','Explicit saved source policy required');
const previousFull=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__,previousSculpt=globalThis.__TRAPEZE_SCULPT_DISABLED__;
const releaseLegacy=installLegacyWardrobeForAuthoring();
try{
globalThis.__TRAPEZE_SCULPT_DISABLED__=true;globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;
const reference=createHero(character).userData.face.geometry;
globalThis.__TRAPEZE_SCULPT_DISABLED__=false;globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=false;
const actual=createHero(character).userData.face.geometry;
assert.deepEqual(Array.from(actual.index.array),Array.from(reference.index.array));
const count=actual.attributes.position.count,adjacency=Array.from({length:count},(_,id)=>new Set([id])),indices=Array.from(actual.index.array);
for(let i=0;i<indices.length;i+=3){const tri=indices.slice(i,i+3);for(const id of tri)for(const other of tri)adjacency[id].add(other);}
const coincident=new Map();
for(let id=0;id<count;id++){
 const p=reference.attributes.position,key=[p.getX(id),p.getY(id),p.getZ(id)].map(value=>Math.round(value*1e6)).join(',');
 if(!coincident.has(key))coincident.set(key,[]);coincident.get(key).push(id);
}
const dependencies=Array.from({length:count},()=>null);
for(const ids of coincident.values()){
 const all=new Set();for(const id of ids)for(const neighbor of adjacency[id])all.add(neighbor);
 for(const id of ids)dependencies[id]=[...all];
}
const p=actual.attributes.position.array,n=actual.attributes.normal.array,cut=Math.min(...Array.from(reference.attributes.position.array).filter((_,i)=>i%3===1));
const cutIDs=Array.from({length:count},(_,id)=>id).filter(id=>Math.abs(reference.attributes.position.getY(id)-cut)<1e-6);
const report={schema:1,kind:'actual-head-stationary-neighborhood-normal-check',character,policy:patch?.morphNormalPolicy||'historical-reference',
 source:sculpture.sources?.[character]||sculpture.source,status:'PASS',cut,cutVertices:cutIDs.length,morphs:[],
 method:'Independent complete triangle/UV-coincident one-ring position equality on actual consumed morph attributes; exact numeric Float32 normal equality'};
for(let key=0;key<4;key++){
 const mp=actual.morphAttributes.position[key].array,mn=actual.morphAttributes.normal[key].array;
 let stationary=0,jumps=0,maximum=0,acting=0,actingNormalDifferences=0,neckJumps=0;
 for(let id=0;id<count;id++){
  const same=dependencies[id].every(neighbor=>[0,1,2].every(axis=>p[neighbor*3+axis]===mp[neighbor*3+axis]));
  const error=Math.max(...[0,1,2].map(axis=>Math.abs(n[id*3+axis]-mn[id*3+axis])));
  if(same){stationary++;maximum=Math.max(maximum,error);if(error!==0)jumps++;}
  else{acting++;if(error!==0)actingNormalDifferences++;}
  if(cutIDs.includes(id)){
   if([0,1,2].some(axis=>p[id*3+axis]!==mp[id*3+axis]))throw Error('Protected cervical geometry moves in a face morph');
   if(error!==0)neckJumps++;
  }
 }
 if(jumps||neckJumps)report.status='REWORK';
 assert(acting>0&&actingNormalDifferences>0,'Acting eyelid/expression normals must be derived, not all copied from Basis');
 report.morphs.push({index:key,stationaryOneRingVertices:stationary,stationaryNormalJumps:jumps,maximumStationaryComponentError:maximum,
  cervicalNormalJumps:neckJumps,actingVertices:acting,actingNormalDifferences});
}

report.installedSculptSHA256=createHash('sha256').update(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url))).digest('hex');
if(output){assert(!fs.existsSync(output),'Use a fresh report');fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify(report));process.exitCode=report.status==='PASS'?0:1;

}finally{
 releaseLegacy?.();
 if(previousFull===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previousFull;
 if(previousSculpt===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previousSculpt;
}
