import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {readMenuPortraits,verifyMenuPortraits,createRoutineSuite,SHOWS,FIGURES,LEGACY_RECORDS,TAP_HOLD,CHARGED_HOLD,verifyShowProgramme,SAFE_OPEN_REMAINING,FLOW_OPEN_REMAINING,validatePhysical,measuredTurns,distance} from './routine_browser.mjs';

const site=path.resolve(process.argv[2]||'_site'),screenshotIndex=process.argv.indexOf('--screenshots');
const screenshots=screenshotIndex>=0?path.resolve(process.argv[screenshotIndex+1]):null;
const quickMenu=process.argv.includes('--menu-quick');
const viewports=[{width:320,height:568,touch:true},{width:390,height:844,touch:true},{width:844,height:390,touch:true},{width:1280,height:720,touch:false}];
const viewportCases=quickMenu?[{width:1280,height:600,touch:false}]:viewports;
const additional=[{width:1280,height:600},{width:1024,height:600},{width:960,height:540},{width:800,height:600},{width:768,height:1024},{width:568,height:320},{width:1280,height:800},
 {width:390,height:844,safe:{top:47,right:0,bottom:34,left:0}},{width:844,height:390,safe:{top:0,right:44,bottom:21,left:44}}];
const profiles=[...viewports,...additional],styles=Object.keys(FIGURES),actions=[...Object.values(FIGURES).map(value=>value.selector),'#tapBtn'];
const quickProfiles=profiles;
const aliases=['2d/','2d/index.html','3d/','3d/index.html','3d/showcase.html','showcase.html','trapeze-stars-v1.html','trapeze-stars-v2.html','trapeze-city-v3.html'];
const board=JSON.stringify(Array.from({length:10},(_,i)=>({i:`PLAYER ${i+1}`,s:10000-i*500,m:2,l:0})));
const suite=await createRoutineSuite(site,screenshots||'game3d/test/out/site-smoke',quickMenu?'site-menu-quick':'site-smoke');
let currentGame;
const suffix=p=>`${p.width}x${p.height}${p.safe?'-safe':''}`;
const fail=message=>suite.report.failures.push(message);
async function profile(page,p){
 await page.setViewportSize({width:p.width,height:p.height});
 await page.evaluate(safe=>{for(const side of['top','right','bottom','left'])document.documentElement.style.setProperty('--ui-safe-'+side,(safe?.[side]||0)+'px');__routineTick();},p.safe);
}
async function image(game,name){
 if(!screenshots)return;
 // A native resize can clear WebGL after setViewportSize returns. Wait for
 // resize/CSS transitions first, then draw the actual scene for its proof.
 await game.page.waitForTimeout(180);
 await game.page.evaluate(()=>{if(window.__game&&__game.state().mode!=='menu'){__game.setRender(true);__routineTick();__routineTick();__game.setRender(false)}});
 await game.page.screenshot({path:path.join(screenshots,name+'.png')});
}
// Selection/resize must retain the same photo nodes and source identity. A
// responsive320→640 srcset switch is valid and need not have identical pixels.
const checksum=()=>[...document.querySelectorAll('img[data-portrait]')].map(image=>{image.__qaNodeIdentity??=crypto.randomUUID();return{node:image.__qaNodeIdentity,artHash:image.dataset.artHash,modelIdentityHash:image.dataset.modelIdentityHash,src:image.getAttribute('src'),srcset:image.getAttribute('srcset')};});

