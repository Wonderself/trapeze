// CPU assertions shared by native QA. Downloaded bytes never prove decoded
// actors, an evaluated engine, GPU residency or a complete offline game.
import assert from 'node:assert/strict';

export function readColdMenuProof(){
 const game=window.__game;
 return{
  documentURL:location.href,baseURL:document.baseURI,
  buildId:document.querySelector('meta[name="trapeze-build"]')?.content,
  menu:window.__menuShell?.snapshot?.(),prefetch:window.__menuPrefetch?.snapshot?.()??null,
  choice:{character:document.querySelector('.pick[aria-pressed="true"]')?.dataset.char,showId:document.querySelector('#showChoices [aria-pressed="true"]')?.dataset.show},
  enginePresent:!!game,actorPresent:!!game?.inspectFrame?.()?.hero,canvasCount:document.querySelectorAll('canvas').length,
  gl:window.__routineGL??{attempts:window.__swWelcomeGLAttempts,contexts:null},
  importMarks:performance.getEntriesByName('trapeze-scene-import-start').length,
  resources:performance.getEntriesByType('resource').map(entry=>({url:entry.name,type:entry.initiatorType})),
 };
}

export function verifyColdMenuPrefetch(proof,{manifest,requests=[],cacheURLs=[],cacheName,menuPrefetchPlan}={}){
 assert.equal(proof.enginePresent,false,'cold menu evaluated the engine');
 assert.equal(proof.actorPresent,false,'cold menu constructed an actor');
 assert.equal(proof.canvasCount,0,'cold menu created a rendering canvas');
 assert.equal(proof.gl?.attempts,0,'cold menu attempted WebGL');
 assert(proof.gl.contexts===0||proof.gl.contexts===null,'cold menu created WebGL');
 assert.equal(proof.importMarks,0,'cold menu began the real engine import');
 assert.equal(manifest?.version,2,'cold menu lacks its exact offline registry');
 if(cacheName!==undefined)assert.equal(cacheName,'trapeze-stars-'+manifest.buildId,'cold cache belongs to another release');
 const base=new URL(proof.baseURL),documentURL=new URL(proof.documentURL);
 assert.equal(documentURL.origin,base.origin);
 const welcome=new Set([documentURL.href,...manifest.welcome.map(url=>{const resolved=new URL(url,base);assert.equal(resolved.origin,base.origin,'foreign welcome resource');assert(resolved.pathname.startsWith(new URL('.',base).pathname),'welcome resource escaped site root');return resolved.href;})]);
 const registry=new URL('./precache-assets.json',base).href,optional=new Set();
 if(proof.prefetch!==null){
  assert.equal(proof.prefetch.kind,'byte-prefetch');
  assert.match(manifest.buildId,/^[a-f0-9]{12}$/);
  assert.equal(proof.buildId,manifest.buildId,'HTML and registry builds differ');
  assert.equal(proof.prefetch.buildId,manifest.buildId,'prefetch snapshot belongs to another build');
  assert.equal(proof.menu?.character,proof.choice.character,'DOM and shell character differ');
  assert.equal(proof.menu?.showId,proof.choice.showId,'DOM and shell show differ');
  assert.equal(proof.prefetch.character,proof.choice.character,'prefetch and current character differ');
  assert.equal(proof.prefetch.showId,proof.choice.showId,'prefetch and current show differ');
  assert.equal(typeof menuPrefetchPlan,'function','use the actual runtime prefetch plan');
  for(const row of menuPrefetchPlan(manifest,proof.choice,manifest.buildId,base.href))optional.add(row.url);
 }
 const allowed=new Set([...welcome,...optional]);if(proof.prefetch!==null)allowed.add(registry);
 const check=(rows,label)=>{
  for(const row of rows){
   const value=typeof row==='string'?{url:row}:row,url=new URL(value.url,base).href;
   assert(allowed.has(url),`${label}: URL outside exact welcome/selected prefetch plan: ${url}`);
   if(!welcome.has(url)&&(optional.has(url)||url===registry))assert.equal(value.type,'fetch',`${label}: optional bytes require an explicit fetch resource type`);
  }
 };
 check(requests,'request');check(proof.resources,'document resource');
 for(const url of cacheURLs)assert(allowed.has(new URL(url,base).href)||new URL(url,base).href===registry,'cold cache contains an unapproved/full-ready resource: '+url);
 return{kind:proof.prefetch===null?'legacy-zero-game-bytes':'exact-selected-byte-prefetch',buildId:manifest.buildId,choice:proof.choice,optionalURLs:[...optional],requests:requests.length,documentResources:proof.resources.length};
}
