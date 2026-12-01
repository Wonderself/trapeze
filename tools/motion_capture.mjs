// Actual engine + native touchscreen buttons at controlled simulation time.
// This is animation evidence, never a hardware/frame-rate performance claim.
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
import {observeImageBitmapDecodes} from './bitmap_decode_probe.mjs';
import {captureCharacterTextureCount} from './character_asset_contract.mjs';
import {readMenuPortraits,verifyMenuPortraits,readRuntimeCharacter,verifyRuntimeCharacter,readActiveEnvironment,verifyActiveEnvironment,waitForNativePlay,savePortraitEvidence,waitForMenuShell,waitForPreparedWelcome,verifyNativeMenuIdle,readMenuState,isSceneMenuBaseline} from './routine_browser.mjs';
const source=path.resolve(process.argv[2]||'_site');
const output=path.resolve(process.argv[3]||'game3d/test/out/motion-review');
const action=process.argv[4]||'ordinary',showcase=action==='showcase',encounter=['encounter','chain'].includes(action),fall=action==='fall',dive=action==='dive',miss=['miss','no-open'].includes(action);
const timingMiss=['early','late'].includes(action);
const waterStory=fall||dive||miss||timingMiss,retry=process.argv.includes('--retry'),manual=process.argv.includes('--manual')||miss;
const allFigures=['tuck','layout','twist','pike','star','corkscrew'];
const missFigure=process.argv.find(arg=>arg.startsWith('--figure='))?.split('=')[1]||'tuck';
if(!allFigures.includes(missFigure))throw new Error('Use --figure=tuck|layout|twist|pike|star|corkscrew');
const figureSequence=showcase?allFigures:miss?[missFigure]:action==='chain'?['tuck','twist']:allFigures.includes(action)?[action]:['tuck','salto','trick','prepared','encounter','miss','no-open'].includes(action)?['tuck']:[];
const figureButtons={tuck:'#flipBtn',layout:'#layoutBtn',twist:'#twistBtn',pike:'#pikeBtn',star:'#starBtn',corkscrew:'#corkscrewBtn'};
const fullfx=process.argv.includes('--fullfx'),phone=process.argv.includes('--phone'),landscape=process.argv.includes('--landscape');
const rigEvidence=process.argv.includes('--rig-evidence');
const viewportText=process.argv.find(arg=>arg.startsWith('--viewport='))?.split('=')[1];
const dimensions=viewportText?.match(/^(\d+)x(\d+)$/);
if(viewportText&&!dimensions)throw new Error('Use --viewport=WIDTHxHEIGHT');
const viewport=dimensions?{width:Number(dimensions[1]),height:Number(dimensions[2])}:landscape?{width:844,height:390}:phone?{width:390,height:844}:{width:960,height:540};
if(viewport.width<1||viewport.height<1)throw new Error('Viewport dimensions must be positive');
const character=process.argv.includes('--claire')?'claire':'marc';
const selectedShow=process.argv.find(arg=>arg.startsWith('--show='))?.split('=')[1]||'marina';
if(!['marina','airshow','regatta'].includes(selectedShow))throw new Error('Use --show=marina|airshow|regatta');
const option=(name,fallback)=>Number(process.argv.find(arg=>arg.startsWith(name+'='))?.split('=')[1]||fallback);
const fps=option('--fps',30),catches=option('--catches',showcase?6:1),hold=option('--hold',figureSequence.length ? .30 : .04),openRemaining=option('--open',.55),catchHold=option('--catch-hold',.8);
if(!Number.isFinite(catchHold)||catchHold<.8||catchHold>8)throw new Error('Use --catch-hold=.8..8');
if(!Number.isFinite(hold)||!Number.isFinite(openRemaining)||hold<0||hold>2||openRemaining<0)throw new Error('Use --hold=0..2 and a nonnegative --open=remainingSeconds');
if(![15,30,60].includes(fps)||!Number.isInteger(catches)||catches<1||catches>95)throw new Error('Use --fps=15|30|60 and --catches=1..95');
if(showcase&&(catches!==6||manual))throw new Error('Showcase requires exactly --catches=6 and Flow (no --manual)');
const sourceBundle=(await readFile(path.join(source,'index.html'),'utf8')).match(/src="\.\/assets\/([^"\s]+\.js)"/)?.[1]||null;
const sourceSHA=sourceBundle?createHash('sha256').update(await readFile(path.join(source,'assets',sourceBundle))).digest('hex'):null;
const photoManifest=await readFile(path.join(source,'licenses/character-portraits.json'),'utf8').then(JSON.parse).catch(()=>null);
const modelManifest=await readFile(path.join(source,'licenses/character-models.json'),'utf8').then(JSON.parse).catch(()=>null);
const precache=await readFile(path.join(source,'precache-assets.json'),'utf8').then(JSON.parse).catch(()=>null);
const atmospheres=await readFile(path.join(source,'textures/environments/provenance.json'),'utf8').then(JSON.parse).catch(()=>null);
const legacyAssets=sourceSHA==='ff83e632474fee8aac76a69d174a51186856d5964c9b94378fe3358f39832cea';
const eagerAssets=legacyAssets||sourceSHA==='f96fbe81e756a6da3ee89d6a8a57a249f7a7dde204b332553500da5069c8b8f6';
const expectedCharacterMaps=captureCharacterTextureCount({legacyAssets,eagerAssets,character});
// Historical captures retain their coastal contract. A build exposing the
// environment API must prove the real selected pack and its own provenance.
const legacySceneAssetsReady=assets=>legacyAssets&&assets.gameAssets==null||assets.gameAssets==='ready'&&assets.coastalTextures==='ready'&&assets.coastalLighting==='ready'&&assets.coastalFacade==='ready';
await mkdir(output,{recursive:true});
const server=await startStaticServer(source);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const context=await browser.newContext({viewport,deviceScaleFactor:1,hasTouch:true,isMobile:phone||landscape,serviceWorkers:'block'});
await context.addInitScript(observeImageBitmapDecodes);
await context.addInitScript(()=>{
 let callbacks=new Map(),id=0,time=0;
 requestAnimationFrame=callback=>{callbacks.set(++id,callback);return id};cancelAnimationFrame=id=>callbacks.delete(id);
 window.__captureClock={tick(dt){if(!time)time=performance.now();time+=dt*1000;const current=[...callbacks.values()];callbacks.clear();current.forEach(callback=>callback(time));}};
});
const page=await context.newPage(),errors=[],frames=[],inputs=[];
page.on('pageerror',error=>errors.push(error.message));
page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
let caughtAt=null,released=false,requestedFor=0,assets=null;
let loading=false,loadStartedAt=0,simSteps=0,figureFlight=-1,figureStep=0,openRequested=false,completedFigures=0;
const selectedFigures=[];let retryRequested=false,autoFlow=false,flowOpenedAt=null;
const showcaseFlights=[];
let renderRigSource=null;
const wrappedDelta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// Recover the two actual local body axes from qX(-pitch)*qY(twist+yaw).
// These measurements observe scene-node quaternions, not controller counters.
function axesFromQuaternion(q){
 const[x,y,z,w]=q,pitch=Math.atan2(-2*(y*z+x*w),1-2*(x*x+z*z));
 const c=Math.cos(pitch/2),s=Math.sin(pitch/2),rawTwist=2*Math.atan2(c*y-s*z,c*w-s*x);
 return{pitch,twist:Math.atan2(Math.sin(rawTwist),Math.cos(rawTwist))};
}
function recordShowcaseRotation(row,q){
 const axes=axesFromQuaternion(q);
 if(row.lastAxes){row.pitchTravel+=Math.abs(wrappedDelta(axes.pitch,row.lastAxes.pitch));row.twistTravel+=Math.abs(wrappedDelta(axes.twist,row.lastAxes.twist));}
 row.lastAxes=axes;row.visualSamples++;
}
function verifyShowcaseBank(row,routine,active){
 const bank=routine.lastBank,minTurn=2*Math.PI*.90;
 if(active!==row.bar+1||bank?.flightId!==row.flightId||!bank.figures.includes(row.type)||!(bank.trickScore>0))throw new Error(`Showcase ${row.type} was not banked at its real catch`);
 if(!row.qualified||row.visualSamples<8)throw new Error(`Showcase ${row.type} lacks qualified and visibly sampled execution`);
 const pitch=['tuck','layout','pike','corkscrew'].includes(row.type),twist=['twist','star','corkscrew'].includes(row.type);
 if(pitch&&row.pitchTravel<minTurn||twist&&row.twistTravel<minTurn)throw new Error(`Showcase ${row.type} counter has no full matching body rotation`);
 row.bank={...bank};row.caughtAt=active;row.banked=true;
}
let startingBar=0,targetBar=catches,faultInjected=false,waterComplete=false,diveRequested=false,waterSeen=false,recoveredAt=null;
try{
 await page.goto(server.origin+(fullfx?'/?capture':'/?lowfx'),{waitUntil:'load',timeout:60000});
 const sceneMenuBaseline=isSceneMenuBaseline(sourceSHA);
 if(sceneMenuBaseline){
 await page.waitForFunction(()=>!!window.__game,null,{polling:20});
 await page.evaluate(()=>{__game.skipIntro();__game.setRender(false)});
 for(let frame=0;frame<4;frame++)await page.evaluate(()=>__captureClock.tick(1/60));
 const deadline=Date.now()+60000;
 do{
  assets=await page.evaluate(()=>{
   __game.setRender(false);__captureClock.tick(1/60);__captureClock.tick(1/60);
   const d=document.documentElement.dataset;
   return {fonts:document.fonts.status,textures:d.characterTextures,count:Number(d.characterTextureCount),portraits:d.portraits,
    gameAssets:d.gameAssets,coastalTextures:d.coastalTextures,coastalLighting:d.coastalLighting,coastalFacade:d.coastalFacade,
    heroPresent:!!__game.inspectFrame().hero,boot:__game.boot?.()};
  });
  if([assets.textures,assets.gameAssets,assets.coastalTextures,assets.coastalLighting,assets.coastalFacade].includes('fallback')||assets.portraits==='unavailable')throw new Error(`Capture assets failed: ${JSON.stringify(assets)}`);
  if(assets.fonts==='loaded'&&legacySceneAssetsReady(assets)&&assets.portraits==='ready'&&(!eagerAssets||assets.textures==='ready'&&assets.count===expectedCharacterMaps))break;
  await new Promise(resolve=>setTimeout(resolve,20));
 }while(Date.now()<deadline);
 if(assets.fonts!=='loaded'||!legacySceneAssetsReady(assets)||assets.portraits!=='ready')throw new Error(`Capture menu/scene assets were not ready before Play: ${JSON.stringify(assets)}`);
 if(!eagerAssets){verifyMenuPortraits(await page.evaluate(readMenuPortraits));if(assets.heroPresent)throw new Error('Photo menu eagerly constructed an actor');}

 }else{
  await waitForMenuShell(page);const preparedWelcome=await waitForPreparedWelcome(page,{tick:'__captureClock.tick(1/60)'});await verifyNativeMenuIdle(page);
  const menu=await page.evaluate(readMenuState);assets={menu,portraits:verifyMenuPortraits(await page.evaluate(readMenuPortraits)),enginePresent:menu.enginePresent,preparedWelcome};
 }
 await page.evaluate(()=>document.fonts.ready);
 const flowControl=await page.locator('#autoOpenBtn').count();
 if(flowControl){
  await page.locator('#settingsBtn').click({force:true});
  if(await page.locator('#autoOpenBtn').getAttribute('aria-pressed')!==String(!manual))await page.locator('#autoOpenBtn').click({force:true});
  await page.locator('#settingsClose').click({force:true});
  autoFlow=(await page.evaluate(readMenuState)).autoOpenPreference;
  if(autoFlow===manual)throw new Error('The visible Flow setting did not reach the actual controller');
 }
 await page.locator(`.pick[data-char="${character}"]`).click({force:true});
 if(process.argv.includes('--portrait-evidence')){
  if(!eagerAssets)await savePortraitEvidence(page,output);
  else{
   const portraits=await page.evaluate(()=>[...document.querySelectorAll('canvas[data-portrait]')].map(canvas=>({name:canvas.dataset.portrait,url:canvas.toDataURL('image/png')})));
   for(const portrait of portraits)await writeFile(path.join(output,`portrait-${portrait.name}.png`),Buffer.from(portrait.url.split(',')[1],'base64'));
  }
  await page.evaluate(()=>{for(let i=0;i<16;i++)__captureClock.tick(1/60);if(window.__game&&__game.state().mode!=='menu'){__game.setRender(true);__captureClock.tick(1/60);__game.setRender(false)}});
  await page.screenshot({path:path.join(output,'menu.png')});
  if(process.argv.includes('--desktop-menu-evidence')){
   await page.setViewportSize({width:1280,height:800});
   await page.waitForTimeout(100);
   await page.evaluate(()=>{for(let i=0;i<24;i++)__captureClock.tick(1/60);if(window.__game&&__game.state().mode!=='menu'){__game.setRender(true);__captureClock.tick(1/60);__game.setRender(false)}});
   await page.screenshot({path:path.join(output,'menu-1280x800.png')});
   await page.setViewportSize(viewport);
   await page.waitForTimeout(100);
   await page.evaluate(()=>{for(let i=0;i<24;i++)__captureClock.tick(1/60);if(window.__game&&__game.state().mode!=='menu'){__game.setRender(true);__captureClock.tick(1/60);__game.setRender(false)}});
  }
 }
 await page.locator(`#showChoices [data-show="${selectedShow}"]`).click({force:true});
 await page.locator('#playBtn').click({force:true});
 if(legacyAssets){if(await page.evaluate(()=>__game.state().mode)!=='playing')throw new Error('Legacy baseline Play did not start');}
 else{
  const readiness=await waitForNativePlay(page,{tick:'__captureClock.tick(1/60)',character,disableRender:true});assets.runtime=readiness.runtime;assets.runtimeBoot=readiness.boot;
  if(!eagerAssets&&readiness.runtime.identityHash!==modelManifest?.characters?.[character]?.identityHash)throw new Error('The actual booted hero differs from the shipped runtime model identity');
 }
 // Decode and attachment are proved after Play against the active pack,
 // rather than unrelated historical city/facade flags.
 const sceneDeadline=Date.now()+60000;let runtimeAssets;
 const activeEnvironmentAPI=await page.evaluate(()=>typeof __game.environment==='function');
 if(activeEnvironmentAPI){
  if(!atmospheres||!precache)throw new Error('Animation evidence requires the shipped atmosphere and offline manifests');
  do{
   await page.evaluate(()=>{__game.setRender(false);__captureClock.tick(1/60);__captureClock.tick(1/60);});runtimeAssets=await page.evaluate(readActiveEnvironment);
   if(runtimeAssets.gameAssets==='fallback'||runtimeAssets.state?.stage?.error||runtimeAssets.state?.world?.pack?.assets?.failed?.length)throw new Error(`Active environment failed: ${JSON.stringify(runtimeAssets.state)}`);
   if(runtimeAssets.gameAssets==='ready'&&runtimeAssets.state?.stage?.status==='ready'&&runtimeAssets.state?.world?.activePacks===1)break;
   await page.waitForTimeout(20);
  }while(Date.now()<sceneDeadline);
  verifyActiveEnvironment(runtimeAssets,{atmospheres,precache,baseURL:server.origin+'/'});
  if(runtimeAssets.programme.id!==selectedShow)throw new Error('The film prepared another show environment');
 }else{
  do{
   runtimeAssets=await page.evaluate(()=>{__game.setRender(false);__captureClock.tick(1/60);__captureClock.tick(1/60);const d=document.documentElement.dataset;return{gameAssets:d.gameAssets,coastalTextures:d.coastalTextures,coastalLighting:d.coastalLighting,coastalFacade:d.coastalFacade};});
   if(Object.values(runtimeAssets).includes('fallback'))throw new Error('Real scene assets fell back after Play');
   if(legacySceneAssetsReady(runtimeAssets))break;await page.waitForTimeout(20);
  }while(Date.now()<sceneDeadline);
  if(!legacySceneAssetsReady(runtimeAssets))throw new Error('Real scene assets did not load after Play');
 }
 assets.runtimeScene=runtimeAssets;
 if(rigEvidence){
  // Record what the native renderer actually used after its 60Hz updates.
  // This avoids reconstructing a history-dependent helper from 15fps poses.
  const actual=await page.evaluate(()=>{
   const hero=__game.inspectFrame().hero,mesh=hero.userData.wardrobe.parts.find(part=>part.name==='Native chest');
   if(!mesh?.isSkinnedMesh)throw Error('Rig evidence requires the actual skinned body');
   const a=mesh.geometry.attributes;
   return{character:hero.userData.char,authoredSource:hero.userData.wardrobe.authoredSource,
    geometry:{position:Array.from(a.position.array),skinIndex:Array.from(a.skinIndex.array),skinWeight:Array.from(a.skinWeight.array),index:Array.from(mesh.geometry.index.array)},
    boneNames:mesh.skeleton.bones.map(bone=>bone.name),boneInverses:mesh.skeleton.boneInverses.map(matrix=>matrix.toArray()),bindMatrix:mesh.bindMatrix.toArray()};
  });
  const bytes=JSON.stringify(actual)+'\n',file='render-rig-source.json';await writeFile(path.join(output,file),bytes);
  renderRigSource={file,sha256:createHash('sha256').update(bytes).digest('hex'),simulationHz:60,captureHz:fps,
   method:'Actual native rig matrices at each displayed frame, after all 60Hz simulation updates; no pose-context replay. Double node matrices and uploaded Float32 bone matrices are recorded separately.'};
 }
 const cdp=await context.newCDPSession(page);
 const pointerDown=async(selector,label)=>{
  const box=await page.locator(selector).boundingBox();if(!box)throw new Error(`${label} button is not visible`);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});
 };
 const pointerUp=()=>cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const log=async label=>inputs.push({label,frame:frames.length,state:await page.evaluate(()=>__game.state()),routine:await page.evaluate(()=>__game.routine())});
 const tap=async(selector,label)=>{await pointerDown(selector,label);await pointerUp();await log(label)};
 const beginLoad=async()=>{await pointerDown('#tapBtn','LOAD');loading=true;loadStartedAt=simSteps;await log('LOAD')};
 const played=await page.evaluate(()=>__game.state()),programme=await page.evaluate(()=>__game.showProgramme().snapshot);startingBar=played.active;requestedFor=startingBar-1;targetBar=startingBar+catches;
 if(targetBar>programme.endIndex)throw new Error(`Requested ${catches} catches exceed the selected ${selectedShow} programme (${programme.transfers})`);
 if(encounter){
  const monkeyBar={marina:5,airshow:28,regatta:63}[selectedShow];
  const staged=await page.evaluate(index=>{if(typeof __game.warp!=='function'||typeof __game.encounter!=='function')throw new Error('Encounter capture needs explicit QA staging hooks');__game.warp(index);return{state:__game.state(),encounter:__game.encounter()};},monkeyBar);
  if((staged.encounter.current?.type||staged.encounter.current?.kind)!=='monkey')throw new Error(`QA bar${monkeyBar} is not the authored monkey encounter`);
  startingBar=staged.state.active;requestedFor=startingBar-1;targetBar=startingBar+catches;
  if(targetBar>programme.endIndex)throw new Error('Staged encounter capture would cross the selected show result');
  inputs.push({label:'QA_STAGE_MONKEY',frame:0,...staged});
 }
 for(let frame=0;frame<fps*Math.max(20,catches*12);frame++){
  for(let sub=0;sub<60/fps;sub++){
   const before=await page.evaluate(()=>({state:__game.state(),motion:__game.motion(),routine:__game.routine(),timing:__game.launchTiming()}));
   const showcaseFlight=showcase?showcaseFlights.find(row=>row.flightId===before.routine.flightId):null;
   if(showcaseFlight){
    showcaseFlight.qualified||=before.routine.figure.completed?.some(event=>event.type===showcaseFlight.type&&event.qualified===true)||false;
    if(!showcaseFlight.banked&&before.state.state==='swing'&&before.state.active===showcaseFlight.bar+1)verifyShowcaseBank(showcaseFlight,before.routine,before.state.active);
   }
   completedFigures=Math.max(completedFigures,before.routine.figure.completed?.length||0);
   if(before.routine.autoOpenTriggered&&flowOpenedAt===null)flowOpenedAt=before.motion.flightT;
   const releaseOK=timingMiss?before.timing.ready&&before.timing.grade===action&&(action==='early'?before.timing.cursor<=.06:before.timing.cursor>=.60):before.timing.suitable&&(hold<.28||before.timing.grade==='perfect');
   if(loading&&(simSteps-loadStartedAt)/60>=hold&&releaseOK){await pointerUp();loading=false;await log('RELEASE');}
   if(before.state.state==='fly'&&before.routine.flightId!==figureFlight){
    figureFlight=before.routine.flightId;figureStep=0;openRequested=false;
    if(showcase){const type=allFigures[before.state.active-startingBar];if(!type)throw new Error('Showcase launched outside its six declared flights');showcaseFlights.push({flightId:figureFlight,bar:before.state.active,type,selected:false,qualified:false,banked:false,pitchTravel:0,twistTravel:0,visualSamples:0,lastAxes:null});}
   }
   if(dive&&!diveRequested&&frame>=Math.round(fps*.2)){
    await tap('#pauseBtn','PAUSE');await tap('#diveBtn','DIVE');diveRequested=true;
   }
   if(!dive&&before.state.active>requestedFor&&before.state.active<targetBar&&before.state.state==='swing'&&(!waterStory||!released)){
    if(hold>=.28||before.timing.suitable&&before.timing.grade==='perfect'){await beginLoad();requestedFor=before.state.active;}
   }
   const flightFigures=showcase?[allFigures[before.state.active-startingBar]]:figureSequence;
   if(before.state.state==='fly'&&figureStep<flightFigures.length&&before.motion.flightT>=(figureStep ? .82 : .12)){
    const type=flightFigures[figureStep++];await tap(figureButtons[type],type==='tuck'?'FLIP':type.toUpperCase());selectedFigures.push(type);
    if(await page.evaluate(()=>__game.routine().figure.type)!==type)throw new Error(`Native ${type} did not select its figure family`);
    if(showcase){const row=showcaseFlights.at(-1);row.selected=true;row.inputAge=before.motion.flightT;row.inputFrame=frame;}
   }
   if(!autoFlow&&!waterStory&&figureSequence.length&&!openRequested&&before.state.state==='fly'&&before.routine.figure.phase==='active'&&before.motion.duration-before.motion.flightT<=openRemaining){
    await tap('#tapBtn','OPEN');openRequested=true;
    if(await page.evaluate(()=>__game.routine().figure.phase)!=='opening')throw new Error('Native OPEN did not start a real extension');
   }
   if(retry&&!retryRequested&&before.state.state==='water'&&before.motion.waterAge>=.85){await tap('#tapBtn','RETRY');retryRequested=true;}
   if(fall&&!faultInjected&&before.state.state==='fly'&&before.motion.flightT>.2&&before.motion.velocity.y<-.5){
    const event=await page.evaluate(()=>{if(typeof __game.forceMissForTest!=='function')throw new Error('Fall capture needs the explicit QA fault hook');const before=__game.motion();__game.forceMissForTest();return{state:__game.state(),before,after:__game.motion()};});
    inputs.push({label:'QA_FORCE_MISS',frame,...event});faultInjected=true;
   }
   await page.evaluate(render=>{__game.setRender(render);__captureClock.tick(1/60);__game.setRender(false)},sub===60/fps-1);simSteps++;
  }
  const sample=await page.evaluate(rigEvidence=>{
   const inspected=__game.inspectFrame?.();
   const mesh=rigEvidence?inspected?.hero?.userData.wardrobe?.parts.find(part=>part.name==='Native chest'):null;
   const renderRig=mesh?{meshWorld:mesh.matrixWorld.toArray(),bindMatrixInverse:mesh.bindMatrixInverse.toArray(),
    boneWorld:mesh.skeleton.bones.map(bone=>bone.matrixWorld.toArray()),boneMatricesFloat32:Array.from(mesh.skeleton.boneMatrices),
    frames:inspected.hero.userData.wardrobe.armFrames.map(frame=>({name:frame.helper.name,roll:frame.roll??null,blend:frame.blend??null,matrixWorld:frame.helper.matrixWorld.toArray()}))}:null;
   return {state:__game.state(),motion:__game.motion(),routine:__game.routine(),timing:__game.launchTiming(),life:__game.coastLife?.()||null,flight:__game.flight(),encounter:__game.encounter?.()||null,water:__game.waterFall?.()||null,
    ...renderRig?{renderRig}:{},
    bodyLocalQuaternion:inspected?.hero?.userData.skeleton?.body.quaternion.toArray()||null,
    camera:inspected?{position:inspected.camera.position.toArray(),quaternion:inspected.camera.quaternion.toArray(),fov:inspected.camera.fov,heroVisible:inspected.hero.visible}:null};
  },rigEvidence);
  if(showcase&&sample.state.state==='fly'){
   const row=showcaseFlights.find(row=>row.flightId===sample.routine.flightId);
   if(row?.selected){if(!sample.bodyLocalQuaternion)throw new Error('Showcase has no actual body orientation');recordShowcaseRotation(row,sample.bodyLocalQuaternion);}
  }
  released ||=sample.state.state==='fly'||(dive&&sample.state.state==='fumble');
  frames.push({frame,time:(frame+1)/fps,...sample});
  await page.screenshot({path:path.join(output,`frame-${String(frame).padStart(4,'0')}.png`)});
  if(sample.state.state==='swing'&&sample.motion.rig?.handErrors?.some(error=>error>.001))throw new Error(`Attached palm left the bar at frame ${frame}`);
  if(sample.motion.rig?.comError>.005)throw new Error(`Anatomical COM drift at frame ${frame}`);
  if(!waterStory&&(sample.state.lives<3||sample.state.netSaves>0))throw new Error('An input required a rescue or lost a life');
  if(!waterStory&&sample.state.active>=targetBar&&caughtAt===null)caughtAt=frame;
  waterSeen ||=sample.state.state==='water';
  if(fall&&sample.state.state==='water'&&sample.motion.waterAge>=2.25){waterComplete=true;break;}
  if((dive||miss||timingMiss)&&waterSeen&&sample.state.state==='swing'&&recoveredAt===null)recoveredAt=frame;
  if((dive||miss||timingMiss)&&recoveredAt!==null&&frame-recoveredAt>=Math.ceil(fps*1.1)){waterComplete=true;break;}
  if(caughtAt!==null&&frame-caughtAt>=Math.ceil(fps*catchHold))break;
 }
 if(waterStory){
  if(!released||!(fall?faultInjected:dive?diveRequested:miss||timingMiss)||!waterComplete)throw new Error('Fall did not complete its water/shark/recovery beat');
  if(!frames.some(frame=>frame.state.state==='water'&&frame.motion.waterAge>=.7&&frame.water?.heroVisible))throw new Error('The human vanished before the surface struggle');
  if(miss&&(inputs.some(input=>input.label==='OPEN')||!selectedFigures.length||frames.some(frame=>frame.state.active!==startingBar)))throw new Error('Miss capture must keep a real figure closed, without forced fall or automatic reception');
 }else if(!released||caughtAt===null)throw new Error('No actual release and catch within capture window');
 if(encounter&&!frames.some(frame=>frame.motion.launchPower>.5))throw new Error('The monkey did not provide a real higher launch');
 if(figureSequence.length&&!miss&&(!selectedFigures.length||!(openRequested||flowOpenedAt!==null)||!completedFigures))throw new Error('Figure buttons and manual OPEN did not complete an actual figure before reception');
 if(showcase){
  if(!autoFlow||showcaseFlights.length!==6||new Set(selectedFigures).size!==6||showcaseFlights.some(row=>!row.selected||!row.banked))throw new Error('Showcase did not execute and bank all six distinct styles on six real flights');
 }
 if(!eagerAssets){
  const finalHero=verifyRuntimeCharacter(await page.evaluate(readRuntimeCharacter),character);
  if(finalHero.identityHash!==assets.runtime.identityHash||finalHero.boot?.preparedCharacter!==character)throw new Error('The film replaced its booted actor/model identity');
  assets.finalRuntime=finalHero;
 }
 if(activeEnvironmentAPI){
  assets.finalEnvironment=verifyActiveEnvironment(await page.evaluate(readActiveEnvironment),{atmospheres,precache,baseURL:server.origin+'/'});
  if(assets.finalEnvironment.root.childUUID!==assets.runtimeScene.root.childUUID)throw new Error('The film replaced its selected world pack during the action');
 }
 if(errors.length)throw new Error('Animation capture reported JavaScript/renderer errors');
 const encode=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',path.join(output,'frame-%04d.png'),'-frames:v',String(frames.length),'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart',path.join(output,'jump.mp4')],{encoding:'utf8'});
 if(encode.status!==0)throw new Error(encode.stderr||'ffmpeg failed');
 console.log(JSON.stringify({source,sourceBundle,sourceSHA,character,mode:action,viewport,startingBar,catches,selectedFigures,completedFigures,showcaseFlights,frames:frames.length,catch:caughtAt,waterComplete,recoveredAt,errors,video:path.join(output,'jump.mp4')}));
}finally{
 await writeFile(path.join(output,'frames.json'),JSON.stringify({mode:action,character,fps,fullfx,viewport,mobile:phone||landscape,source,sourceBundle,sourceSHA,legacyAssetBaseline:legacyAssets,startingBar,targetBar,qaFault:fall,qaStage:encounter,recoveredAt,assets,hold,openRemaining,catchHold,autoFlow,flowOpenedAt,retryRequested,selectedFigures,completedFigures,showcaseFlights,renderRigSource,gripPolicy:miss?'figure intentionally kept closed':waterStory?'water-story':figureSequence.length?(autoFlow?'native figure with Flow recovery':'manual native OPEN'):'normal open assisted reception',rendering:'deterministic actual game simulation; not hardware FPS',inputs,errors,frames},null,2));
 await context.close();await browser.close();await server.close();
}
