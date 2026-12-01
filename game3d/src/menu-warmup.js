// One background preparation of the selected playable scene. The welcome stays
// ordinary static HTML; only a real PLAY can advance the game clock or score.
export const MENU_WARMUP_CONTRACT='visible-welcome-preload-v1';

export function waitForWelcomeRenderOpportunity({welcomeReady=Promise.resolve(),document:doc=globalThis.document,performance:perf=globalThis.performance,PerformanceObserver:Observer=globalThis.PerformanceObserver,requestFrame=globalThis.requestAnimationFrame?.bind(globalThis),cancelFrame=globalThis.cancelAnimationFrame?.bind(globalThis),setTimer=setTimeout,clearTimer=clearTimeout,now=()=>globalThis.performance?.now?.()??Date.now(),readinessBudget=2000,nativePaintBudget=5000}={}){
 const supported=Observer?.supportedEntryTypes||[];
 let native=!!perf&&supported.includes('paint')&&supported.includes('element');
 return new Promise(resolve=>{
  let ready=false,finished=false,frame=null,timer=null,budget=null,paintTimer=null,expired=false,reason='decoded-welcome',content=null,image=null,imageIdentifier=null;
  const observers=[];
  function finish(proof){
   if(finished)return;finished=true;if(frame!==null)cancelFrame?.(frame);if(timer!==null)clearTimer(timer);if(budget!==null)clearTimer(budget);if(paintTimer!==null)clearTimer(paintTimer);
   for(const observer of observers)observer.disconnect();doc?.removeEventListener?.('visibilitychange',schedule);resolve(proof);
  }
  function measured(){
   if(!native||!ready||doc?.hidden||content===null||image===null)return false;
   finish({kind:'observed-welcome-paint',observedPaint:true,firstContentfulPaintAt:content,welcomeImagePaintAt:image,imageIdentifier,paintAPI:'element',readiness:reason,observedAt:now()});return true;
  }
  function schedule(){
   if(finished||!ready)return;
   if(doc?.hidden){if(frame!==null)cancelFrame?.(frame);if(timer!==null)clearTimer(timer);frame=timer=null;return;}
   if(measured()||native&&!expired)return;
   if(frame!==null||timer!==null)return;
   const fallback=()=>{timer=null;if(doc?.hidden){schedule();return;}if(measured())return;finish({kind:'render-opportunity',observedPaint:false,reason:native?'native-paint-timeout':reason,delayAfterFrameMs:200,observedAt:now()});};
   if(typeof requestFrame!=='function'){timer=setTimer(fallback,200);return;}
   frame=requestFrame(()=>{frame=null;timer=setTimer(fallback,200);});
  }
  function accept(entries){
   if(finished)return;
   for(const entry of entries){
    if(!Number.isFinite(entry.startTime)||entry.startTime<0)continue;
    if(entry.name==='first-contentful-paint')content=entry.startTime;
    if(entry.entryType!=='element')continue;
    const element=entry.element,rect=entry.intersectionRect,id=entry.identifier;
    const tagged=element?.tagName==='IMG'&&element.getAttribute?.('elementtiming')===id;
    const welcome=id==='welcome-backdrop'&&!!element?.closest?.('#welcomeBackdrop')||['marc','claire'].some(actor=>id==='welcome-portrait-'+actor&&element?.dataset?.portrait===actor);
    // Decoded images, loadTime and an unpainted RAF do not attest visible pixels.
    if(tagged&&welcome&&typeof entry.url==='string'&&entry.url===element.currentSrc&&Number.isFinite(entry.renderTime)&&entry.renderTime>0&&Number.isFinite(rect?.width)&&rect.width>0&&Number.isFinite(rect?.height)&&rect.height>0){image=entry.renderTime;imageIdentifier=id;}
   }
   measured();
  }
  if(native){
   try{
    for(const type of ['paint','element']){const observer=new Observer(list=>accept(list.getEntries()));observers.push(observer);observer.observe({type,buffered:true});}
    accept(perf.getEntriesByType?.('paint')||[]);accept(perf.getEntriesByType?.('element')||[]);
    paintTimer=setTimer(()=>{paintTimer=null;expired=true;schedule();},nativePaintBudget);
   }catch{native=false;reason='paint-observation-unavailable';for(const observer of observers)observer.disconnect();}
  }
  budget=setTimer(()=>{budget=null;if(!ready){ready=true;reason='welcome-readiness-budget';schedule();}},readinessBudget);
  Promise.resolve(welcomeReady).then(()=>{if(finished||ready)return;ready=true;if(budget!==null)clearTimer(budget);budget=null;schedule();},()=>{if(finished||ready)return;ready=true;reason='welcome-image-fallback';schedule();});
  doc?.addEventListener?.('visibilitychange',schedule);
 });
}

