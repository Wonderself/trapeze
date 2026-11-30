"""Staged collar-only source overlay. No rendering, canonical writes or rig edits.
Apply after head/hair09: blender --background INPUT --python THIS -- --output NEW.blend --report NEW.json --top-map OLD.json --map-source-blend SOURCE08.blend
Produces an actual refitted source map, pending unchanged fit/visibility tests.
"""
import bpy,json,math,hashlib,struct,argparse,sys,copy
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import closest_point_on_tri

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def digest(values):
 d=hashlib.sha256()
 for v in values:d.update(struct.pack('<d',float(v)))
 return d.hexdigest()
def fact(o):
 m=o.data;m.calc_loop_triangles()
 return {'positions':digest(x for v in m.vertices for x in v.co),'triangles':digest(i for t in m.loop_triangles for i in t.vertices),'loops':digest(i for t in m.loop_triangles for i in t.loops),'uv':digest(x for l in m.uv_layers for p in l.data for x in p.uv),'weights':digest(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':digest(x for row in o.matrix_world for x in row),'keys':{k.name:digest(x for v in k.data for x in v.co)for k in m.shape_keys.key_blocks}if m.shape_keys else {}}
def rigfact():
 o=bpy.data.objects['bright.render-bind'];return digest(x for b in o.data.bones for row in b.matrix_local for x in row)
def rt(v):return Vector((v.x,v.z,-v.y))
def bl(v):return Vector((v.x,-v.z,v.y))
def smooth(a,b,x):
 t=max(0.,min(1.,(x-a)/(b-a)));return t*t*t*(10.+t*(-15.+6.*t))
def normal(a,b,c):return(b-a).cross(c-a).normalized()
def bary(p,a,b,c):
 p=closest_point_on_tri(p,a,b,c);u=b-a;v=c-a;w=p-a;d00=u.dot(u);d01=u.dot(v);d11=v.dot(v);d20=w.dot(u);d21=w.dot(v);den=d00*d11-d01*d01
 if abs(den)<1e-20:raise RuntimeError('Degenerate mapped source triangle')
 y=(d11*d20-d01*d21)/den;z=(d00*d21-d01*d20)/den
 weights=[max(0.,min(1.,x))for x in [1-y-z,y,z]];total=sum(weights);return[x/total for x in weights]
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);p.add_argument('--top-map',type=Path,required=True);p.add_argument('--map-source-blend',type=Path,required=True);p.add_argument('--rise',type=float,default=.024);a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
assert .020<=a.rise<=.026 and not a.output.exists() and not a.report.exists()
source=Path(bpy.data.filepath).resolve();sourceHash=sha(source);oldSource=a.map_source_blend.resolve();oldHash=sha(oldSource);mapHash=sha(a.top_map);oldMap=json.loads(a.top_map.read_text());assert oldMap['sourceBlendSHA256']==oldHash
assert a.output.resolve()!=source and '/workspace/trapeze/'not in str(a.output.resolve()),'Staging output outside canonical repository required'
# Independently read the map owner. A head-only new master may have a different
# file SHA, but its complete body/top/bottom and bind must genuinely match08.
inputBody={part:fact(bpy.data.objects['bright.'+part])for part in ['chest','top','bottom']};inputRig=rigfact()
if source!=oldSource:
 bpy.ops.wm.open_mainfile(filepath=str(oldSource));assert inputRig==rigfact()
 for part,expected in inputBody.items():assert fact(bpy.data.objects['bright.'+part])==expected,('Map body lineage changed',part)
 bpy.ops.wm.open_mainfile(filepath=str(source))
base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());actor=base['character'];assert oldMap['character']==actor
objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fact(o)for n,o in objects.items()};physical=json.dumps(base,sort_keys=True);rigBefore=rigfact()
body=bpy.data.objects['bright.chest'].data;top=bpy.data.objects['bright.top'].data;assert not top.shape_keys
body.calc_loop_triangles();top.calc_loop_triangles();points=[rt(v.co)for v in body.vertices];triangles=[tuple(t.vertices)for t in body.loop_triangles];bvh=BVHTree.FromPolygons(points,triangles,all_triangles=True)
old=[rt(v.co)for v in top.vertices];changed=[];maxMove=0.;maxSignedGap=0.
for i,v in enumerate(top.vertices):
 q=old[i];support=smooth(.950,1.012,q.y)*(1-smooth(.065,.135,abs(q.x)))*smooth(-.075,-.012,q.z)
 if support<1e-10:continue
 wanted=q+Vector((0,a.rise*support,0));p0,n0,_,_=bvh.find_nearest(q);p1,n1,_,_=bvh.find_nearest(wanted)
 if p0 is None or p1 is None:raise RuntimeError('Actual body refit missing')
 signed=(q-p0).dot(n0);target=p1+n1*signed
 # New source refit, not a runtime warp. Back/sleeve/waist/forearms untouched.
 if target.y>1.080:raise RuntimeError('Collar would cross fixed cervical ownership band')
 delta=(target-q).length
 if delta>.034:raise RuntimeError('Stop rather than unbounded collar refit')
 v.co=bl(target);changed.append(i);maxMove=max(maxMove,delta);maxSignedGap=max(maxSignedGap,abs(signed))
