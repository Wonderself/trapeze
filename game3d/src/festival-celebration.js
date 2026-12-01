import * as THREE from 'three';

export const FESTIVAL_FIREWORK_CAPACITY=192;
const MAX_SHELLS=3,PALETTE=[0xffcf54,0x16d8cc,0xff5175,0xa273ef];
const ATTRIBUTE_NAMES=['position','aFestivalColor','aFestivalAlpha','aFestivalSize'];
const STYLES=new Set(['tuck','layout','twist','pike','star','corkscrew']);
const finitePosition=p=>p&&['x','y','z'].every(key=>Number.isFinite(p[key]));

function cameraFlowerFrame(event){
 if(!finitePosition(event.cameraPosition)||!finitePosition(event.viewDirection)||!finitePosition(event.viewUp)||
  !Number.isFinite(event.fov)||event.fov<20||event.fov>90||!Number.isFinite(event.aspect)||event.aspect<=0)return null;
 const forward=new THREE.Vector3().copy(event.viewDirection);if(forward.lengthSq()<.5)return null;forward.normalize();
 const right=new THREE.Vector3().crossVectors(forward,event.viewUp);if(right.lengthSq()<.01)return null;right.normalize();
 const up=new THREE.Vector3().crossVectors(right,forward).normalize(),depth=8;
 const halfHeight=Math.tan(THREE.MathUtils.degToRad(event.fov*.5))*depth,halfWidth=halfHeight*event.aspect;
 return{origin:new THREE.Vector3().copy(event.cameraPosition).addScaledVector(forward,depth).addScaledVector(up,halfHeight*.60),
  forward,right,up,halfWidth,radius:Math.min(halfWidth*.19,halfHeight*.18),depth};
}

// Celebration is a consequence of a banked event. Presses and mid-air previews
// never qualify. The caller supplies stable run/flight IDs from the real game.
export function qualifiesFestivalCelebration(event){
 if(!event||typeof event.id!=='string'||!event.id||!finitePosition(event.position))return false;
 if(event.type==='show-complete')return event.finished===true;
 return event.type==='combo'&&event.banked===true&&event.perfect===true&&
  Array.isArray(event.styles)&&event.styles.every(style=>STYLES.has(style))&&new Set(event.styles).size>=2;
}

