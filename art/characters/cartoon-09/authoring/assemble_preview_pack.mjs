// External diagnostic preview assembly. No canonical writes, build or rendering.
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import{createHash}from'node:crypto';import assert from'node:assert/strict';
const args=process.argv.slice(2),option=k=>args[args.indexOf(k)+1];
const repo='/workspace/trapeze',out=path.resolve(option('--out'));
assert(!fs.existsSync(out),'Use a fresh immutable preview directory');
const actors=Object.fromEntries(['marc','claire'].map(c=>[c,{master:path.resolve(option('--'+c+'-master')),map:path.resolve(option('--'+c+'-map')),pair:path.resolve(option('--'+c+'-pair'))}]));
const sha=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex');
for(const[c,a]of Object.entries(actors)){a.fresh=JSON.parse(fs.readFileSync(a.pair));assert.equal(a.fresh.sourceSHA256,sha(a.master),c+' pair/master mismatch');assert.equal(JSON.parse(fs.readFileSync(a.map)).sourceBlendSHA256,sha(a.master),c+' map/master mismatch');}
fs.mkdirSync(out,{recursive:true});const data=path.join(out,'game3d/src/data');
fs.cpSync(path.join(repo,'game3d/src'),path.join(out,'game3d/src'),{recursive:true});
fs.cpSync(path.join(repo,'tools'),path.join(out,'tools'),{recursive:true,filter:p=>!p.includes('/__pycache__')});
fs.cpSync(path.join(repo,'game3d/test'),path.join(out,'game3d/test'),{recursive:true,filter:p=>!p.startsWith(path.join(repo,'game3d/test/out'))});
fs.copyFileSync(path.join(repo,'game3d/package.json'),path.join(out,'game3d/package.json'));
for(const[p,target]of[['art',repo+'/art'],['node_modules',repo+'/game3d/node_modules'],['game3d/node_modules',repo+'/game3d/node_modules']])fs.symlinkSync(target,path.join(out,p),'dir');
const logs=[];function run(script,argv){const r=spawnSync(process.execPath,[repo+'/tools/'+script,...argv],{cwd:repo,encoding:'utf8',maxBuffer:10*1024*1024});logs.push(r.stdout+r.stderr);assert.equal(r.status,0,script+': '+r.stdout+r.stderr);}
run('bright_human_full_merge.mjs',Object.values(actors).map(a=>path.join(path.dirname(a.pair),'human-sport.json')).concat('--output='+data+'/human-sport.json'));
run('bright_human_merge.mjs',Object.values(actors).map(a=>path.join(path.dirname(a.pair),'head-sculpt.json')).concat('--output='+data+'/human-sculpt.json'));
run('generate_posed_garment_normal_groups.mjs',['--pack',data+'/human-sport.json',...Object.entries(actors).flatMap(([c,a])=>['--rim-map',c+'='+a.map,'--blend',c+'='+a.master]),'--out',out+'/posed-generated.json','--report',out+'/posed-source-report.json']);
fs.copyFileSync(out+'/posed-generated.json',data+'/posed-garment-normal-groups.json');
const report={schema:1,status:'INPUT_READY_ART_AND_GEOMETRY_QUALIFICATION_PENDING',canonicalUntouched:true,actors:Object.fromEntries(Object.entries(actors).map(([c,a])=>[c,{master:a.master,masterSHA256:sha(a.master),freshPair:a.pair,freshPairSHA256:sha(a.pair),topFitMap:a.map,topFitMapSHA256:sha(a.map)}])),data:Object.fromEntries(['human-sculpt.json','human-sport.json','posed-garment-normal-groups.json'].map(n=>[n,{file:data+'/'+n,sha256:sha(data+'/'+n)}])),limits:['Diagnostic source preview only, no beauty or publication acceptance','Source quality and actual closed-lid reports remain separately required','No canonical sources or product data were changed']};fs.writeFileSync(out+'/assembly.log',logs.join('\n'));fs.writeFileSync(out+'/input-ready.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
