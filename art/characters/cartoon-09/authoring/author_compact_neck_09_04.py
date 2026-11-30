"""Offline transverse oval neck source authoring; never runtime deformation.
Apply after corrected HEAD09. Existing eye geometry HOLDs remain unchanged.
"""
import bpy,json,math,hashlib,struct,argparse,sys
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return [float(v.x),float(v.z),float(-v.y)]
def bl(v):return Vector((float(v[0]),float(-v[2]),float(v[1])))
def ss(a,b,x):
 t=np.clip((x-a)/(b-a),0.,1.);return t*t*t*(10.+t*(-15.+6.*t))
def fp(o):
 def h(xs):
  d=hashlib.sha256()
  for x in xs:d.update(struct.pack('<d',float(x)))
  return d.hexdigest()
 m=o.data
 return{'position':h(x for v in m.vertices for x in v.co),'triangles':h(i for p in m.polygons for i in p.vertices),'uv':h(x for l in m.uv_layers for v in l.data for x in v.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for row in o.matrix_world for x in row),'keys':{k.name:h(x for v in k.data for x in v.co)for k in m.shape_keys.key_blocks}if m.shape_keys else{}}
def rig():return[[b.name,[[float(v)for v in row]for row in b.matrix_local]]for b in bpy.data.objects['bright.render-bind'].data.bones]
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()and not a.report.exists()
source=Path(bpy.data.filepath).resolve();assert '/workspace/trapeze/'not in str(a.output.resolve()),'Staging only, outside canonical repository';sourceHash=sha(source)
base=bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string();actor=json.loads(base)['character'];head=bpy.data.objects['bright.head'];keys=list(head.data.shape_keys.key_blocks);old=np.array([[rt(v.co)for v in k.data]for k in keys]);q=old[0];idx=np.array([list(t.vertices)for t in head.data.polygons]);assert idx.shape[1]==3
objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fp(o)for n,o in objects.items()};rigBefore=rig()
# True section intersections of the input surface, not a screen-space blur.
# Use their envelopes only to preserve overall width/depth. Replace angular
# radial variation by an actual smooth convex ellipse at each authored level.
sections=[]
for y in np.linspace(-.214,-.112,18):
 pts=[]
 for t in idx:
  for a0,b0 in zip(t,np.roll(t,-1)):
   v,w=q[a0],q[b0]
   if(v[1]<=y<w[1])or(w[1]<=y<v[1]):pts.append(v+(w-v)*((y-v[1])/(w[1]-v[1])))
 pts=np.array(pts);assert len(pts)>30
 xmin,xmax=pts[:,0].min(),pts[:,0].max();zmin,zmax=pts[:,2].min(),pts[:,2].max()
 sections.append([float(y),float((xmax-xmin)/2),float((zmax-zmin)/2),float((zmax+zmin)/2)])
samples=np.array(sections);u=(samples[:,0]+.165)/.055
coeff={name:np.polyfit(u,samples[:,i],3)for name,i in [('rx',1),('rz',2),('cz',3)]}
y=q[:,1];v=(y+.165)/.055;rx=np.polyval(coeff['rx'],v);rz=np.polyval(coeff['rz'],v);cz=np.polyval(coeff['cz'],v)
originalCz=cz.copy();originalRz=rz.copy();back=cz-rz;front=.057+.055*ss(-.185,-.115,y);cz=(front+back)/2;rz=(front-back)/2
frontSupport=ss(-.50,-.15,(q[:,2]-originalCz)/np.maximum(originalRz,.01));radialBlend=.90;weight=radialBlend*ss(-.221,-.200,y)*(1-ss(-.153,-.110,y))*frontSupport;mask=weight>1e-12;assert np.all(rx[mask]>.07)and np.all(rz[mask]>.07)
rad=np.sqrt((q[:,0]/np.maximum(rx,.01))**2+((q[:,2]-cz)/np.maximum(rz,.01))**2);target=q.copy();target[:,0]=q[:,0]/np.maximum(rad,1e-12);target[:,2]=cz+(q[:,2]-cz)/np.maximum(rad,1e-12)
delta=(target-q)*weight[:,None];delta[~mask]=0.;worst=int(np.argmax(np.linalg.norm(delta,axis=1)));print('NECK_TARGET_DIAGNOSTIC',json.dumps({'maximumRawMove':float(np.linalg.norm(delta,axis=1).max()),'inputPoint':q[worst].tolist(),'targetPoint':target[worst].tolist(),'weight':float(weight[worst]),'rx':float(rx[worst]),'rz':float(rz[worst]),'cz':float(cz[worst])}));assert float(np.linalg.norm(delta,axis=1).max())<.060,'Reject excessive shape change; do not silently damp or fake an oval'
proposed=old+delta[None,:,:]
assert np.array_equal(proposed[:,y<=-.221],old[:,y<=-.221]);assert np.array_equal(proposed[:,y>=-.110],old[:,y>=-.110]);assert np.array_equal(proposed[:,:,1],old[:,:,1]);assert np.array_equal(proposed[:,frontSupport==0],old[:,frontSupport==0])
# Same structural delta in all keys preserves each authored acting delta.
assert np.max(np.abs((proposed-proposed[0])-(old-old[0])))<1e-15

