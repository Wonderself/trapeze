// CPU garment qualification over real triangles and actual poseHero skinning.
// It does not author meshes, change masks, move proxies or approve aesthetics.
// Input can be an assembled snapshot, a Blender raw export, or --runtime.
import fs from 'node:fs';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../game3d/src/player.js';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const SHA=value=>createHash('sha256').update(value).digest('hex');
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const EPS=1e-7;
const finite=v=>v.toArray().every(Number.isFinite);
const geometryHash=geometry=>{
  const a=geometry.attributes,asArray=value=>Array.from(value);
  return SHA(JSON.stringify({position:asArray(a.position.array),normal:asArray(a.normal.array),uv:asArray(a.uv.array),index:asArray(geometry.index.array),
    skinIndex:a.skinIndex?asArray(a.skinIndex.array):null,skinWeight:a.skinWeight?asArray(a.skinWeight.array):null,
    morphPosition:(geometry.morphAttributes.position||[]).map(value=>asArray(value.array)),morphNormal:(geometry.morphAttributes.normal||[]).map(value=>asArray(value.array))}));
};

function options(argv){
  const result={character:'marc',garment:'top',spacing:.022,boundaryMargin:.003,tolerance:.001,
    maxCoverage:1600,full:false,runtime:false,fixtures:true,report:null,input:null,fitMap:null,headPatch:null,bindOnly:false};
  for(const arg of argv){
    if(arg==='--runtime')result.runtime=true;
    else if(arg==='--full')result.full=true;
    else if(arg==='--bind-only'){result.bindOnly=true;result.fixtures=false;}
    else if(arg==='--no-fixtures')result.fixtures=false;
    else if(arg.startsWith('--')){
      const [key,...value]=arg.slice(2).split('=');
      const mapped={character:'character',garment:'garment',report:'report',spacing:'spacing',tolerance:'tolerance',
        'boundary-margin':'boundaryMargin','max-coverage':'maxCoverage','fit-map':'fitMap','head-patch':'headPatch'}[key];
      if(!mapped||!value.length)throw Error('Unknown option: '+arg);
      result[mapped]=['spacing','tolerance','boundaryMargin','maxCoverage'].includes(mapped)?Number(value.join('=')):value.join('=');
    }else if(!result.input)result.input=arg;
    else throw Error('Unexpected positional argument '+arg);
  }
  if(!result.input&&!result.runtime)throw Error('Usage: node tools/bright_fit_checks.mjs SNAPSHOT_OR_RAW.json [--character=marc] [--report=REPORT.json] [--full] OR --runtime');
  if(!['marc','claire'].includes(result.character))throw Error('Unknown character');
  for(const key of ['spacing','boundaryMargin','tolerance','maxCoverage'])if(!(result[key]>0))throw Error('Invalid '+key);
  return result;
}

// A small deterministic BVH. No renderer, browser, decoder or external package.
class Surface{
  constructor(name,points,index,{close=false}={}){
    this.name=name;this.points=points;this.index=Array.from(index);this.faces=[];this.faceByID=new Map();
    this.boundary=[];this.topology={inputTriangles:index.length/3,degenerate:0,nonManifoldEdges:0,
      boundaryEdges:0,capLoops:[],closedForInside:false};
    for(let i=0;i<index.length;i+=3){
      const face=this.add(points[index[i]],points[index[i+1]],points[index[i+2]],i/3,false);
      if(!face)this.topology.degenerate++;
    }
    this.findBoundary(index);
    if(close)this.closeBoundary();
    this.tree=this.build([...this.faces]);
  }
  add(a,b,c,id,cap){
    const cross=V().subVectors(b,a).cross(V().subVectors(c,a));
    if(cross.lengthSq()<1e-22)return null;
    const face={a,b,c,id,cap,normal:cross.normalize(),box:new THREE.Box3().setFromPoints([a,b,c]),
      center:a.clone().add(b).add(c).multiplyScalar(1/3),triangle:new THREE.Triangle(a,b,c)};
    this.faces.push(face);if(!cap)this.faceByID.set(id,face);return face;
  }
  findBoundary(index){
    const weld=new Map(),ids=[],representatives=[];
    for(let i=0;i<this.points.length;i++){
      const key=this.points[i].toArray().map(x=>Math.round(x/2e-7)).join(',');
      if(!weld.has(key)){weld.set(key,weld.size);representatives.push(i);}
      ids.push(weld.get(key));
    }
    const edges=new Map();
    for(let i=0;i<index.length;i+=3){
      const tri=index.slice(i,i+3).map(v=>ids[v]);
      if(new Set(tri).size!==3)continue;
      for(let k=0;k<3;k++){
        const a=tri[k],b=tri[(k+1)%3],key=Math.min(a,b)+':'+Math.max(a,b);
        if(!edges.has(key))edges.set(key,{a,b,count:0});edges.get(key).count++;
      }
    }
    this.topology.nonManifoldEdges=[...edges.values()].filter(e=>e.count>2).length;
    this.openEdges=[...edges.values()].filter(e=>e.count===1);
    this.topology.boundaryEdges=this.openEdges.length;
    this.weldedPoints=representatives.map(i=>this.points[i]);
    this.boundary=this.openEdges.map(e=>[this.weldedPoints[e.a],this.weldedPoints[e.b]]);
    this.topology.closedForInside=this.openEdges.length===0&&this.topology.nonManifoldEdges===0;
  }
  closeBoundary(){
    if(this.topology.nonManifoldEdges)return;
    const adjacency=new Map();
    for(const e of this.openEdges)for(const [a,b]of[[e.a,e.b],[e.b,e.a]]){
      if(!adjacency.has(a))adjacency.set(a,[]);adjacency.get(a).push(b);
    }
    if([...adjacency.values()].some(v=>v.length!==2)){this.topology.boundaryBranching=true;return;}
    const pending=new Set(adjacency.keys());
    while(pending.size){
      const first=pending.values().next().value,loop=[first];let previous=-1,current=first;
      do{
        const next=adjacency.get(current).find(x=>x!==previous);
        previous=current;current=next;
        if(current!==first){if(loop.includes(current))throw Error('Boundary loop revisits a vertex');loop.push(current);}
      }while(current!==first&&loop.length<=adjacency.size+1);
      if(current!==first||loop.length<3){this.topology.boundaryBranching=true;return;}
      for(const id of loop)pending.delete(id);
      const points=loop.map(id=>this.weldedPoints[id]),center=points.reduce((s,p)=>s.add(p),V()).multiplyScalar(1/points.length);
      const start=this.faces.length,capLoop=this.topology.capLoops.length;
      // Temporary diagnostic caps only. They are excluded from all distance,
      // intersection and exterior-visibility measurements, never rendered.
      for(let i=0;i<points.length;i++){
        const a=loop[i],b=loop[(i+1)%loop.length],original=this.openEdges.find(e=>e.a===a&&e.b===b||e.a===b&&e.b===a);
        const cap=this.add(this.weldedPoints[original.b],this.weldedPoints[original.a],center,-1,true);
        if(cap)cap.capLoop=capLoop;
      }
      this.topology.capLoops.push({vertices:loop.length,triangles:this.faces.length-start,
        center:center.toArray(),maxRadius:Math.max(...points.map(p=>p.distanceTo(center)))});
    }
    this.topology.closedForInside=true;
  }
  build(faces){
    const box=new THREE.Box3();for(const f of faces)box.union(f.box);
    if(faces.length<=12)return {box,faces};
    const size=box.getSize(V()),axis=size.x>=size.y&&size.x>=size.z?'x':size.y>=size.z?'y':'z';
    faces.sort((a,b)=>a.center[axis]-b.center[axis]||a.id-b.id);const mid=faces.length>>1;
    return {box,left:this.build(faces.slice(0,mid)),right:this.build(faces.slice(mid))};
  }
  nearest(point,{enclosing=false}={}){
    let best=Infinity,found=null;const hit=V();
    const visit=node=>{
      if(node.box.distanceToPoint(point)**2>best)return;
      if(node.faces){for(const f of node.faces)if(!f.cap){
        f.triangle.closestPointToPoint(point,hit);const d=hit.distanceToSquared(point);
        if(enclosing&&V().subVectors(point,hit).dot(f.normal)>=-1e-9)continue;
        if(d<best){best=d;found={face:f,point:hit.clone(),surface:this};}
      }}else{
        const a=node.left.box.distanceToPoint(point),b=node.right.box.distanceToPoint(point);
        if(a<b){visit(node.left);visit(node.right);}else{visit(node.right);visit(node.left);}
      }
    };visit(this.tree);
    if(!found)return null;
    found.distance=Math.sqrt(best);found.signed=V().subVectors(point,found.point).dot(found.face.normal);
    found.bary=found.face.triangle.getBarycoord(found.point,V()).toArray();return found;
  }
  ray(origin,direction,{caps=false,far=Infinity}={}){
    const ray=new THREE.Ray(origin,direction),probe=V(),hits=[];
    const visit=node=>{
      if(!ray.intersectsBox(node.box))return;
      if(node.faces){for(const face of node.faces){
        if(face.cap&&!caps)continue;
        const point=ray.intersectTriangle(face.a,face.b,face.c,false,probe);
        if(point){const distance=point.distanceTo(origin);if(distance<=far&&distance>1e-8)hits.push({distance,point:point.clone(),face,surface:this});}
      }}else{visit(node.left);visit(node.right);}
    };visit(this.tree);hits.sort((a,b)=>a.distance-b.distance);return hits;
  }
  inside(point){
    if(!this.tree.box.containsPoint(point))return {inside:false,unanimous:true};
    if(!this.topology.closedForInside)return null;
    const directions=[V(1,.371,.217).normalize(),V(-.293,1,.417).normalize(),V(.319,-.271,1).normalize()];
    const votes=directions.map(direction=>{
      const hits=this.ray(point,direction,{caps:true}),groups=[];
      for(const hit of hits){
        if(!groups.length||hit.distance-groups.at(-1)[0].distance>2e-6)groups.push([hit]);else groups.at(-1).push(hit);
      }
      // Oriented crossing counts, rather than even/odd parity: in a flexed
      // body, overlapping limb volumes still contain flesh. Two overlapping
      // positive volumes must not cancel to an artificial outside region.
      let winding=0;
      for(const group of groups){const alignment=group.reduce((n,h)=>n+h.face.normal.dot(direction),0);if(Math.abs(alignment)>1e-9)winding+=Math.sign(alignment);}
      return winding!==0;
    });
    return {inside:votes.filter(Boolean).length>=2,unanimous:votes.every(x=>x===votes[0])};
  }
  overlaps(box){
    const found=[];const visit=node=>{
      if(!node.box.intersectsBox(box))return;
      if(node.faces){for(const f of node.faces)if(!f.cap&&f.box.intersectsBox(box))found.push(f);}
      else{visit(node.left);visit(node.right);}
    };visit(this.tree);return found;
  }
}

