import {AERIAL_COMBOS,FREESTYLE_COMBO,aerialCombo} from './aerial-combo-catalog.js';

export const FESTIVAL_OPTIONS_KEY='ts3d_festival_options_v1';
export const DEFAULT_FESTIVAL_OPTIONS=Object.freeze({combo:'orbit',guides:true,celebrations:true});
const storage=()=>{try{return globalThis.localStorage;}catch{return null;}};
export function normalizeFestivalOptions(value){
 const input=value&&typeof value==='object'?value:{};
 return {combo:input.combo===FREESTYLE_COMBO||aerialCombo(input.combo)?input.combo:DEFAULT_FESTIVAL_OPTIONS.combo,
  guides:typeof input.guides==='boolean'?input.guides:true,
  celebrations:typeof input.celebrations==='boolean'?input.celebrations:true};
}
export function readFestivalOptions(store=storage()){
 try{return normalizeFestivalOptions(JSON.parse(store?.getItem(FESTIVAL_OPTIONS_KEY)||'null'));}catch{return {...DEFAULT_FESTIVAL_OPTIONS};}
}
let controller;
export const getFestivalOptions=()=>controller?.snapshot()||readFestivalOptions();
// Metadata and ordinary DOM only: changing an option at the welcome never
// imports Three, prepares an actor, starts a clock or asks for a GL context.
export function initFestivalOptions({document:doc=globalThis.document,store=storage()}={}){
 if(controller)return controller;
 let current=readFestivalOptions(store);
 const select=doc?.getElementById('comboRecipe');
 if(select){
  select.replaceChildren();
  for(const item of [{id:FREESTYLE_COMBO,label:'Freestyle'},...AERIAL_COMBOS]){
   const option=doc.createElement('option');option.value=item.id;
   option.textContent=item.id===FREESTYLE_COMBO?item.label:`${item.label} · ${item.figures.map(type=>({tuck:'Flip',layout:'Layout',twist:'Twist',pike:'Pike',star:'Star',corkscrew:'Cork'}[type])).join(' → ')}${item.airtime==='HOLD'?' · HOLD':''}`;
   select.append(option);
  }
 }
 function render(){
  if(select)select.value=current.combo;
  for(const[id,key]of [['animalGuidesBtn','guides'],['celebrationsBtn','celebrations']])doc?.getElementById(id)?.setAttribute('aria-pressed',String(current[key]));
 }
 function update(patch){
  current=normalizeFestivalOptions({...current,...patch});
  try{store?.setItem(FESTIVAL_OPTIONS_KEY,JSON.stringify(current));}catch{}
  render();const EventClass=doc?.defaultView?.CustomEvent;
  if(EventClass)doc.dispatchEvent(new EventClass('trapeze:festival-options',{detail:{...current}}));
  return {...current};
 }
 select?.addEventListener('change',()=>update({combo:select.value}));
 for(const[id,key]of [['animalGuidesBtn','guides'],['celebrationsBtn','celebrations']])doc?.getElementById(id)?.addEventListener('click',event=>{event.stopPropagation();update({[key]:!current[key]});});
 controller={snapshot:()=>({...current}),update,refresh:()=>{current=readFestivalOptions(store);render();return {...current};}};
 render();return controller;
}
