// Counterfactual TOP-only CPU weight sweep. No asset or source .blend is written.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const BASE='/workspace/trapeze-evidence/bright-human/wave-02/candidate-05c-native-wrist-bind';
const OUT='/workspace/trapeze-evidence/bright-human/wave-02/axilla-weights-study';
const SNAPSHOT=path.join(OUT,'runtime-snapshot');
const {createHero,poseHero}=await import(pathToFileURL(path.join(SNAPSHOT,'game3d/src/player.js')));
const {Surface,surfaces,physical,poseCases,coverage,checkPose}=await import(pathToFileURL(path.join(SNAPSHOT,'tools/bright_fit_checks.mjs')));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const opt={coefs:[0,.25,.5,.75,1,1.25,1.5,2,3],full:[],rules:[],screen:true,screenAll:false,maskName:'broad'};
for(const arg of process.argv.slice(2)){
  if(arg.startsWith('--coefficients='))opt.coefs=arg.slice(15).split(',').map(Number);
  else if(arg.startsWith('--full='))opt.full=arg.slice(7).split(',').map(Number);
  else if(arg.startsWith('--rule='))opt.rules=arg.slice(7).split(',').map(Number);
  else if(arg==='--no-screen')opt.screen=false;
  else if(arg==='--screen-all')opt.screenAll=true;
  else if(arg.startsWith('--mask='))opt.maskName=arg.slice(7);
  else throw Error('Unknown argument '+arg);
}
const allowed=[0,.25,.5,.75,1,1.25,1.3,1.35,1.4,1.45,1.5,2,3];
assert([...opt.coefs,...opt.full,...opt.rules].every(x=>allowed.includes(x)),'Declared sweep coefficients only');
assert(['broad','narrow'].includes(opt.maskName));
const suffix=opt.maskName==='broad'?'':`-${opt.maskName}`;
const plateau=opt.maskName==='broad'?[.04,.045,.034]:[.020,.015,.012];
const outerRadius=opt.maskName==='broad'?[.09,.10,.075]:[.050,.040,.030];
const input=JSON.parse(fs.readFileSync(`${BASE}/weight-study/inputs.json`));
// The handed-off study itself is provenance, never executable/mutated here.
const frozenPath=file=>file.startsWith(ROOT+'/')?path.join(SNAPSHOT,path.relative(ROOT,file)):file;
for(const[file,expected]of Object.entries(input.files))assert.equal(sha(fs.readFileSync(frozenPath(file))),expected,'Frozen input changed: '+frozenPath(file));
const packBytes=fs.readFileSync(input.full),pack=JSON.parse(packBytes),actor=pack.characters.marc;
const fitBytes=fs.readFileSync(input.fitMap),fitMap=JSON.parse(fitBytes);
assert.equal(actor.source.blendSHA256,'6291d2746875f2309457f618805db555f47fc430b1c9cd28e387f1f7c21c54e6');
globalThis.__TRAPEZE_SCULPT_DISABLED__=false;
globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=false;
const hero=createHero('marc'),part=Object.fromEntries(hero.userData.wardrobe.parts.map(m=>[m.name.replace('Native ',''),m]));
const top=part.top,body=part.chest,bottom=part.bottom;
assert.equal(hero.userData.wardrobe.authoredSource.blendSHA256,actor.source.blendSHA256,'Actual authored eight-helper render rig');
for(const[name,mesh]of Object.entries(part))for(const[attr,key]of[['position','positions'],['normal','normal'],['uv','uv'],['skinIndex','skinIndex'],['skinWeight','skinWeight']])
  assert.deepEqual(Array.from(mesh.geometry.attributes[attr].array),actor[name][key],'Exact installed candidate '+name+'/'+attr);
