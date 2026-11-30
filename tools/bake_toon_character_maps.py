"""Exact toon-light04 four-map resize from the archived ten-map PBR source set.
Writes only an explicitly chosen directory outside the canonical repository.
No download, new artistic transformation, geometry or shader edit.
"""
from pathlib import Path
import argparse,hashlib,json,platform
from PIL import Image,features

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--repo-root',type=Path,required=True)
parser.add_argument('--config',type=Path)
parser.add_argument('--input-manifest',type=Path)
parser.add_argument('--output-dir',type=Path,required=True)
args=parser.parse_args();repo=args.repo_root.resolve();out=args.output_dir.resolve()
if out==repo or repo in out.parents:raise ValueError('Reproduction output must be outside canonical repository')
cfgpath=args.config or repo/'art/characters/toon-light-04/texture-resize.json'
cfg=json.loads(cfgpath.read_text());manifestpath=args.input_manifest or repo/'art/characters/toon-light-04/inputs/manifest.json'
manifest=json.loads(manifestpath.read_text());source=repo/cfg['sourceDirectory']
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
for name,record in manifest['maps'].items():
 if sha(source/name)!=record['sha256']:raise ValueError('Archived source changed: '+name)
out.mkdir(parents=True,exist_ok=True)
report={'schema':1,'kind':'toon-light04-exact512-reproduction','sourceManifestSHA256':sha(manifestpath),
 'configSHA256':sha(cfgpath),'generatorSHA256':sha(Path(__file__)),
 'toolchain':{'python':platform.python_version(),'Pillow':Image.__version__,'libwebp':features.version('webp')},
 'method':cfg,'files':{}}
for char in cfg['characters']:
 for kind in cfg['textureKinds']:
  name=f'{char}-{kind}.webp';src=source/name;image=Image.open(src)
  if kind=='hair':small=image.convert('RGBA').convert('RGBa').resize((cfg['size'],cfg['size']),Image.Resampling.LANCZOS).convert('RGBA')
  else:small=image.convert('RGB').resize((cfg['size'],cfg['size']),Image.Resampling.LANCZOS)
  dest=out/name;small.save(dest,quality=cfg['faceQuality'] if kind=='face-color' else cfg['hairQuality'],method=cfg['webpMethod'],exact=cfg['exactTransparentRGB'])
  decoded=Image.open(dest);assert decoded.size==(512,512)
  if kind=='hair':assert decoded.getchannel('A').tobytes()==small.getchannel('A').tobytes()
  report['files'][name]={'sha256':sha(dest),'bytes':dest.stat().st_size,'sourceSHA256':sha(src),'sourceDimensions':list(image.size),'dimensions':list(decoded.size),'alpha':'Resampled coverage, not original-pixel identity' if kind=='hair' else 'Opaque colour'}
(out/'resize-proof.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'status':'REPRODUCED_FOUR512_FILES','bytes':sum(x['bytes'] for x in report['files'].values()),'files':report['files'],'toolchain':report['toolchain']}))