const pointAt=(face,bary)=>V().addScaledVector(face.a,bary[0]).addScaledVector(face.b,bary[1]).addScaledVector(face.c,bary[2]);
function triangleCrossing(a,b){
  const points=[];
  for(const [source,target]of[[a,b],[b,a]])for(const [p,q]of[[source.a,source.b],[source.b,source.c],[source.c,source.a]]){
    const delta=q.clone().sub(p),length=delta.length();if(length<1e-9)continue;
    const hit=new THREE.Ray(p,delta.multiplyScalar(1/length)).intersectTriangle(target.a,target.b,target.c,false,V());
    if(hit&&hit.distanceTo(p)>EPS&&hit.distanceTo(p)<length-EPS&&!points.some(x=>x.distanceTo(hit)<2e-6))points.push(hit);
  }
  let length=0;for(const p of points)for(const q of points)length=Math.max(length,p.distanceTo(q));
  return length>1e-7?{points:points.map(p=>p.toArray()),length}:null;
}
function nearestSkin(skins,point,options={}){
  let best=null;for(const skin of skins){const hit=skin.nearest(point,options);if(hit&&(!best||hit.distance<best.distance))best=hit;}return best;
}
function raySkin(skins,origin,direction,far){
  const hits=skins.flatMap(s=>s.ray(origin,direction,{far}));hits.sort((a,b)=>a.distance-b.distance);return hits[0]||null;
}
function insideSkin(skins,point){
  const results=skins.map(s=>s.inside(point));
  if(results.some(x=>x?.inside))return {inside:true,containingSurfaces:skins.filter((_,i)=>results[i]?.inside),
    unanimous:results.filter(Boolean).every(x=>x.unanimous)};
  if(results.some(x=>x===null))return null;
  return {inside:false,unanimous:results.every(x=>x.unanimous)};
}
function boundaryDistance(surface,point){
  let best=Infinity;const line=new THREE.Line3(),closest=V();
  for(const [a,b]of surface.boundary){line.set(a,b).closestPointToPoint(point,true,closest);best=Math.min(best,point.distanceTo(closest));}return best;
}
function sampleFace(face,spacing){
  const maximum=Math.max(face.a.distanceTo(face.b),face.b.distanceTo(face.c),face.c.distanceTo(face.a));
  const n=Math.max(2,Math.min(10,Math.ceil(maximum/spacing))),samples=[[1/3,1/3,1/3]];
  for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)samples.push([i/n,j/n,(n-i-j)/n]);return samples;
}
function region(point,garment='top',bounds=null){
  if(garment==='bottom'){
    assert(bounds,'bottom regions require actual bind garment bounds');
    const height=bounds.max.y-bounds.min.y,side=point.x<0?'Negative':'Positive';
    if(point.y>bounds.max.y-height*.07)return 'waist';
    if(point.y<bounds.min.y+height*.07)return 'hem'+side;
    if(point.y>bounds.max.y-height*.30)return point.z<(bounds.min.z+bounds.max.z)/2?'seat':'front';
    return 'leg'+side;
  }
  return point.y<.42?'hem':point.y>.88&&Math.abs(point.x)<.19?'collar':Math.abs(point.x)>.25?'cuff':'torso';
}

function openingBeforeSkin(cappedCloth,origin,direction,skinDistance,far){
  if(!cappedCloth.topology.closedForInside||!cappedCloth.topology.capLoops.length)return null;
  const first=cappedCloth.ray(origin,direction,{caps:true,far})[0];
  return first?.face.cap&&first.distance<skinDistance-EPS?first:null;
}

function projectionAtBind(probes,faceID,bary){
  const authored=probes.authoredMap?.topFaces[faceID];
  if(authored){
    const skinFace=probes.bindSkins.chest.faceByID.get(authored.sourceBodyFace);
    return {skin:'chest',skinFace:authored.sourceBodyFace,
      skinBary:[0,1,2].map(axis=>bary.reduce((n,w,i)=>n+w*authored.barycentric[i][axis],0)),rim:!!authored.rim};
  }
  const face=probes.bindCloth.faceByID.get(faceID),near=nearestSkin(Object.values(probes.bindSkins),pointAt(face,bary));
  return near?{skin:near.surface.name,skinFace:near.face.id,skinBary:near.bary,rim:false}:null;
}

