import activeRenderProfile from '../src/character-render-profile.json' with {type:'json'};
import {createHero as createPixelHero} from '../src/pixel-player.js';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createActorGeometryResidency} from '../src/actor-geometry-residency.js';
const SWIFT13_RENDER_PROFILE=Object.freeze({schema:1,id:'cartoon-09-soft-lit-toon-01',mode:'toon',characterIds:Object.freeze(['marc','claire']),textureKinds:Object.freeze(['face-color','hair']),textureSize:512});
const CHARACTER_TEXTURE_KINDS=SWIFT13_RENDER_PROFILE.textureKinds,EXPECTED=CHARACTER_TEXTURE_KINDS.length;
import test from 'node:test';import assert from 'node:assert/strict';
import {createActorCardResidency,createSerializedActorWarmup,actorMaterialTextures,actorWarmTextures,actorVisibleInScene} from '../src/actor-card-residency.js';
import {createPlayerBoot} from '../src/player-boot.js';
const parts=[...CHARACTER_TEXTURE_KINDS],baseURI='https://game.test/trapeze/',gate=()=>{let resolve;const promise=new Promise(r=>resolve=r);return{promise,resolve};};
function fixture(){const events=[],live=new Set(),scene={children:[],visible:true};let serial=0;
 const texture=(name,url=null)=>{const image=url?{src:url}:{data:new Uint8Array(4)},source={data:image},t={id:++serial,name,isTexture:true,image,source,userData:{},dispose(){events.push(['delete',name]);live.delete(t);}};return t;};
 const micro=texture('shared-procedural');micro.isDataTexture=true;
 const actor=character=>{const cards=Object.fromEntries(parts.map(p=>[p,texture(character+'-'+p,`${baseURI}textures/characters/${character}-${p}.webp?v=test`)])),root={userData:{char:character},visible:true,parent:null,children:[],cards};
  const mat={map:cards['face-color'],gradientMap:micro},mesh={isMesh:true,visible:true,parent:root,children:[],material:mat,geometry:{dispose(){throw Error('GEOMETRY MUST NOT BE DISPOSED');}}};root.children.push(mesh);
  for(const p of parts.filter(p=>p!=='face-color'))root.children.push({isMesh:true,visible:true,parent:root,children:[],material:{map:cards[p],gradientMap:micro}});return root;};
 const attach=a=>{a.parent=scene;scene.children.push(a);};
 const properties=new WeakMap(),gl={LINK_STATUS:1,isContextLost:()=>false,getProgramParameter:p=>p.linked};
 const renderer={getContext:()=>gl,properties:{get:m=>properties.get(m)},initTexture(t){events.push(['upload',t.name]);live.add(t);},compile(a){
  events.push(['compile',a.userData.char]);const materials=new Set(a.children.map(child=>child.material));
  for(const material of materials)if(!properties.has(material)){const program={linked:true,ready:true};properties.set(material,{currentProgram:{program,isReady:()=>program.ready,getUniforms:()=>({})}});}
  return materials;
 }};
 return{events,live,scene,texture,actor,micro,attach,renderer};
}
test('exact profile cards keep procedural gradient shared; deletes precede next uploads and CPU objects survive',async()=>{
 const f=fixture(),a=f.actor('marc'),b=f.actor('claire'),invalid=[],res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:c=>invalid.push(c)}),warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>0}),module={prepareOpticalLOD:async()=>{}};
 const images=parts.map(p=>a.cards[p].image),sources=parts.map(p=>a.cards[p].source),material=a.children[0].material;
 await warm(a,module,async()=>{});f.events.length=0;await warm(b,module,async()=>{});
 assert.equal(f.events.filter(e=>e[0]==='delete').length,EXPECTED);assert.deepEqual(invalid,['marc']);const firstUpload=f.events.findIndex(e=>e[0]==='upload');assert.equal(firstUpload,EXPECTED);assert.equal(f.events.some(e=>e[0]==='delete'&&e[1]==='shared-procedural'),false);
 assert.equal(actorMaterialTextures(a).size,EXPECTED+1);assert.equal(a.children[0].material,material);for(let i=0;i<EXPECTED;i++){assert.equal(a.cards[parts[i]].image,images[i]);assert.equal(a.cards[parts[i]].source,sources[i]);}
});
test('unattached visible actor is evictable; attached truly visible actor is protected until hidden',()=>{
 const f=fixture(),a=f.actor('marc'),b=f.actor('claire'),res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}});res.register('marc',a);res.register('claire',b);res.markResident('marc');assert.equal(actorVisibleInScene(a,f.scene),false);f.attach(a);assert.equal(actorVisibleInScene(a,f.scene),true);assert.equal(res.evictInactive('claire')[0].status,'PROTECTED_VISIBLE_IN_SCENE');assert.equal(f.events.length,0);a.visible=false;assert.equal(res.evictInactive('claire')[0].status,'GPU_CARDS_DISPOSED');
});
test('external Texture, Source or image identity protects the full batch, even hidden references',()=>{
 for(const kind of['texture','source','image']){const f=fixture(),a=f.actor('marc'),outside=f.texture('world'),res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{throw Error('must not invalidate');}});if(kind==='texture')f.scene.environment=a.cards.hair;else{outside[kind]=a.cards.hair[kind];f.scene.children.push({children:[],visible:false,material:{map:outside}});}res.register('marc',a);res.markResident('marc');assert.equal(res.evictInactive('claire')[0].status,'PROTECTED_SHARED_TEXTURE_SOURCE_OR_IMAGE');assert.equal(f.events.length,0);}
});
test('all profile canonical URLs required; ambiguous duplicates and procedural stand-ins cannot be disposed',()=>{
 for(const type of['missing','duplicate','procedural','foreign-origin','retired-file']){const f=fixture(),a=f.actor('marc'),res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{throw Error('must not invalidate');}});if(type==='missing')a.cards.hair.image.src='data:image/png,placeholder';if(type==='procedural')a.cards.hair.isDataTexture=true;if(type==='foreign-origin')a.cards.hair.image.src=a.cards.hair.image.src.replace('https://game.test','https://foreign.test');if(type==='retired-file')a.children.push({children:[],material:{normalMap:f.texture('retired',`${baseURI}textures/characters/marc-face-surface.webp?v=test`)}});if(type==='duplicate')a.children.push({children:[],material:{map:f.texture('duplicate-hair',a.cards.hair.image.src)}});res.register('marc',a);res.markResident('marc');assert.equal(res.evictInactive('claire')[0].status,'PROTECTED_NOT_EXACT_PROFILE_CARDS');assert.equal(f.events.length,0);}
});
test('all known actors protect sharing, including unactivated/unattached actors outside scene',()=>{
 const f=fixture(),a=f.actor('marc'),b=f.actor('claire'),res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}});b.cards.hair.source=a.cards.hair.source;res.register('marc',a);res.register('claire',b);res.markResident('marc');assert.equal(res.evictInactive('claire')[0].status,'PROTECTED_SHARED_TEXTURE_SOURCE_OR_IMAGE');assert.equal(f.events.length,0);
});
test('broader ownership scan never adds custom-depth/uniform/background textures to the original warm upload set',async()=>{
 const f=fixture(),a=f.actor('marc'),depth=f.texture('custom-depth'),uniform=f.texture('uniform-only'),background=f.texture('background-only');a.children[0].customDepthMaterial={map:depth};a.children[0].material.uniforms={map:{value:uniform}};a.background=background;
 for(const t of[depth,uniform,background]){assert.equal(actorMaterialTextures(a).has(t),true);assert.equal(actorWarmTextures(a).has(t),false);}
 const res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}}),warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>0});await warm(a,{prepareOpticalLOD:async()=>{}},async()=>{});assert.equal(f.events.filter(e=>e[0]==='upload').length,EXPECTED+1);assert.equal(f.events.some(e=>['custom-depth','uniform-only','background-only'].includes(e[1])),false);
});
test('optional secondary lifetime gets the same registry/serialized eviction/resident points, no geometry action here',async()=>{
 const f=fixture(),calls=[],card=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}}),secondary={register:(c,a)=>calls.push(['register',c,a]),evictInactive:c=>{calls.push(['evict',c]);assert.equal(f.events.some(e=>e[0]==='upload'),false);},markResident:c=>{calls.push(['resident',c]);assert.equal(f.events.some(e=>e[0]==='upload'),false);}},warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:card,secondaryResidency:secondary,now:()=>0}),a=f.actor('marc'),promise=warm(a,{prepareOpticalLOD:async()=>{}},async()=>{});
 assert.deepEqual(calls,[['register','marc',a]]);assert.equal(await promise,true);assert.deepEqual(calls.map(row=>row[0]),['register','evict','resident']);assert.equal(f.events.filter(e=>e[0]==='upload').length,EXPECTED+1);
});
const intent=character=>({character,show:'marina',variant:0,daily:false});
test('cached return to the same environment rewarms retained actor after profile-card eviction',async()=>{
 const f=fixture(),actors=new Map();let boot;const res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:c=>boot.invalidateGPUWarmth(c)}),warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>0}),module={prepareCharacterSurfaces:async()=>({loaded:EXPECTED,expected:EXPECTED}),createHeroAsync:async c=>{const a=f.actor(c);actors.set(c,a);return a;},prepareOpticalLOD:async()=>{}};
 boot=createPlayerBoot({loadModule:async()=>module,prepareScene:async()=>({cacheKey:'marina'}),compileActor:warm,yieldControl:async()=>{},activate:(r)=>{for(const a of actors.values())a.visible=false;r.actor.visible=true;if(!r.actor.parent)f.attach(r.actor);}});
 await boot.request(intent('marc'));const first=actors.get('marc');first.visible=false;boot.cancel();await boot.request(intent('claire'));actors.get('claire').visible=false;boot.cancel();await boot.request(intent('marc'));assert.equal(actors.get('marc'),first);assert.equal(actors.size,2);assert.deepEqual(f.events.filter(e=>e[0]==='compile').map(e=>e[1]),['marc','claire','marc']);assert.equal(boot.preparedCount(),2);
});
test('cancelled partially uploaded actor never uploads after the newer serialized job; unattached registry is evicted',async()=>{
 const f=fixture(),pause=gate(),entered=gate();let current='marc',yielded=false,clock=0;const res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}}),warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>clock+=7}),module={prepareOpticalLOD:async()=>{}};
 const a=f.actor('marc'),b=f.actor('claire'),old=warm(a,module,async()=>{if(!yielded){yielded=true;entered.resolve();await pause.promise;}},{character:'marc',isCurrent:()=>current==='marc'});await entered.promise;current='claire';const next=warm(b,module,async()=>{},{character:'claire',isCurrent:()=>current==='claire'});pause.resolve();assert.equal(await old,false);assert.equal(await next,true);const firstB=f.events.findIndex(e=>e[0]==='upload'&&e[1].startsWith('claire-'));assert(firstB>=0);assert.equal(f.events.slice(firstB).some(e=>e[0]==='upload'&&e[1].startsWith('marc-')),false);assert.equal(f.events.filter(e=>e[0]==='delete'&&e[1].startsWith('marc-')).length,EXPECTED);
});
test('new uploads wait for stale submitted shaders to settle, then evict its unactivated actor',async()=>{
 const f=fixture(),entered=gate(),release=gate();let current='marc';const compile=f.renderer.compile;f.renderer.compile=a=>{
  const materials=compile(a);
  if(a.userData.char==='marc'){
   const programs=[...materials].map(m=>f.renderer.properties.get(m).currentProgram.program);for(const p of programs)p.ready=false;
   entered.resolve();void release.promise.then(()=>{for(const p of programs)p.ready=true;f.events.push(['compile-finished','marc']);});
  }
  return materials;
 };
 const res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}}),warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>0}),module={prepareOpticalLOD:async()=>{}};
 const old=warm(f.actor('marc'),module,async()=>{},{character:'marc',isCurrent:()=>current==='marc'});await entered.promise;current='claire';const next=warm(f.actor('claire'),module,async()=>{},{character:'claire',isCurrent:()=>current==='claire'});await Promise.resolve();assert.equal(f.events.some(e=>e[0]==='upload'&&e[1].startsWith('claire-')),false);
 release.resolve();assert.equal(await old,false);assert.equal(await next,true);const done=f.events.findIndex(e=>e[0]==='compile-finished'),firstNew=f.events.findIndex(e=>e[0]==='upload'&&e[1].startsWith('claire-'));assert(done>=0&&done<firstNew);assert.equal(f.events.slice(firstNew).some(e=>e[0]==='upload'&&e[1].startsWith('marc-')),false);assert.equal(f.events.filter(e=>e[0]==='delete').length,EXPECTED);
});
test('a stale full-frame warm holds the serialized upload lease until its GPU callback settles',async()=>{
 const f=fixture(),entered=gate(),release=gate();let current='marc';
 const res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}}),warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>0,
  warmFrame:async(actor,module,{character,isCurrent})=>{
   assert.equal(character,actor.userData.char);assert.equal(module.tag,'actual-module');
   f.events.push(['frame-start',character]);
   if(character==='marc'){entered.resolve();await release.promise;assert.equal(isCurrent(),false);}
   f.events.push(['frame-finished',character]);return isCurrent();
  }}),module={tag:'actual-module',prepareOpticalLOD:async()=>{}};
 const a=f.actor('marc'),b=f.actor('claire'),old=warm(a,module,async()=>{},{character:'marc',isCurrent:()=>current==='marc'});
 await entered.promise;assert(f.events.findIndex(e=>e[0]==='compile')<f.events.findIndex(e=>e[0]==='frame-start'));
 current='claire';const next=warm(b,module,async()=>{},{character:'claire',isCurrent:()=>current==='claire'});
 await Promise.resolve();assert.equal(f.events.some(e=>e[0]==='upload'&&e[1].startsWith('claire-')),false);
 release.resolve();assert.equal(await old,false);assert.equal(await next,true);
 const finished=f.events.findIndex(e=>e[0]==='frame-finished'&&e[1]==='marc'),firstNew=f.events.findIndex(e=>e[0]==='upload'&&e[1].startsWith('claire-'));
 assert(finished>=0&&finished<firstNew);assert.equal(f.events.slice(firstNew).some(e=>e[0]==='upload'&&e[1].startsWith('marc-')),false);assert.equal(f.events.filter(e=>e[0]==='delete').length,EXPECTED);
});
test('a failed full-frame warm cannot cache a compiled actor and a retry executes the frame again',async()=>{
 for(const mode of ['false','throw']){
  const f=fixture(),res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}});let frames=0,actors=0;
  const warm=createSerializedActorWarmup({scene:f.scene,renderer:f.renderer,camera:{},residency:res,now:()=>0,warmFrame:async()=>{frames++;if(frames===1){if(mode==='throw')throw Error('actual frame failed');return false;}return true;}});
  const module={prepareCharacterSurfaces:async()=>({loaded:EXPECTED,expected:EXPECTED}),createHeroAsync:async c=>{actors++;return f.actor(c);},prepareOpticalLOD:async()=>{}};
  const boot=createPlayerBoot({loadModule:async()=>module,prepareScene:async()=>({cacheKey:'marina'}),compileActor:warm,yieldControl:async()=>{},activate:()=>{}});
  assert.equal(await boot.request(intent('marc')),null);assert.equal(boot.snapshot().phase,'error');assert.equal(frames,1);
  assert.ok(await boot.request(intent('marc')));assert.equal(frames,2);assert.equal(actors,1);assert.equal(f.events.filter(e=>e[0]==='compile').length,2);
 }
});
test('a stale boot compile never marks the retained actor compiled; cached return recompiles',async()=>{
 const entered=gate(),release=gate();let calls=0;const module={prepareCharacterSurfaces:async()=>({loaded:EXPECTED,expected:EXPECTED}),createHeroAsync:async()=>({})};
 const boot=createPlayerBoot({loadModule:async()=>module,compileActor:async(_a,_m,_y,{isCurrent})=>{calls++;if(calls===1){assert.equal(isCurrent(),true);entered.resolve();await release.promise;assert.equal(isCurrent(),false);}},activate:()=>{}});
 const old=boot.request(intent('marc'));await entered.promise;boot.cancel();release.resolve();assert.equal(await old,null);assert.ok(await boot.request(intent('marc')));assert.equal(calls,2);
});
test('false compile and current-epoch invalidation do not produce reusable compiled cache keys',async()=>{
 for(const invalidate of[false,true]){let calls=0,boot;const module={prepareCharacterSurfaces:async()=>({loaded:EXPECTED,expected:EXPECTED}),createHeroAsync:async()=>({})};boot=createPlayerBoot({loadModule:async()=>module,compileActor:async()=>{calls++;if(calls===1){if(invalidate){assert.equal(boot.invalidateGPUWarmth('marc'),true);return true;}return false;}return true;},activate:()=>{}});assert.equal(await boot.request(intent('marc')),null);assert.equal(boot.snapshot().phase,'error');assert.ok(await boot.request(intent('marc')));assert.equal(calls,2);}
});
test('false warm or epoch invalidation cannot cache compiledFor; a current retry recompiles',async()=>{
 for(const mode of['false','epoch']){let boot,calls=0;const g=gate(),entered=gate(),module={prepareCharacterSurfaces:async()=>({expected:EXPECTED,loaded:EXPECTED}),createHeroAsync:async()=>({})};boot=createPlayerBoot({loadModule:async()=>module,compileActor:async(_a,_m,_y,ctx)=>{calls++;assert.equal(ctx.character,'marc');assert.equal(ctx.isCurrent(),true);if(calls===1){entered.resolve();await g.promise;return mode==='false'?false:true;}return true;},activate:()=>{}});const first=boot.request(intent('marc'));await entered.promise;if(mode==='epoch')assert.equal(boot.invalidateGPUWarmth('marc'),true);g.resolve();assert.equal(await first,null);assert.equal(boot.snapshot().phase,'error');assert.ok(await boot.request(intent('marc')));assert.equal(calls,2);}
});

