"""Whole-game06: authored continuous child facial planes and curved hair silhouette.
Run on a saved Sunny05 master. No topology, UV, bone, bind, body or runtime edit.
The same structural displacement is applied to Basis and all absolute head keys.
"""
import argparse,sys,json,math,hashlib,struct
from pathlib import Path
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def runtime(v):return [float(v.x),float(v.z),-float(v.y)]
def blender(p):return Vector((p[0],-p[2],p[1]))
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3.-2.*t)
def fingerprint(o):
 def h(a):
  d=hashlib.sha256()
  for x in a:d.update(struct.pack('<d',float(x)))
  return d.hexdigest()
 m=o.data
 return {'position':h(x for v in m.vertices for x in v.co),'index':h(x for t in m.polygons for x in t.vertices),'uv':h(x for l in m.uv_layers for p in l.data for x in p.uv),'weights':h(x for p in m.vertices for g in p.groups for x in [p.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for p in k.data for x in p.co) for k in m.shape_keys.key_blocks} if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair'];assert not head.get('whole_game06_soft_planes_applied');assert abs(float(head.get('bright_eye_scale'))-1.08)<1e-8
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')};before={n:fingerprint(o) for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);assert [k.name for k in keys]==['Basis','Blink','Expression','Effort','Relief']
basis=[runtime(v.co) for v in keys[0].data];all_keys=[[runtime(v.co) for v in k.data] for k in keys];eyes=[runtime(o.location) for o in bpy.data.objects if o.parent==head and o.get('bright_landmark') in ['leftEyeCenter','rightEyeCenter']];adj=[set() for _ in basis];triangles=[list(t.vertices) for t in head.data.polygons]
for ids in triangles:
 for i in ids:adj[i].update(j for j in ids if i!=j)
# Distinguish the exposed face sheet from the nasal/mouth/socket interior.
bvh=BVHTree.FromPolygons([Vector(q) for q in basis],triangles,all_triangles=True)
visible=[]
for x,y,z in basis:
 hit=bvh.ray_cast(Vector((x,y,.8)),Vector((0,0,-1)),2.)[0];visible.append(hit is not None and abs(hit.z-z)<.0015)
corner_x=.072 if char=='marc' else .060;center=-.0615 if char=='marc' else -.055;rise=.010 if char=='marc' else .008
weights=[];pinned_lids=[]
for i,(x,y,z) in enumerate(basis):
 w=smooth(-.170,-.135,y)*(1.-smooth(.165,.225,y))*(1.-smooth(.145,.195,abs(x)))*smooth(.085,.125,z)*(1. if visible[i] else 0.)
 # All genuine lid/globe-adjacent points across all absolute targets stay exact.
 nearest=min(math.dist(q,e) for points in all_keys for q in [points[i]] for e in eyes)
 lid_factor=smooth(.0345,.0510,nearest);w*=lid_factor
 if nearest<=.0345:pinned_lids.append(i)
 # Keep a fine actual closed contact curve; fair the raised muzzle around it.
 curve=center+rise*min(1.,abs(x)/corner_x)**2
 seam=(1.-smooth(corner_x*.94,corner_x*1.25,abs(x)))*(1.-smooth(.0011,.0044,abs(y-curve)))*smooth(.145,.168,z)
 w*=1.-seam;weights.append(w)
# One coherent depth fairing over the front sheet; x/y and every external contour
# remain exact. Long-wavelength child features survive; stacked local ridges do not.
posed=[q[2] for q in basis]
for iteration in range(120):
 old=posed[:]
 for i,neighbors in enumerate(adj):
  if weights[i]>0. and neighbors:
   posed[i]+=.40*weights[i]*(sum(old[j] for j in neighbors)/len(neighbors)-old[i])
delta=[max(-.024,min(.024,z-q[2])) for z,q in zip(posed,basis)]
# Backtracking guards the true cavity folds (nostrils/closed lip corners) rather
# than permitting a smoothed outer sheet to cross its still-pinned inner sheet.
# A face normal must retain a positive, bounded alignment to its input normal.
normal_sets=[]
for points in all_keys:
 normals=[]
 for tri in triangles:
  p,q,r=[Vector(points[i]) for i in tri];normals.append((q-p).cross(r-p))
 normal_sets.append(normals)
def triangle_quality(tri,reference,field,points):
 p,q,r=[Vector((points[i][0],points[i][1],points[i][2]+field[i])) for i in tri]
 n=(q-p).cross(r-p);den=n.length*reference.length
 return n.dot(reference)/den if den>1e-18 else 1.
initial_bad=[(k,i) for k,(points,normals) in enumerate(zip(all_keys,normal_sets)) for i,t in enumerate(triangles) if triangle_quality(t,normals[i],delta,points)<.20]
backtracks=0
for iteration in range(120):
 bad=[(k,i) for k,(points,normals) in enumerate(zip(all_keys,normal_sets)) for i,t in enumerate(triangles) if triangle_quality(t,normals[i],delta,points)<.20]
 if not bad:break
 scale=[1.]*len(basis)
 for k,t in bad:
  for i in triangles[t]:
   scale[i]=min(scale[i],.50)
   for j in adj[i]:scale[j]=min(scale[j],.85)
 delta=[d*s for d,s in zip(delta,scale)];backtracks+=1
qualities=[triangle_quality(t,n,delta,points) for points,normals in zip(all_keys,normal_sets) for t,n in zip(triangles,normals)]
assert min(qualities)>=.20,'Cavity normal guard must converge without a threshold change'
# Preserve every lid core (rather than a large adult orbital bag). Blend the depth
# correction down over a whole peri-orbital annulus, not one isolated row of points.
for k in keys:
 for i,d in enumerate(delta):
  if d:
   q=runtime(k.data[i].co);q[2]+=d;k.data[i].co=blender(q)
head['whole_game06_soft_planes_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' WholeGame06: coherent constrained front-sheet depth fairing120x.40 removes stacked orbital/perioral/chin ridges; all x/y, outer contour, repaired throat and actual globe-adjacent vertices across all5keys fixed. Same structural Z offset on all4absolute targets. No optics/bone/runtime change.'
# Continuous swept hair, applied as the same structural offset to Basis and Wind.
hair_basis=[runtime(v.co) for v in hair.data.shape_keys.key_blocks[0].data]
def hair_flow(q):
 x,y,z=q;out=list(q)
 if char=='marc':
  front=smooth(.015,.125,z);top=smooth(.120,.205,y);edge=(1.-smooth(.270,.335,y))*top*front
  # A soft asymmetric forelock travels across the forehead; roots/back remain fitted.
  sweep=math.exp(-.5*((x+.030)/.120)**2)
  out[0]-=.030*edge*sweep
  out[1]-=(.043+.017*math.sin((x+.08)*10.))*edge*sweep
  out[2]+=.043*edge*sweep
  crown=smooth(.210,.315,y)*smooth(-.120,.100,z)*(1.-smooth(.120,.200,abs(x)))
  out[1]+=.018*crown*(.7+.3*math.sin((x+.03)*12.));out[0]-=.016*crown
  # Broad front lock waves, not individual needle spikes.
  out[2]+=.006*math.cos((x+.015)*34.)*edge
 else:
  side=smooth(.095,.175,abs(x));sgn=-1. if x<0 else 1.
  length=smooth(-.430,-.300,y)*(1.-smooth(.080,.210,y));front=smooth(-.185,-.040,z);w=side*length*front
  # The front sheets receive a soft S drape and an inward-rounded lower edge.
  out[0]+=sgn*(.014*math.sin((y+.18)*9.+sgn*.5)-.014*(1.-smooth(-.220,-.070,y)))*w
  out[2]+=(.018*math.sin((y+.12)*8.+sgn*.4)+.011*(1.-smooth(-.200,-.080,y)))*w
  fringe=smooth(.105,.165,z)*smooth(.105,.200,y)*(1.-smooth(.265,.330,y))*(1.-smooth(.155,.220,abs(x)))
  out[0]-=.012*fringe;out[1]+=.010*math.sin((x-.03)*13.)*fringe
 return out
hair_delta=[[b-a for a,b in zip(q,hair_flow(q))] for q in hair_basis]
for key in hair.data.shape_keys.key_blocks:
 for i,v in enumerate(key.data):v.co=blender([x+d for x,d in zip(runtime(v.co),hair_delta[i])])
hair['whole_game06_soft_planes_applied']=True;hair['bright_morph_authoring_intent']=str(hair.get('bright_morph_authoring_intent',''))+' WholeGame06: same structural offset Basis/Wind, continuous asymmetric swept boy forelock and broad girl S-curves; existing long hair retained, topology/UV/card count exact.'
for o in [head,hair]:o.data.update()
after={n:fingerprint(o) for n,o in objects.items()}
for n in objects:
 if n not in ['bright.head','bright.hair']:assert before[n]==after[n],n
 for field in ['index','uv','weights','matrix']:assert before[n][field]==after[n][field],(n,field)
for i,p0 in enumerate(basis):
 out=runtime(keys[0].data[i].co);assert out[:2]==p0[:2]
 if weights[i]==0:assert out==p0
 for key,original in zip(keys,all_keys):
  actual=runtime(key.data[i].co);assert abs(actual[2]-original[i][2]-delta[i])<3e-8
changed=[i for i,d in enumerate(delta) if abs(d)>1e-10]
assert len(changed)>500,'A substantial, coherent facial-region change is required'
report={'schema':1,'status':'WHOLE_GAME06_FIRST_NATIVE_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'operatorSHA256':sha(__file__),'eyeScale':1.08,'topologyUVWeightsMatricesExact':True,'allOtherMeshesAndKeysExact':True,'head':{'iterations':120,'step':.40,'changedMasterVertices':len(changed),'maximumRawMove':max(map(abs,delta)),'meanRawMove':sum(abs(delta[i]) for i in changed)/len(changed),'sameStructuralDeltaAllTargets':True,'allXYExact':True,'pinnedGlobeAdjacentVertices':len(pinned_lids),'normalGuard':{'initialBelowPoint20':len(initial_bad),'backtrackingIterations':backtracks,'minimumFaceNormalDot':min(qualities),'finalBelowPoint20':sum(q<.20 for q in qualities)},'changedBounds':[[min(basis[i][k] for i in changed),max(basis[i][k] for i in changed)]for k in range(3)]},'hair':{'changedMasterVertices':sum(any(d!=0 for d in row)for row in hair_delta),'maximumRawMove':max(math.sqrt(sum(d*d for d in row))for row in hair_delta),'sameDeltaBasisWind':True},'before':before,'after':after}
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True);report['candidateSHA256']=sha(a.output);a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k not in ['before','after']}))