def normals(ps):
 a=np.cross(ps[:,idx[:,1]]-ps[:,idx[:,0]],ps[:,idx[:,2]]-ps[:,idx[:,0]]);areas=np.linalg.norm(a,axis=-1);return a/np.maximum(areas,1e-20)[:,:,None],areas
n0,a0=normals(old);n1,a1=normals(proposed);dots=np.sum(n0*n1,axis=-1);affected=np.any(mask[idx],axis=1);valid=a0>1e-14
minimum=float(dots[:,affected][valid[:,affected]].min());ratio=float((a1/np.maximum(a0,1e-20))[:,affected][valid[:,affected]].min())
preflight={'minimumNormalDotAllFiveKeysVsExactInput':minimum,'minimumAreaRatio':ratio,'minimumRequiredNormalDot':.25,'noPerVertexDamping':True}
if minimum<.25 or ratio<.2:
 a.report.parent.mkdir(parents=True,exist_ok=True);a.report.write_text(json.dumps({'status':'REJECTED_BEFORE_SAVE','inputSHA256':sourceHash,'preflight':preflight},indent=2)+'\n');raise RuntimeError('Neck operator rejected local fold/area risk; thresholds unchanged')
for key,points in zip(keys,proposed):
 for vertex,xyz in zip(key.data,points):vertex.co=bl(xyz)
head['cartoon09_oval_neck_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Cartoon09 offline oval neck: true transverse input-surface sections fitted by cubic RX/RZ/centreZ profiles, compact anterior/lateral radial oval fairing with90percent monotone radial blend in neck only; posterior surface exact, C2 cervical/jaw joins, same Basis delta across5keys. Whole cervical band rawY<=-.221 and rawY>=-.110 exactly unchanged; no runtime warp or clipped normals.';head.data.update()
after={n:fp(o)for n,o in objects.items()}
for name in objects:
 for field in ['triangles','uv','weights','matrix']:assert before[name][field]==after[name][field],(name,field)
 if name!='bright.head':assert before[name]==after[name],name
assert rigBefore==rig()and base==bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()
full=weight>radialBlend*.999999;newRad=np.sqrt((proposed[0,:,0]/np.maximum(rx,.01))**2+((proposed[0,:,2]-cz)/np.maximum(rz,.01))**2)
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
r={'schema':1,'status':'STAGED_TRUE_OVAL_NECK_PENDING_SELF_INTERSECTIONS_AND_NATIVE_ART','actor':actor,'input':str(source),'inputSHA256':sourceHash,'output':str(a.output),'outputSHA256':sha(a.output),'operatorSHA256':sha(__file__),'changedVertices':int(mask.sum()),'maximumRawMove':float(np.linalg.norm(delta,axis=1).max()),'runtimeMoveApproxAtHeadScale062':float(np.linalg.norm(delta,axis=1).max())*.62,'sections':sections,'profileCubicCoefficients':{k:v.tolist()for k,v in coeff.items()},'frontProfile':{'base':.057,'rise':.055,'smoothY':[-.185,-.115],'posteriorSurfaceExactWhenNormalizedOriginalZAtMost':-.50,'maximumDisplacementCapRaw':.060,'radialBlend':radialBlend,'radialDerivativeInFullBand':1-radialBlend,'fullProjection02NewIntersections':50,'previousEnvelopeOnlyProposalRejectedRawMaximum':.0767320479030661},'radialEllipseRMSFullBand':{'before':float(np.sqrt(np.mean((rad[full]-1)**2))),'after':float(np.sqrt(np.mean((newRad[full]-1)**2)))},'preflight':preflight,'completeCervicalBandExact':True,'posteriorNeckSurfaceExact':True,'jawMouthOrbitsAtRawYAboveMinus110Exact':True,'allActingDeltasExact':True,'bodyGarmentsHairRigUVWeightsMatricesExact':True,'limits':['Existing input head self-intersection/eye HOLDs are not admitted by this operator.','New actual self-intersections and native art still require independent checks.','No normal-only hack, seam migration, physical mass or bone change.','Input top/bottom map rows remain valid only through honest new-master lineage proof; source file SHA must be rebound independently because saved master changed.'],'before':before,'after':after};a.report.parent.mkdir(parents=True,exist_ok=True);a.report.write_text(json.dumps(r,indent=2)+'\n');assert sha(source)==sourceHash
print(json.dumps({k:v for k,v in r.items()if k not in ['before','after','sections','profileCubicCoefficients']}))
