import {CHARACTER_TEXTURE_KINDS,CHARACTER_RENDER_MODE,CHARACTER_RENDER_PROFILE_ID} from './character-render-profile.js';
// Optional menu byte downloads. This module never imports/evaluates the engine,
// constructs an actor, decodes a game image or creates a rendering context.
const BUILD_ID=typeof __TRAPEZE_BUILD_ID__==='undefined'?'dev':__TRAPEZE_BUILD_ID__;
const characters=new Set(['marc','claire']),shows=new Set(['marina','airshow','regatta']);
const kinds=CHARACTER_TEXTURE_KINDS;
const sharedCode=url=>/\.(?:js|wasm)(?:\?|$)/.test(url);

// Decode completion and RAF callbacks are not native paint evidence. Observe
// explicitly tagged welcome images independently of LCP candidate ranking. Browsers without
// these timing APIs use a labelled visible render opportunity, never a claimed
// measured paint. This optional promise is independent of the real PLAY path.
export function waitForWelcomePaint({welcomeReady=Promise.resolve(),performance:perf=globalThis.performance,PerformanceObserver:Observer=globalThis.PerformanceObserver,document:doc=globalThis.document,requestFrame=globalThis.requestAnimationFrame?.bind(globalThis),cancelFrame=globalThis.cancelAnimationFrame?.bind(globalThis),setTimer=setTimeout,clearTimer=clearTimeout,timeout=30000}={}){
 const supported=Observer?.supportedEntryTypes||[],nativeTiming=!!perf&&supported.includes('paint')&&supported.includes('element');
 return new Promise(resolve=>{
  let content=null,image=null,imageIdentifier=null,ready=false,finished=false,timer=null,frame=null;const observers=[];
  const finish=proof=>{if(finished)return;finished=true;if(timer!==null)clearTimer(timer);if(frame!==null)cancelFrame?.(frame);for(const observer of observers)observer.disconnect();doc?.removeEventListener?.('visibilitychange',fallback);resolve(proof);};
  const maybe=()=>{if(ready&&content!==null&&image!==null)finish({kind:'observed-welcome-paint',firstContentfulPaintAt:content,welcomeImagePaintAt:image,imageIdentifier,paintAPI:'element',observedAt:perf.now()});};
  const accept=entries=>{
   for(const entry of entries){
    if(!Number.isFinite(entry.startTime)||entry.startTime<0)continue;
    if(entry.name==='first-contentful-paint')content=entry.startTime;
    if(entry.entryType==='element'){
     const element=entry.element,rect=entry.intersectionRect,id=entry.identifier;
     const tagged=element?.tagName==='IMG'&&element.getAttribute?.('elementtiming')===id;
     const welcome=id==='welcome-backdrop'&&!!element?.closest?.('#welcomeBackdrop')||['marc','claire'].some(actor=>id==='welcome-portrait-'+actor&&element?.dataset?.portrait===actor);
     // startTime can fall back to loadTime; only a positive native renderTime
     // witnesses paint. Same-origin images expose that timestamp directly.
     if(tagged&&welcome&&typeof entry.url==='string'&&entry.url===element.currentSrc&&Number.isFinite(entry.renderTime)&&entry.renderTime>0&&Number.isFinite(rect?.width)&&rect.width>0&&Number.isFinite(rect?.height)&&rect.height>0){image=entry.renderTime;imageIdentifier=id;}
    }
   }
   maybe();
  };
  function fallback(){
   if(finished||!ready)return;
   if(doc?.hidden){if(timer!==null)clearTimer(timer);if(frame!==null)cancelFrame?.(frame);timer=frame=null;return;}
   if(timer!==null||frame!==null)return;
   if(typeof requestFrame!=='function'){finish(null);return;}
   frame=requestFrame(()=>{frame=null;timer=setTimer(()=>{timer=null;if(doc?.hidden){fallback();return;}finish({kind:'render-opportunity',reason:'paint-timing-unavailable',observedPaint:false,delayAfterFrameMs:200,observedAt:perf?.now?.()??null});},200);});
  }
  if(nativeTiming){
   try{
    for(const type of ['paint','element']){const observer=new Observer(list=>accept(list.getEntries()));observers.push(observer);observer.observe({type,buffered:true});}
    accept(perf.getEntriesByType?.('paint')||[]);
    timer=setTimer(()=>finish(null),timeout);
   }catch{finish(null);}
  }else doc?.addEventListener?.('visibilitychange',fallback);
  Promise.resolve(welcomeReady).then(()=>{if(finished)return;ready=true;if(nativeTiming)maybe();else fallback();},()=>finish(null));
 });
}

