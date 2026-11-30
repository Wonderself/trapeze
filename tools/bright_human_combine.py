"""Save one authoritative source from face/hair and authored native garments.

Run Blender with FACE.blend open; only native body/top/bottom are imported.
Both artist inputs remain immutable. Runtime JSONs are never mixed here.
"""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import sys
import bpy
sys.path.insert(0,str(Path(__file__).resolve().parent))
from bright_human_render_contract import validate_palette

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--body-source',required=True)
parser.add_argument('--output',required=True)
parser.add_argument('--top-fit-map')
parser.add_argument('--bottom-fit-map')
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
face_path=Path(bpy.data.filepath).resolve();body_path=Path(args.body_source).resolve();output=Path(args.output).resolve()
if not face_path.is_file() or not body_path.is_file() or output.exists() or output in [face_path,body_path]:
    raise SystemExit('Two saved inputs and a new output path are required')
sha=lambda file:hashlib.sha256(file.read_bytes()).hexdigest()
inputs={str(file):sha(file)for file in [face_path,body_path]}
baseline_text=bpy.data.texts.get('BRIGHT_HUMAN_BASELINE.json')
if not baseline_text:raise RuntimeError('Face source has no authoritative baseline')
baseline_bytes=baseline_text.as_string();face=json.loads(baseline_bytes)
def mesh_hash(obj):
    mesh=obj.data;mesh.update();mesh.calc_loop_triangles()
    if obj.library or mesh.library:raise RuntimeError('Authoritative geometry must be local and editable: '+obj.name)
    value={'positions':[list(vertex.co)for vertex in mesh.vertices],
        'triangles':[list(triangle.vertices)for triangle in mesh.loop_triangles],
        'loopVertices':[loop.vertex_index for loop in mesh.loops],
        'uv':[list(value.uv)for value in mesh.uv_layers.active.data]if mesh.uv_layers.active else None,
        'normal':[list(value.vector)for value in mesh.corner_normals],
        'weights':[sorted((obj.vertex_groups[group.group].name,group.weight)for group in vertex.groups)for vertex in mesh.vertices],
        'keys':[(key.name,[list(point.co)for point in key.data])for key in mesh.shape_keys.key_blocks]if mesh.shape_keys else [],
        'keyConfiguration':{'relative':mesh.shape_keys.use_relative,
            'relativeKeys':[(key.name,key.relative_key.name)for key in mesh.shape_keys.key_blocks]}if mesh.shape_keys else None,
        'masterVertexIDs':[value.value for value in mesh.attributes['bright_master_vertex_id'].data]if mesh.attributes.get('bright_master_vertex_id')else None,
        'uvLayers':[(layer.name,layer.active_render,[list(value.uv)for value in layer.data])for layer in mesh.uv_layers],
        'smoothFaces':[polygon.use_smooth for polygon in mesh.polygons],
        'edgeFlags':[(edge.use_seam,edge.use_edge_sharp)for edge in mesh.edges],
        'matrix':[list(row)for row in obj.matrix_world],
        'materialMode':obj.get('bright_material_mode'),
        'morphIntent':obj.get('bright_morph_authoring_intent')}
    value['morphNormalPolicy']=obj.get('bright_morph_normal_policy')
    return hashlib.sha256(json.dumps(value,separators=(',',':')).encode()).hexdigest()
def landmark_hash():
    value={obj.name:{'matrix':[list(row)for row in obj.matrix_local],
        'parent':obj.parent.name if obj.parent else None,'landmark':obj.get('bright_landmark')}
        for obj in bpy.data.objects if obj.name.startswith('bright.landmark.')}
    return hashlib.sha256(json.dumps(value,sort_keys=True,separators=(',',':')).encode()).hexdigest()
expected={part:mesh_hash(bpy.data.objects['bright.'+part])for part in ['head','hair','handNegative','handPositive']}
expected_landmarks=landmark_hash()
rig=bpy.data.objects.get('bright.render-bind')
if not rig or rig.type!='ARMATURE':raise RuntimeError('Face source bind armature missing')
with bpy.data.libraries.load(str(body_path),link=False)as(available,imported):
    if 'BRIGHT_HUMAN_BASELINE.json'not in available.texts:raise RuntimeError('Body source baseline missing')
    imported.texts=['BRIGHT_HUMAN_BASELINE.json']
body_text=imported.texts[0];body=json.loads(body_text.as_string());bpy.data.texts.remove(body_text)
for value in [face,body]:
    if value.get('geometryExportMode')!='full-native-v1' or value.get('study'):
        raise RuntimeError('Both inputs must be explicit full-native artistic sources')
if face['character']!=body['character']:raise RuntimeError('Cannot compose different people')
for key in ['bones','bindArms','renderBind','wristInterface']:
    if not face.get(key) or face[key]!=body.get(key):raise RuntimeError('Inputs disagree on exact source contract: '+key)
if face['parts']['head']['baseGeometrySHA256']!=body['parts']['head']['baseGeometrySHA256']:
    raise RuntimeError('Inputs use different native head baselines')
