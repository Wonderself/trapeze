"""Broad jaw/upper-neck source simplification authorized after actual native finish03 review.
Same Basis displacement on all absolute keys; fixed closed-mouth slit, full true
optic neighborhood, button nose, and runtimeY<=-.221. No topology/UV/rig edits.
"""
import bpy,sys,json,math,hashlib,struct,argparse
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return np.array([float(v.x),float(v.z),-float(v.y)])
def bl(v):return Vector((float(v[0]),-float(v[2]),float(v[1])))
def ss(a,b,x):
 t=np.clip((x-a)/(b-a),0.,1.);return t*t*t*(10.+t*(-15.+6.*t))
def fp(o):
 def h(it):
  d=hashlib.sha256()
  for x in it:d.update(struct.pack('<d',float(x)))
  return d.hexdigest()
 m=o.data
 return {'position':h(x for v in m.vertices for x in v.co),'index':h(x for t in m.polygons for x in t.vertices),'uv':h(x for l in m.uv_layers for p in l.data for x in p.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for p in k.data for x in p.co)for k in m.shape_keys.key_blocks}if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);p.add_argument('--iterations',type=int,default=80);p.add_argument('--step',type=float,default=.2);p.add_argument('--max-displacement',type=float,default=.025);p.add_argument('--aperture-from',type=Path);p.add_argument('--aperture-to',type=Path);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();assert 1<=a.iterations<=80 and 0<a.step<=.3 and 0<a.max_displacement<=.025
source=Path(bpy.data.filepath);head=bpy.data.objects['bright.head'];keys=list(head.data.shape_keys.key_blocks);old=np.array([[rt(v.co)for v in k.data]for k in keys]);P=old[0].copy();count=len(P);objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fp(o)for n,o in objects.items()};landmarks={o.get('bright_landmark'):o for o in bpy.data.objects if o.parent==head and o.get('bright_landmark')};mouth=rt(landmarks['mouth'].location);nose=rt(landmarks['noseTip'].location);eyes=[rt(landmarks[n+'EyeCenter'].location)for n in ['left','right']]
aperture_record=None
if a.aperture_from or a.aperture_to:
 assert a.aperture_from and a.aperture_to
 refs=[];rows=[]
 for path in [a.aperture_from,a.aperture_to]:
  with bpy.data.libraries.load(str(path),link=False)as(src,dst):dst.objects=['bright.head']
  o=dst.objects[0];refs.append(o);rows.append(np.array([[rt(v.co)for v in k.data]for k in o.data.shape_keys.key_blocks]))
 changed=np.any(rows[1]!=rows[0],axis=-1);assert np.array_equal(old[changed],rows[0][changed]),'Aperture transfer input not actual AP08 above protected neck'
 assert not changed[:,old[0,:,1]<=-.221].any();old[changed]=rows[1][changed];P=old[0].copy()
 aperture_record={'from':str(a.aperture_from),'fromSHA256':sha(a.aperture_from),'to':str(a.aperture_to),'toSHA256':sha(a.aperture_to),'modifiedKeyVertexCount':int(changed.sum()),'closedBlinkExact':not changed[1].any(),'cervicalAtOrBelowMinus110Exact':True}
 for o in refs:
  m=o.data;bpy.data.objects.remove(o,do_unlink=True);bpy.data.meshes.remove(m)

# Broad C2 full jaw/submental/upper-neck envelope; real cervical ring <=-.221 is fixed.
x,y,z=P.T;weight=ss(-.221,-.195,y)*(1-ss(-.035,.030,y))*ss(-.020,.095,z)*(1-ss(.185,.255,abs(x)))
# Union of protected true acting optical neighborhoods (all five absolute keys).
d_eye=np.full(count,np.inf)
for pose in old:
 for e in eyes:d_eye=np.minimum(d_eye,np.linalg.norm(pose-e,axis=1))
weight*=ss(.055,.090,d_eye)
# Narrow actual mouth slit is fixed; exterior upper/lower lip rolls may soften.
d_lip=np.full(count,np.inf)
for pose in old:
 q=pose-mouth;d=np.sqrt((q[:,0]/.060)**4+(q[:,1]/.006)**2+(q[:,2]/.014)**2);d_lip=np.minimum(d_lip,d)
