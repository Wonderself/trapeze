// Offline staging only. --run is required; the welcome never imports this tool.
import assert from 'node:assert/strict';
import {access,mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const args=process.argv.slice(2),opt=name=>args.find(a=>a.startsWith(name+'='))?.slice(name.length+1);
const repo=path.resolve(opt('--repo')||'/workspace/trapeze'),site=path.resolve(args[0]||path.join(repo,'_site')),out=args[1]&&path.resolve(args[1]);
const artRoot=opt('--art-root')||'art/characters/sun-07/menu',sha=bytes=>createHash('sha256').update(bytes).digest('hex');
assert(!artRoot.startsWith('/')&&!artRoot.includes('..'),'Portable art-root required');
if(!args.includes('--run')){console.log(JSON.stringify({status:'PREPARED_ONLY_NO_GPU',files:4,actors:['marc','claire'],sizes:[320,640],scope:'Existing actual game renderer and playable hero, actual pose at50ms; no studio/second hero/second renderer'}));process.exit(0);}
assert(out&&!out.startsWith(repo+path.sep),'Fresh staging output must be outside the repository');
await access(out).then(()=>{throw Error('Use a fresh output');},e=>{if(e.code!=='ENOENT')throw e;});
const {createRoutineSuite}=await import(pathToFileURL(path.join(repo,'tools/routine_browser.mjs'))),{characterIdentity}=await import(pathToFileURL(path.join(repo,'tools/character_identity.mjs'))),{serializePortraitRuntime,portraitRenderRecipe,projectPortraitRuntime,PORTRAIT_SCENE_SOURCES}=await import(pathToFileURL(path.join(repo,'tools/portrait_runtime_projection.mjs')));
const identities=Object.fromEntries(['marc','claire'].map(actor=>[actor,characterIdentity(path.join(repo,'game3d'),actor)]));
const sceneFiles=PORTRAIT_SCENE_SOURCES;
const sourceHashes=Object.fromEntries(await Promise.all(sceneFiles.map(async file=>[file,sha(await readFile(path.join(repo,file)))])));
const previous=await readFile(path.join(repo,'game3d/src/assets/portraits/provenance.json'));
const suite=await createRoutineSuite(site,out,'native-menu-portraits');let game;
const captureToolSHA256=sha(await readFile(fileURLToPath(import.meta.url))),precache=JSON.parse(await readFile(path.join(site,'precache-assets.json'))),portraits={};
try{
 await mkdir(path.join(out,'png'));await mkdir(path.join(out,'assets'));await mkdir(path.join(out,'history'));
 await writeFile(path.join(out,'history/previous-provenance.json'),previous);
 for(const actor of['marc','claire']){
  game=await suite.open(actor,true,{fullfx:true,viewport:{width:640,height:800},deviceScaleFactor:1});
  await game.start('marina');await game.advance(3);const runtime=await game.runtime();assert.equal(runtime.identityHash,identities[actor].hash,'Build is stale for the actual authoring model');
  const captured=await game.page.evaluate(actor=>{
   __game.pause();const frame=__game.inspectFrame();frame.portraitPose();const hero=frame.hero,face=hero.userData.face,camera=frame.camera,renderer=frame.renderer;
   if(hero.userData.char!==actor||!face||!frame.scene.environment||__routineGL.contexts!==1)throw Error('One actual ready playable hero/renderer/IBL required');
   const original={hero:hero.uuid,camera:camera.uuid,gl:__routineGL.contexts,position:camera.position.toArray(),quaternion:camera.quaternion.toArray(),fov:camera.fov};
   hero.updateMatrixWorld(true);const vector=(x,y,z)=>face.position.clone().set(x,y,z),focus=face.localToWorld(vector(0,0,0)),size=hero.userData.skeleton.size,height=.50*size;
   const forward=vector(0,0,1).transformDirection(face.matrixWorld),across=vector(1,0,0).transformDirection(face.matrixWorld),up=vector(0,1,0).transformDirection(face.matrixWorld);
   renderer.setPixelRatio(1);renderer.setSize(640,800,false);camera.aspect=.8;camera.fov=24;camera.near=.03;
   camera.position.copy(focus).addScaledVector(forward,height/(2*Math.tan(Math.PI/15))).addScaledVector(across,.12*height).addScaledVector(up,.045*height);camera.lookAt(focus);camera.updateProjectionMatrix();
   frame.render({forceHighOptics:true,opticalReason:'offline-native-menu-portrait'});
   const dataURL=renderer.domElement.toDataURL('image/png');
   if(__game.inspectFrame().hero!==hero||__game.inspectFrame().renderer!==renderer||__routineGL.contexts!==original.gl||renderer.domElement.width!==640||renderer.domElement.height!==800)throw Error('Capture changed hero/renderer/context ownership');
   return{dataURL,capture:{kind:'actual-game-frame',renderer:'existing-game-renderer',sameHero:true,sameRenderer:true,contexts:__routineGL.contexts,scene:'marina',framingPolicy:{version:4,verticalSpanInHeroSizes:.50,faceLocalFocusY:0,pose:'explicit-existing-game-idle-animation-at0-offline-authoring',edits:'camera-only'},camera:{position:camera.position.toArray(),quaternion:camera.quaternion.toArray(),fov:camera.fov,aspect:camera.aspect},originalCamera:original,heroUUID:hero.uuid,actor,actualPose:__game.motion().pose,actualIdentity:hero.userData.identityHash,sceneEnvironment:__game.environment(),opticalReason:'offline-native-menu-portrait',sourceFrame:__routineFrame,quality:__game.quality()}};
  },actor);
  assert.equal(captured.capture.actualIdentity,identities[actor].hash);
  const png=Buffer.from(captured.dataURL.split(',')[1],'base64'),pngPath=path.join(out,'png',actor+'.png');await writeFile(pngPath,png);const variants=[];
  for(const width of[320,640]){
   const name=`${actor}-${width}.webp`,target=path.join(out,'assets',name);
   execFileSync('python',['-c',"from PIL import Image;import sys;im=Image.open(sys.argv[1]).convert('RGB');assert im.size==(640,800);w=int(sys.argv[3]);im=im.resize((w,w*5//4),Image.Resampling.LANCZOS);im.save(sys.argv[2],format='WEBP',quality=90,method=6)",pngPath,target,String(width)]);
   const bytes=await readFile(target);variants.push({file:name,width,height:width*5/4,bytes:bytes.length,sha256:sha(bytes)});
  }
  const record={character:actor,source:'native-game-model-still',modelIdentityHash:identities[actor].hash,identitySources:identities[actor].sources,sourceImage:{file:`${artRoot}/captures/${actor}.png`,sha256:sha(png),bytes:png.length,width:640,height:800},capture:{...captured.capture,sourceBuildId:precache.buildId,sourceBundleSHA256:suite.report.bundleSHA256,captureToolSHA256,sourceHashes},variants};
  record.renderHash=sha(Buffer.from(JSON.stringify(portraitRenderRecipe(record))));portraits[actor]=record;
  suite.report.runs.push({kind:'Actual game renderer portrait, source model identity checked',character:actor,status:'CAPTURED_ART_REVIEW_REQUIRED',identityHash:record.modelIdentityHash,renderHash:record.renderHash,sourceImage:record.sourceImage,capture:record.capture,variants});
  assert.deepEqual(game.errors,[]);await game.context.close();game=null;
 }
 for(const actor of['marc','claire'])assert.deepEqual(characterIdentity(path.join(repo,'game3d'),actor),identities[actor],'Authoring model changed during capture');
 for(const[file,hash]of Object.entries(sourceHashes))assert.equal(sha(await readFile(path.join(repo,file))),hash,'Scene/light source changed during capture');
 const provenance={version:3,kind:'offline-game-renderer-portraits',license:{kind:'rendered-project-artwork',modelAssets:'CC0-1.0',note:'Original offline renders of project-adapted CC0 MakeHuman model data. Project/Three code rights remain separate. The archived generated illustrations retain their original OpenAI terms and are not relabelled CC0.'},history:[{file:`${artRoot}/history/previous-provenance.json`,sha256:sha(previous),kind:JSON.parse(previous).kind}],sourceRevision:execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),sourceRevisionMeaning:'Base revision only; actual working-tree model and scene hashes are pinned independently. Capture build may differ from final image-containing release build.',portraits};
 projectPortraitRuntime(provenance);const raw=JSON.stringify(provenance,null,2)+'\n';await writeFile(path.join(out,'assets/provenance.json'),raw);await writeFile(path.join(out,'assets/runtime.json'),serializePortraitRuntime(provenance));
 const total=Object.values(portraits).flatMap(p=>p.variants).reduce((sum,v)=>sum+v.bytes,0);assert(total<=180000,'Portrait image byte budget exceeded');
 await writeFile(path.join(out,'promotion-map.json'),JSON.stringify({status:'CAPTURED_ART_REVIEW_REQUIRED',canonicalWrites:0,totalImageBytes:total,files:[...Object.values(portraits).flatMap(p=>p.variants.map(v=>({from:'assets/'+v.file,to:'game3d/src/assets/portraits/'+v.file,sha256:v.sha256}))),{from:'assets/runtime.json',to:'game3d/src/assets/portraits/runtime.json'},{from:'assets/provenance.json',to:'game3d/src/assets/portraits/provenance.json'},{from:'assets/provenance.json',to:'game3d/public/licenses/character-portraits.json'},{from:'history/previous-provenance.json',to:artRoot+'/history/previous-provenance.json'},...Object.keys(portraits).map(actor=>({from:'png/'+actor+'.png',to:artRoot+'/captures/'+actor+'.png'}))]},null,2)+'\n');
}catch(error){suite.report.failures.push(error.stack||error.message);console.error(error);process.exitCode=1;}
finally{await game?.context.close();await suite.finish();}
