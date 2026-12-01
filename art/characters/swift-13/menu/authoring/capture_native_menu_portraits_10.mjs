// AUTHORING ONLY. No canonical writes and no browser/GPU without --run.
// The explicit stale-card exception applies only to old menu portrait provenance.
// Actual current playable model, material/program, source and byte guards stay strict.
import assert from 'node:assert/strict';
import {access,mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
const args=process.argv.slice(2),opt=name=>args.find(a=>a.startsWith(name+'='))?.slice(name.length+1),inspectOnly=args.includes('--inspect-frozen-source-only');
const repo=path.resolve(opt('--repo')||'/workspace/trapeze'),site=path.resolve(args[0]||path.join(repo,'_site')),out=args[1]&&path.resolve(args[1]);
const artRoot=opt('--art-root')||'art/characters/swift-13/menu',span=Number(opt('--span')||'.95'),focusY=Number(opt('--focus-y')||'-.08'),yawDeg=Number(opt('--yaw-deg')||'16'),sha=bytes=>createHash('sha256').update(bytes).digest('hex');
assert(!path.isAbsolute(artRoot)&&!artRoot.split(/[\\/]/).some(part=>part==='..')&&artRoot.startsWith('art/characters/swift-13/'),'Portable current Swift13 art-root required');
assert(Number.isFinite(span)&&span>=.75&&span<=1.25,'Bust portrait span must be between .75 and 1.25 hero sizes');
assert(Number.isFinite(focusY)&&focusY>=-.35&&focusY<=.12,'Bust focus Y must be between -.35 and .12 face-local units');
assert(Number.isFinite(yawDeg)&&yawDeg>=0&&yawDeg<=35,'Bust camera yaw must be between 0 and 35 degrees');
if(!args.includes('--run')&&!inspectOnly){console.log(JSON.stringify({status:'PREPARED_ONLY_NO_GPU',version:10,preparationRevision:2,hairExpectation:'Derived from the current qualified saved masters and exact CPU hair factory; no candidate count constants',command:'node capture_native_menu_portraits_10.mjs BUILT_SITE FRESH_OUTPUT --repo=/workspace/trapeze --run --gpu-exclusive --authoring-allow-stale-menu-portraits --span=.95 --focus-y=-.08 --yaw-deg=16',files:4,actors:['marc','claire'],sizes:[320,640],artRoot,span,focusY,yawDeg,totalImageByteBudget:180000,scope:'Actual selected welcome prewarm with one hidden renderer and no autoplay, then trusted Play reuses its actual prepared actor/renderer; existing idle animation paused at0; camera-only framing; complete v3 provenance with14scene sources and Swift13surface profile. Old menu model identity is not a public QA waiver.'}));process.exit(0);}
if(!inspectOnly){
 assert(args.includes('--gpu-exclusive'),'Root must hold the exclusive GPU lease');
 assert(args.includes('--authoring-allow-stale-menu-portraits'),'Explicit authoring-only stale menu portrait provenance exception required');
 assert(out&&out!==repo&&!out.startsWith(repo+path.sep),'Fresh staging output must be outside the repository');
 await access(out).then(()=>{throw Error('Use a fresh output');},e=>{if(e.code!=='ENOENT')throw e;});
}
const frozenHair=await deriveFrozenHairSource(repo);
if(inspectOnly){
 console.log(JSON.stringify({status:'CURRENT_QUALIFIED_SOURCE_CPU_FACTORY_INSPECTED_NO_GPU',canonicalWrites:0,gpuCalls:0,...frozenHair}));process.exit(0);
}
const {launchChromium,startStaticServer}=await import(pathToFileURL(path.join(repo,'tools/browser_helpers.mjs')));
const {readRuntimeCharacter,waitForPreparedWelcome,readActiveEnvironment,verifyActiveEnvironment}=await import(pathToFileURL(path.join(repo,'tools/routine_browser.mjs')));
const {readColdMenuProof,verifyPreparedWelcome,VISIBLE_WELCOME_PRELOAD_CONTRACT}=await import(pathToFileURL(path.join(repo,'tools/menu_prefetch_contract.mjs')));
const {observeImageBitmapDecodes}=await import(pathToFileURL(path.join(repo,'tools/bitmap_decode_probe.mjs')));
const {verifyRuntimeCharacterAssets,CHARACTER_RENDER_MODE}=await import(pathToFileURL(path.join(repo,'tools/character_asset_contract.mjs')));
const {characterIdentity}=await import(pathToFileURL(path.join(repo,'tools/character_identity.mjs')));
const {serializePortraitRuntime,portraitRenderRecipe,projectPortraitRuntime,PORTRAIT_SCENE_SOURCES,PORTRAIT_SCENE_SOURCE_PROFILE}=await import(pathToFileURL(path.join(repo,'tools/portrait_runtime_projection.mjs')));
assert.equal(CHARACTER_RENDER_MODE,'toon','This Swift13 authoring tool requires the actual Toon profile');
assert.equal(PORTRAIT_SCENE_SOURCE_PROFILE,'swift13-surface-profile-v1','Current explicit Swift13 scene source profile required');
assert.equal(PORTRAIT_SCENE_SOURCES.length,14,'Current exact14source scene closure required');
assert(PORTRAIT_SCENE_SOURCES.includes('game3d/src/environment-surface-profile.js'),'Current surface profile source is missing');
assert.equal(VISIBLE_WELCOME_PRELOAD_CONTRACT,'visible-welcome-preload-v1');
const expectedHairVertices=Object.fromEntries(Object.entries(frozenHair.actors).map(([actor,row])=>[actor,row.attributes.position.count]));
const identities=Object.fromEntries(['marc','claire'].map(actor=>[actor,characterIdentity(path.join(repo,'game3d'),actor)]));
const sourceHashes=Object.fromEntries(await Promise.all(PORTRAIT_SCENE_SOURCES.map(async file=>[file,sha(await readFile(path.join(repo,file)))])));
const previous=await readFile(path.join(repo,'game3d/src/assets/portraits/provenance.json'));
const atmospheres=JSON.parse(await readFile(path.join(site,'textures/environments/provenance.json')));
const captureToolSHA256=sha(await readFile(fileURLToPath(import.meta.url))),precache=JSON.parse(await readFile(path.join(site,'precache-assets.json'))),portraits={};
// Read the producer's actual fingerprint definition; importing config does not build.
const vite=await import(pathToFileURL(path.join(repo,'game3d/vite.config.js')));
const currentBuild=JSON.parse(vite.default.define.__TRAPEZE_BUILD_ID__);
assert.equal(precache.buildId,currentBuild,'Built site is stale for the current frozen source/public graph');
const html=await readFile(path.join(site,'index.html'),'utf8'),entry=html.match(/<script[^>]+src=["']([^"']+\.js)["']/)?.[1];assert(entry,'One actual HTML entry is required');
const entryPath=path.resolve(site,entry);assert(entryPath.startsWith(site+path.sep));const bundleSHA256=sha(await readFile(entryPath));
await mkdir(out,{recursive:false});await mkdir(path.join(out,'png'));await mkdir(path.join(out,'assets'));await mkdir(path.join(out,'history'));await writeFile(path.join(out,'history/previous-provenance.json'),previous);
const report={schema:1,version:10,status:'RUNNING',canonicalWrites:0,site,sourceBuildId:precache.buildId,bundle:entry,bundleSHA256,captureToolSHA256,sourceHashes,sceneSourceProfile:PORTRAIT_SCENE_SOURCE_PROFILE,startupContract:VISIBLE_WELCOME_PRELOAD_CONTRACT,preparationRevision:2,expectedHairVertices,frozenHairSource:frozenHair,authoringException:{enabled:true,flag:'--authoring-allow-stale-menu-portraits',scope:'Only old static-card provenance/model identity comparison is omitted during authoring; no menu, DOM, network, module, app or public-guard replacement',previousProvenanceSHA256:sha(previous),publicQAException:false},runs:[],failures:[],limits:['Authoring capture, not public release QA or subjective art acceptance.','Controlled simulation ticks are not phone performance measurements.']};
let browser,context,server;
try{
 server=await startStaticServer(site);browser=await launchChromium({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 for(const actor of['marc','claire']){
  context=await browser.newContext({viewport:{width:640,height:800},deviceScaleFactor:1,serviceWorkers:'block'});
  await context.addInitScript(observeImageBitmapDecodes);
  await context.addInitScript(()=>{
   localStorage.setItem('ts3d_mute','true');localStorage.setItem('ts3d_reduceFx','false');
   const seen=new WeakSet(),original=HTMLCanvasElement.prototype.getContext;window.__artGL={contexts:0,attempts:0};window.__routineGL=window.__artGL;
   HTMLCanvasElement.prototype.getContext=function(kind,...args){const isGL=/^(webgl2?|experimental-webgl)$/.test(kind);if(isGL)__artGL.attempts++;const value=original.call(this,kind,...args);if(isGL&&value&&!seen.has(value)){seen.add(value);__artGL.contexts++;}return value;};
   let id=0,now=0;const queue=new Map();window.__artTicks=0;window.requestAnimationFrame=fn=>(queue.set(++id,fn),id);window.cancelAnimationFrame=id=>queue.delete(id);
   window.__artTick=()=>{now=now?now+1000/60:performance.now();__artTicks++;const list=[...queue.values()];queue.clear();for(const fn of list)fn(now);};
  });
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.stack||error.message));page.on('console',message=>{if(message.type()==='error'||/THREE\.WebGLProgram|Shader Error|GL_INVALID_OPERATION/.test(message.text()))errors.push(message.text());});
  page.on('response',response=>{if(response.status()>=400&&!response.url().endsWith('/favicon.ico'))errors.push('HTTP '+response.status()+' '+response.url());});
  await page.goto(server.origin+'/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#playBtn')&&!document.querySelector('#playBtn').disabled,null,{polling:25,timeout:60000});
  const menu=await page.evaluate(()=>({contexts:__artGL.contexts,gamePresent:!!window.__game,portraits:[...document.querySelectorAll('img[data-portrait]')].map(img=>({character:img.dataset.portrait,source:img.dataset.source||img.dataset.portraitSource||null,modelIdentityHash:img.dataset.modelIdentityHash||null,portraitModelIdentityHash:img.dataset.portraitModelIdentityHash||null,currentSrc:img.currentSrc}))}));
  const initialWelcome=await page.evaluate(readColdMenuProof);
  assert.equal(initialWelcome.warmup?.contract,VISIBLE_WELCOME_PRELOAD_CONTRACT,'Capture10 requires the explicit current prepared-welcome contract');
  verifyPreparedWelcome(initialWelcome,{ready:false,fresh:true});
  assert(menu.contexts<=1,'Authoring welcome created duplicate WebGL contexts');
  const cdp=await context.newCDPSession(page),nativeClick=async selector=>{const point=await page.locator(selector).evaluate(node=>{const b=node.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2};});await cdp.send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...point});await cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...point});};
  await nativeClick(`.pick[data-char="${actor}"]`);
  const preparedWelcome=await waitForPreparedWelcome(page,{tick:'__artTick',timeout:120000,fresh:true});
  assert(preparedWelcome,'Current selected welcome did not execute actual prewarm');
  verifyPreparedWelcome(preparedWelcome,{ready:true,fresh:true});
  assert.equal(preparedWelcome.choice.character,actor);assert.equal(preparedWelcome.choice.showId,'marina');
  assert.equal(preparedWelcome.runtime.boot.preparedIdentityHash,identities[actor].hash,'Prewarm prepared stale or different model inputs');
  const preloaded=await page.evaluate(()=>{
   const frame=__game.inspectFrame(),boot=__game.boot(),state=__game.state();
   window.__artPreparedRenderer=frame.renderer;
   return{contract:__menuWarmup.snapshot().contract,actorUUID:boot.preparedActorUUID,identityHash:boot.preparedIdentityHash,rendererPresent:!!frame.renderer,contexts:__artGL.contexts,state:{mode:state.mode,score:state.score,releaseCount:state.releaseCount,lives:state.lives},loop:__game.loop(),environment:__game.environment(),firstFramePreparation:boot.firstFramePreparation};
  });
  assert.equal(preloaded.state.mode,'menu');assert.equal(preloaded.state.score,0);assert.equal(preloaded.state.releaseCount,0);assert.equal(preloaded.state.lives,3);assert.equal(preloaded.loop.scheduled,false);assert.equal(preloaded.contexts,1);assert(preloaded.rendererPresent);
  assert.equal(preloaded.firstFramePreparation?.completed,true,'Selected welcome only compiled instead of drawing its real first stage frame');
  for(const counter of['frames','programs','geometries','calls'])assert(Number.isInteger(preloaded.firstFramePreparation[counter])&&preloaded.firstFramePreparation[counter]>0,'Actual hidden first frame lacks positive '+counter);
  assert(Number.isFinite(preloaded.firstFramePreparation.elapsedMs)&&preloaded.firstFramePreparation.elapsedMs>=0);
  await nativeClick('#playBtn');
  let ready;const deadline=Date.now()+120000;
  do{
   ready=await page.evaluate(()=>{const g=window.__game;if(g){g.setRender(false);if(!window.__artReady){window.__artReady={done:false,error:null};Promise.resolve(g.whenReady()).then(()=>__artReady.done=true,error=>__artReady.error=String(error));}}if(!(window.__artReady?.done&&g?.state().mode==='playing')){__artTick();__artTick();}return{ready:window.__artReady,mode:g?.state().mode,boot:g?.boot(),assets:document.documentElement.dataset.gameAssets,shell:window.__menuShell?.snapshot?.()};});
   assert(!ready.ready?.error&&!ready.boot?.error&&!ready.shell?.error,JSON.stringify(ready));
   if(ready.ready?.done&&ready.mode==='playing'&&ready.assets==='ready')break;
   await page.waitForTimeout(20);
  }while(Date.now()<deadline);
  assert(ready.ready?.done&&ready.mode==='playing'&&ready.assets==='ready','Native Play did not become ready: '+JSON.stringify(ready));
  const setup=await page.evaluate(actor=>{
   const g=__game;g.pause();g.setRender(false);const frame=g.inspectFrame(),hero=frame.hero;frame.portraitPose();hero.updateMatrixWorld(true);
   if(hero.userData.char!==actor||__artGL.contexts!==1||!frame.scene.environment)throw Error('One actual ready playable actor, renderer and IBL required');
   if(frame.renderer!==window.__artPreparedRenderer)throw Error('Native Play replaced the actual prepared renderer');
   window.__portraitDraws={};hero.traverse(object=>{if(!object.isMesh)return;const previous=object.onAfterRender;object.onAfterRender=function(renderer,scene,camera,geometry,material,...rest){previous?.call(this,renderer,scene,camera,geometry,material,...rest);if(!material.userData.surfaceKind)return;const gl=renderer.getContext(),program=renderer.properties.get(material).currentProgram?.program;const record={kind:material.userData.surfaceKind,type:material.type,program:!!program,toon:material.userData.toonCompiled||null,skinRoughnessLocation:program?gl.getAttribLocation(program,'skinRoughness'):null};if(material.isMeshToonMaterial){const gradient=material.gradientMap,location=program&&gl.getUniformLocation(program,'gradientMap'),unit=location==null?null:gl.getUniform(program,location),active=gl.getParameter(gl.ACTIVE_TEXTURE);if(unit!=null){gl.activeTexture(gl.TEXTURE0+unit);record.actualGradientBinding=gl.getParameter(gl.TEXTURE_BINDING_2D)===renderer.properties.get(gradient).__webglTexture;gl.activeTexture(active);}record.expectedGradientUUID=gradient?.uuid;record.gradientUnit=unit;}__portraitDraws[material.uuid]=record;};});
   frame.render({forceHighOptics:true,opticalReason:'offline-native-menu-model-warm'});
   return{heroUUID:hero.uuid,identityHash:hero.userData.identityHash,contexts:__artGL.contexts,environment:g.environment(),state:g.state(),motion:g.motion()};
  },actor);
  assert.equal(setup.identityHash,identities[actor].hash,'Actual authoring model differs from current frozen source');
  assert.equal(setup.heroUUID,preloaded.actorUUID,'Native Play replaced the actual preloaded actor');
  const actualEnvironment=await page.evaluate(readActiveEnvironment);
  verifyActiveEnvironment(actualEnvironment,{atmospheres,precache,baseURL:server.origin+'/'});
  assert.equal(actualEnvironment.state.world.pack.surfaceProfile.id,'swift13-cartoon-albedo-v1','Portrait did not render the actual new matte albedo world');
  const captured=await page.evaluate(({actor,span,focusY,yawDeg})=>{
   __game.pause();const frame=__game.inspectFrame();frame.portraitPose();const hero=frame.hero,face=hero.userData.face,camera=frame.camera,renderer=frame.renderer;
   if(hero.userData.char!==actor||!face||!frame.scene.environment||__artGL.contexts!==1)throw Error('One actual ready playable hero/renderer/IBL required');
   const original={hero:hero.uuid,camera:camera.uuid,gl:__artGL.contexts,position:camera.position.toArray(),quaternion:camera.quaternion.toArray(),fov:camera.fov};
   hero.updateMatrixWorld(true);const vector=(x,y,z)=>face.position.clone().set(x,y,z),focus=face.localToWorld(vector(0,focusY,0)),size=hero.userData.skeleton.size,height=span*size;
   const forward=vector(0,0,1).transformDirection(face.matrixWorld),across=vector(1,0,0).transformDirection(face.matrixWorld),up=vector(0,1,0).transformDirection(face.matrixWorld);
   renderer.setPixelRatio(1);renderer.setSize(640,800,false);camera.aspect=.8;camera.fov=24;camera.near=.03;
   const distance=height/(2*Math.tan(camera.fov*Math.PI/360)),yaw=yawDeg*Math.PI/180;
   camera.position.copy(focus).addScaledVector(forward,distance*Math.cos(yaw)).addScaledVector(across,distance*Math.sin(yaw)).addScaledVector(up,.045*height);camera.lookAt(focus);camera.updateProjectionMatrix();
   window.__portraitDraws={};frame.render({forceHighOptics:true,opticalReason:'offline-native-menu-portrait'});
   const draws=Object.values(window.__portraitDraws);if(!draws.some(d=>d.kind==='face'&&d.type==='MeshToonMaterial'))throw Error('Actual Toon face was not drawn');
   for(const d of draws.filter(d=>d.type==='MeshToonMaterial'))if(!d.toon?.realToonLighting||d.actualGradientBinding!==true||d.skinRoughnessLocation!==-1)throw Error('Actual Toon draw did not bind the gradient or consumed R8');
   const dataURL=renderer.domElement.toDataURL('image/png');
   if(__game.inspectFrame().hero!==hero||__game.inspectFrame().renderer!==renderer||__artGL.contexts!==original.gl||renderer.domElement.width!==640||renderer.domElement.height!==800)throw Error('Capture changed hero/renderer/context ownership');
   return{dataURL,capture:{kind:'actual-game-frame',renderer:'existing-game-renderer',sameHero:true,sameRenderer:true,contexts:__artGL.contexts,scene:'marina',framingPolicy:{version:10,composition:'head-hair-shoulders-upper-chest',verticalSpanInHeroSizes:span,faceLocalFocusY:focusY,yawDegrees:yawDeg,pose:'explicit-existing-game-idle-animation-at0-offline-authoring',edits:'camera-only'},camera:{position:camera.position.toArray(),quaternion:camera.quaternion.toArray(),fov:camera.fov,aspect:camera.aspect},originalCamera:original,heroUUID:hero.uuid,actor,actualPose:__game.motion().pose,actualIdentity:hero.userData.identityHash,sceneEnvironment:__game.environment(),opticalReason:'offline-native-menu-portrait',sourceFrame:window.__artTicks,quality:__game.quality(),actualDraws:draws,rendererState:{width:renderer.domElement.width,height:renderer.domElement.height,exposure:renderer.toneMappingExposure,toneMapping:renderer.toneMapping,preserveDrawingBuffer:renderer.getContext().getContextAttributes().preserveDrawingBuffer}}};
  },{actor,span,focusY,yawDeg});
  assert.equal(captured.capture.actualIdentity,identities[actor].hash);
  const png=Buffer.from(captured.dataURL.split(',')[1],'base64'),pngPath=path.join(out,'png',actor+'.png');await writeFile(pngPath,png);const variants=[];
  for(const width of[320,640]){
   const name=`${actor}-${width}.webp`,target=path.join(out,'assets',name);
   execFileSync('python',['-c',"from PIL import Image;import sys;im=Image.open(sys.argv[1]).convert('RGB');assert im.size==(640,800);w=int(sys.argv[3]);im=im.resize((w,w*5//4),Image.Resampling.LANCZOS);im.save(sys.argv[2],format='WEBP',quality=90,method=6)",pngPath,target,String(width)]);
   const bytes=await readFile(target);variants.push({file:name,width,height:width*5/4,bytes:bytes.length,sha256:sha(bytes)});
  }
  const record={character:actor,source:'native-game-model-still',modelIdentityHash:identities[actor].hash,identitySources:identities[actor].sources,sourceImage:{file:`${artRoot}/captures/${actor}-${sha(png).slice(0,16)}.png`,sha256:sha(png),bytes:png.length,width:640,height:800},capture:{...captured.capture,sceneSourceProfile:PORTRAIT_SCENE_SOURCE_PROFILE,prewarm:{contract:VISIBLE_WELCOME_PRELOAD_CONTRACT,preparedActorUUID:preloaded.actorUUID,preparedIdentityHash:preloaded.identityHash,actorReused:true,rendererReused:true,scoreBeforePlay:preloaded.state.score,releaseCountBeforePlay:preloaded.state.releaseCount,loopScheduledBeforePlay:preloaded.loop.scheduled,firstFramePreparation:preloaded.firstFramePreparation},hairSource:{sourcePackSHA256:frozenHair.sourcePack.sha256,recordedQualificationSHA256:frozenHair.recordedQualification.sha256,master:frozenHair.actors[actor].master,attributes:frozenHair.actors[actor].attributes},sourceBuildId:precache.buildId,sourceBundleSHA256:bundleSHA256,captureToolSHA256,sourceHashes},variants};
  record.renderHash=sha(Buffer.from(JSON.stringify(portraitRenderRecipe(record))));portraits[actor]=record;
  report.runs.push({kind:'Actual game renderer portrait, source model identity checked',character:actor,status:'CAPTURED_ART_REVIEW_REQUIRED',identityHash:record.modelIdentityHash,renderHash:record.renderHash,sourceImage:record.sourceImage,capture:record.capture,variants});
  const runtime=await page.evaluate(readRuntimeCharacter);
  await writeFile(path.join(out,actor+'-runtime.json'),JSON.stringify(runtime,null,2)+'\n');
  assert.equal(runtime.identityHash,identities[actor].hash);verifyRuntimeCharacterAssets(runtime,actor);
  const hair=runtime.authoredHairGeometry,expectedHair=frozenHair.actors[actor];
  assert(hair,'Actual authored lightweight hair attributes were not serialized');
  assert.equal(hair.source.part,'hair');assert.equal(hair.source.geometryMode,'authored-final');assert.equal(hair.source.sourceStatus,'SAVED_EDITABLE_MASTER');
  assert.equal(hair.source.sourceSHA256,expectedHair.master.sha256,'Native hair belongs to another saved master');
  assert.equal(hair.source.source.blend,expectedHair.master.file);assert.equal(hair.source.source.blendSHA256,expectedHair.master.sha256);
  assert.deepEqual(hair.morphNames,['Wind']);assert.equal(hair.morphTargetsRelative,false);
  const actualHairBuffers=await page.evaluate(async()=>{
   const geometry=__game.inspectFrame().hero.userData.nativeHair.geometry;
   const row=async attribute=>({arrayType:attribute.array.constructor.name,itemSize:attribute.itemSize,normalized:attribute.normalized===true,count:attribute.count,byteLength:attribute.array.byteLength,sha256:Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array(attribute.array.buffer,attribute.array.byteOffset,attribute.array.byteLength))),byte=>byte.toString(16).padStart(2,'0')).join('')});
   return Object.fromEntries(await Promise.all(Object.entries({position:geometry.attributes.position,normal:geometry.attributes.normal,uv:geometry.attributes.uv,index:geometry.index,windPosition:geometry.morphAttributes.position[0],windNormal:geometry.morphAttributes.normal[0]}).map(async([name,attribute])=>[name,await row(attribute)])));
  });
  const rawAttributes={position:hair.position,normal:hair.normal,uv:hair.uv,index:hair.index,windPosition:hair.wind.position,windNormal:hair.wind.normal};
  for(const[name,expected]of Object.entries(expectedHair.attributes)){
   const actual=rawAttributes[name];assert(actual&&Array.isArray(actual.values),'Native raw hair attribute values are missing: '+name);
   for(const key of['arrayType','itemSize','normalized','count','byteLength'])assert.equal(actual[key],expected[key],'Native raw hair '+name+'/'+key+' differs from the frozen source factory');
   assert.deepEqual(actualHairBuffers[name],expected,'Actual native hair basis/index/Wind bytes differ from the frozen qualified source factory: '+name);
  }
  report.runs[report.runs.length-1].initialWelcome=initialWelcome;report.runs[report.runs.length-1].preparedWelcome=preparedWelcome;report.runs[report.runs.length-1].preloaded=preloaded;report.runs[report.runs.length-1].actualEnvironment=actualEnvironment;report.runs[report.runs.length-1].actualHair={vertices:hair.position.count,source:hair.source,actualBuffers:actualHairBuffers};
  report.runs[report.runs.length-1].menu=menu;report.runs[report.runs.length-1].setup=setup;report.runs[report.runs.length-1].errors=errors;
  assert.deepEqual(errors,[]);await context.close();context=null;
 }
 for(const actor of['marc','claire'])assert.deepEqual(characterIdentity(path.join(repo,'game3d'),actor),identities[actor],'Authoring model changed during capture');
 for(const[file,hash]of Object.entries(sourceHashes))assert.equal(sha(await readFile(path.join(repo,file))),hash,'Scene/light source changed during capture');
 for(const[file,hash]of Object.entries(frozenHair.fileHashes))assert.equal(sha(await readFile(path.join(repo,file))),hash,'Frozen qualified hair source dependency changed during capture: '+file);
 assert.equal(sha(await readFile(entryPath)),bundleSHA256,'Built entry changed during capture');
 assert.equal(sha(await readFile(path.join(repo,'game3d/src/assets/portraits/provenance.json'))),sha(previous),'Previous portrait provenance changed during capture');
 const provenance={version:3,kind:'offline-game-renderer-portraits',license:{kind:'rendered-project-artwork',modelAssets:'CC0-1.0',note:'Original offline renders of project-adapted CC0 MakeHuman model data. Project/Three code rights remain separate. The archived generated illustrations retain their original OpenAI terms and are not relabelled CC0.'},history:[{file:`${artRoot}/history/previous-provenance-${sha(previous).slice(0,16)}.json`,sha256:sha(previous),kind:JSON.parse(previous).kind}],sourceRevision:execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),sourceRevisionMeaning:'Base revision only; actual working-tree model and scene hashes are pinned independently. Capture build may differ from final image-containing release build.',portraits};
 projectPortraitRuntime(provenance);const raw=JSON.stringify(provenance,null,2)+'\n';await writeFile(path.join(out,'assets/provenance.json'),raw);await writeFile(path.join(out,'assets/runtime.json'),serializePortraitRuntime(provenance));
 const total=Object.values(portraits).flatMap(p=>p.variants).reduce((sum,v)=>sum+v.bytes,0);assert(total<=180000,'Portrait image byte budget exceeded');
 report.totalImageBytes=total;report.status='CAPTURED_ART_REVIEW_REQUIRED';
 await writeFile(path.join(out,'promotion-map.json'),JSON.stringify({status:'CAPTURED_ART_REVIEW_REQUIRED',canonicalWrites:0,totalImageBytes:total,files:[...Object.values(portraits).flatMap(p=>p.variants.map(v=>({from:'assets/'+v.file,to:'game3d/src/assets/portraits/'+v.file,sha256:v.sha256}))),{from:'assets/runtime.json',to:'game3d/src/assets/portraits/runtime.json'},{from:'assets/provenance.json',to:'game3d/src/assets/portraits/provenance.json'},{from:'assets/provenance.json',to:'game3d/public/licenses/character-portraits.json'},{from:'history/previous-provenance.json',to:artRoot+'/history/previous-provenance-'+sha(previous).slice(0,16)+'.json'},...Object.keys(portraits).map(actor=>({from:'png/'+actor+'.png',to:portraits[actor].sourceImage.file}))]},null,2)+'\n');
}catch(error){report.status='FAIL';report.failures.push(error.stack||error.message);console.error(error);process.exitCode=1;}
finally{
 for(const close of[()=>context?.close(),()=>browser?.close(),()=>server?.close()])try{await close();}catch(error){report.status='FAIL';report.failures.push('Cleanup: '+String(error));process.exitCode=1;}
 await writeFile(path.join(out,'authoring-report.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,out,totalImageBytes:report.totalImageBytes,failures:report.failures}));
}

// CPU source inspection only. It instantiates no actor, renderer, browser or GL.
// Counts and binary expectations come from the actual frozen runtime factory,
// backed by the current pack, independent Blender exports and saved masters.
async function deriveFrozenHairSource(repositoryRoot){
 const root=path.resolve(repositoryRoot),fileHashes={};
 const portable=value=>{assert(typeof value==='string'&&value&&!path.isAbsolute(value)&&!/[\\:#?%]/.test(value)&&!value.split('/').includes('..'),'Portable qualified source file required');return path.join(root,value);};
 const readPinned=async(file,expected)=>{const bytes=await readFile(portable(file)),hash=sha(bytes);if(expected!==undefined)assert.equal(hash,expected,'Frozen source dependency changed: '+file);fileHashes[file]=hash;return bytes;};
 const packFile='game3d/src/data/original-cartoon-head.json',packBytes=await readPinned(packFile),pack=JSON.parse(packBytes);
 assert.equal(pack.sourceStatus,'SAVED_EDITABLE_MASTER');
 const {recordedSourceManifestFile}=await import(pathToFileURL(path.join(root,'tools/replay_qualified_character_source.mjs')));
 const manifestFile=recordedSourceManifestFile(pack);assert(manifestFile.startsWith('art/characters/swift-13/'),'Current qualified Swift13 source manifest required');
 const manifestBytes=await readPinned(manifestFile),manifest=JSON.parse(manifestBytes);
 assert.equal(manifest.kind,'recorded-independent-blender-character-exports-v1');assert.equal(manifest.freshBlenderExecutedThisReplay,false);
 assert.deepEqual(Object.keys(manifest.sources).sort(),['claire','marc']);assert.equal(manifest.installed[packFile],sha(packBytes),'Qualified active-head pack differs from the actual frozen pack');
 assert(manifest.sourceManifest?.file&&manifest.sourceManifest.sha256,'Qualified saved-master manifest required');
 await readPinned(manifest.sourceManifest.file,manifest.sourceManifest.sha256);assert.equal(manifest.installed[manifest.sourceManifest.file],manifest.sourceManifest.sha256);
 for(const[file,hash]of Object.entries({...manifest.tools,...manifest.installed}))await readPinned(file,hash);
 const records=new Map();
 for(const row of manifest.exports){
  assert(!records.has(row.name),'Independent exported proof names must be unique');
  assert(Number.isInteger(row.bytes)&&row.bytes>0&&row.bytes<32*1024*1024,'Bounded independent source export required');
  const compressed=await readPinned(row.file,row.gzipSHA256),bytes=gunzipSync(compressed,{maxOutputLength:row.bytes});
  assert.equal(bytes.length,row.bytes);assert.equal(sha(bytes),row.sha256,'Actual independent Blender export bytes changed');records.set(row.name,{bytes,sha256:row.sha256});
 }
 const record=name=>{const row=records.get(name);assert(row,'Missing qualified independent source proof: '+name);return{...row,value:JSON.parse(row.bytes)};};
 const active=record('authoring/active-head.json'),full=record('authoring/full16.json'),lids=record('authoring/lids.json'),qualified=record('authoring/qualified-character.json');
 assert.equal(active.value.status,'PASS');assert.equal(active.value.packSHA256,sha(packBytes));
 assert.equal(active.value.sourceVerification.status,'PASS');assert.equal(active.value.sourceVerification.freshBlenderExportCount,2);assert.equal(active.value.sourceVerification.savedMasterHashesChecked,true);assert.equal(active.value.sourceVerification.pairedFullAndHistoricalReferenceChecked,true);
 assert.equal(full.value.status,'PASS');assert.equal(full.value.poseCases,16);assert.equal(lids.value.status,'PASS');assert.equal(lids.value.sourceFiles[packFile],sha(packBytes));
 assert.equal(qualified.value.kind,'qualified-original-character-source-and-physical-gates');assert.equal(qualified.value.status,'PASS');
 for(const[key,row]of Object.entries({full,activeHead:active,actualGlobeClosure:lids}))assert.equal(qualified.value.dependencies[key].sha256,row.sha256,'Qualification is disconnected from its independent source proof');
 const {createAuthoredHairGeometry}=await import(pathToFileURL(path.join(root,'game3d/src/original-head-geometry.js')));
 const {decodeOriginalHeadPart}=await import(pathToFileURL(path.join(root,'game3d/src/original-head-codec.js')));
 const attributeWitness=attribute=>({arrayType:attribute.array.constructor.name,itemSize:attribute.itemSize,normalized:attribute.normalized===true,count:attribute.count,byteLength:attribute.array.byteLength,sha256:sha(Buffer.from(attribute.array.buffer,attribute.array.byteOffset,attribute.array.byteLength))});
 const actors={};
 for(const actor of['marc','claire']){
  const master=manifest.sources[actor],source=pack.sources[actor];assert.equal(source.blend,master.file);assert.equal(source.blendSHA256,master.sha256);await readPinned(master.file,master.sha256);
  assert.equal(active.value.characters[actor].source.blendSHA256,master.sha256);assert.equal(active.value.characters[actor].parts.hair.exactSourceAttributes,true);
  const decoded=decodeOriginalHeadPart(pack.actors[actor].hair,{schema:pack.schema,geometryEncoding:pack.geometryEncoding}),geometry=createAuthoredHairGeometry(actor);
  try{
   const actualSource=geometry.userData.authoredHead;assert.equal(actualSource.sourceSHA256,master.sha256);assert.equal(actualSource.source.blend,master.file);assert.equal(actualSource.sourceStatus,'SAVED_EDITABLE_MASTER');assert.equal(actualSource.geometryMode,'authored-final');assert.equal(actualSource.part,'hair');
   assert.deepEqual(decoded.morphs.map(row=>row.name),['Wind']);assert.equal(geometry.morphTargetsRelative,false);
   const attributes={position:geometry.attributes.position,normal:geometry.attributes.normal,uv:geometry.attributes.uv,index:geometry.index,windPosition:geometry.morphAttributes.position[0],windNormal:geometry.morphAttributes.normal[0]};
   const decodedArrays={position:decoded.positions,normal:decoded.normals,uv:decoded.uvs,index:decoded.indices,windPosition:decoded.morphs[0].positions,windNormal:decoded.morphs[0].normals};
   for(const[name,attribute]of Object.entries(attributes)){
    const original=decodedArrays[name],typed=new attribute.array.constructor(original);assert.equal(typed.length,attribute.array.length);
    assert(Buffer.from(typed.buffer,typed.byteOffset,typed.byteLength).equals(Buffer.from(attribute.array.buffer,attribute.array.byteOffset,attribute.array.byteLength)),'Current hair factory does not consume exact frozen decoded source bits: '+actor+'/'+name);
   }
   actors[actor]={master:{file:master.file,sha256:master.sha256},factorySource:actualSource,attributes:Object.fromEntries(Object.entries(attributes).map(([name,attribute])=>[name,attributeWitness(attribute)]))};
  }finally{geometry.dispose();}
 }
 return{sourcePack:{file:packFile,sha256:sha(packBytes)},recordedQualification:{file:manifestFile,sha256:sha(manifestBytes),activeHeadProofSHA256:active.sha256,full16ProofSHA256:full.sha256,actualGlobeClosureSHA256:lids.sha256,qualifiedProofSHA256:qualified.sha256},actors,fileHashes,limits:['CPU geometry attribute bytes and independently recorded source evidence; this is not GPU readback or a fresh Blender execution.']};
}