export function createFestivalCelebration({parent=null}={}){
 const capacity=FESTIVAL_FIREWORK_CAPACITY,positions=new Float32Array(capacity*3),colors=new Float32Array(capacity*3),alpha=new Float32Array(capacity),sizes=new Float32Array(capacity);
 const velocity=new Float32Array(capacity*3),life=new Float32Array(capacity),totalLife=new Float32Array(capacity);
 const geometry=new THREE.BufferGeometry();
 for(const [name,array,itemSize]of[['position',positions,3],['aFestivalColor',colors,3],['aFestivalAlpha',alpha,1],['aFestivalSize',sizes,1]])geometry.setAttribute(name,new THREE.BufferAttribute(array,itemSize).setUsage(THREE.DynamicDrawUsage));
 const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,toneMapped:true,
  uniforms:{uViewportHeight:{value:1}},
  vertexShader:`attribute vec3 aFestivalColor; attribute float aFestivalAlpha; attribute float aFestivalSize;
   varying vec3 vFestivalColor; varying float vFestivalAlpha; uniform float uViewportHeight;
   void main(){ vFestivalColor=aFestivalColor;vFestivalAlpha=aFestivalAlpha;
    vec4 view=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*view;
    gl_PointSize=clamp(aFestivalSize*projectionMatrix[1][1]*uViewportHeight*.5/max(.1,-view.z),1.,10.);
   }`,
  fragmentShader:`varying vec3 vFestivalColor;varying float vFestivalAlpha;
   void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);
    float petal=1.-smoothstep(.65,1.,r);float a=petal*vFestivalAlpha;
    vec3 ink=mix(vFestivalColor,vec3(.025,.055,.09),smoothstep(.56,.82,r)*.72);
    if(a<.005)discard;gl_FragColor=vec4(ink,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
 });
 const points=new THREE.Points(geometry,material);points.name='festival-earned-fireworks';points.visible=false;points.frustumCulled=false;
 points.userData={effectId:'festival-earned-fireworks',poolSize:capacity,screenPasses:0,networkAssets:0};
 points.onBeforeRender=renderer=>{material.uniforms.uViewportHeight.value=renderer.domElement.height;};
 parent?.add(points);
 const shells=Array.from({length:MAX_SHELLS},()=>({active:false,age:0,x:0,y:0,z:0,color:0,amount:0,seed:0,radius:.7,
  right:new THREE.Vector3(1,0,0),up:new THREE.Vector3(0,1,0),forward:new THREE.Vector3(0,0,-1)}));
 const seen=new Set(),seenOrder=[],color=new THREE.Color();
 let disposed=false,reduced=false,cursor=0,serial=0,accepted=0,dropped=0,paused=false,lastFraming='world-fallback';
 function reset(){
  life.fill(0);alpha.fill(0);for(const shell of shells)shell.active=false;
  geometry.attributes.aFestivalAlpha.needsUpdate=true;points.visible=false;
 }
 function remember(id){seen.add(id);seenOrder.push(id);if(seenOrder.length>32)seen.delete(seenOrder.shift());}
 function particle(x,y,z,vx,vy,vz,duration,hex,size){
  const i=cursor++%capacity,k=i*3;positions[k]=x;positions[k+1]=y;positions[k+2]=z;
  velocity[k]=vx;velocity[k+1]=vy;velocity[k+2]=vz;life[i]=totalLife[i]=duration;
  color.setHex(hex);colors[k]=color.r;colors[k+1]=color.g;colors[k+2]=color.b;alpha[i]=.9;sizes[i]=size;
 }
 function bloom(shell){
  const amount=shell.amount,phase=shell.seed*.71;
  // A crown of broad petals and a smaller contrasting inner flower; no white
  // flash/light, no additive full-screen wash and no unbounded debris emitter.
  for(let i=0;i<amount;i++){
   const a=i/amount*Math.PI*2+phase,inner=i%4===0,speed=shell.radius*(inner?4.0:7.6)*(1+(i%3)*.04);
   const vr=Math.cos(a)*speed,vu=Math.sin(a)*speed+.20,vf=Math.sin(a*3+phase)*.08;
   particle(shell.x,shell.y,shell.z,shell.right.x*vr+shell.up.x*vu+shell.forward.x*vf,
    shell.right.y*vr+shell.up.y*vu+shell.forward.y*vf,shell.right.z*vr+shell.up.z*vu+shell.forward.z*vf,
    reduced?.85:1.35+(i%5)*.08,PALETTE[(shell.color+(inner?1:0))%PALETTE.length],reduced?.22:.27);
  }
 }
 function trigger(event,{reducedMotion=false,reducedFlashes=false}={}){
  if(disposed||!qualifiesFestivalCelebration(event)||seen.has(event.id))return false;
  remember(event.id);reduced=!!(reducedMotion||reducedFlashes);
  const count=reduced?1:event.type==='show-complete'?3:1;
  const free=shells.filter(shell=>!shell.active);if(!free.length){dropped++;return false;}
  const actual=Math.min(count,free.length),center=event.position,targetZ=Math.min(-12,center.z-12),frame=cameraFlowerFrame(event);
  // The game camera follows obliquely along X. Moving along its actual sightline
  // keeps the flower behind the athlete in screen space, including each biome.
  const sight=event.viewDirection,depth=center.z-targetZ;
  const sightOffset=Number.isFinite(sight?.x)&&Number.isFinite(sight?.z)&&sight.z<-.1?THREE.MathUtils.clamp(sight.x/(-sight.z)*depth,-30,30):0;
  lastFraming=frame?'camera-world-frustum-v2':'world-fallback';
  for(let i=0;i<actual;i++){
   const shell=free[i],spread=(i-(actual-1)/2)*(frame?frame.halfWidth*.42:3.3);
   shell.active=true;shell.age=0;
   if(frame){
    shell.x=frame.origin.x+frame.right.x*spread;shell.y=frame.origin.y+frame.right.y*spread;shell.z=frame.origin.z+frame.right.z*spread;
    shell.right.copy(frame.right);shell.up.copy(frame.up);shell.forward.copy(frame.forward);shell.radius=frame.radius*(reduced?.52:1);
   }else{
    shell.x=center.x+sightOffset+spread;shell.y=center.y+(reduced?2.2:3.2)+Math.abs(spread)*.18;shell.z=targetZ;
    shell.right.set(1,0,0);shell.up.set(0,1,0);shell.forward.set(0,0,-1);shell.radius=reduced?.28:.7;
   }
   shell.color=serial++%PALETTE.length;shell.amount=reduced?12:48;shell.seed=serial;
   if(reduced){bloom(shell);shell.active=false;}
  }
  accepted++;points.visible=true;for(const name of ATTRIBUTE_NAMES)geometry.attributes[name].needsUpdate=true;return true;
 }
 function update(dt,{mode='playing',paused:pause=false}={}){
  if(disposed)return;
  if(mode==='menu'){if(points.visible)reset();paused=false;return;}
  paused=!!(pause||mode==='paused');if(paused||!Number.isFinite(dt)||dt<=0)return;
  if(!points.visible)return;
  const step=Math.min(dt,.1);let active=false;
  for(const shell of shells)if(shell.active){
   shell.age+=step;active=true;
   if(shell.age>=.28){bloom(shell);shell.active=false;}
   else{const rise=-.70+shell.age*2.5;
    particle(shell.x+shell.up.x*rise,shell.y+shell.up.y*rise,shell.z+shell.up.z*rise,0,-.08,0,.18,PALETTE[shell.color],.22);}
  }
  for(let i=0;i<capacity;i++){
   if(life[i]<=0){alpha[i]=0;continue;}
   const k=i*3;life[i]=Math.max(0,life[i]-step);const fade=life[i]/totalLife[i];
   const drag=Math.exp(-4.5*step);velocity[k]*=drag;velocity[k+1]=velocity[k+1]*drag-1.5*step;velocity[k+2]*=drag;
   positions[k]+=velocity[k]*step;positions[k+1]+=velocity[k+1]*step;positions[k+2]+=velocity[k+2]*step;
   alpha[i]=.96*Math.min(1,fade*2)*Math.sqrt(fade);active=active||life[i]>0;
  }
  points.visible=active;
  if(active||geometry.attributes.aFestivalAlpha.needsUpdate){
   for(const name of ATTRIBUTE_NAMES)geometry.attributes[name].needsUpdate=true;
  }
 }
 function inspect(){
  let activeParticles=0;for(const value of life)if(value>0)activeParticles++;
  return{disposed,paused,visible:points.visible,accepted,dropped,activeParticles,activeShells:shells.filter(s=>s.active).length,
   reduced,framing:lastFraming,resources:{drawCalls:disposed?0:1,geometries:disposed?0:1,materials:disposed?0:1,particleCapacity:capacity,shellCapacity:MAX_SHELLS,
    attributeArrayBytes:positions.byteLength+colors.byteLength+alpha.byteLength+sizes.byteLength,networkAssets:0,screenPasses:0,lights:0,rememberedEventCapacity:32}};
 }
 function dispose(){if(disposed)return;reset();disposed=true;points.removeFromParent();geometry.dispose();material.dispose();seen.clear();seenOrder.length=0;}
 return{points,trigger,update,reset,inspect,dispose};
}
