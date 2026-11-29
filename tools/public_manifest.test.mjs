import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {buildPublicManifest,parsePublicManifest,sha256,PUBLIC_ROUTES} from './public_manifest.mjs';
import {checkPublicSite} from './public_smoke.mjs';
test('publication verifies the root game bundle and compatibility redirects',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'trapeze-artifact-'));
 try{
  const files=[...PUBLIC_ROUTES.map(r=>!r?'index.html':r.endsWith('/')?r+'index.html':r),'assets/new-build.js','assets/style-new.css','textures/characters/face.webp','audio/foley/rope.wav','audio/foley/LICENSE.txt','precache-assets.json','sky/coastal-dusk.webp','fonts/display.woff2','fonts/interface.woff2','licenses/makehuman-CC0.txt','sw.js','manifest.json','3d/sw.js','2d/sw.js','3d/manifest.json','2d/manifest.json','404.html'];
  const contents=new Map();
  for(const file of files){await mkdir(path.dirname(path.join(dir,file)),{recursive:true});const body=file==='index.html'?'<script src="./assets/new-build.js"></script><link rel="stylesheet" href="./assets/style-new.css">':`synthetic ${file}`;await writeFile(path.join(dir,file),body);contents.set(file,body);}
  const manifest=parsePublicManifest(await buildPublicManifest(dir,'candidate-sha'));
  assert(manifest.files.some(r=>r.route==='assets/new-build.js'));
  assert(manifest.files.some(r=>r.route==='assets/style-new.css'));
  assert(manifest.files.some(r=>r.route==='sky/coastal-dusk.webp'));
  assert(manifest.files.some(r=>r.route==='fonts/display.woff2'));
  assert(manifest.files.some(r=>r.route==='fonts/interface.woff2'));
  assert(manifest.files.some(r=>r.route==='licenses/makehuman-CC0.txt'));
  assert(manifest.files.some(r=>r.route==='textures/characters/face.webp'));
  assert(manifest.files.some(r=>r.route==='precache-assets.json'));
  assert(manifest.files.some(r=>r.route==='audio/foley/rope.wav'));
  assert(manifest.files.some(r=>r.route==='audio/foley/LICENSE.txt'));
  const fetchImpl=async url=>{const route=new URL(url).pathname.replace('/trapeze/','');const file=route==='definitely-missing'?'404.html':!route?'index.html':route.endsWith('/')?route+'index.html':route;return new Response(contents.get(file),{status:route==='definitely-missing'?404:200});};
  assert.deepEqual(await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl),[]);
  contents.set('assets/new-build.js','stale bundle');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,1);
  contents.set('3d/index.html','wrong old game');assert.equal((await checkPublicSite(new URL('https://example.test/trapeze/'),manifest,fetchImpl)).length,2);
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('malformed and foreign-path manifests fail closed',()=>{
 assert.throws(()=>parsePublicManifest({version:1}));
 assert.throws(()=>parsePublicManifest({version:2,commit:'x',routes:8,assets:7,files:Array.from({length:16},(_,i)=>({route:i?'../foreign'+i:'',status:200,sha256:sha256('x')}))}));
});
