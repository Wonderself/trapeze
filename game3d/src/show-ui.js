const $ = id => document.getElementById(id);
const number = value => Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : 0;
const display = value => number(value).toLocaleString('en');
const names = {tuck:'FLIP',layout:'LAYOUT',twist:'TWIST'};
const briefs = {
  marina:'Land a figure · Thread a ring',
  airshow:'Land 2 styles · Link an aerial combo',
  regatta:'Land all 3 styles · Thread 2 rings',
};
const setText = (element, value) => { if(element && element.textContent !== String(value)) element.textContent = String(value); };

// This renderer reads programme/routine snapshots. Gameplay, input ownership,
// physical contacts and score banking remain entirely in the engine.
export function createShowUI({onSelectShow=()=>{},onNextShow=()=>{}}={}) {
  const choices=$('showChoices'),brief=$('showGoalBrief'),progressLabel=$('runProgress');
  const pendingLabel=$('pendingScore'),feed=$('trickFeed'),stars=$('resultStars'),goals=$('resultObjectives');
  let menuKey='';
  // Moving focus to a result action must not turn a held Enter into Next.
  document.addEventListener('keydown',event=>{
    if(event.repeat&&(event.code==='Enter'||event.code==='Space')&&event.target.closest?.('button'))event.preventDefault();
  },true);
  choices?.addEventListener('click',event=>{
    const button=event.target.closest('button[data-show]');
    if(button && choices.contains(button)) onSelectShow(button.dataset.show);
  });
  $('nextShowBtn')?.addEventListener('click',()=>onNextShow());

  function menu({definitions=[],selected={id:'marina',variant:0},progress={shows:[]}}={}) {
    if(typeof selected==='string') selected={id:selected,variant:0};
    const key=JSON.stringify([selected,progress]);if(key===menuKey)return;menuKey=key;
    for(const button of choices?.querySelectorAll('[data-show]')||[]) {
      const chosen=button.dataset.show===selected.id;
      button.classList.toggle('selected',chosen);button.setAttribute('aria-pressed',String(chosen));
      const record=progress.shows?.find(show=>show.id===button.dataset.show);
      const count=Math.min(3,number(record?.stars));
      setText(button.querySelector('.show-rating'),'★'.repeat(count)+'☆'.repeat(3-count));
      button.setAttribute('aria-label',`${button.dataset.show}, ${count} of 3 stars`);
    }
    const show=definitions.find(item=>item.id===selected.id)||definitions[0];
    if(show)setText(brief,`${show.transfers} catches · ${briefs[show.id]||show.objectives?.slice(1).map(goal=>goal.label).join(' · ')||''}`);
    if(choices)choices.dataset.variant=String(number(selected.variant));
  }
  function hud({show={},routine={}}={}) {
    const current=number(show.progress?.current),total=number(show.progress?.total||show.transfers);
    setText(progressLabel,`${current} / ${total}`);
    progressLabel?.setAttribute('aria-label',`${current} of ${total} catches`);
    progressLabel?.setAttribute('role','progressbar');progressLabel?.setAttribute('aria-valuemin','0');
    progressLabel?.setAttribute('aria-valuemax',String(total));progressLabel?.setAttribute('aria-valuenow',String(current));
    const pending=number(routine.pending?.score??routine.pending?.points??routine.pending);
    setText(pendingLabel,pending?`+${display(pending)} AIR`:'');
    const sequence=Array.isArray(routine.chain)?routine.chain
      :Array.isArray(routine.pending?.figures)?routine.pending.figures
      :Array.isArray(routine.figures)?routine.figures:[];
    const labels=sequence.map(value=>names[typeof value==='string'?value:value.type]).filter(Boolean);
    const currentType=names[routine.figure?.type];
    setText(feed,pending?(labels.length?labels.slice(-3).join(' + '):currentType||''):'');
  }
  function result(value,progress={shows:[]}) {
    if(!value)return;
    const earned=Math.min(3,number(value.stars));
    [...(stars?.children||[])].forEach((star,index)=>star.classList.toggle('off',index>=earned));
    stars?.setAttribute('aria-label',`${earned} of 3 stars`);
    setText($('bigmsg'),value.finished?`${value.name} COMPLETE`:'TRY AGAIN');
    const saved=progress.shows?.find(show=>show.id===value.id);
    const best=saved?.variants?.[value.variant]?.bestScore??saved?.bestScore??value.score;
    setText($('bigsub'),`${display(value.score)} POINTS · BEST ${display(best)}`);
    $('newBest')?.classList.toggle('hidden',!value.newBest);
    if(goals) {
      while(goals.children.length<(value.objectives?.length||0)) {
        const item=document.createElement('li');
        for(const className of ['goal-mark','goal-label','goal-progress']) {
          const span=document.createElement('span');span.className=className;item.appendChild(span);
        }
        goals.appendChild(item);
      }
      while(goals.children.length>(value.objectives?.length||0))goals.lastElementChild.remove();
      (value.objectives||[]).forEach((goal,index)=>{
        const item=goals.children[index];item.classList.toggle('done',!!goal.done);
        setText(item.children[0],'✓');setText(item.children[1],goal.label);
        setText(item.children[2],`${number(goal.current)} / ${number(goal.target)}`);
      });
    }
    $('nextShowBtn')?.classList.toggle('hidden',!value.finished);
    $('over')?.setAttribute('data-show',value.id);
    $('over')?.setAttribute('data-stars',String(earned));
    (value.finished?$('nextShowBtn'):$('replayBtn'))?.focus({preventScroll:true});
  }
  return {menu,hud,result};
}
