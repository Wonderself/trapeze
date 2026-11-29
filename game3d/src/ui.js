import {initCharacterSelect} from './character-select.js';

let initialized=false;
export function initUI(shell){
 if(initialized)return;initialized=true;
 const sheet=document.getElementById('settingsDialog'),openButton=document.getElementById('settingsBtn'),closeButton=document.getElementById('settingsClose');
 let returnFocus=openButton;
 function openSettings(event){
  event.stopPropagation();returnFocus=event.currentTarget;shell.refresh();
  if(window.__game?.state().mode==='playing')window.__game.pause();
  if(!sheet.open)sheet.showModal();
 }
 openButton.addEventListener('click',openSettings);
 document.getElementById('pauseSettingsBtn').addEventListener('click',openSettings);
 closeButton.addEventListener('click',()=>sheet.close());
 sheet.addEventListener('click',event=>{
  if(event.target!==sheet)return;const r=sheet.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)sheet.close();
 });
 sheet.addEventListener('close',()=>{if(returnFocus&&!returnFocus.closest('.hidden'))returnFocus.focus({preventScroll:true});});
 addEventListener('keydown',event=>{
  if(!sheet.open||event.code!=='Escape')return;
  event.preventDefault();event.stopImmediatePropagation();sheet.close();
 },true);
 const visibility=()=>{document.documentElement.dataset.pageHidden=String(document.hidden);};
 document.addEventListener('visibilitychange',visibility);visibility();
 void initCharacterSelect();
}
