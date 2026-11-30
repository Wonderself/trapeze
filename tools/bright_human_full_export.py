"""Export full native render geometry from an authoritative saved .blend.
Native topology/UVs may change; bind palette and render-only ownership may not.
No armature evaluation, animation bake, renderer or runtime edits.
"""
import argparse, hashlib, json, math, sys
from pathlib import Path
import bpy
sys.path.insert(0,str(Path(__file__).resolve().parent))
from bright_human_render_contract import validate_palette,validate_initial_bind

parser=argparse.ArgumentParser()
parser.add_argument('--output',required=True)
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string())
if baseline.get('geometryExportMode')!='full-native-v1' or baseline.get('study'):
    raise SystemExit('Explicit full-native authoring source required; study/reference files cannot be silently integrated')
if not baseline.get('bindArms'):raise SystemExit('Exact bindArms source metadata missing')
names=[entry['name']for entry in baseline['bones']]
bone_count=validate_palette(names,baseline.get('renderRigVersion'))
if bone_count==21:validate_initial_bind(baseline.get('renderBind'),bone_count)
source_path=Path(bpy.data.filepath).resolve();repository=Path(__file__).resolve().parent.parent
label=source_path.relative_to(repository).as_posix()if source_path.is_relative_to(repository)else str(source_path)
source={'blend':label,'blendSHA256':hashlib.sha256(source_path.read_bytes()).hexdigest(),
        'snapshotSHA256':baseline['snapshotSHA256'],'blender':bpy.app.version_string,
        'geometryExportMode':'full-native-v1'}
if bpy.context.scene.get('bright_native_source_sha256'):
    source['nativeSourceCorrectionSHA256']=bpy.context.scene['bright_native_source_sha256']
if bpy.data.texts.get('BRIGHT_HUMAN_COMPOSITION.json'):
    source['compositionSources']=json.loads(bpy.data.texts['BRIGHT_HUMAN_COMPOSITION.json'].as_string())
footwear=bpy.context.scene.get('bright_footwear','legacy')
if footwear not in ['legacy','barefoot']:raise SystemExit('Unknown authored footwear mode')
result={'schema':1,'kind':'bright-human-full-blender-export','character':baseline['character'],
        'source':source,'bones':names,'bindArms':baseline['bindArms'],'footwear':footwear,'headBaseline':baseline['parts']['head'],'parts':{},'report':{}}
if baseline.get('wristInterface'):result['wristInterface']=baseline['wristInterface']
if baseline.get('renderRigVersion') is not None:result['renderRigVersion']=baseline['renderRigVersion']
if bone_count==21:
    result['renderBind']=baseline['renderBind'];result['renderPaletteMigration']=baseline.get('renderPaletteMigration')
    source['renderRigVersion']=21
    intents=[text for text in bpy.data.texts if text.name=='BRIGHT_HUMAN_FOREARM_STATIONS.json' or text.name.startswith('BRIGHT_HUMAN_FOREARM_STATIONS.json.')]
    if len(intents)!=1:raise RuntimeError('Exactly one current four-station witness required; remove ambiguous duplicated .001 intents')
    intent=intents[0]
    if not intent:raise RuntimeError('A 21-entry production source requires actual saved four-station authoring intent')
    result['forearmStationWitness']=json.loads(intent.as_string())

