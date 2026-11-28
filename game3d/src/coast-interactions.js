// Event readback only. Nothing here changes the athlete, targets or physics.
// A finite history makes the visual reactions inspectable without an emitter
// retaining a new object for every frame or every jump through a long run.
export function createCoastInteractions(){
  let previous=null,sequence=0,lastLowRelease=-1;
  const history=[],counts={release:0,catch:0,low:0,water:0};
  const point=hero=>({x:Number(hero?.x)||0,y:Number(hero?.y)||0,z:Number(hero?.z)||0});
  function update(t,context={}){
    const events=[];
    if(context.mode!=='playing'){previous=null;lastLowRelease=-1;return events;}
    const current={phase:context.phase,active:context.active??0,release:context.releaseCount,catchAt:context.catchAt,position:point(context.hero)};
    const emit=type=>{
      const event={type,id:++sequence,time:t,position:{...current.position},active:current.active,release:current.release??counts.release};
      events.push(event);history.push(event);if(history.length>8)history.shift();counts[type]++;
    };
    if(previous){
      const realRelease=Number.isFinite(current.release)&&Number.isFinite(previous.release)
        ? current.release>previous.release : current.phase==='fly'&&previous.phase==='swing';
      if(realRelease){emit('release');lastLowRelease=-1;}
      const realCatch=current.phase==='swing'&&previous.phase!=='swing'&&current.active!==previous.active
        &&(Number.isFinite(current.catchAt)?current.catchAt>0&&Math.abs(t-current.catchAt)<.30:previous.phase==='fly');
      if(realCatch)emit('catch');
      if(current.phase==='swing'&&previous.phase==='water')lastLowRelease=-1;
      const releaseKey=current.release??counts.release;
      const descending=Number.isFinite(context.velocity?.y)?context.velocity.y<-.25:current.position.y<previous.position.y-.001;
      if(['fly','fumble'].includes(current.phase)&&current.position.y<-2.8&&descending&&lastLowRelease!==releaseKey){emit('low');lastLowRelease=releaseKey;}
      if(current.phase==='water'&&previous.phase!=='water')emit('water');
    }
    previous=current;return events;
  }
  return{update,state:()=>({counts:{...counts},recent:history.map(e=>({...e,position:{...e.position}}))})};
}
