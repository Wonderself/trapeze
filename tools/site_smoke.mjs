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
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>document.documentElement.dataset.portraits==='ready',null,{timeout:60000});
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.characterTextures),'ready','portrait textures fell back instead of loading');
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.characterTextureCount),'6','portraits did not await all six face/hair images');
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
    brand:[...document.querySelectorAll('.logo-line,.sunset-crest')].map(rect),
    fonts:document.fonts.check('400 48px "Trapeze Display"')&&document.fonts.check('600 18px "Trapeze Interface"'),
    manifest:document.querySelector('link[rel="manifest"]')?.getAttribute('href'),
   };
  });
  if(!layout.title||layout.lang!=='en'||layout.overflow>1||layout.duplicateIds.length||layout.oldSelector)failures.push(`invalid root game layout ${width}x${height}: ${JSON.stringify(layout)}`);
  if(!layout.manifest)failures.push('root game has no PWA manifest');
  const portraits=await page.evaluate(()=>[...document.querySelectorAll('canvas[data-portrait]')].map(canvas=>{
   const pixels=canvas.getContext('2d').getImageData(canvas.width*.2,canvas.height*.16,canvas.width*.6,canvas.height*.55).data;
   let visible=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>32)visible++;
   return{char:canvas.dataset.character,source:canvas.dataset.source,textureCount:canvas.dataset.textureCount,face:canvas.dataset.faceSource,surface:canvas.dataset.surfaceSource,hair:canvas.dataset.hairSource,coverage:visible/(pixels.length/4)};
  }));
  if(portraits.length!==2||new Set(portraits.map(p=>p.char)).size!==2||portraits.some(p=>p.source!=='game-model'||p.coverage<.15))failures.push(`missing real model face portraits: ${JSON.stringify(portraits)}`);
  for(const p of portraits)if(p.textureCount!=='6'||!p.face.endsWith(`/textures/characters/${p.char}-face-color.webp`)||!p.surface.endsWith(`/textures/characters/${p.char}-face-surface.webp`)||!p.hair.endsWith(`/textures/characters/${p.char}-hair.webp`))failures.push(`portrait uses fallback or wrong character maps: ${JSON.stringify(p)}`);

  if(!layout.fonts)failures.push('licensed game typography failed to load');
  for(const r of layout.brand)if(r.x<-.5||r.y<-.5||r.x+r.w>width+.5||r.y+r.h>height+.5)failures.push(`brand clipped ${width}x${height}: ${JSON.stringify(r)}`);
  const quietMenu=await page.evaluate(()=>({words:document.getElementById('menu').innerText.trim().split(/\s+/).filter(Boolean),sheetOpen:document.getElementById('settingsDialog').open}));
  if(quietMenu.words.length>5||quietMenu.sheetOpen)failures.push(`initial menu is cluttered: ${JSON.stringify(quietMenu)}`);
  await page.locator('#settingsBtn').click();
  assert(await page.locator('#settingsDialog').evaluate(dialog=>dialog.open),'gear did not open settings');
  const beforeSound=await page.locator('#muteBtn').getAttribute('aria-pressed');
  await page.locator('#muteBtn').click();
  assert.notEqual(await page.locator('#muteBtn').getAttribute('aria-pressed'),beforeSound,'sound setting did not toggle');
  await page.locator('#muteBtn').click();
  await page.locator('#recordsDetails summary').click();
  assert.equal(await page.locator('#menuBoard .bRow').count(),10,'saved scores are not accessible in settings');
  await page.locator('#settingsClose').click();
  assert(!(await page.locator('#settingsDialog').evaluate(dialog=>dialog.open)),'settings failed to close');
  await page.locator('.pick[data-char="claire"]').click();
  assert.equal(await page.evaluate(()=>window.__game.menu().char),'claire','character selection failed');
  assert.equal(await page.locator('.pick.claire').getAttribute('aria-pressed'),'true','selected portrait aria state did not update');
  assert.equal(await page.locator('.pick.marc').getAttribute('aria-pressed'),'false','previous portrait retained selected state');

  for(const control of layout.controls){const r=control.rect;if(!control.named||r.x<-.5||r.y<-.5||r.x+r.w>width+.5||r.y+r.h>height+.5)failures.push(`menu control clipped/unnamed ${width}x${height}: ${JSON.stringify(control)}`);}
  if(screenshotDirectory){
   await page.evaluate(()=>window.__game.setRender(true));
   await page.waitForTimeout(200);
   await page.screenshot({path:path.join(screenshotDirectory,`single-menu-${width}x${height}.png`)});
   await page.evaluate(()=>window.__game.setRender(false));
  }
  await page.locator('#playBtn').click();
  await page.waitForFunction(()=>window.__game.state().mode==='playing');
  assert.equal((await page.locator('#tapBtn .action-label').innerText()).trim(),'JUMP','jump action has no visible label');
  assert(!(await page.locator('#flipBtn').isVisible()),'Salto must stay hidden before flight');
  await page.evaluate(()=>{
   const button=document.getElementById('tapBtn');window.__sitePrimaryFrames={};
   const record=()=>{
    const label=button.querySelector('.action-label'),name=label.textContent.trim();if(window.__sitePrimaryFrames[name])return;
    const rect=element=>{const r=element.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}};
    window.__sitePrimaryFrames[name]={button:rect(button),label:rect(label),disabled:button.getAttribute('aria-disabled'),ready:button.classList.contains('catch-ready'),armed:button.classList.contains('catch-armed')};
   };
   window.__sitePrimaryObserver=new MutationObserver(record);window.__sitePrimaryObserver.observe(button,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','aria-disabled']});record();
  });
  const beforeJump=await page.evaluate(()=>window.__game.state());
  const jumpBox=await page.locator('#tapBtn').boundingBox();
  assert(jumpBox&&jumpBox.width>=44&&jumpBox.height>=44,'jump action must be a real touch target');
  let touchSession;
  if(touch){
   touchSession=await context.newCDPSession(page);
   const point={x:jumpBox.x+jumpBox.width/2,y:jumpBox.y+jumpBox.height/2};
   await touchSession.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
   await page.waitForTimeout(150);
  }else{await page.locator('#tapBtn').focus();await page.keyboard.down('Space');}
  const accepted=await page.evaluate(()=>{const state=window.__game.state();return state.jumpQueued||state.state==='fly'||state.active>0});
  assert(accepted,'an ordinary early Jump press was ignored');
  // Lifting the finger/key must not cancel a queued jump or become the launch trigger.
  if(touch)await touchSession.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  else await page.keyboard.up('Space');
  await page.waitForFunction(()=>window.__game.state().state==='fly',null,{timeout:8000});
  await page.waitForFunction(()=>document.getElementById('flipBtn').classList.contains('on'));
  const flipBox=await page.locator('#flipBtn').boundingBox();
  assert(flipBox&&flipBox.width>=44&&flipBox.height>=44,'airborne Salto is not a touch target');
  assert.equal((await page.locator('#flipBtn .action-label').innerText()).trim(),'SALTO','Salto has no visible label');
  assert(!(await page.locator('#flipBtn').isDisabled()),'Salto was unavailable at the start of flight');
  if(touch){
   await touchSession.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:flipBox.x+flipBox.width/2,y:flipBox.y+flipBox.height/2}]});
   await touchSession.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{await page.locator('#flipBtn').focus();await page.keyboard.press('Enter');}
  await page.waitForFunction(()=>document.getElementById('flipBtn').classList.contains('flip-active'),null,{timeout:1000});
  // Read the actual visible cue. The UI test never calls an automatic catch
  // helper or uses a hidden planner time to make the second native action.
  await page.waitForFunction(()=>document.querySelector('#tapBtn .action-label').textContent==='GRAB'&&document.getElementById('tapBtn').classList.contains('catch-ready'),null,{timeout:8000});
  assert.equal(await page.locator('#tapBtn').getAttribute('aria-label'),'Grab','ready action is not named Grab');
  const grabBox=await page.locator('#tapBtn').boundingBox();
  assert(grabBox&&grabBox.width>=44&&grabBox.height>=44,'Grab is not a real touch target');
  if(touch){
   await touchSession.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:grabBox.x+grabBox.width/2,y:grabBox.y+grabBox.height/2}]});
   await touchSession.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{await page.locator('#tapBtn').focus();await page.keyboard.press('Space');}
  await page.waitForFunction(()=>document.getElementById('tapBtn').classList.contains('catch-armed')&&document.querySelector('#tapBtn .action-label').textContent==='READY',null,{timeout:1000});
  assert(await page.evaluate(()=>window.__game.state().grabArmed),'native Grab did not arm the physical catch');
  await page.waitForFunction(active=>window.__game.state().active>active,beforeJump.active,{timeout:8000});
  const afterJump=await page.evaluate(()=>window.__game.state());
  assert.equal(afterJump.lives,beforeJump.lives,'the first Jump plus optional Salto consumed a life');
  assert.equal(afterJump.netSaves,beforeJump.netSaves,'the first Jump plus optional Salto fell into the net instead of catching');
  assert(!afterJump.jumpQueued,'Grab also queued an extra unwanted jump');
  assert.equal(afterJump.primaryAction,'jump','the catch did not restore the Jump action');
  const primaryFrames=await page.evaluate(()=>{window.__sitePrimaryObserver.disconnect();return window.__sitePrimaryFrames});
  for(const name of ['WAIT','GRAB','READY']){
   const frame=primaryFrames[name];assert(frame,`${name} cue was never displayed`);
   const r=frame.button,label=frame.label;
   assert(r.w>=44&&r.h>=44&&r.x>=0&&r.y>=0&&r.x+r.w<=width&&r.y+r.h<=height,`${name} action clipped at ${width}x${height}`);
   assert(label.x>=r.x+2&&label.x+label.w<=r.x+r.w-2,`${name} label is cut off at ${width}x${height}`);
   assert.equal(frame.disabled,name==='GRAB'?'false':'true',`${name} accessibility state is unclear`);
  }
  assert(primaryFrames.GRAB.ready&&primaryFrames.READY.armed,'Grab window and accepted feedback were not distinct');
  if(touch)await touchSession.detach();
  await page.locator('#pauseBtn').click();
  assert.equal(await page.evaluate(()=>window.__game.state().mode),'paused','pause action failed');
  const diveBox=await page.locator('#diveBtn').boundingBox();
  assert(diveBox&&diveBox.width>=44&&diveBox.height>=44&&diveBox.x>=0&&diveBox.y>=0&&diveBox.x+diveBox.width<=width&&diveBox.y+diveBox.height<=height,'optional Dive action is clipped or too small');
  assert(!(await page.locator('#tapBtn').isVisible())&&!(await page.locator('#flipBtn').isVisible()),'game actions remain active over pause');
  await page.locator('#pauseSettingsBtn').click();
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(()=>window.__game.state().mode),'paused','closing settings resumed the game unexpectedly');
  await page.locator('#resumeBtn').click();
  if((await page.evaluate(()=>window.__game.state().mode))!=='playing')failures.push(`resume failed ${width}x${height}`);
  const gameplayCopy=await page.evaluate(()=>document.body.innerText.replace(/JUMP|SALTO|GRAB|WAIT|READY|LATE/g,'').replace(/[\d❤●\s,.+x×—-]/g,''));
  if(gameplayCopy)failures.push(`unrequested gameplay text ${width}x${height}: ${gameplayCopy}`);
  await page.evaluate(()=>window.__game.toMenu());
  await page.locator('#settingsBtn').click();
  await page.locator('#dailyBtn').click();
  assert(await page.evaluate(()=>window.__game.state().mode==='playing'&&window.__game.daily().active&&!document.getElementById('settingsDialog').open),'daily run did not close settings and start');
  await page.evaluate(()=>window.__game.toMenu());
  results.push({viewport:`${width}x${height}`,menu:'PASS',jumpSaltoGrabPauseResume:'PASS',primaryStates:['WAIT','GRAB','READY']});
  await context.close();
 }
 // Intermediate screens and orientation changes reuse the same portrait bitmaps.
 // This catches layout collisions without paying for another renderer per size.
 const layoutCases=[
  {width:1280,height:600},{width:1024,height:600},{width:960,height:540},
  {width:800,height:600},{width:768,height:1024},{width:568,height:320},{width:1280,height:800},
  {width:390,height:844,safe:{top:47,right:0,bottom:34,left:0}},
  {width:844,height:390,safe:{top:0,right:44,bottom:21,left:44}},
 ];
 const layoutContext=await browser.newContext({viewport:{width:1280,height:720}});
 const layoutPage=await layoutContext.newPage();
 await layoutPage.goto(`${server.origin}/?lowfx`);
 await layoutPage.waitForFunction(()=>!!window.__game);
 await layoutPage.evaluate(()=>document.fonts.ready);
 await layoutPage.waitForFunction(()=>document.documentElement.dataset.portraits==='ready',null,{timeout:60000});
 await layoutPage.evaluate(()=>{window.__game.skipIntro();window.__game.setRender(false)});
 const portraitChecksum=()=>[...document.querySelectorAll('canvas[data-portrait]')].map(c=>{const p=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<p.length;i+=37)n=(Math.imul(n,31)+p[i])>>>0;return n;});
 const originalPortraits=await layoutPage.evaluate(portraitChecksum);
 for(const profile of layoutCases){
  await layoutPage.setViewportSize({width:profile.width,height:profile.height});
  await layoutPage.evaluate(safe=>{for(const side of ['top','right','bottom','left'])document.documentElement.style.setProperty('--ui-safe-'+side,(safe?.[side]||0)+'px');},profile.safe);
  const layout=await layoutPage.evaluate(()=>{
   const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}};
   const intersects=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
   const logo=[...document.querySelectorAll('.logo-line,.sunset-crest')].map(rect);
   const cards=[...document.querySelectorAll('.pick')].map(rect);
   const play=rect(document.getElementById('playBtn')),gear=rect(document.getElementById('settingsBtn'));
   return{clipped:[...logo,...cards,play,gear].filter(r=>r.x<-.5||r.y<-.5||r.x+r.w>innerWidth+.5||r.y+r.h>innerHeight+.5),overlap:cards.some(card=>logo.some(part=>intersects(card,part))||intersects(card,gear)||intersects(card,play))};
  });
  if(layout.clipped.length||layout.overlap)failures.push(`casting layout ${profile.width}x${profile.height}: ${JSON.stringify(layout)}`);
  await layoutPage.locator('.pick.claire').click();assert.equal(await layoutPage.evaluate(()=>window.__game.menu().char),'claire','portrait click was lost');
  await layoutPage.locator('.pick.marc').focus();await layoutPage.keyboard.press('Space');assert.equal(await layoutPage.evaluate(()=>window.__game.menu().char),'marc','portrait Space selection failed');
  await layoutPage.locator('.pick.claire').focus();await layoutPage.keyboard.press('Enter');assert.equal(await layoutPage.evaluate(()=>window.__game.menu().char),'claire','portrait Enter selection failed');
  assert.deepEqual(await layoutPage.evaluate(portraitChecksum),originalPortraits,'resize regenerated/reset the face images');
  if(screenshotDirectory&&!profile.safe){await layoutPage.evaluate(()=>window.__game.setRender(true));await layoutPage.waitForTimeout(180);await layoutPage.screenshot({path:path.join(screenshotDirectory,`casting-layout-${profile.width}x${profile.height}.png`)});await layoutPage.evaluate(()=>window.__game.setRender(false));}
 }
 await layoutContext.close();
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
 console.log(JSON.stringify({results,aliases:aliases.length,additionalCastingLayouts:layoutCases.length,sitemapUrls:locations.length,manifest:manifest.name}));
}finally{await browser.close();await server.close();}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
