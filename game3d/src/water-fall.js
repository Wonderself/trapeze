import * as THREE from 'three';
import {createSharkAssets,createShark} from './shark-geometry.js';
import {describeWaterEntry} from './water-reactions.js';

const SEA_Y=-8.35,BITE_AT=1.40,DONE_AT=3.12,DROP_COUNT=48,MIST_COUNT=64;
const clamp=THREE.MathUtils.clamp,smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
function copyVector(value,out){if(Array.isArray(value))return out.fromArray(value);return out.set(Number(value?.x)||0,Number(value?.y)||0,Number(value?.z)||0);}
function shadowGeometry(){
  const shape=new THREE.Shape();
  const points=[[1.92,0],[1.30,.35],[.5,.57],[-.20,1.35],[-.60,1.24],[-.65,.42],[-1.6,.12],[-2.5,.65],[-2.20,0],[-2.5,-.65],[-1.6,-.12],[-.65,-.42],[-.60,-1.24],[-.20,-1.35],[.5,-.57],[1.30,-.35]];
  points.forEach(([x,z],i)=>i?shape.lineTo(x,z):shape.moveTo(x,z));shape.closePath();
  return new THREE.ShapeGeometry(shape);
}
function foamMaterial(){
  return new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,
    uniforms:{uAge:{value:0},uOpacity:{value:0},uBiteOffset:{value:new THREE.Vector2()},uEntry:{value:new THREE.Vector4(1,0,0,1)},uFinA:{value:new THREE.Vector4()},uFinB:{value:new THREE.Vector4()},uColour:{value:new THREE.Color('#e5efdf')}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`precision highp float;varying vec2 vUv;uniform float uAge,uOpacity;uniform vec2 uBiteOffset;uniform vec4 uEntry,uFinA,uFinB;uniform vec3 uColour;
      float noise(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float pulse(vec2 p,float age,float strength){
        if(age<0.0)return 0.0;
        float d=length(p),a=atan(p.y,p.x),value=0.0;
        float irregular=sin(a*9.0+age)*.055+sin(a*17.0-age*.4)*.035;
        for(int i=0;i<3;i++){
          float f=float(i),radius=.32+age*(1.05+f*.28)+f*.16;
          float width=.055+age*.025;
          float broken=.57+.43*sin(a*13.0+f*2.3+age*.7)*sin(a*7.0-age*.4);
          value+=exp(-pow((d-radius+irregular)/width,2.0))*(.29-f*.06)*exp(-age*.57)*broken;
        }
        float body=exp(-d*d/max(.12,.30+age*.64));
        float froth=smoothstep(.29,.73,noise(floor(p*34.0)));
        value+=body*froth*.62*exp(-age*1.7);
        return value*strength;
      }
      float finWake(vec2 p,vec4 fin){
        vec2 d=vec2(cos(fin.z),sin(fin.z)),v=p-fin.xy;
        float back=-dot(v,d),side=abs(dot(v,vec2(-d.y,d.x)));
        float edge=.055+max(0.,back)*.21;
        float trail=smoothstep(-.05,.16,back)*(1.-smoothstep(.7,2.1,back));
        return exp(-pow((side-edge)/.045,2.0))*trail*fin.w;
      }
      void main(){vec2 p=(vUv-.5)*16.;vec2 bite=p-uBiteOffset;
        vec2 direction=uEntry.xy,side=vec2(-direction.y,direction.x);
        vec2 swept=p-direction*uEntry.z*min(uAge,.65)*.58;
        vec2 entry=vec2(dot(swept,direction)/(1.+uEntry.z*.40*exp(-uAge*.9)),dot(swept,side));
        float alpha=pulse(entry,uAge,uEntry.w)+pulse(bite,uAge-1.32,1.25)+pulse(bite,uAge-1.94,.7);
        alpha+=finWake(p,uFinA)+finWake(p,uFinB);
        alpha*=uOpacity*(1.-smoothstep(7.1,7.9,max(abs(p.x),abs(p.y))));gl_FragColor=vec4(uColour,min(.85,alpha));
        #include <colorspace_fragment>
      }`,
  });
}

