import {cp,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';

const source=path.resolve(process.argv[2]||'_site');
const temporary=await mkdtemp(path.join(os.tmpdir(),'trapeze-single-sw-'));
await cp(source,temporary,{recursive:true});
const server=await startStaticServer(temporary);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const expectedSkyHash=createHash('sha256').update(await readFile(path.join(source,'sky/coastal-dusk.webp'))).digest('hex');
 const context=await browser.newContext({viewport:{width:960,height:560}});
 const page=await context.newPage();
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(`${server.origin}/?lowfx`,{waitUntil:'load'});
 await page.waitForFunction(()=>!!window.__game);
 await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 // Preserve unrelated origin caches; retire both former games' namespaces.
 await page.evaluate(async()=>{
  localStorage.setItem('ts3d_high','12345');
  for(const name of ['unrelated-app-cache','trapeze-2d-old','trapeze-3d-old','trapeze3d-v2','trapeze-stars-v2'])await caches.open(name);
 });
 const initialCaches=await page.evaluate(()=>caches.keys());
 const oldId=initialCaches.find(name=>name.startsWith('trapeze-stars-')&&name!=='trapeze-stars-v2')?.slice('trapeze-stars-'.length);
 assert(oldId,'initial single-game cache was not created');
 const html=await readFile(path.join(temporary,'index.html'),'utf8');
 const oldAsset=html.match(/src="\.\/assets\/([^"\s/]+\.js)"/)?.[1];
 assert(oldAsset,'root game has no hashed JS bundle');
 const newAsset='index-redeploy-test.js'; const nextId='single-redeploy-test';
 const oldPath=path.join(temporary,'assets',oldAsset);
 const js=await readFile(oldPath,'utf8');assert(js.includes(oldId),'source fingerprint absent from bundle');
 await writeFile(path.join(temporary,'assets',newAsset),js.replaceAll(oldId,nextId));
 await rm(oldPath);
 await writeFile(path.join(temporary,'index.html'),html.replace(`assets/${oldAsset}`,`assets/${newAsset}`).replace('</body>','<div id="redeploy-marker" hidden>fresh</div></body>'));
 await page.reload({waitUntil:'load'});
 await page.waitForFunction(()=>!!window.__game);
 await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
 await page.waitForFunction(id=>caches.keys().then(keys=>keys.includes(`trapeze-stars-${id}`)),nextId,{timeout:30000});
 // Opening a cache starts installation; it does not mean the new worker has
 // finished downloading all six character maps or retired the old caches.
 // Going offline here must follow the actual activated-controller handoff.
 await page.waitForFunction(id=>{
  const controller=navigator.serviceWorker.controller;
  return controller?.state==='activated'&&new URL(controller.scriptURL).searchParams.get('v')===id;
 },nextId,{timeout:60000});
 const online=await page.evaluate(()=>({marker:!!document.getElementById('redeploy-marker'),score:localStorage.getItem('ts3d_high'),asset:[...document.scripts].some(s=>s.src.endsWith('index-redeploy-test.js'))}));
 assert(online.marker&&online.asset,'online reload did not use newly built root HTML/bundle');
 assert.equal(online.score,'12345','update lost the player record');
 await context.setOffline(true);
 await page.reload({waitUntil:'load'});
 await page.waitForFunction(()=>!!window.__game);
 await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
 assert(await page.locator('#redeploy-marker').count(),'offline reload lost latest build');
 const offlineSky=await page.evaluate(async()=>{const response=await fetch('./sky/coastal-dusk.webp');const bytes=await response.arrayBuffer();const hash=await crypto.subtle.digest('SHA-256',bytes);return {ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};});
 assert(offlineSky.ok&&offlineSky.hash===expectedSkyHash,'offline reload lost the authored coastal panorama');
 for(const font of ['display','interface']){
  const expected=createHash('sha256').update(await readFile(path.join(source,`fonts/${font}.woff2`))).digest('hex');
  const actual=await page.evaluate(async font=>{const r=await fetch(`./fonts/${font}.woff2`);const hash=await crypto.subtle.digest('SHA-256',await r.arrayBuffer());return {ok:r.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},font);
  assert(actual.ok&&actual.hash===expected,`offline reload lost ${font} typography`);
 }
 const texturePaths=JSON.parse(await readFile(path.join(source,'precache-assets.json'),'utf8')).assets.filter(asset=>asset.startsWith('./textures/'));
 for(const character of ['marc','claire'])for(const kind of ['face-color','face-surface','hair']){
  assert(texturePaths.includes(`./textures/characters/${character}-${kind}.webp`),`offline manifest is missing ${character} ${kind}`);
 }
 for(const asset of texturePaths){
  const expected=createHash('sha256').update(await readFile(path.join(source,asset))).digest('hex');
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return {ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline reload lost character detail ${asset}`);
 }
 const audioPaths=JSON.parse(await readFile(path.join(source,'precache-assets.json'),'utf8')).assets.filter(asset=>asset.startsWith('./audio/foley/')&&asset.endsWith('.wav'));
 assert.equal(audioPaths.length,6,'offline manifest must contain all six local Foley samples');
 for(const asset of audioPaths){
  const expected=createHash('sha256').update(await readFile(path.join(source,asset))).digest('hex');
  const actual=await page.evaluate(async asset=>{const response=await fetch(asset);const hash=await crypto.subtle.digest('SHA-256',await response.arrayBuffer());return {ok:response.ok,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join('')};},asset);
  assert(actual.ok&&actual.hash===expected,`offline reload lost Foley sample ${asset}`);
 }

 await context.setOffline(false);
 const finalCaches=await page.evaluate(()=>caches.keys());
 assert(finalCaches.includes('unrelated-app-cache'),'migration deleted an unrelated cache');
 assert.deepEqual(finalCaches.filter(name=>name.startsWith('trapeze')&&name!=='unrelated-app-cache'),[`trapeze-stars-${nextId}`]);
 await context.close();
 // Install an actual old scoped worker first, then replace its bytes and update.
 // This exercises the upgrade path rather than merely visiting a redirect.
 for(const scope of ['2d','3d']){
  const workerPath=path.join(temporary,scope,'sw.js');
  const entryPath=path.join(temporary,scope,'index.html');
  const migration=await readFile(workerPath,'utf8');
  const alias=await readFile(entryPath,'utf8');
  const legacyHTML=`<!doctype html><html><body><div id="legacy-install">Old ${scope} game</div><script>navigator.serviceWorker.register('./sw.js')</script></body></html>`;
  await writeFile(entryPath,legacyHTML);
  await writeFile(workerPath,`self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await caches.open('trapeze-${scope}-legacy');await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(Promise.resolve(new Response(${JSON.stringify(legacyHTML)},{headers:{'content-type':'text/html'}})));});`);
  const legacy=await browser.newContext({viewport:{width:960,height:560}});const tab=await legacy.newPage();
  await tab.goto(`${server.origin}/${scope}/?lowfx`);
  await tab.evaluate(()=>navigator.serviceWorker.ready);
  await tab.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert(await tab.locator('#legacy-install').count(),'old installation was not active before migration');
  await tab.evaluate(()=>localStorage.setItem('ts3d_high','54321'));
  await writeFile(entryPath,alias);
  await writeFile(workerPath,migration);
  await tab.evaluate(async()=>{const registration=await navigator.serviceWorker.getRegistration();await registration.update();});
  await tab.waitForURL(url=>url.pathname==='/');
  await tab.waitForFunction(()=>!!window.__game);
  await tab.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
  assert.equal(await tab.evaluate(()=>localStorage.getItem('ts3d_high')),'54321');
  await tab.evaluate(()=>navigator.serviceWorker.ready);
  await tab.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert(!(await tab.evaluate(()=>caches.keys())).includes(`trapeze-${scope}-legacy`),'legacy scoped cache survived upgrade');
  await legacy.setOffline(true);
  await tab.reload({waitUntil:'load'});
  await tab.waitForFunction(()=>!!window.__game);
  await legacy.close();
 }
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({onlineAndOffline:'PASS',offlineFoleySamples:audioPaths.length,renamedBundle:[oldAsset,newAsset],legacyInstallMigration:['2d','3d'],savedRecords:'preserved',finalCaches}));
}finally{await browser.close();await server.close();await rm(temporary,{recursive:true,force:true});}
