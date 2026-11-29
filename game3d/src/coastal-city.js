import {finishConstruction} from './construction-steps.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {coastalSurface,physicalSurfaceUV,interiorGlass} from './cinematic-materials.js';
import {createPalmLeafMaterial,createPalmFronds} from './coastal-palms.js';
import {createCoastalFacades} from './coastal-facades.js';

// An original, hand-built coastal city. Every architectural detail is batched
// by material; hundreds of balconies/windows do not become
// hundreds of submissions. Nothing crosses the acrobat's z=0 flight lane.
export function createCoastalCity(scene,segs){return finishConstruction(createCoastalCitySteps(scene,segs));}
export function* createCoastalCitySteps(scene, segs) {
  const group = new THREE.Group(); group.name = 'CoastalCity';group.position.z=-6; scene.add(group);
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitCylinder = new THREE.CylinderGeometry(1, 1, 1, 12);
  const disk = new THREE.CylinderGeometry(1, 1, 1, 20);
  const _matrix = new THREE.Matrix4(), _position = new THREE.Vector3();
  const _quaternion = new THREE.Quaternion(), _scale = new THREE.Vector3();
  let randomSeed = 39017;
  const random = () => { randomSeed = (randomSeed * 1664525 + 1013904223) >>> 0; return randomSeed / 4294967296; };
  const material = (color, options = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.76, ...options });
  const M = {
    ivory: material('#f3debf'), blush: material('#cd8291'), mint: material('#8abfb0'), peach: material('#da9e7b'),
    white: material('#ddd9cc'), dark: material('#25383d'), glass: interiorGlass(new THREE.MeshPhysicalMaterial({ color: '#66868a', metalness: .08, roughness: .18, clearcoat: .65, clearcoatRoughness: .14, envMapIntensity: 1.05 })),
    facade: interiorGlass(new THREE.MeshPhysicalMaterial({color:'#55777b',metalness:.08,roughness:.19,clearcoat:.65,envMapIntensity:1.05}),{worldCells:true}),
    gold: material('#bdaa78', { metalness: .5, roughness: .4 }),
    window: interiorGlass(material('#bdad8b', { emissive: '#ffbd73', emissiveIntensity: .10, roughness: .34 }),{warm:true}),
    neonPink: material('#ffa0bd', { emissive: '#f35598', emissiveIntensity: 1.25 }),
    neonCyan: material('#8de2dc', { emissive: '#4cbcaf', emissiveIntensity: .85 }),
    trunk: material('#8b7458'), trunkLight: material('#af8c65'), leaf: material('#315d48', { side: THREE.DoubleSide }),frond:createPalmLeafMaterial(),
    leafLight: material('#5c8250', { side: THREE.DoubleSide }), asphalt: material('#323d49'), curb: material('#cebd9e'),
    roadMark: material('#e7cda0'), tire: material('#18262c'), metal: material('#b4bfc0', { metalness: .7, roughness: .3 }),
    carGlass: material('#1c4351', { metalness: .5, roughness: .17 }), headlight: material('#fff1be', { emissive: '#ffdda4', emissiveIntensity: 1.1 }),
  };
  for (const mat of [M.ivory, M.blush, M.mint, M.peach, M.white]) {
    Object.assign(mat,coastalSurface('stucco'));mat.userData.coastMetres=3.2;
  }
  Object.assign(M.curb,coastalSurface('stone'));M.curb.userData.coastMetres=2.5;
  // Soft contact shadows are baked into geometry rather than paying for a
  // second shadow-map render of the entire coast. They ground the buildings
  // and cars even beyond the moving gameplay light's short shadow range.
  let contactMap = null;
  if (typeof document !== 'undefined') {
    const c=document.createElement('canvas');c.width=c.height=128;
    const ctx=c.getContext('2d');const g=ctx.createRadialGradient(64,64,12,64,64,64);
    g.addColorStop(0,'rgba(17,29,36,.48)');g.addColorStop(.5,'rgba(17,29,36,.26)');g.addColorStop(1,'rgba(17,29,36,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128);contactMap=new THREE.CanvasTexture(c);
  }
  M.contact = new THREE.MeshBasicMaterial({color:0xffffff,map:contactMap,transparent:true,opacity:.65,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const shadowPlane=new THREE.PlaneGeometry(1,1);
  const paints = ['#48727a','#c07770','#7499a7','#a59c80','#6b7189'].map(c => new THREE.MeshPhysicalMaterial({color:c,metalness:.5,roughness:.23,clearcoat:1}));
  const districts = segs.map((seg, i) => {
    const g = new THREE.Group(); g.name = `coastal-district-${i}`; group.add(g);
    return { group: g, batches: new Map(), min: seg.x0 - 18, max: seg.x1 + 18 };
  });
  function piece(district, geometry, mat, x, y, z, sx = 1, sy = 1, sz = 1, rotation = null) {
    _position.set(x, y, z); _scale.set(sx, sy, sz);
    _quaternion.setFromEuler(rotation || new THREE.Euler());
    _matrix.compose(_position, _quaternion, _scale);
    const transformed = geometry.clone().applyMatrix4(_matrix);
    if(mat.userData.coastMetres)physicalSurfaceUV(transformed,mat.userData.coastMetres);
    if (!district.batches.has(mat)) district.batches.set(mat, []);
    district.batches.get(mat).push(transformed);
  }
  const box = (d, mat, x, y, z, w, h, depth, rotation = null) => piece(d, unitBox, mat, x,y,z,w,h,depth,rotation);
  const cylinder = (d,mat,x,y,z,r,h,rz=1) => piece(d,unitCylinder,mat,x,y,z,r,h,r*rz);
  const masonry = (d,mat,x,y,z,width,height,depth) => {
    const geometry = new RoundedBoxGeometry(width,height,depth,2,.10);
    piece(d,geometry,mat,x,y,z); geometry.dispose();
  };
  const BASE = -7.95;
  const shadowVolumes=[],nativeAddresses=[];
  const shadow=(d,x,z,w,depth)=>piece(d,shadowPlane,M.contact,x,BASE+.06,z,w*1.65,depth*1.65,1,new THREE.Euler(-Math.PI/2,0,0));
  function windows(d, x, z, width, height, depth, rows, cols, balconies = false) {
    const spacing = width / cols, floor = height / rows;
    for (let row = 0; row < rows; row++) {
      const y = BASE + 2 + row * floor;
      if (balconies) {
        box(d,M.ivory,x,y-.58,z+depth/2+.42,width+.6,.16,1.5);
        box(d,M.dark,x,y-.1,z+depth/2+1.12,width+.35,.05,.06);
        for(let c=0;c<=cols;c++) box(d,M.ivory,x-width/2+c*spacing,y-.23,z+depth/2+1.12,.045,.7,.045);
      }
      for (let col=0; col<cols; col++) {
        const wx=x-width/2+spacing*(col+.5);
        const wh=Math.min(1.35,floor*.62), ww=spacing*.65;
        box(d,M.dark,wx,y+.36,z+depth/2+.018,ww+.16,wh+.14,.045);
        box(d,random()>.68?M.window:M.glass,wx,y+.36,z+depth/2+.045,ww,wh,.045);
        // A complete reveal, sill and overhang keep the glass optically recessed.
        for(const side of[-1,1])box(d,M.white,wx+side*(ww/2+.045),y+.36,z+depth/2+.12,.075,wh+.20,.22);
        box(d,M.ivory,wx,y+.36-wh/2-.075,z+depth/2+.16,ww+.26,.10,.34);
        box(d,M.ivory,wx,y+.36+wh/2+.075,z+depth/2+.19,ww+.30,.12,.40);
        box(d,M.dark,wx,y+.36,z+depth/2+.084,.035,wh,.035);
      }
    }
  }
  function sideWindows(...args){return finishConstruction(sideWindowsSteps(...args));}
  function* sideWindowsSteps(d,x,z,width,height,depth,rows) {
    const cols=Math.max(2,Math.floor(depth/2.5)), spacing=depth/cols, floor=height/rows;
    for(const side of[-1,1])for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const sx=x+side*(width/2+.025), wz=z-depth/2+spacing*(col+.5), y=BASE+2.36+row*floor;
      const wh=Math.min(1.35,floor*.62), ww=spacing*.58;
      box(d,M.dark,sx,y,wz,.045,wh+.16,ww+.20);
      box(d,(row+col)%5===1?M.window:M.glass,sx+side*.031,y,wz,.035,wh,ww);
      for(const edge of[-1,1])box(d,M.white,sx+side*.10,y,wz+edge*(ww/2+.045),.20,wh+.20,.075);
      box(d,M.ivory,sx+side*.14,y-wh/2-.075,wz,.32,.10,ww+.26);
      box(d,M.ivory,sx+side*.17,y+wh/2+.075,wz,.38,.12,ww+.30);
      box(d,M.dark,sx+side*.055,y,wz,.035,wh,.035);
      yield 'city-windows';
    }
  }
  function artDeco(d,x,z,width,height,color,index){
    const depth=7.5;
    shadow(d,x,z,width,depth);
    shadowVolumes.push({x,y:BASE+height/2,z,w:width,h:height,d:depth});
    masonry(d,color,x,BASE+height/2,z,width,height,depth);
    // Rounded staircase tower, setback roof, three vertical fins and thin
    // horizontal eyebrows are the distinctive Streamline Moderne silhouette.
    cylinder(d,color,x-width*.43,BASE+height*.5,z+depth*.1,1.8,height,1.12);
    box(d,M.ivory,x,BASE+height+.17,z,width+.8,.34,depth+.6);
    box(d,color,x,BASE+height+1.05,z-1,width*.65,1.8,depth*.65);
    box(d,M.ivory,x,BASE+height+2,z-1,width*.69,.22,depth*.69);
    box(d,color,x,BASE+height+2.9,z-1.3,width*.33,1.7,depth*.45);
    for(const side of [-1,1]){
      box(d,M.ivory,x+side*width*.45,BASE+height*.5,z+depth*.5+.13,.35,height,.3);
      box(d,index%2?M.neonCyan:M.neonPink,x+side*width*.45,BASE+height*.5,z+depth*.5+.31,.06,height*.95,.08);
    }
    const floors=Math.max(3,Math.floor(height/2.65));
    for(let row=1;row<floors;row++) box(d,M.ivory,x,BASE+row*height/floors,z+depth*.5+.20,width+.15,.15,.65);
    windows(d,x,z,width*.83,height-2,depth, floors,Math.max(3,Math.floor(width/2.2)));
    sideWindows(d,x,z,width,height-2,depth,floors);
    // Shaded entrance canopy and paired doors.
    box(d,M.dark,x,BASE+1.35,z+depth/2+.08,2.2,2.7,.12);
    box(d,M.gold,x,BASE+1.35,z+depth/2+.17,.05,2.7,.08);
    box(d,index%2?M.mint:M.blush,x,BASE+3.25,z+depth/2+1.1,4.7,.32,2.35);
    box(d,M.ivory,x,BASE+3.08,z+depth/2+2.23,4.8,.22,.16);
    for(const side of[-1,1]) cylinder(d,M.gold,x+side*2.1,BASE+1.5,z+depth/2+2.05,.07,3);
    // Rooftop fin/antenna creates a little rhythm against the horizon.
    box(d,M.gold,x,BASE+height+4,z-1.3,.10,2.4,.10);
  }
  function glassTower(d,x,z,width,height,index){
    const depth=9;
    shadow(d,x,z,width+2,depth+2);
    shadowVolumes.push({x,y:BASE+height/2,z,w:width,h:height,d:depth});
    box(d,M.ivory,x,BASE+1.8,z,width+3,3.6,depth+3);
    box(d,M.facade,x,BASE+height/2+2,z,width,height,depth);
    const floors=Math.floor(height/2.55);
    for(let row=1;row<floors;row++) {
      const y=BASE+2+row*height/floors;
      box(d,M.white,x,y,z+depth/2+.08,width+.16,.12,.20);
      box(d,M.white,x-width/2-.06,y,z,.16,.12,depth);
      box(d,M.white,x+width/2+.06,y,z,.16,.12,depth);
    }
    for(let col=0;col<=5;col++) box(d,M.gold,x-width/2+width/5*col,BASE+2+height*.5,z+depth/2+.17,.055,height,.08);
    for(let row=0;row<floors;row++)for(let col=0;col<5;col++)if(random()>.74){
      box(d,M.window,x-width*.4+col*width/5,BASE+3.1+row*height/floors,z+depth/2+.08,width*.15,1.45,.045);
    }
    // Side elevations are visible from the travelling camera too. Their window
    // grid and slab returns must continue around the corner, not stop at +Z.
    for(const side of[-1,1]){
      for(let col=1;col<4;col++)box(d,M.gold,x+side*(width/2+.08),BASE+2+height*.5,z-depth/2+depth*col/4,.08,height,.055);
      for(let row=0;row<floors;row++)for(let col=0;col<4;col++)if((row*7+col*3+index)%9===1)
        box(d,M.window,x+side*(width/2+.05),BASE+3.1+row*height/floors,z-depth*.375+col*depth/4,.045,1.45,depth*.18);
    }
    // Terraced upper crown and a horizontal rooftop pool/parapet.
    box(d,M.ivory,x,BASE+height+2.2,z,width+1.0,.38,depth+1);
    box(d,M.dark,x+.9,BASE+height+3.1,z-1,width*.66,1.45,depth*.62);
    box(d,index%2?M.neonPink:M.neonCyan,x,BASE+height+2.46,z+depth/2+.35,width+.4,.06,.06);
  }
  function terraceHotel(d,x,z,width,height,color){
    const depth=8.8, floors=Math.max(3,Math.floor(height/2.8));
    shadow(d,x,z,width+2,depth+2);
    shadowVolumes.push({x,y:BASE+height/2,z,w:width,h:height,d:depth});
    masonry(d,color,x,BASE+height/2,z,width,height,depth);
    // A projecting side stair core and a deeply recessed central lobby.
    box(d,M.ivory,x-width*.41,BASE+height/2,z+.45,width*.12,height+.5,depth+1.2);
    box(d,M.dark,x,BASE+1.6,z+depth/2+.03,3.1,3.2,.13);
    windows(d,x,z,width*.88,height-2,depth,floors,Math.max(3,Math.floor(width/2.3)),true);
    sideWindows(d,x,z,width,height-2,depth,floors);
    box(d,M.ivory,x,BASE+height+.15,z,width+1,.3,depth+1.2);
    box(d,color,x-width*.08,BASE+height+1.1,z-1.4,width*.7,1.8,depth*.56);
    box(d,M.ivory,x-width*.08,BASE+height+2.04,z-1.4,width*.74,.15,depth*.60);
    // Pergola rafters and rooftop planting along a balcony edge.
    for(let i=0;i<5;i++)box(d,M.gold,x-width*.32+i*width*.15,BASE+height+2.65,z+1.1,.08,.1,3.5);
    for(let i=0;i<4;i++) cylinder(d,M.leafLight,x-width*.3+i*width*.2,BASE+height+.55,z+depth/2-.45,.52,.85,.7);
  }
  function villa(d,x,z,width,color){
    shadow(d,x,z,width,10);
    shadowVolumes.push({x,y:BASE+2,z,w:width,h:4,d:7});
    masonry(d,color,x,BASE+2,z,width,4,7);
    sideWindows(d,x,z,width,2.4,7,1);
    box(d,M.ivory,x,BASE+4.12,z,width+1,.24,8);
    box(d,M.glass,x+width*.13,BASE+1.9,z+3.55,width*.51,2.7,.10);
    for(let i=0;i<4;i++)box(d,M.gold,x-width*.11+i*width*.14,BASE+1.9,z+3.65,.06,2.8,.08);
    box(d,M.ivory,x-width*.32,BASE+1.2,z+5.4,width*.28,.18,4.2);
    for(const side of [-1,1])box(d,M.white,x+side*width*.36,BASE+2,z+5.7,.14,4,.14);
    box(d,M.ivory,x,BASE+4.25,z+5,width+1,.17,4);
    for(let i=0;i<9;i++)box(d,M.gold,x-width/2+i*width/8,BASE+4.4,z+5.0,.07,.12,4);
  }

  function* nativeWaterfrontSteps(d,x,z,cols,rows,color,index){
    const width=cols*3,height=rows*3,depth=7.5,balconies=index%2===1;
    shadow(d,x,z,width,depth);shadowVolumes.push({x,y:BASE+height/2,z,w:width,h:height,d:depth});
    masonry(d,color,x,BASE+height/2,z,width+.12,height,depth);
    nativeAddresses.push({x,z,cols,rows,depth,index,colour:color.color.clone().lerp(new THREE.Color(1,1,1),.30)});
    yield* sideWindowsSteps(d,x,z,width,height-2,depth,rows);
    for(const side of[-1,1])box(d,M.ivory,x+side*(width/2+.13),BASE+height/2,z+depth/2+.13,.22,height,.28);
    box(d,M.ivory,x,BASE+height+.16,z,width+.65,.32,depth+.6);
    if(balconies){
      for(let floor=1;floor<rows;floor++){
        const y=BASE+floor*3;
        box(d,M.ivory,x,y-.08,z+depth/2+.68,width+.35,.16,1.55);
        box(d,M.dark,x,y+.82,z+depth/2+1.40,width+.15,.055,.055);
        for(let n=0;n<=cols*3;n++)box(d,M.metal,x-width/2+n*width/(cols*3),y+.42,z+depth/2+1.40,.025,.81,.025);
      }
      for(let n=0;n<5;n++)box(d,M.gold,x-width*.36+n*width*.18,BASE+height+1.52,z+.7,.065,.085,3.6);
      for(const side of[-1,1])box(d,M.gold,x+side*width*.36,BASE+height+.82,z+2.2,.065,1.4,.065);
    }else{
      cylinder(d,color,x-width*.42,BASE+height/2,z-1.7,1.2,height,1.08);
      box(d,color,x,BASE+height+.85,z-1,width*.62,1.4,depth*.62);
      box(d,M.ivory,x,BASE+height+1.60,z-1,width*.66,.16,depth*.67);
      for(const side of[-1,1])box(d,M.neonCyan,x+side*(width/2+.15),BASE+height*.55,z+depth/2+.29,.035,height*.70,.045);
    }
  }

  // A district has two architectural depths: close hotels with proper balconies
  // and a quieter distant skyline. Unique silhouettes beat a wall of boxes.
  const colors=[M.ivory,M.blush,M.mint,M.peach];
  for(const [districtIndex,seg]of segs.entries()){
    const d=districts[districtIndex], span=seg.x1-seg.x0;
    const positions=[...(districtIndex===0?[-104,-78,-52,-28].map(offset=>seg.x0+offset):[]),seg.x0-12,seg.x0+span*.34,seg.x0+span*.79];
    for(const [i,x]of positions.entries()){
      const z=-39-(i%2)*13;
      yield* nativeWaterfrontSteps(d,x,z,i%3===1?4:3,districtIndex===2&&i%2===0?2:3+(i%2),colors[(i+districtIndex)%4],i+districtIndex);
      yield 'city-building';
    }
    for(let i=0;i<2;i++){
      const x=seg.x0+span*(i+.25)/2;
      glassTower(d,x,-112-random()*46,6+random()*4,26+random()*22,i+districtIndex);
      yield 'city-tower';
    }
    // Ground the skyline on a continuous planted waterfront boulevard.
    const streetStart=seg.x0-(districtIndex===0?130:0),streetSpan=seg.x1-streetStart,streetCenter=(streetStart+seg.x1)/2;
    box(d,M.curb,streetCenter,BASE-.17,-26,streetSpan+2,.35,17);
    box(d,M.asphalt,streetCenter,BASE+.025,-26,streetSpan+2,.035,8.2);
    for(const z of [-30.1,-21.9])box(d,M.white,streetCenter,BASE+.055,z,streetSpan,.035,.09);
    for(let x=streetStart;x<seg.x1;x+=5.6)box(d,M.roadMark,x+1.25,BASE+.06,-26,2.5,.035,.1);
    // Broad paving joints add scale to the promenade without noisy textures.
    for(let x=streetStart;x<seg.x1;x+=3.8)box(d,M.white,x,BASE+.018,-19.3,.025,.025,3.3);
    yield 'city-district';
  }

  // Feathered crowns: each leaf is a curved rachis carrying paired tapering
  // leaflets. The silhouette remains recognisably a palm at phone resolution.
  function palm(d,x,z,height,lean=1){
    const curve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(x,BASE,z),new THREE.Vector3(x+lean*.10,BASE+height*.35,z+.12),
      new THREE.Vector3(x+lean*.55,BASE+height*.76,z+.32),new THREE.Vector3(x+lean,BASE+height,z+.5)
    ]);
    const trunk=new THREE.TubeGeometry(curve,12,.17,7,false);
    piece(d,trunk,M.trunk,0,0,0);trunk.dispose();
    for(let ring=0;ring<12;ring++){
      const p=curve.getPoint(.15+ring*.065);
      cylinder(d,M.trunkLight,p.x,p.y,p.z,.18,.055);
    }
    const crown=curve.getPoint(1);
    const leaves=createPalmFronds(crown,random);
    piece(d,leaves,M.frond,0,0,0);leaves.dispose();
    cylinder(d,M.trunkLight,crown.x,crown.y-.24,crown.z,.37,.8);
    cylinder(d,M.ivory,x,BASE+.10,z,.72,.20);
    cylinder(d,M.leafLight,x,BASE+.23,z,.62,.15);
  }
  for(const [i,seg]of segs.entries()){
    const d=districts[i];
    for(let x=seg.x0-(i===0?116:6);x<seg.x1+4;x+=22.5){
      palm(d,x,-20.5,9.2+random()*2.9,(random()-.5)*2.6);
      yield 'city-palm';
      if((Math.round(x)%3)!==0)palm(d,x+8.5,-40,10+random()*3.5,(random()-.5)*3);
      yield 'city-palms';
    }
    // Promenade benches and slender bronze street lamps, behind the flight.
    for(let x=seg.x0+(i===0?-105:7);x<seg.x1;x+=18){
      box(d,M.trunk,x,BASE+.7,-18.8,2.9,.16,.65);
      box(d,M.trunk,x,BASE+1.05,-19.15,2.9,.65,.12);
      for(const sign of[-1,1])box(d,M.dark,x+sign*1.05,BASE+.32,-18.8,.12,.6,.55);
      cylinder(d,M.dark,x+5,BASE+3.4,-20.8,.07,6.8);
      box(d,M.gold,x+5.55,BASE+6.8,-20.8,1.2,.10,.09);
      box(d,M.headlight,x+6,BASE+6.7,-20.8,.42,.12,.40);
    }
    yield 'city-district';
  }

  // Four small waterfront addresses, with no signs or text. Their silhouettes
  // and objects give each neighbourhood a reason to be remembered. All parts
  // join the existing material batches, so these details add no draw calls.
  const detailSphere=new THREE.SphereGeometry(1,9,6);
  function parasol(d,x,z,radius,colours=[M.ivory,M.blush]){
    cylinder(d,M.gold,x,BASE+1.35,z,.035,2.7);
    const panels=[[],[]];
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,b=(i+1)*Math.PI/6;
      panels[i%2].push(0,.43,0,Math.cos(b)*radius,0,Math.sin(b)*radius,Math.cos(a)*radius,0,Math.sin(a)*radius);
      const rib=new THREE.CylinderGeometry(.012,.012,Math.hypot(radius,.43),4);
      const p=new THREE.Vector3(Math.cos(a)*radius*.5,.215,Math.sin(a)*radius*.5),dir=new THREE.Vector3(Math.cos(a)*radius,-.43,Math.sin(a)*radius).normalize();
      const rotation=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir));
      piece(d,rib,M.gold,x+p.x,BASE+2.7+p.y,z+p.z,1,1,1,rotation);rib.dispose();
    }
    panels.forEach((vertices,i)=>{
      const fabric=new THREE.BufferGeometry();fabric.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));fabric.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(vertices.length/3*2),2));fabric.computeVertexNormals();
      piece(d,fabric,colours[i],x,BASE+2.7,z);fabric.dispose();
    });
    piece(d,detailSphere,M.gold,x,BASE+3.16,z,.065,.08,.065);
  }
  function chair(d,x,z,angle){
    const rotation=new THREE.Euler(0,angle,0),q=new THREE.Quaternion().setFromEuler(rotation);
    const part=(mat,dx,y,dz,w,h,depth)=>{const p=new THREE.Vector3(dx,y,dz).applyQuaternion(q);box(d,mat,x+p.x,BASE+p.y,z+p.z,w,h,depth,rotation);};
    part(M.trunkLight,0,.47,0,.56,.09,.57);part(M.mint,0,.85,-.25,.56,.52,.075);
    for(const side of[-1,1])for(const end of[-1,1])part(M.gold,side*.23,.23,end*.23,.035,.46,.035);
  }
  function slattedCrate(d,x,z){
    box(d,M.trunk,x,BASE+.30,z,.90,.57,.68);
    for(let row=0;row<3;row++)for(const side of[-1,1])box(d,M.trunkLight,x,BASE+.12+row*.18,z+side*.35,.96,.10,.035);
    for(const side of[-1,1])box(d,M.ivory,x+side*.40,BASE+.30,z+.38,.04,.56,.035);
    for(let i=0;i<3;i++)piece(d,detailSphere,M.metal,x-.26+i*.25,BASE+.61,z+(i%2?-.06:.07),.09,.045,.27,new THREE.Euler(0,(i-1)*.28,0));
  }
  for(const [i,seg]of segs.entries()){
    const d=districts[i],x=seg.x0+10,z=-18.3;
    if(i===0){
      // A fishmonger's little dock stall: scalloped canopy, iced crates,
      // stainless counter and hanging lifebuoy against a warm wood frame.
      box(d,M.trunk,x,BASE+.77,z,2.7,.16,1.05);box(d,M.dark,x,BASE+.36,z,2.3,.64,.78);
      for(const side of[-1,1])cylinder(d,M.gold,x+side*1.35,BASE+1.33,z-.3,.035,2.66);
      for(let stripe=0;stripe<8;stripe++)box(d,stripe%2?M.ivory:M.mint,x-1.4+stripe*.4,BASE+2.68,z,.40,.12,1.9,new THREE.Euler(.10,0,0));
      for(let stripe=0;stripe<8;stripe++)piece(d,detailSphere,stripe%2?M.ivory:M.mint,x-1.4+stripe*.4,BASE+2.58,z+.96,.20,.15,.035);
      box(d,M.metal,x,BASE+.89,z,2.5,.035,.93);slattedCrate(d,x-1.8,z+.3);slattedCrate(d,x+1.8,z+.3);
      const buoy=new THREE.TorusGeometry(.27,.075,6,16);piece(d,buoy,M.ivory,x+1.35,BASE+1.62,z-.27);buoy.dispose();
      shadow(d,x,z,4.8,2.4);
    }else if(i===1){
      for(let n=0;n<2;n++){
        const cx=x+n*5.8;parasol(d,cx,z,1.45,[M.ivory,M.peach]);
        cylinder(d,M.gold,cx,BASE+.40,z,.05,.8);cylinder(d,M.white,cx,BASE+.84,z,.64,.09);
        for(const side of[-1,1])chair(d,cx+side*1.0,z,side>0?-Math.PI/2:Math.PI/2);
        cylinder(d,M.ivory,cx+.19,BASE+.94,z+.12,.065,.13);cylinder(d,M.gold,cx-.18,BASE+.91,z-.10,.075,.03);
        shadow(d,cx,z,2.9,2.7);
      }
    }else if(i===2){
      // A surf rack and three deliberately different longboards, with wax
      // stripes, fins and a wicker basket instead of another generic kiosk.
      for(const side of[-1,1])box(d,M.trunk,x+side*1.8,BASE+.83,z,.09,1.65,.09);
      box(d,M.trunk,x,BASE+1.40,z,3.8,.09,.10);
      for(let n=0;n<3;n++){
        const bx=x+(n-1)*1.05,rotation=new THREE.Euler(-.19,0,(n-1)*.09);
        piece(d,detailSphere,[M.mint,M.blush,M.peach][n],bx,BASE+1.25,z+.25,.32,1.22,.075,rotation);
        box(d,M.ivory,bx,BASE+1.25,z+.335,.075,2.15,.012,rotation);
        box(d,M.gold,bx+.15,BASE+.48,z+.29,.025,.22,.13,rotation);
      }
      cylinder(d,M.trunkLight,x+2.5,BASE+.38,z,.35,.70);piece(d,detailSphere,M.ivory,x+2.5,BASE+.76,z,.36,.08,.36);
      parasol(d,x+5,z-.25,1.7,[M.mint,M.ivory]);chair(d,x+5,z+.4,.2);shadow(d,x+1.5,z,5.2,2.3);
    }else{
      // A tiny gelato tricycle, parked at the final dusk promenade.
      box(d,M.blush,x,BASE+.80,z,1.9,1.1,1.0);box(d,M.ivory,x,BASE+1.40,z,2.0,.13,1.12);
      for(const side of[-1,1]){
        const wheel=new THREE.TorusGeometry(.36,.045,6,16);piece(d,wheel,M.dark,x+side*.65,BASE+.39,z+.57);wheel.dispose();
        piece(d,disk,M.metal,x+side*.65,BASE+.39,z+.57,.12,.035,.12,new THREE.Euler(Math.PI/2,0,0));
        cylinder(d,M.gold,x+side*.89,BASE+1.80,z-.36,.027,1.0);
      }
      for(let n=0;n<7;n++)box(d,n%2?M.blush:M.ivory,x-.99+n*.33,BASE+2.36,z,.33,.10,1.55);
      const cone=new THREE.ConeGeometry(.13,.35,8);piece(d,cone,M.trunkLight,x,BASE+1.64,z,.9,1,.9,new THREE.Euler(0,0,Math.PI));cone.dispose();
      piece(d,detailSphere,M.ivory,x,BASE+1.88,z,.19,.19,.19);piece(d,detailSphere,M.peach,x+.04,BASE+2.05,z,.16,.16,.16);
      shadow(d,x,z,2.9,1.7);
    }
    // Wind-tossed little flowering planters soften the hard promenade edge.
    for(let n=0;n<3;n++){
      const px=x+9+n*1.1;cylinder(d,M.ivory,px,BASE+.28,z-.4,.36,.54);
      piece(d,detailSphere,M.leaf,px,BASE+.65,z-.4,.36,.25,.36);
      for(let flower=0;flower<4;flower++)piece(d,detailSphere,flower%2?M.blush:M.peach,px+Math.sin(flower*2.4)*.22,BASE+.86+(flower%2)*.055,z-.4+Math.cos(flower*2.4)*.22,.07,.055,.07);
    }
    yield 'city-district';
  }
  detailSphere.dispose();

  // Vehicles have a shaped body, sloped glazed cabin, chrome bumpers and four
  // wheels. Parked cars are static batches; a few quiet cruisers are instanced.
  const carShape=new THREE.Shape();
  [[-2.3,.32],[2.3,.32],[2.25,.78],[1.25,.93],[.72,1.45],[-.82,1.45],[-1.45,.94],[-2.25,.80]].forEach(([x,y],i)=>i?carShape.lineTo(x,y):carShape.moveTo(x,y));
  carShape.closePath();
  const carBody=new THREE.ExtrudeGeometry(carShape,{depth:1.65,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.07,bevelThickness:.04});carBody.translate(0,0,-.825);
  const roofShape=new THREE.Shape();roofShape.moveTo(-1.30,.98);roofShape.lineTo(-.77,1.47);roofShape.lineTo(.68,1.47);roofShape.lineTo(1.20,.98);roofShape.closePath();
  const carRoof=new THREE.ExtrudeGeometry(roofShape,{depth:1.38,bevelEnabled:false});carRoof.translate(0,.015,-.69);
  const wheelGeo=new THREE.CylinderGeometry(.35,.35,.18,10);wheelGeo.rotateX(Math.PI/2);
  function parkedCar(d,x,z,index,angle=0){
    shadow(d,x,z,3.5,1.15);
    const rotation=new THREE.Euler(0,angle,0),q=new THREE.Quaternion().setFromEuler(rotation);
    const part=(geo,mat,dx,dy,dz,sx=1,sy=1,sz=1)=>{
      const p=new THREE.Vector3(dx,dy,dz).applyQuaternion(q);piece(d,geo,mat,x+p.x,BASE+p.y,z+p.z,sx,sy,sz,rotation);
    };
    part(carBody,paints[index%paints.length],0,0,0);part(carRoof,M.carGlass,0,0,0);
    for(const wx of[-1.45,1.40])for(const wz of[-.86,.86])part(wheelGeo,M.tire,wx,.38,wz);
    for(const end of[-1,1])part(unitBox,M.metal,end*2.27,.47,0,.12,.13,1.65);
    for(const hz of[-.52,.52])part(unitBox,M.headlight,2.30,.73,hz,.08,.17,.31);
  }
  for(const [i,seg]of segs.entries()){
    for(let c=0;c<4;c++){parkedCar(districts[i],seg.x0+7+c*(seg.x1-seg.x0-12)/4,-32.7,i,-.12);yield 'city-car';}
    yield 'city-district';
  }

  // Small planted courtyards break up the lawn between the hotels and road:
  // palmetto fans, low clipped hedges and warm stone planters, all static-batched.
  const shrubGeo=new THREE.SphereGeometry(1,8,6);
  for(const [i,seg]of segs.entries()){
    const d=districts[i];
    for(let n=0;n<9;n++){
      const x=seg.x0+4+random()*(seg.x1-seg.x0-8),z=-38-random()*13;
      cylinder(d,M.trunk,x,BASE+.065,z,1.2,.12,1.45);
      for(let c=0;c<3;c++)piece(d,shrubGeo,c%2?M.leaf:M.leafLight,x+(c-1)*.65,BASE+.5+random()*.22,z+(random()-.5)*.5,.64,.46,.6);
      const points=[];
      for(let blade=0;blade<9;blade++){
        const a=blade*Math.PI*2/9,dx=Math.cos(a),dz=Math.sin(a),sx=-dz,sz=dx;
        points.push(x+sx*.08,BASE+.1,z+sz*.08,x+dx*.58+sx*.11,BASE+.58,z+dz*.58+sz*.11,x+dx*1.05,BASE+.32,z+dz*1.05);
        points.push(x+sx*.08,BASE+.1,z+sz*.08,x+dx*1.05,BASE+.32,z+dz*1.05,x+dx*.58-sx*.11,BASE+.55,z+dz*.58-sz*.11);
      }
      const fan=new THREE.BufferGeometry();fan.setAttribute('position',new THREE.Float32BufferAttribute(points,3));fan.computeVertexNormals();fan.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(points.length/3*2),2));piece(d,fan,M.leafLight,0,0,0);fan.dispose();yield 'city-courtyard';
    }
    yield 'city-district';
  }

  // Wind changes the existing merged foliage in the vertex shader, preserving
  // batching. Individual fronds respond at different phases; trunks move less.
  const windClock={value:0};
  for(const [mat,isLeaf]of [[M.leaf,true],[M.leafLight,true],[M.trunk,false],[M.trunkLight,false]]){
    mat.onBeforeCompile=shader=>{
      shader.uniforms.uCoastalWind=windClock;
      shader.vertexShader='uniform float uCoastalWind;\n'+shader.vertexShader;
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        float heightMask=smoothstep(-6.8,4.0,position.y);
        float breath=sin(uCoastalWind*.63+position.x*.035+position.z*.025);
        transformed.x+=heightMask*heightMask*breath*${isLeaf?'.22':'.095'};
        transformed.z+=heightMask*sin(uCoastalWind*.49+position.x*.047)*${isLeaf?'.13':'.045'};
        ${isLeaf?'transformed.y+=heightMask*sin(uCoastalWind*1.7+position.x*.7+position.z*.5)*.035;':''}
      `);
    };
    mat.customProgramCacheKey=()=>isLeaf?'coastal-foliage-wind-v1':'coastal-trunk-wind-v1';
  }

  // Shared materials span all four districts. At this skyline distance, fading
  // entire districts would pop silhouettes into the horizon. One merged mesh
  // per material is cheaper and stable while the camera travels the coast.
  let staticMeshes=0;
  const skylineBatches=new Map();
  for(const d of districts){
    for(const [mat,geometries]of d.batches){
      if(!skylineBatches.has(mat))skylineBatches.set(mat,[]);
      skylineBatches.get(mat).push(...geometries);
    }
    d.batches.clear();
  }
  for(const [mat,geometries]of skylineBatches){
    const flat=[];
    for(let i=0;i<geometries.length;i++){const g=geometries[i];flat.push(g.index?g.toNonIndexed():g);if(i%32===31)yield 'city-flatten';}
    const merged=mergeGeometries(flat,false);
    if(!merged)throw new Error('Coastal city geometry attributes do not match');
    const mesh=new THREE.Mesh(merged,mat);mesh.castShadow=false;mesh.receiveShadow=true;
    group.add(mesh);staticMeshes++;
    for(const geo of new Set([...geometries,...flat]))geo.dispose();
    yield 'city-batch';
  }
  // One invisible instanced solid supplies long directional contact shadows;
  // the expensive detailed facades, window grids and leaves never enter the
  // shadow pass. color/depth writes stay off in the normal colour pass.
  const proxyMaterial=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
  const shadowProxy=new THREE.InstancedMesh(unitBox,proxyMaterial,shadowVolumes.length);
  shadowProxy.name='coastal-building-shadow-proxies';shadowProxy.castShadow=true;shadowProxy.frustumCulled=false;
  const proxyDummy=new THREE.Object3D();
  shadowVolumes.forEach((v,i)=>{proxyDummy.position.set(v.x,v.y,v.z);proxyDummy.scale.set(v.w,v.h,v.d);proxyDummy.updateMatrix();shadowProxy.setMatrixAt(i,proxyDummy.matrix);});
  group.add(shadowProxy);
  const count=14;
  const trafficBody=new THREE.InstancedMesh(carBody,paints[0],count);
  const trafficRoof=new THREE.InstancedMesh(carRoof,M.carGlass,count);
  const trafficWheel=new THREE.InstancedMesh(wheelGeo,M.tire,count*4);
  const trafficLights=new THREE.InstancedMesh(unitBox,M.headlight,count*2);
  const tailMaterial=new THREE.MeshStandardMaterial({color:0xe65955,emissive:0xe02521,emissiveIntensity:1.3,roughness:.45});
  const trafficTail=new THREE.InstancedMesh(unitBox,tailMaterial,count*2);
  for(const m of[trafficBody,trafficRoof,trafficWheel,trafficLights,trafficTail]){m.frustumCulled=false;group.add(m);}
  for(let i=0;i<count;i++)trafficBody.setColorAt(i,new THREE.Color(['#b8d5cf','#db8a88','#c1c6d5','#dfc69b'][i%4]));
  const first=segs[0].x0-130,last=segs[segs.length-1].x1+25,range=last-first;
  // Fully articulated pedestrians: a torso, hips, two jointed legs and arms,
  // hands, hair and shoes. Instancing keeps thirty-two people to eight draws including soft foot shadows.
  const people=[];
  for(const [w,seg]of segs.entries()){
    const length=seg.x1-seg.x0;
    for(let i=0;i<8;i++)people.push({id:people.length,w,a:seg.x0+4+(i%2)*.85,b:seg.x1-5+(i%2)*.85,
      z:i<6?-17.82-(i%2)*.36:-19.7,speed:.72+(i%3)*.13,phase:i<4?i*.5+w*4:6+i*4,
      still:i>=6,standX:seg.x0+length*.4+(i-6)*.9,scale:.89+random()*.20,skin:random(),x:0,gait:0,pauseOffset:0,cheerUntil:-1,cheerBlend:0,cheerEvent:0,heading:null,lookX:0,lookZ:24});
    yield 'city-district';
  }
  const P=people.length;
  const personSkin=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.83});
  const personCloth=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.90});
  const personPants=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.87});
  const skinParts=new THREE.InstancedMesh(shrubGeo,personSkin,P*7);
  const shirts=new THREE.InstancedMesh(new THREE.CylinderGeometry(.19,.155,.56,8),personCloth,P);
  const trousers=new THREE.InstancedMesh(unitBox,personPants,P*5);
  const heads=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.12,.07,3,8),personSkin,P);
  const hairParts=new THREE.InstancedMesh(new THREE.SphereGeometry(.127,8,6,0,Math.PI*2,0,Math.PI*.63),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.90}),P);
  const shoes=new THREE.InstancedMesh(shrubGeo,new THREE.MeshStandardMaterial({color:0x26343c,roughness:.84}),P*2);
  const bags=new THREE.InstancedMesh(unitBox,new THREE.MeshStandardMaterial({color:0x926e4a,roughness:.75}),P);
  const personShadows=new THREE.InstancedMesh(shadowPlane,M.contact,P);
  const pedestrianMeshes=[skinParts,shirts,trousers,heads,hairParts,shoes,bags,personShadows];
  for(const mesh of pedestrianMeshes){mesh.frustumCulled=false;mesh.castShadow=false;group.add(mesh);}
  const shirtsPalette=[0xb56d67,0x527e91,0xd3c6a2,0x729886,0xafa0b5,0xd2a06d];
  const trouserPalette=[0x334955,0x4e5657,0x746b5b,0x37576c];
  const skinPalette=[0xf0c39c,0xc58f69,0x935c43,0xe4ad89];
  people.forEach((p,i)=>{
    const skin=new THREE.Color(skinPalette[Math.floor(p.skin*skinPalette.length)]);
    heads.setColorAt(i,skin);for(let n=0;n<7;n++)skinParts.setColorAt(i*7+n,skin);
    shirts.setColorAt(i,new THREE.Color(shirtsPalette[i%shirtsPalette.length]));
    hairParts.setColorAt(i,new THREE.Color([0x493a30,0x2e2928,0xa98850,0x73513d][i%4]));
    for(let n=0;n<5;n++)trousers.setColorAt(i*5+n,new THREE.Color(trouserPalette[i%4]));
  });
  const dummy=new THREE.Object3D(),pedDummy=new THREE.Object3D(),pedQ=new THREE.Quaternion();
  const axisUp=new THREE.Vector3(0,1,0),vA=new THREE.Vector3(),vB=new THREE.Vector3();
  let focus=0,lastTime=0,lastTraffic=[];
  function personPart(mesh,index,p,dx,y,dz,sx,sy,sz,rx=0){
    vA.set(dx,y,dz).multiplyScalar(p.scale).applyQuaternion(pedQ);
    pedDummy.position.set(p.x+vA.x,BASE+vA.y,p.z+vA.z);pedDummy.quaternion.copy(pedQ);
    if(rx)pedDummy.rotateX(rx);
    pedDummy.scale.set(sx*p.scale,sy*p.scale,sz*p.scale);pedDummy.updateMatrix();mesh.setMatrixAt(index,pedDummy.matrix);
  }
  function segment(mesh,index,p,a,b,radius,depth){
    vA.copy(a).add(b).multiplyScalar(.5);vB.copy(b).sub(a);
    const len=vB.length();const q=new THREE.Quaternion().setFromUnitVectors(axisUp,vB.normalize());
    const local=vA.clone().multiplyScalar(p.scale).applyQuaternion(pedQ);
    pedDummy.position.set(p.x+local.x,BASE+local.y,p.z+local.z);pedDummy.quaternion.copy(pedQ).multiply(q);
    pedDummy.scale.set(radius*p.scale,len*(mesh===skinParts?.5:1)*p.scale,(depth||radius)*p.scale);pedDummy.updateMatrix();mesh.setMatrixAt(index,pedDummy.matrix);
  }
  function animatePeople(t,dt,context){
    for(const p of people){
      const cheering=context.mode==='playing'&&t<p.cheerUntil;
      p.cheerBlend+=((cheering?1:0)-p.cheerBlend)*(1-Math.exp(-dt*8));
      if(cheering)p.pauseOffset+=dt;
      const length=p.b-p.a,travel=length/p.speed,wait=3.2,cycle=travel*2+wait*2;
      const age=((t-p.pauseOffset+p.phase)%cycle+cycle)%cycle;
      let moving=!p.still,dir=1;
      if(p.still){p.x=p.standX;moving=false;dir=p.id%2?-.18:.18;}
      else if(age<travel)p.x=p.a+age*p.speed;
      else if(age<travel+wait){p.x=p.b;moving=false;dir=-1;}
      else if(age<travel*2+wait){p.x=p.b-(age-travel-wait)*p.speed;dir=-1;}
      else{p.x=p.a;moving=false;}
      if(cheering)moving=false;
      const hidden=Math.abs(p.x-focus)>100;
      const originalScale=p.scale;if(hidden)p.scale=0;
      const targetGait=moving?Math.sin((t-p.pauseOffset+p.phase)*5.2*p.speed):Math.sin(t*.9+p.id)*.025;
      p.gait+=(targetGait-p.gait)*(1-Math.exp(-dt*16));const gait=p.gait;
      // The figures face their route; standing pairs turn towards one another.
      let heading=p.still?(p.id%2?-Math.PI/2:Math.PI/2):(dir>0?Math.PI/2:-Math.PI/2);
      if(cheering)heading=Math.atan2(p.lookX-p.x,p.lookZ-p.z);
      if(!Number.isFinite(p.heading))p.heading=heading;
      else p.heading+=Math.atan2(Math.sin(heading-p.heading),Math.cos(heading-p.heading))*(1-Math.exp(-dt*6));
      pedQ.setFromAxisAngle(axisUp,p.heading);
      const bob=moving?Math.abs(gait)*.028:0;
      personPart(personShadows,p.id,p,0,.065,0,.58,.40,1,-Math.PI/2);
      personPart(shirts,p.id,p,0,1.03+bob,0,1,1,1);
      personPart(trousers,p.id*5,p,0,.73+bob,0,.31,.18,.23);
      personPart(heads,p.id,p,0,1.48+bob,0,1,1,1);
      personPart(hairParts,p.id,p,0,1.53+bob,-.015,1,1,1);
      personPart(skinParts,p.id*7,p,0,1.30+bob,0,.072,.095,.070);
      for(const side of[-1,1]){
        const idx=side<0?0:1,swing=gait*side*.42;
        const hip=new THREE.Vector3(side*.09,.71+bob,0);
        const knee=new THREE.Vector3(side*.09,.40+bob,Math.sin(swing)*.23);
        const foot=new THREE.Vector3(side*.09,.09,Math.sin(swing)*.37);
        segment(trousers,p.id*5+1+idx*2,p,hip,knee,.115,.13);
        segment(trousers,p.id*5+2+idx*2,p,knee,foot,.10,.11);
        personPart(shoes,p.id*2+idx,p,foot.x,.07,foot.z+.035,.10,.065,.17);
        const shoulder=new THREE.Vector3(side*.215,1.24+bob,0);
        const elbow=new THREE.Vector3(side*.23,.99+bob,-Math.sin(swing)*.18);
        const hand=new THREE.Vector3(side*.22,.76+bob,-Math.sin(swing)*.29);
        if(p.still&&idx===0){elbow.set(side*.26,1.06+bob,.14);hand.set(side*.10,1.23+bob,.27);}
        if(p.cheerBlend>.002){
          const blend=p.cheerBlend,clap=.035+Math.abs(Math.sin(t*9+p.id*.3))*.06;
          elbow.x+=(side*.29-elbow.x)*blend;elbow.y+=(1.41+bob-elbow.y)*blend;elbow.z+=(.16-elbow.z)*blend;
          hand.x+=(side*clap-hand.x)*blend;hand.y+=(1.49+bob-hand.y)*blend;hand.z+=(.32-hand.z)*blend;
        }
        segment(skinParts,p.id*7+1+idx*3,p,shoulder,elbow,.055,.060);
        segment(skinParts,p.id*7+2+idx*3,p,elbow,hand,.050,.055);
        personPart(skinParts,p.id*7+3+idx*3,p,hand.x,hand.y,hand.z,.055,.065,.055);
      }
      personPart(bags,p.id,p,-.24,.71+bob,.02,p.id%4===0?.17:0,p.id%4===0?.22:0,p.id%4===0?.11:0);
      p.scale=originalScale;
    }
    for(const mesh of pedestrianMeshes)mesh.instanceMatrix.needsUpdate=true;
  }

  function update(t,context={},events=[]){
    M.frond.userData.palmTime.value=t;
    const dt=THREE.MathUtils.clamp(t-lastTime,0,.05);lastTime=t;windClock.value=t;
    for(const event of events)if(event.type==='catch'){
      const nearby=people.filter(p=>Math.abs(p.x-event.position.x)<20).sort((a,b)=>Math.abs(a.x-event.position.x)-Math.abs(b.x-event.position.x)).slice(0,4);
      for(const p of nearby){p.cheerUntil=t+1.5;p.cheerEvent=event.id;p.lookX=event.position.x;p.lookZ=event.position.z-group.position.z;}
    }
    animatePeople(t,dt,context);
    M.window.emissiveIntensity=.86+Math.sin(t*.23)*.035;
    M.neonPink.emissiveIntensity=1.30+Math.sin(t*.31)*.055;
    M.neonCyan.emissiveIntensity=.91+Math.sin(t*.27+.7)*.045;
    lastTraffic=[];
    for(let i=0;i<count;i++){
      const direction=i%2?1:-1;
      const speed=4.2+(i%3)*.8,phase=i*1.7;
      const distance=t*speed+1.2/.17*(Math.sin(t*.17+phase)-Math.sin(phase));
      const x=first+((i/count*range+distance*direction)%range+range)%range;
      if(i<4)lastTraffic.push({x,speed:speed+1.2*Math.cos(t*.17+phase)});
      const z=direction>0?-24.1:-27.9;
      const hidden=Math.abs(x-focus)>95;
      dummy.position.set(x,BASE,z);dummy.rotation.set(0,direction<0?Math.PI:0,0);dummy.scale.setScalar(hidden?0:1);dummy.updateMatrix();
      trafficBody.setMatrixAt(i,dummy.matrix);trafficRoof.setMatrixAt(i,dummy.matrix);
      let k=0;
      for(const wx of[-1.45,1.40])for(const wz of[-.86,.86]){
        dummy.position.set(x+direction*wx,BASE+.38,z+direction*wz);dummy.updateMatrix();trafficWheel.setMatrixAt(i*4+k++,dummy.matrix);
      }
      for(let side=0;side<2;side++){
        dummy.position.set(x+direction*2.30,BASE+.73,z+(side?-.52:.52));dummy.scale.set(hidden?0:.08,hidden?0:.17,hidden?0:.31);dummy.updateMatrix();trafficLights.setMatrixAt(i*2+side,dummy.matrix);
        dummy.position.set(x-direction*2.26,BASE+.72,z+(side?-.54:.54));dummy.scale.set(hidden?0:.08,hidden?0:.14,hidden?0:.28);dummy.updateMatrix();trafficTail.setMatrixAt(i*2+side,dummy.matrix);
      }
    }
    for(const m of[trafficBody,trafficRoof,trafficWheel,trafficLights,trafficTail])m.instanceMatrix.needsUpdate=true;
  }
  const nativeFacades=createCoastalFacades(group,nativeAddresses);
  function setFocus(x){focus=x;}
  update(0);
  const lifeState=()=>({time:lastTime,wind:Math.sin(lastTime*.63)*.22,pedestrians:people.slice(0,8).map(p=>({x:p.x,z:p.z,gait:p.gait,standing:p.still})),reactions:people.filter(p=>p.cheerBlend>.1).map(p=>({id:p.id,eventId:p.cheerEvent,x:+p.x.toFixed(3),applause:+p.cheerBlend.toFixed(3)})),traffic:lastTraffic});
  return {group,update,setFocus,lifeState,ready:nativeFacades.ready,stats:{districts:districts.length,staticMeshes,trafficVehicles:count,pedestrians:P}};
}
