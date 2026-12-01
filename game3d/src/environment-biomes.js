import * as THREE from 'three';
import {createCourse} from './course.js';
import {SEA_Y,createKit,randomSeed,rockGeometry,islandGeometry,basaltColumnGeometry,hullGeometry,sailGeometry,leafGeometry} from './environment-geometry.js';
import {createBiomeOcean} from './environment-water.js';
import geology from './environment-geology.json' with {type:'json'};
import {interiorGlass} from './cinematic-materials.js';
import {createEnvironmentLife} from './environment-life.js';
import {createPalmLeafMaterial,createPalmFronds} from './coastal-palms.js';
import {createFestivalLandmarks} from './festival-landmarks.js';

export const ENVIRONMENT_IDS=Object.freeze(['marina','airshow','regatta']);
export const normalizeEnvironmentId=id=>id==='boardwalk'?'airshow':ENVIRONMENT_IDS.includes(id)?id:'marina';
const COURSE=createCourse();
const ROUTES={marina:[0,20],airshow:[24,52],regatta:[56,92]};
const P={
 marina:{deep:'#206c86',shallow:'#64cfc6',waves:.72,stone:'#d9ccb1',wood:'#af8155',leaf:'#65a04f',metal:'#6cc1b1',landmarks:['tide-pavilion','courtyard-hotel','lighthouse-jetty']},
 airshow:{deep:'#236f70',shallow:'#75cbb2',waves:.46,stone:'#d9d0af',wood:'#827052',leaf:'#62ad58',metal:'#7d998a',landmarks:['stone-portal','hanging-cascade','eagles-belvedere']},
 regatta:{deep:'#205a84',shallow:'#45aebc',waves:1.15,stone:'#465d70',wood:'#8c7c65',leaf:'#789764',metal:'#a39d7b',landmarks:['sunken-organ-pipes','fan-sail-trimaran','caldera-crown']},
};
export function environmentRoute(id){const range=ROUTES[normalizeEnvironmentId(id)];return{startIndex:range[0],endIndex:range[1],startX:COURSE[range[0]].x,endX:COURSE[range[1]].x};}
const viewX=(x,z)=>x+z*1.22;
function makeMaterials(id,kit){
 const palette=P[id],pending=[],loaded=[],failed=[],assets=[];
 const standard=(name,color,extra={})=>{const m=new THREE.MeshStandardMaterial({color,roughness:.88,...extra});m.name=`${id}-${name}`;kit.materials.add(m);return m;};
 const rock=standard('geology',id==='airshow'?'#fff7e9':id==='regatta'?'#fff4e3':'#ffffff',{vertexColors:true,roughness:.94});rock.userData.vertexFallback=palette.stone;
 // Authored normal data only: grain is sub-centimetre relief; the actual cliff
 // shapes and strata are mesh vertices, rather than noisy displacements.
 const n=128,normal=new Uint8Array(n*n*4),rough=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(y*n+x)*4,a=Math.sin(x*.61+y*.27)*Math.sin(y*.42-x*.13),b=Math.cos(x*.38-y*.71);
  normal[i]=128+a*8;normal[i+1]=128+b*7;normal[i+2]=254;normal[i+3]=255;
  rough[i]=rough[i+1]=rough[i+2]=215+a*12;rough[i+3]=255;
 }
 const map=data=>{const t=new THREE.DataTexture(data,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;kit.textures.add(t);return t;};
 rock.normalMap=map(normal);rock.normalScale=new THREE.Vector2(.25,.25);rock.roughnessMap=map(rough);
 const m={rock,stone:standard('cut-stone',palette.stone),wood:standard('marine-timber',palette.wood),metal:standard('patinated-metal',palette.metal,{metalness:.65,roughness:.42}),
  cream:standard('mineral-ivory',id==='marina'?'#fff0cf':'#ead9b5'),terracotta:standard('terracotta',id==='marina'?'#ef9a80':'#cd795f'),sage:standard('sage-stucco',id==='marina'?'#71c6ad':'#91b9a4'),
  glass:standard('recessed-glazing','#3a5a60',{metalness:.58,roughness:.20,envMapIntensity:1.1}),
  leaf:standard('broadleaf',palette.leaf,{side:THREE.DoubleSide,roughness:.93,vertexColors:false}),
  sail:standard('woven-sail','#f0e4c8',{side:THREE.DoubleSide,roughness:.89}),hull:standard('painted-hull',id==='regatta'?'#df795e':id==='marina'?'#ed826b':'#e5ede5',{roughness:.36,metalness:.12}),
  soffit:standard('shaded-soffits',id==='marina'?'#9b8b78':'#726f62'),room:standard('room-curtains','#d1c6b0'),seam:standard('sail-seams','#9aa9aa',{roughness:1}),foam:standard('waterfall','#b4ced1',{roughness:.32,metalness:.1,side:THREE.DoubleSide}),poolFoam:standard('cascade-foam','#a4bebc',{transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide}),
  warm:standard('practical-lamps','#e4b67a',{emissive:'#d6a35f',emissiveIntensity:id==='regatta'?.85:.15,roughness:.7})};
 interiorGlass(m.glass,{warm:true});
 for(const key of['rock','cream','sage','terracotta','wood','stone'])m[key].userData.castShadow=true;
 // Existing vertex-colour storage carries the real shoreline contact band.
 // Cut stone joins this existing rock shader path; no new material or map.
 m.rock.userData.wetShoreline=true;m.stone.userData.wetShoreline=true;m.stone.vertexColors=true;
 // Only Marina requests photographed masonry. Other packs are fully authored
 // mesh/vertex-colour geology; they cannot accidentally fetch the old city.
 if(id==='marina'&&typeof document!=='undefined'){
  const loader=new THREE.TextureLoader();
  for(const [key,surface]of[['stone','stone'],['wood','timber'],['cream','stucco']]){
   const load=(channel,color=false)=>{
    const url=`./textures/coast/${surface}-${channel}.webp`;assets.push(url);
    const t=loader.load(url,()=>{loaded.push(url);},undefined,()=>{failed.push(url);});
    t.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;kit.textures.add(t);
    pending.push(new Promise(resolve=>{const check=()=>{if(loaded.includes(url))resolve(true);else if(failed.includes(url))resolve(false);else setTimeout(check,12);};check();}));return t;
   };
   const arm=load('arm');Object.assign(m[key],{map:load('albedo',true),normalMap:load('normal'),roughnessMap:arm,aoMap:arm,aoMapIntensity:.35,normalScale:new THREE.Vector2(.25,.25)});
  }
  for(const target of[m.sage,m.terracotta]){for(const key of['map','normalMap','roughnessMap','aoMap'])target[key]=m.cream[key];target.normalScale=m.cream.normalScale.clone();target.aoMapIntensity=.35;target.userData.physicalUV=2.5;}
 }
 if(id!=='marina'&&typeof document!=='undefined'){
  const loader=new THREE.TextureLoader(),g=geology[id];
  const load=(url,color=false)=>{assets.push(url);const t=loader.load(url,()=>loaded.push(url),undefined,()=>failed.push(url));t.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;kit.textures.add(t);pending.push(new Promise(resolve=>{const check=()=>{if(loaded.includes(url))resolve(true);else if(failed.includes(url))resolve(false);else setTimeout(check,12);};check();}));return t;};
  rock.map=load(g.albedo,true);rock.normalMap=load(g.normal);const orm=load(g.orm);rock.roughnessMap=orm;rock.aoMap=orm;rock.aoMapIntensity=.55;rock.normalScale.set(g.normalScale,g.normalScale);rock.userData.physicalUV=0;
  // Scan albedo already contains pigment variation. Keep authored vertex
  // variation near white so it models strata without a second dark tint.
  rock.userData.albedoVertexLift=true;rock.userData.vertexFallback='#eeeeea';
 }
 for(const key of['cream','stone','wood'])m[key].userData.physicalUV=key==='wood'?1.5:2.5;
 return{m,assets,loaded,failed,ready:Promise.all(pending).then(r=>r.every(Boolean))};
}
function dock(kit,m,x,z,width=5,depth=8,height=SEA_Y+.55){
 kit.box(m.wood,x,height-.14,z,width,.28,depth);
 for(const dx of[-width*.42,width*.42])for(const dz of[-depth*.40,depth*.40])kit.cylinder(m.wood,x+dx,SEA_Y-.45+(height-SEA_Y)/2,z+dz,.14,height-SEA_Y+1.3,8);
 for(const dx of[-width*.43,width*.43])kit.beam(m.metal,[x+dx,height+.08,z-depth*.48],[x+dx,height+.08,z+depth*.48],.035);
}
function roundBlock(kit,m,x,y,z,w,h,d,r=.9){
 const shape=new THREE.Shape();shape.moveTo(-w/2+r,-d/2);shape.lineTo(w/2-r,-d/2);shape.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);shape.lineTo(w/2,d/2-r);shape.quadraticCurveTo(w/2,d/2,w/2-r,d/2);shape.lineTo(-w/2+r,d/2);shape.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);shape.lineTo(-w/2,-d/2+r);shape.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);
 const g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:5,steps:1});g.rotateX(-Math.PI/2);kit.add(g,m,x,y,z);
}
function* hotel(kit,m,x,z,{width=16,height=12,depth=11,color=m.cream,reflections=null}={}){
 const base=SEA_Y+.55,floors=Math.max(2,Math.round(height/3.1)),pitch=2.95+.12*Math.sin(x*.07),builtHeight=floors*pitch,hand=Math.sin(x*.19)>0?1:-1,cols=Math.max(3,Math.round(width/3.4)),cell=(width-1.2)/cols,front=z+depth/2;
 // A bounded water proxy uses this actual facade footprint, once at build.
 if(reflections)reflections.push({x,z:front,width,height:builtHeight,colour:color.color.clone(),kind:'hotel'});
 // The envelope is built around actual openings. Glass sits .75m behind the
 // reveals; no opaque box remains directly behind the supposed windows.
 kit.box(color,x,base+builtHeight/2,z-depth/2+.20,width,builtHeight,.40);
 kit.box(m.soffit,x,base+.25,z,width,.5,depth);
 for(let f=0;f<floors;f++){
  const y=base+1.5+f*pitch;
  kit.box(color,x,y-1.32,z,width,.3,depth);
  for(let c=0;c<cols;c++){
   const wx=x-width/2+.6+cell*(c+.5),opening=cell*.69;
   // Real solid jambs and lintel with darker interior returns.
   kit.box(color,wx-cell/2+.12,y,front,.30,2.6,.65);
   // The existing ground-floor lintel becomes a real projecting sunshade.
   kit.box(color,wx,y+1.10,front+(f===0?.45:0),cell,f===0?.24:.40,f===0?1.55:.65);
   kit.box(m.soffit,wx,y-1.10,front-.22,cell,.16,1.05);
   kit.box(m.glass,wx,y,front-.78,opening,1.96,.10);
   for(const side of[-1,1])kit.box(m.stone,wx+side*opening*.55,y,front-.35,.13,2.08,.82);
   kit.box(m.metal,wx+.13,y,front-.69,.035,1.96,.055);
   if((c+f)%3!==0)kit.box(m.room,wx-opening*.32,y+.04,front-.66,.21,1.88,.025);
   // Balconies have a real soffit, fascia and half-height return walls.
   kit.box(color,wx,y-1.13,front+.55,cell-.12,.20,1.48);
   kit.box(m.soffit,wx,y-1.26,front+.55,cell-.18,.055,1.4);
   kit.box(m.stone,wx,y-.87,front+1.20,cell-.13,.34,.17);
   kit.beam(m.metal,[wx-cell*.44,y-.34,front+1.20],[wx+cell*.44,y-.34,front+1.20],.035);
   for(const d of[-1,1])kit.box(color,wx+d*(cell*.46),y-.79,front+.55,.14,.70,1.4);
  }
  // The camera sees the +X side. Give it its own inset rooms, not a blank end.
  const sideCols=3,sideCell=(depth-1)/sideCols;
  for(let c=0;c<sideCols;c++){
   const wz=z-depth/2+.5+sideCell*(c+.5),face=x+width/2;
   kit.box(color,face,y,wz-sideCell*.5+.1,.6,2.6,.25);
   kit.box(color,face,y+1.10,wz,.6,.40,sideCell);
   kit.box(m.glass,face-.72,y,wz,.08,1.96,sideCell*.63);
   kit.box(m.soffit,face-.2,y-1.10,wz,1,.16,sideCell);
   kit.box(color,face+.46,y-1.13,wz,1.30,.20,sideCell-.15);
   kit.box(m.stone,face+1.03,y-.87,wz,.17,.34,sideCell-.15);
   kit.beam(m.metal,[face+1.03,y-.34,wz-sideCell*.40],[face+1.03,y-.34,wz+sideCell*.40],.035);
  }
  yield 'marina-constructed-loggias';
 }
 const top=base+floors*pitch;
 roundBlock(kit,color,x,top,z,width+.8,.28,depth+.8,1.2);
 // Art Deco stepped parapets, curved corners and a rooftop pergola, avoiding
 // the former giant featureless concrete rectangles behind the athlete.
 for(const s of[-1,1]){
  kit.box(color,x+s*width/2,top+.50,z,.28,.70,depth);
  kit.box(color,x,top+.50,z+s*depth/2,width,.70,.28);
  kit.cylinder(color,x+s*(width/2-.45),base+builtHeight*.48,front-.30,.48,builtHeight*.96,14);
 }
 for(let band=0;band<3;band++)kit.box(m.stone,x,top-.70+band*.25,front+.14,width,.12,.30);
 const px=x-hand*width*.20,pz=z-depth*.16;
 for(const sx of[-1,1])for(const sz of[-1,1])kit.box(m.wood,px+sx*2.4,top+1.10,pz+sz*1.6,.12,1.9,.12);
 for(let i=0;i<7;i++)kit.box(m.wood,px-2.5+i*.83,top+2.02,pz,.15,.14,3.5);
 const pavilionHeight=1.15+.55*(.5+.5*Math.sin(x*.13));
 kit.box(color,x+hand*width*.27,top+pavilionHeight*.5,z-depth*.20,width*.25,pavilionHeight,depth*.30);
 plant(kit,m,x+hand*width*.27,top+pavilionHeight+.08,z-depth*.20,{scale:.7,seed:Math.abs(Math.round(x*10))});
}
function plant(kit,m,x,y,z,{scale=1,seed=1,tree=false}={}){
 const rnd=randomSeed(seed);
 if(tree&&m.leaf.name==='airshow-broadleaf'){
  kit.beam(m.wood,[x,y,z],[x+.45*scale,y+5*scale,z-.2*scale],.18*scale,7);
  // Three real branches carry twenty-seven small, low-resolution leaves.
  // 3 capped six-sided beams + 27 twelve-triangle leaves keep the old count.
  for(let branch=0;branch<3;branch++){
   const yaw=branch*2.39996+.22*rnd(),base=[x+.30*scale,y+3.45*scale,z-.13*scale];
   const tip=[x+Math.cos(yaw)*1.15*scale,y+(4.80+.20*(branch%2))*scale,z+Math.sin(yaw)*1.15*scale];
   kit.beam(m.wood,base,tip,.055*scale,6);
   for(let leaf=0;leaf<9;leaf++){
    const t=.52+leaf*.055,lx=THREE.MathUtils.lerp(base[0],tip[0],t),ly=THREE.MathUtils.lerp(base[1],tip[1],t),lz=THREE.MathUtils.lerp(base[2],tip[2],t);
    kit.add(leafGeometry((.85+rnd()*.20)*scale,.32*scale,.18*scale,3),m.leaf,lx,ly,lz,1,1,1,yaw+leaf*2.39996,.42+(leaf%3)*.24,.10*Math.sin(branch+leaf));
   }
  }
  return;
 }
 if(tree){kit.beam(m.wood,[x,y,z],[x+.45*scale,y+5*scale,z-.2*scale],.18*scale,7);}
 const top=y+(tree?4.6*scale:0),count=tree?11:7;
 for(let i=0;i<count;i++){
  const angle=i*2.39996+rnd()*.3,tilt=tree?.9+rnd()*.5:.35+rnd()*.8;
  kit.add(leafGeometry((tree?2.3:1.6)*scale,(tree?.75:.40)*scale,.5*scale),m.leaf,x,top,z,1,1,1,angle,tilt,0);
 }
}
function jungleCanopy(kit,m,x,y,z,seed){
 const rnd=randomSeed(seed),top=y+7;
 kit.beam(m.wood,[x,y,z],[x+.35,y+3.5,z-.15],.24,8);
 kit.beam(m.wood,[x+.35,y+3.5,z-.15],[x+.65,top,z-.25],.15,8);
 for(let j=0;j<6;j++){
  const angle=j*2.39996,length=1.8+rnd()*1.4,bx=x+.5+Math.cos(angle)*length,bz=z+Math.sin(angle)*length,by=top-.8+rnd()*1.2;
  kit.beam(m.wood,[x+.45,y+4.8,z-.15],[bx,by,bz],.065,6);
  // Small leaves attach to two real secondary twigs; keep the same shared
  // opaque leaf material and spatial batches as the original canopy.
  for(let twig=0;twig<2;twig++){
   const yaw=angle+(twig?1:-1)*.58,tx=bx+Math.cos(yaw)*.78,tz=bz+Math.sin(yaw)*.78,ty=by+.18+rnd()*.28;
   kit.beam(m.wood,[bx,by,bz],[tx,ty,tz],.025,5);
   for(let leaf=0;leaf<3;leaf++){
    const t=.32+leaf*.30,lx=bx+(tx-bx)*t,ly=by+(ty-by)*t,lz=bz+(tz-bz)*t;
    kit.add(leafGeometry(.82+rnd()*.34,.21+rnd()*.11,.20),m.leaf,lx,ly,lz,1,1,1,yaw+(leaf%2?-.78:.78),.72+rnd()*.40,.13*Math.sin(j+leaf));
   }
  }
 }
}
function cappedKarstLedge(){
 const segments=20,rings=5,g=islandGeometry({rx:5.2,rz:3.5,height:1.7,seed:881,kind:'coastal',segments,rings});
 // Islands normally hide their open underside under the sea. This raised
 // ledge has a real underside, sharing the exact eroded outer boundary.
 const p=Array.from(g.attributes.position.array),uv=Array.from(g.attributes.uv.array),c=Array.from(g.attributes.color.array),index=Array.from(g.index.array),center=p.length/3;
 for(let i=0;i<=segments;i++)p[i*3+1]=.55; // one real centre, not coincident vertical spikes
 p.push(0,-1.65,0);uv.push(0,0);c.push(...c.slice(rings*(segments+1)*3,rings*(segments+1)*3+3));
 const rim=p.length/3;
 for(let i=0;i<=segments;i++){const n=rings*(segments+1)+i;p.push(...p.slice(n*3,n*3+3));uv.push(p[n*3]/3,p[n*3+2]/3);c.push(...c.slice(n*3,n*3+3));}
 for(let i=0;i<segments;i++)index.push(center,rim+i,rim+i+1);
 g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(index);g.deleteAttribute('normal');g.computeVertexNormals();return g;
}
function groundedKarstGrove(kit,m,ledge,x,y,z){
 // One authored portal ledge, sampled on its actual triangles during build.
 // No per-frame raycast, added texture, transparency or animation.
 const surface=new THREE.Mesh(ledge,m.rock);surface.position.set(x,y,z);surface.updateMatrixWorld(true);
 const ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0);
 const anchor=(dx,dz)=>{ray.set(new THREE.Vector3(x+dx,y+12,z+dz),down);const hit=ray.intersectObject(surface,false)[0];if(!hit||hit.face.normal.y<.60)throw Error('Grounded grove needs a real upward ledge face');return hit.point;};
 const roots=[[0,0],[-1.6,-.15],[1.5,.30]].map(([dx,dz])=>anchor(dx,dz));
 const p=roots[0],top=p.clone().add(new THREE.Vector3(.20,3.8,-.10));
 kit.beam(m.wood,p.toArray(),top.toArray(),.15,8);
 for(const [dx,dz]of[[-.85,-.30],[.75,.30],[.1,.75]]){const foot=anchor(dx,dz);kit.beam(m.wood,[p.x,p.y+.34,p.z],foot.toArray(),.07,6);}
 for(let branch=0;branch<4;branch++){
  const yaw=branch*2.39996,bx=top.x+Math.cos(yaw)*1.15,bz=top.z+Math.sin(yaw)*1.15,by=top.y-.35+(branch%2)*.30;
  kit.beam(m.wood,[p.x+.12,p.y+2.8,p.z],[bx,by,bz],.055,6);
  for(let leaf=0;leaf<6;leaf++){
   const t=.40+leaf*.12,lx=THREE.MathUtils.lerp(p.x+.12,bx,t),ly=THREE.MathUtils.lerp(p.y+2.8,by,t),lz=THREE.MathUtils.lerp(p.z,bz,t);
   kit.add(leafGeometry(.72+(leaf%3)*.11,.22,.18),m.leaf,lx,ly,lz,1,1,1,yaw+(leaf%2?-.85:.85),.76+(leaf%3)*.12,.08*Math.sin(leaf));
  }
 }
 for(let shrub=1;shrub<3;shrub++){const q=roots[shrub];for(let leaf=0;leaf<6;leaf++)kit.add(leafGeometry(.65+(leaf%2)*.12,.20,.16),m.leaf,q.x,q.y+.08,q.z,1,1,1,leaf*2.39996,.38+(leaf%3)*.14);}
}
function sailBoat(kit,m,parent,x,z,{scale=1,main=false,phase=0}={}){
 const boat=new THREE.Group();boat.name=main?'regattaFanSail':'regattaRacingBoat';boat.position.set(x,SEA_Y+.10,z);boat.rotation.y=main?-.48:.4+phase;boat.scale.setScalar(scale);parent.add(boat);
 const b=createKit(boat),span=main?4.4:2.8,len=main?13:8.5;
 for(const s of[-1,1]){b.add(hullGeometry(len,main?1.2:.9),m.hull,s*span/2,0,0);b.box(m.wood,s*span/2,.20,-.35,main?.8:.65,.14,len*.73);}
 b.box(m.sail,0,.24,-.2,span,.16,len*.58);b.box(m.metal,0,.44,1,span+.4,.12,.17);
 const height=main?16:10;
 b.beam(m.metal,[0,.4,0],[0,height+1.15,0],.065,8);
 b.add(sailGeometry({height,foot:main?7:4.2,camber:main?.8:.45}),m.sail,0,0,0);
 b.add(sailGeometry({height:height*.78,foot:main?4.8:2.7,camber:.42,side:-1}),m.sail,0,.2,-.12);
 b.beam(m.metal,[0,1.15,0],[main?7:4.2,1.15,0],.045);
 // Real bowed seam lines follow the sail's camber. A small amount of mesh
 // detail replaces a white triangle; stays opaque and single-sided doubled.
 for(let j=1;j<6;j++){
  const t=j/6,w=(main?7:4.2)*(1-t),y=1.15+t*height;
  b.beam(m.seam,[0,y,0],[w*.50,y,.6*Math.sin(t*Math.PI)],.012,5);
  b.beam(m.seam,[w*.50,y,.6*Math.sin(t*Math.PI)],[w,y,0],.012,5);
 }
 for(const s of[-1,1])b.beam(m.metal,[s*span/2,.35,-len*.34],[0,height*.85,0],.018,5);
 b.cylinder(m.warm,-span*.36,.55,-len*.22,.075,.12,8);
 return{group:boat,steps:b.finish(),baseX:x,baseZ:z,baseYaw:boat.rotation.y,phase,scale,main,transit:false};
}
function addStartDeck(kit,m,route){
 // Only the original first show has the physical launch dock at x=-7. Main's
 // dive-clearance test uses this unchanged 9 x 7 m footprint.
 if(route.startIndex===0){dock(kit,m,-7,0,9,7,-3.5);kit.add(new THREE.BoxGeometry(3.1,.22,17.8),m.wood,-7,-5.68,11.8,1,1,1,0,Math.atan2(4.45,17.3));}
 else dock(kit,m,route.startX-7,-10.5,6,5,SEA_Y+.55);
}
function inspectGeometry(group){let meshes=0,triangles=0,vertices=0;const materials=new Set(),geometries=new Set();group.traverse(o=>{if(o.isMesh){meshes++;materials.add(o.material);if(!geometries.has(o.geometry)){geometries.add(o.geometry);vertices+=o.geometry.attributes.position.count;triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;}}});return{meshes,triangles,vertices,materials:materials.size,geometries:geometries.size};}
function* marinaSteps(kit,m,group,route,anchors,animation){
 const start=route.startX,end=route.endX,rnd=randomSeed(311),shoreZ=-21,bayStart=end-78,bayEnd=end+28;
 // The quay is a narrow inhabited edge, not the former huge green plane.
 for(let x=start-150;x<end+75;x+=38){
  // Split boundary tiles exactly at the inlet. The remaining patio wing
  // must keep real ground below it; an entire 38m tile cannot simply move.
  const lo=x-19,hi=x+19,spans=[[lo,Math.min(hi,bayStart),false],[Math.max(lo,bayStart),Math.min(hi,bayEnd),true],[Math.max(lo,bayEnd),hi,false]];
  for(const [left,right,inlet]of spans){
   if(right<=left)continue;const center=(left+right)/2,width=right-left,edge=inlet?-53:shoreZ;
   kit.box(m.stone,center,-8.0,inlet?-70:-37,width,.65,34);
   kit.box(m.stone,center,-8.25,edge,width,1.35,.8);
   kit.box(m.wood,center,-7.55,edge-1.2,width,.18,2.2);
  }
  for(let k=0;k<4;k++){const px=x-15+k*9,edge=px>bayStart&&px<bayEnd?-53:shoreZ;kit.cylinder(m.metal,px,-7.30,edge-1.7,.13,.8,8);kit.cylinder(m.warm,px,-6.87,edge-1.7,.15,.10,8);}
  yield 'marina-waterfront';
 }
 for(const [x,side]of[[bayStart,-1],[bayEnd,1]]){kit.box(m.stone,x,-8.25,-37,.8,1.35,32);kit.box(m.wood,x+side*1.1,-7.55,-37,2.2,.18,32);}
 for(let i=0,x=start-140;x<end+65;i++,x+=22){
  // Breathing spaces are authored around the patio and lighthouse, rather
  // than coloured copies of one identical hotel on an endless road.
  const middle=viewX(start+(end-start)*.49,-34);
  if(Math.abs(x-middle)<24||x>bayStart-4&&x<bayEnd+4)continue;
  const z=-38-rnd()*6,width=14+rnd()*5,variation=rnd(),depth=10+rnd()*3;
  const height=[8.2,14.2,10.5,7.3,18.5,11.3][i%6]+variation*1.4;
  // Narrow taller houses and low broad neighbours make a Riviera skyline,
  // rather than repeating one horizon-height block along the entire quay.
  yield* hotel(kit,m,x,z,{width:width*(i%6===4?.73:i%6===3?1.08:1),height,depth,color:i%5===0?m.sage:i%5===2||i%5===4?m.terracotta:m.cream,reflections:animation.reflections});
  yield 'marina-loggias';
 }
 // Three authored monuments occupy the actual back-looking camera corridor.
 const a={id:'tide-pavilion',x:viewX(start,-30),y:1.1,z:-30,progress:.12};anchors.push(a);
 // Prototype7A: preserve the pavilion footprint, but cut a real2.6m
 // front gallery out of the formerly solid envelope. No glass-on-solid front.
 const pavilionBase=SEA_Y+.6,pavilionTop=SEA_Y+6.4;
 roundBlock(kit,m.sage,a.x,pavilionBase,a.z-1.3,15,5.8,6.4,2.0);
 kit.box(m.stone,a.x,pavilionBase+.12,a.z,15,.24,9);
 for(const dx of[-6.65,-2.20,2.20,6.65])kit.box(m.cream,a.x+dx,pavilionBase+2.65,a.z+4.0,.70,5.30,1.0);
 kit.box(m.cream,a.x,pavilionTop-.28,a.z+3.2,15,.56,3.4);
 kit.box(m.soffit,a.x,pavilionTop-.62,a.z+3.1,13.6,.12,3.1);
 roundBlock(kit,m.sage,a.x,pavilionTop,a.z+3.4,17,.28,4.5,1.8);
 kit.box(m.terracotta,a.x,pavilionTop+.46,a.z+4.35,16,.44,1.05);
 // The terminating glazing is now behind the open bays, not on their front.
 for(let i=0;i<5;i++)kit.box(m.glass,a.x-5+i*2.5,SEA_Y+3.5,a.z+1.96,1.55,3.2,.10);
 for(let i=0;i<4;i++)roundBlock(kit,m.stone,a.x,SEA_Y+.50-i*.18,a.z+7+i*.65,11+i*.8,.18,.7,.2);
 // An inhabited stepped lookout is part of the pavilion footprint, behind
 // its open gallery. Reused material batches, twelve simple authored solids.
 const tx=a.x+5.5,tz=a.z-5,tbase=pavilionBase;
 kit.box(m.terracotta,tx,tbase+5,tz,4.4,10,5);
 kit.box(m.cream,tx,tbase+12.3,tz,3.8,4.6,4.4);
 kit.box(m.sage,tx,tbase+15.95,tz,3.0,2.7,3.6);
 kit.box(m.cream,tx,tbase+17.42,tz,3.7,.24,4.3);
 kit.box(m.stone,tx,tbase+10.05,tz+.35,5,.30,5.8);
 for(const dx of[-1.1,1.1])kit.box(m.glass,tx+dx,tbase+5.3,tz+2.52,.65,7.7,.08);
 for(const dx of[-1.35,0,1.35])kit.box(m.cream,tx+dx,tbase+5.1,tz+2.62,.15,9.8,.22);
 for(const dx of[-.8,.8])kit.box(m.glass,tx+dx,tbase+12.3,tz+2.22,.65,3.1,.08);
 animation.reflections.push({x:a.x,z:a.z+4,width:15,height:6.5,colour:m.sage.color.clone(),kind:'pavilion',landmark:true},{x:tx,z:tz+2.5,width:4.4,height:17.54,colour:m.terracotta.color.clone(),kind:'lookout',landmark:true});
 yield 'marina-pavilion';
 const b={id:'courtyard-hotel',x:viewX(start+(end-start)*.50,-34),y:5,z:-34,progress:.50};anchors.push(b);
 yield* hotel(kit,m,b.x-12,b.z-5,{width:12,height:15,depth:18,reflections:animation.reflections});yield* hotel(kit,m,b.x+12,b.z-8,{width:12,height:12,depth:15,color:m.sage,reflections:animation.reflections});
 kit.box(m.stone,b.x,SEA_Y+.7,b.z,12,.3,15);
 for(let i=0;i<5;i++){const px=b.x-5+i*2.5;kit.cylinder(m.cream,px,SEA_Y+2.4,b.z+4,.20,3.5,10);kit.box(m.wood,px,SEA_Y+4.35,b.z, .16,.18,10);}
 kit.box(m.cream,b.x,SEA_Y+4.25,b.z+4,14,.35,.65);
 for(const x of[b.x-4,b.x+4])plant(kit,m,x,SEA_Y+.9,b.z-1,{scale:1.1,seed:Math.floor(x+300),tree:true});
 yield 'marina-patio';
 const c={id:'lighthouse-jetty',x:viewX(end-6,-29)-15,y:7,z:-29,progress:.92};anchors.push(c);
 kit.box(m.stone,c.x,SEA_Y+.48,-35,4,.42,34);kit.box(m.stone,c.x-7,SEA_Y+.48,-51.6,17,.42,3);
 kit.cylinder(m.cream,c.x,SEA_Y+5.1,c.z,1.55,9.6,20,1.05);kit.cylinder(m.terracotta,c.x,SEA_Y+7.25,c.z,1.25,.75,20,1.18);
 kit.cylinder(m.stone,c.x,SEA_Y+10.05,c.z,2,.28,20);kit.cylinder(m.glass,c.x,SEA_Y+10.85,c.z,1.0,1.3,16);
 kit.add(new THREE.ConeGeometry(1.9,.9,20),m.metal,c.x,SEA_Y+12,c.z);
 kit.cylinder(m.warm,c.x,SEA_Y+10.8,c.z,.38,.5,12);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;kit.beam(m.metal,[c.x+Math.cos(a)*1.6,SEA_Y+10.1,c.z+Math.sin(a)*1.6],[c.x+Math.cos(a)*1.6,SEA_Y+10.8,c.z+Math.sin(a)*1.6],.025);}
 yield 'marina-lighthouse';
 // A restrained palm grove, only in this city. Rooted behind quay, never
 // planted on the flight lane or repeated in the gorge/volcanic archipelago.
 const palmMat=createPalmLeafMaterial();kit.materials.add(palmMat);if(palmMat.map)kit.textures.add(palmMat.map);animation.palm=palmMat.userData.palmTime;
 for(let i=0;i<17;i++){
  const x=start-100+i*(end-start+150)/17,z=-28-(i%3)*6,top=SEA_Y+8+(i%4)*.75;
  if(Math.abs(x-b.x)<12||x>bayStart&&x<bayEnd)continue;
  kit.beam(m.wood,[x,SEA_Y+.5,z],[x+.35,top,z-.22],.16,8);
  const g=createPalmFronds(new THREE.Vector3(x+.35,top,z-.22),randomSeed(i+19));
  const mesh=new THREE.Mesh(g,palmMat);mesh.name='marinaPalmCrown';mesh.receiveShadow=true;group.add(mesh);
  if(i%4===0)plant(kit,m,x-2,SEA_Y+.6,z+1,{scale:.8,seed:i+1});
  yield 'marina-palms';
 }
 for(let i=0;i<5;i++){
  const x=start-34+i*(end-start+45)/5,inlet=x>bayStart&&x<bayEnd,z=inlet?-30-i%2*2:-13-i%2*3;
  dock(kit,m,x,inlet?-43:-18,1.6,inlet?20:8);const boat=sailBoat(kit,m,group,x+4,z,{scale:.55,phase:i*.7});
  yield*boat.steps;boat.transit=i===1||i===3;animation.boats.push(boat);yield 'marina-day-sailers';
 }
 // Discrete coastal relief behind real blocks, with no residual green field.
 for(let i=0;i<4;i++)kit.add(islandGeometry({rx:58,rz:29,height:11+i*2,seed:111+i,kind:'coastal'}),m.rock,start-190+i*85,SEA_Y,-125-i%2*20);
 yield 'marina-coastal-depth';
}
function* airshowSteps(kit,m,group,route,anchors,animation){
 const {startX:start,endX:end}=route,rnd=randomSeed(701);
 const a={id:'stone-portal',x:viewX(start+20,-38)-15,y:14,z:-38,progress:.12};
 const b={id:'hanging-cascade',x:viewX(start+(end-start)*.50,-43),y:11,z:-43,progress:.50};
 const c={id:'eagles-belvedere',x:viewX(end-12,-40)-15,y:14,z:-40,progress:.92};anchors.push(a,b,c);
 // Karst consists of tall asymmetrical towers, a bare wet foot and vegetated
 // ledges. The side walls enter the image; no road, hotel or city is built.
 for(let i=0,x=start-135;x<end+45;x+=17,i++){
  if(Math.abs(x-a.x)<23||Math.abs(x-b.x)<12||Math.abs(x-c.x)<13)continue;
  const z=-43-rnd()*13,height=22+rnd()*21,rx=9+rnd()*4;
  kit.add(rockGeometry({rx,rz:12+rnd()*5,height,seed:710+i}),m.rock,x,SEA_Y-1,z,1,1,1,rnd()*.3);
  for(let j=0;j<2;j++)kit.add(rockGeometry({rx:rx*.25,rz:5,height:height*(.48+j*.19),seed:1400+i*2+j,segments:14,rings:9}),m.rock,x-rx*.5+j*rx*.75,SEA_Y-1,z+10,1,1,1,j*.3);
  // Plants live on the ledges, not a green layer over every rock face.
  for(let j=0;j<4;j++)plant(kit,m,x+(j-2)*rx*.34,SEA_Y+height*(j===2?.88:.38+j*.07),z+(j===2?0:8),{scale:1.55,seed:i*7+j,tree:j===2});
  yield 'airshow-karst-wall';
 }
 // A far wall and interlocking needles create depth through the open portal.
 for(let i=0;i<8;i++){
  kit.add(rockGeometry({rx:16+i%3*5,rz:17,height:34+i%4*8,seed:910+i,segments:20,rings:9}),m.rock,start-180+i*49,SEA_Y-2,-105-i%3*12);
  yield 'airshow-far-gorge';
 }
 // Stone portal is made from two genuinely distinct pillars and an eroded
 // bridge. The hole is empty geometry, not a dark circle painted on a wall.
 for(const s of[-1,1])kit.add(rockGeometry({rx:8,rz:9,height:s<0?31:27,seed:812+s}),m.rock,a.x+s*16,SEA_Y-1,a.z);
 const bridge=new THREE.CatmullRomCurve3([new THREE.Vector3(-17,24,0),new THREE.Vector3(-8,29,-.8),new THREE.Vector3(4,29.5,.4),new THREE.Vector3(16,24,0)]);
 const bridgeRock=new THREE.TubeGeometry(bridge,28,4.6,12,false),bu=bridgeRock.attributes.uv,bp=bridgeRock.attributes.position,bn=bridgeRock.attributes.normal,centre=new THREE.Vector3();let lastU=-1;
 for(let i=0;i<bp.count;i++){
  const u=bu.getX(i),v=bu.getY(i),noise=.24*Math.sin(u*17+v*11)+.12*Math.cos(v*19-u*9);
  if(u!==lastU){bridge.getPointAt(u,centre);lastU=u;}
  const vertical=bp.getY(i)-centre.y;
  bp.setXYZ(i,bp.getX(i)+bn.getX(i)*noise,centre.y+vertical*(vertical<0?.76:1.04)+bn.getY(i)*noise,bp.getZ(i)+bn.getZ(i)*noise);bu.setXY(i,u*12,v*6);
 }
 bridgeRock.computeVertexNormals();kit.add(bridgeRock,m.rock,a.x,SEA_Y,a.z);
 // Prototype7B: a ledge interlocks with the left pillar rather than
 // scattering four unsupported giant leaf fans along the bridge centreline.
 const portalLedge=cappedKarstLedge();
 const ledgeX=a.x-12,ledgeY=SEA_Y+17,ledgeZ=a.z+11;
 groundedKarstGrove(kit,m,portalLedge,ledgeX,ledgeY,ledgeZ);
 kit.add(portalLedge,m.rock,ledgeX,ledgeY,ledgeZ);
 yield 'airshow-portal';
 // Cascade occupies a side fracture. Thin opaque curved ribbons and a single
 // pool replace a large transparent screen. It stays below the hands' view.
 kit.add(rockGeometry({rx:10,rz:10,height:30,seed:899}),m.rock,b.x,SEA_Y-1,b.z-3);
 const waterShape=new THREE.PlaneGeometry(2.4,25,4,22);const wp=waterShape.attributes.position;
 for(let i=0;i<wp.count;i++){const yy=wp.getY(i);wp.setZ(i,.16*Math.sin(yy*.32)+.07*Math.sin(wp.getX(i)*3+yy));}
 waterShape.computeVertexNormals();const waterfall=new THREE.Mesh(waterShape,m.foam);waterfall.position.set(b.x+2,SEA_Y+13,b.z+7.4);waterfall.name='airshowHangingCascade';group.add(waterfall);animation.cascade=waterfall;
 for(let i=0;i<12;i++){const angle=i*2.39996,r=.6+(i%4)*.55,patch=new THREE.CircleGeometry(.24+(i%3)*.10,7);patch.rotateX(-Math.PI/2);kit.add(patch,m.poolFoam,b.x+2+Math.cos(angle)*r,SEA_Y+.12,b.z+7.8+Math.sin(angle)*r*.7,1.6,1,.7);}
 for(let i=0;i<8;i++){plant(kit,m,b.x-9+rnd()*17,SEA_Y+2+rnd()*6,b.z+8,{scale:1.25,seed:90+i});}
 // An actual anchorage platform and its braces, outside the clear lane.
 dock(kit,m,b.x-8,b.z+12,6,4,SEA_Y+4.2);
 kit.beam(m.metal,[b.x-10,SEA_Y+4.1,b.z+11],[b.x-13,SEA_Y+1,b.z+8],.10);
 const flowData=new Uint8Array(128*512*4);
 for(let y=0;y<512;y++)for(let x=0;x<128;x++){
  const k=(y*128+x)*4,u=x/127-.5,edgeWidth=.39+.030*Math.sin(y*.021)+.018*Math.cos(y*.047),edge=THREE.MathUtils.clamp((edgeWidth-Math.abs(u))/.075,0,1);
  const strand=.5+.5*Math.sin(x*.48+Math.sin(y*.025)*.65),fine=.5+.5*Math.sin(x*1.31+y*.018),pulse=.78+.22*Math.sin(y*.061+x*.09);
  flowData[k]=160+strand*65;flowData[k+1]=190+strand*45;flowData[k+2]=190+strand*45;flowData[k+3]=Math.max(0,Math.min(255,edge*(.08+.70*strand*strand+.22*fine)*pulse*255));
 }
 const flowMap=new THREE.DataTexture(flowData,128,512,THREE.RGBAFormat);flowMap.colorSpace=THREE.SRGBColorSpace;flowMap.wrapS=flowMap.wrapT=THREE.RepeatWrapping;flowMap.generateMipmaps=true;flowMap.minFilter=THREE.LinearMipmapLinearFilter;flowMap.needsUpdate=true;kit.textures.add(flowMap);m.foam.map=flowMap;m.foam.alphaTest=.40;m.foam.alphaToCoverage=true;animation.cascadeMap=flowMap;
 yield 'airshow-cascade';
 kit.add(rockGeometry({rx:7.5,rz:9,height:24,seed:890}),m.rock,c.x,SEA_Y-1,c.z);
 kit.add(rockGeometry({rx:11,rz:10,height:16,seed:891}),m.rock,c.x+20,SEA_Y-1,c.z+2);
 plant(kit,m,c.x+1.5,SEA_Y+21,c.z,{scale:.95,seed:51,tree:true});
 dock(kit,m,c.x+20,-28,8,4,SEA_Y+13.3);
 for(const z of[-29,-27])kit.beam(m.metal,[c.x+16,SEA_Y+13.5,z],[c.x+24,SEA_Y+13.5,z],.045);
 yield 'airshow-belvedere';
 // Broken near ledges give the ground a real waterline without making a
 // continuous promenade. Positive Z ledges stay beyond the fall lane.
 for(let i=0;i<7;i++){
  const x=start-45+i*43,z=i%2?21:-20;
  kit.add(islandGeometry({rx:10,rz:7,height:3.8,seed:92+i,kind:'coastal',segments:26}),m.rock,x,SEA_Y-.6,z);
  for(let j=0;j<2;j++)plant(kit,m,x-3+j*6,SEA_Y+1.5,z,{scale:1.0,seed:190+i*3+j});
  yield 'airshow-wet-ledges';
 }
 for(let i=0;i<5;i++){
  const heroX=start+(end-start)*(.15+i*.15),z=-25-(i%2)*5,x=viewX(heroX,z)+(i%2?15:-12);
  kit.add(islandGeometry({rx:7,rz:5,height:3.6,seed:1800+i,kind:'coastal',segments:20,rings:5}),m.rock,x,SEA_Y,z);
  jungleCanopy(kit,m,x,SEA_Y+2.5,z,200+i);
  for(let j=0;j<2;j++)plant(kit,m,x-2+j*4,SEA_Y+2.8,z+1,{scale:1.3,seed:620+i*2+j});
  yield 'airshow-midground-canopies';
 }
}
function* regattaSteps(kit,m,group,route,anchors,animation){
 const {startX:start,endX:end}=route,rnd=randomSeed(159);
 const a={id:'sunken-organ-pipes',x:viewX(start+22,-29)-20,y:1,z:-29,progress:.12};
 const b={id:'fan-sail-trimaran',x:viewX(start+(end-start)*.51,-29)-12,y:8,z:-29,progress:.51};
 const c={id:'caldera-crown',x:viewX(end-8,-95),y:8,z:-95,progress:.94};anchors.push(a,b,c);
 // Disconnected basalt islands, with generous navigable passes. Absolutely
 // no continuous urban strip, road, palm avenue or light limestone arch.
 for(let i=0;i<9;i++){
  const x=start-110+i*45,z=i%3===0?-29:-48-(i%2)*18;
  if(Math.abs(x-b.x)<24)continue;
  kit.add(islandGeometry({rx:14+rnd()*10,rz:9+rnd()*5,height:4+rnd()*5,seed:190+i}),m.rock,x,SEA_Y,z);
  for(let j=0;j<6;j++){const h=3+rnd()*5;kit.add(basaltColumnGeometry({radius:1.0+rnd(),height:h,seed:i*13+j}),m.rock,x-8+j*3.1,SEA_Y-.75,z-2+rnd()*5,1,1,1,j*.23);}
  if(i%3===0){dock(kit,m,x+9,z+7,5,3);kit.cylinder(m.warm,x+10,SEA_Y+1.0,z+7,.11,.2,8);}
  yield 'regatta-island';
 }
 for(let i=0;i<23;i++){
  const angle=i*2.39996,r=Math.sqrt((i+.5)/23)*12,height=2.8+Math.sin(i*1.71)**2*8;
  kit.add(basaltColumnGeometry({radius:.85+(i%4)*.12,height,seed:200+i}),m.rock,a.x+Math.cos(angle)*r,SEA_Y-1,a.z+Math.sin(angle)*r*.52,1,1,1,angle*.13);
 }
 kit.add(islandGeometry({rx:17,rz:10,height:2,seed:161}),m.rock,a.x,SEA_Y-.6,a.z);
 yield 'regatta-organ-pipes';
 const main=sailBoat(kit,m,group,b.x,b.z,{scale:1,main:true,phase:.3});yield*main.steps;animation.boats.push(main);
 // Third hull and real crossbeams distinguish the fan-sail racer from the
 // small double-hull boats; the silhouette survives monochrome and phone size.
 const trim=new THREE.Mesh(hullGeometry(14,1.4),m.hull);trim.position.set(0,-.1,1);main.group.add(trim);
 yield 'regatta-fan-sail';
 // A crescent rim with separate buttresses, not a repeated cone mountain.
 for(let i=0;i<11;i++){
  const angle=.7+(Math.PI*2-Math.PI*1.33)*.5+i/10*Math.PI*1.33,rx=65,rz=30,x=c.x+Math.cos(angle)*rx,z=c.z+Math.sin(angle)*rz,height=8+Math.sin(i/10*Math.PI)*19;
  kit.add(rockGeometry({rx:13+(i%3)*3,rz:12,height,seed:600+i,kind:'basalt',segments:18,rings:7}),m.rock,x,SEA_Y-2,z,1,1,1,angle*.13);
  yield 'regatta-caldera-rim';
 }
 for(let i=0;i<7;i++){
  const finale=i>=4,x=finale?viewX(end-5,-45)+(i-5)*9:start-30+i*(end-start+38)/7,z=finale?(i===4?-58:-45-(i%2)*3):-20-(i%3)*6;
  if(Math.abs(x-b.x)<23)continue;
  const boat=sailBoat(kit,m,group,x,z,{scale:.40+(i%3)*.08,phase:i*.81});yield*boat.steps;boat.transit=i===1||i===4;animation.boats.push(boat);
  yield 'regatta-flotilla';
 }
 const fx=viewX(end-5,-26);dock(kit,m,fx,-26,12,4);
 for(let i=0;i<5;i++){kit.cylinder(m.metal,fx-5+i*2.5,SEA_Y+1.15,-24.5,.08,1.4,6);kit.cylinder(m.warm,fx-5+i*2.5,SEA_Y+1.9,-24.5,.12,.12,8);}
 yield 'regatta-finish-pontoon';
}
function makeBirds(group,kit,id,route){
 const birdGeo=new THREE.BufferGeometry();
 // A swept seabird outline with a small rounded body; one finite instanced
 // flock behind the athlete, never an emitter across the receiving hands.
 birdGeo.setAttribute('position',new THREE.Float32BufferAttribute([0,.04,.26,-.11,0,-.18,.11,0,-.18,-.07,0,.08,-.8,.09,-.12,-.45,0,-.26,.07,0,.08,.45,0,-.26,.8,.09,-.12],3));birdGeo.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({color:id==='airshow'?'#51635b':'#c4c9bf',roughness:.95,side:THREE.DoubleSide});
 const birds=new THREE.InstancedMesh(birdGeo,mat,6);birds.name=`${id}Birds`;birds.frustumCulled=false;group.add(birds);kit.materials.add(mat);
 const d=new THREE.Object3D(),positions=Array.from({length:6},()=>new THREE.Vector3());
 return{mesh:birds,vectors:positions,update(t,focusX){for(let i=0;i<6;i++){const angle=t*.055+i*.25,span=route.endX-route.startX+160,x=route.startX-65+((t*1.6+i*span/6)%span),y=id==='airshow'?18+Math.sin(angle)*4:7+i*.55,z=-35-i*3;positions[i].set(x,y,z);d.position.copy(positions[i]);d.rotation.set(.04*Math.sin(t+i),-Math.PI/2,.10*Math.sin(t*.4+i));d.scale.setScalar(id==='airshow'?1.3:1);d.updateMatrix();birds.setMatrixAt(i,d.matrix);}birds.instanceMatrix.needsUpdate=true;},positions:()=>positions.map(v=>({x:v.x,y:v.y,z:v.z}))};
}

