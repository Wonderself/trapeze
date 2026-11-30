"""Sun07 authored child animation casting. One offline source candidate.
Bounded lower-face XYZ, neck fairing, and curved hair. Source03 eye corridor exact.
No body/rig/UV/topology/material/runtime edits; no index-wise NoFlip attenuation.
"""
import bpy,json,math,hashlib,struct,argparse,sys
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return [float(v.x),float(v.z),-float(v.y)]
def bl(p):return Vector((float(p[0]),-float(p[2]),float(p[1])))
def ss(a,b,x):
 t=np.clip((x-a)/(b-a),0.,1.);return t*t*t*(10.+t*(-15.+6.*t))
def fp(o):
 def h(values):
  d=hashlib.sha256()
  for v in values:d.update(struct.pack('<d',float(v)))
  return d.hexdigest()
 m=o.data;return {'position':h(x for v in m.vertices for x in v.co),'index':h(x for t in m.polygons for x in t.vertices),'uv':h(x for l in m.uv_layers for v in l.data for x in v.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for v in k.data for x in v.co)for k in m.shape_keys.key_blocks}if m.shape_keys else{}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());c=base['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert head.get('whole_game06_orbital03_applied');assert not head.get('sun07_animation_cast_applied');objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fp(o)for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);old=np.array([[rt(v.co)for v in k.data]for k in keys]);q=old[0];x,y,z=q.T;delta=np.zeros_like(q)
# A smaller, softer closed mouth rather than the large reflective muzzle.
wm=ss(-.145,-.105,y)*(1-ss(-.047,-.035,y))*(1-ss(.075,.130,np.abs(x)))*ss(.095,.145,z)
delta[:,0]-=.075*x*wm
delta[:,2]-=.0055*wm*np.exp(-((y+.074)/.040)**2)
delta[:,1]-=.070*(y+.066)*wm
# Gentle closed smile corners. The fine lip anatomy is retained, not flattened.
delta[:,1]+=.0018*wm*ss(.028,.062,np.abs(x))
# Compact lower third; rounded lower cheeks and a less projecting child chin.
wj=ss(-.175,-.142,y)*(1-ss(-.085,-.058,y))*(1-ss(.125,.180,np.abs(x)))*ss(.025,.110,z)
delta[:,1]+=.075*(-.065-y)*wj
delta[:,2]-=.0030*wj*(1-ss(.070,.115,np.abs(x)))
lowcheek=ss(-.140,-.108,y)*(1-ss(-.070,-.040,y))*ss(.040,.085,np.abs(x))*(1-ss(.135,.180,np.abs(x)))*ss(.060,.130,z)
delta[:,2]+=.0027*lowcheek
# Fair only the repaired throat above the protected complete cervical ring.
# A short symmetric XYZ fairing removes laryngeal/side-cord facets without a
# global face smoothing or a fitted planar sheet.
tri=np.array([list(t.vertices)for t in head.data.polygons]);adj=[set()for p in q]
for ids in tri:
 for i in ids:adj[i].update(j for j in ids if i!=j)
width=max(map(len,adj));ns=np.array([list(a)+[i]*(width-len(a))for i,a in enumerate(adj)])
wn=ss(-.221,-.202,y)*(1-ss(-.155,-.130,y))*(1-ss(.125,.175,np.abs(x)))*ss(-.125,-.045,z)
f=q.copy()
for iteration in range(8):f+=.20*wn[:,None]*(f[ns].mean(axis=1)-f)
nd=f-q;dn=np.linalg.norm(nd,axis=1);nd*=np.minimum(1.,.0040/np.maximum(dn,1e-20))[:,None];delta+=nd
# One global continuous amplitude guard. No per-index damped staircase.
def normals(ps):
 n=np.cross(ps[:,tri[:,1]]-ps[:,tri[:,0]],ps[:,tri[:,2]]-ps[:,tri[:,0]]);return n/np.maximum(np.linalg.norm(n,axis=-1)[:,:,None],1e-20)
n0=normals(old);factor=1.
for attempt in range(20):
 proposed=old+delta[None,:,:]*factor;dots=np.sum(n0*normals(proposed),axis=-1)
 if float(dots.min())>=.25:break
 factor*=.85
assert float(dots.min())>=.25;assert factor>=.55,'Do not silently dilute the proposed casting to pass'
delta*=factor;proposed=old+delta[None,:,:]
# Keep the entire repaired Source03 orbital corridor and nose, not merely rims.
assert np.array_equal(proposed[:,y>=-.035],old[:,y>=-.035]);assert np.array_equal(proposed[:,y<=-.221],old[:,y<=-.221])
for k,points in zip(keys,proposed):
 for v,p0 in zip(k.data,points):v.co=bl(p0)
# Only lower-face descriptive landmarks follow the same authored mouth mapping;
# optics/brows/cheeks/neck landmarks and every physical object remain exact.
for o in bpy.data.objects:
 if o.parent==head and o.get('bright_landmark')in['mouth','chin']:
  p0=np.array(rt(o.location));i=int(np.argmin(np.linalg.norm(q-p0,axis=1)));o.location=bl(p0+delta[i])
head['sun07_animation_cast_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Sun07: smaller soft closed mouth, bounded perioral projection reduction, compact lower third and convex low cheeks;8x.20 local throat fairing. Same structural offset Basis+4keys. Entire Source03 orbital corridor y>=-.035 and full cervical band y<=-.221 exact. Single global amplitude guard, no index-wise NoFlip attenuation. No optics/physical/body/material change.'
hold=np.array([[rt(v.co)for v in k.data]for k in hair.data.shape_keys.key_blocks]);hb=hold[0];hd=np.zeros_like(hb)
for i,p0 in enumerate(hb):
 hx,hy,hz=p0
 if c=='marc':
  w=float(ss(.050,.125,hz)*ss(.115,.175,hy)*(1-ss(.270,.325,hy))*(1-ss(.115,.180,abs(hx))));g=math.exp(-.5*((hx+.035)/.078)**2)
  hd[i]+=[.024*w*g,-.028*w*g,.021*w*g]
  crown=float(ss(.230,.300,hy)*ss(-.035,.125,hz)*(1-ss(.130,.195,abs(hx))));mass=math.exp(-.5*((hx+.055)/.065)**2)+.55*math.exp(-.5*((hx-.070)/.055)**2)
  hd[i,1]+=.008*crown*mass;hd[i,2]+=.007*crown*mass
 else:
  side=float(ss(.125,.190,abs(hx)));long=float(ss(-.420,-.300,hy)*(1-ss(.060,.150,hy)));front=float(ss(-.100,.030,hz));w=side*long*front;sgn=-1 if hx<0 else 1;tip=float(1-ss(-.230,-.100,hy))
  hd[i,0]+=sgn*(.009*math.sin((hy+.13)*10+sgn*.4)-.010*tip)*w
  hd[i,2]+=(.014*math.sin((hy+.12)*9+sgn*.35)+.010*tip)*w
for k,points in zip(hair.data.shape_keys.key_blocks,hold+hd[None,:,:]):
 for v,p0 in zip(k.data,points):v.co=bl(p0)
hair['sun07_animation_cast_applied']=True;hair['bright_morph_authoring_intent']=str(hair.get('bright_morph_authoring_intent',''))+' Sun07: soft swept boy forelock and2rounded crown masses, girl S-drape/rounded inward tips with long Y exact; identical structural offset Basis/Wind and same native cards/UVs.'
for o in [head,hair]:o.data.update()
after={n:fp(o)for n,o in objects.items()}
for n in objects:
 if n not in ['bright.head','bright.hair']:assert before[n]==after[n],n
 for attr in ['index','uv','weights','matrix']:assert before[n][attr]==after[n][attr],(n,attr)
changed=np.where(np.linalg.norm(delta,axis=1)>1e-8)[0];assert len(changed)>100
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SUN07_ONE_CANDIDATE_NATIVE_REVIEW_PENDING','character':c,'input':str(source),'inputSHA256':sha(source),'operatorSHA256':sha(__file__),'master':str(a.output),'masterSHA256':sha(a.output),'globalNoFlipFactor':factor,'minimumDotAll5KeysVsSource03':float(dots.min()),'unchangedThreshold':.25,'movedHeadMasterVertices':int(len(changed)),'maximumRawMove':float(np.linalg.norm(delta,axis=1).max()),'changedBounds':[[float(q[changed,j].min()),float(q[changed,j].max())]for j in range(3)],'wholeOrbitalCorridorAboveMinusPoint035Exact':True,'completeNeckBandBelowMinusPoint221Exact':True,'allOtherMeshesBodyRigHandsExact':True,'hair':{'movedMasterVertices':int(np.sum(np.linalg.norm(hd,axis=1)>1e-8)),'maximumRawMove':float(np.linalg.norm(hd,axis=1).max()),'ClaireLengthYExact':c!='claire'or bool(np.all(hd[:,1]==0))},'before':before,'after':after};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items()if k not in ['before','after']}))
