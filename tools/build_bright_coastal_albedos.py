#!/usr/bin/env python3
"""Isolated source recipe, NOT EXECUTED before casting GO5.

Regenerate three original-derived neutral intensity albedos at the existing
canonical Marina URLs. Nine maps remain; normal/ARM bytes are not rewritten.
Inputs are separate immutable old derivative masters with pinned SHA/provenance,
never this generator's prior output. No network, browser, renderer or light bake.
"""
from pathlib import Path
import argparse, copy, hashlib, io, json
import numpy as np
from PIL import Image, __version__ as pillow_version


def sha(data): return hashlib.sha256(data).hexdigest()
def decode(a): return np.where(a <= .04045, a/12.92, ((a+.055)/1.055)**2.4)
def encode(a): return np.where(a <= .0031308, a*12.92, 1.055*np.maximum(a, 0)**(1/2.4)-.055)
def summary(a):
    y=a@np.array([.2126,.7152,.0722])
    return {'linearYP01P50P99':np.percentile(y,[1,50,99]).tolist(), 'clippedWhitePixels':int((a.max(2)>=1).sum()), 'clippedBlackPixels':int((a.min(2)<=0).sum())}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-dir',type=Path,required=True)
    parser.add_argument('--source-provenance',type=Path,required=True)
    parser.add_argument('--config',type=Path,required=True)
    parser.add_argument('--output-dir',type=Path,required=True)
    args=parser.parse_args()
    if args.source_dir.resolve()==args.output_dir.resolve():raise ValueError('Never overwrite immutable source masters or compound a prior whitening bake')
    cfgraw=args.config.read_bytes();config=json.loads(cfgraw);raw=args.source_provenance.read_bytes()
    if sha(raw)!=config['sourceProvenanceSHA256']:raise ValueError('Original f640 coastal provenance changed')
    original=json.loads(raw);rows={row['file']:row for row in original['files']};result=copy.deepcopy(original)
    replacements={};report={'schema':1,'kind':'neutral-coastal-albedo-derivation','license':'CC0-1.0','generatorSHA256':sha(Path(__file__).read_bytes()),'configSHA256':sha(cfgraw),'sourceProvenanceSHA256':sha(raw),'pillowVersion':pillow_version,'numpyVersion':np.__version__,'maps':{},'runtimeMaps':9,'newDataMaps':0,'nativeVisualAcceptance':'PENDING','note':'Three albedos replace existing canonical URLs. Unchanged normal/ARM records remain upstream; no additional coastal map is introduced.'}
    for name,settings in config['materials'].items():
        filename=name+'-albedo.webp';record=rows[filename];source=args.source_dir/filename;binary=source.read_bytes()
        if sha(binary)!=settings['inputSHA256'] or record['sha256']!=settings['inputSHA256']:raise ValueError('Immutable original albedo mismatch: '+name)
        if record.get('license')!='CC0-1.0':raise ValueError('Explicit source licence missing: '+name)
        im=Image.open(io.BytesIO(binary)).convert('RGB');rgb=decode(np.asarray(im,dtype=np.float64)/255);y=rgb@np.array([.2126,.7152,.0722]);median=max(float(np.median(y)),1e-8)
        detail=np.exp(settings['detailContrast']*np.log(np.maximum(y,1e-8)/median));carrier=np.clip(settings['targetMedianLinearY']*detail,settings['minimumLinearY'],settings['maximumLinearY'])
        output_rgb=np.repeat(np.rint(np.clip(encode(carrier),0,1)*255).astype(np.uint8)[:,:,None],3,2)
        buffer=io.BytesIO();Image.fromarray(output_rgb).save(buffer,format='WEBP',quality=90,method=6);payload=buffer.getvalue();decoded=Image.open(io.BytesIO(payload)).convert('RGB');actual=np.asarray(decoded)/255
        row=copy.deepcopy(record);row.update({'sha256':sha(payload),'bytes':len(payload),'channels':'neutral intensity carrier encoded sRGB, pigment supplied once by material colour','processing':'sRGB decode to linear Y; preserve bounded log contrast; set authored median; neutral RGB; sRGB encode; WebP90. No lighting, shadow, geometry or normal/ARM change.','derivedFrom':{'file':filename,'sha256':sha(binary),'bytes':len(binary),'upstreamRecord':record},'authoringParameters':settings,'pixelPreflight':{'before':summary(rgb),'afterDecoded':summary(decode(actual))}})
        args.output_dir.mkdir(parents=True,exist_ok=True);(args.output_dir/filename).write_bytes(payload);replacements[filename]=row;report['maps'][filename]={'sha256':sha(payload),'bytes':len(payload),'dimensions':list(decoded.size),'sourceSHA256':sha(binary),'pixelPreflight':row['pixelPreflight']}
    result['files']=[replacements.get(row['file'],row) for row in result['files']]
    result['brightAlbedoDerivation']=report
    (args.output_dir/'provenance.json').write_text(json.dumps(result,indent=2)+'\n')
    (args.output_dir/'bright-albedo-report.json').write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps(report,indent=2))


if __name__=='__main__':main()
