"""Original stylized pigment bake over pinned local CC0 UVs. No lighting bake.
Keeps exact 1024² dimensions, hair alpha, and normalRGB/roughnessA packing.
Input files stay unchanged; writes only this external candidate.
"""
from pathlib import Path
import json,hashlib,argparse
import numpy as np
from PIL import Image,ImageFilter
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--input-dir',type=Path,default=ROOT/'art/characters/animated-cast-02/inputs');parser.add_argument('--palette',type=Path,default=ROOT/'art/characters/animated-cast-02/palette.json');parser.add_argument('--output-dir',type=Path,required=True)
args=parser.parse_args();INPUT=args.input_dir.resolve();OUT=args.output_dir.resolve();target=OUT
cfg=json.loads(args.palette.read_text());SIZE=cfg['size'];assert SIZE==1024
manifest=json.loads((INPUT/'manifest.json').read_text())
for relative,record in manifest['files'].items():
 file=INPUT/relative
 if hashlib.sha256(file.read_bytes()).hexdigest()!=record['sha256']:raise ValueError('Immutable authoring input changed: '+relative)
head=json.loads((INPUT/'head-uv-control.json').read_text());target.mkdir(parents=True,exist_ok=True)
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def smooth(a,b,x):
 t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def raster(data):
 p=np.asarray(data['position'],dtype=np.float64).reshape(-1,3);uv=np.asarray(data['uv']).reshape(-1,2)*[SIZE-1,-(SIZE-1)]+[0,SIZE-1]
 pos=np.zeros((SIZE,SIZE,3),np.float32);depth=np.full((SIZE,SIZE),-np.inf,np.float32)
 for ids in np.asarray(data['index']).reshape(-1,3):
  a,b,c=uv[ids];l,r=max(0,int(np.floor(min(a[0],b[0],c[0])))),min(SIZE-1,int(np.ceil(max(a[0],b[0],c[0]))));t,bottom=max(0,int(np.floor(min(a[1],b[1],c[1])))),min(SIZE-1,int(np.ceil(max(a[1],b[1],c[1]))))
  det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
  if abs(det)<1e-9:continue
  yy,xx=np.mgrid[t:bottom+1,l:r+1];u=((b[1]-c[1])*(xx-c[0])+(c[0]-b[0])*(yy-c[1]))/det;v=((c[1]-a[1])*(xx-c[0])+(a[0]-c[0])*(yy-c[1]))/det;w=1-u-v
  q=u[...,None]*p[ids[0]]+v[...,None]*p[ids[1]]+w[...,None]*p[ids[2]];view=depth[t:bottom+1,l:r+1];inside=(u>=-1e-5)&(v>=-1e-5)&(w>=-1e-5)&(q[...,2]>view);view[inside]=q[...,2][inside];pos[t:bottom+1,l:r+1][inside]=q[inside]
 return pos,np.isfinite(depth)
