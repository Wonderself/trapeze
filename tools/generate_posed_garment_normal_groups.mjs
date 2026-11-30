#!/usr/bin/env node
// Offline source authoring. No Three.js, runtime module, renderer or GPU import.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const POLICY='posed-angle-material-frame-v1';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const bytes=array=>Buffer.from(array.buffer,array.byteOffset,array.byteLength);
const shaArray=array=>sha(bytes(array));
const shaPattern=/^[a-f0-9]{64}$/;
function load(file){const absolute=path.resolve(file),buffer=fs.readFileSync(absolute);return{file:absolute,sha256:sha(buffer),value:JSON.parse(buffer)};}
function numericArray(value,name){assert(Array.isArray(value),`${name}: array required`);assert(value.every(Number.isFinite),`${name}: finite numbers required`);return value;}

export function typedTop(top,boneCount){
 const positions=Float32Array.from(numericArray(top.positions,'positions')),normal=Float32Array.from(numericArray(top.normal,'normal')),uv=Float32Array.from(numericArray(top.uv,'uv'));
 const count=positions.length/3;assert(Number.isInteger(count)&&count>0,'positions: nonempty triples required');assert.equal(normal.length,count*3,'normal length');assert.equal(uv.length,count*2,'UV length');
 const rawIndex=numericArray(top.index,'index');assert(rawIndex.length>0&&rawIndex.length%3===0,'triangle index length');assert(rawIndex.every(v=>Number.isInteger(v)&&v>=0&&v<count),'index outside source vertex range');
 // Three r160 setIndex uses Uint32 at 65535, reserved for fixed restart.
 const Index=rawIndex.some(v=>v>=65535)?Uint32Array:Uint16Array,index=Index.from(rawIndex);
 const rawSI=numericArray(top.skinIndex,'skinIndex'),rawSW=numericArray(top.skinWeight,'skinWeight');assert.equal(rawSI.length,count*4);assert.equal(rawSW.length,count*4);assert(rawSI.every(v=>Number.isInteger(v)&&v>=0&&v<boneCount),'skin index outside actual palette');assert(rawSW.every(v=>v>=0&&v<=1),'weight outside [0,1]');
 const skinIndex=Uint16Array.from(rawSI),skinWeight=Float32Array.from(rawSW);
 for(let v=0;v<count;v++){assert(Math.hypot(normal[v*3],normal[v*3+1],normal[v*3+2])>0,'zero source normal');let sum=0;for(let k=0;k<4;k++)sum+=skinWeight[v*4+k];assert(Math.abs(sum-1)<2e-5,'skin weights must sum to one');}
 for(const array of[positions,normal,uv,skinWeight])assert(array.every(Number.isFinite),'Float32 conversion overflow');
 return{positions,normal,uv,index,skinIndex,skinWeight};
}

