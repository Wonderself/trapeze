// Actual authored consumer proof, separate from the historical native factory.
// --prototype reports DIAGNOSTIC and cannot produce a qualified PASS.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL,fileURLToPath} from 'node:url';
const args=process.argv.slice(2), option=k=>args.find(v=>v.startsWith(k+'='))?.slice(k.length+1);
const root=path.resolve(option('--root')||fileURLToPath(new URL('../',import.meta.url))), prototype=args.includes('--prototype'),unpaired=args.includes('--unpaired-source'),diagnostic=prototype||unpaired;
const recordedSourceReplay=args.includes('--recorded-source-replay');
assert(!(prototype&&unpaired),'Choose one explicit diagnostic scope');
const masterRoot=path.resolve(option('--master-root')||root);
const read=f=>JSON.parse(fs.readFileSync(f,'utf8')), sha=b=>createHash('sha256').update(b).digest('hex');
const sourceFile=path.join(root,'game3d/src/data/original-cartoon-head.json');
const pack=read(sourceFile), profile=read(path.join(root,'game3d/src/data/active-head-profile.json'));
const freshFiles=args.filter(v=>v.startsWith('--fresh=')).map(v=>v.slice(8)), fresh={actors:{},sources:{}};
const exporterFile=new URL('./export_original_head.py',import.meta.url),exporterSHA256=sha(fs.readFileSync(exporterFile));
for(const file of freshFiles){const item=read(file);assert.equal(item.kind,'fresh-original-head-blender-export');assert.equal(item.numericEncoding,'native-float32-runtime-coordinate-positive-zero-v1');assert.equal(item.exporterSHA256,exporterSHA256,'Known independent exporter');assert.equal(item.sourceStatus,'SAVED_EDITABLE_MASTER');assert.equal(Object.keys(item.actors).length,1);Object.assign(fresh.actors,item.actors);Object.assign(fresh.sources,item.sources);}
assert.equal(profile.kind,'authored-cartoon-head-v1');assert.equal(profile.geometryMode,'authored-final');
assert.equal(profile.geometryAsset,'original-cartoon-head.json');assert(['original-cartoon-head-v1','original-cartoon-head-v2'].includes(pack.schema),'Known authored source encoding required');
if(pack.schema==='original-cartoon-head-v2')assert.equal(pack.geometryEncoding,'sparse-absolute-float32-v1');
if(prototype)assert.equal(pack.schema,'original-cartoon-head-v1','Prototype diagnosis uses explicit unencoded author source');
assert.deepEqual([...profile.actors].sort(),['claire','marc']);
if(!prototype){assert.equal(pack.sourceStatus,'SAVED_EDITABLE_MASTER');assert.equal(profile.sourceStatus,'SAVED_EDITABLE_MASTER');assert.equal(profile.diagnosticOnly,false,'Final profile must explicitly disable diagnostic-only mode');assert.equal(freshFiles.length,2,'Two independently fresh saved-master exports required');}
const {createHero}=await import(pathToFileURL(path.join(root,'game3d/src/player.js')).href);
const THREE=await import(pathToFileURL(path.join(root,'game3d/node_modules/three/build/three.module.js')).href);
const {geometricBoundary,geometricTopology}=await import(pathToFileURL(path.join(root,'tools/bright_human_geometry_metrics.mjs')).href);
const report={schema:1,kind:'actual-authored-cartoon-head-consumption',status:diagnostic?'DIAGNOSTIC':'PASS',
 sourceStatus:pack.sourceStatus,consumer:'actual createHero authored-final geometry, never historical sculpt deltas',
 toolSHA256:sha(fs.readFileSync(new URL(import.meta.url))),packSHA256:sha(fs.readFileSync(sourceFile)),characters:{},
 sourceVerification:{status:diagnostic?'NOT_QUALIFIED':'PASS',freshBlenderExportCount:freshFiles.length,exporterSHA256,freshExports:freshFiles.map(file=>({file,sha256:sha(fs.readFileSync(file))})),savedMasterHashesChecked:!prototype,pairedFullAndHistoricalReferenceChecked:!prototype&&!unpaired,
   replayMode:recordedSourceReplay?'recorded-source-replay':'authoring-export-verification',freshBlenderExecutedThisRun:false,
   sourceQualifier:recordedSourceReplay?'Pinned saved-master, independent native-export and exporter-tool hashes replayed; no fresh Blender execution claimed in CI':'Independent authoring-time Blender exports verified against the current saved masters; this verifier reads their outputs',
   pairedVerificationScope:'Real-master SHA256 and portable path equality; independent body geometry and historical-reference consumption remain mandatory separate FULL/historical gates',
   geometryOracle:prototype?'unencoded authored prototype':'independent fresh Blender native attributes; codec decoder is not the geometry oracle',installedSourceSchema:pack.schema},
 checks:['all source Float32 positions/normals/UV/index/material groups','four absolute face morphs and actual interpolation',
 ...(!prototype?['fresh independent Blender source equality']:[]),'stationary one-ring and protected cervical normals','actual neck boundary points/edges and coupled normals'],
 limits:['CPU geometry proof; native visual acceptance and actual globe lid tests are separate required checks']};
