#!/usr/bin/env python3
"""Reproducible linear RGBM2k skies and matching HDR512 IBL. No renderer is required.

Fetch the three pinned genuine 2k CC0 masters once with --fetch. Masters stay
outside the published directory. Sky and IBL share linear radiance, exposure,
orientation and colour adaptation. RGBM receives no display transfer curve.
"""
import argparse, hashlib, io, json, math, pathlib, re, urllib.request
import numpy as np
from PIL import Image, __version__ as pillow_version

ROOT=pathlib.Path(__file__).resolve().parents[1]
CONFIG={'marina': {'asset': 'syferfontein_18d_clear_puresky', 'sha256': '8990870ab8a3ae86d0d680c7b587ee8e71f31ee3ef3142ee5b0c77b17e59d448', 'gain': [1.025, 1.0, 0.985], 'exposure': 0.9, 'range': 16, 'targetLongitude': 2.1, 'sunCompressionKnee': 8.0, 'sunCompressionCeiling': 16.0}, 'airshow': {'asset': 'qwantani_mid_morning_puresky', 'sha256': 'c7df6496906754b8068e78a1766c79ac7438b7cd7c17e7b3f9c7f851d7125b44', 'gain': [1.01, 1.0, 0.995], 'exposure': 1.12, 'range': 16, 'targetLongitude': 1.73, 'sunCompressionKnee': 8.0, 'sunCompressionCeiling': 16.0}, 'regatta': {'asset': 'kloofendal_43d_clear_puresky', 'sha256': '462a3cc63bfcd9fe0299137a0f33f4ade84e237f4cb6115fe46f5ab400693fe6', 'gain': [1.0, 1.0, 1.0], 'exposure': 0.9, 'range': 16, 'targetLongitude': 2.42, 'sunCompressionKnee': 8.0, 'sunCompressionCeiling': 16.0}}
def sha(data):return hashlib.sha256(data).hexdigest()
def decode(data):
 f=io.BytesIO(data)
 if not f.readline().startswith(b'#?'):raise ValueError('Not Radiance HDR')
 while f.readline().strip():pass
 m=re.fullmatch(r'-Y (\d+) \+X (\d+)',f.readline().decode().strip())
 if not m:raise ValueError('Unsupported HDR orientation')
 h,w=map(int,m.groups());a=np.empty((h,w,4),np.uint8)
 for y in range(h):
  if f.read(4)!=bytes([2,2,w>>8,w&255]):raise ValueError('Expected scanline RLE')
  for c in range(4):
   x=0
   while x<w:
    n=f.read(1)[0];count=n-128 if n>128 else n
    if not count or x+count>w:raise ValueError('Invalid RLE count')
    a[y,x:x+count,c]=f.read(1)[0] if n>128 else np.frombuffer(f.read(count),np.uint8);x+=count
 if f.read():raise ValueError('Trailing HDR data')
 rgb=np.ldexp(a[:,:,:3].astype(np.float64),a[:,:,3].astype(np.int32)[:,:,None]-136);rgb[a[:,:,3]==0]=0
 if not np.isfinite(rgb).all() or (rgb<0).any():raise ValueError('Invalid radiance')
 return rgb
def encode(rgb):
 h,w,_=rgb.shape;v=rgb.max(axis=2);_,e=np.frexp(v);scale=np.ldexp(np.ones_like(v),8-e)
 a=np.zeros((h,w,4),np.uint8);a[:,:,:3]=np.clip(np.floor(rgb*scale[:,:,None]),0,255).astype(np.uint8);a[:,:,3]=(e+128).clip(0,255).astype(np.uint8);a[v<1e-32]=0
 out=bytearray(b'#?RADIANCE\n# Pinned CC0 sky; linear colour/exposure and circular rotation\nFORMAT=32-bit_rle_rgbe\n\n'+f'-Y {h} +X {w}\n'.encode())
 for row in a:
  out.extend(bytes([2,2,w>>8,w&255]))
  for c in range(4):
   channel=row[:,c];i=0
   while i<w:
    j=i+1
    while j<w and j-i<127 and channel[j]==channel[i]:j+=1
    if j-i>=4:out.extend(bytes([128+j-i,int(channel[i])]));i=j
    else:
     start=i;i=j
     while i<w and i-start<128:
      j=i+1
      while j<w and j-i<127 and channel[j]==channel[i]:j+=1
      if j-i>=4:break
      i=min(j,start+128)
     out.append(i-start);out.extend(channel[start:i].tobytes())
 return bytes(out)