test('currentSrc and explicit sourceUrl preserve the exact profile canonical versioned card identities',()=>{
 const f=fixture(),a=f.actor('marc'),res=createActorCardResidency({renderProfile:SWIFT13_RENDER_PROFILE,scene:f.scene,baseURI,invalidateGPUWarmth:()=>{}});a.cards.hair.image.currentSrc=a.cards.hair.image.src;delete a.cards.hair.image.src;a.cards['face-color'].userData.sourceUrl=a.cards['face-color'].image.src;delete a.cards['face-color'].image.src;res.register('marc',a);res.markResident('marc');assert.equal(res.evictInactive('claire')[0].status,'GPU_CARDS_DISPOSED');assert.equal(f.events.filter(e=>e[0]==='delete').length,EXPECTED);
});

test('active Pixel14 has no external cards or fake uploads/invalidations; real voxel geometry owns its eviction',async()=>{
 assert.equal(activeRenderProfile.id,'pixel14-voxel-v1');assert.deepEqual(activeRenderProfile.textureKinds,[]);
 const scene=new THREE.Scene(),a=createPixelHero('marc'),b=createPixelHero('claire'),cardInvalidations=[],geometryInvalidations=[],disposals=[],compiles=[],frames=[];
 const meshes=[a,b].map(actor=>{const found=[];actor.traverse(object=>{if(object.isMesh)found.push(object);});assert.equal(found.length,1);assert.equal(actorMaterialTextures(actor).size,0);assert.equal(actorWarmTextures(actor).size,0);return found[0];});
 const arrays=meshes.map(mesh=>mesh.geometry.attributes.position.array);meshes.forEach((mesh,index)=>mesh.geometry.addEventListener('dispose',()=>disposals.push(index===0?'marc':'claire')));
 const card=createActorCardResidency({scene,baseURI,invalidateGPUWarmth:c=>cardInvalidations.push(c)});
 const geometry=createActorGeometryResidency({scene,invalidateGPUWarmth:c=>geometryInvalidations.push(c)});
 const properties=new WeakMap(),renderer={getContext:()=>({LINK_STATUS:1,isContextLost:()=>false,getProgramParameter:()=>true}),properties:{get:material=>properties.get(material)},initTexture(){throw Error('Pixel14 has no card upload');},compile(actor){const materials=new Set();actor.traverse(object=>{if(object.isMesh)for(const material of Array.isArray(object.material)?object.material:[object.material]){materials.add(material);properties.set(material,{currentProgram:{program:{},isReady:()=>true}});}});compiles.push(actor.userData.char);return materials;}};
 const warm=createSerializedActorWarmup({scene,renderer,camera:{},residency:card,secondaryResidency:geometry,now:()=>0,warmFrame:async actor=>{frames.push(actor.userData.char);return true;}}),module={prepareOpticalLOD:async()=>{}};
 for(const actor of[a,b,a])assert.equal(await warm(actor,module,async()=>{}),true);
 assert.deepEqual(cardInvalidations,[]);assert.deepEqual(card.inspect(),[{character:'marc',resident:false},{character:'claire',resident:false}]);assert.deepEqual(card.evictInactive('claire'),[]);
 assert.deepEqual(geometryInvalidations,['marc','claire']);assert.deepEqual(disposals,['marc','claire']);assert.deepEqual(compiles,['marc','claire','marc']);assert.deepEqual(frames,compiles);
 for(let index=0;index<meshes.length;index++){assert.equal(meshes[index].geometry.attributes.position.array,arrays[index]);assert(arrays[index].length>0);}
});

