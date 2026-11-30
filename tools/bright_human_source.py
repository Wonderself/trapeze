"""Seed an editable authoritative .blend ONCE from an assembled CPU snapshot.
Never invoked by the web build. Existing sources require --overwrite explicitly.
"""
import argparse, hashlib, json, sys
from pathlib import Path
import bpy
sys.path.insert(0,str(Path(__file__).resolve().parent))
from bright_human_render_contract import validate_palette,validate_initial_bind
from mathutils import Matrix, Vector
print('Bright-human source script loaded', flush=True)

parser = argparse.ArgumentParser()
parser.add_argument('--snapshot', required=True)
parser.add_argument('--character', choices=['marc', 'claire'], required=True)
parser.add_argument('--output', required=True)
parser.add_argument('--overwrite', action='store_true')
parser.add_argument('--full-native', action='store_true', help='Explicitly seed the complete native-geometry authoring route')
parser.add_argument('--footwear', choices=['legacy','barefoot'], default='legacy')
parser.add_argument('--head-morph-normal-policy', choices=['reference-morph-transport','basis-transport'], default='reference-morph-transport')
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
target = Path(args.output).resolve()
if target.exists() and not args.overwrite:
    raise SystemExit('Refusing to overwrite authoritative source: ' + str(target))
snapshot_path = Path(args.snapshot)
snapshot = json.loads(snapshot_path.read_text())
data = snapshot['characters'][args.character]
root = Path(__file__).resolve().parent.parent
C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))

def point(values):
    return (values[0], -values[2], values[1])

def matrix(values):
    return Matrix([values[r::4] for r in range(4)])

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.context.preferences.filepaths.save_version = 0
baseline = {'schema': 1, 'kind': 'bright-human-authoritative-source-baseline',
            'character': args.character, 'parts': data['parts'], 'bones': data['bones'],
            'sourceFiles': snapshot['sourceFiles'],
            'snapshotSHA256': hashlib.sha256(snapshot_path.read_bytes()).hexdigest(),
            'coordinateConversion': 'runtime(x,y,z) -> Blender(x,-z,y)', 'mappings': {}}
if data.get('renderRigVersion'):
    baseline['renderRigVersion']=data['renderRigVersion']
if data.get('bindArms'):
    baseline['bindArms'] = data['bindArms']
if data.get('wristInterface'):
    baseline['wristInterface'] = data['wristInterface']
if data.get('renderBind'):
    baseline['renderBind'] = data['renderBind']
if snapshot.get('study'):
    baseline['originStudy' if args.full_native else 'study'] = snapshot['study']
    baseline['kind'] = 'bright-human-full-native-authoring-baseline' if args.full_native else 'bright-human-unserved-reference-study'
if args.full_native:
    if not baseline.get('bindArms'):raise SystemExit('Full authoring requires exact bindArms in the source snapshot')
    baseline['geometryExportMode']='full-native-v1'

armature = bpy.data.armatures.new('bright.render-bind')
rig = bpy.data.objects.new('bright.render-bind', armature)
bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
bone_matrices = {entry['name']: C @ matrix(entry['bindMatrix']) @ C.inverted() for entry in data['bones']}
bone_names = [entry['name'] for entry in data['bones']]
validate_palette(bone_names,data.get('renderRigVersion'))
if len(bone_names)==21:validate_initial_bind(data.get('renderBind'),21)
for name, transform in bone_matrices.items():
    bone = armature.edit_bones.new(name)
    bone.head = transform.translation
    direction = transform.to_3x3() @ Vector((0, 0, 1))
    next_name = None
    for prefix, following in [('shoulder', 'elbow'), ('elbow', 'wrist'), ('hip', 'knee'), ('knee', 'ankle')]:
        if name.startswith(prefix):
            next_name = following + name[len(prefix):]
    if next_name in bone_matrices:
        bone.tail = bone_matrices[next_name].translation
    else:
        bone.tail = bone.head + direction.normalized() * .08
    if (bone.tail - bone.head).length < .001:
        bone.tail = bone.head + Vector((0, 0, .05))
