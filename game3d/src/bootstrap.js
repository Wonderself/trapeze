import {initUI} from './ui.js';
import {initMenuShell} from './menu-shell.js';
import {initAudio,setMuted} from './audio.js';
import {registerWelcomeServiceWorker,prepareOfflineGame} from './service-worker-client.js';

// A real PLAY/Daily gesture is the only path into the engine's import graph.
// The welcome screen itself is HTML/images and compositor-animated birds.
const shell=initMenuShell({
  onGesture:intent=>{setMuted(intent.settings.mute);initAudio();},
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
if(document.readyState==='complete')void registerWelcomeServiceWorker().catch(()=>{});
else addEventListener('load',()=>{void registerWelcomeServiceWorker().catch(()=>{});},{once:true});
