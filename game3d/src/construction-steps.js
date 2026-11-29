// The synchronous and cooperative builders consume the very same work. A
// yield never changes random seeds, geometry order or the finished scene.
export function finishConstruction(steps){
 let next;do{next=steps.next();}while(!next.done);return next.value;
}
const yieldToHost=()=>globalThis.scheduler?.yield?globalThis.scheduler.yield():new Promise(resolve=>setTimeout(resolve,0));
export async function finishConstructionAsync(steps,{budgetMs=8,yieldControl=yieldToHost,onProgress=()=>{},stats,measureUnits=Boolean(stats)}={}){
 const metrics=stats||{},clock=()=>performance.now(),began=clock();let start=began,units=0,yields=0,maxSliceMs=0,maxUnitMs=0,slowestPhase=null,cpuMs=0,phase='world';
 // Let the static welcome and its pending selection paint before assembling.
 await yieldControl();start=clock();
 for(;;){
  const unitStart=measureUnits?clock():0,next=steps.next(),now=clock();units++;
  if(typeof next.value==='string')phase=next.value;
  if(measureUnits){const unitMs=now-unitStart;if(unitMs>maxUnitMs){maxUnitMs=unitMs;slowestPhase=next.done?'world-finish':phase;}}
  const elapsed=now-start;
  if(next.done){cpuMs+=elapsed;maxSliceMs=Math.max(maxSliceMs,elapsed);Object.assign(metrics,{units,yields,cpuMs,maxSliceMs,wallMs:clock()-began},measureUnits?{maxUnitMs,slowestPhase}:{});onProgress({phase:'ready',...metrics});return next.value;}
  if(elapsed>=budgetMs){
   cpuMs+=elapsed;maxSliceMs=Math.max(maxSliceMs,elapsed);yields++;
   Object.assign(metrics,{units,yields,cpuMs,maxSliceMs,wallMs:clock()-began},measureUnits?{maxUnitMs,slowestPhase}:{});onProgress({phase,...metrics});
   await yieldControl();start=clock();
  }
 }
}
