"""Fresh, read-only export of the active original objects from a saved master.

No runtime JSON is read. Coordinates, topology, UVs, material groups and all
absolute shape coordinates come from native Blender datablocks. Normal fields,
when present, are explicit editable FLOAT_VECTOR attributes on that mesh.
"""
import argparse, hashlib, json, math, sys
from pathlib import Path
import bpy
from mathutils import Matrix

p=argparse.ArgumentParser()
p.add_argument('--output',required=True)
p.add_argument('--character',choices=['marc','claire'])
p.add_argument('--repository',help='Repository root for portable source labels; otherwise inferred from the saved master path')
a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
source=Path(bpy.data.filepath).resolve()
if not source.is_file(): raise RuntimeError('A saved editable master is mandatory')
repository=Path(a.repository).resolve() if a.repository else next((item for item in source.parents if (item/'game3d').is_dir() and (item/'tools').is_dir()),None)
source_label=source.relative_to(repository).as_posix() if repository and source.is_relative_to(repository) else str(source)
base=bpy.data.texts.get('BRIGHT_HUMAN_BASELINE.json')
baseline=json.loads(base.as_string()) if base else {}
character=a.character or baseline.get('character')
if character not in ['marc','claire']: raise RuntimeError('Saved actor identity missing')
def finite(v): return all(math.isfinite(x) for x in v)
def point(v):
    # The coordinate rotation can create -0. JSON writers canonicalize it;
    # declare that exact encoding here before any runtime/source bit checks.
    return [0.0 if x==0 else x for x in [float(v[0]),float(v[2]),float(-v[1])]]
def field(mesh,name):
    attr=mesh.attributes.get('bright_normal_'+name)
    if not attr: return None
    if attr.data_type!='FLOAT_VECTOR' or attr.domain not in ['POINT','CORNER']:
        raise RuntimeError('Normal field must be a native POINT/CORNER FLOAT_VECTOR: '+name)
    return attr
def normal_values(mesh,name):
    attr=field(mesh,name)
    if attr:
        values=[point(item.vector) for item in attr.data]
        return attr.domain,values
    if name=='Basis': return 'CORNER',[point(item.vector) for item in mesh.corner_normals]
    raise RuntimeError('Missing editable absolute morph normal field: '+name)
def metadata(obj,key,default=None):
    value=obj.get('bright_'+key)
    if isinstance(value,str):
        try: return json.loads(value)
        except json.JSONDecodeError: pass
    return default if value is None else value
