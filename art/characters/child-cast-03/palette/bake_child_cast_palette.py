"""Original child-cast pigment adaptation of six immutable current CC0 maps.

No rendering, geometry, lighting/AO bake, download, runtime randomness or canonical
write. Native UVs and 1024 resolution remain unchanged. Hair alpha and packed
normal RGB are decoded-pixel exact. Only pigment and packed roughness A change.
"""
from pathlib import Path
import argparse, hashlib, json
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--input-dir', type=Path, default=ROOT/'inputs')
parser.add_argument('--palette', type=Path, default=ROOT/'palette-03.json')
parser.add_argument('--output-dir', type=Path, required=True)
args = parser.parse_args()
INPUT, OUT = args.input_dir.resolve(), args.output_dir.resolve()
if OUT == INPUT or INPUT in OUT.parents:
    raise ValueError('Never write candidate files inside the immutable input archive')
cfg = json.loads(args.palette.read_text())
SIZE = cfg['size']
assert SIZE == 1024
def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()
manifest = json.loads((INPUT/'manifest.json').read_text())
for relative, record in manifest['files'].items():
    if sha(INPUT/relative) != record['sha256']:
        raise ValueError('Immutable input changed: '+relative)
head = json.loads((INPUT/'head-uv-control.json').read_text())
OUT.mkdir(parents=True, exist_ok=True)
def smooth(a,b,x):
    t=np.clip((x-a)/(b-a),0,1)
    return t*t*(3-2*t)
def raster(data):
    p=np.asarray(data['position'],dtype=np.float64).reshape(-1,3)
    uv=np.asarray(data['uv']).reshape(-1,2)*[SIZE-1,-(SIZE-1)]+[0,SIZE-1]
    pos=np.zeros((SIZE,SIZE,3),np.float32)
    depth=np.full((SIZE,SIZE),-np.inf,np.float32)
    for ids in np.asarray(data['index']).reshape(-1,3):
        a,b,c=uv[ids]
        left=max(0,int(np.floor(min(a[0],b[0],c[0]))))
        right=min(SIZE-1,int(np.ceil(max(a[0],b[0],c[0]))))
        top=max(0,int(np.floor(min(a[1],b[1],c[1]))))
        bottom=min(SIZE-1,int(np.ceil(max(a[1],b[1],c[1]))))
        if right<left or bottom<top: continue
        det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(det)<1e-9: continue
        yy,xx=np.mgrid[top:bottom+1,left:right+1]
        u=((b[1]-c[1])*(xx-c[0])+(c[0]-b[0])*(yy-c[1]))/det
        v=((c[1]-a[1])*(xx-c[0])+(a[0]-c[0])*(yy-c[1]))/det
        w=1-u-v
        q=u[...,None]*p[ids[0]]+v[...,None]*p[ids[1]]+w[...,None]*p[ids[2]]
        view=depth[top:bottom+1,left:right+1]
        inside=(u>=-1e-5)&(v>=-1e-5)&(w>=-1e-5)&(q[...,2]>view)
        view[inside]=q[...,2][inside]
        pos[top:bottom+1,left:right+1][inside]=q[inside]
    return pos,np.isfinite(depth)

report={'schema':1,'status':'GENERATED_CPU_VERIFIED_NATIVE_ART_REVIEW_PENDING',
    'generatorSHA256':sha(__file__),'paletteSHA256':sha(args.palette),
    'inputManifestSHA256':sha(INPUT/'manifest.json'),
    'license':'CC0-1.0 original pigment adaptation over pinned local CC0 MakeHuman derivatives',
    'method':'Neutral gold/honey fibre ramp, restrained natural skin pigment and regional roughness. No shadows, makeup, highlight spots, AO or adult beard tint painted.',
    'geometry':'None changed. The child head/body/age is authored separately, not claimed from palette.',
    'runtimeAssetCount':10,'changedTextureCount':6,'characters':{}}
