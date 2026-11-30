"""SunnyReal05: one bounded offline source pass, no runtime deformation.
Children remain blond; Claire keeps her long bob. UVs, topology and physical rig exact.
"""
import bpy,json,math,hashlib,argparse,sys,struct
from pathlib import Path
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def runtime(v):return [float(v.x),float(v.z),-float(v.y)]
def blender(p):return Vector((p[0],-p[2],p[1]))
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3-2*t)
def compact(p,c,r):
 d=math.sqrt(sum(((v-a)/b)**2 for v,a,b in zip(p,c,r)));return (1-d)**4*(4*d+1) if d<1 else 0.
def fingerprint(o):
 def h(values):
  d=hashlib.sha256()
  for v in values:d.update(struct.pack('<d',float(v)))
  return d.hexdigest()
 m=o.data
 return {'position':h(v for p in m.vertices for v in p.co),'index':h(v for t in m.polygons for v in t.vertices),'uv':h(v for l in m.uv_layers for p in l.data for v in p.uv),'weights':h(v for p in m.vertices for g in p.groups for v in [p.index,g.group,g.weight]),'matrix':h(v for r in o.matrix_local for v in r),'keys':{k.name:h(v for p in k.data for v in p.co) for k in m.shape_keys.key_blocks} if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert not head.get('sunny_real05_applied')
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);assert keys[1].name=='Blink'
landmarks={o['bright_landmark']:runtime(o.location) for o in bpy.data.objects if o.get('bright_landmark') and o.parent==head};eyes=[landmarks['leftEyeCenter'],landmarks['rightEyeCenter']];old_scale=float(head.get('bright_eye_scale',1.));new_scale=1.08;ratio=new_scale/old_scale;assert abs(old_scale-1.15)<1e-8
corner_x=.072 if char=='marc' else .060;corner_y=-.0475 if char=='marc' else -.043;corner_lower=.004 if char=='marc' else .0035;mouth_y=landmarks['mouth'][1]

def structure(p):
 x,y,z=p;out=list(p)
 if y<=-.170:return out
 front=smooth(.105,.165,z)*(1-smooth(.005,.035,y))
 # A quiet welcoming smile rather than the fixed illustrated U-shape.
 for side in [-1,1]:out[1]-=corner_lower*compact(p,(side*corner_x,corner_y,.181),(.045,.048,.095))*front
 # Readable real lip volume, with a mild nasal bridge/tip under sunny lighting.
 lower_lip=compact(p,(0.,mouth_y-.005,.181),(.070,.020,.070))*front
 out[2]+=.0032*lower_lip
 nose=compact(p,(0.,.022,.191),(.040,.065,.080))*smooth(.130,.175,z)
 out[2]+=.0038*nose
 # Reduce the smooth balloon bulge, retaining child cheeks and the repaired chin.
 for side in [-1,1]:out[2]-=.0035*compact(p,(side*.115,-.028,.155),(.100,.095,.105))*front
 return out

def orbit(p):
 x,y,z=p;out=list(p)
 for e in eyes:
  r=math.sqrt(((x-e[0])/.063)**2+((y-e[1])/.060)**2+((z-e[2])/.09)**2);w=1-smooth(1.05,1.60,r)
  out=[v+(b+(q-b)*ratio-v)*w for v,q,b in zip(out,p,e)]
 return out

def neutral_lid(p):
 x,y,z=p;dy=0.
 for e in eyes:
  r=math.sqrt(((x-e[0])/.050)**2+((y-e[1])/.037)**2+((z-e[2])/.076)**2);w=(1-smooth(.90,1.45,r))*smooth(.115,.145,z)
  dy-=.05*(y-e[1])*w
 return [0.,dy,0.]

basis=[runtime(v.co) for v in keys[0].data];delta=[[b-a for a,b in zip(p,structure(p))] for p in basis];scaled_basis=[orbit([x+d for x,d in zip(p,q)]) for p,q in zip(basis,delta)];lid_delta=[neutral_lid(p) for p in scaled_basis]
for index,key in enumerate(keys):
 for i,v in enumerate(key.data):
  q=orbit([x+d for x,d in zip(runtime(v.co),delta[i])]);extra=[0.,0.,0.] if index==1 else lid_delta[i];v.co=blender([x+d for x,d in zip(q,extra)])
for o in bpy.data.objects:
 if o.get('bright_landmark') and o.parent==head:o.location=blender(orbit(structure(runtime(o.location))))
head['bright_eye_scale']=new_scale;head['sunny_real05_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' SunnyReal05: coherent orbital/globe scale1.08 from1.15, all absolute keys transported together. Neutral aperture slightly almond shaped with shared five-percent vertical correction on Basis/open acting keys only; no correction on true closed Blink. Constant structural lip/cheek/nasal changes on all targets, protected repaired throat.'

def hair_flow(p):
 x,y,z=p;out=list(p)
 if char=='marc':
  root=smooth(.160,.285,y)*smooth(.105,.215,z)*(1-smooth(.120,.205,abs(x)));asym=1+.32*math.sin((x+.025)*13)
  out[0]-=.013*root;out[1]+=.014*root*asym;out[2]+=.018*root*asym
 else:
  side=smooth(.125,.210,abs(x));length=smooth(-.390,-.285,y)*(1-smooth(.020,.165,y));front=smooth(-.190,-.075,z);w=side*length*front;sgn=-1 if x<0 else 1;tip=1-smooth(-.270,-.160,y)
  out[0]+=sgn*(.009*math.sin((y+.120)*8+sgn*.28)-.006*tip)*w
  out[2]+=(.014*math.sin((y+.100)*7+sgn*.20)+.013*tip)*w
  out[1]+=.0035*math.sin(x*19)*tip*w
 return out
for key in hair.data.shape_keys.key_blocks:
 for v in key.data:v.co=blender(hair_flow(runtime(v.co)))
hair['sunny_real05_applied']=True;hair['bright_morph_authoring_intent']=str(hair.get('bright_morph_authoring_intent',''))+' SunnyReal05 original continuous flow field on Basis and Wind: modest boy swept forelock volume, long girl side bob soft curvature; no new meshes, cards or UV changes.'
for o in [head,hair]:o.data.update()
after={n:fingerprint(o) for n,o in objects.items()}
for n in objects:
 if n not in ['bright.head','bright.hair']:assert before[n]==after[n],n
 for k in ['index','uv','weights','matrix']:assert before[n][k]==after[n][k],(n,k)
for i,p in enumerate(basis):
 if p[1]<=-.170:assert runtime(keys[0].data[i].co)==p,'Repaired throat/cervical coordinates'
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SUNNY_REAL05_FIRST_CANDIDATE_NATIVE_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'optics':{'before':old_scale,'eyeScale':new_scale,'neutralLidYFactor':.95,'closedBlinkNoNeutralCorrection':True},'allNonHeadHairMeshesExact':True,'topologyUVWeightsBindUnchanged':True,'protectedNeckRawY':-.170,'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['before','after']}))