const arr=a=>Array.from(a), f32=a=>arr(new Float32Array(a));
const exact=(actual,expected,label)=>assert.deepEqual(arr(actual),f32(expected),label);
const xyz=(a,i)=>new THREE.Vector3().fromBufferAttribute(a,i);
function compareSource(left,right,label,encoded=false){
 for(const key of ['positions','normals','uvs'])assert.deepEqual(f32(left[key]),f32(right[key]),label+'/'+key+' fresh source bits');
 assert.deepEqual(left.indices,right.indices,label+' fresh source triangle order');assert.deepEqual(left.groups,right.groups,label+' fresh source groups');
 assert.equal(right.sourceDisplayBindPolicy,'exact-retained-native-part-display-bind-v1');assert.deepEqual(f32(left.displayMatrix),f32(right.displayMatrix),label+' exact retained source display/bind matrix');
 assert.equal(left.morphs.length,right.morphs.length);
 for(let k=0;k<left.morphs.length;k++){
  assert.equal(left.morphs[k].name,right.morphs[k].name);
  for(const key of ['positions','normals']){
   let values=left.morphs[k][key];
   if(encoded){
    const overrides=left.morphs[k][key==='positions'?'positionOverrides':'normalOverrides'];assert(Array.isArray(overrides)&&overrides.length%4===0);
    const table=new Map();let previous=-1;for(let offset=0;offset<overrides.length;offset+=4){const id=overrides[offset];assert(Number.isInteger(id)&&id>previous&&id<left[key].length/3);previous=id;const xyz=overrides.slice(offset+1,offset+4);assert(xyz.every(Number.isFinite));table.set(id,xyz);}
    values=f32(left[key]);for(const [id,xyz]of table)for(let a=0;a<3;a++)values[id*3+a]=Math.fround(xyz[a]);
   }
   assert.deepEqual(f32(values),f32(right.morphs[k][key]),label+'/'+k+'/'+key+' fresh source bits');
  }
 }
 if(left.landmarks){assert.deepEqual(left.landmarks,right.landmarks,label+' fresh source landmarks');assert.deepEqual(left.renderOptics,right.renderOptics);}
}
function stationaryNormals(g){
 const count=g.attributes.position.count, pos=g.attributes.position,n=g.attributes.normal, adjacent=Array.from({length:count},(_,i)=>new Set([i]));
 for(let i=0;i<g.index.count;i+=3){const tri=arr(g.index.array.slice(i,i+3));for(const id of tri)for(const other of tri)adjacent[id].add(other);}
 const coincident=new Map();for(let i=0;i<count;i++){const key=xyz(pos,i).toArray().map(v=>Math.round(v*1e6)).join(',');if(!coincident.has(key))coincident.set(key,[]);coincident.get(key).push(i);}
 const dependencies=Array(count);for(const group of coincident.values()){const all=new Set();for(const id of group)for(const neighbor of adjacent[id])all.add(neighbor);for(const id of group)dependencies[id]=[...all];}
 const result=[];
 for(let k=0;k<4;k++){
  const mp=g.morphAttributes.position[k],mn=g.morphAttributes.normal[k];let stationary=0,acting=0,actingNormalDifferences=0,protectedVertices=0;
  for(let id=0;id<count;id++){
   const same=dependencies[id].every(neighbor=>[0,1,2].every(a=>pos.array[neighbor*3+a]===mp.array[neighbor*3+a]));
   const normalSame=[0,1,2].every(a=>n.array[id*3+a]===mn.array[id*3+a]);
   if(same){stationary++;assert(normalSame,'Stationary complete active one-ring retains exact Basis normal');}else{acting++;if(!normalSame)actingNormalDifferences++;}
   if(pos.getY(id)<=-.221){protectedVertices++;for(let a=0;a<3;a++){assert.equal(pos.array[id*3+a],mp.array[id*3+a],'Protected actual cervical coordinates');assert.equal(n.array[id*3+a],mn.array[id*3+a],'Protected actual cervical normals');}}
  }
  assert(stationary>0&&acting>0&&actingNormalDifferences>0,'Every actual face morph has stationary and acting source-derived normals');assert(protectedVertices>0,'A real protected cervical band is required');
  result.push({index:k,stationaryOneRingVertices:stationary,actingVertices:acting,actingNormalDifferences,protectedVertices,stationaryNormalJumps:0,cervicalNormalJumps:0});
 }
 return result;
}
function uvSeams(g){
 const seen=new Map();let pairs=0,maximumNormalError=0;
 const positions=[g.attributes.position,...g.morphAttributes.position],normals=[g.attributes.normal,...g.morphAttributes.normal];
 for(let id=0;id<g.attributes.position.count;id++){
  for(const n of normals)assert(Math.abs(xyz(n,id).length()-1)<1e-4,'Every consumed absolute normal remains unit length');
  const key=xyz(g.attributes.position,id).toArray().join(',');
  if(!seen.has(key)){seen.set(key,id);continue;}const previous=seen.get(key);
  for(const p of positions)assert(xyz(p,id).distanceTo(xyz(p,previous))<1e-7,'Actual morph cannot open a spatial UV split');
  for(const n of normals){const error=xyz(n,id).distanceTo(xyz(n,previous));assert(error<1e-5,'Actual absolute normal cannot reopen a UV seam');maximumNormalError=Math.max(maximumNormalError,error);}
  pairs++;
 }
 assert(pairs>0,'Exercise real source UV splits');return{spatialDuplicatePairs:pairs,maximumNormalError,positionTolerance:1e-7,normalTolerance:1e-5};
}
function seam(hero){
 const g=hero.userData.face.geometry, chest=hero.userData.wardrobe.parts.find(m=>m.name==='Native chest');assert(chest,'Actual full chest required');const body=chest.geometry;
 const transform=new THREE.Matrix4().makeTranslation(0,1.23,0).scale(new THREE.Vector3(.62,.62,.62)),normalTransform=new THREE.Matrix3().getNormalMatrix(transform);
 const allBoundary=geometricBoundary(arr(g.attributes.position.array),arr(g.index.array));
 const cut=Math.min(...arr(g.attributes.position.array).filter((_,i)=>i%3===1));assert(Math.abs(cut+.235)<1e-7,'Versioned authored head retains the native cervical cut');
 const edgesAtCut=allBoundary.edges.filter(([a,b])=>Math.abs(g.attributes.position.getY(a)-cut)<1e-6&&Math.abs(g.attributes.position.getY(b)-cut)<1e-6);
 const boundary={edges:edgesAtCut,vertices:[...new Set(edgesAtCut.flat())]};assert(boundary.vertices.length>0&&boundary.edges.length>0,'Real active cut-ring geometry required');
 const mapping=new Map();let maximumDistance=0,maximumNormalError=0;
 for(const id of boundary.vertices){
  const p=xyz(g.attributes.position,id).applyMatrix4(transform);let best=-1,distance=Infinity;
  for(let j=0;j<body.attributes.position.count;j++){const d=p.distanceToSquared(xyz(body.attributes.position,j));if(d<distance){distance=d;best=j;}}
  assert(distance<4e-12,'Every actual active boundary point closes the real chest within 2um');mapping.set(id,best);maximumDistance=Math.max(maximumDistance,Math.sqrt(distance));
  const n=xyz(g.attributes.normal,id).applyMatrix3(normalTransform).normalize(),error=n.distanceTo(xyz(body.attributes.normal,best));assert(error<2e-7,'Actual active cervical normals match the real chest');maximumNormalError=Math.max(maximumNormalError,error);
 }
 const key=id=>xyz(body.attributes.position,id).toArray().join(','),edge=(a,b)=>[a,b].sort().join('|'),edges=new Set();
 for(let o=0;o<body.index.count;o+=3){const tri=arr(body.index.array.slice(o,o+3));for(let s=0;s<3;s++)edges.add(edge(key(tri[s]),key(tri[(s+1)%3])));}
 for(const [a,b]of boundary.edges)assert(edges.has(edge(key(mapping.get(a)),key(mapping.get(b)))),'Actual body contains every closing active boundary edge');
 const topology=geometricTopology(arr(g.attributes.position.array),arr(g.index.array));
 if(!prototype){
  assert.equal(topology.nonManifoldEdges,0,'Qualified active authored face has no nonmanifold geometric edges');assert.equal(topology.boundaries.length,3,'Versioned active authored face has exactly two eye apertures and one native neck opening');
  for(const loop of topology.boundaries)assert.deepEqual(loop.degreeRange,[2,2],'Each active aperture is a simple closed boundary');
  const upper=topology.boundaries.filter(loop=>loop.center[1]>cut+.05);assert.equal(upper.length,2);assert(upper[0].center[0]*upper[1].center[0]<0,'Actual active eye apertures lie on opposite face sides');
 }
 return{policy:'actual-cervical-cut-ring-v1',cut,matchedBoundaryVertices:mapping.size,geometricBoundaryEdges:boundary.edges.length,maximumDistance,maximumNormalError,positionTolerance:2e-6,normalTolerance:2e-7,
   noncervicalBoundaryVertices:allBoundary.vertices.length-boundary.vertices.length,wholeFaceTopology:topology};
}
for(const character of ['marc','claire']){
 const source=pack.sources?.[character],actor=pack.schema==='original-cartoon-head-v1'?pack.actors[character]:fresh.actors[character];assert(actor?.face&&actor?.hair);
 if(!prototype){
  assert(/^[a-f0-9]{64}$/.test(source?.blendSHA256||''));assert.equal(source.blendSHA256,fresh.sources[character]?.blendSHA256,'Active HEAD uses freshly exported master');
  const master=path.isAbsolute(source.blend)?source.blend:path.join(masterRoot,source.blend);assert.equal(sha(fs.readFileSync(master)),source.blendSHA256,'Saved active master SHA');
  if(!unpaired){
   const full=read(path.join(root,'game3d/src/data/human-sport.json')),old=read(path.join(root,'game3d/src/data/human-sculpt.json'));
   assert.equal(full.characters[character].source.blendSHA256,source.blendSHA256,'FULL and active HEAD have one current master');assert.equal((old.sources?.[character]||old.source)?.blendSHA256,source.blendSHA256,'Historical HEAD reference is re-exported from the same current master');
   assert.equal(full.characters[character].source.blend,source.blend,'FULL names the same actual saved master as active HEAD');assert.equal((old.sources?.[character]||old.source)?.blend,source.blend,'Historical HEAD reference names that same saved master');
  }
  for(const part of ['face','hair'])compareSource(pack.actors[character][part],fresh.actors[character][part],character+'/'+part,pack.schema==='original-cartoon-head-v2');
 }
 const hero=createHero(character);hero.updateMatrixWorld(true);const parts={face:hero.userData.face,hair:hero.userData.nativeHair},partReports={};
 for(const part of ['face','hair']){
  const mesh=parts[part],g=mesh.geometry,expected=actor[part],tag=g.userData.authoredHead;
  assert.equal(tag?.kind,'authored-cartoon-head-v1');assert.equal(tag.geometryMode,'authored-final');assert.equal(tag.character,character);assert.equal(tag.part,part);assert.equal(tag.sourceSHA256,source?.blendSHA256||null);
  for(const [name,key]of [['position','positions'],['normal','normals'],['uv','uvs']])exact(g.attributes[name].array,expected[key],character+'/'+part+'/'+name+' exact authored source');
  assert.deepEqual(arr(g.index.array),expected.indices);assert.deepEqual(g.groups,expected.groups);assert.equal(g.drawRange.start,0);assert.equal(g.drawRange.count,Infinity);
  assert.equal(g.morphTargetsRelative,false);assert.equal(g.morphAttributes.position.length,expected.morphs.length);assert.equal(g.morphAttributes.normal.length,expected.morphs.length);
  for(let k=0;k<expected.morphs.length;k++){
   exact(g.morphAttributes.position[k].array,expected.morphs[k].positions,'Source absolute morph positions');exact(g.morphAttributes.normal[k].array,expected.morphs[k].normals,'Source absolute morph normals');
   for(const weight of [0,.25,.5,1]){mesh.morphTargetInfluences.fill(0);mesh.morphTargetInfluences[k]=weight;for(let i=0;i<g.attributes.position.count;i++){const result=mesh.getVertexPosition(i,new THREE.Vector3()),base=xyz(g.attributes.position,i),target=xyz(g.morphAttributes.position[k],i);assert(result.distanceTo(base.lerp(target,weight))<3e-8,'Actual getVertexPosition interpolates the absolute source');}}
  }
  mesh.morphTargetInfluences.fill(0);
  partReports[part]={vertices:g.attributes.position.count,triangles:g.index.count/3,morphs:expected.morphs.map(m=>m.name),groups:g.groups,sourceSHA256:tag.sourceSHA256,exactSourceAttributes:true,normalPolicy:expected.normalPolicy||null,normalSource:expected.normalSource||null};
 }
 assert.deepEqual(parts.face.geometry.userData.landmarks,actor.face.landmarks);assert.deepEqual(parts.face.geometry.userData.renderOptics,actor.face.renderOptics);
 const g=parts.face.geometry;for(const key of ['facePigmentation','skinSurfaceResponse'])assert.equal(g.userData[key].sourceSHA256,source?.blendSHA256||null,'Generated surface data follows active master');
 report.characters[character]={source:source||null,parts:partReports,uvSeams:uvSeams(g),stationaryNormals:stationaryNormals(g),headSeam:seam(hero)};
}
const out=option('--report');if(out){assert(!fs.existsSync(out),'Write a fresh report');fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify(report));
