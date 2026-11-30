"""Read an authoritative source .blend without saving or evaluating its rig.
Reject topology, UV, weight, transform or shape-key contract drift. CPU only.
"""
import argparse, hashlib, json, math, sys
from pathlib import Path
import bpy

parser = argparse.ArgumentParser()
parser.add_argument('--output', required=True)
parser.add_argument('--parts', help='Explicit comma-separated conserved parts, e.g. head,hair,handNegative,handPositive')
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
text = bpy.data.texts.get('BRIGHT_HUMAN_BASELINE.json')
if not text:
    raise SystemExit('Not a bright-human authoritative source')
baseline = json.loads(text.as_string())
if baseline.get('study'):
    raise SystemExit('Reference-only full anatomy study: explicit topology/mask migration required before runtime export')
character = baseline['character']
selected=set(args.parts.split(',')) if args.parts else set(baseline['parts'])
if not selected.issubset(baseline['parts']):raise SystemExit('Unknown conserved part')
if baseline.get('geometryExportMode')=='full-native-v1' and selected.intersection({'chest','top','bottom'}):
    raise SystemExit('Native topology is authored in full; use bright_human_full_export.py, not conserved deltas')

def close(actual, expected, label, epsilon=3e-7):
    if len(actual) != len(expected) or any(not math.isfinite(a) or abs(a-b) > epsilon for a, b in zip(actual, expected)):
        raise RuntimeError('Contract drift: ' + label)

def runtime_point(point):
    return [point[0], point[2], -point[1]]

source_path = Path(bpy.data.filepath).resolve()
repository = Path(__file__).resolve().parent.parent
source_label = source_path.relative_to(repository).as_posix() if source_path.is_relative_to(repository) else str(source_path)
output = {'schema': 1, 'kind': 'bright-human-blender-export', 'character': character,
    'source': {'blend': source_label,
        'blendSHA256': hashlib.sha256(source_path.read_bytes()).hexdigest(),
        'snapshotSHA256': baseline['snapshotSHA256'], 'blender': bpy.app.version_string},
    'baseline': baseline, 'parts': {}}
