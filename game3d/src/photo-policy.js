// Keep a first landing, an improved aerial routine, and the final landing.
// Ordinary catches never require a CPU image readback on every bar.
export function createPhotoPolicy(){
 let captures=0,best=-Infinity,finalSaved=false;const seen=new Set();
 function reset(){captures=0;best=-Infinity;finalSaved=false;seen.clear();}
 function consider({flightId,styles=0,figures=0,perfect=false,final=false}={}){
  if(finalSaved||!Number.isInteger(flightId)||flightId<1||seen.has(flightId))return false;
  seen.add(flightId);
  const bounded=(value,max)=>Number.isFinite(value)?Math.max(0,Math.min(max,value)):0;
  const merit=bounded(styles,6)*10+bounded(figures,8)+(perfect?.5:0);
  const take=final?!finalSaved:captures===0||captures<2&&merit>best;
  if(!take)return false;
  captures++;best=Math.max(best,merit);if(final)finalSaved=true;return true;
 }
 return{reset,consider,snapshot:()=>({captures,best:Number.isFinite(best)?best:null,finalSaved})};
}