const settings={spacing:.022,boundaryMargin:.003,tolerance:.001,maxCoverage:1600,full:false};
const hashGeometry=mesh=>sha(JSON.stringify(Object.fromEntries([...Object.entries(mesh.geometry.attributes).map(([k,a])=>[k,Array.from(a.array)]),['index',Array.from(mesh.geometry.index.array)]])));
const bodyHash=hashGeometry(body),bottomHash=hashGeometry(bottom),topHash=hashGeometry(top),topPositionsHash=sha(top.geometry.attributes.position.array),
  oldWeights=new Float32Array(top.geometry.attributes.skinWeight.array),ids=top.geometry.attributes.skinIndex.array,index=Array.from(top.geometry.index.array);
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const mask=p=>(1-smooth(plateau[0],outerRadius[0],Math.abs(Math.abs(p[0])-.2417)))*(1-smooth(plateau[1],outerRadius[1],Math.abs(p[1]-.8698)))*(1-smooth(plateau[2],outerRadius[2],Math.abs(p[2]-.0825)));
const reference=Array(top.geometry.attributes.position.count).fill(null),rimVertices=new Set();
for(let face=0;face<fitMap.topFaces.length;face++){
  const map=fitMap.topFaces[face],bodyIDs=Array.from(body.geometry.index.array.slice(map.sourceBodyFace*3,map.sourceBodyFace*3+3));
  for(let k=0;k<3;k++){
    const vertex=index[face*3+k],p=[0,1,2].map(axis=>map.barycentric[k].reduce((sum,w,j)=>sum+w*body.geometry.attributes.position.array[bodyIDs[j]*3+axis],0));
    if(reference[vertex])assert(Math.hypot(...p.map((x,j)=>x-reference[vertex][j]))<5e-7,'Single coherent rest-body provenance');else reference[vertex]=p;
    if(map.rim)rimVertices.add(vertex);
  }
}
assert(reference.every(Boolean));
const bind=surfaces(hero,null,{bind:true}),probes=coverage(bind,settings,fitMap);
const cache=[];
function cachePose(name){
  top.skeleton.update();
  const actual=surfaces(hero,null),matrices=top.skeleton.bones.map((bone,i)=>top.matrixWorld.clone().multiply(top.bindMatrixInverse).multiply(bone.matrixWorld).multiply(top.skeleton.boneInverses[i]).multiply(top.bindMatrix));
  const weighted=weights=>{
    const p=top.geometry.attributes.position;
    return Array.from({length:p.count},(_,i)=>{
      const rest=V().fromBufferAttribute(p,i),point=V();
      for(let k=0;k<4;k++)if(weights[i*4+k]>0)point.addScaledVector(rest.clone().applyMatrix4(matrices[ids[i*4+k]]),weights[i*4+k]);
      return point;
    });
  };
  const calculated=weighted(oldWeights),error=Math.max(...calculated.map((p,i)=>p.distanceTo(actual.cloth.points[i])));
  assert(error<1e-12,'Cached real LBS must equal actual SkinnedMesh.getVertexPosition');
  const item={name,skins:actual.skins,weighted,physicalHash:sha(JSON.stringify(physical(hero))),baselineCloth:actual.cloth,cacheError:error};cache.push(item);return item;
}
function applyPose(pose){
  if(pose.openFrom){
    poseHero(hero,1,'fly',0,{phase:'apex',com:V(2,3,0),flightT:.5,duration:2.3,figure:{type:pose.openFrom,phase:'active',age:.45,fold:.8,pitch:.5,twist:.9}});
    pose.context.openingPose=structuredClone(hero.userData.motionState);pose.context.figure.openingPose=pose.context.openingPose;
  }
  poseHero(hero,pose.time,pose.state,0,pose.context);hero.updateMatrixWorld(true);
  const before=sha(JSON.stringify(physical(hero)));hero.userData.wardrobe.refresh(hero.userData.motionState);hero.updateMatrixWorld(true);
  assert.equal(sha(JSON.stringify(physical(hero))),before,'No render refresh affects proxy');
}
for(const pose of poseCases(settings)){applyPose(pose);cachePose(pose.name);}
for(const filename of['native-trouser-panels.json']){
  const fixture=JSON.parse(fs.readFileSync(path.join(SNAPSHOT,'game3d/test/fixtures',filename)));
  for(const frame of fixture.frames){
    hero.rotation.set(0,frame.rootYaw,frame.rootRotation);hero.position.fromArray(frame.root);
    poseHero(hero,frame.t,'fly',0,{phase:'apex',com:frame.com,figurePose:frame.pose,figure:{type:frame.type,phase:'active',age:0,pitch:frame.pose.pitch,twist:frame.pose.twist}});
    hero.updateMatrixWorld(true);const before=sha(JSON.stringify(physical(hero)));hero.userData.wardrobe.refresh(frame.pose);hero.updateMatrixWorld(true);
    assert.equal(sha(JSON.stringify(physical(hero))),before);cachePose(filename+':'+frame.frame);
  }
}
assert.equal(cache.length+1,19,'Same nineteen poses as the frozen exterior fit harness');
function weightsFor(coefficient){
  const weights=new Float32Array(oldWeights),bounds=new THREE.Box3(),result={coefficient,affectedVertices:0,maskVertices:0,protectedRimVertices:0,clampedVertices:0,skippedNoArm:0,skippedNoDonor:0,maxWeightSumError:0,maxWeightDelta:0};
  for(let vertex=0;vertex<reference.length;vertex++){
    const m=mask(reference[vertex]);if(m===0)continue;result.maskVertices++;
    if(rimVertices.has(vertex)){result.protectedRimVertices++;continue;}
    const arm=reference[vertex][0]<0?3:6,clav=reference[vertex][0]<0?15:16;
    const slots={};for(let k=0;k<4;k++)if(oldWeights[vertex*4+k]>0)slots[ids[vertex*4+k]]=k;
    if(slots[arm]===undefined){result.skippedNoArm++;continue;}
    const wArm=oldWeights[vertex*4+slots[arm]],wTorso=slots[1]===undefined?0:oldWeights[vertex*4+slots[1]],wClav=slots[clav]===undefined?0:oldWeights[vertex*4+slots[clav]],donors=wTorso+wClav;
    if(donors<=1e-12){result.skippedNoDonor++;continue;}
    const requested=wArm*(1+(coefficient-1)*m),nextArm=Math.max(0,Math.min(wArm+donors,requested)),nextDonors=donors+wArm-nextArm;
    if(nextArm!==requested)result.clampedVertices++;
    weights[vertex*4+slots[arm]]=nextArm;
    if(slots[1]!==undefined)weights[vertex*4+slots[1]]=nextDonors*wTorso/donors;
    if(slots[clav]!==undefined)weights[vertex*4+slots[clav]]=nextDonors*wClav/donors;
    if([0,1,2,3].some(k=>weights[vertex*4+k]!==oldWeights[vertex*4+k])){result.affectedVertices++;bounds.expandByPoint(V(...reference[vertex]));}
  }
  for(let vertex=0;vertex<reference.length;vertex++){
    let sum=0,positive=0;const arm=reference[vertex][0]<0?3:6,clav=reference[vertex][0]<0?15:16;
    for(let k=0;k<4;k++){
      const j=vertex*4+k,w=weights[j];sum+=w;if(w>0)positive++;assert(w>=0);
      if(![1,arm,clav].includes(ids[j])||mask(reference[vertex])===0||rimVertices.has(vertex))assert.equal(w,oldWeights[j],'Protected weights exact');
      result.maxWeightDelta=Math.max(result.maxWeightDelta,Math.abs(w-oldWeights[j]));
    }
    assert(positive<=4);result.maxWeightSumError=Math.max(result.maxWeightSumError,Math.abs(sum-1));
  }
  assert(result.maxWeightSumError<1e-6);result.changedBodyRestBounds=bounds.isEmpty()?null:{min:bounds.min.toArray(),max:bounds.max.toArray()};
  result.skinWeightsSHA256=sha(weights);return {weights,result};
}
function nearestRay(skins,origin,direction,far){return skins.flatMap(s=>s.ray(origin,direction,{far})).sort((a,b)=>a.distance-b.distance)[0];}
function boundaryDistance(cloth,point){let min=Infinity;for(const[a,b]of cloth.boundary)min=Math.min(min,new THREE.Line3(a,b).closestPointToPoint(point,true,V()).distanceTo(point));return min;}
// Identical exterior-support, occlusion and opening rules as fitcore. Only the
// expensive inside/intersection diagnostics are deferred to finalist evaluation.
function exteriorOnly(current){
  const exteriorBounds=new THREE.Box3();for(const skin of current.skins)exteriorBounds.union(skin.tree.box);
  const exteriorSpan=exteriorBounds.getSize(V()).length(),byName=Object.fromEntries(current.skins.map(s=>[s.name,s]));
  const result={coverageRays:0,visibleSkinLeads:0,missingClothRays:0,occludedCoverageRays:0,openingEdgeExposure:0,maxVisibleSkinLead:0,failures:[]};
  for(let id=0;id<probes.samples.length;id++){
    const probe=probes.samples[id],face=byName[probe.skin].faceByID.get(probe.skinFace),point=V().addScaledVector(face.a,probe.skinBary[0]).addScaledVector(face.b,probe.skinBary[1]).addScaledVector(face.c,probe.skinBary[2]);
    const normal=face.normal,direction=normal.clone().negate(),support=['x','y','z'].reduce((sum,a)=>sum+((normal[a]>=0?exteriorBounds.max[a]:exteriorBounds.min[a])-point[a])*normal[a],0);
    const distance=Math.max(.10,support+.03),origin=point.clone().addScaledVector(normal,distance),far=distance+exteriorSpan+.10;
    assert(!exteriorBounds.containsPoint(origin));const skinHit=nearestRay(current.skins,origin,direction,far),clothHit=current.cloth.ray(origin,direction,{far})[0];result.coverageRays++;
    if(!skinHit||skinHit.point.distanceTo(point)>.003){result.occludedCoverageRays++;continue;}
    const edgeDistance=boundaryDistance(current.cloth,point),openingAllowance=Math.abs(probe.bindClearance)+settings.boundaryMargin;
    if(!clothHit&&edgeDistance<=openingAllowance){result.openingEdgeExposure++;continue;}
    if(!clothHit){result.missingClothRays++;result.failures.push({probe:id,kind:'missing',skinFace:probe.skinFace,clothFace:probe.clothFace});continue;}
    const lead=clothHit.distance-skinHit.distance;
    if(lead>settings.tolerance&&edgeDistance<=openingAllowance){result.openingEdgeExposure++;continue;}
    if(lead>settings.tolerance){result.visibleSkinLeads++;result.maxVisibleSkinLead=Math.max(result.maxVisibleSkinLead,lead);result.failures.push({probe:id,kind:'skinLead',skinFace:probe.skinFace,clothFace:probe.clothFace,lead});}
  }
  return result;
}
const source={file:input.full,sha256:sha(packBytes),blend:actor.source,head:{file:input.head,sha256:sha(fs.readFileSync(input.head))},fitMap:{file:input.fitMap,sha256:sha(fitBytes)},
  handedOffConfigSHA256:sha(fs.readFileSync(`${BASE}/weight-study/inputs.json`)),harnessCodeSHA256:sha(fs.readFileSync(path.join(SNAPSHOT,'tools/bright_fit_checks.mjs'))),toolSHA256:sha(fs.readFileSync(fileURLToPath(import.meta.url))),
  snapshotRoot:SNAPSHOT,snapshotManifestSHA256:sha(fs.readFileSync(path.join(OUT,'runtime-snapshot-manifest.json')))};