function partGeometry(source){
  const g=new THREE.BufferGeometry(),position=source.position||source.positions;
  g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));g.setIndex(source.index);
  if(source.normal)g.setAttribute('normal',new THREE.Float32BufferAttribute(source.normal,3));else g.computeVertexNormals();
  if(source.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(source.uv,2));
  if(source.skinIndex){g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(source.skinIndex,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(source.skinWeight,4));}
  if(source.morphPosition?.length)g.morphAttributes.position=source.morphPosition.map(p=>new THREE.Float32BufferAttribute(p,3));
  if(source.morphNormal?.length)g.morphAttributes.normal=source.morphNormal.map(p=>new THREE.Float32BufferAttribute(p,3));
  for(const name of ['landmarks','neckProfile'])if(source[name]!==undefined)g.userData[name]=structuredClone(source[name]);
  g.morphTargetsRelative=source.morphTargetsRelative||false;g.computeBoundingSphere();return g;
}
function loadSource(filename,character){
  const bytes=fs.readFileSync(filename),raw=JSON.parse(bytes);
  if(raw.kind==='bright-human-blender-export'){
    if(raw.character!==character)throw Error('Raw export character mismatch');
    const parts={};for(const [name,reference]of Object.entries(raw.baseline.parts))parts[name]={...reference,...raw.parts[name]};
    return {parts,source:{file:path.resolve(filename),sha256:SHA(bytes),kind:raw.kind,blend:raw.source}};
  }
  if(raw.characters?.[character]?.parts)return {parts:raw.characters[character].parts,
    source:{file:path.resolve(filename),sha256:SHA(bytes),kind:raw.kind,study:raw.study||null}};
  if(raw.kind==='authored-full-human-geometry'&&raw.characters?.[character]){
    const actor=raw.characters[character];
    return {parts:Object.fromEntries(['top','chest','bottom'].map(name=>[name,actor[name]])),rigMode:'authored',bones:raw.bones,bindArms:actor.bindArms,
      headBaselineSHA256:actor.headBaselineSHA256,headReference:actor.headReference,
      source:{file:path.resolve(filename),sha256:SHA(bytes),kind:raw.kind,blend:actor.source,
        note:'Body-only full-human artifact; head comes from the actual runtime unless using a paired Blender raw export.'}};
  }
  if(raw.kind==='bright-human-full-blender-export'&&raw.character===character)return {parts:{head:raw.headBaseline,...raw.parts},
    rigMode:'authored',bones:raw.bones,bindArms:raw.bindArms,
    headBaselineSHA256:raw.headBaseline.baseGeometrySHA256,headReference:{vertexCount:raw.headBaseline.vertexCount,
      morphTargetsRelative:raw.headBaseline.morphTargetsRelative,landmarks:raw.headBaseline.landmarks,neckProfile:raw.headBaseline.neckProfile||null,
      minimumY:Math.min(...raw.headBaseline.position.filter((_,i)=>i%3===1))},
    source:{file:path.resolve(filename),sha256:SHA(bytes),kind:raw.kind,blend:raw.source,
      note:'Head baseline requires --head-patch for the exact paired sculpted head.'}};
  throw Error('Expected assembled snapshot or Blender raw export');
}
const meshes=hero=>Object.fromEntries([['head',hero.userData.face],...hero.userData.wardrobe.parts.map(m=>[m.name.replace('Native ',''),m])]);
function geometryPoints(mesh,{bind=false,source=null}={}){
  const p=mesh.geometry.attributes.position;
  if(!bind&&mesh.isSkinnedMesh)mesh.skeleton.update();
  const transform=bind?source?.displayMatrix?new THREE.Matrix4().fromArray(source.displayMatrix):
    mesh.isSkinnedMesh?new THREE.Matrix4():mesh.matrix:mesh.matrixWorld;
  return Array.from({length:p.count},(_,i)=>{
    const point=bind?V().fromBufferAttribute(p,i):mesh.getVertexPosition(i,V());return point.applyMatrix4(transform);
  });
}
function surfaces(hero,source,{bind=false,garment='top'}={}){
  const parts=meshes(hero),make=(name,close=false)=>{
    const mesh=parts[name];if(!mesh)throw Error('Missing actual mesh '+name);
    const points=geometryPoints(mesh,{bind,source:source?.parts[name]});
    if(!points.every(finite))throw Error('Non-finite deformed vertex: '+name);
    return new Surface(name,points,Array.from(mesh.geometry.index.array),{close});
  };
  return {cloth:make(garment),skins:[make('chest',true),make('head',true)]};
}
function physical(hero){
  const r=hero.userData.skeleton;
  return {matrices:r.matrixNodes.map(node=>node.matrixWorld.toArray()),com:getCOM(hero).toArray(),inertia:getInertia(hero),
    axisInertias:[V(1,0,0),V(0,1,0),V(0,0,1)].map(axis=>getInertiaAboutAxis(hero,axis)),
    palms:hero.userData.hands.map(hand=>hand.getWorldPosition(V()).toArray())};
}

