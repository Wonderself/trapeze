"""Explicitly start a full-native authoring candidate from an unserved study.
Creates a separate file; this is not a visual approval or a runtime write.
"""
import argparse, json, sys
from pathlib import Path
import bpy
parser=argparse.ArgumentParser()
parser.add_argument('--wardrobe',required=True)
parser.add_argument('--output',required=True)
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
target=Path(args.output).resolve()
if target.exists() or target==Path(bpy.data.filepath).resolve():raise SystemExit('New candidate path required')
text=bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'];baseline=json.loads(text.as_string())
wardrobe=json.loads(Path(args.wardrobe).read_text())
baseline['bindArms']=wardrobe['characters'][baseline['character']]['bindArms']
baseline['originStudy']=baseline.pop('study',None)
baseline['kind']='bright-human-full-native-authoring-baseline'
baseline['geometryExportMode']='full-native-v1'
serialized=json.dumps(baseline,separators=(',',':'));wrapped=[];column=0;quoted=False;escaped=False
for char in serialized:
 wrapped.append(char);column+=1
 if quoted:
  if escaped:escaped=False
  elif char=='\\':escaped=True
  elif char=='"':quoted=False
 elif char=='"':quoted=True
 elif char==',' and column>=150:wrapped.append('\n');column=0
text.clear();text.write(''.join(wrapped))
bpy.context.scene['bright_full_native_authoring']=True
bpy.context.scene['bright_study_only']=False
bpy.context.preferences.filepaths.save_version=0
target.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
print(json.dumps({'source':str(target),'character':baseline['character'],'mode':'full-native-v1','runtimeModified':False}))
