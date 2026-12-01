// Shared native-input harness for the 29 November routine loop. It never uses
// an internal launch planner, a safe-open flag or a catch-ready flag to press.
// Skilled departures deliberately read the visible launch gauge; raw releases
// remain separate so early/late mistakes are never silently corrected by QA.
// Browser creation is explicit: importing this module cannot occupy the GPU.
import assert from 'node:assert/strict';
import {observeImageBitmapDecodes} from './bitmap_decode_probe.mjs';
import {installRoutineInputClock} from './routine_input_clock.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
import {menuPrefetchPlan} from '../game3d/src/menu-prefetch.js';
import {readColdMenuProof,verifyWelcomeStartup,verifyPreparedWelcome,hasVisibleWelcomePreload} from './menu_prefetch_contract.mjs';
import {expectedCharacterTextureCount,verifyRuntimeCharacterAssets,verifyCharacterTextureRequests} from './character_asset_contract.mjs';

// This registry is the agreed product contract, independent of app definitions.
// Each runner also reads the selected run's snapshot, so loops follow its real
// transfer count while still rejecting an accidentally shortened programme.
export const SHOWS=[{id:'marina',start:0,end:20,transfers:20},{id:'airshow',start:24,end:52,transfers:28},{id:'regatta',start:56,end:92,transfers:36}];
export const SHOW_PROGRESS_KEY='ts3d_show_progress_v3',SHOW_DAILY_KEY='ts3d_show_daily_v3';
export const TAP_HOLD=.02,CHARGED_HOLD=.28;
// QA input policy uses only the visible gauge cursor/windows, never trajectory.
// Explicit low/open-ring routes share this choice across acceptance runners.
// Ordinary and raw launches keep their existing default timing policy.
export function openRingGaugeAim(sample){
 const show=sample?.show;
 return show?.id==='marina'&&show.route?.ringLaunches?.includes(sample.active)?'early-green':'first';
}
export function matchesPublicLaunchGauge(timing,grade='perfect',gaugeAim='first'){
 if(!timing)return false;
 const matches=grade==='good'?timing.suitable:grade==='perfect'?timing.suitable&&timing.grade==='perfect':timing.grade===grade;
 if(!matches||gaugeAim==='first')return matches;
 if(gaugeAim!=='early-green')throw Error('Unknown public gauge aim');
 const center=(timing.good[0]+timing.perfect[0])/2;
 return timing.direction>0&&timing.cursor>=center-.01&&timing.cursor<=center+.01;
}


