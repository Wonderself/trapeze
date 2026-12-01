/* Trapeze Stars — welcome first; the game is cached after voluntary Play. */
const CACHE_PREFIX = 'trapeze-stars-';
const LEGACY_CACHES = new Set(['trapeze3d-v2', 'trapeze-stars-v2']);
const BUILD_ID = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = CACHE_PREFIX + BUILD_ID;
const MANIFEST_URL = new URL('./precache-assets.json', self.location.href).href;
const READY_URL = new URL('./__offline_game_ready__?v=' + encodeURIComponent(BUILD_ID), self.location.href).href;
// Classic worker stays self-contained; the registry CPU test binds this exact
// active list to the pure character render profile. No engine module is loaded.
const CHARACTER_RENDER_PROFILE='pixel14-voxel-v1';
const CHARACTER_TEXTURE_KINDS=[];
const PACK_IDS=['welcome','shared','character:marc','character:claire','environment:marina','environment:airshow','environment:regatta'];
const packReadyURL=id=>new URL('./__offline_pack_ready__?v='+encodeURIComponent(BUILD_ID)+'&pack='+encodeURIComponent(id),self.location.href).href;
const downloads = new Map();
let manifestPromise, warming;
const assetURL = asset => new URL(asset, self.location.href).href;
const validAsset = asset => typeof asset === 'string' && asset.startsWith('./') && !/[#:%\\]/.test(asset) && !asset.slice(2).split('?')[0].split('/').some(part=>!part||part.startsWith('.'));

function validateManifest(manifest) {
  if (manifest.version !== 2 || manifest.buildId !== BUILD_ID || !Array.isArray(manifest.assets) || !Array.isArray(manifest.welcome) ||
      manifest.assets.some(asset => !validAsset(asset)) || manifest.welcome.some(asset => !validAsset(asset) || !manifest.assets.includes(asset)) ||
      new Set(manifest.assets).size !== manifest.assets.length || new Set(manifest.welcome).size !== manifest.welcome.length ||
      !manifest.welcome.includes('./index.html')||manifest.packsVersion!==1||!Array.isArray(manifest.packOrder)||!manifest.packs||
      manifest.packOrder.length!==PACK_IDS.length||new Set(manifest.packOrder).size!==PACK_IDS.length||Object.keys(manifest.packs).length!==PACK_IDS.length||PACK_IDS.some(id=>!manifest.packOrder.includes(id)||!manifest.packs[id])) throw new Error('Invalid two-stage offline manifest');
  const activeTextures=new Set(['marc','claire'].flatMap(character=>CHARACTER_TEXTURE_KINDS.map(kind=>`./textures/characters/${character}-${kind}.webp?v=${BUILD_ID}`)));
  if(manifest.assets.some(asset=>/^\.\/textures\/characters\/[^/?]+\.webp(?:\?|$)/.test(asset)&&!activeTextures.has(asset)))throw Error('Inactive or off-build character texture');
  if(CHARACTER_RENDER_PROFILE==='pixel14-voxel-v1'&&manifest.assets.some(asset=>['./textures/characters/atlas-provenance.json','./licenses/child-cast.json','./licenses/sport-textiles.json'].includes(asset)))throw Error('Historical character provenance entered Pixel14 delivery');
  const owners=new Set();
  for(const[id,pack]of Object.entries(manifest.packs)){
    if(!Array.isArray(pack.assets)||!Array.isArray(pack.dependsOn)||new Set(pack.assets).size!==pack.assets.length||
       pack.assets.some(asset=>!manifest.assets.includes(asset)||owners.has(asset))||pack.dependsOn.some(dep=>!manifest.packs[dep]||manifest.packOrder.indexOf(dep)>=manifest.packOrder.indexOf(id)))throw Error('Invalid pack dependency '+id);
    for(const asset of pack.assets)owners.add(asset);
    const dependencies=id==='welcome'?[]:id==='shared'?['welcome']:['shared'];
    if(pack.dependsOn.length!==dependencies.length||dependencies.some(dep=>!pack.dependsOn.includes(dep))||(id==='welcome'||id==='shared')&&pack.kind!==id)throw Error('Invalid pack kind '+id);
    if(id.startsWith('character:')){
      const character=id.slice(10),kinds=CHARACTER_TEXTURE_KINDS;
      if(CHARACTER_RENDER_PROFILE==='pixel14-voxel-v1'&&(pack.renderProfile!==CHARACTER_RENDER_PROFILE||pack.geometryKind!=='pixel14-voxel-character-recipes'||kinds.length!==0))throw Error('Invalid Pixel14 character profile '+id);
      if(CHARACTER_RENDER_PROFILE!=='pixel14-voxel-v1'&&pack.renderProfile!==undefined)throw Error('Unknown character render profile '+id);
      if(pack.kind!=='character'||pack.character!==character||pack.expectedTextures!==kinds.length||!Array.isArray(pack.textureAssets)||pack.textureAssets.length!==kinds.length||!Array.isArray(pack.geometryAssets)||pack.geometryAssets.length!==1||pack.assets.length!==kinds.length+pack.geometryAssets.length||
        !new RegExp(`^\\./assets/(?:redeploy-)?character-${character}-[A-Za-z0-9_-]+\\.js$`).test(pack.geometryAssets[0])||!pack.assets.includes(pack.geometryAssets[0])||
        kinds.some(kind=>!pack.textureAssets.includes(`./textures/characters/${character}-${kind}.webp?v=${BUILD_ID}`))||pack.textureAssets.some(asset=>!pack.assets.includes(asset)))throw Error('Invalid character pack '+id);
    }else if(id.startsWith('environment:')){
      const environment=id.slice(12),requirements=pack.requirements;
      const cartoon=requirements?.surfaceProfile==='swift13-cartoon-albedo-v1';
      if(requirements?.surfaceProfile&&!cartoon)throw Error('Unknown environment surface profile '+id);
      if(pack.kind!=='environment'||pack.environment!==environment||!requirements||!pack.assets.includes(requirements.sky)||!pack.assets.includes(requirements.lighting)||
        !Array.isArray(requirements.surfaces)||requirements.surfaces.length!==(cartoon?(environment==='marina'?3:1):(environment==='marina'?9:3))||new Set(requirements.surfaces).size!==requirements.surfaces.length||requirements.surfaces.some(asset=>!pack.assets.includes(asset))||requirements.preview&&!pack.assets.includes(requirements.preview)||requirements.proceduralGeometry!==true)throw Error('Invalid environment pack '+id);
      if(cartoon){
        const surfaces=requirements.surfaces;
        const correct=environment==='marina'?['stone','stucco','timber'].every(surface=>surfaces.includes(`./textures/coast/${surface}-albedo.webp`)):
          new RegExp(`^\\./textures/geology/${environment}-albedo-[a-f0-9]+\\.webp$`).test(surfaces[0]);
        if(!correct||pack.materialProfile!==requirements.surfaceProfile||requirements.surfaceMaterialType!=='MeshStandardMaterial'||JSON.stringify(requirements.surfaceKinds)!=='["albedo"]'||
          manifest.assets.some(asset=>/^\.\/textures\/(?:coast|geology)\/[^/]+-(?:normal|arm|orm)(?:-[a-f0-9]+)?\.webp(?:\?|$)/.test(asset)))throw Error('Invalid cartoon surface dependencies '+id);
      }
    }
  }
  if(owners.size!==manifest.assets.length||manifest.assets.some(asset=>!owners.has(asset))||manifest.packs.welcome.assets.length!==manifest.welcome.length||manifest.welcome.some(asset=>!manifest.packs.welcome.assets.includes(asset)))throw Error('Offline pack coverage mismatch');
  return manifest;
}
async function getManifest(fresh = false) {
  if (!manifestPromise || fresh) manifestPromise = (async () => {
    const cache = await caches.open(CACHE);
    const response = !fresh && await cache.match(MANIFEST_URL) || await fetch(MANIFEST_URL, {cache:'reload'});
    if (!response.ok) throw new Error('Unable to load offline manifest');
    const manifest = validateManifest(await response.clone().json());
    await cache.put(MANIFEST_URL, response.clone());
    return manifest;
  })().catch(error => { manifestPromise = null; throw error; });
  return manifestPromise;
}
async function fetchAndRemember(request,{priority='auto'}={}) {
  const key = request.url;
  if (!downloads.has(key)) downloads.set(key, (async () => {
    const response = await fetch(request,{priority});
    if (response.ok) await (await caches.open(CACHE)).put(request, response.clone());
    return response;
  })().finally(() => downloads.delete(key)));
  return (await downloads.get(key)).clone();
}
async function cacheAssets(assets,{background=false}={}) {
  const cache = await caches.open(CACHE); let next = 0,failure=null;
  // Drain every in-flight worker before rejecting. A retry can never overlap
  // orphaned pools from a previous failed Promise.all.
  const workers=Array.from({length:Math.min(background?3:2, assets.length)}, async () => {
    while (!failure&&next < assets.length) {
      const asset = assets[next++], request = new Request(assetURL(asset), {cache:'reload'});
      try{
        if (await cache.match(request)) continue;
        const response = await fetchAndRemember(request,{priority:background?'low':'auto'});
        if (!response.ok) throw new Error('Unable to cache ' + asset + ': ' + response.status);
      }catch(error){failure=failure||error;}
    }
  });
  await Promise.allSettled(workers);if(failure)throw failure;
}
async function retireOldCaches() {
  await Promise.all((await caches.keys()).filter(key =>
    key.startsWith(CACHE_PREFIX) && key !== CACHE || key.startsWith('trapeze-2d-') || key.startsWith('trapeze-3d-') || LEGACY_CACHES.has(key)
  ).map(key => caches.delete(key)));
}
async function cachedPack(cache,id,pack){
  if(!await cache.match(packReadyURL(id)))return false;
  const found=await Promise.all(pack.assets.map(asset=>cache.match(assetURL(asset))));return found.every(Boolean);
}
function preparationOrder(manifest,priority={}){
 const result=[],visit=id=>{if(!manifest.packs[id]||result.includes(id))return;for(const dep of manifest.packs[id].dependsOn)visit(dep);result.push(id);};
 visit('character:'+priority.character);visit('environment:'+priority.environment);for(const id of manifest.packOrder)visit(id);return result;
}
async function prepareGame(priority={},notify=()=>{}) {
  if (warming) return warming;
  warming = (async () => {
    const cache = await caches.open(CACHE), manifest = await getManifest();
    const completed=[];
    for(const id of preparationOrder(manifest,priority)){
      const pack=manifest.packs[id];
      if(!await cachedPack(cache,id,pack)){
        if(cache.delete)await cache.delete(READY_URL);
        await cacheAssets(pack.assets,{background:true});
        await cache.put(packReadyURL(id),new Response(JSON.stringify({buildId:BUILD_ID,pack:id,assets:pack.assets.length,kind:'byte-cache'}),{headers:{'content-type':'application/json'}}));
      }
      completed.push(id);notify({type:'TRAPEZE_PACK_READY',buildId:BUILD_ID,pack:id,completed:[...completed],kind:'byte-cache'});
    }
    await cache.put(READY_URL,new Response(JSON.stringify({buildId:BUILD_ID,assets:manifest.assets.length,packs:completed,kind:'byte-cache'}),{headers:{'content-type':'application/json'}}));
    // Keep an old installed release intact until the whole new release is ready.
    await retireOldCaches();
    return {type:'TRAPEZE_GAME_READY',buildId:BUILD_ID,assets:manifest.assets.length,packs:completed,kind:'byte-cache'};
  })().finally(() => { warming = null; });
  return warming;
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const manifest = await getManifest(true);
  await cacheAssets(manifest.welcome);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const cache=await caches.open(CACHE);
  if(await cache.match(READY_URL)){
    const manifest=await getManifest(),complete=await Promise.all(manifest.packOrder.map(id=>cachedPack(cache,id,manifest.packs[id])));
    if(complete.every(Boolean))await retireOldCaches();
  }
  await self.clients.claim();
})()));
self.addEventListener('message', event => {
  if (event.data?.type !== 'TRAPEZE_PREPARE_GAME' || event.data.buildId !== BUILD_ID) return;
  const reply = value => { if (event.ports?.[0]) {event.ports[0].postMessage(value);if(value.type!=='TRAPEZE_PACK_READY')event.ports[0].close?.();} else event.source?.postMessage(value); };
  event.waitUntil(prepareGame(event.data.priority,reply).then(reply, error => reply({type:'TRAPEZE_GAME_UNAVAILABLE',buildId:BUILD_ID,error:error.message,kind:'byte-cache'})));
});
async function networkFirst(request) {
  try {
    const response=await fetch(request);
    if(response.ok){
      const html=await response.clone().text(),match=html.match(/<meta\s+name=["']trapeze-build["']\s+content=["']([^"']+)["']/i);
      // An older controller may serve a newly published welcome over the
      // network. Never overwrite its complete old HTML with that new release
      // before the replacement's own cache has become complete.
      if(match?.[1]===BUILD_ID)await(await caches.open(CACHE)).put(request,response.clone());
    }
    return response;
  }
  catch {
    // A new welcome must never fall back to an old HTML/new-main mixture.
    const cache = await caches.open(CACHE);
    return await cache.match(request) || await cache.match(assetURL('./index.html'));
  }
}
async function cacheFirst(request) {
  const current = await (await caches.open(CACHE)).match(request);
  if (current) return current;
  try { return await fetchAndRemember(request); }
  catch {
    // Exact immutable URLs keep an already open old client usable while the
    // new release prepares. Character atlases include their own build query.
    const previous = await caches.match(request);
    if (previous) return previous;
    throw new Error('This game asset is not available offline yet');
  }
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate' || event.request.destination === 'document') event.respondWith(networkFirst(event.request));
  else if (new URL(event.request.url).origin === self.location.origin) event.respondWith(cacheFirst(event.request));
});
