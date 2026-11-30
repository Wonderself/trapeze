"""Portable child BODY/wardrobe source operation, no runtime or physical edit.
Uses actual FULL21 Blender mesh vertices; never legacy runtime/master mappings.
"""
import argparse,hashlib,json,math,sys,heapq
from pathlib import Path
import bpy
from mathutils import Vector
_argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
ROOT=Path(_argv[_argv.index('--repo-root')+1]).resolve() if '--repo-root' in _argv else Path.cwd().resolve()
if not (ROOT/'tools/author_human_sport_top.py').is_file():raise RuntimeError('Pass --repo-root pointing to the Trapeze checkout')
sys.path.insert(0,str(ROOT/'tools'))
from author_human_sport_top import apply_garment_rim_normals
from author_human_forearm_stations import geometry_state,weight_map,digest

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3-2*t)
def band(a,b,c,d,x):return smooth(a,b,x)*(1-smooth(c,d,x))
def profile(points,x):
 if x<=points[0][0]:return points[0][1]
 for a,b in zip(points,points[1:]):
  if x<=b[0]:return a[1]+(b[1]-a[1])*smooth(a[0],b[0],x)
 return points[-1][1]
def runtime(v):return Vector((v.x,v.z,-v.y))
def blender(v):return Vector((v.x,-v.z,v.y))

p=argparse.ArgumentParser();p.add_argument('--output',required=True);p.add_argument('--report',required=True);p.add_argument('--neck',action='store_true');p.add_argument('--repo-root');a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
source=Path(bpy.data.filepath).resolve();target=Path(a.output).resolve()
if target.exists()or target==source:raise RuntimeError('New external candidate path required')
base_text=bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string();base=json.loads(base_text);character=base['character']
if any(t.name.startswith('BRIGHT_CHILD_BODY_CAST')for t in bpy.data.texts):raise RuntimeError('Start from the unmodified FULL21 parent, never accumulate body operators')
if len(base['bones'])!=21 or base.get('renderRigVersion')!=21:raise RuntimeError('Actual FULL21 source required')
objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')}
before={n:geometry_state(o)for n,o in objects.items()};weights={n:[weight_map(o,v)for v in o.data.vertices]for n,o in objects.items()}
body=bpy.data.objects['bright.chest'];old_body=[v.co.copy()for v in body.data.vertices]
# Direction is intentionally shared, with separate authored anatomy strengths.
widths=([(0,.94),(.17,.91),(.30,.96),(.41,1.075),(.50,1.17),(.60,1.12),(.74,.97),(.85,.98),(.97,1),(1.065,1)] if character=='claire'else[(0,.98),(.17,.98),(.30,1.02),(.41,1.07),(.50,1.10),(.60,1.04),(.74,.945),(.85,.95),(.97,1),(1.065,1)])

def child_point(v):
 x,y,z=v;out=v.copy();core=1-smooth(.21,.30,abs(x));upper=band(.06,.16,.99,1.065,y)
 neck_guard=1-smooth(.985,1.045,y)*(1-smooth(.11,.15,abs(x)))
 out.x+=x*(profile(widths,y)-1)*core*upper*neck_guard
 # A real broad chest edit on skin AND jersey: remove the paired adult breast
 # or pectoral shelves while leaving a smooth median, soft abdominal volume.
 chest=band(.62,.70,.85,.96,y)*smooth(.025,.060,abs(x))*(1-smooth(.145,.205,abs(x)))*smooth(.055,.12,z)
 out.z-=(.026 if character=='claire'else .018)*chest
 depth=profile([(.10,.96),(.30,.98),(.50,1.01),(.65,.98),(.80,.97),(.96,1),(1.065,1)],y)
 out.z+=(z-.02)*(depth-1)*core*upper*neck_guard
 # Claire has one continuous prepubertal front cage, not two flattened cups.
 # This target is an authored smooth sagittal profile over a convex X section;
 # it replaces both the infra-mammary fold and central adult textile bridge.
 if character=='claire':
  crest=profile([(.48,.170),(.58,.168),(.68,.161),(.77,.152),(.85,.140),(.93,.120),(.98,.098)],y)
  target_front=crest-1.08*out.x*out.x
  front_support=band(.49,.60,.86,.98,y)*(1-smooth(.155,.235,abs(out.x)))*smooth(.035,.10,z)
  out.z+=(target_front-out.z)*front_support
 # Round down adult deltoid/biceps volume in anatomical A-pose frames, with
 # no longitudinal displacement and an exactly unchanged distal wrist zone.
 for suffix,sign in [('Negative',-1),('Positive',1)]:
  frames=base['bindArms'][suffix];origin=Vector((sign*.25,.96,0))
  for kind,length in [('upper',.43),('lower',.38)]:
   axes=[Vector(q)for q in frames[kind]];across,axis,front=axes;offset=v-origin;s=offset.dot(axis);aa=offset.dot(across);ff=offset.dot(front);radius=math.hypot(aa,ff)
   mask=band(-.025,.045,length-.070,length-.025,s)*(1-smooth(.105,.15,radius))*smooth(.19,.27,abs(x))
   factor=profile([(0,.88),(.15,.82),(.42,.90),(.75,.94),(1,1)],s/length)if kind=='upper'else profile([(0,.96),(.2,.88),(.5,.93),(.8,1),(1,1)],s/length)
   out+=(across*aa+front*ff)*(factor-1)*mask
   origin+=axis*length
 # The legs stay long enough to meet their actual joints, with less adult
 # calf/thigh definition and a mildly rounder small-athlete silhouette.
 if y<.10:
  center=Vector(((1 if x>=0 else-1)*.108,y,0));near=1-smooth(.10,.16,abs(x-center.x));amount=.060*band(-.74,-.65,-.12,.10,y)*near
  out.x-=(x-center.x)*amount;out.z-=z*amount
 return out

