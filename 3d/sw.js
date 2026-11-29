/* Trapeze Stars 3D — offline service worker. */
const CACHE_PREFIX = 'trapeze-stars-';
const LEGACY_CACHES = new Set(['trapeze3d-v2', 'trapeze-stars-v2']);
const BUILD_ID = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = `${CACHE_PREFIX}${BUILD_ID}`;
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './favicon.svg',
  './sky/coastal-dusk.webp',
  './fonts/display.woff2',
  './fonts/interface.woff2'
];

async function precache() {
  const cache = await caches.open(CACHE);
  // Face maps are real local image assets. Discover them from this exact build
  // and fetch fresh bytes before retiring an existing installed game's cache.
  const manifestUrl = new URL('./precache-assets.json', self.location.href).href;
  const manifestResponse = await fetch(manifestUrl, {cache:'reload'});
  if (!manifestResponse.ok) throw new Error('Unable to precache character asset manifest');
  const manifest = await manifestResponse.clone().json();
  if (manifest.version !== 1 || !Array.isArray(manifest.assets) || manifest.assets.some(asset =>
    typeof asset !== 'string' || !asset.startsWith('./') || asset.includes('..') || asset.includes(':'))) {
    throw new Error('Invalid offline asset manifest');
  }
  await cache.put(manifestUrl, manifestResponse);
  const publicAssets = [...new Set([...ASSETS,...manifest.assets])];
  await cache.addAll(publicAssets.map(asset => new Request(new URL(asset,self.location.href),{cache:'reload'})));

  // Vite gives the application bundle a content hash. Cache that exact file
  // before activating the new worker; otherwise activation could delete the
  // previous cache while the fresh HTML points at an asset not yet available
  // offline.
  const indexUrl = new URL('./index.html', self.location.href).href;
  // index.html was just fetched with cache:'reload' by addAll above.
  const response = (await cache.match(indexUrl)) || await fetch(indexUrl, { cache: 'reload' });
  if (!response.ok) throw new Error(`Unable to precache ${indexUrl}: ${response.status}`);
  await cache.put(indexUrl, response.clone());
  const html = await response.text();
  const assetPaths = [...html.matchAll(/(?:src|href)=["']([^"']*assets\/[^"'?#]+\.(?:js|css))(?:[?#][^"']*)?["']/g)]
    .map(match => new URL(match[1], indexUrl).href);
  const precached=new Set(publicAssets.map(asset=>new URL(asset,self.location.href).href));
  const missing=[...new Set(assetPaths)].filter(url=>!precached.has(url));
  if(missing.length)await cache.addAll(missing);
}

self.addEventListener('install', event => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => (key.startsWith(CACHE_PREFIX) && key !== CACHE) || key.startsWith('trapeze-2d-') || key.startsWith('trapeze-3d-') || LEGACY_CACHES.has(key))
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

async function remember(request, response) {
  if (response && response.ok && new URL(request.url).origin === self.location.origin) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  try {
    return await remember(request, await fetch(request));
  } catch {
    return (await caches.match(request)) || caches.match('./index.html');
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  return remember(request, await fetch(request));
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(networkFirst(event.request));
    return;
  }
  if (new URL(event.request.url).origin === self.location.origin) {
    event.respondWith(cacheFirst(event.request));
  }
});
