import {characterIdentityHash} from './character-identity.js';
import portraitRuntime from './assets/portraits/runtime.json' with {type:'json'};

// The browser discovers these static, offline-authored images in the initial HTML. Selection
// never imports a model, loads its textures or creates another render context.
let initialized;
export function initCharacterSelect(){
  if(initialized)return initialized;
  const images=[...document.querySelectorAll('img[data-portrait]')];
  const root=document.documentElement;
  root.dataset.portraitMode='static-images';root.dataset.portraits='loading';
  const refresh=()=>{
    root.dataset.portraits=images.length!==2?'unavailable':images.every(image=>image.dataset.portraitState==='ready')?'ready'
      :images.some(image=>image.dataset.portraitState==='unavailable')?'unavailable':'loading';
  };
  initialized=Promise.all(images.map(image=>new Promise(resolve=>{
    const identity=portraitRuntime.portraits[image.dataset.portrait],attempted=new Set();let settled=false,epoch=0;
    const finish=()=>{refresh();if(!settled){settled=true;resolve();}};
    image.dataset.source=identity?.source||'original-character-illustration';image.dataset.character=image.dataset.portrait;
    image.dataset.modelIdentityHash=characterIdentityHash(image.dataset.portrait)||'';
    if(identity?.source==='native-game-model-still'){
      delete image.dataset.artHash;image.dataset.renderHash=identity.renderHash||'';image.dataset.portraitModelIdentityHash=identity.modelIdentityHash||'';
    }else{
      image.dataset.artHash=identity?.artHash||'';delete image.dataset.renderHash;delete image.dataset.portraitModelIdentityHash;
    }
    delete image.dataset.identityHash;image.dataset.portraitState='loading';
    const candidates=[...new Set([...image.srcset.split(',').map(value=>value.trim().split(/\s+/)[0]),image.src]
      .filter(Boolean).map(url=>new URL(url,document.baseURI).href))];
    const loaded=async()=>{
      const request=++epoch,current=image.currentSrc||image.src;
      try{if(image.decode)await image.decode();}catch{if(!image.complete||!image.naturalWidth){failed();return;}}
      if(request!==epoch||current!==(image.currentSrc||image.src))return;
      if(!image.naturalWidth){failed();return;}
      image.hidden=false;image.dataset.portraitState='ready';image.dataset.loadedSource=current;
      const variant=identity?.variants.find(item=>current.includes(item.file.replace('.webp','')));
      image.dataset.imageSha256=variant?.sha256||'';image.dataset.imageWidth=String(variant?.width||'');
      finish();
    };
    const failed=()=>{
      ++epoch;attempted.add(image.currentSrc||image.src);
      const alternative=candidates.find(url=>!attempted.has(url));
      if(alternative){
        attempted.add(alternative);image.dataset.fallback='true';image.srcset='';image.src=alternative;return;
      }
      image.hidden=true;image.dataset.portraitState='unavailable';finish();
    };
    image.addEventListener('load',loaded);image.addEventListener('error',failed);
    if(image.complete){if(image.naturalWidth)loaded();else failed();}
  }))).then(()=>{refresh();});
  if(!images.length){root.dataset.portraits='unavailable';}
  return initialized;
}
