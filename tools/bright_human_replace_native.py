"""Replace native body/bottom from a corrected SOURCE retarget in a new .blend.
Preserve the reviewed head/hair/hands/top, reapply its neck recipe to body only.
"""
import argparse, hashlib, importlib.util, json, sys
from pathlib import Path
import bpy
from mathutils import Vector
parser=argparse.ArgumentParser()
parser.add_argument('--wardrobe',required=True)
parser.add_argument('--output',required=True)
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
target=Path(args.output).resolve()
if target.exists() or target==Path(bpy.data.filepath).resolve():raise SystemExit('A new candidate source is required')
baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());character=baseline['character']
wardrobe_path=Path(args.wardrobe);wardrobe=json.loads(wardrobe_path.read_text());actor=wardrobe['characters'][character]
names=[entry['name']for entry in baseline['bones']]
if names!=wardrobe['bones'] or baseline['bindArms']!=actor['bindArms']:raise RuntimeError('Source bind frames and nineteen-entry palette must remain exact')
root=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('bright_native_neck_recipe',root/'tools/sculpt_human_anatomy.py')
authoring=importlib.util.module_from_spec(spec);spec.loader.exec_module(authoring)
report={'source':bpy.data.filepath,'output':str(target),'correctedWardrobeSHA256':hashlib.sha256(wardrobe_path.read_bytes()).hexdigest(),'parts':{}}
for part in ['chest','bottom']:
    obj=bpy.data.objects['bright.'+part];data=actor[part];old=obj.data;materials=list(old.materials)
    positions=[data['positions'][i:i+3]for i in range(0,len(data['positions']),3)];moved=0
    if part=='chest':
        for index,p in enumerate(positions):
            local=[p[0]/.62,(p[1]-1.23)/.62,p[2]/.62];after=authoring.neck_point(local,character)
            delta=[(a-b)*.62 for a,b in zip(after,local)];moved+=sum(v*v for v in delta)>1e-14
            positions[index]=[a+b for a,b in zip(p,delta)]
    mapping=[];representatives=[];lookup={}
    for index,p in enumerate(positions):
        key=tuple(p)+tuple(data['skinIndex'][index*4:index*4+4])+tuple(data['skinWeight'][index*4:index*4+4])
        if key not in lookup:lookup[key]=len(representatives);representatives.append(index)
        mapping.append(lookup[key])
    mesh=bpy.data.meshes.new('bright.'+part+'.corrected-native-source')
    mesh.from_pydata([(positions[i][0],-positions[i][2],positions[i][1])for i in representatives],[],
        [[mapping[i]for i in data['index'][offset:offset+3]]for offset in range(0,len(data['index']),3)])
    mesh.update();uv=mesh.uv_layers.new(name='Native UV')
    for loop_index in range(len(mesh.loops)):
        runtime_index=data['index'][loop_index];uv.data[loop_index].uv=data['uv'][runtime_index*2:runtime_index*2+2]
    for polygon in mesh.polygons:polygon.use_smooth=True
    for material in materials:mesh.materials.append(material)
    obj.data=mesh;obj.vertex_groups.clear();groups=[obj.vertex_groups.new(name=name)for name in names]
    for master,index in enumerate(representatives):
        for influence in range(4):
            weight=data['skinWeight'][index*4+influence]
            if weight>0:groups[data['skinIndex'][index*4+influence]].add([master],weight,'REPLACE')
    if old.users==0:bpy.data.meshes.remove(old)
    obj['bright_corrected_native_source']=report['correctedWardrobeSHA256']
    report['parts'][part]={'runtimeInputVertices':len(positions),'masterVertices':len(representatives),'triangles':len(data['index'])//3,'neckRecipeVertices':moved}
bpy.context.scene['bright_footwear']='barefoot'
bpy.context.scene['bright_native_source_sha256']=report['correctedWardrobeSHA256']
text=bpy.data.texts.new('BRIGHT_CORRECTED_NATIVE_SOURCE.json');text.write(json.dumps(report,indent=2))
bpy.context.preferences.filepaths.save_version=0;target.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
target.with_suffix('.source-replacement.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report))
