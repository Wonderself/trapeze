import './ui.js';

// Let the HTML portraits paint before the synchronous world/renderer setup.
// A bounded wait also works in background tabs with throttled animation frames
// or when a portrait is slow/unavailable; scenery must not depend on either image.
async function bootScene(){
const controls=[...document.querySelectorAll('.pick[data-char],#playBtn,#dailyBtn')];
for(const control of controls){control.disabled=true;control.setAttribute('aria-busy','true');}
document.documentElement.dataset.sceneBoot='waiting-for-paint';
await new Promise(resolve=>{
  const timeout=setTimeout(resolve,300);
  Promise.allSettled([...document.querySelectorAll('img[data-portrait]')].map(image=>image.decode?.()))
    .then(()=>{clearTimeout(timeout);resolve();});
});
// rAF callbacks run before presentation and alone do not prove that the menu
// reached the screen. Observe a real first contentful paint where supported.
if(globalThis.PerformanceObserver?.supportedEntryTypes?.includes('paint')){
  await new Promise(resolve=>{
    const finish=()=>{observer.disconnect();clearTimeout(timeout);resolve();};
    const observer=new PerformanceObserver(list=>{
      if(list.getEntries().some(entry=>entry.name==='first-contentful-paint'))finish();
    });
    const timeout=setTimeout(finish,1200);
    observer.observe({type:'paint',buffered:true});
  });
}
await new Promise(resolve=>{
  let frame,done=false;
  const finish=()=>{if(done)return;done=true;clearTimeout(timeout);cancelAnimationFrame(frame);resolve();};
  const timeout=setTimeout(finish,180);
  frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(finish);});
});
performance.mark('trapeze-scene-import-start');
document.documentElement.dataset.sceneBoot='preparing';
await import('./main.js');
for(const control of controls){control.disabled=false;control.setAttribute('aria-busy','false');}
document.documentElement.dataset.sceneBoot='ready';
performance.mark('trapeze-scene-ready');
}
bootScene();
