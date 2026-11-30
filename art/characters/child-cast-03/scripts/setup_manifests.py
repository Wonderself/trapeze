#!/usr/bin/env python3
"""Snapshot explicit authoring inputs and current promoted outputs; never approves art."""
import argparse, hashlib, json
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--repo',required=True);p.add_argument('--family',required=True);p.add_argument('--authoring-spec',required=True)
a=p.parse_args();repo=Path(a.repo).resolve();family=Path(a.family).resolve();spec=json.loads(Path(a.authoring_spec).read_text())
def pin(data):return {'sha256':hashlib.sha256(data).hexdigest(),'bytes':len(data)}
def write_new(file,data):
    file.parent.mkdir(parents=True,exist_ok=True)
    with file.open('xb') as f:f.write(data)
assert (family/'inputs/manifest.json').is_file(),'Copy the immutable published input archive first'
for n in ('authoring-manifest.json','expected-outputs.json'):assert not (family/n).exists(),f'Refusing to replace {n}'
assert spec.get('designs') and spec.get('scripts') and spec.get('palette')
files={}
for name,source in spec['files'].items():
    assert not Path(name).is_absolute() and all(x not in ('','..','.') for x in name.split('/'))
    assert name.startswith(('design/','scripts/','palette/')),'Use design/, scripts/ or palette/ destinations'
    data=Path(source).read_bytes();write_new(family/name,data);files[name]=pin(data)
for name in [*spec['designs'],*spec['scripts'],spec['palette']]:assert name in files,f'Missing explicit authoring source {name}'
authoring={'schema':1,'kind':'child-cast-03-explicit-authoring-archive','designs':spec['designs'],'scripts':spec['scripts'],'palette':spec['palette'],'files':files}
actors=('marc','claire');kinds=('face-color','face-surface','hair','top','bottom')
required=[*(f'art/characters/sculpt/{x}/source.blend' for x in actors),*(f'game3d/public/textures/characters/{x}-{k}.webp' for x in actors for k in kinds),'game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','game3d/src/data/posed-garment-normal-groups.json',*(f'game3d/src/{n}.js' for n in ('anatomical-surfaces','character-surfaces','native-wardrobe','player'))]
for actor in actors:
    for name in ('top-fit-map.json','bottom-fit-map.json'):
        file=f'art/characters/sculpt/{actor}/{name}'
        if (repo/file).is_file():required.append(file)
expected={'schema':1,'kind':'explicit-child-output-file-pins-not-art-approval','nativeAcceptance':'PENDING_REVIEW_SEPARATE','files':{n:pin((repo/n).read_bytes()) for n in required}}
for n,v in [('authoring-manifest.json',authoring),('expected-outputs.json',expected)]:write_new(family/n,(json.dumps(v,indent=2)+'\n').encode())
print(json.dumps({'status':'FILE_PINS_WRITTEN_NATIVE_ART_NOT_CERTIFIED','family':str(family),'authoringFiles':len(files),'outputFiles':len(required)}))
