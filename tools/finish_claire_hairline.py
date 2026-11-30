"""Seat Claire's frontal ribbon ends into the actual cap, without changing UV/alpha.
Only the existing eight layered frontal ribbons move. The cap silhouette, face,
posterior braid and original wind differential remain exact. CPU source tool.
"""
import argparse,hashlib,json,math,sys
from pathlib import Path
from collections import defaultdict,Counter
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

p=argparse.ArgumentParser(description=__doc__);p.add_argument('--output',required=True);p.add_argument('--report',required=True)
a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);target=Path(a.output)
if target.exists():raise SystemExit('New source path required')
source=Path(bpy.data.filepath);sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
head=bpy.data.objects['bright.head'];hair=bpy.data.objects['bright.hair']
def witness():
 return hashlib.sha256(json.dumps({'keys':{k.name:[list(v.co)for v in k.data]for k in head.data.shape_keys.key_blocks},'uv':[list(v.uv)for v in head.data.uv_layers.active.data],'triangles':[list(t.vertices)for t in head.data.polygons],'landmarks':{o.name:list(o.location)for o in bpy.data.objects if o.parent==head},'matrix':[list(r)for r in head.matrix_world]},sort_keys=True).encode()).hexdigest()
head_before=witness();transform=head.matrix_world.inverted()@hair.matrix_world;inverse=transform.inverted()
def native(v):return Vector((v.x,v.z,-v.y))
def blender(v):return Vector((v.x,-v.z,v.y))
keys=hair.data.shape_keys.key_blocks;original=[native(transform@v.co)for v in keys['Basis'].data]
headpoints=[native(v.co)for v in head.data.shape_keys.key_blocks['Basis'].data]
headtree=BVHTree.FromPolygons(headpoints,[tuple(t.vertices)for t in head.data.polygons],all_triangles=True)
triangles=[tuple(t.vertices)for t in hair.data.polygons];adj=defaultdict(set)
for t in triangles:
 for i in t:adj[i].update(t)
pending=set(adj);components=[]
while pending:
 seed=pending.pop();comp={seed};stack=[seed]
 while stack:
  fresh=adj[stack.pop()]&pending;pending-=fresh;comp|=fresh;stack.extend(fresh)
 components.append(comp)
components.sort(key=len,reverse=True)
cap=components[3];ribbons=[components[i]for i in [25,26,27,28,29,30,31,32]]
assert len(cap)==315 and all(50<len(c)<70 for c in ribbons),'Exact native card topology required'
captris=[t for t in triangles if t[0]in cap];captree=BVHTree.FromPolygons(original,captris,all_triangles=True)
es=Counter(tuple(sorted((t[i],t[(i+1)%3])))for t in captris for i in range(3));border={i for e,n in es.items()if n==1 for i in e}
line=sorted((original[i].x,original[i].y)for i in border if .10<original[i].y<.18 and original[i].z>.07 and abs(original[i].x)<.145)
assert len(line)>=7,'Real frontal cap edge must exist'
def smooth(lo,hi,v):
 t=max(0,min(1,(v-lo)/(hi-lo)));return t*t*(3-2*t)
def height(x):
 if x<=line[0][0]:return line[0][1]
 for q,r in zip(line,line[1:]):
  if x<=r[0]:
   t=(x-q[0])/(r[0]-q[0]);return q[1]+t*(r[1]-q[1])
 return line[-1][1]
changes={};examples=[]
for layer,comp in enumerate(ribbons):
 for i in comp:
  v=original[i]
  weight=smooth(.095,.115,v.y)*(1-smooth(.220,.250,v.y))*smooth(.070,.115,v.z)*(1-smooth(.115,.150,abs(v.x)))
  if weight==0:continue
  # Layer tips below the visible cap edge are seated slightly inside its
  # footprint; higher cut ends become real underlays instead of a staircase.
  floor=height(v.x)+.0030+.00006*layer
  guess=v.copy();guess.y=max(guess.y,floor)
  for _ in range(6):
   q,n,face,dist=captree.find_nearest(guess)
   skin,sn,_,sd=headtree.find_nearest(q)
   if n.dot(sn)<0:n=-n
   # Keep a genuine positive skin stand-off where the outer cap is very close.
   depth=.0010+.00006*layer
   proposed=q-n*depth if sd>.004 else q+n*(.00012+.00007*layer)
   if proposed.y>=floor-.00002:break
   guess.y+=floor-proposed.y+.00005
  else:raise RuntimeError('Unable to seat frontal root inside actual cap footprint')
  delta=(proposed-v)*weight
  if delta.length>.045:raise RuntimeError('Root seating exceeds local 45mm bound: '+str(tuple(v)))
  if delta.length>1e-8:
   changes[i]=delta
   if len(examples)<12:examples.append({'vertex':i,'layer':layer,'from':list(v),'to':list(v+delta),'move':delta.length})
for key in keys:
 for i,delta in changes.items():
  point=native(transform@key.data[i].co)+delta
  key.data[i].co=inverse@blender(point)
assert witness()==head_before,'Face and all four keys must stay exact'
hair['bright_frontal_root_finish']='Existing ribbon cut ends seated in real cap footprint; no alpha/UV/skin changes; original wind delta preserved'
hair['bright_morph_authoring_intent']='Same local root-seating delta on Basis and Air inertia. Native cap and posterior braid stay exact; the eight frontal ribbon layers keep their native topology and alpha.'
bpy.context.preferences.filepaths.save_version=0;target.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
report={'schema':1,'kind':'actual-claire-frontal-card-endpoint-seating','source':str(source),'sourceSHA256':sha(source),'candidate':str(target),'candidateSHA256':sha(target),'movedMasterVertices':len(changes),'maximumLocalMove':max((d.length for d in changes.values()),default=0),'headWitnessBefore':head_before,'headWitnessAfter':witness(),'capVerticesUnchanged':len(cap),'posteriorBraidUnchanged':True,'nativeUVAndAlphaUnchanged':True,'capEdge':line,'examples':examples,'scope':'Local source geometry finish; positive scalp distance, eye/brow coverage and native same-angle images remain required'}
Path(a.report).write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report))
