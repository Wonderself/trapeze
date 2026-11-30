"""Source06 second candidate: volumetric recast from the original CC0 anatomy.
No global depth diffusion. Current nose/lip/lid cores, neck/body/proxy are fixed.
A smooth 3D polyharmonic cage retargets original native child-facing cheek and
orbital transitions into the approved child casting. All four absolute acting
keys receive the same structural delta. Authored hair is retained independently.
"""
import bpy,json,math,hashlib,struct,argparse,sys
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return [float(v.x),float(v.z),-float(v.y)]
def bl(p):return Vector((float(p[0]),-float(p[2]),float(p[1])))
def smooth(a,b,x):
 t=max(0.,min(1.,(float(x)-a)/(b-a)));return t*t*(3.-2.*t)
def fingerprint(o):
 def h(values):
  d=hashlib.sha256()
  for v in values:d.update(struct.pack('<d',float(v)))
  return d.hexdigest()
 m=o.data
 return {'position':h(x for v in m.vertices for x in v.co),'index':h(x for t in m.polygons for x in t.vertices),'uv':h(x for l in m.uv_layers for q in l.data for x in q.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for p in k.data for x in p.co)for k in m.shape_keys.key_blocks}if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);p.add_argument('--hair-source',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=baseline['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert not head.get('whole_game06_soft_planes_applied'),'Start with untouched Sunny05, not rejected Source06'
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o)for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);all_keys=np.array([[rt(p.co)for p in k.data]for k in keys]);current=all_keys[0].copy();ref=baseline['parts']['head'];reps=baseline['mappings']['head']['masterRepresentatives'];native=np.array(ref['position']).reshape(-1,3)[reps];landmarks={o['bright_landmark']:np.array(rt(o.location))for o in bpy.data.objects if o.parent==head and o.get('bright_landmark')};eyes=[landmarks['leftEyeCenter'],landmarks['rightEyeCenter']]
# Retarget the complete original volumetric surface, not one flattened Z sheet.
anchors=[];goals=[]
for name in ['leftEyeCenter','rightEyeCenter','leftBrow','rightBrow','mouth','noseTip','chin','leftCheek','rightCheek']:
 anchors.append(ref['landmarks'][name]);g=landmarks[name].copy()
 if name.endswith('Cheek'):
  g[0]=(-1 if name.startswith('left')else 1)*.128;g[1]=-.033;g[2]=.174 if char=='marc'else .177
 goals.append(g)
# Existing silhouette samples constrain the anatomical envelope/casting, without
# preserving the deformed old orbital bags or nasal/mouth surface ridges.
for target in [(0,.235,.03),(0,.17,-.15),(-.145,.11,.025),(.145,.11,.025),(-.135,-.13,.020),(.135,-.13,.020),(0,-.215,-.03),(-.085,-.19,-.03),(.085,-.19,-.03)]:
 i=int(np.argmin(np.linalg.norm(native-np.array(target),axis=1)));anchors.append(native[i]);goals.append(current[i])
A=np.array(anchors,dtype=float);G=np.array(goals,dtype=float);scale=.25;X=A/scale;poly=np.column_stack([np.ones(len(X)),X]);K=np.linalg.norm(X[:,None]-X[None,:],axis=2)**3;M=np.block([[K+np.eye(len(X))*1e-10,poly],[poly.T,np.zeros((4,4))]]);coeff=np.linalg.solve(M,np.vstack([G,np.zeros((4,3))]));Q=native/scale;R=np.linalg.norm(Q[:,None]-X[None,:],axis=2)**3;retarget=np.column_stack([R,np.ones(len(Q)),Q])@coeff
corner=.072 if char=='marc'else .060;center=-.0615 if char=='marc'else -.055;rise=.010 if char=='marc'else .008
weights=[];protected=[]
for i,(x,y,z)in enumerate(current):
 w=smooth(-.170,-.130,y)*(1-smooth(.165,.215,y))*(1-smooth(.145,.195,abs(x)))*smooth(.085,.130,z)
 d=min(float(np.linalg.norm(q-e))for q in all_keys[:,i]for e in eyes);lid=smooth(.0335,.046,d);w*=lid
 # True projected small nose and external lips are exactly Sunny05, not flattened.
 nose=(1-smooth(.045,.068,abs(x)))*smooth(-.050,-.035,y)*(1-smooth(.045,.075,y));w*=1-nose
 curve=center+rise*min(1.,abs(x)/corner)**2
 lip=(1-smooth(corner*1.05,corner*1.35,abs(x)))*(1-smooth(.012,.029,abs(y-curve)))*smooth(.125,.155,z);w*=1-lip
 weights.append(w)
 if w==0:protected.append(i)
