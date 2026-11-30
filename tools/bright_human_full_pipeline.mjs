// Atomic authoring pair: full native body and conserved head/hair/hands from
// exactly one saved source. No browser/GPU and no production files by default.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),args=process.argv.slice(2),source=args[0];
const option=key=>args.find(value=>value.startsWith(key+'='))?.slice(key.length+1),output=option('--output-dir'),sculptSchema=option('--sculpt-schema')||'2',fullText=option('--full-text')||'float32';
if(!['1','2'].includes(sculptSchema)||!['full','float32'].includes(fullText))throw Error('Unsupported source encoding option');
if(!source||!output)throw Error('Usage: node tools/bright_human_full_pipeline.mjs SOURCE.blend --output-dir=NEW-DIRECTORY');
if(fs.existsSync(output))throw Error('Use a new immutable candidate export directory');
const hash=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex'),before=hash(source);
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'bright-human-full-')),commands=[],logs=[];
const full=path.join(temporary,'raw-full.json'),head=path.join(temporary,'head-sculpt.json'),sport=path.join(temporary,'human-sport.json'),report=path.join(temporary,'full-report.json');
try{
 const run=(command,argv)=>{
  commands.push([command,...argv]);const result=spawnSync(command,argv,{cwd:root,encoding:'utf8',env:{...process.env,OPENBLAS_NUM_THREADS:'1'},maxBuffer:4*1024*1024});
  logs.push(result.stdout+result.stderr);if(result.error||result.status!==0)throw Error(result.error?.message||logs.at(-1));
 };
 run(process.execPath,[path.join(root,'tools/bright_human_pipeline.mjs'),path.resolve(source),'--parts=head,hair,handNegative,handPositive','--sculpt-schema='+sculptSchema,'--output='+head,'--evidence='+path.join(temporary,'head')]);
 run('blender',['--background',path.resolve(source),'--python-exit-code','1','--python',path.join(root,'tools/bright_human_full_export.py'),'--','--output',full]);
 run(process.execPath,[path.join(root,'tools/bright_human_full_compile.mjs'),full,head,'--output='+sport,'--report='+report,...(fullText==='float32'?['--float32-text']:[])]);
 if(hash(source)!==before)throw Error('Full export modified its saved source');
 fs.mkdirSync(output,{recursive:true});
 for(const [file,name]of [[full,'raw-full.json'],[head,'head-sculpt.json'],[sport,'human-sport.json'],[report,'full-report.json']])fs.copyFileSync(file,path.join(output,name));
 fs.cpSync(path.join(temporary,'head'),path.join(output,'head'),{recursive:true});
 const manifest={schema:1,kind:'same-source-full-human-export-pair',source:path.resolve(source),sourceSHA256:before,sourceUnchanged:true,
  outputs:Object.fromEntries(['head-sculpt.json','human-sport.json'].map(name=>[name,{sha256:hash(path.join(output,name)),bytes:fs.statSync(path.join(output,name)).size}])),commands};
 fs.writeFileSync(path.join(output,'fresh-pair.json'),JSON.stringify(manifest,null,2)+'\n');fs.writeFileSync(path.join(output,'export.log'),logs.join('\n'));
 console.log(JSON.stringify({output,sourceUnchanged:true,...manifest.outputs}));
}finally{fs.rmSync(temporary,{recursive:true,force:true});}
