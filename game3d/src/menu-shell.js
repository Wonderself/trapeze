import {createShowProgramme} from './show-programme.js';
import {createShowUI} from './show-ui.js';
import {createMenuController,readMenuSettings,saveMenuSetting,readMenuScores} from './menu-state.js';
import {createWelcomeBackdrop} from './welcome-environments.js';

let instance;
export const getMenuShell=()=>instance;
const safeStorage=()=>{try{return globalThis.localStorage;}catch{return null;}};
const text=(element,value)=>{if(element)element.textContent=String(value);};
const label=(button,value)=>{if(!button)return;const node=[...button.childNodes].find(node=>node.nodeType===3);if(node)node.textContent=value;};

// Browsers expose no gamepad button events. Poll only while a connected pad
// can operate the visible welcome screen; an ordinary cold menu has no timer.
export function createWelcomeGamepad({readPads,visible,hidden,onDirection,onPlay,setTimer=setTimeout,clearTimer=clearTimeout,interval=90}){
 let timer=null,active=false,padKey=null,previous={};
 const read=()=>{try{return Array.from(readPads()||[]).find(pad=>pad&&pad.connected!==false)||null;}catch{return null;}};
 const state=pad=>({a:!!pad.buttons?.[0]?.pressed,left:!!pad.buttons?.[14]?.pressed||(pad.axes?.[0]??0)<-.55,right:!!pad.buttons?.[15]?.pressed||(pad.axes?.[0]??0)>.55});
 function stop(){if(timer!==null)clearTimer(timer);timer=null;active=false;padKey=null;previous={};}
 function refresh(){
  const pad=read();if(!pad||!visible()||hidden()){stop();return;}
  const key=`${pad.index}:${pad.id}`;
  if(!active||key!==padKey){active=true;padKey=key;previous=state(pad);}
  if(timer===null)timer=setTimer(poll,interval);
 }
 function poll(){
  timer=null;const pad=read();if(!pad||!visible()||hidden()){stop();return;}
  const key=`${pad.index}:${pad.id}`,next=state(pad);
  if(key!==padKey){padKey=key;previous=next;}
  else{
   const old=previous;previous=next;
   if(next.left&&!old.left)onDirection(-1);
   else if(next.right&&!old.right)onDirection(1);
   if(next.a&&!old.a)onPlay();
  }
  refresh();
 }
 return{refresh,stop};
}
export function initMenuShell({loadScene,onGesture=()=>{},onStarted=()=>{},onMenuState=()=>{},beforeImport=async()=>{},document:doc=globalThis.document,storage=safeStorage()}={}){
 if(instance)return instance;
 const $=id=>doc.getElementById(id),root=doc.documentElement,readProgramme=()=>createShowProgramme({storage});
 let programme=readProgramme(),progress=programme.progress(),controller,gamepad;
 const renderBackdrop=createWelcomeBackdrop(doc);
 const view=createShowUI({onSelectShow:id=>controller.update({showId:id,variant:0}),onNextShow:()=>controller.nextShow()});
 function renderSettings(state){
  const {mute,reduceFx,autoOpen}=state.settings;
  $('muteBtn')?.setAttribute('aria-pressed',String(!mute));$('muteBtn')?.setAttribute('aria-label',mute?'Sound off':'Sound on');
  $('fxBtn')?.setAttribute('aria-pressed',String(reduceFx));$('fxBtn')?.classList.toggle('on',reduceFx);
  $('fxBtn')?.setAttribute('aria-label',reduceFx?'Flashes reduced — tap to restore':'Reduce flashes');
  $('autoOpenBtn')?.setAttribute('aria-pressed',String(autoOpen));
 }
 function render(state){
  renderBackdrop(state.showId);
  root.dataset.menuShell='ready';root.dataset.sceneBoot=state.pending?'loading':state.phase==='error'?'error':state.sceneLoaded?'ready':'deferred';
  root.dataset.menuActive=String(state.phase!=='playing');root.dataset.menuStage=state.phase;root.dataset.gamePreload=state.warmup?.phase||'idle';
  for(const card of doc.querySelectorAll('.pick[data-char]')){const selected=card.dataset.char===state.character;card.classList.toggle('sel',selected);card.setAttribute('aria-pressed',String(selected));card.disabled=false;}
  renderSettings(state);view.menu({definitions:programme.definitions(),selected:{id:state.showId,variant:state.variant},progress,autoOpen:state.settings.autoOpen});
  for(const id of ['playBtn','dailyBtn']){const button=$(id);if(!button)continue;button.disabled=false;button.setAttribute('aria-busy',String(state.pending));button.classList.toggle('preparing',state.pending);if(!state.pending)button.style.setProperty('--prepare-progress','0');}
  label($('playBtn'),state.pending?'PREPARING…':state.phase==='error'?'RETRY':'PLAY');
  const name=programme.definitions().find(show=>show.id===state.showId)?.name||'MARINA';
  label($('dailyBtn'),state.pending?'Preparing…':`Daily ${name}`);
  const status=$('sceneStatus');if(status){status.hidden=!state.pending&&!state.warming&&!state.error;text(status,state.pending?`Preparing ${state.character==='claire'?'Claire':'Marc'}…`:state.error?'Couldn’t prepare the game. Tap RETRY.':state.warming?'Loading game…':'');}
  let daily=null;try{daily=JSON.parse(storage?.getItem('ts3d_show_daily_v3')||'null');}catch{}
  const now=new Date(),day=now.getUTCFullYear()*10000+(now.getUTCMonth()+1)*100+now.getUTCDate(),score=daily?.d===day?daily.scores?.[`${state.showId}:${state.variant}`]:null;
  $('dailyBtn')?.setAttribute('aria-label',`Daily ${name}`+(Number.isFinite(score)&&score>=0?` — best ${Math.floor(score).toLocaleString('en')}`:''));
  gamepad?.refresh();
  try{onMenuState(state);}catch{}
 }
 controller=createMenuController({loadScene,onState:render,onGesture,onStarted,beforeImport,initial:{settings:readMenuSettings(storage)}});
 function renderScores(){
  const scores=readMenuScores(storage),best=$('best'),board=$('menuBoard');
  best?.classList.toggle('hidden',!scores.high);text(best,scores.high?`CLASSIC BEST ${scores.high.toLocaleString('en')} · COMBO ×${scores.combo}`:'');
  if(!board)return;board.replaceChildren();
  const title=doc.createElement('div');title.className='bTitle';text(title,'SHOW RECORDS');board.append(title);
  for(const show of progress.shows){const row=doc.createElement('div');row.className='bRow';for(const value of[show.name,'★'.repeat(show.stars)+'☆'.repeat(3-show.stars),show.bestScore.toLocaleString('en')]){const span=doc.createElement('span');text(span,value);row.append(span);}board.append(row);}
  if(scores.board.length){const heading=doc.createElement('div');heading.className='bTitle';text(heading,'CLASSIC SCORES');board.append(heading);
   for(const saved of scores.board){const row=doc.createElement('div');row.className='bRow';for(const value of[saved.name,saved.score.toLocaleString('en')]){const span=doc.createElement('span');text(span,value);row.append(span);}board.append(row);}}
 }
 function refresh(){programme=readProgramme();progress=programme.progress();controller.update({settings:readMenuSettings(storage)},{silent:true});renderScores();render(controller.snapshot());}
 for(const card of doc.querySelectorAll('.pick[data-char]'))card.addEventListener('click',()=>controller.update({character:card.dataset.char}));
 for(const[id,name]of[['muteBtn','mute'],['fxBtn','reduceFx'],['autoOpenBtn','autoOpen']])$(id)?.addEventListener('click',event=>{
  event.stopPropagation();const value=!controller.snapshot().settings[name];saveMenuSetting(storage,name,value);controller.update({settings:{[name]:value}});
 });
 for(const[id,daily]of[['playBtn',false],['dailyBtn',true]])$(id)?.addEventListener('click',event=>{event.stopPropagation();$('settingsDialog')?.close();void controller.requestStart(daily);});
 const win=doc.defaultView||globalThis.window;
 gamepad=createWelcomeGamepad({readPads:()=>win?.navigator.getGamepads?.(),hidden:()=>doc.hidden,
  visible:()=>controller.snapshot().phase!=='playing'&&!$('menu')?.classList.contains('hidden'),
  onDirection:direction=>doc.querySelector(`.pick[data-char="${direction<0?'marc':'claire'}"]`)?.click(),onPlay:()=>$('playBtn')?.click()});
 win?.addEventListener('gamepadconnected',gamepad.refresh);win?.addEventListener('gamepaddisconnected',gamepad.refresh);
 doc.addEventListener('visibilitychange',gamepad.refresh);
 instance={view,connect:controller.connect,syncSelection:controller.syncSelection,
  requestStart:controller.requestStart,preload:controller.preload,whenReady:controller.whenReady,cancelStart:controller.cancel,
  snapshot:()=>({...controller.snapshot(),programme:{definitions:programme.definitions(),progress:programme.progress()}}),
  refresh,returnToMenu(){if(!controller.isImporting()){controller.syncSelection({settings:readMenuSettings(storage)});controller.returnToMenu();}refresh();}};
 refresh();root.dataset.welcomeReady='true';return instance;
}
