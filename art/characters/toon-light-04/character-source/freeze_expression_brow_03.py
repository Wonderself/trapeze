"""Claire-only microscopic Expression target correction after source02 gate.
No Basis, Blink, Effort, Relief, landmark, hair or physical change.
"""
import bpy,json,sys,argparse,hashlib,math
from pathlib import Path

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def point(v):return [float(v.x),float(v.z),-float(v.y)]
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists()
source=Path(bpy.data.filepath);base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());assert base['character']=='claire';obj=bpy.data.objects['bright.head'];keys=obj.data.shape_keys.key_blocks;basis=keys[0];expression=keys['Expression'];mapping=base['mappings']['head']['runtimeToMaster'];rows=[]
assert obj.get('toon_friendly02_applied') and not obj.get('toon_expression_brow03_applied')
for runtime in [1352,3597]:
 master=mapping[runtime];before=point(expression.data[master].co);after=point(basis.data[master].co);distance=math.dist(before,after);assert 3e-6<distance<6e-6,(runtime,master,distance)
 expression.data[master].co=basis.data[master].co;rows.append({'runtimeVertex':runtime,'masterVertex':master,'before':before,'after':after,'displacementRaw':distance,'displacementMicrometresRaw':distance*1e6})
obj['toon_expression_brow03_applied']=True;obj['bright_morph_authoring_intent']=str(obj.get('bright_morph_authoring_intent',''))+' Source03: freeze the TWO Claire Expression brow vertices1352/3597 to Basis after the wider aperture moved their Basis into the protected skull domain. Existing4.57micrometre raw maximum exceeded the unchanged4.418micrometre raw gate. No threshold change, Basis/Blink/Effort/Relief unchanged.';obj.data.update()
bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SOURCE03_TWO_MICRO_EXPRESSION_TARGET_POINTS','input':str(source),'inputSHA256':sha(source),'candidate':str(a.output),'candidateSHA256':sha(a.output),'operatorSHA256':sha(__file__),'onlyCharacter':'claire','onlyShapeKey':'Expression','frozenPoints':rows,'BasisAndAllOtherTargetsUnchanged':True,'allOtherMeshesUnchanged':True,'thresholdsUnchanged':True};a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report))