// A self-contained, finite cinematic. The core keeps ownership of COM, body
// visibility and camera blending. This helper supplies scene geometry and data.
export function createWaterFall(stage){
  const group=new THREE.Group();group.name='waterFallEncounter';group.visible=false;stage.scene.add(group);
  const assets=createSharkAssets(),primary=createShark(assets),secondary=createShark(assets);
  group.add(primary.root,secondary.root);secondary.root.scale.setScalar(.65);
  const shadeGeometry=shadowGeometry(),shades=[];
  for(let i=0;i<2;i++){
    const material=new THREE.MeshBasicMaterial({color:0x092c37,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
    const mesh=new THREE.Mesh(shadeGeometry,material);mesh.rotation.x=-Math.PI/2;mesh.renderOrder=2;group.add(mesh);shades.push(mesh);
  }
  const foamGeometry=new THREE.PlaneGeometry(16,16),foamMat=foamMaterial(),foam=new THREE.Mesh(foamGeometry,foamMat);
  foam.rotation.x=-Math.PI/2;foam.renderOrder=4;group.add(foam);
  const dropGeometry=new THREE.SphereGeometry(1,7,5),dropMaterial=new THREE.MeshPhysicalMaterial({color:0xc4dfdb,roughness:.20,metalness:0,transparent:true,opacity:.76,depthWrite:false,envMapIntensity:.65});
  const drops=new THREE.InstancedMesh(dropGeometry,dropMaterial,DROP_COUNT);drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);drops.frustumCulled=false;group.add(drops);
  const mistPositions=new Float32Array(MIST_COUNT*3),mistAlphas=new Float32Array(MIST_COUNT),mistSizes=new Float32Array(MIST_COUNT);
  const mistGeometry=new THREE.BufferGeometry();mistGeometry.setAttribute('position',new THREE.BufferAttribute(mistPositions,3).setUsage(THREE.DynamicDrawUsage));mistGeometry.setAttribute('aAlpha',new THREE.BufferAttribute(mistAlphas,1).setUsage(THREE.DynamicDrawUsage));mistGeometry.setAttribute('aSize',new THREE.BufferAttribute(mistSizes,1));
  const mistMaterial=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,
    uniforms:{uColour:{value:new THREE.Color('#e1eee6')}},
    vertexShader:`attribute float aAlpha,aSize;varying float vAlpha;void main(){vAlpha=aAlpha;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(aSize*180./max(1.,-p.z),1.,8.);gl_Position=projectionMatrix*p;}`,
    fragmentShader:`uniform vec3 uColour;varying float vAlpha;
      void main(){float a=(1.-smoothstep(.16,.5,length(gl_PointCoord-.5)))*vAlpha;
        gl_FragColor=vec4(uColour,a*.42);
        #include <colorspace_fragment>
      }`,
  });
  const mist=new THREE.Points(mistGeometry,mistMaterial);mist.frustumCulled=false;group.add(mist);
  const makeParticle=()=>({position:new THREE.Vector3(),velocity:new THREE.Vector3(),life:0,maxLife:1,size:1});
  const droplets=Array.from({length:DROP_COUNT},makeParticle),motes=Array.from({length:MIST_COUNT},makeParticle);
  const matrix=new THREE.Object3D(),target=new THREE.Vector3(),lockedTarget=new THREE.Vector3(),lastPosition=new THREE.Vector3(),velocity=new THREE.Vector3(),impactPoint=new THREE.Vector3();
  const heading=new THREE.Vector3(1,0,.48).normalize(),cross=new THREE.Vector3(-heading.z,0,heading.x),mouthOffset=new THREE.Vector3(),scratch=new THREE.Vector3();
  const finPositions=[new THREE.Vector3(),new THREE.Vector3()],finFacing=new THREE.Vector3(),entryVelocity=new THREE.Vector3();
  const state={active:false,impacted:false,hideHero:false,done:false,phase:'idle',age:0,impactAge:-1,surfaceY:SEA_Y,biteAt:BITE_AT,
    cameraWeight:0,cameraTarget:new THREE.Vector3(),cameraPosition:new THREE.Vector3(),impactPosition:new THREE.Vector3(),headPosition:new THREE.Vector3(),
    mouthPosition:new THREE.Vector3(),sharkJawPosition:new THREE.Vector3(),sharkPosition:new THREE.Vector3(),distanceToHead:Infinity,
    foamOcclusion:false,recovering:false,recoveryProgress:0,biteDistance:Infinity,bitePosition:new THREE.Vector3(),events:{impact:0,bite:0}};
  state.sharkTarget=state.sharkPosition;
  let reduced=false,seaY=SEA_Y,impactAge=-1,age=0,dropCursor=0,mistCursor=0,seed=17419,bitten=false,landed=false,entryProfile=describeWaterEntry();
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  function reset(){
    state.active=state.impacted=state.hideHero=state.done=false;state.phase='idle';state.age=0;state.impactAge=-1;state.cameraWeight=0;state.foamOcclusion=false;state.distanceToHead=state.biteDistance=Infinity;state.recovering=false;state.recoveryProgress=0;
    age=0;impactAge=-1;bitten=landed=false;group.visible=false;
    for(const p of[...droplets,...motes])p.life=0;
    foamMat.uniforms.uOpacity.value=0;shades.forEach(m=>m.material.opacity=0);
    foamMat.uniforms.uBiteOffset.value.set(0,0);
    foamMat.uniforms.uEntry.value.set(1,0,0,1);foamMat.uniforms.uFinA.value.set(0,0,0,0);foamMat.uniforms.uFinB.value.set(0,0,0,0);
    entryVelocity.set(0,0,0);entryProfile=describeWaterEntry();
    primary.root.visible=secondary.root.visible=false;drops.visible=mist.visible=false;
    return state;
  }
  function begin(options={}){
    reset();seaY=Number.isFinite(options.seaY)?options.seaY:SEA_Y;reduced=!!options.reducedMotion;
    copyVector(options.position,lastPosition);copyVector(options.velocity,velocity);
    impactPoint.copy(lastPosition);impactPoint.y=seaY;
    heading.set(1,0,.48);if(options.approachDirection)copyVector(options.approachDirection,heading);
    heading.y=0;if(heading.lengthSq()<.01)heading.set(1,0,.48);heading.normalize();cross.set(-heading.z,0,heading.x);
    state.active=true;state.phase='fall';state.surfaceY=seaY;state.events.impact=state.events.bite=0;
    state.impactPosition.copy(impactPoint);state.headPosition.copy(lastPosition).add(new THREE.Vector3(0,.85,0));
    state.cameraTarget.copy(lastPosition);state.cameraPosition.copy(lastPosition).add(new THREE.Vector3(5.4,3.5,7.8));
    group.visible=true;primary.root.visible=secondary.root.visible=true;
    target.copy(state.headPosition);target.y=clamp(target.y,seaY+.22,seaY+1.65);positionSharks(-.38);
    return state;
  }
  function emit(count,power=1,origin=impactPoint,entry=false){
    const amount=reduced?Math.min(count,10):count;
    for(let i=0;i<amount;i++){
      const p=droplets[dropCursor++%DROP_COUNT],a=random()*Math.PI*2,r=.12+random()*.38;
      p.position.copy(origin);p.position.x+=Math.cos(a)*r;p.position.z+=Math.sin(a)*r;p.position.y=seaY+.03;
      p.velocity.set(Math.cos(a)*(1.0+random()*2.2)*power,(2.8+random()*3.2)*power,Math.sin(a)*(1.0+random()*2.2)*power);
      if(entry){
        const dx=entryProfile.direction[0],dz=entryProfile.direction[1],along=p.velocity.x*dx+p.velocity.z*dz,lateral=-p.velocity.x*dz+p.velocity.z*dx;
        p.velocity.set(dx*(along*(1+entryProfile.carry*.22)+entryProfile.carry)-dz*lateral*(.70+entryProfile.spread),p.velocity.y*entryProfile.jet,dz*(along*(1+entryProfile.carry*.22)+entryProfile.carry)+dx*lateral*(.70+entryProfile.spread));
      }
      p.life=p.maxLife=.6+random()*.6;p.size=.025+random()*.037;
    }
    if(!reduced)for(let i=0;i<count;i++){
      const p=motes[mistCursor++%MIST_COUNT],a=random()*Math.PI*2;
      p.position.copy(origin);p.position.y=seaY+.1;p.velocity.set(Math.cos(a)*(1+random()*2),1.3+random()*2.2,Math.sin(a)*(1+random()*2));p.life=p.maxLife=.45+random()*.65;p.size=.11+random()*.16;
      if(entry){p.velocity.x+=entryProfile.direction[0]*entryProfile.carry*.55;p.velocity.z+=entryProfile.direction[1]*entryProfile.carry*.55;p.velocity.y*=entryProfile.jet;}
    }
  }
  function impact(options={}){
    if(!state.active)begin(options);if(state.impacted)return state;
    if(options.position)copyVector(options.position,impactPoint);else impactPoint.copy(lastPosition);impactPoint.y=seaY;
    if(options.velocity)copyVector(options.velocity,velocity);
    entryVelocity.copy(velocity);entryProfile=describeWaterEntry(entryVelocity);
    foamMat.uniforms.uEntry.value.set(entryProfile.direction[0],-entryProfile.direction[1],entryProfile.carry,entryProfile.power);
    state.impactPosition.copy(impactPoint);state.impacted=true;state.events.impact++;state.phase='splash';impactAge=0;state.impactAge=0;
    emit(38,entryProfile.power,impactPoint,true);return state;
  }
  function particles(dt){
    let live=0;
    for(let i=0;i<DROP_COUNT;i++){
      const p=droplets[i];matrix.position.copy(p.position);
      if(p.life>0){p.life=Math.max(0,p.life-dt);p.velocity.y-=9.81*dt;p.position.addScaledVector(p.velocity,dt);matrix.position.copy(p.position);const k=Math.sqrt(p.life/p.maxLife)*p.size;matrix.scale.set(k,k*(1.6+Math.min(2,Math.abs(p.velocity.y)*.15)),k);live++;}else matrix.scale.setScalar(0);
      matrix.rotation.z=0;matrix.updateMatrix();drops.setMatrixAt(i,matrix.matrix);
    }
    drops.visible=live>0;drops.instanceMatrix.needsUpdate=true;
    let alive=0;
    for(let i=0;i<MIST_COUNT;i++){
      const p=motes[i];if(p.life>0){p.life=Math.max(0,p.life-dt);p.velocity.y-=2.5*dt;p.velocity.multiplyScalar(Math.exp(-1.7*dt));p.position.addScaledVector(p.velocity,dt);p.position.toArray(mistPositions,i*3);mistAlphas[i]=Math.sin(p.life/p.maxLife*Math.PI);alive++;}else{mistPositions[i*3+1]=-999;mistAlphas[i]=0;}mistSizes[i]=p.size;
    }
    mist.visible=alive>0&&!reduced;mistGeometry.attributes.position.needsUpdate=true;mistGeometry.attributes.aAlpha.needsUpdate=true;mistGeometry.attributes.aSize.needsUpdate=true;
  }
  function positionSharks(t){
    const baseYaw=-Math.atan2(heading.z,heading.x),approach=smooth(-.12,1.30,t),rise=smooth(.90,1.31,t),sink=smooth(1.62,2.25,t);
    const curl=Math.sin(Math.PI*approach)*(1-approach),yaw=baseYaw-curl*.48;
    const gape=smooth(.93,1.23,t)*(1-smooth(1.39,1.56,t));
    const pitch=(reduced?.50:.62)*rise*(1-sink);
    const chase=(.55+.9*smooth(-.05,.25,t))*(1-.65*smooth(.85,1.25,t))+.65*smooth(1.62,2.1,t);
    primary.root.rotation.set(0,yaw,0);primary.root.rotateZ(pitch);primary.root.rotateX(reduced?0:Math.sin(age*5.5)*.045*(1-rise));primary.pose(age,gape,reduced?.55:chase);
    mouthOffset.copy(primary.mouthPoint.position).applyQuaternion(primary.root.quaternion);
    primary.root.position.copy(target).sub(mouthOffset).addScaledVector(heading,-(1-approach)*6.6+sink*2.5).addScaledVector(cross,curl*1.25);
    primary.root.position.y=THREE.MathUtils.lerp(seaY-(state.impacted?.90:1.38),target.y-mouthOffset.y,rise)-sink*2.4;
    primary.root.visible=t<2.5;
    const orbit=age*1.6;
    secondary.root.position.copy(impactPoint).addScaledVector(heading,-2.3+Math.sin(orbit)*1.2).addScaledVector(cross,1.7+Math.cos(orbit)*.45);
    secondary.root.position.y=seaY-.68-smooth(1.65,2.6,t)*1.7;
    secondary.root.rotation.set(0,baseYaw-.35+Math.sin(orbit)*.16,0);secondary.root.rotateX(reduced?0:Math.sin(orbit)*.035);secondary.pose(age+2,0,reduced?.55:.65+.4*smooth(0,.4,t));secondary.root.visible=t<2.65;
    for(let i=0;i<2;i++){
      const shark=i?secondary:primary,mesh=shades[i];mesh.position.copy(shark.root.position);mesh.position.y=seaY+.012+i*.002;mesh.rotation.set(-Math.PI/2,0,shark.root.rotation.y);mesh.scale.setScalar(i?.68:1.05);mesh.material.opacity=(i?.10:.17)*(1-smooth(.92,1.40,t))*(1-smooth(2,2.7,t));
    }
    group.updateMatrixWorld(true);primary.mouthPoint.getWorldPosition(state.mouthPosition);state.sharkJawPosition.copy(state.mouthPosition);primary.root.getWorldPosition(state.sharkPosition);
    for(let i=0;i<2;i++){
      const shark=i?secondary:primary,fin=finPositions[i],uniform=foamMat.uniforms[i?'uFinB':'uFinA'].value;
      shark.dorsalPoint.getWorldPosition(fin);finFacing.set(1,0,0).applyQuaternion(shark.root.quaternion);
      uniform.set(fin.x-impactPoint.x,impactPoint.z-fin.z,Math.atan2(-finFacing.z,finFacing.x),smooth(seaY-.08,seaY+.15,fin.y)*.23*(1-smooth(.94,1.32,t)));
    }
    state.distanceToHead=state.mouthPosition.distanceTo(state.headPosition);
  }
  function update(dt,context={}){
    if(!state.active)return state;
    const delta=clamp(Number(dt)||0,0,.1);if(delta===0)return state;age+=delta;if(state.impacted)impactAge+=delta;
    if(context.reducedMotion!==undefined)reduced=!!context.reducedMotion;
    if(context.position)copyVector(context.position,lastPosition);if(context.velocity)copyVector(context.velocity,velocity);
    if(!state.impacted){impactPoint.copy(lastPosition);impactPoint.y=seaY;state.impactPosition.copy(impactPoint);}
    if(context.headPosition)copyVector(context.headPosition,state.headPosition);else state.headPosition.copy(lastPosition).add(new THREE.Vector3(0,.85,0));
    target.copy(bitten?lockedTarget:state.headPosition);target.y=clamp(target.y,seaY+.22,seaY+1.65);
    const t=state.impacted?impactAge:-.38+Math.min(.26,age*.12);
    state.age=age;state.impactAge=impactAge;
    if(state.impacted){
      state.phase=t<.32?'splash':t<.94?'approach':t<1.28?'breach':t<1.62?'bite':t<2.3?'splashdown':'settle';
      if(!landed&&t>=1.94){landed=true;emit(20,.72,lockedTarget);}
      state.hideHero=bitten;state.foamOcclusion=t>1.30&&t<1.85;
    }
    positionSharks(t);
    // The first crossing may have been evaluated with the previous frame's
    // mouth distance. Re-evaluate after applying the actual articulated pose.
    if(state.impacted&&!bitten&&t>=BITE_AT&&state.distanceToHead<.38){
      bitten=true;lockedTarget.copy(target);state.events.bite++;state.hideHero=true;
      state.biteDistance=state.distanceToHead;state.bitePosition.copy(state.mouthPosition);
      foamMat.uniforms.uBiteOffset.value.set(state.mouthPosition.x-impactPoint.x,impactPoint.z-state.mouthPosition.z);
      emit(48,1.02,state.mouthPosition);
    }
    // The opaque lagoon crests at SEA + .103. Keep the surface decal above
    // that envelope so wave triangles cannot cut hard wedges through foam.
    foam.position.copy(impactPoint);foam.position.y=seaY+.12;foamMat.uniforms.uAge.value=Math.max(0,t);foamMat.uniforms.uOpacity.value=state.impacted?(1-smooth(2.55,DONE_AT,t)):0;
    particles(delta);
    state.cameraTarget.copy(state.impacted?impactPoint:lastPosition);state.cameraTarget.y=state.impacted?seaY+.45:lastPosition.y;
    if(state.impacted)state.cameraTarget.lerp(state.headPosition,.16*(1-smooth(1.4,1.8,t)));
    state.cameraPosition.copy(state.cameraTarget).add(scratch.set(5.4,reduced?3.1:3.5,7.8));
    state.recoveryProgress=state.impacted?smooth(2.28,DONE_AT,t):0;state.recovering=state.recoveryProgress>0;
    state.cameraWeight=smooth(0,.55,age)*(1-state.recoveryProgress);
    if(state.impacted&&t>=DONE_AT){state.done=true;state.active=false;state.phase='done';group.visible=false;state.cameraWeight=0;}
    return state;
  }
  function debug(){return {active:state.active,impacted:state.impacted,phase:state.phase,age,impactAge,surfaceY:seaY,
    impactPosition:state.impactPosition.toArray(),headPosition:state.headPosition.toArray(),sharkPosition:state.sharkPosition.toArray(),sharkJawPosition:state.sharkJawPosition.toArray(),distanceToHead:state.distanceToHead,
    hideHero:state.hideHero,done:state.done,biteAt:BITE_AT,biteDistance:state.biteDistance,bitePosition:state.bitePosition.toArray(),foamOcclusion:state.foamOcclusion,recovering:state.recovering,recoveryProgress:state.recoveryProgress,cameraWeight:state.cameraWeight,events:{...state.events},
    liveDrops:droplets.filter(p=>p.life>0).length,liveMist:motes.filter(p=>p.life>0).length,reducedMotion:reduced,
    entryVelocity:entryVelocity.toArray(),entryStyle:entryProfile.steepness>.72?'vertical':'skimming',entrySpeed:entryProfile.speed,
    meanSprayVelocity:droplets.reduce((sum,p)=>p.life>0?sum.add(p.velocity):sum,new THREE.Vector3()).multiplyScalar(1/Math.max(1,droplets.filter(p=>p.life>0).length)).toArray(),
    finPositions:finPositions.map(v=>v.toArray()),tailAngles:[primary.tail.rotation.y,secondary.tail.rotation.y],
    sharkCount:2,pooledDrops:DROP_COUNT,pooledMist:MIST_COUNT};}
  function dispose(){reset();stage.scene.remove(group);const geometries=new Set(),materials=new Set();group.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material)});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());}
  reset();return {begin,trigger:begin,impact,update,reset,debug,dispose,state,group};
}