def neck_point(v):
 if not a.neck:return v.copy()
 x,y,z=v;weight=band(1.015,1.045,1.105,1.145,y)*(1-smooth(.10,.16,abs(x)))
 sx,sz=(.88,.91)if character=='marc'else(.90,.94)
 return Vector((x+x*(sx-1)*weight,y,z+(z+.03)*(sz-1)*weight))

moved={};maximum={}
for part in ['chest','top','bottom']:
 obj=bpy.data.objects['bright.'+part];count=0;far=0.
 for vertex in obj.data.vertices:
  old=runtime(vertex.co);new=neck_point(child_point(old));delta=(new-old).length
  vertex.co=blender(new);count+=delta>1e-8;far=max(far,delta)
 obj.data.update();moved[part]=count;maximum[part]=far
# Relax only the cloth interior. Real turned-edge contours remain sewn to
# their common anatomical field; no body surface is removed or inflated.
top=bpy.data.objects['bright.top'];mesh=top.data;rim=mesh.attributes['bright_rim'];outer=[poly for poly in mesh.polygons if not rim.data[poly.index].value]
from collections import Counter
counts=Counter(tuple(sorted((poly.vertices[i],poly.vertices[(i+1)%len(poly.vertices)])))for poly in outer for i in range(len(poly.vertices)))
boundary={v for e,n in counts.items()if n==1 for v in e};graph={i:{}for i in range(len(mesh.vertices))}
for poly in outer:
 for i in range(len(poly.vertices)):
  x,y=poly.vertices[i],poly.vertices[(i+1)%len(poly.vertices)];length=(mesh.vertices[x].co-mesh.vertices[y].co).length;graph[x][y]=length;graph[y][x]=length
distance={i:math.inf for i in graph};queue=[]
for i in boundary:distance[i]=0.;heapq.heappush(queue,(0.,i))
while queue:
 value,i=heapq.heappop(queue)
 if value!=distance[i]:continue
 for j,length in graph[i].items():
  q=value+length
  if q<distance[j]:distance[j]=q;heapq.heappush(queue,(q,j))
# Remove the retained adult front drape using the authoritative body anchors.
# No topology/UV/weights, cut loops or hidden-body ownership are changed.
source_faces=mesh.attributes['bright_source_body_face'];barycentric=mesh.attributes['bright_body_barycentric']
references=[None]*len(mesh.vertices)
for poly in mesh.polygons:
 parent=body.data.polygons[source_faces.data[poly.index].value]
 if len(parent.vertices)!=3:raise RuntimeError('FULL21 body triangles required')
 points=[runtime(body.data.vertices[k].co)for k in parent.vertices]
 for loop_id in poly.loop_indices:
  vertex=mesh.loops[loop_id].vertex_index;bary=barycentric.data[loop_id].vector
  anchor=sum((points[k]*bary[k]for k in range(3)),Vector())
  if references[vertex]is not None and(references[vertex]-anchor).length>3e-7:raise RuntimeError('Inconsistent source body anchor')
  references[vertex]=anchor
front_refit=[]
if character=='claire':
 for i,vertex in enumerate(mesh.vertices):
  q=runtime(vertex.co);anchor=references[i]
  if anchor is None:raise RuntimeError('Missing actual body anchor')
  support=band(.49,.60,.86,.98,anchor.y)*(1-smooth(.155,.235,abs(anchor.x)))*smooth(.035,.10,anchor.z)
  support*=smooth(.006,.026,distance[i])if math.isfinite(distance[i])else 0.
  dz=(anchor.z+.010-q.z)*support
  if abs(dz)>1e-9:front_refit.append({'vertex':i,'bodyAnchor':list(anchor),'beforeZ':q.z,'afterZ':q.z+dz,'support':support})
  q.z+=dz;vertex.co=blender(q)
 mesh.update()
reference=bpy.data.meshes.new('TEMP child outer jersey reference');reference.from_pydata([v.co.copy()for v in mesh.vertices],[],[list(p.vertices)for p in outer]);reference.update()
ease_moves=0
for i,vertex in enumerate(mesh.vertices):
 amount=.004*smooth(.008,.035,distance[i])if math.isfinite(distance[i])else 0.
 if amount>0:vertex.co+=reference.vertices[i].normal*amount;ease_moves+=1