def encode_srgb(linear):
 x=np.clip(linear,0,1);return np.rint(np.where(x<=.0031308,x*12.92,1.055*np.power(x,1/2.4)-.055)*255).astype(np.uint8)
def aces(a):return np.clip((a*(2.51*a+.03))/(a*(2.43*a+.59)+.14),0,1)
def metrics(original,decoded,clipped,alpha_exact):
 y=original@np.array([.2126,.7152,.0722]);reconstructed=decoded@np.array([.2126,.7152,.0722]);error=reconstructed-y;valid=~clipped
 relative=np.abs(error)/np.maximum(y,.005)
 return{'alphaExact':bool(alpha_exact),'clippedPixelFraction':float(clipped.mean()),'clippedPixelCount':int(clipped.sum()),'sourcePeakRadiance':float(original.max()),
  'linearLuminanceMSEIncludingClipping':float(np.mean(error**2)),'linearLuminanceMSEInRange':float(np.mean(error[valid]**2)),
  'linearRGBMSEInRange':float(np.mean((decoded[valid]-original[valid])**2)),
  'luminanceRelativeErrorInRangePercentiles':{str(p):float(np.percentile(relative[valid],p)) for p in [50,95,99,99.9]},
  'displayACES_RGB_RMSE':float(np.sqrt(np.mean((aces(decoded)-aces(original))**2))),
  'displayACES_RGB_P99AbsError':float(np.percentile(np.abs(aces(decoded)-aces(original)),99))}
def compress_solar_radiance(rgb,config):
 # Authoring transform, not codec loss and not a display transfer function.
 # Keep all ordinary sky/cloud values; smoothly bound solar peaks with a
 # scalar RGB-preserving shoulder BEFORE both RGBM and HDR512 are authored.
 knee=config.get('sunCompressionKnee');ceiling=config.get('sunCompressionCeiling')
 if knee is None:return rgb,{'enabled':False,'rawSourceEnergyRemovedPercent':0.}
 assert 0<knee<ceiling<=config['range']
 peak=rgb.max(axis=2);excess=np.maximum(peak-knee,0.)
 bounded=knee+(ceiling-knee)*(-np.expm1(-excess/(ceiling-knee)))
 scale=np.where(peak>knee,bounded/np.maximum(peak,1e-12),1.)
 adapted=rgb*scale[:,:,None]
 weights=np.sin(np.pi*(np.arange(rgb.shape[0])+.5)/rgb.shape[0])[:,None]
 y=rgb@np.array([.2126,.7152,.0722]);new_y=adapted@np.array([.2126,.7152,.0722])
 removed=float(100.*np.sum((y-new_y)*weights)/max(1e-12,float(np.sum(y*weights))))
 return adapted,{'enabled':True,'kind':'chroma-preserving scalar exponential solar shoulder','kneeMaxRGB':knee,'ceilingMaxRGB':ceiling,'affectedPixelFraction':float(np.mean(peak>knee)),'rawPeakRadiance':float(peak.max()),'authoredPeakRadiance':float(adapted.max()),'rawSourceEnergyRemovedPercent':removed,'codecComparisonReference':'authored compressed radiance, not raw source','directSun':'bounded authored DirectionalLight; PMREM solar energy intentionally reduced'}