delta=(retarget-current)*np.array(weights)[:,None]*.78
# A norm bound limits displacement without privileging depth over anatomy.
norm=np.linalg.norm(delta,axis=1);delta*=np.minimum(1.,.018/np.maximum(norm,1e-20))[:,None]
triangles=[list(t.vertices)for t in head.data.polygons];adj=[set()for p in current]
for t in triangles:
 for i in t:adj[i].update(j for j in t if j!=i)
idx=np.array(triangles);reference_normals=np.cross(all_keys[:,idx[:,1]]-all_keys[:,idx[:,0]],all_keys[:,idx[:,2]]-all_keys[:,idx[:,0]])
def quality(field):
 q=all_keys+field[None,:,:];n=np.cross(q[:,idx[:,1]]-q[:,idx[:,0]],q[:,idx[:,2]]-q[:,idx[:,0]]);den=np.linalg.norm(n,axis=2)*np.linalg.norm(reference_normals,axis=2);return np.where(den>1e-18,np.sum(n*reference_normals,axis=2)/np.maximum(den,1e-20),1.)
initial=int(np.sum(quality(delta)<.25));iterations=0
for it in range(100):
 bad=np.argwhere(quality(delta)<.25)
 if len(bad)==0:break
 s=np.ones(len(current))
 for k,t in bad:
  for i in triangles[t]:
   s[i]=min(s[i],.5)
   for j in adj[i]:s[j]=min(s[j],.85)
 delta*=s[:,None];iterations+=1
qual=quality(delta);assert float(qual.min())>=.25
for k,points in zip(keys,all_keys):
 for i,q in enumerate(points+delta):k.data[i].co=bl(q)
head['whole_game06_anatomical02_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' WholeGame06Source02: original CC0 native anatomy retargeted by smooth volumetric polyharmonic cage to child eye/brow/chin/silhouette anchors and convex cheek controls. Bounded XYZ blending outside exact actual lid/nose/lip cores and repaired neck. Same structural offset Basis+all4absolute targets; authored optics1.08 unchanged.'
# Reuse only the independently authored hair mesh/key arrays from the rejected
# face candidate; no face/body/rig data is read from that source into this file.
old_objects=set(bpy.data.objects)
with bpy.data.libraries.load(str(a.hair_source),link=False)as(src,dst):dst.objects=['bright.hair']
loaded=dst.objects[0];assert len(loaded.data.vertices)==len(hair.data.vertices);assert [k.name for k in loaded.data.shape_keys.key_blocks]==[k.name for k in hair.data.shape_keys.key_blocks]
for dst_key,src_key in zip(hair.data.shape_keys.key_blocks,loaded.data.shape_keys.key_blocks):
 for q,r in zip(dst_key.data,src_key.data):q.co=r.co
for o in set(bpy.data.objects)-old_objects:bpy.data.objects.remove(o,do_unlink=True)
for o in [head,hair]:o.data.update()
after={n:fingerprint(o)for n,o in objects.items()}
for n in objects:
 if n not in ['bright.head','bright.hair']:assert before[n]==after[n],n
 for key in ['index','uv','weights','matrix']:assert before[n][key]==after[n][key],(n,key)
for i in protected:
 for k,q in zip(keys,all_keys):assert rt(k.data[i].co)==list(q[i])
changed=np.where(np.linalg.norm(delta,axis=1)>1e-8)[0];assert len(changed)>300
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SOURCE02_NATIVE_ART_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'operatorSHA256':sha(__file__),'master':str(a.output),'masterSHA256':sha(a.output),'hairSource':str(a.hair_source),'hairSourceSHA256':sha(a.hair_source),'method':'XYZ native anatomical retarget with convex child cheeks; no depth-sheet diffusion','cageAnchors':A.tolist(),'cageTargets':G.tolist(),'retargetMix':.78,'maximumRawDisplacement':float(np.linalg.norm(delta,axis=1).max()),'changedMasterVertices':int(len(changed)),'changedBounds':[[float(current[changed,j].min()),float(current[changed,j].max())]for j in range(3)],'normalGuard':{'minimumDotAllFiveKeys':float(qual.min()),'initialBelowPoint25':initial,'backtrackIterations':iterations,'negativeFaces':int(np.sum(qual<0))},'eyeScale':1.08,'noseLipLidCoreAndNeckExact':True,'allOtherMeshesExact':True,'before':before,'after':after}
a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items()if k not in ['before','after','cageAnchors','cageTargets']}))