// A textile bridge can legitimately lie farther from its source barycentric
// anchor than from the surrounding skin. That is a provenance question, not a
// penetration tolerance. Bind the declared envelope to the exact two meshes
// and every parent triangle/barycentric row, then recompute all corner offsets.
// Binary encodings avoid JSON 0/0.0 and Float32 round-trip differences between
// Blender/Python and Three/JavaScript. No final .blend hash is needed here:
// combining an unchanged outfit with a new head changes that file's hash.
const REFERENCE_OFFSET_SLACK=1e-6;
function referenceGeometryHash(surface){
  const bytes=Buffer.alloc(8+surface.points.length*12+surface.index.length*4);
  bytes.writeUInt32LE(surface.points.length,0);bytes.writeUInt32LE(surface.index.length,4);let offset=8;
  for(const point of surface.points)for(const value of point.toArray()){
    assert(Number.isFinite(value),'finite reference geometry');bytes.writeFloatLE(value,offset);offset+=4;
  }
  for(const index of surface.index){assert(Number.isInteger(index)&&index>=0&&index<surface.points.length,'valid reference geometry index');bytes.writeUInt32LE(index,offset);offset+=4;}
  return SHA(bytes);
}
function referenceMappingHash(fitMap){
  assert(Array.isArray(fitMap.topFaces),'exact map rows required');
  const bytes=Buffer.alloc(8+fitMap.topFaces.length*77);
  bytes.writeUInt32LE(fitMap.bodyTrianglesInBlenderOrder,0);bytes.writeUInt32LE(fitMap.topFaces.length,4);let offset=8;
  for(const row of fitMap.topFaces){
    assert(Number.isInteger(row.sourceBodyFace)&&row.sourceBodyFace>=0&&row.sourceBodyFace<fitMap.bodyTrianglesInBlenderOrder,'valid parent triangle');
    bytes.writeUInt32LE(row.sourceBodyFace,offset);offset+=4;
    assert(Array.isArray(row.barycentric)&&row.barycentric.length===3,'three mapped triangle corners required');
    for(const bary of row.barycentric){
      assert(Array.isArray(bary)&&bary.length===3&&bary.every(x=>Number.isFinite(x)&&x>=-1e-5&&x<=1+1e-5)&&Math.abs(bary.reduce((a,b)=>a+b)-1)<1e-5,'valid mapped corner barycentrics');
      for(const value of bary){bytes.writeDoubleLE(value,offset);offset+=8;}
    }
    bytes.writeUInt8(row.rim?1:0,offset++);
  }
  return SHA(bytes);
}
function referenceOffsetMeasurement(body,cloth,fitMap){
  assert.equal(fitMap.topFaces.length,cloth.topology.inputTriangles,'mapped garment triangle count');
  assert.equal(fitMap.bodyTrianglesInBlenderOrder,body.topology.inputTriangles,'mapped body triangle count');
  const mappingSHA256=referenceMappingHash(fitMap);let maximumMetres=0,cornersBeyondHistorical50mm=0,worst=null;
  for(let i=0;i<fitMap.topFaces.length;i++){
    const row=fitMap.topFaces[i],parent=body.faceByID.get(row.sourceBodyFace),face=cloth.faceByID.get(i);
    assert(parent&&face,'reference mapping requires real non-degenerate triangles');
    for(let corner=0;corner<3;corner++){
      const point=face[['a','b','c'][corner]],anchor=pointAt(parent,row.barycentric[corner]),distance=point.distanceTo(anchor);
      if(distance>.05)cornersBeyondHistorical50mm++;
      if(distance>maximumMetres){maximumMetres=distance;worst={clothFace:i,corner,bodyFace:row.sourceBodyFace,clothPoint:point.toArray(),parentPoint:anchor.toArray(),distance};}
    }
  }
  return {maximumMetres,cornersBeyondHistorical50mm,worst,bodyGeometrySHA256:referenceGeometryHash(body),
    garmentGeometrySHA256:referenceGeometryHash(cloth),mappingSHA256};
}
function makeReferenceOffsetContract(bodyPart,garmentPart,fitMap,sourceReference=null){
  const surface=(name,part)=>new Surface(name,Array.from({length:(part.position||part.positions).length/3},(_,i)=>V().fromArray(part.position||part.positions,i*3)),part.index);
  // Quantize exactly as the actual CPU/runtime BufferAttributes do.
  const quantize=surface=>{for(const p of surface.points)p.set(Math.fround(p.x),Math.fround(p.y),Math.fround(p.z));return new Surface(surface.name,surface.points,surface.index);};
  const measured=referenceOffsetMeasurement(quantize(surface('chest',bodyPart)),quantize(surface(fitMap.garment||'garment',garmentPart)),fitMap);
  return {schema:1,kind:'body-derived-textile-drape',encoding:'positions-f32le-indices-u32le-map-f64le-v1',
    maximumMetres:measured.maximumMetres,bodyGeometrySHA256:measured.bodyGeometrySHA256,
    garmentGeometrySHA256:measured.garmentGeometrySHA256,mappingSHA256:measured.mappingSHA256,
    skinPositionsChanged:false,renderWeightsChanged:false,sourceReference,
    scope:'Reference mapping envelope only; closest-skin, triangle intersection and 1mm penetration tests remain independent'};
}
function validateReferenceOffset(body,cloth,fitMap){
  const contract=fitMap.authoredReferenceOffset;if(!contract)return null;
  assert.equal(contract.schema,1,'supported reference offset contract');
  assert.equal(contract.kind,'body-derived-textile-drape','explicit authored textile reference envelope');
  assert.equal(contract.encoding,'positions-f32le-indices-u32le-map-f64le-v1','stable reference geometry encoding');
  assert.equal(contract.skinPositionsChanged,false,'reference offset is not a skin edit');
  assert.equal(contract.renderWeightsChanged,false,'reference offset is not a weight edit');
  assert(Number.isFinite(contract.maximumMetres)&&contract.maximumMetres>=0,'finite measured reference envelope');
  const measured=referenceOffsetMeasurement(body,cloth,fitMap);
  for(const key of ['bodyGeometrySHA256','garmentGeometrySHA256','mappingSHA256'])assert.equal(measured[key],contract[key],'authored reference '+key+' must match the exact candidate');
  assert(Math.abs(measured.maximumMetres-contract.maximumMetres)<=REFERENCE_OFFSET_SLACK,'declared reference envelope must equal all-corner measurement');
  return {...measured,slackMetres:REFERENCE_OFFSET_SLACK,sourceReference:contract.sourceReference||null,
    scope:'Provenance only; does not alter skin distance, penetration or exterior visibility thresholds'};
}
function coverage(bind,opt,fitMap=null){
  const all=[],legacyFootprint=[],projections=new Map(),skinByName=Object.fromEntries(bind.skins.map(s=>[s.name,s]));let rejectedBoundary=0,rejectedLining=0;
  let referenceOffset=null;
  if(fitMap){
    assert.equal(fitMap.topFaces.length,bind.cloth.topology.inputTriangles,'exact coverage map must preserve top triangle order');
    assert.equal(fitMap.bodyTrianglesInBlenderOrder,skinByName.chest.topology.inputTriangles,'exact coverage map must preserve body triangle order');
    if(fitMap.character&&opt.character)assert.equal(fitMap.character,opt.character,'coverage map character');
    if(fitMap.garment&&opt.garment)assert.equal(fitMap.garment,opt.garment,'coverage map garment');
    referenceOffset=validateReferenceOffset(skinByName.chest,bind.cloth,fitMap);
  }
  for(const face of bind.cloth.faces){
    const maps=[];projections.set(face.id,maps);
    const authored=fitMap?.topFaces[face.id];
    for(const bary of sampleFace(face,opt.spacing)){
    const point=pointAt(face,bary);let near;
    if(authored){
      const own=skinByName.chest.faceByID.get(authored.sourceBodyFace);assert(own,'exact source skin triangle must exist');
      const bodyBary=[0,1,2].map(axis=>bary.reduce((n,w,i)=>n+w*authored.barycentric[i][axis],0));
      assert(bodyBary.every(x=>x>=-1e-5&&x<=1+1e-5)&&Math.abs(bodyBary.reduce((a,b)=>a+b)-1)<1e-5,'valid exact source barycentric coordinates');
      const target=pointAt(own,bodyBary);near={surface:skinByName.chest,face:own,bary:bodyBary,point:target,
        distance:target.distanceTo(point),signed:V().subVectors(point,target).dot(own.normal)};
      assert(referenceOffset?near.distance<=referenceOffset.maximumMetres+REFERENCE_OFFSET_SLACK:near.distance<.05,
        'exact map belongs to this source topology and measured authored reference envelope');
    }else near=nearestSkin(bind.skins,point);
    if(!near){maps.push(null);continue;}
    const actualNearest=referenceOffset?nearestSkin(bind.skins,point):null;
    if(referenceOffset){
      // The exemption concerns only a distant PARENT anchor in a concavity.
      // Preserve the historical 50mm proximity guard against the actual skin,
      // including face interiors: an arbitrary floating shell is not a drape.
      assert(actualNearest&&actualNearest.distance<.05,'authored textile bridge must remain within 50mm of the actual closest skin independently of its source anchor');
      referenceOffset.maximumActualClosestSkinDistanceAtBindSamples=Math.max(referenceOffset.maximumActualClosestSkinDistanceAtBindSamples||0,actualNearest.distance);
    }
    const projection={clothFace:face.id,clothBary:bary,skin:near.surface.name,skinFace:near.face.id,skinBary:near.bary,
      region:region(near.point,opt.garment,bind.cloth.tree.box),legacyRegion:region(near.point),bindClearance:near.signed,
      openingStandOff:actualNearest?actualNearest.distance:Math.abs(near.signed),rim:!!authored?.rim};maps.push(projection);
    if(projection.rim){rejectedLining++;continue;}
    if(boundaryDistance(bind.cloth,point)<opt.boundaryMargin){rejectedBoundary++;continue;}
    // Exact source maps explicitly distinguish exterior faces from rim/lining.
    // A valid drape over a concavity is still part of the coverage footprint,
    // even if it is farther than 35mm from its parent or changes its normal.
    if(!authored&&(near.distance>.035||Math.abs(face.normal.dot(near.face.normal))<.45)){rejectedLining++;continue;}
    if(near.distance<=.035&&Math.abs(face.normal.dot(near.face.normal))>=.45)legacyFootprint.push(projection);
    all.push(projection);
    }
  }
  // Keep every region, then reduce deterministically. Full triangle crossings
  // are still tested without this cap; this cap concerns ray probes only.
  const selected=[],selectedSet=new Set();
  const select=(candidates,key)=>{
    for(const items of Object.values(Object.groupBy(candidates,s=>s[key]))){
      const quota=Math.max(60,Math.floor(opt.maxCoverage*items.length/Math.max(1,candidates.length))),stride=Math.max(1,Math.ceil(items.length/quota));
      for(let i=0;i<items.length;i+=stride)if(!selectedSet.has(items[i])){selectedSet.add(items[i]);selected.push(items[i]);}
    }
  };
  // Preserve the previous probes while broadening the authored footprint.
  // Changing a region or adding draped faces must not remove a known failure
  // merely because a different stride now happens to miss its barycentric.
  select(legacyFootprint,'legacyRegion');select(all,'region');
  return {samples:selected,projections,bindSkins:skinByName,bindCloth:bind.cloth,authoredMap:fitMap,
    mapping:fitMap?'exact authored body-face barycentrics':'nearest surface at bind; estimated footprint',
    referenceOffset,available:all.length,legacyAvailable:legacyFootprint.length,rejectedBoundary,rejectedLining,
    requiredRegions:opt.garment==='bottom'?['waist','seat','front','legNegative','legPositive','hemNegative','hemPositive']:['collar','cuff','hem'],
    regions:Object.fromEntries(Object.entries(Object.groupBy(selected,s=>s.region)).map(([name,items])=>[name,items.length]))};
}

