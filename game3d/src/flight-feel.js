import * as THREE from 'three';
import {describeLaunch,describeFlightPressure,inFlight} from './flight-sensation.js';

const HANDS_Y = 1.92;
const CAMERA_LIMIT = 0.60;
const LOOK_LIMIT = 0.55;
const FOV_LIMIT = 6.0;
const WIND_COUNT = 12;
const CHALK_COUNT = 48;
const clamp = THREE.MathUtils.clamp;
const smooth = (rate, dt) => 1 - Math.exp(-rate * dt);

function readVector(value, target) {
  if (Array.isArray(value)) return target.set(Number(value[0]) || 0, Number(value[1]) || 0, Number(value[2]) || 0);
  return target.set(Number(value?.x) || 0, Number(value?.y) || 0, Number(value?.z) || 0);
}

// Camera response is deliberately independent from the flight solver. The
// acrobat and destination are still fitted by main.js; these are bounded,
// transient offsets applied to that fit, never a second camera controller.
export function createFlightFeel(stage) {
  const group = new THREE.Group(); group.name = 'flightAtmosphere'; stage.scene.add(group);
  const windPositions = new Float32Array(WIND_COUNT * 6);
  const windColors = new Float32Array(WIND_COUNT * 6);
  for (let i = 0; i < WIND_COUNT; i++) {
    const color = new THREE.Color(i % 4 === 0 ? '#315362' : i % 3 ? '#e2eeeb' : '#f2d6ba');
    color.toArray(windColors, i * 6); color.clone().multiplyScalar(.5).toArray(windColors, i * 6 + 3);
  }
  const windGeometry = new THREE.BufferGeometry();
  windGeometry.setAttribute('position', new THREE.BufferAttribute(windPositions, 3).setUsage(THREE.DynamicDrawUsage));
  windGeometry.setAttribute('color', new THREE.BufferAttribute(windColors, 3));
  const windMaterial = new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:0,depthWrite:false});
  const wind = new THREE.LineSegments(windGeometry, windMaterial);
  wind.name = 'airStreaks'; wind.frustumCulled = false; wind.visible = false; group.add(wind);

  const chalkPositions = new Float32Array(CHALK_COUNT * 3).fill(-999);
  const chalkAlpha = new Float32Array(CHALK_COUNT);
  const chalkGeometry = new THREE.BufferGeometry();
  chalkGeometry.setAttribute('position', new THREE.BufferAttribute(chalkPositions, 3).setUsage(THREE.DynamicDrawUsage));
  chalkGeometry.setAttribute('aAlpha', new THREE.BufferAttribute(chalkAlpha, 1).setUsage(THREE.DynamicDrawUsage));
  const chalkMaterial = new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,toneMapped:false,
    uniforms:{uColor:{value:new THREE.Color('#e9dfcb')}},
    vertexShader:`attribute float aAlpha;varying float vAlpha;
      void main(){vAlpha=aAlpha;vec4 view=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(2.8*12./max(1.,-view.z),1.,4.);
        gl_Position=projectionMatrix*view;}`,
    fragmentShader:`uniform vec3 uColor;varying float vAlpha;
      void main(){float circle=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(uColor,circle*vAlpha*.36);
        #include <colorspace_fragment>
      }`,
  });
  const chalk = new THREE.Points(chalkGeometry, chalkMaterial);
  chalk.name = 'gripChalk'; chalk.frustumCulled = false; chalk.visible = false; group.add(chalk);
  const motes = Array.from({length:CHALK_COUNT},()=>({position:new THREE.Vector3(),velocity:new THREE.Vector3(),life:0,max:1}));
  let cursor = 0, seed = 6931;
  const random = () => {seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const lastPosition = new THREE.Vector3(), lastVelocity = new THREE.Vector3();
  const springPosition = new THREE.Vector3(), springVelocity = new THREE.Vector3();
  const aheadTarget = new THREE.Vector3(), windDirection = new THREE.Vector3(), windNormal = new THREE.Vector3();
  const eventPosition = new THREE.Vector3(), eventVelocity = new THREE.Vector3();
  const counters = {releases:0,catches:0,maxFov:0,maxOffset:0,maxLookAhead:0};
  let reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let launchAge = Infinity, catchAge = Infinity, catchPulse = 0, catchFov = 0, windTravel = 0, windOpacity = 0, phase = 'idle', lastSpeed = 0;
  let launchProfile=describeLaunch(),pressure=describeFlightPressure(),lastImpact=0;
  const response = {
    cameraOffset:new THREE.Vector3(), lookAhead:new THREE.Vector3(), fovKick:0, bank:0,
    release, catch:receiveCatch, update,
    setReducedMotion(value){reduced=!!value;if(reduced)resetMotion();},
    haptic(kind){return reduced?0:kind==='catch'?Math.round(clamp(lastImpact*1.1,7,19)):launchProfile.mode==='monkey'?[9,18,12]:launchProfile.mode==='high'?[7,16,10]:9;},
    debug(){return {...counters,phase,reducedMotion:reduced,speed:lastSpeed,
      cameraOffset:response.cameraOffset.toArray(),lookAhead:response.lookAhead.toArray(),
      fovKick:response.fovKick,bank:response.bank,windVisible:wind.visible,
      windOpacity:windMaterial.opacity,liveChalk:motes.filter(m=>m.life>0).length,
      launchMode:launchProfile.mode,launchEffort:launchProfile.effort,launchAge,catchAge,pressure:{...pressure}};},
    dispose(){stage.scene.remove(group);windGeometry.dispose();windMaterial.dispose();chalkGeometry.dispose();chalkMaterial.dispose();},
  };

  function resetMotion(){
    springPosition.set(0,0,0);springVelocity.set(0,0,0);
    response.cameraOffset.set(0,0,0);response.lookAhead.set(0,0,0);
    response.fovKick=0;response.bank=0;catchPulse=catchFov=windOpacity=0;launchAge=catchAge=Infinity;
    wind.visible=false;windMaterial.opacity=0;
    for(const mote of motes)mote.life=0;
    chalk.visible=false;
  }
  function puff(position,velocity,count,impact,isGrip=false){
    if(reduced)return;
    for(let i=0;i<count;i++){
      const mote=motes[cursor++%CHALK_COUNT];
      mote.position.copy(position);if(!isGrip)mote.position.y+=HANDS_Y;
      mote.position.x+=(random()-.5)*.15;mote.position.z+=(random()-.5)*.5;
      mote.velocity.copy(velocity).multiplyScalar(.16);
      mote.velocity.x+=(random()-.5)*(impact?1.3:.85);
      mote.velocity.y+=.3+random()*.65;
      mote.velocity.z+=(random()-.5)*.65;
      mote.max=mote.life=.25+random()*.22;
    }
    chalk.visible=true;
  }
  function release({velocity,quality='good',position,gripPosition,launchMode,effort,boost,impulse}={}){
    counters.releases++;
    readVector(velocity??lastVelocity,eventVelocity);readVector(position??lastPosition,eventPosition);
    launchProfile=describeLaunch({velocity:eventVelocity,quality,launchMode,effort,boost,impulse});
    launchAge=0;catchAge=Infinity;catchPulse=0;
    if(reduced)return;
    springVelocity.x-=clamp(eventVelocity.x*1.7,-10.0,10.0)*launchProfile.lag;
    springVelocity.y-=clamp(eventVelocity.y*1.3,-6.8,6.8)*launchProfile.liftLag;
    springVelocity.z+=5.2*launchProfile.power;
    if(gripPosition)readVector(gripPosition,eventPosition);
    puff(eventPosition,eventVelocity,12,false,!!gripPosition);
  }
  function receiveCatch({impact,position,gripPosition,quality}={}){
    counters.catches++;
    if(reduced)return;
    // Impact is the incoming velocity change in world units per second.
    const amount=clamp(Number(impact)||lastSpeed||5,1,14);
    lastImpact=amount;catchAge=0;catchFov=response.fovKick;launchAge=Infinity;
    readVector(position??lastPosition,eventPosition);
    springVelocity.y-=clamp(amount*.26,.8,2.9);
    springVelocity.x+=clamp(lastVelocity.x*.12,-.85,.85);
    springVelocity.z-=.65;
    catchPulse=clamp(amount/9,.35,1);
    if(gripPosition)readVector(gripPosition,eventPosition);
    puff(eventPosition,lastVelocity,quality==='perfect'?10:8,true,!!gripPosition);
  }
  function stepSpring(dt){
    const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps,frequency=13,damping=2*.76*frequency;
    for(let i=0;i<steps;i++){
      springVelocity.addScaledVector(springPosition,-frequency*frequency*h);
      springVelocity.multiplyScalar(Math.exp(-damping*h));
      springPosition.addScaledVector(springVelocity,h);
    }
  }
  function updateChalk(dt){
    let active=0;
    for(let i=0;i<CHALK_COUNT;i++){
      const mote=motes[i];
      if(mote.life>0){
        mote.life=Math.max(0,mote.life-dt);
        mote.velocity.multiplyScalar(Math.exp(-2.2*dt));mote.velocity.y-=dt*.35;
        mote.position.addScaledVector(mote.velocity,dt);
        mote.position.toArray(chalkPositions,i*3);
        chalkAlpha[i]=Math.sin(Math.min(1,mote.life/mote.max)*Math.PI*.85);
        active++;
      }else{chalkPositions[i*3+1]=-999;chalkAlpha[i]=0;}
    }
    chalk.visible=active>0&&!reduced;
    chalkGeometry.attributes.position.needsUpdate=true;chalkGeometry.attributes.aAlpha.needsUpdate=true;
  }
  function updateWind(dt,isAir){
    const goal=!reduced&&isAir?clamp(pressure.wind,0,1)*.26*(1-pressure.apex*.22):0;
    windOpacity+=(goal-windOpacity)*smooth(goal>windOpacity?9:5,dt);
    wind.visible=windOpacity>.003;windMaterial.opacity=windOpacity;
    if(!wind.visible)return;
    windDirection.copy(lastVelocity);windDirection.z=0;
    if(windDirection.lengthSq()<.01)windDirection.set(1,0,0);else windDirection.normalize();
    windNormal.set(-windDirection.y,windDirection.x,0);
    windTravel+=lastSpeed*dt;
    const span=14,length=clamp(lastSpeed*.075,.28,.95);
    for(let i=0;i<WIND_COUNT;i++){
      const lane=(i%2?1:-1)*(1.8+((i*7)%11)*.25);
      const depth=(i%3-1)*2.8;
      const along=((i*.61803399*span-windTravel)%span+span)%span-span/2;
      const x=lastPosition.x+windDirection.x*along+windNormal.x*lane;
      const y=lastPosition.y+1+windDirection.y*along+windNormal.y*lane;
      const index=i*6;
      windPositions[index]=x;windPositions[index+1]=y;windPositions[index+2]=lastPosition.z+depth;
      windPositions[index+3]=x-windDirection.x*length;
      windPositions[index+4]=y-windDirection.y*length;windPositions[index+5]=lastPosition.z+depth;
    }
    windGeometry.attributes.position.needsUpdate=true;
  }
  function update(dt,context={}){
    dt=clamp(Number(dt)||0,0,.05);
    if(dt===0)return response;
    if(typeof context.reducedMotion==='boolean')reduced=context.reducedMotion;
    phase=context.phase||'idle';
    readVector(context.position??lastPosition,lastPosition);readVector(context.velocity??lastVelocity,lastVelocity);
    lastSpeed=Number.isFinite(context.speed)?Math.max(0,context.speed):lastVelocity.length();
    pressure=describeFlightPressure({...context,velocity:lastVelocity,speed:lastSpeed});
    if(reduced||['idle','menu','over'].includes(phase)){resetMotion();return response;}
    if(phase==='paused'){wind.visible=false;chalk.visible=false;return response;}
    const isAir=inFlight(phase);launchAge+=dt;catchAge+=dt;
    catchPulse*=Math.exp(-6.5*dt);
    stepSpring(dt);
    response.cameraOffset.copy(springPosition);
    if(isAir)response.cameraOffset.y-=clamp(lastVelocity.y*.014,-.10,.10);
    else if(pressure.attached){response.cameraOffset.y-=pressure.effort*.025;response.cameraOffset.z-=pressure.effort*.035;}
    response.cameraOffset.clampLength(0,CAMERA_LIMIT);
    aheadTarget.copy(lastVelocity).multiplyScalar(isAir?.058:phase==='swing'?.016:0).clampLength(0,LOOK_LIMIT);
    if(isAir)aheadTarget.y+=pressure.apex*.06;
    aheadTarget.clampLength(0,LOOK_LIMIT);
    response.lookAhead.lerp(aheadTarget,smooth(8,dt));
    const departure=(1-Math.exp(-launchAge/0.025))*Math.exp(-launchAge/launchProfile.decay);
    const speedFov=isAir?clamp((lastSpeed-3)/8,0,1)*.8*(1-pressure.apex*.5):0;
    const targetFov=Math.min(FOV_LIMIT,(isAir?departure*launchProfile.fov*1.20+speedFov:0)+catchFov*Math.exp(-catchAge/.16));
    response.fovKick+=(targetFov-response.fovKick)*smooth(targetFov>response.fovKick?20:7,dt);
    const bankTarget=isAir?clamp(-lastVelocity.x*.00085-springPosition.x*.004,-.008,.008):0;
    response.bank+=(bankTarget-response.bank)*smooth(7,dt);
    updateWind(dt,isAir);updateChalk(dt);
    counters.maxFov=Math.max(counters.maxFov,response.fovKick);
    counters.maxOffset=Math.max(counters.maxOffset,response.cameraOffset.length());
    counters.maxLookAhead=Math.max(counters.maxLookAhead,response.lookAhead.length());
    return response;
  }
  return response;
}