def main():
 parser=argparse.ArgumentParser();parser.add_argument('--fetch',action='store_true');parser.add_argument('--evidence-dir',type=pathlib.Path);parser.add_argument('--source-dir',type=pathlib.Path,default=ROOT.parent/'trapeze-art-sources/atmospheres-2k');args=parser.parse_args()
 target=ROOT/'game3d/public/textures/environments';target.mkdir(parents=True,exist_ok=True);evidence=args.evidence_dir
 if evidence:evidence.mkdir(parents=True,exist_ok=True)
 previous_path=target/'provenance.json';previous_raw=previous_path.read_bytes() if previous_path.exists() else None;previous=json.loads(previous_raw) if previous_raw else None
 previous_files={identity:{role:{'file':item['file'],'sha256':item['sha256'],'bytes':item['bytes']} for role,item in row['files'].items()} for identity,row in previous.get('environments',{}).items()} if previous else {}
 for row in previous_files.values():
  for item in row.values():assert sha((target/item['file']).read_bytes())==item['sha256'],'Prior derivative bytes must match old provenance before replacement'
 source_manifest_path=ROOT/'art/environments/daylight-sources.json';source_manifest_raw=source_manifest_path.read_bytes();source_manifest=json.loads(source_manifest_raw)
 provenance={'schemaVersion':1,'encodingContract':'rgbm-sky2k-linear-ibl512-v1','license':'CC0-1.0','licenseUrl':'https://polyhaven.com/license','generator':'tools/build_environment_atmospheres.py','pillowVersion':pillow_version,'numpyVersion':np.__version__,'generatorSHA256':sha(pathlib.Path(__file__).read_bytes()),'sourceManifestSHA256':sha(source_manifest_raw),'previousGeneration':{'provenanceSHA256':sha(previous_raw) if previous_raw else None,'files':previous_files},'environments':{}};runtime={};report={}
 for id,config in CONFIG.items():
  source=config;asset=config['asset'];path=args.source_dir/(asset+'.hdr')
  if not path.exists():
   if not args.fetch:raise FileNotFoundError(f'{path}: use --fetch for the pinned 2k source')
   path.parent.mkdir(parents=True,exist_ok=True)
   with urllib.request.urlopen(f'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/{asset}_2k.hdr',timeout=30) as response:path.write_bytes(response.read())
  declared=source_manifest['sources'][id];assert declared['asset']==asset and declared['sha256']==source['sha256'] and declared['license']=='CC0-1.0'
  raw=path.read_bytes();assert sha(raw)==source['sha256'];rgb=decode(raw);h,w,_=rgb.shape;assert(w,h)==(2048,1024)
  luminance=rgb@np.array([.2126,.7152,.0722]);upper=luminance[:h//2].copy();upper[:h//8]=0;py,px=np.unravel_index(upper.argmax(),upper.shape)
  target_u=.25+config['targetLongitude']/(2*math.pi);shift=round(target_u*w-px);adapted=np.roll(rgb,shift,axis=1)*np.array(config['gain'])[None,None,:]*config['exposure'];adapted,solar_compression=compress_solar_radiance(adapted,config);limit=source['range']
  maximum=adapted.max(axis=2);m=np.maximum(1,np.ceil(np.clip(maximum/limit,0,1)*255))/255
  rgbm=np.empty((h,w,4),np.uint8);rgbm[:,:,:3]=np.rint(np.clip(adapted/(m[:,:,None]*limit),0,1)*255).astype(np.uint8);rgbm[:,:,3]=np.rint(m*255).astype(np.uint8)
  buffer=io.BytesIO();Image.fromarray(rgbm,'RGBA').save(buffer,format='WEBP',quality=95,alpha_quality=100,method=6,exact=True);payload=buffer.getvalue();actual=np.asarray(Image.open(io.BytesIO(payload)).convert('RGBA'));alpha_exact=np.array_equal(actual[:,:,3],rgbm[:,:,3]);assert alpha_exact,'WebP corrupted multiplier alpha'
  decoded=(actual[:,:,:3].astype(np.float64)/255)*(actual[:,:,3:4].astype(np.float64)/255)*limit
  analysis=metrics(adapted,decoded,maximum>limit,alpha_exact);analysis['upperHemisphere']=metrics(adapted[:h//2],decoded[:h//2],maximum[:h//2]>limit,alpha_exact);assert analysis['displayACES_RGB_RMSE']<.025;assert analysis['clippedPixelFraction']<.0005
  if solar_compression['enabled']:assert analysis['clippedPixelCount']==0,'Authored solar shoulder must fit RGBM without hard clipping'
  # Same adapted 2k radiance, exact 4x4 area integration, no display conversion.
  ibl=adapted.reshape(256,4,512,4,3).mean(axis=(1,3));ibl_payload=encode(ibl)
  sky_name=f'{id}-sky-{sha(payload)[:12]}.webp';ibl_name=f'{id}-ibl-{sha(ibl_payload)[:12]}.hdr';(target/sky_name).write_bytes(payload);(target/ibl_name).write_bytes(ibl_payload)
  latitude=math.pi*(.5-(py+.5)/h);longitude=2*math.pi*((px+shift+.5)/w-.5);sun=[math.cos(longitude)*math.cos(latitude),math.sin(latitude),math.sin(longitude)*math.cos(latitude)]
  files={'sky':{'file':sky_name,'url':'./textures/environments/'+sky_name,'bytes':len(payload),'sha256':sha(payload),'dimensions':[w,h],'encoding':{'kind':'rgbm','range':limit,'rgb':'linear radiance divided by alpha*range; WebP quality95','alpha':'lossless multiplier; exact decode comparison PASS'}},'lighting':{'file':ibl_name,'url':'./textures/environments/'+ibl_name,'bytes':len(ibl_payload),'sha256':sha(ibl_payload),'dimensions':[512,256],'encoding':{'kind':'linear-rgbe'}}}
  provenance['environments'][id]={'id':id,'source':{'asset':asset,'assetUrl':'https://polyhaven.com/a/'+asset,'downloadUrl':f'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/{asset}_2k.hdr','sha256':sha(raw),'bytes':len(raw),'license':'CC0-1.0','authors':declared.get('authors'),'officialAssetCC0VerifiedThisStudy':declared.get('officialAssetCC0Verified',False)},'processing':{'sourceSize':[2048,1024],'linearExposure':config['exposure'],'linearRGBGain':config['gain'],'longitudeShiftPixels':shift,'solarCompression':solar_compression,'lighting':'exact4x4 area average from the same adapted2k linear radiance; no display curve','sky':'linear RGBM range32/16, multiplier alpha checked bit-exact after WebP decode; no sRGB/ACES bake','clipping':'bright sun only; count, fraction, sourcepeak and error included below'},'validation':analysis,'sunDirection':sun,'projection':'equirectangular','files':files}
  runtime[id]={'sky':files['sky']['url'],'lighting':files['lighting']['url'],'sunDirection':sun,'sourceAsset':asset,'projection':'equirectangular','encoding':'rgbm','rgbmRange':limit}
  report[id]={'skyBytes':len(payload),'iblBytes':len(ibl_payload),'totalBytes':len(payload)+len(ibl_payload),'solarCompression':solar_compression,**analysis}
  if evidence:Image.fromarray(encode_srgb(aces(adapted))).save(evidence/(id+'-reference-ACES.png'));Image.fromarray(encode_srgb(aces(decoded))).save(evidence/(id+'-rgbm-decoded-ACES.png'))
  print(id,json.dumps(report[id]))
 (target/'provenance.json').write_text(json.dumps(provenance,indent=2)+'\n');(ROOT/'game3d/src/environment-assets.json').write_text(json.dumps(runtime,indent=2)+'\n')
 # Retire only exact derivatives validated against previous provenance above.
 # Keeping unreferenced skies in public would put them in the shared preload.
 active_files={item['file'] for row in provenance['environments'].values() for item in row['files'].values()}
 for row in previous_files.values():
  for item in row.values():
   if item['file'] not in active_files:(target/item['file']).unlink()
 if evidence:(evidence/'rgbm-validation.json').write_text(json.dumps(report,indent=2)+'\n')
 keep={f['file'] for entry in provenance['environments'].values() for f in entry['files'].values()}
 for path in target.iterdir():
  if re.fullmatch(r'(?:marina|airshow|regatta)-(?:sky|ibl)-[a-f0-9]{12}\.(?:webp|hdr)',path.name) and path.name not in keep:path.unlink()
 print('totalRuntimeBytes',sum(row['totalBytes'] for row in report.values()))
if __name__=='__main__':main()
