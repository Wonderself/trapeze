"""CPU source operator: coherent juvenile skull, face, acting keys and hair.
Run on a saved source21 COPY (including a body-owner candidate if composed).
No application files, rendering or physical joints are modified.
"""
import argparse,hashlib,json,math,sys,struct
from pathlib import Path
import bpy
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3-2*t)
def compact(p,c,r):
 d=math.sqrt(sum(((a-b)/s)**2 for a,b,s in zip(p,c,r)));return (1-d)**4*(4*d+1) if d<1 else 0.
def runtime(co):return [float(co.x),float(co.z),-float(co.y)]
def blender(p):return Vector((p[0],-p[2],p[1]))
def channel(rows):
 xs=[r[0] for r in rows];ys=[r[1] for r in rows];h=[b-a for a,b in zip(xs,xs[1:])];d=[(b-a)/v for a,b,v in zip(ys,ys[1:],h)];m=[d[0]]
 for i in range(1,len(xs)-1):
  if d[i-1]*d[i]<=0:m.append(0.)
  else:
   w1=2*h[i]+h[i-1];w2=h[i]+2*h[i-1];m.append((w1+w2)/(w1/d[i-1]+w2/d[i]))
 m.append(d[-1])
 def sample(x):
  if x<=xs[0]:return ys[0]+(x-xs[0])*m[0]
  if x>=xs[-1]:return ys[-1]+(x-xs[-1])*m[-1]
  i=next(i for i in range(len(h)) if xs[i]<=x<=xs[i+1]);t=(x-xs[i])/h[i]
  return (2*t**3-3*t*t+1)*ys[i]+(t**3-2*t*t+t)*h[i]*m[i]+(-2*t**3+3*t*t)*ys[i+1]+(t**3-t*t)*h[i]*m[i+1]
 return sample

def fingerprint(o):
 def digest(values):
  h=hashlib.sha256()
  for a in values:h.update(struct.pack('<d',float(a)))
  return h.hexdigest()
 mesh=o.data
 return {'positions':digest(a for v in mesh.vertices for a in v.co),'index':digest(a for p in mesh.polygons for a in [len(p.vertices),*p.vertices]),'uv':digest(a for layer in mesh.uv_layers for p in layer.data for a in p.uv),'weights':digest(a for v in mesh.vertices for g in v.groups for a in [v.index,g.group,g.weight]),'matrix':digest(a for r in o.matrix_local for a in r),'keys':{k.name:digest(a for p in k.data for a in p.co) for k in mesh.shape_keys.key_blocks} if mesh.shape_keys else {}}

parser=argparse.ArgumentParser();parser.add_argument('--design',type=Path,default=Path(__file__).with_name('child-cast-design-04.json'));parser.add_argument('--output',type=Path,required=True);parser.add_argument('--report',type=Path,required=True)
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not args.output.exists(),'Refuse to overwrite a source'
source=Path(bpy.data.filepath);baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=baseline['character'];design=json.loads(args.design.read_text());a=design[char]
head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert not head.get('child_cast03_applied'),'Refuse to double-apply child proportions'
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()}
landmarks={o['bright_landmark']:runtime(o.location) for o in bpy.data.objects if o.get('bright_landmark') and o.parent==head};eyes=[landmarks[k] for k in ['leftEyeCenter','rightEyeCenter']];mouth=landmarks['mouth']
cy=channel(design['yCage']);sx=channel(a['xCage'])
def cranial(p):
 x,y,z=p
 if y<=design['protectedBelowRawY']:return list(p)
 fade=smooth(design['protectedBelowRawY'],-.202,y)
 # Upper cranial shape changes continuously. No global scale is applied to
 # the isolated face, eye, hair or the fixed cervical interface.
 result=[x*sx(y),cy(y),z+.006*smooth(.09,.23,y)*smooth(-.04,.11,z)]
 # Enlarge the complete upper head about its cervical root, not just forehead.
 amount=(design['upperHeadScale']-1)*smooth(-.223,-.080,y)
 result=[result[0]*(1+amount),-.19+(result[1]+.19)*(1+amount),-.03+(result[2]+.03)*(1+amount)]
 return [v+(w-v)*fade for v,w in zip(p,result)]