report={'status':'GENERATED_NOT_VISUALLY_CERTIFIED','generatorSHA256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'paletteSHA256':hashlib.sha256(args.palette.read_bytes()).hexdigest(),'inputManifestSHA256':hashlib.sha256((INPUT/'manifest.json').read_bytes()).hexdigest(),'license':'CC0-1.0 original authored colour adaptation over locally pinned CC0 MakeHuman UV images; see repository provenance','method':'Photo pigmentation contrast compressed into broad warm skin planes, connected cheek/lip regional pigment. No shadow, highlight or AO painted. Real skin and hair geometry remain lit by the renderer.','sourceRevision':'bae0972','characters':{}}
for char in ['marc','claire']:
 src=INPUT/'maps';colour=src/f'{char}-face-color.webp';surface=src/f'{char}-face-surface.webp';hair=src/f'{char}-hair.webp'
 old=np.asarray(Image.open(colour).convert('RGB')).astype(np.float32);low=np.asarray(Image.open(colour).convert('RGB').filter(ImageFilter.GaussianBlur(cfg['filter']['gaussianRadius']))).astype(np.float32)
 median=np.median(low.reshape(-1,3),axis=0)
 base=np.array(cfg['skin'][char]['baseSRGB'],np.float32)
 # Keep only a restrained, low-frequency chromatic signature. This removes
 # the old photographed freckles, dark bags and etched diffuse creases.
 ratio=np.clip(low/np.maximum(median,1),*cfg['filter']['lowRatioRange'])
 colour_out=base*(cfg['filter']['baseFraction']+cfg['filter']['nativeLowFraction']*ratio)+(old-low)*cfg['filter']['nativeDetailFraction']
 p,mask=raster(head[char]);x,y,z=np.moveaxis(p,-1,0);mouth=head[char]['landmarks']['mouth'];front=smooth(.085,.14,z)*mask
 blush=np.exp(-.5*(((np.abs(x)-.086)/.041)**2+((y+.024)/.047)**2))*front
 colour_out+=blush[...,None]*np.array(cfg['cheekTintSRGB'])
 lip=np.exp(-.5*(((x-mouth[0])/.047)**2+((y-mouth[1])/.014)**2))*smooth(mouth[2]-.036,mouth[2]-.010,z)*mask
 lip_tone=np.array(cfg['skin'][char]['lipSRGB'],np.float32)
 colour_out=colour_out*(1-cfg['lipBlend']*lip[...,None])+lip_tone*cfg['lipBlend']*lip[...,None]
 colour_out=np.clip(colour_out,0,255).astype('uint8')
 dest=target/colour.name;Image.fromarray(colour_out).save(dest,quality=cfg['colourQuality'],method=6)
 # Same packed map, simpler skin relief and broad regional roughness.
 packed=np.asarray(Image.open(surface).convert('RGBA')).astype(np.float32);xy=(packed[...,:2]/127.5-1)*cfg['surface']['normalAmplitude'];normal=np.concatenate([xy,np.ones((SIZE,SIZE,1),np.float32)],axis=-1);normal/=np.linalg.norm(normal,axis=-1)[...,None]
 nose=np.exp(-.5*((x/.033)**2+((y+.035)/.071)**2))*front
 rough=np.full((SIZE,SIZE),cfg['surface']['baseRoughness'],np.float32)-cfg['surface']['noseRoughnessReduction']*nose-cfg['surface']['lipRoughnessReduction']*lip
 packed_out=np.concatenate([np.clip((normal*.5+.5)*255,0,255),rough[...,None]*255],axis=-1)
 packed_out=np.clip(np.rint(packed_out/cfg['surface']['quantizationCodeValues'])*cfg['surface']['quantizationCodeValues'],0,255).astype('uint8')
 sd=target/surface.name;Image.fromarray(packed_out).save(sd,lossless=True,method=6)
 native=np.array(Image.open(hair).convert('RGBA'));alpha=native[...,3].copy();gray=(native[...,:3]*[.2126,.7152,.0722]).sum(-1)/255
 # Preserve native fibre structure, but replace its near-black/grey photo
 # pigment with an intentionally readable chestnut range. Alpha is exact.
 ramp=np.clip(gray/cfg['hair']['lumaRange'],0,1)**cfg['hair']['rampExponent'];dark=np.array(cfg['hair'][char]['darkSRGB']);light=np.array(cfg['hair'][char]['lightSRGB']);rgb=dark+(light-dark)*ramp[...,None]
 hair_out=np.concatenate([np.clip(rgb,0,255).round().astype('uint8'),alpha[...,None]],axis=-1);hd=target/hair.name;Image.fromarray(hair_out).save(hd,quality=cfg['hair']['quality'],method=6,exact=True)
 assert np.array_equal(np.array(Image.open(hd))[...,3],alpha),'Hair silhouette alpha must be exact'
 report['characters'][char]={'baseSkinSRGB':base.tolist(),'oldSkinMedianSRGB':np.median(old.reshape(-1,3),axis=0).tolist(),'newSkinMedianSRGB':np.median(colour_out.reshape(-1,3),axis=0).tolist(),'normalPacking':'normalRGB/roughnessA','hairAlphaExact':True,'maps':{d.name:{'sourceSHA256':sha(s),'sha256':sha(d),'bytes':d.stat().st_size,'dimensions':[SIZE,SIZE]} for s,d in [(colour,dest),(surface,sd),(hair,hd)]}}
(OUT/'texture-study.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({'characters':report['characters']}))
