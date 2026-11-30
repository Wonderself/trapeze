"""Produce the initial isolated unmasked reference from pinned cached CC0.
No runtime files, production sources or original generator are modified.
This legacy extraction reproduces the subsequently observed wrist/leg trim
and lower-bone mapping defects. It is a diagnostic reference, not approved
anatomy; the source lower-body study supplies their explicit correction.
"""
import argparse, hashlib, json, os, shutil, subprocess, sys
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--output', required=True)
parser.add_argument('--cache', default='/tmp/trapeze-character-wardrobe')
args = parser.parse_args()
root = Path(__file__).resolve().parent.parent
output = Path(args.output).resolve()
if output.exists():
    raise SystemExit('Use a new isolated study directory, not an existing one')
cache = Path(args.cache).resolve()
manifest = json.loads((root/'docs/HUMAN-WARDROBE-SOURCES.json').read_text())
verified = []
for entry in manifest['sources']:
    file = cache/entry['file']
    if not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest() != entry['sha256']:
        raise SystemExit('Missing or changed pinned cached source: '+entry['file'])
    verified.append(entry)
scratch = output/'generator-scratch'
for directory in ['tools', 'docs', 'art/characters', 'art/characters/native', 'game3d/src/data', 'game3d/public/textures/characters']:
    (scratch/directory).mkdir(parents=True, exist_ok=True)
for filename in ['tools/character_cast_master.py', 'docs/HUMAN-WARDROBE-SOURCES.json', 'art/characters/casting-master.json']:
    shutil.copy2(root/filename, scratch/filename)
source_path = root/'tools/prepare_character_wardrobe.py'
original = source_path.read_text()
replacements = [
    ("if not file.exists():file.write_bytes(urllib.request.urlopen(url,timeout=45).read())",
     "if not file.exists():raise RuntimeError('Study is cache-only: '+name)"),
    ("covered_skin=set(assets[native_top][1]['delete'])", "covered_skin=set()  # STUDY: no garment body deletion"),
    ("pants_covered_skin={i for i in assets[native_bottom][1]['delete']if values[i][1]<=pants_waist}",
     "pants_covered_skin=set()  # STUDY: no trouser body deletion"),
    ("polygon=skin_clip(polygon,lambda v:v['p'][1]-(hip[1]-.30))",
     "# STUDY: retain complete pelvis, legs and feet; no hip-.30 clipping"),
    ("def skin_vertex(i,t):\n        q,j,sw=fitted(values[i],dict(source_weights(i)))",
     "def skin_vertex(i,t):\n        q,j,sw=fitted(values[i],dict(source_weights(i)),lower_garment=True)"),
]
modified = original
for before, after in replacements:
    if modified.count(before) != 1:
        raise SystemExit('Generator anchor changed; review before study extraction: '+before)
    modified = modified.replace(before, after)
study_generator = scratch/'tools/prepare_character_wardrobe.py'
study_generator.write_text(modified)
command = [sys.executable, str(study_generator), '--cache', str(cache)]
result = subprocess.run(command, cwd=scratch, text=True, capture_output=True,
                        env={**os.environ, 'OPENBLAS_NUM_THREADS': '1'})
(output/'generator.log').write_text(result.stdout+result.stderr)
if result.returncode:
    raise SystemExit('Isolated generator failed; see '+str(output/'generator.log'))
wardrobe = scratch/'art/characters/native/legacy-wardrobe.json'
shutil.copy2(wardrobe, output/'fullbody-wardrobe-study.json')
(output/'licenses').mkdir()
shutil.copy2(root/'game3d/public/licenses/makehuman-CC0.txt', output/'licenses/makehuman-CC0.txt')
data = json.loads(wardrobe.read_text())
report = {'schema': 1, 'kind': 'unserved-full-anatomy-feasibility-study', 'status': 'REFERENCE_ONLY_NOT_INTEGRATED',
    'license': 'CC0-1.0 pinned MakeHuman assets; no application code included in derivative',
    'originalGeneratorSHA256': hashlib.sha256(source_path.read_bytes()).hexdigest(),
    'isolatedGeneratorSHA256': hashlib.sha256(study_generator.read_bytes()).hexdigest(),
    'transformations': [{'from': a, 'to': b} for a, b in replacements], 'command': command,
    'sources': verified, 'physicalProxy': 'unchanged 15 links; same 19 render palette entries',
    'outputSHA256': hashlib.sha256((output/'fullbody-wardrobe-study.json').read_bytes()).hexdigest(),
    'characters': {name: {'vertices': len(actor['chest']['positions'])//3,
        'triangles': len(actor['chest']['index'])//3, 'coveredFaces': actor['chest']['coveredFaces'],
        'bounds': [[min(actor['chest']['positions'][axis::3]), max(actor['chest']['positions'][axis::3])] for axis in range(3)]}
        for name, actor in data['characters'].items()},
    'limits': ['not served or copied to runtime', 'new topology requires explicit integration and mask migration',
        'existing exposed-skin atlas is not a complete full-body pigment atlas',
        'reference anatomy is the original fitted CC0 base, not an accepted new sculpt',
        'head cut and wrist trim retained; feet included; hands remain separate source meshes']}
(output/'study-manifest.json').write_text(json.dumps(report, indent=2)+'\n')
print(json.dumps({'output': str(output), 'characters': report['characters'], 'runtimeModified': False}))
