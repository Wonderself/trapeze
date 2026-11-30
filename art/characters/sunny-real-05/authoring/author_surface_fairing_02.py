"""SunnyReal05 source02: one constrained perioral surface correction plus hair flow.
No eye, physical bone, anatomical contour, clothing, or runtime deformation edits.
"""
import bpy,json,math,hashlib,argparse,sys,struct
from pathlib import Path
from mathutils import Vector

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
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert head.get('sunny_real05_applied') and not head.get('sunny_surface02_applied')
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);basis=[runtime(v.co) for v in keys[0].data];eyes=[runtime(o.location) for o in bpy.data.objects if o.parent==head and o.get('bright_landmark') in ['leftEyeCenter','rightEyeCenter']];adj=[set() for _ in basis]
for t in head.data.polygons:
 ids=list(t.vertices)
 for i in ids:adj[i].update(j for j in ids if j!=i)
seam_center=-.0615 if char=='marc' else -.055;halfwidth=.072 if char=='marc' else .060;corner_height=.010 if char=='marc' else .008
weights=[]
for point in basis:
 x,y,z=point;w=smooth(-.165,-.120,y)*(1-smooth(.015,.045,y))*(1-smooth(.130,.185,abs(x)))*smooth(.060,.120,z)
 # Preserve the genuine closed contact line, but not its swollen surrounding lip.
 curve=seam_center+corner_height*min(1.,abs(x)/halfwidth)**2
 seam_protect=(1-smooth(halfwidth*1.05,halfwidth*1.50,abs(x)))*smooth(.135,.165,z)*(1-smooth(.0015,.0060,abs(y-curve)))
 w*=1-seam_protect
 # Exact orbital/lid protection: no new deformation of the eye aperture.
 for e in eyes:
  r=math.sqrt(((x-e[0])/.071)**2+((y-e[1])/.060)**2+((z-e[2])/.10)**2);w*=smooth(1.25,1.70,r)
 weights.append(w)
posed=[list(p) for p in basis]
for iteration in range(18):
 old=[list(p) for p in posed]
 for i,neighbors in enumerate(adj):
  if weights[i]>0 and neighbors:
   for axis in range(3):posed[i][axis]+=.24*weights[i]*(sum(old[j][axis] for j in neighbors)/len(neighbors)-old[i][axis])
delta=[[q-p for p,q in zip(a,b)] for a,b in zip(basis,posed)]
for key in keys:
 for i,v in enumerate(key.data):v.co=blender([x+d for x,d in zip(runtime(v.co),delta[i])])
head.data.update();head['sunny_surface02_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' SunnySurface02: fixed-boundary 3D perioral/cheek/chin fairing18x.24, preserving narrow actual closed-mouth curve, eye/lid region, repaired neck and outer cranial contour. Same constant Basis displacement applied to all four absolute targets; no new nasal inflation or eye change.'

def hair_flow(p):
 x,y,z=p;out=list(p)
 if char=='marc':
  front=smooth(.105,.205,z)*(1-smooth(.140,.210,abs(x)));edge=smooth(.165,.225,y)*(1-smooth(.270,.320,y))*front
  out[1]+=.008*math.sin((x+.025)*12)*edge
  locks=(math.exp(-.5*((x+.065)/.060)**2)+.65*math.exp(-.5*((x-.070)/.050)**2))*smooth(.185,.270,y)*front
  out[2]+=.008*locks;out[1]+=.005*locks;out[0]-=.004*locks
 else:
  side=smooth(.125,.210,abs(x));length=smooth(-.390,-.285,y)*(1-smooth(.030,.160,y));front=smooth(-.190,-.075,z);w=side*length*front;sgn=-1 if x<0 else 1;tip=1-smooth(-.270,-.160,y)
  out[0]+=sgn*(.007*math.cos((y+.100)*8+sgn*.35)+.004*tip)*w
  out[2]+=(.010*math.sin((y+.050)*9+sgn*.4)+.008*tip)*w
  # No Y change: the approved long-bob length is exact.
 return out
for key in hair.data.shape_keys.key_blocks:
 for v in key.data:v.co=blender(hair_flow(runtime(v.co)))
hair.data.update();hair['sunny_surface02_applied']=True;hair['bright_morph_authoring_intent']=str(hair.get('bright_morph_authoring_intent',''))+' SunnySurface02 continuous gentle root/lock curves, same mapping on Basis/Wind, Claire length/Y exact; no pigment or topology change.'
after={n:fingerprint(o) for n,o in objects.items()}
for n in objects:
 if n not in ['bright.head','bright.hair']:assert before[n]==after[n],n
 for k in ['index','uv','weights','matrix']:assert before[n][k]==after[n][k],(n,k)
for i,p0 in enumerate(basis):
 if weights[i]==0:assert runtime(keys[0].data[i].co)==p0
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SUNNY_SOURCE02_NATIVE_REVIEW_REQUIRED','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'fairing':{'iterations':18,'step':.24,'movedMasterVertices':sum(any(d!=0 for d in row) for row in delta),'maximumRawMove':max(math.sqrt(sum(d*d for d in row))for row in delta),'sameDisplacementAllFourTargets':True},'opticsUnchanged':1.08,'eyeLidNeckContourProtected':True,'ClaireHairLengthYExact':True,'allNonHeadHairMeshesExact':True,'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['before','after']}))
