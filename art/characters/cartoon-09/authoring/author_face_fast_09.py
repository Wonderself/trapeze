"""One source-authored cartoon09 recast. No runtime warp or physical edit.
Large rounded casting, forward coherent optics, smooth orbital planes and tiny
closed mouth. The former Source03 artistic corridor is intentionally superseded.
"""
import bpy,json,math,hashlib,struct,sys,argparse
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return np.array([float(v.x),float(v.z),-float(v.y)])
def bl(p):return Vector((float(p[0]),-float(p[2]),float(p[1])))
def ss(a,b,x):
 t=np.clip((x-a)/(b-a),0.,1.);return t*t*t*(10.+t*(-15.+6.*t))
def fp(o):
 def h(xs):
  d=hashlib.sha256()
  for x in xs:d.update(struct.pack('<d',float(x)))
  return d.hexdigest()
 m=o.data
 return {'position':h(x for v in m.vertices for x in v.co),'index':h(x for t in m.polygons for x in t.vertices),'uv':h(x for l in m.uv_layers for p in l.data for x in p.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for p in k.data for x in p.co)for k in m.shape_keys.key_blocks}if m.shape_keys else{}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fp(o)for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);old=np.array([[rt(p.co)for p in k.data]for k in keys]);landmarks={o['bright_landmark']:o for o in bpy.data.objects if o.parent==head and o.get('bright_landmark')};eyes=np.array([rt(landmarks[s+'EyeCenter'].location)for s in ['left','right']]);mouth=rt(landmarks['mouth'].location);old_eye=float(head.get('bright_eye_scale'));new_eye=1.15;ratio=new_eye/old_eye

def cage(p):
 x,y,z=p;w=float(ss(-.210,-.095,y));out=np.array([x*(1+.13*w),-.160+(y+.160)*(1+.09*w),z*(1+.035*w)])
 # Broad oval cheeks and short soft jaw, not an enlarged vertical forehead.
 jaw=float(ss(-.180,-.125,y)*(1-ss(-.090,-.065,y))*ss(.035,.115,z));out[1]+=.008*jaw;out[0]*=1-.065*jaw;out[2]-=.0025*jaw
 cheek=math.exp(-.5*((abs(x)-.108)/.070)**2-.5*((y+.025)/.070)**2)*float(ss(.080,.145,z));out[0]+=(-1 if x<0 else 1)*.0045*cheek;out[2]+=.0075*cheek
 return out
new_eyes=np.array([cage(e)+np.array([0.,0.,.014])for e in eyes]);new_mouth=cage(mouth)
# Smooth union over all true acting shapes protects actual lid/globe contact;
# unlike a min/index-wise NoFlip ramp this has no damping staircase.
core=np.zeros(len(old[0]))
for e in eyes:
 for pose in old:
  r=np.linalg.norm(pose-e,axis=1);w=1-ss(.038,.082,r);core=1-(1-core)*(1-w)

def sculpt(p):
 x,y,z=p;q=cage(p)
 # Tiny convex closed-mouth volume: narrow the semantic mouth region once,
 # and reduce the raised lip, without touching the button nose.
 wm=float(ss(-.165,-.115,y)*(1-ss(-.040,-.010,y))*(1-ss(.055,.150,abs(x)))*ss(.090,.160,z))
 q[0]*=1-.22*wm
 q[2]+=(.166+.011*math.exp(-.5*((q[0]/.065)**2+((q[1]-new_mouth[1])/.052)**2))-q[2])*.48*wm
 q[1]+=.0025*wm*float(ss(.025,.060,abs(x)))
 # Separate rounded nasal tip. No broad Z flattening across nose/face.
 nose=math.exp(-.5*(x/.038)**2-.5*((y+.007)/.038)**2)*float(ss(.145,.178,z));q[0]*=1-.08*nose;q[2]+=.0015*nose
 # Peri-orbital shell joins convex cheek to the forward eyelid plane; lid
 # contact is transported separately and coherently with the actual globes.
 shell_union=0.;targets=[];weights=[]
 for eo,en in zip(eyes,new_eyes):
  d=p-eo;u=math.sqrt((d[0]/.102)**2+(d[1]/.091)**2);w=(1-float(ss(.65,1.15,u)))*float(ss(.095,.135,z))
  # Keep central nasal bridge distinct from the eye surround.
  w*=float(ss(.025,.047,abs(x)))
  if w>0:weights.append(w);targets.append(en[2]+.028-.42*(q[0]-en[0])**2-.22*(q[1]-en[1])**2);shell_union=1-(1-shell_union)*(1-w)
 if weights:q[2]+=(sum(t*w for t,w in zip(targets,weights))/sum(weights)-q[2])*min(.55,shell_union*.55)
 return q
