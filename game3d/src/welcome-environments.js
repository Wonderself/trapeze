const worlds=new Set(['marina','airshow','regatta']);
// Decode one requested format off-DOM; a failed or obsolete request can never
// remove the last painted still. This path has no renderer, timer or rAF.
export function createWelcomeBackdrop(doc){
 const picture=doc.querySelector('#welcomeBackdrop picture'),source=picture?.querySelector('source');let image=picture?.querySelector('img');
 const win=doc.defaultView||globalThis.window,media=win?.matchMedia?.(source?.media||'(orientation: portrait)'),root=doc.documentElement;
 const format=()=>media?.matches?'portrait':'landscape';
 let selected='marina',shown={id:'marina',format:format()},requestedKey=`marina:${format()}`,generation=0;
 const state=value=>{root.dataset.welcomePosterState=value;root.dataset.welcomePosterEnvironment=shown.id;root.dataset.welcomePosterFormat=shown.format;};
 state(image?.complete&&image.naturalWidth?'ready':'loading');
 image?.addEventListener('load',()=>{if(requestedKey===`marina:${shown.format}`)state('ready');},{once:true});
 function request(force=false){
  if(!image)return;
  const nextFormat=format(),key=`${selected}:${nextFormat}`;
  if(!force&&key===requestedKey)return;
  requestedKey=key;const token=++generation;
  if(key===`${shown.id}:${shown.format}`){state('ready');return;}
  const id=selected,prefix=id==='marina'?'coast':id,url=`./assets/welcome/${prefix}-${nextFormat}.webp`,candidate=doc.createElement('img');
  // Copy presentation/accessibility only. Copying src first would accidentally
  // request the old or alternate image before the selected format.
  for(const attribute of image.attributes)if(!['src','srcset','sizes'].includes(attribute.name))candidate.setAttribute(attribute.name,attribute.value);
  candidate.loading='eager';candidate.decoding='async';state('loading');
  const loaded=new Promise((resolve,reject)=>{candidate.onload=resolve;candidate.onerror=()=>reject(Error('Welcome image unavailable'));candidate.src=url;});
  void loaded.then(()=>candidate.decode?.()).then(()=>{
   if(token!==generation)return;
   if(!candidate.naturalWidth)throw Error('Welcome image did not decode');
   candidate.onload=candidate.onerror=null;
   // Both picture candidates refer to the already decoded current format.
   // A later orientation change keeps this still until its new format is ready.
   if(source)source.srcset=url;
   picture.replaceChild(candidate,image);image=candidate;shown={id,format:nextFormat};state('ready');
  }).catch(()=>{if(token===generation)state('unavailable');});
 }
 const orientation=()=>request();
 if(media?.addEventListener)media.addEventListener('change',orientation);else media?.addListener?.(orientation);
 win?.addEventListener?.('online',()=>request(true));
 return id=>{if(!worlds.has(id))return;selected=id;root.dataset.welcomeEnvironment=id;request();};
}