// The immutable, previously published 1869208 baseline predates the aggregate
// scene-ready flags. Missing flags must not silently pass on a new build.
const LEGACY_ASSET_BUNDLES=new Set(['ff83e632474fee8aac76a69d174a51186856d5964c9b94378fe3358f39832cea']);
const EAGER_MENU_BUNDLES=new Set([...LEGACY_ASSET_BUNDLES,'f96fbe81e756a6da3ee89d6a8a57a249f7a7dde204b332553500da5069c8b8f6']);
// Explicit historical comparisons may render a world on their initial menu.
// Unknown/new builds must satisfy the deferred-engine shell contract.
const SCENE_MENU_BASELINES=new Set([...EAGER_MENU_BUNDLES,'f1365afe6491743918525bd81ff6492cfb9c4e22934da8999b6c9b7fb76817e4']);
export const isSceneMenuBaseline=sha=>SCENE_MENU_BASELINES.has(sha);
export const isEngineResource=url=>/\/assets\/(?:main|(?:pixel-)?player|scene|three|environment|character-(?:marc|claire))(?:-[^/]+)?\.js$|\/textures\/(?:characters|coast|environments|geology)\/|\/models\/|\/sky\/|\/audio\/(?:foley|crowd)\/|\.hdr(?:$|\?)/.test(new URL(url,'http://local').pathname);
// Observe the real active pack and textures. This does not construct another
// world, infer beauty from counters, or equate cached bytes with GPU residency.
export function readActiveEnvironment(){
  const frame=__game.inspectFrame(),state=__game.environment?.(),root=frame.environment||frame.scene?.getObjectByName('activeEnvironmentWorld');
  const textureInfo=texture=>{const image=texture?.image;return{isTexture:!!texture?.isTexture,name:texture?.name||'',url:texture?.userData.sourceUrl||image?.currentSrc||image?.src||null,sourceSHA256:texture?.userData.sourceSHA256||null,linearRadiance:texture?.userData.linearRadiance===true,radianceResponse:texture?.userData.runtimeRadianceResponse||null,encoding:texture?.userData.encoding||null,rgbmRange:texture?.userData.rgbmRange||0,colorSpace:texture?.colorSpace,format:texture?.format,type:texture?.type,premultiplyAlpha:texture?.premultiplyAlpha,flipY:texture?.flipY,imageBitmap:typeof ImageBitmap!=='undefined'&&image instanceof ImageBitmap,bitmapDecode:window.__trapezeBitmapDecodes?.get(image)||null,generatedPMREM:texture?.userData.generatedPMREM===true,sourceDimensions:texture?.userData.sourceDimensions||null,renderTargetTexture:texture?.isRenderTargetTexture===true,mapping:texture?.mapping,width:image?.naturalWidth||image?.width||0,height:image?.naturalHeight||image?.height||0,dataTexture:!!texture?.isDataTexture,canvasTexture:texture?.isCanvasTexture===true,canvasElement:typeof HTMLCanvasElement!=='undefined'&&image instanceof HTMLCanvasElement,dataLength:image?.data?.length||0};};
  const geometry=new Set(),materials=new Set(),textures=new Set();let meshes=0,triangles=0;
  root?.traverse(object=>{if(!object.isMesh)return;meshes++;const g=object.geometry;geometry.add(g);triangles+=(g.index?.count||g.attributes.position.count)/3*(object.isInstancedMesh?object.count:1);for(const material of(Array.isArray(object.material)?object.material:[object.material])){materials.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);for(const value of Object.values(material.uniforms||{}))if(value?.value?.isTexture)textures.add(value.value);}});
  const dome=frame.scene?.getObjectByName('showEnvironmentAtmosphere'),sky=dome?.material.uniforms?.uPanorama?.value;
  const waterSkyReferences=[];root?.traverse(object=>{const u=object.material?.uniforms;if(u?.uSkyMap)waterSkyReferences.push({sameAsDome:u.uSkyMap.value===sky,hasSkyMap:u.uHasSkyMap?.value,rgbmRange:u.uSkyRGBMRange?.value,radianceResponse:u.uSkyRadianceResponse?.value?.toArray()||null,texture:textureInfo(u.uSkyMap.value)});});
  return{state,programme:__game.showProgramme().snapshot,root:root?{uuid:root.uuid,name:root.name,attached:root.parent===frame.scene,children:root.children.length,childUUID:root.children[0]?.uuid,childName:root.children[0]?.name,environmentId:root.children[0]?.userData.environmentId}:null,
    actual:{meshes,triangles,geometries:geometry.size,materials:materials.size,surfaceMaterials:[...materials].filter(m=>m.isMeshStandardMaterial).map(m=>{const palmTimeValue=Number.isFinite(m.userData.palmTime?.value)?m.userData.palmTime.value:null,palmProgramCacheKey=palmTimeValue!==null?m.customProgramCacheKey?.():null;return{type:m.type,profile:m.userData.environmentSurfaceProfile||null,vertexColors:m.vertexColors===true,palmFrond:palmTimeValue!==null&&palmProgramCacheKey==='coast-palm-frond-v2',palmTimeValue,palmProgramCacheKey,map:m.map?textureInfo(m.map):null,normalMap:!!m.normalMap,roughnessMap:!!m.roughnessMap,aoMap:!!m.aoMap,bumpMap:!!m.bumpMap};}),textures:[...textures].map(textureInfo)},sky:textureInfo(sky),bitmapDecodeSupported:typeof window.createImageBitmap==='function',skyDecodeRange:dome?.material.uniforms.uPanoramaRGBMRange?.value,skyRadianceResponse:dome?.material.uniforms.uSkyRadianceResponse?.value?.toArray()||null,waterSkyReferences,lighting:textureInfo(frame.scene?.environment),sceneId:frame.scene?.userData.environmentId,gameAssets:document.documentElement.dataset.gameAssets};
}
export function verifyActiveEnvironment(proof,{atmospheres,precache,baseURL}={}){
  const id=proof.programme.environment==='boardwalk'?'airshow':proof.programme.environment,world=proof.state?.world,stage=proof.state?.stage;
  assert(['marina','airshow','regatta'].includes(id),'show selected no authored environment');
  assert.equal(proof.state?.id,id);assert.equal(proof.sceneId,id);assert.equal(proof.gameAssets,'ready');assert.equal(proof.state.assets,'ready');
  assert.equal(stage?.id,id);assert.equal(stage.status,'ready');assert.equal(stage.residentCount,1,'stage retained multiple decoded environment packs');
  assert.equal(world?.activeId,id);assert.equal(world.activePacks,1);assert.equal(world.building,false);assert.equal(world.pack?.environmentId,id);assert.equal(world.pack.disposed,false);
  assert(proof.root?.attached&&proof.root.children===1,'real scene must contain exactly one mounted world pack');assert.equal(proof.root.environmentId,id);
  assert(proof.actual.meshes>0&&proof.actual.triangles>0,'metadata describes a pack without real render geometry');
  assert.equal(world.pack.assets.loaded,world.pack.assets.expected);assert.deepEqual(world.pack.assets.failed,[]);
  const expected=atmospheres?.environments?.[id];assert(expected,'active environment lacks shipped atmosphere provenance');
  const absolute=route=>new URL(route,baseURL).href,offlinePack=precache?.packs?.['environment:'+id];
  for(const[kind,field]of [['sky','skyUrl'],['lighting','lightingUrl']]){
    const route=offlinePack?.requirements[kind]||stage[field],asset=Object.values(expected.files).find(row=>absolute(row.url)===absolute(route));assert(asset,`${id} ${kind} is not a provenance-identified atmosphere`);
    const url=absolute(route);assert.equal(absolute(stage[field]),url,'stage selected a different atmosphere than its exact offline pack');
    assert(precache?.assets.includes(route),`offline inventory omitted ${id} ${kind}`);
    assert(proof[kind].isTexture&&proof[kind].width>1&&proof[kind].height>1,`${id} ${kind} is not a real decoded texture`);
    if(kind==='sky'){
      assert.equal(absolute(proof.sky.url),url,'visible dome uses another panorama');
      assert.deepEqual([proof.sky.width,proof.sky.height],asset.dimensions,'decoded panorama dimensions differ from the actual atmosphere manifest');
      if(route.endsWith('.hdr')){assert(proof.sky.dataTexture&&proof.sky.linearRadiance,'HDR sky was clipped to a placeholder/LDR image');assert.equal(proof.sky.dataLength,asset.dimensions[0]*asset.dimensions[1]*4,'HDR RGBA pixel storage does not match the declared panorama');assert.equal(proof.sky.sourceSHA256,asset.sha256,'visible HDR bytes differ from the shipped provenance');}
      else{
        assert.equal(asset.encoding?.kind,'rgbm','a non-HDR sky must declare its real RGBM encoding');
        assert(Number.isFinite(asset.encoding.range)&&asset.encoding.range>0&&[16,32].includes(asset.encoding.range),'RGBM multiplier range must enable the actual bounded decoder');
        assert.equal(proof.sky.encoding,'rgbm');assert.equal(proof.sky.colorSpace,'','RGBM channel data was sRGB decoded');assert.equal(proof.sky.format,1023);assert.equal(proof.sky.type,1009);assert.equal(proof.sky.dataTexture,false,'RGBM image is not a float HDR DataTexture');assert.equal(proof.sky.dataLength,0);assert.equal(proof.sky.linearRadiance,false,'RGBM bytes must not masquerade as decoded float radiance');assert.equal(proof.sky.premultiplyAlpha,false);
        assert.equal(proof.sky.rgbmRange,asset.encoding.range);assert.equal(proof.skyDecodeRange,asset.encoding.range);assert.equal(proof.sky.sourceSHA256,asset.sha256);
        assert(proof.waterSkyReferences.every(row=>row.rgbmRange===asset.encoding.range),'water does not decode the same RGBM radiance');
        if(proof.bitmapDecodeSupported){
          assert.equal(proof.sky.imageBitmap,true);assert.equal(proof.sky.flipY,false);
          assert.deepEqual(proof.sky.bitmapDecode,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'},'real ImageBitmap decode used a destructive alpha/colour conversion');
        }
      }
    }else if(offlinePack?.requirements.sky!==offlinePack?.requirements.lighting){
      assert.equal(proof.lighting.url,url);assert.equal(proof.lighting.sourceSHA256,asset.sha256);assert.deepEqual(proof.lighting.sourceDimensions,asset.dimensions);
      assert.equal(proof.lighting.generatedPMREM,true);assert.equal(proof.lighting.renderTargetTexture,true);assert.equal(proof.lighting.mapping,306,'scene.environment is not the actual CubeUV PMREM target');
    }
  }
  assert(proof.waterSkyReferences.length>0&&proof.waterSkyReferences.every(row=>row.sameAsDome&&row.hasSkyMap===1),'water and visible sky do not share the actual selected panorama');
  if(stage.radianceResponse){
    const r=stage.radianceResponse;assert.equal(r.length,4);assert(r.every(x=>Number.isFinite(x)&&x>=.5&&x<=1.6),'Invalid declared environment response');
    for(const actual of[proof.skyRadianceResponse,proof.sky.radianceResponse,proof.lighting.radianceResponse,...proof.waterSkyReferences.map(row=>row.radianceResponse)])assert.deepEqual(actual,r,'Dome, water and pre-PMREM response must match the actual stage');
  }else{
    assert(!proof.skyRadianceResponse&&!proof.sky.radianceResponse&&!proof.lighting.radianceResponse&&proof.waterSkyReferences.every(row=>!row.radianceResponse),'Undeclared radiance response cannot use the historical no-response path');
  }
  const expectedSurfaces=[...world.pack.assets.urls].map(absolute).sort(),actualSurfaces=[...new Set(proof.actual.textures.filter(t=>t.url&&/\/textures\/(?:coast|geology)\//.test(new URL(t.url,baseURL).pathname)).map(t=>absolute(t.url)))].sort();
  assert.deepEqual(actualSurfaces,expectedSurfaces,'active geometry uses missing, stale or foreign surface maps');
  for(const url of expectedSurfaces){const texture=proof.actual.textures.find(t=>t.url&&absolute(t.url)===url);assert(texture.width>1&&texture.height>1,'active surface is a fallback pixel');assert(precache.assets.some(route=>absolute(route)===url),'active surface omitted from offline inventory');}
  if(precache.packsVersion===1){assert(offlinePack,'selected biome has no offline pack');assert.deepEqual([...offlinePack.requirements.surfaces].map(absolute).sort(),expectedSurfaces);}
  const surfaceProfile=world.pack.surfaceProfile;
  if(surfaceProfile){
    const idExpected='swift13-cartoon-albedo-v1';
    assert.equal(surfaceProfile.id,idExpected,'unknown environment material profile');
    assert.equal(offlinePack?.requirements.surfaceProfile,idExpected,'offline pack and actual cartoon surface profile differ');
    assert.equal(offlinePack.materialProfile,idExpected);assert.deepEqual(offlinePack.requirements.surfaceKinds,['albedo']);assert.equal(offlinePack.requirements.surfaceMaterialType,'MeshStandardMaterial');
    assert.equal(world.pack.assets.materialProfile,idExpected);
    assert.equal(surfaceProfile.materialType,'MeshStandardMaterial');assert.deepEqual(surfaceProfile.activeTextureKinds,['albedo']);
    for(const key of ['normalMaps','roughnessMaps','aoMaps','proceduralReliefMaps'])assert.equal(surfaceProfile[key],false);
    assert.equal(surfaceProfile.vertexColors,true);
    assert.equal(expectedSurfaces.length,id==='marina'?3:1,'cartoon world did not reduce its actual selected surface set');
    assert(expectedSurfaces.every(url=>/-albedo(?:-[a-f0-9]+)?\.webp$/.test(new URL(url).pathname)),'cartoon material consumes an inactive normal/packed map');
    const actualMaterials=proof.actual.surfaceMaterials;assert(Array.isArray(actualMaterials)&&actualMaterials.length>0,'actual Standard material slots were not observed');
    for(const m of actualMaterials){assert.equal(m.type,'MeshStandardMaterial');for(const slot of ['normalMap','roughnessMap','aoMap','bumpMap'])assert.equal(m[slot],false,'cartoon world retained a relief/packed texture');}
    const tagged=actualMaterials.filter(m=>m.profile===idExpected);assert(tagged.length>0,'no actual Standard material consumes the declared profile');
    for(const m of actualMaterials){
      if(m.profile!==null||m.map?.url)assert.equal(m.profile,idExpected,'a downloaded Standard surface does not consume the declared profile');
      if(m.profile===null&&m.map){
        const generatedData=m.map.dataTexture===true&&m.map.dataLength>0;
        const actualPalmCanvas=m.palmFrond===true&&Number.isFinite(m.palmTimeValue)&&m.palmProgramCacheKey==='coast-palm-frond-v2'&&m.map.canvasTexture===true&&m.map.canvasElement===true&&m.map.dataTexture===false&&m.map.width===512&&m.map.height===1024&&!m.map.url;
        assert(generatedData||actualPalmCanvas,'unprofiled albedo is neither actual generated data nor the existing native palm canvas shader');
      }
    }
    assert(tagged.some(m=>m.vertexColors),'cartoon surface colour attributes are not consumed by any actual material');
    for(const m of tagged)if(m.map?.url)assert(expectedSurfaces.includes(absolute(m.map.url)),'profile-tagged material uses a foreign albedo');
  }else{
    // Historical PBR records keep their original complete 9/3-map contract.
    assert.equal(expectedSurfaces.length,id==='marina'?9:3,'reduced map set requires an explicit current material profile');
  }
  return proof;
}
// This observes the real lightweight UI bridge/DOM, never an emulated __game.
export function readMenuState(){
  const shell=window.__menuShell?.snapshot?.();
  return{kind:'menu-shell',mode:document.getElementById('menu')?.classList.contains('hidden')?'hidden':'menu',enginePresent:!!window.__game,
    shell:shell||null,phase:document.documentElement.dataset.sceneBoot,menuShell:document.documentElement.dataset.menuShell,
    warmup:window.__menuWarmup?.snapshot?.()??null,
    character:document.querySelector('.pick[aria-pressed="true"]')?.dataset.char,
    showId:document.querySelector('#showChoices [aria-pressed="true"]')?.dataset.show,
    autoOpenPreference:document.getElementById('autoOpenBtn')?.getAttribute('aria-pressed')==='true',
    ratings:[...document.querySelectorAll('#showChoices .show-rating')].map(e=>e.textContent),
    dailyLabel:document.getElementById('dailyBtn')?.getAttribute('aria-label')};
}
export async function waitForMenuShell(page,{timeout=60000}={}){
  await page.waitForFunction(()=>document.documentElement.dataset.menuShell==='ready'&&!!window.__menuShell&&document.fonts.status==='loaded'&&document.documentElement.dataset.portraits==='ready'&&!document.getElementById('playBtn')?.disabled,null,{timeout,polling:20});
  const menu=await page.evaluate(readMenuState);assert.equal(menu.mode,'menu');verifyMenuPortraits(await page.evaluate(readMenuPortraits));return menu;
}
// Tests use the same real background preparation as a player who waits on the
// welcome. Controlled-RAF suites must explicitly let its yielding work advance.
// No click, start request, actor setter or gameplay step is manufactured here.
export async function waitForPreparedWelcome(page,{tick='__routineTick',timeout=120000,fresh=true}={}){
 const deadline=Date.now()+timeout;let proof;
 do{
  await page.evaluate(tick=>{if(window.__game)window.__game.setRender(false);if(tick){const run=typeof window[tick]==='function'?window[tick]:tick.includes('(')?Function(tick):null;if(run){run();run();}}},tick);
  proof=await page.evaluate(readColdMenuProof);
  if(!hasVisibleWelcomePreload(proof))return null;
  assert(!proof.menu?.error&&!proof.menu?.warmup?.error&&!proof.warmup?.error,`automatic welcome preparation failed: ${JSON.stringify({menu:proof.menu,warmup:proof.warmup,boot:proof.runtime?.boot})}`);
  if(proof.warmup.phase==='ready'&&proof.menu?.warmup?.phase==='ready'){verifyPreparedWelcome(proof,{ready:true,fresh});return proof;}
  await page.waitForTimeout(20);
 }while(Date.now()<deadline);
 assert.fail(`automatic welcome preparation did not finish: ${JSON.stringify({warmup:proof?.warmup,boot:proof?.runtime?.boot})}`);
}
export async function verifyNativeMenuIdle(page,{ready=true,fresh=true}={}){
 const proof=await page.evaluate(readColdMenuProof);
 if(hasVisibleWelcomePreload(proof))return verifyPreparedWelcome(proof,{ready,fresh});
 assert.equal(proof.enginePresent,false,'legacy cold menu evaluated the engine before PLAY');
 return{contract:'legacy-byte-only-welcome',enginePresent:false};
}
// Static-photo identity is separate from runtime material readiness. None of
// these observations creates a rig, loads an atlas or opens a WebGL context.
export function readMenuPortraits(){
  return [...document.querySelectorAll('img[data-portrait]')].map(image=>({
    ...image.dataset,tag:image.tagName,src:image.getAttribute('src'),srcset:image.getAttribute('srcset'),currentSrc:image.currentSrc,
    complete:image.complete,width:image.naturalWidth,height:image.naturalHeight,loading:image.loading,decoding:image.decoding,
  }));
}
export function verifyMenuPortraits(portraits){
  assert.equal(portraits.length,2,'both static character cards must exist');
  assert.deepEqual(portraits.map(p=>p.portrait).sort(),['claire','marc']);
  for(const p of portraits){
    assert.equal(p.tag,'IMG','first-paint portraits must be HTML images');assert(['original-character-illustration','native-game-model-still'].includes(p.source),'unsupported static portrait source');
    assert.equal(p.character,p.portrait);assert.equal(p.portraitState,'ready');
    // w-descriptor srcset density-corrects naturalWidth to the slot size; it
    // is not the encoded bitmap width. The documented variant SHA/bytes are
    // checked separately, while positive intrinsic dimensions prove decoding.
    assert(p.complete&&p.width>0&&p.height>0&&Number(p.imageWidth)>=320,`static ${p.character} portrait is not decoded`);
    if(p.source==='native-game-model-still'){assert(/^[a-f0-9]{64}$/.test(p.renderHash||''),'native still lacks its render recipe SHA');assert(/^[a-f0-9]{64}$/.test(p.portraitModelIdentityHash||''));assert.equal(p.portraitModelIdentityHash,p.modelIdentityHash,'menu still is stale for the current playable model');assert(!p.artHash,'native still cannot reuse an illustration art hash');}
    else assert(/^[a-f0-9]{64}$/.test(p.artHash||''),'illustration lacks its artwork provenance SHA');
    assert(p.src&&p.srcset&&p.loading!=='lazy','visible portrait must be discoverable, responsive and eager');
    assert(!('textureCount'in p)&&!('rendered'in p),'static illustrations must not claim runtime GPU provenance');
  }return portraits;
}
export function readRuntimeCharacter(){
  const frame=__game.inspectFrame(),hero=frame.hero;if(!hero)return null;
  const byteSummary=array=>{if(!array)return null;let value=2166136261;for(const byte of array)value=Math.imul(value^byte,16777619)>>>0;return{algorithm:'fnv1a32',value:value.toString(16).padStart(8,'0'),bytes:array.byteLength};};
  const sources={face:'',surface:'',hair:'',garments:{}},dimensions={},paths=new Set(),materials=[],pixelMeshes=[];let authoredHairGeometry=null;
  const attributeWitness=attribute=>attribute?{name:attribute.name||'',arrayType:attribute.array?.constructor?.name||null,itemSize:attribute.itemSize,normalized:attribute.normalized===true,count:attribute.count,byteLength:attribute.array?.byteLength??null,values:attribute.array?Array.from(attribute.array):null}:null;
  const mapPath=map=>{const image=map?.image,url=map?.userData?.sourceUrl||image?.currentSrc||image?.src;if(!url)return'';const u=new URL(url,document.baseURI),source=u.pathname+u.search;dimensions[source]=[image.naturalWidth||image.width,image.naturalHeight||image.height];return source;};
  hero.traverse(object=>{if(!object.isMesh)return;
    if(object.geometry?.userData?.pixelCharacter?.profile==='pixel14-voxel-v1'){
      const geometry=object.geometry,skeleton=object.skeleton;
      pixelMeshes.push({uuid:object.uuid,type:object.type,isSkinnedMesh:object.isSkinnedMesh===true,geometryUUID:geometry.uuid,source:structuredClone(geometry.userData.pixelCharacter),...Object.fromEntries(['position','normal','color','skinIndex','skinWeight'].map(name=>[name,attributeWitness(geometry.attributes[name])])),index:attributeWitness(geometry.index),skeleton:{boneNames:skeleton?.bones.map(bone=>bone.name)||[],boneInverses:skeleton?.boneInverses.map(matrix=>matrix.toArray())||[]},draw:globalThis.__routinePixelDrawWitness?.get(object)||null});
    }
    for(const material of Array.isArray(object.material)?object.material:[object.material]){
    if(material.userData?.surfaceKind==='face'){sources.face=mapPath(material.map);sources.surface=mapPath(material.normalMap);}
    else if(material.userData?.surfaceKind==='native-hair'){
      sources.hair=mapPath(material.map);const geometry=object.geometry;
      if(geometry?.userData.authoredHead?.part==='hair'){
        const positions=geometry.morphAttributes.position||[],normals=geometry.morphAttributes.normal||[],wind=positions.findIndex(attribute=>attribute.name==='Wind');
        authoredHairGeometry={source:structuredClone(geometry.userData.authoredHead),position:attributeWitness(geometry.attributes.position),normal:attributeWitness(geometry.attributes.normal),uv:attributeWitness(geometry.attributes.uv),index:attributeWitness(geometry.index),morphTargetsRelative:geometry.morphTargetsRelative,morphNames:positions.map(attribute=>attribute.name),wind:{position:attributeWitness(positions[wind]),normal:attributeWitness(normals[wind])}};
      }
    }
    else if(material.userData?.surfaceKind==='native-garment')sources.garments[material.userData.garment]=mapPath(material.map);
    const files=[];for(const[slot,value]of Object.entries(material))if(value?.isTexture){const path=mapPath(value);if(path){paths.add(path);files.push({slot,path});}}
    const roughness=object.geometry?.attributes.skinRoughness,gradient=material.gradientMap,gradientImage=gradient?.image;
    const program=frame.renderer?.properties?.get(material)?.currentProgram?.program,gl=frame.renderer?.getContext?.();
    const gradientWitness=gradient?{uuid:gradient.uuid,isDataTexture:gradient.isDataTexture===true,width:gradientImage?.width,height:gradientImage?.height,arrayType:gradientImage?.data?.constructor?.name||null,byteLength:gradientImage?.data?.byteLength??null,bytes:gradientImage?.data?Array.from(gradientImage.data):null,minFilter:gradient.minFilter,magFilter:gradient.magFilter,wrapS:gradient.wrapS,wrapT:gradient.wrapT,format:gradient.format,type:gradient.type,colorSpace:gradient.colorSpace,generateMipmaps:gradient.generateMipmaps,sourceURL:gradient.userData?.sourceUrl||gradientImage?.currentSrc||gradientImage?.src||null,policy:gradient.userData?.policy||null}:null;
    materials.push({uuid:material.uuid,isMeshLambertMaterial:material.isMeshLambertMaterial===true,textureSlots:Object.entries(material).filter(([,value])=>value?.isTexture).map(([slot])=>slot).sort(),surfaceKind:material.userData?.surfaceKind||null,garment:material.userData?.garment||null,festivalWardrobeStyle:material.userData?.festivalWardrobeStyle||null,type:material.type,isMeshToonMaterial:material.isMeshToonMaterial===true,isMeshStandardMaterial:material.isMeshStandardMaterial===true,isMeshPhongMaterial:material.isMeshPhongMaterial===true,isMeshBasicMaterial:material.isMeshBasicMaterial===true,isMeshPhysicalMaterial:material.isMeshPhysicalMaterial===true,vertexColors:material.vertexColors===true,normalMap:!!material.normalMap,roughnessMap:!!material.roughnessMap,bumpMap:!!material.bumpMap,roughness:material.roughness??null,gradientMap:gradientWitness,shadingPolicy:material.userData?.shadingPolicy||null,environmentIBL:material.isMeshLambertMaterial===true?!!material.envMap:material.userData?.environmentIBL??null,toonCompiled:material.userData?.toonCompiled||null,regionalRoughness:material.userData?.regionalRoughness||null,emissive:material.emissive?.toArray?.()||null,toneMapped:material.toneMapped===true,gpuSkinRoughnessLocation:gl&&program?gl.getAttribLocation(program,'skinRoughness'):null,skinSurfaceResponse:material.userData?.skinSurfaceResponse||null,skinSurfaceCompiled:material.userData?.skinSurfaceCompiled||null,skinRoughnessAttribute:roughness?{arrayType:roughness.array?.constructor?.name,itemSize:roughness.itemSize,normalized:roughness.normalized,count:roughness.count,byteLength:roughness.array?.byteLength}:null,files});
  }});
  const faceGeometry=hero.userData.face?.geometry,color=faceGeometry?.attributes.color,position=faceGeometry?.attributes.position;
  let facePigmentation=null,skinSurfaceResponse=null;
  if(faceGeometry){
    const authoredSource=faceGeometry.userData.authoredHead;
    const geometrySource=authoredSource?{kind:authoredSource.kind,geometryMode:authoredSource.geometryMode,sourceSHA256:authoredSource.sourceSHA256||null,sourceStatus:authoredSource.sourceStatus||null}:null;
    const protectedVertexIds=[];let changedVertices=0;
    for(let i=0;i<(position?.count||0);i++){
      if(position.getY(i)<=-.135||position.getZ(i)<=.065)protectedVertexIds.push(i);
      if(color?.array&&(color.array[i*3]!==255||color.array[i*3+1]!==255||color.array[i*3+2]!==255))changedVertices++;
    }
    const festivalStyle=faceGeometry.userData.festivalFaceStyle?{...faceGeometry.userData.festivalFaceStyle,baseColorBytes:faceGeometry.userData.festivalBaseColorRGB8?Array.from(faceGeometry.userData.festivalBaseColorRGB8):null,baseRoughnessBytes:faceGeometry.userData.festivalBaseRoughnessR8?Array.from(faceGeometry.userData.festivalBaseRoughnessR8):null}:null;
    facePigmentation={...faceGeometry.userData.facePigmentation,arrayType:color?.array?.constructor?.name||null,itemSize:color?.itemSize??null,attributeNormalized:color?.normalized===true,attributeCount:color?.count??null,attributeByteLength:color?.array?.byteLength??null,positionCount:position?.count??null,geometrySource,sculptSourceSHA256:faceGeometry.userData.sculpt?.sourceSHA256||null,colorBytes:color?.array?Array.from(color.array):null,protectedVertexIds,changedVertices,...(festivalStyle?{festivalStyle}:{})};
    const roughness=faceGeometry.attributes.skinRoughness;
    skinSurfaceResponse={...faceGeometry.userData.skinSurfaceResponse,arrayType:roughness?.array?.constructor?.name||null,itemSize:roughness?.itemSize??null,attributeNormalized:roughness?.normalized===true,attributeCount:roughness?.count??null,attributeByteLength:roughness?.array?.byteLength??null,positionCount:position?.count??null,geometrySource,sculptSourceSHA256:faceGeometry.userData.sculpt?.sourceSHA256||null,roughnessBytes:roughness?.array?Array.from(roughness.array):null,protectedVertexIds:[...protectedVertexIds],changedVertices:roughness?.array?Array.from(roughness.array).filter(value=>value!==179).length:0};
  }
  const styledGarments=(hero.userData.wardrobe?.parts||[]).filter(mesh=>mesh.geometry?.userData.festivalWardrobeStyle).map(mesh=>{
    const geometry=mesh.geometry,attribute=geometry.attributes.color;
    return{...geometry.userData.festivalWardrobeStyle,geometrySource:{...geometry.userData.authoredHuman},materialType:mesh.material.type,materialVertexColors:mesh.material.vertexColors===true,arrayType:attribute?.array?.constructor?.name||null,itemSize:attribute?.itemSize??null,normalized:attribute?.normalized===true,attributeCount:attribute?.count??null,attributeByteLength:attribute?.array?.byteLength??null,positionCount:geometry.attributes.position?.count??null,colorBytes:attribute?.array?Array.from(attribute.array):null,colorSummary:byteSummary(attribute?.array)};
  });
  const wardrobePigmentation=hero.userData.wardrobe?.festivalStyle?{...hero.userData.wardrobe.festivalStyle,parts:styledGarments}:null;
  const requestedCharacterURLs=performance.getEntriesByType('resource').map(row=>row.name).filter(url=>/\/textures\/characters\/[^/]+\.(?:webp|png|jpe?g|avif|ktx2?)$/i.test(new URL(url,document.baseURI).pathname));
  return{character:hero.userData.char,identityHash:hero.userData.identityHash||null,modelIdentityHash:document.querySelector(`img[data-portrait="${hero.userData.char}"]`)?.dataset.modelIdentityHash||null,sources,dimensions,paths:[...paths],materials,facePigmentation,skinSurfaceResponse,...(hero.userData.pixelCharacter?{pixelCharacter:{...structuredClone(hero.userData.pixelCharacter),meshes:pixelMeshes}}:{}),...(authoredHairGeometry?{authoredHairGeometry}:{}),...(wardrobePigmentation?{wardrobePigmentation}:{}),requestedCharacterURLs,boot:__game.boot?.(),characterTextures:document.documentElement.dataset.characterTextures,textureCount:Number(document.documentElement.dataset.characterTextureCount)};
}
export function verifyRuntimeCharacter(runtime,character,{assetVerifier=verifyRuntimeCharacterAssets}={}){
  assert(runtime,`${character}: Play has no real actor`);assert.equal(runtime.character,character,'prepared actor does not match the selected card');
  assert(/^[a-f0-9]{64}$/.test(runtime.identityHash||''),'playable geometry/material inputs have no current identity hash');assert.equal(runtime.identityHash,runtime.modelIdentityHash,'compiled model identity and actual playable character describe different model/material inputs');
  assetVerifier(runtime,character);
  return runtime;
}
// Observation-only native draw. Chained hooks are restored even on failure;
// no pose, game state, source geometry or render quality is changed. Sampling
// the sampler binding after some unrelated world draw would be misleading.
export async function observeRuntimePixelCharacter(page){
 await page.evaluate(()=>{
  const frame=__game.inspectFrame(),hooks=[];
  globalThis.__routinePixelDrawWitness??=new WeakMap();
  frame.hero.traverse(mesh=>{
   if(!mesh.isSkinnedMesh||mesh.geometry?.userData.pixelCharacter?.profile!=='pixel14-voxel-v1')return;
   const previous=mesh.onAfterRender;hooks.push([mesh,previous]);
   mesh.onAfterRender=function(renderer,scene,camera,geometry,material){
    previous?.apply(this,arguments);
    const gl=renderer.getContext(),program=renderer.properties.get(material)?.currentProgram?.program,texture=mesh.skeleton.boneTexture;
    const location=program?gl.getUniformLocation(program,'boneTexture'):null,unit=location===null?null:gl.getUniform(program,location),active=gl.getParameter(gl.ACTIVE_TEXTURE);
    let actualBinding=false;
    if(Number.isInteger(unit)&&texture){gl.activeTexture(gl.TEXTURE0+unit);actualBinding=gl.getParameter(gl.TEXTURE_BINDING_2D)===renderer.properties.get(texture)?.__webglTexture;gl.activeTexture(active);}
    const previousProof=globalThis.__routinePixelDrawWitness.get(mesh),image=texture?.image;
    globalThis.__routinePixelDrawWitness.set(mesh,{calls:(previousProof?.calls||0)+1,meshUUID:mesh.uuid,geometryUUID:geometry.uuid,materialUUID:material.uuid,materialType:material.type,linked:!!program&&gl.getProgramParameter(program,gl.LINK_STATUS)===true,attributes:program?Object.fromEntries(['position','normal','color','skinIndex','skinWeight'].map(name=>[name,gl.getAttribLocation(program,name)])):null,boneWorldMatrices:mesh.skeleton.bones.map(bone=>bone.matrixWorld.toArray()),boneTexture:texture?{isDataTexture:texture.isDataTexture===true,type:texture.type,width:image?.width,height:image?.height,arrayType:image?.data?.constructor?.name,sameArray:image?.data===mesh.skeleton.boneMatrices,sourceURL:texture.userData.sourceUrl||image?.src||image?.currentSrc||null,actualBinding,values:image?.data?Array.from(image.data):null}:null});
   };
  });
  if(!hooks.length)throw Error('No actual Pixel14 skinned mesh exists for native observation');
  try{frame.render({opticalReason:'pixel14-native-source'});}finally{for(const[mesh,previous]of hooks)mesh.onAfterRender=previous;}
 });
 return page.evaluate(readRuntimeCharacter);
}
export async function waitForNativePlay(page,{tick='__routineTick()',character,timeout=60000,disableRender=false}={}){
  // Awaiting whenReady directly would deadlock an async builder that yields to
  // the controlled rAF. Observe its promise while pumping the actual callbacks.
  await page.evaluate(()=>{window.__qaPlayReady={observed:false,done:false,error:null};});
  const deadline=Date.now()+timeout;let state;
  do{
    state=await page.evaluate(disableRender=>{
      const game=window.__game,ready=window.__qaPlayReady;
      if(game&&!ready.observed){ready.observed=true;Promise.resolve(game.whenReady?.()).then(()=>{ready.done=true;},e=>{ready.error=e?.stack||String(e);});}
      if(game&&disableRender)game.setRender(false);
      return{mode:game?.state().mode,ready,boot:game?.boot?.(),shellError:window.__menuShell?.snapshot?.().error};
    },disableRender);
    assert(!state.shellError,`engine import failed: ${JSON.stringify(state.shellError)}`);
    assert(!state.ready.error&&!state.boot?.error,`pending Play failed: ${state.ready.error||state.boot?.error}`);
    if(state.mode==='playing'&&state.ready.done){
      let runtime=await page.evaluate(readRuntimeCharacter);if(runtime?.pixelCharacter?.profile==='pixel14-voxel-v1')runtime=await observeRuntimePixelCharacter(page);const chosen=character||runtime?.character;
      if(state.boot){assert.equal(state.boot.phase,'ready');assert.equal(state.boot.preparedCharacter,chosen);assert.equal(state.boot.characterAssets?.expected,expectedCharacterTextureCount(chosen));assert.equal(state.boot.characterAssets.loaded,expectedCharacterTextureCount(chosen));assert.deepEqual(state.boot.characterAssets.failed,[]);}
      return{...state,runtime:verifyRuntimeCharacter(runtime,chosen)};
    }
    if(tick)await page.evaluate(code=>{Function(code)();},tick);
    await page.waitForTimeout(20);
  }while(Date.now()<deadline);
  assert.fail(`chosen actor did not become playable: ${JSON.stringify(state)}`);
}
export async function savePortraitEvidence(page,out){
  const images=await page.evaluate(readMenuPortraits);
  if(!images.length&&await page.evaluate(()=>window.__qaEagerPortraitBaseline===true)){
    const old=await page.evaluate(()=>[...document.querySelectorAll('canvas[data-portrait]')].map(canvas=>({character:canvas.dataset.portrait,url:canvas.toDataURL('image/png'),legacyRuntimePortrait:true})));
    assert.equal(old.length,2);for(const p of old)await writeFile(path.join(out,`portrait-${p.character}.png`),Buffer.from(p.url.split(',')[1],'base64'));
    return old.map(({url,...meta})=>meta);
  }
  const portraits=verifyMenuPortraits(images);
  for(const p of portraits)await page.locator(`img[data-portrait="${p.character}"]`).screenshot({path:path.join(out,`portrait-${p.character}.png`)});
  return portraits;
}
export function verifyRenderPipeline(pipeline,{quality=null}={}){
  assert(pipeline,'real renderer must expose its post-processing configuration');
  assert.deepEqual(pipeline.passOrder,['RenderPass','UnrealBloomPass','CoastalGrade','OutputPass','FXAA']);
  assert.equal(pipeline.targets.length,13);
  assert(pipeline.targets.slice(0,2).every(target=>target.depthBuffer),'scene ping-pong targets lost their depth buffers');
  assert(pipeline.targets.slice(2).every(target=>!target.depthBuffer&&!target.stencilBuffer),'full-screen bloom retained unnecessary depth/stencil');
  assert(pipeline.targets.every(target=>target.width>0&&target.height>0&&Number.isFinite(target.estimatedColorTextureBytes)));
  assert.equal(pipeline.estimatedColorTextureBytes,pipeline.targets.reduce((sum,target)=>sum+target.estimatedColorTextureBytes,0));
  if(pipeline.active){assert(pipeline.enabledPasses.includes('OutputPass'),'the active pipeline bypassed its output conversion');if(pipeline.enabledPasses.includes('FXAA'))assert(pipeline.enabledPasses.indexOf('OutputPass')<pipeline.enabledPasses.indexOf('FXAA'),'FXAA ran before display-space conversion');}
  if(quality){
    assert(['low','balanced','high'].includes(quality.preset),'renderer did not expose its actual quality preset');
    assert.equal(quality.bloom,quality.preset==='high','bloom did not follow the selected quality preset');
    if(pipeline.active)assert.equal(pipeline.enabledPasses.includes('UnrealBloomPass'),quality.bloom,'actual bloom pass differs from the reported preset');
    assert.equal(pipeline.estimatedActiveColorTextureBytes,pipeline.targets.filter(target=>target.active).reduce((sum,target)=>sum+target.estimatedColorTextureBytes,0));
    assert(pipeline.targets.filter(target=>target.role==='bloom').every(target=>target.active===(pipeline.active&&quality.bloom)),'inactive quality retained active bloom targets');
  }
  return pipeline;
}
export function verifyShowProgramme(snapshot){
  const expected=SHOWS.find(show=>show.id===snapshot.id);assert(expected,'unknown authored show');
  assert.equal(snapshot.startIndex,expected.start,`${snapshot.id}: wrong first bar`);
  assert.equal(snapshot.endIndex,expected.end,`${snapshot.id}: wrong final bar`);
  assert.equal(snapshot.transfers,expected.transfers,`${snapshot.id}: programme length changed`);
  assert.equal(snapshot.endIndex-snapshot.startIndex,snapshot.transfers,'show endpoints disagree with transfer count');
  assert.equal(snapshot.progress.total,snapshot.transfers,'HUD progress has the wrong length');return snapshot;
}
export const FIGURES={tuck:{selector:'#flipBtn',key:'Digit1',nominal:{pitch:-10.8}},layout:{selector:'#layoutBtn',key:'Digit2',nominal:{pitch:8.6}},twist:{selector:'#twistBtn',key:'Digit3',nominal:{twist:13.5}},pike:{selector:'#pikeBtn',key:'Digit4',nominal:{pitch:-8.8}},star:{selector:'#starBtn',key:'Digit5',nominal:{twist:5.8}},corkscrew:{selector:'#corkscrewBtn',key:'Digit6',nominal:{pitch:-8.6,twist:8.8}}};
// Deliberately below a new show score: a regression that still writes legacy
// personal-bests must be observable, not hidden by an unbeatable sentinel.
export const LEGACY_RECORDS={ts3d_high:'17',ts3d_combo:'1',ts3d_medals:'[0,0,0,0]',
  ts3d_show_progress_v1:JSON.stringify({version:1,shows:Object.fromEntries(['marina','airshow','regatta'].map((id,index)=>[id,{variants:[{stars:3,score:321+index,goals:[true,true,true]},{stars:1,score:123+index,goals:[true,false,false]},{stars:0,score:0,goals:[false,false,false]}]}]))}),
  ts3d_show_progress_v2:JSON.stringify({version:2,shows:Object.fromEntries(['marina','airshow','regatta'].map((id,index)=>[id,{variants:[{stars:2,score:654+index,goals:[true,true,false]},{stars:1,score:234+index,goals:[true,false,false]},{stars:0,score:0,goals:[false,false,false]}]}]))})};
// Stop on the last displayed frame BEFORE the promised450ms safety boundary.
// A ceil-to-frame advance targeting exactly.45 could otherwise press at.433s.
export const SAFE_OPEN_REMAINING=.45+1/60+.0001;
export const FLOW_OPEN_REMAINING=.55;
export const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export const compactTrace=samples=>samples.map(s=>({frame:s.frame,state:s.state,active:s.active,age:s.age,duration:s.duration,position:s.position,ballistic:s.ballistic,
  bodyQuaternion:s.bodyQuaternion,bodyLocalQuaternion:s.bodyLocalQuaternion,joints:s.joints,jointAngles:s.jointAngles,motionPhase:s.motionPhase,
  figure:s.routine.figure.type,opening:s.routine.figure.opening,autoOpen:s.routine.autoOpen,autoOpenTriggered:s.routine.autoOpenTriggered,pending:s.routine.pending.score,banked:s.routine.banked,handError:s.handError,comError:s.comError}));
export function qMultiply(a,b){return[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];}
export function measuredTurns(samples){
  const signed=[0,0,0];let travel=0;
  for(let i=1;i<samples.length;i++){
    const a=samples[i-1].bodyQuaternion,b=samples[i].bodyQuaternion;if(!a||!b)continue;
    let q=qMultiply([-a[0],-a[1],-a[2],a[3]],b);const norm=Math.hypot(...q);q=q.map(v=>v/norm);if(q[3]<0)q=q.map(v=>-v);
    const half=Math.acos(Math.max(-1,Math.min(1,q[3]))),s=Math.sin(half);if(s<1e-8)continue;
    const angle=2*half;travel+=angle;for(let k=0;k<3;k++)signed[k]+=angle*q[k]/s;
  }return{signed,travel};
}
// The actual body node is Rx(pitch) * Ry(twist). Its local up vector is
// independent of twist, and its matrix's first row is independent of pitch.
// Read both continuous axes from the mesh quaternion, including a corkscrew;
// summing a compound rotation's local angular vector would cancel its pitch.
export function measuredBodyAxes(samples){
  const angles=q=>{
    const[x,y,z,w]=q;
    return{pitch:-Math.atan2(2*(y*z+w*x),1-2*(x*x+z*z)),twist:Math.atan2(2*(x*z+w*y),1-2*(y*y+z*z))};
  };
  const result={pitch:0,twist:0,pitchTravel:0,twistTravel:0,maxStep:0};let prior;
  for(const sample of samples){
    if(!sample.bodyLocalQuaternion)continue;const next=angles(sample.bodyLocalQuaternion);
    if(prior)for(const axis of['pitch','twist']){const d=Math.atan2(Math.sin(next[axis]-prior[axis]),Math.cos(next[axis]-prior[axis]));result[axis]+=d;result[`${axis}Travel`]+=Math.abs(d);result.maxStep=Math.max(result.maxStep,Math.abs(d));}
    prior=next;
  }return result;
}
export function validatePhysical(samples,label,{allowFall=false}={}){
  let ballisticError=0,palms=0,com=0;
  for(const sample of samples){
    assert(sample.position.every(Number.isFinite),`${label}: non-finite COM`);
    if(sample.state==='fly'){
      const b=sample.ballistic,t=b.age;
      const expected=[b.origin[0]+b.velocity[0]*t+.5*b.wind*t*t,b.origin[1]+b.velocity[1]*t-.5*b.gravity*t*t,b.origin[2]];
      ballisticError=Math.max(ballisticError,distance(expected,sample.position));
    }
    if(sample.state==='swing'){
      palms=Math.max(palms,sample.handError);com=Math.max(com,sample.comError);
      assert(sample.handError<=.001,`${label}: attached palms ${sample.handError}m exceed1mm at frame${sample.frame}/bar${sample.active}`);assert(sample.comError<=.005,`${label}: rendered COM ${sample.comError}m exceeds5mm at frame${sample.frame}/bar${sample.active}`);
    }
    if(!allowFall)assert(!['fumble','water'].includes(sample.state),`${label}: an offered safe action missed`);
  }
  assert(ballisticError<1e-6,`${label}: flight COM homed or teleported (${ballisticError}m)`);
  return{ballisticError,maxPalmError:palms,maxCOMError:com};
}

export async function createRoutineSuite(siteArg,outArg,name){
  const site=path.resolve(siteArg||'_site'),out=path.resolve(outArg||`game3d/test/out/${name}`);
  await mkdir(out,{recursive:true});const html=await readFile(path.join(site,'index.html'),'utf8');
  const bundle=html.match(/src="\.\/(assets\/[^"\s]+\.js)"/)?.[1];assert(bundle,'immutable built entry required');
  const photoManifest=await readFile(path.join(site,'licenses/character-portraits.json'),'utf8').then(JSON.parse).catch(()=>null);
  const precache=await readFile(path.join(site,'precache-assets.json'),'utf8').then(JSON.parse).catch(()=>null);
  const atmospheres=await readFile(path.join(site,'textures/environments/provenance.json'),'utf8').then(JSON.parse).catch(()=>null);
  const report={name,definition:'Native inputs: skilled departures use the same public launch gauge as the player; raw timing-risk scenarios never wait for it. Fixed60Hz simulation is not hardware FPS or a human playtest. Geometry is measured from real scene nodes.',inputClock:'controlled-native-input-interval-v1; native time outside held operator inputs',site,bundle,bundleSHA256:createHash('sha256').update(await readFile(path.join(site,bundle))).digest('hex'),runs:[],failures:[]};
  const started=Date.now(),server=await startStaticServer(site);let browser;
  try{browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});}
  catch(error){await server.close();throw error;}
  async function open(character='marc',touch=true,{fullfx=false,landscape=false,viewport=null,deviceScaleFactor=1,initialStorage={}}={}){
    const context=await browser.newContext({viewport:viewport||(landscape?{width:844,height:390}:touch?{width:390,height:844}:{width:1280,height:800}),deviceScaleFactor,hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
    await context.addInitScript(observeImageBitmapDecodes);
    await context.addInitScript(installRoutineInputClock);
    await context.addInitScript(legacy=>{
      // Seed a fresh scenario once. Reloads must preserve real app writes so
      // storage-recovery and persistence checks cannot be reset by the harness.
      if(!sessionStorage.getItem('__routineStorageSeeded')){
        for(const[k,v]of Object.entries(legacy)){if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,String(v));}
        sessionStorage.setItem('__routineStorageSeeded','1');
      }
      const originalGetContext=HTMLCanvasElement.prototype.getContext,observedContexts=new WeakSet();
      window.__routineGL={attempts:0,contexts:0};
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        const gl=/^(webgl2?|experimental-webgl)$/.test(type);if(gl)__routineGL.attempts++;
        const result=originalGetContext.call(this,type,...args);if(gl&&result&&!observedContexts.has(result)){observedContexts.add(result);__routineGL.contexts++;}return result;
      };
      let now=0,id=0;const callbacks=new Map();
      window.__routineVirtualNow=()=>now;
      requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id;};cancelAnimationFrame=key=>callbacks.delete(key);
      window.__routineFrame=0;window.__routineInputs=[];let lastCaptureToken='',lastCaptureGap=null;
      window.__routineTick=()=>{if(!now)now=performance.now();now+=1000/60;__routineFrame++;const list=[...callbacks.values()];callbacks.clear();for(const fn of list)fn(now);};
      window.__routineRead=()=>{
        const s=__game.state(),r=__game.routine(),programme=__game.showProgramme(),frame=__game.inspectFrame();
        if(!frame.hero||s.mode==='menu')return structuredClone({frame:__routineFrame,mode:s.mode,state:s.state,active:s.active,score:s.score,lives:s.lives,netSaves:s.netSaves,releaseCount:s.releaseCount,routine:r,show:programme.snapshot,result:programme.result,progress:programme.progress,boot:__game.boot?.(),rig:null});
        const m=__game.motion(),rig=frame.hero.userData.skeleton;
        if(s.state==='swing'&&s.releaseCount>0){const token=`${programme.snapshot.runId}:${s.releaseCount}:${s.active}`;if(token!==lastCaptureToken){lastCaptureGap=__game.flight().catchGap;lastCaptureToken=token;}}
        frame.hero.updateWorldMatrix(true,true);const p=frame.hero.position.clone(),q=frame.hero.quaternion.clone();
        const points=nodes=>(nodes||[]).map(node=>node.getWorldPosition(p.clone()).toArray());
        // Freeze each sampled frame now. Some debug APIs expose live metadata
        // (notably lastRing), which the actual catch legitimately updates later.
        return structuredClone({frame:__routineFrame,mode:s.mode,state:s.state,active:s.active,score:s.score,lives:s.lives,netSaves:s.netSaves,releaseCount:s.releaseCount,
          position:[m.com.x,m.com.y,m.com.z||0],measuredCOM:m.measuredCOM,ballistic:m.ballistic,age:m.flightT,duration:m.duration,
          routine:r,show:programme.snapshot,result:programme.result,progress:programme.progress,
          collectibles:__game.collectibles?.(),collectibleLabel:document.getElementById('collectibleCount')?.textContent,
          bodyQuaternion:rig.body.getWorldQuaternion(q).toArray(),bodyLocalQuaternion:rig.body.quaternion.toArray(),
          joints:{hips:points(rig.hips),knees:points(rig.knees),ankles:points(rig.ankles),shoulders:points(rig.shoulders),elbows:points(rig.elbows),hands:points(frame.hero.userData.hands)},
          jointAngles:{knees:[...m.rig.kneeAngles],elbows:[...m.rig.elbowAngles]},motionPhase:m.pose?.phase,
          handError:Math.max(...m.rig.handErrors),comError:m.rig.comError,catchDisplacement:m.catchDisplacement,visualCatchCOMJump:m.visualCatchCOMJump,
          catchGap:lastCaptureGap,capture:m.capture,
          catchEnergyBefore:m.catchEnergyBefore,catchEnergyAfter:m.catchEnergyAfter,primaryLabel:document.getElementById('tapBtn').innerText.trim(),
          receiver:frame.receiver.getWorldPosition(p.clone()).toArray(),timing:__game.launchTiming?.(),encounter:__game.encounter?.(),water:__game.waterFall?.()});
      };
      for(const type of['pointerdown','pointerup','pointercancel','touchcancel','lostpointercapture','click','keydown','keyup'])addEventListener(type,event=>{
        if(window.__game)__routineInputs.push({frame:__routineFrame,type,target:event.target?.closest?.('button')?.id||event.target?.id||null,code:event.code||null,detail:event.detail??null,repeat:!!event.repeat,ctrl:!!event.ctrlKey,meta:!!event.metaKey,alt:!!event.altKey,trusted:event.isTrusted});
      },true);
    },{...LEGACY_RECORDS,...initialStorage});
    const page=await context.newPage(),errors=[],loadedAssets=new Set(),requestedAssets=new Set(),requestedResources=[];
    page.on('request',request=>{requestedAssets.add(new URL(request.url()).pathname);requestedResources.push({url:request.url(),type:request.resourceType()});});
    page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error'||/THREE\.WebGLProgram|Shader Error|VALIDATE_STATUS|GL_INVALID_OPERATION|Coastal facade fallback/i.test(message.text()))errors.push(message.text());});
    page.on('response',response=>{const url=response.url();if(response.status()>=400)errors.push(`HTTP ${response.status()}: ${url}`);else if(response.ok())loadedAssets.add(new URL(url).pathname);});
    page.on('requestfailed',request=>{const reason=request.failure()?.errorText||'request failed';if(reason!=='net::ERR_ABORTED')errors.push(`${reason}: ${request.url()}`);});
    async function waitLegacyMenu(){
      await page.waitForFunction(()=>!!window.__game,null,{polling:20});
      await page.evaluate(()=>{__game.skipIntro();__game.setRender(false);});
      let ready;const deadline=Date.now()+60000,eager=EAGER_MENU_BUNDLES.has(report.bundleSHA256);
      await page.evaluate(eager=>{window.__qaEagerPortraitBaseline=eager;},eager);
      do{
        ready=await page.evaluate(()=>{__routineTick();__routineTick();const d=document.documentElement.dataset,frame=__game.inspectFrame(),scene=frame.scene||frame.hero?.parent;
          return{fonts:document.fonts.status,portraits:d.portraits,gameAssets:d.gameAssets,coastalTextures:d.coastalTextures,coastalLighting:d.coastalLighting,coastalFacade:d.coastalFacade,
            boot:__game.boot?.(),heroPresent:!!frame.hero,textureCount:Number(d.characterTextureCount||0),facadeGeometry:scene?.getObjectByName('native-coastal-facades')?.userData.asset};});
        const legacy=LEGACY_ASSET_BUNDLES.has(report.bundleSHA256)&&ready.gameAssets==null;
        const sceneReady=legacy||ready.gameAssets==='ready'&&ready.coastalTextures==='ready'&&ready.coastalLighting==='ready'&&ready.coastalFacade==='ready';
        if(ready.fonts==='loaded'&&ready.portraits==='ready'&&sceneReady)break;
        assert(![ready.gameAssets,ready.coastalTextures,ready.coastalLighting,ready.coastalFacade].includes('fallback')&&ready.portraits!=='unavailable',`native menu/scene assets fell back: ${JSON.stringify({ready,errors})}`);
        await page.waitForTimeout(20);
      }while(Date.now()<deadline);
      const legacy=LEGACY_ASSET_BUNDLES.has(report.bundleSHA256)&&ready.gameAssets==null;
      assert(ready.fonts==='loaded'&&ready.portraits==='ready'&&(legacy||ready.gameAssets==='ready'&&ready.coastalTextures==='ready'&&ready.coastalLighting==='ready'&&ready.coastalFacade==='ready'),`fonts, menu photos and complete scene must be ready: ${JSON.stringify({ready,errors})}`);
      if(!eager){
        assert(ready.boot,'new menu must expose explicit boot lifecycle');assert.equal(ready.heroPresent,false,'menu eagerly constructed a playable actor');
        assert(['original-character-illustrations','offline-game-renderer-portraits'].includes(photoManifest?.kind),'static portraits have no supported shipped provenance');
        for(const photo of verifyMenuPortraits(await page.evaluate(readMenuPortraits))){
          const identity=photoManifest.portraits[photo.character];if(photo.source==='native-game-model-still'){assert.equal(photo.renderHash,identity.renderHash);assert.equal(photo.portraitModelIdentityHash,identity.modelIdentityHash);}else assert.equal(photo.artHash,identity.artHash);
          const variant=identity.variants.find(item=>item.sha256===photo.imageSha256);assert(variant,'displayed portrait is not one of its documented illustrations');
          const response=await page.request.get(photo.currentSrc);assert(response.ok());const bytes=await response.body();
          assert.equal(createHash('sha256').update(bytes).digest('hex'),variant.sha256,'displayed portrait bytes differ from their provenance');assert.equal(bytes.length,variant.bytes);
        }
      }
      const coast=[...loadedAssets].filter(url=>/\/textures\/coast\/[^/]+\.webp$/.test(url)),characters=[...loadedAssets].filter(url=>/\/textures\/characters\/[^/]+\.webp$/.test(url)),facades=[...loadedAssets].filter(url=>/\/models\/coastal-facade\/textures\/[^/]+\.webp$/.test(url));
      if(!legacy){assert.equal(new Set(coast).size,9,'coast did not load its nine local maps');assert([...loadedAssets].some(url=>url.endsWith('/textures/coast/dusk-light.hdr')),'local HDR did not load');assert([...loadedAssets].some(url=>url.endsWith('/models/coastal-facade/facade-modules.glb')),'local facade GLB did not load');assert.equal(new Set(facades).size,6);assert(ready.facadeGeometry?.bays>0,'loaded facade produced no geometry');assert.equal(ready.facadeGeometry.draws,3);assert.equal(ready.facadeGeometry.photographicTextures,6);}
      const documentCharacters=await page.evaluate(()=>performance.getEntriesByType('resource').map(entry=>new URL(entry.name).pathname).filter(url=>/\/textures\/characters\/[^/]+\.webp$/.test(url)));
      if(!eager){assert.equal(characters.length,0,'initial menu fetched character atlases before Play');assert.equal(documentCharacters.length,0,'current document fetched character atlases before Play');}
      (report.startup??=[]).push({character,touch,deviceScaleFactor,...ready,legacyAssetBaseline:legacy,eagerAssetBaseline:eager,coastAssets:coast,characterAssets:characters,documentCharacterAssets:documentCharacters,facadeAssets:facades});
    }
    async function waitReady(){
      if(isSceneMenuBaseline(report.bundleSHA256))return waitLegacyMenu();
      const menu=await waitForMenuShell(page);
      const firstWelcome=await page.evaluate(readColdMenuProof);
      const preparedWelcome=hasVisibleWelcomePreload(firstWelcome)?await waitForPreparedWelcome(page):null;
      const proof=preparedWelcome||firstWelcome;
      const menuBytes=verifyWelcomeStartup(proof,{manifest:precache,requests:requestedResources,menuPrefetchPlan,ready:!!preparedWelcome});
      if(!preparedWelcome)assert.equal(menu.enginePresent,false,'legacy byte-only menu imported the real game before Play');
      const requested=[...requestedAssets].filter(isEngineResource),documentResources=proof.resources.filter(row=>isEngineResource(row.url)).map(row=>row.url);
      assert(['original-character-illustrations','offline-game-renderer-portraits'].includes(photoManifest?.kind),'static portraits have no supported shipped provenance');
      for(const photo of verifyMenuPortraits(await page.evaluate(readMenuPortraits))){
        const identity=photoManifest.portraits[photo.character];if(photo.source==='native-game-model-still'){assert.equal(photo.renderHash,identity.renderHash);assert.equal(photo.portraitModelIdentityHash,identity.modelIdentityHash);}else assert.equal(photo.artHash,identity.artHash);
        const variant=identity.variants.find(item=>item.sha256===photo.imageSha256);assert(variant,'displayed portrait has no documented illustration');
        const response=await page.request.get(photo.currentSrc);assert(response.ok());const bytes=await response.body();
        assert.equal(createHash('sha256').update(bytes).digest('hex'),variant.sha256);assert.equal(bytes.length,variant.bytes);
      }
      (report.startup??=[]).push({character,touch,deviceScaleFactor,...await page.evaluate(readMenuState),gl:proof.gl,menuBytes,firstWelcome,preparedWelcome,requestResources:[...requestedResources],documentResourceRows:proof.resources,engineRequests:requested,documentEngineResources:documentResources,legacyAssetBaseline:false,eagerAssetBaseline:false,deferredEngine:!preparedWelcome,preparedWelcomeContract:preparedWelcome?.warmup?.contract||null});
    }
    async function waitSceneReady(){
      if(isSceneMenuBaseline(report.bundleSHA256))return;
      if(atmospheres){
        let proof;const deadline=Date.now()+60000;
        do{
          await page.evaluate(()=>{__game.setRender(false);__routineTick();__routineTick();});proof=await page.evaluate(readActiveEnvironment);
          assert(!proof.state?.stage?.error,`stage preparation failed: ${JSON.stringify(proof.state)}`);
          assert(!proof.state?.world?.pack?.assets?.failed?.length,`world material preparation failed: ${JSON.stringify(proof.state)}`);
          if(proof.gameAssets==='ready'&&proof.state?.stage?.status==='ready'&&proof.state?.world?.activePacks===1)break;
          await page.waitForTimeout(20);
        }while(Date.now()<deadline);
        verifyActiveEnvironment(proof,{atmospheres,precache,baseURL:server.origin+'/'});
        (report.sceneReadiness??=[]).push({character,...proof});return proof;
      }
      let ready;const deadline=Date.now()+60000;
      do{
        ready=await page.evaluate(()=>{__game.setRender(false);__routineTick();__routineTick();const d=document.documentElement.dataset,frame=__game.inspectFrame();return{gameAssets:d.gameAssets,coastalTextures:d.coastalTextures,coastalLighting:d.coastalLighting,coastalFacade:d.coastalFacade,facade:frame.scene.getObjectByName('native-coastal-facades')?.userData.asset};});
        assert(![ready.gameAssets,ready.coastalTextures,ready.coastalLighting,ready.coastalFacade].includes('fallback'),`real game scene assets fell back: ${JSON.stringify(ready)}`);
        if([ready.gameAssets,ready.coastalTextures,ready.coastalLighting,ready.coastalFacade].every(value=>value==='ready'))break;
        await page.waitForTimeout(20);
      }while(Date.now()<deadline);
      assert([ready.gameAssets,ready.coastalTextures,ready.coastalLighting,ready.coastalFacade].every(value=>value==='ready'),`real game scene assets not ready after Play: ${JSON.stringify(ready)}`);
      const coast=[...loadedAssets].filter(url=>/\/textures\/coast\/[^/]+\.webp$/.test(url)),facades=[...loadedAssets].filter(url=>/\/models\/coastal-facade\/textures\/[^/]+\.webp$/.test(url));
      assert.equal(new Set(coast).size,9);assert([...loadedAssets].some(url=>url.endsWith('/textures/coast/dusk-light.hdr')));
      assert([...loadedAssets].some(url=>url.endsWith('/models/coastal-facade/facade-modules.glb')));assert.equal(new Set(facades).size,6);
      assert(ready.facade?.bays>0);assert.equal(ready.facade.draws,3);assert.equal(ready.facade.photographicTextures,6);
      (report.sceneReadiness??=[]).push({character,...ready,coastAssets:coast,facadeAssets:facades});
    }
    const waitForPlay=async()=>{const ready=await waitForNativePlay(page,{character,disableRender:true});verifyCharacterTextureRequests(requestedResources);await waitSceneReady();return ready;};
    await page.goto(server.origin+(fullfx?'/?capture':'/?lowfx'),{timeout:60000});await waitReady();
    const cdp=touch?await context.newCDPSession(page):null;
    const menuState=()=>page.evaluate(readMenuState);
    const read=async()=>await page.evaluate(()=>window.__game?__routineRead():null)||menuState();
    const advance=(count,stop='',target=0)=>page.evaluate(({count,stop,target})=>{
      const trace=[];
      for(let i=0;i<count;i++){
        const current=__routineRead();
        if(stop==='fly'&&current.state==='fly')break;
        if(stop==='land'&&current.state!=='fly')break;
        if(stop==='age'&&(current.state!=='fly'||current.age>=target))break;
        if(stop==='remaining'&&(current.state!=='fly'||current.duration-current.age<=target))break;
        if(stop==='impact'&&current.water?.impacted)break;
        if(stop==='bite'&&current.water?.impacted&&current.water.events?.bite)break;
        if(stop==='recovered'&&(current.state==='swing'||current.mode!=='playing'))break;
        if(stop==='departure'&&current.state!=='swing')break;
        __routineTick();const sample=__routineRead();trace.push(sample);if(sample.mode!=='playing')break;
      }return trace;
    },{count,stop,target});
    const down=async(selector='#tapBtn',key='Space')=>{
      const source=touch?'pointer':key;
      await page.evaluate(source=>__routineInputClock.begin(source),source);
      try{
        if(!touch){await page.keyboard.down(key);return;}
        const b=await page.locator(selector).boundingBox();assert(b,`${selector} must be visible`);
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2,id:0}]});
      }catch(error){await page.evaluate(source=>__routineInputClock.end(source),source);throw error;}
    };
    const up=async(key='Space')=>{try{await(touch?cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}):page.keyboard.up(key));}finally{await page.evaluate(source=>__routineInputClock.end(source),touch?'pointer':key);}};
    const cancelPointer=async()=>{assert(touch,'Native touch cancellation requires a touch context');try{await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});}finally{await page.evaluate(()=>__routineInputClock.end('pointer'));}};
    const press=async(selector='#tapBtn',key='Space')=>{await down(selector,key);await up(key);return read();};
    const click=async selector=>{if(touch)await page.locator(selector).tap({force:true});else await page.locator(selector).click({force:true});if(['#nextShowBtn','#replayBtn','#dailyBtn'].includes(selector))await waitForPlay();};
    async function menu(){
      await page.evaluate(()=>__routineInputClock.reset());
      const mode=await page.evaluate(()=>window.__game?.state().mode||'menu');
      if(mode==='playing')await click('#pauseBtn');
      if((await page.evaluate(()=>window.__game?.state().mode))==='paused')await click('#pauseMenuBtn');
      else if(await page.locator('#againBtn').isVisible()){
        if(await page.locator('#entry').count()&&await page.locator('#entry').evaluate(e=>!e.classList.contains('hidden'))){await page.locator('#entryInput').fill('QA');await click('#entryOk');}
        await click('#againBtn');
      }
    }
    async function start(show='marina'){
      await menu();await click(`.pick[data-char="${character}"]`);await click(`#showChoices [data-show="${show}"]`);await click('#playBtn');
      const readiness=await waitForPlay();(report.actorReadiness??=[]).push(readiness.runtime);
      const sample=await read();assert.equal(sample.show.id,show,'native selected show ignored');assert.equal(sample.state,'swing');assert.equal(sample.show.status,'running');verifyShowProgramme(sample.show);return sample;
    }
    const waitTiming=(grade='perfect',maxFrames=60*12,{requireMonkeyContact=false,gaugeAim='first'}={})=>page.evaluate(({grade,maxFrames,requireMonkeyContact,gaugeAim,matchSource})=>{
      const matchesPublicLaunchGauge=Function('return ('+matchSource+')')();
      const trace=[];
      for(let i=0;i<maxFrames;i++){
        const sample=__routineRead(),timing=sample.timing;if(!timing)throw new Error('The actual launch gauge API is unavailable');
        if(sample.mode!=='playing'||sample.state!=='swing')throw new Error('Waiting for launch timing left the attached bar');
        const matches=matchesPublicLaunchGauge(timing,grade,gaugeAim);
        const encounter=sample.encounter,monkey=encounter?.monkey;
        const contactReady=!requireMonkeyContact||encounter?.current?.type==='monkey'&&monkey?.visible&&monkey.contactGap<=.035&&encounter.physicalContactTime>=.16;
        if(matches&&contactReady)return trace;
        __routineTick();trace.push(__routineRead());
      }
      throw new Error(`No public ${grade} launch window within ${maxFrames/60}s`);
    },{grade,maxFrames,requireMonkeyContact,gaugeAim,matchSource:matchesPublicLaunchGauge.toString()});
    async function launchRaw(hold=TAP_HOLD){
      const before=await read();assert.equal(before.state,'swing');await down();
      const held=await advance(Math.max(1,Math.round(hold*60))),beforeRelease=await read();await up();const released=await read();
      const waiting=[],flight=released;
      assert.equal(flight.state,'fly','raw release was queued instead of leaving immediately');assert.equal(flight.releaseCount,before.releaseCount+1);
      assert.equal(flight.routine.lastReleaseTiming?.grade,beforeRelease.timing?.grade,'release consumed a different timing verdict');
      return{before,held,beforeRelease,released,flight,releaseTiming:beforeRelease.timing,requestedHold:hold,policy:'raw immediate release; no gauge assistance',trace:[...held,...waiting]};
    }
    async function launch(hold=TAP_HOLD,{requireMonkeyContact=false,gaugeAim='first'}={}){
      const before=await read();assert.equal(before.state,'swing');
      // A tap waits BEFORE pressing, retaining its genuinely small charge.
      // A charged departure may hold at full power until the public green cue.
      const preWait=hold<CHARGED_HOLD?await waitTiming(gaugeAim==='early-green'?'good':'perfect',60*12,{requireMonkeyContact,gaugeAim}):[];await down();
      const held=await advance(Math.max(1,Math.round(hold*60))),gaugeWait=hold>=CHARGED_HOLD?await waitTiming('perfect',60*12,{requireMonkeyContact}):[],beforeRelease=await read();
      assert(beforeRelease.timing?.suitable,'skilled release is outside the public green predicate');
      await up();const released=await read(),waiting=[],flight=released;
      assert.equal(flight.state,'fly','green release did not take off');assert.equal(flight.releaseCount,before.releaseCount+1);
      assert.equal(flight.routine.lastReleaseTiming?.grade,beforeRelease.timing.grade,'release consumed a different timing verdict');assert(flight.routine.lastReleaseTiming.suitable,'the public green cue did not describe the consumed release');
      if(requireMonkeyContact)assert(flight.routine.lastReleaseTiming.monkeyAssisted,'the requested real-contact boost did not occur');
      return{before,held,beforeRelease,released,flight,releaseTiming:beforeRelease.timing,requestedHold:hold,gaugeAim,actualHold:beforeRelease.routine.holdAge,gaugeWaitSeconds:(preWait.length+gaugeWait.length)/60,requireMonkeyContact,policy:'skilled release using the public gauge, plus real visible contact only when a monkey boost is explicitly requested',trace:[...preWait,...held,...gaugeWait,...waiting]};
    }
    const figure=type=>{assert(FIGURES[type],`unknown figure ${type}`);return press(FIGURES[type].selector,FIGURES[type].key);};
    const openBody=()=>press('#tapBtn','Space');
    const capture=async name=>{
      await page.evaluate(()=>{if(window.__game&&__game.state().mode!=='menu'){__game.setRender(true);__routineTick();__game.setRender(false);}});
      const file=path.join(out,`${touch?'touch':'keyboard'}-${character}-${name}.png`);await page.screenshot({path:file});
      return{file,sample:await read(),resources:await page.evaluate(()=>window.__game?.resourceStats?.()||null),perf:await page.evaluate(()=>window.__game?.perf?.()||null)};
    };
    const legacy=()=>page.evaluate(keys=>Object.fromEntries(keys.map(key=>[key,localStorage.getItem(key)])),Object.keys(LEGACY_RECORDS));
    async function setAutoOpen(enabled){
      const began=await read(),mode=began.mode;
      if(mode==='playing')await click('#pauseBtn');
      const paused=(await read()).mode==='paused';
      await click(paused?'#pauseSettingsBtn':'#settingsBtn');
      const control=page.locator('#autoOpenBtn'),expected=String(!!enabled);
      assert(await control.isVisible(),'FLOW/MANUAL must be a real visible setting');
      const changed=await control.getAttribute('aria-pressed')!==expected;
      if(changed)await click('#autoOpenBtn');
      assert.equal(await control.getAttribute('aria-pressed'),expected,'native FLOW/MANUAL selection did not update');
      await click('#settingsClose');if(mode==='playing')await click('#resumeBtn');
      const sample=await read();assert.equal((await menuState()).autoOpenPreference,!!enabled,'native FLOW/MANUAL preference was not displayed');
      const stored=await page.evaluate(()=>localStorage.getItem('ts3d_autoopen'));
      // A fresh installation represents default Flow by an absent key. A
      // physical change must still persist its exact value, including ON.
      if(changed||stored!==null)assert.equal(stored,enabled?'1':'0','native FLOW/MANUAL preference was not stored');
      else assert.equal(!!enabled,true,'an absent preference cannot represent Manual');
      if(mode!=='menu'){
        assert.equal(sample.routine.autoOpenPreference,!!enabled,'game did not receive the future FLOW/MANUAL preference');
        const activeFlight=['playing','paused'].includes(began.mode)&&began.state==='fly';
        assert.equal(sample.routine.autoOpen,activeFlight?began.routine.autoOpen:!!enabled,'settings changed the current flight instead of the next-flight preference');
      }return sample;
    }
    const reload=async()=>{loadedAssets.clear();requestedAssets.clear();requestedResources.length=0;await page.reload({timeout:60000});await waitReady();return read();};
    return{context,page,errors,character,touch,read,advance,down,up,cancelPointer,press,click,menu,start,launch,launchRaw,waitTiming,figure,openBody,capture,legacy,setAutoOpen,reload,waitForPlay,runtime:()=>page.evaluate(readRuntimeCharacter),menuState,environment:()=>page.evaluate(readActiveEnvironment)};
  }
  async function finish(){
    report.elapsedSeconds=(Date.now()-started)/1000;report.status=report.failures.length?'FAIL':'PASS';await writeFile(path.join(out,`${name}.json`),JSON.stringify(report,null,2));
    await browser.close();await server.close();console.log(JSON.stringify({name,status:report.status,bundle,elapsedSeconds:report.elapsedSeconds,runs:report.runs.map(r=>({kind:r.kind,character:r.character,status:r.status,error:r.error})),failures:report.failures,report:path.join(out,`${name}.json`)},null,2));
    assert.equal(report.failures.length,0,`${name} failed`);
  }
  return{report,open,finish,out};
}
