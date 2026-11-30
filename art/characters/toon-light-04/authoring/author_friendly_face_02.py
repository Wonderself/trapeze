"""One focused source corrective after the actual SOFT02 native art review.
Source01 body, cranial shape, optics1.15 and both hairstyles remain unchanged.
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
  s=hashlib.sha256()
  for v in values:s.update(struct.pack('<d',float(v)))
  return s.hexdigest()
 m=o.data
 return {'position':h(v for p in m.vertices for v in p.co),'index':h(v for p in m.polygons for v in p.vertices),'uv':h(v for l in m.uv_layers for p in l.data for v in p.uv),'weights':h(v for p in m.vertices for g in p.groups for v in [p.index,g.group,g.weight]),'matrix':h(v for r in o.matrix_local for v in r),'keys':{k.name:h(v for p in k.data for v in p.co) for k in m.shape_keys.key_blocks} if m.shape_keys else {}}
a=argparse.ArgumentParser();a.add_argument('--output',type=Path,required=True);a.add_argument('--report',type=Path,required=True);a=a.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=baseline['character'];head=bpy.data.objects['bright.head'];assert head.get('toon_light04_applied') and not head.get('toon_friendly02_applied');assert abs(head['bright_eye_scale']-1.15)<1e-12
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);assert [k.name for k in keys][1:]==['Blink','Expression','Effort','Relief']
landmarks={o['bright_landmark']:runtime(o.location) for o in bpy.data.objects if o.get('bright_landmark') and o.parent==head};eyes=[landmarks[k] for k in ['leftEyeCenter','rightEyeCenter']]
# These are CPU ray intersections with the ACTUAL native02 image mouth corners,
# not the former +/-0.043 anchor or the lower-lip mouth marker.
corners={'marc':[[-.071,-.064,.178],[.071,-.067,.178]],'claire':[[-.0592,-.05855,.1846],[.05955,-.05928,.1835]]}[char]
halfwidth=sum(abs(p[0]) for p in corners)/2;seam_y=sum(p[1] for p in corners)/2;rise=.018 if char=='marc' else .016

def structural(p):
 x,y,z=p;out=list(p)
 if y<=-.170:return out
 front=smooth(.105,.162,z);r=abs(x)/halfwidth
 curve=min(1.,r)**1.9*(1-smooth(1.05,1.70,r));vertical=math.exp(-.5*((y-seam_y)/.043)**2)
 dy=rise*curve*vertical*front*smooth(-.170,-.120,y)*(1-smooth(.0,.025,y));out[1]+=dy
 out[2]-=.002*math.exp(-.5*((x/.065)**2+((y-seam_y)/.035)**2))*front
 for side in [-1,1]:
  cheek=compact(p,(side*.105,-.075,.135),(.110,.105,.115))*front*smooth(-.17,-.11,y)
  out[0]+=side*.0035*cheek;out[2]+=.012*cheek
 chin=compact(p,(0,-.140,.138),(.095,.040,.080))*front*smooth(-.170,-.120,y)
 out[1]+=.005*chin;out[2]-=.003*chin
 return out

def aperture(p):
 x,y,z=p;delta=[0.,0.,0.]
 for eye in eyes:
  r=math.sqrt(((x-eye[0])/.050)**2+((y-eye[1])/.036)**2+((z-eye[2])/.075)**2);weight=(1-smooth(.90,1.45,r))*smooth(.115,.148,z)
  delta[0]+=.10*(x-eye[0])*weight;delta[1]+=.32*(y-eye[1])*weight
 return delta
basis=[runtime(p.co) for p in keys[0].data];structural_delta=[[b-a for a,b in zip(p,structural(p))] for p in basis];opening_delta=[aperture(p) for p in basis]
for key_index,key in enumerate(keys):
 for i,v in enumerate(key.data):
  p=runtime(v.co);delta=structural_delta[i];extra=[0.,0.,0.] if key_index==1 else opening_delta[i]
  v.co=blender([x+d+e for x,d,e in zip(p,delta,extra)])
for o in bpy.data.objects:
 if o.get('bright_landmark') and o.parent==head:o.location=blender(structural(runtime(o.location)))
head['toon_friendly02_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Friendly02 intentional morph corrective: actual native mouth corners raised by continuous closed-smile field; Basis aperture +32%Y/+10%X. Blink target receives NO opening displacement. Expression/Effort/Relief receive the SAME Basis opening displacement so all preexisting relative acting deltas and fully closed combinations remain unchanged. All targets share constant structural face displacement.';head.data.update()
after={n:fingerprint(o) for n,o in objects.items()}
for n in objects:
 if n!='bright.head':assert before[n]==after[n],n
 for k in ['index','uv','weights','matrix']:assert before[n][k]==after[n][k],(n,k)
for i,p in enumerate(basis):
 if p[1]<=-.170:assert runtime(keys[0].data[i].co)==p
samples=[{'point':p,'after':structural(p),'rise':structural(p)[1]-p[1]} for p in corners];center=[0.,seam_y+.004,.184];samples.append({'point':center,'after':structural(center),'rise':structural(center)[1]-center[1]})
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'FRIENDLY_FACE02_ACTUAL_NATIVE_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'mouthCornerMeasurements':samples,'openAperture':{'Y':1.32,'X':1.10,'eyeScale':1.15,'blinkOpeningDisplacement':0,'otherActingRelativeDeltasUnchanged':True},'allNonHeadMeshesExact':True,'neckBelowRawYProtected':-.170,'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['before','after']}))
