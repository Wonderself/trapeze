import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const clamp=THREE.MathUtils.clamp;
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
const gaussian=(x,y,cx,cy,sx,sy)=>Math.exp(-.5*(((x-cx)/sx)**2+((y-cy)/sy)**2));
const fur=new THREE.Color('#514338'),face=new THREE.Color('#c7b399'),lip=new THREE.Color('#917263');

function geometry(positions,uv,indices,colors) {
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);
  if(colors)g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}

// Original, continuous anatomical forms. No external animal mesh or texture.
export function monkeyTorsoGeometry() {
  const p=[],uv=[],idx=[],rows=32,sides=32;
  const profile=[[-.035,.001,.001,-.005],[0,.078,.065,-.005],[.08,.108,.080,-.014],[.18,.119,.090,-.012],[.25,.108,.076,-.006],[.31,.056,.052,0]];
  for(let r=0;r<=rows;r++){
    const y=-.035+r/rows*.345;let k=0;while(k<profile.length-2&&y>profile[k+1][0])k++;
    const a=profile[k],b=profile[k+1],t=smooth(a[0],b[0],y),rx=THREE.MathUtils.lerp(a[1],b[1],t),rz=THREE.MathUtils.lerp(a[2],b[2],t),cz=THREE.MathUtils.lerp(a[3],b[3],t);
    for(let j=0;j<=sides;j++){
      const u=j/sides,phi=u*Math.PI*2,x=Math.sin(phi)*rx,front=Math.cos(phi);
      const chest=.008*(gaussian(x,y,-.052,.21,.035,.05)+gaussian(x,y,.052,.21,.035,.05));
      p.push(x,y,front*rz+cz+(front>0?chest*front**2:-.006*Math.sin(y/.31*Math.PI)*front**2));uv.push(u,r/rows);
      if(r<rows&&j<sides){const a=r*(sides+1)+j,b=a+sides+1;idx.push(a,a+1,b,a+1,b+1,b);}
    }
  }
  return geometry(p,uv,idx);
}

