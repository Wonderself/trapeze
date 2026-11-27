import {mkdir,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';

const site=path.resolve(process.argv[2]||'_site');
const screenshotIndex=process.argv.indexOf('--screenshots');
const screenshotDirectory=screenshotIndex>=0?path.resolve(process.argv[screenshotIndex+1]):null;
if(screenshotDirectory)await mkdir(screenshotDirectory,{recursive:true});
const server=await startStaticServer(site);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const failures=[]; const results=[];
const viewports=[{width:320,height:568,touch:true},{width:390,height:844,touch:true},{width:844,height:390,touch:true},{width:1280,height:720,touch:false}];
const aliases=['2d/','2d/index.html','3d/','3d/index.html','3d/showcase.html','showcase.html','trapeze-stars-v1.html','trapeze-stars-v2.html','trapeze-city-v3.html'];
try{
 for(const {width,height,touch} of viewports){
  const context=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch});
  await context.addInitScript(()=>{localStorage.setItem('ts3d_board',JSON.stringify(Array.from({length:10},(_,i)=>({i:`PLAYER ${i+1}`,s:10000-i*500,m:2,l:0}))));localStorage.setItem('ts3d_high','10000');localStorage.setItem('ts3d_medals','[4,4,4,4]');});
  const page=await context.newPage();
  page.on('pageerror',error=>failures.push(`${width}x${height}: ${error.message}`));
  page.on('request',request=>{if(/^https?:/.test(request.url())&&!request.url().startsWith(server.origin))failures.push(`unexpected external request: ${request.url()}`);});
  page.on('response',response=>{if(response.status()>=400)failures.push(`HTTP ${response.status()} ${response.url()}`);});
  await page.goto(`${server.origin}/?lowfx`,{waitUntil:'load'});
  await page.waitForFunction(()=>!!window.__game);
  await page.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false);});
  await page.waitForTimeout(600);
  const layout=await page.evaluate(()=>{
   const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};};
   const visible=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width&&r.height;};
   const controls=[...document.querySelectorAll('#menu button, #menu [role="button"]')].filter(visible);
   const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
   return {title:document.title,lang:document.documentElement.lang,overflow:document.documentElement.scrollWidth-innerWidth,
    oldSelector:!!document.querySelector('#versions,[data-versions-link]'),duplicateIds:ids.filter((id,i)=>ids.indexOf(id)!==i),
    controls:controls.map(e=>({id:e.id||e.dataset.char,rect:rect(e),named:!!(e.getAttribute('aria-label')||e.textContent).trim()})),
    manifest:document.querySelector('link[rel="manifest"]')?.getAttribute('href'),
   };
  });
  if(!layout.title||layout.lang!=='en'||layout.overflow>1||layout.duplicateIds.length||layout.oldSelector)failures.push(`invalid root game layout ${width}x${height}: ${JSON.stringify(layout)}`);
  if(!layout.manifest)failures.push('root game has no PWA manifest');
  for(const control of layout.controls){const r=control.rect;if(!control.named||r.x<-.5||r.y<-.5||r.x+r.w>width+.5||r.y+r.h>height+.5)failures.push(`menu control clipped/unnamed ${width}x${height}: ${JSON.stringify(control)}`);}
  if(screenshotDirectory){
   await page.waitForFunction(()=>window.__game.menu().curtainOpen>=.9);
   await page.evaluate(()=>window.__game.setRender(true));
   await page.waitForTimeout(200);
   await page.screenshot({path:path.join(screenshotDirectory,`single-menu-${width}x${height}.png`)});
   await page.evaluate(()=>window.__game.setRender(false));
  }
  await page.locator('#playBtn').click();
  await page.waitForFunction(()=>window.__game.state().mode==='playing');
  let touchSession;
  if(touch){
   const r=await page.locator('#tapBtn').boundingBox();
   assert(r&&r.width>=44&&r.height>=44,'mobile action must be a visible touch target');
   touchSession=await context.newCDPSession(page);
   await touchSession.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
  }else{await page.mouse.move(width*.7,height*.6);await page.mouse.down();}
  const progress=await page.evaluate(()=>{const held=window.__game.state().holding;window.__game.pause();return {held,paused:window.__game.state().mode};});
  if(!progress.held||progress.paused!=='paused')failures.push(`real ${touch?'touch':'mouse'} hold/pause failed ${width}x${height}: ${JSON.stringify(progress)}`);
  if(touch){await touchSession.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await touchSession.detach();}else await page.mouse.up();
  await page.locator('#resumeBtn').click();
  if((await page.evaluate(()=>window.__game.state().mode))!=='playing')failures.push(`resume failed ${width}x${height}`);
  await page.evaluate(()=>window.__game.toMenu());
  results.push({viewport:`${width}x${height}`,menu:'PASS',startHoldPauseResume:'PASS'});
  await context.close();
 }
 const context=await browser.newContext({viewport:{width:960,height:560},serviceWorkers:'block'});
 const page=await context.newPage();
 for(const alias of aliases){
  await page.goto(`${server.origin}/${alias}?lowfx&compat=1#continue`,{waitUntil:'domcontentloaded'});
  await page.waitForURL(url=>url.pathname==='/'&&url.searchParams.get('compat')==='1');
  if(!page.url().endsWith('#continue'))failures.push(`alias dropped hash: ${alias}`);
 }
 const missing=await page.goto(`${server.origin}/definitely-missing`);
 if(missing.status()!==404)failures.push('unknown routes must return HTTP 404');
 await context.close();
 const sitemap=await readFile(path.join(site,'sitemap.xml'),'utf8');
 const locations=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.deepEqual(locations,['https://wonderself.github.io/trapeze/']);
 const manifest=JSON.parse(await readFile(path.join(site,'manifest.json'),'utf8'));
 if(manifest.start_url!=='./'||manifest.scope!=='./')failures.push('PWA must launch the single root game');
 for(const scope of ['2d','3d']){const legacy=JSON.parse(await readFile(path.join(site,scope,'manifest.json'),'utf8'));if(legacy.id!=='./'||legacy.start_url!=='../'||legacy.scope!=='../')failures.push(`legacy ${scope} manifest must preserve identity and expand to root`);}
 console.log(JSON.stringify({results,aliases:aliases.length,sitemapUrls:locations.length,manifest:manifest.name}));
}finally{await browser.close();await server.close();}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
