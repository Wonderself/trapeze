import {initUI} from './ui.js';
import {initMenuShell} from './menu-shell.js';
import {initAudio,setMuted} from './audio.js';
import {registerWelcomeServiceWorker,prepareOfflineGame} from './service-worker-client.js';
import {initCharacterSelect} from './character-select.js';
import {createMenuPrefetch,waitForWelcomePaint} from './menu-prefetch.js';
import {initFestivalOptions} from './festival-options.js';

// A real PLAY/Daily gesture is the only path that evaluates the engine graph.
// After the static welcome paints, idle fetches may cache its exact bytes.
let prefetch;
const shell=initMenuShell({
  onMenuState:state=>prefetch?.update(state),
  onGesture:intent=>{prefetch?.handoff(intent);setMuted(intent.settings.mute);initAudio();},
  onStarted:intent=>{
    const prepare=()=>{void prepareOfflineGame({character:intent.character,environment:intent.showId}).catch(()=>{});};
    // Give the first real game frame a paint before warming unused actors and
    // remaining districts. Failed starts never compete for these downloads.
    requestAnimationFrame(()=>setTimeout(()=>{
      if(globalThis.requestIdleCallback)requestIdleCallback(prepare,{timeout:2000});
      else setTimeout(prepare,1000);
    },0));
  },
  beforeImport:()=>new Promise(resolve=>{
    let frame,done=false;
    const finish=()=>{if(done)return;done=true;clearTimeout(timeout);cancelAnimationFrame(frame);resolve();};
    const timeout=setTimeout(finish,80);
    frame=requestAnimationFrame(()=>setTimeout(finish,0));
  }),
  loadScene:async()=>{
    performance.mark('trapeze-scene-import-start');
    const module=await import('./main.js');
    await module.ready;
    performance.mark('trapeze-scene-ready');return module;
  },
});
window.__menuShell=shell;
initUI(shell);
initFestivalOptions();
// The vector wordmark has no text glyphs. Decode its already-preloaded local
// display face explicitly so offline result screens keep the complete font set.
// This promise never delays the welcome or a real PLAY gesture.
if(document.fonts)void document.fonts.load('400 48px "Trapeze Display"').catch(()=>{});
prefetch=createMenuPrefetch({onState:state=>{document.documentElement.dataset.menuPrefetch=state.phase;}});
window.__menuPrefetch=prefetch;
prefetch.update(shell.snapshot());
// Image decoding is only for the already visible HTML portraits. Registering
// the matching welcome worker lets its existing cache serve exact release URLs.
// None of these optional promises delays a real PLAY request.
const welcomeReady=Promise.allSettled([initCharacterSelect(),document.fonts?.ready??Promise.resolve()]);
void waitForWelcomePaint({welcomeReady}).then(async paint=>{
  if(!paint)return;
  await registerWelcomeServiceWorker().catch(()=>null);
  prefetch.ready(paint);
});
if(document.readyState==='complete')void registerWelcomeServiceWorker().catch(()=>{});
else addEventListener('load',()=>{void registerWelcomeServiceWorker().catch(()=>{});},{once:true});
