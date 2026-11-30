const clamp=value=>Math.max(0,Math.min(1,Number.isFinite(value)?value:0));
const labels={early:'EARLY',late:'LATE',good:'GOOD',perfect:'NICE'};
const known=value=>Object.prototype.hasOwnProperty.call(labels,value);
const descriptions={early:'Too early. Release in the green window.',late:'Too late. Release in the green window.',good:'Good release timing.',perfect:'Perfect release timing.'};
const windowOf=value=>Array.isArray(value)&&value.length===2?value.map(clamp).sort((a,b)=>a-b):[0,0];

export function timingGaugeState(input={}){
  const good=windowOf(input.good),rawPerfect=windowOf(input.perfect);
  const perfect=rawPerfect.map(value=>Math.min(good[1],Math.max(good[0],value)));
  const grade=input.grade||input.phase;
  const feedback=known(input.feedback)?input.feedback:null;
  const prediction=input.charging!==true&&input.prediction&&Number.isFinite(input.prediction.cursor)
    ?{cursor:clamp(input.prediction.cursor),grade:known(input.prediction.grade)?input.prediction.grade:'waiting'}:null;
  return {visible:input.visible===true,cursor:clamp(input.cursor),good,perfect,charging:input.charging===true,prediction,
    grade:known(grade)?grade:'waiting',feedback,suitable:input.suitable!==false,
    direction:input.direction<0?'backward':'forward'};
}

// No clock, animation loop, layout reads or gameplay prediction lives here.
// The caller owns swing visibility and the ~0.8 s feedback lifetime in sim time.
export function createTimingGauge({container}){
  if(!container?.ownerDocument)throw new TypeError('A timing gauge container is required');
  const document=container.ownerDocument;
  const element=(className,parent)=>{const node=document.createElement('span');node.className=className;parent.append(node);return node;};
  container.classList.add('jump-timing');container.hidden=true;
  const track=element('timing-track',container);
  track.setAttribute('role','meter');track.setAttribute('aria-label','Jump release timing');
  track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');
  const good=element('timing-good',track),perfect=element('timing-perfect',track),cursor=element('timing-cursor',track);
  for(const node of[good,perfect,cursor])node.setAttribute('aria-hidden','true');
  const prediction=element('timing-prediction',track);prediction.setAttribute('aria-hidden','true');prediction.hidden=true;
  const feedback=element('timing-feedback',container);
  feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');feedback.setAttribute('aria-atomic','true');
  let latest=timingGaugeState();
  const transform=(node,value)=>{if(node.style.transform!==value)node.style.transform=value;};
  const attribute=(node,name,value)=>{if(node.getAttribute(name)!==value)node.setAttribute(name,value);};
  function update(input){
    latest=timingGaugeState(input);const state=latest;
    container.hidden=!state.visible&&!state.feedback;track.hidden=!state.visible;feedback.hidden=!state.feedback;
    container.dataset.grade=state.grade;container.dataset.feedback=state.feedback||'';
    container.dataset.direction=state.direction;container.dataset.suitable=String(state.suitable);
    transform(good,`translateX(${state.good[0]*100}%) scaleX(${state.good[1]-state.good[0]})`);
    transform(perfect,`translateX(${state.perfect[0]*100}%) scaleX(${state.perfect[1]-state.perfect[0]})`);
    transform(cursor,`translateX(${state.cursor*100}%)`);
    prediction.hidden=!state.prediction||state.charging;
    if(state.prediction)transform(prediction,`translateX(${state.prediction.cursor*100}%)`);
    container.dataset.chargeReady=String(!!state.prediction&&['good','perfect'].includes(state.prediction.grade));
    attribute(track,'aria-valuenow',String(Math.round(state.cursor*100)));
    attribute(track,'aria-valuetext',state.prediction?(['good','perfect'].includes(state.prediction.grade)?'Hold now — a full charge will reach the green release window.':'Wait before holding — the hollow marker shows a full charge ahead.'):state.grade==='good'||state.grade==='perfect'?'Release now — green window.':'Wait for the green release window.');
    const message=state.feedback?labels[state.feedback]:'';
    if(feedback.textContent!==message)feedback.textContent=message;
    attribute(feedback,'aria-label',state.feedback?descriptions[state.feedback]:'');
    return state;
  }
  update({});
  return {update,debug:()=>latest,destroy:()=>{track.remove();feedback.remove();container.hidden=true;container.classList.remove('jump-timing');}};
}