const maskDefinition={point:'exact BODY rest point obtained through sourceBodyFace and per-corner barycentrics from fit-map',center:[.2417,.8698,.0825],mirroredX:true,
  name:opt.maskName,plateau,outerRadius,falloff:'product(1-smoothstep(plateau,outer,absolute coordinate difference))',
  protected:'Every vertex belonging to a true source lining/rim face is unchanged; all outside-mask, HEAD and unrelated influences exact.'};
fs.mkdirSync(OUT,{recursive:true});
function write(file,value){const target=path.join(OUT,file);assert(!fs.existsSync(target),'Immutable result already exists: '+target);fs.writeFileSync(target,JSON.stringify(value,null,2)+'\n');}
if(opt.screen){
  const screenCache=opt.screenAll?cache:cache.filter(c=>['pike-0.45','native-trouser-panels.json:17','native-trouser-panels.json:139','native-trouser-panels.json:178'].includes(c.name));
  const rows=[];
  for(const coefficient of opt.coefs){
    const{weights,result}=weightsFor(coefficient),poses=screenCache.map(c=>({name:c.name,...exteriorOnly({skins:c.skins,cloth:coefficient===1?c.baselineCloth:new Surface('top',c.weighted(weights),index)})}));
    const summary={visibleSkinLeads:poses.reduce((n,p)=>n+p.visibleSkinLeads,0),missingClothRays:poses.reduce((n,p)=>n+p.missingClothRays,0),maxVisibleSkinLead:Math.max(...poses.map(p=>p.maxVisibleSkinLead))};
    const row={coefficient,weightChange:result,summary,poses};rows.push(row);write(`screen-coef-${coefficient}${suffix}.json`,{schema:1,kind:'in-memory-axilla-TOP-weight-screen',source,maskDefinition,...row});
    console.log(JSON.stringify({stage:'screen',coefficient,affected:result.affectedVertices,...summary}));
  }
  const sweepSuffix=opt.coefs.join(',')==='0,0.25,0.5,0.75,1,1.25,1.5,2,3'?'':`-coefs-${opt.coefs.join('_')}`;
  write(`screen-summary${suffix}${sweepSuffix}.json`,{schema:1,kind:'in-memory-axilla-weight-screen-summary',source,maskDefinition,rows,
    disclaimer:'Exterior-screen results do not approve fit. Full nineteen-pose checkPose includes body penetration, crossings, contacts and proxy witnesses.'});
}
for(const coefficient of opt.full){
  const{weights,result}=weightsFor(coefficient),report={schema:1,kind:'in-memory-axilla-TOP-weight-full-fit',source,maskDefinition,coefficient,weightChange:result,poses:[],physicalStatus:'PASS',
    bodyAttributesSHA256:bodyHash,bottomAttributesSHA256:bottomHash,topPositionsSHA256:topPositionsHash,maxLBSCacheError:Math.max(...cache.map(c=>c.cacheError)),
    scope:'Study only. Rule must be authored in a new .blend, exported and tested before acceptance; no runtime/candidate JSON is written.'};
  report.poses.push(checkPose('bind',bind,probes,settings));
  for(const c of cache){
    const current={skins:c.skins,cloth:coefficient===1?c.baselineCloth:new Surface('top',c.weighted(weights),index)};
    const measured=checkPose(c.name,current,probes,settings);report.poses.push({...measured,posePhysicalSHA256:c.physicalHash});
    console.log(JSON.stringify({stage:'full-pose',coefficient,pose:c.name,exterior:measured.visibleSkinLeads,missing:measured.missingClothRays,maxOwn:measured.maxOwnSurfacePenetration}));
  }
  report.summary={poses:report.poses.length,visibleSkinLeads:report.poses.reduce((n,p)=>n+p.visibleSkinLeads,0),missingClothRays:report.poses.reduce((n,p)=>n+p.missingClothRays,0),
    maxVisibleSkinLead:Math.max(...report.poses.map(p=>p.maxVisibleSkinLead)),maxOwnSurfacePenetration:Math.max(...report.poses.map(p=>p.maxOwnSurfacePenetration)),
    localSurfaceCrossings:report.poses.reduce((n,p)=>n+p.localSurfaceCrossings,0),selfContactCrossings:report.poses.reduce((n,p)=>n+p.selfContactCrossings,0),
    status:report.poses.some(p=>p.status==='REWORK')?'REWORK':report.poses.some(p=>p.status==='INCOMPLETE')?'INCOMPLETE':'PASS'};
  write(`full-coef-${coefficient}${suffix}.json`,report);console.log(JSON.stringify({stage:'full-complete',coefficient,...report.summary}));
}
for(const coefficient of opt.rules){
  const {weights,result}=weightsFor(coefficient),vertices=[];
  for(let vertex=0;vertex<reference.length;vertex++)if([0,1,2,3].some(k=>weights[vertex*4+k]!==oldWeights[vertex*4+k]))vertices.push({runtimeVertex:vertex,
    sourceBodyRestPoint:reference[vertex],mask:mask(reference[vertex]),skinIndex:Array.from(ids.slice(vertex*4,vertex*4+4)),
    before:Array.from(oldWeights.slice(vertex*4,vertex*4+4)),after:Array.from(weights.slice(vertex*4,vertex*4+4))});
  write(`rule-coef-${coefficient}${suffix}.json`,{schema:1,kind:'diagnostic-TOP-weight-rule-not-a-model-patch',source,coefficient,maskDefinition,weightChange:result,
    formula:'armNext=clamp(armOld*(1+(coefficient-1)*mask),0,armOld+torsoOld+clavicleOld); donorNext=torsoOld+clavicleOld+armOld-armNext; torsoNext=donorNext*torsoOld/donors; clavicleNext=donorNext*clavicleOld/donors. All other weights exact. Preserve source lining/rim vertices.',
    verdict:'REWORK as a standalone change; exterior coverage improved, but new local cloth penetrations exist. Source-authoring proposal for further fit work only, never an approved runtime pack.',vertices});
}
assert.equal(hashGeometry(body),bodyHash);assert.equal(hashGeometry(bottom),bottomHash);assert.equal(sha(top.geometry.attributes.position.array),topPositionsHash);
assert.equal(hashGeometry(top),topHash,'Counterfactual cached surfaces must not mutate any actual TOP attribute');
assert.deepEqual(top.geometry.attributes.skinWeight.array,oldWeights,'No experiment changed even the in-memory hero weights');
for(const[file,expected]of Object.entries(input.files))assert.equal(sha(fs.readFileSync(frozenPath(file))),expected,'Frozen snapshot, source and harness unchanged');
