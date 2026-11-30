"""Sunny05 Source03: bounded tear-trough transition outside the true lid rims.
Only source Z offsets, identical on all four keys. No eye or other facial edit.
"""
import bpy,json,math,hashlib,argparse,sys,struct
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def runtime(v):return [float(v.x),float(v.z),-float(v.y)]
def blender(p):return Vector((p[0],-p[2],p[1]))
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3-2*t)
def fingerprint(o):
 def h(values):
  d=hashlib.sha256()
  for v in values:d.update(struct.pack('<d',float(v)))
  return d.hexdigest()
 m=o.data
 return {'position':h(v for p in m.vertices for v in p.co),'index':h(v for t in m.polygons for v in t.vertices),'uv':h(v for l in m.uv_layers for p in l.data for v in p.uv),'weights':h(v for p in m.vertices for g in p.groups for v in [p.index,g.group,g.weight]),'matrix':h(v for r in o.matrix_local for v in r),'keys':{k.name:h(v for p in k.data for v in p.co) for k in m.shape_keys.key_blocks} if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];head=bpy.data.objects['bright.head'];assert head.get('sunny_surface02_applied') and not head.get('sunny_under_eye03_applied')
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);basis=[runtime(v.co) for v in keys[0].data];eyes=[runtime(o.location) for o in bpy.data.objects if o.parent==head and o.get('bright_landmark') in ['leftEyeCenter','rightEyeCenter']];eye_scale=float(head['bright_eye_scale']);assert eye_scale==1.08;radius=.025*eye_scale
triangles=[list(t.vertices) for t in head.data.polygons];adj=[set() for _ in basis]
for tri in triangles:
 for i in tri:adj[i].update(j for j in tri if j!=i)
# Protect the actual aperture/globe neighborhood and one complete ring of topology.
protected=set()
for i,(x,y,z) in enumerate(basis):
 for e in eyes:
  ellipse=((x-e[0])/.044)**2+((y-e[1])/.027)**2
  sphere=sum((v-a)**2 for v,a in zip((x,y,z),e))
  if (ellipse<=1.10**2 and z>e[2]-.045) or sphere<=(radius*1.35)**2:protected.add(i)
protected.update(j for i in list(protected) for j in adj[i])
bvh=BVHTree.FromPolygons([Vector(p) for p in basis],triangles,all_triangles=True)
cache={}
def front(x,y):
 k=(round(x,10),round(y,10))
 if k not in cache:
  hit=bvh.ray_cast(Vector((x,y,1)),Vector((0,0,-1)))
  cache[k]=float(hit[0].z) if hit[0] is not None else None
 return cache[k]
weights=[];delta=[]
for i,(x,y,z) in enumerate(basis):
 w=0.;change=0.
 if i not in protected and abs(x)>.055 and not (abs(x)<.070 and y<.012):
  for e in eyes:
   lo=e[1]-.080;hi=e[1]-.028
   wy=smooth(lo,lo+.011,y)*(1-smooth(hi-.007,hi,y));wx=1-smooth(.032,.064,abs(x-e[0]));wf=smooth(e[2]-.004,e[2]+.022,z)
   # Keep the nasal wing/bridge outside the under-eye transition.
   nasal_guard=1-(1-smooth(.045,.062,abs(x)))*(1-smooth(.012,.025,y))
   weight=wy*wx*wf*nasal_guard*smooth(.055,.065,abs(x))
   if weight<=0:continue
   actual=front(x,y);lower=front(x,lo);upper=front(x,hi)
   if actual is None or lower is None or upper is None or abs(z-actual)>.0015:continue
   t=max(0.,min(1.,(y-lo)/(hi-lo)));target=lower+(upper-lower)*t
   value=max(-.0055,min(.0055,target-z))*weight
   if weight>w:w=weight;change=value
 weights.append(w);delta.append(change)
# Smooth only the small correction field; all protected points remain exact.
for iteration in range(3):
 old=list(delta)
 for i,neighbors in enumerate(adj):
  if weights[i]>0 and neighbors:delta[i]+=.18*weights[i]*(sum(old[j] for j in neighbors)/len(neighbors)-old[i])
changed=[i for i,d in enumerate(delta) if abs(d)>1e-12];assert len(changed)>20,'Meaningful under-eye source region required';assert all(i not in protected for i in changed)
for key in keys:
 for i,d in enumerate(delta):
  if d!=0:
   q=runtime(key.data[i].co);q[2]+=d;key.data[i].co=blender(q)
head.data.update();head['sunny_under_eye03_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' SunnyUnderEye03: bounded linear cheek-to-under-rim Z transition, maximum.0055raw. Actual aperture/globe1.35radius neighborhood plus a topology ring fixed. Same structural Z displacement on Basis and all4absolute targets. No eyeScale, aperture, nose, mouth, chin, neck, hair or body change.'
after={n:fingerprint(o) for n,o in objects.items()}
for n in objects:
 if n!='bright.head':assert before[n]==after[n],n
 for k in ['index','uv','weights','matrix']:assert before[n][k]==after[n][k],(n,k)
for i,p0 in enumerate(basis):
 q=runtime(keys[0].data[i].co);assert q[:2]==p0[:2]
 if i in protected or i not in changed:assert q==p0
bounds=[[min(basis[i][axis] for i in changed),max(basis[i][axis] for i in changed)] for axis in range(3)]
maxmove=max(abs(d) for d in delta);bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'UNDER_EYE_SOURCE03_NATIVE_SUN_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'eyeScaleExact':eye_scale,'deltaKind':'Z only, same constant offset on Basis and every absolute target','changedMasterVertices':len(changed),'changedMasterIds':changed,'protectedRimAndTopologyRingMasterIds':sorted(protected),'changedBBoxHeadRawXYZ':bounds,'maximumRawMove':maxmove,'maximumModelBindMove':maxmove*.62,'allOtherMeshesExact':True,'allHeadXYAndUnselectedVerticesExact':True,'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['before','after','changedMasterIds','protectedRimAndTopologyRingMasterIds']}))
