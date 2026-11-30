const $ = id => document.getElementById(id);
const number = value => Number.isFinite(Number(value)) ? Math.max(0, Math.floor(Number(value))) : 0;
const display = value => number(value).toLocaleString('en');
const names = {tuck:'FLIP',layout:'LAYOUT',twist:'TWIST',pike:'PIKE',star:'STAR',corkscrew:'CORK'};
const setText = (element, value) => { if(element && element.textContent !== String(value)) element.textContent = String(value); };

// This renderer reads programme/routine snapshots. Gameplay, input ownership,
// physical contacts and score banking remain entirely in the engine.
export function createShowUI({onSelectShow=()=>{},onNextShow=()=>{}}={}) {
  const choices=$('showChoices'),brief=$('showGoalBrief'),progressLabel=$('runProgress');
  const pendingLabel=$('pendingScore'),feed=$('trickFeed'),stars=$('resultStars'),goals=$('resultObjectives');
  const figures=Object.entries({tuck:'flipBtn',layout:'layoutBtn',twist:'twistBtn',pike:'pikeBtn',star:'starBtn',corkscrew:'corkscrewBtn'}).map(([type,id])=>{
    const button=$(id);let count=button?.querySelector('.figure-count');
    if(button&&!count){count=document.createElement('span');count.className='figure-count';count.setAttribute('aria-hidden','true');button.appendChild(count);}
    return{type,button,count};
  });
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

  function modeBrief(autoOpen){
    setText($('flowBrief'),autoOpen?'FLOW / OPEN':'MANUAL OPEN');
    if(choices)choices.dataset.autoOpen=String(autoOpen);
  }
  function previousScores(previous={},archives=[]){
    const section=$('previousShows'),list=section?.querySelector('.previous-records');if(!section||!list)return;
    const records=(archives.length?archives:[previous]).flatMap(archive=>(archive.shows||[])
      .filter(show=>show.stars||show.bestScore).map(show=>({...show,version:archive.version||1})));
    section.classList.toggle('hidden',!records.length);
    while(list.children.length<records.length){
      const row=document.createElement('div');row.className='previous-record';
      const name=document.createElement('span');name.append(document.createElement('b'),document.createElement('small'));
      row.append(name,document.createElement('span'));list.appendChild(row);
    }
    while(list.children.length>records.length)list.lastElementChild.remove();
    records.forEach((show,index)=>{
      const row=list.children[index];row.dataset.show=show.id;row.dataset.version=String(show.version);
      setText(row.children[0].children[0],show.name);setText(row.children[0].children[1],`${number(show.transfers)} catches`);
      setText(row.children[1],`${'★'.repeat(Math.min(3,number(show.stars)))} · ${display(show.bestScore)}`);
      row.setAttribute('aria-label',`Previous show, ${show.name}, ${number(show.transfers)} catches, ${number(show.stars)} of 3 stars, best score ${display(show.bestScore)}`);
    });
  }
  function menu({definitions=[],selected={id:'marina',variant:0},progress={shows:[]},autoOpen=true}={}) {
    if(typeof selected==='string') selected={id:selected,variant:0};
    const key=JSON.stringify([selected,progress,autoOpen]);if(key===menuKey)return;menuKey=key;
    modeBrief(autoOpen);
    previousScores(progress.previous,progress.archives);
    for(const button of choices?.querySelectorAll('[data-show]')||[]) {
      const chosen=button.dataset.show===selected.id;
      button.classList.toggle('selected',chosen);button.setAttribute('aria-pressed',String(chosen));
      const record=progress.shows?.find(show=>show.id===button.dataset.show);
      const count=Math.min(3,number(record?.stars));
      setText(button.querySelector('.show-rating'),'★'.repeat(count)+'☆'.repeat(3-count));
      button.setAttribute('aria-label',`${button.dataset.show}, ${count} of 3 stars`);
    }
    const show=definitions.find(item=>item.id===selected.id)||definitions[0];
    if(show)setText(brief,`${show.transfers} catches · ${show.objectives?.slice(1).map(goal=>goal.label).join(' · ')||''}`);
    if(choices)choices.dataset.variant=String(number(selected.variant));
  }
  function hud({show={},routine={}}={}) {
    if(typeof routine.autoOpen==='boolean')modeBrief(routine.autoOpen);
    const figure=routine.figure||{},completed=Array.isArray(figure.completed)?figure.completed:[];
    for(const item of figures){
      const turns=figure.type?completed.filter(event=>event.type===item.type).length:0;
      const active=figure.type===item.type&&figure.phase==='active';
      item.button?.style.setProperty('--figure-progress',String(active?Math.max(0,Math.min(1,Number(figure.progress)||0)):turns?1:0));
      item.button?.classList.toggle('figure-earned',turns>0);
      setText(item.count,turns>1?`×${turns}`:turns?'✓':'');
    }
    const current=number(show.progress?.current),total=number(show.progress?.total||show.transfers);
    setText(progressLabel,`${current} / ${total}`);
    progressLabel?.style.setProperty('--show-progress',String(total?Math.min(1,current/total):0));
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
    const items=routine.pending?.items||[],starCount=items.filter(item=>item.kind==='star').length,ringCount=items.filter(item=>item.kind==='ring').length;
    const reward=[starCount?`★ +${starCount}`:'',ringCount?`◎ +${ringCount}`:''].filter(Boolean).join(' · ');
    setText(feed,pending?[labels.length?labels.slice(-3).join(' + '):currentType||'',reward].filter(Boolean).join(' · '):'');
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
