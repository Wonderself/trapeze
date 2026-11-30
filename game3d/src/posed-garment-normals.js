// True posed-surface normals for explicitly bound FULL garments.
// Render-only: source normals/positions/weights and physical frames stay immutable.
import * as T from 'three';
import configuration from './data/posed-garment-normal-groups.json' with {type:'json'};
export class PoseNormalCache {
 constructor({positions,normal,index,skinIndex,skinWeight,normalGroup,boneCount}){
  Object.assign(this,{positions,normal,index,skinIndex,skinWeight,normalGroup,boneCount});this.count=positions.length/3;this.groups=0;for(const id of normalGroup)this.groups=Math.max(this.groups,id+1);
  this.posedPosition=new Float32Array(positions.length);this.poseNormal=Float32Array.from(normal);this.bindGeo=new Float64Array(normal.length);this.accumulator=new Float64Array(this.groups*3);this.fallback=Float64Array.from(normal);this.components=new Float64Array(normal.length);
  this.edgeFrom=new Int32Array(this.groups).fill(-1);this.edgeTo=new Int32Array(this.groups).fill(-1);this.secondFrom=new Int32Array(this.groups).fill(-1);this.secondTo=new Int32Array(this.groups).fill(-1);this.bindTangent=new Float64Array(this.groups*3);this.secondOrientation=new Float64Array(this.groups*2);this.tangentScratch=new Float64Array(3);
  this.transforms=Array.from({length:boneCount},()=>new T.Matrix4());this.bind=new T.Matrix4();this.inverse=new T.Matrix4();this.bone=new T.Matrix4();this.zeroCofactors=0;this.zeroGeometricGroups=0;this.invalidFinalNormals=0;this.tangentFallbacks=0;
  this.geometric(positions,this.bindGeo);const score=new Float64Array(this.groups);this.minimumBindSourceDot=1;
  const edge=(from,to,secondary=false)=>{const g=normalGroup[from],o=from*3,k=to*3,nx=this.bindGeo[o],ny=this.bindGeo[o+1],nz=this.bindGeo[o+2];let x=positions[k]-positions[o],y=positions[k+1]-positions[o+1],z=positions[k+2]-positions[o+2],along=x*nx+y*ny+z*nz;x-=along*nx;y-=along*ny;z-=along*nz;let value=x*x+y*y+z*z;
   if(secondary){const t=g*3,tx=this.bindTangent[t],ty=this.bindTangent[t+1],tz=this.bindTangent[t+2],cx=y*tz-z*ty,cy=z*tx-x*tz,cz=x*ty-y*tx;value=cx*cx+cy*cy+cz*cz;}
   if(value>score[g]){score[g]=value;if(secondary){this.secondFrom[g]=from;this.secondTo[g]=to;}else{this.edgeFrom[g]=from;this.edgeTo[g]=to;}}};
  for(let i=0;i<index.length;i+=3)for(let k=0;k<3;k++){edge(index[i+k],index[i+(k+1)%3]);edge(index[i+k],index[i+(k+2)%3]);}
  for(let g=0;g<this.groups;g++){let from=this.edgeFrom[g],to=this.edgeTo[g],rep=from;if(rep<0){rep=normalGroup.indexOf(g);from=rep;to=rep;}const o=rep*3,nx=this.bindGeo[o],ny=this.bindGeo[o+1],nz=this.bindGeo[o+2],v=this.tangent(positions,from,to,nx,ny,nz);this.bindTangent.set(v,g*3);}
  score.fill(0);for(let i=0;i<index.length;i+=3)for(let k=0;k<3;k++){edge(index[i+k],index[i+(k+1)%3],true);edge(index[i+k],index[i+(k+2)%3],true);}
  for(let g=0;g<this.groups;g++){const from=this.secondFrom[g],to=this.secondTo[g],o=from*3,t=g*3;if(from<0)continue;const nx=this.bindGeo[o],ny=this.bindGeo[o+1],nz=this.bindGeo[o+2],q=this.tangent(positions,from,to,nx,ny,nz),tx=this.bindTangent[t],ty=this.bindTangent[t+1],tz=this.bindTangent[t+2];this.secondOrientation[g*2]=q[0]*tx+q[1]*ty+q[2]*tz;this.secondOrientation[g*2+1]=q[0]*(ny*tz-nz*ty)+q[1]*(nz*tx-nx*tz)+q[2]*(nx*ty-ny*tx);}
  for(let v=0;v<this.count;v++){const o=v*3,g=normalGroup[v]*3,nx=this.bindGeo[o],ny=this.bindGeo[o+1],nz=this.bindGeo[o+2],tx=this.bindTangent[g],ty=this.bindTangent[g+1],tz=this.bindTangent[g+2],bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx,nl=Math.hypot(normal[o],normal[o+1],normal[o+2]);
   this.components[o]=(normal[o]*tx+normal[o+1]*ty+normal[o+2]*tz)/nl;this.components[o+1]=(normal[o]*bx+normal[o+1]*by+normal[o+2]*bz)/nl;this.components[o+2]=(normal[o]*nx+normal[o+1]*ny+normal[o+2]*nz)/nl;this.minimumBindSourceDot=Math.min(this.minimumBindSourceDot,this.components[o+2]);}
  this.bytes=this.posedPosition.byteLength+this.poseNormal.byteLength+this.bindGeo.byteLength+this.accumulator.byteLength+this.fallback.byteLength+this.components.byteLength+this.bindTangent.byteLength+this.secondOrientation.byteLength+this.tangentScratch.byteLength+this.groups*16+normalGroup.byteLength+boneCount*16*8;
 }
 tangent(p,from,to,nx,ny,nz){const out=this.tangentScratch;let x=0,y=0,z=0;if(from>=0&&to>=0){const o=from*3,k=to*3;x=p[k]-p[o];y=p[k+1]-p[o+1];z=p[k+2]-p[o+2];const d=x*nx+y*ny+z*nz;x-=d*nx;y-=d*ny;z-=d*nz;}const len=Math.hypot(x,y,z);if(len>1e-15&&Number.isFinite(len)){out[0]=x/len;out[1]=y/len;out[2]=z/len;}else out.fill(0);return out;}
 materialTangent(p,g,nx,ny,nz){let q=this.tangent(p,this.edgeFrom[g],this.edgeTo[g],nx,ny,nz);if(q[0]||q[1]||q[2])return q;
  this.tangentFallbacks++;q=this.tangent(p,this.secondFrom[g],this.secondTo[g],nx,ny,nz);if(q[0]||q[1]||q[2]){const x=q[0],y=q[1],z=q[2],c=this.secondOrientation[g*2],s=this.secondOrientation[g*2+1];q[0]=c*x-s*(ny*z-nz*y);q[1]=c*y-s*(nz*x-nx*z);q[2]=c*z-s*(nx*y-ny*x);}return q;
 }
 geometric(p,out){const a=this.accumulator,g=this.normalGroup,ix=this.index;a.fill(0);
  for(let f=0;f<ix.length;f+=3){const ia=ix[f]*3,ib=ix[f+1]*3,ic=ix[f+2]*3,ux=p[ib]-p[ia],uy=p[ib+1]-p[ia+1],uz=p[ib+2]-p[ia+2],vx=p[ic]-p[ia],vy=p[ic+1]-p[ia+1],vz=p[ic+2]-p[ia+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,len=Math.hypot(nx,ny,nz);if(!(len>0)||!Number.isFinite(len))continue;
   for(let k=0;k<3;k++){const i=ix[f+k]*3,j=ix[f+(k+1)%3]*3,h=ix[f+(k+2)%3]*3,x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2],xx=p[h]-p[i],yy=p[h+1]-p[i+1],zz=p[h+2]-p[i+2],angle=Math.atan2(Math.hypot(y*zz-z*yy,z*xx-x*zz,x*yy-y*xx),x*xx+y*yy+z*zz),o=g[ix[f+k]]*3;a[o]+=nx/len*angle;a[o+1]+=ny/len*angle;a[o+2]+=nz/len*angle;}}
  for(let v=0;v<this.count;v++){const k=g[v]*3,o=v*3,len=Math.hypot(a[k],a[k+1],a[k+2]);if(!(len>0)||!Number.isFinite(len)){this.zeroGeometricGroups++;const f=this.fallback,l=Math.hypot(f[o],f[o+1],f[o+2])||1;out[o]=f[o]/l;out[o+1]=f[o+1]/l;out[o+2]=f[o+2]/l;}else{out[o]=a[k]/len;out[o+1]=a[k+1]/len;out[o+2]=a[k+2]/len;}}
 }
 update({palette,bindMatrix,bindMatrixInverse}){this.bind.fromArray(bindMatrix);this.inverse.fromArray(bindMatrixInverse);let stationary=true;
  for(let b=0;b<this.boneCount;b++){const e=this.transforms[b].multiplyMatrices(this.inverse,this.bone.fromArray(palette,b*16)).multiply(this.bind).elements;for(let j=0;j<16;j++)if(Math.abs(e[j]-(j%5===0?1:0))>1e-12)stationary=false;}
  if(stationary){this.posedPosition.set(this.positions);this.poseNormal.set(this.normal);return this.poseNormal;}
  const p=this.positions,si=this.skinIndex,sw=this.skinWeight,posed=this.posedPosition;
  for(let v=0;v<this.count;v++){const o=v*3,k=v*4,x=p[o],y=p[o+1],z=p[o+2];let px=0,py=0,pz=0,fx=0,fy=0,fz=0;for(let j=0;j<4;j++){const w=sw[k+j];if(!w)continue;const m=this.transforms[si[k+j]].elements;px+=w*(m[0]*x+m[4]*y+m[8]*z+m[12]);py+=w*(m[1]*x+m[5]*y+m[9]*z+m[13]);pz+=w*(m[2]*x+m[6]*y+m[10]*z+m[14]);fx+=w*(m[0]*this.normal[o]+m[4]*this.normal[o+1]+m[8]*this.normal[o+2]);fy+=w*(m[1]*this.normal[o]+m[5]*this.normal[o+1]+m[9]*this.normal[o+2]);fz+=w*(m[2]*this.normal[o]+m[6]*this.normal[o+1]+m[10]*this.normal[o+2]);}posed[o]=px;posed[o+1]=py;posed[o+2]=pz;const l=Math.hypot(fx,fy,fz);this.fallback[o]=l>0&&Number.isFinite(l)?fx/l:this.normal[o];this.fallback[o+1]=l>0&&Number.isFinite(l)?fy/l:this.normal[o+1];this.fallback[o+2]=l>0&&Number.isFinite(l)?fz/l:this.normal[o+2];}
  this.geometric(posed,this.poseNormal);
  // Fixed material edge gives a deterministic full geometric frame, including
  // azimuth. No shortest-arc quaternion or angular clamp is used.
  for(let v=0;v<this.count;v++){const o=v*3,g=this.normalGroup[v],nx=this.poseNormal[o],ny=this.poseNormal[o+1],nz=this.poseNormal[o+2],unused=0;let t=this.materialTangent(posed,g,nx,ny,nz);if(!(t[0]||t[1]||t[2]))continue;let tx=t[0],ty=t[1],tz=t[2],bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx,x=tx*this.components[o]+bx*this.components[o+1]+nx*this.components[o+2],y=ty*this.components[o]+by*this.components[o+1]+ny*this.components[o+2],z=tz*this.components[o]+bz*this.components[o+1]+nz*this.components[o+2],l=Math.hypot(x,y,z);
   if(l>0&&Number.isFinite(l)){this.poseNormal[o]=x/l;this.poseNormal[o+1]=y/l;this.poseNormal[o+2]=z/l;}else{this.invalidFinalNormals++;this.poseNormal[o]=this.fallback[o];this.poseNormal[o+1]=this.fallback[o+1];this.poseNormal[o+2]=this.fallback[o+2];}}
  return this.poseNormal;
 }
}