new_eyes=[cranial(eye) for eye in eyes]
def warp(p):
 x,y,z=p
 if y<=design['protectedBelowRawY']:return list(p)
 out=cranial(p);front=smooth(.045,.125,z)
 # Small connected nose, full soft cheeks and a less projecting jaw/chin.
 nose=compact(p,(0,-.025,.175),(.078,.110,.110))*front
 out[0]*=1-(1-a['noseWidth'])*nose
 out[2]+=(.122+(out[2]-.122)*a['noseProjection']-out[2])*nose
 for sign in [-1,1]:
  cheek=compact(p,(sign*.075,-.090,.105),(.105,.095,.120))*front
  out[2]+=a['cheekFullness']*cheek
  out[0]+=sign*.0035*cheek
  corner=compact(p,(mouth[0]+sign*.043,mouth[1],mouth[2]-.007),(.031,.028,.05))*front
  out[1]+=a['cornerLift']*corner
 lip=compact(p,(mouth[0],mouth[1],mouth[2]),(.063,.035,.050))*front
 out[0]+=(x-mouth[0])*(a.get('mouthWidth',1)-1)*lip
 out[2]-=.0025*lip
 mouth_region=compact(p,(mouth[0],mouth[1],mouth[2]),(.078,.045,.070))*front
 out[0]+=(x-mouth[0])*(a['mouthWidth']-1)*mouth_region
 out[2]-=.004*mouth_region
 chin=compact(p,(0,-.169,.144),(.105,.045,.085))*front;out[2]-=a['chinSetback']*chin
 # Each actual orbit is carried rigidly around its new exact globe centre.
 # The small aperture map is applied to ALL absolute keys, preserving closure.
 for old,new in zip(eyes,new_eyes):
  r=math.sqrt(((x-old[0])/.064)**2+((y-old[1])/.060)**2+((z-old[2])/.09)**2);w=1-smooth(.65,1.35,r)
  rigid=[v+b-c for v,b,c in zip(p,new,old)]
  lid=compact(p,(old[0],old[1],old[2]+.022),(.047,.038,.055));rigid[1]+=(y-old[1])*a['lidOpening']*lid
  out=[v+(q-v)*w for v,q in zip(out,rigid)]
 fade=smooth(design['protectedBelowRawY'],-.202,y)
 return [v+(q-v)*fade for v,q in zip(p,out)]

def hair_warp(p):
 x,y,z=p
 if y<=-.30:return list(p)
 target=cranial(p);weight=smooth(-.30,-.10,y)
 target[0]+=a['hairSweep']*smooth(.13,.27,y)*smooth(.02,.12,z)
 return [v+(q-v)*weight for v,q in zip(p,target)]

summary={}
for part,operator in [('head',warp),('hair',hair_warp)]:
 o=objects['bright.'+part];arrays=list(o.data.shape_keys.key_blocks) if o.data.shape_keys else []
 blocks=[(k.name,k.data) for k in arrays] if arrays else [('Basis',o.data.vertices)];original=[runtime(v.co) for v in blocks[0][1]];maxmove=0.;counts={}
 for name,block in blocks:
  n=0
  for point in block:
   p=runtime(point.co);q=operator(p);dist=math.dist(p,q)
   if dist>1e-9:point.co=blender(q);n+=1;maxmove=max(maxmove,dist)
  counts[name]=n
 o.data.update();o['child_cast03_applied']=True
 o['child_cast03_design_sha256']=sha(args.design)
 o['bright_morph_authoring_intent']=str(o.get('bright_morph_authoring_intent',''))+' Child03: same continuous monotone cranial/face map on Basis and every absolute key; orbit rigid carrier and small local aperture around new globe centres. Native closed lids, normals and cervical interface must pass unchanged strict gates.'
 if part=='head':o['bright_morph_normal_policy']='basis-transport'
 # Protect all true cut-ring coordinates, not an approximate screen silhouette.
 preserved=0
 for p,v in zip(original,blocks[0][1]):
  if p[1]<=design['protectedBelowRawY']:
   assert math.dist(p,runtime(v.co))<1e-12;preserved+=1
 summary[part]={'movedMasterVertices':counts,'maximumRawMove':maxmove,'protectedVertices':preserved}
for o in bpy.data.objects:
 if o.get('bright_landmark') and o.parent==head:o.location=blender(warp(runtime(o.location)))
after={n:fingerprint(o) for n,o in objects.items()}
for name in objects:
 for key in ['index','uv','weights','matrix']:assert before[name][key]==after[name][key],(name,key)
 if name not in ['bright.head','bright.hair']:assert before[name]==after[name],name
new_landmarks={o['bright_landmark']:runtime(o.location) for o in bpy.data.objects if o.get('bright_landmark') and o.parent==head}
for key,new in zip(['leftEyeCenter','rightEyeCenter'],new_eyes):assert math.dist(new_landmarks[key],new)<3e-8
bpy.context.preferences.filepaths.save_version=0;args.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(args.output),compress=True)
report={'schema':1,'status':'EXTERNAL_CHILD_CANDIDATE_VISUAL_REVIEW_PENDING','character':char,'source':str(source),'sourceSHA256':sha(source),'candidate':str(args.output),'candidateSHA256':sha(args.output),'designSHA256':sha(args.design),'operatorSHA256':sha(__file__),'parts':summary,'landmarksBefore':landmarks,'landmarksAfter':new_landmarks,'fingerprintsBefore':before,'fingerprintsAfter':after,'invariants':['all body/wardrobe/hand meshes exact','topology/UV/weights/object matrices exact','true cervical interface exact','physical proxy15/bind21 unchanged','all four absolute acting targets transported together'],'closedEyes':'strict actual rig test required before approval'}
args.report.parent.mkdir(parents=True,exist_ok=True);args.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if not k.startswith('fingerprint')}))