def point(v):return [float(v[0]),float(v[2]),float(-v[1])]
def finite(values):return all(math.isfinite(value)for value in values)
for part in ['top','bottom','chest']:
    obj=bpy.data.objects.get('bright.'+part)
    if not obj or obj.type!='MESH':raise RuntimeError('Missing native source '+part)
    if obj.mode!='OBJECT':raise RuntimeError('Save source in Object mode: '+part)
    if obj.data.shape_keys:raise RuntimeError('Body morph bounds migration required before full-native shape keys: '+part)
    identity=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]
    if any(abs(obj.matrix_world[r][c]-identity[r][c])>3e-7 for r in range(4)for c in range(4)):
        raise RuntimeError('Native bind-space object matrix must stay identity: '+part)
    for modifier in obj.modifiers:
        if modifier.type!='ARMATURE' or not modifier.object or modifier.object.name!='bright.render-bind':
            raise RuntimeError('Unsupported authoring modifier cannot be silently ignored: '+part+'/'+modifier.type)
    mesh=obj.data;mesh.update();mesh.calc_loop_triangles()
    if not mesh.uv_layers.active:raise RuntimeError('Native source UVs missing: '+part)
    if any(group.name not in names for group in obj.vertex_groups):raise RuntimeError('Unknown skinning bone: '+part)
    per_vertex=[];max_influences=0;max_weight_error=0
    for vertex in mesh.vertices:
        all_weights=[(names.index(obj.vertex_groups[item.group].name),float(item.weight))for item in vertex.groups]
        if any(not math.isfinite(weight) or weight<0 for _,weight in all_weights):
            raise RuntimeError('Invalid source weights cannot be filtered away: '+part)
        source_total=sum(weight for _,weight in all_weights)
        if abs(source_total-1)>1e-6:raise RuntimeError('Source skin weights must already sum to one: '+part)
        weights=[(bone,weight)for bone,weight in all_weights if weight>1e-8]
        if sum(weight for _,weight in all_weights if weight<=1e-8)>1e-7:
            raise RuntimeError('Discarded source influence budget exceeded: '+part)
        if not weights or len(weights)>4:
            raise RuntimeError('Native vertices require one to four positive finite influences: '+part)
        weights.sort(key=lambda item:(-item[1],item[0]));total=sum(weight for _,weight in weights)
        max_weight_error=max(max_weight_error,abs(total-1));max_influences=max(max_influences,len(weights))
        per_vertex.append(([bone for bone,_ in weights]+[0]*(4-len(weights)),[weight/total for _,weight in weights]+[0]*(4-len(weights))))
    geometry={'asset':'Authored full '+part+' from saved CC0-derived Blender source','positions':[],'normal':[],
              'uv':[],'index':[],'skinIndex':[],'skinWeight':[],
              'materialMode':obj.get('bright_material_mode','native-skin' if part=='chest' else 'native-garment' if part=='bottom' else 'plain-fabric')}
    lookup={}
    for triangle in mesh.loop_triangles:
        for source_vertex,loop_index in zip(triangle.vertices,triangle.loops):
            uv=list(mesh.uv_layers.active.data[loop_index].uv)
            normal=point(mesh.corner_normals[loop_index].vector)
            position=point(mesh.vertices[source_vertex].co)
            if not finite(position+normal+uv):raise RuntimeError('Non-finite full source attribute: '+part)
            key=(source_vertex,*uv,*normal)
            if key not in lookup:
                lookup[key]=len(geometry['positions'])//3
                geometry['positions'].extend(position);geometry['normal'].extend(normal);geometry['uv'].extend(uv)
                ids,weights=per_vertex[source_vertex];geometry['skinIndex'].extend(ids);geometry['skinWeight'].extend(weights)
            geometry['index'].append(lookup[key])
    if not geometry['index']:raise RuntimeError('Empty native source: '+part)
    result['parts'][part]=geometry
    result['report'][part]={'masterVertices':len(mesh.vertices),'runtimeVertices':len(geometry['positions'])//3,
        'triangles':len(geometry['index'])//3,'maximumInfluences':max_influences,'sourceWeightSumError':max_weight_error,
        'uvSource':'actual per-corner UVs from saved source','normalSource':'actual smooth/sharp corner normals from saved source'}
target=Path(args.output);target.parent.mkdir(parents=True,exist_ok=True)
target.write_text(json.dumps(result,separators=(',',':'))+'\n')
print(json.dumps({'output':str(target),'source':source,'parts':result['report']}))