export const POSED_NORMAL_POLICY=configuration.policy;
const states=new WeakMap(),registered=new Set(),observedScenes=new WeakSet();
export function posedNormalGeometrySignature(g){let h=2166136261;for(const a of [g.attributes.position.array,g.attributes.normal.array,g.attributes.uv.array,g.index.array,g.attributes.skinIndex.array,g.attributes.skinWeight.array])for(const b of new Uint8Array(a.buffer,a.byteOffset,a.byteLength)){h^=b;h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
export function registerPosedNormals(wardrobe,hero){
 if(!wardrobe.authoredSource||globalThis.__TRAPEZE_POSED_NORMALS_DISABLED__===true)return null;
 const version=wardrobe.renderRigVersion||wardrobe.bones.length;if(!configuration.enabledFullVersions.includes(version))return null;
 const state={hero,wardrobe,dirty:true,revision:0,records:[]};
 for(const mesh of wardrobe.parts){const part=mesh.name.replace('Native ','');if(!configuration.enabledParts.includes(part))continue;
  const g=mesh.geometry,signature=posedNormalGeometrySignature(g),binding=configuration.bindings.find(b=>b.character===hero.userData.char&&b.part===part&&b.signature===signature);
  if(!binding||binding.vertexCount!==g.attributes.position.count)throw Error('Explicit source normal-group binding required: '+hero.userData.char+'/'+part+'/'+signature);
  const cache=new PoseNormalCache({positions:g.attributes.position.array,normal:g.attributes.normal.array,index:g.index.array,skinIndex:g.attributes.skinIndex.array,skinWeight:g.attributes.skinWeight.array,normalGroup:Uint16Array.from(binding.groups),boneCount:mesh.skeleton.bones.length});
  const attribute=new T.BufferAttribute(cache.poseNormal,3).setUsage(T.DynamicDrawUsage),meta={enabled:true,policy:POSED_NORMAL_POLICY,space:'posed mesh-local; after skinnormal; before normalMatrix',signature,updates:0,uploads:0,uploadedVersion:-1,sourceNormalVersion:g.attributes.normal.version,zeroCofactors:0,zeroGeometricGroups:0,invalidFinalNormals:0,tangentFallbacks:0};
  g.setAttribute('posedNormal',attribute);mesh.userData.posedNormals=meta;g.userData.posedNormalPolicy=POSED_NORMAL_POLICY;
  attribute.onUpload(()=>{meta.uploads++;meta.uploadedVersion=attribute.version;});
  const record={mesh,cache,attribute,meta,lastPalette:new Float32Array(cache.boneCount*16),lastBind:new Float64Array(16),lastInverse:new Float64Array(16),initialized:false};state.records.push(record);
  g.addEventListener('dispose',()=>{state.records=state.records.filter(r=>r!==record);if(!state.records.length)registered.delete(state.reference);});
 }
 if(!state.records.length)return null;states.set(wardrobe,state);state.reference=new WeakRef(state);registered.add(state.reference);wardrobe.posedNormals={policy:POSED_NORMAL_POLICY,meshes:state.records.map(r=>r.mesh),state};return wardrobe.posedNormals;
}
export function markPosedNormalsDirty(wardrobe){const s=states.get(wardrobe);if(s){s.dirty=true;s.revision++;}}
export function preparePosedNormals(wardrobe){const state=states.get(wardrobe);if(!state)return{enabled:false,updates:0};let updates=0;
 for(const r of state.records){const m=r.mesh;if(!m.visible)continue;m.skeleton.update();const palette=m.skeleton.boneMatrices,b=m.bindMatrix.elements,inv=m.bindMatrixInverse.elements;let same=r.initialized;
  for(let i=0;i<r.lastPalette.length&&same;i++)same=r.lastPalette[i]===palette[i];for(let i=0;i<16&&same;i++)same=r.lastBind[i]===b[i]&&r.lastInverse[i]===inv[i];if(same)continue;
  r.cache.update({palette,bindMatrix:b,bindMatrixInverse:inv});r.attribute.needsUpdate=true;r.lastPalette.set(palette.subarray(0,r.lastPalette.length));r.lastBind.set(b);r.lastInverse.set(inv);r.initialized=true;r.meta.updates++;updates++;
  r.meta.zeroCofactors=r.cache.zeroCofactors;r.meta.zeroGeometricGroups=r.cache.zeroGeometricGroups;r.meta.invalidFinalNormals=r.cache.invalidFinalNormals;r.meta.tangentFallbacks=r.cache.tangentFallbacks;r.meta.attributeVersion=r.attribute.version;r.meta.revision=state.revision;
 }
 state.dirty=false;return{enabled:true,updates};
}
export function installPosedNormalObserver(scene){if(observedScenes.has(scene))return;observedScenes.add(scene);const previous=scene.onBeforeRender;
 scene.onBeforeRender=function(...args){previous?.apply(this,args);for(const reference of registered){const state=reference.deref();if(!state){registered.delete(reference);continue;}let visible=true,found=false;for(let p=state.hero;p;p=p.parent){if(!p.visible){visible=false;break;}if(p===scene){found=true;break;}}if(found&&visible)preparePosedNormals(state.wardrobe);}};
}
export function configurePosedNormalMaterial(material){if(material.userData.posedNormalPolicy===POSED_NORMAL_POLICY)return material;const previous=material.onBeforeCompile,key=material.customProgramCacheKey();material.defines={...material.defines,USE_POSED_GARMENT_NORMALS:1};
 material.onBeforeCompile=function(shader,...args){previous?.call(this,shader,...args);if(!shader.vertexShader.includes('#include <skinnormal_vertex>'))throw Error('Expected real native skin normal chunk');
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\n#ifdef USE_POSED_GARMENT_NORMALS\nattribute vec3 posedNormal;\n#endif').replace('#include <skinnormal_vertex>','#include <skinnormal_vertex>\n#ifdef USE_POSED_GARMENT_NORMALS\nobjectNormal = posedNormal;\n#endif');
  material.userData.posedNormalCompiled={policy:POSED_NORMAL_POLICY,afterSkinNormal:true,beforeNormalMatrix:true};};material.customProgramCacheKey=()=>key+'|'+POSED_NORMAL_POLICY;material.userData.posedNormalPolicy=POSED_NORMAL_POLICY;material.needsUpdate=true;return material;
}