export function createMenuWarmup({controller,document:doc=globalThis.document,navigator:nav=globalThis.navigator,setTimer=setTimeout,clearTimer=clearTimeout,now=()=>globalThis.performance?.now?.()??Date.now(),onState=()=>{},selectionDelay=120}={}){
 if(!controller?.preload||!controller?.snapshot)throw new TypeError('A preload-capable menu controller is required');
 let ready=false,disposed=false,startedAt=null,welcomePaint=null,timer=null,state=null,key='',attempted='',running=null,phase='waiting-for-welcome';
 const choice=s=>`${s?.character||''}:${s?.showId||''}:${s?.variant??0}`;
 function snapshot(){const menu=controller.snapshot();return{contract:MENU_WARMUP_CONTRACT,version:1,phase,character:menu.character,showId:menu.showId,variant:menu.variant,pendingPlay:menu.pending,ready:menu.preloaded===true,firstStartedAt:startedAt,welcomePaint,preparation:menu.warmup,hidden:!!doc?.hidden};}
 function emit(){try{onState(snapshot());}catch{}}
 function clearSchedule(){if(timer!==null)clearTimer(timer);timer=null;}
 function usable(){const menu=state||controller.snapshot();return!disposed&&ready&&!doc?.hidden&&!menu.pending&&menu.phase!=='playing';}
 function schedule(){
  if(!usable()){emit();return;}
  const menu=state||controller.snapshot(),selected=choice(menu);
  if(menu.preloaded&&menu.warmup?.character===menu.character&&menu.warmup?.showId===menu.showId&&menu.warmup?.variant===menu.variant){phase='ready';emit();return;}
  if(attempted===selected||timer!==null)return;
  phase='scheduled';timer=setTimer(()=>{timer=null;if(!usable())return;attempted=choice(controller.snapshot());if(startedAt===null)startedAt=now();phase='preparing';emit();
   const job=Promise.resolve().then(()=>controller.preload());running=job;
   job.then(result=>{if(disposed||running!==job)return;const menu=controller.snapshot();if(menu.pending||menu.phase==='playing')phase='playing';else if(doc?.hidden)phase='suspended';else phase=result&&menu.preloaded?'ready':'error';emit();}).catch(()=>{if(!disposed&&running===job){phase='error';emit();}}).finally(()=>{if(running===job)running=null;});
  },selectionDelay);emit();
 }
 function update(next){
  if(disposed)return;state=next;const selected=choice(next);
  if(next.pending||next.phase==='playing'){key=selected;attempted=selected;clearSchedule();phase='playing';emit();return;}
  if(phase==='playing'&&!next.error){attempted='';clearSchedule();}
  if(selected!==key){key=selected;attempted='';running=null;clearSchedule();}
  // Settings may change while the same prewarm is pending. Do not create a
  // second preparation or turn a transient status render into a retry loop.
  if(next.warmup?.phase==='ready')phase='ready';
  else if(next.warmup?.phase==='error')phase='error';
  schedule();
 }
 function suspend(){
  if(disposed)return;
  if(doc?.hidden){clearSchedule();const menu=controller.snapshot();if(!menu.pending&&menu.phase!=='playing'){controller.cancelStart?.();running=null;attempted='';phase='suspended';emit();}}
  else{state=controller.snapshot();attempted='';schedule();}
 }
 function retry(){if(disposed)return;state=controller.snapshot();attempted='';schedule();}
 function handoff(){clearSchedule();phase='playing';emit();}
 doc?.addEventListener?.('visibilitychange',suspend);const win=doc?.defaultView;win?.addEventListener?.('online',retry);
 return{snapshot,update,handoff,refresh:retry,ready(proof){if(disposed)return;ready=true;welcomePaint=proof;state=controller.snapshot();schedule();},dispose(){if(disposed)return;disposed=true;clearSchedule();doc?.removeEventListener?.('visibilitychange',suspend);win?.removeEventListener?.('online',retry);phase='disposed';emit();}};
}
