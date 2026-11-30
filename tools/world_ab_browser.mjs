// Functions are self-contained for page.evaluate(). No browser is started here.
export function installWorldABClock({seed=20261130,epoch=1795996800000}={}){
 if(window.__game)throw Error('Install deterministic A/B fixture BEFORE engine import/PLAY');
 const NativeDate=Date;let now=0,renderNow=null,nextId=0,activeFrame=0,armed=false,state=seed>>>0,draws=0,eventIndex=0;
 const callbacks=new Map(),events=[],nativeInputs=[];
 const resetRNG=namespace=>{let h=seed>>>0;for(const char of String(namespace))h=Math.imul(h^char.charCodeAt(0),16777619)>>>0;state=h||1;draws=0;};
 Math.random=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;draws++;return(state>>>0)/4294967296;};
 Object.defineProperty(performance,'now',{configurable:true,value:()=>renderNow??now});
 window.Date=new Proxy(NativeDate,{construct(target,args){return Reflect.construct(target,args.length?args:[epoch+now]);},apply(){return new NativeDate(epoch+now).toString();},get(target,key){return key==='now'?()=>epoch+now:Reflect.get(target,key);}});
 window.requestAnimationFrame=fn=>{callbacks.set(++nextId,fn);return nextId;};window.cancelAnimationFrame=id=>callbacks.delete(id);
 if(typeof addEventListener==='function')for(const type of['pointerdown','pointerup','click','keydown','keyup'])addEventListener(type,event=>{nativeInputs.push({activeFrame,armed,type,target:event.target?.closest?.('button')?.id||event.target?.id||null,code:event.code||null,repeat:!!event.repeat,trusted:event.isTrusted});},true);
 const dispatch=()=>{const list=[...callbacks.values()];callbacks.clear();window.__routineFrame++;for(const fn of list)fn(now);};
 window.__routineTick=()=>{
  // Asset preparation may pump rAF; the first playable state must remain t=0
  // until all real assets are ready. Timers/decoders keep their real wall clock.
  if(!armed&&window.__game?.state().mode==='playing')return;
  if(armed){activeFrame++;now=60000+activeFrame*(1000/60);resetRNG('frame:'+activeFrame);}else now+=1000/60;
  dispatch();
 };
 window.__worldAB={
  alignPaused(){if(__game.state().mode!=='paused')throw Error('Use the real pause control before clock alignment');now=60000;resetRNG('alignment');dispatch();if(__game.state().t!==0)throw Error('Startup simulation advanced before the fixture was armed');},
  arm(){if(__game.state().mode!=='playing'||__game.state().t!==0)throw Error('Fresh real run at t=0 required');now=60000;activeFrame=0;armed=true;resetRNG('frame:0');},
  event(label){resetRNG('input:'+activeFrame+':'+(++eventIndex)+':'+label);events.push({activeFrame,label,index:eventIndex});},
  setRenderNow(value){renderNow=value;},
  inspect(){return{seed,epoch,activeFrame,now,armed,eventIndex,events:[...events],nativeInputs:[...nativeInputs],randomPolicy:'seeded per simulation frame and native input; UUID allocation cannot shift the following frame',rounding:1e-9};},
 };
 return{seed,epoch,installedBeforeEngine:true};
}

