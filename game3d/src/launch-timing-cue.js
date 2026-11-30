// Display-only forecast. The engine still judges the actual release instant.
// A bounded simulation-time cache avoids forecasting a full charge every frame.
export function createLaunchTimingCue({forecast,interval=.08}){
 if(typeof forecast!=='function'||!Number.isFinite(interval)||interval<=0)throw new TypeError('A forecast callback and positive simulation interval are required');
 let key=null,at=-Infinity,prediction=null;
 return {
  update({timing,visible=false,charging=false,time=0,identity=null}={}){
   if(!visible||!timing){key=null;prediction=null;at=-Infinity;return {...timing,visible:false,charging,prediction:null};}
   if(charging)return {...timing,visible:true,charging:true,prediction:null};
   if(identity!==key||time<at||time-at>=interval||!prediction){
    prediction=forecast()||null;key=identity;at=time;
   }
   return {...timing,visible:true,charging:false,prediction};
  }
 };
}