for name in bone_matrices:
    parent = 'pelvis' if name == 'torso' or name.startswith('hip') else 'torso' if name == 'head' or name.startswith(('shoulder', 'clavicle')) else None
    for prefix, previous in [('elbow', 'shoulder'), ('wrist', 'elbow'), ('knee', 'hip'), ('ankle', 'knee'), ('forearmTwist', 'elbow'), ('forearmProximal', 'shoulder')]:
        if name.startswith(prefix):
            parent = previous + name[len(prefix):]
    if parent:
        armature.edit_bones[name].parent = armature.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
rig.select_set(False)
rig.show_in_front = True
rig['bright_reference_only'] = True
rig['physical_proxy_unchanged'] = True

def material(part):
    mat = bpy.data.materials.new('bright.' + part)
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Roughness'].default_value = .65
    key = 'face-color' if part in ['head', 'chest'] or part.startswith('hand') else 'hair' if part == 'hair' else part
    filename = root / 'game3d/public/textures/characters' / (args.character + '-' + key + '.webp')
    if filename.exists():
        image = bpy.data.images.load(str(filename), check_existing=True)
        image.pack()
        texture = mat.node_tree.nodes.new('ShaderNodeTexImage')
        texture.image = image
        mat.node_tree.links.new(texture.outputs['Color'], bs.inputs['Base Color'])
        if part == 'hair':
            mat.node_tree.links.new(texture.outputs['Alpha'], bs.inputs['Alpha'])
    return mat

for part, source in data['parts'].items():
    print('Seeding bright.' + part, flush=True)
    # Weld only vertices that agree in Basis, every absolute morph and weights.
    # UVs stay per face corner, so artists can sculpt across actual UV seams.
    groups, runtime_to_master, representative = {}, [], []
    for index in range(source['vertexCount']):
        key = tuple(source['position'][index*3:index*3+3])
        for morph in source['morphPosition']:
            key += tuple(morph[index*3:index*3+3])
        if source['skinIndex']:
            key += tuple(source['skinIndex'][index*4:index*4+4]) + tuple(source['skinWeight'][index*4:index*4+4])
        if key not in groups:
            groups[key] = len(representative)
            representative.append(index)
        runtime_to_master.append(groups[key])
    vertices = [point(source['position'][index*3:index*3+3]) for index in representative]
    triangles = [source['index'][i:i+3] for i in range(0, len(source['index']), 3)]
    mesh = bpy.data.meshes.new('bright.' + part)
    mesh.from_pydata(vertices, [], [[runtime_to_master[index] for index in tri] for tri in triangles])
    mesh.update()
    stable_id = mesh.attributes.new('bright_master_vertex_id', 'INT', 'POINT')
    for index, item in enumerate(stable_id.data):
        item.value = index
    uv = mesh.uv_layers.new(name='Native UV')
    for loop_index, loop in enumerate(mesh.loops):
        runtime_index = source['index'][loop_index]
        uv.data[loop_index].uv = source['uv'][runtime_index*2:runtime_index*2+2]
    obj = bpy.data.objects.new('bright.' + part, mesh)
    bpy.context.collection.objects.link(obj)
    mesh.materials.append(material(part))
    for polygon in mesh.polygons:
        polygon.use_smooth = True
    obj.matrix_world = C @ matrix(source['displayMatrix']) @ C.inverted()
    obj['bright_part'] = part
    obj['bright_character'] = args.character
    obj['bright_schema'] = 1
    if part=='head' and args.head_morph_normal_policy=='basis-transport':
        obj['bright_morph_normal_policy']='basis-transport'
    obj['runtime_vertex_count'] = source['vertexCount']
    obj['bright_note'] = 'Authoritative welded sculpt. Export with tools/bright_human_export.py; never rebuild from runtime.'
    if source['skinIndex']:
        weights = {name: obj.vertex_groups.new(name=name) for name in bone_names}
        for master_index, runtime_index in enumerate(representative):
            for influence in range(4):
                weight = source['skinWeight'][runtime_index*4+influence]
                if weight > 0:
                    name = bone_names[source['skinIndex'][runtime_index*4+influence]]
                    weights[name].add([master_index], weight, 'REPLACE')
        modifier = obj.modifiers.new('Render bind — reference, not baked on export', 'ARMATURE')
        modifier.object = rig
    if source['morphPosition']:
        obj.shape_key_add(name='Basis')
        for morph_index, positions in enumerate(source['morphPosition']):
            shape = obj.shape_key_add(name=source['morphNames'][morph_index])
            for master_index, runtime_index in enumerate(representative):
                shape.data[master_index].co = point(positions[runtime_index*3:runtime_index*3+3])
    baseline['mappings'][part] = {'runtimeToMaster': runtime_to_master, 'masterRepresentatives': representative,
        'matrixWorld': [list(row) for row in obj.matrix_world]}
    if source['landmarks']:
        for name, coordinates in source['landmarks'].items():
            if not isinstance(coordinates, list) or len(coordinates) != 3:
                continue
            empty = bpy.data.objects.new('bright.landmark.' + name, None)
            bpy.context.collection.objects.link(empty)
            empty.parent = obj
            empty.location = point(coordinates)
            empty.empty_display_type = 'SPHERE'
            empty.empty_display_size = .006
            empty['bright_landmark'] = name

