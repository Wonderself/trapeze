/* Trapeze Stars: migrate an old installation to the single game. */
const root = new URL('../', self.location.href).href;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(name => name.startsWith('trapeze-2d-') || name.startsWith('trapeze-3d-') || ['trapeze-stars-v2','trapeze3d-v2'].includes(name)).map(name => caches.delete(name)));
  await self.clients.claim();
  for (const client of await self.clients.matchAll({type:'window'})) if (client.url.startsWith(new URL('./', self.location.href).href)) await client.navigate(root);
  await self.registration.unregister();
})()));
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') event.respondWith(Promise.resolve(Response.redirect(root, 302)));
});