for char in ['marc','claire']:
    colour=INPUT/'maps'/f'{char}-face-color.webp'
    surface=INPUT/'maps'/f'{char}-face-surface.webp'
    hair=INPUT/'maps'/f'{char}-hair.webp'
    old=np.asarray(Image.open(colour).convert('RGB')).astype(np.float32)
    low=np.asarray(Image.open(colour).convert('RGB').filter(ImageFilter.GaussianBlur(cfg['filter']['gaussianRadius']))).astype(np.float32)
    median=np.median(low.reshape(-1,3),axis=0)
    base=np.array(cfg['skin'][char]['baseSRGB'],np.float32)
    ratio=np.clip(low/np.maximum(median,1),*cfg['filter']['lowRatioRange'])
    pigment=base*(cfg['filter']['baseFraction']+cfg['filter']['nativeLowFraction']*ratio)+(old-low)*cfg['filter']['nativeDetailFraction']
    p,mask=raster(head[char]); x,y,z=np.moveaxis(p,-1,0)
    mouth=head[char]['landmarks']['mouth']
    front=smooth(.085,.14,z)*mask
    cheek=np.exp(-.5*(((np.abs(x)-.086)/.041)**2+((y+.024)/.047)**2))*front
    pigment+=cheek[...,None]*np.array(cfg['cheekTintSRGB'])
    lip=np.exp(-.5*(((x-mouth[0])/.047)**2+((y-mouth[1])/.014)**2))*smooth(mouth[2]-.036,mouth[2]-.010,z)*mask
    blend=cfg['lipBlend']*lip[...,None]
    pigment=pigment*(1-blend)+np.array(cfg['skin'][char]['lipSRGB'])*blend
    pigment=np.rint(np.clip(pigment,0,255)).astype('uint8')
    cd=OUT/colour.name
    Image.fromarray(pigment).save(cd,quality=cfg['colourQuality'],method=6)

    packed=np.asarray(Image.open(surface).convert('RGBA'))
    nose=np.exp(-.5*((x/.033)**2+((y+.035)/.071)**2))*front
    rough=cfg['surface']['baseRoughness']-cfg['surface']['noseRoughnessReduction']*nose-cfg['surface']['lipRoughnessReduction']*lip
    packed_out=packed.copy()
    packed_out[...,3]=np.rint(np.clip(rough,0,1)*255).astype('uint8')
    sd=OUT/surface.name
    Image.fromarray(packed_out).save(sd,lossless=True,method=6,exact=True)
    assert np.array_equal(np.asarray(Image.open(sd))[...,:3],packed[...,:3])

    native=np.asarray(Image.open(hair).convert('RGBA'))
    alpha=native[...,3].copy()
    luma=(native[...,:3]*[.2126,.7152,.0722]).sum(-1)
    # Filter only the scalar authoring input; alpha is never filtered. Pillow
    # GaussianBlur is defined on RGB/L, so use a high precision fixed range L.
    luma=np.asarray(Image.fromarray(np.rint(luma).astype('uint8')).filter(ImageFilter.GaussianBlur(cfg['hair']['sourceLumaBlurRadius']))).astype('float32')
    valid=alpha>=128
    lo,hi=np.percentile(luma[valid],cfg['hair']['percentileRange'])
    mid=float(np.median(luma[valid]))
    t=np.where(luma<=mid,.5*np.clip((luma-lo)/max(mid-lo,1),0,1),.5+.5*np.clip((luma-mid)/max(hi-mid,1),0,1))
    controls=cfg['hair'][char]
    root=np.array(controls['rootSRGB']);middle=np.array(controls['middleSRGB']);tip=np.array(controls['tipSRGB'])
    # Continuous two-stage ramp keeps the actual source fibre arrangement;
    # the median is explicitly a light blond rather than a brown near-root.
    first=smooth(0,.5,t)[...,None];second=smooth(.5,1,t)[...,None]
    rgb=root+(middle-root)*first+(tip-middle)*second
    hout=np.concatenate([np.rint(np.clip(rgb,0,255)).astype('uint8'),alpha[...,None]],axis=-1)
    hd=OUT/hair.name
    Image.fromarray(hout).save(hd,quality=cfg['hair']['quality'],method=6,exact=True)
    decoded=np.asarray(Image.open(hd))
    assert np.array_equal(decoded[...,3],alpha)
    assert decoded.shape==(SIZE,SIZE,4)
    colour_error=np.abs(decoded[valid,:3].astype('int16')-hout[valid,:3].astype('int16'))
    samples={}
    for name,target in [('forehead',[0,.09,.15]),('leftCheek',[-.08,-.025,.15]),('rightCheek',[.08,-.025,.15]),('chin',[0,-.145,.13]),('mouth',mouth)]:
        q=np.sum((p-np.array(target))**2,axis=-1);q[~mask]=np.inf
        py,px=np.unravel_index(np.argmin(q),q.shape)
        samples[name]={'pixel':[int(px),int(py)],'sourcePosition':p[py,px].tolist(),'oldSRGB':old[py,px].astype(int).tolist(),'newSRGB':pigment[py,px].tolist()}
    report['characters'][char]={
        'skinMedianSRGB':np.median(pigment.reshape(-1,3),axis=0).tolist(),
        'hairOpaqueMedianSRGB':np.median(decoded[valid,:3],axis=0).tolist(),
        'hairAlphaExact':True,'surfaceNormalRGBExact':True,
        'hairEncodingColourErrorCodeValues':{'p95':float(np.percentile(colour_error,95)),'max':int(colour_error.max())},
        'roughnessRange':[float(rough.min()),float(rough.max())],
        'fiveControlledColours':{'skin':cfg['skin'][char]['baseSRGB'],'lip':cfg['skin'][char]['lipSRGB'],'hairRoot':controls['rootSRGB'],'hairMid':controls['middleSRGB'],'brow':controls['browSRGB']},
        'fiveCorrespondingUVSamples':samples,
        'maps':{d.name:{'sourceSHA256':sha(s),'sha256':sha(d),'bytes':d.stat().st_size,'dimensions':[SIZE,SIZE]} for s,d in [(colour,cd),(surface,sd),(hair,hd)]}}
report['totalCandidateTextureBytes']=sum(m['bytes'] for c in report['characters'].values() for m in c['maps'].values())
(OUT/'texture-study.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'status':report['status'],'totalCandidateTextureBytes':report['totalCandidateTextureBytes'],'medians':{k:{'skin':v['skinMedianSRGB'],'hair':v['hairOpaqueMedianSRGB']} for k,v in report['characters'].items()}}))
