"""Local source repair ONLY, applied once after approved child HEAD04.
The upper face, hair, cervical cut and BODY04b stay exact. No head reapplication.
"""
import bpy,json,hashlib,argparse,sys,math,struct
from pathlib import Path
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3-2*t)
def runtime(c):return (float(c.x),float(c.z),-float(c.y))
def blender(p):return Vector((p[0],-p[2],p[1]))
def fingerprint(o):
 def h(values):
  s=hashlib.sha256()
  for x in values:s.update(struct.pack('<d',float(x)))
  return s.hexdigest()
 m=o.data
 return {'position':h(x for v in m.vertices for x in v.co),'uv':h(x for l in m.uv_layers for v in l.data for x in v.uv),'index':h(x for t in m.polygons for x in t.vertices),'weights':h(x for v in m.vertices for g in v.groups for x in (v.index,g.group,g.weight)),'matrix':h(x for row in o.matrix_local for x in row),'keys':{k.name:h(x for v in k.data for x in v.co) for k in m.shape_keys.key_blocks} if m.shape_keys else {}}
def profile(y):
 knots=[(-.223,.0545),(-.212,.066),(-.195,.087),(-.175,.112),(-.150,.137),(-.139,.145)]
 for (a,b),(c,d) in zip(knots,knots[1:]):
  if y<=c:return b+(d-b)*(y-a)/(c-a)
 return knots[-1][1]
def mask(p):
 x,y,z=p
 return smooth(-.223,-.218,y)*(1-smooth(-.160,-.139,y))*(1-smooth(.075,.13,abs(x)))*smooth(.015,.065,z)
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()};head=objects['bright.head'];assert head.get('child_cast03_applied') and not head.get('child_neck05_applied')
keys=list(head.data.shape_keys.key_blocks);original=[runtime(v.co) for v in keys[0].data];posed=[list(p) for p in original];weights=[mask(p) for p in original]
# Claire's native portrait has a continuous throat: inspect but preserve exactly.
if char=='marc':
 for i,(x,y,z) in enumerate(original):posed[i][2]-=max(0.,z-profile(y))*weights[i]
 adjacent=[set() for _ in posed]
 for tri in head.data.polygons:
  ids=list(tri.vertices)
  for v in ids:adjacent[v].update(j for j in ids if j!=v)
 # Fixed-boundary three-axis fairing, not a topology/normal trick or whole-head shrink.
 for iteration in range(8):
  previous=[list(p) for p in posed]
  for i,neighbors in enumerate(adjacent):
   if weights[i]>0 and neighbors:
    for axis in range(3):posed[i][axis]+=.28*weights[i]*(sum(previous[j][axis] for j in neighbors)/len(neighbors)-previous[i][axis])
deltas=[[b-a for a,b in zip(p,q)] for p,q in zip(original,posed)];moved=[];maxmove=0.
for i,delta in enumerate(deltas):
 if any(x!=0 for x in delta):
  moved.append(i);maxmove=max(maxmove,math.sqrt(sum(x*x for x in delta)))
  for key in keys:key.data[i].co=blender([x+d for x,d in zip(runtime(key.data[i].co),delta)])
for i,p0 in enumerate(original):
 if p0[1]<=-.223 or p0[1]>=-.139:assert runtime(keys[0].data[i].co)==p0,'Protected neck ring/upper face'
head.data.update();head['child_neck05_applied']=True;head['child_neck05_intent']='Marc-only local anterior throat volume cap and fixed-boundary three-axis fairing. Same constant Basis displacement applied to all absolute acting keys; face>=-.139 and cut<=-.223 exact. Claire geometry remains exact after visual inspection.'
head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' '+head['child_neck05_intent']
after={n:fingerprint(o) for n,o in objects.items()}
for n in objects:
 if n!='bright.head':assert before[n]==after[n],n
 for k in ['uv','index','weights','matrix']:assert before[n][k]==after[n][k],(n,k)
if char=='claire':assert before==after
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
r={'schema':1,'status':'LOCAL_REPAIR_VISUAL_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'headReapplied':False,'movedMasterVertices':len(moved),'movedVertexIds':moved,'maximumRawMove':maxmove,'runtimeMaximumMove':maxmove*.62,'protectedRawY':{'cervicalCutAndNeighborhood':'<= -.223','approvedUpperFace':'>= -.139'},'constantDeltaAllFourKeys':True,'allOtherMeshesExact':True,'before':before,'after':after}
a.report.write_text(json.dumps(r,indent=2)+'\n');print(json.dumps({k:v for k,v in r.items() if k not in ['before','after','movedVertexIds']}))
