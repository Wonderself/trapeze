// QA-only supplement to the frozen world A/B witness. Never renders or ticks.
// Self-contained so Playwright can serialize the function into page.evaluate.
export async function captureWorldFXWitness({snapshot,mode}={}){
 const host=globalThis.window||globalThis,game=host.__game,fixture=host.__worldAB;
 const fail=message=>{throw Error('World FX witness: '+message);};
 if(!['legacy','cool'].includes(mode))fail('mode must be legacy or cool');
 if(!snapshot?.controls||!game?.inspectFrame||!fixture?.inspect)fail('ready pinned snapshot/game/clock required');
 const finite=(value,label)=>{if(typeof value!=='number'||!Number.isFinite(value))fail('non-finite '+label);return value;};
 function finiteJSON(value,label,seen=new Set()){
  if(value===null||typeof value==='string'||typeof value==='boolean')return;
  if(typeof value==='number'){finite(value,label);return;}
  if(!value||typeof value!=='object')fail('non-JSON '+label);
  if(seen.has(value))fail('cyclic '+label);seen.add(value);
  if(Array.isArray(value))value.forEach((item,i)=>finiteJSON(item,label+'/'+i,seen));
  else for(const[key,item]of Object.entries(value))finiteJSON(item,label+'/'+key,seen);
  seen.delete(value);
 }
 const copyJSON=(value,label)=>{finiteJSON(value,label);return JSON.parse(JSON.stringify(value));};
 const array=(value,label,length)=>{if(!Array.isArray(value)||(length!==undefined&&value.length!==length))fail('invalid '+label);return value.map((n,i)=>finite(n,label+'/'+i));};
 const vector=(value,label,length)=>{if(!value?.toArray)fail('missing '+label);return array(value.toArray(),label,length);};
 const readClock=()=>{const c=fixture.inspect();const value={seed:c.seed,activeFrame:c.activeFrame,events:c.events,nativeInputs:c.nativeInputs};if(!Array.isArray(c.events)||!Array.isArray(c.nativeInputs))fail('incomplete clock tape');return copyJSON(value,'clock');};
 function readPhysical(){if(typeof game.waterFall!=='function')fail('true COM/velocity API required');const state=game.waterFall();return{com:array(state.com,'true COM',3),velocity:array(state.velocity,'true velocity',3)};}
 const clockStart=readClock(),frame=game.inspectFrame(),physicalStart=readPhysical();
 if(!frame.scene||!frame.hero||!frame.environment)fail('actual hero/environment/scene required');
 if(snapshot.phase!==snapshot.controls.phase||snapshot.view!==snapshot.controls.view)fail('snapshot phase/view mismatch');
 if(snapshot.controls.clock?.seed!==clockStart.seed||snapshot.controls.clock?.activeFrame!==clockStart.activeFrame)fail('pinned snapshot clock is stale');
 const bindingKeys=['caseId','phase','view','viewport','quality','camera','clock','simulation','actorIdentity','actorPose','actorGeometry','actorMaterials'],binding={};
 for(const key of bindingKeys){if(!Object.prototype.hasOwnProperty.call(snapshot.controls,key))fail('missing controls binding '+key);binding[key]=snapshot.controls[key];}
 finiteJSON(binding,'controlsBinding');
 const cryptoAPI=globalThis.crypto||host.crypto;if(!cryptoAPI?.subtle)fail('SHA256 unavailable');
 async function shaBytes(view){const bytes=new Uint8Array(view.byteLength);bytes.set(new Uint8Array(view.buffer,view.byteOffset,view.byteLength));const digest=await cryptoAPI.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');}
 const shaText=text=>shaBytes(new TextEncoder().encode(text));
 const controlsBinding=await shaText(JSON.stringify(binding));
 const typedCache=new WeakMap(),geometryCache=new WeakMap(),materialCache=new WeakMap(),textureCache=new WeakMap();
 async function typed(value,label){
  if(!ArrayBuffer.isView(value)||value instanceof DataView)fail('typed array required for '+label);
  if(typedCache.has(value))return typedCache.get(value);
  const work=(async()=>{for(let i=0;i<value.length;i++)finite(value[i],label+'/'+i);return{arrayType:value.constructor.name,length:value.length,byteLength:value.byteLength,sha256:await shaBytes(value)};})();typedCache.set(value,work);return work;
 }
 const canonicalURL=value=>{if(!value)return null;try{const url=new URL(value,host.document?.baseURI||globalThis.document?.baseURI);if(['blob:','data:'].includes(url.protocol))return null;return decodeURIComponent(url.pathname).replace(/^\//,'');}catch{return String(value);}};
 async function imageInfo(image,type,label){
  if(Array.isArray(image))return Promise.all(image.map((item,i)=>imageInfo(item,type,label+'/'+i)));
  if(!image)return null;
  const width=image.videoWidth||image.naturalWidth||image.width||0,height=image.videoHeight||image.naturalHeight||image.height||0,depth=image.depth||1;
  [width,height,depth].forEach((n,i)=>finite(n,label+'/dimension'+i));
  let data=null;if(image.data){data=await typed(image.data,label+'/data');if(type===1016&&image.data.constructor.name==='Uint16Array')for(const n of image.data)if((n&0x7c00)===0x7c00)fail('non-finite half-float '+label);}
  return{width,height,depth,data};
 }
 async function texture(t,label){
  if(textureCache.has(t))return textureCache.get(t);
  const work=(async()=>{
   const image=t.image,images=await imageInfo(image,t.type,label),sourceUrl=canonicalURL(t.userData?.sourceUrl||image?.currentSrc||image?.src),row={isTexture:true,name:t.name||'',sourceUrl,sourceSHA256:t.userData?.sourceSHA256||null,image:images,dataSHA256:!Array.isArray(images)?images?.data?.sha256??null:null};
   for(const key of['mapping','channel','colorSpace','type','format','internalFormat','premultiplyAlpha','flipY','wrapS','wrapT','wrapR','minFilter','magFilter','anisotropy','rotation','generateMipmaps','unpackAlignment','compareFunction'])if(t[key]!==undefined)row[key]=await value(t[key],label+'/'+key);
   for(const key of['repeat','offset','center','matrix'])if(t[key])row[key]=await value(t[key],label+'/'+key);
   row.mipmaps=await Promise.all((t.mipmaps||[]).map((m,i)=>imageInfo(m,t.type,label+'/mip'+i)));
   row.pixelWitness=Array.isArray(images)?images.every(v=>v?.data)?'typed-cube-data':'source-or-unavailable':images?.data?'typed-data':sourceUrl||row.sourceSHA256?'source-url-or-sha':'unavailable-without-readback';
   return row;
  })();textureCache.set(t,work);return work;
 }
 async function value(v,label,seen=new Set()){
  if(v===null||typeof v==='string'||typeof v==='boolean')return v;
  if(typeof v==='number')return finite(v,label);
  if(v?.isTexture)return texture(v,label);
  if(ArrayBuffer.isView(v))return typed(v,label);
  if(v?.isColor)return vector(v,label,3);
  if(v?.isVector2)return vector(v,label,2);
  if(v?.isVector3)return vector(v,label,3);
  if(v?.isVector4||v?.isQuaternion)return vector(v,label,4);
  if(v?.isMatrix3)return vector(v,label,9);
  if(v?.isMatrix4)return vector(v,label,16);
  if(v?.isPlane)return{normal:vector(v.normal,label+'/normal',3),constant:finite(v.constant,label+'/constant')};
  if(!v||typeof v!=='object')fail('unsupported material/uniform value '+label);
  if(seen.has(v))fail('cyclic material/uniform value '+label);seen.add(v);
  let result;if(Array.isArray(v))result=await Promise.all(v.map((item,i)=>value(item,label+'/'+i,new Set(seen))));
  else{const proto=Object.getPrototypeOf(v);if(proto!==Object.prototype&&proto!==null)fail('unsupported object '+label);result={};for(const key of Object.keys(v).sort())result[key]=await value(v[key],label+'/'+key,new Set(seen));}
  seen.delete(v);return result;
 }
 async function attribute(a,label){
  const owner=a.isInterleavedBufferAttribute?a.data:a,raw=await typed(owner.array,label),row={...raw,itemSize:finite(a.itemSize,label+'/itemSize'),count:finite(a.count,label+'/count'),normalized:!!a.normalized,usage:finite(owner.usage,label+'/usage'),interleaved:!!a.isInterleavedBufferAttribute};
  if(a.isInterleavedBufferAttribute){row.stride=finite(a.data.stride,label+'/stride');row.offset=finite(a.offset,label+'/offset');}return row;
 }
 async function geometry(g,label){
  if(geometryCache.has(g))return geometryCache.get(g);
  const work=(async()=>{const attributes={},morphs={};for(const key of Object.keys(g.attributes||{}).sort())attributes[key]=await attribute(g.attributes[key],label+'/'+key);for(const key of Object.keys(g.morphAttributes||{}).sort())morphs[key]=await Promise.all(g.morphAttributes[key].map((a,i)=>attribute(a,label+'/morph/'+key+'/'+i)));const range=g.drawRange||{start:0,count:Infinity};return{attributes,index:g.index?await attribute(g.index,label+'/index'):null,morphAttributes:morphs,morphTargetsRelative:!!g.morphTargetsRelative,groups:(g.groups||[]).map((v,i)=>({start:finite(v.start,label+'/group'+i+'/start'),count:finite(v.count,label+'/group'+i+'/count'),materialIndex:finite(v.materialIndex,label+'/group'+i+'/materialIndex')})),drawRange:{start:finite(range.start,label+'/drawRange/start'),count:range.count===Infinity?'Infinity':finite(range.count,label+'/drawRange/count')}};})();geometryCache.set(g,work);return work;
 }
 async function material(m,label){
  if(materialCache.has(m))return materialCache.get(m);
  const work=(async()=>{
   const row={type:m.type,name:m.name||''},keys=new Set(Object.keys(m).filter(k=>!k.startsWith('_')&&!['id','uuid','version','userData','uniforms','vertexShader','fragmentShader','uniformsGroups'].includes(k)));
   for(const k of['side','shadowSide','blending','blendSrc','blendDst','blendEquation','blendSrcAlpha','blendDstAlpha','blendEquationAlpha','blendColor','blendAlpha','depthFunc','depthTest','depthWrite','colorWrite','stencilWrite','stencilWriteMask','stencilFunc','stencilRef','stencilFuncMask','stencilFail','stencilZFail','stencilZPass','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','alphaTest','alphaHash','alphaToCoverage','premultipliedAlpha','dithering','forceSinglePass','toneMapped','visible','transparent','opacity','vertexColors','precision','clippingPlanes','clipIntersection','clipShadows','fog','wireframe','wireframeLinewidth','flatShading','size','sizeAttenuation','linewidth','color','emissive','emissiveIntensity','roughness','metalness','normalScale','aoMapIntensity','envMapIntensity','ior','specularIntensity','sheen','sheenColor','sheenRoughness','clearcoat','clearcoatRoughness'])if(m[k]!==undefined)keys.add(k);
   for(const key of [...keys].sort()){
    const v=m[key];if(typeof v==='function'||v===undefined)continue;
    // Three r160 uses +Infinity here to disable volume attenuation. Preserve
    // that one material sentinel as a typed JSON token, never as null or as
    // a generic non-finite escape for geometry, uniforms or other properties.
    if(key==='attenuationDistance'&&m.isMeshPhysicalMaterial===true&&m.type==='MeshPhysicalMaterial'&&v===Infinity){row[key]={type:'three-material-sentinel',property:'MeshPhysicalMaterial.attenuationDistance',value:'positive-infinity'};continue;}
    row[key]=await value(v,label+'/'+key);
   }
   row.uniforms={};for(const key of Object.keys(m.uniforms||{}).sort()){if(!m.uniforms[key]||!('value'in m.uniforms[key]))fail('uniform without value '+label+'/'+key);row.uniforms[key]=await value(m.uniforms[key].value,label+'/uniform/'+key);}
   if(m.isShaderMaterial){row.vertexShader=m.vertexShader;row.fragmentShader=m.fragmentShader;if(typeof row.vertexShader!=='string'||typeof row.fragmentShader!=='string')fail('missing shader '+label);}
   row.shaderHooks={};for(const key of['onBeforeCompile','customProgramCacheKey'])if(typeof m[key]==='function')row.shaderHooks[key]=await shaText(Function.prototype.toString.call(m[key]));
   return row;
  })();materialCache.set(m,work);return work;
 }
 const rawNodes=[],sceneChildren=[...frame.scene.children];
 function gather(object,path){if(object===frame.hero||object===frame.environment)return;const children=[...(object.children||[])];rawNodes.push({object,path,children});children.forEach((child,i)=>gather(child,path+'/'+i));}
 sceneChildren.forEach((child,i)=>gather(child,'scene/'+i));
 const trails=rawNodes.filter(({object:o})=>{
  const p=o.geometry?.attributes?.position,m=Array.isArray(o.material)?o.material.length===1?o.material[0]:null:o.material;if(!o.isPoints||p?.count!==36||p.itemSize!==3||!m)return false;
  return mode==='legacy'?m.isPointsMaterial===true&&m.size===.09&&m.opacity===.35&&m.blending===2:o.name==='flightTrail'&&o.userData?.effectId==='flight-trail'&&o.userData?.poolSize===36&&m.isShaderMaterial===true;
 });
 if(trails.length!==1)fail('expected exactly one '+mode+' 36-point trail, found '+trails.length);
 const trailPath=trails[0].path,nodes=[];
 for(const{object:o,path,children}of rawNodes){
  const row={path,name:o.name||'',type:o.type,position:vector(o.position,path+'/position',3),quaternion:vector(o.quaternion,path+'/quaternion',4),scale:vector(o.scale,path+'/scale',3),matrixWorld:vector(o.matrixWorld,path+'/matrixWorld',16),visible:!!o.visible,renderOrder:finite(o.renderOrder,path+'/renderOrder'),frustumCulled:!!o.frustumCulled,castShadow:!!o.castShadow,receiveShadow:!!o.receiveShadow,effectId:o.userData?.effectId??null,poolSize:o.userData?.poolSize??null,children:children.length,geometry:o.geometry?await geometry(o.geometry,path+'/geometry'):null,materials:[]};
  finiteJSON({effectId:row.effectId,poolSize:row.poolSize},path+'/effectIdentity');
  const materials=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let i=0;i<materials.length;i++)row.materials.push(await material(materials[i],path+'/material'+i));
  if(o.isInstancedMesh)row.instances={count:finite(o.count,path+'/instanceCount'),matrix:await attribute(o.instanceMatrix,path+'/instanceMatrix'),color:o.instanceColor?await attribute(o.instanceColor,path+'/instanceColor'):null};
  if(o.isLight){row.light={};for(const k of['color','groundColor','intensity','distance','decay','angle','penumbra','power'])if(o[k]!==undefined)row.light[k]=await value(o[k],path+'/light/'+k);}
  nodes.push(row);
 }
 const sameChildren=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 if(!sameChildren(sceneChildren,frame.scene.children)||rawNodes.some(({object,children})=>!sameChildren(children,object.children||[])))fail('scene topology changed during capture');
 const endFrame=game.inspectFrame();if(endFrame.scene!==frame.scene||endFrame.hero!==frame.hero||endFrame.environment!==frame.environment)fail('scene/actor/environment replaced during capture');
 const physicalEnd=readPhysical(),clockEnd=readClock();if(JSON.stringify(clockStart)!==JSON.stringify(clockEnd))fail('clock/events/native inputs changed during capture');if(JSON.stringify(physicalStart)!==JSON.stringify(physicalEnd))fail('true COM/velocity changed during capture');
 const result={schema:1,caseId:snapshot.controls.caseId,phase:snapshot.phase,view:snapshot.view,mode,controlsBinding,trailPath,nodes,clockStart,clockEnd,com:physicalStart.com,velocity:physicalStart.velocity};finiteJSON(result,'result');return result;
}