export function geometrySignature(attributes){let h=2166136261;for(const key of['positions','normal','uv','index','skinIndex','skinWeight'])for(const byte of bytes(attributes[key])){h^=byte;h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}

export function buildBinding({character,actor,boneCount,mapInput,blendInput=null,attributes=null}){
 const a=attributes||typedTop(actor.top,boneCount),map=mapInput.value,count=a.positions.length/3;assert(shaPattern.test(actor.source?.blendSHA256),'export must name a SHA256 source .blend');assert.equal(map.schema,1,'fit-map schema');assert.equal(map.character,character,'fit-map character');assert.equal(map.garment,'top','exact top fit-map required');assert.equal(map.sourceBlendSHA256,actor.source.blendSHA256,'fit-map must come from the exported source .blend');assert.equal(map.topFaces?.length,a.index.length/3,'fit-map triangle order/count mismatch');assert.equal(map.bodyTrianglesInBlenderOrder,actor.chest.index.length/3,'fit-map body topology mismatch');
 if(blendInput)assert.equal(blendInput.sha256,actor.source.blendSHA256,'actual .blend bytes do not match export');
 const kind=new Uint8Array(count);for(let face=0;face<map.topFaces.length;face++){const row=map.topFaces[face];assert.equal(typeof row.rim,'boolean','every source triangle must explicitly mark rim');assert(Number.isInteger(row.sourceBodyFace)&&row.sourceBodyFace>=0&&row.sourceBodyFace<map.bodyTrianglesInBlenderOrder,'source body face outside exact body topology');for(let corner=0;corner<3;corner++)kind[a.index[face*3+corner]]|=row.rim?2:1;}
 assert(!kind.some(v=>v===3),'source hard rim shares a runtime vertex with smooth cloth');assert(!kind.some(v=>v===0),'unused source vertex has no normal-region ownership');
 const pb=new Uint32Array(a.positions.buffer,a.positions.byteOffset,a.positions.length),nb=new Uint32Array(a.normal.buffer,a.normal.byteOffset,a.normal.length),wb=new Uint32Array(a.skinWeight.buffer,a.skinWeight.byteOffset,a.skinWeight.length),groups=new Map(),ids=[],rimPartitions=new Map(),surfaceGroups=new Set(),rimGroups=new Set();let surfaceVertices=0,rimVertices=0;
 for(let v=0;v<count;v++){
  const base=[kind[v],...pb.subarray(v*3,v*3+3),...a.skinIndex.subarray(v*4,v*4+4),...wb.subarray(v*4,v*4+4)].join(','),normalBits=[...nb.subarray(v*3,v*3+3)].join(','),key=kind[v]===2?base+','+normalBits:base;
  if(!groups.has(key))groups.set(key,groups.size);const group=groups.get(key);ids.push(group);
  if(kind[v]===2){rimVertices++;rimGroups.add(group);let p=rimPartitions.get(base);if(!p)rimPartitions.set(base,p={groups:new Set(),vertices:[]});p.groups.add(group);p.vertices.push(v);}else{surfaceVertices++;surfaceGroups.add(group);}
 }
 assert(groups.size<=65536,'runtime normalGroup Uint16 capacity exceeded');const hard=[...rimPartitions.values()].filter(p=>p.groups.size>1),binding={character,part:'top',signature:geometrySignature(a),vertexCount:ids.length,groupCount:groups.size,groups:ids,sourceBlendSHA256:actor.source.blendSHA256,sourceRimMapSHA256:mapInput.sha256,rimTriangles:map.topFaces.filter(x=>x.rim).length};
 const audit={character,part:'top',signature:binding.signature,sourceBlendSHA256:binding.sourceBlendSHA256,actualBlend:blendInput?{file:blendInput.file,sha256:blendInput.sha256}:null,map:{file:mapInput.file,sha256:mapInput.sha256,triangles:map.topFaces.length,rimTriangles:binding.rimTriangles,bodyTriangles:map.bodyTrianglesInBlenderOrder},attributes:Object.fromEntries(Object.entries(a).map(([name,array])=>[name,{type:array.constructor.name,elements:array.length,sha256:shaArray(array)}])),groups:{vertexCount:count,groupCount:groups.size,sha256:shaArray(Uint16Array.from(ids)),sourceRegionSHA256:shaArray(kind),smooth:{vertices:surfaceVertices,groups:surfaceGroups.size,duplicateVerticesWelded:surfaceVertices-surfaceGroups.size},rim:{vertices:rimVertices,groups:rimGroups.size,duplicateVerticesWelded:rimVertices-rimGroups.size,hardNormalPartitions:hard.length,maximumNormalClasses:Math.max(1,...hard.map(p=>p.groups.size)),examples:hard.slice(0,12).map(p=>({groups:[...p.groups],vertices:p.vertices}))},mixedRimVertices:0,unusedVertices:0},rules:['smooth group: exact Float32 position bits + four Uint16 bone indices + four Float32 weight bits','rim group additionally retains exact authored Float32 normal bits','UV is excluded from welding keys but included in the whole-geometry signature and strong attribute hashes','No distance, normal-angle or beauty threshold is used to merge groups']};
 return{binding,audit};
}

export function generateConfiguration({current,historical=null,currentMaps,historicalMaps=new Map(),currentBlends=new Map(),historicalBlends=new Map()}){
 assert.equal(current.value.kind,'authored-full-human-geometry','full exported geometry required');assert.equal(current.value.bones.length,21,'current production palette must have 21 bones');
 const config={schema:1,policy:POLICY,enabledFullVersions:historical?[19,21]:[21],enabledParts:['top'],bindings:[]},audit={schema:1,kind:'posed-garment-normal-source-group-audit',policy:POLICY,current:{file:current.file,sha256:current.sha256},historical:historical?{file:historical.file,sha256:historical.sha256}:null,bindings:[],duplicateBindingsSkipped:[]};
 for(const [input,maps,blends,scope]of[[current,currentMaps,currentBlends,'current'],...(historical?[[historical,historicalMaps,historicalBlends,'historical']]:[])]){
  assert([19,21].includes(input.value.bones.length),'unsupported exported palette');
  for(const character of['marc','claire']){const actor=input.value.characters[character];assert(actor?.top&&actor?.chest,`missing ${scope} ${character} source meshes`);const attributes=typedTop(actor.top,input.value.bones.length),signature=geometrySignature(attributes);
   if(config.bindings.some(b=>b.character===character&&b.signature===signature)){audit.duplicateBindingsSkipped.push({scope,character,signature});continue;}
   const mapFile=maps.get(character);assert(mapFile,`explicit --${scope==='current'?'':'historical-'}rim-map ${character}=FILE required`);const mapInput=load(mapFile),blendFile=blends.get(character),blendInput=blendFile?{file:path.resolve(blendFile),sha256:sha(fs.readFileSync(blendFile))}:null,{binding,audit:row}=buildBinding({character,actor,boneCount:input.value.bones.length,mapInput,blendInput,attributes});config.bindings.push(binding);audit.bindings.push({scope,...row});
  }
 }
 assert.equal(config.bindings.filter(b=>audit.bindings.find(x=>x.signature===b.signature&&x.scope==='current')).length,2,'two distinct current actor bindings required');
 return{config,audit};
}

const usage=`Generate source normal groups without Three.js or a renderer.
node tools/generate_posed_garment_normal_groups.mjs --pack FILE \\
  --rim-map marc=FILE --rim-map claire=FILE --out FILE --report FILE
Optional: --blend marc=FILE --blend claire=FILE verifies actual source bytes.
Optional: --historical FILE --historical-rim-map marc=FILE (and claire if different).
Historical enables [19,21] and appends unique old bindings; default is [21]/two current bindings.
All input paths are explicit. Neither source .blend paths in an export nor private evidence paths are opened implicitly.
Existing outputs require --force. The current runtime config is never an implicit output.`;
function parse(argv){const options={currentMaps:new Map(),historicalMaps:new Map(),currentBlends:new Map(),historicalBlends:new Map(),force:false};for(let i=0;i<argv.length;i++){const key=argv[i];if(key==='--force'){options.force=true;continue;}if(key==='--help'){console.log(usage);return null;}const value=argv[++i];assert(value&&!value.startsWith('--'),`value required for ${key}`);if(['--pack','--out','--report','--historical'].includes(key))options[key.slice(2)]=value;else{const map={'--rim-map':'currentMaps','--historical-rim-map':'historicalMaps','--blend':'currentBlends','--historical-blend':'historicalBlends'}[key];assert(map,`unknown argument ${key}`);const split=value.indexOf('='),character=value.slice(0,split),file=value.slice(split+1);assert(split>0&&['marc','claire'].includes(character)&&file,'character=FILE required');assert(!options[map].has(character),`duplicate ${key} ${character}`);options[map].set(character,file);}}for(const key of['pack','out','report'])assert(options[key],`--${key} required`);return options;}
export function main(argv=process.argv.slice(2)){const o=parse(argv);if(!o)return;assert(path.resolve(o.out)!==path.resolve(o.report),'configuration and audit outputs must differ');for(const output of[o.out,o.report])assert(o.force||!fs.existsSync(output),`output exists: ${output}; use a new path or --force`);const result=generateConfiguration({...o,current:load(o.pack),historical:o.historical?load(o.historical):null}),configuration=JSON.stringify(result.config)+'\n';result.audit.output={file:path.resolve(o.out),sha256:sha(configuration),bindingCount:result.config.bindings.length,enabledFullVersions:result.config.enabledFullVersions};fs.writeFileSync(o.out,configuration,{flag:o.force?'w':'wx'});fs.writeFileSync(o.report,JSON.stringify(result.audit,null,2)+'\n',{flag:o.force?'w':'wx'});console.log(JSON.stringify({status:'PASS',...result.audit.output,audit:path.resolve(o.report)}));}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main();
