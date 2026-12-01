// Own only native input edges. A cancelled gesture is never a jump release.
// Charge duration and the actual launch decision remain in the game simulation.
export function createPrimaryInput({enabled=()=>true,onDown,onUp,onCancel}={}){
 if([onDown,onUp,onCancel].some(callback=>typeof callback!=='function'))throw new TypeError('Primary input needs down, up and cancel callbacks');
 let pointer=null;
 const keys=new Map();
 const acceptedKey=event=>event.code==='Space'||event.code==='Enter';
 const prevent=event=>event.preventDefault?.();
 function finishPointer(event,cancel=false,reason='pointercancel'){
  if(!pointer||event.pointerId!==pointer.id)return false;
  const owned=pointer;pointer=null;
  // Clear ownership before releasing capture: lostpointercapture may fire now.
  try{owned.target?.releasePointerCapture?.(owned.id);}catch{}
  if(cancel)onCancel('pointer',reason);else onUp('pointer');
  return true;
 }
 return{
  pointerDown(event){
   if(!enabled()||pointer||(event.pointerType==='mouse'&&event.button!==0))return false;
   if(!Number.isFinite(event.pointerId))return false;
   prevent(event);pointer={id:event.pointerId,target:event.currentTarget};
   try{event.currentTarget?.setPointerCapture?.(event.pointerId);}catch{}
   onDown('pointer');return true;
  },
  pointerUp:event=>finishPointer(event,!enabled(),'disabled'),
  pointerCancel:event=>finishPointer(event,true,'pointercancel'),
  lostPointerCapture:event=>finishPointer(event,true,'lostpointercapture'),
  keyDown(event,{source=event.code==='Space'?'space':'enter',accept=true}={}){
   if(!acceptedKey(event))return false;
   if(keys.has(event.code)){prevent(event);return true;}
   if(!enabled()||!accept||event.repeat)return false;
   const held=[...keys.values()].includes(source);
   prevent(event);keys.set(event.code,source);if(!held)onDown(source);return true;
  },
  keyUp(event){
   if(!keys.has(event.code))return false;
   const source=keys.get(event.code);keys.delete(event.code);prevent(event);
   if(![...keys.values()].includes(source)){if(enabled())onUp(source);else onCancel(source,'disabled');}
   return true;
  },
  activate(event){
   if(!enabled()||event.detail!==0||pointer||keys.size)return false;
   prevent(event);onDown('assistive');onUp('assistive');return true;
  },
  cancelAll(reason='cancelled'){
   if(pointer)finishPointer({pointerId:pointer.id},true,reason);
   const sources=[...new Set(keys.values())];keys.clear();
   for(const source of sources)onCancel(source,reason);
  },
  snapshot:()=>({pointerId:pointer?.id??null,keys:[...keys].map(([code,source])=>({code,source}))}),
 };
}