export async function captureWorldABFrame({caseSpec,phase,view='game',lockedCamera=null,lockedExposure=null,assetHashes={},actorRigSource}){
 const f=__game.inspectFrame(),hero=f.hero;if(!hero||__game.boot().phase!=='ready')throw Error('Actual ready playable actor required');
 const numeric=v=>{if(!Number.isFinite(v))throw Error('Non-finite material/shader witness');return v;};
 const hash=async value=>{if(value instanceof Float32Array||value instanceof Float64Array)for(const n of value)if(!Number.isFinite(n))throw Error('Non-finite actual geometry/texture witness');const bytes=ArrayBuffer.isView(value)?value.buffer.slice(value.byteOffset,value.byteOffset+value.byteLength):new TextEncoder().encode(JSON.stringify(value));const digest=await crypto.subtle.digest('SHA-256',bytes);return[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');};
 const cameraData=()=>({position:f.camera.position.toArray(),quaternion:f.camera.quaternion.toArray(),fov:f.camera.fov,aspect:f.camera.aspect,near:f.camera.near,far:f.camera.far,zoom:f.camera.zoom});
 const restore=cameraData(),sourceExposure=f.renderer.toneMappingExposure;
 const applyCamera=c=>{f.camera.position.fromArray(c.position);f.camera.quaternion.fromArray(c.quaternion);for(const k of['fov','aspect','near','far','zoom'])f.camera[k]=c[k];f.camera.updateProjectionMatrix();f.camera.updateMatrixWorld(true);};
 if(lockedCamera)applyCamera(lockedCamera);
 else if(view==='face'){
  const face=hero.userData.face;hero.updateMatrixWorld(true);const v=(x,y,z)=>face.position.clone().set(x,y,z),focus=face.localToWorld(v(0,-.035,0)),forward=v(0,0,1).transformDirection(face.matrixWorld),across=v(1,0,0).transformDirection(face.matrixWorld),up=v(0,1,0).transformDirection(face.matrixWorld),height=.66*hero.userData.skeleton.size;
  f.camera.fov=24;f.camera.near=.03;f.camera.position.copy(focus).addScaledVector(forward,height/(2*Math.tan(Math.PI/15))).addScaledVector(across,.16*height).addScaledVector(up,.05*height);f.camera.lookAt(focus);f.camera.updateProjectionMatrix();
 }
 if(lockedExposure!==null)f.renderer.toneMappingExposure=lockedExposure;
 const env=__game.environment(),sample=__routineRead(),clock=__worldAB.inspect(),animationTime=env.world?.pack?.time??__game.state().t;
 // The sky owns a wall-clock epoch. Infer it from one ordinary actual render,
 // then render the final frame with sky time equal to this real simulation time.
 // This reuses the same renderer/composer and does not advance the simulation.
 f.render();const dome=f.scene.getObjectByName('showEnvironmentAtmosphere'),skyTime=dome?.material?.uniforms?.uTime;
 if(skyTime){const epoch=performance.now()-skyTime.value*1000;__worldAB.setRenderNow(epoch+animationTime*1000);}
 try{f.scene.updateMatrixWorld(true);f.render();}finally{__worldAB.setRenderNow(null);}
 const canonicalURL=url=>{if(!url)return null;try{return decodeURIComponent(new URL(url,document.baseURI).pathname).replace(/^\//,'');}catch{return url;}};
 const texture=async t=>{
  if(!t?.isTexture)return null;const image=t.image,url=canonicalURL(t.userData?.sourceUrl||image?.currentSrc||image?.src),result={url,sha256:t.userData?.sourceSHA256||(url?assetHashes[url]:null),width:image?.naturalWidth||image?.width||0,height:image?.naturalHeight||image?.height||0,colorSpace:t.colorSpace,type:t.type,format:t.format,premultiplyAlpha:t.premultiplyAlpha,flipY:t.flipY,wrapS:t.wrapS,wrapT:t.wrapT,minFilter:t.minFilter,magFilter:t.magFilter,anisotropy:t.anisotropy,repeat:t.repeat.toArray(),offset:t.offset.toArray(),rotation:t.rotation};
  if(!url&&image?.data)result.dataSHA256=await hash(image.data);
  else if(!url&&typeof image?.getContext==='function'){const context=image.getContext('2d');if(context)result.canvasPixelsSHA256=await hash(context.getImageData(0,0,image.width,image.height).data);}
  return result;
 };
 const value=async v=>{if(v?.isTexture)return texture(v);if(v?.isColor)return v.toArray();if(v?.isVector2||v?.isVector3||v?.isVector4||v?.isMatrix3||v?.isMatrix4)return v.toArray();if(Array.isArray(v))return Promise.all(v.map(value));return typeof v==='number'?numeric(v):typeof v==='boolean'||typeof v==='string'?v:null;};
 const geom=async g=>{const attributes={},pigment={},dynamic={};for(const[name,a]of Object.entries(g.attributes||{})){const row={itemSize:a.itemSize,count:a.count,normalized:a.normalized,sha256:await hash(a.array)};if(name==='color')pigment[name]=row;else if(a.usage===35048||name==='lifeWing')dynamic[name]=row;else attributes[name]=row;}
  const morphs={};for(const[name,list]of Object.entries(g.morphAttributes||{}))morphs[name]=await Promise.all(list.map(async a=>({itemSize:a.itemSize,count:a.count,sha256:await hash(a.array)})));
  return{shape:{attributes,index:g.index?{count:g.index.count,sha256:await hash(g.index.array)}:null,morphs},pigment,dynamic};};
 const material=async m=>{const row={type:m.type,name:m.name,side:m.side,transparent:m.transparent,depthWrite:m.depthWrite,alphaTest:m.alphaTest,vertexColors:m.vertexColors},lighting={},animation={};
  for(const key of['color','emissive','emissiveIntensity','roughness','metalness','normalScale','aoMapIntensity','envMapIntensity','opacity','ior','specularIntensity','sheen','sheenColor','sheenRoughness','clearcoat','clearcoatRoughness'])if(m[key]!==undefined)row[key]=await value(m[key]);
  for(const key of['map','normalMap','roughnessMap','aoMap','metalnessMap','alphaMap'])if(m[key])row[key]=await texture(m[key]);
  const uniforms={};for(const[key,item]of Object.entries(m.uniforms||{})){
   const target=/^(uSky|uSun|uHorizon|uZenith|uTop|uLower|uPanorama|uHalo|uNoise)/.test(key)?lighting:/time/i.test(key)||key==='uBoatTrails'?animation:uniforms;target[key]=await value(item.value);
  }
  if(Object.keys(uniforms).length)row.uniforms=uniforms;if(m.isShaderMaterial){row.vertexShader=m.vertexShader;row.fragmentShader=m.fragmentShader;}
  return{row,lighting,animation};
 };
 const objectRefs=new Map(),skeletonRefs=new Map(),objectRef=object=>{if(!objectRefs.has(object))objectRefs.set(object,objectRefs.size);return objectRefs.get(object);},skeletonRef=skeleton=>{if(!skeletonRefs.has(skeleton))skeletonRefs.set(skeleton,skeletonRefs.size);return skeletonRefs.get(skeleton);};
 const actorNodes=[],actorPalettes=[],actorGeometry=[],actorMaterials=[],worldGeometry=[],worldPigment=[],worldAnimation=[],worldMaterials=[],worldBoundLighting=[];
 const visit=async(object,path,actor)=>{
  const transform={position:object.position.toArray(),quaternion:object.quaternion.toArray(),scale:object.scale.toArray(),visible:object.visible};
  if(actor)actorNodes.push({path,name:object.name,type:object.type,bone:!!object.isBone,...transform,matrixWorld:object.matrixWorld.toArray(),morphRole:object===hero.userData.face?'face':null,morphNames:object.morphTargetDictionary||null,morphWeights:object.morphTargetInfluences?[...object.morphTargetInfluences]:null});
  if(object.isMesh){const g=await geom(object.geometry),materials=await Promise.all((Array.isArray(object.material)?object.material:[object.material]).map(material));
   if(actor){actorGeometry.push({path,...g.shape,pigment:g.pigment,dynamic:g.dynamic});actorMaterials.push({path,materials:materials.map(x=>x.row),receiveShadow:object.receiveShadow,castShadow:object.castShadow});
    if(object.isSkinnedMesh)actorPalettes.push({path,name:object.name,part:hero.userData.wardrobe.parts.includes(object)?object.name.replace(/^Native /,''):null,skeletonRef:skeletonRef(object.skeleton),deformationMatrices:{active:Array.from(object.skeleton.boneMatrices.slice(0,object.skeleton.bones.length*16)),padding:Array.from(object.skeleton.boneMatrices.slice(object.skeleton.bones.length*16)),totalLength:object.skeleton.boneMatrices.length},bindMatrix:object.bindMatrix.toArray(),bindMatrixInverse:object.bindMatrixInverse.toArray(),bones:object.skeleton.bones.map((bone,i)=>({index:i,name:bone.name,objectRef:objectRef(bone),sameObjectFirstIndex:object.skeleton.bones.indexOf(bone),position:bone.position.toArray(),quaternion:bone.quaternion.toArray(),scale:bone.scale.toArray(),matrixWorld:bone.matrixWorld.toArray(),inverseBind:object.skeleton.boneInverses[i].toArray()}))});
   }
   else{worldGeometry.push({path,name:object.name,type:object.type,...g.shape,...transform});worldPigment.push({path,pigment:g.pigment});worldMaterials.push(...materials.map(x=>x.row));worldBoundLighting.push(...materials.filter(x=>Object.keys(x.lighting).length).map(x=>x.lighting));
    const animated=/bird|boat|fish|spray|cascade|sail|life/i.test(object.name)||object.isInstancedMesh||Object.keys(g.dynamic).length;
    if(animated)worldAnimation.push({path,name:object.name,...transform,dynamic:g.dynamic,count:object.count??null,instanceMatrix:object.instanceMatrix?await hash(object.instanceMatrix.array):null,uniforms:materials.map(x=>x.animation)});
   }
  }
  for(let i=0;i<object.children.length;i++)await visit(object.children[i],path+'/'+i,actor);
 };
 await visit(hero,'hero',true);await visit(f.environment,'world',false);
 const unique=rows=>[...new Map(rows.map(row=>[JSON.stringify(row),row])).entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([,row])=>row);
 const lights=[];f.scene.traverse(o=>{if(o.isLight)lights.push({type:o.type,color:o.color.toArray(),intensity:o.intensity,position:o.position.toArray(),target:o.target?.position.toArray()||null,groundColor:o.groundColor?.toArray()||null,castShadow:o.castShadow,shadow:o.shadow?{mapSize:o.shadow.mapSize.toArray(),bias:o.shadow.bias,normalBias:o.shadow.normalBias,camera:{left:o.shadow.camera.left,right:o.shadow.camera.right,top:o.shadow.camera.top,bottom:o.shadow.camera.bottom,near:o.shadow.camera.near,far:o.shadow.camera.far}}:null});});
 const pipeline=__game.renderPipeline(),quality=__game.quality(),skyMaterial=dome?await material(dome.material):null;
 const result={phase,view,controls:{caseId:caseSpec.id,phase,view,viewport:{width:innerWidth,height:innerHeight,deviceScaleFactor:devicePixelRatio,canvasWidth:f.renderer.domElement.width,canvasHeight:f.renderer.domElement.height},quality,pipeline:{active:pipeline.active,passOrder:pipeline.passOrder,enabledPasses:pipeline.enabledPasses,toneMapping:pipeline.toneMapping,outputColorSpace:pipeline.outputColorSpace},camera:cameraData(),exposure:f.renderer.toneMappingExposure,clock:{seed:clock.seed,epoch:clock.epoch,activeFrame:clock.activeFrame,eventIndex:clock.eventIndex,nativeInputs:clock.nativeInputs.filter(e=>e.armed)},simulation:{mode:sample.mode,state:sample.state,active:sample.active,score:sample.score,lives:sample.lives,releaseCount:sample.releaseCount,position:sample.position,age:sample.age,duration:sample.duration,bodyQuaternion:sample.bodyQuaternion,joints:sample.joints,jointAngles:sample.jointAngles,routine:sample.routine,animationTime},route:__game.daily(),actorIdentity:hero.userData.identityHash,actorRig:{source:actorRigSource,runtimeCharacter:hero.userData.char,runtimeVersion:hero.userData.wardrobe.renderRigVersion??19,authoredSourceVersion:hero.userData.wardrobe.authoredSource?.renderRigVersion??null,authoredSourceBlendSHA256:hero.userData.wardrobe.authoredSource?.blendSHA256??null,logicalBoneNames:[...hero.userData.wardrobe.bones],physicalLinks:(()=>{const r=hero.userData.skeleton,nodes=[r.pelvis,r.torso,r.head,r.shoulders[0],r.elbows[0],r.wrists[0],r.shoulders[1],r.elbows[1],r.wrists[1],r.hips[0],r.knees[0],r.ankles[0],r.hips[1],r.knees[1],r.ankles[1]];return nodes.map((node,index)=>({logicalName:hero.userData.wardrobe.bones[index],name:node.name,objectRef:objectRef(node),position:node.position.toArray(),quaternion:node.quaternion.toArray(),scale:node.scale.toArray(),matrixWorld:node.matrixWorld.toArray()}));})()},actorPose:{nodes:actorNodes,palettes:actorPalettes},actorGeometry,actorMaterials},
  domains:{geometry:worldGeometry,vertexPigment:worldPigment,materials:unique(worldMaterials),animation:worldAnimation,lighting:{lights,fog:f.scene.fog?{type:f.scene.fog.isFogExp2?'FogExp2':'Fog',color:f.scene.fog.color.toArray(),density:f.scene.fog.density}:null,background:f.scene.background?.isColor?f.scene.background.toArray():null,environment:await texture(f.scene.environment),sky:skyMaterial?{row:skyMaterial.row,lighting:skyMaterial.lighting}:null,worldBoundLighting:unique(worldBoundLighting)}},
  observed:{profileExposure:sourceExposure,environment:env,randomPolicy:clock.randomPolicy,sourceCamera:restore,skyTime:skyTime?.value??null,contexts:window.__routineGL?.contexts}};
 // The final screenshot is taken before restore; restoration is explicit on
 // the next page call so a page screenshot never advances the clock/pose.
 window.__worldABRestore=()=>{applyCamera(restore);f.renderer.toneMappingExposure=sourceExposure;};
 return result;
}
