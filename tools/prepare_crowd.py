#!/usr/bin/env python3
"""Offline authoring only: trim three pinned CC0 author previews into local crowd cues."""
import argparse,hashlib,json,subprocess,urllib.request
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
SOURCES=[
 dict(key='ambience',file='promenade.mp3',author='KikeVilaplana',page='https://freesound.org/people/KikeVilaplana/sounds/566891/',url='https://cdn.freesound.org/previews/566/566891_8938826-hq.mp3',sha256='782b3b9e1f1ce234d5df00408120543833c3f215cafecbee71bb93b6fa6076e9',start=12,duration=8,lowpass=1900),
 dict(key='applause',file='applause.mp3',author='SoundsExciting',page='https://freesound.org/people/SoundsExciting/sounds/365132/',url='https://cdn.freesound.org/previews/365/365132_3279490-hq.mp3',sha256='87bab1996436dbaa7c37c676aca2622feb695802bfc1e10eff47a520c72ff381',start=.2,duration=2.7,lowpass=6500),
 dict(key='boo',file='boo.mp3',author='NeoSpica',page='https://freesound.org/people/NeoSpica/sounds/504621/',url='https://cdn.freesound.org/previews/504/504621_7704891-hq.mp3',sha256='f50512b9c3ab549220bf3fcf68033a617befbd2e86296ab08c473bc91606a2e7',start=.25,duration=2.25,lowpass=5000),
]
def sha(data):return hashlib.sha256(data).hexdigest()
def main():
 p=argparse.ArgumentParser();p.add_argument('--sources',type=Path,default=Path('/tmp/trapeze-crowd-source'));p.add_argument('--download',action='store_true');p.add_argument('--output',type=Path,default=ROOT/'game3d/public/audio/crowd');args=p.parse_args();args.sources.mkdir(parents=True,exist_ok=True);args.output.mkdir(parents=True,exist_ok=True)
 records=[];rate=22050
 for source in SOURCES:
  f=args.sources/(source['key']+'.mp3')
  if args.download and not f.exists():f.write_bytes(urllib.request.urlopen(source['url'],timeout=60).read())
  data=f.read_bytes();assert sha(data)==source['sha256'],f'Changed upstream preview: {source["page"]}'
  raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(source['start']),'-i',str(f),'-t',str(source['duration']),'-ac','1','-ar',str(rate),'-af',f'highpass=f=140,lowpass=f={source["lowpass"]}','-f','f32le','-'])
  samples=np.frombuffer(raw,dtype='<f4').copy()
  if source['key']=='ambience':
   n=int(.35*rate);u=np.linspace(0,1,n,dtype=np.float32);samples[:n]=samples[-n:]*(1-u)+samples[:n]*u;samples=samples[:-n]
  else:
   n=int(.045*rate);samples[:n]*=np.linspace(0,1,n);n=int(.22*rate);samples[-n:]*=np.linspace(1,0,n)
  samples*=.5/max(.00001,float(np.max(np.abs(samples))));target=args.output/source['file']
  subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(rate),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a','64k','-map_metadata','-1',str(target)],input=samples.astype('<f4').tobytes(),check=True)
  encoded=target.read_bytes();records.append({**source,'sourceKind':'first-party public high-quality MP3 preview','license':'CC0-1.0','licenseURL':'https://creativecommons.org/publicdomain/zero/1.0/','sourceDuration':source['duration'],'derivedSHA256':sha(encoded),'bytes':len(encoded),'duration':len(samples)/rate,'sampleRate':rate,'channels':1,'codec':'MP3,64kbit/s','processing':f'trim; highpass140Hz; lowpass{source["lowpass"]}Hz; mono22050Hz; peak-6dBFS; '+('350ms wrap crossfade' if source['key']=='ambience' else '45ms attack/220ms release')})
 manifest={'version':1,'retrieved':'2026-11-29','licenseEvidence':'Each linked author page explicitly identifies Creative Commons0 and permits copying/modifying/distributing commercially. Author previews downloaded directly from the public Freesound CDN; originals were not account-downloaded.','files':records,'totalBytes':sum(r['bytes']for r in records)}
 (args.output/'CROWD-ASSETS.json').write_text(json.dumps(manifest,indent=2)+'\n');print(json.dumps(manifest,indent=2))
if __name__=='__main__':main()