test('a zero-card profile does not assume ownership of unrelated old actor texture allocations',()=>{
 const f=fixture(),a=f.actor('marc'),invalidations=[],res=createActorCardResidency({scene:f.scene,baseURI,invalidateGPUWarmth:c=>invalidations.push(c)});
 res.register('marc',a);res.markResident('marc');assert.deepEqual(res.evictInactive('claire'),[]);assert.deepEqual(f.events,[]);assert.deepEqual(invalidations,[]);assert.equal(actorMaterialTextures(a).size,EXPECTED+1);
});

test('card residency validates an explicit profile and snapshots its expected parts',()=>{
 for(const change of[p=>p.textureKinds.push('hair'),p=>p.characterIds=['unknown'],p=>{p.mode='toon';p.textureKinds=[];},p=>p.extra=true]){
  const p=structuredClone(activeRenderProfile);change(p);assert.throws(()=>createActorCardResidency({renderProfile:p}),/Invalid character render profile/);
 }
 const f=fixture(),profile=structuredClone(SWIFT13_RENDER_PROFILE),a=f.actor('marc'),invalidations=[],res=createActorCardResidency({renderProfile:profile,scene:f.scene,baseURI,invalidateGPUWarmth:c=>invalidations.push(c)});
 profile.textureKinds.length=0;profile.characterIds.length=0;res.register('marc',a);res.markResident('marc');assert.equal(res.evictInactive('claire')[0].status,'GPU_CARDS_DISPOSED');assert.equal(f.events.filter(event=>event[0]==='delete').length,EXPECTED);assert.deepEqual(invalidations,['marc']);
});
