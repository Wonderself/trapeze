"""Sun08: one localized authored lip/throat correction, no global face restart."""
import bpy,json,math,hashlib,struct,argparse,sys
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return [float(v.x),float(v.z),-float(v.y)]
def bl(p):return Vector((float(p[0]),-float(p[2]),float(p[1])))
def ss(a,b,x):
 t=np.clip((x-a)/(b-a),0.,1.);return t*t*t*(10.+t*(-15.+6.*t))
def fingerprint(o):
 def h(vals):
  d=hashlib.sha256()
  for v in vals:d.update(struct.pack('<d',float(v)))
  return d.hexdigest()
 m=o.data
 return {'position':h(x for v in m.vertices for x in v.co),'index':h(x for t in m.polygons for x in t.vertices),'uv':h(x for l in m.uv_layers for p in l.data for x in p.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for p in k.data for x in p.co)for k in m.shape_keys.key_blocks}if m.shape_keys else{}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];head=bpy.data.objects['bright.head'];assert head.get('sun07_animation_cast_applied');objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fingerprint(o)for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);old=np.array([[rt(p.co)for p in k.data]for k in keys]);q=old[0];x,y,z=q.T;landmarks={o['bright_landmark']:o for o in bpy.data.objects if o.parent==head and o.get('bright_landmark')};mouth=np.array(rt(landmarks['mouth'].location));delta=np.zeros_like(q)
# Local lower-lip volume, not another mouth/face scale. The shared closed lip
# contact points receive the same analytic offset; the external lip stays round.
seam=mouth[1]+.013+.006*np.minimum(1.,np.abs(x)/.066)**2
lower=ss(.000,.006,seam-y);lip=np.exp(-((x/.076)**4))*np.exp(-(((y-mouth[1])/.018)**4))*ss(.110,.155,z)*(1-ss(-.043,-.035,y))
delta[:,2]-=.0038*lip
delta[:,1]-=.18*(y-seam)*lip*lower
join=np.exp(-((np.abs(x)-.055)/.024)**2)*np.exp(-((y-(mouth[1]+.007))/.027)**2)*ss(.105,.150,z)*(1-ss(-.043,-.035,y))
delta[:,2]-=.0010*join;delta[:,1]+=.0006*join
# Explicit regular convex transverse sections replace the V-cords/laryngeal
# surface. Y parametrizes a curved profile; x/z remain an oval, never a plane.
yk=np.array([-.235,-.215,-.190,-.165,-.140,-.120]);rx=np.array([.115,.112,.103,.100,.109,.125]if char=='marc'else[.100,.098,.095,.098,.105,.115]);rz=np.array([.105,.117,.128,.148,.170,.180]if char=='marc'else[.082,.090,.100,.120,.145,.168]);centre=-.050 if char=='marc'else-.055
Rxs=np.zeros(len(q));Rzs=np.zeros(len(q))
for i,yy in enumerate(y):
 j=int(np.clip(np.searchsorted(yk,yy)-1,0,len(yk)-2));t=float(ss(yk[j],yk[j+1],yy));Rxs[i]=rx[j]+(rx[j+1]-rx[j])*t;Rzs[i]=rz[j]+(rz[j+1]-rz[j])*t
rad=np.sqrt((x/Rxs)**2+((z-centre)/Rzs)**2);target=q.copy();target[:,0]=x/np.maximum(rad,1e-12);target[:,2]=centre+(z-centre)/np.maximum(rad,1e-12)
wn=ss(-.221,-.207,y)*(1-ss(-.145,-.120,y))*ss(-.130,-.055,z)*(1-ss(.130,.175,np.abs(x)))
nd=(target-q)*(.90*wn)[:,None];length=np.linalg.norm(nd,axis=1);nd*=((.008*np.tanh(length/.008))/np.maximum(length,1e-20))[:,None];delta+=nd
idx=np.array([list(t.vertices)for t in head.data.polygons])
def norms(ps):
 n=np.cross(ps[:,idx[:,1]]-ps[:,idx[:,0]],ps[:,idx[:,2]]-ps[:,idx[:,0]]);return n/np.maximum(np.linalg.norm(n,axis=-1)[:,:,None],1e-20)
n0=norms(old);factor=1.
for iteration in range(16):
 proposed=old+delta[None,:,:]*factor;dots=np.sum(n0*norms(proposed),axis=-1)
 if float(dots.min())>=.25:break
 factor*=.9
assert float(dots.min())>=.25;assert factor>=.60,'Stop rather than silently erase the proposed correction';delta*=factor;proposed=old+delta[None,:,:]
assert np.array_equal(proposed[:,y>=-.035],old[:,y>=-.035]);assert np.array_equal(proposed[:,y<=-.221],old[:,y<=-.221])
for k,points in zip(keys,proposed):
 for v,xyz in zip(k.data,points):v.co=bl(xyz)
for name in ['mouth','chin']:
 o=landmarks[name];v=np.array(rt(o.location));i=int(np.argmin(np.linalg.norm(q-v,axis=1)));o.location=bl(v+delta[i])
head['sun08_lips_sections_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Sun08: local lower-lip bourrelet retraction3.8mmraw and thickness18percent, perioral joins1mmraw; no further mouth scale. Anterior throat rebuilt toward explicit smooth convex oval sections, C2support and smooth8mmraw displacement bound, not a diffusion of existing cords. Same structural delta Basis+4keys; Source03 orbital corridor/true lids/nose above-.035raw and full cervical band below-.221raw exact. Hair07/body/rig untouched.';head.data.update();after={n:fingerprint(o)for n,o in objects.items()}
for n in objects:
 if n!='bright.head':assert before[n]==after[n],n
 for attr in ['index','uv','weights','matrix']:assert before[n][attr]==after[n][attr],(n,attr)
changed=np.where(np.linalg.norm(delta,axis=1)>1e-8)[0];assert len(changed)>100;bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SUN08_LOCAL_NATIVE_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'operator':str(Path(__file__)),'operatorSHA256':sha(__file__),'master':str(a.output),'masterSHA256':sha(a.output),'globalNoFlipFactor':factor,'minimumDotAllFiveKeysVs07':float(dots.min()),'noFlipThreshold':.25,'movedMasterVertices':len(changed),'maximumRawMove':float(np.linalg.norm(delta,axis=1).max()),'maximumNeckCorrectionRaw':float(np.linalg.norm(nd*factor,axis=1).max()),'lowerLipRetractionRaw':.0038*factor,'lowerLipThicknessFactor':1-.18*factor,'sectionProfile':{'y':yk.tolist(),'radiusX':rx.tolist(),'radiusZ':rz.tolist(),'centerZ':centre,'smoothBoundRaw':.008},'changedBounds':[[float(q[changed,j].min()),float(q[changed,j].max())]for j in range(3)],'orbitalCorridorNoseLidsExact':True,'completeCervicalBandExact':True,'allOtherMeshesIncludingHair07HandsBodyExact':True,'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items()if k not in ['before','after']}))
