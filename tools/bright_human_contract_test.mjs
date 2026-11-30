// Fail-closed exporter checks. Mutations exist in Blender memory only; the
// saved authoritative source is never modified. No browser, rendering or GPU.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const source=process.argv[2],output=process.argv[3];
if(!source||!output)throw Error('Usage: node tools/bright_human_contract_test.mjs SOURCE.blend REPORT.json');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const hash=()=>createHash('sha256').update(fs.readFileSync(source)).digest('hex'),before=hash();
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'bright-human-contract-'));
const cases=[
 ['cornerUV',"import bpy; bpy.data.objects['bright.head'].data.uv_layers.active.data[0].uv.x += .02"],
 ['vertexIdentity',"import bpy; bpy.data.objects['bright.head'].data.attributes['bright_master_vertex_id'].data[0].value = -1"],
 ['skinWeights',"import bpy; o=bpy.data.objects['bright.chest']; o.vertex_groups[0].add([0], .5, 'REPLACE')"],
 ['protectedNeck',"import bpy; o=bpy.data.objects['bright.head']; k=o.data.shape_keys.key_blocks[0]; i=min(range(len(k.data)),key=lambda i:k.data[i].co.z); [key.data[i].co.__setitem__(2,key.data[i].co.z-.01) for key in o.data.shape_keys.key_blocks]"],
 ['unsupportedModifier',"import bpy; bpy.data.objects['bright.head'].modifiers.new('Unexported sculpt subdivision', 'SUBSURF')"],
 ['basisOnlySculpt',"import bpy; o=bpy.data.objects['bright.head']; k=o.data.shape_keys.key_blocks[0]; i=max(range(len(k.data)),key=lambda i:k.data[i].co.z); k.data[i].co.x += .01"],
];
const report={schema:1,status:'PASS',source:path.resolve(source),sourceSHA256:before,cases:[]};
try{
 for(const [name,expression]of cases){
  const raw=path.join(temporary,name+'.json');
  const result=spawnSync('blender',['--background',path.resolve(source),'--python-exit-code','1','--python-expr',expression,
    '--python',path.join(root,'tools/bright_human_export.py'),'--','--output',raw],
    {cwd:root,encoding:'utf8',env:{...process.env,OPENBLAS_NUM_THREADS:'1'},maxBuffer:1024*1024});
  assert(!result.error,result.error?.message);assert.notEqual(result.status,0,name+' must reject');assert(!fs.existsSync(raw),name+' cannot leave a stale successful derivative');
  report.cases.push({name,status:'REJECTED_AS_REQUIRED',exitCode:result.status,reason:(result.stdout+result.stderr).match(/(?:RuntimeError|SystemExit):[^\n]+/)?.[0]||'Python contract rejected'});
 }
 assert.equal(hash(),before,'Negative probes must preserve source bytes');
 report.sourceUnchanged=true;fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify(report));
}finally{fs.rmSync(temporary,{recursive:true,force:true});}