names=[bone['name']for bone in face['bones']]
if face.get('renderRigVersion')!=body.get('renderRigVersion'):raise RuntimeError('Source render versions differ')
validate_palette(names,face.get('renderRigVersion'))
# The body producer owns its actual21 weights and their saved witness.
# Retaining a face source's older body witness would misdescribe composition.
if len(names)==21:
    with bpy.data.libraries.load(str(body_path),link=False)as(available,imported_intent):
        if 'BRIGHT_HUMAN_FOREARM_STATIONS.json'not in available.texts:raise RuntimeError('Body21 source weight witness missing')
        imported_intent.texts=['BRIGHT_HUMAN_FOREARM_STATIONS.json']
    incoming=imported_intent.texts[0];intent_text=incoming.as_string();bpy.data.texts.remove(incoming)
    current=bpy.data.texts.get('BRIGHT_HUMAN_FOREARM_STATIONS.json')or bpy.data.texts.new('BRIGHT_HUMAN_FOREARM_STATIONS.json')
    current.clear();current.write(intent_text)
parts=['chest','top','bottom'];objects_before=set(bpy.data.objects)
with bpy.data.libraries.load(str(body_path),link=False)as(available,imported):
    requested=['bright.'+part for part in parts]
    if any(name not in available.objects for name in requested):raise RuntimeError('Authored native source objects missing')
    imported.objects=requested
for part,obj in zip(parts,imported.objects):
    if not obj or obj.type!='MESH' or obj.parent or obj.mode!='OBJECT' or obj.data.shape_keys:
        raise RuntimeError('Native source must be an unparented Object-mode mesh without shape keys: '+part)
    if obj.constraints or obj.animation_data and (obj.animation_data.drivers or obj.animation_data.action):
        raise RuntimeError('Native constraints, drivers or object animation cannot be silently ignored: '+part)
    if obj.get('bright_character')!=face['character'] or obj.get('bright_part')!=part:
        raise RuntimeError('Authored object identity mismatch: '+part)
    if any(abs(obj.matrix_world[r][c]-(1 if r==c else 0))>3e-7 for r in range(4)for c in range(4)):
        raise RuntimeError('Native source must remain in exact body bind space: '+part)
    if not obj.data.uv_layers.active:raise RuntimeError('Native per-corner UVs missing: '+part)
    for modifier in obj.modifiers:
        if modifier.type!='ARMATURE' or not modifier.object or modifier.object.type!='ARMATURE':
            raise RuntimeError('Unsupported authoring modifier cannot be silently ignored: '+part)
    if any(group.name not in names for group in obj.vertex_groups):raise RuntimeError('Unknown source bone: '+part)
    expected[part]=mesh_hash(obj)
for part,obj in zip(parts,imported.objects):
    previous=bpy.data.objects.get('bright.'+part)
    if previous:bpy.data.objects.remove(previous,do_unlink=True)
    obj.name='bright.'+part
    if not obj.users_collection:bpy.context.scene.collection.objects.link(obj)
    for modifier in obj.modifiers:modifier.object=rig
# Library dependencies may include the other source's reference armature.
# It must never become a second live rig or replace the face's actual rig.
for obj in list(bpy.data.objects):
    if obj not in objects_before and obj not in imported.objects and obj.type=='ARMATURE':
        if any(modifier.object==obj for mesh in imported.objects for modifier in mesh.modifiers):
            raise RuntimeError('Imported native geometry still references its former armature')
        bpy.data.objects.remove(obj,do_unlink=True)
if baseline_text.as_string()!=baseline_bytes:raise RuntimeError('Face source baseline was unexpectedly altered')
composition={'schema':1,'kind':'saved-face-and-native-geometry-composition','character':face['character'],
    'faceSource':{'file':str(face_path),'sha256':inputs[str(face_path)],'parts':['head','hair','handNegative','handPositive']},
    'bodySource':{'file':str(body_path),'sha256':inputs[str(body_path)],'parts':parts},
    'headBaselineSHA256':face['parts']['head']['baseGeometrySHA256'],
    'attributeHashKind':'mesh-attributes-and-key-configuration-v2','meshAttributeSHA256':expected,'landmarkSHA256':expected_landmarks,
    'bindPaletteAndInitialMatricesExact':True,'originalInputsUnchanged':True}
maps={}
for part,file in [('top',args.top_fit_map),('bottom',args.bottom_fit_map)]:
    if file:
        source=Path(file).resolve();destination=output.with_name(output.stem+'.'+part+'.fit-map.json')
        if not source.is_file()or destination.exists():raise RuntimeError('Existing map output or missing input: '+part)
        maps[part]={'input':str(source),'file':str(destination),'sha256':sha(source)}
if maps:composition['fitMaps']=maps
text=bpy.data.texts.get('BRIGHT_HUMAN_COMPOSITION.json')or bpy.data.texts.new('BRIGHT_HUMAN_COMPOSITION.json')
text.clear();text.write(json.dumps(composition,indent=2)+'\n')
bpy.context.preferences.filepaths.save_version=0
output.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(output),compress=True)
if any(sha(Path(file))!=value for file,value in inputs.items()):raise RuntimeError('An artist input changed during composition')
for entry in maps.values():shutil.copy2(entry['input'],entry['file'])
bpy.ops.wm.open_mainfile(filepath=str(output))
for part,value in expected.items():
    if mesh_hash(bpy.data.objects['bright.'+part])!=value:raise RuntimeError('Saved/reopened source changed actual mesh attributes: '+part)
if landmark_hash()!=expected_landmarks or bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()!=baseline_bytes:
    raise RuntimeError('Saved/reopened source changed the authoritative face baseline or landmarks')
output.with_suffix('.composition.json').write_text(json.dumps({**composition,'output':str(output),'outputSHA256':sha(output)},indent=2)+'\n')
print(json.dumps({'output':str(output),'outputSHA256':sha(output),'inputs':inputs,'status':'SAVED_NOT_ARTISTICALLY_APPROVED'}))
