"""Original light cartoon source adaptation over the pinned CC0 native topology.
Run once on saved child05b source. Geometry, keys, eye centres and optics travel together.
"""
import bpy,json,math,hashlib,argparse,sys,struct
from pathlib import Path
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3-2*t)
def compact(p,c,r):
 d=math.sqrt(sum(((v-a)/b)**2 for v,a,b in zip(p,c,r)));return (1-d)**4*(4*d+1) if d<1 else 0.
def runtime(v):return [float(v.x),float(v.z),-float(v.y)]
def blender(p):return Vector((p[0],-p[2],p[1]))
def fingerprint(o):
 def h(values):
  s=hashlib.sha256()
  for v in values:s.update(struct.pack('<d',float(v)))
  return s.hexdigest()
 m=o.data
 return {'position':h(v for p in m.vertices for v in p.co),'index':h(v for p in m.polygons for v in p.vertices),'uv':h(v for l in m.uv_layers for p in l.data for v in p.uv),'weights':h(v for p in m.vertices for g in p.groups for v in [p.index,g.group,g.weight]),'matrix':h(v for r in o.matrix_local for v in r),'keys':{k.name:h(v for p in k.data for v in p.co) for k in m.shape_keys.key_blocks} if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=baseline['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert not head.get('toon_light04_applied')
meshes={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in meshes.items()}
landmarks={o['bright_landmark']:runtime(o.location) for o in bpy.data.objects if o.get('bright_landmark') and o.parent==head};eyes=[landmarks[k] for k in ['leftEyeCenter','rightEyeCenter']];mouth=landmarks['mouth'];new_eyes=[[e[0]*1.025,e[1]+.002,e[2]+.002] for e in eyes];eye_scale=1.15

def warp(p):
 x,y,z=p
 if y<=-.180:return list(p)
 fade=smooth(-.180,-.095,y);front=smooth(.055,.135,z)
 out=list(p)
 # Round the middle/lower face as a continuous broad form, not cheek buttons.
 cheek_y=math.exp(-.5*((y+.020)/.080)**2);out[0]*=1+.095*cheek_y*front*fade
 for side in [-1,1]:
  q=compact(p,(side*.092,-.028,.142),(.140,.130,.130))*front*fade
  out[2]+=.030*q;out[0]+=side*.004*q
 # A small soft chin; retain the repaired throat and cervical interface.
 chin=compact(p,(0,-.137,.135),(.105,.055,.100))*front*fade
 out[1]+=.018*chin;out[2]-=.012*chin
 # Simple short rounded nasal form, without adult bridge/nostril emphasis.
 nose=compact(p,(0,.012,.180),(.075,.100,.105))*front
 out[2]+=(.153+(out[2]-.153)*.68-out[2])*nose;out[0]*=1-.06*nose
 # Calm closed smile with a wider shallow lip mass and raised corners.
 lip=compact(p,(mouth[0],mouth[1],mouth[2]),(.088,.050,.085))*front
 out[0]+=(x-mouth[0])*.12*lip;out[2]-=.006*lip
 for side in [-1,1]:out[1]+=.008*compact(p,(mouth[0]+side*.040,mouth[1],mouth[2]-.006),(.041,.033,.065))*front
 # Preserve a genuine round eye and its closure: the whole aperture, all keys,
 # globe, iris and cornea are enlarged coherently around the source centre.
 for old,new in zip(eyes,new_eyes):
  r=math.sqrt(((x-old[0])/.057)**2+((y-old[1])/.046)**2+((z-old[2])/.080)**2);w=1-smooth(1.05,1.65,r)
  orbit=[b+(v-c)*eye_scale for v,b,c in zip(p,new,old)]
  out=[v+(q-v)*w for v,q in zip(out,orbit)]
 return out

keys=list(head.data.shape_keys.key_blocks);basis=[runtime(v.co) for v in keys[0].data];shaped=[warp(p) for p in basis];adj=[set() for _ in basis]
for tri in head.data.polygons:
 ids=list(tri.vertices)
 for i in ids:adj[i].update(j for j in ids if j!=i)
# Smooth unnecessary anatomical folds at source, with the exact eye carrier,
# neck and mouth seam protected. It reduces sculpt frequency, not drawcalls.
weights=[]
for p in basis:
 x,y,z=p;weight=smooth(-.135,-.070,y)*(1-smooth(.105,.150,y))*smooth(.065,.140,z)
 orbital=0
 for e in eyes:
  r=math.sqrt(((x-e[0])/.068)**2+((y-e[1])/.058)**2+((z-e[2])/.09)**2);orbital=max(orbital,1-smooth(1.25,1.8,r))
 lip=compact(p,(mouth[0],mouth[1],mouth[2]),(.078,.020,.070))
 weight*=1-orbital;weight*=1-.90*lip;weights.append(weight)
original=[list(p) for p in shaped]
for iteration in range(10):
 previous=[list(p) for p in shaped]
 for i,neighbors in enumerate(adj):
  if weights[i] and neighbors:
   for axis in range(3):shaped[i][axis]+=.24*weights[i]*(sum(previous[j][axis] for j in neighbors)/len(neighbors)-previous[i][axis])
fairing=[[b-a for a,b in zip(p,q)] for p,q in zip(original,shaped)]
for key in keys:
 for i,v in enumerate(key.data):v.co=blender([x+d for x,d in zip(warp(runtime(v.co)),fairing[i])])
for o in bpy.data.objects:
 if o.get('bright_landmark') and o.parent==head:o.location=blender(warp(runtime(o.location)))
for key,new in zip(['leftEyeCenter','rightEyeCenter'],new_eyes):assert math.dist(runtime(next(o for o in bpy.data.objects if o.get('bright_landmark')==key and o.parent==head).location),new)<3e-8
head['bright_eye_scale']=eye_scale;head['toon_light04_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' ToonLight04: original broad round cheek/chin/nose/smile field on all absolute keys; coherent 1.15 eye aperture with authored render optics. Constant structural fairing delta, exact cervical interface.';head['bright_morph_normal_policy']='basis-transport'

def hair_warp(p):
 x,y,z=p;out=list(p)
 if char=='claire':
  # Longer side/front bob brushes the shoulders; the native rear braid is retained.
  weight=smooth(-.22,-.145,y)*(1-smooth(-.085,.100,y))*smooth(.110,.170,abs(x))*smooth(-.185,-.075,z)
  out[1]-=.235*weight;out[0]+=math.copysign(.009*weight,x);out[2]+=.012*weight
 else:
  # Small soft front sweep, no spiky accessory or extra hair mesh.
  w=smooth(.18,.29,y)*smooth(.025,.100,z);out[0]-=.008*w;out[1]-=.004*w
 return out
for key in hair.data.shape_keys.key_blocks:
 for v in key.data:v.co=blender(hair_warp(runtime(v.co)))
hair['toon_light04_applied']=True
for o in [head,hair]:o.data.update()
after={n:fingerprint(o) for n,o in meshes.items()}
for n in meshes:
 if n not in ['bright.head','bright.hair']:assert before[n]==after[n],n
 for k in ['index','uv','weights','matrix']:assert before[n][k]==after[n][k],(n,k)
for i,p in enumerate(basis):
 if p[1]<=-.180:assert runtime(keys[0].data[i].co)==p,'Protected repaired throat/cervical skin'
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'TOON_LIGHT_FIRST_CANDIDATE_VISUAL_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'renderOptics':{'eyeScale':eye_scale,'physicalProxyUnchanged':True},'protectedBelowRawY':-.180,'topologyUVWeightsBindUnchanged':True,'allOtherMeshesExact':True,'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['before','after']}))
