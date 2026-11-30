"""Persist an explicit head normal-authoring policy in a new saved source.
No positions, keys, topology, UVs, weights, landmarks, rig or baseline changes.
"""
import argparse
import hashlib
import json
from pathlib import Path
import sys
import bpy

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output',required=True)
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
source=Path(bpy.data.filepath).resolve();target=Path(args.output).resolve()
if not source.is_file()or target.exists()or source==target:raise SystemExit('Saved input and new output required')
sha=lambda path:hashlib.sha256(path.read_bytes()).hexdigest()
source_sha=sha(source);baseline=bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()
def digest():
    records={}
    for part in ['head','hair','chest','top','bottom','handNegative','handPositive']:
        obj=bpy.data.objects['bright.'+part];mesh=obj.data;mesh.update();mesh.calc_loop_triangles()
        records[part]={'positions':[list(v.co)for v in mesh.vertices],
            'triangles':[list(t.vertices)for t in mesh.loop_triangles],
            'uv':[list(v.uv)for v in mesh.uv_layers.active.data],
            'normal':[list(v.vector)for v in mesh.corner_normals],
            'weights':[[[obj.vertex_groups[g.group].name,g.weight]for g in v.groups]for v in mesh.vertices],
            'keys':[(k.name,[list(v.co)for v in k.data])for k in mesh.shape_keys.key_blocks]if mesh.shape_keys else [],
            'matrix':[list(row)for row in obj.matrix_world]}
    records['landmarks']={obj.name:[list(row)for row in obj.matrix_local]for obj in bpy.data.objects if obj.name.startswith('bright.landmark.')}
    return hashlib.sha256(json.dumps(records,sort_keys=True,separators=(',',':')).encode()).hexdigest()
before=digest();head=bpy.data.objects['bright.head']
head['bright_morph_normal_policy']='basis-transport'
witness={'schema':1,'kind':'source-head-basis-normal-transport-intent','policy':'basis-transport',
    'source':str(source),'sourceSHA256':source_sha,'geometryAndKeysBeforeSHA256':before,
    'intent':'Derive every head morph normal from the same uncut Basis normal field; preserve the consumed Basis at stationary geometric neighborhoods',
    'factoryAndBaselineUnchanged':True,'runtimeLoaderSchemaUnchanged':1}
text=bpy.data.texts.get('BRIGHT_HEAD_NORMAL_POLICY.json')or bpy.data.texts.new('BRIGHT_HEAD_NORMAL_POLICY.json')
text.clear();text.write(json.dumps(witness,indent=2)+'\n')
bpy.context.preferences.filepaths.save_version=0;target.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
bpy.ops.wm.open_mainfile(filepath=str(target))
if digest()!=before or bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()!=baseline:
    raise RuntimeError('Normal policy copy unexpectedly changed geometry, keys, weights, transforms or baseline')
if sha(source)!=source_sha:raise RuntimeError('Original artistic source changed')
witness.update(output=str(target),outputSHA256=sha(target),geometryAndKeysAfterSHA256=digest(),status='SAVED_AND_REOPENED_GEOMETRY_EXACT')
target.with_suffix('.normal-policy.json').write_text(json.dumps(witness,indent=2)+'\n')
print(json.dumps(witness))