def eye_transport(p0):
 q=sculpt(p0)
 for eo,en in zip(eyes,new_eyes):
  weight=1-float(ss(.038,.082,np.linalg.norm(p0-eo)))
  if weight>0:q=q*(1-weight)+(en+(p0-eo)*ratio)*weight
 return q
proposed=np.array([[eye_transport(p0)for p0 in pose]for pose in old])
# Quietly widening a neutral aperture must not also open the true Blink target.
# The Source08 closure is rigidly/isotropically transported into Source09.
for key_index in [0,2,3,4]:
 for i,p0 in enumerate(old[key_index]):
  for eo,en in zip(eyes,new_eyes):
   d=p0-eo;r=math.sqrt((d[0]/.050)**2+(d[1]/.040)**2+(d[2]/.075)**2);w=(1-float(ss(.90,1.35,r)))*float(ss(.120,.145,p0[2]));proposed[key_index,i,1]+=.16*(proposed[key_index,i,1]-en[1])*w
# Acting deltas in the true lid-contact neighborhood remain the original
# transported deltas, while the new neutral aperture is carried from Basis.
for key_index in [2,3,4]:
 for i,p0 in enumerate(old[0]):
  weight=0.
  for eo in eyes:
   for point in [p0,old[1,i]]:
    w=1-float(ss(.040,.075,np.linalg.norm(point-eo)));weight=1-(1-weight)*(1-w)
  if weight>0:
   rigid=proposed[0,i]+(old[key_index,i]-old[0,i])*ratio
   proposed[key_index,i]=proposed[key_index,i]*(1-weight)+rigid*weight
# The complete saved cervical neighborhood remains exactly the input.
neck=old[0,:,1]<=-.221;assert np.array_equal(proposed[:,neck],old[:,neck])
idx=np.array([list(t.vertices)for t in head.data.polygons])
def n(ps):
 v=np.cross(ps[:,idx[:,1]]-ps[:,idx[:,0]],ps[:,idx[:,2]]-ps[:,idx[:,0]]);area=np.linalg.norm(v,axis=-1);return v/np.maximum(area[:,:,None],1e-20),area
n0,ar0=n(old);n1,ar1=n(proposed);dots=np.sum(n0*n1,axis=-1);valid=(ar0>1e-15)&(ar1>1e-15)
# Honest comparison only: new casting can intentionally rotate former adult
# anatomical planes. Do not silently relax the previous .25 qualification.
below=np.argwhere((dots<.25)&valid);negative=np.argwhere((dots<0)&valid);assert np.isfinite(proposed).all();assert float((ar1/np.maximum(ar0,1e-20))[valid].min())>.03,'A crushed triangle is not stylisation'
for k,row in zip(keys,proposed):
 for v,q in zip(k.data,row):v.co=bl(q)
for name,o in landmarks.items():
 if name in ['leftEyeCenter','rightEyeCenter']:q=new_eyes[0 if name.startswith('left')else 1]
 elif name in ['leftEyeSocket','rightEyeSocket']:
  j=0 if name.startswith('left')else 1;q=new_eyes[j]+(rt(o.location)-eyes[j])*ratio
 else:q=sculpt(rt(o.location))
 o.location=bl(q)
