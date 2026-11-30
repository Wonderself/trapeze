// Test-only observation. No product import, renderer, row-flip helper or startup work.
export function installPhotoFramebufferReference(){
 const state=window.__photoFramebufferReference={armed:false,canvas:null,references:[],errors:[]};
 const proto=WebGL2RenderingContext.prototype,native=proto.readPixels;
 proto.readPixels=function(...args){
  const [x,y,width,height,format,type,offset]=args;
  if(state.armed&&this.canvas===state.canvas&&args.length===7&&offset===0&&typeof offset==='number'&&x===0&&y===0&&width===this.drawingBufferWidth&&height===this.drawingBufferHeight&&format===this.RGBA&&type===this.UNSIGNED_BYTE){
   try{
    if(this.getParameter(this.READ_FRAMEBUFFER_BINDING)!==null||this.getParameter(this.READ_BUFFER)!==this.BACK)throw Error('Photo reference requires the actual default BACK framebuffer');
    const pbo=this.getParameter(this.PIXEL_PACK_BUFFER_BINDING);if(pbo===null)throw Error('Photo reference requires the actual PBO enqueue');
    const enums=[this.PACK_ALIGNMENT,this.PACK_ROW_LENGTH,this.PACK_SKIP_ROWS,this.PACK_SKIP_PIXELS],pack=enums.map(key=>this.getParameter(key)),started=performance.now();
    const canvas=new OffscreenCanvas(width,height),context=canvas.getContext('2d',{alpha:false,willReadFrequently:true});if(!context)throw Error('Independent 2D framebuffer reference is unavailable');
    // The browser normalizes the real WebGL canvas to top-left origin here.
    // Observe before the original PBO call, within the same render task. No
    // GL binding/write, extra render, encoder, toBlob or product flip is used.
    context.drawImage(this.canvas,0,0);const pixels=context.getImageData(0,0,width,height).data;
    if(this.getParameter(this.READ_FRAMEBUFFER_BINDING)!==null||this.getParameter(this.READ_BUFFER)!==this.BACK||this.getParameter(this.PIXEL_PACK_BUFFER_BINDING)!==pbo||enums.some((key,i)=>this.getParameter(key)!==pack[i]))throw Error('Reference observation changed WebGL read state');
    state.references.push({width,height,pixels,origin:'browser-2d-top-left',boundary:'actual-default-framebuffer-PBO-readPixels',referenceReadWallMs:performance.now()-started});
   }catch(error){state.errors.push(error.message);}
  }
  return Reflect.apply(native,this,args);
 };
 state.restore=()=>{if(proto.readPixels!==native)proto.readPixels=native;};
}

// The same pure function runs in Node tests and in page.evaluate. Calling it
// without input installs its own named function in the browser; no eval/clone
// of product orientation code or second comparison implementation is involved.
export function comparePhotoPixelReference(input){
 if(input===undefined){globalThis.__comparePhotoPixelReference=comparePhotoPixelReference;return;}
 const {width,height,referencePixels,actualPixels}=input;
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<=0||height<=1||referencePixels?.length!==width*height*4||actualPixels?.length!==width*height*4)throw Error('Full-size RGBA photo/reference dimensions required');
 let absolute=0,flippedAbsolute=0,referenceVertical=0,max=0,alphaMismatches=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const a=(y*width+x)*4,b=((height-1-y)*width+x)*4;
  for(let channel=0;channel<3;channel++){
   const error=Math.abs(actualPixels[a+channel]-referencePixels[a+channel]);absolute+=error;max=Math.max(max,error);
   flippedAbsolute+=Math.abs(actualPixels[a+channel]-referencePixels[b+channel]);referenceVertical+=Math.abs(referencePixels[a+channel]-referencePixels[b+channel]);
  }
  if(actualPixels[a+3]!==referencePixels[a+3])alphaMismatches++;
 }
 const channels=width*height*3,meanAbsoluteRGBError=absolute/channels,flippedMeanAbsoluteRGBError=flippedAbsolute/channels,referenceVerticalMeanAbsoluteRGBDifference=referenceVertical/channels;
 // Allow only small 8-bit browser-copy/PNG round-trip rounding. The complete
 // image, not a scene-specific sky/water color premise, must match.
 const limits={meanAbsoluteRGBError:.5,maxAbsoluteRGBError:2,minimumVerticalSeparation:5};
 const pixelsMatch=meanAbsoluteRGBError<=limits.meanAbsoluteRGBError&&max<=limits.maxAbsoluteRGBError&&alphaMismatches===0;
 const asymmetric=referenceVerticalMeanAbsoluteRGBDifference>=limits.minimumVerticalSeparation;
 return{width,height,pixelCount:width*height,meanAbsoluteRGBError,maxAbsoluteRGBError:max,alphaMismatches,flippedMeanAbsoluteRGBError,referenceVerticalMeanAbsoluteRGBDifference,limits,pixelsMatch,asymmetric,passes:pixelsMatch&&asymmetric&&flippedMeanAbsoluteRGBError>=limits.minimumVerticalSeparation};
}