bpy.data.meshes.remove(reference);mesh.update()
# Refresh actual corner normals while preserving the unchanged interface field.
old_normals=before['bright.chest']['cornerNormals'];body.data.normals_split_custom_set([(0.,0.,0.)]*len(body.data.loops));body.data.update();normal=[tuple(q.vector)for q in body.data.corner_normals]
for loop in body.data.loops:
 old=runtime(old_body[loop.vertex_index]);unchanged=(body.data.vertices[loop.vertex_index].co-old_body[loop.vertex_index]).length<1e-10
 if unchanged and((old.y>1.04 and abs(old.x)<.13)or abs(old.x)>.60):normal[loop.index]=old_normals[loop.index]
body.data.normals_split_custom_set(normal);body.data.update();normal_finish=apply_garment_rim_normals(('top','bottom'))
# Optional common neck migration is explicit and carried through EVERY absolute
# head key in world bind space. It never edits the immutable baseline metadata.
neck_record=None
if a.neck:
 head=bpy.data.objects['bright.head'];inverse=head.matrix_world.inverted();keys=head.data.shape_keys.key_blocks if head.data.shape_keys else[]
 for data in [k.data for k in keys]if keys else[head.data.vertices]:
  for vertex in data:vertex.co=inverse@blender(neck_point(runtime(head.matrix_world@vertex.co)))
 head.data.update();head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Explicit common child cervical field on all absolute keys.'
 neck_record={'schema':1,'kind':'authored-child-neck-migration-v1','character':character,'baselineHeadGeometrySHA256':base['parts']['head']['baseGeometrySHA256'],'headCutY':-.235,'displayMatrix':base['parts']['head']['displayMatrix'],'parentSourceSHA256':sha(source),'operation':{'kind':'scale-xz-in-body-bind','centerX':0.,'centerZ':-.03,'scaleX':.88 if character=='marc'else .90,'scaleZ':.91 if character=='marc'else .94,'boundaryY':1.0843,'keepY':True,'supportY':[1.015,1.045,1.105,1.145],'fullSupportAbsX':.10,'endSupportAbsX':.16}}
 text=bpy.data.texts.new('BRIGHT_CHILD_NECK_MIGRATION.json');text.write(json.dumps(neck_record,separators=(',',':')))
if bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()!=base_text:raise RuntimeError('Immutable baseline changed')
after={n:geometry_state(o)for n,o in objects.items()}
for name,obj in objects.items():
 for attr in ['triangles','polygons','loopVertices','uv','matrix','groupNames','keys']:
  if attr=='keys'and a.neck and name=='bright.head':continue
  if before[name][attr]!=after[name][attr]:raise RuntimeError('Source contract changed '+name+'/'+attr)
 if [weight_map(obj,v)for v in obj.data.vertices]!=weights[name]:raise RuntimeError('Weights changed '+name)
 if name not in ['bright.chest','bright.top','bright.bottom']+(['bright.head']if a.neck else[])and before[name]!=after[name]:raise RuntimeError('Unowned object changed '+name)
witness=bpy.data.texts.get('BRIGHT_HUMAN_FOREARM_STATIONS.json')
if witness:
 value=json.loads(witness.as_string());value['geometryHashes'].update({n:digest(after[n])for n in ['bright.chest','bright.top','bright.bottom']});value.setdefault('laterBodyMorphs',[]).append({'kind':'child-body-cast04b','parentSourceSHA256':sha(source),'topologyUVWeightsRigExact':True});witness.clear();witness.write(json.dumps(value,separators=(',',':')))
record={'schema':1,'kind':'authored-child-body-cast04b','character':character,'ageIntent':'stylized children approximately10-12, not a physical scale claim','parentSource':str(source),'parentSourceSHA256':sha(source),'bodyWaistWidthProfile':widths,'chestShelfReductionMetres':.026 if character=='claire'else .018,'jerseyFrontRefit':{'method':'actual-body-face-barycentric-front','targetFrontClearanceMetres':.010,'changedVertices':len(front_refit),'maximumAbsoluteDeltaMetres':max([abs(v['afterZ']-v['beforeZ'])for v in front_refit]or[0]),'samples':front_refit},'jerseyInteriorEaseMetres':.004,'jerseyEaseVertices':ease_moves,'neckMigration':neck_record,'modifiedVertices':moved,'maximumDisplacementMetres':maximum,'normalFinish':normal_finish,'topologyUVWeightsMatricesAndPhysicalProxyExact':True,'unmaskedBody':True,'beforeHashes':{n:digest(v)for n,v in before.items()},'afterHashes':{n:digest(v)for n,v in after.items()}}
text=bpy.data.texts.new('BRIGHT_CHILD_BODY_CAST04B.json');text.write(json.dumps(record,separators=(',',':')))
target.parent.mkdir(parents=True,exist_ok=True);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
record['candidate']=str(target);record['candidateSHA256']=sha(target);Path(a.report).write_text(json.dumps(record,indent=2)+'\n');print(json.dumps({k:v for k,v in record.items()if k in ['kind','character','candidate','candidateSHA256','modifiedVertices','maximumDisplacementMetres']}))
