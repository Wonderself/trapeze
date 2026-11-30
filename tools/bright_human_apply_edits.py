"""Apply explicit per-runtime-vertex structural deltas to a COPY of a source.
Every absolute shape key receives the same structural move. CPU, no render.
"""
import argparse, json, math, sys
from pathlib import Path
import bpy
from mathutils import Vector

parser = argparse.ArgumentParser()
parser.add_argument('--edits', required=True)
parser.add_argument('--output', required=True)
parser.add_argument('--overwrite', action='store_true')
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
target = Path(args.output).resolve()
if target.exists() and not args.overwrite:
    raise SystemExit('Refusing to overwrite candidate: ' + str(target))
baseline = json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string())
edits = json.loads(Path(args.edits).read_text())
if edits.get('character') != baseline['character']:
    raise RuntimeError('Structural edits must name the matching source character')
summary = {}
for part, deltas in edits['parts'].items():
    obj = bpy.data.objects['bright.' + part]
    mapping = baseline['mappings'][part]['runtimeToMaster']
    by_master = {}
    for index, x, y, z in deltas:
        if not isinstance(index, int) or isinstance(index, bool) or not 0 <= index < len(mapping) or not all(math.isfinite(value) for value in [x, y, z]):
            raise RuntimeError('Invalid finite runtime-vertex edit: ' + part)
        master = mapping[index]
        if master in by_master and (by_master[master] - Vector((x, -z, y))).length > 1e-8:
            raise RuntimeError('Conflicting structural moves at welded seam: ' + part)
        by_master[master] = Vector((x, -z, y))
    if obj.data.shape_keys:
        for key in obj.data.shape_keys.key_blocks:
            for index, delta in by_master.items():
                key.data[index].co += delta
    else:
        for index, delta in by_master.items():
            obj.data.vertices[index].co += delta
    obj.data.update()
    summary[part] = len(by_master)
bpy.context.preferences.filepaths.save_version = 0
target.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(target), compress=True)
print(json.dumps({'editedSource': str(target), 'masterVerticesMoved': summary}))
