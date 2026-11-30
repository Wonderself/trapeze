// Native QA observer. Install before navigation; it records the options passed
// to the real decoder and associates them with the actual returned bitmap.
// WeakMap keys do not retain images, blobs, textures or replaced world packs.
export function observeImageBitmapDecodes(){
  if(window.__trapezeBitmapDecodes)return;
  const records=window.__trapezeBitmapDecodes=new WeakMap(),native=window.createImageBitmap;
  if(typeof native!=='function')return;
  window.createImageBitmap=function(...args){
    const last=args[args.length-1],options=last&&typeof last==='object'&&!('size'in last)?{
      imageOrientation:last.imageOrientation,premultiplyAlpha:last.premultiplyAlpha,colorSpaceConversion:last.colorSpaceConversion,
    }:{};
    return Reflect.apply(native,this,args).then(bitmap=>{records.set(bitmap,options);return bitmap;});
  };
}