async function menuLayout(game,show,p,{capture=false}={}){
 await game.click(`#showChoices [data-show="${show.id}"]`);
 const data=await game.page.evaluate(()=>{
  const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}};
  const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0};
  const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  const controls=[...document.querySelectorAll('#menu button')].filter(visible).map(e=>({name:e.getAttribute('aria-label')||e.innerText,rect:rect(e)}));
  const logo=[...document.querySelectorAll('.logo-line,.sunset-crest')].map(rect),cards=[...document.querySelectorAll('.pick')].map(rect),row=rect(document.querySelector('.pickRow')),gear=rect(document.getElementById('settingsBtn')),panel=rect(document.getElementById('programmePanel')),play=rect(document.getElementById('playBtn')),hint=rect(document.querySelector('.control-brief'));
  const clipped=[...logo,...cards,panel,play,hint,...controls.map(c=>c.rect)].filter(r=>r.x<-.5||r.y<-.5||r.x+r.w>innerWidth+.5||r.y+r.h>innerHeight+.5);
  return{clipped,collisions:cards.some(card=>logo.some(part=>overlap(card,part))||overlap(card,panel)||overlap(card,play))||overlap(panel,play)||overlap(hint,play)||overlap(row,gear),gearOverlap:overlap(row,gear),gear,row,controls,
   brief:document.getElementById('showGoalBrief').innerText,selected:[...document.querySelectorAll('#showChoices [aria-pressed="true"]')].map(b=>b.dataset.show),hint:document.querySelector('.control-brief').innerText,words:document.getElementById('menu').innerText.trim().split(/\s+/).length,sheetOpen:document.getElementById('settingsDialog').open};
 });
 assert.deepEqual(data.selected,[show.id],'show selection is not reflected in its pressed state');assert(data.brief.startsWith(`${show.transfers} catches`),`${show.id} preview has the wrong length`);
 assert(/HOLD.*RELEASE/.test(data.hint)&&data.hint.includes('FLOW')&&data.hint.includes('OPEN'),'the default Flow routine has no concise visible introduction');
 assert.equal(data.brief.split('·').length,3,'the show preview must retain its two concise optional objectives');
 if(data.clipped.length||data.collisions)fail(`menu ${show.id}/${suffix(p)} clipped or overlapping: ${JSON.stringify(data)}`);
 if(data.words>48||data.sheetOpen)fail(`menu ${show.id} contains clutter or an open drawer`);
 for(const c of data.controls)if(!c.name?.trim()||c.rect.w<44||c.rect.h<44)fail(`menu target too small/unnamed ${show.id}/${suffix(p)}: ${JSON.stringify(c)}`);
 if(capture)await image(game,`menu-${show.id}-${suffix(p)}`);return data;
}
async function controlLayout(game,label,{all=true}={}){
 const data=await game.page.evaluate(selectors=>{
  const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}};
  const boxes=selectors.map(selector=>{const e=document.querySelector(selector),s=getComputedStyle(e);return{selector,rect:rect(e),layout:{x:e.offsetLeft,y:e.offsetTop},transform:s.transform,visible:s.display!=='none'&&s.visibility!=='hidden',name:e.getAttribute('aria-label'),keys:e.getAttribute('aria-keyshortcuts'),hint:e.title,label:rect(e.querySelector('.action-label'))}});
  const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  const bank=document.querySelector('.trick-bank'),figures=boxes.filter(box=>box.selector!=='#tapBtn'),hud=rect(document.getElementById('hud'));
  // Button press transforms animate the rendered hit target independently of
  // CSS grid placement. Count the layout tracks, then check the real rects.
  return{boxes,bank:rect(bank),columns:new Set(figures.map(box=>box.layout.x)).size,rows:new Set(figures.map(box=>box.layout.y)).size,
   overlap:boxes.some((a,i)=>boxes.slice(i+1).some(b=>overlap(a.rect,b.rect))),hudOverlap:boxes.some(box=>overlap(box.rect,hud)),width:innerWidth,height:innerHeight,progress:document.getElementById('runProgress').innerText};
 },all?actions:actions.slice(0,styles.length));
 for(const b of data.boxes){const r=b.rect;if(!b.visible||!b.name||!b.keys||!b.hint||r.w<44||r.h<44||r.x<-.5||r.y<-.5||r.x+r.w>data.width+.5||r.y+r.h>data.height+.5||b.label.x<r.x+1||b.label.x+b.label.w>r.x+r.w-1)fail(`flight control ${label}: ${JSON.stringify(b)}`);}
 if(data.overlap||data.hudOverlap)fail(`flight controls overlap each other or the score ${label}`);
 assert.equal(data.columns,3,'the six styles must stay in three columns');assert.equal(data.rows,2,'the six styles must stay in two rows');
 if(data.width===320)assert(data.bank.w>=174&&data.bank.w<=180,'the six-style dock must leave a separate reachable primary at 320px');
 const sample=await game.read();if(sample.mode==='playing'&&sample.state==='swing'){
  const gauge=await game.page.evaluate(()=>{const e=document.getElementById('jumpTiming'),track=e.querySelector('[role=meter]'),b=e.getBoundingClientRect();return{hidden:e.hidden,rect:{x:b.x,y:b.y,w:b.width,h:b.height},grade:e.dataset.grade,suitable:e.dataset.suitable,marker:Number(track.getAttribute('aria-valuenow')),good:e.querySelector('.timing-good').style.transform,perfect:e.querySelector('.timing-perfect').style.transform};});
  assert(!gauge.hidden,'the actual release gauge is absent on the bar');assert.equal(gauge.grade,sample.timing.grade);assert.equal(gauge.suitable,String(sample.timing.suitable));assert.equal(gauge.marker,Math.round(sample.timing.cursor*100));
  const r=gauge.rect;assert(r.w>30&&r.w<=200&&r.h<=64&&r.x>=0&&r.y>=0&&r.x+r.w<=data.width&&r.y+r.h<=data.height,'the small timing cue is clipped or became a panel');
  assert(!data.boxes.some(b=>r.x<b.rect.x+b.rect.w&&r.x+r.w>b.rect.x&&r.y<b.rect.y+b.rect.h&&r.y+r.h>b.rect.y),'timing gauge overlaps a command');
  data.timingGauge=gauge;
 }
 assert(/\d+\s*\/\s*\d+/.test(data.progress),'HUD has no numeric finite-show progress');return data;
}
async function resultLayout(game,id,p,{capture=false}={}){
 const actual=await game.read();assert(actual.result?.finished&&actual.result.id===id,'results must follow the real final grip');
 assert.equal(await game.page.locator('#resultObjectives li').count(),3);assert.equal(await game.page.locator('#resultStars .off').count(),3-actual.result.stars);
 assert.equal(await game.page.locator('#resultStars').getAttribute('aria-label'),`${actual.result.stars} of 3 stars`);assert(await game.page.locator('#entry').evaluate(e=>e.classList.contains('hidden')),'a forced name dialog interrupted the result');
 const scroll=await game.page.locator('#over').evaluate(e=>({needed:e.scrollHeight>e.clientHeight+1,overflow:getComputedStyle(e).overflowY,width:e.scrollWidth-e.clientWidth}));
 if(scroll.width>1||scroll.needed&&!['auto','scroll'].includes(scroll.overflow))fail(`results not reachable ${id}/${suffix(p)}: ${JSON.stringify(scroll)}`);
 await game.page.locator('#over').evaluate(e=>{e.scrollTop=0});if(capture)await image(game,`result-${id}-${suffix(p)}`);
 for(const selector of['#resultStars','#bigmsg','#bigsub','#resultObjectives li:nth-child(1)','#resultObjectives li:nth-child(2)','#resultObjectives li:nth-child(3)','#nextShowBtn','#replayBtn','#againBtn']){
  const element=game.page.locator(selector);await element.scrollIntoViewIfNeeded();const r=await element.boundingBox();
  if(!r||r.x<-.5||r.y<-.5||r.x+r.width>p.width+.5||r.y+r.height>p.height+.5)fail(`result element unreachable ${id}/${suffix(p)} ${selector}: ${JSON.stringify(r)}`);
  if(selector.endsWith('Btn')&&(!r||r.width<44||r.height<44))fail(`result touch target too small ${id}/${suffix(p)} ${selector}`);
 }
 const rows=await game.page.locator('#resultObjectives li').evaluateAll(items=>items.map(li=>({label:li.querySelector('.goal-label').textContent,progress:li.querySelector('.goal-progress').textContent,done:li.classList.contains('done')})));
 for(let i=0;i<3;i++){const goal=actual.result.objectives[i];assert.equal(rows[i].label,goal.label);assert.equal(rows[i].done,goal.done);assert.equal(rows[i].progress,`${goal.current} / ${goal.target}`);}
 await game.page.locator('#over').evaluate(e=>{e.scrollTop=0});return rows;
}
async function transfer(game,{style=null,manual=false}={}){
 if(!game.touch)await game.page.locator('#tapBtn').focus();
 const launched=await game.launch(style ? CHARGED_HOLD : TAP_HOLD),trace=[...launched.trace,launched.flight];
 if(style)assert(launched.held.at(-1).routine.charge>.99,'the brief charged input did not reach full power');
 assert.equal(launched.flight.releaseCount,launched.before.releaseCount+1);assert.equal(launched.flight.routine.figure.type,null,'a tap started an unrequested figure');
 await controlLayout(game,'open-body flight',{all:false});
 if(style){
  trace.push(...await game.advance(180,'age',.08));trace.push(await game.figure(style));trace.push(...await game.advance(1));
  assert.equal((await game.read()).routine.figure.type,style,'native figure selection did not change the actual body style');
  await controlLayout(game,'active figure');assert.equal((await game.page.locator('#tapBtn .action-label').innerText()).trim(),'OPEN','a figure has no visible OPEN action');
  if(style==='tuck')await image(game,`figures-active-${suffix(game.page.viewportSize())}${manual?'-manual':''}`);
  trace.push(...await game.advance(240,'remaining',manual?SAFE_OPEN_REMAINING:FLOW_OPEN_REMAINING+.03));
  const pending=await game.read();assert(pending.routine.pending.trickScore>0,'a real figure earned no provisional points');assert(/AIR/.test(await game.page.locator('#pendingScore').innerText()),'provisional air score is not visible');
  const feedback=await game.page.locator(FIGURES[style].selector).evaluate(button=>({bar:Number(button.style.getPropertyValue('--figure-progress')),count:button.querySelector('.figure-count')?.textContent}));
  assert(feedback.bar>0||pending.routine.figure.completed.some(event=>event.type===style),'the active figure has no visible rotation feedback');
  if(manual){
   const opened=await game.openBody();trace.push(opened);assert.equal(opened.routine.figure.phase,'opening','a fresh OPEN did not extend the athlete');assert(!opened.routine.autoOpenTriggered,'manual OPEN was credited to Flow');
  }else{
   trace.push(...await game.advance(20,'remaining',FLOW_OPEN_REMAINING-.02));const opened=await game.read();
   assert(opened.routine.autoOpen&&opened.routine.autoOpenTriggered,'default Flow did not extend the athlete');
   assert.equal(opened.routine.figure.phase,'opening');assert.equal((await game.page.locator('#tapBtn .action-label').innerText()).trim(),'OPENING');
   assert.equal(await game.page.locator('.figure-button:disabled').count(),6,'styles remained active during final landing preparation');
   await controlLayout(game,'automatic opening');
   if(style==='tuck')await image(game,`figures-opening-${suffix(game.page.viewportSize())}`);
  }
 }
 trace.push(...await game.advance(300,'land'));const landed=await game.read();
 assert.equal(landed.state,'swing');assert.equal(landed.active,launched.before.active+1);assert.equal(landed.lives,launched.before.lives);assert.equal(landed.netSaves,launched.before.netSaves);assert.equal(landed.routine.pending.score,0,'catch did not bank/clear air points');
 const physical=validatePhysical(trace,'site native transfer'),rotation=measuredTurns(trace.filter(s=>s.state==='fly'));
 if(style){
  assert(landed.show.lastBank.figures.includes(style),'landed figure was not banked');assert(rotation.travel>=Math.PI*1.8,'figure counter advanced without a near-full body rotation');
  const compact=s=>s.joints.hips.reduce((sum,hip,i)=>sum+distance(hip,s.joints.ankles[i]),0)/2;
  if(style==='tuck')assert(compact(launched.flight)-Math.min(...trace.filter(s=>s.state==='fly').map(compact))>.08,'FLIP did not fold the actual articulated legs');
 }
 return{from:launched.before.active,to:landed.active,physical,rotation:rotation.travel,style,manual,bank:landed.show.lastBank};
}
async function finish(game,show,{sixStyles=false}={}){
 const began=verifyShowProgramme((await game.read()).show);assert.equal(began.id,show.id);
 const flights=[];for(let i=0;i<began.transfers;i++)flights.push(await transfer(game,{style:sixStyles&&i<styles.length?styles[i]:null}));
 const last=await game.read();assert(last.result?.finished);assert.equal(last.show.id,show.id);assert.equal(last.active,began.endIndex);assert.equal(last.show.progress.current,began.transfers);assert(last.result.stars>=1);return{flights,result:last.result};
}

