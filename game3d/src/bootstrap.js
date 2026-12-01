import {initUI} from './ui.js';
import {initMenuShell} from './menu-shell.js';
import {initAudio,setMuted} from './audio.js';
import {registerWelcomeServiceWorker,prepareOfflineGame} from './service-worker-client.js';
import {initCharacterSelect} from './character-select.js';
import {createMenuWarmup,waitForWelcomeRenderOpportunity} from './menu-warmup.js';
import {initFestivalOptions} from './festival-options.js';

// Paint the static welcome first, then prepare the actual selected game in the
// background. A real PLAY/Daily gesture alone starts its clock and score.
let warmup;
const shell=initMenuShell({
  onMenuState:state=>warmup?.update(state),
  onGesture:intent=>{warmup?.handoff(intent);setMuted(intent.settings.mute);initAudio();},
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
warmup=createMenuWarmup({controller:shell,onState:state=>{document.documentElement.dataset.menuWarmup=state.phase;}});
window.__menuWarmup=warmup;
warmup.update(shell.snapshot());
// SW registration and full offline caching are optional byte work. Neither is
// allowed to hold up the visible welcome, its automatic preload, or PLAY.
const welcomeReady=Promise.allSettled([initCharacterSelect(),document.fonts?.ready??Promise.resolve()]);
void waitForWelcomeRenderOpportunity({welcomeReady}).then(proof=>{
  warmup.ready(proof);
  void registerWelcomeServiceWorker().catch(()=>null);
});
if(document.readyState==='complete')void registerWelcomeServiceWorker().catch(()=>{});
else addEventListener('load',()=>{void registerWelcomeServiceWorker().catch(()=>{});},{once:true});
