import { cp, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const outputIndex = args.indexOf('--output');
const requestedOutput = outputIndex >= 0 ? args[outputIndex + 1] : '_site';
if (!requestedOutput) throw new Error('--output requires a directory');
const output = path.resolve(root, requestedOutput);
const sync3d = args.includes('--sync-3d');
const dist = path.join(root, 'game3d', 'dist');
if (!existsSync(path.join(dist, 'index.html'))) throw new Error('Build game3d first');
const protectedTargets = ['','2d','3d','game3d','docs','tools','assets'].map(dir=>path.join(root,dir));
if (!output.startsWith(`${root}${path.sep}`) || protectedTargets.includes(output)) throw new Error(`Unsafe output directory: ${output}`);

// The tracked snapshot remains usable on the existing static mirror. Pages uses
// the isolated artifact below: one game at the root, never a version selector.
if (sync3d) {
  const target = path.join(root, '3d');
  const temporary = `${target}.next-${process.pid}`;
  await rm(temporary, {recursive:true, force:true});
  await cp(dist, temporary, {recursive:true});
  await rm(target, {recursive:true, force:true});
  await rename(temporary, target);
}
await rm(output, {recursive:true, force:true});
await cp(dist, output, {recursive:true});
for (const file of ['404.html','robots.txt','sitemap.xml']) await cp(path.join(root,file), path.join(output,file));

export function redirectPage(target) {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${target}"><title>Trapeze Stars</title><script>location.replace(new URL(${JSON.stringify(target)},location.href).href+location.search+location.hash)</script><body><a href="${target}">Play Trapeze Stars</a></body></html>`;
}
const aliases = new Map([
  ['2d/index.html','../'],['3d/index.html','../'],['3d/showcase.html','../'],
  ['showcase.html','./'],['trapeze-stars-v1.html','./'],['trapeze-stars-v2.html','./'],['trapeze-city-v3.html','./'],
]);
for (const [file,target] of aliases) {
  await mkdir(path.dirname(path.join(output,file)),{recursive:true});
  await writeFile(path.join(output,file), redirectPage(target));
}
// Installed old PWAs still update their original worker URLs. Move their
// windows to the single game, retire their caches and release their old scope.
const migrationWorker = `/* Trapeze Stars: migrate an old installation to the single game. */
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
`;
for (const scope of ['2d','3d']) {
  await writeFile(path.join(output,scope,'sw.js'),migrationWorker);
  // Keep the install identity and icons readable during an existing app update.
  const legacyManifest = JSON.parse(await readFile(path.join(dist,'manifest.json'),'utf8'));
  legacyManifest.id = './'; // preserve the old start_url-based installed identity
  legacyManifest.start_url = '../';
  legacyManifest.scope = '../'; // keep the root game inside the updated app scope
  await writeFile(path.join(output,scope,'manifest.json'),JSON.stringify(legacyManifest,null,2)+'\n');
  for (const icon of ['icon-192.png','icon-512.png','favicon.svg']) await cp(path.join(dist,icon),path.join(output,scope,icon));
}
await writeFile(path.join(output,'.nojekyll'),'');
console.log(JSON.stringify({output,game:'Trapeze Stars',entry:'/',legacyAliases:aliases.size,synced3d:sync3d}));
