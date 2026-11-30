// Resource ownership is independent of Three/DOM, so cancellation and cleanup
// can be verified without pretending a CPU test is a rendering benchmark.
export function createEnvironmentResources({load,dispose,onChange=()=>{}}){
 const records=new Map();let requested=null,active=null,destroyed=false;
 function release(id){const record=records.get(id);if(record?.resource){dispose(record.resource);record.resource=null;}if(record?.status!=='loading')records.delete(id);}
 function trim(){for(const[id,record]of records)if(id!==active&&id!==requested){if(record.status==='loading')record.controller.abort();else release(id);}}
 function state(){return{requested,active,resident:[...records.values()].filter(r=>r.resource).map(r=>r.id),records:[...records.values()].map(({id,status,error})=>({id,status,error}))};}
 function prepare(id){
  if(destroyed)return Promise.resolve(false);
  requested=id;let record=records.get(id);
  if(record?.status==='ready'){trim();onChange(state());return Promise.resolve(true);}
  if(record?.status==='loading'&&!record.controller.signal.aborted){onChange(state());return record.promise;}
  // A failed download is a real retry; ready resources never reload.
  record={id,status:'loading',resource:null,error:null,promise:null,controller:new AbortController()};records.set(id,record);trim();onChange(state());
  record.promise=Promise.resolve().then(()=>load(id,{signal:record.controller.signal})).then(resource=>{
   if(destroyed||record.controller.signal.aborted||(requested!==id&&active!==id)){dispose(resource);if(records.get(id)===record)records.delete(id);onChange(state());return false;}
   record.resource=resource;record.status='ready';trim();onChange(state());return true;
  }).catch(error=>{record.status='error';record.error=String(error?.message||error);if(destroyed||record.controller.signal.aborted||requested!==id&&active!==id){if(records.get(id)===record)records.delete(id);}onChange(state());return false;});
  return record.promise;
 }
 function activate(id){
  const record=records.get(id);if(destroyed||requested!==id||record?.status!=='ready')return null;
  active=id;trim();onChange(state());return record.resource;
 }
 function deactivate(){active=null;trim();onChange(state());}
 function cancel(){requested=active;trim();onChange(state());}
 function destroy(){destroyed=true;requested=null;active=null;for(const[id,record]of records){record.controller.abort();release(id);}onChange(state());}
 function ready(){const record=records.get(requested);return record?.status==='ready'?Promise.resolve(true):record?.promise||Promise.resolve(false);}
 return{prepare,activate,deactivate,cancel,ready,dispose:destroy,state,get:id=>records.get(id)?.resource||null};
}