function checkPose(name,current,probes,opt){
  const result={name,topology:Object.fromEntries(current.skins.map(s=>[s.name,s.topology])),
    sampledFacePoints:0,insideSamples:0,ambiguousInside:0,insideUnavailable:0,insideNearestNormalDisagreement:0,maxPenetration:0,maxOwnSurfacePenetration:0,crossBodyContactSamples:0,
    triangleCrossings:0,localSurfaceCrossings:0,selfContactCrossings:0,longestCrossing:0,coverageRays:0,occludedCoverageRays:0,visibleSkinLeads:0,missingClothRays:0,openingEdgeExposure:0,openingCapExposure:0,openingEvidence:[],
    maxVisibleSkinLead:0,issues:[],regions:{}};
  const issue=(kind,details)=>{if(result.issues.length<80)result.issues.push({kind,...details});};
  const byName=Object.fromEntries(current.skins.map(s=>[s.name,s]));
  const exteriorBounds=current.skins.reduce((box,surface)=>box.union(surface.tree.box),current.cloth.tree.box.clone());
  const exteriorSpan=exteriorBounds.getSize(V()).length();
  let cappedCloth=null;
  for(const face of current.cloth.faces){
    for(const bary of sampleFace(face,opt.spacing)){
      const own=projectionAtBind(probes,face.id,bary);
      const point=pointAt(face,bary);result.sampledFacePoints++;
      const inside=insideSkin(current.skins,point);
      if(!inside){result.insideUnavailable++;continue;}
      if(!inside.unanimous)result.ambiguousInside++;
      if(inside.inside){
        // Measure depth against tissue that actually contains the point, not
        // a closer skin component that the point lies outside. An internal
        // boundary of another fold must not turn a deep penetration into a
        // misleading sub-millimetre clearance.
        const near=nearestSkin(inside.containingSurfaces,point);
        if(!near){result.insideUnavailable++;continue;}
        result.insideSamples++;result.maxPenetration=Math.max(result.maxPenetration,near.distance);
        const ownFace=own?byName[own.skin].faceByID.get(own.skinFace):null;
        const ownGap=ownFace?V().subVectors(point,pointAt(ownFace,own.skinBary)).dot(ownFace.normal):near.signed;
        const sourceOwn=own?pointAt(probes.bindSkins[own.skin].faceByID.get(own.skinFace),own.skinBary):null;
        const sourceNearest=pointAt(probes.bindSkins[near.surface.name].faceByID.get(near.face.id),near.bary);
        const sourceRegionDistance=sourceOwn?sourceOwn.distanceTo(sourceNearest):0;
        // Positive clearance above the exact source triangle is insufficient:
        // a neighbouring shoulder/neck fold may still contain the cloth. Only
        // contact with tissue far away in the bind anatomy is classified as
        // contact between members. Adjacent folded skin remains a fit defect.
        if(sourceRegionDistance>.10){result.crossBodyContactSamples++;continue;}
        if(near.signed>0)result.insideNearestNormalDisagreement++;
        const ownDepth=near.distance;
        if(ownDepth>result.maxOwnSurfacePenetration){
          result.maxOwnSurfacePenetration=ownDepth;
          result.worstOwnPenetration={clothFace:face.id,bary,skin:near.surface.name,skinFace:near.face.id,
            point:point.toArray(),depth:ownDepth,ownSignedGap:ownGap,sourceRegionDistance,rim:own?.rim||false};
        }
        if(near.distance>opt.tolerance)issue('clothInsideItsOwnSkin',{clothFace:face.id,bary,skin:near.surface.name,skinFace:near.face.id,
          point:point.toArray(),depth:near.distance,ownSignedGap:ownGap,sourceRegionDistance,rim:own?.rim||false});
      }
    }
    for(const skin of current.skins)for(const bodyFace of skin.overlaps(face.box)){
      const crossing=triangleCrossing(face,bodyFace);if(!crossing)continue;
      result.triangleCrossings++;result.longestCrossing=Math.max(result.longestCrossing,crossing.length);
      const own=probes.projections.get(face.id)?.find(Boolean),originSkin=own&&probes.bindSkins[own.skin].faceByID.get(own.skinFace);
      const intersectedBind=probes.bindSkins[skin.name].faceByID.get(bodyFace.id);
      const sourceDistance=originSkin&&intersectedBind?originSkin.center.distanceTo(intersectedBind.center):0;
      const selfContact=own&&own.skin!==skin.name||sourceDistance>.10;
      if(selfContact)result.selfContactCrossings++;else result.localSurfaceCrossings++;
      if(crossing.length>.002)issue(selfContact?'crossBodyContactIntersection':'localRealTriangleCrossing',{
        clothFace:face.id,skin:skin.name,skinFace:bodyFace.id,originDistanceAtBind:sourceDistance,...crossing});
    }
  }
  for(const probe of probes.samples){
    const clothFace=current.cloth.faceByID.get(probe.clothFace),skin=byName[probe.skin],skinFace=skin.faceByID.get(probe.skinFace);
    if(!clothFace||!skinFace)throw Error('Topology drift between bind and pose');
    const point=pointAt(skinFace,probe.skinBary),normal=skinFace.normal,direction=normal.clone().negate();
    // A fixed 10cm offset can still be inside another folded limb. Start
    // beyond the support plane of the complete skin AABB in this direction,
    // so every visibility probe has a proven exterior origin. If another
    // member blocks the target, its actual first hit is classified below.
    const support=['x','y','z'].reduce((sum,axis)=>sum+((normal[axis]>=0?exteriorBounds.max[axis]:exteriorBounds.min[axis])-point[axis])*normal[axis],0);
    const originDistance=Math.max(.10,support+.03),origin=point.clone().addScaledVector(normal,originDistance);
    assert(!exteriorBounds.containsPoint(origin),'visibility probe must start outside every skin and garment bound');
    const far=originDistance+exteriorSpan+.10;
    const skinHit=raySkin(current.skins,origin,direction,far),clothHit=current.cloth.ray(origin,direction,{far})[0];
    result.coverageRays++;const r=result.regions[probe.region]||(result.regions[probe.region]={rays:0,visibleSkinLeads:0,missingCloth:0});r.rays++;
    // If another limb genuinely occludes the target patch, this local normal
    // probe cannot establish its exterior visibility; do not call it a leak.
    if(!skinHit||skinHit.point.distanceTo(point)>.003){result.occludedCoverageRays++;continue;}
    const edgeDistance=boundaryDistance(current.cloth,point),openingAllowance=(probe.openingStandOff??Math.abs(probe.bindClearance))+opt.boundaryMargin;
    // Bare skin beside a genuine open cuff/neck/hem is allowed. The geometric
    // allowance is the measured stand-off plus the declared 3mm footprint
    // margin, not an increased penetration tolerance. Buried cloth remains
    // independently measured above, including these edge regions.
    if(!clothHit&&edgeDistance<=openingAllowance){result.openingEdgeExposure++;continue;}
    if((!clothHit||clothHit.distance-skinHit.distance>opt.tolerance)&&probes.authoredMap){
      // Real garment boundaries are not fabric. A diagnostic closure may
      // establish that the ray entered through an existing armhole/neck/hem
      // BEFORE reaching skin. A cap behind the skin cannot excuse a leak.
      // Caps never enter distances, actual triangle crossings or penetration.
      cappedCloth??=new Surface(current.cloth.name,current.cloth.points,current.cloth.index,{close:true});
      const opening=openingBeforeSkin(cappedCloth,origin,direction,skinHit.distance,far);
      if(opening){
        result.openingCapExposure++;
        if(result.openingEvidence.length<30)result.openingEvidence.push({region:probe.region,skin:probe.skin,skinFace:probe.skinFace,
          sourceClothFace:probe.clothFace,point:skinHit.point.toArray(),skinDistance:skinHit.distance,
          realClothDistance:clothHit?.distance??null,capDistance:opening.distance,capPoint:opening.point.toArray(),
          loop:opening.face.capLoop,boundary:cappedCloth.topology.capLoops[opening.face.capLoop]});
        continue;
      }
    }
    if(!clothHit){result.missingClothRays++;r.missingCloth++;issue('bindCoveredSkinNowUncovered',{region:probe.region,skin:probe.skin,
      skinFace:probe.skinFace,clothFace:probe.clothFace,point:point.toArray(),edgeDistance,openingAllowance});continue;}
    const lead=clothHit.distance-skinHit.distance;
    if(lead>opt.tolerance&&edgeDistance<=openingAllowance){result.openingEdgeExposure++;continue;}
    if(lead>opt.tolerance){result.visibleSkinLeads++;r.visibleSkinLeads++;result.maxVisibleSkinLead=Math.max(result.maxVisibleSkinLead,lead);
      if(!result.worstExteriorLead||lead>result.worstExteriorLead.lead)result.worstExteriorLead={region:probe.region,skin:probe.skin,
        skinFace:probe.skinFace,clothFace:clothHit.face.id,point:skinHit.point.toArray(),lead,edgeDistance,openingAllowance};
      issue('exteriorSkinBeforeCloth',{region:probe.region,skin:probe.skin,skinFace:probe.skinFace,clothFace:clothHit.face.id,
        point:skinHit.point.toArray(),lead,edgeDistance,openingAllowance});}
  }
  const enough=probes.samples.length>=100&&(probes.requiredRegions||['collar','cuff','hem']).every(name=>(probes.regions[name]||0)>=3);
  result.insideAvailable=current.skins.every(s=>s.topology.closedForInside);
  result.surfaceFitStatus=result.maxOwnSurfacePenetration>opt.tolerance?'REWORK':
    result.insideUnavailable||result.insideNearestNormalDisagreement||!result.insideAvailable?'INCOMPLETE':'PASS';
  result.exteriorCoverageStatus=result.visibleSkinLeads||result.missingClothRays?'REWORK':enough?'PASS':'INCOMPLETE';
  result.status=[result.surfaceFitStatus,result.exteriorCoverageStatus].includes('REWORK')?'REWORK':
    [result.surfaceFitStatus,result.exteriorCoverageStatus].includes('INCOMPLETE')?'INCOMPLETE':'PASS';
  return result;
}