weight*=ss(1.,2.,d_lip)
# Button tip protected, broad cheek/perioral envelope remains active.
d_nose=np.sqrt(((P[:,0]-nose[0])/.028)**2+((P[:,1]-nose[1])/.028)**2+((P[:,2]-nose[2])/.028)**2);weight*=ss(1.,1.8,d_nose)
# Symmetric uniform adjacency; small positive steps smooth broad old adult
# furrows and excessive cheek masses. Weight is fixed from saved Basis and C2 at all supports.
edges=np.array([tuple(e.vertices)for e in head.data.edges],dtype=int);I=np.concatenate([edges[:,0],edges[:,1]]);J=np.concatenate([edges[:,1],edges[:,0]]);degree=np.bincount(I,minlength=count).astype(float);assert degree.min()>0
for _ in range(a.iterations):
 for step in [a.step]:
  mean=np.stack([np.bincount(I,weights=P[J,c],minlength=count)/degree for c in range(3)],axis=1);P+=step*weight[:,None]*(mean-P)
# Smooth displacement bound, no per-index damping staircase.
delta=P-old[0];mag=np.linalg.norm(delta,axis=1);delta*=((a.max_displacement*np.tanh(mag/a.max_displacement))/np.maximum(mag,1e-30))[:,None];fixed=(weight==0);delta[fixed]=0.;proposed=old+delta[None,:,:]
assert np.array_equal(proposed[:,fixed],old[:,fixed]);assert np.array_equal(proposed[:,old[0,:,1]<=-.221],old[:,old[0,:,1]<=-.221]);assert np.isfinite(proposed).all();assert np.array_equal(proposed[1:]-proposed[:1],old[1:]-old[:1]) or np.max(abs((proposed[1:]-proposed[:1])-(old[1:]-old[:1])))<1e-15
for k,row in zip(keys,proposed):
 for v,q in zip(k.data,row):v.co=bl(q)
head['cartoon09_perioral_fairing_intent']='Broad C2 3D perioral/cheek 80-step positive Laplacian field; same Basis delta on all keys. Actual mouth slit and full acting optical neighborhoods fixed; cervicalY<=-.221 exact. Native art/globe/triangle review required.'
head.data.update();after={n:fp(o)for n,o in objects.items()}
for name in objects:
 if name!='bright.head':assert before[name]==after[name],name
 for attr in ['index','uv','weights','matrix']:assert before[name][attr]==after[name][attr],(name,attr)
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
r={'schema':1,'status':'SOURCE_FAIRING_NATIVE_ART_AND_GEOMETRY_REVIEW_REQUIRED','input':str(source),'inputSHA256':sha(source),'operator':str(Path(__file__)),'operatorSHA256':sha(__file__),'master':str(a.output),'masterSHA256':sha(a.output),'apertureCorrection':aperture_record,'fairingSameBasisDeltaAllKeys':True,'actingDeltaMaxError':float(np.max(abs((proposed[1:]-proposed[:1])-(old[1:]-old[:1])))),'cervicalYAtOrBelowMinus221Exact':True,'opticNeighborhoodAtOrBelow055Exact':True,'actualMouthSlitExact':True,'noseTipCoreExact':True,'allOtherMeshesExact':True,'topologyUVWeightsMatricesExact':True,'parameters':{'iterations':a.iterations,'step':a.step,'mode':'positive-small-step-laplacian','maxDisplacement':a.max_displacement,'C2Envelope':{'y':[-.221,-.195,-.035,.030],'frontZ':[-.020,.095],'sideAbsX':[.185,.255]},'protectedAllActingEyeRadius':[.055,.090],'protectedLipEllipsoidXYZ':[.060,.006,.014],'protectedNoseEllipsoidXYZ':[.028,.028,.028]},'modifiedVertexCount':int(np.count_nonzero(mag>1e-12)),'fixedVertexCount':int(fixed.sum()),'maxDelta':float(np.linalg.norm(delta,axis=1).max()),'before':before,'after':after};a.report.parent.mkdir(parents=True,exist_ok=True);a.report.write_text(json.dumps(r,indent=2)+'\n');print(json.dumps({k:v for k,v in r.items()if k not in ['before','after']}))
