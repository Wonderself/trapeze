"""Original Cartoon10 opaque pigment atlas for newly authored volumetric hair UVs.
This is new RGB+alpha authoring. No native card alpha or UV is reused.
"""
from pathlib import Path
import argparse,hashlib,json,platform,shutil
import numpy as np
from PIL import Image,features
p=argparse.ArgumentParser();p.add_argument('--out',type=Path,default=Path(__file__).resolve().parent);args=p.parse_args();out=args.out.resolve();out.mkdir(parents=True,exist_ok=True)
sha=lambda b:hashlib.sha256(b).hexdigest();N=512
u=(np.arange(N)+.5)/N;v=(np.arange(N)+.5)/N;uu,vv=np.meshgrid(u,v)
# Broad repeating pigment ribbons close exactly at u0/u1. Pole amplitude fades.
# Pigment is independent of light, normals, AO and camera; real Toon lights shade it.
wave=np.cos(2*np.pi*(5*uu+.075*np.sin(2*np.pi*vv)))*np.sin(np.pi*vv)**.85
slow=np.sin(2*np.pi*vv)*.65
report={'schema':1,'kind':'cartoon10-original-opaque-hair-paint02','status':'CPU_AUTHORED_NATIVE_PENDING','generator':{'file':str(Path(__file__).resolve()),'sha256':sha(Path(__file__).read_bytes())},'toolchain':{'python':platform.python_version(),'numpy':np.__version__,'Pillow':Image.__version__,'libwebp':features.version('webp')},'authoring':{'RGB':'Original low frequency periodic honey-gold pigment; no photo, sourceRGB, normals, baked light or AO','alpha':'Original authored alpha255 at every pixel, not native-card coverage','UV':'For newly authored cap/lobes normalized0..1, u wraps longitude, v pole-to-tip; actual sourceUV proof belongs to original-head generator','archive':'Paint01 and native CC0 card/alpha lineage remain historical, not relabelled as this original atlas','technicalProfile':'cartoon-09-soft-lit-toon-01','shaderPolicy':'soft-diffuse-shelves-c09-v1','extraDownloadedMaps':0,'extraPasses':0,'lightingChange':False},'files':{},'actors':{}}
for who,base in [('marc',[227,170,70]),('claire',[234,181,83])]:
 rgb=np.zeros((N,N,3),float)
 for c,(band,gradient) in enumerate([(6,3),(5,2),(3,-1)]):rgb[:,:,c]=base[c]+band*wave+gradient*slow
 rgba=np.concatenate([np.rint(rgb).clip(0,255).astype(np.uint8),np.full((N,N,1),255,dtype=np.uint8)],axis=2)
 path=out/f'{who}-hair.webp';Image.fromarray(rgba,'RGBA').save(path,quality=92,method=6,exact=True)
 im=Image.open(path);actual=np.asarray(im.convert('RGBA'));assert im.size==(512,512);assert (actual[:,:,3]==255).all();im.save(out/f'{who}-hair-review.png')
 face=Path('/workspace/trapeze-evidence/cartoon-10/materials/paint01')/f'{who}-face-color.webp';shutil.copyfile(face,out/face.name)
 for kind in ['hair','face-color']:
  dest=out/f'{who}-{kind}.webp';a=np.asarray(Image.open(dest).convert('RGBA'));record={'file':str(dest),'bytes':dest.stat().st_size,'sha256':sha(dest.read_bytes()),'dimensions':[N,N],'decodedRGBABytes':int(a.nbytes),'decodedRGBASHA256':sha(a.tobytes()),'alphaRange':[int(a[:,:,3].min()),int(a[:,:,3].max())],'colourSpace':'sRGB','authoring':'Original procedural RGB+alpha255' if kind=='hair' else 'Existing original constant peach Paint01, bytes retained exactly'}
  if kind=='hair':record['all262144PixelsOpaque']=True
  else:record['retainedPaint01SHA256']=sha(face.read_bytes())
  report['files'][dest.name]=record
 report['actors'][who]={'mapCount':2,'downloadBytes':sum(z['bytes'] for name,z in report['files'].items() if name.startswith(who+'-')),'nominalBaseDecodedMapBytes':2*N*N*4,'nominalRGBAWithMipsExact':2*sum((N>>i)**2*4 for i in range(10))}
report['totalDownloadedBytes']=sum(z['bytes'] for z in report['files'].values());report['sharedGradientBytesUnchanged']=1024;report['GPUProof']=False
(out/'paint-proof.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({'status':report['status'],'totalDownloadedBytes':report['totalDownloadedBytes'],'files':{n:{'bytes':r['bytes'],'sha256':r['sha256'],'alpha':r['alphaRange']}for n,r in report['files'].items()}},indent=2))