export function monkeyHeadGeometry() {
  const g=new THREE.SphereGeometry(1,56,40),p=g.attributes.position,colors=[];
  for(let i=0;i<p.count;i++){
    let x=p.getX(i)*.128,y=p.getY(i)*.145+.025,z=p.getZ(i)*.112;
    const front=smooth(.015,.100,z),lower=1-smooth(-.085,.015,y);
    x*=1-.14*lower;
    const muzzle=gaussian(x,y,0,-.065,.073,.045);
    const eye=gaussian(x,y,-.052,.037,.025,.020)+gaussian(x,y,.052,.037,.025,.020);
    const brow=gaussian(x,y,-.052,.071,.034,.014)+gaussian(x,y,.052,.071,.034,.014);
    const jaw=gaussian(x,y,0,-.100,.069,.035);
    z+=front*(muzzle*.048+jaw*.026-eye*.020+brow*.009);
    z-=front*.004*gaussian(x,y,0,-.092,.053,.0035);
    p.setXYZ(i,x,y,z);
    const cheek=1-smooth(.080,.119,Math.abs(x)),top=1-smooth(.072,.105,y),edge=smooth(.024,.072,z);
    const mask=clamp(cheek*top*edge,0,1),muzzleTint=muzzle*.18;
    const c=fur.clone().lerp(face,mask).lerp(lip,muzzleTint*mask);colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const blink=p.clone();
  for(let i=0;i<blink.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    for(const side of[-1,1]){
      const d=Math.hypot((x-side*.052)/.032,(y-.037)/.024),w=1-smooth(.35,1.05,d);
      if(z>.065&&w>0){blink.setY(i,y+(.036-y)*w);blink.setZ(i,Math.max(z,z+(.096-z)*w));}
    }
  }
  const closed=g.clone();closed.setAttribute('position',blink);closed.computeVertexNormals();g.morphAttributes.position=[blink];g.morphAttributes.normal=[closed.attributes.normal];closed.dispose();return g;
}

export function monkeyEarGeometry() {
  const p=[],uv=[],idx=[],colors=[],rows=8,sides=36;
  for(let r=0;r<=rows;r++)for(let j=0;j<=sides;j++){
    const t=r/rows,phi=j/sides*Math.PI*2,shape=1+.06*Math.sin(phi*2);
    const x=Math.cos(phi)*.041*t*shape,y=Math.sin(phi)*.047*t,z=-.014*(1-t*t)+.004*Math.exp(-(((t-.86)/.13)**2));
    p.push(x,y,z);uv.push(.5+x/.09,.5+y/.10);
    const c=new THREE.Color('#ae8571').lerp(fur,smooth(.75,1,t));colors.push(c.r,c.g,c.b);
    if(r<rows&&j<sides){const a=r*(sides+1)+j,b=a+sides+1;idx.push(a,b,a+1,a+1,b,b+1);}
  }
  return geometry(p,uv,idx,colors);
}

export function monkeyLimbGeometry(length,radius,kind='arm') {
  const p=[],uv=[],idx=[],rows=26,sides=20,lo=-radius*.52,hi=length+radius*.36;
  for(let r=0;r<=rows;r++)for(let j=0;j<=sides;j++){
    const y=THREE.MathUtils.lerp(lo,hi,r/rows),t=clamp(y/length,0,1),phi=j/sides*Math.PI*2;
    const bulge=kind==='thigh'?.18:kind==='forearm'?.12:.16;
    const rounded=y<0?Math.sqrt(Math.max(0,1-(y/lo)**2)):y>length?Math.sqrt(Math.max(0,1-((y-length)/(hi-length))**2)):1;
    const rx=radius*(1-.34*t+bulge*Math.sin(t*Math.PI))*rounded,rz=rx*(kind==='thigh'?1.10:.90);
    p.push(Math.sin(phi)*rx+.002*Math.sin(t*Math.PI),y,Math.cos(phi)*rz-.004*Math.sin(t*Math.PI));uv.push(j/sides,r/rows);
    if(r<rows&&j<sides){const a=r*(sides+1)+j,b=a+sides+1;idx.push(a,a+1,b,a+1,b+1,b);}
  }
  return geometry(p,uv,idx);
}

function digit(points,radius) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),g=new THREE.TubeGeometry(path,14,radius,6,false),p=g.attributes.position;
  for(let row=0;row<=14;row++){
    const t=row/14,center=path.getPointAt(t),tip=t>.80?Math.sqrt(Math.max(.001,1-((t-.80)/.20)**2)):1,scale=(1-t*.27)*tip;
    for(let j=0;j<=6;j++){const i=row*7+j;p.setXYZ(i,center.x+(p.getX(i)-center.x)*scale,center.y+(p.getY(i)-center.y)*scale,center.z+(p.getZ(i)-center.z)*scale);}
  }
  g.computeVertexNormals();return g.toNonIndexed();
}
function hand(side,closed,foot) {
  const palm=new THREE.SphereGeometry(1,18,12);palm.scale(foot?.032:.029,foot?.043:.033,.014);palm.translate(0,.006,0);
  const parts=[palm.toNonIndexed()],xs=[-.019,-.006,.008,.021],lengths=foot?[.042,.057,.055,.040]:[.053,.071,.068,.052];
  for(let i=0;i<4;i++){
    const x=xs[i],len=lengths[i];
    parts.push(digit(closed?[[x,.026,0],[x,.053,.018],[x,.044,.048],[x,.012,.052],[x,.001,.034]]:[[x,.026,0],[x,.026+len*.4,.003],[x,.026+len*.8,.009],[x,.026+len,.013]],.0052));
  }
  parts.push(digit(closed?[[-side*.021,-.01,.002],[-side*.039,.009,.023],[-side*.027,.030,.044],[-side*.009,.028,.050]]:[[-side*.019,-.01,0],[-side*.041,.001,.009],[-side*.051,.026,.017]],.007));
  const result=mergeGeometries(parts);for(const p of parts)p.dispose();palm.dispose();result.translate(0,-.006,0);return result;
}
export function monkeyHandGeometry(side,foot=false) {
  const g=hand(side,false,foot),closed=hand(side,true,foot);g.morphAttributes.position=[closed.attributes.position];g.morphAttributes.normal=[closed.attributes.normal];closed.dispose();return g;
}

export function monkeyFurTexture() {
  const size=128,bytes=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const fiber=Math.sin(x*1.57+Math.sin(y*.13)*.6)*.5+Math.sin(x*2.47+y*.055)*.22;
    const noise=Math.sin(x*127.1+y*311.7)*43758.5453,grain=noise-Math.floor(noise),v=THREE.MathUtils.clamp(.96+fiber*.018+grain*.020,0,1)*255;
    const i=(y*size+x)*4;bytes.set([v,v*.995,v*.985,255],i);
  }
  const map=new THREE.DataTexture(bytes,size,size,THREE.RGBAFormat);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(3,3);map.minFilter=THREE.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;return map;
}

export function monkeyBananaGeometry() {
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-.050,0,0),new THREE.Vector3(-.035,-.025,0),new THREE.Vector3(0,-.037,0),new THREE.Vector3(.045,-.018,0)]);
  return new THREE.TubeGeometry(curve,16,.012,7,false);
}