text = bpy.data.texts.new('BRIGHT_HUMAN_BASELINE.json')
# Blender's text editor repeatedly reallocates an enormous single line. Keep
# valid JSON, but insert harmless whitespace at structural commas (~160 chars).
serialized = json.dumps(baseline, separators=(',', ':'))
wrapped, column, quoted, escaped = [], 0, False, False
for char in serialized:
    wrapped.append(char)
    column += 1
    if quoted:
        if escaped:
            escaped = False
        elif char == '\\':
            escaped = True
        elif char == '"':
            quoted = False
    elif char == '"':
        quoted = True
    elif char == ',' and column >= 150:
        wrapped.append('\n')
        column = 0
print('Embedding immutable baseline', flush=True)
text.write(''.join(wrapped))
instructions = bpy.data.texts.new('READ_ME — AUTHORITATIVE SCULPT')
instructions.write('This file is an editable artistic source, NOT a generated runtime preview.\n'
    'Keep topology, per-corner UVs, vertex IDs, weights and object matrices. Sculpt mesh coordinates.\n'
    'Absolute shape keys must receive structural Basis moves too; use bright_human_apply_edits.py or adjust all keys explicitly.\n'
    'Welded source vertices map back to the exact runtime UV splits. Never apply the armature modifier on export.\n'
    'Export uses bright_human_export.py then bright_human_compile.mjs. Old masters remain separate.\n'
    'The render-bind armature is authoring reference only. Physical 15-link proxy is untouched.\n')
bpy.context.scene.unit_settings.system = 'METRIC'
bpy.context.scene['bright_authoritative_source'] = True
bpy.context.scene['bright_character'] = args.character
if snapshot.get('study') and not args.full_native:
    bpy.context.scene['bright_study_only'] = True
if args.full_native:
    bpy.context.scene['bright_full_native_authoring']=True
    bpy.context.scene['bright_footwear']=args.footwear
    if snapshot.get('study',{}).get('wardrobeSHA256'):
        bpy.context.scene['bright_native_source_sha256']=snapshot['study']['wardrobeSHA256']
target.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(target), compress=True)
print(json.dumps({'source': str(target), 'character': args.character,
    'masterVertices': {part: len(mapping['masterRepresentatives']) for part, mapping in baseline['mappings'].items()}}))
