// Offline authoring only. Uses one actual game renderer after a real Play;
// the menu ships only the resulting small stills and never imports this tool.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.resolve(process.argv[2]||path.join(repo,'_site'));
const evidence=path.resolve(process.argv[3]||path.join(repo,'game3d/test/out/poster-export'));
const output=path.join(repo,'game3d/public/assets/welcome');
await mkdir(output,{recursive:true});await mkdir(evidence,{recursive:true});
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const html=await readFile(path.join(source,'index.html'),'utf8'),bundle=html.match(/src="\.\/assets\/([^"\s]+\.js)"/)?.[1];
if(!bundle)throw Error('The source artifact has no entry bundle');
const server=await startStaticServer(source),browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const context=await browser.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1,serviceWorkers:'block'}),page=await context.newPage(),errors=[],files=[];
page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
try{
 await page.goto(server.origin+'/?quality=balanced',{waitUntil:'load'});
 for(const id of['marina','airshow','regatta']){
  if(await page.evaluate(()=>!!window.__game))await page.evaluate(()=>__game.toMenu());
  await page.locator(`[data-show="${id}"]`).click();await page.locator('#playBtn').click();
  await page.waitForFunction(id=>window.__game?.boot().phase==='ready'&&__game.environment().id===id&&__game.state().mode==='playing',id,{timeout:120000});
  await page.evaluate(()=>__game.pause());
  const base=await page.evaluate(id=>{
   const f=__game.inspectFrame(),pack=__game.environment().world.pack;
   const anchor=pack.landmarks[id==='marina'?0:id==='airshow'?0:1];
   const keep=new Set([f.environment]);
   for(const child of f.scene.children)if(!child.isLight&&child.name!=='showEnvironmentAtmosphere'&&!keep.has(child))child.visible=false;
   f.environment.traverse(object=>{if(/bird/i.test(object.name))object.visible=false;});
   return{anchor,stage:__game.environment().stage,pack:pack.id};
  },id);
  for(const [format,width,height]of[['landscape',1280,720],['portrait',768,1365]]){
   await page.setViewportSize({width,height});
   // Resize events can arrive after the viewport command. In the paused game
   // no automatic render replaces a buffer that a late resize just cleared.
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   const camera=await page.evaluate(({id,format,anchor})=>{
    const f=__game.inspectFrame(),a=anchor;
    const offset=id==='airshow'?[35,8,58]:id==='regatta'?[33,3,58]:[22,2,38];
    const target=[a.x,id==='airshow'?4:id==='regatta'?-1:-2,a.z];
    f.camera.position.set(a.x+offset[0],offset[1],offset[2]);f.camera.fov=format==='portrait'?52:46;
    f.camera.aspect=innerWidth/innerHeight;f.camera.lookAt(...target);f.camera.updateProjectionMatrix();
    f.scene.updateMatrixWorld(true);f.render();
    return{position:f.camera.position.toArray(),target,fov:f.camera.fov,aspect:f.camera.aspect};
   },{id,format,anchor:base.anchor});
   await page.addStyleTag({content:'body>*:not(#app){visibility:hidden!important}#app{visibility:visible!important}'});
   const png=path.join(evidence,`${id}-${format}.png`);await page.screenshot({path:png});
   // Remove only the authoring visibility rule before native controls are used
   // for the next world; the real menu is not changed by this tool.
   await page.evaluate(()=>[...document.querySelectorAll('style')].at(-1).remove());
   const name=`${id==='marina'?'coast':id}-${format}.webp`,target=path.join(output,name);
   execFileSync('python',['-c',"from PIL import Image,ImageStat;import sys;im=Image.open(sys.argv[1]).convert('RGB');assert max(ImageStat.Stat(im).stddev)>6 and len(im.getcolors(im.width*im.height))>1500,'Authoring frame is empty or was cleared after resize';im.save(sys.argv[2],format='WEBP',quality=83,method=6)",png,target]);
   const bytes=await readFile(target);files.push({environment:id,file:name,bytes:bytes.length,sha256:sha(bytes),dimensions:[width,height],camera,atmosphere:base.stage});
   console.log('POSTER',id,format,bytes.length);
  }
 }
 if(errors.length)throw Error(JSON.stringify(errors));
 const provenance={version:2,kind:'offline-rendered-game-world-stills',created:'2026-11-29',sourceArtifact:path.basename(path.dirname(source)),sourceBundle:'assets/'+bundle,sourceBundleSHA256:sha(await readFile(path.join(source,'assets',bundle))),
  description:'Still photographs of the three actual authored game environments; no UI, human actors, trapèze supports or baked birds. The menu never renders 3D.',
  processing:'Native Three r160 game stage and actual HDR/PBR; one reused renderer, screenshot PNG then WebP83. Only authoring camera and object visibility differ from gameplay. No image generation or painted background replacement.',
  sourceAssetProvenance:['../../textures/coast/provenance.json','../../textures/environments/provenance.json','../../textures/geology/provenance.json'],files};
 await writeFile(path.join(output,'provenance.json'),JSON.stringify(provenance,null,2)+'\n');
 await writeFile(path.join(evidence,'provenance.json'),JSON.stringify(provenance,null,2)+'\n');
 console.log(JSON.stringify({output,totalBytes:files.reduce((n,f)=>n+f.bytes,0),errors}));
}finally{await browser.close();await server.close();}
