// Safe public export command: fresh temporary outputs, Python failures fatal,
// source .blend byte-for-byte unchanged, then publish the completed derivatives.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2),source=args[0],option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1);
const output=option('--output'),evidence=option('--evidence'),parts=option('--parts'),sculptSchema=option('--sculpt-schema')||'1';
if(!['1','2'].includes(sculptSchema))throw Error('Unsupported sculpt schema');
if(!source||!output)throw Error('Usage: node tools/bright_human_pipeline.mjs SOURCE.blend --output=PATCH.json [--evidence=DIR]');
const hash=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const originalHash=hash(source),temporary=fs.mkdtempSync(path.join(os.tmpdir(),'bright-human-export-'));
const raw=path.join(temporary,'raw.json'),patch=path.join(temporary,'sculpt.json'),report=path.join(temporary,'report.json');
const commands=[];
try{
  const run=(command,argv)=>{
    commands.push([command,...argv]);
    const result=spawnSync(command,argv,{cwd:root,encoding:'utf8',env:{...process.env,OPENBLAS_NUM_THREADS:'1'},maxBuffer:4*1024*1024});
    if(evidence){fs.mkdirSync(evidence,{recursive:true});fs.appendFileSync(path.join(evidence,'export.log'),result.stdout+result.stderr);}
    if(result.error||result.status!==0)throw Error(result.error?.message||`Export failed (${result.status}): ${result.stdout}${result.stderr}`);
  };
  run('blender',['--background',path.resolve(source),'--python-exit-code','1','--python',path.join(root,'tools/bright_human_export.py'),'--','--output',raw,...(parts?['--parts',parts]:[])]);
  run(process.execPath,[path.join(root,'tools/bright_human_compile.mjs'),raw,'--output='+patch,'--report='+report,'--sculpt-schema='+sculptSchema]);
  if(hash(source)!==originalHash)throw Error('Authoritative source was modified during export');
  fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.copyFileSync(patch,output);
  const manifest={schema:1,kind:'bright-human-fresh-export',source:path.resolve(source),sourceSHA256:originalHash,sourceUnchanged:true,
    output:path.resolve(output),outputSHA256:hash(output),outputBytes:fs.statSync(output).size,commands,
    report:JSON.parse(fs.readFileSync(report,'utf8'))};
  if(evidence){
    for(const [from,name]of [[raw,'raw.json'],[report,'report.json']])fs.copyFileSync(from,path.join(evidence,name));
    fs.writeFileSync(path.join(evidence,'fresh-export.json'),JSON.stringify(manifest,null,2)+'\n');
  }
  console.log(JSON.stringify({source:manifest.source,sourceUnchanged:true,output:manifest.output,outputSHA256:manifest.outputSHA256,bytes:manifest.outputBytes}));
}finally{fs.rmSync(temporary,{recursive:true,force:true});}
