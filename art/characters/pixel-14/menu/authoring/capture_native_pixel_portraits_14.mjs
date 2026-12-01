// OFFLINE AUTHORING ONLY. No browser, GPU or canonical writes without --run.
// Stale-card authorization applies only to the old static MENU images. The
// actual current pixel actor, raw buffers, Lambert program and skinning remain
// verified, using the one existing game renderer and its real Marina scene.
import assert from 'node:assert/strict';
import {access,mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
const args=process.argv.slice(2),opt=name=>args.find(arg=>arg.startsWith(name+'='))?.slice(name.length+1);
const repo=path.resolve(opt('--repo')||'/workspace/trapeze'),site=path.resolve(args[0]||path.join(repo,'_site')),out=args[1]&&path.resolve(args[1]);
const artRoot='art/characters/pixel-14/menu',sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const span=Number(opt('--span')||'1.05'),focusY=Number(opt('--focus-y')||'.03'),yawDeg=Number(opt('--yaw-deg')||'14');
assert(Number.isFinite(span)&&span>=.9&&span<=1.4);assert(Number.isFinite(focusY)&&focusY>=-.2&&focusY<=.2);assert(Number.isFinite(yawDeg)&&yawDeg>=0&&yawDeg<=30);
if(!args.includes('--run')&&!args.includes('--inspect-frozen-source-only')){
 console.log(JSON.stringify({status:'PREPARED_ONLY_NO_GPU',version:14,command:'node capture_native_pixel_portraits_14.mjs IMMUTABLE_SITE FRESH_OUTPUT --repo=/workspace/trapeze --run --gpu-exclusive --authoring-allow-stale-menu-portraits',actors:['marc','claire'],sizes:[320,640],span,focusY,yawDeg,scope:'Actual selected game actor, source-verified raw pixel buffers and native Lambert/bone-texture draw. Same hidden prewarm actor and renderer promoted by native PLAY; paused idle0, camera-only bust, no second renderer.'}));process.exit(0);
}
const {characterIdentity,PIXEL_CHARACTER_IDENTITY_SOURCES}=await import(pathToFileURL(path.join(repo,'tools/character_identity.mjs')));
const {preparePixelRuntimeContract,verifyRuntimePixelCharacter}=await import(pathToFileURL(path.join(repo,'tools/pixel_character_contract.mjs')));
const {PIXEL_PORTRAIT_SCENE_SOURCE_PROFILE,PIXEL_PORTRAIT_SCENE_SOURCES,projectPortraitRuntime,serializePortraitRuntime,portraitRenderRecipe}=await import(pathToFileURL(path.join(repo,'tools/portrait_runtime_projection.mjs')));
const identities=Object.fromEntries(['marc','claire'].map(actor=>[actor,characterIdentity(path.join(repo,'game3d'),actor)]));
assert.notEqual(identities.marc.hash,identities.claire.hash,'Actor selector must participate in current zero-atlas identities');
for(const id of Object.values(identities))assert.deepEqual(Object.keys(id.sources).sort(),[...PIXEL_CHARACTER_IDENTITY_SOURCES].sort());
const expected=await preparePixelRuntimeContract(),sourceHashes=Object.fromEntries(await Promise.all(PIXEL_PORTRAIT_SCENE_SOURCES.map(async file=>[file,sha(await readFile(path.join(repo,file)))])));
const sourceFile='game3d/src/data/pixel-characters.json',sourceBytes=await readFile(path.join(repo,sourceFile));
const frozen={status:'CURRENT_PIXEL_SOURCE_FACTORY_INSPECTED_NO_GPU',canonicalWrites:0,gpuCalls:0,identities,source:{file:sourceFile,bytes:sourceBytes.length,sha256:sha(sourceBytes)},actors:expected,sourceHashes,sceneSourceProfile:PIXEL_PORTRAIT_SCENE_SOURCE_PROFILE};
if(args.includes('--inspect-frozen-source-only')){console.log(JSON.stringify(frozen));process.exit(0);}
assert(args.includes('--gpu-exclusive'),'Root exclusive GPU lease required');assert(args.includes('--authoring-allow-stale-menu-portraits'),'Explicit authoring-only stale-menu exception required');
assert(out&&out!==repo&&!out.startsWith(repo+path.sep),'Fresh external staging output required');
await access(out).then(()=>{throw Error('Preserve prior evidence: choose fresh output');},error=>{if(error.code!=='ENOENT')throw error;});
const captureToolSHA256=sha(await readFile(fileURLToPath(import.meta.url))),previous=await readFile(path.join(repo,'game3d/src/assets/portraits/provenance.json'));
const precache=JSON.parse(await readFile(path.join(site,'precache-assets.json'))),atmospheres=JSON.parse(await readFile(path.join(site,'textures/environments/provenance.json')));
const html=await readFile(path.join(site,'index.html'),'utf8'),entry=html.match(/<script[^>]+src=["']([^"']+\.js)["']/)?.[1];assert(entry,'Actual entry bundle missing');
const entryPath=path.resolve(site,entry);assert(entryPath.startsWith(site+path.sep));const bundleSHA256=sha(await readFile(entryPath));
const currentBuild=execFileSync(process.execPath,['--input-type=module','-e',"import{pathToFileURL}from'node:url';const m=await import(pathToFileURL(process.argv[1]));const c=m.default;console.log(c.define.__TRAPEZE_BUILD_ID__);",path.join(repo,'game3d/vite.config.js')],{encoding:'utf8'}).trim().replace(/^"|"$/g,'');
assert.equal(precache.buildId,currentBuild,'Built site differs from current frozen source/public graph');
await mkdir(out,{recursive:false});for(const folder of ['assets','png','witnesses','history'])await mkdir(path.join(out,folder));await writeFile(path.join(out,'history/previous-provenance.json'),previous);
await writeFile(path.join(out,'frozen-source.json'),JSON.stringify(frozen,null,2)+'\n');
const report={schema:1,version:14,preparationRevision:4,status:'RUNNING',canonicalWrites:0,site,sourceBuildId:precache.buildId,bundle:entry,bundleSHA256,captureToolSHA256,sourceHashes,frozenSource:frozen,sceneSourceProfile:PIXEL_PORTRAIT_SCENE_SOURCE_PROFILE,authoringException:{flag:'--authoring-allow-stale-menu-portraits',scope:'Only the old static menu image/model-identity comparison is omitted; actual new actor, native UI start, geometry, source, shader, world and single-renderer guards remain strict.',publicQAException:false,previousProvenanceSHA256:sha(previous)},runs:[],failures:[],limits:['Offline authoring, not public release acceptance or subjective art approval.','Controlled RAF used only for reproducible capture, not a device performance measurement.']};
const portraits={},promotion=[];let browser,server,context;
try{
 const {launchChromium,startStaticServer}=await import(pathToFileURL(path.join(repo,'tools/browser_helpers.mjs')));
 const {observeImageBitmapDecodes}=await import(pathToFileURL(path.join(repo,'tools/bitmap_decode_probe.mjs')));
 const {readRuntimeCharacter,observeRuntimePixelCharacter,verifyRuntimeCharacter,waitForPreparedWelcome,waitForNativePlay,readActiveEnvironment,verifyActiveEnvironment}=await import(pathToFileURL(path.join(repo,'tools/routine_browser.mjs')));
 const {readColdMenuProof,verifyPreparedWelcome,VISIBLE_WELCOME_PRELOAD_CONTRACT}=await import(pathToFileURL(path.join(repo,'tools/menu_prefetch_contract.mjs')));
 server=await startStaticServer(site);browser=await launchChromium({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const character of ['marc','claire']){
  context=await browser.newContext({viewport:{width:640,height:800},deviceScaleFactor:1,serviceWorkers:'block'});
  await context.addInitScript(observeImageBitmapDecodes);
  await context.addInitScript(()=>{
   let id=0,now=0;const pending=new Map();window.__artTicks=0;window.requestAnimationFrame=fn=>(pending.set(++id,fn),id);window.cancelAnimationFrame=id=>pending.delete(id);
   window.__artTick=()=>{now=now?now+1000/60:performance.now();__artTicks++;const jobs=[...pending.values()];pending.clear();for(const job of jobs)job(now);};
   const original=HTMLCanvasElement.prototype.getContext,seen=new WeakSet();window.__artGL={contexts:0,attempts:0};window.__routineGL=window.__artGL;
   HTMLCanvasElement.prototype.getContext=function(kind,...args){const gl=/^(webgl2?|experimental-webgl)$/.test(kind);if(gl)__artGL.attempts++;const result=Reflect.apply(original,this,[kind,...args]);if(gl&&result&&!seen.has(result)){seen.add(result);__artGL.contexts++;}return result;};
  });
  const page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.stack||error.message));page.on('console',message=>{if(message.type()==='error'||/Shader Error|THREE\.WebGLProgram|GL_INVALID_OPERATION/i.test(message.text()))errors.push(message.text());});page.on('response',response=>{if(response.status()>=400&&!response.url().endsWith('/favicon.ico'))errors.push('HTTP '+response.status()+' '+response.url());});
  await page.goto(server.origin+'/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.documentElement.dataset.menuShell==='ready'&&document.documentElement.dataset.portraits==='ready',null,{timeout:60000,polling:20});
  const cdp=await context.newCDPSession(page);
  const nativeClick=async selector=>{const point=await page.evaluate(selector=>{const node=document.querySelector(selector);if(!node)throw Error('Native target missing: '+selector);const rect=node.getBoundingClientRect();if(!(rect.width>0&&rect.height>0))throw Error('Native target has no visible area: '+selector);return{x:rect.x+rect.width/2,y:rect.y+rect.height/2};},selector);await cdp.send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...point});await cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...point});};
  const initialWelcome=await page.evaluate(readColdMenuProof);verifyPreparedWelcome(initialWelcome,{ready:false,fresh:true});
  await nativeClick(`.pick[data-char="${character}"]`);
  const preparedWelcome=await waitForPreparedWelcome(page,{tick:'__artTick()',timeout:120000,fresh:true});
  assert.equal(preparedWelcome.runtime.boot.preparedIdentityHash,identities[character].hash);assert.equal(preparedWelcome.runtime.boot.characterAssets.profile,'pixel14-voxel-v1');
  const preloaded=await page.evaluate(()=>{const f=__game.inspectFrame(),b=__game.boot(),s=__game.state();if(f.hero!==null||s.heroPresent!==false||s.preparedCharacter!==null)throw Error('Fresh welcome activated its cached actor before PLAY');window.__artPreparedRenderer=f.renderer;window.__artPreparedWorld=f.environment.children[0];return{actorUUID:b.preparedActorUUID,identityHash:b.preparedIdentityHash,state:{mode:s.mode,score:s.score,releaseCount:s.releaseCount,lives:s.lives,t:s.t},loop:__game.loop(),firstFramePreparation:b.firstFramePreparation,contexts:__artGL.contexts};});
  assert.equal(preloaded.contexts,1);assert.equal(preloaded.loop.scheduled,false);assert.equal(preloaded.state.score,0);assert.equal(preloaded.state.t,0);
  await nativeClick('#playBtn');await waitForNativePlay(page,{tick:'__artTick()',character,timeout:120000,disableRender:true});
  const setup=await page.evaluate(character=>{__game.pause();__game.setRender(false);const f=__game.inspectFrame(),h=f.hero;f.portraitPose();h.updateMatrixWorld(true);if(h.userData.char!==character||f.renderer!==__artPreparedRenderer||f.environment.children[0]!==__artPreparedWorld||__artGL.contexts!==1)throw Error('PLAY replaced the actual prepared renderer/world or selected actor');return{heroUUID:h.uuid,identityHash:h.userData.identityHash,contexts:__artGL.contexts,state:__game.state()};},character);
  assert.equal(setup.heroUUID,preloaded.actorUUID);assert.equal(setup.identityHash,identities[character].hash);
  const environment=await page.evaluate(readActiveEnvironment);verifyActiveEnvironment(environment,{atmospheres,precache,baseURL:server.origin+'/'});
  const framing=await page.evaluate(({character,span,focusY,yawDeg})=>{
   const f=__game.inspectFrame(),hero=f.hero,head=hero.userData.skeleton.head,camera=f.camera,renderer=f.renderer;
   if(hero.userData.char!==character||!hero.userData.pixelMesh||__artGL.contexts!==1)throw Error('One actual current pixel actor required');
   f.portraitPose();hero.updateMatrixWorld(true);const vector=head.position.clone().set(0,0,0),focus=head.localToWorld(vector.clone().set(0,focusY,0));
   const forward=vector.clone().set(0,0,1).transformDirection(head.matrixWorld),across=vector.clone().set(1,0,0).transformDirection(head.matrixWorld),up=vector.clone().set(0,1,0).transformDirection(head.matrixWorld),height=span*hero.userData.skeleton.size;
   renderer.setPixelRatio(1);renderer.setSize(640,800,false);camera.aspect=.8;camera.fov=24;camera.near=.03;
   const distance=height/(2*Math.tan(camera.fov*Math.PI/360)),yaw=yawDeg*Math.PI/180;camera.position.copy(focus).addScaledVector(forward,distance*Math.cos(yaw)).addScaledVector(across,distance*Math.sin(yaw)).addScaledVector(up,.045*height);camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
   const box=hero.userData.pixelArt.localBoneBounds.find(row=>row.bone==='head'),projected=[];
   for(let corner=0;corner<8;corner++){const p=vector.clone().set(corner&1?box.max[0]:box.min[0],corner&2?box.max[1]:box.min[1],corner&4?box.max[2]:box.min[2]);head.localToWorld(p);p.project(camera);projected.push(p.toArray());}
   if(!projected.every(p=>Math.abs(p[0])<.94&&Math.abs(p[1])<.94&&p[2]>-1&&p[2]<1))throw Error('Complete original pixel head/hair does not fit the bust frame');
   return{camera:{position:camera.position.toArray(),quaternion:camera.quaternion.toArray(),fov:camera.fov,aspect:camera.aspect},headHairProjectedCorners:projected,framingPolicy:{version:14,composition:'complete-pixel-head-hair-shoulders-upper-chest',verticalSpanInHeroSizes:span,headLocalFocusY:focusY,yawDegrees:yawDeg,pose:'actual-existing-game-idle0',edits:'camera-only'},heroUUID:hero.uuid,quality:__game.quality()};
  },{character,span,focusY,yawDeg});
  const runtime=await observeRuntimePixelCharacter(page);verifyRuntimeCharacter(runtime,character);verifyRuntimePixelCharacter(runtime,character);assert.equal(runtime.identityHash,identities[character].hash);
  const captured=await page.evaluate(()=>{const f=__game.inspectFrame(),h=f.hero,r=f.renderer;if(h.uuid!==__game.boot().preparedActorUUID||r!==__artPreparedRenderer||__artGL.contexts!==1||r.domElement.width!==640||r.domElement.height!==800)throw Error('Capture ownership/dimensions changed');f.render({opticalReason:'pixel14-menu-png'});return{dataURL:r.domElement.toDataURL('image/png'),rendererState:{width:r.domElement.width,height:r.domElement.height,exposure:r.toneMappingExposure,toneMapping:r.toneMapping,preserveDrawingBuffer:r.getContext().getContextAttributes().preserveDrawingBuffer},sourceFrame:__artTicks,actualPose:__game.motion().pose};});
  const png=Buffer.from(captured.dataURL.split(',')[1],'base64'),pngName=`${character}-${sha(png).slice(0,16)}.png`;await writeFile(path.join(out,'png',pngName),png);
  const witnessBytes=Buffer.from(JSON.stringify(runtime)),witness=gzipSync(witnessBytes,{level:9}),witnessName=`${character}-${sha(witness).slice(0,16)}.json.gz`;await writeFile(path.join(out,'witnesses',witnessName),witness);
  const nativeWitness={file:`${artRoot}/witnesses/${witnessName}`,sha256:sha(witness),rawJSONSHA256:sha(witnessBytes),bytes:witness.length,actualLambertSkinningDraw:true};
  const variants=[];
  for(const width of [320,640]){const name=`${character}-${width}.webp`,target=path.join(out,'assets',name);execFileSync('python',['-c',"from PIL import Image;import sys;im=Image.open(sys.argv[1]).convert('RGB');assert im.size==(640,800);w=int(sys.argv[3]);im=im.resize((w,w*5//4),Image.Resampling.LANCZOS);im.save(sys.argv[2],format='WEBP',quality=90,method=6)",path.join(out,'png',pngName),target,String(width)]);const bytes=await readFile(target);variants.push({file:name,width,height:width*5/4,bytes:bytes.length,sha256:sha(bytes)});promotion.push({from:'assets/'+name,to:'game3d/src/assets/portraits/'+name,sha256:sha(bytes)});}
  const record={character,source:'native-game-model-still',identityScheme:'pixel14-character-and-sources-sha256-v1',modelIdentityHash:identities[character].hash,identitySources:identities[character].sources,sourceImage:{file:`${artRoot}/captures/${pngName}`,sha256:sha(png),bytes:png.length,width:640,height:800},capture:{kind:'actual-game-frame',renderer:'existing-game-renderer',sameHero:true,sameRenderer:true,contexts:1,scene:'marina',...framing,rendererState:captured.rendererState,actualPose:captured.actualPose,sourceFrame:captured.sourceFrame,sceneSourceProfile:PIXEL_PORTRAIT_SCENE_SOURCE_PROFILE,sourceHashes,sourceBuildId:precache.buildId,sourceBundleSHA256:bundleSHA256,captureToolSHA256,pixelSource:{profile:'pixel14-voxel-v1',materialType:runtime.materials[0].type,environmentIBL:runtime.materials[0].environmentIBL,externalTextures:runtime.paths.length,character,recipeSHA256:expected[character].recipeSHA256,sourceFile:frozen.source,attributes:expected[character].attributes,nativeWitness},prewarm:{contract:VISIBLE_WELCOME_PRELOAD_CONTRACT,...preloaded,actorReused:true,rendererReused:true,worldReused:true}},variants};
  record.renderHash=sha(Buffer.from(JSON.stringify(portraitRenderRecipe(record))));portraits[character]=record;
  promotion.push({from:'png/'+pngName,to:record.sourceImage.file,sha256:sha(png)},{from:'witnesses/'+witnessName,to:nativeWitness.file,sha256:sha(witness)});
  report.runs.push({character,status:'CAPTURED_ART_REVIEW_REQUIRED',preloaded,initialWelcome,preparedWelcome,setup,environment,sourceImage:record.sourceImage,nativeWitness,variants,errors});assert.deepEqual(errors,[]);
  await context.close();context=null;
 }
 for(const actor of ['marc','claire'])assert.deepEqual(characterIdentity(path.join(repo,'game3d'),actor),identities[actor],'Current pixel model changed during capture');
 for(const [file,hash]of Object.entries(sourceHashes))assert.equal(sha(await readFile(path.join(repo,file))),hash,'Scene changed during capture: '+file);
 assert.equal(sha(await readFile(entryPath)),bundleSHA256);assert.equal(sha(await readFile(path.join(repo,'game3d/src/assets/portraits/provenance.json'))),sha(previous));assert.equal(sha(await readFile(fileURLToPath(import.meta.url))),captureToolSHA256,'Producer changed during capture');
 const provenance={version:3,kind:'offline-game-renderer-portraits',license:{kind:'rendered-project-artwork',modelAssets:'original-project-voxel-artwork',note:'Original block geometry, pixel face glyphs and vertex-colour recipes rendered by the actual game. Historical detailed-model/reference sources and archived generated artwork retain their separate recorded rights; neither is relabelled as this original pixel artwork.'},history:[{file:`${artRoot}/history/previous-provenance-${sha(previous).slice(0,16)}.json`,sha256:sha(previous),kind:JSON.parse(previous).kind}],sourceRevision:execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),sourceRevisionMeaning:'Base commit only; exact current model/scene/tool/source files and actual capture build are pinned separately. Image-containing release build is distinct.',portraits};
 projectPortraitRuntime(provenance);await writeFile(path.join(out,'assets/provenance.json'),JSON.stringify(provenance,null,2)+'\n');await writeFile(path.join(out,'assets/runtime.json'),serializePortraitRuntime(provenance));
 const total=Object.values(portraits).flatMap(actor=>actor.variants).reduce((sum,row)=>sum+row.bytes,0);assert(total<=150000,'Four static bust images exceed the lightweight image budget');report.totalImageBytes=total;report.status='CAPTURED_ART_REVIEW_REQUIRED';
 promotion.push({from:'assets/runtime.json',to:'game3d/src/assets/portraits/runtime.json'},{from:'assets/provenance.json',to:'game3d/src/assets/portraits/provenance.json'},{from:'assets/provenance.json',to:'game3d/public/licenses/character-portraits.json'},{from:'history/previous-provenance.json',to:`${artRoot}/history/previous-provenance-${sha(previous).slice(0,16)}.json`});
 for(const row of promotion)row.sha256??=sha(await readFile(path.join(out,row.from)));
 await writeFile(path.join(out,'promotion-map.json'),JSON.stringify({status:report.status,canonicalWrites:0,totalImageBytes:total,files:promotion},null,2)+'\n');
}catch(error){report.status='FAIL';report.failures.push(error.stack||String(error));process.exitCode=1;}
finally{for(const close of [()=>context?.close(),()=>browser?.close(),()=>server?.close()])try{await close();}catch(error){report.status='FAIL';report.failures.push('Cleanup: '+error.message);process.exitCode=1;}await writeFile(path.join(out,'authoring-report.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,out,totalImageBytes:report.totalImageBytes,failures:report.failures}));}
