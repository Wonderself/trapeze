import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const sha256 = body => createHash('sha256').update(body).digest('hex');
export const PUBLIC_ROUTES = ['', '2d/', '3d/', '3d/showcase.html', 'showcase.html', 'trapeze-stars-v1.html', 'trapeze-stars-v2.html', 'trapeze-city-v3.html'];
const characterPath = /^textures\/characters\/[^/]+\.webp$/;
const plainPath = route => typeof route === 'string' && !route.startsWith('/') && !route.includes('..') && !/[:?#%\\]/.test(route) && !route.split('/').some(part => part.startsWith('.'));
function offlineRoute(route) {
  if (typeof route !== 'string') return false;
  const url = new URL(route, 'https://asset.invalid/'),pathname = route.split('?')[0];
  if (!plainPath(pathname) || !pathname || url.hash || url.origin !== 'https://asset.invalid' || url.pathname !== '/' + pathname) return false;
  const query = [...url.searchParams];
  return characterPath.test(pathname) ? query.length === 1 && query[0][0] === 'v' && /^[a-f0-9]{12}$/.test(query[0][1]) && route === pathname + '?v=' + query[0][1] : !route.includes('?') && query.length === 0;
}
async function textureAssets(root, directory='textures') {
  let entries;
  try { entries=await readdir(path.join(root,directory),{withFileTypes:true}); }
  catch(error) { if(error.code==='ENOENT')return [];throw error; }
  return (await Promise.all(entries.map(entry=>entry.isDirectory()
    ?textureAssets(root,path.posix.join(directory,entry.name)):[path.posix.join(directory,entry.name)]))).flat().sort();
}
/** Preserve the main file inventory and verify every exact offline URL too. */
export async function buildPublicManifest(root, commit = process.env.GITHUB_SHA || 'manual') {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  const bundle = html.match(/src="\.\/assets\/([^"\s/]+\.js)"/)?.[1];
  if (!bundle) throw new Error('Entry bundle is missing from built artifact');
  const bundles = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"\s/]+\.(?:js|css))"/g)].map(m => m[1]);
  const assets = [...new Set([...bundles, ...await textureAssets(root,'assets'), ...await textureAssets(root), ...await textureAssets(root,'audio'), ...await textureAssets(root,'models'), ...await textureAssets(root,'licenses'), 'precache-assets.json', 'sky/coastal-dusk.webp', 'fonts/display.woff2', 'fonts/interface.woff2', 'sw.js', 'manifest.json', '3d/sw.js', '2d/sw.js', '3d/manifest.json', '2d/manifest.json'])];
  const files = [...PUBLIC_ROUTES.map(route=>({route,file:!route?'index.html':route.endsWith('/')?route+'index.html':route,status:200})),
    ...assets.map(route=>({route,file:route,status:200})),{route:'definitely-missing',file:'404.html',status:404}];
  const precache = JSON.parse(await readFile(path.join(root,'precache-assets.json'),'utf8'));
  if (precache.version !== 2 || !/^[a-f0-9]{12}$/.test(precache.buildId) || !Array.isArray(precache.assets) || !Array.isArray(precache.welcome) ||
      new Set(precache.assets).size !== precache.assets.length || precache.assets.some(asset => typeof asset !== 'string' || !asset.startsWith('./') || !offlineRoute(asset.slice(2))) ||
      precache.welcome.some(asset => !precache.assets.includes(asset))) throw new Error('Invalid public offline inventory');
  for (const asset of precache.assets) if (characterPath.test(asset.slice(2).split('?')[0]) && new URL(asset,'https://asset.invalid/').searchParams.get('v') !== precache.buildId) throw new Error('Offline atlas URL belongs to another build');
  const offline = await Promise.all(precache.assets.map(async asset => {
    const route=asset.slice(2),file=new URL(asset,'https://asset.invalid/').pathname.slice(1);
    return {route,status:200,sha256:sha256(await readFile(path.join(root,file)))};
  }));
  return {version:3,commit,offlineBuildId:precache.buildId,routes:PUBLIC_ROUTES.length,assets:assets.length,files:await Promise.all(files.map(async row=>({route:row.route,status:row.status,sha256:sha256(await readFile(path.join(root,row.file)))}))),offline};
}
export function parsePublicManifest(value) {
  const m=typeof value==='string'?JSON.parse(value):value;
  const validHash = row => /^[a-f0-9]{64}$/.test(row.sha256);
  if(m?.version!==3 || typeof m.commit!=='string' || !/^[a-f0-9]{12}$/.test(m.offlineBuildId) || !Array.isArray(m.files) || !Array.isArray(m.offline) || !m.offline.length || m.routes!==PUBLIC_ROUTES.length || (m.assets<12||m.assets>64) || m.files.length!==m.routes+m.assets+1 ||
    new Set(m.files.map(r=>r.route)).size!==m.files.length || m.files.some(r=>!plainPath(r.route)||![200,404].includes(r.status)||!validHash(r)) ||
    new Set(m.offline.map(r=>r.route)).size!==m.offline.length || m.offline.some(r=>r.status!==200||!offlineRoute(r.route)||!validHash(r)) ||
    m.offline.filter(r=>characterPath.test(r.route.split('?')[0])).some(r=>new URL(r.route,'https://asset.invalid/').searchParams.get('v')!==m.offlineBuildId) ||
    [...PUBLIC_ROUTES,'precache-assets.json','sky/coastal-dusk.webp','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json'].some(route=>!m.files.some(r=>r.route===route&&r.status===200)) || !m.files.some(r=>r.route==='definitely-missing'&&r.status===404)) throw new Error('Invalid built-site public manifest');
  return m;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) console.log(JSON.stringify(await buildPublicManifest(path.resolve(process.argv[2]||'_site'))));