function poseCases(opt){
  const cases=[{name:'idle',state:'idle',time:1,context:{phase:'idle'}}];
  for(const type of ['tuck','layout','twist','pike','star','corkscrew'])for(const age of opt.full?[.20,.45,.70]:[.45])cases.push({
    name:type+'-'+age,state:'fly',time:1,context:{phase:'apex',com:V(2,3,0),flightT:.5,duration:2.3,
      figure:{type,phase:'active',age,fold:.8,pitch:.5,twist:.9}}});
  for(const catchAge of opt.full?[.15,.35,1,2.5]:[.35,2.5])cases.push({name:'catch-'+catchAge,state:'swing',time:1,
    context:{phase:'catch',catchAge}});
  for(const type of ['tuck','layout','twist','pike','star','corkscrew'])for(const age of opt.full?[.05,.20,.45]:[.20])cases.push({
    name:type+'-open-'+age,state:'fly',time:1,openFrom:type,
    context:{phase:'reach',com:V(2,3,0),flightT:1.1,duration:2.3,figure:{type,phase:'opening',openAge:age,fold:0,pitch:.5,twist:.9}}});
  return cases;
}

async function main(){
  const opt=options(process.argv.slice(2)),source=opt.input?loadSource(opt.input,opt.character):null;
  const previousFull=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__,previousSculpt=globalThis.__TRAPEZE_SCULPT_DISABLED__;
  const useLegacy=!opt.runtime&&source?.rigMode!=='authored';
  const releaseLegacy=useLegacy?installLegacyWardrobeForAuthoring():null;
  try{
  globalThis.__TRAPEZE_SCULPT_DISABLED__=!opt.runtime;
  globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=useLegacy;
  let rigTemplate=null;
  if(source?.rigMode==='authored'){
    const installedBytes=fs.readFileSync(path.join(ROOT,'game3d/src/data/human-sport.json')),installed=JSON.parse(installedBytes),actor=installed.characters?.[opt.character];
    assert(actor,'Full candidate adapter requires the actual authored render-rig constructor');
    assert.deepEqual(installed.bones,source.bones,'Candidate and actual authored rig must share the exact bone palette');
    assert.deepEqual(actor.bindArms,source.bindArms,'Candidate must use the exact actual authored bind frames');
    rigTemplate={installedSource:actor.source,installedAssetSHA256:SHA(installedBytes)};
  }
  const hero=createHero(opt.character),parts=meshes(hero);
  if(rigTemplate)assert.equal(hero.userData.wardrobe.authoredSource?.blendSHA256,rigTemplate.installedSource.blendSHA256,
    'The constructed authored rig must match the installed template read by this CPU process');
  if(source){
    for(const [name,part]of Object.entries(source.parts))if(parts[name]){
      const mesh=parts[name];mesh.geometry=partGeometry(part);mesh.updateMorphTargets();
    }
  }
  let headPatchSource=null;
  if(opt.headPatch){
    assert(!opt.runtime,'--runtime must exercise the installed pair, not a CPU patch');
    const bytes=fs.readFileSync(opt.headPatch),patch=JSON.parse(bytes),edit=patch.characters?.[opt.character]?.head;
    const patchSource=patch.sources?.[opt.character]||patch.source;
    assert.equal(patchSource.blendSHA256,source.source.blend.blendSHA256,'full body and head must come from the same saved source');
    const g=parts.head.geometry,add=(attribute,delta)=>{for(let i=0;i<delta.length;i+=4)for(let k=0;k<3;k++)attribute.array[delta[i]*3+k]+=delta[i+k+1];};
    const beforeHash=geometryHash(g);
    if(edit){
      assert.equal(beforeHash,edit.baseGeometrySHA256,'head delta must target the exact assembled baseline including all morphs');
      assert.equal(g.attributes.position.count,edit.vertexCount);add(g.attributes.position,edit.positionDelta);
      for(const morph of edit.morphPositionDelta||[])add(g.morphAttributes.position[morph.index],morph.delta);
    }else{
      assert(source.headBaselineSHA256&&source.headReference,'no-op head pair requires an explicit complete source head baseline');
      assert.equal(beforeHash,source.headBaselineSHA256,'no-op head must exactly consume saved positions/normals/UVs/topology and all morphs');
      const reference=source.headReference;
      assert.equal(g.attributes.position.count,reference.vertexCount);
      assert.equal(g.morphAttributes.position.length,4);assert.equal(g.morphAttributes.normal.length,4);
      assert.equal(g.morphTargetsRelative,reference.morphTargetsRelative);
      assert.deepEqual(g.userData.landmarks,reference.landmarks);
      if(reference.neckProfile)assert.deepEqual(g.userData.neckProfile,reference.neckProfile);
      assert.equal(Math.min(...Array.from(g.attributes.position.array).filter((_,i)=>i%3===1)),reference.minimumY);
      for(const attribute of[g.attributes.position,g.attributes.normal,...g.morphAttributes.position,...g.morphAttributes.normal])assert(attribute.array.every(Number.isFinite));
    }
    headPatchSource={file:path.resolve(opt.headPatch),sha256:SHA(bytes),blend:patchSource,
      mode:edit?'exact baseline + paired deltas':'verified no-op native head',headBaselineSHA256:beforeHash};
  }
  hero.updateMatrixWorld(true);
  const fitMap=opt.fitMap?JSON.parse(fs.readFileSync(opt.fitMap,'utf8')):null;
  const bind=surfaces(hero,source,{bind:true,garment:opt.garment}),probes=coverage(bind,opt,fitMap);
  const runtimeFullBytes=fs.readFileSync(path.join(ROOT,'game3d/src/data/human-sport.json')),
    runtimeHeadBytes=fs.readFileSync(path.join(ROOT,'game3d/src/data/human-sculpt.json')),
    runtimeFullActor=JSON.parse(runtimeFullBytes).characters?.[opt.character];
  if(hero.userData.wardrobe.authoredSource)assert.equal(runtimeFullActor?.source?.blendSHA256,hero.userData.wardrobe.authoredSource.blendSHA256,
    'Runtime asset provenance must match the actual constructed authored actor');
  const report={schema:1,kind:'bright-human-real-surface-fit',character:opt.character,garment:opt.garment,
    consumer:source?'CPU adapter of exact exported geometry on actual createHero/poseHero rig':'actual runtime geometry',
    delivered:false,source:source?.source||{kind:'runtime',sculptSHA256:SHA(fs.readFileSync(path.join(ROOT,'game3d/src/data/human-sculpt.json')))},
    runtimeAssetsAtConstruction:{fullPackSHA256:SHA(runtimeFullBytes),headSculptSHA256:SHA(runtimeHeadBytes),
      authoredActorSource:hero.userData.wardrobe.authoredSource||null,
      scope:source?'Installed constructor template only; candidate geometry is the explicit source input above':'Actual installed assets consumed by the runtime constructor'},
    renderRig:{mode:hero.userData.wardrobe.authoredSource?'actual authored adapter':'historical adapter',template:rigTemplate,
      frameNames:hero.userData.wardrobe.armFrames.map(frame=>frame.helper.name)},
    toolSHA256:SHA(fs.readFileSync(fileURLToPath(import.meta.url))),
    fitMap:opt.fitMap?{file:path.resolve(opt.fitMap),sha256:SHA(fs.readFileSync(opt.fitMap))}:null,headPatch:headPatchSource,
    options:opt,method:['adaptive barycentric face samples including interior and edge points',
      'exact real triangle/triangle segment crossings, including cases with all cloth vertices outside',
      'oriented inside/outside crossing votes over temporarily capped skin; caps excluded from distances and intersections',
      'Euclidean distance to real triangles of containing skin components; conflicting nearest normals remain explicit and cannot give an automatic PASS',
      'actual bind-covered skin barycentric points followed into pose and probed from outside',
      'visibility ray origins lie beyond the support plane of the complete skin bounds; a fixed local offset cannot establish exterior visibility in folded poses',
      'legitimate skin by true open boundaries separated using actual cloth stand-off + declared footprint margin; penetration tolerance remains unchanged',
      'exact authored parent maps retain all non-rim exterior faces in coverage; measured textile bridges do not become lining merely because their anchor is distant',
      'previous coverage probes remain included when new draped regions are added; trouser regions cover waist, front, seat, both legs and both hems',
      'a diagnostic cap of a real existing garment boundary can explain a coverage ray only when it is the first garment-envelope hit before skin; caps after skin cannot forgive a leak',
      'real poseHero skinning; proxy matrices, COM, all three axis inertias and palms measured before/after'],
    limitations:['CPU geometry qualification, not an aesthetic or marketing quality score',
      'temporary caps are diagnostic closures of existing open skin seams, never renderer geometry',
      'garment cap exposure establishes an existing boundary opening, not whether an artist intended its shape; source topology and native images remain separate gates',
      'finite local exterior rays do not replace native camera images and continuous films',
      'depths are nearest real-surface distances, not a claimed exact union SDF for self-overlapping anatomy; normal/winding disagreements remain reported',
      'generated pose contexts exercise actual poseHero skinning, not native gameplay controls; recorded P5/P6 cases retain their exact pose inputs',
      'source snapshot mode does not prove the candidate is installed in the runtime'],
    coverage:{...probes,samples:undefined,projections:undefined,bindSkins:undefined,bindCloth:undefined,authoredMap:undefined},poses:[],proxyInvariantStatus:'PASS'};
  report.poses.push(checkPose('bind',bind,probes,opt));
  for(const pose of opt.bindOnly?[]:poseCases(opt)){
    if(pose.openFrom){
      poseHero(hero,1,'fly',0,{phase:'apex',com:V(2,3,0),flightT:.5,duration:2.3,
        figure:{type:pose.openFrom,phase:'active',age:.45,fold:.8,pitch:.5,twist:.9}});
      pose.context.openingPose=structuredClone(hero.userData.motionState);
      pose.context.figure.openingPose=pose.context.openingPose;
    }
    poseHero(hero,pose.time,pose.state,0,pose.context);hero.updateMatrixWorld(true);
    const before=JSON.stringify(physical(hero));hero.userData.wardrobe.refresh(hero.userData.motionState);hero.updateMatrixWorld(true);
    if(JSON.stringify(physical(hero))!==before)report.proxyInvariantStatus='REWORK';
    report.poses.push(checkPose(pose.name,surfaces(hero,source,{garment:opt.garment}),probes,opt));
  }
  if(opt.fixtures)for(const filename of ['native-waist-transport.json','native-trouser-panels.json']){
    const fixture=JSON.parse(fs.readFileSync(path.join(ROOT,'game3d/test/fixtures',filename),'utf8'));
    for(const frame of fixture.frames){
      if(frame.character&&frame.character!==opt.character)continue;
      hero.rotation.set(0,frame.rootYaw,frame.rootRotation);hero.position.fromArray(frame.root);
      poseHero(hero,frame.t,'fly',0,{phase:'apex',com:frame.com,figurePose:frame.pose,
        figure:{type:frame.type,phase:'active',age:0,pitch:frame.pose.pitch,twist:frame.pose.twist}});hero.updateMatrixWorld(true);
      const before=JSON.stringify(physical(hero));hero.userData.wardrobe.refresh(frame.pose);hero.updateMatrixWorld(true);
      if(JSON.stringify(physical(hero))!==before)report.proxyInvariantStatus='REWORK';
      report.poses.push(checkPose(filename+':'+frame.frame,surfaces(hero,source,{garment:opt.garment}),probes,opt));
    }
  }
  if(opt.fixtures){
    const fixture=JSON.parse(fs.readFileSync(path.join(ROOT,'game3d/test/fixtures/ordinary-sleeve-pierce.json'),'utf8'));
    if(fixture.character===opt.character){
      const apply=(object,value)=>{object.position.fromArray(value.position);object.quaternion.fromArray(value.quaternion);object.scale.fromArray(value.scale);};
      apply(hero,fixture.root);for(const [name,value]of Object.entries(fixture.joints))apply(hero.getObjectByName(name),value);
      hero.updateMatrixWorld(true);const before=JSON.stringify(physical(hero));hero.userData.wardrobe.refresh(fixture.renderPose);hero.updateMatrixWorld(true);
      if(JSON.stringify(physical(hero))!==before)report.proxyInvariantStatus='REWORK';
      report.poses.push(checkPose('ordinary-sleeve-pierce:exact-recorded-joints',surfaces(hero,source,{garment:opt.garment}),probes,opt));
    }
  }
  const statuses=report.poses.map(p=>p.status);report.status=report.proxyInvariantStatus==='REWORK'||statuses.includes('REWORK')?'REWORK':statuses.includes('INCOMPLETE')?'INCOMPLETE':'PASS';
  report.summary={poses:report.poses.length,triangleCrossings:report.poses.reduce((n,p)=>n+p.triangleCrossings,0),
    maxPenetration:Math.max(...report.poses.map(p=>p.maxPenetration)),visibleSkinLeads:report.poses.reduce((n,p)=>n+p.visibleSkinLeads,0),
    maxOwnSurfacePenetration:Math.max(...report.poses.map(p=>p.maxOwnSurfacePenetration)),
    missingClothRays:report.poses.reduce((n,p)=>n+p.missingClothRays,0)};
  if(opt.report){fs.mkdirSync(path.dirname(path.resolve(opt.report)),{recursive:true});fs.writeFileSync(opt.report,JSON.stringify(report,null,2)+'\n');}
  console.log(JSON.stringify({status:report.status,report:opt.report,consumer:report.consumer,coverage:report.coverage,...report.summary}));
  process.exitCode=report.status==='PASS'?0:1;
  }finally{
    releaseLegacy?.();
    if(previousFull===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previousFull;
    if(previousSculpt===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previousSculpt;
  }
}

function selfTest(){
  const cubeGeometry=new THREE.BoxGeometry(2,2,2),cubePoints=Array.from({length:cubeGeometry.attributes.position.count},(_,i)=>V().fromBufferAttribute(cubeGeometry.attributes.position,i));
  const cube=new Surface('closed-cube',cubePoints,Array.from(cubeGeometry.index.array),{close:true});
  assert.equal(cube.inside(V()).inside,true,'closed interior is flesh');assert.equal(cube.inside(V(3,0,0)).inside,false,'outside stays outside');
  const cloth=new Surface('crossing-cloth',[V(2,0,0),V(-1.5,2,0),V(-1.5,-2,0)],[0,1,2]);
  assert(cloth.points.every(p=>!cube.inside(p).inside),'all three cloth vertices are outside');
  const face=cloth.faces[0],crossings=cube.overlaps(face.box).map(f=>triangleCrossing(face,f)).filter(Boolean);
  assert(crossings.length>0,'a face cuts flesh even though every vertex is outside');
  assert(sampleFace(face,.1).some(b=>cube.inside(pointAt(face,b)).inside),'interior face sampling also catches the crossing');
  const openIndex=Array.from(cubeGeometry.index.array).slice(0,-6),open=new Surface('open-cube',cubePoints,openIndex,{close:true});
  assert.equal(open.topology.capLoops.length,1,'real open boundary is identified');assert.equal(open.inside(V()).inside,true,'temporary orientation-correct cap restores inside classification');
  const openingRay=V(0,0,-2),openingDirection=V(0,0,1);
  assert(open.ray(openingRay,openingDirection,{caps:true})[0].distance<open.ray(openingRay,openingDirection)[0].distance,
    'diagnostic caps participate in inside tests but never substitute for a real skin hit');
  assert(openingBeforeSkin(open,openingRay,openingDirection,1.2,4),'a true boundary cap before skin identifies an opening exposure');
  assert.equal(openingBeforeSkin(open,openingRay,openingDirection,.9,4),null,'a cap behind exposed skin cannot forgive a penetration');
  const first=cubePoints.map(p=>p.clone().add(V(-.4,0,0))),second=cubePoints.map(p=>p.clone().add(V(.4,0,0))),cubeIndex=Array.from(cubeGeometry.index.array);
  const overlapping=new Surface('overlapping-closed-volumes',[...first,...second],[...cubeIndex,...cubeIndex.map(i=>i+first.length)],{close:true});
  assert.equal(overlapping.inside(V()).inside,true,'two overlapping tissue volumes must not cancel under even/odd parity');
  const origin=V(0,0,2),direction=V(0,0,-1),insideCloth=new Surface('inside-cloth',[V(-.8,-.8,.8),V(.8,-.8,.8),V(0,.8,.8)],[0,1,2]);
  assert(insideCloth.ray(origin,direction)[0].distance-cube.ray(origin,direction)[0].distance>.19,'exterior ray sees skin ahead of buried cloth');
  const outsideCloth=new Surface('outside-cloth',[V(-.8,-.8,1.01),V(.8,-.8,1.01),V(0,.8,1.01)],[0,1,2]);
  assert(outsideCloth.ray(origin,direction)[0].distance<cube.ray(origin,direction)[0].distance,'properly fitted cloth is met before skin');
  const smallCube=(name,size,z)=>{
    const g=new THREE.BoxGeometry(size,size,size),points=Array.from({length:g.attributes.position.count},(_,i)=>V().fromBufferAttribute(g.attributes.position,i).add(V(0,0,z)));
    return new Surface(name,points,Array.from(g.index.array),{close:true});
  };
  const adjacent={cloth:new Surface('top',[V(-.01,-.01,.0502),V(.01,-.01,.0502),V(0,.01,.0502)],[0,1,2]),
    skins:[smallCube('chest',.10,0),smallCube('head',.05,.055)]};
  const opt={spacing:.022,boundaryMargin:.003,tolerance:.001,maxCoverage:100};
  const adjacentResult=checkPose('adjacent-volume-control',adjacent,coverage(adjacent,opt),opt);
  assert.equal(adjacentResult.surfaceFitStatus,'REWORK','a point outside its nearest skin surface can still lie inside an adjacent tissue volume');
  assert(adjacentResult.maxOwnSurfacePenetration>.010,'depth is measured against containing tissue, not the closer outside component 0.2mm away');
  const bodyPart={positions:[0,0,0,1,0,0,0,1,0,0,0,.05,1,0,.05,0,1,.05],index:[0,1,2,3,4,5]},bridgePart={positions:[0,0,.061,1,0,.061,0,1,.061],index:[0,1,2]},
    bridgeBody=new Surface('chest',[V(),V(1,0,0),V(0,1,0),V(0,0,Math.fround(.05)),V(1,0,Math.fround(.05)),V(0,1,Math.fround(.05))],[0,1,2,3,4,5]),
    bridgeCloth=new Surface('bottom',[V(0,0,Math.fround(.061)),V(1,0,Math.fround(.061)),V(0,1,Math.fround(.061))],[0,1,2]),
    bridgeMap={bodyTrianglesInBlenderOrder:2,topFaces:[{sourceBodyFace:0,barycentric:[[1,0,0],[0,1,0],[0,0,1]],rim:false}]};
  assert.throws(()=>coverage({cloth:bridgeCloth,skins:[bridgeBody]},opt,bridgeMap),/authored reference envelope/,'unannotated over-50mm mapping still fails');
  bridgeMap.authoredReferenceOffset=makeReferenceOffsetContract(bodyPart,bridgePart,bridgeMap);
  assert(validateReferenceOffset(bridgeBody,bridgeCloth,bridgeMap).maximumMetres>.06,'measured and hashed textile bridge is valid provenance');
  assert(coverage({cloth:bridgeCloth,skins:[bridgeBody]},opt,bridgeMap).samples.length>0,'exactly authored non-rim bridges remain in coverage rather than being discarded as distant lining');
  const wrongMap=structuredClone(bridgeMap);wrongMap.topFaces[0].barycentric[0]=[.99,.01,0];
  assert.throws(()=>validateReferenceOffset(bridgeBody,bridgeCloth,wrongMap),/mappingSHA256/,'wrong source point fails even when the offset fits the declared envelope');
  const wrongBody=new Surface('chest',bridgeBody.points.map(p=>p.clone().addScalar(.0001)),bridgeBody.index);
  assert.throws(()=>validateReferenceOffset(wrongBody,bridgeCloth,bridgeMap),/bodyGeometrySHA256/,'wrong skin geometry is not accepted by a plausible envelope');
  const wrongBound=structuredClone(bridgeMap);wrongBound.authoredReferenceOffset.maximumMetres=.2;
  assert.throws(()=>validateReferenceOffset(bridgeBody,bridgeCloth,wrongBound),/all-corner measurement/,'inflated declared provenance bound is rejected');
  const floatingBodyPart={positions:bodyPart.positions.slice(0,9),index:[0,1,2]},floatingBody=new Surface('chest',bridgeBody.points.slice(0,3),[0,1,2]),floatingMap=structuredClone(bridgeMap);
  floatingMap.bodyTrianglesInBlenderOrder=1;floatingMap.authoredReferenceOffset=makeReferenceOffsetContract(floatingBodyPart,bridgePart,floatingMap);
  assert.throws(()=>coverage({cloth:bridgeCloth,skins:[floatingBody]},opt,floatingMap),/actual closest skin independently/,'a valid reference hash cannot excuse an arbitrarily floating garment');
  const morphSource={...floatingBodyPart,normal:[0,0,1,0,0,1,0,0,1],morphPosition:Array.from({length:4},()=>floatingBodyPart.positions),
    morphNormal:Array.from({length:4},()=>[0,0,1,0,0,1,0,0,1]),landmarks:{eye:[0,.1,.2]},neckProfile:{cut:-.235}};
  const rebuilt=partGeometry(morphSource);
  assert.equal(rebuilt.morphAttributes.normal.length,4,'raw source reconstruction preserves all absolute morph normals');
  assert.deepEqual(rebuilt.userData.landmarks,morphSource.landmarks);assert.deepEqual(rebuilt.userData.neckProfile,morphSource.neckProfile);
  console.log(JSON.stringify({status:'PASS',scope:'CPU geometric control cases',checks:['inside/outside','face crossing with all vertices outside','adaptive interior sampling','oriented open-boundary closure','caps excluded from real skin hits','true opening cap before skin','cap after skin does not forgive leak','overlapping tissue volumes remain inside','buried cloth exterior lead','true exterior cloth','adjacent tissue penetration despite positive nearest-surface clearance','unannotated far reference rejected','hashed measured textile bridge accepted as provenance only','authored bridges retained in ray coverage','wrong mapped source point rejected','wrong skin geometry rejected','inflated reference envelope rejected','floating shell rejected despite valid reference hashes','raw head morph normals and metadata preserved']}));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(process.argv.includes('--self-test'))selfTest();else await main();
}
export {Surface,triangleCrossing,checkPose,coverage,partGeometry,loadSource,selfTest,surfaces,physical,poseCases,
  referenceGeometryHash,referenceMappingHash,referenceOffsetMeasurement,makeReferenceOffsetContract,validateReferenceOffset};
