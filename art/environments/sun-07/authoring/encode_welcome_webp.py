"""CPU-only faithful encoding of an actual native PNG; no paint, grade or render."""
from pathlib import Path
from PIL import Image,ImageStat
import argparse,hashlib,io,json

def encode(source,destination,max_bytes,expected_size=None):
 source=Path(source);destination=Path(destination);data=source.read_bytes()
 with Image.open(io.BytesIO(data))as image:
  if image.format!='PNG':raise ValueError('Keep the original native PNG as input')
  image=image.convert('RGB')
  if expected_size and tuple(image.size)!=tuple(expected_size):raise ValueError('Native capture dimensions differ from the frozen plan')
  if max(ImageStat.Stat(image).stddev)<=6 or len(image.getcolors(image.width*image.height))<=1500:raise ValueError('Native capture is empty/flat/cleared')
  trials=[];selected=None
  for quality in [75]:
   memory=io.BytesIO();image.save(memory,format='WEBP',quality=quality,method=6);encoded=memory.getvalue();trials.append({'quality':quality,'bytes':len(encoded)})
   if len(encoded)<=max_bytes:selected=(quality,encoded);break
  if selected is None:raise ValueError('No faithful fixed-size WebP fits the Sun07 fixed-size byte budget at preferred quality75: '+json.dumps(trials))
  quality,encoded=selected;destination.parent.mkdir(parents=True,exist_ok=True);destination.write_bytes(encoded)
  return{'kind':'native-png-to-webp-no-grade','source':str(source),'sourceSHA256':hashlib.sha256(data).hexdigest(),'dimensions':list(image.size),'quality':quality,'bytes':len(encoded),'sha256':hashlib.sha256(encoded).hexdigest(),'maximumBytes':max_bytes,'trials':trials}
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('source');parser.add_argument('destination');parser.add_argument('--max-bytes',type=int,required=True);parser.add_argument('--width',type=int,required=True);parser.add_argument('--height',type=int,required=True);args=parser.parse_args()
 print(json.dumps(encode(args.source,args.destination,args.max_bytes,[args.width,args.height])))