assert len(changed)>20,'No meaningful authored collar movement'
top.update();top.calc_loop_triangles();changedSet=set(changed);new=[rt(v.co)for v in top.vertices];minDot=1.
for t in top.loop_triangles:
 if changedSet.intersection(t.vertices):
  i,j,k=t.vertices;dot=normal(old[i],old[j],old[k]).dot(normal(new[i],new[j],new[k]));minDot=min(minDot,dot)
assert minDot>.25,'Fold/inversion risk: reject candidate instead of weakening geometry check'
after={n:fact(o)for n,o in objects.items()}
for n in objects:
 for field in ['triangles','loops','uv','weights','matrix','keys']:assert before[n][field]==after[n][field],(n,field)
 if n!='bright.top':assert before[n]==after[n],n
assert rigBefore==rigfact()and physical==json.dumps(json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()),sort_keys=True)
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True)
bpy.context.scene['cartoon09_body_overlay']='collar-only-source-refit-v2; body/rig exact; pending source-fit/native review'
bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
# New source-map revision: untouched rows retain exact source ownership; only
# affected collar faces derive a new owner from real source-body nearest face.
newMap=copy.deepcopy(oldMap);newMap.pop('authoredReferenceOffset',None);newMap.pop('childSourceMigration',None)
for field in ['forearmWeightSourceParent','textileFinishSourceParent']:newMap.pop(field,None)
assert len(newMap['topFaces'])==len(top.loop_triangles)and newMap['bodyTrianglesInBlenderOrder']==len(triangles)
changedFaces=[]
for index,t in enumerate(top.loop_triangles):
 if not changedSet.intersection(t.vertices):continue
 centre=sum((new[i]for i in t.vertices),Vector())/3;_,_,owner,_=bvh.find_nearest(centre);abc=[points[i]for i in triangles[owner]]
 newMap['topFaces'][index]={'sourceBodyFace':owner,'barycentric':[bary(new[i],*abc)for i in t.vertices],'rim':oldMap['topFaces'][index]['rim']};changedFaces.append(index)
newMap['sourceBlendSHA256']=sha(a.output);newMap['sourceMapRevision']=2
newMap['sourceCollarRefit']={'kind':'actual-source-geometry-collar-refit-v2','parentMapSHA256':mapHash,'parentMapSourceBlendSHA256':oldHash,'inputCombinedMasterSHA256':sourceHash,'newMasterSHA256':sha(a.output),'changedTopFaces':changedFaces,'method':'Actual source-body BVH nearest owner for each changed source collar triangle; barycentrics are closest points on that real owner triangle, not posed/golden data. Original rim classification, unchanged map rows, topology, UV and all physical weights/matrices preserved. Body positions exact; top positions intentionally changed. Requires independent original fit/visibility/penetration/posed tests before promotion.'}
mapOut=a.output.parent/'top-fit-map-collar-v2.json';assert not mapOut.exists();mapOut.write_text(json.dumps(newMap,separators=(',',':'))+'\n')
report={'schema':1,'status':'STAGED_COLLAR_SOURCE_REFIT_PENDING_UNCHANGED_FIT_AND_NATIVE_TESTS','character':actor,'input':str(source),'inputSHA256':sourceHash,'output':str(a.output),'outputSHA256':sha(a.output),'operatorSHA256':sha(__file__),'riseBodyUnits':a.rise,'changedTopVertices':len(changed),'changedTopFaces':len(changedFaces),'maximumMoveBodyUnits':maxMove,'maximumPreservedOriginalSignedGap':maxSignedGap,'minimumSourceTriangleNormalDot':minDot,'bodyGeometryExact':before['bright.chest']==after['bright.chest'],'allHeadHairBottomOtherGeometryExact':all(before[n]==after[n]for n in before if n!='bright.top'),'UVTrianglesWeightsMatricesRigExact':True,'map':{'file':str(mapOut),'sha256':sha(mapOut),'schema':1,'sourceMapRevision':2,'status':'ACTUAL_NEW_REFIT_NOT_OLD_MAP_RELABELLING'},'limits':['Torso volume overlay deliberately not applied; collar is the bounded priority.','No fit acceptance, native catch acceptance or art beauty claimed.','New top source map needs regenerated reference witness and unchanged independent fit/visibility/penetration checks; old top geometry exact claims do not apply.'],'before':before,'after':after}
a.report.parent.mkdir(parents=True,exist_ok=True);a.report.write_text(json.dumps(report,indent=2)+'\n');assert sha(source)==sourceHash and sha(oldSource)==oldHash and sha(a.top_map)==mapHash
print(json.dumps({k:v for k,v in report.items()if k not in ['before','after']}))