try{
 for(const asset of['display','interface']){
  const [font,license]=await Promise.all([readFile(path.join(site,'fonts',asset+'.woff2')),readFile(path.join(site,'fonts',asset+'-OFL.txt'),'utf8')]);
  assert.equal(font.toString('ascii',0,4),'wOF2');assert(/SIL OPEN FONT LICENSE/.test(license),'font redistribution license is missing');
 }
 for(let index=0;index<viewportCases.length;index++){
  const p=viewportCases[index],game=await suite.open('claire',p.touch,{viewport:{width:p.width,height:p.height},initialStorage:{ts3d_board:board}});currentGame=game;
  try{
   const page=game.page;
   page.on('request',request=>{if(/^https?:/.test(request.url())&&new URL(request.url()).origin!==new URL(page.url()).origin)fail(`unexpected external request ${request.url()}`);});
   page.on('response',response=>{if(response.status()>=400&&!response.url().endsWith('/definitely-missing'))fail(`HTTP ${response.status()} ${response.url()}`);});
   const meta=await page.evaluate(()=>({title:document.title,lang:document.documentElement.lang,overflow:document.documentElement.scrollWidth-innerWidth,manifest:document.querySelector('link[rel=manifest]')?.getAttribute('href'),old:!!document.querySelector('#versions,[data-versions-link]'),ids:[...document.querySelectorAll('[id]')].map(e=>e.id),external:performance.getEntriesByType('resource').map(e=>e.name).filter(url=>/^https?:/.test(url)&&new URL(url).origin!==location.origin)}));
   assert(meta.title&&meta.lang==='en'&&meta.manifest&&!meta.old&&meta.overflow<=1);assert.equal(new Set(meta.ids).size,meta.ids.length);assert.deepEqual(meta.external,[],'startup fonts/assets required an external service');
   const portraits=verifyMenuPortraits(await page.evaluate(readMenuPortraits));
   assert.equal(await page.locator('canvas[data-portrait]').count(),0,'static selection recreated portrait canvases');
   assert.equal((await game.menuState()).enginePresent,false,'initial menu eagerly imported the engine');
   const photoBytes=await Promise.all(portraits.map(async photo=>{const response=await page.request.get(photo.currentSrc);assert(response.ok());return{character:photo.character,artHash:photo.artHash,bytes:(await response.body()).length};}));
   assert(photoBytes.every(photo=>photo.bytes>1000),'portrait file is empty or a placeholder');
   if(quickMenu){
    const original=await page.evaluate(checksum),layouts=[];for(const size of quickProfiles){
     await profile(page,size);for(const show of SHOWS)layouts.push({show:show.id,size:suffix(size),...await menuLayout(game,show,size,{capture:true})});
     await game.click('#settingsBtn');assert(await page.locator('#settingsDialog').evaluate(e=>e.open),`settings tap was blocked at ${suffix(size)}`);await game.click('#settingsClose');
     assert.deepEqual(await page.evaluate(checksum),original,'menu resize recreated the actual portrait images');
    }
    assert.deepEqual(game.errors,[]);suite.report.runs.push({kind:'responsive programme menus',character:'claire',status:suite.report.failures.length?'FAIL':'PASS',layouts});continue;
   }
   await game.click('#settingsBtn');assert(await page.locator('#settingsDialog').evaluate(e=>e.open));const sound=await page.locator('#muteBtn').getAttribute('aria-pressed');await game.click('#muteBtn');assert.notEqual(await page.locator('#muteBtn').getAttribute('aria-pressed'),sound);await game.click('#muteBtn');
   assert.equal(await page.locator('#autoOpenBtn').getAttribute('aria-pressed'),'true','Auto-open must default ON');
   const autoTarget=await page.locator('#autoOpenBtn').boundingBox();assert(autoTarget?.width>=44&&autoTarget?.height>=44,'Auto-open needs an accessible touch target');
   await game.click('#controlsDetails summary');const help=await page.locator('.controls-guide').innerText();assert(/Flow/.test(help)&&help.includes(String(CHARGED_HOLD)),'optional help omitted the quick charge');for(const label of['FLIP','LAYOUT','TWIST','PIKE','STAR','CORK'])assert(help.includes(label),`optional help omitted ${label}`);await game.click('#controlsDetails summary');
   await game.click('#recordsDetails summary');
   const scoreRows=await page.locator('#menuBoard .bRow').evaluateAll(rows=>rows.map(row=>[...row.children].map(cell=>cell.textContent)));
   const classic=scoreRows.filter(row=>/^PLAYER /.test(row[0]||''));assert.equal(classic.length,10,'the shell dropped a historical leaderboard record');
   assert.deepEqual(classic.map(row=>[row[0],Number(row[1].replace(/,/g,''))]),JSON.parse(board).map(row=>[row.i,row.s]));
   if((await game.menuState()).shell)assert.equal(scoreRows.filter(row=>['MARINA','AIRSHOW','REGATTA'].includes(row[0])).length,3,'the shell omitted the current show records');
   assert(await page.locator('#previousShows').isVisible(),'old show records have no on-demand archive');
   const archive=await page.locator('.previous-record').evaluateAll(rows=>rows.map(row=>({show:row.dataset.show,version:Number(row.dataset.version),text:row.innerText,label:row.getAttribute('aria-label')})));
   assert.equal(archive.length,SHOWS.length*2,'both historical versions must remain separately visible');
   assert.deepEqual(archive.map(row=>`${row.version}:${row.show}`).sort(),[1,2].flatMap(version=>SHOWS.map(show=>`${version}:${show.id}`)).sort(),'an archive version/show row was duplicated or omitted');
   for(const row of archive){
    assert([1,2].includes(row.version),'archive row has no version identity');const key=`ts3d_show_progress_v${row.version}`,i=SHOWS.findIndex(show=>show.id===row.show);
    const old=JSON.parse(LEGACY_RECORDS[key]).shows[row.show].variants,stars=Math.max(...old.map(v=>v.stars)),score=Math.max(...old.map(v=>v.score)),length=({1:[6,8,10],2:[10,14,18]})[row.version][i];
    assert(row.text.includes(`${length} catches`)&&row.label.includes(`${stars} of 3 stars`)&&row.label.includes(String(score)),'an archive was relabelled or merged into the new shows');
   }
   assert.deepEqual(await page.locator('.show-rating').allTextContents(),SHOWS.map(()=>'☆☆☆'),'old medals falsely completed the longer shows');await game.click('#settingsClose');
   if(index===viewports.length-1){
    await game.setAutoOpen(false);assert.equal(await page.locator('#flowBrief').innerText(),'MANUAL OPEN');assert.equal(await page.evaluate(()=>localStorage.getItem('ts3d_autoopen')),'0');
    await game.reload();assert.equal((await game.menuState()).autoOpenPreference,false,'manual preference did not survive a real reload');
    await game.setAutoOpen(true);await game.reload();assert.equal((await game.menuState()).autoOpenPreference,true,'Flow preference did not survive a real reload');
   }
   await page.keyboard.press('Tab');const focus=await page.evaluate(()=>({tag:document.activeElement.tagName,outline:getComputedStyle(document.activeElement).outlineStyle}));assert(focus.tag==='BUTTON'&&focus.outline!=='none','keyboard focus has no visible cue');
   for(const show of SHOWS)await menuLayout(game,show,p,{capture:true});
   if(index===viewports.length-1){
    for(const show of SHOWS.slice(1)){await game.start(show.id);assert.equal((await game.read()).active,show.start,'menu PLAY ignored the chosen show');await game.menu();}
    const original=await page.evaluate(checksum);for(const extra of additional){await profile(page,extra);for(const show of SHOWS)await menuLayout(game,show,extra,{capture:!extra.safe&&show.id==='marina'});assert.deepEqual(await page.evaluate(checksum),original,'resize recreated the portraits');}await profile(page,p);
   }
   await game.start('marina');await game.advance(1);assert.equal(await page.locator('.pick.claire').getAttribute('aria-pressed'),'true');await controlLayout(game,'initial swing');
   const completed=await finish(game,SHOWS[0],{sixStyles:true});await resultLayout(game,'marina',p,{capture:true});
   const run={kind:`UI ${suffix(p)}`,character:'claire',status:'PASS',firstShow:completed,programmes:[]};suite.report.runs.push(run);
   if(index===viewports.length-1){
    for(const resultShow of SHOWS){
     if(resultShow.id!=='marina'){await profile(page,p);await game.click('#nextShowBtn');await game.advance(1);assert.equal((await game.read()).show.id,resultShow.id,'NEXT selected the wrong show');run.programmes.push(await finish(game,resultShow));}
     for(const size of profiles){await profile(page,size);await resultLayout(game,resultShow.id,size,{capture:!size.safe&&[320,390,844,1280].includes(size.width)&&[568,844,390,720].includes(size.height)});}
    }
    await profile(page,p);const retryRoute=(await game.read()).show.routeKey;await game.click('#replayBtn');await game.advance(1);assert.equal((await game.read()).show.routeKey,retryRoute,'REPLAY changed the authored route');
    for(const size of profiles){await profile(page,size);await controlLayout(game,suffix(size));await image(game,`figures-dock-${suffix(size)}`);}await profile(page,p);
    await game.setAutoOpen(false);run.manualOpen=await transfer(game,{style:'tuck',manual:true});
    await game.launch(TAP_HOLD);await game.advance(120,'age',.08);await game.figure('tuck');await game.advance(300,'land');const missed=await game.read();assert(['fumble','water'].includes(missed.state),'manual mode without OPEN never exposed RETRY');
    assert.equal((await page.locator('#tapBtn .action-label').innerText()).trim(),'RETRY');const retryBox=await page.locator('#tapBtn').boundingBox();assert(retryBox&&retryBox.width>=44&&retryBox.height>=44);
    await game.press();await game.advance(30);const retried=await game.read();assert.equal(retried.state,'swing');assert.equal(retried.active,missed.active);assert.equal(retried.routine.pending.score,0,'RETRY retained provisional air points');await game.setAutoOpen(true);
   }else{await game.click('#replayBtn');await game.advance(1);}
   await game.click('#pauseBtn');assert.equal((await game.read()).mode,'paused');assert(!(await page.locator('#tapBtn').isVisible()));await game.click('#pauseSettingsBtn');await page.keyboard.press('Escape');assert.equal((await game.read()).mode,'paused');await game.click('#resumeBtn');assert.equal((await game.read()).mode,'playing');
   await game.menu();await game.click('#settingsBtn');await game.click('#dailyBtn');await game.advance(1);assert(await page.evaluate(()=>__game.state().mode==='playing'&&__game.daily().active&&!document.getElementById('settingsDialog').open));await game.menu();
   assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);await game.context.setOffline(true);assert(await page.evaluate(()=>document.fonts.check('400 48px "Trapeze Display"')&&document.fonts.check('600 18px "Trapeze Interface"')),'local licensed fonts stopped working offline');await game.context.setOffline(false);
   if(index===viewports.length-1){const origin=new URL(page.url()).origin;for(const alias of aliases){await page.goto(`${origin}/${alias}?lowfx&compat=1#continue`,{waitUntil:'domcontentloaded'});await page.waitForURL(url=>url.pathname==='/'&&url.searchParams.get('compat')==='1');assert(page.url().endsWith('#continue'),`alias dropped hash ${alias}`);}assert.equal((await page.goto(`${origin}/definitely-missing`)).status(),404);}
  }catch(error){await image(game,'FAIL-'+suffix(p)).catch(()=>{});suite.report.runs.push({kind:'failure',character:'claire',status:'FAIL',error:error.message,last:await game.read().catch(()=>null)});throw error;}
  finally{await game.context.close();currentGame=null;}
 }
 const sitemap=await readFile(path.join(site,'sitemap.xml'),'utf8');assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),['https://wonderself.github.io/trapeze/']);
 const manifest=JSON.parse(await readFile(path.join(site,'manifest.json'),'utf8'));assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');
 for(const scope of['2d','3d']){const legacy=JSON.parse(await readFile(path.join(site,scope,'manifest.json'),'utf8'));assert.deepEqual([legacy.id,legacy.start_url,legacy.scope],['./','../','../']);}
 suite.report.layoutProfiles=quickMenu?quickProfiles.length:profiles.length;suite.report.programmes=SHOWS.map(s=>s.id);suite.report.styles=styles;suite.report.autoOpenDefault=true;suite.report.aliases=quickMenu?0:aliases.length;
}catch(error){fail(error.stack||error.message);}
finally{if(currentGame)await currentGame.context.close().catch(()=>{});await suite.finish();}