export function* createBiomeSteps(requestId,{segs=[],programme=null,onAllocate=()=>{}}={}){
 const id=normalizeEnvironmentId(requestId),route=environmentRoute(id),palette=P[id],group=new THREE.Group();group.name=`environment-${id}`;group.userData.environmentId=id;
 const kit=createKit(group),anchors=[],animation={boats:[],palm:null,cascade:null,reflections:[]};
 let lifeController=null,festival=null;
 let disposed=false,focusX=route.startX,time=0,wind=0,progress=0,variant=programme?.variant||0;
 const dispose=()=>{if(disposed)return;disposed=true;lifeController?.dispose();festival?.dispose();kit.dispose();};onAllocate({group,dispose});
 const surfaces=makeMaterials(id,kit),m=surfaces.m;
 yield `${id}-materials`;
 const water=createBiomeOcean(route.startX-180,route.endX+100,{id,deep:palette.deep,shallow:palette.shallow,waveScale:palette.waves});group.add(water.ocean);kit.materials.add(water.material);
 yield `${id}-ocean`;
 addStartDeck(kit,m,route);yield `${id}-start-platform`;
 if(id==='marina')yield*marinaSteps(kit,m,group,route,anchors,animation);
 else if(id==='airshow')yield*airshowSteps(kit,m,group,route,anchors,animation);
 else yield*regattaSteps(kit,m,group,route,anchors,animation);
 if(id==='marina'){
  const landmarks=animation.reflections.filter(r=>r.landmark),houses=animation.reflections.filter(r=>!r.landmark&&r.x>=route.startX-65&&r.x<=route.endX-25).sort((a,b)=>a.x-b.x),selected=[...landmarks];
  for(let i=0;i<2&&houses.length;i++)selected.push(houses[i===0?0:houses.length-1]);
  water.setFacadeReflections(selected);
 }
 yield*kit.finish();
 festival=createFestivalLandmarks({environmentId:id,route,parent:group});
 yield `${id}-festival-landmarks`;
 const flock=makeBirds(group,kit,id,route);
 lifeController=createEnvironmentLife({environmentId:id,group,boats:animation.boats,birds:flock,route,seaY:SEA_Y});
 water.material.uniforms.uBoatTrails.value=lifeController.boatTrails;
 const geometry=inspectGeometry(group);
 const life={releases:0,catches:0,water:0,lastEvent:null,celebrating:false};
 const ready=surfaces.ready.then(ok=>!disposed&&ok);
 const applyStage=stage=>{
  const p=stage.palette,sky=stage.coastalSky,u=water.material.uniforms;
  if(p?.sunDirection?.isVector3)u.uSunDirection.value.copy(p.sunDirection);
  if(p?.sunColor?.isColor)u.uSunColor.value.copy(p.sunColor);
  if(p?.horizon?.isColor)u.uHorizon.value.copy(p.horizon);
  if(p?.zenith?.isColor)u.uZenith.value.copy(p.zenith);
  for(const [target,source]of[['uDeep',p?.deep||p?.deepWater||p?.waterDeep],['uShallow',p?.shallow||p?.shallowWater||p?.waterShallow]])if(source?.isColor)u[target].value.copy(source);
  u.uSkyMap.value=sky?.texture||null;u.uHasSkyMap.value=sky?.texture?1:0;
  u.uSkyRGBMRange.value=sky?.rgbmRange||0;
  if(sky?.radianceResponse)u.uSkyRadianceResponse.value.copy(sky.radianceResponse);
  else u.uSkyRadianceResponse.value.set(1,1,1,1);
  if(sky?.texelSize)u.uSkyTexel.value.copy(sky.texelSize);
  if(sky?.panoramaMapping){const s=sky.panoramaMapping;u.uSkyMapping.value.set(s.rotation,s.horizon,s.strength*.28);}
 };
 function update(t,context={},events=[]){
  if(disposed)return;time=t;focusX=context.hero?.x??focusX;wind=Number.isFinite(context.wind)?context.wind:0;
  water.material.uniforms.uTime.value=t;water.material.uniforms.uEvening.value=0;
  if(animation.palm)animation.palm.value=t;
  // Cascade strips subtly shimmer through an opaque material. Geometry never
  // enters the flight lane or changes the actual water collision plane.
  if(animation.cascade)animation.cascade.scale.x=1+Math.sin(t*1.4)*.015;
  if(animation.cascadeMap)animation.cascadeMap.offset.y=t*.38;
  lifeController.update(t,context,events);
  festival.update(t,context);
  for(const event of events){if(event.type==='release')life.releases++;if(event.type==='catch')life.catches++;if(event.type==='water')life.water++;life.lastEvent={type:event.type,at:event.time,active:event.active};}
  life.celebrating=programme?.status==='completed'&&context.mode!=='menu';
 }
 const setProgramme=snapshot=>{programme=snapshot?{...snapshot}:null;variant=snapshot?.variant||0;progress=typeof snapshot?.progress==='number'?snapshot.progress:(snapshot?.progress?.current||0)/(snapshot?.progress?.total||1);};
 setProgramme(programme);
 const inspect=()=>({id,environmentId:id,disposed,time,progress,wind,variant,route:{...route},surfaceY:SEA_Y,groupName:group.name,
  geometry:{...geometry},landmarks:anchors.map(a=>({...a})),assets:{expected:surfaces.assets.length,loaded:surfaces.loaded.length,failed:[...surfaces.failed],urls:[...surfaces.assets]},
  topology:id==='marina'?'horizontal-urban-quay':id==='airshow'?'vertical-karst-gorge':'disconnected-basalt-archipelago',life:lifeController.inspect(),festival:festival.inspect(),boats:animation.boats.length,birds:6});
 return{ id,group,water:water.ocean,ready,route,anchors,dispose,update,applyStage,setProgramme,
  setFocus:x=>{focusX=x;progress=THREE.MathUtils.clamp((x-route.startX)/(route.endX-route.startX),0,1);},
  progress:()=>progress,inspect,activity:()=>lifeController.inspect(),batches:{biome:id,...geometry},birds:flock.positions,
 };
}