head['bright_eye_scale']=new_eye;head['cartoon09_cast_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Cartoon09 radical authored recast: broad rounded13percent head cage, child cheeks/short jaw, small convex closed mouth, short nasal tip; smooth orbital shell and forward coherent globe/lid transport1.15 from1.08. Neutral/open acting aperture16percent taller only, true Blink left transported closed. Four absolute keys authored by same 3D map, no runtime warp. Former Source03 artistic corridor intentionally superseded; physical rig/full cervical band exact.'
# All native cards/UVs retained, reshaped into broad soft swept clumps.
hold=np.array([[rt(p.co)for p in k.data]for k in hair.data.shape_keys.key_blocks]);hb=hold[0];hair_delta=[]
for p0 in hb:
 x,y,z=p0;q=cage(p0)
 if char=='marc':
  w=float(ss(.020,.120,z)*ss(.100,.190,y)*(1-ss(.320,.410,y))*(1-ss(.160,.230,abs(x))));mass=sum(v*math.exp(-.5*((x-c)/.042)**2)for c,v in [(-.13,.4),(-.065,.75),(0,1.),(.07,.8),(.13,.5)])
  q[0]-=.027*w;q[1]-=.034*w*math.exp(-.5*((x+.03)/.10)**2);q[2]+=.013*mass*w
 else:
  side=float(ss(.120,.190,abs(x)));length=float(ss(-.430,-.300,y)*(1-ss(.060,.170,y)));w=side*length*float(ss(-.120,.025,z));sgn=-1 if x<0 else 1
  q[0]+=sgn*(.012*math.sin((y+.16)*8+sgn*.5)-.012*(1-float(ss(-.24,-.10,y))))*w;q[2]+=.017*math.sin((y+.12)*8+sgn*.4)*w
 hair_delta.append(q-p0)
hair_delta=np.array(hair_delta)
for k,row in zip(hair.data.shape_keys.key_blocks,hold+hair_delta[None,:,:]):
 for v,q in zip(k.data,row):v.co=bl(q)
hair['cartoon09_cast_applied']=True;hair['bright_morph_authoring_intent']=str(hair.get('bright_morph_authoring_intent',''))+' Cartoon09 broad head-fitted swept5clumps boy / rounded long side masses girl, same structural offset Basis/Wind, no cards/UV/count changes.'
for o in [head,hair]:o.data.update()
after={n:fp(o)for n,o in objects.items()}
for name in objects:
 if name not in ['bright.head','bright.hair']:assert before[name]==after[name],name
 for attr in ['index','uv','weights','matrix']:assert before[name][attr]==after[name][attr],(name,attr)
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'CARTOON09_ART_AND_NORMAL_REFERENCE_REVIEW_REQUIRED'if len(below)else'CARTOON09_NATIVE_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'operator':str(Path(__file__)),'operatorSHA256':sha(__file__),'faceFastRevision':'soft-orbit055-curved-mouth048-broad-rim', 'master':str(a.output),'masterSHA256':sha(a.output),'eyeScale':{'before':old_eye,'after':new_eye,'forwardRaw':.014,'neutralApertureY':1.16,'trueBlinkNoApertureCorrection':True},'normalComparison':{'oldThreshold':.25,'minimumDot':float(dots[valid].min()),'belowOldThreshold':len(below),'negativeDots':len(negative),'minimumAreaRatio':float((ar1/np.maximum(ar0,1e-20))[valid].min()),'belowThresholdKeyFaceIDs':below.tolist(),'note':'These are not silently approved. New anatomical plane rotation must be reviewed; no per-index damping or threshold rewrite.'},'allOtherMeshesBodyHandsRigExact':True,'cervicalBandExact':True,'headBounds':[[float(proposed[0,:,j].min()),float(proposed[0,:,j].max())]for j in range(3)],'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items()if k not in ['before','after']}))
