// Offline authoring command. The game never imports this tool or its studio.
// node tools/export_character_portraits.mjs [--revision=COMMIT] [--output=DIR] [--evidence=DIR]
import {mkdtemp,mkdir,cp,readFile,writeFile,symlink,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createServer} from '../game3d/node_modules/vite/dist/node/index.js';
import {launchChromium} from './browser_helpers.mjs';
import {characterIdentity,CHARACTER_IDENTITY_SOURCES} from './character_identity.mjs';
import {serializePortraitRuntime} from './portrait_runtime_projection.mjs';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const option=name=>process.argv.find(arg=>arg.startsWith(name+'='))?.slice(name.length+1);
const revision=option('--revision'),output=path.resolve(option('--output')||path.join(repo,'game3d/test/out/model-stills/assets'));
if(output===path.join(repo,'game3d/src/assets/portraits'))throw Error('Model stills are review evidence; welcome cards use original illustrations. Choose an evidence --output directory.');
const evidence=path.resolve(option('--evidence')||path.join(repo,'game3d/test/out/portrait-export'));
const temporary=await mkdtemp(path.join(tmpdir(),'trapeze-portrait-export-')),root=path.join(temporary,'game3d');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
let server,browser;
try{
 await mkdir(root,{recursive:true});await mkdir(output,{recursive:true});await mkdir(evidence,{recursive:true});
 if(revision){
  const archive=execFileSync('git',['archive',revision,'game3d/src','game3d/public'],{cwd:repo,maxBuffer:64*1024*1024});
  const extracted=spawnSync('tar',['-x','-C',temporary],{input:archive});
  if(extracted.status!==0)throw Error(extracted.stderr?.toString()||'Unable to extract authoring source');
 }else for(const name of ['src','public'])await cp(path.join(repo,'game3d',name),path.join(root,name),{recursive:true});
 await cp(path.join(repo,'game3d/tools'),path.join(root,'tools'),{recursive:true});
 await symlink(path.join(repo,'game3d/node_modules'),path.join(root,'node_modules'),'dir');
 server=await createServer({configFile:false,root,logLevel:'error',define:{__TRAPEZE_BUILD_ID__:JSON.stringify('offline-portrait')},
  server:{host:'127.0.0.1',port:0,fs:{allow:[temporary,repo]}},optimizeDeps:{include:['three']}});
 await server.listen();const address=server.httpServer.address(),origin=`http://127.0.0.1:${address.port}`;
 browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
 await page.goto(origin+'/tools/portrait-export.html',{timeout:60000});
 await page.waitForFunction(()=>!!window.__portraitExport,null,{timeout:120000});
 const exported=await page.evaluate(()=>__portraitExport());
 if(exported.state!=='ready'||exported.images.length!==2||exported.images.some(image=>Number(image.metadata.textureCount)!==10||image.metadata.opticalDetail!=='high')||errors.length)throw Error(JSON.stringify({exported:exported.state,errors}));
 const sourceFiles=CHARACTER_IDENTITY_SOURCES;
 const sourceHashes=Object.fromEntries(await Promise.all(sourceFiles.map(async file=>[file,sha(await readFile(path.join(root,file)))])));
 const portraits={};
 for(const image of exported.images){
  const png=path.join(evidence,`${image.character}-studio.png`);await writeFile(png,Buffer.from(image.dataURL.split(',')[1],'base64'));
  const identity=characterIdentity(root,image.character);
  const identityHash=identity.hash,variants=[];
  for(const width of[320,640]){
   const name=`${image.character}-${width}.webp`,target=path.join(output,name);
   execFileSync('python',['-c',"from PIL import Image;import sys;im=Image.open(sys.argv[1]).convert('RGBA');im=im.resize((int(sys.argv[3]),int(sys.argv[3])*5//4),Image.Resampling.LANCZOS);im.save(sys.argv[2],format='WEBP',quality=90,method=6,exact=True)",png,target,String(width)]);
   const bytes=await readFile(target);variants.push({width,height:width*5/4,file:name,bytes:bytes.length,sha256:sha(bytes)});
  }
  portraits[image.character]={source:'game-model-still',character:image.character,identityHash,identitySources:identity.sources,variants,studioMetadata:image.metadata};
 }
 const provenance={version:1,kind:'offline-rendered-game-model-stills',sourceRevision:revision||execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),
  sourceState:revision?'git-revision':'working-tree',sourceRevisionMeaning:revision?'Exact exported revision':'Base revision only; actual working-tree geometry, rig and textures are pinned by sourceHashes and identitySources',
  note:'Photographs of the exact playable identities, authored offline. No external person, image generation or runtime portrait renderer. No hardware frame-rate claim.',
  studio:{width:640,height:800,opticalDetail:'high',opticalPolicy:'offline-explicit-high',renderer:'Three.js r160 original photographic setup, ACES, VSM2048, softbox/PMREM',sourceSHA256:sha(await readFile(path.join(repo,'game3d/tools/portrait-studio.js')))},sourceHashes,portraits};
 const runtime=serializePortraitRuntime(provenance);
 const json=JSON.stringify(provenance,null,2)+'\n';await writeFile(path.join(output,'provenance.json'),json);
 await writeFile(path.join(output,'runtime.json'),runtime);
 if(output===path.join(repo,'game3d/src/assets/portraits'))await writeFile(path.join(repo,'game3d/public/licenses/character-portraits.json'),json);
 await writeFile(path.join(evidence,'provenance.json'),json);
 await writeFile(path.join(evidence,'runtime.json'),runtime);
 const total=Object.values(portraits).flatMap(p=>p.variants).reduce((sum,v)=>sum+v.bytes,0);
 if(total>180000)throw Error(`Portrait variants exceed180KB target: ${total}`);
 console.log(JSON.stringify({output,evidence,totalBytes:total,portraits:Object.fromEntries(Object.entries(portraits).map(([key,p])=>[key,p.variants])),errors}));
}finally{
 if(browser)await browser.close();if(server)await server.close();await rm(temporary,{recursive:true,force:true});
}
