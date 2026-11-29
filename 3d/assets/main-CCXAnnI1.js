import{t as e}from"./index-CUXA6R9C.js";var t=Object.defineProperty,n=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},r=`attached`,i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1014,h=1015,g=1016,_=1020,v=1023,y=1026,b=1027,x=2300,S=2301,C=2302,w=2400,T=2401,E=2402,D=2500,O=3e3,k=3001,A=3200,j=3201,M=`srgb`,N=`srgb-linear`,P=`display-p3`,F=`display-p3-linear`,I=`linear`,L=`srgb`,R=`rec709`,ee=7680,te=35044,ne=35048,re=1035,z=2e3,ie=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},ae=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),B=1234567,oe=Math.PI/180,se=180/Math.PI;function ce(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ae[e&255]+ae[e>>8&255]+ae[e>>16&255]+ae[e>>24&255]+`-`+ae[t&255]+ae[t>>8&255]+`-`+ae[t>>16&15|64]+ae[t>>24&255]+`-`+ae[n&63|128]+ae[n>>8&255]+`-`+ae[n>>16&255]+ae[n>>24&255]+ae[r&255]+ae[r>>8&255]+ae[r>>16&255]+ae[r>>24&255]).toLowerCase()}function le(e,t,n){return Math.max(t,Math.min(n,e))}function ue(e,t){return(e%t+t)%t}function V(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function de(e,t,n){return e===t?0:(n-e)/(t-e)}function fe(e,t,n){return(1-n)*e+n*t}function pe(e,t,n,r){return fe(e,t,1-Math.exp(-n*r))}function me(e,t=1){return t-Math.abs(ue(e,t*2)-t)}function he(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ge(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _e(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ve(e,t){return e+Math.random()*(t-e)}function ye(e){return e*(.5-Math.random())}function be(e){e!==void 0&&(B=e);let t=B+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xe(e){return e*oe}function Se(e){return e*se}function Ce(e){return!(e&e-1)&&e!==0}function we(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Te(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ee(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function De(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Oe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var H={DEG2RAD:oe,RAD2DEG:se,generateUUID:ce,clamp:le,euclideanModulo:ue,mapLinear:V,inverseLerp:de,lerp:fe,damp:pe,pingpong:me,smoothstep:he,smootherstep:ge,randInt:_e,randFloat:ve,randFloatSpread:ye,seededRandom:be,degToRad:xe,radToDeg:Se,isPowerOfTwo:Ce,ceilPowerOfTwo:we,floorPowerOfTwo:Te,setQuaternionFromProperEuler:Ee,normalize:Oe,denormalize:De},U=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(le(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},W=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ke.makeScale(e,t)),this}rotate(e){return this.premultiply(ke.makeRotation(-e)),this}translate(e,t){return this.premultiply(ke.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ke=new W;function Ae(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Me(){let e=je(`canvas`);return e.style.display=`block`,e}var Ne={};function Pe(e){e in Ne||(Ne[e]=!0,console.warn(e))}var Fe=new W().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ie=new W().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Le={[N]:{transfer:I,primaries:R,toReference:e=>e,fromReference:e=>e},[M]:{transfer:L,primaries:R,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[F]:{transfer:I,primaries:`p3`,toReference:e=>e.applyMatrix3(Ie),fromReference:e=>e.applyMatrix3(Fe)},[P]:{transfer:L,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Ie),fromReference:e=>e.applyMatrix3(Fe).convertLinearToSRGB()}},Re=new Set([N,F]),ze={enabled:!0,_workingColorSpace:N,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Re.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=Le[t].toReference,i=Le[n].fromReference;return i(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Le[e].primaries},getTransfer:function(e){return e===``?I:Le[e].transfer}};function Be(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ve(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var He,Ue=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{He===void 0&&(He=je(`canvas`)),He.width=e.width,He.height=e.height;let n=He.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=He}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Be(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Be(t[e]/255)*255):t[e]=Be(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},We=0,Ge=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:We++}),this.uuid=ce(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ke(r[t].image)):e.push(Ke(r[t]))}else e=Ke(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ue.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var qe=0,Je=class e extends ie{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=v,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qe++}),this.uuid=ce(),this.name=``,this.source=new Ge(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof m==`string`?this.colorSpace=m:(Pe(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=m===3001?M:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pe(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?k:O}set encoding(e){Pe(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?M:``}};Je.DEFAULT_IMAGE=null,Je.DEFAULT_MAPPING=300,Je.DEFAULT_ANISOTROPY=1;var Ye=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xe=class extends ie{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Pe(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?M:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Je(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ge(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ze=class extends Xe{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qe=class extends Je{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$e=class extends Je{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(le(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tt.copy(this).projectOnVector(e),this.sub(tt)}reflect(e){return this.sub(tt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(le(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tt=new G,nt=new et,rt=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(at.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(at.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=at.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,at):at.fromBufferAttribute(r,t),at.applyMatrix4(e.matrixWorld),this.expandByPoint(at);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ot.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ot.copy(e.boundingBox)),ot.applyMatrix4(e.matrixWorld),this.union(ot)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,at),at.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pt),mt.subVectors(this.max,pt),st.subVectors(e.a,pt),ct.subVectors(e.b,pt),lt.subVectors(e.c,pt),ut.subVectors(ct,st),dt.subVectors(lt,ct),ft.subVectors(st,lt);let t=[0,-ut.z,ut.y,0,-dt.z,dt.y,0,-ft.z,ft.y,ut.z,0,-ut.x,dt.z,0,-dt.x,ft.z,0,-ft.x,-ut.y,ut.x,0,-dt.y,dt.x,0,-ft.y,ft.x,0];return!_t(t,st,ct,lt,mt)||(t=[1,0,0,0,1,0,0,0,1],!_t(t,st,ct,lt,mt))?!1:(ht.crossVectors(ut,dt),t=[ht.x,ht.y,ht.z],_t(t,st,ct,lt,mt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,at).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(at).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(it[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),it[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),it[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),it[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),it[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),it[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),it[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),it[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(it),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},it=[new G,new G,new G,new G,new G,new G,new G,new G],at=new G,ot=new rt,st=new G,ct=new G,lt=new G,ut=new G,dt=new G,ft=new G,pt=new G,mt=new G,ht=new G,gt=new G;function _t(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gt.fromArray(e,a);let o=i.x*Math.abs(gt.x)+i.y*Math.abs(gt.y)+i.z*Math.abs(gt.z),s=t.dot(gt),c=n.dot(gt),l=r.dot(gt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vt=new rt,yt=new G,bt=new G,xt=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yt.subVectors(e,this.center);let t=yt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yt.copy(e.center).add(bt)),this.expandByPoint(yt.copy(e.center).sub(bt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},St=new G,Ct=new G,wt=new G,Tt=new G,Et=new G,Dt=new G,Ot=new G,kt=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,St)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=St.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(St.copy(this.origin).addScaledVector(this.direction,t),St.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ct.copy(e).add(t).multiplyScalar(.5),wt.copy(t).sub(e).normalize(),Tt.copy(this.origin).sub(Ct);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wt),o=Tt.dot(this.direction),s=-Tt.dot(wt),c=Tt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ct).addScaledVector(wt,d),f}intersectSphere(e,t){St.subVectors(e.center,this.origin);let n=St.dot(this.direction),r=St.dot(St)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,St)!==null}intersectTriangle(e,t,n,r,i){Et.subVectors(t,e),Dt.subVectors(n,e),Ot.crossVectors(Et,Dt);let a=this.direction.dot(Ot),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tt.subVectors(this.origin,e);let s=o*this.direction.dot(Dt.crossVectors(Tt,Dt));if(s<0)return null;let c=o*this.direction.dot(Et.cross(Tt));if(c<0||s+c>a)return null;let l=-o*Tt.dot(Ot);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/jt.setFromMatrixColumn(e,0).length(),i=1/jt.setFromMatrixColumn(e,1).length(),a=1/jt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nt,e,Pt)}lookAt(e,t,n){let r=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),Ft.crossVectors(n,Lt),Ft.lengthSq()===0&&(Math.abs(n.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),Ft.crossVectors(n,Lt)),Ft.normalize(),It.crossVectors(Lt,Ft),r[0]=Ft.x,r[4]=It.x,r[8]=Lt.x,r[1]=Ft.y,r[5]=It.y,r[9]=Lt.y,r[2]=Ft.z,r[6]=It.z,r[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=jt.set(r[0],r[1],r[2]).length(),a=jt.set(r[4],r[5],r[6]).length(),o=jt.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Mt.copy(this);let s=1/i,c=1/a,l=1/o;return Mt.elements[0]*=s,Mt.elements[1]*=s,Mt.elements[2]*=s,Mt.elements[4]*=c,Mt.elements[5]*=c,Mt.elements[6]*=c,Mt.elements[8]*=l,Mt.elements[9]*=l,Mt.elements[10]*=l,t.setFromRotationMatrix(Mt),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=z){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=z){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},jt=new G,Mt=new At,Nt=new G(0,0,0),Pt=new G(1,1,1),Ft=new G,It=new G,Lt=new G,Rt=new At,zt=new et,Bt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-le(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(le(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zt.setFromEuler(this),this.setFromQuaternion(zt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER=`XYZ`;var Vt=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},Ht=0,Ut=new G,Wt=new et,Gt=new At,Kt=new G,qt=new G,Jt=new G,Yt=new et,Xt=new G(1,0,0),Zt=new G(0,1,0),Qt=new G(0,0,1),$t={type:`added`},en={type:`removed`},tn=class e extends ie{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=ce(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Bt,r=new et,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new W}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wt.setFromAxisAngle(e,t),this.quaternion.multiply(Wt),this}rotateOnWorldAxis(e,t){return Wt.setFromAxisAngle(e,t),this.quaternion.premultiply(Wt),this}rotateX(e){return this.rotateOnAxis(Xt,e)}rotateY(e){return this.rotateOnAxis(Zt,e)}rotateZ(e){return this.rotateOnAxis(Qt,e)}translateOnAxis(e,t){return Ut.copy(e).applyQuaternion(this.quaternion),this.position.add(Ut.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xt,e)}translateY(e){return this.translateOnAxis(Zt,e)}translateZ(e){return this.translateOnAxis(Qt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kt.copy(e):Kt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gt.lookAt(qt,Kt,this.up):Gt.lookAt(Kt,qt,this.up),this.quaternion.setFromRotationMatrix(Gt),r&&(Gt.extractRotation(r.matrixWorld),Wt.setFromRotationMatrix(Gt),this.quaternion.premultiply(Wt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($t)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(en)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gt),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,e,Jt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,Yt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};tn.DEFAULT_UP=new G(0,1,0),tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new G,rn=new G,an=new G,on=new G,sn=new G,cn=new G,ln=new G,un=new G,dn=new G,fn=new G,pn=!1,mn=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nn.subVectors(e,t),r.cross(nn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){nn.subVectors(r,t),rn.subVectors(n,t),an.subVectors(e,t);let a=nn.dot(nn),o=nn.dot(rn),s=nn.dot(an),c=rn.dot(rn),l=rn.dot(an),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,on)!==null&&on.x>=0&&on.y>=0&&on.x+on.y<=1}static getUV(e,t,n,r,i,a,o,s){return pn===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),pn=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,on)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,on.x),s.addScaledVector(a,on.y),s.addScaledVector(o,on.z),s)}static isFrontFacing(e,t,n,r){return nn.subVectors(n,t),rn.subVectors(e,t),nn.cross(rn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),nn.cross(rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return pn===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),pn=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sn.subVectors(r,n),cn.subVectors(i,n),un.subVectors(e,n);let s=sn.dot(un),c=cn.dot(un);if(s<=0&&c<=0)return t.copy(n);dn.subVectors(e,r);let l=sn.dot(dn),u=cn.dot(dn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(sn,a);fn.subVectors(e,i);let f=sn.dot(fn),p=cn.dot(fn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(cn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ln.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ln,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sn,a).addScaledVector(cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},_n={h:0,s:0,l:0};function vn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=M){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ze.workingColorSpace){if(e=ue(e,1),t=le(t,0,1),n=le(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vn(i,r,e+1/3),this.g=vn(i,r,e),this.b=vn(i,r,e-1/3)}return ze.toWorkingColorSpace(this,r),this}setStyle(e,t=M){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=M){let n=hn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Be(e.r),this.g=Be(e.g),this.b=Be(e.b),this}copyLinearToSRGB(e){return this.r=Ve(e.r),this.g=Ve(e.g),this.b=Ve(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=M){return ze.fromWorkingColorSpace(yn.copy(this),e),Math.round(le(yn.r*255,0,255))*65536+Math.round(le(yn.g*255,0,255))*256+Math.round(le(yn.b*255,0,255))}getHexString(e=M){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,r=yn.g,i=yn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ze.workingColorSpace){return ze.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=M){ze.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,r=yn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(_n);let n=fe(gn.h,_n.h,t),r=fe(gn.s,_n.s,t),i=fe(gn.l,_n.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new K;K.NAMES=hn;var bn=0,xn=class extends ie{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=ce(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ee,this.stencilZFail=ee,this.stencilZPass=ee,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sn=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cn=wn();function wn(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Tn(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=le(e,-65504,65504),Cn.floatView[0]=e;let t=Cn.uint32View[0],n=t>>23&511;return Cn.baseTable[n]+((t&8388607)>>Cn.shiftTable[n])}function En(e){let t=e>>10;return Cn.uint32View[0]=Cn.mantissaTable[Cn.offsetTable[t]+(e&1023)]+Cn.exponentTable[t],Cn.floatView[0]}var Dn={toHalfFloat:Tn,fromHalfFloat:En},On=new G,kn=new U,An=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=te,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix3(e),this.setXY(t,kn.x,kn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=De(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Oe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=De(t,this.array)),t}setX(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=De(t,this.array)),t}setY(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=De(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=De(t,this.array)),t}setW(e,t){return this.normalized&&(t=Oe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),r=Oe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),r=Oe(r,this.array),i=Oe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},jn=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Mn=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nn=0,Pn=new At,Fn=new tn,In=new G,Ln=new rt,Rn=new rt,zn=new G,Bn=class e extends ie{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nn++}),this.uuid=ce(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ae(e)?Mn:jn)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Fn.lookAt(e),Fn.updateMatrix(),this.applyMatrix4(Fn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(In).negate(),this.translate(In.x,In.y,In.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new q(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ln.setFromBufferAttribute(n),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Rn.setFromBufferAttribute(n),this.morphTargetsRelative?(zn.addVectors(Ln.min,Rn.min),Ln.expandByPoint(zn),zn.addVectors(Ln.max,Rn.max),Ln.expandByPoint(zn)):(Ln.expandByPoint(Rn.min),Ln.expandByPoint(Rn.max))}Ln.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)zn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(zn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)zn.fromBufferAttribute(a,t),o&&(In.fromBufferAttribute(e,t),zn.add(In)),r=Math.max(r,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new An(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new G,l[e]=new G;let u=new G,d=new G,f=new G,p=new U,m=new U,h=new U,g=new G,_=new G;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new G,x=new G,S=new G,C=new G;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new An(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vn=new At,Hn=new kt,Un=new xt,Wn=new G,Gn=new G,Kn=new G,qn=new G,Jn=new G,Yn=new G,Xn=new U,Zn=new U,Qn=new U,$n=new G,er=new G,tr=new G,nr=new G,rr=new G,J=class extends tn{constructor(e=new Bn,t=new Sn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Yn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Jn.fromBufferAttribute(s,e),a?Yn.addScaledVector(Jn,r):Yn.addScaledVector(Jn.sub(t),r))}t.add(Yn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Un.copy(n.boundingSphere),Un.applyMatrix4(i),Hn.copy(e.ray).recast(e.near),!(Un.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Un,Wn)===null||Hn.origin.distanceToSquared(Wn)>(e.far-e.near)**2))&&(Vn.copy(i).invert(),Hn.copy(e.ray).applyMatrix4(Vn),(n.boundingBox===null||Hn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Hn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ar(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ar(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ar(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ar(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ir(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;rr.copy(s),rr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(rr);return l<n.near||l>n.far?null:{distance:l,point:rr.clone(),object:e}}function ar(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Gn),e.getVertexPosition(c,Kn),e.getVertexPosition(l,qn);let u=ir(e,t,n,r,Gn,Kn,qn,nr);if(u){i&&(Xn.fromBufferAttribute(i,s),Zn.fromBufferAttribute(i,c),Qn.fromBufferAttribute(i,l),u.uv=mn.getInterpolation(nr,Gn,Kn,qn,Xn,Zn,Qn,new U)),a&&(Xn.fromBufferAttribute(a,s),Zn.fromBufferAttribute(a,c),Qn.fromBufferAttribute(a,l),u.uv1=mn.getInterpolation(nr,Gn,Kn,qn,Xn,Zn,Qn,new U),u.uv2=u.uv1),o&&($n.fromBufferAttribute(o,s),er.fromBufferAttribute(o,c),tr.fromBufferAttribute(o,l),u.normal=mn.getInterpolation(nr,Gn,Kn,qn,$n,er,tr,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new G,materialIndex:0};mn.getNormal(Gn,Kn,qn,e.normal),u.face=e}return u}var or=class e extends Bn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function cr(e){let t={};for(let n=0;n<e.length;n++){let r=sr(e[n]);for(let e in r)t[e]=r[e]}return t}function lr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ur(e){return e.getRenderTarget()===null?e.outputColorSpace:ze.workingColorSpace}var dr={clone:sr,merge:cr},fr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mr=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fr,this.fragmentShader=pr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=lr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hr=class extends tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=z}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=class extends hr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=se*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return se*2*Math.atan(Math.tan(oe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,vr=1,yr=class extends tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gr(_r,vr,e,t);r.layers=this.layers,this.add(r);let i=new gr(_r,vr,e,t);i.layers=this.layers,this.add(i);let a=new gr(_r,vr,e,t);a.layers=this.layers,this.add(a);let o=new gr(_r,vr,e,t);o.layers=this.layers,this.add(o);let s=new gr(_r,vr,e,t);s.layers=this.layers,this.add(s);let c=new gr(_r,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},br=class extends Je{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xr=class extends Ze{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Pe(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?M:``),this.texture=new br(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?u:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new or(5,5,5),i=new mr({name:`CubemapFromEquirect`,uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sr=new G,Cr=new G,wr=new W,Tr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sr.subVectors(n,t).cross(Cr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wr.getNormalMatrix(e),r=this.coplanarPoint(Sr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new xt,Dr=new G,Or=class{constructor(e=new Tr,t=new Tr,n=new Tr,r=new Tr,i=new Tr,a=new Tr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=z){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){return Er.center.set(0,0,0),Er.radius=.7071067811865476,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Dr.x=r.normal.x>0?e.max.x:e.min.x,Dr.y=r.normal.y>0?e.max.y:e.min.y,Dr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ar(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer();e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback();let c;if(i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}function o(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)}function s(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))}function c(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}return{get:o,remove:s,update:c}}var jr=class e extends Bn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Mr={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Nr={basic:{uniforms:cr([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Mr.meshbasic_vert,fragmentShader:Mr.meshbasic_frag},lambert:{uniforms:cr([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new K(0)}}]),vertexShader:Mr.meshlambert_vert,fragmentShader:Mr.meshlambert_frag},phong:{uniforms:cr([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:Mr.meshphong_vert,fragmentShader:Mr.meshphong_frag},standard:{uniforms:cr([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mr.meshphysical_vert,fragmentShader:Mr.meshphysical_frag},toon:{uniforms:cr([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new K(0)}}]),vertexShader:Mr.meshtoon_vert,fragmentShader:Mr.meshtoon_frag},matcap:{uniforms:cr([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Mr.meshmatcap_vert,fragmentShader:Mr.meshmatcap_frag},points:{uniforms:cr([Y.points,Y.fog]),vertexShader:Mr.points_vert,fragmentShader:Mr.points_frag},dashed:{uniforms:cr([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mr.linedashed_vert,fragmentShader:Mr.linedashed_frag},depth:{uniforms:cr([Y.common,Y.displacementmap]),vertexShader:Mr.depth_vert,fragmentShader:Mr.depth_frag},normal:{uniforms:cr([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Mr.meshnormal_vert,fragmentShader:Mr.meshnormal_frag},sprite:{uniforms:cr([Y.sprite,Y.fog]),vertexShader:Mr.sprite_vert,fragmentShader:Mr.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mr.background_vert,fragmentShader:Mr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mr.backgroundCube_vert,fragmentShader:Mr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mr.cube_vert,fragmentShader:Mr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mr.equirect_vert,fragmentShader:Mr.equirect_frag},distanceRGBA:{uniforms:cr([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mr.distanceRGBA_vert,fragmentShader:Mr.distanceRGBA_frag},shadow:{uniforms:cr([Y.lights,Y.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Mr.shadow_vert,fragmentShader:Mr.shadow_frag}};Nr.physical={uniforms:cr([Nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Mr.meshphysical_vert,fragmentShader:Mr.meshphysical_frag};var Pr={r:0,b:0,g:0};function Fr(e,t,n,r,i,a,o){let s=new K(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(a,m){let g=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:t).get(_)),_===null?h(s,c):_&&_.isColor&&(h(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new J(new or(1,1,1),new mr({name:`BackgroundCubeMaterial`,uniforms:sr(Nr.backgroundCube.uniforms),vertexShader:Nr.backgroundCube.vertexShader,fragmentShader:Nr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=ze.getTransfer(_.colorSpace)!==L,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new J(new jr(2,2),new mr({name:`BackgroundMaterial`,uniforms:sr(Nr.background.uniforms),vertexShader:Nr.background.vertexShader,fragmentShader:Nr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ze.getTransfer(_.colorSpace)!==L,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}function h(t,n){t.getRGB(Pr,ur(e)),r.buffers.color.setClear(Pr.r,Pr.g,Pr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:m}}function Ir(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=g(null),l=c,u=!1;function d(t,r,i,a,s){let c=!1;if(o){let e=h(a,i,r);l!==e&&(l=e,p(l.object)),c=_(t,a,i,s),c&&v(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,w(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function p(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function m(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function h(e,t,n){let r=n.wireframe===!0,i=s[e.id];i===void 0&&(i={},s[e.id]=i);let a=i[t.id];a===void 0&&(a={},i[t.id]=a);let o=a[r];return o===void 0&&(o=g(f()),a[r]=o),o}function g(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function _(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function v(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function y(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function b(e){x(e,0)}function x(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function S(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function C(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function w(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;y();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)x(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)x(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}S()}function T(){O();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e]}}function E(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e.id]}function D(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)m(r[e].object),delete r[e];delete n[e.id]}}function O(){k(),u=!0,l!==c&&(l=c,p(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:b,disableUnusedAttributes:S}}function Lr(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}function s(t,r){e.drawArrays(a,t,r),n.update(r,a,1)}function c(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)}function l(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.render=s,this.renderInstances=c,this.renderMultiDraw=l}function Rr(e,t,n){let r;function i(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,s=n.precision===void 0?`highp`:n.precision,c=a(s);c!==s&&(console.warn(`THREE.WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=o||t.has(`WEBGL_draw_buffers`),u=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||t.has(`OES_texture_float`),x=y&&b,S=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:a,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:x,maxSamples:S}}function zr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Br(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new xr(a.height/2);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Vr=class extends hr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hr=4,Ur=[.125,.215,.35,.446,.526,.582],Wr=20,Gr=new Vr,Kr=new K,qr=null,Jr=0,Yr=0,Xr=(1+Math.sqrt(5))/2,Zr=1/Xr,Qr=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,Xr,Zr),new G(0,Xr,-Zr),new G(Zr,0,Xr),new G(-Zr,0,Xr),new G(Xr,Zr,0),new G(-Xr,Zr,0)],$r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){qr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ai(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ii(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qr,Jr,Yr),e.scissorTest=!1,ni(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:u,minFilter:u,generateMipmaps:!1,type:g,format:v,colorSpace:N,depthBuffer:!1},r=ti(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ti(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ei(r)),this._blurMaterial=ri(r,e,t)}return r}_compileMaterial(e){let t=new J(this._lodPlanes[0],e);this._renderer.compile(t,Gr)}_sceneToCubeUV(e,t,n,r){let i=new gr(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(Kr),s.toneMapping=0,s.autoClear=!1;let u=new Sn({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new J(new or,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Kr),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;ni(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ai()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ii());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new J(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ni(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Gr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=Qr[(t-1)%Qr.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new J(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Wr;m>Wr&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wr}`);let h=[],g=0;for(let e=0;e<Wr;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];ni(t,3*v*(r>_-Hr?r-_+Hr:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Gr)}};function ei(e){let t=[],n=[],r=[],i=e,a=e-Hr+1+Ur.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Hr?s=Ur[o-e+Hr-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Bn;h.setAttribute(`position`,new An(f,3)),h.setAttribute(`uv`,new An(p,2)),h.setAttribute(`faceIndex`,new An(m,1)),t.push(h),i>Hr&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function ti(e,t,n){let r=new Ze(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ni(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ri(e,t,n){let r=new Float32Array(Wr),i=new G(0,1,0);return new mr({name:`SphericalGaussianBlur`,defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ii(){return new mr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:oi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ai(){return new mr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function oi(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function si(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let i=t.get(r);return n===null&&(n=new $r(e)),i=s?n.fromEquirectangular(r,i):n.fromCubemap(r,i),t.set(r,i),i.texture}if(t.has(r))return t.get(r).texture;{let o=r.image;if(s&&o&&o.height>0||c&&o&&i(o)){n===null&&(n=new $r(e));let i=s?n.fromEquirectangular(r):n.fromCubemap(r);return t.set(r,i),r.addEventListener(`dispose`,a),i.texture}return null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function ci(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function li(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(Ae(n)?Mn:jn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ui(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}let s,c;function l(e){s=e.type,c=e.bytesPerElement}function u(t,r){e.drawElements(a,r,s,t*c),n.update(r,a,1)}function d(r,o,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,o,s,r*c,l),n.update(o,a,l)}function f(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t]/c,r[t]);else{o.multiDrawElementsWEBGL(a,r,0,s,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function di(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function fi(e,t){return e[0]-t[0]}function pi(e,t){return Math.abs(t[1])-Math.abs(e[1])}function mi(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new Ye,s=[];for(let e=0;e<8;e++)s[e]=[e,0];function c(c,l,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],d=l.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=l.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*i),_=new Qe(g,p,m,i);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=d[t],l=p*m*4*t;for(let t=0;t<i.count;t++){let c=t*v;e===!0&&(o.fromBufferAttribute(i,t),g[l+c+0]=o.x,g[l+c+1]=o.y,g[l+c+2]=o.z,g[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),g[l+c+4]=o.x,g[l+c+5]=o.y,g[l+c+6]=o.z,g[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),g[l+c+8]=o.x,g[l+c+9]=o.y,g[l+c+10]=o.z,g[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:_,size:new U(p,m)},a.set(l,s);function y(){_.dispose(),a.delete(l),l.removeEventListener(`dispose`,y)}l.addEventListener(`dispose`,y)}let c=0;for(let e=0;e<d.length;e++)c+=d[e];let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,d),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=d===void 0?0:d.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=d[e]}n.sort(pi);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(fi);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}return{update:c}}function hi(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var gi=class extends Je{constructor(e,t,n,r,i,a,o,c,l,u){if(u=u===void 0?y:u,u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&u===1026&&(n=m),n===void 0&&u===1027&&(n=_),super(null,r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?s:o,this.minFilter=c===void 0?s:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_i=new Je,vi=new gi(1,1);vi.compareFunction=515;var yi=new Qe,bi=new $e,xi=new br,Si=[],Ci=[],wi=new Float32Array(16),Ti=new Float32Array(9),Ei=new Float32Array(4);function Di(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Si[i];if(a===void 0&&(a=new Float32Array(i),Si[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Oi(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ki(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ai(e,t){let n=Ci[t];n===void 0&&(n=new Int32Array(t),Ci[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ji(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oi(n,t))return;e.uniform2fv(this.addr,t),ki(n,t)}}function Ni(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oi(n,t))return;e.uniform3fv(this.addr,t),ki(n,t)}}function Pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oi(n,t))return;e.uniform4fv(this.addr,t),ki(n,t)}}function Fi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oi(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ki(n,t)}else{if(Oi(n,r))return;Ei.set(r),e.uniformMatrix2fv(this.addr,!1,Ei),ki(n,r)}}function Ii(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oi(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ki(n,t)}else{if(Oi(n,r))return;Ti.set(r),e.uniformMatrix3fv(this.addr,!1,Ti),ki(n,r)}}function Li(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oi(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ki(n,t)}else{if(Oi(n,r))return;wi.set(r),e.uniformMatrix4fv(this.addr,!1,wi),ki(n,r)}}function Ri(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oi(n,t))return;e.uniform2iv(this.addr,t),ki(n,t)}}function Bi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oi(n,t))return;e.uniform3iv(this.addr,t),ki(n,t)}}function Vi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oi(n,t))return;e.uniform4iv(this.addr,t),ki(n,t)}}function Hi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oi(n,t))return;e.uniform2uiv(this.addr,t),ki(n,t)}}function Wi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oi(n,t))return;e.uniform3uiv(this.addr,t),ki(n,t)}}function Gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oi(n,t))return;e.uniform4uiv(this.addr,t),ki(n,t)}}function Ki(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?vi:_i;n.setTexture2D(t||a,i)}function qi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bi,i)}function Ji(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||xi,i)}function Yi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yi,i)}function Xi(e){switch(e){case 5126:return ji;case 35664:return Mi;case 35665:return Ni;case 35666:return Pi;case 35674:return Fi;case 35675:return Ii;case 35676:return Li;case 5124:case 35670:return Ri;case 35667:case 35671:return zi;case 35668:case 35672:return Bi;case 35669:case 35673:return Vi;case 5125:return Hi;case 36294:return Ui;case 36295:return Wi;case 36296:return Gi;case 35678:case 36198:case 36298:case 36306:case 35682:return Ki;case 35679:case 36299:case 36307:return qi;case 35680:case 36300:case 36308:case 36293:return Ji;case 36289:case 36303:case 36311:case 36292:return Yi}}function Zi(e,t){e.uniform1fv(this.addr,t)}function Qi(e,t){let n=Di(t,this.size,2);e.uniform2fv(this.addr,n)}function $i(e,t){let n=Di(t,this.size,3);e.uniform3fv(this.addr,n)}function ea(e,t){let n=Di(t,this.size,4);e.uniform4fv(this.addr,n)}function ta(e,t){let n=Di(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function na(e,t){let n=Di(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ra(e,t){let n=Di(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ia(e,t){e.uniform1iv(this.addr,t)}function aa(e,t){e.uniform2iv(this.addr,t)}function oa(e,t){e.uniform3iv(this.addr,t)}function sa(e,t){e.uniform4iv(this.addr,t)}function ca(e,t){e.uniform1uiv(this.addr,t)}function la(e,t){e.uniform2uiv(this.addr,t)}function ua(e,t){e.uniform3uiv(this.addr,t)}function da(e,t){e.uniform4uiv(this.addr,t)}function fa(e,t,n){let r=this.cache,i=t.length,a=Ai(n,i);Oi(r,a)||(e.uniform1iv(this.addr,a),ki(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||_i,a[e])}function pa(e,t,n){let r=this.cache,i=t.length,a=Ai(n,i);Oi(r,a)||(e.uniform1iv(this.addr,a),ki(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bi,a[e])}function ma(e,t,n){let r=this.cache,i=t.length,a=Ai(n,i);Oi(r,a)||(e.uniform1iv(this.addr,a),ki(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||xi,a[e])}function ha(e,t,n){let r=this.cache,i=t.length,a=Ai(n,i);Oi(r,a)||(e.uniform1iv(this.addr,a),ki(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yi,a[e])}function ga(e){switch(e){case 5126:return Zi;case 35664:return Qi;case 35665:return $i;case 35666:return ea;case 35674:return ta;case 35675:return na;case 35676:return ra;case 5124:case 35670:return ia;case 35667:case 35671:return aa;case 35668:case 35672:return oa;case 35669:case 35673:return sa;case 5125:return ca;case 36294:return la;case 36295:return ua;case 36296:return da;case 35678:case 36198:case 36298:case 36306:case 35682:return fa;case 35679:case 36299:case 36307:return pa;case 35680:case 36300:case 36308:case 36293:return ma;case 36289:case 36303:case 36311:case 36292:return ha}}var _a=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xi(t.type)}},va=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ga(t.type)}},ya=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ba=/(\w+)(\])?(\[|\.)?/g;function xa(e,t){e.seq.push(t),e.map[t.id]=t}function Sa(e,t,n){let r=e.name,i=r.length;for(ba.lastIndex=0;;){let a=ba.exec(r),o=ba.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xa(n,l===void 0?new _a(s,e,t):new va(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ya(s),xa(n,e)),n=e}}}var Ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sa(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ta=37297,Ea=0;function Da(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function Oa(e){let t=ze.getPrimaries(ze.workingColorSpace),n=ze.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case N:case F:return[r,`LinearTransferOETF`];case M:case P:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function ka(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Da(e.getShaderSource(t),r)}return i}function Aa(e,t){let n=Oa(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function ja(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Ma(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(Ia).join(`
`)}function Na(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``].filter(Ia).join(`
`)}function Pa(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Fa(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ia(e){return e!==``}function La(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ra(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var za=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(e){return e.replace(za,Ha)}var Va=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function Ha(e,t){let n=Mr[t];if(n===void 0){let e=Va.get(t);if(e!==void 0)n=Mr[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ba(n)}var Ua=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wa(e){return e.replace(Ua,Ga)}function Ga(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ka(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function qa(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Ja(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Ya(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Xa(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Za(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Qa(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=qa(n),l=Ja(n),u=Ya(n),d=Xa(n),f=Za(n),p=n.isWebGL2?``:Ma(n),m=Na(n),h=Pa(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Ia).join(`
`),_.length>0&&(_+=`
`),v=[p,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Ia).join(`
`),v.length>0&&(v+=`
`)):(_=[Ka(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ia).join(`
`),v=[p,Ka(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Mr.tonemapping_pars_fragment,n.toneMapping===0?``:ja(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Mr.colorspace_pars_fragment,Aa(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ia).join(`
`)),o=Ba(o),o=La(o,n),o=Ra(o,n),s=Ba(s),s=La(s,n),s=Ra(s,n),o=Wa(o),s=Wa(s),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=wa(i,i.VERTEX_SHADER,b),C=wa(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g).trim(),r=i.getShaderInfoLog(S).trim(),a=i.getShaderInfoLog(C).trim(),o=!0,s=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=ka(i,S,`vertex`),t=ka(i,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:a,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new Ca(i,g),E=Fa(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,Ta)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ea++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var $a=0,eo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new to(e),t.set(e,n)),n}},to=class{constructor(e){this.id=$a++,this.code=e,this.usedTimes=0}};function no(e,t,n,r,i,a,o){let s=new Vt,c=new eo,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}function g(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Nr[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=_.isInstancedMesh===!0,P=_.isBatchedMesh===!0,F=!!a.map,I=!!a.matcap,L=!!x,R=!!a.aoMap,ee=!!a.lightMap,te=!!a.bumpMap,ne=!!a.normalMap,re=!!a.displacementMap,z=!!a.emissiveMap,ie=!!a.metalnessMap,ae=!!a.roughnessMap,B=a.anisotropy>0,oe=a.clearcoat>0,se=a.iridescence>0,ce=a.sheen>0,le=a.transmission>0,ue=B&&!!a.anisotropyMap,V=oe&&!!a.clearcoatMap,de=oe&&!!a.clearcoatNormalMap,fe=oe&&!!a.clearcoatRoughnessMap,pe=se&&!!a.iridescenceMap,me=se&&!!a.iridescenceThicknessMap,he=ce&&!!a.sheenColorMap,ge=ce&&!!a.sheenRoughnessMap,_e=!!a.specularMap,ve=!!a.specularColorMap,ye=!!a.specularIntensityMap,be=le&&!!a.transmissionMap,xe=le&&!!a.thicknessMap,Se=!!a.gradientMap,Ce=!!a.alphaMap,we=a.alphaTest>0,Te=!!a.alphaHash,Ee=!!a.extensions,De=!!y.attributes.uv1,Oe=!!y.attributes.uv2,H=!!y.attributes.uv3,U=0;return a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(U=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:P,instancing:M,instancingColor:M&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:N,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapCubeUVHeight:S,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:f&&re,emissiveMap:z,normalMapObjectSpace:ne&&a.normalMapType===1,normalMapTangentSpace:ne&&a.normalMapType===0,metalnessMap:ie,roughnessMap:ae,anisotropy:B,anisotropyMap:ue,clearcoat:oe,clearcoatMap:V,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,iridescence:se,iridescenceMap:pe,iridescenceThicknessMap:me,sheen:ce,sheenColorMap:he,sheenRoughnessMap:ge,specularMap:_e,specularColorMap:ve,specularIntensityMap:ye,transmission:le,transmissionMap:be,thicknessMap:xe,gradientMap:Se,opaque:a.transparent===!1&&a.blending===1,alphaMap:Ce,alphaTest:we,alphaHash:Te,combine:a.combine,mapUv:F&&h(a.map.channel),aoMapUv:R&&h(a.aoMap.channel),lightMapUv:ee&&h(a.lightMap.channel),bumpMapUv:te&&h(a.bumpMap.channel),normalMapUv:ne&&h(a.normalMap.channel),displacementMapUv:re&&h(a.displacementMap.channel),emissiveMapUv:z&&h(a.emissiveMap.channel),metalnessMapUv:ie&&h(a.metalnessMap.channel),roughnessMapUv:ae&&h(a.roughnessMap.channel),anisotropyMapUv:ue&&h(a.anisotropyMap.channel),clearcoatMapUv:V&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:de&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:he&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ge&&h(a.sheenRoughnessMap.channel),specularMapUv:_e&&h(a.specularMap.channel),specularColorMapUv:ve&&h(a.specularColorMap.channel),specularIntensityMapUv:ye&&h(a.specularIntensityMap.channel),transmissionMapUv:be&&h(a.transmissionMap.channel),thicknessMapUv:xe&&h(a.thicknessMap.channel),alphaMapUv:Ce&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ne||B),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:De,vertexUv2s:Oe,vertexUv3s:H,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(F||Ce),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:U,useLegacyLights:e._useLegacyLights,decodeVideoTexture:F&&a.map.isVideoTexture===!0&&ze.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:Ee&&a.extensions.derivatives===!0,extensionFragDepth:Ee&&a.extensions.fragDepth===!0,extensionDrawBuffers:Ee&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ee&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ee&&a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Nr[t];n=dr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Qa(e,n,t,a),l.push(r)),r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function ro(){let e=new WeakMap;function t(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function n(t){e.delete(t)}function r(t,n,r){e.get(t)[n]=r}function i(){e=new WeakMap}return{get:t,remove:n,update:r,dispose:i}}function io(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ao(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oo(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||io),r.length>1&&r.sort(t||ao),i.length>1&&i.sort(t||ao)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function so(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new oo,e.set(t,[i])):n>=r.length?(i=new oo,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function co(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function lo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uo=0;function fo(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function po(e,t){let n=new co,r=lo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new G);let a=new G,o=new At,s=new At;function c(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(fo);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Y.LTC_FLOAT_1,i.rectAreaLTC2=Y.LTC_FLOAT_2):(i.rectAreaLTC1=Y.LTC_HALF_1,i.rectAreaLTC2=Y.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Y.LTC_FLOAT_1,i.rectAreaLTC2=Y.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=Y.LTC_HALF_1,i.rectAreaLTC2=Y.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=uo++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:c,setupView:l,state:i}}function mo(e,t){let n=new po(e,t),r=[],i=[];function a(){r.length=0,i.length=0}function o(e){r.push(e)}function s(e){i.push(e)}function c(e){n.setup(r,e)}function l(e){n.setupView(r,e)}return{init:a,state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ho(e,t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new mo(e,t),n.set(r,[o])):i>=a.length?(o=new mo(e,t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var go=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=A,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yo=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bo(e,t,n){let r=new Or,i=new U,a=new U,o=new Ye,c=new go({depthPacking:j}),l=new _o,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:vo,fragmentShader:yo}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Bn;h.setAttribute(`position`,new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new J(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:s,magFilter:s};f.map!==null&&f.map.dispose(),f.map=new Ze(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(o),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ze(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xo(e,t,n){let r=n.isWebGL2;function i(){let t=!1,n=new Ye,r=null,i=new Ye(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function a(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?ae(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}}function o(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let s=new i,c=new a,l=new o,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new K(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,I=e.getParameter(e.VERSION);I.indexOf(`WebGL`)===-1?I.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=F>=1);let L=null,R={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Ye().fromArray(ee),re=new Ye().fromArray(te);function z(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let ie={};ie[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(ie[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ae(e.DEPTH_TEST),c.setFunc(3),fe(!1),pe(1),ae(e.CULL_FACE),V(0);function ae(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function B(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function oe(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n)),!0)}function se(r,i){let a=h,o=!1;if(r){if(a=m.get(i),a===void 0&&(a=[],m.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))}function ce(t){return g!==t&&(e.useProgram(t),g=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)le[103]=e.MIN,le[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(le[103]=e.MIN_EXT,le[104]=e.MAX_EXT)}let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function V(t,n,r,i,a,o,s,c,l,u){if(t===0){_===!0&&(B(e.BLEND),_=!1);return}if(_===!1&&(ae(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}return}a=a||n,o=o||r,s=s||i,(n!==y||a!==S)&&(e.blendEquationSeparate(le[n],le[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function de(t,n){t.side===2?B(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?V(0):V(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),c.setFunc(t.depthFunc),c.setTest(t.depthTest),c.setMask(t.depthWrite),s.setMask(t.colorWrite);let i=t.stencilWrite;l.setTest(i),i&&(l.setMask(t.stencilWriteMask),l.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),l.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function pe(t){t===0?B(e.CULL_FACE):(ae(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function me(t){t!==A&&(P&&e.lineWidth(t),A=t)}function he(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(e.polygonOffset(n,r),j=n,M=r)):B(e.POLYGON_OFFSET_FILL)}function ge(t){t?ae(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+N-1),L!==t&&(e.activeTexture(t),L=t)}function ve(t,n,r){r===void 0&&(r=L===null?e.TEXTURE0+N-1:L);let i=R[r];i===void 0&&(i={type:void 0,texture:void 0},R[r]=i),(i.type!==t||i.texture!==n)&&(L!==r&&(e.activeTexture(r),L=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function ye(){let t=R[L];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function H(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function U(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function W(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function ke(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ae(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},L=null,R={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new K(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:ae,disable:B,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:V,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:H,updateUBOMapping:ke,uniformBlockBinding:Ae,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:U,viewport:W,reset:je}}function So(e,t,n,r,p,h,g){let v=p.isWebGL2,y=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,b=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap,S,C=new WeakMap,w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):je(`canvas`)}function E(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?Te:Math.floor,a=r(i*e.width),o=r(i*e.height);S===void 0&&(S=T(a,o));let s=n?T(a,o):S;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function D(e){return Ce(e.width)&&Ce(e.height)}function O(e){return v?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}function k(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function A(t){e.generateMipmap(t)}function j(n,r,i,a,o=!1){if(v===!1)return r;if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RGBA){let t=o?I:ze.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function M(e,t,n){return k(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(t){return t===1003||t===1004||t===1005?e.NEAREST:e.LINEAR}function P(e){let t=e.target;t.removeEventListener(`dispose`,P),L(t),t.isVideoTexture&&x.delete(t)}function F(e){let t=e.target;t.removeEventListener(`dispose`,F),ee(t)}function L(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=C.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&R(e),Object.keys(i).length===0&&C.delete(n)}r.remove(e)}function R(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=C.get(i);delete a[n.__cacheKey],g.memory.textures--}function ee(t){let n=t.texture,i=r.get(t),a=r.get(n);if(a.__webglTexture!==void 0&&(e.deleteTexture(a.__webglTexture),g.memory.textures--),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(i.__webglFramebuffer[t]))for(let n=0;n<i.__webglFramebuffer[t].length;n++)e.deleteFramebuffer(i.__webglFramebuffer[t][n]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer[t])}else{if(Array.isArray(i.__webglFramebuffer))for(let t=0;t<i.__webglFramebuffer.length;t++)e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);if(i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer),i.__webglMultisampledFramebuffer&&e.deleteFramebuffer(i.__webglMultisampledFramebuffer),i.__webglColorRenderbuffer)for(let t=0;t<i.__webglColorRenderbuffer.length;t++)i.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);i.__webglDepthRenderbuffer&&e.deleteRenderbuffer(i.__webglDepthRenderbuffer)}if(t.isWebGLMultipleRenderTargets)for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture&&(e.deleteTexture(i.__webglTexture),g.memory.textures--),r.remove(n[t])}r.remove(n),r.remove(t)}let te=0;function ne(){te=0}function z(){let e=te;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),te+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&Ee(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){fe(a,t,i);return}n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){fe(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){pe(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},le={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function V(n,i,a){if(a?(e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[i.minFilter])):(e.texParameteri(n,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(n,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(i.wrapS!==1001||i.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N(i.magFilter)),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N(i.minFilter)),i.minFilter!==1003&&i.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){let a=t.get(`EXT_texture_filter_anisotropic`);if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1||v===!1&&i.type===1016&&t.has(`OES_texture_half_float_linear`)===!1)return;(i.anisotropy>1||r.get(i).__currentAnisotropy)&&(e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy)}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P));let i=n.source,a=C.get(i);a===void 0&&(a={},C.set(i,a));let o=ie(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},g.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){n.activeTexture(e.TEXTURE0+a);let t=ze.getPrimaries(ze.workingColorSpace),r=i.colorSpace===``?null:ze.getPrimaries(i.colorSpace),u=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=O(i)&&D(i.image)===!1,f=E(i.image,d,!1,p.maxTextureSize);f=De(i,f);let g=D(f)||v,y=h.convert(i.format,i.colorSpace),b=h.convert(i.type),x=j(i.internalFormat,y,b,i.colorSpace,i.isVideoTexture);V(o,i,g);let S,C=i.mipmaps,w=v&&i.isVideoTexture!==!0&&x!==36196,T=l.__version===void 0||s===!0,N=M(i,f,g);if(i.isDepthTexture)x=e.DEPTH_COMPONENT,v?x=i.type===1015?e.DEPTH_COMPONENT32F:i.type===1014?e.DEPTH_COMPONENT24:i.type===1020?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:i.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),i.format===1026&&x===e.DEPTH_COMPONENT&&i.type!==1012&&i.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),i.type=m,b=h.convert(i.type)),i.format===1027&&x===e.DEPTH_COMPONENT&&(x=e.DEPTH_STENCIL,i.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),i.type=_,b=h.convert(i.type))),T&&(w?n.texStorage2D(e.TEXTURE_2D,1,x,f.width,f.height):n.texImage2D(e.TEXTURE_2D,0,x,f.width,f.height,0,y,b,null));else if(i.isDataTexture){if(C.length>0&&g){w&&T&&n.texStorage2D(e.TEXTURE_2D,N,x,C[0].width,C[0].height);for(let t=0,r=C.length;t<r;t++)S=C[t],w?n.texSubImage2D(e.TEXTURE_2D,t,0,0,S.width,S.height,y,b,S.data):n.texImage2D(e.TEXTURE_2D,t,x,S.width,S.height,0,y,b,S.data);i.generateMipmaps=!1}else w?(T&&n.texStorage2D(e.TEXTURE_2D,N,x,f.width,f.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,y,b,f.data)):n.texImage2D(e.TEXTURE_2D,0,x,f.width,f.height,0,y,b,f.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){w&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,N,x,C[0].width,C[0].height,f.depth);for(let t=0,r=C.length;t<r;t++)S=C[t],i.format===1023?w?n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,S.width,S.height,f.depth,y,b,S.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,x,S.width,S.height,f.depth,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,S.width,S.height,f.depth,y,S.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,x,S.width,S.height,f.depth,0,S.data,0,0)}else{w&&T&&n.texStorage2D(e.TEXTURE_2D,N,x,C[0].width,C[0].height);for(let t=0,r=C.length;t<r;t++)S=C[t],i.format===1023?w?n.texSubImage2D(e.TEXTURE_2D,t,0,0,S.width,S.height,y,b,S.data):n.texImage2D(e.TEXTURE_2D,t,x,S.width,S.height,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,S.width,S.height,y,S.data):n.compressedTexImage2D(e.TEXTURE_2D,t,x,S.width,S.height,0,S.data)}}else if(i.isDataArrayTexture)w?(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,N,x,f.width,f.height,f.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,f.width,f.height,f.depth,y,b,f.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,x,f.width,f.height,f.depth,0,y,b,f.data);else if(i.isData3DTexture)w?(T&&n.texStorage3D(e.TEXTURE_3D,N,x,f.width,f.height,f.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,f.width,f.height,f.depth,y,b,f.data)):n.texImage3D(e.TEXTURE_3D,0,x,f.width,f.height,f.depth,0,y,b,f.data);else if(i.isFramebufferTexture){if(T){if(w)n.texStorage2D(e.TEXTURE_2D,N,x,f.width,f.height);else{let t=f.width,r=f.height;for(let i=0;i<N;i++)n.texImage2D(e.TEXTURE_2D,i,x,t,r,0,y,b,null),t>>=1,r>>=1}}}else if(C.length>0&&g){w&&T&&n.texStorage2D(e.TEXTURE_2D,N,x,C[0].width,C[0].height);for(let t=0,r=C.length;t<r;t++)S=C[t],w?n.texSubImage2D(e.TEXTURE_2D,t,0,0,y,b,S):n.texImage2D(e.TEXTURE_2D,t,x,y,b,S);i.generateMipmaps=!1}else w?(T&&n.texStorage2D(e.TEXTURE_2D,N,x,f.width,f.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,y,b,f)):n.texImage2D(e.TEXTURE_2D,0,x,y,b,f);k(i,g)&&A(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=ze.getPrimaries(ze.workingColorSpace),r=i.colorSpace===``?null:ze.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=E(i.image[e],!1,!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=De(i,f[e]);let m=f[0],g=D(m)||v,_=h.convert(i.format,i.colorSpace),y=h.convert(i.type),b=j(i.internalFormat,_,y,i.colorSpace),x=v&&i.isVideoTexture!==!0,S=c.__version===void 0||o===!0,C=M(i,m,g);V(e.TEXTURE_CUBE_MAP,i,g);let w;if(u){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,b,m.width,m.height);for(let t=0;t<6;t++){w=f[t].mipmaps;for(let r=0;r<w.length;r++){let a=w[r];i.format===1023?x?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,y,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,a.width,a.height,0,_,y,a.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,a.width,a.height,0,a.data)}}}else{w=i.mipmaps,x&&S&&(w.length>0&&C++,n.texStorage2D(e.TEXTURE_CUBE_MAP,C,b,f[0].width,f[0].height));for(let t=0;t<6;t++)if(d){x?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,_,y,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,f[t].width,f[t].height,0,_,y,f[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;x?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,y,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,i.width,i.height,0,_,y,i.data)}}else{x?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,y,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,_,y,f[t]);for(let r=0;r<w.length;r++){let i=w[r];x?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,y,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,_,y,i.image[t])}}}k(i,g)&&A(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=h.convert(a.format,a.colorSpace),u=h.convert(a.type),d=j(a.internalFormat,l,u,a.colorSpace);if(!r.get(i).__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?y.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,r.get(a).__webglTexture,0,Se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,r.get(a).__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer&&!n.stencilBuffer){let i=v===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(r||we(n)){let t=n.depthTexture;t&&t.isDepthTexture&&(t.type===1015?i=e.DEPTH_COMPONENT32F:t.type===1014&&(i=e.DEPTH_COMPONENT24));let r=Se(n);we(n)?y.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,r,i,n.width,n.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,n.width,n.height)}else e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(n.depthBuffer&&n.stencilBuffer){let i=Se(n);r&&we(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):we(n)?y.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=n.isWebGLMultipleRenderTargets===!0?n.texture:[n.texture];for(let i=0;i<t.length;i++){let a=t[i],o=h.convert(a.format,a.colorSpace),s=h.convert(a.type),c=j(a.internalFormat,o,s,a.colorSpace),l=Se(n);r&&we(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):we(n)?y.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);(!r.get(i.depthTexture).__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),ae(i.depthTexture,0);let a=r.get(i.depthTexture).__webglTexture,o=Se(i);if(i.depthTexture.format===1026)we(i)?y.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0);else if(i.depthTexture.format===1027)we(i)?y.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0);else throw Error(`Unknown depthTexture format`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);ge(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)}function ye(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,F),t.isWebGLMultipleRenderTargets!==!0&&(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,g.memory.textures++);let s=t.isWebGLCubeRenderTarget===!0,c=t.isWebGLMultipleRenderTargets===!0,l=D(t)||v;if(s){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(v&&i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(v&&i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(c){if(p.drawBuffers){let n=t.texture;for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture(),g.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(v&&t.samples>0&&we(t)===!1){let r=c?i:[i];a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let i=r[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let o=h.convert(i.format,i.colorSpace),s=h.convert(i.type),c=j(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),V(e.TEXTURE_CUBE_MAP,i,l);for(let n=0;n<6;n++)if(v&&i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);k(i,l)&&A(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(c){let i=t.texture;for(let o=0,s=i.length;o<s;o++){let s=i[o],c=r.get(s);n.bindTexture(e.TEXTURE_2D,c.__webglTexture),V(e.TEXTURE_2D,s,l),me(a.__webglFramebuffer,t,s,e.COLOR_ATTACHMENT0+o,e.TEXTURE_2D,0),k(s,l)&&A(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(v?r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),n.bindTexture(r,o.__webglTexture),V(r,i,l),v&&i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);k(i,l)&&A(r),n.unbindTexture()}t.depthBuffer&&_e(t)}function be(t){let i=D(t)||v,a=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let o=0,s=a.length;o<s;o++){let s=a[o];if(k(s,i)){let i=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,a=r.get(s).__webglTexture;n.bindTexture(i,a),A(i),n.unbindTexture()}}}function xe(t){if(v&&t.samples>0&&we(t)===!1){let i=t.isWebGLMultipleRenderTargets?t.texture:[t.texture],a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=[],l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=t.isWebGLMultipleRenderTargets===!0;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){c.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&c.push(l);let f=u.__ignoreDepthValues!==void 0&&u.__ignoreDepthValues;if(f===!1&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]),f===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[l]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])),d){let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),b&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,c)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}}function Se(e){return Math.min(p.maxSamples,e.samples)}function we(e){let n=r.get(e);return v&&e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e){let t=g.render.frame;x.get(e)!==t&&(x.set(e,t),e.update())}function De(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||r!==`srgb-linear`&&r!==``&&(ze.getTransfer(r)===`srgb`?v===!1?t.has(`EXT_sRGB`)===!0&&i===1023?(e.format=re,e.minFilter=u,e.generateMipmaps=!1):n=Ue.sRGBToLinear(n):(i!==1023||a!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,r)),n}this.allocateTextureUnit=z,this.resetTextureUnits=ne,this.setTexture2D=ae,this.setTexture2DArray=B,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=ve,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=we}function Co(e,t,n){let r=n.isWebGL2;function i(n,i=``){let a,o=ze.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`),a===null?null:a.HALF_FLOAT_OES);if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return a=t.get(`EXT_sRGB`),a===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return a=t.get(`WEBGL_compressed_texture_etc1`),a===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`),a===null?null:a.UNSIGNED_INT_24_8_WEBGL):e[n]===void 0?null:e[n]}return{convert:i}}var wo=class extends gr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},To=class extends tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Eo={type:`move`},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new To,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new To,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new To,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new To;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oo=class extends ie{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,h=null,g=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new U,E=null,D=new gr;D.layers.enable(1),D.viewport=new Ye;let O=new gr;O.layers.enable(2),O.viewport=new Ye;let k=[D,O],A=new wo;A.layers.enable(1),A.layers.enable(2);let j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Do,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Do,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Do,C[e]=t),t.getHandSpace()};function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}j=null,M=null,e.setRenderTarget(x),f=null,d=null,u=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,F),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ze(f.framebufferWidth,f.framebufferHeight,{format:v,type:p,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let n=null,a=null,o=null;g.depth&&(o=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=g.stencil?b:y,a=g.stencil?_:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ze(d.textureWidth,d.textureHeight,{format:v,type:p,depthTexture:new gi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let c=e.properties.get(S);c.__ignoreDepthValues=d.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let I=new G,L=new G;function R(e,t,n){I.setFromMatrixPosition(t.matrixWorld),L.setFromMatrixPosition(n.matrixWorld);let r=I.distanceTo(L),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;A.near=O.near=D.near=e.near,A.far=O.far=D.far=e.far,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far);let t=e.parent,n=A.cameras;ee(A,t);for(let e=0;e<n.length;e++)ee(n[e],t);n.length===2?R(A,D,O):A.projectionMatrix.copy(D.projectionMatrix),te(e,A,t)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=se*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)};let ne=null;function re(t,r){if(l=r.getViewerPose(c||a),h=r,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==A.cameras.length&&(A.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(S))}let o=k[r];o===void 0&&(o=new gr,o.layers.enable(r),o.viewport=new Ye,k[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),n===!0&&A.cameras.push(o)}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}ne&&ne(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),h=null}let z=new kr;z.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}};function ko(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ur(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ao(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16;o!==0&&16-o<a.boundary&&(n+=16-o),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var jo=class{constructor(e={}){let{canvas:t=Me(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;d=n===null?a:n.getContextAttributes().alpha;let m=new Uint32Array(4),h=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=M,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let x=this,S=!1,C=0,w=0,T=null,E=-1,D=null,O=new Ye,k=new Ye,A=null,j=new K(0),P=0,F=t.width,I=t.height,L=1,R=null,ee=null,te=new Ye(0,0,F,I),ne=new Ye(0,0,F,I),re=!1,z=new Or,ie=!1,ae=!1,B=null,oe=new At,se=new U,ce=new G,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ue(){return T===null?L:1}let V=n;function de(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r160`),t.addEventListener(`webglcontextlost`,Re,!1),t.addEventListener(`webglcontextrestored`,ze,!1),t.addEventListener(`webglcontextcreationerror`,Be,!1),V===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(x.isWebGL1Renderer===!0&&t.shift(),V=de(t,e),V===null)throw de(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&V instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let fe,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Ee,De,Oe,H,W,ke,Ae,je,Ne,Pe,Fe;function Ie(){fe=new ci(V),pe=new Rr(V,fe,e),fe.init(pe),Ne=new Co(V,fe,pe),me=new xo(V,fe,pe),he=new di(V),ge=new ro,_e=new So(V,fe,me,ge,pe,Ne,he),ve=new Br(x),ye=new si(x),be=new Ar(V,pe),Pe=new Ir(V,fe,be,pe),xe=new li(V,be,he,Pe),Se=new hi(V,xe,be,he),ke=new mi(V,pe,_e),Oe=new zr(ge),Ce=new no(x,ve,ye,fe,pe,Pe,Oe),we=new ko(x,ge),Ee=new so,De=new ho(fe,pe),W=new Fr(x,ve,ye,me,Se,d,s),H=new bo(x,Se,pe),Fe=new Ao(V,he,pe,me),Ae=new Lr(V,fe,he,pe),je=new ui(V,fe,he,pe),he.programs=Ce.programs,x.capabilities=pe,x.extensions=fe,x.properties=ge,x.renderLists=Ee,x.shadowMap=H,x.state=me,x.info=he}Ie();let Le=new Oo(x,V);this.xr=Le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){if(Le.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}F=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(F*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(te)},this.setViewport=function(e,t,n,r){e.isVector4?te.set(e.x,e.y,e.z,e.w):te.set(e,t,n,r),me.viewport(O.copy(te).multiplyScalar(L).floor())},this.getScissor=function(e){return e.copy(ne)},this.setScissor=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),me.scissor(k.copy(ne).multiplyScalar(L).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(e){me.setScissorTest(re=e)},this.setOpaqueSort=function(e){R=e},this.setTransparentSort=function(e){ee=e},this.getClearColor=function(e){return e.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=T.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=W.getClearColor(),r=W.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(m[0]=i,m[1]=a,m[2]=o,m[3]=r,V.clearBufferuiv(V.COLOR,0,m)):(h[0]=i,h[1]=a,h[2]=o,h[3]=r,V.clearBufferiv(V.COLOR,0,h))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Re,!1),t.removeEventListener(`webglcontextrestored`,ze,!1),t.removeEventListener(`webglcontextcreationerror`,Be,!1),Ee.dispose(),De.dispose(),ge.dispose(),ve.dispose(),ye.dispose(),Se.dispose(),Pe.dispose(),Fe.dispose(),Ce.dispose(),Le.dispose(),Le.removeEventListener(`sessionstart`,qe),Le.removeEventListener(`sessionend`,Je),B&&(B.dispose(),B=null),Xe.stop()};function Re(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function ze(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=he.autoReset,t=H.enabled,n=H.autoUpdate,r=H.needsUpdate,i=H.type;Ie(),he.autoReset=e,H.enabled=t,H.autoUpdate=n,H.needsUpdate=r,H.type=i}function Be(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ve(e){let t=e.target;t.removeEventListener(`dispose`,Ve),He(t)}function He(e){Ue(e),ge.remove(e)}function Ue(e){let t=ge.get(e).programs;t!==void 0&&(t.forEach(function(e){Ce.releaseProgram(e)}),e.isShaderMaterial&&Ce.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=le);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ot(e,t,n,r,i);me.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=xe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Pe.setup(i,r,s,n,c);let h,g=Ae;if(c!==null&&(h=be.get(c),g=je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(me.setLineWidth(r.wireframeLinewidth*ue()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),me.setLineWidth(e*ue()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function We(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rt(e,t,n),e.side=0,e.needsUpdate=!0,rt(e,t,n),e.side=2):rt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=De.get(n),v.init(),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights(x._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];We(a,n,e),r.add(a)}else We(t,n,e),r.add(t)}}),b.pop(),v=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){ge.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ge=null;function Ke(e){Ge&&Ge(e)}function qe(){Xe.stop()}function Je(){Xe.start()}let Xe=new kr;Xe.setAnimationLoop(Ke),typeof self<`u`&&Xe.setContext(self),this.setAnimationLoop=function(e){Ge=e,Le.setAnimationLoop(e),e===null?Xe.stop():Xe.start()},Le.addEventListener(`sessionstart`,qe),Le.addEventListener(`sessionend`,Je),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(t),t=Le.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,T),v=De.get(e,b.length),v.init(),b.push(v),oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),z.setFromProjectionMatrix(oe),ae=this.localClippingEnabled,ie=Oe.init(this.clippingPlanes,ae),_=Ee.get(e,y.length),_.init(),y.push(_),Qe(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(R,ee),this.info.render.frame++,ie===!0&&Oe.beginShadows();let n=v.state.shadowsArray;if(H.render(n,e,t),ie===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),W.render(_,e),v.setupLights(x._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];$e(_,e,r,r.viewport)}}else $e(_,e,t);T!==null&&(_e.updateMultisampleRenderTarget(T),_e.updateRenderTargetMipmap(T)),e.isScene===!0&&e.onAfterRender(x,e,t),Pe.resetDefaultState(),E=-1,D=null,b.pop(),v=b.length>0?b[b.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null};function Qe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||z.intersectsSprite(e)){r&&ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(oe);let t=Se.update(e),i=e.material;i.visible&&_.push(e,t,i,n,ce.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||z.intersectsObject(e))){let t=Se.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ce.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ce.copy(e.boundingSphere.center)),ce.applyMatrix4(e.matrixWorld).applyMatrix4(oe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,ce.z,o)}}else i.visible&&_.push(e,t,i,n,ce.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Qe(i[e],t,n,r)}function $e(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),ie===!0&&Oe.setGlobalState(x.clippingPlanes,n),a.length>0&&et(i,a,t,n),r&&me.viewport(O.copy(r)),i.length>0&&tt(i,t,n),a.length>0&&tt(a,t,n),o.length>0&&tt(o,t,n),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=pe.isWebGL2;B===null&&(B=new Ze(1,1,{generateMipmaps:!0,type:fe.has(`EXT_color_buffer_half_float`)?g:p,minFilter:f,samples:i?4:0})),x.getDrawingBufferSize(se),i?B.setSize(se.x,se.y):B.setSize(Te(se.x),Te(se.y));let a=x.getRenderTarget();x.setRenderTarget(B),x.getClearColor(j),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let o=x.toneMapping;x.toneMapping=0,tt(e,n,r),_e.updateMultisampleRenderTarget(B),_e.updateRenderTargetMipmap(B);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,nt(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(_e.updateMultisampleRenderTarget(B),_e.updateRenderTargetMipmap(B)),x.setRenderTarget(a),x.setClearColor(j,P),x.toneMapping=o}function tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&nt(o,t,n,s,c,l)}}function nt(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function rt(e,t,n){t.isScene!==!0&&(t=le);let r=ge.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=Ce.getParameters(e,i.state,a,t,n),c=Ce.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ye:ve).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,Ve),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return at(e,s),u}else s.uniforms=Ce.getUniforms(e),e.onBuild(n,s,x),e.onBeforeCompile(s,x),u=Ce.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Oe.uniform),at(e,s),r.needsLights=ct(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function it(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ca.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function at(e,t){let n=ge.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ot(e,t,n,r,i){t.isScene!==!0&&(t=le),_e.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:N,c=(r.isMeshStandardMaterial?ye:ve).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=ge.get(r),y=v.state.lights;if(ie===!0&&(ae===!0||e!==D)){let t=e===D&&r.id===E;Oe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Oe.numPlanes||_.numIntersection!==Oe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?pe.isWebGL2===!0&&_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=rt(r,t,i));let C=!1,w=!1,O=!1,k=S.getUniforms(),A=_.uniforms;if(me.useProgram(S.program)&&(C=!0,w=!0,O=!0),r.id!==E&&(E=r.id,w=!0),C||D!==e){k.setValue(V,`projectionMatrix`,e.projectionMatrix),k.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(V,ce.setFromMatrixPosition(e.matrixWorld)),pe.logarithmicDepthBuffer&&k.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),D!==e&&(D=e,w=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(V,i,`bindMatrix`),k.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(pe.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(V,`boneTexture`,e.boneTexture,_e)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(k.setOptional(V,i,`batchingTexture`),k.setValue(V,`batchingTexture`,i._matricesTexture,_e));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0&&pe.isWebGL2===!0)&&ke.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(V,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),w&&(k.setValue(V,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&st(A,O),a&&r.fog===!0&&we.refreshFogUniforms(A,a),we.refreshMaterialUniforms(A,r,L,I,B),Ca.upload(V,it(_),A,_e)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ca.upload(V,it(_),A,_e),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(V,`center`,i.center),k.setValue(V,`modelViewMatrix`,i.modelViewMatrix),k.setValue(V,`normalMatrix`,i.normalMatrix),k.setValue(V,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(pe.isWebGL2){let n=e[t];Fe.update(n,S),Fe.bind(n,S)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return S}function st(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ct(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){ge.get(e.texture).__webglTexture=t,ge.get(e.depthTexture).__webglTexture=n;let r=ge.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||fe.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=ge.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){T=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=ge.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?_e.setupRenderTarget(e):s.__hasExternalTextures&&_e.rebindTextures(e,ge.get(e.texture).__webglTexture,ge.get(e.depthTexture).__webglTexture):(me.bindFramebuffer(V.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=ge.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=pe.isWebGL2&&e.samples>0&&_e.useMultisampledRTT(e)===!1?ge.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),A=e.scissorTest}else O.copy(te).multiplyScalar(L).floor(),k.copy(ne).multiplyScalar(L).floor(),A=re;if(me.bindFramebuffer(V.FRAMEBUFFER,i)&&pe.drawBuffers&&r&&me.drawBuffers(e,i),me.viewport(O),me.scissor(k),me.setScissorTest(A),a){let r=ge.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=ge.get(e.texture),i=t||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}E=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=ge.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){me.bindFramebuffer(V.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&Ne.convert(s)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(fe.has(`EXT_color_buffer_half_float`)||pe.isWebGL2&&fe.has(`EXT_color_buffer_float`));if(c!==1009&&Ne.convert(c)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(pe.isWebGL2||fe.has(`OES_texture_float`)||fe.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Ne.convert(s),Ne.convert(c),a)}finally{let e=T===null?null:ge.get(T).__webglFramebuffer;me.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);_e.setTexture2D(t,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,e.x,e.y,i,a),me.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=Ne.convert(n.format),s=Ne.convert(n.type);_e.setTexture2D(n,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,n.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(x.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=Ne.convert(r.format),l=Ne.convert(r.type),u;if(r.isData3DTexture)_e.setTexture3D(r,0),u=V.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)_e.setTexture2DArray(r,0),u=V.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,r.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,r.unpackAlignment);let d=V.getParameter(V.UNPACK_ROW_LENGTH),f=V.getParameter(V.UNPACK_IMAGE_HEIGHT),p=V.getParameter(V.UNPACK_SKIP_PIXELS),m=V.getParameter(V.UNPACK_SKIP_ROWS),h=V.getParameter(V.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,g.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,g.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,e.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,e.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?V.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),V.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):V.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),V.pixelStorei(V.UNPACK_ROW_LENGTH,d),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,f),V.pixelStorei(V.UNPACK_SKIP_PIXELS,p),V.pixelStorei(V.UNPACK_SKIP_ROWS,m),V.pixelStorei(V.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&V.generateMipmap(u),me.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?_e.setTextureCube(e,0):e.isData3DTexture?_e.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_e.setTexture2DArray(e,0):_e.setTexture2D(e,0),me.unbindTexture()},this.resetState=function(){C=0,w=0,T=null,me.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return z}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=ze.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?k:O}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?M:N}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},Mo=class extends jo{};Mo.prototype.isWebGL1Renderer=!0;var No=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Po=class extends tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=te,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ce()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ce()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ce()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Io=new G,Lo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix4(e),this.setXYZ(t,Io.x,Io.y,Io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyNormalMatrix(e),this.setXYZ(t,Io.x,Io.y,Io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.transformDirection(e),this.setXYZ(t,Io.x,Io.y,Io.z);return this}setX(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Oe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=De(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=De(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=De(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=De(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),r=Oe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Oe(t,this.array),n=Oe(n,this.array),r=Oe(r,this.array),i=Oe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ro=new G,zo=new Ye,Bo=new Ye,Vo=new G,Ho=new At,Uo=new G,Wo=new xt,Go=new At,Ko=new kt,qo=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=r,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rt),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xt),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Uo),this.boundingSphere.expandByPoint(Uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(r),e.ray.intersectsSphere(Wo)!==!1&&(Go.copy(r).invert(),Ko.copy(e.ray).applyMatrix4(Go),(this.boundingBox===null||Ko.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;zo.fromBufferAttribute(r.attributes.skinIndex,e),Bo.fromBufferAttribute(r.attributes.skinWeight,e),Ro.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=Bo.getComponent(e);if(r!==0){let i=zo.getComponent(e);Ho.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Vo.copy(Ro).applyMatrix4(Ho),r)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn(`THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151.`),this.applyBoneTransform(e,t)}},Jo=class extends tn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Yo=class extends Je{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xo=new At,Zo=new At,Qo=class e{constructor(e=[],t=[]){this.uuid=ce(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new At;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Zo;Xo.multiplyMatrices(i,t[r]),Xo.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yo(t,e,e,v,h);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new Jo),this.bones.push(i),this.boneInverses.push(new At().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},$o=class extends An{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new At,ts=new At,ns=[],rs=new rt,is=new At,as=new J,os=new xt,ss=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,is)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),rs.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(rs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),os.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,es),ts.multiplyMatrices(n,es),as.matrixWorld=ts,as.raycast(e,ns);for(let e=0,n=ns.length;e<n;e++){let n=ns[e];n.instanceId=i,n.object=this,t.push(n)}ns.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},cs=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ls=new G,us=new G,ds=new At,fs=new kt,ps=new xt,ms=class extends tn{constructor(e=new Bn,t=new cs){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ls.fromBufferAttribute(t,e-1),us.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ls.distanceTo(us);e.setAttribute(`lineDistance`,new q(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere),ps.applyMatrix4(r),ps.radius+=i,e.ray.intersectsSphere(ps)===!1)return;ds.copy(r).invert(),fs.copy(e.ray).applyMatrix4(ds);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new G,l=new G,u=new G,d=new G,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),fs.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),fs.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},hs=new G,gs=new G,_s=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hs.fromBufferAttribute(t,e),gs.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hs.distanceTo(gs);e.setAttribute(`lineDistance`,new q(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vs=class extends ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ys=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs=new At,xs=new kt,Ss=new xt,Cs=new G,ws=class extends tn{constructor(e=new Bn,t=new ys){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),Ss.radius+=i,e.ray.intersectsSphere(Ss)===!1)return;bs.copy(r).invert(),xs.copy(e.ray).applyMatrix4(bs);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cs.fromBufferAttribute(l,n),Ts(Cs,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cs.fromBufferAttribute(l,a),Ts(Cs,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ts(e,t,n,r,i,a,o){let s=xs.distanceSqToPoint(e);if(s<n){let n=new G;xs.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,object:o})}}var Es=class extends Je{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ds=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new G,r=[],i=[],a=[],o=new G,s=new At;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(le(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(le(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Os=class extends Ds{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let n=t||new U,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ks=class extends Os{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function As(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var js=new G,Ms=new As,Ns=new As,Ps=new As,Fs=class extends Ds{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(js.subVectors(r[0],r[1]).add(r[0]),c=js);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(js.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=js),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ms.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ns.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ps.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ms.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ns.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ps.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ms.calc(s),Ns.calc(s),Ps.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Is(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ls(e,t){let n=1-e;return n*n*t}function Rs(e,t){return 2*(1-e)*e*t}function zs(e,t){return e*e*t}function Bs(e,t,n,r){return Ls(e,t)+Rs(e,n)+zs(e,r)}function Vs(e,t){let n=1-e;return n*n*n*t}function Hs(e,t){let n=1-e;return 3*n*n*e*t}function Us(e,t){return 3*(1-e)*e*e*t}function Ws(e,t){return e*e*e*t}function Gs(e,t,n,r,i){return Vs(e,t)+Hs(e,n)+Us(e,r)+Ws(e,i)}var Ks=class extends Ds{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Gs(e,r.x,i.x,a.x,o.x),Gs(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qs=class extends Ds{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Gs(e,r.x,i.x,a.x,o.x),Gs(e,r.y,i.y,a.y,o.y),Gs(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Js=class extends Ds{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends Ds{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Ds{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Bs(e,r.x,i.x,a.x),Bs(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends Ds{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Bs(e,r.x,i.x,a.x),Bs(e,r.y,i.y,a.y),Bs(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Ds{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Is(o,s.x,c.x,l.x,u.x),Is(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},$s=Object.freeze({__proto__:null,ArcCurve:ks,CatmullRomCurve3:Fs,CubicBezierCurve:Ks,CubicBezierCurve3:qs,EllipseCurve:Os,LineCurve:Js,LineCurve3:Ys,QuadraticBezierCurve:Xs,QuadraticBezierCurve3:Zs,SplineCurve:Qs}),ec=class extends Ds{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new $s[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new $s[n.type]().fromJSON(n))}return this}},tc=class extends ec{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Js(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Xs(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ks(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Qs([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Os(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nc=class e extends Bn{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=le(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new U,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rc=class e extends nc{constructor(e=1,t=1,n=4,r=8){let i=new tc;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},ic=class e extends Bn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ac=class e extends Bn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oc=class e extends ac{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sc=class extends tc{constructor(e){super(e),this.uuid=ce(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new tc().fromJSON(n))}return this}},cc={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lc(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=gc(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return dc(a,o,n,s,c,p,0),o}};function lc(e,t,n,r,i){let a,o;if(i===zc(e,t,n,r)>0)for(a=t;a<n;a+=r)o=Ic(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=Ic(a,e[a],e[a+1],o);return o&&Oc(o,o.next)&&(Lc(o),o=o.next),o}function uc(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Oc(n,n.next)||Dc(n.prev,n,n.next)===0)){if(Lc(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function dc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&xc(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;){if(c=e.prev,l=e.next,a?pc(e,r,i,a):fc(e)){t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),Lc(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=mc(uc(e),t,n),dc(e,t,n,r,i,a,2)):o===2&&hc(e,t,n,r,i,a):dc(uc(e),t,n,r,i,a,1);break}}}function fc(e){let t=e.prev,n=e,r=e.next;if(Dc(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Tc(i,s,a,c,o,l,m.x,m.y)&&Dc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pc(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Dc(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=Cc(p,m,t,n,r),v=Cc(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Tc(s,u,c,d,l,f,y.x,y.y)&&Dc(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Tc(s,u,c,d,l,f,b.x,b.y)&&Dc(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Tc(s,u,c,d,l,f,y.x,y.y)&&Dc(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Tc(s,u,c,d,l,f,b.x,b.y)&&Dc(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function mc(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!Oc(i,a)&&kc(i,r,r.next,a)&&Nc(i,a)&&Nc(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),Lc(r),Lc(r.next),r=e=a),r=r.next}while(r!==e);return uc(r)}function hc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ec(o,e)){let s=Fc(o,e);o=uc(o,o.next),s=uc(s,s.next),dc(o,t,n,r,i,a,0),dc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gc(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=lc(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(wc(l));for(i.sort(_c),a=0;a<i.length;a++)n=vc(i[a],n);return n}function _c(e,t){return e.x-t.x}function vc(e,t){let n=yc(e,t);if(!n)return t;let r=Fc(n,e);return uc(r,r.next),uc(n,n.next)}function yc(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&Tc(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),Nc(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&bc(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function bc(e,t){return Dc(e.prev,e,t.prev)<0&&Dc(t.next,e,e.next)<0}function xc(e,t,n,r){let i=e;do i.z===0&&(i.z=Cc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Sc(i)}function Sc(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function Cc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function wc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Tc(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ec(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Mc(e,t)&&(Nc(e,t)&&Nc(t,e)&&Pc(e,t)&&(Dc(e.prev,e,t.prev)||Dc(e,t.prev,t))||Oc(e,t)&&Dc(e.prev,e,e.next)>0&&Dc(t.prev,t,t.next)>0)}function Dc(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Oc(e,t){return e.x===t.x&&e.y===t.y}function kc(e,t,n,r){let i=jc(Dc(e,t,n)),a=jc(Dc(e,t,r)),o=jc(Dc(n,r,e)),s=jc(Dc(n,r,t));return!!(i!==a&&o!==s||i===0&&Ac(e,n,t)||a===0&&Ac(e,r,t)||o===0&&Ac(n,e,r)||s===0&&Ac(n,t,r))}function Ac(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function jc(e){return e>0?1:e<0?-1:0}function Mc(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&kc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Nc(e,t){return Dc(e.prev,e,e.next)<0?Dc(e,t,e.next)>=0&&Dc(e,e.prev,t)>=0:Dc(e,t,e.prev)<0||Dc(e,e.next,t)<0}function Pc(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Fc(e,t){let n=new Rc(e.i,e.x,e.y),r=new Rc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ic(e,t,n,r){let i=new Rc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Lc(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Rc(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Bc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Vc(e),Hc(n,e);let a=e.length;t.forEach(Vc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Hc(n,t[e]);let o=cc.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Vc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Hc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Uc=class e extends Bn{constructor(e=new sc([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new q(r,3)),this.setAttribute(`uv`,new q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Wc:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new G,b=new G,x=new G),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Bc.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Bc.isClockWise(t)&&(w[e]=t.reverse())}}let T=Bc.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(E[e],E[n],E[r]);let M=[],N,P=j.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);ee(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);ee(i.x,i.y,-n)}}}let F=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],P[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ee(x.x,x.y,x.z)):ee(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],P[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ee(x.x,x.y,x.z)):ee(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);ee(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);_?ee(i.x,i.y+g[s-1].y,g[s-1].x+n):ee(i.x,i.y,c+n)}}}I(),L();function I(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];te(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<k;e++){let n=T[e];te(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];te(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];te(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function L(){let e=r.length/3,t=0;R(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);ne(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ee(e,t,n){a.push(e),a.push(t),a.push(n)}function te(e,t,i){re(e),re(t),re(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);z(o[0]),z(o[1]),z(o[2])}function ne(e,t,i,a){re(e),re(t),re(a),re(t),re(i),re(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);z(s[0]),z(s[1]),z(s[3]),z(s[1]),z(s[2]),z(s[3])}function re(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function z(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gc(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $s[i.type]().fromJSON(i)),new e(r,t.options)}},Wc={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function Gc(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Kc=class e extends Bn{constructor(e=new sc([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Bc.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Bc.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Bc.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return qc(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function qc(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Jc=class e extends Bn{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Yc=class e extends Bn{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new G,u=new G,d=new G;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Xc=class e extends Bn{constructor(e=new Zs(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new U,l=new G,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new $s[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Zc=class extends mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Qc=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$c=class extends Qc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function el(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nl(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function rl(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function il(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push.apply(n,o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var al=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ol=class extends al{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:w,endingEnd:w}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case T:i=e,o=2*t-n;break;case E:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case T:a=e,s=2*n-t;break;case E:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sl=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cl=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case x:t=this.InterpolantFactoryMethodDiscrete;break;case S:t=this.InterpolantFactoryMethodLinear;break;case C:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return x;case this.InterpolantFactoryMethodLinear:return S;case this.InterpolantFactoryMethodSmooth:return C}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&tl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===C,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ll.prototype.TimeBufferType=Float32Array,ll.prototype.ValueBufferType=Float32Array,ll.prototype.DefaultInterpolation=S;var ul=class extends ll{};ul.prototype.ValueTypeName=`bool`,ul.prototype.ValueBufferType=Array,ul.prototype.DefaultInterpolation=x,ul.prototype.InterpolantFactoryMethodLinear=void 0,ul.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ll{};dl.prototype.ValueTypeName=`color`;var fl=class extends ll{};fl.prototype.ValueTypeName=`number`;var pl=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)et.slerpFlat(i,0,a,c-o,a,c,s);return i}},ml=class extends ll{InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};ml.prototype.ValueTypeName=`quaternion`,ml.prototype.DefaultInterpolation=S,ml.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends ll{};hl.prototype.ValueTypeName=`string`,hl.prototype.ValueBufferType=Array,hl.prototype.DefaultInterpolation=x,hl.prototype.InterpolantFactoryMethodLinear=void 0,hl.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends ll{};gl.prototype.ValueTypeName=`vector`;var _l=class{constructor(e,t=-1,n,r=D){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ce(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(yl(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let e=0,r=n.length;e!==r;++e)t.push(ll.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=nl(o);o=rl(o,1,c),s=rl(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new fl(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];il(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new fl(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(gl,a+`.position`,i,`pos`,r),n(ml,a+`.quaternion`,i,`rot`,r),n(gl,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vl(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return fl;case`vector`:case`vector2`:case`vector3`:case`vector4`:return gl;case`color`:return dl;case`quaternion`:return ml;case`bool`:case`boolean`:return ul;case`string`:return hl}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function yl(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=vl(e.type);if(e.times===void 0){let t=[],n=[];il(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var bl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},xl=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},Sl=class{constructor(e){this.manager=e===void 0?xl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sl.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Cl={},wl=class extends Error{constructor(e,t){super(e),this.response=t}},Tl=class extends Sl{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=bl.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(Cl[e]!==void 0){Cl[e].push({onLoad:t,onProgress:n,onError:r});return}Cl[e]=[],Cl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Cl[e],r=t.body.getReader(),i=t.headers.get(`Content-Length`)||t.headers.get(`X-File-Size`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}})}}});return new Response(c)}throw new wl(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===void 0)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{bl.add(e,t);let n=Cl[e];delete Cl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Cl[e];if(n===void 0)throw this.manager.itemError(e),t;delete Cl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},El=class extends Sl{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bl.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=je(`img`);function s(){l(),bl.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},Dl=class extends Sl{constructor(e){super(e)}load(e,t,n,r){let i=this,o=new Yo,s=new Tl(this.manager);return s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(i.withCredentials),s.load(e,function(e){let n;try{n=i.parse(e)}catch(e){if(r!==void 0)r(e);else{console.error(e);return}}n.image===void 0?n.data!==void 0&&(o.image.width=n.width,o.image.height=n.height,o.image.data=n.data):o.image=n.image,o.wrapS=n.wrapS===void 0?a:n.wrapS,o.wrapT=n.wrapT===void 0?a:n.wrapT,o.magFilter=n.magFilter===void 0?u:n.magFilter,o.minFilter=n.minFilter===void 0?u:n.minFilter,o.anisotropy=n.anisotropy===void 0?1:n.anisotropy,n.colorSpace===void 0?n.encoding!==void 0&&(o.encoding=n.encoding):o.colorSpace=n.colorSpace,n.flipY!==void 0&&(o.flipY=n.flipY),n.format!==void 0&&(o.format=n.format),n.type!==void 0&&(o.type=n.type),n.mipmaps!==void 0&&(o.mipmaps=n.mipmaps,o.minFilter=f),n.mipmapCount===1&&(o.minFilter=u),n.generateMipmaps!==void 0&&(o.generateMipmaps=n.generateMipmaps),o.needsUpdate=!0,t&&t(o,n)},n,r),o}},Ol=class extends Sl{constructor(e){super(e)}load(e,t,n,r){let i=new Je,a=new El(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},kl=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Al=class extends kl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new At,Ml=new G,Nl=new G,Pl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=class extends Pl{constructor(){super(new gr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=se*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Il=class extends kl{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Fl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ll=new At,Rl=new G,zl=new G,Bl=class extends Pl{constructor(){super(new gr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new U(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Rl.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rl),zl.copy(n.position),zl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zl),n.updateMatrixWorld(),r.makeTranslation(-Rl.x,-Rl.y,-Rl.z),Ll.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll)}},Vl=class extends kl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Bl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hl=class extends Pl{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ul=class extends kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wl=class{static decodeText(e){if(typeof TextDecoder<`u`)return new TextDecoder().decode(e);let t=``;for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Gl=class extends Sl{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bl.get(e);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{t&&t(n),i.manager.itemEnd(e)}).catch(e=>{r&&r(e)});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return bl.add(e,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),bl.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)});bl.add(e,s),i.manager.itemStart(e)}},Kl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ql(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ql();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ql(){return(typeof performance>`u`?Date:performance).now()}var Jl=`\\[\\]\\.:\\/`,Yl=RegExp(`[\\[\\]\\.:\\/]`,`g`),Xl=`[^\\[\\]\\.:\\/]`,Zl=`[^`+Jl.replace(`\\.`,``)+`]`,Ql=`((?:WC+[\\/:])*)`.replace(`WC`,Xl),$l=`(WCOD+)?`.replace(`WCOD`,Zl),eu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Xl),tu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Xl),nu=RegExp(`^`+Ql+$l+eu+tu+`$`),ru=[`material`,`materials`,`bones`,`map`],iu=class{constructor(e,t,n){let r=n||au.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},au=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Yl,``)}static parseTrackName(e){let t=nu.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ru.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};au.Composite=iu,au.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},au.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},au.prototype.GetterByBindingType=[au.prototype._getValue_direct,au.prototype._getValue_array,au.prototype._getValue_arrayElement,au.prototype._getValue_toArray],au.prototype.SetterByBindingTypeAndVersioning=[[au.prototype._setValue_direct,au.prototype._setValue_direct_setNeedsUpdate,au.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[au.prototype._setValue_array,au.prototype._setValue_array_setNeedsUpdate,au.prototype._setValue_array_setMatrixWorldNeedsUpdate],[au.prototype._setValue_arrayElement,au.prototype._setValue_arrayElement_setNeedsUpdate,au.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[au.prototype._setValue_fromArray,au.prototype._setValue_fromArray_setNeedsUpdate,au.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ou=class{constructor(e,t,n=0,r=1/0){this.ray=new kt(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Vt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}intersectObject(e,t=!0,n=[]){return cu(e,this,n,t),n.sort(su),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)cu(e[r],this,n,t);return n.sort(su),n}};function su(e,t){return e.distance-t.distance}function cu(e,t,n,r){if(e.layers.test(t.layers)&&e.raycast(t,n),r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)cu(r[e],t,n,!0)}}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`160`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`160`);var lu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},uu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},du=new Vr(-1,1,1,-1,0,1),fu=new class extends Bn{constructor(){super(),this.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new q([0,2,0,0,2,0],2))}},pu=class{constructor(e){this._mesh=new J(fu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,du)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},mu=class extends uu{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof mr?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dr.clone(e.uniforms),this.material=new mr({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},hu=class extends uu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},gu=class extends uu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_u=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mu(lu),this.copyPass.material.blending=0,this.clock=new Kl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}hu!==void 0&&(r instanceof hu?n=!0:r instanceof gu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},vu=class extends uu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},yu={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},bu=class e extends uu{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new K(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(i,a,{type:g}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ze(i,a,{type:g});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ze(i,a,{type:g});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=yu;this.highPassUniforms=dr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mr({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=lu;this.copyUniforms=dr.clone(l.uniforms),this.blendMaterial=new mr({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new K,this.oldClearAlpha=1,this.basic=new Sn,this.fsQuad=new pu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new mr({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new mr({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};bu.BlurDirectionX=new U(1,0),bu.BlurDirectionY=new U(0,1);var xu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Su=class extends uu{constructor(){super();let e=xu;this.uniforms=dr.clone(e.uniforms),this.material=new Zc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new pu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6&&(this.material.defines.AGX_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Cu={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new U(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		precision highp float;

		uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		// FXAA 3.11 implementation by NVIDIA, ported to WebGL by Agost Biro (biro@archilogic.com)

		//----------------------------------------------------------------------------------
		// File:        es3-keplerFXAAassetsshaders/FXAA_DefaultES.frag
		// SDK Version: v3.00
		// Email:       gameworks@nvidia.com
		// Site:        http://developer.nvidia.com/
		//
		// Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.
		//
		// Redistribution and use in source and binary forms, with or without
		// modification, are permitted provided that the following conditions
		// are met:
		//  * Redistributions of source code must retain the above copyright
		//    notice, this list of conditions and the following disclaimer.
		//  * Redistributions in binary form must reproduce the above copyright
		//    notice, this list of conditions and the following disclaimer in the
		//    documentation and/or other materials provided with the distribution.
		//  * Neither the name of NVIDIA CORPORATION nor the names of its
		//    contributors may be used to endorse or promote products derived
		//    from this software without specific prior written permission.
		//
		// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ''AS IS'' AND ANY
		// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
		// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
		// PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
		// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
		// EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
		// PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
		// PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
		// OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
		// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
		// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
		//
		//----------------------------------------------------------------------------------

		#ifndef FXAA_DISCARD
			//
			// Only valid for PC OpenGL currently.
			// Probably will not work when FXAA_GREEN_AS_LUMA = 1.
			//
			// 1 = Use discard on pixels which don't need AA.
			//     For APIs which enable concurrent TEX+ROP from same surface.
			// 0 = Return unchanged color on pixels which don't need AA.
			//
			#define FXAA_DISCARD 0
		#endif

		/*--------------------------------------------------------------------------*/
		#define FxaaTexTop(t, p) texture2D(t, p, -100.0)
		#define FxaaTexOff(t, p, o, r) texture2D(t, p + (o * r), -100.0)
		/*--------------------------------------------------------------------------*/

		#define NUM_SAMPLES 5

		// assumes colors have premultipliedAlpha, so that the calculated color contrast is scaled by alpha
		float contrast( vec4 a, vec4 b ) {
			vec4 diff = abs( a - b );
			return max( max( max( diff.r, diff.g ), diff.b ), diff.a );
		}

		/*============================================================================

									FXAA3 QUALITY - PC

		============================================================================*/

		/*--------------------------------------------------------------------------*/
		vec4 FxaaPixelShader(
			vec2 posM,
			sampler2D tex,
			vec2 fxaaQualityRcpFrame,
			float fxaaQualityEdgeThreshold,
			float fxaaQualityinvEdgeThreshold
		) {
			vec4 rgbaM = FxaaTexTop(tex, posM);
			vec4 rgbaS = FxaaTexOff(tex, posM, vec2( 0.0, 1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaE = FxaaTexOff(tex, posM, vec2( 1.0, 0.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaN = FxaaTexOff(tex, posM, vec2( 0.0,-1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaW = FxaaTexOff(tex, posM, vec2(-1.0, 0.0), fxaaQualityRcpFrame.xy);
			// . S .
			// W M E
			// . N .

			bool earlyExit = max( max( max(
					contrast( rgbaM, rgbaN ),
					contrast( rgbaM, rgbaS ) ),
					contrast( rgbaM, rgbaE ) ),
					contrast( rgbaM, rgbaW ) )
					< fxaaQualityEdgeThreshold;
			// . 0 .
			// 0 0 0
			// . 0 .

			#if (FXAA_DISCARD == 1)
				if(earlyExit) FxaaDiscard;
			#else
				if(earlyExit) return rgbaM;
			#endif

			float contrastN = contrast( rgbaM, rgbaN );
			float contrastS = contrast( rgbaM, rgbaS );
			float contrastE = contrast( rgbaM, rgbaE );
			float contrastW = contrast( rgbaM, rgbaW );

			float relativeVContrast = ( contrastN + contrastS ) - ( contrastE + contrastW );
			relativeVContrast *= fxaaQualityinvEdgeThreshold;

			bool horzSpan = relativeVContrast > 0.;
			// . 1 .
			// 0 0 0
			// . 1 .

			// 45 deg edge detection and corners of objects, aka V/H contrast is too similar
			if( abs( relativeVContrast ) < .3 ) {
				// locate the edge
				vec2 dirToEdge;
				dirToEdge.x = contrastE > contrastW ? 1. : -1.;
				dirToEdge.y = contrastS > contrastN ? 1. : -1.;
				// . 2 .      . 1 .
				// 1 0 2  ~=  0 0 1
				// . 1 .      . 0 .

				// tap 2 pixels and see which ones are "outside" the edge, to
				// determine if the edge is vertical or horizontal

				vec4 rgbaAlongH = FxaaTexOff(tex, posM, vec2( dirToEdge.x, -dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongH = contrast( rgbaM, rgbaAlongH );
				// . 1 .
				// 0 0 1
				// . 0 H

				vec4 rgbaAlongV = FxaaTexOff(tex, posM, vec2( -dirToEdge.x, dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongV = contrast( rgbaM, rgbaAlongV );
				// V 1 .
				// 0 0 1
				// . 0 .

				relativeVContrast = matchAlongV - matchAlongH;
				relativeVContrast *= fxaaQualityinvEdgeThreshold;

				if( abs( relativeVContrast ) < .3 ) { // 45 deg edge
					// 1 1 .
					// 0 0 1
					// . 0 1

					// do a simple blur
					return mix(
						rgbaM,
						(rgbaN + rgbaS + rgbaE + rgbaW) * .25,
						.4
					);
				}

				horzSpan = relativeVContrast > 0.;
			}

			if(!horzSpan) rgbaN = rgbaW;
			if(!horzSpan) rgbaS = rgbaE;
			// . 0 .      1
			// 1 0 1  ->  0
			// . 0 .      1

			bool pairN = contrast( rgbaM, rgbaN ) > contrast( rgbaM, rgbaS );
			if(!pairN) rgbaN = rgbaS;

			vec2 offNP;
			offNP.x = (!horzSpan) ? 0.0 : fxaaQualityRcpFrame.x;
			offNP.y = ( horzSpan) ? 0.0 : fxaaQualityRcpFrame.y;

			bool doneN = false;
			bool doneP = false;

			float nDist = 0.;
			float pDist = 0.;

			vec2 posN = posM;
			vec2 posP = posM;

			int iterationsUsed = 0;
			int iterationsUsedN = 0;
			int iterationsUsedP = 0;
			for( int i = 0; i < NUM_SAMPLES; i++ ) {
				iterationsUsed = i;

				float increment = float(i + 1);

				if(!doneN) {
					nDist += increment;
					posN = posM + offNP * nDist;
					vec4 rgbaEndN = FxaaTexTop(tex, posN.xy);
					doneN = contrast( rgbaEndN, rgbaM ) > contrast( rgbaEndN, rgbaN );
					iterationsUsedN = i;
				}

				if(!doneP) {
					pDist += increment;
					posP = posM - offNP * pDist;
					vec4 rgbaEndP = FxaaTexTop(tex, posP.xy);
					doneP = contrast( rgbaEndP, rgbaM ) > contrast( rgbaEndP, rgbaN );
					iterationsUsedP = i;
				}

				if(doneN || doneP) break;
			}


			if ( !doneP && !doneN ) return rgbaM; // failed to find end of edge

			float dist = min(
				doneN ? float( iterationsUsedN ) / float( NUM_SAMPLES - 1 ) : 1.,
				doneP ? float( iterationsUsedP ) / float( NUM_SAMPLES - 1 ) : 1.
			);

			// hacky way of reduces blurriness of mostly diagonal edges
			// but reduces AA quality
			dist = pow(dist, .5);

			dist = 1. - dist;

			return mix(
				rgbaM,
				rgbaN,
				dist * .5
			);
		}

		void main() {
			const float edgeDetectionQuality = .2;
			const float invEdgeDetectionQuality = 1. / edgeDetectionQuality;

			gl_FragColor = FxaaPixelShader(
				vUv,
				tDiffuse,
				resolution,
				edgeDetectionQuality, // [0,1] contrast needed, otherwise early discard
				invEdgeDetectionQuality
			);

		}
	`},wu=`
vec3 coastalPanoramaCoordinates(vec3 direction,float rotation,float horizon) {
  float u=.5+atan(direction.x,-direction.z)/6.28318530718*2.0+rotation;
  float v=asin(clamp(direction.y,-1.,1.))/3.14159265359*2.5+1.-horizon;
  float edge=smoothstep(.005,.045,u)*(1.-smoothstep(.955,.995,u));
  return vec3(clamp(u,.005,.995),clamp(v,.005,.995),edge);
}
`,Tu=wu+`
vec3 sampleCoastalReflection(
  sampler2D skyMap, vec3 reflectedDirection, vec3 fallbackSky,
  vec2 skyTexel, vec3 panoramaMapping, float roughness
) {
  vec3 direction=normalize(reflectedDirection);
  vec3 panorama=coastalPanoramaCoordinates(direction,panoramaMapping.x,panoramaMapping.y);
  vec2 uv=panorama.xy;
  vec2 spread=skyTexel*(1.5+clamp(roughness,0.,1.)*32.0);
  vec3 reflected=texture2D(skyMap,uv).rgb*.5;
  reflected+=texture2D(skyMap,clamp(uv+spread*vec2(.85,.65),.005,.995)).rgb*.25;
  reflected+=texture2D(skyMap,clamp(uv-spread*vec2(.85,.65),.005,.995)).rgb*.25;
  float front=1.-smoothstep(-.40,-.02,direction.z);
  float horizon=1.-smoothstep(.30,.76,abs(direction.y));
  return mix(fallbackSky,reflected,clamp(panoramaMapping.z,0.,1.)*front*horizon*panorama.z);
}
`,Eu=class extends Dl{constructor(e){super(e),this.type=g}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.RGBELoader: Read Error: `+(t||``));case 2:throw Error(`THREE.RGBELoader: Write Error: `+(t||``));case 3:throw Error(`THREE.RGBELoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.RGBELoader: Memory Error: `+(t||``))}},n=function(e,t,n){t=t||1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;){if(c.string+=l+`
`,l.charAt(0)===`#`){c.comments+=l+`
`;continue}if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break}return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Dn.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Dn.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Dn.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Dn.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case h:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=h;break;case g:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=g;break;default:throw Error(`THREE.RGBELoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p}}setDataType(e){return this.type=e,this}load(e,t,n,r){function i(e,n){switch(e.type){case h:case g:e.colorSpace=N,e.minFilter=u,e.magFilter=u,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,n)}return super.load(e,i,n,r)}},Du=`#f7a28d`,Ou=`#7995bd`,ku=`#a3a0ad`,Au=new G(-.35,.1,-.93).normalize();function ju(){let e=new Uint8Array(65536),t=4327;for(let n=0;n<16384;n++){t=Math.imul(t,1664525)+1013904223>>>0;let r=t>>>24;e.set([r,r,r,255],n*4)}let n=new Yo(e,128,128,v);return n.wrapS=n.wrapT=i,n.minFilter=n.magFilter=u,n.needsUpdate=!0,n}function Mu(e){let t={uTime:{value:0},uDistrict:{value:0},uSun:{value:Au},uHorizon:{value:new K(Du)},uZenith:{value:new K(Ou)},uNoise:{value:ju()},uPanorama:{value:null},uPanoramaMix:{value:0},uPanoramaRotation:{value:0},uPanoramaHorizon:{value:.5}},n=new mr({side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:t,vertexShader:`varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      precision highp float;
      varying vec3 vDirection;
      uniform float uTime, uDistrict, uPanoramaMix, uPanoramaRotation, uPanoramaHorizon;
      uniform vec3 uSun, uHorizon, uZenith;
      uniform sampler2D uNoise, uPanorama;
      const float PI = 3.14159265359;
      ${wu}
      float field(vec2 p) {
        float n = texture2D(uNoise,p).r * .54;
        n += texture2D(uNoise,p * 2.13 + .17).r * .27;
        n += texture2D(uNoise,p * 4.41 + .31).r * .13;
        return n / .94;
      }
      void main() {
        vec3 d = normalize(vDirection);
        float elevation = max(0.0, d.y);
        float towardsSun = max(0.0, dot(d,uSun));
        vec3 upper = mix(uZenith,vec3(.12,.14,.28),smoothstep(.0,.88,elevation));
        vec3 horizon = mix(uHorizon,vec3(.66,.39,.52),uDistrict*.35);
        vec3 sky = mix(horizon,upper,pow(smoothstep(-.045,.65,d.y),.63));
        // A warm lower atmosphere and broad scattering halo, not a flat colour.
        sky += vec3(.29,.10,.035) * pow(towardsSun,5.0) * exp(-elevation*3.0);
        sky += vec3(.32,.13,.055) * pow(towardsSun,35.0);
        float disk = smoothstep(cos(.025),cos(.021),towardsSun);
        sky += vec3(2.9,1.7,.78) * disk;
        sky += vec3(.26,.08,.025) * pow(towardsSun,400.0);
        // Two distant layers of softly wind-sheared maritime cloud.
        if(d.y > .015 && d.y < .84) {
          vec2 plane = d.xz / (d.y + .12);
          vec2 drift = vec2(uTime*.00013,uTime*.000025);
          float body = field(plane*vec2(.021,.032)+drift);
          float wisps = field(plane*vec2(.047,.026)-drift*.7+vec2(.36,.19));
          float layer = smoothstep(.48,.69,body);
          layer *= smoothstep(.02,.12,d.y)*(1.0-smoothstep(.55,.82,d.y));
          float cirrus = smoothstep(.55,.76,wisps)*.20;
          cirrus *= smoothstep(.1,.3,d.y)*(1.0-smoothstep(.58,.82,d.y));
          float sunlight = pow(towardsSun,5.0);
          vec3 cloud = mix(vec3(.32,.31,.43),vec3(.91,.58,.38),sunlight);
          cloud = mix(cloud,vec3(.76,.66,.64),smoothstep(.52,.62,body)*.42);
          float silver = smoothstep(.48,.55,body)*(1.0-smoothstep(.55,.61,body));
          cloud += vec3(.32,.18,.08)*silver*sunlight;
          sky = mix(sky,cloud,min(.82,layer*.66+cirrus));
        }
        // An optional authored panorama adds distant coastal detail while the
        // foreground, water, buildings and palms remain real moving geometry.
        if(uPanoramaMix>.001) {
          vec3 panorama=coastalPanoramaCoordinates(d,uPanoramaRotation,uPanoramaHorizon);
          vec3 coast=texture2D(uPanorama,panorama.xy).rgb;
          float horizonBand=(1.0-smoothstep(.30,.76,abs(d.y)))*(1.0-smoothstep(-.40,-.02,d.z))*panorama.z;
          sky=mix(sky,coast,uPanoramaMix*horizonBand);
        }
        sky = mix(sky,vec3(.095,.17,.23),(1.0-smoothstep(-.25,.02,d.y)));
        gl_FragColor=vec4(sky,1.0);
        #include <colorspace_fragment>
      }`}),r=new J(new Jc(800,40,20),n);return r.name=`coastalAtmosphere`,r.frustumCulled=!1,r.renderOrder=-100,e.add(r),{dome:r,uniforms:t}}function Nu(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#354767`),n.addColorStop(.33,Ou),n.addColorStop(.5,Du),n.addColorStop(.58,`#5d7d88`),n.addColorStop(1,`#152c3b`),t.fillStyle=n,t.fillRect(0,0,256,128);let r=t.createRadialGradient(51,60,1,51,60,22);r.addColorStop(0,`rgba(255,228,178,1)`),r.addColorStop(.2,`rgba(255,202,153,.9)`),r.addColorStop(1,`rgba(255,170,128,0)`),t.fillStyle=r,t.fillRect(20,25,65,65);let i=new Es(e);return i.colorSpace=M,i.mapping=303,i}var Pu={name:`CoastalGrade`,uniforms:{tDiffuse:{value:null},uAspect:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float uAspect;varying vec2 vUv;
    void main(){
      vec3 c=texture2D(tDiffuse,vUv).rgb;
      float luminance=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(luminance),c,1.025);
      // Very light teal in shade and warm highlights; neutral whites survive.
      float shadows=1.-smoothstep(.02,.34,luminance);
      c+=vec3(-.002,.001,.003)*shadows;
      c*=.96+.06*smoothstep(.08,.80,luminance);
      c+=vec3(.004,.002,-.001)*smoothstep(.35,1.2,luminance);
      vec2 p=vUv-.5;p.x*=min(1.35,uAspect);
      float vignette=1.-smoothstep(.25,.88,length(p))*.13;
      gl_FragColor=vec4(max(vec3(0.),c*vignette),1.);
    }`};function Fu(e,t,n,{lowfx:r=!1,touchScreen:i=!1,width:a,height:o}){let s=!r&&!i&&e.capabilities.isWebGL2?Math.min(2,e.capabilities.maxSamples):0,c=new _u(e,s?new Ze(a,o,{type:g,samples:s,depthBuffer:!0}):void 0),l=new vu(t,n);c.addPass(l);let u=new bu(new U(a,o),.16,.46,1.38),d=[u.renderTargetBright,...u.renderTargetsHorizontal,...u.renderTargetsVertical];for(let e of d)e.depthBuffer=!1,e.stencilBuffer=!1;c.addPass(u);let f=new mu(Pu);c.addPass(f);let p=new Su;c.addPass(p);let m=new mu(Cu);m.enabled=s===0,c.addPass(m);let h=new Map([[l,`RenderPass`],[u,`UnrealBloomPass`],[f,`CoastalGrade`],[p,`OutputPass`],[m,`FXAA`]]);function _(){let t=[c.renderTarget1,c.renderTarget2,...d].map((e,t)=>({name:t<2?`composer-${t+1}`:e.texture.name,width:e.width,height:e.height,type:e.texture.type,samples:e.samples,depthBuffer:e.depthBuffer,stencilBuffer:e.stencilBuffer,estimatedColorTextureBytes:e.width*e.height*(e.texture.type===1016?8:e.texture.type===1015?16:4)}));return{active:!r,antialias:r?`native`:s?`MSAA2`:`FXAA`,passOrder:c.passes.map(e=>h.get(e)||e.constructor.name),enabledPasses:r?[]:c.passes.filter(e=>e.enabled).map(e=>h.get(e)||e.constructor.name),outputColorSpace:e.outputColorSpace,toneMapping:e.toneMapping,exposure:e.toneMappingExposure,targets:t,estimatedColorTextureBytes:t.reduce((e,t)=>e+t.estimatedColorTextureBytes,0)}}return{composer:c,bloom:u,grade:f,fxaa:m,msaaSamples:s,postprocessing:_}}function Iu(e){let t=matchMedia(`(hover: none), (pointer: coarse)`).matches,n=new URLSearchParams(location.search).has(`lowfx`),r=new jo({antialias:n,powerPreference:`high-performance`,preserveDrawingBuffer:!0}),a=t&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4),o=t?28e5:4e6,s=()=>Math.min(window.devicePixelRatio||1,t&&a?1.5:2,Math.sqrt(o/(innerWidth*innerHeight))),c=s(),l=c;r.setPixelRatio(l),r.setSize(innerWidth,innerHeight),r.outputColorSpace=M,r.toneMapping=4,r.toneMappingExposure=1.03,r.shadowMap.enabled=!0,r.shadowMap.type=2,e.appendChild(r.domElement);let u=new Po;u.background=new K(Du),u.fog=new No(ku,.0022),u.environment=Nu();let d=new Promise(e=>new Eu().load(`./textures/coast/dusk-light.hdr`,t=>{let n=new $r(r),i=n.fromEquirectangular(t);u.environment=i.texture,t.dispose(),n.dispose(),document.documentElement.dataset.coastalLighting=`ready`,e(!0)},void 0,()=>{document.documentElement.dataset.coastalLighting=`fallback`,e(!1)}));document.documentElement.dataset.coastalLighting=`loading`;let f=new gr(50,innerWidth/innerHeight,.1,1200);f.position.set(-8,5,16);let p=Mu(u),m=new Al(11125725,2702648,.38);u.add(m);let h=new Ul(16767917,3);h.position.set(-36,22,-50),h.castShadow=!0,h.shadow.mapSize.set(t?1024:2048,t?1024:2048),Object.assign(h.shadow.camera,{near:1,far:170,left:-15,right:15,top:22,bottom:-18}),h.shadow.bias=-8e-5,h.shadow.normalBias=.008,u.add(h,h.target);let g=new Ul(16762021,.65);g.position.set(25,18,-35),u.add(g);let _=new Ul(13032703,1.25);_.position.set(18,14,35),u.add(_);let{composer:v,grade:y,fxaa:b,msaaSamples:x,postprocessing:S}=Fu(r,u,f,{lowfx:n,touchScreen:t,width:innerWidth,height:innerHeight}),C={sunDirection:Au,waterHorizon:new K(Du),waterZenith:new K(Ou),texture:null,texelSize:new U(1/1774,1/887),panoramaMapping:{rotation:0,horizon:.64,strength:.96}},w=0,T=0,E=0,D=[],O=new rt,k=document.createElement(`canvas`);k.width=k.height=128;let A=k.getContext(`2d`),j=A.createRadialGradient(64,64,2,64,64,62);j.addColorStop(0,`rgba(255,255,255,.85)`),j.addColorStop(.34,`rgba(255,255,255,.45)`),j.addColorStop(1,`rgba(255,255,255,0)`),A.fillStyle=j,A.fillRect(0,0,128,128);let N=new Sn({color:2307648,map:new Es(k),transparent:!0,opacity:.48,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),P=new jr(1.2,.82);function F(){D.length||u.traverse(e=>{if(e.userData.char&&Number.isFinite(e.userData.standingY)){let t=new J(P,N);t.rotation.x=-Math.PI/2,t.renderOrder=2,u.add(t),D.push({actor:e,shadow:t})}});for(let{actor:e,shadow:t}of D){let n=!0,r=e;for(;r;){if(!r.visible){n=!1;break}r=r.parent}t.visible=n,n&&(O.setFromObject(e),t.position.set(e.position.x,O.min.y+.015,e.position.z))}}let I=performance.now(),L=0,R=0,ee=0,te=I,ne=innerWidth,re=innerHeight;function z(e){let n=e-L;if(L=e,!t||n<4||n>500||(R+=n,ee++,ee<90||e-te<8e3))return;let r=R/ee;R=0,ee=0;let i=Math.min(.85,c*.7),a=H.clamp(r>30?l-.15:r<18?l+.1:l,i,c);Math.abs(a-l)>.04&&(l=a,oe(),te=e)}function ie(e=(performance.now()-I)/1e3,t=f.position.x){p.uniforms.uTime.value=e,w+=(T-w)*.025,p.uniforms.uDistrict.value=w,p.dome.position.copy(f.position);let n=Math.round(t*16)/16;h.target.position.set(n,-3.5,0),h.position.set(n-36,22,-50),u.fog.density=.0022+w*35e-5}function ae(e){T=H.clamp((Number(e)||0)/3,0,1)}function B(e,{rotation:t=0,horizon:n=.64,strength:a=.96}={}){return new Promise(o=>new Ol().load(e,e=>{e.colorSpace=M,e.wrapS=i,e.mapping=303,C.texture=e,C.texelSize.set(1/e.image.width,1/e.image.height),Object.assign(C.panoramaMapping,{rotation:t,horizon:n,strength:a}),e.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),p.uniforms.uPanorama.value=e,p.uniforms.uPanoramaMix.value=a,p.uniforms.uPanoramaRotation.value=t,p.uniforms.uPanoramaHorizon.value=n,o(!0)},void 0,()=>o(!1)))}function oe(){let e=innerWidth,t=innerHeight,n=l/c;(e!==ne||t!==re)&&(R=0,ee=0,L=0,te=performance.now(),ne=e,re=t),c=s(),l=H.clamp(c*n,Math.min(.85,c*.7),c),r.setPixelRatio(l),f.aspect=e/t,f.updateProjectionMatrix(),r.setSize(e,t),v.setPixelRatio(1),v.setSize(r.domElement.width,r.domElement.height),b.material.uniforms.resolution.value.set(1/r.domElement.width,1/r.domElement.height),y.material.uniforms.uAspect.value=e/t}oe(),addEventListener(`resize`,oe);let se=B(`./sky/coastal-dusk.webp`,{strength:.74});r.info.autoReset=!1,u.onAfterRender=()=>{E=r.info.render.calls};function ce(){z(performance.now()),ie(),F(),r.info.reset(),n?r.render(u,f):v.render()}return{renderer:r,scene:u,camera:f,composer:v,key:h,ambient:m,rim:g,fill:_,render:ce,ready:Promise.all([d,se]),calls:()=>E,callsTotal:()=>r.info.render.calls,updateAtmosphere:ie,setDistrict:ae,setPanorama:B,coastalSky:C,postprocessing:S,quality:()=>({pixelRatio:l,maxPixelRatio:c,touch:t,lowfx:n,antialias:n?`native`:x?`MSAA2`:`FXAA`,pixelBudget:o,viewportSize:[innerWidth,innerHeight],canvasSize:[r.domElement.width,r.domElement.height],targetSize:[v.readBuffer.width,v.readBuffer.height]}),palette:{sunDirection:Au,horizon:C.waterHorizon,zenith:C.waterZenith}}}var Lu=1/120,Ru=9.81,zu=1.3402,Bu=1.3435,Vu=.22,Hu=(e,t,n)=>Math.max(t,Math.min(n,e)),Uu=e=>Math.atan2(Math.sin(e),Math.cos(e));function Wu(e,t){if(!e.mv)return{x:e.bx??e.x,vx:0,ax:0};let n=t*e.mvSpd+e.mvPh;return{x:e.bx+Math.sin(n)*e.mv,vx:Math.cos(n)*e.mv*e.mvSpd,ax:-Math.sin(n)*e.mv*e.mvSpd**2}}function Gu(e,t,n=3.3){let r=Wu(e,t);return{x:r.x+n*Math.sin(e.theta),y:e.py-n*Math.cos(e.theta),vx:r.vx+n*e.omega*Math.cos(e.theta),vy:n*e.omega*Math.sin(e.theta)}}function Ku(e,t,n,r=Ru,i=3.3){let a=Wu(e,n);e.omega+=(-(r*Math.sin(e.theta)+a.ax*Math.cos(e.theta))/i-.012*e.omega)*t,e.theta+=e.omega*t,e.x=Wu(e,n+t).x}function qu(e,t,n,r=3.3){let i=Gu(e,n,r),a=t.length;return{x:i.x+a*Math.sin(t.angle),y:i.y-a*Math.cos(t.angle),vx:i.vx+a*t.omega*Math.cos(t.angle)+(t.lengthV||0)*Math.sin(t.angle),vy:i.vy+a*t.omega*Math.sin(t.angle)-(t.lengthV||0)*Math.cos(t.angle)}}function Ju(e,t,n,r,i,a,o){let[s,c,l,u,d,f]=e,p=Vu,m=s-l,h=n.inertiaStart===void 0?n.inertia||0:n.inertiaStart+(n.inertiaRate||0)*(r-n.inertiaTime),g=1.22*o**2,_=1*d**2+h,v=1*o*d*Math.cos(m),y=Wu(t,r),b=n.restLength||1.3402,x={x:o*c*Math.cos(s),y:o*c*Math.sin(s)},S={x:x.x+d*u*Math.cos(l)+f*Math.sin(l),y:x.y+d*u*Math.sin(l)-f*Math.cos(l)},C=.5*p*(x.x**2+x.y**2)+.5*(S.x**2+S.y**2)+1.22*a*o*(1-Math.cos(s))+1*a*(b-d*Math.cos(l)),w=a*(1.22*o+1*b)*(1-Math.cos(.75)),T=b-i*Hu((w-C)/(w*.35),0,1)*.28*(.5+.5*Math.tanh((s+c*.12)*c/(s*s+c*c*(o+b)/a+1e-6)*6)),E=n.fixedLength?0:Hu(120*(T-d)-18*f,-4,4),D=Hu(6*Uu(s-l)+.65*(c-u),-6,6),O=-D-.004*g*c,k=D-.004*_*u+(n.postureTorque||0),A=O-1*o*d*Math.sin(m)*u**2-2*o*f*u*Math.cos(m)+1*o*E*Math.sin(m)-1.22*a*o*Math.sin(s)-1.22*o*Math.cos(s)*y.ax,j=k-(n.inertiaRate||0)*u+1*o*d*Math.sin(m)*c**2-2*d*f*u-1*a*d*Math.sin(l)-1*d*Math.cos(l)*y.ax,M=g*_-v*v;return[c,(A*_-j*v)/M,u,(j*g-A*v)/M,f,E]}function Yu(e,t,n,r,i=0,a=Ru,o=3.3){let s=[e.theta,e.omega,t.angle,t.omega,t.length,t.lengthV||0],c=(e,t,n)=>e.map((e,r)=>e+t[r]*n),l=Ju(s,e,t,r,i,a,o),u=Ju(c(s,l,n/2),e,t,r+n/2,i,a,o),d=Ju(c(s,u,n/2),e,t,r+n/2,i,a,o),f=Ju(c(s,d,n),e,t,r+n,i,a,o),p=s.map((e,t)=>e+n*(l[t]+2*u[t]+2*d[t]+f[t])/6);[e.theta,e.omega,t.angle,t.omega,t.length,t.lengthV]=p,e.x=Wu(e,r+n).x}function Xu(e,t,n,r,i=3.3){let a=Gu(e,r,i),o=Wu(e,r);return .5*Vu*((a.vx-o.vx)**2+a.vy**2)+.5*((n.x-o.vx)**2+n.y**2)}function Zu(e,t,n,r,i=3.3,a=null){let o=Gu(e,r,i),s=Wu(e,r),c=t.x-o.x,l=t.y-o.y,u={length:Math.hypot(c,l),lengthV:0,angle:Math.atan2(c,-l),omega:0},d=u.length,f=Math.cos(e.theta-u.angle),p=Math.max(0,a?.inertia||0),m=p&&a.momentum||0;u.inertia=p;let h=1.22*i**2,g=1*d**2+p,_=1*i*d*f,v={x:o.vx-s.vx,y:o.vy},y={x:n.x-s.vx,y:n.y},b=i*(Math.cos(e.theta)*(Vu*v.x+1*y.x)+Math.sin(e.theta)*(Vu*v.y+1*y.y)),x=1*d*(Math.cos(u.angle)*y.x+Math.sin(u.angle)*y.y)+m,S=h*g-_*_,C=Xu(e,u,n,r,i)+(p?m*m/(2*p):0);e.omega=(b*g-x*_)/S,u.omega=(x*h-b*_)/S;let w=qu(e,u,r,i),T=Xu(e,u,{x:w.vx,y:w.vy},r,i)+.5*p*u.omega**2;return{body:u,velocity:{x:w.vx,y:w.vy},angularMomentum:p*u.omega,beforeEnergy:C,afterEnergy:T,displacement:Math.hypot(w.x-t.x,w.y-t.y),radialLoss:C-T}}function Qu(e,t,n,r=0,i=1){let a=t.x-e.x,o=t.y-e.y,s=Math.hypot(a,o),c=Math.atan2(a,-o),l=s?((n.x-e.vx)*a+(n.y-e.vy)*o)/s:1/0;return{radius:s,angle:c,radialSpeed:l,reachable:s>=(r<4?1.3002:1.337)*i-1e-7&&s<=1.3435*i+1e-7&&o<-.72&&Math.abs(c)<.72&&l>-1.1&&l<12.5}}function $u(e,t,n=0,r=1,i=!1){return!(t>(n<4?.25:i?.115:.14)+1e-8||n<4&&t>.12&&e>1.3202*r+1e-7||n<4&&t>.2&&e>1.3102*r+1e-7)}function ed(e=null,t=0){let n=e?.type||`swing`,r=Hu(t,0,1),i=n===`monkey`,a=i?2.6+.15*r:1.95+.35*r;return{type:n,minAir:a,responsiveAir:i?a:a-.35*r,maxAir:a+.18,preferredAir:a+.025,maxImpulse:i?17:14,maxSideImpulse:i?14:12,maxVy:i?15:13,minGrip:i?.28:.2,loadTime:.025,effort:r}}function td({com:e,velocity:t,target:n,time:r,charge:i=1,skill:a=0,wind:o=0,gravity:s=Ru,scale:c=1,attitudeAngle:l=0,encounter:u=null,effort:d=0}){let f=ed(u,d),p={...n},m=null;for(let n=1;n<=Math.ceil(f.maxAir/Lu);n++){Ku(p,Lu,r+(n-1)*Lu,s);let i=n*Lu;if(i<f.responsiveAir)continue;let d=Gu(p,r+i);for(let n of[-.32,-.16,0,.16,.32]){let r=zu*c,p={x:d.x+r*Math.sin(n),y:d.y-r*Math.cos(n)},h=(p.x-e.x-.5*o*i*i)/i,g=(p.y-e.y+.5*s*i*i)/i,_={x:h-t.x,y:g-t.y},v=Math.hypot(_.x,_.y);if(v>f.maxImpulse||Math.abs(_.x)>f.maxSideImpulse||_.y<-3||h<.2-.15*f.effort||h>10||g<1.2||g>f.maxVy)continue;let y=Qu(d,p,{x:h+o*i,y:g-s*i},a,c);if(!y.reachable)continue;let b=Math.atan2(Math.sin(n-l),Math.cos(n-l))/i;if(Math.abs(b)>3)continue;let x=u?.ringCenter,S=x?Math.abs(o)<1e-8?(x.x-e.x)/h:(Math.sqrt(Math.max(0,h*h+2*o*(x.x-e.x)))-h)/o:0,C=x&&S>0&&S<i?Math.abs(e.y+g*S-.5*s*S*S-x.y):0,w=i>=f.minAir,T=v*.25+Math.abs(i-f.preferredAir)*2+Math.abs(y.radialSpeed)*.15+Math.abs(n)*.12+C*.8;(!m||w&&!m.preferred||w===m.preferred&&T<m.cost)&&(m={preferred:w,durationFallback:!w,requestedAir:f.minAir,duration:i,vx:h,vy:g,impulse:v,impulseVector:_,angularVelocity:b,cost:T,reach:y,target:d,ringPredictedError:C,encounter:f.type,launchPower:f.type===`monkey`?1:f.effort,launchMode:f.type===`monkey`?`monkey`:f.effort>.5?`charged`:`tap`,effort:f.effort,quality:Math.abs(y.radialSpeed)<3.5?`perfect`:`good`})}}return m}function nd(e,t,n,r=0,i=3.3){let a=-(1*((i*Math.cos(e.theta)+t.length*Math.cos(t.angle))*n.x+(i*Math.sin(e.theta)+t.length*Math.sin(t.angle))*n.y)+r)/(Vu*i**2);return e.omega+=a,a}var rd=[.35363352,.31256221,.25993701,.22654243,.17690943];function id(e=0,t=1){let n=Hu(e,0,1)*4,r=Math.min(3,Math.floor(n)),i=n-r,a=rd.slice(1).map((e,t)=>e-rd[t]),o=e=>e===0?a[0]:e===4?a[3]:2*a[e-1]*a[e]/(a[e-1]+a[e]),s=2*i*i*i-3*i*i+1,c=i*i*i-2*i*i+i,l=-2*i*i*i+3*i*i,u=i*i*i-i*i;return(s*rd[r]+c*o(r)+l*rd[r+1]+u*o(r+1))*t*t}var ad=[.3326656118,.2842938051,.2396667845,.1907317739,.1399817644],od={layout:.2653323585,twist:.3065070996,pike:.1807409705,corkscrew:.254953867},sd=[[0,.35363352],[.25/2.3,.2992],[.5/2.3,.2915],[.85/2.3,.29426],[1.2/2.3,.3009],[1.7/2.3,.30916],[2.05/2.3,.34883],[1,.35363352]];function cd(e,t=1){let n=Hu(e?.opening??1,0,1),r=Hu(e?.fold||0,0,1),i=e?.type,a=Math.min(3,Math.floor(r*4)),o=r*4-a,s=i===`tuck`?ad[a]+(ad[a+1]-ad[a])*o:i===`star`?.19718848+.14321666*Math.sin(e.twist||0)**2:od[i]??.35363352,c=Hu((e?.flightT||0)/Math.max(.01,e?.duration||1),0,1),l=sd[sd.length-1][1];for(let e=1;e<sd.length;e++)if(c<=sd[e][0]){let t=sd[e-1],n=sd[e],r=Hu((c-t[0])/(n[0]-t[0]),0,1),i=r*r*(3-2*r);l=t[1]+(n[1]-t[1])*i;break}return(s*(1-n)+l*n)*t*t}function ld(e,t,n,r,i,a,o=0){let s=Hu((e.theta+.75)/.9,0,1),c=a?s*s*(3-2*s)*Hu(e.omega/.5,0,1):0,l=-.65*c;return{effort:c,torque:Hu((Uu(t.angle-n)+l)*5.5+(t.omega-r/i)*1.4,-2.4,2.4)}}function ud(e,t=1){let n=e.length/t,r=.5302,i=.845,a=(n*n+r*r-i*i)/(2*n*r);return Math.max(.08,Math.acos(Hu(a,-1,1))-.115)}function dd(e,t,n,r,{attitude:i,momentum:a,drive:o=0,holding:s=!1,scale:c=1,tuck:l=0}){let u=id(l,c),d=t.previousInertia||t.inertia||u;t.initialGripOffset===void 0&&(t.initialGripOffset=Math.min(.25,Math.abs(Uu(i-t.angle))));let f=e=>Math.abs(Uu(e.attitude-e.body.angle))-ud(e.body,c),p=c=>{let l={...e},f={...t,inertia:0,inertiaStart:void 0,inertiaRate:0,fixedLength:!1,braced:!1},{torque:p,effort:m}=ld(l,f,i,a,d,s);f.postureTorque=-p,Yu(l,f,c,r,o);let h=a+p*c;return{bar:l,body:f,attitude:i+h/(d+(u-d)*c/n)*c,momentum:h,effort:m,braced:!1}},m=n=>(Object.assign(e,n.bar),Object.assign(t,n.body),t.previousInertia=u,{attitude:n.attitude,momentum:n.momentum,effort:n.effort,braced:n.braced}),h=(e,t,n,r,i,a,o)=>{t.fixedLength=!0,t.lengthV=0,t.postureTorque=0,t.inertiaStart=o,t.inertiaTime=a,t.inertiaRate=i?(u-o)/i:0,t.inertia=u;let s=t.angle;return i>1e-10&&Yu(e,t,i,a,0),t.braced=!0,{bar:e,body:t,attitude:n+t.angle-s,momentum:u*t.omega,effort:0,braced:!0}},g={body:t,attitude:i},_=1e-5*c,v=(ud({...t,length:t.length+_},c)-ud({...t,length:t.length-_},c))/(2*_),y=Uu(i-t.angle),b=Math.sign(y)*(a/d-t.omega)-v*(t.lengthV||0),x=f(g)>-.002&&b>0,S=[];for(let e=1;e<=8;e++)S.push(p(n*e/8));let C=S.findIndex(e=>f(e)>0),w=S[7];if(!x&&C<0)return m(w);if(t.braced)return m(h({...e},{...t},i,a,n,r,d));let T=0,E=x?0:n*(C+1)/8;if(x||(T=n*C/8),!x)for(let e=0;e<18;e++){let e=(T+E)/2;f(p(e))<=-1e-8?T=e:E=e}let D=p(T),O=d+(u-d)*T/n,k=qu(D.bar,D.body,r+T),A=Zu(D.bar,k,{x:k.vx,y:k.vy},r+T,3.3,{inertia:O,momentum:D.momentum});return Object.assign(D.body,A.body,{restLength:t.restLength,initialGripOffset:t.initialGripOffset,stopCount:(t.stopCount||0)+1,stopEnergyGain:Math.max(t.stopEnergyGain||-1/0,A.afterEnergy-A.beforeEnergy)}),m(h(D.bar,D.body,D.attitude,A.angularMomentum,n-T,r+T,O))}function fd(e,t,n){let r=n.x-n.width/2,i=n.x+n.width/2,a=n.y,o=n=>Math.max(0,(t.y+Math.sqrt(Math.max(0,t.y*t.y+2*Ru*(e.y-n))))/Ru),s=o(a+1.45),c=o(a-1.45),l=e.x+t.x*s,u=e.x+t.x*c,d=Math.min(l,u),f=Math.max(l,u),p=Math.max(r-f-1.45,d-i-1.45);return{clear:p>=0,margin:p,first:s,last:c,span:[d,f]}}function pd(e,t,n=-8.35){let r=Math.max(0,t),i=n-.3,a=e.position.y-i,o=e.velocity.y+7*a,s=Math.exp(-7*r),c=e.angle+Uu(.2-e.angle),l=e.angle-c,u=e.omega+6*l,d=Math.exp(-6*r),f=e.twist||0,p=f+Uu(-f),m=f-p,h=(e.twistRate||0)+6*m;return{x:e.position.x+e.velocity.x*(1-Math.exp(-4*r))/4,y:i+(a+o*r)*s,vx:e.velocity.x*Math.exp(-4*r),vy:(o-7*(a+o*r))*s,angle:c+(l+u*r)*d,omega:(u-6*(l+u*r))*d,twist:p+(m+h*r)*d,twistRate:(h-6*(m+h*r))*d}}function md({loadModule:e,compileActor:t=async()=>{},yieldControl:n=()=>new Promise(e=>setTimeout(e,0)),onState:r=()=>{},activate:i}){let a=new Map,o=new Map,s,c=null,l=0,u={phase:`idle`,selectedCharacter:null,preparedCharacter:null,pendingPlay:!1,characterAssets:null,progress:0,error:null},d=e=>{u={...u,...e},r({...u})},f=e=>c?.intent.character===e,p=(e,t)=>{f(e)&&d(t)};async function m(r){if(a.has(r))return a.get(r);if(o.has(r))return o.get(r);let i=(async()=>{p(r,{phase:`module`,progress:.05});let i=await(s??(s=e()));p(r,{phase:`textures`,progress:.12});let o=await i.prepareCharacterSurfaces([r],{retryFailed:!0});if(p(r,{characterAssets:o}),o.loaded!==o.expected||o.failed?.length)throw Error(`Selected character textures unavailable`);p(r,{phase:`building`,progress:.35});let c=await i.createHeroAsync(r,{yieldControl:n,onProgress:e=>p(r,{phase:`building`,progress:.35+.45*Math.max(0,Math.min(1,e.progress||0))})});p(r,{phase:`compiling`,progress:.85}),await t(c,i,n);let l={actor:c,module:i,assets:o};return a.set(r,l),l})();o.set(r,i);try{return await i}catch(e){throw o.delete(r),s=null,e}}function h(e){let t=JSON.stringify(e);if(c?.key===t)return c.promise;let n=++l;c={key:t,token:n,intent:{...e},promise:null},d({phase:`module`,selectedCharacter:e.character,preparedCharacter:null,pendingPlay:!0,characterAssets:null,progress:0,error:null});let r=m(e.character).then(t=>c?.token===n?(i(t,{...e}),c=null,d({phase:`ready`,selectedCharacter:e.character,preparedCharacter:e.character,pendingPlay:!1,characterAssets:t.assets,progress:1,error:null}),t):null).catch(e=>(c?.token===n&&(c=null,d({phase:`error`,pendingPlay:!1,progress:0,error:e.message})),null));return c?.token===n&&(c.promise=r),r}function g(){l++,c=null,d({phase:`idle`,pendingPlay:!1,progress:0,error:null})}return{request:h,cancel:g,whenReady:()=>c?.promise||Promise.resolve(null),snapshot:()=>({...u}),preparedCount:()=>a.size}}function hd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Bn,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=gd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=gd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function gd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(s.isInterleavedBufferAttribute)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.`),null;if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.array.length}let o=new t(a),s=0;for(let t=0;t<e.length;++t)o.set(e[t].array,s),s+=e[t].array.length;let c=new An(o,n,r);return i!==void 0&&(c.gpuType=i),c}function _d(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var vd=new G;function yd(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;vd.copy(t),vd[r]=0,vd.normalize();let l=.5*o/(o+s),u=1-vd.angleTo(e)/c;return Math.sign(vd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var bd=class extends or{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new G,s=new G,c=new G(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new G,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=yd(p,s,`z`,`y`,i,n),d[a+1]=1-yd(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-yd(p,s,`z`,`y`,i,n),d[a+1]=1-yd(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-yd(p,s,`x`,`z`,i,e),d[a+1]=yd(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-yd(p,s,`x`,`z`,i,e),d[a+1]=1-yd(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-yd(p,s,`x`,`y`,i,e),d[a+1]=1-yd(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=yd(p,s,`x`,`y`,i,e),d[a+1]=1-yd(p,s,`y`,`x`,i,t)}}},xd=new Map,Sd=[],Cd=e=>{typeof document<`u`&&(document.documentElement.dataset.coastalTextures=e)};function wd(e){if(xd.has(e))return xd.get(e);Cd(`loading`);let t=new Ol,n=(n,r=!1)=>{let a,o=new Promise(e=>{a=e}),s=t.load(`./textures/coast/${e}-${n}.webp`,()=>a(!0),void 0,()=>a(!1));return s.colorSpace=r?M:``,s.wrapS=s.wrapT=i,s.anisotropy=4,Sd.push(o),s},r=n(`arm`),a={map:n(`albedo`,!0),normalMap:n(`normal`),roughnessMap:r,aoMap:r,aoMapIntensity:.55,normalScale:new U(e===`timber`?.65:.36,e===`timber`?.65:.36)};return xd.set(e,a),a}async function Td(){let e=await Promise.all(Sd);return Cd(e.every(Boolean)?`ready`:`fallback`),e.every(Boolean)}function Ed(e,t=2){let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let a=Math.abs(r.getX(e)),o=Math.abs(r.getY(e)),s=Math.abs(r.getZ(e));o>=a&&o>=s?(i[e*2]=n.getX(e)/t,i[e*2+1]=n.getZ(e)/t):a>s?(i[e*2]=n.getZ(e)/t,i[e*2+1]=n.getY(e)/t):(i[e*2]=n.getX(e)/t,i[e*2+1]=n.getY(e)/t)}return e.setAttribute(`uv`,new q(i,2)),e}function Dd(e,{warm:t=!1,worldCells:n=!1}={}){return e.onBeforeCompile=e=>{e.uniforms.coastRoomWarm={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      varying vec2 coastPane; varying vec3 coastWorld; varying vec3 coastNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      coastPane=uv; coastWorld=(modelMatrix*vec4(position,1.)).xyz;
      coastNormal=normalize(mat3(modelMatrix)*normal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 coastPane; varying vec3 coastWorld; varying vec3 coastNormal;
      uniform float coastRoomWarm;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 cn=normalize(coastNormal), eye=normalize(cameraPosition-coastWorld);
      vec2 pane=${n?`fract(vec2(abs(cn.x)>abs(cn.z)?coastWorld.z:coastWorld.x,coastWorld.y)/vec2(2.2,2.55))`:`coastPane`};
      vec2 parallax=abs(cn.z)>abs(cn.x)?eye.xy:eye.zy;
      vec2 room=pane-parallax*.115/max(.25,abs(dot(cn,eye)));
      float edge=min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y));
      float reveal=smoothstep(.015,.09,edge);
      float floorLine=smoothstep(.22,.24,room.y);
      vec3 interior=mix(vec3(.13,.13,.12),vec3(.27,.28,.26),floorLine);
      interior*=.56+.44*smoothstep(0.,.7,room.y);
      float curtain=(1.-smoothstep(.08,.22,room.x))+smoothstep(.80,.94,room.x);
      interior=mix(interior,vec3(.25,.27,.25)*(.82+.18*sin(room.x*170.)),clamp(curtain,0.,1.));
      float lamp=exp(-length((room-vec2(.72,.52))*vec2(10.,18.)));
      interior+=vec3(.45,.23,.07)*lamp*(.2+.8*coastRoomWarm);
      diffuseColor.rgb=mix(diffuseColor.rgb*.40,interior,reveal*.72);
      totalEmissiveRadiance+=vec3(.10,.052,.018)*lamp*coastRoomWarm;`)},e.customProgramCacheKey=()=>`coastal-interior-1-${Number(t)}-${Number(n)}`,e}function Od(){let e;if(typeof document<`u`){let t=document.createElement(`canvas`);t.width=512,t.height=1024;let n=t.getContext(`2d`);for(let e=1;e<25;e++){let t=e/25,r=(1-t)*1024,i=Math.sin(t*Math.PI)*238;for(let a of[-1,1]){let o=256+a*i,s=r+63+21*t,c=n.createLinearGradient(256,r,o,s);c.addColorStop(0,`#526a37`),c.addColorStop(.55,e%3?`#78904b`:`#839751`),c.addColorStop(1,`#a4a664`),n.fillStyle=c,n.beginPath(),n.moveTo(256,r-10),n.bezierCurveTo(256+a*i*.4,r+1,o-a*i*.13,s-20,o,s),n.bezierCurveTo(o-a*i*.22,s+5,256+a*i*.35,r+27,256,r+14),n.closePath(),n.fill(),n.strokeStyle=`rgba(195,197,130,.24)`,n.lineWidth=1.2,n.beginPath(),n.moveTo(256,r+1),n.quadraticCurveTo(256+a*i*.48,r+28,o,s),n.stroke()}}n.strokeStyle=`#96a45e`,n.lineWidth=5,n.beginPath(),n.moveTo(256,1024),n.lineTo(256,0),n.stroke();let r=n.getImageData(0,0,512,1024);for(let e=0;e<r.data.length;e+=4)r.data[e+3]||(r.data[e]=106,r.data[e+1]=128,r.data[e+2]=71);n.putImageData(r,0,0),e=new Es(t),e.colorSpace=M,e.anisotropy=4}let t={value:0},n=new Qc({color:16777215,map:e,roughness:.93,metalness:0,envMapIntensity:.58,emissive:2109967,emissiveIntensity:.12,side:2,alphaTest:e?.09:0,alphaToCoverage:!0});return n.userData.palmTime=t,n.onBeforeCompile=e=>{e.uniforms.coastPalmTime=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 palmWind;attribute vec3 palmTangent;attribute vec3 palmRoot;uniform float coastPalmTime;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      vec3 palmShift=vec3(sin(coastPalmTime*.83+palmWind.y)*.11,sin(coastPalmTime*1.17+palmWind.y)*.045,cos(coastPalmTime*.61+palmWind.y)*.08);
      vec3 palmSlope=palmTangent+2.*palmWind.x*palmShift;
      objectNormal=normalize(cross(vec3(palmWind.z,0.,palmWind.w),palmSlope));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float rootMask=smoothstep(-6.8,4.,palmRoot.y);
      vec3 rootShift=vec3(rootMask*rootMask*sin(coastPalmTime*.63+palmRoot.x*.035+palmRoot.z*.025)*.095,0.,rootMask*sin(coastPalmTime*.49+palmRoot.x*.047)*.045);
      transformed+=rootShift+palmShift*palmWind.x*palmWind.x;`)},n.customProgramCacheKey=()=>`coast-palm-frond-v2`,n}function kd(e,t){let n=[],r=[],i=[],a=[],o=[],s=[];for(let c=0;c<16;c++){let l=c*2.39996+.25*t(),u=3.4+t()*1.8,d=c<3,f=c>=3&&c<10,p=Math.cos(l),m=Math.sin(l),h=-m,g=p,_=n.length/3;for(let t=0;t<=14;t++){let c=t/14,v=u*c*(d?.55:1),y=d?3.2*c-1.1*c*c:Math.sin(c*Math.PI*.88)*(f?1.9:1.3)-c*c*(f?1.25:2.4),b=d?3.2-2.2*c:Math.cos(c*Math.PI*.88)*Math.PI*.88*(f?1.9:1.3)-2*c*(f?1.25:2.4),x=u*(d?.55:1);for(let t of[-1,1])n.push(e.x+p*v+h*1.02*t,e.y+y,e.z+m*v+g*1.02*t),r.push((t+1)/2,c),a.push(c,l+e.x*.11,h,g),o.push(p*x,b,m*x),s.push(e.x,e.y,e.z);if(t){let e=_+(t-1)*2,n=e+1,r=e+2,a=e+3;i.push(e,n,r,n,a,r)}}}let c=new Bn;return c.setAttribute(`position`,new q(n,3)),c.setAttribute(`uv`,new q(r,2)),c.setAttribute(`palmWind`,new q(a,4)),c.setAttribute(`palmTangent`,new q(o,3)),c.setAttribute(`palmRoot`,new q(s,3)),c.setIndex(i),c.computeVertexNormals(),c}var Ad=class extends Sl{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Id(e)}),this.register(function(e){return new Gd(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new qd(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new zd(e)}),this.register(function(e){return new Bd(e)}),this.register(function(e){return new Vd(e)}),this.register(function(e){return new Fd(e)}),this.register(function(e){return new Hd(e)}),this.register(function(e){return new Ld(e)}),this.register(function(e){return new Wd(e)}),this.register(function(e){return new Ud(e)}),this.register(function(e){return new Nd(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new Yd(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Wl.extractUrlBase(e);a=Wl.resolveURL(t,this.path)}else a=Wl.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Tl(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw Error(`THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".`)}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Xd){try{a[Md.KHR_BINARY_GLTF]=new $d(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Md.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Ef(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Md.KHR_MATERIALS_UNLIT:a[t]=new Pd;break;case Md.KHR_DRACO_MESH_COMPRESSION:a[t]=new ef(i,this.dracoLoader);break;case Md.KHR_TEXTURE_TRANSFORM:a[t]=new tf;break;case Md.KHR_MESH_QUANTIZATION:a[t]=new nf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function jd(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Md={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Nd=class{constructor(e){this.parser=e,this.name=Md.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],N);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ul(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Vl(s),o.distance=c;break;case`spot`:o=new Il(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o.decay=2,vf(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Pd=class{constructor(){this.name=Md.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],N),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,M))}return Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(i)}},Ld=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},Rd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],N)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,M)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},zd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},Bd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(o[0],o[1],o[2],N),Promise.all(i)}},Vd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(o[0],o[1],o[2],N),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,M)),Promise.all(i)}},Ud=class{constructor(e){this.parser=e,this.name=Md.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},Wd=class{constructor(e){this.parser=e,this.name=Md.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:$c}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},Gd=class{constructor(e){this.parser=e,this.name=Md.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Kd=class{constructor(e){this.parser=e,this.name=Md.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: WebP required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src=`data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA`,t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qd=class{constructor(e){this.parser=e,this.name=Md.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: AVIF required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=`,t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Jd=class{constructor(e){this.name=Md.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Yd=class{constructor(e){this.name=Md.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==sf.TRIANGLES&&e.mode!==sf.TRIANGLE_STRIP&&e.mode!==sf.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new At,n=new G,a=new et,s=new G(1,1,1),c=new ss(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new $o(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);tn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Xd=`glTF`,Zd=12,Qd={JSON:1313821514,BIN:5130562},$d=class{constructor(e){this.name=Md.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zd),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xd)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Zd,i=new DataView(e,Zd),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Qd.JSON){let r=new Uint8Array(e,Zd+a,t);this.content=n.decode(r)}else if(r===Qd.BIN){let n=Zd+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ef=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Md.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=ff[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=ff[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=cf[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,N,n)})})}},tf=class{constructor(){this.name=Md.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0?e:(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0,e)}},nf=class{constructor(){this.name=Md.KHR_MESH_QUANTIZATION}},rf=class extends al{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},af=new et,of=class extends rf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return af.fromArray(i).normalize().toArray(i),i}},sf={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lf={9728:s,9729:u,9984:c,9985:d,9986:l,9987:f},uf={33071:a,33648:o,10497:i},df={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ff={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},pf={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},mf={CUBICSPLINE:void 0,LINEAR:S,STEP:x},hf={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function gf(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Qc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function _f(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function vf(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function yf(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function bf(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function xf(e){let t,n=e.extensions&&e.extensions[Md.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Sf(n.attributes):e.indices+`:`+Sf(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Sf(e.targets[n]);return t}function Sf(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Cf(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function wf(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:`image/png`}var Tf=new At,Ef=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,i=-1;typeof navigator<`u`&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf(`Firefox`)>-1,i=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),this.textureLoader=typeof createImageBitmap>`u`||n||r&&i<98?new Ol(this.options.manager):new Gl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tl(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return _f(i,a,r),vf(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Md.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Wl.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=df[r.type],t=cf[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new An(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=df[r.type],o=cf[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Fo(f,u/s),t.cache.add(n,c)),p=new Lo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new An(f,a,d);if(r.sparse!==void 0){let t=df.SCALAR,n=cf[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new An(p.array.slice(),p.itemSize,p.normalized));for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=lf[n.magFilter]||1006,t.minFilter=lf[n.minFilter]||1008,t.wrapS=uf[n.wrapS]||1e3,t.wrapT=uf[n.wrapT]||1e3,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Je(e);t.needsUpdate=!0,n(t)}),t.load(Wl.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),e.userData.mimeType=a.mimeType||wf(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Md.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Md.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Md.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ys,xn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new cs,xn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Qc}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Md.KHR_MATERIALS_UNLIT]){let e=r[Md.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],N),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,M)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||hf.OPAQUE;if(l===hf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===hf.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Sn&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Sn&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Sn){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],N)}return i.emissiveTexture!==void 0&&a!==Sn&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,M)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),vf(n,i),t.associations.set(n,{materials:e}),i.extensions&&_f(r,n,i),n})}createUniqueName(e){let t=au.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Md.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Of(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=xf(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Md.KHR_DRACO_MESH_COMPRESSION]?i(o):Of(new Bn,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?gf(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===sf.TRIANGLES||u.mode===sf.TRIANGLE_STRIP||u.mode===sf.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new qo(l,f):new J(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===sf.TRIANGLE_STRIP?d.geometry=_d(d.geometry,1):u.mode===sf.TRIANGLE_FAN&&(d.geometry=_d(d.geometry,2));else if(u.mode===sf.LINES)d=new _s(l,f);else if(u.mode===sf.LINE_STRIP)d=new ms(l,f);else if(u.mode===sf.LINE_LOOP)d=new vs(l,f);else if(u.mode===sf.POINTS)d=new ws(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&bf(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),vf(d,i),u.extensions&&_f(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&_f(r,c[0],i),c[0];let l=new To;i.extensions&&_f(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new gr(H.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Vr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vf(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new At;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Qo(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],r=e[1],a=e[2],o=e[3],s=e[4],c=[];for(let e=0,i=t.length;e<i;e++){let i=t[e],l=r[e],u=a[e],d=o[e],f=s[e];if(i===void 0)continue;i.updateMatrix&&i.updateMatrix();let p=n._createAnimationTracks(i,l,u,d,f);if(p)for(let e=0;e<p.length;e++)c.push(p[e])}return new _l(i,void 0,c)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Tf)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Jo:t.length>1?new To:t.length===1?t[0]:new tn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),vf(o,i),i.extensions&&_f(n,o,i),i.matrix!==void 0){let e=new At;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);return r.associations.has(o)||r.associations.set(o,{}),r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new To;n.name&&(i.name=r.createUniqueName(n.name)),vf(i,n),n.extensions&&_f(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof xn||e instanceof Je)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];pf[i.path]===pf.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(pf[i.path]){case pf.weights:c=fl;break;case pf.rotation:c=ml;break;case pf.position:case pf.scale:c=gl;break;default:switch(n.itemSize){case 1:c=fl;break;default:c=gl}}let l=r.interpolation===void 0?S:mf[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+pf[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Cf(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ml?of:rf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Df(e,t,n){let r=t.attributes,i=new rt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=Cf(cf[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Cf(cf[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new xt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Of(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=ff[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ze.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ze.workingColorSpace}" not supported.`),vf(e,t),Df(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:yf(e,t.targets,n)})}function kf(e,t){let n=new To;return n.name=`native-coastal-facades`,e.add(n),document.documentElement.dataset.coastalFacade=`loading`,{group:n,ready:new Ad().loadAsync(`./models/coastal-facade/facade-modules.glb`).then(e=>{let r=new Map(e.scene.children.map(e=>[e.name,e]));e.scene.updateMatrixWorld(!0);let i=new Map,a=new Map,o=new At,s=new At,c=0,l=0;for(let e of t)for(let t=0;t<e.rows;t++)for(let n=0;n<e.cols;n++){let u=t===0&&n===Math.floor(e.cols/2)?`bay_entry`:(t+n+e.index)%3==0?`bay_double_window`:`bay_large_window`,d=r.get(u);if(!d)throw Error(`Missing coastal module ${u}`);let f=e.x-e.cols*1.5+(n+1)*3,p=-7.95+t*3+.025,m=e.z+e.depth/2+.27;s.makeTranslation(f,p,m),d.traverse(t=>{if(!t.isMesh)return;let n=t.material.name;if(!a.has(n)){let e=t.material.clone();e.vertexColors=!0,e.envMapIntensity=.85,e.normalScale&&e.normalScale.multiplyScalar(.65),e.name=`Native coastal ${n}`,a.set(n,e),i.set(n,[])}o.multiplyMatrices(s,t.matrixWorld);let r=t.geometry.clone().applyMatrix4(o);for(let e of Object.keys(r.attributes))[`position`,`normal`,`uv`,`uv1`,`uv2`,`uv3`,`tangent`].includes(e)||r.deleteAttribute(e);let c=r.attributes.position.count,u=n.includes(`plaster`)?e.colour:new K(1,1,1),d=new Float32Array(c*3);for(let e=0;e<c;e++)u.toArray(d,e*3);r.setAttribute(`color`,new q(d,3)),i.get(n).push(r),l+=(r.index?.count||c)/3}),c++}for(let[e,t]of i){let r=hd(t,!1);if(!r)throw Error(`Coastal facade attributes do not match`);let i=new J(r,a.get(e));i.name=e,i.receiveShadow=!0,n.add(i);for(let e of t)e.dispose()}return e.scene.traverse(e=>{e.isMesh&&e.geometry.dispose()}),n.userData.asset={bays:c,triangles:l,draws:n.children.length,photographicTextures:6},document.documentElement.dataset.coastalFacade=`ready`,!0}).catch(e=>(document.documentElement.dataset.coastalFacade=`fallback`,console.warn(`Coastal facade fallback`,e.message),!1))}}function Af(e,t){let n=new To;n.name=`CoastalCity`,n.position.z=-6,e.add(n);let r=new or(1,1,1),i=new ac(1,1,1,12),a=new ac(1,1,1,20),o=new At,s=new G,c=new et,l=new G,u=39017,d=()=>(u=u*1664525+1013904223>>>0,u/4294967296),f=(e,t={})=>new Qc({color:e,roughness:.76,...t}),p={ivory:f(`#f3debf`),blush:f(`#cd8291`),mint:f(`#8abfb0`),peach:f(`#da9e7b`),white:f(`#ddd9cc`),dark:f(`#25383d`),glass:Dd(new $c({color:`#66868a`,metalness:.08,roughness:.18,clearcoat:.65,clearcoatRoughness:.14,envMapIntensity:1.05})),facade:Dd(new $c({color:`#55777b`,metalness:.08,roughness:.19,clearcoat:.65,envMapIntensity:1.05}),{worldCells:!0}),gold:f(`#bdaa78`,{metalness:.5,roughness:.4}),window:Dd(f(`#bdad8b`,{emissive:`#ffbd73`,emissiveIntensity:.1,roughness:.34}),{warm:!0}),neonPink:f(`#ffa0bd`,{emissive:`#f35598`,emissiveIntensity:1.25}),neonCyan:f(`#8de2dc`,{emissive:`#4cbcaf`,emissiveIntensity:.85}),trunk:f(`#8b7458`),trunkLight:f(`#af8c65`),leaf:f(`#315d48`,{side:2}),frond:Od(),leafLight:f(`#5c8250`,{side:2}),asphalt:f(`#323d49`),curb:f(`#cebd9e`),roadMark:f(`#e7cda0`),tire:f(`#18262c`),metal:f(`#b4bfc0`,{metalness:.7,roughness:.3}),carGlass:f(`#1c4351`,{metalness:.5,roughness:.17}),headlight:f(`#fff1be`,{emissive:`#ffdda4`,emissiveIntensity:1.1})};for(let e of[p.ivory,p.blush,p.mint,p.peach,p.white])Object.assign(e,wd(`stucco`)),e.userData.coastMetres=3.2;Object.assign(p.curb,wd(`stone`)),p.curb.userData.coastMetres=2.5;let m=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,12,64,64,64);n.addColorStop(0,`rgba(17,29,36,.48)`),n.addColorStop(.5,`rgba(17,29,36,.26)`),n.addColorStop(1,`rgba(17,29,36,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),m=new Es(e)}p.contact=new Sn({color:16777215,map:m,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let h=new jr(1,1),g=[`#48727a`,`#c07770`,`#7499a7`,`#a59c80`,`#6b7189`].map(e=>new $c({color:e,metalness:.5,roughness:.23,clearcoat:1})),_=t.map((e,t)=>{let r=new To;return r.name=`coastal-district-${t}`,n.add(r),{group:r,batches:new Map,min:e.x0-18,max:e.x1+18}});function v(e,t,n,r,i,a,u=1,d=1,f=1,p=null){s.set(r,i,a),l.set(u,d,f),c.setFromEuler(p||new Bt),o.compose(s,c,l);let m=t.clone().applyMatrix4(o);n.userData.coastMetres&&Ed(m,n.userData.coastMetres),e.batches.has(n)||e.batches.set(n,[]),e.batches.get(n).push(m)}let y=(e,t,n,i,a,o,s,c,l=null)=>v(e,r,t,n,i,a,o,s,c,l),b=(e,t,n,r,a,o,s,c=1)=>v(e,i,t,n,r,a,o,s,o*c),x=(e,t,n,r,i,a,o,s)=>{let c=new bd(a,o,s,2,.1);v(e,c,t,n,r,i),c.dispose()},S=-7.95,C=[],w=[],T=(e,t,n,r,i)=>v(e,h,p.contact,t,-7.890000000000001,n,r*1.65,i*1.65,1,new Bt(-Math.PI/2,0,0));function E(e,t,n,r,i,a,o){let s=Math.max(2,Math.floor(a/2.5)),c=a/s,l=i/o;for(let i of[-1,1])for(let u=0;u<o;u++)for(let o=0;o<s;o++){let s=t+i*(r/2+.025),d=n-a/2+c*(o+.5),f=-5.59+u*l,m=Math.min(1.35,l*.62),h=c*.58;y(e,p.dark,s,f,d,.045,m+.16,h+.2),y(e,(u+o)%5==1?p.window:p.glass,s+i*.031,f,d,.035,m,h);for(let t of[-1,1])y(e,p.white,s+i*.1,f,d+t*(h/2+.045),.2,m+.2,.075);y(e,p.ivory,s+i*.14,f-m/2-.075,d,.32,.1,h+.26),y(e,p.ivory,s+i*.17,f+m/2+.075,d,.38,.12,h+.3),y(e,p.dark,s+i*.055,f,d,.035,m,.035)}}function D(e,t,n,r,i,a){T(e,t,n,r+2,11),C.push({x:t,y:S+i/2,z:n,w:r,h:i,d:9}),y(e,p.ivory,t,-6.15,n,r+3,3.6,12),y(e,p.facade,t,S+i/2+2,n,r,i,9);let o=Math.floor(i/2.55);for(let a=1;a<o;a++){let s=-5.95+a*i/o;y(e,p.white,t,s,n+9/2+.08,r+.16,.12,.2),y(e,p.white,t-r/2-.06,s,n,.16,.12,9),y(e,p.white,t+r/2+.06,s,n,.16,.12,9)}for(let a=0;a<=5;a++)y(e,p.gold,t-r/2+r/5*a,-5.95+i*.5,n+9/2+.17,.055,i,.08);for(let a=0;a<o;a++)for(let s=0;s<5;s++)d()>.74&&y(e,p.window,t-r*.4+s*r/5,-4.85+a*i/o,n+9/2+.08,r*.15,1.45,.045);for(let s of[-1,1]){for(let a=1;a<4;a++)y(e,p.gold,t+s*(r/2+.08),-5.95+i*.5,n-9/2+9*a/4,.08,i,.055);for(let c=0;c<o;c++)for(let l=0;l<4;l++)(c*7+l*3+a)%9==1&&y(e,p.window,t+s*(r/2+.05),-4.85+c*i/o,n-3.375+l*9/4,.045,1.45,9*.18)}y(e,p.ivory,t,S+i+2.2,n,r+1,.38,10),y(e,p.dark,t+.9,S+i+3.1,n-1,r*.66,1.45,5.58),y(e,a%2?p.neonPink:p.neonCyan,t,S+i+2.46,n+9/2+.35,r+.4,.06,.06)}function O(e,t,n,r,i,a,o){let s=r*3,c=i*3,l=7.5,u=o%2==1;T(e,t,n,s,l),C.push({x:t,y:S+c/2,z:n,w:s,h:c,d:l}),x(e,a,t,S+c/2,n,s+.12,c,l),w.push({x:t,z:n,cols:r,rows:i,depth:l,index:o,colour:a.color.clone().lerp(new K(1,1,1),.3)}),E(e,t,n,s,c-2,l,i);for(let r of[-1,1])y(e,p.ivory,t+r*(s/2+.13),S+c/2,n+l/2+.13,.22,c,.28);if(y(e,p.ivory,t,S+c+.16,n,s+.65,.32,8.1),u){for(let a=1;a<i;a++){let i=S+a*3;y(e,p.ivory,t,i-.08,n+l/2+.68,s+.35,.16,1.55),y(e,p.dark,t,i+.82,n+l/2+1.4,s+.15,.055,.055);for(let a=0;a<=r*3;a++)y(e,p.metal,t-s/2+a*s/(r*3),i+.42,n+l/2+1.4,.025,.81,.025)}for(let r=0;r<5;r++)y(e,p.gold,t-s*.36+r*s*.18,S+c+1.52,n+.7,.065,.085,3.6);for(let r of[-1,1])y(e,p.gold,t+r*s*.36,S+c+.82,n+2.2,.065,1.4,.065)}else{b(e,a,t-s*.42,S+c/2,n-1.7,1.2,c,1.08),y(e,a,t,S+c+.85,n-1,s*.62,1.4,l*.62),y(e,p.ivory,t,S+c+1.6,n-1,s*.66,.16,l*.67);for(let r of[-1,1])y(e,p.neonCyan,t+r*(s/2+.15),S+c*.55,n+l/2+.29,.035,c*.7,.045)}}let k=[p.ivory,p.blush,p.mint,p.peach];t.forEach((e,t)=>{let n=_[t],r=e.x1-e.x0;[...t===0?[-104,-78,-52,-28].map(t=>e.x0+t):[],e.x0-12,e.x0+r*.34,e.x0+r*.79].forEach((e,r)=>{let i=-39-r%2*13;O(n,e,i,r%3==1?4:3,t===2&&r%2==0?2:3+r%2,k[(r+t)%4],r+t)});for(let i=0;i<2;i++)D(n,e.x0+r*(i+.25)/2,-112-d()*46,6+d()*4,26+d()*22,i+t);let i=e.x0-(t===0?130:0),a=e.x1-i,o=(i+e.x1)/2;y(n,p.curb,o,-8.120000000000001,-26,a+2,.35,17),y(n,p.asphalt,o,-7.925,-26,a+2,.035,8.2);for(let e of[-30.1,-21.9])y(n,p.white,o,-7.8950000000000005,e,a,.035,.09);for(let t=i;t<e.x1;t+=5.6)y(n,p.roadMark,t+1.25,-7.890000000000001,-26,2.5,.035,.1);for(let t=i;t<e.x1;t+=3.8)y(n,p.white,t,-7.932,-19.3,.025,.025,3.3)});function A(e,t,n,r,i=1){let a=new Fs([new G(t,S,n),new G(t+i*.1,S+r*.35,n+.12),new G(t+i*.55,S+r*.76,n+.32),new G(t+i,S+r,n+.5)]),o=new Xc(a,12,.17,7,!1);v(e,o,p.trunk,0,0,0),o.dispose();for(let t=0;t<12;t++){let n=a.getPoint(.15+t*.065);b(e,p.trunkLight,n.x,n.y,n.z,.18,.055)}let s=a.getPoint(1),c=kd(s,d);v(e,c,p.frond,0,0,0),c.dispose(),b(e,p.trunkLight,s.x,s.y-.24,s.z,.37,.8),b(e,p.ivory,t,-7.8500000000000005,n,.72,.2),b(e,p.leafLight,t,-7.72,n,.62,.15)}t.forEach((e,t)=>{let n=_[t];for(let r=e.x0-(t===0?116:6);r<e.x1+4;r+=22.5)A(n,r,-20.5,9.2+d()*2.9,(d()-.5)*2.6),Math.round(r)%3!=0&&A(n,r+8.5,-40,10+d()*3.5,(d()-.5)*3);for(let r=e.x0+(t===0?-105:7);r<e.x1;r+=18){y(n,p.trunk,r,-7.25,-18.8,2.9,.16,.65),y(n,p.trunk,r,-6.9,-19.15,2.9,.65,.12);for(let e of[-1,1])y(n,p.dark,r+e*1.05,-7.63,-18.8,.12,.6,.55);b(n,p.dark,r+5,-4.550000000000001,-20.8,.07,6.8),y(n,p.gold,r+5.55,-1.1500000000000004,-20.8,1.2,.1,.09),y(n,p.headlight,r+6,-1.25,-20.8,.42,.12,.4)}});let j=new Jc(1,9,6);function M(e,t,n,r,i=[p.ivory,p.blush]){b(e,p.gold,t,-6.6,n,.035,2.7);let a=[[],[]];for(let i=0;i<12;i++){let o=i*Math.PI/6,s=(i+1)*Math.PI/6;a[i%2].push(0,.43,0,Math.cos(s)*r,0,Math.sin(s)*r,Math.cos(o)*r,0,Math.sin(o)*r);let c=new ac(.012,.012,Math.hypot(r,.43),4),l=new G(Math.cos(o)*r*.5,.215,Math.sin(o)*r*.5),u=new G(Math.cos(o)*r,-.43,Math.sin(o)*r).normalize(),d=new Bt().setFromQuaternion(new et().setFromUnitVectors(new G(0,1,0),u));v(e,c,p.gold,t+l.x,-5.25+l.y,n+l.z,1,1,1,d),c.dispose()}a.forEach((r,a)=>{let o=new Bn;o.setAttribute(`position`,new q(r,3)),o.setAttribute(`uv`,new q(new Float32Array(r.length/3*2),2)),o.computeVertexNormals(),v(e,o,i[a],t,-5.25,n),o.dispose()}),v(e,j,p.gold,t,-4.79,n,.065,.08,.065)}function N(e,t,n,r){let i=new Bt(0,r,0),a=new et().setFromEuler(i),o=(r,o,s,c,l,u,d)=>{let f=new G(o,s,c).applyQuaternion(a);y(e,r,t+f.x,S+f.y,n+f.z,l,u,d,i)};o(p.trunkLight,0,.47,0,.56,.09,.57),o(p.mint,0,.85,-.25,.56,.52,.075);for(let e of[-1,1])for(let t of[-1,1])o(p.gold,e*.23,.23,t*.23,.035,.46,.035)}function P(e,t,n){y(e,p.trunk,t,-7.65,n,.9,.57,.68);for(let r=0;r<3;r++)for(let i of[-1,1])y(e,p.trunkLight,t,-7.83+r*.18,n+i*.35,.96,.1,.035);for(let r of[-1,1])y(e,p.ivory,t+r*.4,-7.65,n+.38,.04,.56,.035);for(let r=0;r<3;r++)v(e,j,p.metal,t-.26+r*.25,-7.34,n+(r%2?-.06:.07),.09,.045,.27,new Bt(0,(r-1)*.28,0))}t.forEach((e,t)=>{let n=_[t],r=e.x0+10,i=-18.3;if(t===0){y(n,p.trunk,r,-7.18,i,2.7,.16,1.05),y(n,p.dark,r,-7.59,i,2.3,.64,.78);for(let e of[-1,1])b(n,p.gold,r+e*1.35,-6.62,-18.6,.035,2.66);for(let e=0;e<8;e++)y(n,e%2?p.ivory:p.mint,r-1.4+e*.4,-5.27,i,.4,.12,1.9,new Bt(.1,0,0));for(let e=0;e<8;e++)v(n,j,e%2?p.ivory:p.mint,r-1.4+e*.4,-5.37,-17.34,.2,.15,.035);y(n,p.metal,r,-7.0600000000000005,i,2.5,.035,.93),P(n,r-1.8,-18),P(n,r+1.8,-18);let e=new Yc(.27,.075,6,16);v(n,e,p.ivory,r+1.35,-6.33,-18.57),e.dispose(),T(n,r,i,4.8,2.4)}else if(t===1)for(let e=0;e<2;e++){let t=r+e*5.8;M(n,t,i,1.45,[p.ivory,p.peach]),b(n,p.gold,t,-7.55,i,.05,.8),b(n,p.white,t,-7.11,i,.64,.09);for(let e of[-1,1])N(n,t+e*1,i,e>0?-Math.PI/2:Math.PI/2);b(n,p.ivory,t+.19,-7.01,-18.18,.065,.13),b(n,p.gold,t-.18,-7.04,-18.400000000000002,.075,.03),T(n,t,i,2.9,2.7)}else if(t===2){for(let e of[-1,1])y(n,p.trunk,r+e*1.8,-7.12,i,.09,1.65,.09);y(n,p.trunk,r,-6.550000000000001,i,3.8,.09,.1);for(let e=0;e<3;e++){let t=r+(e-1)*1.05,i=new Bt(-.19,0,(e-1)*.09);v(n,j,[p.mint,p.blush,p.peach][e],t,-6.7,-18.05,.32,1.22,.075,i),y(n,p.ivory,t,-6.7,-17.965,.075,2.15,.012,i),y(n,p.gold,t+.15,-7.470000000000001,-18.01,.025,.22,.13,i)}b(n,p.trunkLight,r+2.5,-7.57,i,.35,.7),v(n,j,p.ivory,r+2.5,-7.19,i,.36,.08,.36),M(n,r+5,-18.55,1.7,[p.mint,p.ivory]),N(n,r+5,-17.900000000000002,.2),T(n,r+1.5,i,5.2,2.3)}else{y(n,p.blush,r,-7.15,i,1.9,1.1,1),y(n,p.ivory,r,-6.550000000000001,i,2,.13,1.12);for(let e of[-1,1]){let t=new Yc(.36,.045,6,16);v(n,t,p.dark,r+e*.65,-7.5600000000000005,-17.73),t.dispose(),v(n,a,p.metal,r+e*.65,-7.5600000000000005,-17.73,.12,.035,.12,new Bt(Math.PI/2,0,0)),b(n,p.gold,r+e*.89,-6.15,-18.66,.027,1)}for(let e=0;e<7;e++)y(n,e%2?p.blush:p.ivory,r-.99+e*.33,-5.59,i,.33,.1,1.55);let e=new oc(.13,.35,8);v(n,e,p.trunkLight,r,-6.3100000000000005,i,.9,1,.9,new Bt(0,0,Math.PI)),e.dispose(),v(n,j,p.ivory,r,-6.07,i,.19,.19,.19),v(n,j,p.peach,r+.04,-5.9,i,.16,.16,.16),T(n,r,i,2.9,1.7)}for(let e=0;e<3;e++){let t=r+9+e*1.1;b(n,p.ivory,t,-7.67,-18.7,.36,.54),v(n,j,p.leaf,t,-7.3,-18.7,.36,.25,.36);for(let e=0;e<4;e++)v(n,j,e%2?p.blush:p.peach,t+Math.sin(e*2.4)*.22,-7.09+e%2*.055,-18.7+Math.cos(e*2.4)*.22,.07,.055,.07)}}),j.dispose();let F=new sc;[[-2.3,.32],[2.3,.32],[2.25,.78],[1.25,.93],[.72,1.45],[-.82,1.45],[-1.45,.94],[-2.25,.8]].forEach(([e,t],n)=>n?F.lineTo(e,t):F.moveTo(e,t)),F.closePath();let I=new Uc(F,{depth:1.65,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.07,bevelThickness:.04});I.translate(0,0,-.825);let L=new sc;L.moveTo(-1.3,.98),L.lineTo(-.77,1.47),L.lineTo(.68,1.47),L.lineTo(1.2,.98),L.closePath();let R=new Uc(L,{depth:1.38,bevelEnabled:!1});R.translate(0,.015,-.69);let ee=new ac(.35,.35,.18,10);ee.rotateX(Math.PI/2);function te(e,t,n,i,a=0){T(e,t,n,3.5,1.15);let o=new Bt(0,a,0),s=new et().setFromEuler(o),c=(r,i,a,c,l,u=1,d=1,f=1)=>{let p=new G(a,c,l).applyQuaternion(s);v(e,r,i,t+p.x,S+p.y,n+p.z,u,d,f,o)};c(I,g[i%g.length],0,0,0),c(R,p.carGlass,0,0,0);for(let e of[-1.45,1.4])for(let t of[-.86,.86])c(ee,p.tire,e,.38,t);for(let e of[-1,1])c(r,p.metal,e*2.27,.47,0,.12,.13,1.65);for(let e of[-.52,.52])c(r,p.headlight,2.3,.73,e,.08,.17,.31)}t.forEach((e,t)=>{for(let n=0;n<4;n++)te(_[t],e.x0+7+n*(e.x1-e.x0-12)/4,-32.7,t,-.12)});let ne=new Jc(1,8,6);t.forEach((e,t)=>{let n=_[t];for(let t=0;t<9;t++){let t=e.x0+4+d()*(e.x1-e.x0-8),r=-38-d()*13;b(n,p.trunk,t,-7.885,r,1.2,.12,1.45);for(let e=0;e<3;e++)v(n,ne,e%2?p.leaf:p.leafLight,t+(e-1)*.65,-7.45+d()*.22,r+(d()-.5)*.5,.64,.46,.6);let i=[];for(let e=0;e<9;e++){let n=e*Math.PI*2/9,a=Math.cos(n),o=Math.sin(n),s=-o,c=a;i.push(t+s*.08,-7.8500000000000005,r+c*.08,t+a*.58+s*.11,-7.37,r+o*.58+c*.11,t+a*1.05,-7.63,r+o*1.05),i.push(t+s*.08,-7.8500000000000005,r+c*.08,t+a*1.05,-7.63,r+o*1.05,t+a*.58-s*.11,-7.4,r+o*.58-c*.11)}let a=new Bn;a.setAttribute(`position`,new q(i,3)),a.computeVertexNormals(),a.setAttribute(`uv`,new q(new Float32Array(i.length/3*2),2)),v(n,a,p.leafLight,0,0,0),a.dispose()}});let re={value:0};for(let[e,t]of[[p.leaf,!0],[p.leafLight,!0],[p.trunk,!1],[p.trunkLight,!1]])e.onBeforeCompile=e=>{e.uniforms.uCoastalWind=re,e.vertexShader=`uniform float uCoastalWind;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float heightMask=smoothstep(-6.8,4.0,position.y);
        float breath=sin(uCoastalWind*.63+position.x*.035+position.z*.025);
        transformed.x+=heightMask*heightMask*breath*${t?`.22`:`.095`};
        transformed.z+=heightMask*sin(uCoastalWind*.49+position.x*.047)*${t?`.13`:`.045`};
        ${t?`transformed.y+=heightMask*sin(uCoastalWind*1.7+position.x*.7+position.z*.5)*.035;`:``}
      `)},e.customProgramCacheKey=()=>t?`coastal-foliage-wind-v1`:`coastal-trunk-wind-v1`;let z=0,ie=new Map;for(let e of _){for(let[t,n]of e.batches)ie.has(t)||ie.set(t,[]),ie.get(t).push(...n);e.batches.clear()}for(let[e,t]of ie){let r=t.map(e=>e.index?e.toNonIndexed():e),i=hd(r,!1);if(!i)throw Error(`Coastal city geometry attributes do not match`);let a=new J(i,e);a.castShadow=!1,a.receiveShadow=!0,n.add(a),z++;for(let e of new Set([...t,...r]))e.dispose()}let ae=new ss(r,new Sn({colorWrite:!1,depthWrite:!1}),C.length);ae.name=`coastal-building-shadow-proxies`,ae.castShadow=!0,ae.frustumCulled=!1;let B=new tn;C.forEach((e,t)=>{B.position.set(e.x,e.y,e.z),B.scale.set(e.w,e.h,e.d),B.updateMatrix(),ae.setMatrixAt(t,B.matrix)}),n.add(ae);let oe=new ss(I,g[0],14),se=new ss(R,p.carGlass,14),ce=new ss(ee,p.tire,56),le=new ss(r,p.headlight,28),ue=new ss(r,new Qc({color:15096149,emissive:14689569,emissiveIntensity:1.3,roughness:.45}),28);for(let e of[oe,se,ce,le,ue])e.frustumCulled=!1,n.add(e);for(let e=0;e<14;e++)oe.setColorAt(e,new K([`#b8d5cf`,`#db8a88`,`#c1c6d5`,`#dfc69b`][e%4]));let V=t[0].x0-130,de=t[t.length-1].x1+25-V,fe=[];t.forEach((e,t)=>{let n=e.x1-e.x0;for(let r=0;r<8;r++)fe.push({id:fe.length,w:t,a:e.x0+4+r%2*.85,b:e.x1-5+r%2*.85,z:r<6?-17.82-r%2*.36:-19.7,speed:.72+r%3*.13,phase:r<4?r*.5+t*4:6+r*4,still:r>=6,standX:e.x0+n*.4+(r-6)*.9,scale:.89+d()*.2,skin:d(),x:0,gait:0,pauseOffset:0,cheerUntil:-1,cheerBlend:0,cheerEvent:0,heading:null,lookX:0,lookZ:24})});let pe=fe.length,me=new Qc({color:16777215,roughness:.83}),he=new Qc({color:16777215,roughness:.9}),ge=new Qc({color:16777215,roughness:.87}),_e=new ss(ne,me,pe*7),ve=new ss(new ac(.19,.155,.56,8),he,pe),ye=new ss(r,ge,pe*5),be=new ss(new rc(.12,.07,3,8),me,pe),xe=new ss(new Jc(.127,8,6,0,Math.PI*2,0,Math.PI*.63),new Qc({color:16777215,roughness:.9}),pe),Se=new ss(ne,new Qc({color:2503740,roughness:.84}),pe*2),Ce=new ss(r,new Qc({color:9596490,roughness:.75}),pe),we=new ss(h,p.contact,pe),Te=[_e,ve,ye,be,xe,Se,Ce,we];for(let e of Te)e.frustumCulled=!1,e.castShadow=!1,n.add(e);let Ee=[11890023,5406353,13878946,7510150,11509941,13803629],De=[3361109,5133911,7629659,3626860],Oe=[15778716,12947305,9657411,14986633];fe.forEach((e,t)=>{let n=new K(Oe[Math.floor(e.skin*Oe.length)]);be.setColorAt(t,n);for(let e=0;e<7;e++)_e.setColorAt(t*7+e,n);ve.setColorAt(t,new K(Ee[t%Ee.length])),xe.setColorAt(t,new K([4799024,3025192,11110480,7557437][t%4]));for(let e=0;e<5;e++)ye.setColorAt(t*5+e,new K(De[t%4]))});let U=new tn,W=new tn,ke=new et,Ae=new G(0,1,0),je=new G,Me=new G,Ne=0,Pe=0,Fe=[];function Ie(e,t,n,r,i,a,o,s,c,l=0){je.set(r,i,a).multiplyScalar(n.scale).applyQuaternion(ke),W.position.set(n.x+je.x,S+je.y,n.z+je.z),W.quaternion.copy(ke),l&&W.rotateX(l),W.scale.set(o*n.scale,s*n.scale,c*n.scale),W.updateMatrix(),e.setMatrixAt(t,W.matrix)}function Le(e,t,n,r,i,a,o){je.copy(r).add(i).multiplyScalar(.5),Me.copy(i).sub(r);let s=Me.length(),c=new et().setFromUnitVectors(Ae,Me.normalize()),l=je.clone().multiplyScalar(n.scale).applyQuaternion(ke);W.position.set(n.x+l.x,S+l.y,n.z+l.z),W.quaternion.copy(ke).multiply(c),W.scale.set(a*n.scale,s*(e===_e?.5:1)*n.scale,(o||a)*n.scale),W.updateMatrix(),e.setMatrixAt(t,W.matrix)}function Re(e,t,n){for(let r of fe){let i=n.mode===`playing`&&e<r.cheerUntil;r.cheerBlend+=(+!!i-r.cheerBlend)*(1-Math.exp(-t*8)),i&&(r.pauseOffset+=t);let a=(r.b-r.a)/r.speed,o=3.2,s=a*2+o*2,c=((e-r.pauseOffset+r.phase)%s+s)%s,l=!r.still,u=1;r.still?(r.x=r.standX,l=!1,u=r.id%2?-.18:.18):c<a?r.x=r.a+c*r.speed:c<a+o?(r.x=r.b,l=!1,u=-1):c<a*2+o?(r.x=r.b-(c-a-o)*r.speed,u=-1):(r.x=r.a,l=!1),i&&(l=!1);let d=Math.abs(r.x-Ne)>100,f=r.scale;d&&(r.scale=0);let p=l?Math.sin((e-r.pauseOffset+r.phase)*5.2*r.speed):Math.sin(e*.9+r.id)*.025;r.gait+=(p-r.gait)*(1-Math.exp(-t*16));let m=r.gait,h=r.still?r.id%2?-Math.PI/2:Math.PI/2:u>0?Math.PI/2:-Math.PI/2;i&&(h=Math.atan2(r.lookX-r.x,r.lookZ-r.z)),Number.isFinite(r.heading)?r.heading+=Math.atan2(Math.sin(h-r.heading),Math.cos(h-r.heading))*(1-Math.exp(-t*6)):r.heading=h,ke.setFromAxisAngle(Ae,r.heading);let g=l?Math.abs(m)*.028:0;Ie(we,r.id,r,0,.065,0,.58,.4,1,-Math.PI/2),Ie(ve,r.id,r,0,1.03+g,0,1,1,1),Ie(ye,r.id*5,r,0,.73+g,0,.31,.18,.23),Ie(be,r.id,r,0,1.48+g,0,1,1,1),Ie(xe,r.id,r,0,1.53+g,-.015,1,1,1),Ie(_e,r.id*7,r,0,1.3+g,0,.072,.095,.07);for(let t of[-1,1]){let n=t<0?0:1,i=m*t*.42,a=new G(t*.09,.71+g,0),o=new G(t*.09,.4+g,Math.sin(i)*.23),s=new G(t*.09,.09,Math.sin(i)*.37);Le(ye,r.id*5+1+n*2,r,a,o,.115,.13),Le(ye,r.id*5+2+n*2,r,o,s,.1,.11),Ie(Se,r.id*2+n,r,s.x,.07,s.z+.035,.1,.065,.17);let c=new G(t*.215,1.24+g,0),l=new G(t*.23,.99+g,-Math.sin(i)*.18),u=new G(t*.22,.76+g,-Math.sin(i)*.29);if(r.still&&n===0&&(l.set(t*.26,1.06+g,.14),u.set(t*.1,1.23+g,.27)),r.cheerBlend>.002){let n=r.cheerBlend,i=.035+Math.abs(Math.sin(e*9+r.id*.3))*.06;l.x+=(t*.29-l.x)*n,l.y+=(1.41+g-l.y)*n,l.z+=(.16-l.z)*n,u.x+=(t*i-u.x)*n,u.y+=(1.49+g-u.y)*n,u.z+=(.32-u.z)*n}Le(_e,r.id*7+1+n*3,r,c,l,.055,.06),Le(_e,r.id*7+2+n*3,r,l,u,.05,.055),Ie(_e,r.id*7+3+n*3,r,u.x,u.y,u.z,.055,.065,.055)}Ie(Ce,r.id,r,-.24,.71+g,.02,r.id%4==0?.17:0,r.id%4==0?.22:0,r.id%4==0?.11:0),r.scale=f}for(let e of Te)e.instanceMatrix.needsUpdate=!0}function ze(e,t={},r=[]){p.frond.userData.palmTime.value=e;let i=H.clamp(e-Pe,0,.05);Pe=e,re.value=e;for(let t of r)if(t.type===`catch`){let r=fe.filter(e=>Math.abs(e.x-t.position.x)<20).sort((e,n)=>Math.abs(e.x-t.position.x)-Math.abs(n.x-t.position.x)).slice(0,4);for(let i of r)i.cheerUntil=e+1.5,i.cheerEvent=t.id,i.lookX=t.position.x,i.lookZ=t.position.z-n.position.z}Re(e,i,t),p.window.emissiveIntensity=.86+Math.sin(e*.23)*.035,p.neonPink.emissiveIntensity=1.3+Math.sin(e*.31)*.055,p.neonCyan.emissiveIntensity=.91+Math.sin(e*.27+.7)*.045,Fe=[];for(let t=0;t<14;t++){let n=t%2?1:-1,r=4.2+t%3*.8,i=t*1.7,a=e*r+1.2/.17*(Math.sin(e*.17+i)-Math.sin(i)),o=V+((t/14*de+a*n)%de+de)%de;t<4&&Fe.push({x:o,speed:r+1.2*Math.cos(e*.17+i)});let s=n>0?-24.1:-27.9,c=Math.abs(o-Ne)>95;U.position.set(o,S,s),U.rotation.set(0,n<0?Math.PI:0,0),U.scale.setScalar(+!c),U.updateMatrix(),oe.setMatrixAt(t,U.matrix),se.setMatrixAt(t,U.matrix);let l=0;for(let e of[-1.45,1.4])for(let r of[-.86,.86])U.position.set(o+n*e,-7.57,s+n*r),U.updateMatrix(),ce.setMatrixAt(t*4+l++,U.matrix);for(let e=0;e<2;e++)U.position.set(o+n*2.3,-7.220000000000001,s+(e?-.52:.52)),U.scale.set(c?0:.08,c?0:.17,c?0:.31),U.updateMatrix(),le.setMatrixAt(t*2+e,U.matrix),U.position.set(o-n*2.26,-7.23,s+(e?-.54:.54)),U.scale.set(c?0:.08,c?0:.14,c?0:.28),U.updateMatrix(),ue.setMatrixAt(t*2+e,U.matrix)}for(let e of[oe,se,ce,le,ue])e.instanceMatrix.needsUpdate=!0}let Be=kf(n,w);function Ve(e){Ne=e}return ze(0),{group:n,update:ze,setFocus:Ve,lifeState:()=>({time:Pe,wind:Math.sin(Pe*.63)*.22,pedestrians:fe.slice(0,8).map(e=>({x:e.x,z:e.z,gait:e.gait,standing:e.still})),reactions:fe.filter(e=>e.cheerBlend>.1).map(e=>({id:e.id,eventId:e.cheerEvent,x:+e.x.toFixed(3),applause:+e.cheerBlend.toFixed(3)})),traffic:Fe}),ready:Be.ready,stats:{districts:_.length,staticMeshes:z,trafficVehicles:14,pedestrians:pe}}}var jf=(e,t,n)=>Math.max(t,Math.min(n,e)),Mf=e=>Number.isFinite(Number(e))?Number(e):0,Nf=e=>[`launch`,`rise`,`apex`,`reach`,`fly`,`fall`,`open`,`extend`,`figure`].includes(e);function Pf(e={}){let t=Mf(e.velocity?.x),n=Mf(e.velocity?.y),r=Mf(e.velocity?.z),i=e.velocity?Math.hypot(t,n,r):Math.max(0,Mf(e.speed)),a=jf(Math.max(0,n)/Math.max(1,i),0,1),o=jf(e.effort==null?.5:Mf(e.effort),0,1),s=e.launchMode||e.mode,c=s===`monkey`||Mf(e.boost)>0?`monkey`:[`charged`,`high`].includes(s)?`high`:[`tap`,`fast`].includes(s)?`fast`:a>.72?`high`:`fast`,l=jf(.76+i*.015+o*.13,.78,1.12)*(e.quality===`fumble`?.77:1),u=c===`high`,d=c===`monkey`;return{mode:c,speed:i,lift:a,effort:o,power:l,fov:Math.min(6,(d?6:u?5.8:6)*l),decay:d?.8:u?.7:.43,lag:jf((u?1.07:1.2)*l,.7,1.35),liftLag:(u?1.2:.82)*l,airDuration:d?.64:u?.53:.34,airBrightness:u?1900:d?2850:3300,ropePitch:jf(175+i*5+o*38,185,310)}}function Ff(e={}){let t=Number.isFinite(e.speed)?Math.max(0,e.speed):Math.hypot(Mf(e.velocity?.x),Mf(e.velocity?.y),Mf(e.velocity?.z)),n=Mf(e.velocity?.y),r=[`swing`,`anticipation`,`catch`].includes(e.phase);return{speed:t,verticalSpeed:n,attached:r,effort:jf(Math.max(Mf(e.anticipation),Mf(e.setEffort),Mf(e.monkeyCharge),Mf(e.pump)),0,1),load:jf((t*t/(Math.max(.75,Mf(e.bodyLength)||1.3)*9.81)+Math.cos(Mf(e.bodySwingAngle)))/6,0,1),flex:jf(Math.abs(Mf(e.bodyLengthRate))/2.2,0,1),rotation:jf(Math.max(Math.abs(Mf(e.twistRate)),Math.abs(Mf(e.attitudeOmega)))/15,0,1),apex:Nf(e.phase)?Math.exp(-((n/2.2)**2)):0,wind:Nf(e.phase)?jf(t/13,0,1.25)**2*(.7+.3*jf(Math.abs(n)/10,0,1)):r?jf(t/13,0,1)**2*.22:0}}var If=null,Lf=null,Rf=null,zf=null,Bf=null,Vf=null,Hf=null,Uf=null,Wf=null,Gf=null,Kf=null,qf=!0,Jf=0,Yf=-1/0,Xf=0,Zf=0,Qf=Pf(),$f=null,ep=new Map,tp=new Set,np=[],rp={played:0,maxVoices:0,rope:0,releases:0,catches:0},ip={ropeA:`rope-tension-a.wav`,ropeB:`rope-tension-b.wav`,cloth:`cloth-release.wav`,grip:`grip-leather.wav`,body:`body-catch.wav`,bar:`bar-tick.wav`},ap=`idle`,op=0,sp=0,cp=`menu`,lp=!1,up=0,dp=0,fp=0,pp=()=>window.AudioContext||window.webkitAudioContext,mp=e=>440*2**((e-69)/12);function hp(){if(If){If.state===`suspended`&&If.resume().catch(()=>{});return}try{If=new(pp()),Lf=If.createGain(),Lf.gain.value=lp?0:.9,Vf=If.createAnalyser(),Vf.fftSize=1024,Hf=new Float32Array(Vf.fftSize);let e=If.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=12,e.ratio.value=3,e.attack.value=.003,e.release.value=.12,Lf.connect(e),e.connect(Vf),Vf.connect(If.destination),Rf=If.createGain(),Rf.gain.value=0,Rf.connect(Lf),zf=If.createGain(),zf.gain.value=.5,zf.connect(Lf),Bf=If.createBuffer(1,If.sampleRate,If.sampleRate);let t=Bf.getChannelData(0),n=9317;for(let e=0;e<t.length;e++)n=Math.imul(n,1664525)+1013904223>>>0,t[e]=n/2147483648-1;let r=If.createBufferSource();r.buffer=Bf,r.loop=!0;let i=If.createBiquadFilter();i.type=`highpass`,i.frequency.value=160,Wf=If.createBiquadFilter(),Wf.type=`lowpass`,Wf.frequency.value=1200,Uf=If.createGain(),Uf.gain.value=0,r.connect(i),i.connect(Wf),Wf.connect(Uf),Uf.connect(zf),r.start();let a=If.createBufferSource();a.buffer=Bf,a.loop=!0,Kf=If.createBiquadFilter(),Kf.type=`bandpass`,Kf.frequency.value=460,Kf.Q.value=2.2,Gf=If.createGain(),Gf.gain.value=0,a.connect(Kf),Kf.connect(Gf),Gf.connect(zf),a.start(),vp(),If.state===`suspended`&&If.resume().catch(()=>{})}catch{If=null}}function gp(e){lp=!!e,lp&&yp(),Lf&&If&&(Lf.gain.cancelScheduledValues(If.currentTime),Lf.gain.setValueAtTime(lp?0:.9,If.currentTime))}function _p(){let e=0,t=0;if(Vf&&Hf){Vf.getFloatTimeDomainData(Hf);for(let n of Hf)e=Math.max(e,Math.abs(n)),t+=n*n}return{ready:!!If,running:If?If.state:`none`,muted:lp,phase:ap,speed:sp,windTarget:op,windGain:Uf?Uf.gain.value:0,peak:e,rms:Hf?Math.sqrt(t/Hf.length):0,ropeLoad:Xf,ropeGain:Gf?.gain.value||0,launchMode:Qf.mode,foley:{loaded:ep.size,expected:Object.keys(ip).length,failed:[...np],voices:tp.size,...rp},musicDucked:!!If&&If.currentTime<Zf}}function vp(){if(!If)return Promise.resolve({loaded:0,failed:[]});if($f)return $f;let e=If;return $f=Promise.all(Object.entries(ip).map(async([t,n])=>{try{let r=await fetch(new URL(`./audio/foley/${n}`,document.baseURI));if(!r.ok)throw Error(r.status);let i=await e.decodeAudioData(await r.arrayBuffer());ep.set(t,i)}catch{np.push(n)}})).then(()=>({loaded:ep.size,failed:[...np]})),$f}function yp(){for(let e of tp)try{e.source.stop()}catch{}}function bp(e,t,n=.2,r=1,i=2600){if(!If||lp||!ep.has(e)||tp.size>=12)return!1;let a=If.createBufferSource(),o=If.createGain(),s=If.createBiquadFilter();a.buffer=ep.get(e),a.playbackRate.value=r,s.type=`lowpass`,s.frequency.value=i,o.gain.setValueAtTime(n,t),a.connect(s),s.connect(o),o.connect(zf);let c={source:a,gain:o,filter:s};return tp.add(c),rp.played++,rp.maxVoices=Math.max(rp.maxVoices,tp.size),a.onended=()=>{a.disconnect(),s.disconnect(),o.disconnect(),tp.delete(c)},a.start(t),!0}var xp=(e,t,n)=>{If&&e&&(e.cancelScheduledValues(If.currentTime),e.setTargetAtTime(t,If.currentTime,n))};function Sp(e={}){let{phase:t=`idle`,speed:n=0,intensity:r=1}=e;ap=t,sp=Number.isFinite(n)?Math.max(0,n):0;let i=Nf(t),a=Ff(e),o=t===`swing`||t===`anticipation`,s=i||o,c=Math.min(1,Math.max(0,(sp-1.5)/11));op=s?Math.min(.25,a.wind*.2*(Number.isFinite(r)?Math.max(.45,Math.min(1.4,r)):1)*(1-a.apex*.17)):0,Xf=o?a.load:0,If&&(xp(Uf?.gain,lp?0:op,t===`catch`||!s?.022:.1),xp(Wf?.frequency,600+c*3800+(t===`reach`?350:0)-a.apex*650,.08),xp(Gf?.gain,lp||!o?0:(a.flex*.008+a.effort*.003)*a.load,.035),xp(Kf?.frequency,260+a.load*560+a.flex*150,.08),(!o||a.load<.24)&&(qf=!0),o&&qf&&(a.load>.38||a.effort>.55)&&If.currentTime-Yf>.85&&!lp&&(qf=!1,Yf=If.currentTime,rp.rope++,bp(Jf++%2?`ropeB`:`ropeA`,If.currentTime,.075+a.load*.09,.82+a.load*.15,1400)||(wp(If.currentTime,.16,.025,160,850),Cp(`triangle`,125+a.load*60,If.currentTime,.12,.01,zf,90))))}function Cp(e,t,n,r,i,a,o){let s=If.createOscillator(),c=If.createGain();s.type=e,s.frequency.setValueAtTime(t,n),o&&s.frequency.exponentialRampToValueAtTime(Math.max(20,o),n+r),c.gain.setValueAtTime(.001,n),c.gain.linearRampToValueAtTime(i,n+Math.min(.012,r*.15)),c.gain.exponentialRampToValueAtTime(.001,n+r),s.connect(c),c.connect(a||zf),s.onended=()=>{s.disconnect(),c.disconnect()},s.start(n),s.stop(n+r+.02)}function wp(e,t,n,r,i,a){let o=If.createBufferSource();o.buffer=Bf,o.loop=!0;let s=If.createBiquadFilter();s.type=`bandpass`,s.frequency.value=(r+i)/2,s.Q.value=(r+i)/2/Math.max(60,i-r);let c=If.createGain();c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(.001,e+t),o.connect(s),s.connect(c),c.connect(a||zf),o.onended=()=>{o.disconnect(),s.disconnect(),c.disconnect()},o.start(e),o.stop(e+t+.02)}var Tp=[86,90,82,94],Ep=[[57,53,60,55],[50,53,57,55],[57,53,60,55],[54,57,61,59]],Dp=[[0,3,7,14],[0,4,7,11],[0,4,7,11],[0,4,7,14]],Op=[[19,-1,-1,-1,-1,-1,14,-1,-1,-1,12,-1,-1,-1,-1,-1],[-1,-1,12,-1,-1,-1,-1,19,-1,-1,14,-1,-1,-1,-1,-1],[19,-1,-1,-1,-1,-1,-1,-1,14,-1,-1,-1,-1,-1,12,-1],[12,-1,-1,19,-1,-1,-1,-1,14,-1,-1,-1,-1,19,-1,-1]];function kp(e,t,n,r,i=Rf){Cp(`sine`,mp(e),t,n,r,i),Cp(`sine`,mp(e+12),t,n*.38,r*.14,i)}function Ap(e,t){let n=fp,r=(e>>4)%4,i=e%16,a=Ep[n][r];if(i===0||i===10){let e=i===0?.05:.025;for(let n of Dp[r])kp(a+n,t,2.1,e)}(i===0||i===8)&&(Cp(`sine`,mp(a-12),t,.85,.16,Rf),Cp(`sine`,72,t,.17,.085,Rf,38)),n!==2&&(i===4||i===12)&&wp(t,.11,.018,650,2e3,Rf),n===3&&i%4==2&&wp(t,.035,.01,3800,6200,Rf);let o=Op[n][i];o>=0&&kp(a+o,t,.9,.032),i===0&&wp(t,2,.009,160,520,Rf)}function jp(e){e!==fp&&(fp=e)}function Mp(e){if(!If)return;e===`playing`&&If.state===`suspended`&&If.resume().catch(()=>{}),e!==`playing`&&Sp({phase:e===`paused`?`paused`:`idle`,speed:0}),e!==cp&&(e!==`playing`&&yp(),xp(zf.gain,e===`paused`?0:.5,.025),cp=e);let t=e===`playing`&&!lp?.16*(If.currentTime<Zf?.58:1):0;if(xp(Rf.gain,t,.075),e!==`playing`){dp=0;return}let n=If.currentTime;(!dp||dp<n-.5)&&(dp=n+.08,up=0);let r=60/Tp[fp]/2;for(;dp<n+.3;)Ap(up,dp),dp+=r,up++}var Np=e=>(...t)=>{if(If&&!lp)try{e(If.currentTime,...t)}catch{}},Pp=(e,t)=>{let n=-1/0;return Np((r,...i)=>{r-n<e||(n=r,t(r,...i))})};function Fp(e,t={},n=!1){(!t||typeof t!=`object`)&&(t={});let r=Math.max(1,Math.min(14,Number(t.impact)||6)),i=.62+r/18;rp.catches++,Zf=e+.27;let a=bp(`grip`,e,.2*i,1.03,3300);bp(`body`,e+.012,.22*i,.8+r*.012,1900),bp(`bar`,e+.014,.1*i,1.05,2300),wp(e,.065,(a?.035:.105)*i,350,1800),wp(e+.028,.17,.045*i,140,700),Cp(`sine`,96+r*1.6,e,.12,.065*i,zf,54),n&&(kp(69,e+.08,.34,.02,zf),kp(76,e+.13,.28,.01,zf))}var Ip={grabReady:Pp(.35,e=>{Cp(`sine`,640,e,.075,.035,zf,820),kp(76,e+.025,.15,.009,zf)}),grabArm:Pp(.15,e=>{wp(e,.035,.035,650,1800),Cp(`sine`,185,e,.065,.025,zf,125)}),grabEarly:Pp(.3,e=>{Cp(`sine`,190,e,.055,.022,zf,135)}),monkey:Pp(1.1,e=>{for(let t=0;t<3;t++)Cp(`sine`,650+t*95,e+t*.085,.075,.055,zf,920-t*80),wp(e+t*.085,.045,.025,700,2200)}),boost:Pp(.5,e=>{Cp(`sine`,135,e,.16,.1,zf,62),wp(e,.1,.065,180,900),wp(e+.045,.58,.075,650,3400),kp(76,e+.09,.3,.018,zf)}),splash:Pp(.75,e=>{wp(e,.12,.22,90,1300),wp(e+.035,.58,.16,500,4200),Cp(`sine`,92,e,.24,.075,zf,37),wp(e+.24,.42,.055,1600,5200)}),shark:Pp(1.2,e=>{Cp(`sine`,67,e,.28,.1,zf,36),wp(e+.07,.055,.13,300,1700),wp(e+.12,.44,.16,160,2300),Cp(`triangle`,245,e+.075,.065,.035,zf,125)}),bird:Pp(2.4,e=>{Cp(`sine`,1240,e,.12,.024,zf,1720),Cp(`sine`,1510,e+.13,.1,.016,zf,1150)}),whoosh:Np((e,t={})=>{(!t||typeof t!=`object`)&&(t={}),Qf=Pf(t),rp.releases++,Zf=e+.42;let n=bp(`cloth`,e,.2*Qf.power,Qf.mode===`fast`?1.12:.94,3400);bp(`grip`,e,.09,Qf.mode===`high`?.93:1.08,2100),wp(e,.09,.075*Qf.power,100,600),wp(e+.025,Qf.airDuration,(n?.1:.16)*Qf.power,450,Qf.airBrightness),Cp(`sine`,Qf.ropePitch,e,.065,.025,zf,80)}),catch:Np((e,t)=>Fp(e,t,!1)),perfect:Np((e,t)=>Fp(e,t,!0)),flip:Np((e,t={})=>{let n=t?.figureType;bp(`cloth`,e,.13,n===`twist`?1.23:1.06,3700),wp(e,.1,.055,900,3300),wp(e+.045,.16,.025,250,1e3)}),star:Np(e=>{wp(e,.055,.028,1700,4200),kp(81,e,.2,.018,zf)}),ring:Np(e=>{kp(76,e,.38,.04,zf),kp(83,e+.07,.42,.02,zf)}),net:Np(e=>{wp(e,.12,.095,160,850),Cp(`sine`,74,e,.32,.13,zf,115)}),fumble:Np(e=>{wp(e,.32,.11,180,1100),wp(e+.05,.2,.04,1600,4200)}),fanfare:Np(e=>[60,67,74].forEach((t,n)=>kp(t,e+n*.11,.65,.085,zf))),applause:Np(e=>{for(let t=0;t<4;t++)wp(e+t*.16,.25,.018*(1-t*.15),1e3,3200)}),click:Np(e=>wp(e,.035,.034,500,2100)),spot:Np(e=>{Cp(`sine`,78,e,.45,.19,zf,52),wp(e,.2,.035,1600,3800)}),firework:Np(e=>{wp(e,.55,.17,120,650),Cp(`sine`,86,e,.45,.1,zf,40)}),ovation:Np(e=>{[57,64,71,76].forEach((t,n)=>kp(t,e+n*.14,1.3,.065,zf));for(let t=0;t<6;t++)wp(e+t*.23,.45,.018*(1-t*.1),700,2900)})};function Lp(e,t,n){let r=new To;r.name=`coastalSeabirds`,e.add(r);let i=new rc(.095,.34,3,7);i.rotateX(Math.PI/2);let a=new Jc(.082,7,5);a.translate(0,.065,.25);let o=new oc(.1,.24,3);o.rotateX(-Math.PI/2),o.translate(0,0,-.34);let s=new oc(.043,.22,6);s.rotateX(Math.PI/2),s.translate(0,.045,.4);let c=new Jc(.02,5,4);c.translate(-.073,.088,.276);let l=c.clone();l.translate(.146,0,0);let u=[i,a,o,s,c,l].map((e,t)=>{let n=e.index?e.toNonIndexed():e.clone(),r=new K(t===3?`#c6a56c`:t>3?`#22343c`:`#e5e7dd`),i=new Float32Array(n.attributes.position.count*3);for(let e=0;e<i.length;e+=3)i[e]=r.r,i[e+1]=r.g,i[e+2]=r.b;return n.setAttribute(`color`,new An(i,3)),n}),d=hd(u,!1);[i,a,o,s,c,l,...u].forEach(e=>e.dispose());let f=[],p=[],m=[];for(let e=0;e<=7;e++){let t=e/7,n=.07+t*.54,r=Math.sin(t*Math.PI)*.06,i=.32*(1-t*.24),a=-.1*t*t;f.push(n,r,a+i*.4,n,r,a-i*.6);let o=new K(e>5?`#34454b`:`#e5e7dd`);if(p.push(o.r,o.g,o.b,o.r,o.g,o.b),e){let t=e*2;m.push(t-2,t,t-1,t-1,t,t+1)}}let h=new Bn;h.setAttribute(`position`,new q(f,3)),h.setAttribute(`color`,new q(p,3)),h.setIndex(m),h.computeVertexNormals();let g=[],_=[],v=[];for(let e=0;e<=7;e++){let t=e/7,n=.245*(1-t*.9),r=-.06-t*.2;g.push(t*.52,Math.sin(t*Math.PI)*.025,r+n*.4,t*.52,0,r-n*.6+(e>3&&e%2?-.045:0));let i=new K(e>3?`#34454b`:`#d4d8cd`);if(_.push(i.r,i.g,i.b,i.r,i.g,i.b),e){let t=e*2;v.push(t-2,t,t-1,t-1,t,t+1)}}let y=new Bn;y.setAttribute(`position`,new q(g,3)),y.setAttribute(`color`,new q(_,3)),y.setIndex(v),y.computeVertexNormals();let b=new ss(d,new Qc({vertexColors:!0,roughness:.8}),12),x=new ss(h,new Qc({vertexColors:!0,side:2,roughness:.8}),24),S=new ss(y,x.material,24);b.frustumCulled=x.frustumCulled=S.frustumCulled=!1,r.add(b,x,S);let C=new tn,w=new et,T=new et,E=new et,D=new et,O=new G(0,0,1),k=new G(0,1,0),A=new Bt(0,0,0,`YXZ`),j=new G;C.rotation.order=`YXZ`;let M=Array.from({length:12},()=>new G),N=n-t+160,P=Array.from({length:2},()=>({at:-100,duration:2.2,origin:new G,height:0,id:0,kind:``})),F=-100,I=0,L=0;function R(e,n={},r=[]){L=e;for(let t of r)if([`release`,`low`].includes(t.type)&&e-F>2.8){let r=P[I++%2],i=n.bars?.[(n.active||0)+1]?.bar?.position;r.at=e,r.origin.set(t.position.x,t.position.y,t.position.z),r.id=t.id,r.kind=t.type,r.height=t.type===`low`?t.position.y+2.2:Math.max(t.position.y+2.1,(i?.y??t.position.y+1)+1.25),F=e,n.mode===`playing`&&Ip.bird?.()}for(let r=0;r<12;r++){let i=Math.floor(r/6),a=r%6,o=t+(e*2.8+50+i*N*.52)%N-40-Math.floor((a+1)/2)*2.2,s=-27-i*21+Math.sin(e*.13+i*2)*4+(a%2?1:-1)*Math.ceil(a/2)*1.65,c=8.5+i*4.5+Math.sin(e*.32+a*.8)*.45,l=Math.atan2(2.8,Math.cos(e*.13+i*2)*.52),u=-Math.cos(e*.32+a*.8)*.048,d=-Math.sin(e*.13+i*2)*.11,f=1,p=a===0?P[i]:null,m=p?(e-p.at)/p.duration:2;if(n.mode===`playing`&&m>=0&&m<1){let e=m,t=1-e;o=p.origin.x+t*t*t*10+3*t*t*e+3*t*e*e*-12+e*e*e*-25,c=p.height+t*t*t*1.1+3*t*t*e*-.2+3*t*e*e*.6+e*e*e*2,s=p.origin.z+t*t*t*-4+3*t*t*e*-3.2+3*t*e*e*-4.2+e*e*e*-4;let n=3*t*t*-9+6*t*e*-13+3*e*e*-13,r=3*t*t*-1.3+6*t*e*.8+3*e*e*1.4,i=3*t*t*(-3.2+4)+6*t*e*-1+3*e*e*(-4+4.2);l=Math.atan2(n,i),u=-Math.atan2(r,Math.hypot(n,i)),d=Math.sin(e*Math.PI)*.38,f=.72}M[r].set(o,c,s),C.position.copy(M[r]),C.rotation.set(u,l,d),C.scale.setScalar(f),C.updateMatrix(),b.setMatrixAt(r,C.matrix),w.setFromEuler(A.set(u,l,d));let h=H.smoothstep(Math.sin(e*.38+a*.7),-.05,.5),g=Math.sin(e*5.4+a*.55),_=.025+g*H.lerp(.46,.04,h);for(let e=0;e<2;e++){let t=e?1:-1;T.setFromAxisAngle(O,t*_),D.copy(w).multiply(T),C.position.copy(M[r]),C.quaternion.copy(D),C.scale.set(t*f,f,f),C.updateMatrix(),x.setMatrixAt(r*2+e,C.matrix),j.set(t*.61*f,0,-.1*f).applyQuaternion(D).add(M[r]),E.setFromAxisAngle(k,t*Math.max(0,-g)*.44*(1-h)),C.position.copy(j),C.quaternion.copy(D).multiply(E),C.updateMatrix(),S.setMatrixAt(r*2+e,C.matrix)}}b.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=!0}return R(0),{group:r,update:R,positions:()=>M.map(e=>e.toArray().map(e=>+e.toFixed(3))),reactions:()=>P.filter(e=>L-e.at>=0&&L-e.at<e.duration).map(e=>({cause:e.kind,eventId:e.id,at:e.at,duration:e.duration,origin:e.origin.toArray()}))}}function Rp(e,t,n){let r=new Fs([new G(e-40,n,-23),new G(e+10,n,-25),new G(t-35,n,-24),new G(t+15,n,-19),new G(t-20,n,-12),new G(e+30,n,-11),new G(e-35,n,-14)],!0,`catmullrom`,.16);r.arcLengthDivisions=600;let i=new G,a=new G,o=r.getLength()/2.8;return{sample(e,t,n){let s=((e/o+t)%1+1)%1;return r.getPointAt(s,i),r.getTangentAt(s,a),n.position.copy(i),n.rotation.y=Math.atan2(-a.x,-a.z),n.rotation.z=Math.sin(e*.52+t*10)*.009,n.position.y+=.035+Math.sin(e*.85+t*8)*.045,{x:i.x,z:i.z,dx:a.x,dz:a.z}}}}var zp=Math.PI*2,Bp=new G(0,1,0),Vp=(e,t,n)=>H.smoothstep(n,e,t),Hp=(e,t)=>(e%t+t)%t,Up=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function Wp(e){let t=e.map(([e,t,n=[0,0,0],r=[1,1,1],i=[0,0,0]])=>{let a=e.clone();if(a.index){let e=a.toNonIndexed();a.dispose(),a=e}a.applyMatrix4(new At().compose(new G(...n),new et().setFromEuler(new Bt(...i)),new G(...r)));for(let e of Object.keys(a.attributes))[`position`,`normal`].includes(e)||a.deleteAttribute(e);let o=new K(t),s=new Float32Array(a.attributes.position.count*3);for(let e=0;e<s.length;e+=3)s[e]=o.r,s[e+1]=o.g,s[e+2]=o.b;return a.setAttribute(`color`,new An(s,3)),a}),n=hd(t,!1);return t.forEach(e=>e.dispose()),n}function Gp(e=!1,t=!1){let n=[],r=[],i=[],a=new K(t?`#459c78`:`#e8e2cf`),o=new K(t?`#2e7292`:`#3c4a4d`);for(let t=0;t<=8;t++){let s=t/8,c=e?s*.66:s*.65,l=e?-.15-s*.23:-s*s*.15,u=e?.29*(1-s*.84):.34*(1-s*.24),d=e&&t>3?t%2?-.07:.035:0;n.push(c,Math.sin(s*Math.PI)*.045,l+u*.42,c,0,l-u*.58+d);let f=e?o:a;if(r.push(f.r,f.g,f.b,f.r,f.g,f.b),t){let e=t*2;i.push(e-2,e,e-1,e-1,e,e+1)}}let s=new Bn;return s.setAttribute(`position`,new q(n,3)),s.setAttribute(`color`,new q(r,3)),s.setIndex(i),s.computeVertexNormals(),s}function Kp(e,t,n){let r=new To,i=n.sphere,a=n.cone;r.rotation.order=`YXZ`;let o=e===`pelican`,s=[[i,o?`#e9e0c7`:`#399b75`,[0,.08,0],o?[.26,.3,.52]:[.16,.24,.25]],[i,o?`#ddd3af`:`#66b989`,[0,.35,.25],o?[.13,.25,.13]:[.13,.18,.12]],[i,o?`#eee6ce`:`#54a477`,[0,.58,.34],o?[.16,.17,.19]:[.14,.15,.15]],[a,o?`#d59d55`:`#e1c37c`,[0,o?.55:.58,o?.72:.51],o?[.065,.54,.075]:[.065,.17,.08],[Math.PI/2,0,0]],[i,o?`#c7a06a`:`#d7bc74`,[0,o?.49:.52,o?.59:.47],o?[.075,.08,.29]:[.065,.07,.06]],[a,o?`#5e625b`:`#22778b`,[0,-.01,-.49],o?[.14,.34,.11]:[.1,.52,.06],[-Math.PI/2,0,0]]];for(let e of[-1,1])s.push([i,`#b7a26b`,[e*.14,.62,.42],[.047,.045,.03]]),s.push([i,`#152b2c`,[e*.168,.62,.432],[.023,.024,.022]]);o||(s.push([i,`#e1d5a4`,[0,.45,.39],[.09,.11,.1]]),s.push([i,`#d48a62`,[0,.2,.18],[.135,.17,.16]]),s.push([a,`#bd9c60`,[0,.53,.555],[.047,.1,.045],[0,0,Math.PI]]));let c=new J(Wp(s),t);c.castShadow=!1,r.add(c);let l=new To;l.add(new J(Wp([-1,1].flatMap(e=>[[n.box,o?`#786b4b`:`#5b6856`,[e*.105,-.26,.02],[.045,.22,.045]],[i,o?`#786b4b`:`#5b6856`,[e*.105,-.36,.09],[.1,.035,.13]]])),t)),r.add(l);let u=[];for(let e of[-1,1]){let i=new To;i.position.set(e*.15,.18,0),i.scale.x=e;let a=new J(o?n.wing:n.parrotWing,t);i.add(a);let s=new To;s.position.set(.65,0,-.15),i.add(s),s.add(new J(o?n.outer:n.parrotOuter,t)),r.add(i),u.push({shoulder:i,elbow:s,sign:e})}let d=null;return o&&(d=new J(n.fish,t),d.position.set(0,.45,.89),d.rotation.set(0,Math.PI/2,.32),d.scale.setScalar(.65),r.add(d)),{group:r,wings:u,body:c,legs:l,fish:d,kind:e}}function qp(e,t,n,r=0,i=0){let a=Math.sin(t*7.4),o=Math.max(0,-a),s=(.12+a*.55)*n;for(let{shoulder:t,elbow:r,sign:i}of e.wings)t.rotation.z=s*i,t.rotation.y=i*H.lerp(1.08,-.07,n),t.rotation.x=(1-n)*.4,t.scale.y=H.lerp(.7,1,n),r.rotation.y=(1-n)*1.03+o*.46*n,r.rotation.z=o*.18;e.group.rotation.z=r,e.body.rotation.x=i*.18,e.legs.rotation.x=n*.95,e.legs.scale.y=.65+.35*(1-n),e.fish&&(e.fish.rotation.z=.32+Math.sin(t*4.3)*.11,e.fish.visible=n>.2)}function Jp(e,t,n){let r=new To;r.name=`coastal-authored-surprises`,e.add(r);let i=new Jc(1,10,7),a=new or(1,1,1),o=new oc(1,1,10),s=new Qc({vertexColors:!0,roughness:.79,side:2}),c=Wp([[i,`#a6c8ca`,[0,0,0],[.1,.12,.36]],[o,`#527d8d`,[0,0,-.37],[.18,.22,.045],[-Math.PI/2,0,0]],[o,`#81a9ac`,[0,.13,-.03],[.07,.17,.13]],...[-1,1].map(e=>[i,`#192e39`,[e*.075,.035,.22],[.025,.025,.025]])]),l={sphere:i,box:a,cone:o,fish:c,wing:Gp(),outer:Gp(!0),parrotWing:Gp(!1,!0),parrotOuter:Gp(!0,!0)},d=[0,2].map((e,i)=>{let a=Kp(`pelican`,s,l);r.add(a.group);let o=t[e].x0+11,c=-10-i*2,u=new G(o,n+1.485,c),d=new Fs([u,new G(o+6,n+4.8,c-4),new G(o+17,n+8.2,c-13),new G(o+3,n+9,c-25),new G(o-17,n+6.5,c-12),new G(o-6,n+3.3,c-3),u],!1,`catmullrom`,.35);return{...a,x:o,z:c,phase:i*11,district:e,route:d,perch:u,lastPhase:``}}),f=Kp(`parrot`,s,l);f.group.scale.setScalar(.63),r.add(f.group);let p=[];for(let e of d)p.push([new ac(.18,.22,1.05,10),`#768d87`,[e.x,n+.49,e.z]]),p.push([new ac(.3,.3,.1,10),`#b5b6a3`,[e.x,n+1.04,e.z]]),p.push([new Yc(.2,.035,5,12),`#c0a67e`,[e.x,n+.79,e.z],[1,1,1],[Math.PI/2,0,0]]);r.add(new J(Wp(p),s)),p.forEach(([e])=>e.dispose());let m=new ss(c,s,15);m.frustumCulled=!1,r.add(m);let h=new jr(1,1);h.rotateX(-Math.PI/2);let g=new $o(new Float32Array(6),1);h.setAttribute(`aFade`,g);let _=new ss(h,new mr({transparent:!0,depthWrite:!1,side:2,uniforms:{uColor:{value:new K(`#bfd9d0`)}},vertexShader:`attribute float aFade;varying vec2 vUv;varying float vFade;varying float vPhase;
      void main(){vUv=uv;vFade=aFade;vPhase=instanceMatrix[3].x*.7+instanceMatrix[3].z*1.3;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uColor;varying vec2 vUv;varying float vFade;varying float vPhase;
      void main(){vec2 p=(vUv-.5)*2.;float angle=atan(p.y,p.x);float radius=length(p)*(1.+.025*sin(angle*5.+vPhase));
        float band=smoothstep(.66,.78,radius)*(1.-smoothstep(.81,.98,radius));float arc=smoothstep(-.35,.65,sin(angle*2.+vPhase));
        gl_FragColor=vec4(uColor,band*arc*vFade*.12);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),6);_.frustumCulled=!1,r.add(_);let y=new ss(new Jc(.038,5,4),new Sn({color:`#d9f0e8`,transparent:!0,opacity:.75,depthWrite:!1}),18);y.frustumCulled=!1,r.add(y);let b=Array.from({length:3},()=>({at:-100,x:0,z:0,height:1,duration:.9,id:0,cause:``})),x=new Uint8Array(4096);for(let e=0;e<32;e++)for(let t=0;t<32;t++){let n=(e*32+t)*4,r=Math.hypot((t-15.5)/16,(e-15.5)/16);x.set([255,255,255,Math.round(Math.max(0,1-r)**2*150)],n)}let S=new Yo(x,32,32,v);S.magFilter=S.minFilter=u,S.needsUpdate=!0;let C=new jr(1,1);C.rotateX(-Math.PI/2);let w=new ss(C,new Sn({color:`#143e41`,map:S,transparent:!0,opacity:.5,depthWrite:!1}),4);w.frustumCulled=!1,r.add(w);let T=new To;r.add(T);let E=[[new Yc(.7,.25,8,20),`#e7b34f`,[0,.22,0],[1,1,.82],[Math.PI/2,0,0]],[i,`#efc45f`,[0,.52,.62],[.3,.51,.28]],[i,`#f4ce6b`,[0,.94,.67],[.34,.32,.34]],[a,`#d77c43`,[0,.88,.99],[.39,.12,.24]],[o,`#efc45f`,[0,.4,-.74],[.21,.48,.11],[-.55,0,0]],...[-1,1].map(e=>[i,`#223748`,[e*.3,1,.78],[.055,.075,.055]])];T.add(new J(Wp(E),s)),E[0][0].dispose();let D=t[1].x0+12,O=new To;r.add(O);let k=new J(Wp([[i,`#cf7853`,[0,.34,0],[.25,.12,.17]],[i,`#e29c69`,[0,.39,.03],[.18,.07,.13]],...[-1,1].flatMap(e=>[[a,`#bd7357`,[e*.1,.48,.11],[.025,.16,.025]],[i,`#22383a`,[e*.1,.57,.11],[.037,.045,.035]]]),[i,`#a9d2c1`,[0,.12,0],[.88,.065,.34]],[a,`#eee1bd`,[0,.19,0],[.75,.012,.06]]]),s);O.add(k);let A=[];for(let e of[-1,1]){let t=new To;t.position.set(e*.27,.35,.03),t.add(new J(Wp([[i,`#b7614e`,[e*.12,0,.04],[.17,.07,.075]],[i,`#d77b52`,[e*.25,.07,.12],[.13,.14,.08]],[o,`#f1b286`,[e*.19,.22,.12],[.055,.16,.045],[0,0,e*.35]],[o,`#f1b286`,[e*.31,.21,.12],[.055,.15,.045],[0,0,-e*.3]]]),s)),O.add(t),A.push({claw:t,sign:e})}let j=new ss(new rc(.025,.26,2,5),new Qc({color:`#a65d4c`,roughness:.82}),6);O.add(j);let M=new ss(Wp([[i,`#d8ac88`,[0,1.2,0],[.13,.16,.12]],[i,`#624b38`,[0,1.3,-.025],[.14,.085,.13]],[a,`#d6d9ca`,[0,.85,0],[.34,.46,.24]],[a,`#476d7d`,[0,.53,0],[.3,.18,.24]],[a,`#476d7d`,[-.09,.27,0],[.12,.44,.15]],[a,`#476d7d`,[.09,.27,0],[.12,.44,.15]],...[-1,1].map(e=>[a,`#243e48`,[e*.09,.035,.035],[.13,.07,.22]])]),s,2);M.frustumCulled=!1,r.add(M);let N=new ss(new rc(.045,.25,2,7),new Qc({color:`#cba07e`,roughness:.8}),8);N.frustumCulled=!1,r.add(N);let P=new tn,F=new G,I=new G,L=new G,R=new At;P.rotation.order=`YXZ`;let ee=[],te=0,ne=t[0].x0,re={},z=null,ie=-1/0,ae=``,B=0,oe=0,se=null,ce=null,le=0,ue=(e,t,n,r,i=1)=>{P.position.copy(n).add(r).multiplyScalar(.5),I.copy(r).sub(n);let a=I.length();P.quaternion.setFromUnitVectors(Bp,I.normalize()),P.scale.set(i,a/.34,i),P.updateMatrix(),e.setMatrixAt(t,P.matrix)};function V(e,r={},i=[],a=[]){let o=Math.min(.05,Math.max(0,e-te));te=e,re=r,ne=Number.isFinite(r.hero?.x)?r.hero.x:t[0].x0+8,ee.length=0;let s=r.mode===`playing`&&[`water`,`fumble`].includes(r.phase);if(B+=(+!!s-B)*(1-Math.exp(-o*4)),r.mode!==`playing`){se=ce=null;for(let e of b)e.at=-100}for(let t of a)if(t.type===`catch`&&(se=t),t.type===`water`&&(ce=t),[`low`,`water`].includes(t.type))for(let n=0;n<3;n++){let r=b[n];r.at=e+n*.19,r.x=t.position.x+(n-1)*1.15,r.z=t.position.z-3.1-n*.8,r.height=t.type===`water`?.85:1.1,r.duration=.84+n*.07,r.id=t.id,r.cause=t.type}for(let[t,i]of d.entries()){let o=Hp(e+i.phase,31);for(let e of a)[`low`,`water`].includes(e.type)&&Math.abs(e.position.x-i.x)<24&&o>=5&&o<13&&(i.phase+=13-o,o=13,i.reaction=e.id,Ip.bird?.());let s=1,c=0,l=o>=5&&o<13,u=o>=13?o-13:o+18,d=Vp(0,1,u/23);l?(i.group.position.copy(i.perch),s=0,c=1,L.set(.2+Math.sin(e*.38)*.08,0,1)):(i.route.getPoint(d,i.group.position),i.route.getTangent(d,L),s=Vp(0,.8,u)*(1-Vp(21.8,23,u)),c=Vp(21,23,u));let f=Math.atan2(.2+Math.sin(e*.38)*.08,1),p=Math.atan2(L.x,L.z);i.group.rotation.y=o<5?Up(p,f,Vp(3.8,5,o)):o<13?f:o<14.2?Up(f,p,Vp(13,14.2,o)):p;let m=se?e-se.time:99,h=l&&m>=0&&m<1&&Math.abs(se.position.x-i.x)<18?Math.sin(m*Math.PI)*.12:0;qp(i,e+i.phase,Math.max(s,h),Math.sin(d*zp)*.16*s,c),l&&(i.legs.rotation.x=0,i.legs.scale.y=1),i.group.rotation.x=-Math.atan2(L.y,Math.hypot(L.x,L.z))*.45*s,i.fish&&(i.fish.visible=!0,i.fish.scale.setScalar(.65)),i.group.visible=Math.abs(i.group.position.x-ne)<48;let g=o<5?`landing`:o<13?`perched`:o<17?`takeoff`:`gliding`;i.group.visible&&(ee.push({kind:`pelican-fish`,phase:g,eventId:i.reaction||0,position:i.group.position.toArray()}),g===`perched`&&i.lastPhase!==`perched`&&r.mode===`playing`&&Math.abs(i.x-ne)<20&&Ip.bird?.()),i.lastPhase=g,P.position.set(i.x,n+1.095,i.z),P.rotation.set(0,0,0),P.scale.setScalar(i.group.visible?(1-s)*.48:0),P.updateMatrix(),w.setMatrixAt(t,P.matrix)}let c=Math.max(0,(r.active||0)-2),l=r.bars?.[c];if(r.mode===`playing`&&(r.active||0)>=3&&l){(!z||e-ie>=23)&&(z={x:l.x,y:l.py+.435,z:-2.75,bar:c},ie=e,le=0);let t=r.bars?.[z.bar];t&&(z.x=t.x,z.y=t.py+.435);let n=e-ie;for(let t of a)[`release`,`low`].includes(t.type)&&n>=4&&n<14&&Math.abs(t.position.x-z.x)<15&&(ie=e-14,n=14,le=t.id,Ip.bird?.());let i=n<4?1-Vp(2.8,4,n):n<14?0:Vp(14,15,n),o=1-Vp(0,4,n),s=Vp(14,20,n);f.group.position.set(z.x+o*7-s*10,z.y+o*3+s*4,z.z-o*8-s*5),f.group.rotation.y=Up(Math.atan2(-7,8),Math.atan2(-10,-5),Vp(13,14.5,n)),qp(f,e+2,i,Math.sin(e*.7)*.11*i,1-i),f.group.visible=Math.abs(f.group.position.x-ne)<21&&n<20;let u=i<.1?`perched`:n<4?`landing`:`takeoff`;f.group.visible&&(ee.push({kind:`parrot`,phase:u,bar:z.bar,eventId:le,position:f.group.position.toArray()}),u===`perched`&&ae!==`perched`&&r.mode===`playing`&&Ip.bird?.()),ae=u}else f.group.visible=!1,z=null,ae=``,le=0;for(let r=0;r<15;r++){let i=r<6?0:1,a=r%6,o=t[i*2].x0+13,s=e*.38+i-a*.12,c=B*Math.max(0,1-Math.abs(o-ne)/20),l=o+Math.sin(s)*5+c*(o>ne?1:-1)*3,u=n-.08+Math.sin(e*.9+r)*.08-c*.12,d=-9-i*3+Math.cos(s)*1.4+(a%2?-.12:.12)-c*2,f=0,p=Math.atan2(Math.cos(s)*1.9,-Math.sin(s)*.532),h=!1;if(r>=12){let i=b[r-12],a=e-i.at;h=i.at>-50&&a<2.8;let o=h?i.duration:1.1,s=h?i.height:1.45,c=(h?a:Hp(e+r*3.8,17))/o;l=h?i.x+c*1.65:t[(r-12)%4].x0+17+c*3,d=h?i.z:-11-(r-12)*2,p=Math.PI/2,c>=0&&c<=1?(u=n+4*s*c*(1-c),f=-Math.atan2(4*s*(1-2*c),h?1.65:3),ee.push({kind:`leaping-fish`,eventId:h?i.id:0,cause:h?i.cause:`ambient`,position:[l,u,d]})):u=n-.6}P.position.set(l,u,d),P.rotation.set(f,p+Math.sin(e*8+r)*.065,Math.sin(e*8+r)*.025),P.scale.setScalar(Math.abs(l-ne)<40?h?.9:.65:0),P.updateMatrix(),m.setMatrixAt(r,P.matrix)}m.instanceMatrix.needsUpdate=!0;for(let r=0;r<6;r++){let i=Math.floor(r/2),a=b[i],o=a.at>-50&&e-a.at<2.8,s=o?e-a.at-(r%2?a.duration:0):Hp(e+(i+12)*3.8-(r%2?1.1:0),17),c=1.05,l=.08+Math.max(0,s)*.32,u=s>=0&&s<c?Vp(0,.1,s)*(1-Vp(.18,c,s)):0;P.position.set(o?a.x+(r%2?1.65:0):t[i].x0+17+(r%2?3:0),n+.035,o?a.z:-11-i*2),P.rotation.set(0,0,0),P.scale.setScalar(u>0?l*2:0),P.updateMatrix(),_.setMatrixAt(r,P.matrix),g.setX(r,u)}_.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;for(let t=0;t<18;t++){let r=b[Math.floor(t/6)],i=e-r.at,a=t*2.39996,o=.55+t%3*.18,s=.04+(2.2+t%3*.3)*i-4.5*i*i,c=i>=0&&i<.7&&s>.02;P.position.set(r.x+Math.cos(a)*o*i,n+s,r.z+Math.sin(a)*o*i),P.rotation.set(i*2,a,0),P.scale.set(+!!c,c?1.5:0,+!!c),P.updateMatrix(),y.setMatrixAt(t,P.matrix)}y.instanceMatrix.needsUpdate=!0,T.position.set(D+Math.sin(e*.19)*1.2,n+Math.sin(e*.85)*.055,-9+Math.cos(e*.21)*.4),T.rotation.set(Math.sin(e*.51)*.025,-.5+Math.sin(e*.18)*.22,Math.sin(e*.65)*.045),T.visible=Math.abs(D-ne)<40;let u=(t,n)=>{if(!ce)return 0;let r=Math.hypot(t-ce.position.x,n-ce.position.z),i=e-ce.time-r/12;return r<30&&i>=0&&i<3?Math.sin(i*10)*Math.exp(-i*1.7)*(1-r/40):0},p=u(T.position.x,T.position.z);T.rotation.z+=p*.26,T.position.y+=p*.16,P.position.set(T.position.x,n+.018,T.position.z),P.rotation.set(0,0,0),P.scale.set(T.visible?2.1:0,1,T.visible?1.7:0),P.updateMatrix(),w.setMatrixAt(2,P.matrix),T.visible&&ee.push({kind:`duck-float`,position:T.position.toArray()});let h=t[3].x0+12+Math.sin(e*.28)*3;O.position.set(h,n+Math.sin(e*1.1)*.055,-8+Math.cos(e*.28)*.6),O.rotation.set(Math.sin(e*.7)*.025,.35+Math.cos(e*.28)*.1,Math.sin(e*.9)*.045),O.visible=Math.abs(h-ne)<40;let v=u(O.position.x,O.position.z);O.rotation.z+=v*.19,O.position.y+=v*.11,P.position.set(O.position.x,n+.018,O.position.z),P.rotation.set(0,O.rotation.y,0),P.scale.set(O.visible?1.9:0,1,O.visible?.7:0),P.updateMatrix(),w.setMatrixAt(3,P.matrix),w.instanceMatrix.needsUpdate=!0,oe+=(+(Math.abs(h-ne)<17&&r.mode===`playing`)-oe)*(1-Math.exp(-o*3));let x=se?e-se.time:99,S=x>=0&&x<1.4&&Math.abs(se.position.x-h)<25?Math.sin(x*Math.PI/1.4):0;for(let{claw:t,sign:n}of A)t.rotation.z=n*(.15+oe*.32+S*.3+Math.sin(e*2.5+n)*(.14+oe*.18)),t.rotation.x=Math.sin(e*1.4)*.15+Math.abs(v)*.4;for(let t=0;t<6;t++){let n=t<3?-1:1;P.position.set(n*.26,.27,(t%3-1)*.12),P.rotation.set(0,n*.4,n*(1.1+Math.sin(e*3+t)*.1)),P.scale.setScalar(1),P.updateMatrix(),j.setMatrixAt(t,P.matrix)}j.instanceMatrix.needsUpdate=!0,O.visible&&ee.push({kind:`surfing-crab`,position:O.position.toArray()});for(let t=0;t<2;t++){let n=i.filter(e=>e.transit)[t];if(!n){P.scale.setScalar(0),P.updateMatrix(),M.setMatrixAt(t,P.matrix);for(let e=0;e<4;e++)N.setMatrixAt(t*4+e,P.matrix);continue}n.group.updateMatrixWorld(!0);let r=n.group.matrixWorld;P.position.set(t?-.35:.35,1.35,2.65),P.rotation.set(0,0,0),P.scale.setScalar(1),P.updateMatrix(),R.multiplyMatrices(r,P.matrix),M.setMatrixAt(t,R);let a=se&&e-se.time<1.6&&Math.abs(n.group.position.x-se.position.x)<40,o=se?e-se.time:99,s=a?Vp(0,.25,o)*(1-Vp(1.2,1.6,o)):0,c=Math.abs(n.group.position.x-ne)<25;for(let i=0;i<2;i++){let a=i?1:-1,o=new G(t?-.35+a*.21:.35+a*.21,2.4,2.65),l=new G(o.x+a*.13,2.11,2.65),u=new G(o.x+a*.16,1.96,2.72);c&&i===1&&(l.set(o.x+.2,2.61,2.65),u.set(o.x+.25+Math.sin(e*5+t)*.09,2.88,2.65)),s>0&&(l.lerp(new G(o.x+a*.12,2.51,2.8),s),u.lerp(new G((t?-.35:.35)+a*(.035+Math.abs(Math.sin(e*9))*.065),2.56,2.98),s));for(let[e,a,s]of[[o,l,0],[l,u,1]]){F.copy(e).applyMatrix4(r);let o=a.clone().applyMatrix4(r);ue(N,t*4+i*2+s,F,o,n.group.scale.x)}}(c||a)&&ee.push({kind:a?`boat-cheer`:`boat-wave`,eventId:a?se.id:0,position:n.group.position.toArray()})}M.instanceMatrix.needsUpdate=N.instanceMatrix.needsUpdate=!0}return V(0),{group:r,update:V,perchBar:()=>f.group.visible?z?.bar??-1:-1,state:()=>({time:+te.toFixed(3),focus:+ne.toFixed(3),district:re.district||0,events:ee.map(e=>({...e,position:e.position.map(e=>+e.toFixed(3))})),pool:{pelicans:2,parrots:1,fish:15,ripples:6,droplets:18,duck:1,crab:1,passengers:2},waterScatter:+B.toFixed(3),reactions:{catchId:se?.id||0,waterId:ce?.id||0,fish:b.filter(e=>Yp(te,e.at,2.8)).map(e=>({eventId:e.id,cause:e.cause,at:e.at}))},parrotPerch:z}),stats:{actors:22,instancedFish:15,pooledRipples:6,pooledDroplets:18}}}var Yp=(e,t,n)=>e>=t&&e-t<n;function Xp(){let e=null,t=0,n=-1,r=[],i={release:0,catch:0,low:0,water:0},a=e=>({x:Number(e?.x)||0,y:Number(e?.y)||0,z:Number(e?.z)||0});function o(o,s={}){let c=[];if(s.mode!==`playing`)return e=null,n=-1,c;let l={phase:s.phase,active:s.active??0,release:s.releaseCount,catchAt:s.catchAt,position:a(s.hero)},u=e=>{let n={type:e,id:++t,time:o,position:{...l.position},active:l.active,release:l.release??i.release};c.push(n),r.push(n),r.length>8&&r.shift(),i[e]++};if(e){(Number.isFinite(l.release)&&Number.isFinite(e.release)?l.release>e.release:l.phase===`fly`&&e.phase===`swing`)&&(u(`release`),n=-1),l.phase===`swing`&&e.phase!==`swing`&&l.active!==e.active&&(Number.isFinite(l.catchAt)?l.catchAt>0&&Math.abs(o-l.catchAt)<.3:e.phase===`fly`)&&u(`catch`),l.phase===`swing`&&e.phase===`water`&&(n=-1);let t=l.release??i.release,r=Number.isFinite(s.velocity?.y)?s.velocity.y<-.25:l.position.y<e.position.y-.001;[`fly`,`fumble`].includes(l.phase)&&l.position.y<-2.8&&r&&n!==t&&(u(`low`),n=t),l.phase===`water`&&e.phase!==`water`&&u(`water`)}return e=l,c}return{update:o,state:()=>({counts:{...i},recent:r.map(e=>({...e,position:{...e.position}}))})}}function Zp(e,t,n){let r=new To;r.name=`coastal-interactive-details`,e.add(r);let i=new Qc({vertexColors:!0,roughness:.72,side:2}),a=new or(1,1,1),o=new Jc(1,10,7),s=new To;r.add(s);let c=t[0].x0+23,l=new nc([[0,0],[.37,0],[.52,.13],[.48,.3],[.3,.36],[0,.36]].map(e=>new U(...e)),16),u=new oc(.44,.19,10),d=new ac(.028,.028,1.05,6),f=[[l,`#d9954e`],[new ac(.45,.45,.1,16),`#e8d7aa`,[0,.22,0]],[u,`#4d686b`,[0,1.86,0]]];for(let e of[-1,1])for(let t of[-1,1])f.push([d,`#708887`,[e*.25,1.19,t*.25]]);f.push([o,`#c5a575`,[0,1.99,0],[.055,.075,.055]]),s.add(new J(Wp(f),i));let p=new To;p.position.y=1.69,s.add(p);let m=new nc([[.04,.4],[.09,.38],[.14,.32],[.17,.19],[.23,.06],[.3,.02],[.3,0],[.25,0],[.19,.07],[.13,.26],[.04,.34]].map(e=>new U(...e)),16);m.translate(0,-.4,0),p.add(new J(Wp([[m,`#bd9857`]]),i));let h=new To;p.add(h),h.add(new J(Wp([[new ac(.014,.014,.31,5),`#435859`,[0,-.18,0]],[o,`#635b45`,[0,-.35,0],[.048,.055,.048]]]),i));let g=new G(t[2].x0+15,n+1.03,-8),_=Wp([[new ac(.13,.19,1.15,8),`#758b81`,[g.x,n+.47,g.z]],[new ac(.25,.25,.09,10),`#d1c09c`,[g.x,g.y,g.z]]]);r.add(new J(_,i));let v=new To;v.rotation.order=`YXZ`,r.add(v);let y=[0,.96,0,-.58,0,0,0,0,.075,0,.96,0,0,0,.075,.58,0,0,-.58,0,0,0,-.73,0,0,0,.075,0,0,.075,0,-.73,0,.58,0,0],b=[];for(let e=0;e<4;e++){let t=new K([`#e7a4b2`,`#a3d7c6`,`#e8c98a`,`#d5c1c9`][e]);for(let e=0;e<3;e++)b.push(t.r,t.g,t.b)}let x=new Bn;x.setAttribute(`position`,new q(y,3)),x.setAttribute(`color`,new q(b,3)),x.computeVertexNormals(),v.add(new J(x,i));let S=Wp([[a,`#f1dec0`,[0,.115,-.013],[.018,1.67,.018]],[a,`#f1dec0`,[0,0,-.013],[1.16,.018,.018]]]);v.add(new J(S,i));let C=new ss(new jr(.19,.22),new Qc({color:`#edc2ba`,roughness:.85,side:2}),6);C.frustumCulled=!1,r.add(C);let w=new Bn;w.setAttribute(`position`,new q(new Float32Array(30),3));let T=new ms(w,new cs({color:`#d2c4aa`,transparent:!0,opacity:.65}));T.frustumCulled=!1,r.add(T);let E=new tn,D=new G,O=[],k=0,A=null,j=null,M=0;function N(e,r={},i=[]){let a=Math.min(.05,Math.max(0,e-k));k=e,O.length=0;for(let e of i)e.type===`catch`&&(A=e),e.type===`water`&&(j=e);r.mode!==`playing`&&(A=j=null);let o=r.hero?.x??t[0].x0,l=A?e-A.time:99,u=j?e-j.time-Math.abs(j.position.x-c)/12:99,d=l>=0&&l<2&&Math.abs(A.position.x-c)<28?Math.sin(l*16)*Math.exp(-l*2.1):0,f=u>=0&&u<3&&Math.abs(j.position.x-c)<32?Math.sin(u*9)*Math.exp(-u*1.5):0;s.position.set(c,n+.015+Math.sin(e*.8)*.045+f*.13,-7.6),s.rotation.set(Math.sin(e*.55)*.035,0,Math.sin(e*.7)*.045+f*.21),p.rotation.z=d*.5+Math.sin(e*.7)*.025+f*.34,h.rotation.z=-d*.61-f*.39,s.visible=Math.abs(o-c)<42,s.visible&&Math.abs(d)>.04&&O.push({kind:`bell-buoy`,eventId:A.id,cause:`catch`,position:s.position.toArray()});let m=Number.isFinite(r.wind)?r.wind:.2;M+=(m-M)*(1-Math.exp(-a*2.5)),v.position.set(g.x-1.7+Math.sin(e*.53)*.45+M*.42,5.8+Math.sin(e*.76)*.27,g.z-.8+Math.sin(e*.39)*.3),v.rotation.set(-.12+Math.sin(e*.8)*.045,.85+M*.13,.1+Math.sin(e*.9)*.13+M*.07);let _=Math.abs(o-g.x)<45;v.visible=C.visible=T.visible=_,v.updateMatrixWorld(!0);for(let t=0;t<6;t++)D.set(Math.sin(e*3.3-t*.7)*(.07+t*.018),-.9-t*.24,Math.sin(e*2.2-t*.6)*.08),D.applyMatrix4(v.matrixWorld),E.position.copy(D),E.rotation.set(Math.sin(e*3-t)*.24,v.rotation.y,Math.sin(e*3.3-t*.7)*.43),E.scale.setScalar(1-t*.055),E.updateMatrix(),C.setMatrixAt(t,E.matrix);C.instanceMatrix.needsUpdate=!0;let y=w.attributes.position;for(let e=0;e<10;e++){let t=e/9;D.lerpVectors(g,v.position,t),D.y-=Math.sin(t*Math.PI)*.2,y.setXYZ(e,D.x,D.y,D.z)}y.needsUpdate=!0,_&&O.push({kind:`wind-kite`,wind:+M.toFixed(3),position:v.position.toArray()})}return N(0),{group:r,update:N,state:()=>({events:O.map(e=>({...e})),pool:{bellBuoys:1,kites:1,tailPanels:6}})}}function Qp(e,t=wd){let n=new To;n.name=`coastal-sport-yacht`;let r=new $c({color:`#e7e6db`,roughness:.29,metalness:0,clearcoat:.65,clearcoatRoughness:.22}),i=new Qc({color:`#cab18d`,roughness:.84,...t(`timber`)}),a=new $c({color:`#244d58`,metalness:.08,roughness:.12,clearcoat:.8,envMapIntensity:1.2}),o=new Qc({color:`#b1bfc3`,metalness:.88,roughness:.24}),s=new $c({color:`#cabca3`,roughness:.91,sheen:.18,sheenRoughness:.8}),c=new Qc({color:`#244754`,roughness:.42,metalness:.1}),l=[[-5,1.23],[-4,1.48],[-2,1.61],[.5,1.55],[2.4,1.26],[4,.76],[5.15,.24],[5.55,.035]],u=[[-1,.91],[-.97,.25],[-.74,-.34],[-.31,-.62],[0,-.67],[.31,-.62],[.74,-.34],[.97,.25],[1,.91]],d=u.length,f=[],p=[];function m(e){let t=0;for(;t<l.length-2&&e>l[t+1][0];)t++;let n=l[t],r=l[t+1],i=H.clamp((e-n[0])/(r[0]-n[0]),0,1),a=i*i*(3-2*i);return n[1]+(r[1]-n[1])*a}let h=e=>.22*Math.max(0,(e-1)/4.55)**2;for(let e=0;e<=56;e++){let t=-5+e/56*10.55,n=m(t);for(let[e,r]of u)f.push(e*n,r+h(t),t);if(e)for(let t=0;t<d;t++){let n=(e-1)*d+t,r=(e-1)*d+(t+1)%d,i=e*d+t,a=e*d+(t+1)%d;p.push(n,r,i,r,a,i)}}let g=new Bn;g.setAttribute(`position`,new q(f,3)),g.setIndex(p),g.computeVertexNormals();let _=new J(g,r);_.name=`lofted-fibreglass-hull`,n.add(_);let v=(e,t,r=0,i=0,a=0)=>{let o=new J(e,t);return o.position.set(r,i,a),n.add(o),o},y=(e,t,n,r,i,a,o,s=.06)=>v(new bd(i,a,o,2,s),e,t,n,r),b=new sc;for(let e=0;e<=56;e++){let t=-5+e/56*10.55,n=-m(t)*.94;e?b.lineTo(n,-t):b.moveTo(n,-t)}for(let e=56;e>=0;e--){let t=-5+e/56*10.55;b.lineTo(m(t)*.94,-t)}b.closePath();let x=new Kc(b);x.rotateX(-Math.PI/2),Ed(x,1.5),v(x,i,0,.94,0);let S=[-1.21,1.1,-2.15,1.21,1.1,-2.15,-1.02,2.15,-1.83,1.02,2.15,-1.83,-1.17,1.1,1.35,1.17,1.1,1.35,-.94,2.15,.76,.94,2.15,.76],C=new Bn;C.setAttribute(`position`,new q(S,3)),C.setIndex([0,2,1,1,2,3,4,5,6,5,7,6,0,4,2,2,4,6,1,3,5,3,7,5,2,6,3,3,6,7]),C.computeVertexNormals(),v(C,a),y(r,0,2.22,-.49,2.6,.18,3.85,.08),y(r,0,1.08,-.42,2.5,.16,3.75,.06);let w=(e,t,n,r=12)=>v(new Xc(new Fs(e.map(e=>new G(...e))),r,t,6,!1),n);for(let e of[-1,1])w([[e*1.21,1.1,-2.15],[e*1.02,2.15,-1.83],[e*.94,2.15,.76],[e*1.17,1.1,1.35]],.026,o),w([[e*1.19,1.12,.15],[e*.98,2.15,-.05]],.025,o,4);w([[0,1.1,1.36],[0,2.15,.77]],.026,o,4),y(r,0,1.05,-3.78,2.45,.22,1.5,.12),y(s,0,1.25,-3.93,2.13,.22,.77,.1),y(s,0,1.55,-4.31,2.13,.48,.16,.07);for(let e of[-1,1])y(s,e*.88,1.27,-2.9,.39,.24,1.06,.07);y(s,0,1.16,2.69,1.68,.17,1.58,.09),y(r,0,2.45,-1.08,.98,.2,.8,.08),y(c,0,2.58,-1.08,.67,.06,.53,.025),w([[-.93,2.3,-1.55],[-.88,2.87,-1.28],[.88,2.87,-1.28],[.93,2.3,-1.55]],.042,r,16),v(new ac(.045,.045,.45,8),o,0,3.07,-1.28),y(r,0,3.29,-1.28,.69,.11,.13,.04);for(let e of[-1,1]){let t=[];for(let n=0;n<=20;n++){let r=-4.65+n/20*9.95;t.push([e*m(r)*.92,1.39+h(r),r])}w(t,.021,o,32);for(let t=0;t<9;t++){let n=-4.4+t*1.15,r=e*m(n)*.92,i=.95+h(n);v(new ac(.016,.016,.44,5),o,r,i+.22,n)}for(let t of[-4.4,2.2,4.5])y(o,e*m(t)*.83,1.03+h(t),t,.1,.045,.3,.015);let n=[];for(let t=0;t<=18;t++){let r=-4.8+t/18*10.05;n.push([e*m(r)*.985,.29+h(r),r])}w(n,.025,c,24)}let T=new sc;T.moveTo(-1.23,.91);for(let[e,t]of u.slice(1))T.lineTo(e*1.23,t);T.closePath();let E=new Kc(T);return E.rotateY(Math.PI),v(E,r,0,0,-5),n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e(n),n.userData.animated=!0,n}var $p=-8.35,em=-7.95,tm={x:-7,y:-3.5,z:0,width:9,depth:7},nm=new G(-.35,.1,-.93).normalize();function rm(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);if(e===`deck`){n.fillStyle=`#c6a17a`,n.fillRect(0,0,256,256);for(let e=0;e<8;e++){n.fillStyle=e%2?`#ba946e`:`#c8a783`,n.fillRect(0,e*32+1,256,30),n.fillStyle=`#715c45`,n.fillRect(0,e*32,256,1);for(let t=0;t<12;t++)n.fillStyle=`rgba(86,62,40,${.035+t%3*.012})`,n.fillRect((t*37+e*13)%256,e*32+3+t*2,40+t*8,1);n.fillStyle=`rgba(82,60,38,.45)`,n.fillRect(e%2*128+10,e*32+7,2,2),n.fillRect(e%2*128+10,e*32+24,2,2)}}else{n.fillStyle=e===`sand`?`#d5c7a4`:e===`grass`?`#8d9c79`:`#c1bfb3`,n.fillRect(0,0,256,256);let t=e===`sand`?913:171,r=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let e=0;e<4200;e++){let e=.018+r()*.05;n.fillStyle=r()>.5?`rgba(255,250,226,${e})`:`rgba(61,66,59,${e})`,n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}if(e===`stone`){n.strokeStyle=`rgba(68,76,77,.2)`,n.lineWidth=1;for(let e=0;e<=4;e++)n.beginPath(),n.moveTo(e*64,0),n.lineTo(e*64,256),n.stroke(),n.beginPath(),n.moveTo(0,e*64),n.lineTo(256,e*64),n.stroke()}}let r=new Es(t);return r.colorSpace=M,r.wrapS=r.wrapT=i,r.anisotropy=4,r}function im(e,t){let n=e.image.getContext(`2d`).getImageData(0,0,256,256).data,r=new Uint8Array(262144),a=new Uint8Array(r.length);for(let e=0;e<256;e++)for(let i=0;i<256;i++){let o=(e*256+i)*4,s=(n[o]+n[o+1]+n[o+2])/765,c=Math.sin(i*.37+Math.sin(e*.12)*1.7)*Math.sin(i*.063+e*.11),l=t===`sand`?Math.sin(i*.12+e*.035+Math.sin(e*.04))*.1:0,u=H.clamp(.48+(s-.56)*.65+c*(t===`deck`?.035:.012)+l,0,1),d=H.clamp((t===`deck`?.68:.88)+(1-s)*.12+c*.04,0,1);r[o]=r[o+1]=r[o+2]=u*255,r[o+3]=255,a[o]=a[o+1]=a[o+2]=d*255,a[o+3]=255}let o=t=>{let n=new Yo(t,256,256,v);return n.wrapS=n.wrapT=i,n.minFilter=f,n.magFilter=u,n.generateMipmaps=!0,n.repeat.copy(e.repeat),n.anisotropy=4,n.needsUpdate=!0,n};return{bumpMap:o(r),bumpScale:t===`deck`?.065:t===`sand`?.11:.045,roughnessMap:o(a)}}function am(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||i.material.isShaderMaterial||Array.isArray(i.material))return;for(let t=i;t&&t!==e;t=t.parent)if(t.userData.animated)return;let a=i.material;n.has(a)||n.set(a,{geometries:[],cast:!1,receive:!1});let o=n.get(a),s=i.geometry.clone().applyMatrix4(new At().multiplyMatrices(t,i.matrixWorld));if(s.index){let e=s.toNonIndexed();s.dispose(),s=e}for(let e of Object.keys(s.attributes))[`position`,`normal`,`uv`].includes(e)||s.deleteAttribute(e);s.attributes.uv||s.setAttribute(`uv`,new q(new Float32Array(s.attributes.position.count*2),2)),o.geometries.push(s),o.cast||(o.cast=i.castShadow),o.receive||(o.receive=i.receiveShadow),r.push(i)});for(let e of r)e.removeFromParent();for(let e of new Set(r.map(e=>e.geometry)))e.dispose();for(let[t,r]of n){let n=hd(r.geometries,!1);if(!n)throw Error(`Coastal material batch could not be merged`);let i=new J(n,t);i.castShadow=r.cast,i.receiveShadow=r.receive,e.add(i);for(let e of r.geometries)e.dispose()}return{before:r.length,after:n.size}}function om(e,t){let n=[],r=[],i=[],a=[],o=new K(`#738b58`),s=new K(`#b0ac78`),c=new K;for(let l=0;l<=100;l++){let u=H.lerp(e,t,l/100),d=-63.5+Math.sin(u*.037)*3.2+Math.sin(u*.087)*.8,f=-134+Math.sin(u*.025+1)*4.5;for(let e=0;e<=18;e++){let t=e/18,p=H.lerp(d,f,t),m=-7.915+Math.sin(Math.min(1,t*4.8)*Math.PI)*(.34+Math.sin(u*.071)*.15)+Math.sin(t*Math.PI)*(.1+Math.sin(u*.051)*.035);n.push(u,m,p),r.push(u/14,p/14);let h=.5+Math.sin(u*.065+p*.12)*.22+Math.sin(u*.17-p*.07)*.13;if(c.lerpColors(o,s,h*.48),i.push(c.r,c.g,c.b),l&&e){let t=l*19+e;a.push(t-18-2,t,t-1,t-18-2,t-18-1,t)}}}let l=new Bn;return l.setAttribute(`position`,new q(n,3)),l.setAttribute(`uv`,new q(r,2)),l.setAttribute(`color`,new q(i,3)),l.setIndex(a),l.computeVertexNormals(),l}function sm(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);for(let e=0;e<17;e++){let t=12+e*6.2,n=14+e*31%59;r.strokeStyle=e%3?`#5c7650`:`#a5aa6e`,r.lineWidth=e%3?3:1.6,r.beginPath(),r.moveTo(64,128),r.quadraticCurveTo(60+(t-64)*.3,70,t,n),r.stroke(),e%3==0&&(r.fillStyle=`#b3aa74`,r.beginPath(),r.ellipse(t,n+4,2.4,10,-.3,0,Math.PI*2),r.fill())}let i=new Es(n);i.colorSpace=M;let a=new jr(2.8,1.5);a.translate(0,.75,0);let o=[a,a.clone().rotateY(Math.PI/3),a.clone().rotateY(-Math.PI/3)],s=hd(o,!1);o.forEach(e=>e.dispose());let c=new Qc({map:i,alphaTest:.4,side:2,roughness:1}),l=Math.ceil((t-e)/3.6),u=new ss(s,c,l),d=new tn,f=new K;for(let t=0;t<l;t++){let n=e+t*3.6,r=-64.8+Math.sin(n*.037)*3.2+Math.sin(t*1.77)*2.4;d.position.set(n,-7.8950000000000005,r),d.rotation.y=t*2.39,d.scale.setScalar(.65+t%5*.11),d.updateMatrix(),u.setMatrixAt(t,d.matrix),f.setHSL(.21+t%3*.015,.13,.68+t%4*.035),u.setColorAt(t,f)}return u.receiveShadow=!0,u}function cm(e,t,n,r,i){let a=[],o=[];for(let i=0;i<=120;i++){let s=H.lerp(e,t,i/120),c=n(s);if(a.push(s,em,c,s,em,r),i){let e=i*2;o.push(e-2,e-1,e,e-1,e+1,e)}}let s=new Bn;s.setAttribute(`position`,new q(a,3));let c=[];for(let e=0;e<a.length;e+=3)c.push(a[e]/12,a[e+2]/12);s.setAttribute(`uv`,new q(c,2)),s.setIndex(o),s.computeVertexNormals();let l=new J(s,i);l.receiveShadow=!0;let u=[],d=[];for(let r=0;r<=120;r++){let i=H.lerp(e,t,r/120),a=n(i);if(u.push(i,-7.94,a,i,-9.85,a),r){let e=r*2;d.push(e-2,e-1,e,e-1,e+1,e)}}let f=new Bn;f.setAttribute(`position`,new q(u,3)),f.setIndex(d),f.computeVertexNormals();let p=new J(f,new Qc({color:10267298,roughness:.92,side:2})),m=new To;return m.add(l,p),m}function lm(e,t){let n=new mr({uniforms:{uTime:{value:0},uSunDirection:{value:nm.clone()},uHorizon:{value:new K(`#f7a28d`)},uZenith:{value:new K(`#7d9fb4`)},uDeep:{value:new K(`#075465`)},uShallow:{value:new K(`#209b9c`)},uEvening:{value:0},uSkyMap:{value:null},uHasSkyMap:{value:0},uSkyTexel:{value:new U(1/1774,1/887)},uSkyMapping:{value:new G(0,.64,.27)},uBoatTrails:{value:[new Ye(0,-500,1,0),new Ye(0,-500,1,0)]}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * .24 + uTime * .7) * cos(p.z * .31 + uTime * .38) * .075;
        p.y += sin(p.x * .59 - p.z * .42 + uTime * .92) * .028;
        vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDirection, uHorizon, uZenith, uDeep, uShallow;
      uniform float uEvening;
      uniform sampler2D uSkyMap;
      uniform float uHasSkyMap;
      uniform vec2 uSkyTexel;
      uniform vec3 uSkyMapping;
      uniform vec4 uBoatTrails[2];
      varying vec3 vWorld;
      ${Tu}
      void main() {
        vec2 p = vWorld.xz;
        float a = dot(p, vec2(.34, .22)) + uTime * .55;
        float b = dot(p, vec2(3.1, .8)) - uTime;
        float c = dot(p, vec2(7.8, 2.4)) + uTime * 1.6;
        vec3 n = normalize(vec3(
          cos(a) * .006 + cos(b) * .013 + sin(c) * .005,
          1.0,
          cos(a) * .004 + cos(b) * .004 + cos(c) * .002
        ));
        vec3 view = normalize(cameraPosition - vWorld);
        vec3 reflection = reflect(-view, n);
        float fresnel = .11 + .79 * pow(1.0 - max(dot(n, view), 0.0), 3.5);
        float horizon = pow(1.0 - clamp(reflection.y, .0, 1.0), 3.0);
        vec3 sky = mix(uZenith, uHorizon, horizon);
        // Large cloud forms stay coherent while short wind ripples break up
        // sunlight. Warping both at the same strength made closed marble cells.
        vec3 skyReflection = reflect(-view, normalize(mix(vec3(0., 1., 0.), n, .20)));
        if (uHasSkyMap > .5) sky = sampleCoastalReflection(uSkyMap, skyReflection, sky, uSkyTexel, uSkyMapping, .55);
        float depth = (1.0 - smoothstep(-75.0, -13.0, p.y));
        vec3 water = mix(uShallow, uDeep, depth * .78 + .15);
        float caustic = pow(max(0.0, sin(p.x * 1.8 + uTime * .18) * sin(p.y * 2.1 - uTime * .13)), 7.0);
        water += vec3(.016, .045, .032) * caustic * (1.0 - depth);
        vec3 colour = mix(water, sky, fresnel * .73);
        float sun = max(0.0, dot(reflection, uSunDirection));
        float sparkle = pow(sun, 320.0) * 2.0 + pow(sun, 30.0) * .12;
        colour += vec3(1.0, .48, .2) * sparkle;
        // Stretch the sunset into a broken path across the small surface ripples.
        float sunTrack = pow(max(dot(normalize(reflection.xz), normalize(uSunDirection.xz)), 0.0), 54.0);
        sunTrack *= exp(-abs(reflection.y - uSunDirection.y) * 6.0);
        float broken = .2 + .8 * pow(max(0.0, sin(p.x * 5.1 + p.y * 7.4 + uTime * .65)), 4.0);
        colour += vec3(.72, .28, .095) * sunTrack * broken * .24;
        float backEdge = -41.5 - sin(p.x * .027) * 1.2 - sin(p.x * .069 + .4) * .6;
        float frontEdge = 18.0 + sin(p.x * .022 + .3) * 2.8;
        float shore = min(abs(p.y - backEdge), abs(p.y - frontEdge));
        float lap = sin(p.x * .8 + uTime * .78) * .2 + sin(p.x * 2.1 - uTime * .65) * .08;
        float foam = pow(1.0 - smoothstep(.0, .95, shore + lap), 2.0);
        colour = mix(colour, vec3(.46, .64, .58), foam * .30);
        // Kelvin-like wakes stay attached to the physical, moving hulls.
        float wake = 0.0;
        for (int i = 0; i < 2; i++) {
          vec2 delta = p - uBoatTrails[i].xy;
          vec2 direction = normalize(uBoatTrails[i].zw);
          float behind = -dot(delta, direction);
          float across = dot(delta, vec2(-direction.y, direction.x));
          float envelope = smoothstep(1.4, 3.8, behind) * (1.0 - smoothstep(19.0, 37.0, behind));
          float spread = .65 + max(0.0, behind) * .19;
          float edge = exp(-pow((abs(across) - spread) / (.24 + max(0.0, behind) * .018), 2.0));
          float wash = exp(-across * across / (.42 + max(0.0, behind) * .13));
          float broken = .60 + .4 * sin(behind * 3.8 - uTime * 2.4 + across * 2.1);
          wake += envelope * (edge * .43 + wash * .14) * broken;
        }
        colour = mix(colour, vec3(.64, .77, .71), clamp(wake, 0.0, .55));
        float ripple = sin(p.x * 4.1 + p.y * 2.9 + uTime * 1.2);
        colour += vec3(.04, .075, .07) * pow(max(ripple, 0.0), 20.0) * fresnel * .13;
        float haze = smoothstep(100.0, 410.0, distance(cameraPosition.xz, p));
        colour = mix(colour, uHorizon * .73 + uZenith * .27, haze * .78);
        colour *= 1.0 - uEvening * .12;
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:2}),r=new jr(t-e+800,1e3,200,100);r.rotateX(-Math.PI/2);let i=new J(r,n);return i.position.set((e+t)/2,$p,-100),i.frustumCulled=!1,i.name=`coastalLagoon`,{ocean:i,material:n}}function um(){return Qp(am)}function dm(e,t){let n=t[0].group.children.filter(e=>e.isMesh),r=n.map(n=>{let r=new ss(n.geometry,n.material,t.length);return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,e.add(r),r}),i=new Set(n.map(e=>e.geometry)),a=new Set(n.map(e=>e.material)),o=new Set,s=new Set;for(let e of t)for(let t of[...e.group.children])i.has(t.geometry)||o.add(t.geometry),a.has(t.material)||s.add(t.material),t.removeFromParent();o.forEach(e=>e.dispose()),s.forEach(e=>e.dispose());function c(){t.forEach((e,t)=>{e.group.updateMatrix(),r.forEach(n=>n.setMatrixAt(t,e.group.matrix))}),r.forEach(e=>{e.instanceMatrix.needsUpdate=!0})}return c(),{update:c,parts:r.length,instances:t.length}}function fm(e,t,n,r,i,a,o,s){let c=new J(Ed(new or(r,.32,i),1.5),o);c.position.set(t,a-.16,n),c.castShadow=c.receiveShadow=!0,e.add(c);let l=new ac(.16,.2,a-$p+1.3,8);for(let o of[-1,1])for(let c of[-1,1]){let u=new J(l,s);u.position.set(t+o*(r/2-.35),-9+(a-$p+1.3)/2,n+c*(i/2-.5)),e.add(u)}return c}function pm(e,t){let n=new To;n.name=`coastalWorld`,e.add(n);let r=t[0].x0-165,i=t[3].x1+100;rm(`deck`).repeat.set(2,6),rm(`stone`).repeat.set(1,1);let a=rm(`sand`);a.repeat.set(1,1);let o=rm(`grass`);o.repeat.set(1,1);let s=new Qc({color:14929582,roughness:.85,metalness:0,...wd(`timber`)}),c=new Qc({color:12105386,roughness:.88,side:2,...wd(`stone`)}),l=new Qc({map:a,color:15916465,roughness:1,side:2,...im(a,`sand`)}),u=new Qc({color:5729128,roughness:.8}),d=new Qc({color:12899020,roughness:.34,metalness:.65}),{ocean:f,material:p}=lm(r,i);n.add(f),n.add(cm(r,i,e=>-23.6-Math.sin(e*.027)*.6-Math.sin(e*.069+.4)*.35,-160,c)),n.add(cm(r,i,e=>18+Math.sin(e*.022+.3)*2.8,140,l));let m=new J(om(r,i),new Qc({map:o,color:16777215,vertexColors:!0,roughness:1,side:2,...im(o,`grass`)}));m.receiveShadow=!0,n.add(m,sm(r,i));let h=new J(Ed(new or(i-r,.4,5),1.5),s);h.position.set((r+i)/2,-8.03,21),h.receiveShadow=!0,n.add(h);let g=new J(Ed(new or(i-r,.35,3.5),2.5),c);g.position.set((r+i)/2,-7.9,-24.7),g.receiveShadow=!0,n.add(g);let _=new To;_.name=`marina`,n.add(_);let v=[];for(let[e,t]of[-95,-56,-12,18,45,88,122,160,198,230].entries()){fm(_,t,-20.2,1.55,11,-7.75,s,u);let n=um();n.position.set(t+3.8,-8.29,-18.2-e%2*1),n.rotation.y=Math.PI*(.93+e%4*.035),n.scale.setScalar(.66+e%3*.1),_.add(n),v.push({group:n,y:n.position.y,phase:e*1.7,transit:e===2||e===7})}let y=dm(n,v),b=Rp(t[0].x0,t[3].x1,$p),x=Lp(n,t[0].x0,t[3].x1),S=Jp(n,t,$p),C=Xp(),w=Zp(n,t,$p),T=0,E=null,D=!1,O=-1/0,k=!1;function A(e){if(!e?.id){E=null,D=!1,O=-1/0,k=!1;return}let t=`${e.id}:${e.variant||0}:${e.runId||0}`,n=E?.token===t;n||(O=-1/0,D=!1,k=!1),e.status===`completed`&&(!n||E.status!==`completed`)&&(D=!0),E={token:t,id:e.id,variant:e.variant||0,environment:e.environment,startIndex:e.startIndex,endIndex:e.endIndex,status:e.status}}let j=[],M=new To;M.name=`coastalMenuPier`,n.add(M),fm(M,tm.x,0,9,7,tm.y,s,u);let N=new J(new or(9.2,.08,.1),d);N.position.set(-7,tm.y+.01,-3.42),M.add(N);let P=new J(Ed(new or(3.1,.22,17.8),1.5),s);P.position.set(-7,-5.68,11.8),P.rotation.x=Math.atan2(4.45,17.3),P.receiveShadow=!0,M.add(P);let F=new Qc({color:10794419,metalness:.65,roughness:.3});for(let e of[-11.55,-2.45]){let t=new J(new ac(.035,.035,5.8,6),F);t.rotation.x=Math.PI/2,t.position.set(e,-2.5,0),M.add(t);for(let t of[-2.8,0,2.8]){let n=new J(new ac(.03,.03,.95,6),F);n.position.set(e,-2.98,t),M.add(n)}}let I=new ss(new ac(.085,.12,1.2,6),new Qc({color:2111288,roughness:.6,metalness:.45}),Math.ceil((i-r)/9)),L=new ss(new ac(.105,.105,.13,6),new Qc({color:16767392,emissive:16759927,emissiveIntensity:.8,roughness:.4}),I.count),R=new tn;for(let e=0;e<I.count;e++)R.position.set(r+e*9,-7.3500000000000005,18.6),R.updateMatrix(),I.setMatrixAt(e,R.matrix),R.position.y+=.48,R.updateMatrix(),L.setMatrixAt(e,R.matrix);n.add(I,L);let ee=new J(new or(i-r+250,1.2,22),new Qc({color:5401957,roughness:1}));ee.position.set((r+i)/2,-7.95,-145),n.add(ee);let te=am(_),ne=am(M),re=Af(n,t);re.group.position.z=-6;let z=tm.x;function ie(e,t={}){T=e;let n=C.update(e,t);D&&t.hero&&(D=!1,O=e,n.some(e=>e.type===`catch`&&e.active===E.endIndex)||n.push({type:`catch`,id:`show:${E.token}`,time:e,active:E.endIndex,position:{x:t.hero.x,y:t.hero.y,z:t.hero.z||0},source:`completed-show`})),k=E?.status===`completed`&&e-O<2.2&&t.mode!==`menu`;let r=k?{...t,mode:`playing`}:t;p.uniforms.uTime.value=e,j.length=0;let i=0;for(let t of v)if(t.transit){let n=b.sample(e,i===0?.075:.58,t.group);p.uniforms.uBoatTrails.value[i++].set(n.x,n.z,n.dx,n.dz),j.push(n)}else t.group.position.y=t.y+Math.sin(e*.7+t.phase)*.065,t.group.rotation.z=Math.sin(e*.48+t.phase)*.014;y.update(),x.update(e,r,n),S.update(e,r,v,n),w.update(e,r,n),re.update?.(e,r,n)}function ae(e,n){z=n;let r=H.clamp((n-t[0].x0)/(t[3].x1-t[0].x0),0,1);p.uniforms.uEvening.value=r;let i=e.palette;if(i?.sunDirection?.isVector3&&p.uniforms.uSunDirection.value.copy(i.sunDirection),i?.horizon?.isColor&&p.uniforms.uHorizon.value.copy(i.horizon),i?.zenith?.isColor&&p.uniforms.uZenith.value.copy(i.zenith),e.coastalSky?.texture){let t=e.coastalSky;p.uniforms.uSkyMap.value=t.texture,p.uniforms.uHasSkyMap.value=1,p.uniforms.uSkyTexel.value.copy(t.texelSize),p.uniforms.uSkyMapping.value.set(t.panoramaMapping.rotation,t.panoramaMapping.horizon,t.panoramaMapping.strength*.28)}e.setDistrict?.(r*3),re.setFocus?.(z),_.visible=!0,M.visible=n<t[0].x1}return{group:n,update:ie,applyMood:ae,setProgramme:A,ready:Promise.all([Td(),re.ready]).then(e=>e.every(Boolean)),perchBar:S.perchBar,spots:[],marquee:null,bulbCount:0,menuPlatform:tm,water:f,lifeState:()=>({time:+T.toFixed(3),programme:E?{...E,celebrating:k}:null,movingBoats:j.map(e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,+t.toFixed(3)]))),birds:x.positions(),birdReactions:x.reactions(),interactions:C.state(),details:w.state(),city:re.lifeState?.(),surprises:S.state()}),batches:{marina:te,platform:ne,boats:{materials:y.parts,instances:y.instances},surprises:S.stats}}}var mm=20260718,hm={2:4.445,3:4.54,4:4.48,15:4.62,16:4.2,19:4.53,27:4.56,28:4.68,29:8.78,32:4.56,33:4.31,34:4.28},gm=(e,t,n)=>Math.max(t,Math.min(n,e));function _m(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function vm(e){let t=e%12,n=Math.floor(e/12),r=t<3?`learning`:t===5?`monkey`:t===3||t===9?`precision`:t===7||t===8?`traverse`:t>=10?`moving`:`swing`;return{type:r,kind:r,index:e,district:n,ring:r===`precision`,assisted:r===`monkey`}}var ym=1.2;function bm(e){return ym+.10000000000000009*gm((e-1)/46,0,1)}var xm=_m(mm),Sm=[0];for(let e=1;e<48;e++){let t=Math.floor(e/12),n=vm(e-1),[r,i]=e<4?[4.2,4.6]:[[4,4.7],[4.1,4.9],[4.2,5],[4.3,5.2]][t],a=(r+xm()*(i-r))*.85;Sm.push(Sm[e-1]+(a+(n.type===`traverse`?.65:n.type===`monkey`?.3:0))*bm(e))}function Cm(e=mm,t=null){let n=_m(e),r=[],i=6.2;for(let e=0;e<48;e++){let t=Math.floor(e/12),a=e%12,o=e?Sm[e]-Sm[e-1]:0;if(e){let t=(n()-.5)*(e<4?.18:.28)+(6.2-i)*.16;o/bm(e)>4.15&&(t=-.08-n()*.12),i=gm(i+t,5.7,6.65)}let s=a===6?1.15:a===7?.82:a===8?.34:0,c=e>0&&(a===11||a===0),l=c||t===1&&a>0;r.push({x:Sm[e],bx:Sm[e],py:i+s,w:t,mv:l?(c?.6+t*.04:.12)+n()*.08:0,mvSpd:l?(c?1.05:.35)+n()*.15:0,mvPh:n()*Math.PI*2,theta:(e%2?1:-1)*(e<12?.06:.11)*n(),omega:0,encounter:vm(e)})}if(t){for(let[e,n]of Object.entries(t.heightOffsets||{})){let t=Number(e);r[t]&&(r[t].py+=Number(n)||0)}if(Array.isArray(t.ringLaunches))for(let e of r)e.encounter.ring=t.ringLaunches.includes(e.encounter.index);if(Array.isArray(t.movingTargets))for(let e of t.movingTargets)r[e]&&(r[e].mv=Math.max(.35,r[e].mv)*(t.movingScale||1),r[e].mvSpd=Math.max(.65,r[e].mvSpd))}for(let e=0;e<r.length-1;e++)r[e].encounter.ring&&(r[e].encounter.ringCenter={x:(r[e].x+r[e+1].x)/2+(e===4?.35:0),y:(r[e].py+r[e+1].py)/2-3.3-1.3402+(hm[e]??4.55),z:0,radius:e<6?1.6:1.5});return r}var wm=1.92,Tm=.6,Em=.55,Dm=6,Om=12,km=48,Am=H.clamp,jm=(e,t)=>1-Math.exp(-e*t);function Mm(e,t){return Array.isArray(e)?t.set(Number(e[0])||0,Number(e[1])||0,Number(e[2])||0):t.set(Number(e?.x)||0,Number(e?.y)||0,Number(e?.z)||0)}function Nm(e){let t=new To;t.name=`flightAtmosphere`,e.scene.add(t);let n=new Float32Array(72),r=new Float32Array(72);for(let e=0;e<Om;e++){let t=new K(e%4==0?`#315362`:e%3?`#e2eeeb`:`#f2d6ba`);t.toArray(r,e*6),t.clone().multiplyScalar(.5).toArray(r,e*6+3)}let i=new Bn;i.setAttribute(`position`,new An(n,3).setUsage(ne)),i.setAttribute(`color`,new An(r,3));let a=new cs({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),o=new _s(i,a);o.name=`airStreaks`,o.frustumCulled=!1,o.visible=!1,t.add(o);let s=new Float32Array(144).fill(-999),c=new Float32Array(km),l=new Bn;l.setAttribute(`position`,new An(s,3).setUsage(ne)),l.setAttribute(`aAlpha`,new An(c,1).setUsage(ne));let u=new mr({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uColor:{value:new K(`#e9dfcb`)}},vertexShader:`attribute float aAlpha;varying float vAlpha;
      void main(){vAlpha=aAlpha;vec4 view=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(2.8*12./max(1.,-view.z),1.,4.);
        gl_Position=projectionMatrix*view;}`,fragmentShader:`uniform vec3 uColor;varying float vAlpha;
      void main(){float circle=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(uColor,circle*vAlpha*.36);
        #include <colorspace_fragment>
      }`}),d=new ws(l,u);d.name=`gripChalk`,d.frustumCulled=!1,d.visible=!1,t.add(d);let f=Array.from({length:km},()=>({position:new G,velocity:new G,life:0,max:1})),p=0,m=6931,h=()=>(m=Math.imul(m,1664525)+1013904223>>>0,m/4294967296),g=new G,_=new G,v=new G,y=new G,b=new G,x=new G,S=new G,C=new G,w=new G,T={releases:0,catches:0,maxFov:0,maxOffset:0,maxLookAhead:0},E=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,D=1/0,O=1/0,k=0,A=0,j=0,M=0,N=`idle`,P=0,F=Pf(),I=Ff(),L=0,R={cameraOffset:new G,lookAhead:new G,fovKick:0,bank:0,release:re,catch:z,update:oe,setReducedMotion(e){E=!!e,E&&ee()},haptic(e){return E?0:e===`catch`?Math.round(Am(L*1.1,7,19)):F.mode===`monkey`?[9,18,12]:F.mode===`high`?[7,16,10]:9},debug(){return{...T,phase:N,reducedMotion:E,speed:P,cameraOffset:R.cameraOffset.toArray(),lookAhead:R.lookAhead.toArray(),fovKick:R.fovKick,bank:R.bank,windVisible:o.visible,windOpacity:a.opacity,liveChalk:f.filter(e=>e.life>0).length,launchMode:F.mode,launchEffort:F.effort,launchAge:D,catchAge:O,pressure:{...I}}},dispose(){e.scene.remove(t),i.dispose(),a.dispose(),l.dispose(),u.dispose()}};function ee(){v.set(0,0,0),y.set(0,0,0),R.cameraOffset.set(0,0,0),R.lookAhead.set(0,0,0),R.fovKick=0,R.bank=0,k=A=M=0,D=O=1/0,o.visible=!1,a.opacity=0;for(let e of f)e.life=0;d.visible=!1}function te(e,t,n,r,i=!1){if(!E){for(let a=0;a<n;a++){let n=f[p++%km];n.position.copy(e),i||(n.position.y+=wm),n.position.x+=(h()-.5)*.15,n.position.z+=(h()-.5)*.5,n.velocity.copy(t).multiplyScalar(.16),n.velocity.x+=(h()-.5)*(r?1.3:.85),n.velocity.y+=.3+h()*.65,n.velocity.z+=(h()-.5)*.65,n.max=n.life=.25+h()*.22}d.visible=!0}}function re({velocity:e,quality:t=`good`,position:n,gripPosition:r,launchMode:i,effort:a,boost:o,impulse:s}={}){T.releases++,Mm(e??_,w),Mm(n??g,C),F=Pf({velocity:w,quality:t,launchMode:i,effort:a,boost:o,impulse:s}),D=0,O=1/0,k=0,!E&&(y.x-=Am(w.x*1.7,-10,10)*F.lag,y.y-=Am(w.y*1.3,-6.8,6.8)*F.liftLag,y.z+=5.2*F.power,r&&Mm(r,C),te(C,w,12,!1,!!r))}function z({impact:e,position:t,gripPosition:n,quality:r}={}){if(T.catches++,E)return;let i=Am(Number(e)||P||5,1,14);L=i,O=0,A=R.fovKick,D=1/0,Mm(t??g,C),y.y-=Am(i*.26,.8,2.9),y.x+=Am(_.x*.12,-.85,.85),y.z-=.65,k=Am(i/9,.35,1),n&&Mm(n,C),te(C,_,r===`perfect`?10:8,!0,!!n)}function ie(e){let t=Math.max(1,Math.ceil(e*120)),n=e/t;for(let e=0;e<t;e++)y.addScaledVector(v,-169*n),y.multiplyScalar(Math.exp(-19.76*n)),v.addScaledVector(y,n)}function ae(e){let t=0;for(let n=0;n<km;n++){let r=f[n];r.life>0?(r.life=Math.max(0,r.life-e),r.velocity.multiplyScalar(Math.exp(-2.2*e)),r.velocity.y-=e*.35,r.position.addScaledVector(r.velocity,e),r.position.toArray(s,n*3),c[n]=Math.sin(Math.min(1,r.life/r.max)*Math.PI*.85),t++):(s[n*3+1]=-999,c[n]=0)}d.visible=t>0&&!E,l.attributes.position.needsUpdate=!0,l.attributes.aAlpha.needsUpdate=!0}function B(e,t){let r=!E&&t?Am(I.wind,0,1)*.26*(1-I.apex*.22):0;if(M+=(r-M)*jm(r>M?9:5,e),o.visible=M>.003,a.opacity=M,!o.visible)return;x.copy(_),x.z=0,x.lengthSq()<.01?x.set(1,0,0):x.normalize(),S.set(-x.y,x.x,0),j+=P*e;let s=Am(P*.075,.28,.95);for(let e=0;e<Om;e++){let t=(e%2?1:-1)*(1.8+e*7%11*.25),r=(e%3-1)*2.8,i=((e*.61803399*14-j)%14+14)%14-7,a=g.x+x.x*i+S.x*t,o=g.y+1+x.y*i+S.y*t,c=e*6;n[c]=a,n[c+1]=o,n[c+2]=g.z+r,n[c+3]=a-x.x*s,n[c+4]=o-x.y*s,n[c+5]=g.z+r}i.attributes.position.needsUpdate=!0}function oe(e,t={}){if(e=Am(Number(e)||0,0,.05),e===0)return R;if(typeof t.reducedMotion==`boolean`&&(E=t.reducedMotion),N=t.phase||`idle`,Mm(t.position??g,g),Mm(t.velocity??_,_),P=Number.isFinite(t.speed)?Math.max(0,t.speed):_.length(),I=Ff({...t,velocity:_,speed:P}),E||[`idle`,`menu`,`over`].includes(N))return ee(),R;if(N===`paused`)return o.visible=!1,d.visible=!1,R;let n=Nf(N);D+=e,O+=e,k*=Math.exp(-6.5*e),ie(e),R.cameraOffset.copy(v),n?R.cameraOffset.y-=Am(_.y*.014,-.1,.1):I.attached&&(R.cameraOffset.y-=I.effort*.025,R.cameraOffset.z-=I.effort*.035),R.cameraOffset.clampLength(0,Tm),b.copy(_).multiplyScalar(n?.058:N===`swing`?.016:0).clampLength(0,Em),n&&(b.y+=I.apex*.06),b.clampLength(0,Em),R.lookAhead.lerp(b,jm(8,e));let r=(1-Math.exp(-D/.025))*Math.exp(-D/F.decay),i=n?Am((P-3)/8,0,1)*.8*(1-I.apex*.5):0,a=Math.min(Dm,(n?r*F.fov*1.2+i:0)+A*Math.exp(-O/.16));R.fovKick+=(a-R.fovKick)*jm(a>R.fovKick?20:7,e);let s=n?Am(-_.x*85e-5-v.x*.004,-.008,.008):0;return R.bank+=(s-R.bank)*jm(7,e),B(e,n),ae(e),T.maxFov=Math.max(T.maxFov,R.fovKick),T.maxOffset=Math.max(T.maxOffset,R.cameraOffset.length()),T.maxLookAhead=Math.max(T.maxLookAhead,R.lookAhead.length()),R}return R}function Pm(e,t=[]){let n=t.map(({mesh:e,label:t,eligible:n},r)=>{let i=e.material.clone();return i.transparent=!0,e.material=i,{mesh:e,material:i,eligible:n,label:t||`support-${r}`,alpha:1}}),r=new ou,i=new G,a=new G,o=new G,s=Array.from({length:16},()=>new G),c=[],l=0;function u(){c=[],l=0;for(let e of n)e.alpha=e.material.opacity=1,e.material.depthWrite=!0}function d(t,d,{enabled:f=!0}={}){if(!f||!t?.visible||!t.userData?.skeleton){u();return}let p=t.userData.skeleton;t.updateWorldMatrix(!0,!0),e.getWorldPosition(i),t.userData.motionRig?.com?a.fromArray(t.userData.motionRig.com):t.getWorldPosition(a);let m=0,h=(e,t=0,n=0,r=0)=>{e&&m<s.length&&(s[m++].set(t,n,r),e.localToWorld(s[m-1]))};h(p.head,0,.16,.015),h(p.torso,0,.3,.025),h(p.pelvis,0,.12,0);for(let e of[`shoulders`,`elbows`,`knees`,`ankles`])for(let t of p[e]||[])h(t);s[m++].copy(a);let g=new Set(n.filter(e=>!e.eligible||e.eligible())),_=n.filter(e=>(e.mesh.updateWorldMatrix(!0,!1),g.has(e)&&Math.abs(e.mesh.matrixWorld.elements[12]-a.x)<8)),v=_.map(e=>e.mesh),y=new Set;for(let e=0;e<m;e++){o.copy(s[e]).sub(i);let t=o.length();if(!(t<.2)){r.set(i,o.multiplyScalar(1/t)),r.near=.05,r.far=t-.1;for(let e of r.intersectObjects(v,!1))y.add(e.object)}}l=m,c=_.filter(e=>y.has(e.mesh)).map(e=>e.label);let b=Math.max(0,Math.min(.05,Number.isFinite(d)?d:0));for(let e of n){if(e.mesh.material!==e.material&&(e.material.copy(e.mesh.material),e.material.transparent=!0,e.mesh.material=e.material),!g.has(e)){e.alpha=e.material.opacity=1,e.material.depthWrite=!0;continue}let t=y.has(e.mesh)?.14:1,n=t<e.alpha?32:8;e.alpha+=(t-e.alpha)*(1-Math.exp(-n*b)),Math.abs(e.alpha-t)<.001&&(e.alpha=t),e.material.opacity=e.alpha,e.material.depthWrite=e.alpha>.995}}function f(){return{registered:n.length,sampled:l,blocked:[...c],faded:n.filter(e=>e.alpha<.995).map(e=>({label:e.label,opacity:e.alpha})),minimumOpacity:Math.min(1,...n.map(e=>e.alpha))}}return{update:d,reset:u,inspect:f}}var Fm=Math.PI*2,Im=(e,t,n)=>Math.max(t,Math.min(n,e)),Lm=e=>Math.atan2(Math.sin(e),Math.cos(e)),Rm=e=>e*e*(3-2*e),zm=e=>e*e*e-.5*e*e*e*e;function Bm(e,t,n,r){let i=n-e,a=t*r;return{kind:`quintic`,duration:r,c:[e,a,0,10*i-6*a,-15*i+8*a,6*i-3*a],goal:n}}function Vm(e,t,n){if(Math.abs(e)<1e-10)return Math.abs(t)>1e-10?[-n/t]:[];let r=t*t-4*e*n;return r>=0?[(-t-Math.sqrt(r))/(2*e),(-t+Math.sqrt(r))/(2*e)]:[]}function Hm(e,t){let n=e.c,r=[0,1,...Vm(20*n[5],12*n[4],6*n[3]).filter(e=>e>0&&e<1)],i=[0,1,...Vm(60*n[5],24*n[4],6*n[3]).filter(e=>e>0&&e<1)],a=0,o=1/0,s=0,c=0;for(let n of r){let r=Um(e,n*e.duration).rate;a=Math.max(a,Math.abs(r)),o=Math.min(o,t*r)}for(let t of i){let r=(6*n[3]*t+12*n[4]*t*t+20*n[5]*t*t*t)/(e.duration*e.duration);s=Math.max(s,Math.abs(r))}for(let t of[0,1,...Math.abs(n[5])>1e-10?[-n[4]/(5*n[5])].filter(e=>e>0&&e<1):[]])c=Math.max(c,Math.abs((6*n[3]+24*n[4]*t+60*n[5]*t*t)/e.duration**3));return{peak:a,minimum:o,acceleration:s,jerk:c}}function Um(e,t){let n=Im(t,0,e.duration);if(e.kind===`quintic`){let t=n/e.duration,r=e.c;return{angle:r[0]+r[1]*t+r[3]*t**3+r[4]*t**4+r[5]*t**5,rate:(r[1]+3*r[3]*t*t+4*r[4]*t**3+5*r[5]*t**4)/e.duration}}let{angle:r,rate:i,plateau:a,ramp:o,fall:s,duration:c}=e,l=c-o-s;if(n<=o){let e=n/o;return{angle:r+i*n+(a-i)*o*zm(e),rate:i+(a-i)*Rm(e)}}let u=.5*(i+a)*o;if(n<=o+l)return{angle:r+u+a*(n-o),rate:a};let d=Im((n-o-l)/s,0,1);return{angle:r+u+a*l+a*s*(d-zm(d)),rate:a*(1-Rm(d))}}function Wm({angle:e,rate:t,target:n,nominal:r,horizon:i}){if(i<.15)return null;if(!r&&Math.abs(t)<1.5){let a=Bm(e,t,e+Lm(n-e),i),o=Hm(a,0);return o.peak<=2&&o.acceleration<=360?{...a,...o,direction:0,sourceRate:t,nominal:r}:null}let a=Math.sign(Math.abs(t)>.2*Math.abs(r)?t:r||t),o=Math.max(.01,Math.abs(r||t)),s=Math.max(Math.abs(t),1.35*o),c=(a*(n-e)%Fm+Fm)%Fm,l=null,u=(e,n,i=0)=>{if(n.minimum<-1e-7||n.peak>s+1e-6||n.acceleration>360+1e-6)return;let c=e.kind===`velocity`&&Math.min(e.ramp,e.fall)<.12,u=.15*n.peak/o+.3*n.acceleration/360+.02*(n.jerk||0)/1e4+(c?.4:0)+.001*e.duration+.002*Math.abs(i)/o;(!l||u<l.cost)&&(l={...e,...n,direction:a,sourceRate:t,nominal:r,cap:s,cost:u})};for(let n=0;n<2;n++){let r=a*(c+n*Fm),o=[i,2*r/t];for(let e=.25;e<i;e+=.025)o.push(e);for(let n of o){if(!Number.isFinite(n)||n<.15||n>i+1e-8)continue;let o=Bm(e,t,e+r,n);u(o,Hm(o,a))}for(let n of[.05,.075,.1,.15,.2,.25,.3])for(let o of[.05,.075,.1,.15,.2,.25,.3]){if(n+o>i)continue;let s=(r-.5*t*n)/(i-.5*(n+o));a*s<-1e-7||u({kind:`velocity`,angle:e,rate:t,plateau:s,ramp:n,fall:o,duration:i,goal:e+r},{peak:Math.max(Math.abs(t),Math.abs(s)),minimum:Math.min(a*t,a*s,0),acceleration:Math.max(1.5*Math.abs(s-t)/n,1.5*Math.abs(s)/o),jerk:Math.max(6*Math.abs(s-t)/(n*n),6*Math.abs(s)/(o*o))},s)}}return l}var Gm=Object.freeze({tuck:{pitchRate:-10.8,twistRate:0,fold:1,points:120,axis:`pitch`},layout:{pitchRate:8.6,twistRate:0,fold:.08,points:180,axis:`pitch`},twist:{pitchRate:0,twistRate:13.5,fold:.06,points:150,axis:`twist`},pike:{pitchRate:-8.8,twistRate:0,fold:.65,points:150,axis:`pitch`},star:{pitchRate:0,twistRate:5.8,fold:.04,points:130,axis:`twist`},corkscrew:{pitchRate:-8.6,twistRate:8.8,fold:.42,points:230,axis:`both`}}),Km=.55,qm=Math.PI*2,Jm=(e,t,n)=>Math.max(t,Math.min(n,e)),Ym=e=>Math.atan2(Math.sin(e),Math.cos(e)),Xm=e=>{let t=Jm(e,0,1);return t*t*(3-2*t)},Zm=Object.freeze({speed:30,acceleration:360,duration:.4,minDuration:.3}),Qm=.02;function $m(e){return Xm((e-Qm)/.26)}function eh(e,t,n,r){let i=n-e,a=t*r;return{duration:r,c:[e,a,0,10*i-6*a,-15*i+8*a,6*i-3*a]}}function th(e,t){let n=Jm(t/e.duration,0,1),r=e.c;return{angle:r[0]+r[1]*n+r[3]*n**3+r[4]*n**4+r[5]*n**5,rate:(r[1]+3*r[3]*n*n+4*r[4]*n**3+5*r[5]*n**4)/e.duration,acceleration:(6*r[3]*n+12*r[4]*n*n+20*r[5]*n**3)/(e.duration*e.duration)}}function nh({autoOpen:e=!0}={}){return{flightId:0,duration:0,time:0,phase:`open`,type:null,age:0,openAge:0,pitch:0,twist:0,rates:{pitch:0,twist:0},fold:0,opening:1,progress:0,baselinePitch:0,baselineRate:0,targetPitch:0,pitchDirection:0,episode:null,events:[],pendingPoints:0,openingPlan:null,openingStart:1,foldStart:0,lastCommand:null,commandCount:0,openRequestedAt:null,figurePose:null,openingPose:null,autoOpen:!!e,autoOpenTriggered:!1,autoOpenedAt:null,openReason:null,flowPlan:null,flowBrakingAt:null,carriedRates:{pitch:0,twist:0}}}function rh(e,{flightId:t,duration:n,pitch:r,pitchRate:i=0,twist:a=0,targetPitch:o,autoOpen:s=!0}){Object.assign(e,nh({autoOpen:s}),{flightId:t,duration:n,pitch:r,twist:a,rates:{pitch:i,twist:0},baselinePitch:r,baselineRate:i,targetPitch:r+Ym(o-r)})}function ih(e,t){return t===`twist`?e.twist:e.pitch-(e.baselinePitch+e.baselineRate*e.time)}function ah(e,t=e.type){let n=Gm[t];return{pitch:n?.pitchRate?Math.abs(n.pitchRate)*(e.pitchDirection||Math.sign(n.pitchRate)):0,twist:n?.twistRate||0}}function oh(e){let t=Gm[e];if(!t)return 1/0;let n=t.axis===`both`?Math.min(Math.abs(t.pitchRate),Math.abs(t.twistRate)):Math.abs(t.axis===`twist`?t.twistRate:t.pitchRate);return Math.max(.94,qm/(1.35*n)+.2)}function sh(e,t){return!!Gm[t]&&e.duration-e.time>.5500000100000001&&(!e.autoOpen||!e.flowPlan&&e.phase!==`opening`&&e.duration-e.time>=oh(t))}function ch(e,t,n=null){if(!sh(e,t)||e.phase===`active`&&e.type===t)return!1;let r=ah(e);!e.pitchDirection&&Gm[t].pitchRate&&(e.pitchDirection=Math.sign(Gm[t].pitchRate));let i=ah(e,t);return e.carriedRates={pitch:i.pitch===0&&(r.pitch||e.carriedRates.pitch)||0,twist:i.twist===0&&(r.twist||e.carriedRates.twist)||0},e.type=t,e.phase=`active`,e.age=0,e.progress=0,e.openingPlan=null,e.figurePose=n,e.episode={type:t,start:ih(e,t),rawStart:Gm[t].axis===`twist`?e.twist:e.pitch,pitchStart:e.pitch,twistStart:e.twist,credited:0,activeTime:0},e.lastCommand={type:t,at:e.time},e.commandCount++,!0}function lh(e,t=e.duration-e.time){let n=Math.max(Zm.minDuration,Math.min(Zm.duration,t-.05)),r=(e,t)=>e+Ym(t-e),i=r(e.pitch,e.targetPitch),a=r(e.twist,0),o=eh(e.pitch,e.rates.pitch,i,n),s=eh(e.twist,e.rates.twist,a,n),c=t>=n+.025,l=0,u=0;for(let e=0;e<=64;e++)for(let t of[o,s]){let r=th(t,n*e/64);l=Math.max(l,Math.abs(r.rate)),u=Math.max(u,Math.abs(r.acceleration))}return c&&(c=l<=Zm.speed&&u<=Zm.acceleration),{duration:n,pitch:o,twist:s,feasible:c,peakSpeed:l,peakAcceleration:u}}function uh(e,t=null,n=`manual`){return e.phase===`open`||e.phase===`opening`?!1:(e.autoOpen?(e.flowPlan||(e.flowPlan=dh(e)),e.flowPlan&&e.flowBrakingAt===null&&(e.flowBrakingAt=e.time),e.openingPlan={duration:.4}):e.openingPlan=lh(e),e.openingStart=e.opening,e.foldStart=e.fold,e.openAge=0,e.phase=`opening`,e.openingPose=t,e.openRequestedAt=e.time,e.openReason=n,e.lastCommand={type:`open`,at:e.time,reason:n},e.commandCount++,!0)}function dh(e){let t=Gm[e.type],n=e.duration-e.time-.025;if(!t||n<.15)return null;let r=ah(e),i=Wm({angle:e.pitch,rate:e.rates.pitch,target:e.targetPitch,nominal:r.pitch||e.carriedRates.pitch,horizon:n}),a=Wm({angle:e.twist,rate:e.rates.twist,target:0,nominal:r.twist||e.carriedRates.twist,horizon:n});return i&&a?{at:e.time,duration:Math.max(i.duration,a.duration),pitch:i,twist:a}:null}function fh(e,t){let n=ah(e),r=Math.max(.15,e.duration-e.time),i=n.pitch||e.carriedRates.pitch||Jm(Ym(e.targetPitch-e.pitch)/r,-1.5,1.5);for(let[r,a,o]of[[`pitch`,i,100],[`twist`,n.twist||e.carriedRates.twist,120]]){let n=e.rates[r],i=n+Jm((a-n)*14,-o,o)*t;e[r]+=(n+i)*.5*t,e.rates[r]=i}}function ph(e,t){if(!e.flowPlan){fh(e,t);return}let n=e.time-e.flowPlan.at,r=Um(e.flowPlan.pitch,n),i=Um(e.flowPlan.twist,n);e.pitch=r.angle,e.twist=i.angle,e.rates.pitch=r.rate,e.rates.twist=i.rate}function mh(e){let t=e.episode;if(!t||t.activeTime<.24)return;let n=Math.abs(e.pitch-t.pitchStart),r=Math.abs(e.twist-t.twistStart),i=Gm[t.type].axis,a=i===`both`?Math.min(n,r):i===`twist`?r:n,o=Math.floor((a+.35)/qm);for(;t.credited<o;){t.credited++;let i=e.events.filter(e=>e.type===t.type).length,o=Math.round(Gm[t.type].points*Math.max(.25,.6**i));e.events.push({id:e.flightId+`:`+e.events.length,type:t.type,at:e.time,points:o,qualified:!0,relativeRotation:a,rotation:a,pitchRotation:n,twistRotation:r})}e.progress=Jm((a-t.credited*qm)/qm,0,1);let s=new Set(e.events.map(e=>e.type)).size;e.pendingPoints=Math.round(e.events.reduce((e,t)=>e+t.points,0)*(1+.25*Math.max(0,s-1)))}function hh(e,t,{openingPose:n=null}={}){if(e.autoOpen&&e.type&&!e.flowPlan&&e.duration-e.time-t<=.9000000100000001&&(e.flowPlan=dh(e),e.flowPlan&&(e.flowBrakingAt=e.time)),e.autoOpen&&e.phase===`active`&&e.flowPlan&&e.duration-e.time-t<=.5500000100000001&&uh(e,n,`flow`)&&(e.autoOpenTriggered=!0,e.autoOpenedAt=e.time),e.time+=t,e.age+=t,e.phase===`active`){let n=Gm[e.type];e.episode.activeTime+=t,e.autoOpen?ph(e,t):fh(e,t),e.fold+=(n.fold-e.fold)*(1-Math.exp(-14*t)),e.opening*=Math.exp(-18*t),mh(e)}else if(e.phase===`opening`){e.openAge+=t;let n=Xm(e.openAge/e.openingPlan.duration);if(e.autoOpen)ph(e,t);else{let t=th(e.openingPlan.pitch,e.openAge),n=th(e.openingPlan.twist,e.openAge);e.pitch=t.angle,e.twist=n.angle,e.rates.pitch=t.rate,e.rates.twist=n.rate}e.fold=e.foldStart*(1-n),e.opening=e.openingStart+(1-e.openingStart)*n,mh(e),e.openAge>=e.openingPlan.duration&&(!e.autoOpen||e.flowPlan&&e.time-e.flowPlan.at>=e.flowPlan.duration-1e-8)&&(e.phase=`open`,e.opening=1,e.fold=0,e.episode=null,e.type=null)}else e.pitch+=e.rates.pitch*t,e.twist+=e.rates.twist*t,e.fold=0,e.opening=1;return e}function gh(e){let t=e.phase===`open`?{feasible:!0,duration:0}:e.phase===`opening`?{feasible:e.duration-e.time>=e.openingPlan.duration-e.openAge+.025,duration:Math.max(0,e.openingPlan.duration-e.openAge)}:e.autoOpen?{feasible:!0,duration:.4}:lh(e),n=ah(e);return{flightId:e.flightId,flightT:e.time,duration:e.duration,type:e.type,phase:e.phase,age:e.age,openAge:e.openAge,fold:e.fold,opening:e.opening,progress:e.progress,pitch:e.pitch,twist:e.twist,rates:{...e.rates},completed:e.events.map(e=>({...e})),pendingPoints:e.pendingPoints,styles:[...new Set(e.events.map(e=>e.type))],canOpenSafely:t.feasible,safeOpenDuration:t.duration,openRequestedAt:e.openRequestedAt,lastCommand:e.lastCommand,commandCount:e.commandCount,sourcePose:e.figurePose,openingPose:e.openingPose,autoOpen:e.autoOpen,autoOpenAt:Math.max(0,e.duration-Km),autoOpenTriggered:e.autoOpenTriggered,autoOpenedAt:e.autoOpenedAt,openReason:e.openReason,figureAvailable:Object.keys(Gm).some(t=>sh(e,t)),braking:!!e.flowPlan,flowBrakingAt:e.flowBrakingAt,flowBrake:e.flowPlan,carriedRates:{...e.carriedRates},pitchDirection:e.pitchDirection,nominalRates:{pitch:n.pitch||e.carriedRates.pitch,twist:n.twist||e.carriedRates.twist}}}function _h(e){return e.opening>=.94&&e.fold<=.15&&Math.abs(Ym(e.twist))<.2&&Math.abs(e.rates.twist)<1.2}function vh(e){let t={flightId:e.flightId,points:e.pendingPoints,events:e.events.map(e=>({...e})),figures:e.events.map(e=>e.type),styles:[...new Set(e.events.map(e=>e.type))]};return e.pendingPoints=0,e.events=[],e.episode=null,t}function yh(e){e.pendingPoints=0,e.events=[],e.episode=null}var bh=`ts3d_show_progress_v2`,xh=`ts3d_show_progress_v1`,Sh=Object.freeze([`tuck`,`layout`,`twist`,`pike`,`star`,`corkscrew`]),Ch=1e9,wh=e=>JSON.parse(JSON.stringify(e)),Th=e=>Number.isFinite(Number(e))?Math.max(0,Math.min(Ch,Math.floor(Number(e)))):0,Eh=e=>(Th(e)%3+3)%3,Dh=e=>[``,`bronze`,`silver`,`gold`][e]||``,Oh=e=>{for(let t of Object.values(e))t&&typeof t==`object`&&Oh(t);return Object.freeze(e)},kh=(e,t,n={},r=.5)=>({route:{ringLaunches:e,movingTargets:t,heightOffsets:n,movingScale:r}}),Ah=Oh([{id:`marina`,name:`MARINA`,startIndex:0,endIndex:10,transfers:10,environment:`marina`,objectives:[{id:`finish`,label:`Finish the show`,target:10},{id:`styles`,label:`Land 2 styles`,target:2},{id:`rings`,label:`Bank 2 rings`,target:2}],variants:[kh([3,7],[6,10],{5:.1,8:-.1},.4),kh([2,7],[5,9],{2:.12,3:-.12,6:.1,8:-.1},.4),kh([4,8],[3,7],{1:-.12,2:.1,5:-.08,8:.12},.45)]},{id:`airshow`,name:`AIRSHOW`,startIndex:12,endIndex:26,transfers:14,environment:`boardwalk`,objectives:[{id:`finish`,label:`Finish the show`,target:14},{id:`styles`,label:`Land 3 styles`,target:3},{id:`chains`,label:`Link 2 styles, twice`,target:2}],variants:[kh([15,22],[18,21,25],{14:.1,19:-.12,24:.12},.55),kh([16,23],[15,20,26],{14:.16,15:-.12,20:.08,24:-.18},.6),kh([14,21],[17,20,25],{13:-.1,16:.14,21:-.12,24:.15},.65)]},{id:`regatta`,name:`REGATTA`,startIndex:28,endIndex:46,transfers:18,environment:`regatta`,objectives:[{id:`finish`,label:`Finish the show`,target:18},{id:`styles`,label:`Land 4 styles`,target:4},{id:`rings`,label:`Bank 3 rings`,target:3}],variants:[kh([29,35,43],[32,38,42,46],{31:.12,34:-.18,40:.14,45:-.1},.65),kh([30,37,44],[33,36,41,46],{29:-.12,35:.14,40:-.12,45:.1},.7),kh([31,38,43],[30,35,41,46],{29:.1,34:-.18,39:.14,44:-.12},.8)]}]),jh=e=>Ah.find(t=>t.id===e)||Ah[0],Mh=()=>({stars:0,score:0,goals:[!1,!1,!1]}),Nh=(e=2)=>({version:e,shows:Object.fromEntries(Ah.map(e=>[e.id,{variants:Array.from({length:3},Mh)}]))});function Ph(e,t=2){let n=Nh(t);if(!e||e.version!==t)return n;for(let t of Ah)for(let r=0;r<3;r++){let i=e.shows?.[t.id]?.variants?.[r];i&&typeof i==`object`&&(n.shows[t.id].variants[r]={stars:Math.min(3,Th(i.stars)),score:Th(i.score),goals:[0,1,2].map(e=>i.goals?.[e]===!0)})}return n}function Fh(){try{return globalThis.localStorage||null}catch{return null}}function Ih(e){let t=e.flightId??e.id;return typeof t==`string`&&t.length?`s:${t}`:typeof t==`number`&&Number.isFinite(t)&&t>=0?`n:${t}`:null}function Lh(e){let t=e&&typeof e==`object`?e.id??e.index:e;return typeof t==`string`&&t.length?`s:${t}`:typeof t==`number`&&Number.isFinite(t)?`n:${t}`:null}function Rh({storage:e=Fh()}={}){let t=Nh(),n=Nh(1),r=!!e,i=null,a=0,o=null;try{t=Ph(JSON.parse(e?.getItem(`ts3d_show_progress_v2`)||`null`))}catch{}try{n=Ph(JSON.parse(e?.getItem(`ts3d_show_progress_v1`)||`null`),1)}catch{}function s(){return wh(Ah)}function c(e={}){typeof e==`string`&&(e={id:e}),(!e||typeof e!=`object`)&&(e={});let t=jh(e.id);return i={show:t,variant:Eh(e.variant),runId:++a,status:`running`,bar:t.startIndex,score:0,elapsed:0,figures:0,styles:new Set,rings:new Set,combo:0,chains:0,falls:0,banked:new Set,failed:new Set,lastBank:null},o=null,u()}function l(){if(!i)return[];let e={finish:i.bar-i.show.startIndex,figures:i.figures,styles:i.styles.size,rings:i.rings.size,combo:i.combo,chains:i.chains};return i.show.objectives.map(t=>({...t,current:Math.min(t.target,Math.max(0,e[t.id]||0)),done:(e[t.id]||0)>=t.target}))}function u(){let e=i||null;if(!e){let e=Ah[0];return{id:e.id,name:e.name,variant:0,runId:0,routeKey:`marina:0`,selection:{id:`marina`,variant:0},environment:e.environment,startIndex:e.startIndex,endIndex:e.endIndex,transfers:e.transfers,route:wh(e.variants[0].route),status:`idle`,finished:!1,ended:!1,progress:{current:0,total:e.transfers},objectives:e.objectives.map(e=>({...e,current:0,done:!1})),styles:[],figuresLanded:0,ringsBanked:0,comboStyles:0,linkedFlights:0,score:0,elapsed:0,falls:0,lastBank:null}}return{id:e.show.id,name:e.show.name,variant:e.variant,runId:e.runId,routeKey:`${e.show.id}:${e.variant}`,selection:{id:e.show.id,variant:e.variant},environment:e.show.environment,startIndex:e.show.startIndex,endIndex:e.show.endIndex,transfers:e.show.transfers,route:wh(e.show.variants[e.variant].route),progress:{current:Math.max(0,e.bar-e.show.startIndex),total:e.show.transfers},objectives:l(),styles:Sh.filter(t=>e.styles.has(t)),figuresLanded:e.figures,ringsBanked:e.rings.size,comboStyles:e.combo,linkedFlights:e.chains,status:e.status,finished:e.status===`completed`,ended:e.status!==`running`,score:e.score,elapsed:e.elapsed,falls:e.falls,lastBank:e.lastBank?wh(e.lastBank):null}}function d(){let n=l(),a=i.status===`completed`,s=a?1+Number(n[1].done)+Number(n[2].done):0,c=Ah.indexOf(i.show),u={id:i.show.id,variant:i.variant},d={id:Ah[(c+1)%Ah.length].id,variant:(i.variant+ +(c===Ah.length-1))%3};o={id:i.show.id,name:i.show.name,variant:i.variant,routeKey:`${i.show.id}:${i.variant}`,finished:a,stars:s,medal:Dh(s),objectives:n,score:i.score,elapsed:i.elapsed,figuresLanded:i.figures,styles:Sh.filter(e=>i.styles.has(e)),ringsBanked:i.rings.size,comboStyles:i.combo,linkedFlights:i.chains,falls:i.falls,retry:u,next:d};let f=t.shows[i.show.id].variants[i.variant];(s>f.stars||s===f.stars&&i.score>f.score)&&(f.stars=s,f.goals=n.map(e=>e.done)),f.score=Math.max(f.score,i.score);try{e?.setItem(bh,JSON.stringify(t))}catch{r=!1}}function f(e={}){if(!i||i.status!==`running`)return u();let t=Ih(e),n=()=>{Number.isFinite(e.score)&&(i.score=Th(e.score)),Number.isFinite(e.elapsed)&&(i.elapsed=Math.max(0,e.elapsed))};if(e.type===`fall`)t&&!i.failed.has(t)&&!i.banked.has(t)&&(n(),i.failed.add(t),i.falls++,i.lastBank=null);else if(e.type===`catch`){if(!t||i.banked.has(t)||i.failed.has(t))return u();let r=Math.floor(e.bar);if(!Number.isFinite(r)||r<=i.show.startIndex||r>i.show.endIndex)return u();n(),i.banked.add(t),i.bar=Math.max(i.bar,r);let a=Array.isArray(e.figures)?e.figures.slice(0,8).filter(e=>Sh.includes(e)):[];for(let e of a)i.styles.add(e);i.figures+=a.length,i.combo=Math.max(i.combo,new Set(a).size),new Set(a).size>=2&&i.chains++;let o=Array.isArray(e.rings)?e.rings.slice(0,8).map(Lh).filter(Boolean):[];for(let e of o)i.rings.add(e);i.lastBank={flightId:e.flightId??e.id,bar:r,figures:[...a],rings:o.length,score:i.score},r===i.show.endIndex&&(i.status=`completed`,d())}else(e.type===`end`||e.type===`fail`)&&(n(),i.status=`failed`,d());return u()}function p(){return o?wh(o):null}function m(){let e=e=>Ah.map(t=>{let n=e.shows[t.id].variants.map((e,t)=>({variant:t,stars:e.stars,medal:Dh(e.stars),bestScore:e.score,objectives:[...e.goals]})),r=Math.max(...n.map(e=>e.stars));return{id:t.id,name:t.name,stars:r,medal:Dh(r),bestScore:Math.max(...n.map(e=>e.bestScore)),available:!0,variants:n}}),i=e(t),a=e(n).map((e,t)=>({...e,transfers:[6,8,10][t]}));return{version:2,key:bh,persistent:r,shows:i,totalStars:i.reduce((e,t)=>e+t.stars,0),maxStars:9,previous:{key:xh,shows:a,totalStars:a.reduce((e,t)=>e+t.stars,0),hasRecords:a.some(e=>e.stars||e.bestScore)}}}return{definitions:s,start:c,event:f,snapshot:u,result:p,progress:m}}var zh=e=>document.getElementById(e),Bh=e=>Number.isFinite(Number(e))?Math.max(0,Math.floor(Number(e))):0,Vh=e=>Bh(e).toLocaleString(`en`),Hh={tuck:`FLIP`,layout:`LAYOUT`,twist:`TWIST`,pike:`PIKE`,star:`STAR`,corkscrew:`CORK`},Uh=(e,t)=>{e&&e.textContent!==String(t)&&(e.textContent=String(t))};function Wh({onSelectShow:e=()=>{},onNextShow:t=()=>{}}={}){let n=zh(`showChoices`),r=zh(`showGoalBrief`),i=zh(`runProgress`),a=zh(`pendingScore`),o=zh(`trickFeed`),s=zh(`resultStars`),c=zh(`resultObjectives`),l=Object.entries({tuck:`flipBtn`,layout:`layoutBtn`,twist:`twistBtn`,pike:`pikeBtn`,star:`starBtn`,corkscrew:`corkscrewBtn`}).map(([e,t])=>{let n=zh(t),r=n?.querySelector(`.figure-count`);return n&&!r&&(r=document.createElement(`span`),r.className=`figure-count`,r.setAttribute(`aria-hidden`,`true`),n.appendChild(r)),{type:e,button:n,count:r}}),u=``;document.addEventListener(`keydown`,e=>{e.repeat&&(e.code===`Enter`||e.code===`Space`)&&e.target.closest?.(`button`)&&e.preventDefault()},!0),n?.addEventListener(`click`,t=>{let r=t.target.closest(`button[data-show]`);r&&n.contains(r)&&e(r.dataset.show)}),zh(`nextShowBtn`)?.addEventListener(`click`,()=>t());function d(e){Uh(zh(`flowBrief`),e?`FLOW / OPEN`:`MANUAL OPEN`),n&&(n.dataset.autoOpen=String(e))}function f(e={}){let t=zh(`previousShows`),n=t?.querySelector(`.previous-records`);if(!t||!n)return;let r=(e.shows||[]).filter(e=>e.stars||e.bestScore);for(t.classList.toggle(`hidden`,!r.length);n.children.length<r.length;){let e=document.createElement(`div`);e.className=`previous-record`;let t=document.createElement(`span`);t.append(document.createElement(`b`),document.createElement(`small`)),e.append(t,document.createElement(`span`)),n.appendChild(e)}for(;n.children.length>r.length;)n.lastElementChild.remove();r.forEach((e,t)=>{let r=n.children[t];r.dataset.show=e.id,Uh(r.children[0].children[0],e.name),Uh(r.children[0].children[1],`${Bh(e.transfers)} catches`),Uh(r.children[1],`${`★`.repeat(Math.min(3,Bh(e.stars)))} · ${Vh(e.bestScore)}`),r.setAttribute(`aria-label`,`${e.name}, ${Bh(e.transfers)} catches, ${Bh(e.stars)} of 3 stars, best score ${Vh(e.bestScore)}`)})}function p({definitions:e=[],selected:t={id:`marina`,variant:0},progress:i={shows:[]},autoOpen:a=!0}={}){typeof t==`string`&&(t={id:t,variant:0});let o=JSON.stringify([t,i,a]);if(o===u)return;u=o,d(a),f(i.previous);for(let e of n?.querySelectorAll(`[data-show]`)||[]){let n=e.dataset.show===t.id;e.classList.toggle(`selected`,n),e.setAttribute(`aria-pressed`,String(n));let r=i.shows?.find(t=>t.id===e.dataset.show),a=Math.min(3,Bh(r?.stars));Uh(e.querySelector(`.show-rating`),`★`.repeat(a)+`☆`.repeat(3-a)),e.setAttribute(`aria-label`,`${e.dataset.show}, ${a} of 3 stars`)}let s=e.find(e=>e.id===t.id)||e[0];s&&Uh(r,`${s.transfers} catches · ${s.objectives?.slice(1).map(e=>e.label).join(` · `)||``}`),n&&(n.dataset.variant=String(Bh(t.variant)))}function m({show:e={},routine:t={}}={}){typeof t.autoOpen==`boolean`&&d(t.autoOpen);let n=t.figure||{},r=Array.isArray(n.completed)?n.completed:[];for(let e of l){let t=n.type?r.filter(t=>t.type===e.type).length:0,i=n.type===e.type&&n.phase===`active`;e.button?.style.setProperty(`--figure-progress`,String(i?Math.max(0,Math.min(1,Number(n.progress)||0)):+!!t)),e.button?.classList.toggle(`figure-earned`,t>0),Uh(e.count,t>1?`×${t}`:``)}let s=Bh(e.progress?.current),c=Bh(e.progress?.total||e.transfers);Uh(i,`${s} / ${c}`),i?.setAttribute(`aria-label`,`${s} of ${c} catches`),i?.setAttribute(`role`,`progressbar`),i?.setAttribute(`aria-valuemin`,`0`),i?.setAttribute(`aria-valuemax`,String(c)),i?.setAttribute(`aria-valuenow`,String(s));let u=Bh(t.pending?.score??t.pending?.points??t.pending);Uh(a,u?`+${Vh(u)} AIR`:``);let f=(Array.isArray(t.chain)?t.chain:Array.isArray(t.pending?.figures)?t.pending.figures:Array.isArray(t.figures)?t.figures:[]).map(e=>Hh[typeof e==`string`?e:e.type]).filter(Boolean),p=Hh[t.figure?.type];Uh(o,u?f.length?f.slice(-3).join(` + `):p||``:``)}function h(e,t={shows:[]}){if(!e)return;let n=Math.min(3,Bh(e.stars));[...s?.children||[]].forEach((e,t)=>e.classList.toggle(`off`,t>=n)),s?.setAttribute(`aria-label`,`${n} of 3 stars`),Uh(zh(`bigmsg`),e.finished?`${e.name} COMPLETE`:`TRY AGAIN`);let r=t.shows?.find(t=>t.id===e.id),i=r?.variants?.[e.variant]?.bestScore??r?.bestScore??e.score;if(Uh(zh(`bigsub`),`${Vh(e.score)} POINTS · BEST ${Vh(i)}`),zh(`newBest`)?.classList.toggle(`hidden`,!e.newBest),c){for(;c.children.length<(e.objectives?.length||0);){let e=document.createElement(`li`);for(let t of[`goal-mark`,`goal-label`,`goal-progress`]){let n=document.createElement(`span`);n.className=t,e.appendChild(n)}c.appendChild(e)}for(;c.children.length>(e.objectives?.length||0);)c.lastElementChild.remove();(e.objectives||[]).forEach((e,t)=>{let n=c.children[t];n.classList.toggle(`done`,!!e.done),Uh(n.children[0],`✓`),Uh(n.children[1],e.label),Uh(n.children[2],`${Bh(e.current)} / ${Bh(e.target)}`)})}zh(`nextShowBtn`)?.classList.toggle(`hidden`,!e.finished),zh(`over`)?.setAttribute(`data-show`,e.id),zh(`over`)?.setAttribute(`data-stars`,String(n)),(e.finished?zh(`nextShowBtn`):zh(`replayBtn`))?.focus({preventScroll:!0})}return{menu:p,hud:m,result:h}}var Gh=H.clamp,Kh=(e,t,n)=>H.smoothstep(n,e,t),qh=(e,t,n,r,i,a)=>Math.exp(-.5*(((e-n)/i)**2+((t-r)/a)**2)),Jh=new K(`#514338`),Yh=new K(`#c7b399`),Xh=new K(`#917263`);function Zh(e,t,n,r){let i=new Bn;return i.setAttribute(`position`,new q(e,3)),i.setAttribute(`uv`,new q(t,2)),i.setIndex(n),r&&i.setAttribute(`color`,new q(r,3)),i.computeVertexNormals(),i}function Qh(){let e=[],t=[],n=[],r=[[-.035,.001,.001,-.005],[0,.078,.065,-.005],[.08,.108,.08,-.014],[.18,.119,.09,-.012],[.25,.108,.076,-.006],[.31,.056,.052,0]];for(let i=0;i<=32;i++){let a=-.035+i/32*.345,o=0;for(;o<r.length-2&&a>r[o+1][0];)o++;let s=r[o],c=r[o+1],l=Kh(s[0],c[0],a),u=H.lerp(s[1],c[1],l),d=H.lerp(s[2],c[2],l),f=H.lerp(s[3],c[3],l);for(let r=0;r<=32;r++){let o=r/32,s=o*Math.PI*2,c=Math.sin(s)*u,l=Math.cos(s),p=.008*(qh(c,a,-.052,.21,.035,.05)+qh(c,a,.052,.21,.035,.05));if(e.push(c,a,l*d+f+(l>0?p*l**2:-.006*Math.sin(a/.31*Math.PI)*l**2)),t.push(o,i/32),i<32&&r<32){let e=i*33+r,t=e+32+1;n.push(e,e+1,t,e+1,t+1,t)}}}return Zh(e,t,n)}function $h(){let e=new Jc(1,56,40),t=e.attributes.position,n=[];for(let e=0;e<t.count;e++){let r=t.getX(e)*.128,i=t.getY(e)*.145+.025,a=t.getZ(e)*.112,o=Kh(.015,.1,a),s=1-Kh(-.085,.015,i);r*=1-.14*s;let c=qh(r,i,0,-.065,.073,.045),l=qh(r,i,-.052,.037,.025,.02)+qh(r,i,.052,.037,.025,.02),u=qh(r,i,-.052,.071,.034,.014)+qh(r,i,.052,.071,.034,.014),d=qh(r,i,0,-.1,.069,.035);a+=o*(c*.048+d*.026-l*.02+u*.009),a-=o*.004*qh(r,i,0,-.092,.053,.0035),t.setXYZ(e,r,i,a);let f=1-Kh(.08,.119,Math.abs(r)),p=1-Kh(.072,.105,i),m=Kh(.024,.072,a),h=Gh(f*p*m,0,1),g=c*.18,_=Jh.clone().lerp(Yh,h).lerp(Xh,g*h);n.push(_.r,_.g,_.b)}e.setAttribute(`color`,new q(n,3)),e.computeVertexNormals();let r=t.clone();for(let e=0;e<r.count;e++){let n=t.getX(e),i=t.getY(e),a=t.getZ(e);for(let t of[-1,1]){let o=1-Kh(.35,1.05,Math.hypot((n-t*.052)/.032,(i-.037)/.024));a>.065&&o>0&&(r.setY(e,i+(.036-i)*o),r.setZ(e,Math.max(a,a+(.096-a)*o)))}}let i=e.clone();return i.setAttribute(`position`,r),i.computeVertexNormals(),e.morphAttributes.position=[r],e.morphAttributes.normal=[i.attributes.normal],i.dispose(),e}function eg(){let e=[],t=[],n=[],r=[];for(let i=0;i<=8;i++)for(let a=0;a<=36;a++){let o=i/8,s=a/36*Math.PI*2,c=1+.06*Math.sin(s*2),l=Math.cos(s)*.041*o*c,u=Math.sin(s)*.047*o,d=-.014*(1-o*o)+.004*Math.exp(-(((o-.86)/.13)**2));e.push(l,u,d),t.push(.5+l/.09,.5+u/.1);let f=new K(`#ae8571`).lerp(Jh,Kh(.75,1,o));if(r.push(f.r,f.g,f.b),i<8&&a<36){let e=i*37+a,t=e+36+1;n.push(e,t,e+1,e+1,t,t+1)}}return Zh(e,t,n,r)}function tg(e,t,n=`arm`){let r=[],i=[],a=[],o=-t*.52,s=e+t*.36;for(let c=0;c<=26;c++)for(let l=0;l<=20;l++){let u=H.lerp(o,s,c/26),d=Gh(u/e,0,1),f=l/20*Math.PI*2,p=n===`thigh`?.18:n===`forearm`?.12:.16,m=u<0?Math.sqrt(Math.max(0,1-(u/o)**2)):u>e?Math.sqrt(Math.max(0,1-((u-e)/(s-e))**2)):1,h=t*(1-.34*d+p*Math.sin(d*Math.PI))*m,g=h*(n===`thigh`?1.1:.9);if(r.push(Math.sin(f)*h+.002*Math.sin(d*Math.PI),u,Math.cos(f)*g-.004*Math.sin(d*Math.PI)),i.push(l/20,c/26),c<26&&l<20){let e=c*21+l,t=e+20+1;a.push(e,e+1,t,e+1,t+1,t)}}return Zh(r,i,a)}function ng(e,t){let n=new Fs(e.map(e=>new G(...e))),r=new Xc(n,14,t,6,!1),i=r.attributes.position;for(let e=0;e<=14;e++){let t=e/14,r=n.getPointAt(t),a=t>.8?Math.sqrt(Math.max(.001,1-((t-.8)/.2)**2)):1,o=(1-t*.27)*a;for(let t=0;t<=6;t++){let n=e*7+t;i.setXYZ(n,r.x+(i.getX(n)-r.x)*o,r.y+(i.getY(n)-r.y)*o,r.z+(i.getZ(n)-r.z)*o)}}return r.computeVertexNormals(),r.toNonIndexed()}function rg(e,t,n){let r=new Jc(1,18,12);r.scale(n?.032:.029,n?.043:.033,.014),r.translate(0,.006,0);let i=[r.toNonIndexed()],a=[-.019,-.006,.008,.021],o=n?[.042,.057,.055,.04]:[.053,.071,.068,.052];for(let e=0;e<4;e++){let n=a[e],r=o[e];i.push(ng(t?[[n,.026,0],[n,.053,.018],[n,.044,.048],[n,.012,.052],[n,.001,.034]]:[[n,.026,0],[n,.026+r*.4,.003],[n,.026+r*.8,.009],[n,.026+r,.013]],.0052))}i.push(ng(t?[[-e*.021,-.01,.002],[-e*.039,.009,.023],[-e*.027,.03,.044],[-e*.009,.028,.05]]:[[-e*.019,-.01,0],[-e*.041,.001,.009],[-e*.051,.026,.017]],.007));let s=hd(i);for(let e of i)e.dispose();return r.dispose(),s.translate(0,-.006,0),s}function ig(e,t=!1){let n=rg(e,!1,t),r=rg(e,!0,t);return n.morphAttributes.position=[r.attributes.position],n.morphAttributes.normal=[r.attributes.normal],r.dispose(),n}function ag(){let e=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=Math.sin(n*1.57+Math.sin(t*.13)*.6)*.5+Math.sin(n*2.47+t*.055)*.22,i=Math.sin(n*127.1+t*311.7)*43758.5453,a=i-Math.floor(i),o=H.clamp(.96+r*.018+a*.02,0,1)*255,s=(t*128+n)*4;e.set([o,o*.995,o*.985,255],s)}let t=new Yo(e,128,128,v);return t.colorSpace=M,t.wrapS=t.wrapT=i,t.repeat.set(3,3),t.minFilter=f,t.generateMipmaps=!0,t.needsUpdate=!0,t}function og(){return new Xc(new Fs([new G(-.05,0,0),new G(-.035,-.025,0),new G(0,-.037,0),new G(.045,-.018,0)]),16,.012,7,!1)}var sg=.245,cg=.245,lg=1,ug=0,dg=new G(0,1,0),fg=H.clamp,pg=(e,t,n)=>H.smoothstep(n,e,t),mg=(e,t=new G)=>Array.isArray(e)?t.fromArray(e):t.set(e?.x||0,e?.y||0,e?.z||0),hg=e=>e.getWorldPosition(new G);function gg(e,t,n,r){let i=new J(new Xc(new Fs(e.map(e=>new G(...e))),12,t,6,!1),n);return i.castShadow=!0,r.add(i),i}function _g(e,t,n,r=0,i=0,a=0){let o=new J(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o}function vg(e,t,n,r,i,a,o,s){let c=_g(e,new Jc(1,20,14),t,n,r,i);return c.scale.set(a,o,s),c}function yg(e){let t=e?.scene||e;if(!t?.add)throw TypeError(`Monkey guide needs a Three scene or stage.`);let n=new To;n.name=`capuchinGuide`,n.visible=!1,t.add(n);let r=new To;n.add(r);let i=ag(),a=new $c({color:5325624,map:i,roughness:.91,metalness:0,sheen:.24,sheenColor:new K(`#75604c`),sheenRoughness:.94,specularIntensity:.18,envMapIntensity:.3}),o=a.clone();o.color.set(3485225);let s=a.clone();s.color.set(16777215),s.vertexColors=!0,s.map=null;let c=new $c({color:6640199,roughness:.7,specularIntensity:.24,envMapIntensity:.32}),l=c.clone();l.color.set(10255205);let u=new $c({color:2563347,roughness:.18,clearcoat:.8,clearcoatRoughness:.08,specularIntensity:.48,envMapIntensity:.6}),d=u.clone();d.color.set(7029539),d.roughness=.26;let f=u.clone();f.color.set(658185),_g(r,Qh(),a);let p=new To;p.position.set(0,.018,-.008),r.add(p);let m=new To;m.position.set(0,.356,.014),r.add(m);let h=$h(),g=_g(m,h,s),_=new J(h,new Sn);_.updateMatrixWorld(!0);let v=new ou,y=(e,t,n=0)=>(v.set(new G(e,t,1),new G(0,0,-1)),(v.intersectObject(_,!1)[0]?.point.z||.1)+n);for(let e of[-1,1]){let t=_g(m,eg(),s,e*.128,.02,-.006);t.rotation.y=e*.45,t.rotation.z=e*-.07;let n=vg(m,u,e*.052,.037,.087,.018,.011,.006);n.castShadow=!1,vg(m,d,e*.052,.037,.0932,.0074,.0074,9e-4).castShadow=!1,vg(m,f,e*.052,.037,.094,.0038,.0044,7e-4).castShadow=!1,gg([[e*.071,.038,.094],[e*.064,.048,.096],[e*.051,.05,.096],[e*.036,.044,.094]],.0019,l,m),gg([[e*.07,.032,.094],[e*.054,.026,.095],[e*.036,.032,.094]],.0015,l,m)}vg(m,c,0,-.026,y(0,-.026,.004),.021,.012,.01);for(let e of[-1,1])vg(m,f,e*.01,-.029,y(e*.01,-.029,.014),.0032,.0025,.0015);gg([[-.043,-.091],[-.023,-.094],[0,-.095],[.023,-.094],[.043,-.091]].map(([e,t])=>[e,t,y(e,t,.0014)]),.0015,c,m),_.material.dispose();for(let e of[-1,1]){let t=[],n=[];for(let r=0;r<9;r++){let i=.066-r*.018,a=e*(.117-.012*Math.abs(r-3)/6),o=.015+r*.001;t.push(a,i,o,a+e*.018,i-.02,o-.004,a-e*.006,i-.023,o+.01),n.push(0,0,.5,1,1,0)}let r=new Bn;r.setAttribute(`position`,new q(t,3)),r.setAttribute(`uv`,new q(n,2)),r.computeVertexNormals();let i=a.clone();i.side=2,_g(m,r,i)}let b=[],x=[],S=[],C=[],w=[],T=[],E=[];for(let e of[-1,1]){let t=new To;t.position.set(e*.106,.284,0),r.add(t),_g(t,tg(sg,.038,`arm`),a);let n=new To;n.position.y=sg,t.add(n),_g(n,tg(cg,.031,`forearm`),a);let i=new To;i.position.y=cg,n.add(i);let s=_g(i,ig(e),c);b.push(t),x.push(n),S.push(i),C.push(s);let l=new To;l.position.set(e*.063,-.015,-.008),p.add(l),_g(l,tg(.165,.045,`thigh`),a);let u=new To;u.position.y=.165,l.add(u),_g(u,tg(.145,.029,`calf`),o);let d=new To;d.position.y=.145,u.add(d),_g(d,ig(e,!0),c).geometry.scale(1.1,.91,1),w.push(l),T.push(u),E.push(d)}let D=new To;D.position.set(0,.053,.018),S[lg].add(D);let O=new Qc({color:13281101,roughness:.84});_g(D,og(),O),vg(D,new Qc({color:5326125,roughness:.92}),-.052,.002,0,.006,.009,.006),gg([[.042,-.018,0],[.055,-.006,.006],[.055,.017,.012]],.004,O,D);let k=new Bn,A=new Float32Array(1950),j=[],M=[];for(let e=0;e<=64;e++)for(let t=0;t<=9;t++)if(j.push(t/9,e/64),e<64&&t<9){let n=e*10+t,r=n+9+1;M.push(n,n+1,r,n+1,r+1,r)}k.setAttribute(`position`,new An(A,3).setUsage(ne)),k.setAttribute(`uv`,new q(j,2)),k.setIndex(M);let N=_g(n,k,a);N.frustumCulled=!1;let P=new G,F=new G;new G(.08,.76,0);let I=new G,L=new G(0,0,1),R=new G(0,1,0),ee=new G(-1,0,0),te=new G,re=new G,z=new G,ie=new G,ae=0,B=1/0,oe=`hidden`,se=0,ce=0,le=0,ue=!1,V=null,de=null,fe=0,pe=0,me=new G,he=0,ge=.03,_e=0,ve=new G,ye=new G(.14,.22,.16);function be(e,t){let i=b[e],a=x[e];i.quaternion.identity(),a.quaternion.identity(),n.updateMatrixWorld(!0);let o=hg(i),s=t.clone().sub(o),c=s.length(),l=fg(c,.006,.4895),u=s.normalize(),d=new G(e?.2:-.2,0,1).transformDirection(r.matrixWorld);d.addScaledVector(u,-d.dot(u)),d.lengthSq()<.001&&d.set(1,0,0),d.normalize();let f=(sg*sg-cg*cg+l*l)/(2*l),p=Math.sqrt(Math.max(0,sg*sg-f*f)),m=o.clone().addScaledVector(u,f).addScaledVector(d,p),h=o.clone().addScaledVector(u,l),g=i.parent.worldToLocal(m.clone()).sub(i.position).normalize();i.quaternion.setFromUnitVectors(dg,g),n.updateMatrixWorld(!0);let _=i.worldToLocal(h.clone()).sub(a.position).normalize();return a.quaternion.setFromUnitVectors(dg,_),n.updateMatrixWorld(!0),c}function xe(){let e=n.worldToLocal(p.localToWorld(new G(0,.018,-.068))),t=n.worldToLocal(ie.clone()),r=ge+.009,i=[e,e.clone().add(new G(-.025,.12,-.18)),new G(t.x-.015,t.y-.26,-.255-he*.1),new G(t.x,t.y-r*.1,-r*1.05),new G(t.x,t.y+r,-r*.15),new G(t.x,t.y+r*.36,r),new G(t.x,t.y-r*.93,r*.38),new G(t.x,t.y-r*.44,-r*.88)],a=new Fs(i),o=a.computeFrenetFrames(64,!1);_e=1/0;for(let e=0;e<=64;e++){let n=e/64,r=a.getPointAt(n),i=.025*(1-n*.8);for(let n=0;n<=9;n++){let a=n/9*Math.PI*2,s=r.clone().addScaledVector(o.normals[e],Math.cos(a)*i).addScaledVector(o.binormals[e],Math.sin(a)*i);if(k.attributes.position.setXYZ(e*10+n,s.x,s.y,s.z),e>44.8){let e=Math.abs(Math.hypot(s.y-t.y,s.z-t.z)-ge);e<_e&&(_e=e,ve.copy(s))}}}k.attributes.position.needsUpdate=!0,k.computeVertexNormals(),me=n.localToWorld(i.at(-1).clone()),n.localToWorld(ve)}function Se(e=0,t={}){e=fg(Number(e)||0,0,.1),ae=Number.isFinite(t.time)?t.time:ae+e;let i=t.encounter?.type===`monkey`||t.encounter?.kind===`monkey`,a=i&&(!t.mode||t.mode===`playing`)&&!!t.barPosition;if(n.visible=a,!a){oe=`hidden`,se=ce=0,ue=!1,i||(de=null,B=1/0);return}let o=t.encounter?.index??t.active??0;de!==o&&(de=o,B=1/0,se=ce=le=0,ue=!1,V=null),le+=e,Number.isFinite(B)&&(B+=e),mg(t.barPosition,I),mg(t.barAxis||{x:0,y:0,z:1},L).normalize(),R.set(0,1,0).addScaledVector(L,-L.y).normalize();let s=L.clone().negate();ee.crossVectors(s,R).normalize(),n.quaternion.setFromRotationMatrix(new At().makeBasis(s,R,ee)),n.position.copy(I).addScaledVector(L,.47).addScaledVector(R,-.76),n.updateMatrixWorld(!0),P.copy(I).addScaledVector(L,.55),ie.copy(I).addScaledVector(L,.4),ge=Math.max(.015,Number(t.barRadius)||.03),t.heroContact?mg(t.heroContact,F):mg(t.heroPosition,F).add(new G(0,1.1,.25)),mg(t.heroPosition,z);let c=t.active===void 0||t.encounter?.index===void 0||Number(t.active)===Number(t.encounter.index);c&&!ue&&(ye.copy(n.worldToLocal(hg(S[lg]))),ce=0),ue=c;let l=c?fg(Number(t.charge)||0,0,1):0,u=!Number.isFinite(B),d=Number.isFinite(B)?Math.exp(-(((B-.085)/.09)**2)):0,f=Number.isFinite(B)?Math.exp(-(((B-.31)/.22)**2)):0;ce=c&&u?ce+e:0;let p=n.worldToLocal(F.clone()),h=c?fg(p.z,-.24,.24):Math.sin(ae*.7)*.025;he=h,r.position.set(0,.075+Math.abs(h)*.18+l*.044+d*.035-f*.03,h*.86),r.rotation.set(fg(h*.5-l*.1+d*.2-f*.12,-.35,.35),0,Math.sin(ae*1.5)*.014);let _=u?.4+l*.8:.4+f*.55-d*.35;for(let e=0;e<2;e++)w[e].rotation.set(Math.PI-.5-_*.45+(e?.06:-.06),0,(e?1:-1)*.1),T[e].rotation.x=.65+_*.72-d*.35,E[e].rotation.x=-Math.PI/2-.16*_,C[e].morphTargetInfluences[0]=e===ug?1:u?.12:fg(.2-B,0,1);n.updateMatrixWorld(!0);let v=r.worldToLocal(z.clone().add(new G(0,1.22,0))).sub(m.position);m.rotation.y=fg(Math.atan2(v.x,v.z),-.65,.65),m.rotation.x=fg(-Math.atan2(v.y,Math.hypot(v.x,v.z)),-.32,.28);let y=(ae+1.17)%5.2;g.morphTargetInfluences[0]=y<.13?Math.sin(y/.13*Math.PI)**2:0;let b=n.localToWorld(c?ye.clone():new G(.15,.52+.025*Math.sin(ae*7),.14)).clone().lerp(F,c?pg(0,.18,ce):0);if(u)oe=c?ce<.18?`reach`:l>.08?`prepare`:`contact`:`watch`;else{let e=pg(.035,.16,B),t=re.clone().addScaledVector(te,Math.min(B,.045)*.88).addScaledVector(R,d*.05),r=n.localToWorld(new G(.13,.56+.045*Math.sin(ae*7),.12));b.copy(t).lerp(r,e),oe=B<.22?`assist`:B<1.8?`wave`:`rest`}be(ug,P),be(lg,b);let x=hg(S[lg]).distanceTo(F);se=u&&c&&x<.035?se+e:u?0:se;let O=!c&&Number(o)%24==5&&le>.25&&le<1.45||!u&&B>2.8&&Math.sin(ae*.62)>.6;D.visible=O,O&&(be(lg,r.localToWorld(new G(.06,.32,.16))),C[lg].morphTargetInfluences[0]=.4,oe=`banana`),xe(),pe++}function Ce({position:e,velocity:t,duration:n,heroContact:r}={}){re.copy(r?mg(r):F),mg(t,te),B=0,fe++,V=hg(S[lg]).distanceTo(re),e&&mg(e,z),oe=`assist`,D.visible=!1}function we(){n.visible=!1,oe=`hidden`,B=1/0,se=ce=le=0,ue=!1,V=null,de=null,fe=0}function Te(){n.updateMatrixWorld(!0);let e=[hg(S[lg]),hg(S[ug])],t=e[1].distanceTo(P),i=e[0].distanceTo(F),a=0,o=0;n.traverse(e=>{e.isMesh&&(a++,o+=(e.geometry.index?.count||e.geometry.attributes.position.count)/3)});let s=b.map((e,t)=>{let n=hg(e),r=hg(x[t]),i=hg(S[t]);return{role:t===ug?`support`:`contact`,shoulder:n.toArray(),elbow:r.toArray(),palm:i.toArray(),upperLength:n.distanceTo(r),foreLength:r.distanceTo(i)}});return{visible:n.visible,phase:oe,time:ae,encounter:de,assists:fe,throwAge:Number.isFinite(B)?B:null,contactTime:se,launchContactGap:V,paws:e.map(e=>e.toArray()),arms:s,supportTarget:P.toArray(),contactTarget:F.toArray(),supportGap:t,contactGap:i,tailGrip:ie.toArray(),tailContact:ve.toArray(),tailSurfaceGap:_e,tailTip:me.toArray(),body:hg(r).toArray(),meshes:a,triangles:o,poseCount:pe,pooled:!0}}function Ee(){t.remove(n);let e=new Set,r=new Set;n.traverse(t=>{t.isMesh&&(e.add(t.geometry),r.add(t.material))});for(let t of e)t.dispose();for(let e of r)e.dispose();i.dispose()}return{group:n,update:Se,assist:Ce,reset:we,debug:Te,dispose:Ee}}var bg=H.clamp;function xg(e,t=54,n=32,r=!1){let i=[],a=[],o=new Fs(e.map(([e,t,n,r=0])=>new G(e,t,n)),!1,`catmullrom`,.25);for(let e=0;e<=t;e++){let s=e/t,c=o.getPoint(s),l=c.x,u=Math.max(.006,c.y),d=Math.max(.006,c.z);for(let o=0;o<=n;o++){let s=o/n*Math.PI*2,c=Math.sin(s)*d;if(r&&l>.8&&c<-.09&&(c=H.lerp(c,-.09,H.smoothstep(l,.8,1.13))),i.push(l,c,Math.cos(s)*u),e<t&&o<n){let t=e*(n+1)+o,r=t+n+1;a.push(t,r,t+1,r,r+1,t+1)}}}let s=new Bn;return s.setAttribute(`position`,new q(i,3)),s.setIndex(a),s.computeVertexNormals(),s}function Sg(e,t=.055){let n=new sc;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath();let r=new Uc(n,{depth:t,bevelEnabled:!0,bevelSize:.018,bevelThickness:.012,bevelSegments:1,steps:1});return r.translate(0,0,-t/2),r}function Cg(e){let t=[.52,-.08,e*.4,-.22,-.22,e*1.44,-.62,-.24,e*1.3,-.48,-.12,e*.38],n=[...t,...t.map((e,t)=>t%3==1?e-.035:e)],r=[0,1,2,0,2,3,4,6,5,4,7,6];for(let e=0;e<4;e++){let t=(e+1)%4;r.push(e,t,e+4,t,t+4,e+4)}if(e>0)for(let e=0;e<r.length;e+=3)[r[e+1],r[e+2]]=[r[e+2],r[e+1]];let i=new Bn;return i.setAttribute(`position`,new q(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function wg(e){let t=e.index?e.toNonIndexed():e;t.getAttribute(`uv`)&&t.deleteAttribute(`uv`);let n=t.getAttribute(`position`),r=new Float32Array(n.count*3),i=new K(`#365565`),a=new K(`#77949b`),o=new K(`#d8e0d8`);for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e),c=n.getZ(e),l=a.clone();l.lerp(i,H.smoothstep(s,.02,.5)),l.lerp(o,1-H.smoothstep(s,-.42,-.13)),l.multiplyScalar(1+.018*Math.sin(t*19+c*31)*Math.sin(s*23)),l.toArray(r,e*3)}return t.setAttribute(`color`,new An(r,3)),t}function Tg(e){return hd(e.map(wg))}function Eg(e=!1){let t=[];for(let n=0;n<15;n++){let r=-Math.PI/2+n/14*Math.PI,i=new oc(.038,e?.105:.135,3,1);e||i.rotateZ(Math.PI),i.translate((e?.13:1.12)+(e?.67:.65)*Math.cos(r),e?.08:-.13,(e?.265:.3)*Math.sin(r)),t.push(i)}return hd(t)}function Dg(){let e=[[-1.78,.055,.085],[-1.45,.13,.17],[-.95,.3,.32],[-.42,.48,.45],[.1,.58,.51],[.65,.56,.48],[1.12,.43,.38],[1.55,.32,.23],[1.84,.16,.13],[1.96,.008,.018]],t=Sg([[-.75,.33],[-.33,1.25],[.31,.42],[-.75,.33]]),n=Sg([[-1.22,.09],[-1.3,.45],[-.88,.18]],.035),r=Cg(-1),i=Cg(1),a=Tg([xg(e,60,36,!0),t,n,r,i]),o=Tg([xg([[-1.15,.05,.06],[-.65,.1,.13],[-.08,.14,.17],[.18,.14,.17]],18,20),Sg([[-.48,.04],[-1.18,1.04],[-1.06,.34],[-.87,.02],[-1.2,-.65],[-.61,-.28],[-.34,-.04]],.07)]),s=xg([[0,.25,.07],[.25,.31,.12],[.59,.28,.1],[.87,.16,.055],[.93,.02,.025]],26,24);s.translate(0,-.025,0);let c=wg(s),l=[];for(let e of[-1,1])for(let t=0;t<5;t++){let n=.62-t*.115,r=new Fs([new G(n,.23,e*.49),new G(n-.035,.04,e*.568),new G(n-.015,-.12,e*.525)]);l.push(new Xc(r,8,.01,4,!1))}let u={skin:new $c({vertexColors:!0,roughness:.4,metalness:0,ior:1.4,specularIntensity:.45,clearcoat:.32,clearcoatRoughness:.18,envMapIntensity:.65}),dark:new Qc({color:1322294,roughness:.62}),inside:new Qc({color:727072,roughness:.68}),teeth:new Qc({color:14869718,roughness:.4}),eye:new $c({color:396304,roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15})};return{geometries:{body:a,tail:o,jaw:c,gills:hd(l),upperTeeth:Eg(),lowerTeeth:Eg(!0),eye:new Jc(.064,12,8),mouth:new Jc(1,20,12)},materials:u}}function Og(e){let{geometries:t,materials:n}=e,r=new To;r.name=`coastalShark`;let i=(e,t,n=r)=>{let i=new J(e,t);return i.castShadow=!0,i.receiveShadow=!0,n.add(i),i};i(t.body,n.skin),i(t.gills,n.dark),i(t.upperTeeth,n.teeth);let a=new To;a.position.x=-1.6,r.add(a),i(t.tail,n.skin,a);let o=new To;o.position.set(.95,-.12,0),r.add(o),i(t.jaw,n.skin,o),i(t.lowerTeeth,n.teeth,o);let s=i(t.mouth,n.inside);s.position.set(1.5,-.17,0),s.scale.set(.46,.045,.305);for(let e of[-1,1]){let r=i(t.eye,n.eye);r.position.set(1.28,.125,e*.365),r.scale.set(1,.8,.64)}let c=new tn;c.position.copy(s.position),r.add(c);let l=new tn;l.position.set(-.33,1.13,0),r.add(l);function u(e,t=0,n=1){a.rotation.y=Math.sin(e*8.5)*.28*n,a.rotation.x=Math.sin(e*8.5-.55)*.045*n,o.rotation.z=-bg(t,0,1)*.88,s.position.y=-.17-t*.15,s.scale.y=.045+t*.26,c.position.copy(s.position)}return{root:r,tail:a,jaw:o,mouth:s,mouthPoint:c,dorsalPoint:l,pose:u}}var kg=(e,t,n)=>Math.max(t,Math.min(n,e));function Ag(e={}){let t=Number(e.x)||0,n=Number(e.y)||0,r=Number(e.z)||0,i=Math.hypot(t,r),a=Math.abs(Math.min(0,n)),o=Math.hypot(i,a),s=a/Math.max(.001,o);return{speed:o,horizontal:i,vertical:a,steepness:s,direction:[i>.001?t/i:1,i>.001?r/i:0],power:kg(.54+o*.035,.62,1.26),jet:kg(.48+s*.68,.48,1.16),carry:kg(i*.2,0,2.6),spread:kg(.28+i*.045,.28,.92)}}var jg=-8.35,Mg=1.4,Ng=3.12,Pg=48,Fg=64,Ig=H.clamp,Lg=(e,t,n)=>H.smoothstep(n,e,t);function Rg(e,t){return Array.isArray(e)?t.fromArray(e):t.set(Number(e?.x)||0,Number(e?.y)||0,Number(e?.z)||0)}function zg(){let e=new sc;return[[1.92,0],[1.3,.35],[.5,.57],[-.2,1.35],[-.6,1.24],[-.65,.42],[-1.6,.12],[-2.5,.65],[-2.2,0],[-2.5,-.65],[-1.6,-.12],[-.65,-.42],[-.6,-1.24],[-.2,-1.35],[.5,-.57],[1.3,-.35]].forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),new Kc(e)}function Bg(){return new mr({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uAge:{value:0},uOpacity:{value:0},uBiteOffset:{value:new U},uEntry:{value:new Ye(1,0,0,1)},uFinA:{value:new Ye},uFinB:{value:new Ye},uColour:{value:new K(`#e5efdf`)}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 vUv;uniform float uAge,uOpacity;uniform vec2 uBiteOffset;uniform vec4 uEntry,uFinA,uFinB;uniform vec3 uColour;
      float noise(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float pulse(vec2 p,float age,float strength){
        if(age<0.0)return 0.0;
        float d=length(p),a=atan(p.y,p.x),value=0.0;
        float irregular=sin(a*9.0+age)*.055+sin(a*17.0-age*.4)*.035;
        for(int i=0;i<3;i++){
          float f=float(i),radius=.32+age*(1.05+f*.28)+f*.16;
          float width=.055+age*.025;
          float broken=.57+.43*sin(a*13.0+f*2.3+age*.7)*sin(a*7.0-age*.4);
          value+=exp(-pow((d-radius+irregular)/width,2.0))*(.29-f*.06)*exp(-age*.57)*broken;
        }
        float body=exp(-d*d/max(.12,.30+age*.64));
        float froth=smoothstep(.29,.73,noise(floor(p*34.0)));
        value+=body*froth*.62*exp(-age*1.7);
        return value*strength;
      }
      float finWake(vec2 p,vec4 fin){
        vec2 d=vec2(cos(fin.z),sin(fin.z)),v=p-fin.xy;
        float back=-dot(v,d),side=abs(dot(v,vec2(-d.y,d.x)));
        float edge=.055+max(0.,back)*.21;
        float trail=smoothstep(-.05,.16,back)*(1.-smoothstep(.7,2.1,back));
        return exp(-pow((side-edge)/.045,2.0))*trail*fin.w;
      }
      void main(){vec2 p=(vUv-.5)*16.;vec2 bite=p-uBiteOffset;
        vec2 direction=uEntry.xy,side=vec2(-direction.y,direction.x);
        vec2 swept=p-direction*uEntry.z*min(uAge,.65)*.58;
        vec2 entry=vec2(dot(swept,direction)/(1.+uEntry.z*.40*exp(-uAge*.9)),dot(swept,side));
        float alpha=pulse(entry,uAge,uEntry.w)+pulse(bite,uAge-1.32,1.25)+pulse(bite,uAge-1.94,.7);
        alpha+=finWake(p,uFinA)+finWake(p,uFinB);
        alpha*=uOpacity*(1.-smoothstep(7.1,7.9,max(abs(p.x),abs(p.y))));gl_FragColor=vec4(uColour,min(.85,alpha));
        #include <colorspace_fragment>
      }`})}function Vg(e){let t=new To;t.name=`waterFallEncounter`,t.visible=!1,e.scene.add(t);let n=Dg(),r=Og(n),i=Og(n);t.add(r.root,i.root),i.root.scale.setScalar(.65);let a=zg(),o=[];for(let e=0;e<2;e++){let e=new J(a,new Sn({color:601143,transparent:!0,opacity:0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1}));e.rotation.x=-Math.PI/2,e.renderOrder=2,t.add(e),o.push(e)}let s=new jr(16,16),c=Bg(),l=new J(s,c);l.rotation.x=-Math.PI/2,l.renderOrder=4,t.add(l);let u=new ss(new Jc(1,7,5),new $c({color:12902363,roughness:.2,metalness:0,transparent:!0,opacity:.76,depthWrite:!1,envMapIntensity:.65}),Pg);u.instanceMatrix.setUsage(ne),u.frustumCulled=!1,t.add(u);let d=new Float32Array(192),f=new Float32Array(Fg),p=new Float32Array(Fg),m=new Bn;m.setAttribute(`position`,new An(d,3).setUsage(ne)),m.setAttribute(`aAlpha`,new An(f,1).setUsage(ne)),m.setAttribute(`aSize`,new An(p,1));let h=new ws(m,new mr({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uColour:{value:new K(`#e1eee6`)}},vertexShader:`attribute float aAlpha,aSize;varying float vAlpha;void main(){vAlpha=aAlpha;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(aSize*180./max(1.,-p.z),1.,8.);gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 uColour;varying float vAlpha;
      void main(){float a=(1.-smoothstep(.16,.5,length(gl_PointCoord-.5)))*vAlpha;
        gl_FragColor=vec4(uColour,a*.42);
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1,t.add(h);let g=()=>({position:new G,velocity:new G,life:0,maxLife:1,size:1}),_=Array.from({length:Pg},g),v=Array.from({length:Fg},g),y=new tn,b=new G,x=new G,S=new G,C=new G,w=new G,T=new G(1,0,.48).normalize(),E=new G(-T.z,0,T.x),D=new G,O=new G,k=[new G,new G],A=new G,j=new G,M={active:!1,impacted:!1,hideHero:!1,done:!1,phase:`idle`,age:0,impactAge:-1,surfaceY:jg,biteAt:Mg,cameraWeight:0,cameraTarget:new G,cameraPosition:new G,impactPosition:new G,headPosition:new G,mouthPosition:new G,sharkJawPosition:new G,sharkPosition:new G,distanceToHead:1/0,foamOcclusion:!1,recovering:!1,recoveryProgress:0,biteDistance:1/0,bitePosition:new G,events:{impact:0,bite:0}};M.sharkTarget=M.sharkPosition;let N=!1,P=jg,F=-1,I=0,L=0,R=0,ee=17419,te=!1,re=!1,z=Ag(),ie=()=>(ee=Math.imul(ee,1664525)+1013904223>>>0,ee/4294967296);function ae(){M.active=M.impacted=M.hideHero=M.done=!1,M.phase=`idle`,M.age=0,M.impactAge=-1,M.cameraWeight=0,M.foamOcclusion=!1,M.distanceToHead=M.biteDistance=1/0,M.recovering=!1,M.recoveryProgress=0,I=0,F=-1,te=re=!1,t.visible=!1;for(let e of[..._,...v])e.life=0;return c.uniforms.uOpacity.value=0,o.forEach(e=>e.material.opacity=0),c.uniforms.uBiteOffset.value.set(0,0),c.uniforms.uEntry.value.set(1,0,0,1),c.uniforms.uFinA.value.set(0,0,0,0),c.uniforms.uFinB.value.set(0,0,0,0),j.set(0,0,0),z=Ag(),r.root.visible=i.root.visible=!1,u.visible=h.visible=!1,M}function B(e={}){return ae(),P=Number.isFinite(e.seaY)?e.seaY:jg,N=!!e.reducedMotion,Rg(e.position,S),Rg(e.velocity,C),w.copy(S),w.y=P,T.set(1,0,.48),e.approachDirection&&Rg(e.approachDirection,T),T.y=0,T.lengthSq()<.01&&T.set(1,0,.48),T.normalize(),E.set(-T.z,0,T.x),M.active=!0,M.phase=`fall`,M.surfaceY=P,M.events.impact=M.events.bite=0,M.impactPosition.copy(w),M.headPosition.copy(S).add(new G(0,.85,0)),M.cameraTarget.copy(S),M.cameraPosition.copy(S).add(new G(5.4,3.5,7.8)),t.visible=!0,r.root.visible=i.root.visible=!0,b.copy(M.headPosition),b.y=Ig(b.y,P+.22,P+1.65),le(-.38),M}function oe(e,t=1,n=w,r=!1){let i=N?Math.min(e,10):e;for(let e=0;e<i;e++){let e=_[L++%Pg],i=ie()*Math.PI*2,a=.12+ie()*.38;if(e.position.copy(n),e.position.x+=Math.cos(i)*a,e.position.z+=Math.sin(i)*a,e.position.y=P+.03,e.velocity.set(Math.cos(i)*(1+ie()*2.2)*t,(2.8+ie()*3.2)*t,Math.sin(i)*(1+ie()*2.2)*t),r){let t=z.direction[0],n=z.direction[1],r=e.velocity.x*t+e.velocity.z*n,i=-e.velocity.x*n+e.velocity.z*t;e.velocity.set(t*(r*(1+z.carry*.22)+z.carry)-n*i*(.7+z.spread),e.velocity.y*z.jet,n*(r*(1+z.carry*.22)+z.carry)+t*i*(.7+z.spread))}e.life=e.maxLife=.6+ie()*.6,e.size=.025+ie()*.037}if(!N)for(let t=0;t<e;t++){let e=v[R++%Fg],t=ie()*Math.PI*2;e.position.copy(n),e.position.y=P+.1,e.velocity.set(Math.cos(t)*(1+ie()*2),1.3+ie()*2.2,Math.sin(t)*(1+ie()*2)),e.life=e.maxLife=.45+ie()*.65,e.size=.11+ie()*.16,r&&(e.velocity.x+=z.direction[0]*z.carry*.55,e.velocity.z+=z.direction[1]*z.carry*.55,e.velocity.y*=z.jet)}}function se(e={}){return M.active||B(e),M.impacted?M:(e.position?Rg(e.position,w):w.copy(S),w.y=P,e.velocity&&Rg(e.velocity,C),j.copy(C),z=Ag(j),c.uniforms.uEntry.value.set(z.direction[0],-z.direction[1],z.carry,z.power),M.impactPosition.copy(w),M.impacted=!0,M.events.impact++,M.phase=`splash`,F=0,M.impactAge=0,oe(38,z.power,w,!0),M)}function ce(e){let t=0;for(let n=0;n<Pg;n++){let r=_[n];if(y.position.copy(r.position),r.life>0){r.life=Math.max(0,r.life-e),r.velocity.y-=9.81*e,r.position.addScaledVector(r.velocity,e),y.position.copy(r.position);let n=Math.sqrt(r.life/r.maxLife)*r.size;y.scale.set(n,n*(1.6+Math.min(2,Math.abs(r.velocity.y)*.15)),n),t++}else y.scale.setScalar(0);y.rotation.z=0,y.updateMatrix(),u.setMatrixAt(n,y.matrix)}u.visible=t>0,u.instanceMatrix.needsUpdate=!0;let n=0;for(let t=0;t<Fg;t++){let r=v[t];r.life>0?(r.life=Math.max(0,r.life-e),r.velocity.y-=2.5*e,r.velocity.multiplyScalar(Math.exp(-1.7*e)),r.position.addScaledVector(r.velocity,e),r.position.toArray(d,t*3),f[t]=Math.sin(r.life/r.maxLife*Math.PI),n++):(d[t*3+1]=-999,f[t]=0),p[t]=r.size}h.visible=n>0&&!N,m.attributes.position.needsUpdate=!0,m.attributes.aAlpha.needsUpdate=!0,m.attributes.aSize.needsUpdate=!0}function le(e){let n=-Math.atan2(T.z,T.x),a=Lg(-.12,1.3,e),s=Lg(.9,1.31,e),l=Lg(1.62,2.25,e),u=Math.sin(Math.PI*a)*(1-a),d=n-u*.48,f=Lg(.93,1.23,e)*(1-Lg(1.39,1.56,e)),p=(N?.5:.62)*s*(1-l),m=(.55+.9*Lg(-.05,.25,e))*(1-.65*Lg(.85,1.25,e))+.65*Lg(1.62,2.1,e);r.root.rotation.set(0,d,0),r.root.rotateZ(p),r.root.rotateX(N?0:Math.sin(I*5.5)*.045*(1-s)),r.pose(I,f,N?.55:m),D.copy(r.mouthPoint.position).applyQuaternion(r.root.quaternion),r.root.position.copy(b).sub(D).addScaledVector(T,-(1-a)*6.6+l*2.5).addScaledVector(E,u*1.25),r.root.position.y=H.lerp(P-(M.impacted?.9:1.38),b.y-D.y,s)-l*2.4,r.root.visible=e<2.5;let h=I*1.6;i.root.position.copy(w).addScaledVector(T,-2.3+Math.sin(h)*1.2).addScaledVector(E,1.7+Math.cos(h)*.45),i.root.position.y=P-.68-Lg(1.65,2.6,e)*1.7,i.root.rotation.set(0,n-.35+Math.sin(h)*.16,0),i.root.rotateX(N?0:Math.sin(h)*.035),i.pose(I+2,0,N?.55:.65+.4*Lg(0,.4,e)),i.root.visible=e<2.65;for(let t=0;t<2;t++){let n=t?i:r,a=o[t];a.position.copy(n.root.position),a.position.y=P+.012+t*.002,a.rotation.set(-Math.PI/2,0,n.root.rotation.y),a.scale.setScalar(t?.68:1.05),a.material.opacity=(t?.1:.17)*(1-Lg(.92,1.4,e))*(1-Lg(2,2.7,e))}t.updateMatrixWorld(!0),r.mouthPoint.getWorldPosition(M.mouthPosition),M.sharkJawPosition.copy(M.mouthPosition),r.root.getWorldPosition(M.sharkPosition);for(let t=0;t<2;t++){let n=t?i:r,a=k[t],o=c.uniforms[t?`uFinB`:`uFinA`].value;n.dorsalPoint.getWorldPosition(a),A.set(1,0,0).applyQuaternion(n.root.quaternion),o.set(a.x-w.x,w.z-a.z,Math.atan2(-A.z,A.x),Lg(P-.08,P+.15,a.y)*.23*(1-Lg(.94,1.32,e)))}M.distanceToHead=M.mouthPosition.distanceTo(M.headPosition)}function ue(e,n={}){if(!M.active)return M;let r=Ig(Number(e)||0,0,.1);if(r===0)return M;I+=r,M.impacted&&(F+=r),n.reducedMotion!==void 0&&(N=!!n.reducedMotion),n.position&&Rg(n.position,S),n.velocity&&Rg(n.velocity,C),M.impacted||(w.copy(S),w.y=P,M.impactPosition.copy(w)),n.headPosition?Rg(n.headPosition,M.headPosition):M.headPosition.copy(S).add(new G(0,.85,0)),b.copy(te?x:M.headPosition),b.y=Ig(b.y,P+.22,P+1.65);let i=M.impacted?F:-.38+Math.min(.26,I*.12);return M.age=I,M.impactAge=F,M.impacted&&(M.phase=i<.32?`splash`:i<.94?`approach`:i<1.28?`breach`:i<1.62?`bite`:i<2.3?`splashdown`:`settle`,!re&&i>=1.94&&(re=!0,oe(20,.72,x)),M.hideHero=te,M.foamOcclusion=i>1.3&&i<1.85),le(i),M.impacted&&!te&&i>=Mg&&M.distanceToHead<.38&&(te=!0,x.copy(b),M.events.bite++,M.hideHero=!0,M.biteDistance=M.distanceToHead,M.bitePosition.copy(M.mouthPosition),c.uniforms.uBiteOffset.value.set(M.mouthPosition.x-w.x,w.z-M.mouthPosition.z),oe(48,1.02,M.mouthPosition)),l.position.copy(w),l.position.y=P+.12,c.uniforms.uAge.value=Math.max(0,i),c.uniforms.uOpacity.value=M.impacted?1-Lg(2.55,Ng,i):0,ce(r),M.cameraTarget.copy(M.impacted?w:S),M.cameraTarget.y=M.impacted?P+.45:S.y,M.impacted&&M.cameraTarget.lerp(M.headPosition,.16*(1-Lg(1.4,1.8,i))),M.cameraPosition.copy(M.cameraTarget).add(O.set(5.4,N?3.1:3.5,7.8)),M.recoveryProgress=M.impacted?Lg(2.28,Ng,i):0,M.recovering=M.recoveryProgress>0,M.cameraWeight=Lg(0,.55,I)*(1-M.recoveryProgress),M.impacted&&i>=Ng&&(M.done=!0,M.active=!1,M.phase=`done`,t.visible=!1,M.cameraWeight=0),M}function V(){return{active:M.active,impacted:M.impacted,phase:M.phase,age:I,impactAge:F,surfaceY:P,impactPosition:M.impactPosition.toArray(),headPosition:M.headPosition.toArray(),sharkPosition:M.sharkPosition.toArray(),sharkJawPosition:M.sharkJawPosition.toArray(),distanceToHead:M.distanceToHead,hideHero:M.hideHero,done:M.done,biteAt:Mg,biteDistance:M.biteDistance,bitePosition:M.bitePosition.toArray(),foamOcclusion:M.foamOcclusion,recovering:M.recovering,recoveryProgress:M.recoveryProgress,cameraWeight:M.cameraWeight,events:{...M.events},liveDrops:_.filter(e=>e.life>0).length,liveMist:v.filter(e=>e.life>0).length,reducedMotion:N,entryVelocity:j.toArray(),entryStyle:z.steepness>.72?`vertical`:`skimming`,entrySpeed:z.speed,meanSprayVelocity:_.reduce((e,t)=>t.life>0?e.add(t.velocity):e,new G).multiplyScalar(1/Math.max(1,_.filter(e=>e.life>0).length)).toArray(),finPositions:k.map(e=>e.toArray()),tailAngles:[r.tail.rotation.y,i.tail.rotation.y],sharkCount:2,pooledDrops:Pg,pooledMist:Fg}}function de(){ae(),e.scene.remove(t);let n=new Set,r=new Set;t.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&r.add(e.material)}),n.forEach(e=>e.dispose()),r.forEach(e=>e.dispose())}return ae(),{begin:B,trigger:B,impact:se,update:ue,reset:ae,debug:V,dispose:de,state:M,group:t}}var Hg=1.92,Ug=.55,Wg=.035,Gg=.43,Kg=.38,qg=Object.freeze({marc:.92,claire:1.06}),Jg=e=>qg[e===`claire`?`claire`:`marc`],Yg=e=>.34*Jg(e),Xg=5e5,Zg=3500,Qg={url:``,key:``};function $g(){return!!(Qg.url&&Qg.key)}function e_(e,t){Qg={url:e||``,key:t||``}}async function t_(e,t={},n=0){let r=new AbortController,i=setTimeout(()=>r.abort(),Zg);try{let n=await fetch(Qg.url.replace(/\/$/,``)+`/rest/v1/scores`+e,{...t,headers:{apikey:Qg.key,Authorization:`Bearer `+Qg.key,"Content-Type":`application/json`,...t.headers||{}},signal:r.signal});if(!n.ok)throw Error(`http `+n.status);return t.method===`POST`?n:await n.json()}catch(r){if(n>0)return t_(e,t,n-1);throw r}finally{clearTimeout(i)}}var n_=20,r_=e=>String(e||``).replace(/[^\p{L}\p{N} '\-]/gu,``).replace(/\s+/g,` `).trim().slice(0,n_).trim()||`PLAYER`,i_=e=>Math.max(0,Math.min(Xg,Math.round(+e||0)));async function a_(e=10){if(!$g())return null;try{let t=await t_(`?select=initials,score,world,lap&order=score.desc&limit=`+e,{},1);return Array.isArray(t)?t.slice(0,e).map(e=>({i:r_(e.initials),s:i_(e.score),w:Math.max(0,Math.min(3,e.world|0)),l:Math.max(0,Math.min(999,e.lap|0))})):null}catch{return null}}var o_=!1;function s_(){o_=!1}async function c_({name:e,score:t,world:n=0,lap:r=0}){if(!$g()||o_)return!1;o_=!0;try{return await t_(``,{method:`POST`,body:JSON.stringify({initials:r_(e),score:i_(t),world:Math.max(0,Math.min(3,n|0)),lap:Math.max(0,Math.min(999,r|0))})}),!0}catch{return!1}}var l_=n({}),u_=3.3,d_=Ru,f_=.85,p_=[`Marina`,`Ocean Drive`,`Palm Coast`,`Skyline`],m_=2,h_=-3.6,g_=-8.35,__=6,v_=Hg,y_=[`·`,`🥉`,`🥈`,`🥇`,`💎`],b_=[`◉`,`◈`,`≈`,`✦`],x_=e=>Number.isFinite(e)&&e>=0?Math.floor(e):0,S_=e=>Number.isInteger(e)&&e>=0&&e<=4?e:0;function C_(){try{let e=JSON.parse(localStorage.getItem(`ts3d_medals`)||`[0,0,0,0]`);return{high:x_(+localStorage.getItem(`ts3d_high`)),combo:x_(+localStorage.getItem(`ts3d_combo`)),medals:Array.from({length:4},(t,n)=>S_(Array.isArray(e)?e[n]:0)),mute:localStorage.getItem(`ts3d_mute`)===`1`,reduceFx:localStorage.getItem(`ts3d_reducefx`)===`1`,autoOpen:localStorage.getItem(`ts3d_autoopen`)!==`0`}}catch{return{high:0,combo:0,medals:[0,0,0,0],mute:!1,reduceFx:!1,autoOpen:!0}}}var w_=C_();function T_(){try{localStorage.setItem(`ts3d_high`,String(w_.high)),localStorage.setItem(`ts3d_combo`,String(w_.combo)),localStorage.setItem(`ts3d_medals`,JSON.stringify(w_.medals)),localStorage.setItem(`ts3d_mute`,w_.mute?`1`:`0`),localStorage.setItem(`ts3d_reducefx`,w_.reduceFx?`1`:`0`)}catch{}}gp(w_.mute);var E_=()=>{let e=new Date;return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()},D_=`ts3d_show_daily_v2`,O_=(e=Z.selectedShow,t=Z.selectedVariant)=>e+`:`+t;function k_(e=E_(),t=Z.selectedShow,n=Z.selectedVariant){try{let r=JSON.parse(localStorage.getItem(D_)||`null`),i=r?.scores?.[O_(t,n)];return r&&r.d===e&&Number.isFinite(i)&&i>=0?{d:r.d,s:x_(i)}:null}catch{return null}}function A_(e,t=E_(),n=Z.selectedShow,r=Z.selectedVariant){if(t===E_())try{let i=k_(t,n,r);if(!i||e>i.s){let i=null;try{i=JSON.parse(localStorage.getItem(D_)||`null`)}catch{}let a=i?.d===t&&i.scores&&typeof i.scores==`object`?i.scores:{};a[O_(n,r)]=x_(e),localStorage.setItem(D_,JSON.stringify({version:2,d:t,scores:a}))}}catch{}}var j_=!1;try{let e=matchMedia(`(prefers-reduced-motion: reduce)`);j_=e.matches;let t=e=>{j_=e.matches};e.addEventListener?e.addEventListener(`change`,t):e.addListener&&e.addListener(t)}catch{}var M_=()=>j_||w_.reduceFx,N_=()=>w_.reduceFx;function P_(){try{let e=JSON.parse(localStorage.getItem(`ts3d_board`)||`[]`);return Array.isArray(e)?e.filter(e=>e&&typeof e.i==`string`&&Number.isFinite(e.s)&&e.s>=0).slice(0,10).map(e=>({i:e.i,s:x_(e.s),m:S_(e.m),l:x_(e.l)})):[]}catch{return[]}}var F_=P_();function I_(){try{localStorage.setItem(`ts3d_board`,JSON.stringify(F_))}catch{}}var L_=10;function R_(e,t,n,r){let i={i:e,s:t,m:n,l:r};return F_.push(i),F_.sort((e,t)=>t.s-e.s),F_=F_.slice(0,L_),I_(),F_.indexOf(i)}var z_=20,B_=-1;function V_(e){return String(e||``).replace(/[^\p{L}\p{N} '\-]/gu,``).replace(/\s+/g,` `).trim().slice(0,z_).trim()||`PLAYER`}var H_=`local`,U_=null,W_=!1,G_=null,K_=null,q_=Cm(),J_=q_[47].x,Y_=[];for(let e=0;e<4;e++){let t=e===0?-16:(q_[e*12-1].x+q_[e*12].x)/2,n=e===3?J_+14:(q_[(e+1)*12-1].x+q_[(e+1)*12].x)/2;Y_.push({x0:t,x1:n})}var X_=document.getElementById(`app`),Z_=Iu(X_),{scene:Q_,camera:$_}=Z_,ev=pm(Q_,Y_),tv=Nm(Z_),nv=yg(Z_),rv=Vg(Z_);tv.setReducedMotion(M_());var iv=new To;Q_.add(iv);var av=[],ov=[14736330,14079433,15788246,12766672].map(e=>new Qc({color:e,roughness:.58,metalness:.22})),sv=new Qc({color:11894103,roughness:.29,metalness:.78}),cv=new Qc({color:14727313,emissive:9267269,emissiveIntensity:.16,roughness:.27,metalness:.76}),lv=.62,uv=new Qc({color:10596016,roughness:.28,metalness:.84}),dv=new Qc({color:6782594,roughness:.34,metalness:.78});for(let e=0;e<48;e++){let{x:t,py:n,w:r,mv:i,mvSpd:a,mvPh:o}=q_[e],s=new To,c=[-1,1].map(()=>new J(new ac(.022,.022,u_,7),ov[r])),l=new J(new ac(.03,.03,1.5,12),sv);l.rotation.x=Math.PI/2,l.castShadow=!0,c.forEach(e=>{e.userData.rest=e.geometry.attributes.position.array.slice(),s.add(e)}),s.add(l),iv.add(s);let u=[-1,1].map(e=>{let r=new J(new Jc(.09,8,6),uv);return r.position.set(t,n,e*lv),iv.add(r),r}),d=new To;d.position.x=t,iv.add(d);let f=new J(new ac(.065,.11,1,8),dv);f.position.z=-3.2,d.add(f);let p=new J(new ac(.055,.055,3.2,8),dv);p.rotation.x=Math.PI/2,p.position.z=-1.6,d.add(p);let m=new J(new or(.18,.1,2.6),uv);d.add(m);let h=new J(new ac(.26,.32,.22,10),dv);h.position.set(0,-8.7,-3.2),d.add(h),av.push({x:t,bx:t,py:n,w:r,mv:i,mvSpd:a,mvPh:o,support:d,mast:f,boom:p,rail:m,theta:q_[e].theta,omega:0,g:s,ropes:c,bar:l,anchors:u})}var fv=Pm($_,av.flatMap((e,t)=>[...[`rail`,`boom`,`mast`].map(n=>({mesh:e[n],label:`${t}:${n}`})),...[e.bar,...e.ropes,...e.anchors].map((e,n)=>({mesh:e,label:`${t}:passed:${n}`,eligible:()=>[`fly`,`fumble`,`water`].includes(Z.state)&&t<=Z.active}))])),pv=e=>new G(e.x+u_*Math.sin(e.theta),e.py-u_*Math.cos(e.theta),0),mv=new G(0,1,0),hv=new G;function gv(e,t=1/60){e.ropeImpulse=(e.ropeImpulse||0)*Math.exp(-3.4*t);let n=pv(e);e.bar.position.copy(n),e.mast.scale.y=e.py+8.7,e.mast.position.y=(e.py-8.7)/2;let r=e.x-e.bx;e.rail.position.set(r,e.py+.13,0),e.boom.position.set(r*.5,e.py+.13,-1.6),hv.set(r,0,3.2),e.boom.scale.y=hv.length()/3.2,e.boom.quaternion.setFromUnitVectors(mv,hv.normalize()),e.ropes.forEach((t,r)=>{let i=r===0?-1:1;t.position.set((e.x+n.x)/2,(e.py+n.y)/2,i*lv),t.rotation.z=e.theta;let a=t.geometry.attributes.position,o=t.userData.rest,s=.012+.045*Math.max(0,1-Math.abs(e.omega)/2.2);for(let t=0;t<o.length;t+=3){let n=(o[t+1]+u_/2)/u_,r=Math.sin(n*Math.PI);a.array[t]=o[t]+r*(s*Math.sin(e.theta)+e.ropeImpulse*Math.sin(n*8+Z.t*12))}a.needsUpdate=!0,e.anchors[r].position.set(e.x,e.py,i*lv)})}var _v=new To;Q_.add(_v);var vv=[],yv=new Qc({color:15056517,emissive:11700821,emissiveIntensity:.12,roughness:.25,metalness:.8}),bv=new sc;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.1:.19,r=Math.cos(t)*n,i=Math.sin(t)*n;e===0?bv.moveTo(r,i):bv.lineTo(r,i)}bv.closePath();var xv=new Uc(bv,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,steps:1});xv.translate(0,0,-.0175);for(let e=0;e<47;e++){let t=q_[e],n=q_[e+1];for(let e=0;e<2;e++){let r=(e+1)/3,i=t.x+r*(n.x-t.x),a=(t.py+n.py)/2-u_-v_+Math.sin(r*Math.PI)*1.5,o=new J(xv,yv);o.position.set(i,a,0),_v.add(o),vv.push({m:o,got:!1})}}var Sv=[];{let e=new Qc({color:12048078,emissive:7906457,emissiveIntensity:.14,metalness:.72,roughness:.26}),t=[];for(let e=0;e<47;e++)t.push(e);for(let n of t){if(n+1>=48)continue;let t=q_[n],r=q_[n+1],i=t.encounter.ringCenter||{x:(t.x+r.x)/2,y:(t.py+r.py)/2-u_-1.3402+4.55,radius:n<6?1.6:1.5},a=i.radius,o=new J(new Yc(a,.035,8,48),e.clone());o.position.set(i.x,i.y,0),o.rotation.y=Math.PI/2,Q_.add(o),Sv.push({m:o,enabled:!!t.encounter.ring,got:!1,attempted:!1,radius:a,geometryRadius:a,gi:n,baseX:o.position.x,baseY:o.position.y,mvY:!1})}}function Cv(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.strokeStyle=`#b8c9c4`,n.lineWidth=.7,n.beginPath();for(let e=0;e<=64;e+=16)n.moveTo(e,0),n.lineTo(e,64),n.moveTo(0,e),n.lineTo(64,e);n.stroke();let r=new Es(t);return r.wrapS=r.wrapT=i,r.repeat.set(e,5),r}var wv=new To;Q_.add(wv);var Tv=[];for(let e=0;e<4;e++){let t=Y_[e],n=t.x1-t.x0-3,r=new J(new jr(n,7),new Sn({map:Cv(n/1.4),transparent:!0,opacity:.08,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set((t.x0+t.x1)/2,h_,0),wv.add(r),Tv.push({m:r,used:!1,flashT:0})}function Ev(e,t=E_()){let n=iy.snapshot().route,r=Cm(e?t:void 0,n);for(let e=0;e<48;e++){Object.assign(q_[e],r[e]);let t=av[e];Object.assign(t,r[e]),t.ropeImpulse=0,t.anchors.forEach(e=>{e.position.y=t.py})}let i=0;for(let e=0;e<47;e++){let t=q_[e],n=q_[e+1];for(let e=0;e<2;e++){let r=(e+1)/3;vv[i].m.position.y=(t.py+n.py)/2-u_-v_+Math.sin(r*Math.PI)*1.5,i++}}for(let e of Sv){let t=q_[e.gi],n=q_[e.gi+1],r=t.encounter.ringCenter||{x:(t.x+n.x)/2,y:(t.py+n.py)/2-u_-1.3402+4.55,radius:e.gi<6?1.6:1.5};e.enabled=!!t.encounter.ring,e.radius=r.radius,e.baseY=r.y,e.m.position.set(r.x,e.baseY,0),e.m.scale.setScalar(e.radius/e.geometryRadius)}}var Dv=36,Ov=new Float32Array(108),kv=new Float32Array(108),Av=new Bn;Av.setAttribute(`position`,new An(Ov,3)),Av.setAttribute(`color`,new An(kv,3));var jv=new ws(Av,new ys({size:.09,vertexColors:!0,transparent:!0,opacity:.35,blending:2,depthWrite:!1,sizeAttenuation:!0}));jv.visible=!1,Q_.add(jv);var Mv=new K;function Nv(e){for(let t=0;t<Dv;t++)Ov[t*3]=e.x,Ov[t*3+1]=e.y,Ov[t*3+2]=e.z;Av.attributes.position.needsUpdate=!0}function Pv(e,t,n){for(let e=0;e<35;e++)Ov[e*3]=Ov[(e+1)*3],Ov[e*3+1]=Ov[(e+1)*3+1],Ov[e*3+2]=Ov[(e+1)*3+2];Ov[105]=e.x,Ov[106]=e.y,Ov[107]=e.z;for(let e=0;e<Dv;e++){let n=e/Dv;Mv.setHex(t?11066833:15844258),Mv.multiplyScalar(.55+n*.45),kv[e*3]=Mv.r*n,kv[e*3+1]=Mv.g*n,kv[e*3+2]=Mv.b*n}Av.attributes.position.needsUpdate=!0,Av.attributes.color.needsUpdate=!0}var Fv=36,Iv=new Float32Array(108).fill(-999),Lv=new Float32Array(108),Rv=new Bn;Rv.setAttribute(`position`,new An(Iv,3)),Rv.setAttribute(`color`,new An(Lv,3));var zv=new ws(Rv,new ys({size:.055,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1}));Q_.add(zv);var Bv=[];for(let e=0;e<Fv;e++)Bv.push({life:0,x:0,y:-999,z:0,vx:0,vy:0,vz:0});var Vv=[15778716,12902100,16769727];function Hv(e,t,n,r=5){t=Math.min(t,5),r=Math.min(r,.8);let i=0;for(let a=0;a<Fv&&i<t;a++){let t=Bv[a];if(t.life>0)continue;t.life=.25+Math.random()*.25,t.x=e.x,t.y=e.y,t.z=e.z;let o=Math.random()*Math.PI*2,s=Math.random()*Math.PI-Math.PI/2,c=r*(.4+Math.random()*.8);t.vx=Math.cos(o)*Math.cos(s)*c,t.vy=Math.sin(s)*c+.4,t.vz=Math.sin(o)*Math.cos(s)*c*.5,Mv.setHex(n?15778716:Vv[Math.random()*Vv.length|0]),Lv[a*3]=Mv.r,Lv[a*3+1]=Mv.g,Lv[a*3+2]=Mv.b,i++}}function Uv(e){let t=!1;for(let n=0;n<Fv;n++){let r=Bv[n];if(r.life<=0){Iv[n*3+1]=-999;continue}t=!0,r.life-=e,r.vy-=9*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,Iv[n*3]=r.x,Iv[n*3+1]=r.y,Iv[n*3+2]=r.z}t&&(Rv.attributes.position.needsUpdate=!0,Rv.attributes.color.needsUpdate=!0)}var Wv=70,Gv=new Float32Array(210),Kv=new Bn;Kv.setAttribute(`position`,new An(Gv,3));var qv=new ws(Kv,new ys({color:13626111,size:.16,transparent:!0,opacity:0,blending:2,depthWrite:!1}));Q_.add(qv);var Jv=[];for(let e=0;e<Wv;e++)Jv.push({ox:Math.random()*28-14,y:Math.random()*14-6,z:Math.random()*12-6});function Yv(e){if(!X){qv.visible=!1;return}let t=Z.mode===`playing`&&Math.abs(Z.wind)>.8,n=qv.material;if(n.opacity+=((t?.14:0)-n.opacity)*Math.min(1,e*5),qv.visible=n.opacity>.02,qv.visible){for(let t=0;t<Wv;t++){let n=Jv[t];n.ox+=Z.wind*9*e,n.ox>14?n.ox-=28:n.ox<-14&&(n.ox+=28),Gv[t*3]=X.position.x+n.ox,Gv[t*3+1]=n.y+Math.sin(Z.t*2+t)*.4,Gv[t*3+2]=n.z}Kv.attributes.position.needsUpdate=!0}}var Xv=Promise.all([Z_.ready,ev.ready]);document.documentElement.dataset.gameAssets=`loading`,document.documentElement.dataset.characterTextures=`idle`,document.documentElement.dataset.characterTextureCount=`0`,Xv.then(([e,t])=>{document.documentElement.dataset.gameAssets=t&&e.every(Boolean)?`ready`:`fallback`}).catch(()=>{document.documentElement.dataset.gameAssets=`fallback`});var X=null,Zv,Qv,$v,ey=new Map,ty=md({loadModule:()=>e(()=>import(`./player-DrKT-0pL.js`),[],import.meta.url),compileActor:ny,onState:e=>{let t=document.documentElement.dataset;t.actorState=e.phase,t.actorCharacter=e.selectedCharacter||``,t.characterTextures=e.phase===`ready`?`ready`:e.phase===`error`?`fallback`:e.pendingPlay?`loading`:`idle`,t.characterTextureCount=String(e.characterAssets?.loaded||0);for(let t of[`playBtn`,`dailyBtn`]){let n=document.getElementById(t);n?.setAttribute(`aria-busy`,String(e.pendingPlay)),n?.classList.toggle(`preparing`,e.pendingPlay),n?.style.setProperty(`--prepare-progress`,String(e.progress))}},activate:(e,t)=>{X&&(X.visible=!1),{poseHero:Zv,getCOM:Qv,getInertia:$v}=e.module,X=e.actor,ey.set(t.character,X),X.parent||Q_.add(X),X.rotation.y=Math.PI/2,X.visible=!1,ub(t.daily)}});async function ny(e,t,n){let r=new Set;e.traverse(e=>{for(let t of Array.isArray(e.material)?e.material:[e.material])if(t)for(let e of Object.values(t))e?.isTexture&&r.add(e)});let i=performance.now();for(let e of r)Z_.renderer.initTexture(e),performance.now()-i>6&&(await n(),i=performance.now());await Z_.renderer.compileAsync(e,$_,Q_)}var ry=nh(),iy=Rh(),Z={mode:`menu`,char:`marc`,runToken:0,selectedShow:`marina`,selectedVariant:0,runStartedAt:0,primaryCharging:!1,holdAt:0,lastHoldDuration:0,launchEffort:0,queuedFigure:null,launchQueuedFigure:null,twistAngle:0,figurePose:null,openingPose:null,flightItems:[],pendingCollectible:0,lastBank:null,stylesBanked:[],lastLandedStyles:[],styleChain:0,rescueAvailable:!0,retryT:0,runFinished:!1,com:new G,comVelocity:new G,body:{length:zu*.92,restLength:zu*.92,lengthV:0,angle:-.8,omega:0},charge:0,attitude:-.8,angularMomentum:0,tuckFraction:0,tuckWanted:!1,figureArmed:!1,figureCharge:0,preparedRelease:!1,trickStartedAt:0,grabCueFlightId:-1,jumpQueued:!1,jumpQueuedAtSim:0,releaseCount:0,lastJumpWait:0,attachAtSim:0,flipRequested:!1,flipCompleted:!1,flipPlan:null,flipStartedAt:0,flipReserve:1,monkeyContactTime:0,monkeyContactActive:-1,launchPower:0,launchEncounter:null,launchApex:-1/0,ringPasses:0,ringAttempts:0,lastRing:null,diveQueued:!1,fallAt:0,fallPose:null,waterAt:0,waterPose:null,waterEntry:null,waterImpactSpeed:0,waterStage:``,lastWaterFall:null,releasePose:null,incomingPose:null,releaseTheta:0,releaseOmega:0,releaseAttitude:0,catchDisplacement:0,catchEnergyBefore:0,catchEnergyAfter:0,active:0,state:`swing`,score:0,combo:0,comboT:0,lives:3,t:0,spin:0,pumpAmp:1,holding:!1,armed:!1,grade:``,lastFlips:0,lastFlipBonus:0,trick:!1,flipRot:0,salute:0,world:0,wind:0,windOff:0,netBounce:!1,netSaves:0,lap:0,diffN:0,wScore:[0,0,0,0],runMedals:[0,0,0,0],starsGot:0,flipsTot:0,maxCombo:0,flyFrom:new G,flyTo:new G,flyT:0,flyDur:.72,arcH:2.4,flyNext:-1,flyMode:`catch`,vel:new G,flightVelocity:new G,flightGravity:d_,simT:0,lastCatchGap:0,lastCatchAngleDelta:0,releaseAt:-1e6,catchAt:-1e6,releaseAnticipation:0,releaseImpulse:0,launchImpulse:{x:0,y:0},incomingVelocity:{x:0,y:0},incomingPitch:0,catchOffset:{x:0,y:0},catchTrickAngle:0,impact:0,trickAngle:0,trickVelocity:0,trickBrakeAt:0,lateTuck:!1,timeScale:1,slowmo:0,fovKick:0,shake:0,attract:!1,daily:!1,dailyRunSeed:null},ay=20,oy=new Set,sy=null;function cy(){oy.clear(),sy=null,Z.holding=!1,Z.armed=!1,Z.figureArmed=!1,Z.figureCharge=0,Z.jumpQueued=!1,Z.diveQueued=!1,Z.primaryCharging=!1,Uy.classList.remove(`queued`);for(let[e]of Xy)e?.classList.remove(`on`)}var ly=-7,uy=-3.5,dy=new G(ly,uy,0),fy=new To;Q_.add(fy);var py={};fy.visible=!1;var my={active:!1,done:!0,t:0};function hy(){my.active=!1,my.done=!0}function gy(){my.active=!1,my.done=!0,$.introLogo.classList.remove(`show`)}function _y(){document.querySelectorAll(`.pick[data-char]`).forEach(e=>{let t=e.dataset.char===Z.char;e.classList.toggle(`sel`,t),e.setAttribute(`aria-pressed`,String(t))})}function vy(){if(w_.high<=0){$.best.classList.add(`hidden`);return}let e=w_.medals.map((e,t)=>b_[t]+y_[e]).join(`  `);$.best.innerHTML=`BEST `+w_.high.toLocaleString(`en`)+` ⭐ · COMBO x`+w_.combo+`<span class="medals">`+e+`</span>`,$.best.classList.remove(`hidden`)}function yy(){$.muteBtn.textContent=`Sound`,$.muteBtn.setAttribute(`aria-pressed`,String(!w_.mute)),$.muteBtn.setAttribute(`aria-label`,w_.mute?`Sound off`:`Sound on`)}function by(){$.fxBtn.textContent=`Motion`,$.fxBtn.classList.toggle(`on`,w_.reduceFx),$.fxBtn.setAttribute(`aria-pressed`,String(w_.reduceFx)),$.fxBtn.setAttribute(`aria-label`,w_.reduceFx?`Flashes reduced — tap to restore`:`Reduce flashes`)}function xy(e,t){let n=$g(),r=n?H_:`local`,i=`<div class="bTitle">🏆 HIGH SCORES</div>`;if(n&&(i+=`<div class="bTabs"><span class="bTab`+(r===`local`?` sel`:``)+`" data-tab="local">LOCAL</span><span class="bTab`+(r===`world`?` sel`:``)+`" data-tab="world">WORLD</span></div>`),r===`world`){if(W_&&!U_)i+=`<div class="bEmpty">…</div>`;else if(!U_||!U_.length)i+=`<div class="bEmpty">No world scores yet —<br>be the first to fly!</div>`;else for(let e=0;e<U_.length;e++){let t=U_[e],n=K_&&t.i===K_.i&&t.s===K_.s;i+=`<div class="bRow`+(n?` hl`:``)+`"><span class="bRk">`+(e+1)+`</span><span class="bIn">`+V_(t.i)+`</span><span class="bMe">`+(t.l>0?`🔁`:b_[t.w])+`</span><span class="bSc">`+t.s.toLocaleString(`en`)+`</span></div>`}}else if(!F_.length)i+=`<div class="bEmpty">No scores yet —<br>be the first to fly!</div>`;else for(let e=0;e<F_.length;e++){let n=F_[e],r=n.m>0?y_[n.m]:``;i+=`<div class="bRow`+(e===t?` hl`:``)+`"><span class="bRk">`+(e+1)+`</span><span class="bIn">`+V_(n.i)+`</span><span class="bMe">`+r+`</span><span class="bSc">`+n.s.toLocaleString(`en`)+`</span></div>`}e.innerHTML=i,e.querySelectorAll(`.bTab`).forEach(e=>e.addEventListener(`click`,t=>{t.stopPropagation(),H_!==e.dataset.tab&&(H_=e.dataset.tab,H_===`world`&&Cy(),Sy(),Ip.click())}))}function Sy(){xy($.menuBoard,B_),!$.over.classList.contains(`hidden`)&&!$.overBoard.classList.contains(`hidden`)&&xy($.overBoard,B_)}function Cy(e){if(!$g()||G_&&!e)return;W_=!0,Sy();let t=a_(10).then(e=>{G_===t&&(W_=!1,G_=null,e?U_=e:U_||(H_=`local`),Sy())});G_=t}function wy(){if($.entry.classList.contains(`hidden`))return;let e=V_($.entryInput.value);B_=R_(e,Z.score,Math.max(...Z.runMedals),Z.lap),$g()&&!Z.daily&&(K_={i:e,s:Math.max(0,Math.min(Xg,Math.round(Z.score)))},c_({name:e,score:Z.score,world:Z.world,lap:Z.lap}).then(e=>{e&&Cy(!0)})),$.entry.classList.add(`hidden`),Ip.click(),fb()}function Ty(){let e=k_(),t=Z.selectedShow.toUpperCase(),n=Q(`dailyBtn`);$.dailyBest.textContent=e?t+` · Today's best: `+e.s.toLocaleString(`en`):t+` · New rail every day`,n.firstChild?.nodeType===Node.TEXT_NODE&&(n.firstChild.textContent=`Daily `+t),n.setAttribute(`aria-label`,`Daily `+t+(e?` — best `+e.s.toLocaleString(`en`):``))}function Ey(){Z.mode=`menu`,document.getElementById(`receiverCue`)?.classList.remove(`on`),ty.cancel(),cy(),Object.assign(ry,nh({autoOpen:w_.autoOpen})),nv.reset(),rv.reset(),X&&(X.visible=!1),fy.visible=!1,document.getElementById(`settingsDialog`)?.close(),$.attractBar.classList.remove(`show`),$.hud.style.display=`none`,Uy.classList.remove(`on`),jv.visible=!1,$.pause.classList.add(`hidden`),$.pauseBtn.classList.add(`hidden`),$.introBtn.classList.add(`hidden`),$.timingCue.style.display=`none`,my.active=!1,my.done=!0,gx(!0),$.over.classList.add(`hidden`),$.entry.classList.add(`hidden`),my.active||$.menu.classList.remove(`hidden`),Pb=Z.t,_y(),vy(),Sy(),$g()&&Cy(),Ty(),ob.menu({definitions:iy.definitions(),selected:{id:Z.selectedShow,variant:Z.selectedVariant},progress:iy.progress(),autoOpen:w_.autoOpen})}function Dy(){if(X&&(X.visible=!1),!ey.has(Z.char))throw Error(`Player is not prepared`);X=ey.get(Z.char),X.rotation.y=Math.PI/2,X.visible=Z.mode!==`menu`}function Oy(){return Jg(Z.char)}function ky(){X.position.set(Z.com.x,Z.com.y-Ug,0)}function Ay(e){let t=qu(e,Z.body,Z.simT,u_);Z.com.set(t.x,t.y,0),Z.comVelocity.set(t.vx,t.vy,0),ky()}function jy(e,t=e.theta){let n=Oy();Z.body={length:zu*n,restLength:zu*n,lengthV:0,angle:t,omega:e.omega},Z.twistAngle=0,Z.attitude=t,Z.angularMomentum=id(0,n)*Z.body.omega,Z.tuckFraction=0,Z.tuckWanted=!1,Z.figureArmed=!1,Z.figureCharge=0,Z.preparedRelease=!1,Z.trick=!1,Z.flyT=0,Z.releaseAttitude=t,Z.catchSimAt=-1e6,Z.attachAtSim=Z.simT,Z.flipRequested=Z.flipCompleted=!1,Z.flipPlan=null,Z.flipReserve=1,Z.releasePose=Z.incomingPose=null,Ay(e)}function My(e){return e?JSON.parse(JSON.stringify(e)):null}function Ny(e){if(!e)return null;let t=pv(e),n=X.userData.gripSpan||.34*Oy();return[{x:t.x,y:t.y,z:n},{x:t.x,y:t.y,z:-n}]}function Py(e){let t=pv(e);return X.updateMatrixWorld(!0),Math.max(...X.userData.hands.map(e=>{let n=e.getWorldPosition(new G);return Math.hypot(n.x-t.x,n.y-t.y,Math.max(0,Math.abs(n.z-t.z)-.73))}))}function Fy(e){if(navigator.vibrate)try{navigator.vibrate(e)}catch{}}var Q=e=>document.getElementById(e),$={menu:Q(`menu`),pause:Q(`pause`),pauseTitle:Q(`pauseTitle`),pauseBtn:Q(`pauseBtn`),introBtn:Q(`introBtn`),timingCue:Q(`timingCue`),over:Q(`over`),hud:Q(`hud`),score:Q(`score`),lives:Q(`lives`),combo:Q(`combo`),grade:Q(`grade`),comboHold:Q(`comboHold`),comboFill:Q(`comboFill`),big:Q(`bigmsg`),bigsub:Q(`bigsub`),flash:Q(`flash`),banner:Q(`banner`),bannerTxt:Q(`bannerTxt`),worldTag:Q(`worldTag`),wind:Q(`windTag`),best:Q(`best`),newBest:Q(`newBest`),overStats:Q(`overStats`),overMedals:Q(`overMedals`),muteBtn:Q(`muteBtn`),fxBtn:Q(`fxBtn`),gpBadge:Q(`gpBadge`),menuBoard:Q(`menuBoard`),overBoard:Q(`overBoard`),entry:Q(`entry`),entryRank:Q(`entryRank`),entryScore:Q(`entryScore`),entryInput:Q(`entryInput`),photoWrap:Q(`photoWrap`),photoImg:Q(`photoImg`),shareBtn:Q(`shareBtn`),introLogo:Q(`introLogo`),attractBar:Q(`attractBar`),dailyBest:Q(`dailyBest`)},Iy=-1;function Ly(){let e=document.getElementById(`journeyFill`),t=document.getElementById(`journeyLabel`);e&&(e.style.width=Z.active%12/11*100+`%`),t&&(t.textContent=[`ACT I · THE GRAND CIRCUS`,`ACT II · THE ENCHANTED GARDEN`,`ACT III · THE SUNLIT COAST`,`ACT IV · THE STARS`][Z.world]),Z.score!==Iy&&($.score.firstChild.textContent=String(Z.score),$.score.setAttribute(`aria-label`,`Score `+Z.score),$.score.classList.remove(`pop`),$.score.offsetWidth,$.score.classList.add(`pop`),Iy=Z.score),$.lives.textContent=`●`.repeat(Math.max(0,Z.lives))||`—`,$.lives.setAttribute(`aria-label`,Z.lives+` lives`)}var Ry=0,zy=0;function By(e){let t=String(e).match(/\+\d+/);$.combo.textContent=t?t[0]:``,$.combo.style.opacity=t?`1`:`0`,Ry=.6}var Vy=0;function Hy(e){Vy=Math.max(Vy,Math.min(.035,N_()?e*.04:e*.08))}var Uy=Q(`tapBtn`),Wy=Q(`flipBtn`),Gy=Q(`layoutBtn`),Ky=Q(`twistBtn`),qy=Q(`pikeBtn`),Jy=Q(`starBtn`),Yy=Q(`corkscrewBtn`),Xy=[[Wy,`tuck`,`Flip`],[Gy,`layout`,`Layout`],[Ky,`twist`,`Twist`],[qy,`pike`,`Pike`],[Jy,`star`,`Star`],[Yy,`corkscrew`,`Cork`]];Q(`playBtn`).addEventListener(`click`,()=>{hp(),Ip.click(),lb(!1)}),Q(`diveBtn`)?.addEventListener(`click`,Kb),Q(`dailyBtn`).addEventListener(`click`,()=>{hp(),Ip.click(),lb(!0)}),Q(`introBtn`).addEventListener(`click`,()=>{hp(),Ip.click(),hy()}),Q(`againBtn`).addEventListener(`click`,()=>{Ip.click(),Ey()}),Q(`replayBtn`).addEventListener(`click`,()=>{hp(),Ip.click(),lb(Z.daily)});function Zy(e=`manual`){Z.mode!==`playing`||Z.attract||(Z.mode=`paused`,cy(),Sb=!1,$.pauseTitle.textContent=`PAUSED`,$.pause.classList.remove(`hidden`),$.pauseBtn.classList.add(`hidden`),$.pauseBtn.setAttribute(`aria-label`,`Pause game`),Uy.classList.remove(`on`),$.timingCue.style.display=`none`,e!==`hidden`&&Q(`resumeBtn`).focus({preventScroll:!0}))}function Qy(){Z.mode===`paused`&&(Z.mode=`playing`,cy(),$.pause.classList.add(`hidden`),$.pauseBtn.classList.remove(`hidden`),Uy.classList.toggle(`on`,[`swing`,`fly`].includes(Z.state)),Pb=Z.t,X_.focus({preventScroll:!0}))}$.pauseBtn.addEventListener(`click`,()=>Zy()),Q(`resumeBtn`).addEventListener(`click`,()=>{Ip.click(),Qy()}),Q(`pauseMenuBtn`).addEventListener(`click`,()=>{Ip.click(),Ey()}),addEventListener(`keydown`,e=>{e.code!==`Escape`||e.repeat||Z.mode!==`playing`&&Z.mode!==`paused`||(e.preventDefault(),Z.mode===`playing`?Zy():Qy())}),addEventListener(`blur`,()=>Zy(`hidden`)),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Zy(`hidden`)}),$.muteBtn.addEventListener(`pointerdown`,e=>{e.stopPropagation()}),$.muteBtn.addEventListener(`click`,e=>{e.stopPropagation(),hp(),w_.mute=!w_.mute,gp(w_.mute),T_(),yy(),w_.mute||Ip.click()}),yy(),$.fxBtn.addEventListener(`pointerdown`,e=>{e.stopPropagation()}),$.fxBtn.addEventListener(`click`,e=>{e.stopPropagation(),hp(),w_.reduceFx=!w_.reduceFx,T_(),by(),Ip.click()}),by();function $y(){let e=Q(`autoOpenBtn`);e?.setAttribute(`aria-pressed`,String(w_.autoOpen)),e?.setAttribute(`aria-label`,`Auto-open`)}function eb(e){w_.autoOpen=!!e;try{localStorage.setItem(`ts3d_autoopen`,w_.autoOpen?`1`:`0`)}catch{}$y(),sb(),Z.mode===`menu`&&ob.menu({definitions:iy.definitions(),selected:{id:Z.selectedShow,variant:Z.selectedVariant},progress:iy.progress(),autoOpen:w_.autoOpen})}Q(`autoOpenBtn`)?.addEventListener(`click`,e=>{e.stopPropagation(),hp(),Ip.click(),eb(!w_.autoOpen)}),$y();function tb(e){(e===`marc`||e===`claire`)&&Z.mode!==`playing`&&Z.mode!==`paused`&&(Z.char!==e&&ty.cancel(),document.querySelectorAll(`.pick`).forEach(t=>{t.classList.toggle(`sel`,t.dataset.char===e),t.setAttribute(`aria-pressed`,String(t.dataset.char===e))}),Z.char=e,_y())}document.querySelectorAll(`.pick`).forEach(e=>{e.addEventListener(`click`,()=>tb(e.dataset.char)),e.addEventListener(`keydown`,t=>{(t.code===`Enter`||t.code===`Space`)&&(t.preventDefault(),tb(e.dataset.char))})}),Q(`entryOk`).addEventListener(`click`,()=>wy()),addEventListener(`keydown`,e=>{$.entry.classList.contains(`hidden`)||e.code===`Enter`&&(wy(),e.preventDefault())});function nb(e,t=0){return iy.definitions().some(t=>t.id===e)?((Z.selectedShow!==e||Z.selectedVariant!==t)&&ty.cancel(),Z.selectedShow=e,Z.selectedVariant=Math.max(0,Math.floor(Number(t)||0))%3,$y(),ob.menu({definitions:iy.definitions(),selected:{id:Z.selectedShow,variant:Z.selectedVariant},progress:iy.progress(),autoOpen:w_.autoOpen}),Ty(),!0):!1}function rb(){let e=iy.result()?.next;e&&(nb(e.id,e.variant),lb(!1))}function ib(){let e=gh(ry),t=e.styles,n=t.some(e=>!Z.lastLandedStyles.includes(e)),r=t.length?n?Math.min(5,Z.styleChain+1):0:Z.styleChain,i=t.length?n?1+.2*r:.6:1,a=Math.round(e.pendingPoints*i);return{score:a+Z.pendingCollectible,trickScore:a,collectibleScore:Z.pendingCollectible,landingBonus:100,figures:e.completed,styles:t,items:Z.flightItems.map(e=>({id:e.id,kind:e.kind,points:e.points})),chain:r,multiplier:i}}function ab(){let e=(Z.mode===`playing`||Z.mode===`paused`)&&Z.state===`fly`,t=ib(),n=gh(ry);return e||(n.type=null,n.phase=`open`,n.opening=1,n.fold=0,n.pitch=Z.attitude,n.twist=Z.twistAngle),{pendingScore:t.score,pendingPoints:t.score,charge:Z.primaryCharging?$m(Z.simT-Z.holdAt):Z.launchEffort,holdAge:Z.primaryCharging?Z.simT-Z.holdAt:0,charging:Z.primaryCharging,launchEffort:Z.launchEffort,lastHoldDuration:Z.lastHoldDuration,lastLaunchWait:Z.lastJumpWait,durationFallback:!!Z.launchDurationFallback,requestedAir:Z.launchRequestedAir,flightId:Z.releaseCount,figure:n,pending:t,banked:Z.score,styles:[...Z.stylesBanked],chain:Z.styleChain,queuedFigure:Z.queuedFigure,canOpenSafely:n.canOpenSafely,remaining:Math.max(0,Z.flyDur-Z.flyT),lastBank:Z.lastBank,autoOpen:e?ry.autoOpen:w_.autoOpen,autoOpenPreference:w_.autoOpen,autoOpenAt:Math.max(0,Z.flyDur-Km),autoOpenTriggered:n.autoOpenTriggered,figureAvailable:Z.mode===`playing`&&(Z.state===`swing`||e&&n.figureAvailable),braking:e&&n.braking,autoBrakeAt:n.flowBrakingAt}}var ob=Wh({onSelectShow:(e,t)=>nb(typeof e==`string`?e:e.id,typeof e==`string`?t:e.variant),onNextShow:rb});function sb(){ob.hud({show:iy.snapshot(),routine:ab()})}function cb(e=!1){if(Z.mode!==`over`){if(e||iy.event({type:`end`,score:Z.score,elapsed:Z.t-Z.runStartedAt}),Z.daily){let e=iy.snapshot();A_(Z.score,Z.dailyRunSeed,e.id,e.variant),Ty()}Z.mode=`over`,Z.runFinished=e,cy(),$.hud.style.display=`none`,$.pause.classList.add(`hidden`),$.pauseBtn.classList.add(`hidden`),$.entry.classList.add(`hidden`),Uy.classList.remove(`on`);for(let[e]of Xy)e?.classList.remove(`on`);jv.visible=!1,nx.visible=!1,rx.visible=!1,document.getElementById(`receiverCue`)?.classList.remove(`on`),$.over.classList.remove(`hidden`),$.big.textContent=e?`SHOW COMPLETE`:`ONE MORE TRY`,$.bigsub.textContent=Z.score.toLocaleString(`en`),$.newBest.classList.add(`hidden`),$.overBoard.classList.add(`hidden`),$.overStats.innerHTML=``,$.overMedals.textContent=``,Sx(),ob.result(iy.result(),iy.progress()),ev.setProgramme?.(iy.snapshot()),e?(Ip.applause(),Ip.fanfare()):Ip.fumble()}}function lb(e){return hp(),ty.request({character:Z.char,show:Z.selectedShow,variant:Z.selectedVariant,daily:!!e})}function ub(e){hp(),Z.daily=!!e,Z.dailyRunSeed=Z.daily?E_():null;let t=iy.start({id:Z.selectedShow,variant:Z.selectedVariant});ev.setProgramme?.(t),Ev(Z.daily,Z.dailyRunSeed),Z.mode=`playing`,Z.state=`swing`,Z.active=t.startIndex,Z.simT=0,Ox=0,Z.runToken++,Z.runStartedAt=Z.t,Z.runFinished=!1,Z.primaryCharging=!1,Z.lastHoldDuration=Z.launchEffort=0,Z.queuedFigure=Z.launchQueuedFigure=null,Z.twistAngle=0,Z.figurePose=Z.openingPose=null,Z.flightItems=[],Z.pendingCollectible=0,Z.stylesBanked=[],Z.lastLandedStyles=[],Z.styleChain=0,Z.lastBank=null,Z.rescueAvailable=!0,Z.retryT=0,Z.score=0,Iy=-1,Z.combo=0,Z.comboT=0,Z.lives=3,Z.spin=0,Z.pumpAmp=1,cy(),Z.releaseAt=Z.catchAt=Z.catchSimAt=-1e6,Z.trickAngle=Z.trickVelocity=0,Z.charge=.85,Object.assign(ry,nh({autoOpen:w_.autoOpen})),Z.grabCueFlightId=-1,Z.jumpQueued=!1,Z.releaseCount=0,Z.lastJumpWait=0,Z.launchDurationFallback=!1,Z.launchRequestedAir=0,Z.attachAtSim=0,Z.monkeyContactTime=0,Z.monkeyContactActive=-1,Z.flipRequested=Z.flipCompleted=!1,Z.flipPlan=null,Z.flipReserve=1,nv.reset(),rv.reset(),Z.waterEntry=null,Z.launchPower=0,Z.launchEncounter=null,Z.lastWaterFall=null,Z.ringPasses=Z.ringAttempts=0,Z.lastRing=null,Z.releasePose=Z.incomingPose=null,Z.preparedRelease=!1,Z.flyT=0,Z.flyDur=1,Z.launchSpinImpulse=0,Z.releaseReaction=0,Z.catchDisplacement=Z.visualCatchCOMJump=Z.catchHandGapAfter=0,Z.catchEnergyBefore=Z.catchEnergyAfter=0,Z.lastCatchGap=1/0,Z.catchCOMBefore=Z.catchCOMAfter=Z.catchVisualCOMBefore=Z.catchVisualCOMAfter=null,Z.catchOffset={x:0,y:0},Z.incomingPitch=0,Z.lateTuck=!1,ix=0,ax=null,Z.grade=``,Z.lastFlips=0,Z.lastFlipBonus=0,Z.trick=!1,Z.flipRot=0,Z.salute=0,Z.timeScale=1,Z.slowmo=0,Z.fovKick=0,Z.shake=0,Z.world=av[Z.active].w,Z.wind=0,Z.windOff=0,Z.netBounce=!1,Z.netSaves=0,Z.lap=0,Z.diffN=0,Z.wScore=[0,0,0,0],Z.runMedals=[0,0,0,0],Z.starsGot=0,Z.flipsTot=0,Z.maxCombo=0,B_=-1,s_(),bx=!1,yx&&(URL.revokeObjectURL(yx),yx=null,vx=null),$.entry.classList.add(`hidden`),$.photoWrap.classList.remove(`show`),$.shareBtn.classList.add(`hidden`),$.photoImg.removeAttribute(`src`),$.worldTag.textContent=p_[0].toUpperCase(),$.wind.style.opacity=`0`;for(let e of Tv)e.used=!1,e.flashT=0;av[Z.active].theta=-.65,av[Z.active].omega=1;for(let e of vv)e.got=!1,e.m.visible=!0;for(let e of Sv)e.got=!1,e.attempted=!1,e.m.visible=!0;Dy(),gv(av[Z.active]),jy(av[Z.active],-.6),px(),X.visible=!0,fy.visible=!1,document.getElementById(`settingsDialog`)?.close(),$.menu.classList.add(`hidden`),$.over.classList.add(`hidden`),$.pause.classList.add(`hidden`),$.pauseBtn.classList.remove(`hidden`),$.introBtn.classList.add(`hidden`),$.hud.style.display=`flex`,Uy.classList.add(`on`),Pb=Z.t,X_.focus({preventScroll:!0}),Ly(),ox(),sb()}function db(){return cb(!1)}function fb(){$.big.textContent=Z.lap>0?`🎉 What a run!`:`Nice flying!`,$.bigsub.textContent=(Z.daily?`📅 DAILY · `:``)+`Score `+Z.score.toLocaleString(`en`)+` · Best `+(Z.daily?(k_(Z.dailyRunSeed)||{s:Z.score}).s:w_.high).toLocaleString(`en`),$.newBest.classList.toggle(`hidden`,!0),$.overStats.innerHTML=`<div><b>`+Z.starsGot+`</b>⭐ stars</div><div><b>`+Z.flipsTot+`</b>🌀 flips</div><div><b>x`+Z.maxCombo+`</b>🔥 best combo</div><div><b>`+(Z.lap>0?Z.lap+(Z.lap>1?` laps`:` lap`):p_[Z.world])+`</b>🌍 `+(Z.lap>0?`endless!`:`reached`)+`</div>`,$.overMedals.textContent=Z.runMedals.map((e,t)=>b_[t]+y_[e]).join(`  `),B_>=0?(xy($.overBoard,B_),$.overBoard.classList.remove(`hidden`)):$.overBoard.classList.add(`hidden`),yx?($.photoImg.src=yx,$.photoWrap.classList.add(`show`),$.shareBtn.classList.remove(`hidden`)):($.photoWrap.classList.remove(`show`),$.shareBtn.classList.add(`hidden`)),$.over.classList.remove(`hidden`),Ip.fanfare()}function pb(){return Z.mode!==`playing`||Z.state!==`swing`?!1:(hp(),Pb=Z.t,Z.diveQueued=!1,Z.jumpQueued||(Z.jumpQueued=!0,Z.jumpQueuedAtSim=Z.simT,av[Z.active]?.encounter?.type===`monkey`&&Ip.monkey()),!0)}function mb(){if(Z.mode!==`playing`||Z.state!==`fly`)return!1;Pb=Z.t,Z.launchQueuedFigure=null,Zv(X,Z.t,`fly`,0,Bb()),Z.openingPose=My(X.userData.motionState),Z.openingPose&&(Z.openingPose.figureType=ry.type);let e=uh(ry,Z.openingPose);return e&&(Ip.grabArm(),Fy(8)),e}function hb(e){if(!Gm[e]||Z.mode!==`playing`||![`swing`,`fly`].includes(Z.state)||Z.state===`fly`&&!sh(ry,e))return!1;if(hp(),Pb=Z.t,Z.state===`swing`)return Z.queuedFigure=Z.queuedFigure===e?null:e,ox(),!0;Zv(X,Z.t,`fly`,0,Bb()),Z.figurePose=My(X.userData.motionState);let t=ch(ry,e,Z.figurePose);return t&&(Z.flipRequested=!0,Z.trick=!0,Ip.flip({figureType:e}),Fy(8)),t}function gb(){return Z.mode===`playing`&&(Z.state===`swing`||Z.state===`fly`&&sh(ry,`tuck`))}function _b(){return hb(`tuck`)}function vb(e=`script`){Z.mode!==`playing`||oy.has(e)||(oy.add(e),Z.holding=!0,Pb=Z.t,Z.state===`swing`?!Z.primaryCharging&&!Z.jumpQueued&&(Z.primaryCharging=!0,Z.holdAt=Z.simT,Z.diveQueued=!1):Z.state===`fly`?mb():(Z.state===`fumble`||Z.state===`water`)&&Yb())}function yb(e=`script`){let t=oy.delete(e);Z.holding=oy.size>0,t&&!Z.holding&&Z.primaryCharging&&Z.state===`swing`&&(Z.lastHoldDuration=Math.max(0,Z.simT-Z.holdAt),Z.launchEffort=$m(Z.lastHoldDuration),Z.primaryCharging=!1,pb())}function bb(){vb(`assistive`),yb(`assistive`)}var xb=()=>{let e=document.activeElement;return e&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)},Sb=!1,Cb=e=>Z.mode===`playing`&&!xb()&&!(e.target instanceof Element&&e.target.closest(`button,a,input,textarea,select,[role="button"]`));addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;(e.code===`Space`||e.code===`Enter`)&&!e.repeat&&Cb(e)&&(e.preventDefault(),Sb=!0,vb(e.code===`Space`?`space`:`enter`));let t={Digit1:`tuck`,KeyF:`tuck`,ArrowUp:`tuck`,Digit2:`layout`,KeyL:`layout`,Digit3:`twist`,KeyT:`twist`,Digit4:`pike`,KeyP:`pike`,Digit5:`star`,KeyS:`star`,Digit6:`corkscrew`,KeyC:`corkscrew`}[e.code];t&&!xb()&&Z.mode===`playing`&&(e.preventDefault(),e.repeat||hb(t))}),addEventListener(`keyup`,e=>{(e.code===`Space`||e.code===`Enter`)&&(Sb&&e.preventDefault(),Sb=!1,yb(e.code===`Space`?`space`:`enter`))});function wb(e){if(!(e.pointerType===`mouse`&&e.button!==0||sy!==null)){e.preventDefault(),sy=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}vb(`pointer`)}}function Tb(e){e.pointerId===sy&&(sy=null,yb(`pointer`))}X_.addEventListener(`pointerdown`,wb),Uy.addEventListener(`pointerdown`,e=>{e.stopPropagation(),wb(e)}),addEventListener(`pointerup`,Tb),addEventListener(`pointercancel`,Tb),Uy.addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),e.repeat||vb(`tap-keyboard`))}),Uy.addEventListener(`keyup`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),yb(`tap-keyboard`))}),Uy.addEventListener(`click`,e=>{e.detail===0&&bb()});for(let[e,t]of Xy)e?.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),hb(t)}),e?.addEventListener(`click`,e=>{e.detail===0&&hb(t)}),e?.addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),e.repeat||hb(t))}),e?.addEventListener(`keyup`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation())});var Eb=!1,Db=!1,Ob={};function kb(){$.gpBadge.style.display=`none`,$.gpBadge.setAttribute(`aria-label`,Eb?`Controller connected`:`Controller disconnected`)}function Ab(e){if(Z.mode===`playing`&&e===`up`){_b();return}if(my.active||Z.attract){Rb();return}$.entry.classList.contains(`hidden`)&&Z.mode===`menu`&&(e===`left`?tb(`marc`):e===`right`&&tb(`claire`))}function jb(e){if(e&&(my.active||Z.attract)){Rb();return}if(e){if(Pb=Z.t,Z.mode===`playing`)vb(`gamepad`);else if(Z.mode===`paused`)Qy();else if($.entry.classList.contains(`hidden`))Z.mode===`menu`?(hp(),Ip.click(),lb(!1)):Z.mode===`over`&&(hp(),Ip.click(),lb(Z.daily));else if($.entryInput.value.trim())wy();else{try{$.entryInput.focus({preventScroll:!0})}catch{$.entryInput.focus()}$.entryInput.classList.remove(`needsName`),$.entryInput.offsetWidth,$.entryInput.classList.add(`needsName`),Ip.click()}}else Z.mode===`playing`&&yb(`gamepad`)}var Mb=!0;function Nb(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n){t=n;break}if(!!t!==Eb&&(Eb=!!t,kb()),!t){oy.delete(`gamepad`)&&(Z.holding=oy.size>0,Z.holding||(Z.armed=!1,Zy(`controller`))),Db=!1;return}let n=!!(t.buttons[0]&&t.buttons[0].pressed);n!==Db&&(jb(n),Db=n);let r=e=>{let n=!!(t.buttons[e]&&t.buttons[e].pressed),r=Ob[e];return Ob[e]=n,n&&!r};r(9)&&(Z.mode===`playing`?Zy():Z.mode===`paused`&&Qy()),Z.mode===`playing`&&(r(2)&&hb(`tuck`),r(3)&&hb(`layout`),r(1)&&hb(`twist`),r(4)&&hb(`pike`),r(5)&&hb(`star`),r(6)&&hb(`corkscrew`)),r(12)&&Ab(`up`),r(13)&&Ab(`down`),r(14)&&Ab(`left`),r(15)&&Ab(`right`);let i=t.axes[0]||0,a=t.axes[1]||0;Math.abs(i)<.3&&Math.abs(a)<.3?Mb=!0:Mb&&(Math.abs(i)>.65||Math.abs(a)>.65)&&(Mb=!1,Ab(Math.abs(i)>Math.abs(a)?i>0?`right`:`left`:a>0?`down`:`up`))}addEventListener(`gamepadconnected`,()=>{Eb=!0,kb()}),addEventListener(`gamepaddisconnected`,()=>Nb());var Pb=0;function Fb(){Z.mode!==`menu`||my.active||Z.attract||(Z.attract=!0,Z.char=Math.random()<.5?`marc`:`claire`,lb(!1),$.attractBar.classList.add(`show`))}function Ib(){Z.attract&&(Z.attract=!1,$.attractBar.classList.remove(`show`),Ey())}function Lb(){Z.state===`swing`&&!Z.jumpQueued&&pb()}function Rb(){Pb=Z.t,my.active?gy():Z.attract&&Ib()}addEventListener(`keydown`,Rb,!0),addEventListener(`pointerdown`,Rb,!0);function zb(e,t=Z.holding){return Z.state===`swing`?H.clamp((Z.body.restLength-Z.body.length)/.28,0,1):0}function Bb(){let e=av[Z.active],t=Math.max(0,Z.t-Z.catchAt),n=Z.mode===`paused`?`paused`:Z.mode===`playing`?`swing`:`idle`,r={x:Z.comVelocity.x,y:Z.comVelocity.y},i=zb(e),a=+(Z.state===`swing`),o=Z.state===`fly`?av[Z.flyNext]:e;if(Z.mode===`playing`&&Z.state===`fly`){let e=Z.flyDur-Z.flyT;if(n=Z.flyT<.14?`launch`:e<.3?`reach`:Math.abs(r.y)<1.2||r.y<0?`apex`:`rise`,o){let e=Qu(Gu(o,Z.simT,u_),Z.com,r,Z.active,Oy()),t=H.smoothstep(Z.flyT/Math.max(.1,Z.flyDur),.48,.88),n=1-H.smoothstep(e.radius,Bu*Oy(),1.75*Oy()),i=1-H.smoothstep(Math.abs(Math.atan2(Math.sin(Z.attitude-e.angle),Math.cos(Z.attitude-e.angle))),.28,.7);a=t*n*i}}else Z.mode===`playing`&&(Z.state===`fumble`||Z.state===`retry`)?n=`fall`:Z.mode===`playing`&&Z.state===`water`?n=`water`:Z.mode===`playing`&&t<.45?n=`catch`:Z.mode===`playing`&&i>.12&&(n=`anticipation`);let s=Z.state===`fly`?gh(ry):null,c=av[Z.active]?.encounter,l=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},u=c?.type===`monkey`&&Z.state===`swing`?.65*l((Z.simT-Z.attachAtSim)/.72)+.35*(Z.jumpQueued?l((Z.simT-Z.jumpQueuedAtSim)/.22):0):0,d=o?pv(o):null;return{phase:n,figure:s,figurePose:Z.figurePose,openingPose:Z.openingPose,twistAngle:Z.twistAngle,grabReady:!1,grabArmed:!1,grabAge:0,catchRequested:Z.state===`swing`||Z.state===`fly`&&_h(ry),grabQuality:Z.grade,encounter:c,monkeyCharge:u,lookTarget:c?.type===`monkey`?nv.group.position.clone().add(new G(0,.4,0)):null,launchPower:Z.launchPower,fallAge:Math.max(0,Z.simT-Z.fallAt),fallPose:Z.fallPose,waterAge:Z.state===`water`?Math.max(0,Z.simT-Z.waterAt):0,waterPose:Z.waterPose,waterPhase:rv.state?.phase||`impact`,waterImpactSpeed:Z.waterImpactSpeed,sharkTarget:rv.state?.sharkTarget,waterDepth:Math.max(0,g_-Z.com.y),flightT:Z.flyT,duration:Z.flyDur,velocity:r,speed:Math.hypot(r.x,r.y),com:{x:Z.com.x,y:Z.com.y,z:0},bodySwingAngle:Z.body.angle,bodySwingOmega:Z.body.omega,bodyLength:Z.body.length,bodyRestLength:Z.body.restLength,bodyLengthRate:Z.body.lengthV,attitudeAngle:Z.attitude,attitudeOmega:Z.state===`fly`?ry.rates.pitch:Z.angularMomentum/id(0,Oy()),plannedCatchAngle:Z.plannedCatchAngle||0,physicalInertia:Z.state===`fly`?cd(s,Oy()):id(0,Oy()),angularMomentum:Z.angularMomentum,charging:Z.primaryCharging,chargeProgress:Z.primaryCharging?$m(Z.simT-Z.holdAt):0,launchEffort:Z.launchEffort,holding:Z.holding,autoBalance:Z.mode===`playing`&&Z.state===`swing`,jumpQueued:Z.jumpQueued,flipRequested:Z.flipRequested,pump:Z.charge,anticipation:i,releaseAnticipation:Z.releaseAnticipation,releaseAge:Math.max(0,Z.t-Z.releaseAt),catchAge:t,releaseGrade:Z.grade,releasePose:Z.releasePose,incomingPose:Z.incomingPose,releaseTheta:Z.releaseTheta,releaseOmega:Z.releaseOmega,releaseImpulse:Z.releaseImpulse,launchImpulse:Z.launchImpulse,incomingVelocity:Z.incomingVelocity,incomingPitch:Z.incomingPitch,catchOffset:{x:0,y:0},catchTrickAngle:0,impact:Z.impact,gripBar:d?{x:d.x,y:d.y,z:0}:null,gripTargets:Ny(o),reachAlpha:a,trick:Z.trick,trickAngle:0,trickAge:Math.max(0,Z.flyT-Z.trickStartedAt),tuckFraction:Z.tuckFraction,lateTuck:Z.lateTuck,setEffort:Z.setEffort||0,figureArmed:Z.figureArmed,preparedRelease:Z.preparedRelease,theta:e.theta,omega:e.omega}}function Vb(e){if(!X||Z.mode===`menu`){nv.update(e,{mode:`menu`,phase:`idle`,encounter:null});return}let t=av[Z.active],n=av[Z.active+1]?.encounter?.type===`monkey`?av[Z.active+1]:null,r=t.encounter?.type===`monkey`?t:n,i=Bb(),a=X.userData.skeleton.shoulders[0].getWorldPosition(new G);nv.update(e,{mode:Z.mode,phase:i.phase,active:Z.active,encounter:Z.mode===`playing`&&[`swing`,`fly`].includes(Z.state)?r?.encounter:null,heroPosition:X.position,heroContact:a,barPosition:pv(r||t),barAxis:{x:0,y:0,z:1},barRadius:.03,targetPosition:r?pv(av[Math.min(47,r.encounter.index+1)]):null,charge:t===r?i.monkeyCharge:0,launchAge:Z.state===`fly`&&t===r?Z.flyT:0})}function Hb(){return Z.state!==`swing`||!av[Z.active+1]?null:td({com:Z.com,velocity:Z.comVelocity,bodyAngle:Z.body.angle,attitudeAngle:Z.attitude,attitudeOmega:Z.angularMomentum/id(0,Oy()),target:av[Z.active+1],time:Z.simT,charge:Z.charge,skill:Z.active,scale:Oy(),wind:Z.wind*.12,gravity:d_,encounter:av[Z.active].encounter,effort:Z.launchEffort})}function Ub(e=Hb()){if(!e)return!1;let t=av[Z.active];if(Zv(X,Z.t,`swing`,0,Bb()),Vb(0),t.encounter?.type===`monkey`){let e=nv.debug();if(!e.visible||e.contactGap>.035||Z.monkeyContactTime<.16)return!1}Z.lastJumpWait=Z.simT-Z.jumpQueuedAtSim,Z.jumpQueued=!1,Z.releaseCount++,Z.launchMonkeyContact=t.encounter?.type===`monkey`?{duration:Z.monkeyContactTime,...nv.debug()}:null,Z.launchPower=e.launchPower||0,Z.launchEncounter={...av[Z.active].encounter},Z.launchApex=Z.com.y,Z.launchTargetCOM={x:e.target.x+e.reach.radius*Math.sin(e.reach.angle),y:e.target.y-e.reach.radius*Math.cos(e.reach.angle)},Z.releasePose=My(X.userData.motionState),Z.releaseTheta=t.theta,Z.releaseOmega=t.omega,Z.releaseAnticipation=zb(t,!0),Z.releaseAt=Z.t,Z.catchAt=-1e6,Z.releaseAttitude=Z.attitude,Z.preparedRelease=!1,Z.figureArmed=!1,Z.flipRequested=Z.flipCompleted=!1,Z.flipPlan=null,Z.flipReserve=1,Z.flyFrom.copy(Z.com),Z.flyT=0,Z.flightGravity=d_,Z.flightWindAccel=Z.wind*.12,Z.trick=Z.preparedRelease,Z.trickStartedAt=0,Z.tuckWanted=!1,Z.tuckFraction=0,Z.flipRot=0,Z.lastFlips=Z.lastFlipBonus=0,Z.windOff=0;let n={x:Z.comVelocity.x,y:Z.comVelocity.y};Z.grade=e.quality,Z.flyMode=`catch`,Z.flyNext=Z.active+1,Z.flyDur=e.duration,Z.launchDurationFallback=e.durationFallback,Z.launchRequestedAir=e.requestedAir,Z.plannedCatchAngle=e?.reach.angle||0,Z.flightVelocity.set(e?.vx??n.x,e?.vy??n.y,0),Z.comVelocity.copy(Z.flightVelocity),Z.launchImpulse=e?.impulseVector||{x:0,y:0},Z.releaseImpulse=e?.impulse||0;let r=id(0,Oy()),i=Z.angularMomentum;Z.angularMomentum=r*e.angularVelocity,rh(ry,{flightId:Z.releaseCount,duration:Z.flyDur,pitch:Z.attitude,pitchRate:e.angularVelocity,twist:Z.twistAngle,targetPitch:Z.plannedCatchAngle,autoOpen:w_.autoOpen}),Z.flightItems=[],Z.pendingCollectible=0,Z.launchQueuedFigure=Z.queuedFigure,Z.queuedFigure=null,Z.figurePose=Z.openingPose=null,Z.launchSpinImpulse=Z.angularMomentum-i,Z.releaseReaction=nd(t,Z.body,Z.launchImpulse,Z.launchSpinImpulse,u_),Z.figureCharge=0,Uy.classList.remove(`queued`),Z.state=`fly`,t.ropeImpulse=.1,e.launchMode===`monkey`&&(nv.assist({position:X.position.clone(),velocity:Z.comVelocity.clone(),duration:Z.flyDur}),Ip.boost()),tv.setReducedMotion(M_()),tv.release({position:X.position,velocity:Z.comVelocity,quality:Z.grade,launchMode:e.launchMode,effort:Z.launchEffort,boost:Z.launchPower,impulse:Z.launchImpulse,gripPosition:pv(t)}),nx.visible=!1,rx.visible=!1,jv.visible=!0,Nv(X.position),Fy(tv.haptic?.(`launch`)??10),Ip.whoosh({velocity:Z.comVelocity,speed:Z.comVelocity.length(),quality:Z.grade,launchMode:e.launchMode,effort:Z.launchEffort,boost:Z.launchPower})}function Wb(e){Z.world=e,Z.lap>0&&Z.diffN++,$.bannerTxt.textContent=``,$.banner.classList.remove(`show`),$.worldTag.textContent=p_[e].toUpperCase()+(Z.lap>0?` · LAP `+(Z.lap+1):``),Hy(.3),Fy(18),jp(e),Ip.fanfare(),Ip.applause(),Ly()}function Gb(e){if(!_h(ry))return!1;let t=ib(),n=vh(ry);Z.grade=n.events.length?`perfect`:`good`;let r=av[e],i=r.theta,a=Z.com.clone(),o=Qv(X).clone(),s=av[Z.active].w;Z.catchCOMBefore=a.toArray(),Z.catchVisualCOMBefore=o.toArray(),Z.incomingPose=My(X.userData.motionState),Z.incomingVelocity={x:Z.comVelocity.x,y:Z.comVelocity.y},Z.incomingPitch=Z.attitude;let c=Zu(r,Z.com,Z.comVelocity,Z.simT,u_,{inertia:cd(gh(ry),Oy()),momentum:Z.angularMomentum});Z.angularMomentum=c.angularMomentum,c.body.restLength=zu*Oy(),Z.body=c.body,Z.catchDisplacement=c.displacement,Z.catchEnergyBefore=c.beforeEnergy,Z.catchEnergyAfter=c.afterEnergy,Z.comVelocity.set(c.velocity.x,c.velocity.y,0),Z.active=e,Z.state=`swing`,Z.catchAt=Z.t,Z.catchSimAt=Z.simT,Z.attachAtSim=Z.simT,Z.catchOffset={x:0,y:0},Z.lastCatchAngleDelta=Math.abs(r.theta-i),Z.impact=H.clamp(c.radialLoss/Math.max(1,c.beforeEnergy),0,1),Z.com.copy(a),ky(),Zv(X,Z.t,`swing`,0,Bb()),Z.catchCOMAfter=Z.com.toArray(),Z.catchVisualCOMAfter=Qv(X).toArray(),Z.visualCatchCOMJump=Qv(X).distanceTo(o),Z.catchHandGapAfter=Py(r),Z.holding=oy.size>0,Z.armed=Z.holding,Z.tuckWanted=!1,r.ropeImpulse=.06,jv.visible=!1;let l=Math.sqrt(Math.max(0,c.radialLoss)*2);tv.catch({impact:l,quality:Z.grade,position:X.position,gripPosition:pv(r)}),Z.lastFlips=n.events.length,Z.flipsTot+=n.events.length,Z.lastFlipBonus=t.trickScore,Z.combo++,Z.comboT=__,Z.maxCombo=Math.max(Z.maxCombo,Z.combo),Z.styleChain=t.chain,n.styles.length&&(Z.lastLandedStyles=n.styles,Z.stylesBanked=[...new Set([...Z.stylesBanked,...n.styles])]);let u=Z.flightItems.filter(e=>e.kind===`ring`).map(e=>e.id),d=Z.flightItems.filter(e=>e.kind===`star`).length,f=100+t.score;Z.score+=f,Z.wScore[r.w]+=f,Z.starsGot+=d,Z.ringPasses+=u.length;for(let e of Z.flightItems)e.kind===`ring`&&Z.lastRing?.bar===e.object.gi&&(Z.lastRing.awarded=150,Z.lastRing.pending=0,Z.lastRing.banked=!0,Z.lastRing.scoreAfter=Z.score);Z.lastBank={flightId:Z.releaseCount,points:f,trickScore:t.trickScore,collectibleScore:t.collectibleScore,figures:n.figures,rings:u,score:Z.score},Z.flightItems=[],Z.pendingCollectible=0,iy.event({type:`catch`,flightId:Z.releaseCount,bar:e,figures:n.figures,rings:u,score:Z.score,elapsed:Z.t-Z.runStartedAt}),By(`+`+f);let p={impact:l,quality:Z.grade,velocity:Z.comVelocity,speed:Z.comVelocity.length()};if(Z.grade===`perfect`?Ip.perfect(p):Ip.catch(p),xx(),Fy(tv.haptic?.(`catch`)??12),Ly(),sb(),iy.snapshot().finished){cb(!0);return}r.w!==s&&Wb(r.w)}function Kb(){return Z.mode===`paused`&&Qy(),Z.mode!==`playing`||![`swing`,`fly`].includes(Z.state)?!1:(cy(),Z.diveQueued=!0,Pb=Z.t,fd(Z.com,Z.comVelocity,ev.menuPlatform||{x:ly,y:uy,width:9}).clear&&qb(),!0)}function qb(){Z.state!==`fumble`&&Z.state!==`water`&&(Jb(),yh(ry),Z.styleChain=0,iy.event({type:`fall`,flightId:Z.releaseCount,score:Z.score,elapsed:Z.t-Z.runStartedAt}),Z.fallTwistRate=Z.state===`fly`?ry.rates.twist:0,Z.waterImpactSpeed=0,Z.waterEntry=null,Z.diveQueued=!1,Z.fallFov=$_.fov,Z.fallPose=My(X.userData.motionState),Z.fallAt=Z.simT,Z.jumpQueued=!1,Z.state=`fumble`,Z.netBounce=!1,Z.vel.copy(Z.comVelocity),Z.flipPlan=null,Z.flipRequested=Z.flipCompleted=!1,Z.trick=!1,rv.begin({position:X.position.clone(),velocity:Z.vel.clone(),seaY:g_,reducedMotion:M_()}),Z.waterStage=`fall`,Pb=Z.t)}function Jb(){for(let e of Z.flightItems)e.object.got=!1,e.object.m.visible=!0,e.kind===`ring`&&(e.object.attempted=!1);for(let e of Sv)e.gi===Z.active&&!e.got&&(e.attempted=!1);Z.flightItems=[],Z.pendingCollectible=0,Z.lastRing&&!Z.lastRing.banked&&(Z.lastRing.pending=0)}function Yb(){return Z.mode!==`playing`||![`fumble`,`water`].includes(Z.state)?!1:(Z.state=`retry`,Z.retryT=.18,X.visible=!1,document.getElementById(`retryFade`)?.classList.add(`on`),!0)}function Xb(){let e=Z.rescueAvailable;if(Z.lastWaterFall={...rv.debug(),rescued:!!e,impactSpeed:Z.waterImpactSpeed},rv.reset(),X.visible=!0,Z.waterEntry=null,Z.jumpQueued=!1,e){Z.rescueAvailable=!1,Z.netSaves++,Z.comboT=__,Z.state=`swing`,Z.armed=!1;let e=av[Z.active];e.theta=-.45,e.omega=0,jy(e,-.45),Ip.net()}else Zb(),Z.mode===`over`&&(X.visible=!1);px(),document.getElementById(`retryFade`)?.classList.remove(`on`),Pb=Z.t}function Zb(){if(Z.lives--,Z.combo=0,Z.comboT=0,Z.netBounce=!1,Z.windOff=0,Z.shake=.15,Hy(.5),Fy(30),Ip.fumble(),jv.visible=!1,Ly(),Z.lives<=0){db();return}Z.state=`swing`,Z.armed=!1;let e=av[Z.active];e.theta=-.45,e.omega=0,jy(e,-.45)}function Qb(e,t,n){Ku(e,t,Z.t,d_,u_)}function $b(e){Z.simT+=e;for(let e of av)e.mv&&(e.x=e.bx+Math.sin(Z.simT*e.mvSpd+e.mvPh)*e.mv);if(Z.world=av[Z.active].w,Z.world===m_){let e=Math.sin(Z.simT*.8);Z.wind=Math.abs(e)>.55?Math.sign(e)*1.6*((Math.abs(e)-.55)/.45):0}else Z.wind=0;$.wind.textContent=``,$.wind.style.opacity=Math.abs(Z.wind)>.25?`1`:`0`;let t=Z.simT,n=t-e;Z.charge+=((Z.state===`swing`?Z.primaryCharging?1:.55:.8)-Z.charge)*Math.min(1,e*2.5),Z.pumpAmp=f_+.4*Z.charge,Z.figureArmed&&Z.holding&&Z.state===`swing`&&(Z.figureCharge=Math.min(1,Z.figureCharge+e*3.5));for(let t=0;t<48;t++)(t!==Z.active||Z.state!==`swing`)&&Ku(av[t],e,n,d_,u_);Z.state!==`fly`&&(Z.tuckFraction*=Math.exp(-12*e));let r=Z.state===`fly`?cd(gh(ry),Oy()):id(0,Oy());if(Z.state===`swing`){let t=dd(av[Z.active],Z.body,e,n,{attitude:Z.attitude,momentum:Z.angularMomentum,drive:Z.charge,holding:Z.primaryCharging||Z.jumpQueued,catchAge:Z.simT-(Z.catchSimAt??-1e6),scale:Oy(),tuck:Z.tuckFraction});if(Z.attitude=t.attitude,Z.angularMomentum=t.momentum,Z.setEffort=t.effort,Ay(av[Z.active]),Z.monkeyContactActive!==Z.active&&(Z.monkeyContactActive=Z.active,Z.monkeyContactTime=0),av[Z.active].encounter?.type===`monkey`){Zv(X,Z.t,`swing`,0,Bb()),Vb(0);let t=nv.debug();Z.monkeyContactTime=t.visible&&t.contactGap<=.035?Z.monkeyContactTime+e:0}Z.diveQueued&&fd(Z.com,Z.comVelocity,ev.menuPlatform||{x:ly,y:uy,width:9}).clear&&qb();let r=ed(av[Z.active].encounter,Z.launchEffort);if(Z.jumpQueued&&Z.simT-Z.attachAtSim>=r.minGrip&&Z.simT-Z.jumpQueuedAtSim>=r.loadTime){let e=Hb();e&&Ub(e)}}else if(Z.state===`fly`){let n=Z.com.clone();if(Z.flyT+=e,Z.com.x+=Z.comVelocity.x*e+.5*Z.flightWindAccel*e*e,Z.com.y+=Z.comVelocity.y*e-.5*d_*e*e,Z.comVelocity.x+=Z.flightWindAccel*e,Z.comVelocity.y-=d_*e,Z.launchApex=Math.max(Z.launchApex,Z.com.y),Z.launchQueuedFigure&&Z.flyT>=.1){let e=Z.launchQueuedFigure;Z.launchQueuedFigure=null,hb(e)}let r=ry.autoOpen&&ry.phase===`active`&&ry.duration-ry.time-e<=.55+1e-8,i=null;r&&(i=My(X.userData.motionState),i&&(i.figureType=ry.type),Z.openingPose=i),hh(ry,e,{openingPose:i}),r&&ry.autoOpenTriggered&&Ip.grabArm(),Z.attitude=ry.pitch,Z.twistAngle=ry.twist,Z.tuckFraction=ry.fold,Z.angularMomentum=cd(gh(ry),Oy())*ry.rates.pitch,Z.flipCompleted=ry.events.length>0,Z.flipRot=Math.abs(Z.attitude-Z.releaseAttitude),Z.trickAngle=Z.attitude-Z.releaseAttitude,ky(),Pv(X.position,Z.trick,Z.t);for(let e of Sv){if(!e.enabled||e.gi!==Z.active||e.attempted||n.x>e.m.position.x||Z.com.x<e.m.position.x)continue;e.attempted=!0,Z.ringAttempts++,Zv(X,Z.t,`fly`,0,Bb());let t=new rt().setFromObject(X,!0),r=e.m.position.y,i=e.m.position.z,a=Math.max(...[t.min.y,t.max.y].flatMap(e=>[t.min.z,t.max.z].map(t=>Math.hypot(e-r,t-i)))),o=e.radius-a;Z.lastRing={id:Z.lap+`:`+Z.active,bar:Z.active,scoreBefore:Z.score,scoreAfter:Z.score,awarded:0,clearance:o,passed:o>=.015,bodyBounds:{min:t.min.toArray(),max:t.max.toArray()},center:e.m.position.toArray(),radius:e.radius},o>=.015&&(e.got=!0,e.m.visible=!1,Z.lastRing.pending=150,Z.flightItems.push({id:`ring:`+Z.lap+`:`+e.gi,kind:`ring`,object:e,points:150}),Z.pendingCollectible+=150,Hv(e.m.position,12,!0,4),Fy(8),Ip.ring())}let a=av[Z.flyNext];if(a){let e=Qu(Gu(a,t,u_),Z.com,Z.comVelocity,Z.active,Oy()),n=Math.abs(Math.atan2(Math.sin(Z.attitude-e.angle),Math.cos(Z.attitude-e.angle)));if(_h(ry)&&Z.flyT>=Z.flyDur-.055&&e.reachable&&$u(e.radius,n,Z.active,Oy())){Zv(X,Z.t,`fly`,0,Bb());let e=Py(a);e<=.035&&(Z.lastCatchGap=e,Gb(Z.flyNext))}}Z.state===`fly`&&Z.flyT>Z.flyDur+.35&&qb()}else if(Z.state===`fumble`){Z.com.x+=Z.vel.x*e,Z.com.y+=Z.vel.y*e-.5*d_*e*e,Z.vel.y-=d_*e,Z.comVelocity.copy(Z.vel),ky(),Z.angularMomentum*=Math.exp(-.8*e),Z.attitude+=Z.angularMomentum/r*e;let t=Z.fallTwistRate||0;Z.fallTwistRate=t*Math.exp(-.9*e),Z.twistAngle+=(t+Z.fallTwistRate)*.5*e,Pv(X.position,!1,Z.t),Zv(X,Z.t,`fly`,0,Bb()),new rt().setFromObject(X).min.y<=g_&&(Z.state=`water`,Z.waterAt=Z.simT,Z.waterPose=My(X.userData.motionState),Z.waterImpactSpeed=Math.hypot(Z.vel.x,Z.vel.y),Z.waterEntry={position:Z.com.clone(),velocity:Z.vel.clone(),angle:Z.attitude,omega:Z.angularMomentum/r,twist:Z.twistAngle,twistRate:Z.fallTwistRate||0},rv.impact({position:new G(Z.com.x,g_,0),velocity:Z.vel.clone()}),Ip.splash(),jv.visible=!1)}else if(Z.state===`retry`)Z.retryT-=e,Z.retryT<=0&&Xb();else if(Z.state===`water`){let e=Z.simT-Z.waterAt,t=pd(Z.waterEntry,e,g_);Z.com.set(t.x,t.y,0),Z.comVelocity.set(t.vx,t.vy,0),Z.attitude=t.angle,Z.twistAngle=t.twist,Z.angularMomentum=r*t.omega,ky(),rv.state?.done&&Xb()}let i=[`fumble`,`water`,`retry`].includes(Z.state)&&Z.rescueAvailable;Z.combo>0&&!i&&(Z.comboT-=e,Z.comboT<=0&&(Z.combo=0)),Z.combo>=2?($.comboHold.style.opacity=`1`,$.comboHold.firstChild.textContent=`COMBO x`+Z.combo,$.comboFill.style.width=Math.max(0,Z.comboT/__*100)+`%`):$.comboHold.style.opacity=`0`;for(let e of vv)e.got||(e.m.rotation.y=Math.sin(Z.simT*1.8+e.m.position.x)*.45,e.m.rotation.z=Math.sin(Z.simT*2+e.m.position.x)*.14,Z.state===`fly`&&X.position.distanceTo(e.m.position)<1.25&&(e.got=!0,e.m.visible=!1,Z.flightItems.push({id:`star:`+vv.indexOf(e),kind:`star`,object:e,points:25}),Z.pendingCollectible+=25,Hv(e.m.position,8,!0,3),Fy(6),Ip.star()));for(let e of Sv)e.got||(e.m.rotation.y=Math.PI/2,e.m.scale.setScalar(e.radius/e.geometryRadius),e.mvY&&(e.m.position.y=e.baseY+Math.sin(Z.t*1.3+e.baseX)*1.2))}var ex=new Float32Array(75),tx=new Bn;tx.setAttribute(`position`,new An(ex,3));var nx=new ws(tx,new ys({color:14926752,size:.055,transparent:!0,opacity:.32,depthWrite:!1}));nx.frustumCulled=!1,nx.visible=!1,Q_.add(nx);var rx=new J(new Yc(.42,.018,6,32),new Sn({color:12181203,transparent:!0,opacity:.72,depthWrite:!1}));rx.visible=!1,Q_.add(rx);var ix=0,ax=null;function ox(){let e=Z.mode===`playing`,t=e&&Z.state===`fly`,n=e&&Z.state===`swing`,r=e&&[`fumble`,`water`].includes(Z.state),i=gh(ry),a=Z.state===`fly`?ry.autoOpen:w_.autoOpen;Uy.classList.toggle(`on`,n||t&&(i.phase!==`open`||Z.launchQueuedFigure)||r),Uy.classList.toggle(`charging`,n&&Z.primaryCharging),Uy.classList.toggle(`air`,t),Uy.classList.toggle(`opening`,t&&i.phase===`opening`),Uy.classList.toggle(`open-safe`,t&&i.canOpenSafely),Uy.classList.toggle(`open-risk`,t&&!i.canOpenSafely),Uy.classList.toggle(`retry`,r);for(let e of[`catch-mode`,`catch-ready`,`catch-armed`,`catch-late`,`queued`,`ready`])Uy.classList.remove(e);!n&&!t&&document.getElementById(`receiverCue`)?.classList.remove(`on`);let o=r?`RETRY`:t?i.phase===`opening`?`OPENING`:`OPEN`:Z.primaryCharging?`RELEASE`:`JUMP`,s=Uy.querySelector(`.action-label`);s&&(s.textContent=o),Uy.style.setProperty(`--charge`,String(n&&Z.primaryCharging?$m(Z.simT-Z.holdAt):Z.launchEffort)),Uy.style.setProperty(`--opening`,String(i.opening)),Uy.setAttribute(`aria-label`,r?`Retry this jump`:t?`Open and prepare to land`:Z.primaryCharging?`Release to jump`:`Jump — hold for more airtime`),Uy.setAttribute(`aria-disabled`,`false`),Uy.setAttribute(`aria-busy`,String(Z.jumpQueued)),Uy.title=r?`Retry — Space / Enter`:t?`Open — Space / Enter`:`Hold, then release — Space / Enter`;for(let[e,r,o]of Xy)if(e){let s=Gm[r],c=s.axis===`both`?Math.min(Math.abs(s.pitchRate),Math.abs(s.twistRate)):Math.abs(s.axis===`twist`?s.twistRate:s.pitchRate),l=Math.PI*2/c+.18+(a?Km:.4),u=t?Z.flyDur-Z.flyT:ed(av[Z.active].encounter,Z.primaryCharging?$m(Z.simT-Z.holdAt):Z.launchEffort).preferredAir,d=n||t&&sh(ry,r);e.classList.toggle(`on`,n||t),e.classList.toggle(`figure-active`,t&&i.type===r&&i.phase===`active`),e.classList.toggle(`selected`,n&&Z.queuedFigure===r),e.classList.toggle(`danger`,!a&&u<l),e.disabled=!d,e.setAttribute(`aria-label`,o+(d?!a&&u<l?` — risky, little airtime`:``:` — preparing to land`))}nx.visible=!1,rx.visible=!1,$.timingCue.style.display=`none`,$.timingCue.textContent=``,t&&Z.flyDur-Z.flyT<.6&&_h(ry)&&(rx.position.copy(pv(av[Z.flyNext])),rx.rotation.y=Math.PI/2,rx.visible=!0)}var sx=new G,cx=50,lx=new gr(cx,$_.aspect,.1,1e3),ux=new rt;function dx(){X.updateMatrixWorld(!0),ux.setFromObject(X);let e=2.26*Oy(),t=Z.com.clone().add(new G(0,.2,0)),n=ux.clone().union(new rt(t.clone().add(new G(-.55,-e*.53,-.55)),t.clone().add(new G(.55,e*.53,.55))));n.expandByScalar(.07);let r=av[Math.min(47,Z.active+1)],i=pv(r),a=0;if(Z.state===`fly`){let e=H.clamp((1.15-(Z.flyDur-Z.flyT))/.7,0,1);a=e*e*(3-2*e)}let o=new rt(i.clone().add(new G(-.14,-.16,-.55)),i.clone().add(new G(.14,.16,.55))),s=[n.min.x,n.max.x].flatMap(e=>[n.min.y,n.max.y].flatMap(t=>[n.min.z,n.max.z].map(n=>new G(e,t,n)))),c=n.getCenter(new G),l=n.clone().union(o).getCenter(new G),u=c.clone().lerp(l,a*.65);for(let e of[o.min.x,o.max.x])for(let t of[o.min.y,o.max.y])for(let n of[o.min.z,o.max.z])s.push(c.clone().lerp(new G(e,t,n),a));let d=$_.aspect<.8,f=H.degToRad(d?52:32),p=d?.37:.58,m=Math.max(d?5:3.4,e/(2*Math.tan(H.degToRad(cx/2))*p));lx.aspect=$_.aspect,lx.updateProjectionMatrix();let h=m,g=55;for(let e=0;e<11;e++){let e=(h+g)/2;lx.position.copy(u).add(new G(Math.sin(f)*e,.16,Math.cos(f)*e)),lx.lookAt(u),lx.updateMatrixWorld(),s.every(e=>{let t=e.clone().project(lx);return Math.abs(t.x)<.91&&t.y<.83&&t.y>-.73})?g=e:h=e}return{focus:u,position:u.clone().add(new G(Math.sin(f)*g,.16,Math.cos(f)*g))}}function fx(){let e=document.getElementById(`receiverCue`);if(!e)return;if(Z.mode!==`playing`||![`swing`,`fly`].includes(Z.state)){e.classList.remove(`on`);return}let t=pv(av[Math.min(47,Z.active+1)]).project($_),n=Math.abs(t.x)>.87||t.y>.8||t.y<-.68;if(e.classList.toggle(`on`,n),!n)return;let r=Math.max(26,Math.min(innerWidth-26,(t.x+1)*innerWidth*.5)),i=Math.max(90,Math.min(innerHeight-150,(1-t.y)*innerHeight*.5));e.style.left=r+`px`,e.style.top=i+`px`,e.style.transform=`translate(-50%,-50%) rotate(`+Math.atan2(-t.y,t.x)+`rad)`}function px(){let e=dx();$_.position.copy(e.position),sx.copy(e.focus),$_.lookAt(sx),$_.fov=cx,$_.updateProjectionMatrix()}function mx(){let e=X.position.clone(),t=av[Z.active],n=zu*Oy(),r=-.45,i=Gu({...t,theta:r},Z.simT,u_);X.position.set(i.x+n*Math.sin(r),i.y-n*Math.cos(r)-Ug,0);try{return dx()}finally{X.position.copy(e),X.updateMatrixWorld(!0)}}function hx(e){if(Z.state===`retry`)return;if((Z.state===`fumble`||Z.state===`water`)&&rv.state?.active){let t=rv.state,n=t.cameraPosition.clone(),r=t.cameraTarget.clone();if(Z.state===`water`&&t.recoveryProgress>0){let e=mx();n.lerp(e.position,t.recoveryProgress),r.lerp(e.focus,t.recoveryProgress)}$_.position.lerp(n,1-Math.exp(-5*e)),sx.lerp(r,1-Math.exp(-5*e)),$_.lookAt(sx),$_.fov=t.recoveryProgress>0?52+-2*t.recoveryProgress:H.lerp(Z.fallFov||cx,52,t.cameraWeight),$_.updateProjectionMatrix();return}let t=dx();$_.position.lerp(t.position.clone().add(tv.cameraOffset),1-Math.exp(-6*e)),sx.lerp(t.focus.clone().add(tv.lookAhead),1-Math.exp(-6*e)),$_.lookAt(sx),M_()||$_.rotateZ(tv.bank);let n=cx+tv.fovKick+Z.fovKick*(M_()?0:1.5);Math.abs($_.fov-n)>.05&&($_.fov=n,$_.updateProjectionMatrix()),Z.fovKick=Math.max(0,Z.fovKick-e*2.2),fx()}function gx(e=!1){let t=$_.aspect>1.2,n=M_()?0:Math.sin(Z.t*.11)*.26,r=t?new G(-13+n,.4,10.5):new G(-11+n,1,17.5),i=t?new G(-9,-.5,-8):new G(ly,-1,-7);e?$_.position.copy(r):$_.position.lerp(r,.06),$_.lookAt(i);let a=t?52:50;$_.fov!==a&&($_.fov=a,$_.updateProjectionMatrix())}function _x(){for(let e in py)Zv(py[e],Z.t,`idle`,0,{phase:`idle`,holding:!1})}var vx=null,yx=null,bx=!1;function xx(){bx=!0}function Sx(){yx?($.photoImg.src=yx,$.photoWrap.classList.add(`show`),$.shareBtn.classList.remove(`hidden`)):($.photoWrap.classList.remove(`show`),$.shareBtn.classList.add(`hidden`))}function Cx(){let e=Z.runToken,t=Z_.renderer.domElement;t.toBlob&&t.toBlob(t=>{t&&e===Z.runToken&&(yx&&URL.revokeObjectURL(yx),vx=t,yx=URL.createObjectURL(t),Z.mode===`over`&&Sx())},`image/png`)}async function wx(){if(!vx)return;try{let e=new File([vx],`trapeze-stars-photo-finish.png`,{type:`image/png`});if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],title:`Trapeze Stars 3D`,text:`My best catch — score `+Z.score.toLocaleString(`en`)+`!`});return}}catch{}let e=document.createElement(`a`);e.href=yx,e.download=`trapeze-stars-photo-finish.png`,document.body.appendChild(e),e.click(),e.remove()}$.shareBtn.addEventListener(`click`,()=>{Ip.click(),wx()});var Tx=!0;function Ex(){if(!X)return null;X.updateMatrixWorld(!0);let e=new G(0,1,0).transformDirection(X.userData.skeleton.body.matrixWorld);return Math.atan2(-e.x,e.y)}window.__game={boot:()=>({...ty.snapshot(),selectedCharacter:Z.char}),whenReady:()=>ty.whenReady(),renderPipeline:()=>Z_.postprocessing(),playerAssets:()=>{let e=[];return X?.traverse(t=>{for(let n of Array.isArray(t.material)?t.material:[t.material])if(n?.userData?.surfaceKind){let r=e=>e?.image?.currentSrc||e?.image?.src||null;e.push({mesh:t.name,kind:n.userData.surfaceKind,surfaceKind:n.userData.surfaceKind,character:n.userData.character||X.userData.char,garment:n.userData.garment||null,map:r(n.map),normalMap:r(n.normalMap),roughnessMap:r(n.roughnessMap),width:n.map?.image?.width||0,normalWidth:n.normalMap?.image?.width||0})}}),{character:X?.userData.char||null,sources:e}},supportOcclusion:()=>fv.inspect(),inspectFrame:()=>({hero:X,scene:Q_,camera:$_,receiver:av[Math.min(47,Z.active+1)].bar}),perf:()=>({scene:Z_.calls?Z_.calls():Z_.renderer.info.render.calls,total:Z_.callsTotal?Z_.callsTotal():Z_.renderer.info.render.calls}),resourceStats:()=>{let e=0,t=0,n=0;return Q_.traverse(r=>{if(e++,r.isMesh){t++;let e=!0;for(let t=r;t;t=t.parent)if(!t.visible){e=!1;break}e&&n++}}),{sceneObjects:e,meshes:t,visibleMeshes:n,geometries:Z_.renderer.info.memory.geometries,textures:Z_.renderer.info.memory.textures,pooledPlayableActors:ey.size,monkey:nv.debug(),waterFall:rv.debug(),coast:ev.lifeState?.()}},marquee:()=>({present:!!ev.marquee,bulbs:ev.bulbCount||0}),coastLife:()=>ev.lifeState?.(),encounter:()=>({current:av[Z.active]?.encounter,launch:Z.launchEncounter,launchId:Z.releaseCount,launchAt:Z.releaseAt,power:Z.launchPower,apexObserved:Z.launchApex,apexPredicted:Z.flyFrom.y+Z.flightVelocity.y**2/(2*d_),targetCOM:Z.launchTargetCOM,impulse:Z.launchImpulse,wind:Z.flightWindAccel,releaseCOM:Z.flyFrom.toArray(),velocity:Z.flightVelocity.toArray(),gravity:d_,duration:Z.flyDur,physicalContactTime:Z.monkeyContactTime,monkeyAtLaunch:Z.launchMonkeyContact,monkey:nv.debug(),ringPasses:Z.ringPasses,ringAttempts:Z.ringAttempts,lastRing:Z.lastRing}),waterFall:()=>({...rv.debug(),last:Z.lastWaterFall,waterAge:Z.state===`water`?Z.simT-Z.waterAt:0,entry:Z.waterEntry?{position:Z.waterEntry.position.toArray(),velocity:Z.waterEntry.velocity.toArray(),angle:Z.waterEntry.angle,omega:Z.waterEntry.omega}:null,heroVisible:!!X?.visible,com:Z.com.toArray(),velocity:Z.comVelocity.toArray()}),feel:()=>tv.debug(),catchControl:()=>({required:!1,automatic:!0,ready:Z.state===`fly`&&_h(ry),armed:!1,reason:`open-posture`,catches:iy.snapshot().progress.current}),routine:ab,showProgramme:()=>({snapshot:iy.snapshot(),result:iy.result(),progress:iy.progress()}),selectShow:nb,nextShow:rb,retry:Yb,open:mb,figure:hb,flip:_b,dive:Kb,forceMissForTest:()=>{Z.mode===`playing`&&qb()},inertia:e=>id(e,Oy()),motion:()=>!X||Z.mode===`menu`?null:{...Bb(),measuredCOM:Qv(X).toArray(),ballistic:{origin:Z.flyFrom.toArray(),velocity:Z.flightVelocity.toArray(),gravity:d_,wind:Z.flightWindAccel||0,age:Z.flyT},capture:{comBefore:Z.catchCOMBefore,comAfter:Z.catchCOMAfter,renderedBefore:Z.catchVisualCOMBefore,renderedAfter:Z.catchVisualCOMAfter},releaseReaction:Z.releaseReaction,releaseSpinImpulse:Z.launchSpinImpulse,inertia:$v(X),catchDisplacement:Z.catchDisplacement,visualCatchCOMJump:Z.visualCatchCOMJump||0,catchHandGapAfter:Z.catchHandGapAfter||0,catchEnergyBefore:Z.catchEnergyBefore,catchEnergyAfter:Z.catchEnergyAfter,rotationSinceRelease:Z.attitude-Z.releaseAttitude,rootRotation:X.rotation.z,rootYaw:X.rotation.y,rig:{...X.userData.motionRig||{},bodyWorldAngle:Ex()},pose:X.userData.motionState||X.userData.lastMotion||null,feel:tv.debug()},flight:()=>{let e=Hb();return{planned:!!e,quality:e?.quality||null,duration:Z.flyDur,progress:Z.flyT/Z.flyDur,catchGap:Z.lastCatchGap,comJump:Z.catchDisplacement,angleJump:Z.lastCatchAngleDelta,target:Z.flyNext}},start:e=>(e&&tb(e),lb()),down:vb,up:yb,action:()=>{vb(),yb()},state:()=>({mode:Z.mode,state:Z.state,active:Z.active,score:Z.score,lives:Z.lives,runToken:Z.runToken,t:+Z.t.toFixed(2),grabReady:!1,grabArmed:!1,primaryAction:[`fumble`,`water`].includes(Z.state)?`retry`:Z.state===`fly`?`open`:Z.primaryCharging?`release`:`jump`,showId:Z.selectedShow,charge:Z.primaryCharging?$m(Z.simT-Z.holdAt):Z.launchEffort,pendingScore:ib().score,combo:Z.combo,grade:Z.grade,holding:Z.holding,jumpQueued:Z.jumpQueued,jumpWait:Z.jumpQueued?Z.simT-Z.jumpQueuedAtSim:0,releaseCount:Z.releaseCount,jumpId:Z.releaseCount,lastJumpWait:Z.lastJumpWait,flipAvailable:!!gb(),flipRequested:Z.flipRequested,flipCompleted:Z.flipCompleted,flyMode:Z.flyMode,figureArmed:Z.figureArmed,preparedRelease:Z.preparedRelease,tuck:Z.tuckFraction,flips:Z.lastFlips,flipBonus:Z.lastFlipBonus,theta:av[Z.active]?av[Z.active].theta:0,omega:av[Z.active]?av[Z.active].omega:0,amp:Z.pumpAmp,timeScale:Z.timeScale,hero:X?.position.toArray()||null,heroPresent:!!X,selectedCharacter:Z.char,preparedCharacter:X?.userData.char||null,world:Z.world,worldName:p_[Z.world],netSaves:Z.netSaves,wind:+Z.wind.toFixed(2),windOff:+Z.windOff.toFixed(2),diveQueued:Z.diveQueued,encounter:av[Z.active]?.encounter?.type,launchPower:Z.launchPower,ringPasses:Z.ringPasses,waterPhase:rv.state?.phase,lap:Z.lap,diffN:Z.diffN,starsGot:Z.starsGot,flipsTot:Z.flipsTot,maxCombo:Z.maxCombo}),records:()=>({high:w_.high,bestCombo:w_.combo,medals:[...w_.medals],mute:w_.mute,reduceFx:w_.reduceFx,autoOpen:w_.autoOpen}),a11y:()=>({osReducedMotion:j_,reduceFx:w_.reduceFx,effective:M_()}),setReduceFx:e=>{w_.reduceFx=!!e,T_(),by()},setAutoOpen:eb,photo:()=>({hasPhoto:!!vx,size:vx?vx.size:0,type:vx?vx.type:null,url:!!yx}),sharePhoto:()=>wx(),setRender:e=>{Tx=!!e},over:()=>{Z.mode===`playing`&&db()},wipe:()=>{try{[`ts3d_high`,`ts3d_combo`,`ts3d_medals`,`ts3d_mute`,`ts3d_board`,`ts3d_daily`,D_].forEach(e=>localStorage.removeItem(e))}catch{}w_=C_(),F_=P_(),B_=-1,vy(),Ty()},board:()=>F_.map(e=>({...e})),entry:()=>({open:!$.entry.classList.contains(`hidden`),value:$.entryInput.value}),setEntry:e=>{$.entryInput.value=String(e??``).slice(0,z_)},entryConfirm:()=>wy(),gp:()=>({active:Eb}),net:()=>({configured:$g(),tab:H_,loading:W_,rows:U_?U_.map(e=>({...e})):null,lastSubmit:K_?{...K_}:null}),netTest:(e,t)=>{e_(e,t),H_=`world`,U_=null,W_=!1,G_=null,Cy(!0)},intro:()=>({active:my.active,done:my.done,t:+my.t.toFixed(2)}),skipIntro:()=>{my.active?gy():my.done=!0},playIntro:()=>hy(),attract:()=>({active:Z.attract,idle:+(Z.t-Pb).toFixed(1)}),startAttract:()=>Fb(),toMenu:()=>Ey(),pause:()=>Zy(),resume:()=>Qy(),idleForTest:e=>{Pb=Z.t-Math.max(0,Number(e)||0)},rig:()=>{if(!X)return null;Q_.updateMatrixWorld(!0);let e=av[Z.active],t=e.bar.getWorldPosition(new G),n=X.userData.hands.map(e=>e.getWorldPosition(new G)),r=Math.max(...n.map(e=>Math.hypot(e.x-t.x,e.y-t.y))),i=Math.max(...n.map(e=>Math.abs(e.z-t.z))),a=0;return e.ropes.forEach((n,r)=>{let i=r===0?-1:1,o=n.localToWorld(new G(0,u_/2,0)),s=n.localToWorld(new G(0,-3.3/2,0)),c=e.anchors[r].getWorldPosition(new G),l=t.clone().add(new G(0,0,i*lv));a=Math.max(a,o.distanceTo(c),s.distanceTo(l))}),{ropes:e.ropes.length,anchors:e.anchors.length,barHorizontal:Math.abs(e.bar.rotation.x-Math.PI/2)<.001,barAxis:`z`,travelAxis:`x`,heroYaw:X.rotation.y,handGap:+r.toFixed(3),comError:+Qv(X).distanceTo(Z.com).toFixed(6),barToCOM:+t.distanceTo(Qv(X)).toFixed(6),gripGap:+r.toFixed(3),handSpan:+i.toFixed(3),wireGap:+a.toFixed(3),ropeAngle:+e.ropes[0].rotation.z.toFixed(3),theta:+e.theta.toFixed(3),environment:`coastal`,supportZ:e.mast.position.z}},daily:()=>({active:Z.daily,seed:Z.daily?Z.dailyRunSeed:E_(),best:(k_(Z.daily?Z.dailyRunSeed:E_())||{s:0}).s,bars:q_.slice(0,3).map(e=>[+e.x.toFixed(3),+e.py.toFixed(3)]),definition:q_.map(e=>({x:e.x,py:e.py,w:e.w,mv:e.mv,mvSpd:e.mvSpd,mvPh:e.mvPh,theta:e.theta}))}),startDaily:()=>lb(!0),audio:()=>_p(),mute:e=>{w_.mute=!!e,gp(w_.mute),T_(),yy()},warp:e=>{if(Z.mode!==`playing`)return;e=Math.max(0,Math.min(47,e)),cy(),Object.assign(ry,nh({autoOpen:w_.autoOpen})),Z.grabCueFlightId=-1,nv.reset(),rv.reset(),X.visible=!0,Z.waterEntry=null,Z.active=e,Z.state=`swing`,Z.armed=!1,Z.holding=!1,Z.netBounce=!1,Z.windOff=0,Z.world=av[e].w,Z.catchAt=Z.releaseAt=-1e6,Z.trickAngle=0,Z.trickVelocity=0,jv.visible=!1;let t=av[e];t.theta=-.6,t.omega=1.2,gv(t),jy(t,-.6),px(),$.worldTag.textContent=p_[Z.world].toUpperCase(),jp(Z.world),ox()},pick:e=>tb(e),menu:()=>({visible:!$.menu.classList.contains(`hidden`),portraitSelection:!0,pooledActors:ey.size,setting:`coastal`,platform:ev.menuPlatform||{x:ly,y:uy,z:0},heroes:0,curtainOpen:1,char:Z.char})},Ey();var Dx=performance.now(),Ox=0;function kx(e){let t=(e-Dx)/1e3;if(Dx=e,t=Math.max(0,Math.min(t,.05)),Nb(),Z.mode===`paused`){Mp(`paused`),Sp({phase:`paused`,speed:0,intensity:0,dt:t}),requestAnimationFrame(kx);return}if(Z.t+=t,Z.mode===`playing`&&!Z.attract&&!Z.holding&&Z.t-Pb>ay){Zy(`idle`),Mp(`paused`),Sp({phase:`paused`,speed:0,intensity:0,dt:t}),requestAnimationFrame(kx);return}Z.timeScale+=(1-Z.timeScale)*Math.min(1,t*9);let n=t*Z.timeScale;if(ev.update(Z.t,{hero:X?.position||dy,phase:Z.state,mode:Z.mode,active:Z.active,district:Z.world,bars:av,encounter:av[Z.active]?.encounter,releaseCount:Z.releaseCount,releaseId:Z.releaseCount,catchAt:Z.catchAt,velocity:Z.comVelocity,wind:Z.wind}),ev.applyMood(Z_,Z.mode===`menu`?ly:X?.position.x??ly),Z.mode===`menu`)for(let e of av)e.mv&&(e.x=e.bx+Math.sin(Z.t*e.mvSpd+e.mvPh)*e.mv);wv.visible=!1;for(let e of Tv)e.flashT>0?(e.flashT-=t,e.m.material.opacity=.12+Math.max(0,e.flashT)*.15,e.m.position.y=h_-Math.sin(Math.max(0,e.flashT)*Math.PI)*.6):(e.m.material.opacity=e.used?.025:.08,e.m.position.y=h_);if(Z.mode===`playing`){for(Z.attract&&Lb(),Ox+=n;Ox>=.008333333333333333&&Z.mode===`playing`;)$b(Lu),Ox-=Lu;if(Z.mode===`playing`){let e=Bb(),r=Z.state===`fly`||Z.state===`fumble`||Z.state===`water`||Z.state===`retry`?`fly`:`swing`;Z.salute>0&&(Z.salute-=t),Zv(X,Z.t,r,Z.trickAngle,e);let i=X.userData.portraitTarget?.getWorldPosition(new G)||X.position.clone().add(new G(0,1.6,0)),a=rv.update(n,{position:X.position,headPosition:i,velocity:Z.comVelocity,reducedMotion:M_()});a.active||Z.state===`water`?(X.visible=!a.hideHero,a.phase!==Z.waterStage&&((a.phase===`bite`||a.phase===`shark`||a.phase===`jump`)&&Ip.shark(),Z.waterStage=a.phase)):X.visible=Z.state!==`retry`,Z.state===`retry`&&(X.visible=!1),tv.update(t,{...e,position:X.position,target:av[Z.active+1]?pv(av[Z.active+1]):null,groundY:h_,reducedMotion:M_()}),Sp({...e,altitude:X.position.y-h_,intensity:H.clamp(e.speed/13,0,1),dt:t}),hx(t),ox(t),sb()}}else{if(Ox=0,nx.visible=!1,rx.visible=!1,Z.mode===`menu`){for(let e=0;e<48;e++)Qb(av[e],t,!1);_x(t),gx()}my.active,tv.update(t,{phase:`idle`,position:X?.position||dy,velocity:{x:0,y:0},reducedMotion:M_()}),Sp({phase:`idle`,speed:0,intensity:0,dt:t})}Vb(n);let r=Z.mode===`menu`?ly:X?.position.x??ly,i=ev.perchBar?.()??-1;for(let e=0;e<av.length;e++){let n=av[e],r=(Z.mode===`playing`||Z.mode===`over`)&&e>=Z.active-1&&e<=Z.active+3;n.g.visible=r,n.support.visible=r||Z.mode===`playing`&&e===i,n.anchors.forEach(e=>{e.visible=r}),r&&gv(n,t)}for(let e of vv)e.m.visible=Z.mode===`playing`&&!e.got&&Math.abs(e.m.position.x-r)<31;for(let e of Sv)e.m.visible=Z.mode===`playing`&&e.enabled&&!e.got&&Math.abs(e.m.position.x-r)<31;Uv(t),Yv(t),Mp(Z.mode);for(let e=0;e<48;e++){let t=Z.mode===`playing`&&(Z.state===`swing`||Z.state===`fly`)&&e===Z.active+1;av[e].bar.material=t?cv:sv}Ry>0&&(Ry-=t,Ry<=0&&($.combo.style.opacity=`0`)),zy>0&&(zy-=t,zy<=0&&($.grade.style.opacity=`0`)),Vy>0&&(Vy=Math.max(0,Vy-t*1.4),$.flash.style.opacity=String(Vy)),fv.update(X,t,{enabled:Z.mode===`playing`}),(Tx||bx)&&Z_.render(),bx&&(bx=!1,Cx()),requestAnimationFrame(kx)}if(requestAnimationFrame(kx),`serviceWorker`in navigator&&location.protocol.startsWith(`http`)){let e=()=>navigator.serviceWorker.register(`./sw.js?v=0c51e9e111f0`).catch(()=>{});document.readyState===`complete`?e():window.addEventListener(`load`,e,{once:!0})}export{$c as A,qo as B,u as C,At as D,W as E,ou as F,jn as G,Jc as H,i as I,U as K,M as L,et as M,v as N,J as O,kt as P,Mr as R,To as S,H as T,Ol as U,xt as V,Xc as W,a as _,Hg as a,Yo as b,Jg as c,rt as d,or as f,ic as g,Fs as h,Kg as i,tn as j,Sn as k,Yg as l,Bn as m,qg as n,Wg as o,An as p,G as q,Ug as r,Gg as s,l_ as t,hd as u,K as v,f as w,q as x,ac as y,Qo as z};