actor={}
C=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)))
for part,label,expected in [('face','bright.cartoon-head',['Blink','Expression','Effort','Relief']),('hair','bright.cartoon-hair',['Wind'])]:
    obj=bpy.data.objects.get(label)
    if not obj or obj.type!='MESH' or obj.mode!='OBJECT': raise RuntimeError('Missing saved Object-mode mesh: '+label)
    if obj.modifiers: raise RuntimeError('Unexported active head modifiers are forbidden: '+label)
    reference=bpy.data.objects.get('bright.head' if part=='face' else 'bright.hair')
    if not reference or any(obj.matrix_world[r][c]!=reference.matrix_world[r][c] for r in range(4) for c in range(4)):
        raise RuntimeError('Original active object must preserve the exact retained native display/bind transform: '+label)
    display=C.inverted()@obj.matrix_world@C
    mesh=obj.data
    mesh.update();mesh.calc_loop_triangles()
    if len(mesh.uv_layers)!=1: raise RuntimeError('Exactly one real active UV layer required: '+label)
    if any(len(poly.vertices)!=3 for poly in mesh.polygons): raise RuntimeError('Save explicit source triangles: '+label)
    keys=mesh.shape_keys.key_blocks if mesh.shape_keys else []
    if [key.name for key in keys]!=['Basis',*expected]: raise RuntimeError('Explicit complete source shape-key order required: '+label)
    if not mesh.shape_keys.use_relative or any(key.relative_key!=keys[0] for key in list(keys)[1:]): raise RuntimeError('Shape keys must be authored relative to Basis: '+label)
    if any(key.value!=0 for key in list(keys)[1:]): raise RuntimeError('Save the master in neutral Basis: '+label)
    count=len(mesh.vertices)
    normal_fields=[normal_values(mesh,key.name) for key in keys]
    basis_domain,basis_values=normal_fields[0]
    displayed_corner_difference=max((math.sqrt(sum((x-y)**2 for x,y in zip(
        basis_values[loop.vertex_index if basis_domain=='POINT' else loop.index],point(mesh.corner_normals[loop.index].vector))))
        for loop in mesh.loops),default=0.0)
    # Runtime vertices already encode UV/sharp splits. Reject a lossy collapse.
    uv=[None]*count; normals=[[None]*count for _ in keys]
    for loop in mesh.loops:
        i=loop.vertex_index; value=list(mesh.uv_layers.active.data[loop.index].uv)
        if uv[i] is not None and uv[i]!=value: raise RuntimeError('Source vertex needs a real UV split: '+label+'/'+str(i))
        uv[i]=value
        for k,(domain,values) in enumerate(normal_fields):
            n=values[i if domain=='POINT' else loop.index]
            if normals[k][i] is not None and normals[k][i]!=n: raise RuntimeError('Source vertex needs a real normal split: '+label+'/'+str(i))
            if not finite(n) or abs(sum(x*x for x in n)-1)>2e-4: raise RuntimeError('Invalid authored source normal: '+label+'/'+str(i))
            normals[k][i]=n
    if any(value is None for value in uv): raise RuntimeError('Loose source vertices cannot be silently discarded: '+label)
    positions=[[point(item.co) for item in key.data] for key in keys]
    if any(not finite(row) for values in positions for row in values): raise RuntimeError('Nonfinite active source coordinates')
    indices=[int(i) for poly in mesh.polygons for i in poly.vertices]
    groups=[]
    for poly in mesh.polygons:
        start=poly.index*3; material=int(poly.material_index)
        if groups and groups[-1]['materialIndex']==material: groups[-1]['count']+=3
        else: groups.append({'start':start,'count':3,'materialIndex':material})
    geometry={'positions':[x for row in positions[0] for x in row], 'normals':[x for row in normals[0] for x in row],
        'uvs':[float(x) for row in uv for x in row], 'indices':indices,'groups':groups,
        'morphs':[{'name':keys[k].name,'positions':[x for row in positions[k] for x in row],
          'normals':[x for row in normals[k] for x in row]}for k in range(1,len(keys))],
        'normalPolicy':'editable-native-normal-fields-v1' if field(mesh,'Basis') else 'native-corner-basis-plus-editable-morph-normal-fields-v1',
        'normalSource':{'authoritative':'actual editable native FLOAT_VECTOR fields; no normals synthesized by the exporter',
          'fields':[{'name':'bright_normal_'+key.name,'domain':normal_fields[k][0]}for k,key in enumerate(keys)],
          'displayedBasisCornerMaximumDifference':displayed_corner_difference,
          'displayedCornerEncoding':'Blender custom split-normal display encoding; unrounded author normal fields exported explicitly'},
        'displayMatrix':[float(display[r][c]) for c in range(4) for r in range(4)],
        'sourceDisplayBindPolicy':'exact-retained-native-part-display-bind-v1',
        'sourceObject':label,'sourceMesh':mesh.name,
        'sourceMaterials':[slot.material.name if slot.material else None for slot in obj.material_slots]}
    if part=='face':
        landmarks={item['bright_landmark']:point(item.location) for item in bpy.data.objects if item.parent==obj and item.get('bright_landmark')}
        geometry['landmarks']=landmarks or metadata(obj,'landmarks')
        if not geometry['landmarks']: raise RuntimeError('Actual saved source landmarks required')
        geometry['renderOptics']={'eyeScale':float(obj.get('bright_eye_scale',1.8))}
        for key in ['neckBoundary','neckNormals']:
            value=metadata(obj,key)
            if value is not None:geometry[key]=value
    actor[part]=geometry
result={'schema':'original-cartoon-head-v1','kind':'fresh-original-head-blender-export',
    'numericEncoding':'native-float32-runtime-coordinate-positive-zero-v1',
    'sourceStatus':'SAVED_EDITABLE_MASTER','sources':{character:{'blend':source_label,'blendSHA256':hashlib.sha256(source.read_bytes()).hexdigest(),
      'blender':bpy.app.version_string,'geometryExportMode':'authored-cartoon-head-v1'}},'actors':{character:actor},
    'exporterSHA256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
    'method':'Fresh Blender datablocks; no cached runtime attributes or JSON geometry read'}
target=Path(a.output);target.parent.mkdir(parents=True,exist_ok=True)
target.write_text(json.dumps(result,separators=(',',':'))+'\n')
print(json.dumps({'output':str(target),'character':character,'source':result['sources'][character],
    'parts':{k:{'vertices':len(v['positions'])//3,'triangles':len(v['indices'])//3}for k,v in actor.items()}}))