for part, reference in baseline['parts'].items():
    if part not in selected:continue
    obj = bpy.data.objects.get('bright.' + part)
    if not obj or obj.type != 'MESH':
        raise RuntimeError('Missing mesh bright.' + part)
    if obj.mode != 'OBJECT':
        raise RuntimeError('Save source in Object mode: ' + part)
    mesh = obj.data
    for modifier in obj.modifiers:
        if modifier.type != 'ARMATURE' or not modifier.object or modifier.object.name != 'bright.render-bind':
            raise RuntimeError('Unsupported authoring modifier must be baked on a controlled export copy, not silently ignored: ' + part + '/' + modifier.type)
    mapping = baseline['mappings'][part]
    representatives = mapping['masterRepresentatives']
    runtime_to_master = mapping['runtimeToMaster']
    if len(mesh.vertices) != len(representatives):
        raise RuntimeError('Topology changed: ' + part)
    stable = mesh.attributes.get('bright_master_vertex_id')
    if not stable or [item.value for item in stable.data] != list(range(len(representatives))):
        raise RuntimeError('Stable vertex IDs changed: ' + part)
    if len(mesh.polygons)*3 != len(reference['index']) or any(len(p.vertices) != 3 for p in mesh.polygons):
        raise RuntimeError('Triangle topology changed: ' + part)
    expected = [runtime_to_master[i] for i in reference['index']]
    actual = [v for p in mesh.polygons for v in p.vertices]
    if actual != expected:
        raise RuntimeError('Triangle order/winding changed: ' + part)
    close([x for row in obj.matrix_world for x in row], [x for row in mapping['matrixWorld'] for x in row], part + ' object matrix')
    if len(mesh.uv_layers) != 1:
        raise RuntimeError('UV layer contract changed: ' + part)
    close([x for loop in mesh.uv_layers.active.data for x in loop.uv],
          [x for index in reference['index'] for x in reference['uv'][index*2:index*2+2]], part + ' corner UV')
    if reference['skinWeight']:
        if set(group.name for group in obj.vertex_groups) != set(entry['name'] for entry in baseline['bones']):
            raise RuntimeError('Skin bone groups changed: ' + part)
        for master_index, runtime_index in enumerate(representatives):
            weights = {obj.vertex_groups[entry.group].name: entry.weight for entry in mesh.vertices[master_index].groups}
            expected_weights = {baseline['bones'][reference['skinIndex'][runtime_index*4+k]]['name']: reference['skinWeight'][runtime_index*4+k]
                                for k in range(4) if reference['skinWeight'][runtime_index*4+k] > 0}
            if set(weights) != set(expected_weights):
                raise RuntimeError('Skin influences changed: ' + part)
            close(list(weights.values()), [expected_weights[name] for name in weights], part + ' skin weights')
    shapes = mesh.shape_keys.key_blocks if mesh.shape_keys else []
    if len(shapes) != (len(reference['morphPosition']) + 1 if reference['morphPosition'] else 0):
        raise RuntimeError('Shape-key count changed: ' + part)
    if shapes and [key.name for key in shapes][1:] != reference['morphNames']:
        raise RuntimeError('Shape-key names/order changed: ' + part)
    if shapes and (not mesh.shape_keys.use_relative or any(key.relative_key != shapes[0] for key in list(shapes)[1:])):
        raise RuntimeError('Shape-key authoring relation must stay Basis-relative: ' + part)
    basis = shapes[0].data if shapes else mesh.vertices
    positions = [x for master in runtime_to_master for x in runtime_point(basis[master].co)]
    morphs = [[x for master in runtime_to_master for x in runtime_point(key.data[master].co)] for key in list(shapes)[1:]]
    if any(not math.isfinite(x) for x in positions + [x for m in morphs for x in m]):
        raise RuntimeError('Non-finite sculpt coordinate: ' + part)
    maximum_residual = 0.0
    for morph_index, target_positions in enumerate(morphs):
        for offset in range(len(positions)):
            basis_delta = positions[offset] - reference['position'][offset]
            target_delta = target_positions[offset] - reference['morphPosition'][morph_index][offset]
            maximum_residual = max(maximum_residual, abs(target_delta-basis_delta))
    intent = obj.get('bright_morph_authoring_intent', '')
    normal_policy = obj.get('bright_morph_normal_policy', 'reference-morph-transport')
    if normal_policy not in ['reference-morph-transport','basis-transport'] or normal_policy=='basis-transport' and part!='head':
        raise RuntimeError('Unsupported source morph-normal policy: '+part+'/'+str(normal_policy))
    if maximum_residual > 3e-7 and (not isinstance(intent, str) or not intent.strip()):
        raise RuntimeError('Absolute morph targets differ from the structural Basis move. Propagate the sculpt, or record an explicit corrective intent in bright_morph_authoring_intent: ' + part)
    # V1 protects the exact existing head/body seam; broad neck sculpt can be
    # admitted later only with an explicit matching seam/normal migration.
    if part == 'head':
        seam_y = min(reference['position'][1::3])
        for index in range(reference['vertexCount']):
            if abs(reference['position'][index*3+1] - seam_y) < 1e-6:
                close(positions[index*3:index*3+3], reference['position'][index*3:index*3+3], 'protected head seam')
    if part == 'chest':
        head = baseline['parts']['head']
        cut_y = min(head['position'][1::3])
        seam = [[head['position'][i]*.62, 1.23+head['position'][i+1]*.62, head['position'][i+2]*.62]
                for i in range(0, len(head['position']), 3) if abs(head['position'][i+1]-cut_y) < 1e-6]
        for index in range(reference['vertexCount']):
            point = reference['position'][index*3:index*3+3]
            if any(sum((a-b)**2 for a, b in zip(point, boundary)) < 4e-12 for boundary in seam):
                close(positions[index*3:index*3+3], reference['position'][index*3:index*3+3], 'protected body seam')
    landmarks = {}
    for obj_landmark in bpy.data.objects:
        if obj_landmark.get('bright_landmark') and obj_landmark.parent == obj:
            landmarks[obj_landmark['bright_landmark']] = runtime_point(obj_landmark.location)
    output['parts'][part] = {'position': positions, 'morphPosition': morphs, 'landmarks': landmarks or reference['landmarks'],
        'morphNormalPolicy': normal_policy,
        'renderOptics': {'eyeScale': float(obj.get('bright_eye_scale', 1.0))} if part == 'head' else {},
        'morphAuthoring': {'maximumStructuralResidual': maximum_residual, 'correctiveIntent': intent}}
target = Path(args.output)
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(json.dumps(output, separators=(',', ':')) + '\n')
print(json.dumps({'export': str(target), 'sourceSHA256': output['source']['blendSHA256'], 'parts': list(output['parts'])}))
