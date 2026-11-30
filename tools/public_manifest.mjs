import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const sha256 = body => createHash('sha256').update(body).digest('hex');
export const PUBLIC_ROUTES = ['', '2d/', '3d/', '3d/showcase.html', 'showcase.html', 'trapeze-stars-v1.html', 'trapeze-stars-v2.html', 'trapeze-city-v3.html'];
// Structural/output-safety limits, not download or GPU-memory budgets. Three
// authored biome packs and local decoders may legitimately exceed the former
// 64-file ceiling. The current CI passes each manifest in one environment
// variable: leave margin below Linux's 128KiB per-string execve limit.
export const PUBLIC_MANIFEST_LIMITS = Object.freeze({assets:512,offline:512,bytes:96*1024});
export const ENVIRONMENT_IDS=Object.freeze(['marina','airshow','regatta']);
const atmosphereProvenance='textures/environments/provenance.json';
const characterPath = /^textures\/characters\/[^/]+\.webp$/;
const plainPath = route => typeof route === 'string' && !route.startsWith('/') && !route.includes('..') && !/[:?#%\\]/.test(route) && !route.split('/').some(part => part.startsWith('.'));
function offlineRoute(route) {
  if (typeof route !== 'string') return false;
  const url = new URL(route, 'https://asset.invalid/'),pathname = route.split('?')[0];
  if (!plainPath(pathname) || !pathname || url.hash || url.origin !== 'https://asset.invalid' || url.pathname !== '/' + pathname) return false;
  const query = [...url.searchParams];
  return characterPath.test(pathname) ? query.length === 1 && query[0][0] === 'v' && /^[a-f0-9]{12}$/.test(query[0][1]) && route === pathname + '?v=' + query[0][1] : !route.includes('?') && query.length === 0;
}
async function publicFiles(root, directory='') {
  const entries=await readdir(path.join(root,directory),{withFileTypes:true});
  return (await Promise.all(entries.filter(entry=>!entry.name.startsWith('.')).map(entry=>{
    const relative=path.posix.join(directory,entry.name);
    if(entry.isSymbolicLink())throw new Error('Built public artifact contains a symbolic link: '+relative);
    return entry.isDirectory()?publicFiles(root,relative):entry.isFile()?[relative]:[];
  }))).flat().sort();
}
/** Preserve the main file inventory and verify every exact offline URL too. */
export async function buildPublicManifest(root, commit = process.env.GITHUB_SHA || 'manual') {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  const bundle = html.match(/src="\.\/assets\/([^"\s/]+\.js)"/)?.[1];
  if (!bundle) throw new Error('Entry bundle is missing from built artifact');
  // Discover every shipped file independently of the precache. A new directory
  // (environments, decoders, etc.) must not disappear from the public contract
  // simply because it was not one of the former coastal asset directories.
  const assets=(await publicFiles(root)).filter(route=>!PUBLIC_ROUTES.includes(route));
  const files = [...PUBLIC_ROUTES.map(route=>({route,file:!route?'index.html':route.endsWith('/')?route+'index.html':route,status:200})),
    ...assets.map(route=>({route,file:route,status:200})),{route:'definitely-missing',file:'404.html',status:404}];
  const precache = JSON.parse(await readFile(path.join(root,'precache-assets.json'),'utf8'));
  if (precache.version !== 2 || !/^[a-f0-9]{12}$/.test(precache.buildId) || !Array.isArray(precache.assets) || !Array.isArray(precache.welcome) ||
      new Set(precache.assets).size !== precache.assets.length || new Set(precache.welcome).size !== precache.welcome.length || !precache.welcome.includes('./index.html') || precache.assets.some(asset => typeof asset !== 'string' || !asset.startsWith('./') || !offlineRoute(asset.slice(2))) ||
      precache.welcome.some(asset => !precache.assets.includes(asset))) throw new Error('Invalid public offline inventory');
  for (const asset of precache.assets) if (characterPath.test(asset.slice(2).split('?')[0]) && new URL(asset,'https://asset.invalid/').searchParams.get('v') !== precache.buildId) throw new Error('Offline atlas URL belongs to another build');
  const offline = await Promise.all(precache.assets.map(async asset => {
    const route=asset.slice(2),file=new URL(asset,'https://asset.invalid/').pathname.slice(1);
    return {route,status:200,sha256:sha256(await readFile(path.join(root,file)))};
  }));
  let environments;
  if(assets.some(route=>route.startsWith('textures/environments/'))){
    const bytes=await readFile(path.join(root,atmosphereProvenance)),source=JSON.parse(bytes);
    if(source.schemaVersion!==1||source.license!=='CC0-1.0'||Object.keys(source.environments||{}).sort().join(',')!==[...ENVIRONMENT_IDS].sort().join(','))throw new Error('Invalid three-environment atmosphere provenance');
    environments={provenance:{route:atmosphereProvenance,sha256:sha256(bytes)},packs:{}};
    for(const id of ENVIRONMENT_IDS){
      const pack=source.environments[id];
      if(pack.id!==id||pack.source?.license!=='CC0-1.0'||!/^[a-f0-9]{64}$/.test(pack.source.sha256)||!/^https:\/\//.test(pack.source.assetUrl||'')||pack.projection!=='equirectangular')throw new Error('Invalid source provenance for '+id);
      environments.packs[id]={};
      for(const kind of ['sky','lighting']){
        const row=pack.files?.[kind],route=row?.url?.replace(/^\.\//,'');
        if(!row||!plainPath(route)||!Array.isArray(row.dimensions)||row.dimensions.length!==2||row.dimensions.some(n=>!Number.isSafeInteger(n)||n<=0))throw new Error(`Invalid ${id} ${kind} provenance`);
        const body=await readFile(path.join(root,route));
        if(body.length!==row.bytes||sha256(body)!==row.sha256)throw new Error(`Derived atmosphere bytes disagree with provenance: ${route}`);
        environments.packs[id][kind]={route,sha256:row.sha256};
      }
    }
  }
  return parsePublicManifest({version:3,commit,offlineBuildId:precache.buildId,routes:PUBLIC_ROUTES.length,assets:assets.length,files:await Promise.all(files.map(async row=>({route:row.route,status:row.status,sha256:sha256(await readFile(path.join(root,row.file)))}))),offline,...(environments?{environments}:{})});
}
export function parsePublicManifest(value) {
  if(Buffer.byteLength(typeof value==='string'?value:JSON.stringify(value),'utf8')>PUBLIC_MANIFEST_LIMITS.bytes)throw new Error('Built-site public manifest exceeds its documented CI output budget');
  const m=typeof value==='string'?JSON.parse(value):value;
  const validHash = row => /^[a-f0-9]{64}$/.test(row.sha256);
  if(m?.version!==3 || typeof m.commit!=='string' || !/^[a-f0-9]{12}$/.test(m.offlineBuildId) || !Array.isArray(m.files) || !Array.isArray(m.offline) || !m.offline.length || m.offline.length>PUBLIC_MANIFEST_LIMITS.offline || m.routes!==PUBLIC_ROUTES.length || !Number.isSafeInteger(m.assets) || (m.assets<12||m.assets>PUBLIC_MANIFEST_LIMITS.assets) || m.files.length!==m.routes+m.assets+1 ||
    new Set(m.files.map(r=>r.route)).size!==m.files.length || m.files.some(r=>!plainPath(r.route)||r.status!==(r.route==='definitely-missing'?404:200)||!validHash(r)) ||
    new Set(m.offline.map(r=>r.route)).size!==m.offline.length || m.offline.some(r=>r.status!==200||!offlineRoute(r.route)||!validHash(r)) ||
    m.offline.filter(r=>characterPath.test(r.route.split('?')[0])).some(r=>new URL(r.route,'https://asset.invalid/').searchParams.get('v')!==m.offlineBuildId) ||
    [...PUBLIC_ROUTES,'precache-assets.json','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json'].some(route=>!m.files.some(r=>r.route===route&&r.status===200)) || !m.files.some(r=>r.route==='definitely-missing'&&r.status===404)) throw new Error('Invalid built-site public manifest');
  const filesByRoute=new Map(m.files.map(row=>[row.route,row]));
  for(const row of m.offline){
    const physical=filesByRoute.get(row.route.split('?')[0]);
    if(!physical||physical.status!==200||physical.sha256!==row.sha256)throw new Error('Offline URL has no matching shipped file/hash: '+row.route);
  }
  const hasAtmospheres=m.files.some(row=>row.route.startsWith('textures/environments/'));
  if(hasAtmospheres||m.environments){
    const env=m.environments,rows=[env?.provenance];
    if(env?.provenance?.route!==atmosphereProvenance||Object.keys(env?.packs||{}).sort().join(',')!==[...ENVIRONMENT_IDS].sort().join(','))throw new Error('Three environment sky/lighting pairs and provenance are required');
    for(const id of ENVIRONMENT_IDS)for(const kind of ['sky','lighting']){
      const row=env.packs[id]?.[kind],extension=kind==='sky'?'webp':'hdr',stem=kind==='sky'?'sky':'ibl';
      if(!row||!validHash(row)||!new RegExp(`^textures/environments/${id}-${stem}-${row.sha256.slice(0,12)}\\.${extension}$`).test(row.route))throw new Error(`Invalid exact ${id} ${kind} asset`);
      rows.push(row);
    }
    if(new Set(rows.map(row=>row.route)).size!==7)throw new Error('Environment pairs must be independently shipped');
    for(const row of rows)if(!validHash(row)||filesByRoute.get(row.route)?.sha256!==row.sha256||!m.offline.some(asset=>asset.route===row.route&&asset.sha256===row.sha256))throw new Error('Environment resource/provenance missing from physical or offline inventory: '+row.route);
  }else if(!filesByRoute.has('sky/coastal-dusk.webp'))throw new Error('Legacy artifact has no declared sky');
  return m;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) console.log(JSON.stringify(await buildPublicManifest(path.resolve(process.argv[2]||'_site'))));
