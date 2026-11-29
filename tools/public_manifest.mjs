import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const sha256 = body => createHash('sha256').update(body).digest('hex');
export const PUBLIC_ROUTES = ['', '2d/', '3d/', '3d/showcase.html', 'showcase.html', 'trapeze-stars-v1.html', 'trapeze-stars-v2.html', 'trapeze-city-v3.html'];
async function textureAssets(root, directory='textures') {
  let entries;
  try { entries=await readdir(path.join(root,directory),{withFileTypes:true}); }
  catch(error) { if(error.code==='ENOENT')return [];throw error; }
  return (await Promise.all(entries.map(entry=>entry.isDirectory()
    ?textureAssets(root,path.posix.join(directory,entry.name)):[path.posix.join(directory,entry.name)]))).flat().sort();
}
/** Compare the single game, its compatibility routes and exact built JS bytes. */
export async function buildPublicManifest(root, commit = process.env.GITHUB_SHA || 'manual') {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  const bundle = html.match(/src="\.\/assets\/([^"\s/]+\.js)"/)?.[1];
  if (!bundle) throw new Error('Entry bundle is missing from built artifact');
  const bundles = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"\s/]+\.(?:js|css))"/g)].map(m => m[1]);
  const assets = [...new Set([...bundles, ...await textureAssets(root,'assets'), ...await textureAssets(root), ...await textureAssets(root,'audio'), ...await textureAssets(root,'models'), ...await textureAssets(root,'licenses'), 'precache-assets.json', 'sky/coastal-dusk.webp', 'fonts/display.woff2', 'fonts/interface.woff2', 'sw.js', 'manifest.json', '3d/sw.js', '2d/sw.js', '3d/manifest.json', '2d/manifest.json'])];
  const files = [...PUBLIC_ROUTES.map(route=>({route,file:!route?'index.html':route.endsWith('/')?`${route}index.html`:route,status:200})),
    ...assets.map(route=>({route,file:route,status:200})),{route:'definitely-missing',file:'404.html',status:404}];
  return {version:2,commit,routes:PUBLIC_ROUTES.length,assets:assets.length,files:await Promise.all(files.map(async row=>({route:row.route,status:row.status,sha256:sha256(await readFile(path.join(root,row.file)))})))};
}
export function parsePublicManifest(value) {
  const m=typeof value==='string'?JSON.parse(value):value;
  if(m?.version!==2 || typeof m.commit!=='string' || !Array.isArray(m.files) || m.routes!==PUBLIC_ROUTES.length || (m.assets<12||m.assets>64) || m.files.length!==m.routes+m.assets+1 ||
    new Set(m.files.map(r=>r.route)).size!==m.files.length || m.files.some(r=>typeof r.route!=='string'||r.route.startsWith('/')||r.route.includes('..')||r.route.includes(':')||![200,404].includes(r.status)||!/^[a-f0-9]{64}$/.test(r.sha256)) ||
    [...PUBLIC_ROUTES,'precache-assets.json','sky/coastal-dusk.webp','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json'].some(route=>!m.files.some(r=>r.route===route&&r.status===200)) || !m.files.some(r=>r.route==='definitely-missing'&&r.status===404)) throw new Error('Invalid built-site public manifest');
  return m;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) console.log(JSON.stringify(await buildPublicManifest(path.resolve(process.argv[2]||'_site'))));
