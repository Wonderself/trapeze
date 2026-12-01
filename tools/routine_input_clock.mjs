// Test-only clock bridge. Loading, paint, GPU preparation and ordinary browser
// activity keep native wall time. A held operator input uses the SAME declared
// virtual time as the controlled RAF, so protocol latency cannot charge a tap.
// No app state, event, pose, launch decision or receiving target is replaced.
export function installRoutineInputClock(environment=globalThis){
 const performance=environment.performance,nativeNow=performance.now.bind(performance),sources=new Set();
 const clock={
  contract:'controlled-native-input-interval-v1',
  begin(source){if(typeof source!=='string'||!source)throw Error('A native input source is required');sources.add(source);},
  end(source){sources.delete(source);},
  reset(){sources.clear();},
  snapshot(){return{contract:this.contract,sources:[...sources],active:sources.size>0};},
 };
 Object.defineProperty(performance,'now',{configurable:true,value:()=>{
  if(!sources.size)return nativeNow();
  const now=environment.__routineVirtualNow?.();
  if(!Number.isFinite(now))throw Error('Controlled input requires the actual routine RAF clock');
  return now;
 }});
 environment.__routineInputClock=clock;
 return clock;
}
