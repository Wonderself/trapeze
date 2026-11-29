/* Trapeze Stars — welcome first; the game is cached after voluntary Play. */
const CACHE_PREFIX = 'trapeze-stars-';
const LEGACY_CACHES = new Set(['trapeze3d-v2', 'trapeze-stars-v2']);
const BUILD_ID = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = CACHE_PREFIX + BUILD_ID;
const MANIFEST_URL = new URL('./precache-assets.json', self.location.href).href;
const READY_URL = new URL('./__offline_game_ready__?v=' + encodeURIComponent(BUILD_ID), self.location.href).href;
const downloads = new Map();
let manifestPromise, warming;
const assetURL = asset => new URL(asset, self.location.href).href;
const validAsset = asset => typeof asset === 'string' && asset.startsWith('./') && !asset.includes('..') && !asset.includes(':');

function validateManifest(manifest) {
  if (manifest.version !== 2 || manifest.buildId !== BUILD_ID || !Array.isArray(manifest.assets) || !Array.isArray(manifest.welcome) ||
      manifest.assets.some(asset => !validAsset(asset)) || manifest.welcome.some(asset => !validAsset(asset) || !manifest.assets.includes(asset)) ||
      new Set(manifest.assets).size !== manifest.assets.length || new Set(manifest.welcome).size !== manifest.welcome.length ||
      !manifest.welcome.includes('./index.html')) throw new Error('Invalid two-stage offline manifest');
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
async function fetchAndRemember(request) {
  const key = request.url;
  if (!downloads.has(key)) downloads.set(key, (async () => {
    const response = await fetch(request);
    if (response.ok) await (await caches.open(CACHE)).put(request, response.clone());
    return response;
  })().finally(() => downloads.delete(key)));
  return (await downloads.get(key)).clone();
}
async function cacheAssets(assets) {
  const cache = await caches.open(CACHE); let next = 0;
  await Promise.all(Array.from({length:Math.min(4, assets.length)}, async () => {
    while (next < assets.length) {
      const asset = assets[next++], request = new Request(assetURL(asset), {cache:'reload'});
      if (await cache.match(request)) continue;
      const response = await fetchAndRemember(request);
      if (!response.ok) throw new Error('Unable to cache ' + asset + ': ' + response.status);
    }
  }));
}
async function retireOldCaches() {
  await Promise.all((await caches.keys()).filter(key =>
    key.startsWith(CACHE_PREFIX) && key !== CACHE || key.startsWith('trapeze-2d-') || key.startsWith('trapeze-3d-') || LEGACY_CACHES.has(key)
  ).map(key => caches.delete(key)));
}
async function prepareGame() {
  if (warming) return warming;
  warming = (async () => {
    const cache = await caches.open(CACHE), manifest = await getManifest();
    if (!await cache.match(READY_URL)) {
      await cacheAssets(manifest.assets);
      await cache.put(READY_URL, new Response(JSON.stringify({buildId:BUILD_ID,assets:manifest.assets.length}), {headers:{'content-type':'application/json'}}));
    }
    // Keep an old installed release intact until the whole new release is ready.
    await retireOldCaches();
    return {type:'TRAPEZE_GAME_READY',buildId:BUILD_ID,assets:manifest.assets.length};
  })().finally(() => { warming = null; });
  return warming;
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const manifest = await getManifest(true);
  await cacheAssets(manifest.welcome);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  if (await (await caches.open(CACHE)).match(READY_URL)) await retireOldCaches();
  await self.clients.claim();
})()));
self.addEventListener('message', event => {
  if (event.data?.type !== 'TRAPEZE_PREPARE_GAME' || event.data.buildId !== BUILD_ID) return;
  const reply = value => { if (event.ports?.[0]) event.ports[0].postMessage(value); else event.source?.postMessage(value); };
  event.waitUntil(prepareGame().then(reply, error => reply({type:'TRAPEZE_GAME_UNAVAILABLE',buildId:BUILD_ID,error:error.message})));
});
async function networkFirst(request) {
  try { return await fetchAndRemember(request); }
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