export function menuPrefetchPolicy({hidden=false,online=true,connection}={}){
 if(hidden)return'hidden';if(online===false)return'offline';
 if(connection?.saveData)return'save-data';
 if(/^(?:slow-2g|2g|3g)$/.test(connection?.effectiveType||''))return'constrained-network';
 if(Number.isFinite(connection?.downlink)&&connection.downlink>0&&connection.downlink<1.5||Number.isFinite(connection?.rtt)&&connection.rtt>=500)return'constrained-network';
 return null;
}
export function menuPrefetchPlan(manifest,{character,showId},buildId,baseURL,{historicalProfile}={}){
 const historical=historicalProfile==='cartoon-09-soft-lit-toon-01';
 if(historicalProfile!==undefined&&!historical)throw Error('Unknown explicit historical prefetch profile');
 const kinds=historical?['face-color','hair']:CHARACTER_TEXTURE_KINDS;
 const pixel=!historical&&CHARACTER_RENDER_MODE==='pixel'&&CHARACTER_RENDER_PROFILE_ID==='pixel14-voxel-v1';
 if(!characters.has(character)||!shows.has(showId)||manifest?.version!==2||manifest.buildId!==buildId||manifest.packsVersion!==1||!Array.isArray(manifest.assets)||new Set(manifest.assets).size!==manifest.assets.length)throw Error('Menu prefetch needs the matching release registry');
 const shared=manifest.packs?.shared,actor=manifest.packs?.['character:'+character];
 if(pixel&&actor?.renderProfile!=='pixel14-voxel-v1')throw Error('Pixel prefetch requires its exact zero-atlas recipe profile');
 if(!shared||shared.kind!=='shared'||!Array.isArray(shared.assets)||!actor||actor.kind!=='character'||actor.character!==character||actor.expectedTextures!==kinds.length||!Array.isArray(actor.textureAssets)||actor.textureAssets.length!==kinds.length||!Array.isArray(actor.geometryAssets)||actor.geometryAssets.length!==1||!Array.isArray(actor.assets)||actor.assets.length!==kinds.length+actor.geometryAssets.length)throw Error('Incomplete selected prefetch packs');
 if(shared.assets.some(url=>typeof url!=='string'||/^\.\/textures\/characters\/[^/]+\.webp(?:\?|$)/.test(url)||/^\.\/assets\/character-(?:marc|claire)-[^/]+\.js$/.test(url)))throw Error('Actor atlases cannot belong to common prefetch bytes');
 for(const kind of kinds)if(!actor.textureAssets.includes(`./textures/characters/${character}-${kind}.webp?v=${buildId}`)||actor.textureAssets.some(url=>!actor.assets.includes(url)))throw Error('Selected actor URL belongs to another release');
 for(const url of actor.geometryAssets)if(url.match(/^\.\/assets\/character-(marc|claire)-[^/]+\.js$/)?.[1]!==character||!actor.assets.includes(url)||shared.assets.includes(url))throw Error('Selected geometry chunk belongs to another actor or shared pack');
 if(!shared.assets.some(url=>/^\.\/assets\/main-[^/]+\.js$/.test(url))||!shared.assets.some(url=>/^\.\/assets\/(?:pixel-)?player-[^/]+\.js$/.test(url)))throw Error('Common engine byte dependencies are missing');
 const base=new URL(baseURL),allowed=new Set(manifest.assets),result=[],seen=new Set();
 const add=(url,scope)=>{if(typeof url!=='string'||!url.startsWith('./')||/[#:%\\]/.test(url)||url.slice(2).split('?')[0].split('/').some(part=>!part||part.startsWith('.'))||!allowed.has(url))throw Error('Invalid prefetch registry URL');const resolved=new URL(url,base);if(resolved.origin!==base.origin||!resolved.pathname.startsWith(new URL('.',base).pathname))throw Error('Prefetch must stay inside this release');if(!seen.has(resolved.href)){seen.add(resolved.href);result.push({url:resolved.href,scope});}};
 for(const url of shared.assets.filter(sharedCode))add(url,'shared');
 for(const url of actor.assets)add(url,'selection');
 for(const url of shared.assets.filter(url=>!sharedCode(url)))add(url,'shared');
 return result;
}

export function createMenuPrefetch({buildId=BUILD_ID,baseURL=globalThis.document?.baseURI,fetch:fetchBytes=globalThis.fetch?.bind(globalThis),document:doc=globalThis.document,navigator:nav=globalThis.navigator,
 scheduleIdle=callback=>globalThis.requestIdleCallback?requestIdleCallback(callback,{timeout:2500}):setTimeout(callback,450),cancelIdle=id=>globalThis.cancelIdleCallback?cancelIdleCallback(id):clearTimeout(id),
 setTimer=setTimeout,clearTimer=clearTimeout,AbortController:Abort=globalThis.AbortController,now=()=>globalThis.performance?.now?.()??Date.now(),onState=()=>{},selectionDelay=180,requestTimeout=20000,historicalProfile}={}){
 let ready=false,disposed=false,handedOff=false,state=null,selectionKey='',manifest=null,manifestTask=null,manifestFailed=false,idle=null,debounce=null,plan=[];
 const active=new Map(),done=new Set(),failed=new Set();let requested=0,aborted=0,firstStartedAt=null,welcomePaint=null;
 const reason=()=>menuPrefetchPolicy({hidden:!!doc?.hidden,online:nav?.onLine,connection:nav?.connection});
 const usable=()=>!disposed&&ready&&!handedOff&&state&&!state.pending&&state.phase!=='playing'&&!reason()&&typeof fetchBytes==='function'&&typeof Abort==='function';
 function snapshot(){return{kind:'byte-prefetch',buildId,phase:disposed?'disposed':handedOff?'handed-off':!ready?'waiting-for-welcome':reason()||manifestFailed?'deferred':active.size||manifestTask?'fetching':plan.length&&plan.every(item=>done.has(item.url))?'cached-bytes':idle!==null||debounce!==null?'scheduled':'idle',character:state?.character,showId:state?.showId,active:active.size+(manifestTask?1:0),completed:done.size,wanted:plan.length,requested,aborted,failed:failed.size,firstStartedAt,welcomePaint};}
 function emit(){try{onState(snapshot());}catch{}}
 function clearSchedule(){if(idle!==null)cancelIdle(idle);if(debounce!==null)clearTimer(debounce);idle=debounce=null;}
 function abortTask(task){if(!task.detached&&!task.controller.signal.aborted){aborted++;task.controller.abort();}}
 function suspend(){clearSchedule();if(manifestTask)abortTask(manifestTask);for(const task of active.values())abortTask(task);emit();}
 function reconcile(){
  if(!manifest||!state)return;plan=menuPrefetchPlan(manifest,state,buildId,baseURL,{historicalProfile});const wanted=new Set(plan.map(item=>item.url));
  for(const[url,task]of active)if(!wanted.has(url))abortTask(task);
 }
 async function consume(response,signal){
  if(!response?.ok){await response?.body?.cancel?.().catch(()=>{});throw Error('Optional prefetch HTTP '+response?.status);}
  if(response.body?.getReader){const reader=response.body.getReader();try{for(;;){if(signal.aborted)throw Error('Aborted');const{done}=await reader.read();if(done)break;}}finally{reader.releaseLock?.();}}
  else await response.arrayBuffer();
  if(signal.aborted)throw Error('Aborted');
 }
 function makeTask(){const task={controller:new Abort(),detached:false,timedOut:false,timer:null};task.timer=setTimer(()=>{if(!task.detached){task.timedOut=true;task.controller.abort();}},requestTimeout);return task;}
 function markStarted(){if(firstStartedAt===null)firstStartedAt=now();requested++;}
 function request(url,task){if(task.controller.signal.aborted)throw Error('Aborted');markStarted();return fetchBytes(url,{method:'GET',credentials:'same-origin',cache:'force-cache',priority:'low',signal:task.controller.signal});}
 function schedule(){if(!usable()||idle!==null||debounce!==null)return;if(manifestFailed||manifest&&plan.every(item=>done.has(item.url)||failed.has(item.url)||active.has(item.url)))return;idle=scheduleIdle(()=>{idle=null;pump();});emit();}
 function pump(){
  if(!usable()){emit();return;}
  if(!manifest){
   if(manifestTask||active.size||manifestFailed)return;const task=makeTask();manifestTask=task;emit();
   // no-cache revalidates the unversioned registry; its buildId must still match
   // the executing shell. An old controller can only defer prefetch, never mix releases.
   markStarted();Promise.resolve().then(()=>fetchBytes(new URL('./precache-assets.json',baseURL).href,{credentials:'same-origin',cache:'no-cache',priority:'low',signal:task.controller.signal})).then(async response=>{if(!response?.ok)throw Error('Optional registry unavailable');const value=await response.json();if(task.controller.signal.aborted||disposed)return;menuPrefetchPlan(value,state,buildId,baseURL,{historicalProfile});manifest=value;reconcile();}).catch(()=>{if(!task.controller.signal.aborted||task.timedOut)manifestFailed=true;}).finally(()=>{clearTimer(task.timer);if(manifestTask===task)manifestTask=null;emit();schedule();});return;
  }
  reconcile();for(const item of plan){if(active.size>=2)break;if(done.has(item.url)||failed.has(item.url)||active.has(item.url))continue;const task=makeTask();active.set(item.url,task);emit();
   Promise.resolve().then(()=>request(item.url,task)).then(response=>consume(response,task.controller.signal)).then(()=>done.add(item.url)).catch(()=>{if(!task.controller.signal.aborted||task.timedOut)failed.add(item.url);}).finally(()=>{clearTimer(task.timer);if(active.get(item.url)===task)active.delete(item.url);emit();schedule();});
  }
 }
 function update(next){
  if(disposed)return;state={character:next.character,showId:next.showId,phase:next.phase,pending:next.pending};
  if(next.pending||next.phase==='playing'){handoff(next);return;}
  handedOff=false;const key=next.character;if(key!==selectionKey){selectionKey=key;clearSchedule();manifestFailed=false;failed.clear();try{reconcile();}catch{manifest=null;manifestFailed=true;plan=[];}if(usable())debounce=setTimer(()=>{debounce=null;schedule();},selectionDelay);}else schedule();emit();
 }
 function handoff(intent=state){
  if(disposed)return;if(intent)state={...state,...intent};clearSchedule();try{reconcile();}catch{}handedOff=true;
  // Existing useful transfers now serve an explicit PLAY. Do not abort a
  // response the real dynamic import/loader may already share through the SW.
  if(manifestTask){abortTask(manifestTask);clearTimer(manifestTask.timer);}const wanted=new Set(plan.map(item=>item.url));for(const[url,task]of active){if(!wanted.has(url))abortTask(task);else{task.detached=true;clearTimer(task.timer);}}emit();
 }
 function refresh(){if(disposed)return;if(reason()){suspend();return;}manifestFailed=false;failed.clear();schedule();}
 function controllerChanged(){if(disposed)return;manifest=null;manifestFailed=false;plan=[];suspend();schedule();}
 const win=doc?.defaultView;doc?.addEventListener?.('visibilitychange',refresh);win?.addEventListener?.('online',refresh);win?.addEventListener?.('offline',refresh);nav?.connection?.addEventListener?.('change',refresh);nav?.serviceWorker?.addEventListener?.('controllerchange',controllerChanged);
 function dispose(){if(disposed)return;disposed=true;suspend();doc?.removeEventListener?.('visibilitychange',refresh);win?.removeEventListener?.('online',refresh);win?.removeEventListener?.('offline',refresh);nav?.connection?.removeEventListener?.('change',refresh);nav?.serviceWorker?.removeEventListener?.('controllerchange',controllerChanged);}
 return{update,handoff,snapshot,refresh,ready(paint=null){if(!disposed){ready=true;welcomePaint=paint;schedule();emit();}},dispose};
}
