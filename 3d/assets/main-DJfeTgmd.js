import{a as e,c as t,d as n,f as r,h as i,i as a,l as o,m as s,n as c,o as l,p as u,r as d,s as f,t as p,u as m}from"./index-D9-CuiMK.js";var h=Object.defineProperty,g=(e,t)=>{let n={};for(var r in e)h(n,r,{get:e[r],enumerable:!0});return t||h(n,Symbol.toStringTag,{value:`Module`}),n},_=`attached`,v=1e3,y=1001,b=1002,x=1003,S=1004,C=1005,w=1006,T=1007,E=1008,D=1009,O=1014,k=1015,A=1016,j=1020,M=1023,N=1026,P=1027,F=2300,ee=2301,te=2302,ne=2400,re=2401,ie=2402,I=2500,L=3e3,ae=3001,oe=3200,R=3201,z=`srgb`,se=`srgb-linear`,ce=`display-p3`,le=`display-p3-linear`,ue=`linear`,de=`srgb`,B=`rec709`,fe=7680,pe=35044,me=35048,he=1035,ge=2e3,V=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},H=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_e=1234567,ve=Math.PI/180,ye=180/Math.PI;function be(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(H[e&255]+H[e>>8&255]+H[e>>16&255]+H[e>>24&255]+`-`+H[t&255]+H[t>>8&255]+`-`+H[t>>16&15|64]+H[t>>24&255]+`-`+H[n&63|128]+H[n>>8&255]+`-`+H[n>>16&255]+H[n>>24&255]+H[r&255]+H[r>>8&255]+H[r>>16&255]+H[r>>24&255]).toLowerCase()}function xe(e,t,n){return Math.max(t,Math.min(n,e))}function Se(e,t){return(e%t+t)%t}function Ce(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function U(e,t,n){return e===t?0:(n-e)/(t-e)}function we(e,t,n){return(1-n)*e+n*t}function Te(e,t,n,r){return we(e,t,1-Math.exp(-n*r))}function Ee(e,t=1){return t-Math.abs(Se(e,t*2)-t)}function De(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Oe(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ke(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ae(e,t){return e+Math.random()*(t-e)}function je(e){return e*(.5-Math.random())}function Me(e){e!==void 0&&(_e=e);let t=_e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ne(e){return e*ve}function Pe(e){return e*ye}function Fe(e){return!(e&e-1)&&e!==0}function Ie(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Le(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Re(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ze(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Be(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Ve={DEG2RAD:ve,RAD2DEG:ye,generateUUID:be,clamp:xe,euclideanModulo:Se,mapLinear:Ce,inverseLerp:U,lerp:we,damp:Te,pingpong:Ee,smoothstep:De,smootherstep:Oe,randInt:ke,randFloat:Ae,randFloatSpread:je,seededRandom:Me,degToRad:Ne,radToDeg:Pe,isPowerOfTwo:Fe,ceilPowerOfTwo:Ie,floorPowerOfTwo:Le,setQuaternionFromProperEuler:Re,normalize:Be,denormalize:ze},W=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ue.makeScale(e,t)),this}rotate(e){return this.premultiply(Ue.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ue.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ue=new He;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(e){e in qe||(qe[e]=!0,console.warn(e))}var Ye=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xe=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ze={[se]:{transfer:ue,primaries:B,toReference:e=>e,fromReference:e=>e},[z]:{transfer:de,primaries:B,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[le]:{transfer:ue,primaries:`p3`,toReference:e=>e.applyMatrix3(Xe),fromReference:e=>e.applyMatrix3(Ye)},[ce]:{transfer:de,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Xe),fromReference:e=>e.applyMatrix3(Ye).convertLinearToSRGB()}},Qe=new Set([se,le]),$e={enabled:!0,_workingColorSpace:se,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Qe.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=Ze[t].toReference,i=Ze[n].fromReference;return i(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Ze[e].primaries},getTransfer:function(e){return e===``?ue:Ze[e].transfer}};function et(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nt,rt=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nt===void 0&&(nt=Ge(`canvas`)),nt.width=e.width,nt.height=e.height;let n=nt.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=nt}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=et(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(et(t[e]/255)*255):t[e]=et(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},it=0,at=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:it++}),this.uuid=be(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ot(r[t].image)):e.push(ot(r[t]))}else e=ot(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var st=0,ct=class e extends V{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=y,i=y,a=w,o=E,s=M,c=D,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=be(),this.name=``,this.source=new at(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u==`string`?this.colorSpace=u:(Je(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=u===3001?z:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case v:e.x-=Math.floor(e.x);break;case y:e.x=e.x<0?0:1;break;case b:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case v:e.y-=Math.floor(e.y);break;case y:e.y=e.y<0?0:1;break;case b:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Je(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?ae:L}set encoding(e){Je(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?z:``}};ct.DEFAULT_IMAGE=null,ct.DEFAULT_MAPPING=300,ct.DEFAULT_ANISOTROPY=1;var lt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ut=class extends V{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Je(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?z:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:w,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ct(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new at(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},dt=class extends ut{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},G=class extends ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=x,this.minFilter=x,this.wrapR=y,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ft=class extends ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=x,this.minFilter=x,this.wrapR=y,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ht.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ht.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mt.copy(this).projectOnVector(e),this.sub(mt)}reflect(e){return this.sub(mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mt=new K,ht=new pt,gt=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vt):vt.fromBufferAttribute(r,t),vt.applyMatrix4(e.matrixWorld),this.expandByPoint(vt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yt.copy(e.boundingBox)),yt.applyMatrix4(e.matrixWorld),this.union(yt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vt),vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tt),Et.subVectors(this.max,Tt),bt.subVectors(e.a,Tt),q.subVectors(e.b,Tt),xt.subVectors(e.c,Tt),St.subVectors(q,bt),Ct.subVectors(xt,q),wt.subVectors(bt,xt);let t=[0,-St.z,St.y,0,-Ct.z,Ct.y,0,-wt.z,wt.y,St.z,0,-St.x,Ct.z,0,-Ct.x,wt.z,0,-wt.x,-St.y,St.x,0,-Ct.y,Ct.x,0,-wt.y,wt.x,0];return!kt(t,bt,q,xt,Et)||(t=[1,0,0,0,1,0,0,0,1],!kt(t,bt,q,xt,Et))?!1:(Dt.crossVectors(St,Ct),t=[Dt.x,Dt.y,Dt.z],kt(t,bt,q,xt,Et))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_t[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_t[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_t[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_t[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_t[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_t[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_t[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_t[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_t),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_t=[new K,new K,new K,new K,new K,new K,new K,new K],vt=new K,yt=new gt,bt=new K,q=new K,xt=new K,St=new K,Ct=new K,wt=new K,Tt=new K,Et=new K,Dt=new K,Ot=new K;function kt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ot.fromArray(e,a);let o=i.x*Math.abs(Ot.x)+i.y*Math.abs(Ot.y)+i.z*Math.abs(Ot.z),s=t.dot(Ot),c=n.dot(Ot),l=r.dot(Ot);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var At=new gt,jt=new K,Mt=new K,Nt=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?At.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jt.subVectors(e,this.center);let t=jt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(jt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jt.copy(e.center).add(Mt)),this.expandByPoint(jt.copy(e.center).sub(Mt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pt=new K,Ft=new K,It=new K,Lt=new K,Rt=new K,zt=new K,Bt=new K,Vt=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pt.copy(this.origin).addScaledVector(this.direction,t),Pt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ft.copy(e).add(t).multiplyScalar(.5),It.copy(t).sub(e).normalize(),Lt.copy(this.origin).sub(Ft);let i=e.distanceTo(t)*.5,a=-this.direction.dot(It),o=Lt.dot(this.direction),s=-Lt.dot(It),c=Lt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ft).addScaledVector(It,d),f}intersectSphere(e,t){Pt.subVectors(e.center,this.origin);let n=Pt.dot(this.direction),r=Pt.dot(Pt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pt)!==null}intersectTriangle(e,t,n,r,i){Rt.subVectors(t,e),zt.subVectors(n,e),Bt.crossVectors(Rt,zt);let a=this.direction.dot(Bt),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Lt.subVectors(this.origin,e);let s=o*this.direction.dot(zt.crossVectors(Lt,zt));if(s<0)return null;let c=o*this.direction.dot(Rt.cross(Lt));if(c<0||s+c>a)return null;let l=-o*Lt.dot(Bt);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},J=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ht.setFromMatrixColumn(e,0).length(),i=1/Ht.setFromMatrixColumn(e,1).length(),a=1/Ht.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wt,e,Gt)}lookAt(e,t,n){let r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Kt.crossVectors(n,Jt),Kt.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Kt.crossVectors(n,Jt)),Kt.normalize(),qt.crossVectors(Jt,Kt),r[0]=Kt.x,r[4]=qt.x,r[8]=Jt.x,r[1]=Kt.y,r[5]=qt.y,r[9]=Jt.y,r[2]=Kt.z,r[6]=qt.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Ht.set(r[0],r[1],r[2]).length(),a=Ht.set(r[4],r[5],r[6]).length(),o=Ht.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Ut.copy(this);let s=1/i,c=1/a,l=1/o;return Ut.elements[0]*=s,Ut.elements[1]*=s,Ut.elements[2]*=s,Ut.elements[4]*=c,Ut.elements[5]*=c,Ut.elements[6]*=c,Ut.elements[8]*=l,Ut.elements[9]*=l,Ut.elements[10]*=l,t.setFromRotationMatrix(Ut),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=ge){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ge){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ht=new K,Ut=new J,Wt=new K(0,0,0),Gt=new K(1,1,1),Kt=new K,qt=new K,Jt=new K,Yt=new J,Y=new pt,Xt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Y.setFromEuler(this),this.setFromQuaternion(Y,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER=`XYZ`;var Zt=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},Qt=0,$t=new K,en=new pt,tn=new J,nn=new K,rn=new K,an=new K,on=new pt,sn=new K(1,0,0),cn=new K(0,1,0),ln=new K(0,0,1),un={type:`added`},dn={type:`removed`},fn=class e extends V{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qt++}),this.uuid=be(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Xt,r=new pt,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new He}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return en.setFromAxisAngle(e,t),this.quaternion.multiply(en),this}rotateOnWorldAxis(e,t){return en.setFromAxisAngle(e,t),this.quaternion.premultiply(en),this}rotateX(e){return this.rotateOnAxis(sn,e)}rotateY(e){return this.rotateOnAxis(cn,e)}rotateZ(e){return this.rotateOnAxis(ln,e)}translateOnAxis(e,t){return $t.copy(e).applyQuaternion(this.quaternion),this.position.add($t.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sn,e)}translateY(e){return this.translateOnAxis(cn,e)}translateZ(e){return this.translateOnAxis(ln,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nn.copy(e):nn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(rn,nn,this.up):tn.lookAt(nn,rn,this.up),this.quaternion.setFromRotationMatrix(tn),r&&(tn.extractRotation(r.matrixWorld),en.setFromRotationMatrix(tn),this.quaternion.premultiply(en.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(un)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dn)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rn,e,an),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rn,on,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};fn.DEFAULT_UP=new K(0,1,0),fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new K,mn=new K,hn=new K,gn=new K,_n=new K,vn=new K,yn=new K,bn=new K,xn=new K,Sn=new K,Cn=!1,wn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pn.subVectors(e,t),r.cross(pn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pn.subVectors(r,t),mn.subVectors(n,t),hn.subVectors(e,t);let a=pn.dot(pn),o=pn.dot(mn),s=pn.dot(hn),c=mn.dot(mn),l=mn.dot(hn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gn)!==null&&gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getUV(e,t,n,r,i,a,o,s){return Cn===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),Cn=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gn.x),s.addScaledVector(a,gn.y),s.addScaledVector(o,gn.z),s)}static isFrontFacing(e,t,n,r){return pn.subVectors(n,t),mn.subVectors(e,t),pn.cross(mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),pn.cross(mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return Cn===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),Cn=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_n.subVectors(r,n),vn.subVectors(i,n),bn.subVectors(e,n);let s=_n.dot(bn),c=vn.dot(bn);if(s<=0&&c<=0)return t.copy(n);xn.subVectors(e,r);let l=_n.dot(xn),u=vn.dot(xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(_n,a);Sn.subVectors(e,i);let f=_n.dot(Sn),p=vn.dot(Sn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_n,a).addScaledVector(vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Dn={h:0,s:0,l:0};function On(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=z){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=Se(e,1),t=xe(t,0,1),n=xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=On(i,r,e+1/3),this.g=On(i,r,e),this.b=On(i,r,e-1/3)}return $e.toWorkingColorSpace(this,r),this}setStyle(e,t=z){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=z){let n=Tn[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=et(e.r),this.g=et(e.g),this.b=et(e.b),this}copyLinearToSRGB(e){return this.r=tt(e.r),this.g=tt(e.g),this.b=tt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=z){return $e.fromWorkingColorSpace(kn.copy(this),e),Math.round(xe(kn.r*255,0,255))*65536+Math.round(xe(kn.g*255,0,255))*256+Math.round(xe(kn.b*255,0,255))}getHexString(e=z){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(kn.copy(this),t);let n=kn.r,r=kn.g,i=kn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=z){$e.fromWorkingColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,r=kn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Dn);let n=we(En.h,Dn.h,t),r=we(En.s,Dn.s,t),i=we(En.l,Dn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new X;X.NAMES=Tn;var An=0,jn=class extends V{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:An++}),this.uuid=be(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fe,this.stencilZFail=fe,this.stencilZPass=fe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Mn=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nn=Pn();function Pn(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Fn(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=xe(e,-65504,65504),Nn.floatView[0]=e;let t=Nn.uint32View[0],n=t>>23&511;return Nn.baseTable[n]+((t&8388607)>>Nn.shiftTable[n])}function In(e){let t=e>>10;return Nn.uint32View[0]=Nn.mantissaTable[Nn.offsetTable[t]+(e&1023)]+Nn.exponentTable[t],Nn.floatView[0]}var Ln={toHalfFloat:Fn,fromHalfFloat:In},Rn=new K,zn=new W,Bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pe,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=k,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXY(t,zn.x,zn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ze(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Be(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ze(t,this.array)),t}setX(e,t){return this.normalized&&(t=Be(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ze(t,this.array)),t}setY(e,t){return this.normalized&&(t=Be(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ze(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Be(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ze(t,this.array)),t}setW(e,t){return this.normalized&&(t=Be(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Be(t,this.array),n=Be(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Be(t,this.array),n=Be(n,this.array),r=Be(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Be(t,this.array),n=Be(n,this.array),r=Be(r,this.array),i=Be(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Vn=class extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Hn=class extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Un=0,Wn=new J,Gn=new fn,Kn=new K,qn=new gt,Jn=new gt,Yn=new K,Xn=class e extends V{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=be(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?Hn:Vn)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new He().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Gn.lookAt(e),Gn.updateMatrix(),this.applyMatrix4(Gn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new Z(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qn.setFromBufferAttribute(n),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Jn.setFromBufferAttribute(n),this.morphTargetsRelative?(Yn.addVectors(qn.min,Jn.min),qn.expandByPoint(Yn),Yn.addVectors(qn.max,Jn.max),qn.expandByPoint(Yn)):(qn.expandByPoint(Jn.min),qn.expandByPoint(Jn.max))}qn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Yn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Yn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Yn.fromBufferAttribute(a,t),o&&(Kn.fromBufferAttribute(e,t),Yn.add(Kn)),r=Math.max(r,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Bn(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new K,l[e]=new K;let u=new K,d=new K,f=new K,p=new W,m=new W,h=new W,g=new K,_=new K;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new K,x=new K,S=new K,C=new K;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Bn(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zn=new J,Qn=new Vt,$n=new Nt,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new W,sr=new W,cr=new W,lr=new K,ur=new K,dr=new K,fr=new K,pr=new K,Q=class extends fn{constructor(e=new Xn,t=new Mn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ar.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ir.fromBufferAttribute(s,e),a?ar.addScaledVector(ir,r):ar.addScaledVector(ir.sub(t),r))}t.add(ar)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$n.copy(n.boundingSphere),$n.applyMatrix4(i),Qn.copy(e.ray).recast(e.near),!($n.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere($n,er)===null||Qn.origin.distanceToSquared(er)>(e.far-e.near)**2))&&(Zn.copy(i).invert(),Qn.copy(e.ray).applyMatrix4(Zn),(n.boundingBox===null||Qn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=hr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=hr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=hr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=hr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;pr.copy(s),pr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(pr);return l<n.near||l>n.far?null:{distance:l,point:pr.clone(),object:e}}function hr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,tr),e.getVertexPosition(c,nr),e.getVertexPosition(l,rr);let u=mr(e,t,n,r,tr,nr,rr,fr);if(u){i&&(or.fromBufferAttribute(i,s),sr.fromBufferAttribute(i,c),cr.fromBufferAttribute(i,l),u.uv=wn.getInterpolation(fr,tr,nr,rr,or,sr,cr,new W)),a&&(or.fromBufferAttribute(a,s),sr.fromBufferAttribute(a,c),cr.fromBufferAttribute(a,l),u.uv1=wn.getInterpolation(fr,tr,nr,rr,or,sr,cr,new W),u.uv2=u.uv1),o&&(lr.fromBufferAttribute(o,s),ur.fromBufferAttribute(o,c),dr.fromBufferAttribute(o,l),u.normal=wn.getInterpolation(fr,tr,nr,rr,lr,ur,dr,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new K,materialIndex:0};wn.getNormal(tr,nr,rr,e.normal),u.face=e}return u}var gr=class e extends Xn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _r(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function vr(e){let t={};for(let n=0;n<e.length;n++){let r=_r(e[n]);for(let e in r)t[e]=r[e]}return t}function yr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function br(e){return e.getRenderTarget()===null?e.outputColorSpace:$e.workingColorSpace}var xr={clone:_r,merge:vr},Sr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wr=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sr,this.fragmentShader=Cr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=yr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tr=class extends fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=ge}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Er=class extends Tr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ye*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ve*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ye*2*Math.atan(Math.tan(ve*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ve*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Or=1,kr=class extends fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Er(Dr,Or,e,t);r.layers=this.layers,this.add(r);let i=new Er(Dr,Or,e,t);i.layers=this.layers,this.add(i);let a=new Er(Dr,Or,e,t);a.layers=this.layers,this.add(a);let o=new Er(Dr,Or,e,t);o.layers=this.layers,this.add(o);let s=new Er(Dr,Or,e,t);s.layers=this.layers,this.add(s);let c=new Er(Dr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ar=class extends ct{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jr=class extends dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Je(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?z:``),this.texture=new Ar(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?w:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gr(5,5,5),i=new wr({name:`CubemapFromEquirect`,uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=w),new kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Mr=new K,Nr=new K,Pr=new He,Fr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Mr.subVectors(n,t).cross(Nr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pr.getNormalMatrix(e),r=this.coplanarPoint(Mr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ir=new Nt,Lr=new K,Rr=class{constructor(e=new Fr,t=new Fr,n=new Fr,r=new Fr,i=new Fr,a=new Fr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ge){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Lr.x=r.normal.x>0?e.max.x:e.min.x,Lr.y=r.normal.y>0?e.max.y:e.min.y,Lr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Br(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer();e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback();let c;if(i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}function o(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)}function s(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))}function c(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}return{get:o,remove:s,update:c}}var Vr=class e extends Xn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Hr={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},$={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ur={basic:{uniforms:vr([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Hr.meshbasic_vert,fragmentShader:Hr.meshbasic_frag},lambert:{uniforms:vr([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)}}]),vertexShader:Hr.meshlambert_vert,fragmentShader:Hr.meshlambert_frag},phong:{uniforms:vr([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30}}]),vertexShader:Hr.meshphong_vert,fragmentShader:Hr.meshphong_frag},standard:{uniforms:vr([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Hr.meshphysical_vert,fragmentShader:Hr.meshphysical_frag},toon:{uniforms:vr([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new X(0)}}]),vertexShader:Hr.meshtoon_vert,fragmentShader:Hr.meshtoon_frag},matcap:{uniforms:vr([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Hr.meshmatcap_vert,fragmentShader:Hr.meshmatcap_frag},points:{uniforms:vr([$.points,$.fog]),vertexShader:Hr.points_vert,fragmentShader:Hr.points_frag},dashed:{uniforms:vr([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Hr.linedashed_vert,fragmentShader:Hr.linedashed_frag},depth:{uniforms:vr([$.common,$.displacementmap]),vertexShader:Hr.depth_vert,fragmentShader:Hr.depth_frag},normal:{uniforms:vr([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Hr.meshnormal_vert,fragmentShader:Hr.meshnormal_frag},sprite:{uniforms:vr([$.sprite,$.fog]),vertexShader:Hr.sprite_vert,fragmentShader:Hr.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Hr.background_vert,fragmentShader:Hr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Hr.backgroundCube_vert,fragmentShader:Hr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Hr.cube_vert,fragmentShader:Hr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Hr.equirect_vert,fragmentShader:Hr.equirect_frag},distanceRGBA:{uniforms:vr([$.common,$.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Hr.distanceRGBA_vert,fragmentShader:Hr.distanceRGBA_frag},shadow:{uniforms:vr([$.lights,$.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Hr.shadow_vert,fragmentShader:Hr.shadow_frag}};Ur.physical={uniforms:vr([Ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Hr.meshphysical_vert,fragmentShader:Hr.meshphysical_frag};var Wr={r:0,b:0,g:0};function Gr(e,t,n,r,i,a,o){let s=new X(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(a,m){let g=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:t).get(_)),_===null?h(s,c):_&&_.isColor&&(h(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new Q(new gr(1,1,1),new wr({name:`BackgroundCubeMaterial`,uniforms:_r(Ur.backgroundCube.uniforms),vertexShader:Ur.backgroundCube.vertexShader,fragmentShader:Ur.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=$e.getTransfer(_.colorSpace)!==de,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Q(new Vr(2,2),new wr({name:`BackgroundMaterial`,uniforms:_r(Ur.background.uniforms),vertexShader:Ur.background.vertexShader,fragmentShader:Ur.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=$e.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}function h(t,n){t.getRGB(Wr,br(e)),r.buffers.color.setClear(Wr.r,Wr.g,Wr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:m}}function Kr(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=g(null),l=c,u=!1;function d(t,r,i,a,s){let c=!1;if(o){let e=h(a,i,r);l!==e&&(l=e,p(l.object)),c=_(t,a,i,s),c&&v(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,w(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function p(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function m(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function h(e,t,n){let r=n.wireframe===!0,i=s[e.id];i===void 0&&(i={},s[e.id]=i);let a=i[t.id];a===void 0&&(a={},i[t.id]=a);let o=a[r];return o===void 0&&(o=g(f()),a[r]=o),o}function g(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function _(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function v(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function y(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function b(e){x(e,0)}function x(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function S(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function C(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function w(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;y();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)x(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)x(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}S()}function T(){O();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e]}}function E(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e.id]}function D(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)m(r[e].object),delete r[e];delete n[e.id]}}function O(){k(),u=!0,l!==c&&(l=c,p(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:b,disableUnusedAttributes:S}}function qr(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}function s(t,r){e.drawArrays(a,t,r),n.update(r,a,1)}function c(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)}function l(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.render=s,this.renderInstances=c,this.renderMultiDraw=l}function Jr(e,t,n){let r;function i(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,s=n.precision===void 0?`highp`:n.precision,c=a(s);c!==s&&(console.warn(`THREE.WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=o||t.has(`WEBGL_draw_buffers`),u=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||t.has(`OES_texture_float`),x=y&&b,S=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:a,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:x,maxSamples:S}}function Yr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Fr,s=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Xr(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new jr(a.height/2);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Zr=class extends Tr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qr=4,$r=[.125,.215,.35,.446,.526,.582],ei=20,ti=new Zr,ni=new X,ri=null,ii=0,ai=0,oi=(1+Math.sqrt(5))/2,si=1/oi,ci=[new K(1,1,1),new K(-1,1,1),new K(1,1,-1),new K(-1,1,-1),new K(0,oi,si),new K(0,oi,-si),new K(si,0,oi),new K(-si,0,oi),new K(oi,si,0),new K(-oi,si,0)],li=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ri=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ai=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ri,ii,ai),e.scissorTest=!1,fi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ri=this._renderer.getRenderTarget(),ii=this._renderer.getActiveCubeFace(),ai=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:w,minFilter:w,generateMipmaps:!1,type:A,format:M,colorSpace:se,depthBuffer:!1},r=di(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=di(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ui(r)),this._blurMaterial=pi(r,e,t)}return r}_compileMaterial(e){let t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,ti)}_sceneToCubeUV(e,t,n,r){let i=new Er(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(ni),s.toneMapping=0,s.autoClear=!1;let u=new Mn({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new Q(new gr,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(ni),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;fi(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hi()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mi());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Q(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;fi(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ti)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=ci[(t-1)%ci.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Q(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ei;m>ei&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ei}`);let h=[],g=0;for(let e=0;e<ei;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];fi(t,3*v*(r>_-Qr?r-_+Qr:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,ti)}};function ui(e){let t=[],n=[],r=[],i=e,a=e-Qr+1+$r.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Qr?s=$r[o-e+Qr-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Xn;h.setAttribute(`position`,new Bn(f,3)),h.setAttribute(`uv`,new Bn(p,2)),h.setAttribute(`faceIndex`,new Bn(m,1)),t.push(h),i>Qr&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function di(e,t,n){let r=new dt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function fi(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function pi(e,t,n){let r=new Float32Array(ei),i=new K(0,1,0);return new wr({name:`SphericalGaussianBlur`,defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gi(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mi(){return new wr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:gi(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hi(){return new wr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gi(){return`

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
	`}function _i(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let i=t.get(r);return n===null&&(n=new li(e)),i=s?n.fromEquirectangular(r,i):n.fromCubemap(r,i),t.set(r,i),i.texture}if(t.has(r))return t.get(r).texture;{let o=r.image;if(s&&o&&o.height>0||c&&o&&i(o)){n===null&&(n=new li(e));let i=s?n.fromEquirectangular(r):n.fromCubemap(r);return t.set(r,i),r.addEventListener(`dispose`,a),i.texture}return null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function vi(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function yi(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(We(n)?Hn:Vn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function bi(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}let s,c;function l(e){s=e.type,c=e.bytesPerElement}function u(t,r){e.drawElements(a,r,s,t*c),n.update(r,a,1)}function d(r,o,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,o,s,r*c,l),n.update(o,a,l)}function f(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t]/c,r[t]);else{o.multiDrawElementsWEBGL(a,r,0,s,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function xi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Si(e,t){return e[0]-t[0]}function Ci(e,t){return Math.abs(t[1])-Math.abs(e[1])}function wi(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new lt,s=[];for(let e=0;e<8;e++)s[e]=[e,0];function c(c,l,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],d=l.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=l.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*i),g=new G(h,p,m,i);g.type=k,g.needsUpdate=!0;let _=f*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=d[t],l=p*m*4*t;for(let t=0;t<i.count;t++){let c=t*_;e===!0&&(o.fromBufferAttribute(i,t),h[l+c+0]=o.x,h[l+c+1]=o.y,h[l+c+2]=o.z,h[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),h[l+c+4]=o.x,h[l+c+5]=o.y,h[l+c+6]=o.z,h[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),h[l+c+8]=o.x,h[l+c+9]=o.y,h[l+c+10]=o.z,h[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:g,size:new W(p,m)},a.set(l,s);function v(){g.dispose(),a.delete(l),l.removeEventListener(`dispose`,v)}l.addEventListener(`dispose`,v)}let c=0;for(let e=0;e<d.length;e++)c+=d[e];let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,d),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=d===void 0?0:d.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=d[e]}n.sort(Ci);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(Si);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}return{update:c}}function Ti(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Ei=class extends ct{constructor(e,t,n,r,i,a,o,s,c,l){if(l=l===void 0?N:l,l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=O),n===void 0&&l===1027&&(n=j),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?x:o,this.minFilter=s===void 0?x:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Di=new ct,Oi=new Ei(1,1);Oi.compareFunction=515;var ki=new G,Ai=new ft,ji=new Ar,Mi=[],Ni=[],Pi=new Float32Array(16),Fi=new Float32Array(9),Ii=new Float32Array(4);function Li(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Mi[i];if(a===void 0&&(a=new Float32Array(i),Mi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ri(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function zi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Bi(e,t){let n=Ni[t];n===void 0&&(n=new Int32Array(t),Ni[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Vi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ri(n,t))return;e.uniform2fv(this.addr,t),zi(n,t)}}function Ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ri(n,t))return;e.uniform3fv(this.addr,t),zi(n,t)}}function Wi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ri(n,t))return;e.uniform4fv(this.addr,t),zi(n,t)}}function Gi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ri(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),zi(n,t)}else{if(Ri(n,r))return;Ii.set(r),e.uniformMatrix2fv(this.addr,!1,Ii),zi(n,r)}}function Ki(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ri(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),zi(n,t)}else{if(Ri(n,r))return;Fi.set(r),e.uniformMatrix3fv(this.addr,!1,Fi),zi(n,r)}}function qi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ri(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),zi(n,t)}else{if(Ri(n,r))return;Pi.set(r),e.uniformMatrix4fv(this.addr,!1,Pi),zi(n,r)}}function Ji(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Yi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ri(n,t))return;e.uniform2iv(this.addr,t),zi(n,t)}}function Xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ri(n,t))return;e.uniform3iv(this.addr,t),zi(n,t)}}function Zi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ri(n,t))return;e.uniform4iv(this.addr,t),zi(n,t)}}function Qi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function $i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ri(n,t))return;e.uniform2uiv(this.addr,t),zi(n,t)}}function ea(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ri(n,t))return;e.uniform3uiv(this.addr,t),zi(n,t)}}function ta(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ri(n,t))return;e.uniform4uiv(this.addr,t),zi(n,t)}}function na(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?Oi:Di;n.setTexture2D(t||a,i)}function ra(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ai,i)}function ia(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ji,i)}function aa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ki,i)}function oa(e){switch(e){case 5126:return Vi;case 35664:return Hi;case 35665:return Ui;case 35666:return Wi;case 35674:return Gi;case 35675:return Ki;case 35676:return qi;case 5124:case 35670:return Ji;case 35667:case 35671:return Yi;case 35668:case 35672:return Xi;case 35669:case 35673:return Zi;case 5125:return Qi;case 36294:return $i;case 36295:return ea;case 36296:return ta;case 35678:case 36198:case 36298:case 36306:case 35682:return na;case 35679:case 36299:case 36307:return ra;case 35680:case 36300:case 36308:case 36293:return ia;case 36289:case 36303:case 36311:case 36292:return aa}}function sa(e,t){e.uniform1fv(this.addr,t)}function ca(e,t){let n=Li(t,this.size,2);e.uniform2fv(this.addr,n)}function la(e,t){let n=Li(t,this.size,3);e.uniform3fv(this.addr,n)}function ua(e,t){let n=Li(t,this.size,4);e.uniform4fv(this.addr,n)}function da(e,t){let n=Li(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fa(e,t){let n=Li(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pa(e,t){let n=Li(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ma(e,t){e.uniform1iv(this.addr,t)}function ha(e,t){e.uniform2iv(this.addr,t)}function ga(e,t){e.uniform3iv(this.addr,t)}function _a(e,t){e.uniform4iv(this.addr,t)}function va(e,t){e.uniform1uiv(this.addr,t)}function ya(e,t){e.uniform2uiv(this.addr,t)}function ba(e,t){e.uniform3uiv(this.addr,t)}function xa(e,t){e.uniform4uiv(this.addr,t)}function Sa(e,t,n){let r=this.cache,i=t.length,a=Bi(n,i);Ri(r,a)||(e.uniform1iv(this.addr,a),zi(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Di,a[e])}function Ca(e,t,n){let r=this.cache,i=t.length,a=Bi(n,i);Ri(r,a)||(e.uniform1iv(this.addr,a),zi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ai,a[e])}function wa(e,t,n){let r=this.cache,i=t.length,a=Bi(n,i);Ri(r,a)||(e.uniform1iv(this.addr,a),zi(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ji,a[e])}function Ta(e,t,n){let r=this.cache,i=t.length,a=Bi(n,i);Ri(r,a)||(e.uniform1iv(this.addr,a),zi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ki,a[e])}function Ea(e){switch(e){case 5126:return sa;case 35664:return ca;case 35665:return la;case 35666:return ua;case 35674:return da;case 35675:return fa;case 35676:return pa;case 5124:case 35670:return ma;case 35667:case 35671:return ha;case 35668:case 35672:return ga;case 35669:case 35673:return _a;case 5125:return va;case 36294:return ya;case 36295:return ba;case 36296:return xa;case 35678:case 36198:case 36298:case 36306:case 35682:return Sa;case 35679:case 36299:case 36307:return Ca;case 35680:case 36300:case 36308:case 36293:return wa;case 36289:case 36303:case 36311:case 36292:return Ta}}var Da=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oa(t.type)}},Oa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ea(t.type)}},ka=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Aa=/(\w+)(\])?(\[|\.)?/g;function ja(e,t){e.seq.push(t),e.map[t.id]=t}function Ma(e,t,n){let r=e.name,i=r.length;for(Aa.lastIndex=0;;){let a=Aa.exec(r),o=Aa.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ja(n,l===void 0?new Da(s,e,t):new Oa(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ka(s),ja(n,e)),n=e}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ma(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Pa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Fa=37297,Ia=0;function La(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function Ra(e){let t=$e.getPrimaries($e.workingColorSpace),n=$e.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case se:case le:return[r,`LinearTransferOETF`];case z:case ce:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function za(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+La(e.getShaderSource(t),r)}return i}function Ba(e,t){let n=Ra(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Va(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Ha(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(Ka).join(`
`)}function Ua(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``].filter(Ka).join(`
`)}function Wa(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ga(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ka(e){return e!==``}function qa(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ja(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ya=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(e){return e.replace(Ya,Qa)}var Za=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function Qa(e,t){let n=Hr[t];if(n===void 0){let e=Za.get(t);if(e!==void 0)n=Hr[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Xa(n)}var $a=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eo(e){return e.replace($a,to)}function to(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function no(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function ro(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function io(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function ao(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function oo(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function so(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function co(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ro(n),l=io(n),u=ao(n),d=oo(n),f=so(n),p=n.isWebGL2?``:Ha(n),m=Ua(n),h=Wa(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Ka).join(`
`),_.length>0&&(_+=`
`),v=[p,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Ka).join(`
`),v.length>0&&(v+=`
`)):(_=[no(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ka).join(`
`),v=[p,no(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Hr.tonemapping_pars_fragment,n.toneMapping===0?``:Va(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Hr.colorspace_pars_fragment,Ba(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ka).join(`
`)),o=Xa(o),o=qa(o,n),o=Ja(o,n),s=Xa(s),s=qa(s,n),s=Ja(s,n),o=eo(o),s=eo(s),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=Pa(i,i.VERTEX_SHADER,b),C=Pa(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g).trim(),r=i.getShaderInfoLog(S).trim(),a=i.getShaderInfoLog(C).trim(),o=!0,s=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=za(i,S,`vertex`),t=za(i,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:a,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new Na(i,g),E=Ga(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,Fa)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ia++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var lo=0,uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fo(e),t.set(e,n)),n}},fo=class{constructor(e){this.id=lo++,this.code=e,this.usedTimes=0}};function po(e,t,n,r,i,a,o){let s=new Zt,c=new uo,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}function g(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Ur[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,P=!!a.map,F=!!a.matcap,ee=!!x,te=!!a.aoMap,ne=!!a.lightMap,re=!!a.bumpMap,ie=!!a.normalMap,I=!!a.displacementMap,L=!!a.emissiveMap,ae=!!a.metalnessMap,oe=!!a.roughnessMap,R=a.anisotropy>0,z=a.clearcoat>0,ce=a.iridescence>0,le=a.sheen>0,ue=a.transmission>0,de=R&&!!a.anisotropyMap,B=z&&!!a.clearcoatMap,fe=z&&!!a.clearcoatNormalMap,pe=z&&!!a.clearcoatRoughnessMap,me=ce&&!!a.iridescenceMap,he=ce&&!!a.iridescenceThicknessMap,ge=le&&!!a.sheenColorMap,V=le&&!!a.sheenRoughnessMap,H=!!a.specularMap,_e=!!a.specularColorMap,ve=!!a.specularIntensityMap,ye=ue&&!!a.transmissionMap,be=ue&&!!a.thicknessMap,xe=!!a.gradientMap,Se=!!a.alphaMap,Ce=a.alphaTest>0,U=!!a.alphaHash,we=!!a.extensions,Te=!!y.attributes.uv1,Ee=!!y.attributes.uv2,De=!!y.attributes.uv3,Oe=0;return a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,instancing:M,instancingColor:M&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:se,map:P,matcap:F,envMap:ee,envMapMode:ee&&x.mapping,envMapCubeUVHeight:S,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:f&&I,emissiveMap:L,normalMapObjectSpace:ie&&a.normalMapType===1,normalMapTangentSpace:ie&&a.normalMapType===0,metalnessMap:ae,roughnessMap:oe,anisotropy:R,anisotropyMap:de,clearcoat:z,clearcoatMap:B,clearcoatNormalMap:fe,clearcoatRoughnessMap:pe,iridescence:ce,iridescenceMap:me,iridescenceThicknessMap:he,sheen:le,sheenColorMap:ge,sheenRoughnessMap:V,specularMap:H,specularColorMap:_e,specularIntensityMap:ve,transmission:ue,transmissionMap:ye,thicknessMap:be,gradientMap:xe,opaque:a.transparent===!1&&a.blending===1,alphaMap:Se,alphaTest:Ce,alphaHash:U,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:te&&h(a.aoMap.channel),lightMapUv:ne&&h(a.lightMap.channel),bumpMapUv:re&&h(a.bumpMap.channel),normalMapUv:ie&&h(a.normalMap.channel),displacementMapUv:I&&h(a.displacementMap.channel),emissiveMapUv:L&&h(a.emissiveMap.channel),metalnessMapUv:ae&&h(a.metalnessMap.channel),roughnessMapUv:oe&&h(a.roughnessMap.channel),anisotropyMapUv:de&&h(a.anisotropyMap.channel),clearcoatMapUv:B&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:fe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:V&&h(a.sheenRoughnessMap.channel),specularMapUv:H&&h(a.specularMap.channel),specularColorMapUv:_e&&h(a.specularColorMap.channel),specularIntensityMapUv:ve&&h(a.specularIntensityMap.channel),transmissionMapUv:ye&&h(a.transmissionMap.channel),thicknessMapUv:be&&h(a.thicknessMap.channel),alphaMapUv:Se&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ie||R),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:Te,vertexUv2s:Ee,vertexUv3s:De,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(P||Se),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,useLegacyLights:e._useLegacyLights,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&$e.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:we&&a.extensions.derivatives===!0,extensionFragDepth:we&&a.extensions.fragDepth===!0,extensionDrawBuffers:we&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Ur[t];n=xr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new co(e,n,t,a),l.push(r)),r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function mo(){let e=new WeakMap;function t(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function n(t){e.delete(t)}function r(t,n,r){e.get(t)[n]=r}function i(){e=new WeakMap}return{get:t,remove:n,update:r,dispose:i}}function ho(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function go(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _o(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||ho),r.length>1&&r.sort(t||go),i.length>1&&i.sort(t||go)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function vo(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _o,e.set(t,[i])):n>=r.length?(i=new _o,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new K,color:new X};break;case`SpotLight`:n={position:new K,direction:new K,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function bo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xo=0;function So(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Co(e,t){let n=new yo,r=bo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new K);let a=new K,o=new J,s=new J;function c(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(So);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=$.LTC_FLOAT_1,i.rectAreaLTC2=$.LTC_FLOAT_2):(i.rectAreaLTC1=$.LTC_HALF_1,i.rectAreaLTC2=$.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=$.LTC_FLOAT_1,i.rectAreaLTC2=$.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=$.LTC_HALF_1,i.rectAreaLTC2=$.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=xo++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:c,setupView:l,state:i}}function wo(e,t){let n=new Co(e,t),r=[],i=[];function a(){r.length=0,i.length=0}function o(e){r.push(e)}function s(e){i.push(e)}function c(e){n.setup(r,e)}function l(e){n.setupView(r,e)}return{init:a,state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function To(e,t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new wo(e,t),n.set(r,[o])):i>=a.length?(o=new wo(e,t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var Eo=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=oe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Oo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ko=`uniform sampler2D shadow_pass;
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
}`;function Ao(e,t,n){let r=new Rr,i=new W,a=new W,o=new lt,s=new Eo({depthPacking:R}),c=new Do,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Oo,fragmentShader:ko}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xn;m.setAttribute(`position`,new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:x,magFilter:x};d.map!==null&&d.map.dispose(),d.map=new dt(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new dt(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function jo(e,t,n){let r=n.isWebGL2;function i(){let t=!1,n=new lt,r=null,i=new lt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function a(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}}function o(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let s=new i,c=new a,l=new o,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new X(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(ee)[1]),P=F>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),I=new lt().fromArray(re),L=new lt().fromArray(ie);function ae(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),R(e.DEPTH_TEST),c.setFunc(3),pe(!1),me(1),R(e.CULL_FACE),B(0);function R(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function z(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function se(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n)),!0)}function ce(r,i){let a=h,o=!1;if(r){if(a=m.get(i),a===void 0&&(a=[],m.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))}function le(t){return g!==t&&(e.useProgram(t),g=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)ue[103]=e.MIN,ue[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(ue[103]=e.MIN_EXT,ue[104]=e.MAX_EXT)}let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function B(t,n,r,i,a,o,s,c,l,u){if(t===0){_===!0&&(z(e.BLEND),_=!1);return}if(_===!1&&(R(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}return}a=a||n,o=o||r,s=s||i,(n!==y||a!==S)&&(e.blendEquationSeparate(ue[n],ue[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function fe(t,n){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?B(0):B(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),c.setFunc(t.depthFunc),c.setTest(t.depthTest),c.setMask(t.depthWrite),s.setMask(t.colorWrite);let i=t.stencilWrite;l.setTest(i),i&&(l.setMask(t.stencilWriteMask),l.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),l.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function me(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function he(t){t!==A&&(P&&e.lineWidth(t),A=t)}function ge(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(e.polygonOffset(n,r),j=n,M=r)):z(e.POLYGON_OFFSET_FILL)}function V(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)}function H(t){t===void 0&&(t=e.TEXTURE0+N-1),te!==t&&(e.activeTexture(t),te=t)}function _e(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+N-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function ve(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function U(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function ke(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Ae(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function je(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},te=null,ne={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new X(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:R,disable:z,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:B,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:V,activeTexture:H,bindTexture:_e,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:Ee,texImage3D:De,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:we,texStorage3D:Te,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:U,scissor:Oe,viewport:ke,reset:Me}}function Mo(e,t,n,r,i,a,o){let s=i.isWebGL2,c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):Ge(`canvas`)}function h(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?Le:Math.floor,a=r(i*e.width),o=r(i*e.height);d===void 0&&(d=m(a,o));let s=n?m(a,o):d;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function g(e){return Fe(e.width)&&Fe(e.height)}function _(e){return s?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}function D(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function k(t){e.generateMipmap(t)}function A(n,r,i,a,o=!1){if(s===!1)return r;if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c=r;if(r===e.RED&&(i===e.FLOAT&&(c=e.R32F),i===e.HALF_FLOAT&&(c=e.R16F),i===e.UNSIGNED_BYTE&&(c=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.R8UI),i===e.UNSIGNED_SHORT&&(c=e.R16UI),i===e.UNSIGNED_INT&&(c=e.R32UI),i===e.BYTE&&(c=e.R8I),i===e.SHORT&&(c=e.R16I),i===e.INT&&(c=e.R32I)),r===e.RG&&(i===e.FLOAT&&(c=e.RG32F),i===e.HALF_FLOAT&&(c=e.RG16F),i===e.UNSIGNED_BYTE&&(c=e.RG8)),r===e.RGBA){let t=o?ue:$e.getTransfer(a);i===e.FLOAT&&(c=e.RGBA32F),i===e.HALF_FLOAT&&(c=e.RGBA16F),i===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),c}function M(e,t,n){return D(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(t){return t===1003||t===1004||t===1005?e.NEAREST:e.LINEAR}function P(e){let t=e.target;t.removeEventListener(`dispose`,P),ee(t),t.isVideoTexture&&u.delete(t)}function F(e){let t=e.target;t.removeEventListener(`dispose`,F),ne(t)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=t.texture,i=r.get(t),a=r.get(n);if(a.__webglTexture!==void 0&&(e.deleteTexture(a.__webglTexture),o.memory.textures--),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(i.__webglFramebuffer[t]))for(let n=0;n<i.__webglFramebuffer[t].length;n++)e.deleteFramebuffer(i.__webglFramebuffer[t][n]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer[t])}else{if(Array.isArray(i.__webglFramebuffer))for(let t=0;t<i.__webglFramebuffer.length;t++)e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);if(i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer),i.__webglMultisampledFramebuffer&&e.deleteFramebuffer(i.__webglMultisampledFramebuffer),i.__webglColorRenderbuffer)for(let t=0;t<i.__webglColorRenderbuffer.length;t++)i.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);i.__webglDepthRenderbuffer&&e.deleteRenderbuffer(i.__webglDepthRenderbuffer)}if(t.isWebGLMultipleRenderTargets)for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture&&(e.deleteTexture(i.__webglTexture),o.memory.textures--),r.remove(n[t])}r.remove(n),r.remove(t)}let re=0;function ie(){re=0}function I(){let e=re;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),re+=1,e}function L(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&Ce(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){fe(a,t,i);return}n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function R(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){fe(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){pe(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[v]:e.REPEAT,[y]:e.CLAMP_TO_EDGE,[b]:e.MIRRORED_REPEAT},ce={[x]:e.NEAREST,[S]:e.NEAREST_MIPMAP_NEAREST,[C]:e.NEAREST_MIPMAP_LINEAR,[w]:e.LINEAR,[T]:e.LINEAR_MIPMAP_NEAREST,[E]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a,o){if(o?(e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[a.minFilter])):(e.texParameteri(n,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(n,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(a.wrapS!==1001||a.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N(a.magFilter)),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N(a.minFilter)),a.minFilter!==1003&&a.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){let o=t.get(`EXT_texture_filter_anisotropic`);if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1||s===!1&&a.type===1016&&t.has(`OES_texture_half_float_linear`)===!1)return;(a.anisotropy>1||r.get(a).__currentAnisotropy)&&(e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy)}}function B(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=L(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=B(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){n.activeTexture(e.TEXTURE0+c);let t=$e.getPrimaries($e.workingColorSpace),r=o.colorSpace===``?null:$e.getPrimaries(o.colorSpace),p=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=_(o)&&g(o.image)===!1,v=h(o.image,m,!1,i.maxTextureSize);v=U(o,v);let y=g(v)||s,b=a.convert(o.format,o.colorSpace),x=a.convert(o.type),S=A(o.internalFormat,b,x,o.colorSpace,o.isVideoTexture);de(l,o,y);let C,w=o.mipmaps,T=s&&o.isVideoTexture!==!0&&S!==36196,E=f.__version===void 0||u===!0,N=M(o,v,y);if(o.isDepthTexture)S=e.DEPTH_COMPONENT,s?S=o.type===1015?e.DEPTH_COMPONENT32F:o.type===1014?e.DEPTH_COMPONENT24:o.type===1020?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:o.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),o.format===1026&&S===e.DEPTH_COMPONENT&&o.type!==1012&&o.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),o.type=O,x=a.convert(o.type)),o.format===1027&&S===e.DEPTH_COMPONENT&&(S=e.DEPTH_STENCIL,o.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),o.type=j,x=a.convert(o.type))),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,v.width,v.height):n.texImage2D(e.TEXTURE_2D,0,S,v.width,v.height,0,b,x,null));else if(o.isDataTexture){if(w.length>0&&y){T&&E&&n.texStorage2D(e.TEXTURE_2D,N,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,b,x,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,b,x,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,N,S,v.width,v.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,b,x,v.data)):n.texImage2D(e.TEXTURE_2D,0,S,v.width,v.height,0,b,x,v.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,N,S,w[0].width,w[0].height,v.depth);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,v.depth,b,x,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,v.depth,0,b,x,C.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,v.depth,b,C.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,v.depth,0,C.data,0,0)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,N,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,b,x,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,b,x,C.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,b,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture)T?(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,N,S,v.width,v.height,v.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,v.width,v.height,v.depth,b,x,v.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,v.width,v.height,v.depth,0,b,x,v.data);else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,N,S,v.width,v.height,v.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,v.width,v.height,v.depth,b,x,v.data)):n.texImage3D(e.TEXTURE_3D,0,S,v.width,v.height,v.depth,0,b,x,v.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,N,S,v.width,v.height);else{let t=v.width,r=v.height;for(let i=0;i<N;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,b,x,null),t>>=1,r>>=1}}}else if(w.length>0&&y){T&&E&&n.texStorage2D(e.TEXTURE_2D,N,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?n.texSubImage2D(e.TEXTURE_2D,t,0,0,b,x,C):n.texImage2D(e.TEXTURE_2D,t,S,b,x,C);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,N,S,v.width,v.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,b,x,v)):n.texImage2D(e.TEXTURE_2D,0,S,b,x,v);D(o,y)&&k(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,c){if(o.image.length!==6)return;let l=B(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=$e.getPrimaries($e.workingColorSpace),r=o.colorSpace===``?null:$e.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,_=[];for(let e=0;e<6;e++)!p&&!m?_[e]=h(o.image[e],!1,!0,i.maxCubemapSize):_[e]=m?o.image[e].image:o.image[e],_[e]=U(o,_[e]);let v=_[0],y=g(v)||s,b=a.convert(o.format,o.colorSpace),x=a.convert(o.type),S=A(o.internalFormat,b,x,o.colorSpace),C=s&&o.isVideoTexture!==!0,w=d.__version===void 0||l===!0,T=M(o,v,y);de(e.TEXTURE_CUBE_MAP,o,y);let E;if(p){C&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,S,v.width,v.height);for(let t=0;t<6;t++){E=_[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?C?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,b,x,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{E=o.mipmaps,C&&w&&(E.length>0&&T++,n.texStorage2D(e.TEXTURE_CUBE_MAP,T,S,_[0].width,_[0].height));for(let t=0;t<6;t++)if(m){C?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_[t].width,_[t].height,b,x,_[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,_[t].width,_[t].height,0,b,x,_[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;C?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,b,x,i.data)}}else{C?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,x,_[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,b,x,_[t]);for(let r=0;r<E.length;r++){let i=E[r];C?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,b,x,i.image[t])}}}D(o,y)&&k(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.colorSpace);if(!r.get(i).__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer&&!n.stencilBuffer){let i=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(r||Se(n)){let t=n.depthTexture;t&&t.isDepthTexture&&(t.type===1015?i=e.DEPTH_COMPONENT32F:t.type===1014&&(i=e.DEPTH_COMPONENT24));let r=xe(n);Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,r,i,n.width,n.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,n.width,n.height)}else e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(n.depthBuffer&&n.stencilBuffer){let i=xe(n);r&&Se(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=n.isWebGLMultipleRenderTargets===!0?n.texture:[n.texture];for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,s,l,o.colorSpace),d=xe(n);r&&Se(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function V(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);(!r.get(i.depthTexture).__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),ae(i.depthTexture,0);let a=r.get(i.depthTexture).__webglTexture,o=xe(i);if(i.depthTexture.format===1026)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0);else if(i.depthTexture.format===1027)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0);else throw Error(`Unknown depthTexture format`)}function H(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);V(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&H(t)}function ve(t){let c=t.texture,l=r.get(t),u=r.get(c);t.addEventListener(`dispose`,F),t.isWebGLMultipleRenderTargets!==!0&&(u.__webglTexture===void 0&&(u.__webglTexture=e.createTexture()),u.__version=c.version,o.memory.textures++);let d=t.isWebGLCubeRenderTarget===!0,f=t.isWebGLMultipleRenderTargets===!0,p=g(t)||s;if(d){l.__webglFramebuffer=[];for(let t=0;t<6;t++)if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer[t]=[];for(let n=0;n<c.mipmaps.length;n++)l.__webglFramebuffer[t][n]=e.createFramebuffer()}else l.__webglFramebuffer[t]=e.createFramebuffer()}else{if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer=[];for(let t=0;t<c.mipmaps.length;t++)l.__webglFramebuffer[t]=e.createFramebuffer()}else l.__webglFramebuffer=e.createFramebuffer();if(f){if(i.drawBuffers){let n=t.texture;for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(s&&t.samples>0&&Se(t)===!1){let r=f?c:[c];l.__webglMultisampledFramebuffer=e.createFramebuffer(),l.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let i=r[n];l.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let o=a.convert(i.format,i.colorSpace),s=a.convert(i.type),c=A(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,l.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(l.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(l.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d){n.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),de(e.TEXTURE_CUBE_MAP,c,p);for(let n=0;n<6;n++)if(s&&c.mipmaps&&c.mipmaps.length>0)for(let r=0;r<c.mipmaps.length;r++)me(l.__webglFramebuffer[n][r],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);D(c,p)&&k(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(f){let i=t.texture;for(let a=0,o=i.length;a<o;a++){let o=i[a],s=r.get(o);n.bindTexture(e.TEXTURE_2D,s.__webglTexture),de(e.TEXTURE_2D,o,p),me(l.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,0),D(o,p)&&k(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s?r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),n.bindTexture(r,u.__webglTexture),de(r,c,p),s&&c.mipmaps&&c.mipmaps.length>0)for(let n=0;n<c.mipmaps.length;n++)me(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,r,n);else me(l.__webglFramebuffer,t,c,e.COLOR_ATTACHMENT0,r,0);D(c,p)&&k(r),n.unbindTexture()}t.depthBuffer&&H(t)}function ye(t){let i=g(t)||s,a=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let o=0,s=a.length;o<s;o++){let s=a[o];if(D(s,i)){let i=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,a=r.get(s).__webglTexture;n.bindTexture(i,a),k(i),n.unbindTexture()}}}function be(t){if(s&&t.samples>0&&Se(t)===!1){let i=t.isWebGLMultipleRenderTargets?t.texture:[t.texture],a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=[],u=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,d=r.get(t),f=t.isWebGLMultipleRenderTargets===!0;if(f)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,d.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let n=0;n<i.length;n++){c.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&c.push(u);let p=d.__ignoreDepthValues!==void 0&&d.__ignoreDepthValues;if(p===!1&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),f&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d.__webglColorRenderbuffer[n]),p===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[u]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[u])),f){let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,c)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),f)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglMultisampledFramebuffer)}}function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return s&&e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function U(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||r!==`srgb-linear`&&r!==``&&($e.getTransfer(r)===`srgb`?s===!1?t.has(`EXT_sRGB`)===!0&&i===1023?(e.format=he,e.minFilter=w,e.generateMipmaps=!1):n=rt.sRGBToLinear(n):(i!==1023||a!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,r)),n}this.allocateTextureUnit=I,this.resetTextureUnits=ie,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=R,this.setTextureCube=z,this.rebindTextures=_e,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Se}function No(e,t,n){let r=n.isWebGL2;function i(n,i=``){let a,o=$e.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`),a===null?null:a.HALF_FLOAT_OES);if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return a=t.get(`EXT_sRGB`),a===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return a=t.get(`WEBGL_compressed_texture_etc1`),a===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`),a===null?null:a.UNSIGNED_INT_24_8_WEBGL):e[n]===void 0?null:e[n]}return{convert:i}}var Po=class extends Er{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Fo=class extends fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Io={type:`move`},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Io)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ro=class extends V{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=t.getContextAttributes(),h=null,g=null,_=[],v=[],y=new W,b=null,x=new Er;x.layers.enable(1),x.viewport=new lt;let S=new Er;S.layers.enable(2),S.viewport=new lt;let C=[x,S],w=new Po;w.layers.enable(1),w.layers.enable(2);let T=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=_[e];return t===void 0&&(t=new Lo,_[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=_[e];return t===void 0&&(t=new Lo,_[e]=t),t.getGripSpace()},this.getHand=function(e){let t=_[e];return t===void 0&&(t=new Lo,_[e]=t),t.getHandSpace()};function k(e){let t=v.indexOf(e.inputSource);if(t===-1)return;let n=_[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function A(){r.removeEventListener(`select`,k),r.removeEventListener(`selectstart`,k),r.removeEventListener(`selectend`,k),r.removeEventListener(`squeeze`,k),r.removeEventListener(`squeezestart`,k),r.removeEventListener(`squeezeend`,k),r.removeEventListener(`end`,A),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<_.length;e++){let t=v[e];t!==null&&(v[e]=null,_[e].disconnect(t))}T=null,E=null,e.setRenderTarget(h),f=null,d=null,u=null,r=null,g=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(h=e.getRenderTarget(),r.addEventListener(`select`,k),r.addEventListener(`selectstart`,k),r.addEventListener(`selectend`,k),r.addEventListener(`squeeze`,k),r.addEventListener(`squeezestart`,k),r.addEventListener(`squeezeend`,k),r.addEventListener(`end`,A),r.addEventListener(`inputsourceschange`,F),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new dt(f.framebufferWidth,f.framebufferHeight,{format:M,type:D,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,a=null,o=null;m.depth&&(o=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=m.stencil?P:N,a=m.stencil?j:O);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new dt(d.textureWidth,d.textureHeight,{format:M,type:D,depthTexture:new Ei(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let c=e.properties.get(g);c.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=v.indexOf(n);r>=0&&(v[r]=null,_[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=v.indexOf(n);if(r===-1){for(let e=0;e<_.length;e++)if(e>=v.length){v.push(n),r=e;break}else if(v[e]===null){v[e]=n,r=e;break}if(r===-1)break}let i=_[r];i&&i.connect(n)}}let ee=new K,te=new K;function ne(e,t,n){ee.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=ee.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;w.near=S.near=x.near=e.near,w.far=S.far=x.far=e.far,(T!==w.near||E!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,E=w.far);let t=e.parent,n=w.cameras;re(w,t);for(let e=0;e<n.length;e++)re(n[e],t);n.length===2?ne(w,x,S):w.projectionMatrix.copy(x.projectionMatrix),ie(e,w,t)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ye*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)};let I=null;function L(t,r){if(l=r.getViewerPose(c||a),p=r,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let n=!1;t.length!==w.cameras.length&&(w.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(g,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(g))}let o=C[r];o===void 0&&(o=new Er,o.layers.enable(r),o.viewport=new lt,C[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(w.matrix.copy(o.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),n===!0&&w.cameras.push(o)}}for(let e=0;e<_.length;e++){let t=v[e],n=_[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}I&&I(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),p=null}let ae=new zr;ae.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}};function zo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,br(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Bo(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16;o!==0&&16-o<a.boundary&&(n+=16-o),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Vo=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;d=n===null?a:n.getContextAttributes().alpha;let f=new Uint32Array(4),p=new Int32Array(4),m=null,h=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=z,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let v=this,y=!1,b=0,x=0,S=null,C=-1,w=null,T=new lt,O=new lt,k=null,j=new X(0),M=0,N=t.width,P=t.height,F=1,ee=null,te=null,ne=new lt(0,0,N,P),re=new lt(0,0,N,P),ie=!1,I=new Rr,L=!1,ae=!1,oe=null,R=new J,ce=new W,le=new K,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function de(){return S===null?F:1}let B=n;function fe(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r160`),t.addEventListener(`webglcontextlost`,Ie,!1),t.addEventListener(`webglcontextrestored`,Re,!1),t.addEventListener(`webglcontextcreationerror`,ze,!1),B===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(v.isWebGL1Renderer===!0&&t.shift(),B=fe(t,e),B===null)throw fe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&B instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let pe,me,he,ge,V,H,_e,ve,ye,be,xe,Se,Ce,U,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne;function Pe(){pe=new vi(B),me=new Jr(B,pe,e),pe.init(me),je=new No(B,pe,me),he=new jo(B,pe,me),ge=new xi(B),V=new mo,H=new Mo(B,pe,he,V,me,je,ge),_e=new Xr(v),ve=new _i(v),ye=new Br(B,me),Me=new Kr(B,pe,ye,me),be=new yi(B,ye,ge,Me),xe=new Ti(B,be,ye,ge),Oe=new wi(B,me,H),Te=new Yr(V),Se=new po(v,_e,ve,pe,me,Me,Te),Ce=new zo(v,V),U=new vo,we=new To(pe,me),De=new Gr(v,_e,ve,he,xe,d,s),Ee=new Ao(v,xe,me),Ne=new Bo(B,ge,me,he),ke=new qr(B,pe,ge,me),Ae=new bi(B,pe,ge,me),ge.programs=Se.programs,v.capabilities=me,v.extensions=pe,v.properties=V,v.renderLists=U,v.shadowMap=Ee,v.state=he,v.info=ge}Pe();let Fe=new Ro(v,B);this.xr=Fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&(F=e,this.setSize(N,P,!1))},this.getSize=function(e){return e.set(N,P)},this.setSize=function(e,n,r=!0){if(Fe.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}N=e,P=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(N*F,P*F).floor()},this.setDrawingBufferSize=function(e,n,r){N=e,P=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(T)},this.getViewport=function(e){return e.copy(ne)},this.setViewport=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),he.viewport(T.copy(ne).multiplyScalar(F).floor())},this.getScissor=function(e){return e.copy(re)},this.setScissor=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),he.scissor(O.copy(re).multiplyScalar(F).floor())},this.getScissorTest=function(){return ie},this.setScissorTest=function(e){he.setScissorTest(ie=e)},this.setOpaqueSort=function(e){ee=e},this.setTransparentSort=function(e){te=e},this.getClearColor=function(e){return e.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(S!==null){let t=S.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=S.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=De.getClearColor(),r=De.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(f[0]=i,f[1]=a,f[2]=o,f[3]=r,B.clearBufferuiv(B.COLOR,0,f)):(p[0]=i,p[1]=a,p[2]=o,p[3]=r,B.clearBufferiv(B.COLOR,0,p))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ie,!1),t.removeEventListener(`webglcontextrestored`,Re,!1),t.removeEventListener(`webglcontextcreationerror`,ze,!1),U.dispose(),we.dispose(),V.dispose(),_e.dispose(),ve.dispose(),xe.dispose(),Me.dispose(),Ne.dispose(),Se.dispose(),Fe.dispose(),Fe.removeEventListener(`sessionstart`,qe),Fe.removeEventListener(`sessionend`,Je),oe&&(oe.dispose(),oe=null),Ye.stop()};function Ie(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),y=!0}function Re(){console.log(`THREE.WebGLRenderer: Context Restored.`),y=!1;let e=ge.autoReset,t=Ee.enabled,n=Ee.autoUpdate,r=Ee.needsUpdate,i=Ee.type;Pe(),ge.autoReset=e,Ee.enabled=t,Ee.autoUpdate=n,Ee.needsUpdate=r,Ee.type=i}function ze(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Be(e){let t=e.target;t.removeEventListener(`dispose`,Be),Ve(t)}function Ve(e){He(e),V.remove(e)}function He(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ue);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=it(e,t,n,r,i);he.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Me.setup(i,r,s,n,c);let h,g=ke;if(c!==null&&(h=ye.get(c),g=Ae,g.setIndex(h)),i.isMesh)r.wireframe===!0?(he.setLineWidth(r.wireframeLinewidth*de()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),he.setLineWidth(e*de()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ue(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tt(e,t,n),e.side=0,e.needsUpdate=!0,tt(e,t,n),e.side=2):tt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),h=we.get(n),h.init(),_.push(h),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),h.setupLights(v._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ue(a,n,e),r.add(a)}else Ue(t,n,e),r.add(t)}}),_.pop(),h=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){V.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let We=null;function Ge(e){We&&We(e)}function qe(){Ye.stop()}function Je(){Ye.start()}let Ye=new zr;Ye.setAnimationLoop(Ge),typeof self<`u`&&Ye.setContext(self),this.setAnimationLoop=function(e){We=e,Fe.setAnimationLoop(e),e===null?Ye.stop():Ye.start()},Fe.addEventListener(`sessionstart`,qe),Fe.addEventListener(`sessionend`,Je),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(y===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(t),t=Fe.getCamera()),e.isScene===!0&&e.onBeforeRender(v,e,t,S),h=we.get(e,_.length),h.init(),_.push(h),R.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),I.setFromProjectionMatrix(R),ae=this.localClippingEnabled,L=Te.init(this.clippingPlanes,ae),m=U.get(e,g.length),m.init(),g.push(m),Xe(e,t,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ee,te),this.info.render.frame++,L===!0&&Te.beginShadows();let n=h.state.shadowsArray;if(Ee.render(n,e,t),L===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),De.render(m,e),h.setupLights(v._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];Ze(m,e,r,r.viewport)}}else Ze(m,e,t);S!==null&&(H.updateMultisampleRenderTarget(S),H.updateRenderTargetMipmap(S)),e.isScene===!0&&e.onAfterRender(v,e,t),Me.resetDefaultState(),C=-1,w=null,_.pop(),h=_.length>0?_[_.length-1]:null,g.pop(),m=g.length>0?g[g.length-1]:null};function Xe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)h.pushLight(e),e.castShadow&&h.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||I.intersectsSprite(e)){r&&le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(R);let t=xe.update(e),i=e.material;i.visible&&m.push(e,t,i,n,le.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||I.intersectsObject(e))){let t=xe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),le.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),le.copy(e.boundingSphere.center)),le.applyMatrix4(e.matrixWorld).applyMatrix4(R)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&m.push(e,t,s,n,le.z,o)}}else i.visible&&m.push(e,t,i,n,le.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Xe(i[e],t,n,r)}function Ze(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;h.setupLightsView(n),L===!0&&Te.setGlobalState(v.clippingPlanes,n),a.length>0&&Qe(i,a,t,n),r&&he.viewport(T.copy(r)),i.length>0&&$e(i,t,n),a.length>0&&$e(a,t,n),o.length>0&&$e(o,t,n),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Qe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=me.isWebGL2;oe===null&&(oe=new dt(1,1,{generateMipmaps:!0,type:pe.has(`EXT_color_buffer_half_float`)?A:D,minFilter:E,samples:i?4:0})),v.getDrawingBufferSize(ce),i?oe.setSize(ce.x,ce.y):oe.setSize(Le(ce.x),Le(ce.y));let a=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(j),M=v.getClearAlpha(),M<1&&v.setClearColor(16777215,.5),v.clear();let o=v.toneMapping;v.toneMapping=0,$e(e,n,r),H.updateMultisampleRenderTarget(oe),H.updateRenderTargetMipmap(oe);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,et(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(H.updateMultisampleRenderTarget(oe),H.updateRenderTargetMipmap(oe)),v.setRenderTarget(a),v.setClearColor(j,M),v.toneMapping=o}function $e(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&et(o,t,n,s,c,l)}}function et(e,t,n,r,i,a){e.onBeforeRender(v,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(v,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=2):v.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(v,t,n,r,i,a)}function tt(e,t,n){t.isScene!==!0&&(t=ue);let r=V.get(e),i=h.state.lights,a=h.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ve:_e).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,Be),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return rt(e,s),u}else s.uniforms=Se.getUniforms(e),e.onBuild(n,s,v),e.onBeforeCompile(s,v),u=Se.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Te.uniform),rt(e,s),r.needsLights=ot(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Na.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function it(e,t,n,r,i){t.isScene!==!0&&(t=ue),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:se,c=(r.isMeshStandardMaterial?ve:_e).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(m=v.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,y=V.get(r),b=h.state.lights;if(L===!0&&(ae===!0||e!==w)){let t=e===w&&r.id===C;Te.setState(r,e,t)}let x=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===s?i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null?x=!0:y.envMap===c?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Te.numPlanes||y.numIntersection!==Te.numIntersection)?x=!0:y.vertexAlphas===l&&y.vertexTangents===u&&y.morphTargets===d&&y.morphNormals===f&&y.morphColors===p&&y.toneMapping===m?me.isWebGL2===!0&&y.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=r.version);let T=y.currentProgram;x===!0&&(T=tt(r,t,i));let E=!1,D=!1,O=!1,k=T.getUniforms(),A=y.uniforms;if(he.useProgram(T.program)&&(E=!0,D=!0,O=!0),r.id!==C&&(C=r.id,D=!0),E||w!==e){k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,le.setFromMatrixPosition(e.matrixWorld)),me.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),w!==e&&(w=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(me.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,H)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,H));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0&&me.isWebGL2===!0)&&Oe.update(i,n,T),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),D&&(k.setValue(B,`toneMappingExposure`,v.toneMappingExposure),y.needsLights&&at(A,O),a&&r.fog===!0&&Ce.refreshFogUniforms(A,a),Ce.refreshMaterialUniforms(A,r,F,P,oe),Na.upload(B,nt(y),A,H)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Na.upload(B,nt(y),A,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(me.isWebGL2){let n=e[t];Ne.update(n,T),Ne.bind(n,T)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return T}function at(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(e,t,n){V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=n;let r=V.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||pe.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){S=e,b=t,x=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=V.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?H.setupRenderTarget(e):s.__hasExternalTextures&&H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture):(he.bindFramebuffer(B.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=me.isWebGL2&&e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,T.copy(e.viewport),O.copy(e.scissor),k=e.scissorTest}else T.copy(ne).multiplyScalar(F).floor(),O.copy(re).multiplyScalar(F).floor(),k=ie;if(he.bindFramebuffer(B.FRAMEBUFFER,i)&&me.drawBuffers&&r&&he.drawBuffers(e,i),he.viewport(T),he.scissor(O),he.setScissorTest(k),a){let r=V.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=V.get(e.texture),i=t||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}C=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){he.bindFramebuffer(B.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&je.convert(s)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(pe.has(`EXT_color_buffer_half_float`)||me.isWebGL2&&pe.has(`EXT_color_buffer_float`));if(c!==1009&&je.convert(c)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(me.isWebGL2||pe.has(`OES_texture_float`)||pe.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,je.convert(s),je.convert(c),a)}finally{let e=S===null?null:V.get(S).__webglFramebuffer;he.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);H.setTexture2D(t,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,e.x,e.y,i,a),he.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=je.convert(n.format),s=je.convert(n.type);H.setTexture2D(n,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,n.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(v.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=je.convert(r.format),l=je.convert(r.type),u;if(r.isData3DTexture)H.setTexture3D(r,0),u=B.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)H.setTexture2DArray(r,0),u=B.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,r.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,r.unpackAlignment);let d=B.getParameter(B.UNPACK_ROW_LENGTH),f=B.getParameter(B.UNPACK_IMAGE_HEIGHT),p=B.getParameter(B.UNPACK_SKIP_PIXELS),m=B.getParameter(B.UNPACK_SKIP_ROWS),h=B.getParameter(B.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,g.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,g.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,e.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,e.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?B.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),B.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):B.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),B.pixelStorei(B.UNPACK_ROW_LENGTH,d),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,f),B.pixelStorei(B.UNPACK_SKIP_PIXELS,p),B.pixelStorei(B.UNPACK_SKIP_ROWS,m),B.pixelStorei(B.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&B.generateMipmap(u),he.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),he.unbindTexture()},this.resetState=function(){b=0,x=0,S=null,he.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=$e.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?ae:L}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?z:se}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},Ho=class extends Vo{};Ho.prototype.isWebGL1Renderer=!0;var Uo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new X(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Wo=class extends fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=pe,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=be()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=be()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=be()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ko=new K,qo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix4(e),this.setXYZ(t,Ko.x,Ko.y,Ko.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyNormalMatrix(e),this.setXYZ(t,Ko.x,Ko.y,Ko.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.transformDirection(e),this.setXYZ(t,Ko.x,Ko.y,Ko.z);return this}setX(e,t){return this.normalized&&(t=Be(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Be(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Be(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Be(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ze(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ze(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ze(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ze(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Be(t,this.array),n=Be(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Be(t,this.array),n=Be(n,this.array),r=Be(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Be(t,this.array),n=Be(n,this.array),r=Be(r,this.array),i=Be(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Bn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jo=new K,Yo=new lt,Xo=new lt,Zo=new K,Qo=new J,$o=new K,es=new Nt,ts=new J,ns=new Vt,rs=class extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=_,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gt),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nt),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,$o),this.boundingSphere.expandByPoint($o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(r),e.ray.intersectsSphere(es)!==!1&&(ts.copy(r).invert(),ns.copy(e.ray).applyMatrix4(ts),(this.boundingBox===null||ns.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ns)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Yo.fromBufferAttribute(r.attributes.skinIndex,e),Xo.fromBufferAttribute(r.attributes.skinWeight,e),Jo.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=Xo.getComponent(e);if(r!==0){let i=Yo.getComponent(e);Qo.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Zo.copy(Jo).applyMatrix4(Qo),r)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn(`THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151.`),this.applyBoneTransform(e,t)}},is=class extends fn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},as=class extends ct{constructor(e=null,t=1,n=1,r,i,a,o,s,c=x,l=x,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},os=new J,ss=new J,cs=class e{constructor(e=[],t=[]){this.uuid=be(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ss;os.multiplyMatrices(i,t[r]),os.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new as(t,e,e,M,k);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new is),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ls=class extends Bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new J,ds=new J,fs=[],ps=new gt,ms=new J,hs=new Q,gs=new Nt,_s=class extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ms)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),ps.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(ps)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),gs.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,us),ds.multiplyMatrices(n,us),hs.matrixWorld=ds,hs.raycast(e,fs);for(let e=0,n=fs.length;e<n;e++){let n=fs[e];n.instanceId=i,n.object=this,t.push(n)}fs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},vs=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ys=new K,bs=new K,xs=new J,Ss=new Vt,Cs=new Nt,ws=class extends fn{constructor(e=new Xn,t=new vs){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ys.fromBufferAttribute(t,e-1),bs.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ys.distanceTo(bs);e.setAttribute(`lineDistance`,new Z(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Cs.radius+=i,e.ray.intersectsSphere(Cs)===!1)return;xs.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(xs);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new K,l=new K,u=new K,d=new K,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),Ss.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),Ss.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},Ts=new K,Es=new K,Ds=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ts.fromBufferAttribute(t,e),Es.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ts.distanceTo(Es);e.setAttribute(`lineDistance`,new Z(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Os=class extends ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ks=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As=new J,js=new Vt,Ms=new Nt,Ns=new K,Ps=class extends fn{constructor(e=new Xn,t=new ks){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(r),Ms.radius+=i,e.ray.intersectsSphere(Ms)===!1)return;As.copy(r).invert(),js.copy(e.ray).applyMatrix4(As);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ns.fromBufferAttribute(l,n),Fs(Ns,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ns.fromBufferAttribute(l,a),Fs(Ns,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Fs(e,t,n,r,i,a,o){let s=js.distanceSqToPoint(e);if(s<n){let n=new K;js.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,object:o})}}var Is=class extends ct{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new K,r=[],i=[],a=[],o=new K,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(xe(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(xe(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rs=class extends Ls{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let n=t||new W,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zs=class extends Rs{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Bs(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Vs=new K,Hs=new Bs,Us=new Bs,Ws=new Bs,Gs=class extends Ls{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Vs.subVectors(r[0],r[1]).add(r[0]),c=Vs);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Vs.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Vs),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Hs.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Us.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ws.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Hs.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Us.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ws.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Hs.calc(s),Us.calc(s),Ws.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ks(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function qs(e,t){let n=1-e;return n*n*t}function Js(e,t){return 2*(1-e)*e*t}function Ys(e,t){return e*e*t}function Xs(e,t,n,r){return qs(e,t)+Js(e,n)+Ys(e,r)}function Zs(e,t){let n=1-e;return n*n*n*t}function Qs(e,t){let n=1-e;return 3*n*n*e*t}function $s(e,t){return 3*(1-e)*e*e*t}function ec(e,t){return e*e*e*t}function tc(e,t,n,r,i){return Zs(e,t)+Qs(e,n)+$s(e,r)+ec(e,i)}var nc=class extends Ls{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(tc(e,r.x,i.x,a.x,o.x),tc(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Ls{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(tc(e,r.x,i.x,a.x,o.x),tc(e,r.y,i.y,a.y,o.y),tc(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Ls{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Ls{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Ls{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Xs(e,r.x,i.x,a.x),Xs(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Ls{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Xs(e,r.x,i.x,a.x),Xs(e,r.y,i.y,a.y),Xs(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ks(o,s.x,c.x,l.x,u.x),Ks(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:zs,CatmullRomCurve3:Gs,CubicBezierCurve:nc,CubicBezierCurve3:rc,EllipseCurve:Rs,LineCurve:ic,LineCurve3:ac,QuadraticBezierCurve:oc,QuadraticBezierCurve3:sc,SplineCurve:cc}),uc=class extends Ls{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new lc[n.type]().fromJSON(n))}return this}},dc=class extends uc{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ic(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new oc(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nc(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cc([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Rs(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fc=class e extends Xn{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=xe(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new W,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`uv`,new Z(o,2)),this.setAttribute(`normal`,new Z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pc=class e extends fc{constructor(e=1,t=1,n=4,r=8){let i=new dc;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},mc=class e extends Xn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`normal`,new Z(o,3)),this.setAttribute(`uv`,new Z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hc=class e extends Xn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gc=class e extends hc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class extends dc{constructor(e){super(e),this.uuid=be(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dc().fromJSON(n))}return this}},vc={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yc(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=Ec(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return xc(a,o,n,s,c,p,0),o}};function yc(e,t,n,r,i){let a,o;if(i===Yc(e,t,n,r)>0)for(a=t;a<n;a+=r)o=Kc(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=Kc(a,e[a],e[a+1],o);return o&&Rc(o,o.next)&&(qc(o),o=o.next),o}function bc(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Rc(n,n.next)||Lc(n.prev,n,n.next)===0)){if(qc(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&jc(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;){if(c=e.prev,l=e.next,a?Cc(e,r,i,a):Sc(e)){t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),qc(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=wc(bc(e),t,n),xc(e,t,n,r,i,a,2)):o===2&&Tc(e,t,n,r,i,a):xc(bc(e),t,n,r,i,a,1);break}}}function Sc(e){let t=e.prev,n=e,r=e.next;if(Lc(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Fc(i,s,a,c,o,l,m.x,m.y)&&Lc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cc(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Lc(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=Nc(p,m,t,n,r),v=Nc(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Fc(s,u,c,d,l,f,y.x,y.y)&&Lc(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Fc(s,u,c,d,l,f,b.x,b.y)&&Lc(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Fc(s,u,c,d,l,f,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Fc(s,u,c,d,l,f,b.x,b.y)&&Lc(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wc(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!Rc(i,a)&&zc(i,r,r.next,a)&&Uc(i,a)&&Uc(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),qc(r),qc(r.next),r=e=a),r=r.next}while(r!==e);return bc(r)}function Tc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ic(o,e)){let s=Gc(o,e);o=bc(o,o.next),s=bc(s,s.next),xc(o,t,n,r,i,a,0),xc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ec(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=yc(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(Pc(l));for(i.sort(Dc),a=0;a<i.length;a++)n=Oc(i[a],n);return n}function Dc(e,t){return e.x-t.x}function Oc(e,t){let n=kc(e,t);if(!n)return t;let r=Gc(n,e);return bc(r,r.next),bc(n,n.next)}function kc(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&Fc(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),Uc(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&Ac(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function Ac(e,t){return Lc(e.prev,e,t.prev)<0&&Lc(t.next,e,e.next)<0}function jc(e,t,n,r){let i=e;do i.z===0&&(i.z=Nc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Mc(i)}function Mc(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function Nc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Pc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Fc(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ic(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Hc(e,t)&&(Uc(e,t)&&Uc(t,e)&&Wc(e,t)&&(Lc(e.prev,e,t.prev)||Lc(e,t.prev,t))||Rc(e,t)&&Lc(e.prev,e,e.next)>0&&Lc(t.prev,t,t.next)>0)}function Lc(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Rc(e,t){return e.x===t.x&&e.y===t.y}function zc(e,t,n,r){let i=Vc(Lc(e,t,n)),a=Vc(Lc(e,t,r)),o=Vc(Lc(n,r,e)),s=Vc(Lc(n,r,t));return!!(i!==a&&o!==s||i===0&&Bc(e,n,t)||a===0&&Bc(e,r,t)||o===0&&Bc(n,e,r)||s===0&&Bc(n,t,r))}function Bc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Vc(e){return e>0?1:e<0?-1:0}function Hc(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&zc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Uc(e,t){return Lc(e.prev,e,e.next)<0?Lc(e,t,e.next)>=0&&Lc(e,e.prev,t)>=0:Lc(e,t,e.prev)<0||Lc(e,e.next,t)<0}function Wc(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Gc(e,t){let n=new Jc(e.i,e.x,e.y),r=new Jc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Kc(e,t,n,r){let i=new Jc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function qc(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Jc(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Xc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Zc(e),Qc(n,e);let a=e.length;t.forEach(Zc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Qc(n,t[e]);let o=vc.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Zc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Qc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var $c=class e extends Xn{constructor(e=new _c([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`uv`,new Z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?el:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new K,b=new K,x=new K),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Xc.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Xc.isClockWise(t)&&(w[e]=t.reverse())}}let T=Xc.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(E[e],E[n],E[r]);let M=[],N,P=j.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);re(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);re(i.x,i.y,-n)}}}let F=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],P[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],P[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}ee(),te();function ee(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<k;e++){let n=T[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];ie(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];ie(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);I(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function I(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tl(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lc[i.type]().fromJSON(i)),new e(r,t.options)}},el={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function tl(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var nl=class e extends Xn{constructor(e=new _c([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`normal`,new Z(i,3)),this.setAttribute(`uv`,new Z(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Xc.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Xc.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Xc.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return rl(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function rl(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var il=class e extends Xn{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},al=class e extends Xn{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new K,u=new K,d=new K;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Z(o,3)),this.setAttribute(`normal`,new Z(s,3)),this.setAttribute(`uv`,new Z(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ol=class e extends Xn{constructor(e=new sc(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new W,l=new K,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new lc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},sl=class extends wr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cl=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends cl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ul(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fl(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function pl(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function ml(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push.apply(n,o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var hl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},gl=class extends hl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ne,endingEnd:ne}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case re:i=e,o=2*t-n;break;case ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case re:a=e,s=2*n-t;break;case ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_l=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case F:t=this.InterpolantFactoryMethodDiscrete;break;case ee:t=this.InterpolantFactoryMethodLinear;break;case te:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return F;case this.InterpolantFactoryMethodLinear:return ee;case this.InterpolantFactoryMethodSmooth:return te}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&dl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===te,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yl.prototype.TimeBufferType=Float32Array,yl.prototype.ValueBufferType=Float32Array,yl.prototype.DefaultInterpolation=ee;var bl=class extends yl{};bl.prototype.ValueTypeName=`bool`,bl.prototype.ValueBufferType=Array,bl.prototype.DefaultInterpolation=F,bl.prototype.InterpolantFactoryMethodLinear=void 0,bl.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends yl{};xl.prototype.ValueTypeName=`color`;var Sl=class extends yl{};Sl.prototype.ValueTypeName=`number`;var Cl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pt.slerpFlat(i,0,a,c-o,a,c,s);return i}},wl=class extends yl{InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};wl.prototype.ValueTypeName=`quaternion`,wl.prototype.DefaultInterpolation=ee,wl.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends yl{};Tl.prototype.ValueTypeName=`string`,Tl.prototype.ValueBufferType=Array,Tl.prototype.DefaultInterpolation=F,Tl.prototype.InterpolantFactoryMethodLinear=void 0,Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends yl{};El.prototype.ValueTypeName=`vector`;var Dl=class{constructor(e,t=-1,n,r=I){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=be(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(kl(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let e=0,r=n.length;e!==r;++e)t.push(yl.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=fl(o);o=pl(o,1,c),s=pl(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Sl(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];ml(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new Sl(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(El,a+`.position`,i,`pos`,r),n(wl,a+`.quaternion`,i,`rot`,r),n(El,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ol(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Sl;case`vector`:case`vector2`:case`vector3`:case`vector4`:return El;case`color`:return xl;case`quaternion`:return wl;case`bool`:case`boolean`:return bl;case`string`:return Tl}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function kl(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Ol(e.type);if(e.times===void 0){let t=[],n=[];ml(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var Al={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},jl=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},Ml=class{constructor(e){this.manager=e===void 0?jl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ml.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Nl={},Pl=class extends Error{constructor(e,t){super(e),this.response=t}},Fl=class extends Ml{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Al.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(Nl[e]!==void 0){Nl[e].push({onLoad:t,onProgress:n,onError:r});return}Nl[e]=[],Nl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Nl[e],r=t.body.getReader(),i=t.headers.get(`Content-Length`)||t.headers.get(`X-File-Size`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}})}}});return new Response(c)}throw new Pl(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===void 0)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Al.add(e,t);let n=Nl[e];delete Nl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Nl[e];if(n===void 0)throw this.manager.itemError(e),t;delete Nl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Il=class extends Ml{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Al.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=Ge(`img`);function s(){l(),Al.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},Ll=class extends Ml{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new as,o=new Fl(this.manager);return o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){if(r!==void 0)r(e);else{console.error(e);return}}n.image===void 0?n.data!==void 0&&(a.image.width=n.width,a.image.height=n.height,a.image.data=n.data):a.image=n.image,a.wrapS=n.wrapS===void 0?y:n.wrapS,a.wrapT=n.wrapT===void 0?y:n.wrapT,a.magFilter=n.magFilter===void 0?w:n.magFilter,a.minFilter=n.minFilter===void 0?w:n.minFilter,a.anisotropy=n.anisotropy===void 0?1:n.anisotropy,n.colorSpace===void 0?n.encoding!==void 0&&(a.encoding=n.encoding):a.colorSpace=n.colorSpace,n.flipY!==void 0&&(a.flipY=n.flipY),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.mipmaps!==void 0&&(a.mipmaps=n.mipmaps,a.minFilter=E),n.mipmapCount===1&&(a.minFilter=w),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),a.needsUpdate=!0,t&&t(a,n)},n,r),a}},Rl=class extends Ml{constructor(e){super(e)}load(e,t,n,r){let i=new ct,a=new Il(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},zl=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Bl=class extends zl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vl=new J,Hl=new K,Ul=new K,Wl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hl),Ul.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ul),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gl=class extends Wl{constructor(){super(new Er(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ye*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Kl=class extends zl{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ql=new J,Jl=new K,Yl=new K,Xl=class extends Wl{constructor(){super(new Er(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new W(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Jl.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jl),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),r.makeTranslation(-Jl.x,-Jl.y,-Jl.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql)}},Zl=class extends zl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ql=class extends Wl{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$l=class extends zl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},eu=class{static decodeText(e){if(typeof TextDecoder<`u`)return new TextDecoder().decode(e);let t=``;for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tu=class extends Ml{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Al.get(e);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{t&&t(n),i.manager.itemEnd(e)}).catch(e=>{r&&r(e)});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Al.add(e,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Al.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)});Al.add(e,s),i.manager.itemStart(e)}},nu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ru(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ru();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ru(){return(typeof performance>`u`?Date:performance).now()}var iu=`\\[\\]\\.:\\/`,au=RegExp(`[\\[\\]\\.:\\/]`,`g`),ou=`[^\\[\\]\\.:\\/]`,su=`[^`+iu.replace(`\\.`,``)+`]`,cu=`((?:WC+[\\/:])*)`.replace(`WC`,ou),lu=`(WCOD+)?`.replace(`WCOD`,su),uu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ou),du=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ou),fu=RegExp(`^`+cu+lu+uu+du+`$`),pu=[`material`,`materials`,`bones`,`map`],mu=class{constructor(e,t,n){let r=n||hu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(au,``)}static parseTrackName(e){let t=fu.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hu.Composite=mu,hu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hu.prototype.GetterByBindingType=[hu.prototype._getValue_direct,hu.prototype._getValue_array,hu.prototype._getValue_arrayElement,hu.prototype._getValue_toArray],hu.prototype.SetterByBindingTypeAndVersioning=[[hu.prototype._setValue_direct,hu.prototype._setValue_direct_setNeedsUpdate,hu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hu.prototype._setValue_array,hu.prototype._setValue_array_setNeedsUpdate,hu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hu.prototype._setValue_arrayElement,hu.prototype._setValue_arrayElement_setNeedsUpdate,hu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hu.prototype._setValue_fromArray,hu.prototype._setValue_fromArray_setNeedsUpdate,hu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gu=class{constructor(e,t,n=0,r=1/0){this.ray=new Vt(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Zt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}intersectObject(e,t=!0,n=[]){return vu(e,this,n,t),n.sort(_u),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)vu(e[r],this,n,t);return n.sort(_u),n}};function _u(e,t){return e.distance-t.distance}function vu(e,t,n,r){if(e.layers.test(t.layers)&&e.raycast(t,n),r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)vu(r[e],t,n,!0)}}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`160`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`160`);var yu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},bu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},xu=new Zr(-1,1,1,-1,0,1),Su=new class extends Xn{constructor(){super(),this.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Z([0,2,0,0,2,0],2))}},Cu=class{constructor(e){this._mesh=new Q(Su,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},wu=class extends bu{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof wr?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xr.clone(e.uniforms),this.material=new wr({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Cu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Tu=class extends bu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Eu=class extends bu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Du=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:A}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wu(yu),this.copyPass.material.blending=0,this.clock=new nu}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Tu!==void 0&&(r instanceof Tu?n=!0:r instanceof Eu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ou=class extends bu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ku={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Au=class e extends bu{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new X(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dt(i,a,{type:A}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new dt(i,a,{type:A});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new dt(i,a,{type:A});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=ku;this.highPassUniforms=xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wr({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=yu;this.copyUniforms=xr.clone(l.uniforms),this.blendMaterial=new wr({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new X,this.oldClearAlpha=1,this.basic=new Mn,this.fsQuad=new Cu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new wr({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new wr({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Au.BlurDirectionX=new W(1,0),Au.BlurDirectionY=new W(0,1);var ju={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Mu=class extends bu{constructor(){super();let e=ju;this.uniforms=xr.clone(e.uniforms),this.material=new sl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Cu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6&&(this.material.defines.AGX_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Nu={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new W(1/1024,1/512)}},vertexShader:`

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
	`},Pu=`
vec3 coastalPanoramaCoordinates(vec3 direction,float rotation,float horizon) {
  float u=.5+atan(direction.x,-direction.z)/6.28318530718*2.0+rotation;
  float v=asin(clamp(direction.y,-1.,1.))/3.14159265359*2.5+1.-horizon;
  float edge=smoothstep(.005,.045,u)*(1.-smoothstep(.955,.995,u));
  return vec3(clamp(u,.005,.995),clamp(v,.005,.995),edge);
}
`,Fu=Pu+`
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
`,Iu=class extends Ll{constructor(e){super(e),this.type=A}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.RGBELoader: Read Error: `+(t||``));case 2:throw Error(`THREE.RGBELoader: Write Error: `+(t||``));case 3:throw Error(`THREE.RGBELoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.RGBELoader: Memory Error: `+(t||``))}},n=function(e,t,n){t=t||1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;){if(c.string+=l+`
`,l.charAt(0)===`#`){c.comments+=l+`
`;continue}if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break}return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Ln.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Ln.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Ln.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Ln.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case k:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=k;break;case A:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=A;break;default:throw Error(`THREE.RGBELoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p}}setDataType(e){return this.type=e,this}load(e,t,n,r){function i(e,n){switch(e.type){case k:case A:e.colorSpace=se,e.minFilter=w,e.magFilter=w,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,n)}return super.load(e,i,n,r)}},Lu=`#f7a28d`,Ru=`#7995bd`,zu=`#a3a0ad`,Bu=new K(-.35,.1,-.93).normalize();function Vu(e,t=!1){if(![`low`,`balanced`,`high`].includes(e))throw RangeError(`Unknown rendering quality: ${e}`);return{preset:e,maxDpr:e===`high`?2:e===`balanced`?1.5:1,pixelBudget:t?28e5:4e6,bloom:e===`high`,shadowSize:e===`low`?512:t||e===`balanced`?1024:2048}}function Hu(){let e=new Uint8Array(65536),t=4327;for(let n=0;n<16384;n++){t=Math.imul(t,1664525)+1013904223>>>0;let r=t>>>24;e.set([r,r,r,255],n*4)}let n=new as(e,128,128,M);return n.wrapS=n.wrapT=v,n.minFilter=n.magFilter=w,n.needsUpdate=!0,n}function Uu(e){let t={uTime:{value:0},uDistrict:{value:0},uSun:{value:Bu},uHorizon:{value:new X(Lu)},uZenith:{value:new X(Ru)},uNoise:{value:Hu()},uPanorama:{value:null},uPanoramaMix:{value:0},uPanoramaRotation:{value:0},uPanoramaHorizon:{value:.5}},n=new wr({side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:t,vertexShader:`varying vec3 vDirection;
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
      ${Pu}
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
      }`}),r=new Q(new il(800,40,20),n);return r.name=`coastalAtmosphere`,r.frustumCulled=!1,r.renderOrder=-100,e.add(r),{dome:r,uniforms:t}}function Wu(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#354767`),n.addColorStop(.33,Ru),n.addColorStop(.5,Lu),n.addColorStop(.58,`#5d7d88`),n.addColorStop(1,`#152c3b`),t.fillStyle=n,t.fillRect(0,0,256,128);let r=t.createRadialGradient(51,60,1,51,60,22);r.addColorStop(0,`rgba(255,228,178,1)`),r.addColorStop(.2,`rgba(255,202,153,.9)`),r.addColorStop(1,`rgba(255,170,128,0)`),t.fillStyle=r,t.fillRect(20,25,65,65);let i=new Is(e);return i.colorSpace=z,i.mapping=303,i}var Gu={name:`CoastalGrade`,uniforms:{tDiffuse:{value:null},uAspect:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float uAspect;varying vec2 vUv;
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
    }`};function Ku(e,t,n,{lowfx:r=!1,touchScreen:i=!1,width:a,height:o,qualityPreset:s=`high`}){let c=!r&&!i&&e.capabilities.isWebGL2?Math.min(2,e.capabilities.maxSamples):0,l=new Du(e,c?new dt(a,o,{type:A,samples:c,depthBuffer:!0}):void 0),u=new Ou(t,n);l.addPass(u);let d=new Au(new W(a,o),.16,.46,1.38);d.enabled=Vu(s,i).bloom;let f=[d.renderTargetBright,...d.renderTargetsHorizontal,...d.renderTargetsVertical];for(let e of f)e.depthBuffer=!1,e.stencilBuffer=!1;l.addPass(d);let p=new wu(Gu);l.addPass(p);let m=new Mu;l.addPass(m);let h=new wu(Nu);h.enabled=c===0,l.addPass(h);let g=new Map([[u,`RenderPass`],[d,`UnrealBloomPass`],[p,`CoastalGrade`],[m,`OutputPass`],[h,`FXAA`]]);function _(){let t=[l.renderTarget1,l.renderTarget2,...f].map((e,t)=>({name:t<2?`composer-${t+1}`:e.texture.name,width:e.width,height:e.height,type:e.texture.type,samples:e.samples,active:!r&&(t<2||d.enabled),role:t<2?`scene`:`bloom`,depthBuffer:e.depthBuffer,stencilBuffer:e.stencilBuffer,estimatedColorTextureBytes:e.width*e.height*(e.texture.type===1016?8:e.texture.type===1015?16:4)}));return{active:!r,antialias:r?`native`:c?`MSAA2`:`FXAA`,passOrder:l.passes.map(e=>g.get(e)||e.constructor.name),enabledPasses:r?[]:l.passes.filter(e=>e.enabled).map(e=>g.get(e)||e.constructor.name),outputColorSpace:e.outputColorSpace,toneMapping:e.toneMapping,exposure:e.toneMappingExposure,targets:t,estimatedColorTextureBytes:t.reduce((e,t)=>e+t.estimatedColorTextureBytes,0),estimatedActiveColorTextureBytes:t.filter(e=>e.active).reduce((e,t)=>e+t.estimatedColorTextureBytes,0)}}function v(e){let t=Vu(e,i).bloom;if(d.enabled&&!t)for(let e of f)e.dispose();d.enabled=t}return{composer:l,bloom:d,grade:p,fxaa:h,msaaSamples:c,postprocessing:_,setQualityPreset:v}}function qu(e){let t=matchMedia(`(hover: none), (pointer: coarse)`).matches,n=new URLSearchParams(location.search),r=n.has(`lowfx`),i=n.get(`quality`),a=Vu([`low`,`balanced`,`high`].includes(i)?i:r?`low`:t?`balanced`:`high`,t),o=new Vo({antialias:r,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),s=()=>Math.min(window.devicePixelRatio||1,a.maxDpr,Math.sqrt(a.pixelBudget/(innerWidth*innerHeight))),c=s(),l=c;o.setPixelRatio(l),o.setSize(innerWidth,innerHeight),o.outputColorSpace=z,o.toneMapping=4,o.toneMappingExposure=1.03,o.shadowMap.enabled=!0,o.shadowMap.type=2,e.appendChild(o.domElement);let u=new Wo;u.background=new X(Lu),u.fog=new Uo(zu,.0022),u.environment=Wu();let d=new Promise(e=>new Iu().load(`./textures/coast/dusk-light.hdr`,t=>{let n=new li(o),r=n.fromEquirectangular(t);u.environment=r.texture,t.dispose(),n.dispose(),document.documentElement.dataset.coastalLighting=`ready`,e(!0)},void 0,()=>{document.documentElement.dataset.coastalLighting=`fallback`,e(!1)}));document.documentElement.dataset.coastalLighting=`loading`;let f=new Er(50,innerWidth/innerHeight,.1,1200);f.position.set(-8,5,16);let p=Uu(u),m=new Bl(11125725,2702648,.38);u.add(m);let h=new $l(16767917,3);h.position.set(-36,22,-50),h.castShadow=!0,h.shadow.mapSize.set(a.shadowSize,a.shadowSize),Object.assign(h.shadow.camera,{near:1,far:170,left:-15,right:15,top:22,bottom:-18}),h.shadow.bias=-8e-5,h.shadow.normalBias=.008,u.add(h,h.target);let g=new $l(16762021,.65);g.position.set(25,18,-35),u.add(g);let _=new $l(13032703,1.25);_.position.set(18,14,35),u.add(_);let y=Ku(o,u,f,{lowfx:r,touchScreen:t,width:innerWidth,height:innerHeight,qualityPreset:a.preset}),{composer:b,grade:x,fxaa:S,msaaSamples:C,postprocessing:w}=y,T={sunDirection:Bu,waterHorizon:new X(Lu),waterZenith:new X(Ru),texture:null,texelSize:new W(1/1774,1/887),panoramaMapping:{rotation:0,horizon:.64,strength:.96}},E=0,D=0,O=0,k=performance.now();function A(e=(performance.now()-k)/1e3,t=f.position.x){p.uniforms.uTime.value=e,E+=(D-E)*.025,p.uniforms.uDistrict.value=E,p.dome.position.copy(f.position);let n=Math.round(t*16)/16;h.target.position.set(n,-3.5,0),h.position.set(n-36,22,-50),u.fog.density=.0022+E*35e-5}function j(e){D=Ve.clamp((Number(e)||0)/3,0,1)}function M(e,{rotation:t=0,horizon:n=.64,strength:r=.96}={}){return new Promise(i=>new Rl().load(e,e=>{e.colorSpace=z,e.wrapS=v,e.mapping=303,T.texture=e,T.texelSize.set(1/e.image.width,1/e.image.height),Object.assign(T.panoramaMapping,{rotation:t,horizon:n,strength:r}),e.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy()),p.uniforms.uPanorama.value=e,p.uniforms.uPanoramaMix.value=r,p.uniforms.uPanoramaRotation.value=t,p.uniforms.uPanoramaHorizon.value=n,i(!0)},void 0,()=>i(!1)))}function N(){let e=innerWidth,t=innerHeight;c=s(),l=c,o.setPixelRatio(l),f.aspect=e/t,f.updateProjectionMatrix(),o.setSize(e,t),b.setPixelRatio(1),b.setSize(o.domElement.width,o.domElement.height),S.material.uniforms.resolution.value.set(1/o.domElement.width,1/o.domElement.height),x.material.uniforms.uAspect.value=e/t}function P(){return{preset:a.preset,pixelRatio:l,maxPixelRatio:c,touch:t,lowfx:r,antialias:r?`native`:C?`MSAA2`:`FXAA`,pixelBudget:a.pixelBudget,bloom:y.bloom.enabled,shadowSize:h.shadow.mapSize.x,adaptive:!1,preserveDrawingBuffer:o.getContextAttributes().preserveDrawingBuffer,viewportSize:[innerWidth,innerHeight],canvasSize:[o.domElement.width,o.domElement.height],targetSize:[b.readBuffer.width,b.readBuffer.height]}}function F(e){let n=Vu(e,t);return n.preset===a.preset?P():(a=n,y.setQualityPreset(e),h.shadow.mapSize.x!==a.shadowSize&&(h.shadow.map?.dispose(),h.shadow.map=null,h.shadow.mapSize.set(a.shadowSize,a.shadowSize),o.shadowMap.needsUpdate=!0),N(),P())}N(),addEventListener(`resize`,N);let ee=M(`./sky/coastal-dusk.webp`,{strength:.74});o.info.autoReset=!1,u.onAfterRender=()=>{O=o.info.render.calls};function te(){A(),o.info.reset(),r?o.render(u,f):b.render()}return{renderer:o,scene:u,camera:f,composer:b,key:h,ambient:m,rim:g,fill:_,render:te,ready:Promise.all([d,ee]),calls:()=>O,callsTotal:()=>o.info.render.calls,updateAtmosphere:A,setDistrict:j,setPanorama:M,coastalSky:T,postprocessing:w,setQualityPreset:F,quality:P,palette:{sunDirection:Bu,horizon:T.waterHorizon,zenith:T.waterZenith}}}var Ju=1/120,Yu=9.81,Xu=1.3402,Zu=1.3435,Qu=.22,$u=(e,t,n)=>Math.max(t,Math.min(n,e)),ed=e=>Math.atan2(Math.sin(e),Math.cos(e));function td(e,t){if(!e.mv)return{x:e.bx??e.x,vx:0,ax:0};let n=t*e.mvSpd+e.mvPh;return{x:e.bx+Math.sin(n)*e.mv,vx:Math.cos(n)*e.mv*e.mvSpd,ax:-Math.sin(n)*e.mv*e.mvSpd**2}}function nd(e,t,n=3.3){let r=td(e,t);return{x:r.x+n*Math.sin(e.theta),y:e.py-n*Math.cos(e.theta),vx:r.vx+n*e.omega*Math.cos(e.theta),vy:n*e.omega*Math.sin(e.theta)}}function rd(e,t,n,r=Yu,i=3.3){let a=td(e,n);e.omega+=(-(r*Math.sin(e.theta)+a.ax*Math.cos(e.theta))/i-.012*e.omega)*t,e.theta+=e.omega*t,e.x=td(e,n+t).x}function id(e,t,n,r=3.3){let i=nd(e,n,r),a=t.length;return{x:i.x+a*Math.sin(t.angle),y:i.y-a*Math.cos(t.angle),vx:i.vx+a*t.omega*Math.cos(t.angle)+(t.lengthV||0)*Math.sin(t.angle),vy:i.vy+a*t.omega*Math.sin(t.angle)-(t.lengthV||0)*Math.cos(t.angle)}}function ad(e,t,n,r,i,a,o){let[s,c,l,u,d,f]=e,p=Qu,m=s-l,h=n.inertiaStart===void 0?n.inertia||0:n.inertiaStart+(n.inertiaRate||0)*(r-n.inertiaTime),g=1.22*o**2,_=1*d**2+h,v=1*o*d*Math.cos(m),y=td(t,r),b=n.restLength||1.3402,x={x:o*c*Math.cos(s),y:o*c*Math.sin(s)},S={x:x.x+d*u*Math.cos(l)+f*Math.sin(l),y:x.y+d*u*Math.sin(l)-f*Math.cos(l)},C=.5*p*(x.x**2+x.y**2)+.5*(S.x**2+S.y**2)+1.22*a*o*(1-Math.cos(s))+1*a*(b-d*Math.cos(l)),w=a*(1.22*o+1*b)*(1-Math.cos(.75)),T=b-i*$u((w-C)/(w*.35),0,1)*.28*(.5+.5*Math.tanh((s+c*.12)*c/(s*s+c*c*(o+b)/a+1e-6)*6)),E=n.fixedLength?0:$u(120*(T-d)-18*f,-4,4),D=$u(6*ed(s-l)+.65*(c-u),-6,6),O=-D-.004*g*c,k=D-.004*_*u+(n.postureTorque||0),A=O-1*o*d*Math.sin(m)*u**2-2*o*f*u*Math.cos(m)+1*o*E*Math.sin(m)-1.22*a*o*Math.sin(s)-1.22*o*Math.cos(s)*y.ax,j=k-(n.inertiaRate||0)*u+1*o*d*Math.sin(m)*c**2-2*d*f*u-1*a*d*Math.sin(l)-1*d*Math.cos(l)*y.ax,M=g*_-v*v;return[c,(A*_-j*v)/M,u,(j*g-A*v)/M,f,E]}function od(e,t,n,r,i=0,a=Yu,o=3.3){let s=[e.theta,e.omega,t.angle,t.omega,t.length,t.lengthV||0],c=(e,t,n)=>e.map((e,r)=>e+t[r]*n),l=ad(s,e,t,r,i,a,o),u=ad(c(s,l,n/2),e,t,r+n/2,i,a,o),d=ad(c(s,u,n/2),e,t,r+n/2,i,a,o),f=ad(c(s,d,n),e,t,r+n,i,a,o),p=s.map((e,t)=>e+n*(l[t]+2*u[t]+2*d[t]+f[t])/6);[e.theta,e.omega,t.angle,t.omega,t.length,t.lengthV]=p,e.x=td(e,r+n).x}function sd(e,t,n,r,i=3.3){let a=nd(e,r,i),o=td(e,r);return .5*Qu*((a.vx-o.vx)**2+a.vy**2)+.5*((n.x-o.vx)**2+n.y**2)}function cd(e,t,n,r,i=3.3,a=null){let o=nd(e,r,i),s=td(e,r),c=t.x-o.x,l=t.y-o.y,u={length:Math.hypot(c,l),lengthV:0,angle:Math.atan2(c,-l),omega:0},d=u.length,f=Math.cos(e.theta-u.angle),p=Math.max(0,a?.inertia||0),m=p&&a.momentum||0;u.inertia=p;let h=1.22*i**2,g=1*d**2+p,_=1*i*d*f,v={x:o.vx-s.vx,y:o.vy},y={x:n.x-s.vx,y:n.y},b=i*(Math.cos(e.theta)*(Qu*v.x+1*y.x)+Math.sin(e.theta)*(Qu*v.y+1*y.y)),x=1*d*(Math.cos(u.angle)*y.x+Math.sin(u.angle)*y.y)+m,S=h*g-_*_,C=sd(e,u,n,r,i)+(p?m*m/(2*p):0);e.omega=(b*g-x*_)/S,u.omega=(x*h-b*_)/S;let w=id(e,u,r,i),T=sd(e,u,{x:w.vx,y:w.vy},r,i)+.5*p*u.omega**2;return{body:u,velocity:{x:w.vx,y:w.vy},angularMomentum:p*u.omega,beforeEnergy:C,afterEnergy:T,displacement:Math.hypot(w.x-t.x,w.y-t.y),radialLoss:C-T}}function ld(e,t,n,r=0,i=1){let a=t.x-e.x,o=t.y-e.y,s=Math.hypot(a,o),c=Math.atan2(a,-o),l=s?((n.x-e.vx)*a+(n.y-e.vy)*o)/s:1/0;return{radius:s,angle:c,radialSpeed:l,reachable:s>=(r<4?1.3002:1.337)*i-1e-7&&s<=1.3435*i+1e-7&&o<-.72&&Math.abs(c)<.72&&l>-1.1&&l<12.5}}function ud(e,t,n=0,r=1,i=!1){return!(t>(n<4?.25:i?.115:.14)+1e-8||n<4&&t>.12&&e>1.3202*r+1e-7||n<4&&t>.2&&e>1.3102*r+1e-7)}function dd(e=null,t=0){let n=e?.type||`swing`,r=$u(t,0,1),i=n===`monkey`,a=i?2.6+.15*r:1.95+.35*r;return{type:n,minAir:a,responsiveAir:i?a:a-.35*r,maxAir:a+.18,preferredAir:a+.025,maxImpulse:i?17:14,maxSideImpulse:i?14:12,maxVy:i?15:13,minGrip:i?.28:.2,loadTime:.025,effort:r}}function fd({com:e,velocity:t,target:n,time:r,charge:i=1,skill:a=0,wind:o=0,gravity:s=Yu,scale:c=1,attitudeAngle:l=0,encounter:u=null,effort:d=0}){let f=dd(u,d),p={...n},m=null;for(let n=1;n<=Math.ceil(f.maxAir/Ju);n++){rd(p,Ju,r+(n-1)*Ju,s);let i=n*Ju;if(i<f.responsiveAir)continue;let d=nd(p,r+i);for(let n of[-.32,-.16,0,.16,.32]){let r=Xu*c,p={x:d.x+r*Math.sin(n),y:d.y-r*Math.cos(n)},h=(p.x-e.x-.5*o*i*i)/i,g=(p.y-e.y+.5*s*i*i)/i,_={x:h-t.x,y:g-t.y},v=Math.hypot(_.x,_.y);if(v>f.maxImpulse||Math.abs(_.x)>f.maxSideImpulse||_.y<-3||h<.2-.15*f.effort||h>10||g<1.2||g>f.maxVy)continue;let y=ld(d,p,{x:h+o*i,y:g-s*i},a,c);if(!y.reachable)continue;let b=Math.atan2(Math.sin(n-l),Math.cos(n-l))/i;if(Math.abs(b)>3)continue;let x=u?.ringCenter,S=x?Math.abs(o)<1e-8?(x.x-e.x)/h:(Math.sqrt(Math.max(0,h*h+2*o*(x.x-e.x)))-h)/o:0,C=x&&S>0&&S<i?Math.abs(e.y+g*S-.5*s*S*S-x.y):0,w=i>=f.minAir,T=v*.25+Math.abs(i-f.preferredAir)*2+Math.abs(y.radialSpeed)*.15+Math.abs(n)*.12+C*.8;(!m||w&&!m.preferred||w===m.preferred&&T<m.cost)&&(m={preferred:w,durationFallback:!w,requestedAir:f.minAir,duration:i,vx:h,vy:g,impulse:v,impulseVector:_,angularVelocity:b,cost:T,reach:y,target:d,ringPredictedError:C,encounter:f.type,launchPower:f.type===`monkey`?1:f.effort,launchMode:f.type===`monkey`?`monkey`:f.effort>.5?`charged`:`tap`,effort:f.effort,quality:Math.abs(y.radialSpeed)<3.5?`perfect`:`good`})}}return m}function pd(e,t,n,r=0,i=3.3){let a=-(1*((i*Math.cos(e.theta)+t.length*Math.cos(t.angle))*n.x+(i*Math.sin(e.theta)+t.length*Math.sin(t.angle))*n.y)+r)/(Qu*i**2);return e.omega+=a,a}var md=[.35363352,.31256221,.25993701,.22654243,.17690943];function hd(e=0,t=1){let n=$u(e,0,1)*4,r=Math.min(3,Math.floor(n)),i=n-r,a=md.slice(1).map((e,t)=>e-md[t]),o=e=>e===0?a[0]:e===4?a[3]:2*a[e-1]*a[e]/(a[e-1]+a[e]),s=2*i*i*i-3*i*i+1,c=i*i*i-2*i*i+i,l=-2*i*i*i+3*i*i,u=i*i*i-i*i;return(s*md[r]+c*o(r)+l*md[r+1]+u*o(r+1))*t*t}var gd=[.3326656118,.2842938051,.2396667845,.1907317739,.1399817644],_d={layout:.2653323585,twist:.3065070996,pike:.1807409705,corkscrew:.254953867},vd=[[0,.35201972777],[.25/2.3,.299034830551],[.5/2.3,.260989878365],[.85/2.3,.260738661517],[1.2/2.3,.26188562231],[1.7/2.3,.287785444837],[2.05/2.3,.349845392296],[1,.349226744838]];function yd(e,t=1){let n=$u(e?.opening??1,0,1),r=$u(e?.fold||0,0,1),i=e?.type,a=Math.min(3,Math.floor(r*4)),o=r*4-a,s=i===`tuck`?gd[a]+(gd[a+1]-gd[a])*o:i===`star`?.19718848+.14321666*Math.sin(e.twist||0)**2:_d[i]??.35363352,c=$u((e?.flightT||0)/Math.max(.01,e?.duration||1),0,1),l=vd[vd.length-1][1];for(let e=1;e<vd.length;e++)if(c<=vd[e][0]){let t=vd[e-1],n=vd[e],r=$u((c-t[0])/(n[0]-t[0]),0,1),i=r*r*(3-2*r);l=t[1]+(n[1]-t[1])*i;break}return(s*(1-n)+l*n)*t*t}function bd(e,t,n,r,i,a,o=0){let s=$u((e.theta+.75)/.9,0,1),c=a?s*s*(3-2*s)*$u(e.omega/.5,0,1):0,l=-.65*c;return{effort:c,torque:$u((ed(t.angle-n)+l)*5.5+(t.omega-r/i)*1.4,-2.4,2.4)}}function xd(e,t=1){let n=e.length/t,r=.5302,i=.845,a=(n*n+r*r-i*i)/(2*n*r),o=$u((1.14-n)/.11,0,1),s=.115+.04*o*o*(3-2*o);return Math.max(.08,Math.acos($u(a,-1,1))-s)}function Sd(e,t,n,r,{attitude:i,momentum:a,drive:o=0,holding:s=!1,scale:c=1,tuck:l=0}){let u=hd(l,c),d=t.previousInertia||t.inertia||u;t.initialGripOffset===void 0&&(t.initialGripOffset=Math.min(.25,Math.abs(ed(i-t.angle))));let f=e=>Math.abs(ed(e.attitude-e.body.angle))-xd(e.body,c),p=c=>{let l={...e},f={...t,inertia:0,inertiaStart:void 0,inertiaRate:0,fixedLength:!1,braced:!1},{torque:p,effort:m}=bd(l,f,i,a,d,s);f.postureTorque=-p,od(l,f,c,r,o);let h=a+p*c;return{bar:l,body:f,attitude:i+h/(d+(u-d)*c/n)*c,momentum:h,effort:m,braced:!1}},m=n=>(Object.assign(e,n.bar),Object.assign(t,n.body),t.previousInertia=u,{attitude:n.attitude,momentum:n.momentum,effort:n.effort,braced:n.braced}),h=(e,t,n,r,i,a,o)=>{t.fixedLength=!0,t.lengthV=0,t.postureTorque=0,t.inertiaStart=o,t.inertiaTime=a,t.inertiaRate=i?(u-o)/i:0,t.inertia=u;let s=t.angle;return i>1e-10&&od(e,t,i,a,0),t.braced=!0,{bar:e,body:t,attitude:n+t.angle-s,momentum:u*t.omega,effort:0,braced:!0}},g={body:t,attitude:i},_=1e-5*c,v=(xd({...t,length:t.length+_},c)-xd({...t,length:t.length-_},c))/(2*_),y=ed(i-t.angle),b=Math.sign(y)*(a/d-t.omega)-v*(t.lengthV||0),x=f(g)>-.002&&b>0,S=[];for(let e=1;e<=8;e++)S.push(p(n*e/8));let C=S.findIndex(e=>f(e)>0),w=S[7];if(!x&&C<0)return m(w);if(t.braced)return m(h({...e},{...t},i,a,n,r,d));let T=0,E=x?0:n*(C+1)/8;if(x||(T=n*C/8),!x)for(let e=0;e<18;e++){let e=(T+E)/2;f(p(e))<=-1e-8?T=e:E=e}let D=p(T),O=d+(u-d)*T/n,k=id(D.bar,D.body,r+T),A=cd(D.bar,k,{x:k.vx,y:k.vy},r+T,3.3,{inertia:O,momentum:D.momentum});return Object.assign(D.body,A.body,{restLength:t.restLength,initialGripOffset:t.initialGripOffset,stopCount:(t.stopCount||0)+1,stopEnergyGain:Math.max(t.stopEnergyGain||-1/0,A.afterEnergy-A.beforeEnergy)}),m(h(D.bar,D.body,D.attitude,A.angularMomentum,n-T,r+T,O))}function Cd(e,t,n){let r=n.x-n.width/2,i=n.x+n.width/2,a=n.y,o=n=>Math.max(0,(t.y+Math.sqrt(Math.max(0,t.y*t.y+2*Yu*(e.y-n))))/Yu),s=o(a+1.45),c=o(a-1.45),l=e.x+t.x*s,u=e.x+t.x*c,d=Math.min(l,u),f=Math.max(l,u),p=Math.max(r-f-1.45,d-i-1.45);return{clear:p>=0,margin:p,first:s,last:c,span:[d,f]}}function wd(e,t,n=-8.35){let r=Math.max(0,t),i=n-.3,a=e.position.y-i,o=e.velocity.y+7*a,s=Math.exp(-7*r),c=e.angle+ed(.2-e.angle),l=e.angle-c,u=e.omega+6*l,d=Math.exp(-6*r),f=e.twist||0,p=f+ed(-f),m=f-p,h=(e.twistRate||0)+6*m;return{x:e.position.x+e.velocity.x*(1-Math.exp(-4*r))/4,y:i+(a+o*r)*s,vx:e.velocity.x*Math.exp(-4*r),vy:(o-7*(a+o*r))*s,angle:c+(l+u*r)*d,omega:(u-6*(l+u*r))*d,twist:p+(m+h*r)*d,twistRate:(h-6*(m+h*r))*d}}function Td({loadModule:e,compileActor:t=async()=>{},yieldControl:n=()=>new Promise(e=>setTimeout(e,0)),onState:r=()=>{},activate:i}){let a=new Map,o=new Map,s,c=null,l=0,u={phase:`idle`,selectedCharacter:null,preparedCharacter:null,pendingPlay:!1,characterAssets:null,progress:0,error:null},d=e=>{u={...u,...e},r({...u})},f=e=>c?.intent.character===e,p=(e,t)=>{f(e)&&d(t)};async function m(r){if(a.has(r))return a.get(r);if(o.has(r))return o.get(r);let i=(async()=>{p(r,{phase:`module`,progress:.05});let i=await(s??(s=e()));p(r,{phase:`textures`,progress:.12});let o=await i.prepareCharacterSurfaces([r],{retryFailed:!0});if(p(r,{characterAssets:o}),o.loaded!==o.expected||o.failed?.length)throw Error(`Selected character textures unavailable`);p(r,{phase:`building`,progress:.35});let c=await i.createHeroAsync(r,{yieldControl:n,onProgress:e=>p(r,{phase:`building`,progress:.35+.45*Math.max(0,Math.min(1,e.progress||0))})});p(r,{phase:`compiling`,progress:.85}),await t(c,i,n);let l={actor:c,module:i,assets:o};return a.set(r,l),l})();o.set(r,i);try{return await i}catch(e){throw o.delete(r),s=null,e}}function h(e){let t=JSON.stringify(e);if(c?.key===t)return c.promise;let n=++l;c={key:t,token:n,intent:{...e},promise:null},d({phase:`module`,selectedCharacter:e.character,preparedCharacter:null,pendingPlay:!0,characterAssets:null,progress:0,error:null});let r=m(e.character).then(t=>c?.token===n?(i(t,{...e}),c=null,d({phase:`ready`,selectedCharacter:e.character,preparedCharacter:e.character,pendingPlay:!1,characterAssets:t.assets,progress:1,error:null}),t):null).catch(e=>(c?.token===n&&(c=null,d({phase:`error`,pendingPlay:!1,progress:0,error:e.message})),null));return c?.token===n&&(c.promise=r),r}function g(){l++,c=null,d({phase:`idle`,pendingPlay:!1,progress:0,error:null})}return{request:h,cancel:g,whenReady:()=>c?.promise||Promise.resolve(null),snapshot:()=>({...u}),preparedCount:()=>a.size}}var Ed=2*Math.PI,Dd=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Od=e=>(e%1+1)%1,kd=e=>{let t=Dd(e);return t*t*(3-2*t)},Ad=Object.freeze([.12,.42]),jd=Object.freeze([.24,.32]),Md=Object.freeze([.12,.36]),Nd=Object.freeze([.24,.3]),Pd=e=>e.encounter?.type===`monkey`&&e.monkeyReady!==!0?null:e.encounter;function Fd({bar:e,com:t,velocity:n,time:r=0,target:i,gravity:a=Yu}){let o=td(e,r),s=(i?.bx??i?.x??(e.bx??e.x)+1)>=(e.bx??e.x)?1:-1,c=(t.x-o.x)*s,l=e.py-t.y,u=Math.max(.1,Math.hypot(c,l)),d=Math.atan2(c,l),f=(l*(n.x-o.vx)*s+c*n.y)/(u*u),p=Math.sqrt(a/u);return{cursor:Od((Math.atan2(d*p,f)+Math.PI/2)/Ed),angle:d,omega:f,frequency:p,travel:s,moving:Math.hypot(d*p,f)>1e-5}}function Id(e,t,n=Ad,r=jd){return!t||e<n[0]?`early`:e>n[1]?`late`:e>=r[0]&&e<=r[1]?`perfect`:`good`}function Ld(e,t,n){if(!n||!e.body)return Od(t.cursor+t.frequency*n/Ed);let r={...e.bar},i={...e.body},a=e.scale??1,o=0,s=e.attitudeAngle??i.angle,c=hd(0,a)*(e.attitudeOmega??i.omega),l=e.charge??.55;for(;o<n-1e-10;){let t=Math.min(Ju,n-o);l+=(1-l)*t*2.5;let u=Sd(r,i,t,(e.time??0)+o,{attitude:s,momentum:c,drive:l,holding:!0,catchAge:(e.attachedAge??0)+o,scale:a});s=u.attitude,c=u.momentum,o+=t}let u=id(r,i,(e.time??0)+n);return Fd({...e,bar:r,com:u,velocity:{x:u.vx,y:u.vy},time:(e.time??0)+n}).cursor}function Rd(e){let t=Pd(e),n=Fd(e),r=dd(t,e.effort),i=e.attachedAge??1/0,a=t?.type===`monkey`,o=a?Md:Ad,s=a?Nd:jd,c=i>=r.minGrip-1e-8,l=c&&n.moving,u=Math.max(0,e.predictSeconds??0),d=n.cursor,f=Id(d,l,o,s),p=Ld(e,n,u);return{cursor:d,good:[...o],perfect:[...s],grade:f,suitable:f===`good`||f===`perfect`,ready:l,direction:n.omega>=0?1:-1,angle:n.angle,angularVelocity:n.omega,reason:c?n.moving?f:`still`:`settling`,predicted:{cursor:p,grade:Id(p,n.moving&&i+u>=r.minGrip-1e-8,o,s),seconds:u}}}function zd(e,t,n,r){let i={...e},a=0;for(;a<n-1e-10;){let e=Math.min(Ju,n-a);rd(i,e,t+a,r),a+=e}return nd(i,t+n)}function Bd(e,t){let n=Dd(e.x,-t.maxSideImpulse,t.maxSideImpulse),r=Math.max(-3,e.y),i=Math.hypot(n,r);return i>t.maxImpulse&&(n*=t.maxImpulse/i,r*=t.maxImpulse/i),{x:n,y:r}}function Vd(e){let{bar:t,com:n,velocity:r,target:i,time:a=0,scale:o=1,skill:s=0,wind:c=0,gravity:l=Yu,attitudeAngle:u=0}=e,d=e.encounter?.type===`monkey`&&e.monkeyReady===!0,f=Pd(e),p={...e,encounter:f},m=dd(f,e.effort),h=Rd(p),g=fd(p),_=g?.duration??m.preferredAir,v=g?.target??zd(i,a,_,l),y=Math.min(m.maxVy,(v.y-Xu*o-n.y+.5*l*_*_)/_),b=nd(t,a),x=b.x-n.x,S=b.y-n.y,C=Math.max(.1,Math.hypot(x,S)),w={x:x/C,y:Math.max(.15,S/C)},T=Math.max(0,y-r.y)/w.y,E=Bd({x:w.x*T,y:w.y*T},m),D=h.cursor<h.good[0]?h.good[0]-h.cursor:Math.max(0,h.cursor-h.good[1]),O=h.ready&&g?1-kd(D/.075):0,k=g?{x:E.x+(g.impulseVector.x-E.x)*O,y:E.y+(g.impulseVector.y-E.y)*O}:E,A=r.x+k.x,j=r.y+k.y,M=ld(v,{x:n.x+A*_+.5*c*_*_,y:n.y+j*_-.5*l*_*_},{x:A+c*_,y:j-l*_},s,o),N=Math.atan2(Math.sin(M.angle-u),Math.cos(M.angle-u));return g||(h.suitable=!1,h.reason=`power-limit`),{...g,duration:_,vx:A,vy:j,impulseVector:k,impulse:Math.hypot(k.x,k.y),angularVelocity:O===1?g.angularVelocity:Dd(N/_,-3,3),reach:M,target:v,quality:h.grade,timing:{...h,assistance:O,interceptAvailable:!!g,monkeyAssisted:d},requestedAir:m.minAir,durationFallback:g?.durationFallback??!1,launchMode:d?`monkey`:m.effort>.5?`charged`:`tap`,launchPower:d?1:m.effort,effort:m.effort,encounter:m.type}}var Hd=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0)),Ud={early:`EARLY`,late:`LATE`,good:`GOOD`,perfect:`NICE`},Wd=e=>Object.prototype.hasOwnProperty.call(Ud,e),Gd={early:`Too early. Release in the green window.`,late:`Too late. Release in the green window.`,good:`Good release timing.`,perfect:`Perfect release timing.`},Kd=e=>Array.isArray(e)&&e.length===2?e.map(Hd).sort((e,t)=>e-t):[0,0];function qd(e={}){let t=Kd(e.good),n=Kd(e.perfect).map(e=>Math.min(t[1],Math.max(t[0],e))),r=e.grade||e.phase,i=Wd(e.feedback)?e.feedback:null;return{visible:e.visible===!0,cursor:Hd(e.cursor),good:t,perfect:n,grade:Wd(r)?r:`waiting`,feedback:i,suitable:e.suitable!==!1,direction:e.direction<0?`backward`:`forward`}}function Jd({container:e}){if(!e?.ownerDocument)throw TypeError(`A timing gauge container is required`);let t=e.ownerDocument,n=(e,n)=>{let r=t.createElement(`span`);return r.className=e,n.append(r),r};e.classList.add(`jump-timing`),e.hidden=!0;let r=n(`timing-track`,e);r.setAttribute(`role`,`meter`),r.setAttribute(`aria-label`,`Jump release timing`),r.setAttribute(`aria-valuemin`,`0`),r.setAttribute(`aria-valuemax`,`100`);let i=n(`timing-good`,r),a=n(`timing-perfect`,r),o=n(`timing-cursor`,r);for(let e of[i,a,o])e.setAttribute(`aria-hidden`,`true`);let s=n(`timing-feedback`,e);s.setAttribute(`role`,`status`),s.setAttribute(`aria-live`,`polite`),s.setAttribute(`aria-atomic`,`true`);let c=qd(),l=(e,t)=>{e.style.transform!==t&&(e.style.transform=t)},u=(e,t,n)=>{e.getAttribute(t)!==n&&e.setAttribute(t,n)};function d(t){c=qd(t);let n=c;e.hidden=!n.visible&&!n.feedback,r.hidden=!n.visible,s.hidden=!n.feedback,e.dataset.grade=n.grade,e.dataset.feedback=n.feedback||``,e.dataset.direction=n.direction,e.dataset.suitable=String(n.suitable),l(i,`translateX(${n.good[0]*100}%) scaleX(${n.good[1]-n.good[0]})`),l(a,`translateX(${n.perfect[0]*100}%) scaleX(${n.perfect[1]-n.perfect[0]})`),l(o,`translateX(${n.cursor*100}%)`),u(r,`aria-valuenow`,String(Math.round(n.cursor*100))),u(r,`aria-valuetext`,n.grade===`good`||n.grade===`perfect`?`Release now — green window.`:`Wait for the green release window.`);let d=n.feedback?Ud[n.feedback]:``;return s.textContent!==d&&(s.textContent=d),u(s,`aria-label`,n.feedback?Gd[n.feedback]:``),n}return d({}),{update:d,debug:()=>c,destroy:()=>{r.remove(),s.remove(),e.hidden=!0,e.classList.remove(`jump-timing`)}}}function Yd(e,t,n){let r=t*4,i=new Uint8Array(r);for(let t=0;t<Math.floor(n/2);t++){let a=t*r,o=(n-1-t)*r;i.set(e.subarray(a,a+r)),e.copyWithin(a,o,o+r),e.set(i,o)}return e}function Xd(e,t,n){let r=typeof OffscreenCanvas==`function`?new OffscreenCanvas(t,n):null,i=r?.getContext(`2d`,{alpha:!1,willReadFrequently:!0});if(!i&&typeof document<`u`&&(r=document.createElement(`canvas`),r.width=t,r.height=n,i=r.getContext(`2d`,{alpha:!1,willReadFrequently:!0})),!i)throw Error(`Photo encoder is unavailable`);let a=i.createImageData(t,n);return a.data.set(e),i.putImageData(a,0,0),r.convertToBlob?r.convertToBlob({type:`image/png`}):new Promise(e=>r.toBlob(e,`image/png`))}function Zd(e,{pollIntervalMs:t=12,timeoutMs:n=5e3,onError:r=()=>{},now:i=()=>performance.now(),setTimer:a=setTimeout,clearTimer:o=clearTimeout,encodePixels:s=Xd}={}){let c=null;try{c=e.getContext()}catch{}let l=e.domElement,u=!!c&&typeof c.fenceSync==`function`&&typeof c.clientWaitSync==`function`&&typeof c.getBufferSubData==`function`&&c.PIXEL_PACK_BUFFER!==void 0,d=Math.max(4,Math.min(100,t)),f=Math.max(50,n),p=null,m=0,h=null,g=null,_=!1,v=null,y=0,b={requests:0,captures:0,reused:0,completed:0,errors:0,cancelled:0,fallbacks:0,contextLosses:0,pboAllocations:0,pboDeletes:0,fenceDeletes:0},x=e=>g===e&&!e.finished;function S(e){if(e.fence){try{c.deleteSync(e.fence)}catch{}e.fence=null,b.fenceDeletes++}}function C(){if(p){try{c.deleteBuffer(p)}catch{}p=null,m=0,b.pboDeletes++}}function w(e,t,n,a=null){if(x(e)){if(e.finished=!0,e.timer!==null&&o(e.timer),e.timer=null,S(e),n!==`complete`&&C(),e.timing.totalWallMs=i()-e.started,v={...e.timing,state:n,error:a?.message||null},g=null,t)b.completed++;else if(n===`cancelled`)b.cancelled++;else{b.errors++;try{r(a||Error(`Photo capture failed`))}catch{}}e.resolve(t||null)}}function T(e,t){w(e,null,`failed`,t instanceof Error?t:Error(String(t)))}function E(){if(c.getError){let e=c.getError();if(e!==c.NO_ERROR)throw Error(`Photo WebGL error ${e}`)}}function D(e,t){let n=i();Yd(t,e.width,e.height),e.timing.flipMs=i()-n;let r=i();e.timing.phase=`encoding`;let a;try{a=s(t,e.width,e.height)}catch(t){T(e,t);return}Promise.resolve(a).then(t=>{if(x(e)){if(e.timing.encodeMs=i()-r,!t||t.type!==`image/png`){T(e,Error(`Photo encoder returned no PNG`));return}w(e,t,`complete`)}},t=>{x(e)&&T(e,t)})}function O(e){if(x(e)){e.timer=null;try{if(c.isContextLost?.())throw Error(`Photo WebGL context lost`);if(i()-e.started>f)throw Error(`Photo GPU wait timed out`);let t=i(),n=c.clientWaitSync(e.fence,0,0);if(e.timing.pollMs+=i()-t,e.timing.polls++,n===c.TIMEOUT_EXPIRED){e.timer=a(()=>O(e),d);return}if(n!==c.ALREADY_SIGNALED&&n!==c.CONDITION_SATISFIED)throw Error(`Photo GPU fence failed`);e.timing.waitMs=i()-e.enqueued;let r=i(),o=c.getParameter(c.PIXEL_PACK_BUFFER_BINDING);(!h||h.byteLength!==e.bytes)&&(h=new Uint8Array(e.bytes));try{c.bindBuffer(c.PIXEL_PACK_BUFFER,p),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,h),E()}finally{c.bindBuffer(c.PIXEL_PACK_BUFFER,o)}e.timing.readbackMs=i()-r,S(e),D(e,h)}catch(t){T(e,t)}}}function k(e){let t=i(),n=c.getParameter(c.READ_FRAMEBUFFER_BINDING),r=c.getParameter(c.READ_BUFFER),o=c.getParameter(c.PIXEL_PACK_BUFFER_BINDING),s=[c.PACK_ALIGNMENT,c.PACK_ROW_LENGTH,c.PACK_SKIP_ROWS,c.PACK_SKIP_PIXELS],l=s.map(e=>c.getParameter(e)),u=r;try{if(c.bindFramebuffer(c.READ_FRAMEBUFFER,null),n!==null&&(u=c.getParameter(c.READ_BUFFER)),c.readBuffer(c.BACK),s.forEach((e,t)=>c.pixelStorei(e,+(t===0))),!p){if(p=c.createBuffer(),!p)throw Error(`Photo PBO allocation failed`);b.pboAllocations++}if(c.bindBuffer(c.PIXEL_PACK_BUFFER,p),m<e.bytes&&(c.bufferData(c.PIXEL_PACK_BUFFER,e.bytes,c.STREAM_READ),m=e.bytes),c.readPixels(0,0,e.width,e.height,c.RGBA,c.UNSIGNED_BYTE,0),e.fence=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0),!e.fence)throw Error(`Photo GPU fence allocation failed`);c.flush()}finally{c.bindBuffer(c.PIXEL_PACK_BUFFER,o),s.forEach((e,t)=>c.pixelStorei(e,l[t])),c.readBuffer(u),c.bindFramebuffer(c.READ_FRAMEBUFFER,n),c.readBuffer(r),e.timing.enqueueMs=i()-t}e.enqueued=i(),e.timing.phase=`waiting`,e.timer=a(()=>O(e),d)}function A(e){if(b.fallbacks++,e.timing.phase=`canvas-fallback`,!l?.toBlob){T(e,Error(`Canvas photo capture is unavailable`));return}let t=i();try{l.toBlob(n=>{if(x(e)){if(e.timing.encodeMs=i()-t,!n||n.type!==`image/png`){T(e,Error(`Canvas photo capture returned no PNG`));return}w(e,n,`complete`)}},`image/png`)}catch(t){T(e,t)}finally{e.timing.enqueueMs=i()-t}}function j(){if(b.requests++,_)return Promise.resolve(null);if(g)return b.reused++,g.promise;let e,t=new Promise(t=>{e=t}),n=c?.drawingBufferWidth||l?.width,r=c?.drawingBufferHeight||l?.height,a={id:++y,promise:t,resolve:e,width:n,height:r,bytes:n*r*4,started:i(),enqueued:0,timer:null,fence:null,finished:!1,timing:{id:y,mode:u?`pbo`:`canvas`,width:n,height:r,phase:`enqueue`,enqueueMs:0,polls:0,pollMs:0,waitMs:0,readbackMs:0,flipMs:0,encodeMs:0}};g=a,b.captures++;try{if(!Number.isInteger(n)||!Number.isInteger(r)||n<=0||r<=0)throw Error(`Photo drawing buffer is empty`);if(c?.isContextLost?.())throw Error(`Photo WebGL context lost`);u?k(a):A(a)}catch(e){T(a,e)}return t}function M(){let e=!!g;return g?w(g,null,`cancelled`):C(),h=null,e}function N(){b.contextLosses++,g?T(g,Error(`Photo WebGL context lost`)):C(),h=null}function P(){g?T(g,Error(`Photo WebGL context restored during capture`)):C(),h=null}return l?.addEventListener?.(`webglcontextlost`,N),l?.addEventListener?.(`webglcontextrestored`,P),{capture:j,cancel:M,dispose(){M(),_=!0,l?.removeEventListener?.(`webglcontextlost`,N),l?.removeEventListener?.(`webglcontextrestored`,P)},stats:()=>({...b,mode:u?`pbo`:`canvas`,busy:!!g,disposed:_,cachedBufferBytes:m,last:v?{...v}:null,pending:g?{...g.timing}:null})}}function Qd(){let e=0,t=-1/0,n=!1,r=new Set;function i(){e=0,t=-1/0,n=!1,r.clear()}function a({flightId:i,styles:a=0,figures:o=0,perfect:s=!1,final:c=!1}={}){if(n||!Number.isInteger(i)||i<1||r.has(i))return!1;r.add(i);let l=(e,t)=>Number.isFinite(e)?Math.max(0,Math.min(t,e)):0,u=l(a,6)*10+l(o,8)+(s?.5:0);return(c?!n:e===0||e<2&&u>t)&&(e++,t=Math.max(t,u),c&&(n=!0),!0)}return{reset:i,consider:a,snapshot:()=>({captures:e,best:Number.isFinite(t)?t:null,finalSaved:n})}}function $d(e){let t;do t=e.next();while(!t.done);return t.value}var ef=()=>globalThis.scheduler?.yield?globalThis.scheduler.yield():new Promise(e=>setTimeout(e,0));async function tf(e,{budgetMs:t=8,yieldControl:n=ef,onProgress:r=()=>{},stats:i,measureUnits:a=!!i}={}){let o=i||{},s=()=>performance.now(),c=s(),l=c,u=0,d=0,f=0,p=0,m=null,h=0,g=`world`;for(await n(),l=s();;){let i=a?s():0,_=e.next(),v=s();if(u++,typeof _.value==`string`&&(g=_.value),a){let e=v-i;e>p&&(p=e,m=_.done?`world-finish`:g)}let y=v-l;if(_.done)return h+=y,f=Math.max(f,y),Object.assign(o,{units:u,yields:d,cpuMs:h,maxSliceMs:f,wallMs:s()-c},a?{maxUnitMs:p,slowestPhase:m}:{}),r({phase:`ready`,...o}),_.value;y>=t&&(h+=y,f=Math.max(f,y),d++,Object.assign(o,{units:u,yields:d,cpuMs:h,maxSliceMs:f,wallMs:s()-c},a?{maxUnitMs:p,slowestPhase:m}:{}),r({phase:g,...o}),await n(),l=s())}}function nf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Xn,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=rf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=rf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function rf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(s.isInterleavedBufferAttribute)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.`),null;if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.array.length}let o=new t(a),s=0;for(let t=0;t<e.length;++t)o.set(e[t].array,s),s+=e[t].array.length;let c=new Bn(o,n,r);return i!==void 0&&(c.gpuType=i),c}function af(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var of=new K;function sf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;of.copy(t),of[r]=0,of.normalize();let l=.5*o/(o+s),u=1-of.angleTo(e)/c;return Math.sign(of[n])===1?u*l:s/(o+s)+l+l*(1-u)}var cf=class extends gr{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new K,s=new K,c=new K(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new K,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=sf(p,s,`z`,`y`,i,n),d[a+1]=1-sf(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-sf(p,s,`z`,`y`,i,n),d[a+1]=1-sf(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-sf(p,s,`x`,`z`,i,e),d[a+1]=sf(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-sf(p,s,`x`,`z`,i,e),d[a+1]=1-sf(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-sf(p,s,`x`,`y`,i,e),d[a+1]=1-sf(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=sf(p,s,`x`,`y`,i,e),d[a+1]=1-sf(p,s,`y`,`x`,i,t)}}},lf=new Map,uf=[],df=e=>{typeof document<`u`&&(document.documentElement.dataset.coastalTextures=e)};function ff(e){if(lf.has(e))return lf.get(e);df(`loading`);let t=new Rl,n=(n,r=!1)=>{let i,a=new Promise(e=>{i=e}),o=t.load(`./textures/coast/${e}-${n}.webp`,()=>i(!0),void 0,()=>i(!1));return o.colorSpace=r?z:``,o.wrapS=o.wrapT=v,o.anisotropy=4,uf.push(a),o},r=n(`arm`),i={map:n(`albedo`,!0),normalMap:n(`normal`),roughnessMap:r,aoMap:r,aoMapIntensity:.55,normalScale:new W(e===`timber`?.65:.36,e===`timber`?.65:.36)};return lf.set(e,i),i}async function pf(){let e=await Promise.all(uf);return df(e.every(Boolean)?`ready`:`fallback`),e.every(Boolean)}function mf(e,t=2){let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let a=Math.abs(r.getX(e)),o=Math.abs(r.getY(e)),s=Math.abs(r.getZ(e));o>=a&&o>=s?(i[e*2]=n.getX(e)/t,i[e*2+1]=n.getZ(e)/t):a>s?(i[e*2]=n.getZ(e)/t,i[e*2+1]=n.getY(e)/t):(i[e*2]=n.getX(e)/t,i[e*2+1]=n.getY(e)/t)}return e.setAttribute(`uv`,new Z(i,2)),e}function hf(e,{warm:t=!1,worldCells:n=!1}={}){return e.onBeforeCompile=e=>{e.uniforms.coastRoomWarm={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
      totalEmissiveRadiance+=vec3(.10,.052,.018)*lamp*coastRoomWarm;`)},e.customProgramCacheKey=()=>`coastal-interior-1-${Number(t)}-${Number(n)}`,e}function gf(){let e;if(typeof document<`u`){let t=document.createElement(`canvas`);t.width=512,t.height=1024;let n=t.getContext(`2d`);for(let e=1;e<25;e++){let t=e/25,r=(1-t)*1024,i=Math.sin(t*Math.PI)*238;for(let a of[-1,1]){let o=256+a*i,s=r+63+21*t,c=n.createLinearGradient(256,r,o,s);c.addColorStop(0,`#526a37`),c.addColorStop(.55,e%3?`#78904b`:`#839751`),c.addColorStop(1,`#a4a664`),n.fillStyle=c,n.beginPath(),n.moveTo(256,r-10),n.bezierCurveTo(256+a*i*.4,r+1,o-a*i*.13,s-20,o,s),n.bezierCurveTo(o-a*i*.22,s+5,256+a*i*.35,r+27,256,r+14),n.closePath(),n.fill(),n.strokeStyle=`rgba(195,197,130,.24)`,n.lineWidth=1.2,n.beginPath(),n.moveTo(256,r+1),n.quadraticCurveTo(256+a*i*.48,r+28,o,s),n.stroke()}}n.strokeStyle=`#96a45e`,n.lineWidth=5,n.beginPath(),n.moveTo(256,1024),n.lineTo(256,0),n.stroke();let r=n.getImageData(0,0,512,1024);for(let e=0;e<r.data.length;e+=4)r.data[e+3]||(r.data[e]=106,r.data[e+1]=128,r.data[e+2]=71);n.putImageData(r,0,0),e=new Is(t),e.colorSpace=z,e.anisotropy=4}let t={value:0},n=new cl({color:16777215,map:e,roughness:.93,metalness:0,envMapIntensity:.58,emissive:2109967,emissiveIntensity:.12,side:2,alphaTest:e?.09:0,alphaToCoverage:!0});return n.userData.palmTime=t,n.onBeforeCompile=e=>{e.uniforms.coastPalmTime=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 palmWind;attribute vec3 palmTangent;attribute vec3 palmRoot;uniform float coastPalmTime;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      vec3 palmShift=vec3(sin(coastPalmTime*.83+palmWind.y)*.11,sin(coastPalmTime*1.17+palmWind.y)*.045,cos(coastPalmTime*.61+palmWind.y)*.08);
      vec3 palmSlope=palmTangent+2.*palmWind.x*palmShift;
      objectNormal=normalize(cross(vec3(palmWind.z,0.,palmWind.w),palmSlope));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float rootMask=smoothstep(-6.8,4.,palmRoot.y);
      vec3 rootShift=vec3(rootMask*rootMask*sin(coastPalmTime*.63+palmRoot.x*.035+palmRoot.z*.025)*.095,0.,rootMask*sin(coastPalmTime*.49+palmRoot.x*.047)*.045);
      transformed+=rootShift+palmShift*palmWind.x*palmWind.x;`)},n.customProgramCacheKey=()=>`coast-palm-frond-v2`,n}function _f(e,t){let n=[],r=[],i=[],a=[],o=[],s=[];for(let c=0;c<16;c++){let l=c*2.39996+.25*t(),u=3.4+t()*1.8,d=c<3,f=c>=3&&c<10,p=Math.cos(l),m=Math.sin(l),h=-m,g=p,_=n.length/3;for(let t=0;t<=14;t++){let c=t/14,v=u*c*(d?.55:1),y=d?3.2*c-1.1*c*c:Math.sin(c*Math.PI*.88)*(f?1.9:1.3)-c*c*(f?1.25:2.4),b=d?3.2-2.2*c:Math.cos(c*Math.PI*.88)*Math.PI*.88*(f?1.9:1.3)-2*c*(f?1.25:2.4),x=u*(d?.55:1);for(let t of[-1,1])n.push(e.x+p*v+h*1.02*t,e.y+y,e.z+m*v+g*1.02*t),r.push((t+1)/2,c),a.push(c,l+e.x*.11,h,g),o.push(p*x,b,m*x),s.push(e.x,e.y,e.z);if(t){let e=_+(t-1)*2,n=e+1,r=e+2,a=e+3;i.push(e,n,r,n,a,r)}}}let c=new Xn;return c.setAttribute(`position`,new Z(n,3)),c.setAttribute(`uv`,new Z(r,2)),c.setAttribute(`palmWind`,new Z(a,4)),c.setAttribute(`palmTangent`,new Z(o,3)),c.setAttribute(`palmRoot`,new Z(s,3)),c.setIndex(i),c.computeVertexNormals(),c}var vf=class extends Ml{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new wf(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new jf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Lf(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=eu.extractUrlBase(e);a=eu.resolveURL(t,this.path)}else a=eu.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Fl(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw Error(`THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".`)}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Rf){try{a[bf.KHR_BINARY_GLTF]=new Vf(e)}catch(e){r&&r(e);return}i=JSON.parse(a[bf.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new pp(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case bf.KHR_MATERIALS_UNLIT:a[t]=new Sf;break;case bf.KHR_DRACO_MESH_COMPRESSION:a[t]=new Hf(i,this.dracoLoader);break;case bf.KHR_TEXTURE_TRANSFORM:a[t]=new Uf;break;case bf.KHR_MESH_QUANTIZATION:a[t]=new Wf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function yf(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var bf={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},xf=class{constructor(e){this.parser=e,this.name=bf.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new X(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],se);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new $l(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Zl(s),o.distance=c;break;case`spot`:o=new Kl(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o.decay=2,ap(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Sf=class{constructor(){this.name=bf.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){let r=[];e.color=new X(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],se),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,z))}return Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},wf=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(i)}},Tf=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},Ef=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new X(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],se)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,z)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},Df=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},Of=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new X().setRGB(o[0],o[1],o[2],se),Promise.all(i)}},kf=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new X().setRGB(o[0],o[1],o[2],se),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,z)),Promise.all(i)}},jf=class{constructor(e){this.parser=e,this.name=bf.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},Mf=class{constructor(e){this.parser=e,this.name=bf.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:ll}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=bf.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Pf=class{constructor(e){this.parser=e,this.name=bf.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: WebP required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src=`data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA`,t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ff=class{constructor(e){this.parser=e,this.name=bf.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: AVIF required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=`,t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},If=class{constructor(e){this.name=bf.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Lf=class{constructor(e){this.name=bf.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Jf.TRIANGLES&&e.mode!==Jf.TRIANGLE_STRIP&&e.mode!==Jf.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new K,a=new pt,s=new K(1,1,1),c=new _s(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new ls(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);fn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Rf=`glTF`,zf=12,Bf={JSON:1313821514,BIN:5130562},Vf=class{constructor(e){this.name=bf.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zf),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rf)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-zf,i=new DataView(e,zf),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Bf.JSON){let r=new Uint8Array(e,zf+a,t);this.content=n.decode(r)}else if(r===Bf.BIN){let n=zf+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Hf=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=bf.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=$f[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=$f[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Yf[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,se,n)})})}},Uf=class{constructor(){this.name=bf.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0?e:(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0,e)}},Wf=class{constructor(){this.name=bf.KHR_MESH_QUANTIZATION}},Gf=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Kf=new pt,qf=class extends Gf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Kf.fromArray(i).normalize().toArray(i),i}},Jf={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xf={9728:x,9729:w,9984:S,9985:T,9986:C,9987:E},Zf={33071:y,33648:b,10497:v},Qf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$f={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ep={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},tp={CUBICSPLINE:void 0,LINEAR:ee,STEP:F},np={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function rp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new cl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function ip(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ap(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function op(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function sp(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function cp(e){let t,n=e.extensions&&e.extensions[bf.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+lp(n.attributes):e.indices+`:`+lp(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+lp(e.targets[n]);return t}function lp(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function up(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function dp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:`image/png`}var fp=new J,pp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yf,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,i=-1;typeof navigator<`u`&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf(`Firefox`)>-1,i=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),this.textureLoader=typeof createImageBitmap>`u`||n||r&&i<98?new Rl(this.options.manager):new tu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fl(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return ip(i,a,r),ap(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bf.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(eu.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Qf[r.type],t=Yf[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Bn(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Qf[r.type],o=Yf[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Go(f,u/s),t.cache.add(n,c)),p=new qo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Bn(f,a,d);if(r.sparse!==void 0){let t=Qf.SCALAR,n=Yf[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Bn(p.array.slice(),p.itemSize,p.normalized));for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Xf[n.magFilter]||1006,t.minFilter=Xf[n.minFilter]||1008,t.wrapS=Zf[n.wrapS]||1e3,t.wrapT=Zf[n.wrapT]||1e3,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ct(e);t.needsUpdate=!0,n(t)}),t.load(eu.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),e.userData.mimeType=a.mimeType||dp(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[bf.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[bf.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[bf.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ks,jn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vs,jn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return cl}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[bf.KHR_MATERIALS_UNLIT]){let e=r[bf.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new X(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],se),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,z)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||np.OPAQUE;if(l===np.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===np.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Mn){let e=i.emissiveFactor;o.emissive=new X().setRGB(e[0],e[1],e[2],se)}return i.emissiveTexture!==void 0&&a!==Mn&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,z)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ap(n,i),t.associations.set(n,{materials:e}),i.extensions&&ip(r,n,i),n})}createUniqueName(e){let t=hu.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[bf.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return hp(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=cp(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[bf.KHR_DRACO_MESH_COMPRESSION]?i(o):hp(new Xn,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?rp(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Jf.TRIANGLES||u.mode===Jf.TRIANGLE_STRIP||u.mode===Jf.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new rs(l,f):new Q(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===Jf.TRIANGLE_STRIP?d.geometry=af(d.geometry,1):u.mode===Jf.TRIANGLE_FAN&&(d.geometry=af(d.geometry,2));else if(u.mode===Jf.LINES)d=new Ds(l,f);else if(u.mode===Jf.LINE_STRIP)d=new ws(l,f);else if(u.mode===Jf.LINE_LOOP)d=new Os(l,f);else if(u.mode===Jf.POINTS)d=new Ps(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&sp(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),ap(d,i),u.extensions&&ip(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&ip(r,c[0],i),c[0];let l=new Fo;i.extensions&&ip(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new Er(Ve.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Zr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ap(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new J;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new cs(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],r=e[1],a=e[2],o=e[3],s=e[4],c=[];for(let e=0,i=t.length;e<i;e++){let i=t[e],l=r[e],u=a[e],d=o[e],f=s[e];if(i===void 0)continue;i.updateMatrix&&i.updateMatrix();let p=n._createAnimationTracks(i,l,u,d,f);if(p)for(let e=0;e<p.length;e++)c.push(p[e])}return new Dl(i,void 0,c)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,fp)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new is:t.length>1?new Fo:t.length===1?t[0]:new fn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),ap(o,i),i.extensions&&ip(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);return r.associations.has(o)||r.associations.set(o,{}),r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Fo;n.name&&(i.name=r.createUniqueName(n.name)),ap(i,n),n.extensions&&ip(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof jn||e instanceof ct)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];ep[i.path]===ep.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(ep[i.path]){case ep.weights:c=Sl;break;case ep.rotation:c=wl;break;case ep.position:case ep.scale:c=El;break;default:switch(n.itemSize){case 1:c=Sl;break;default:c=El}}let l=r.interpolation===void 0?ee:tp[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+ep[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=up(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof wl?qf:Gf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mp(e,t,n){let r=t.attributes,i=new gt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=up(Yf[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=up(Yf[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Nt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function hp(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=$f[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return $e.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),ap(e,t),mp(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:op(e,t.targets,n)})}function gp(e,t){let n=new Fo;return n.name=`native-coastal-facades`,e.add(n),document.documentElement.dataset.coastalFacade=`loading`,{group:n,ready:new vf().loadAsync(`./models/coastal-facade/facade-modules.glb`).then(e=>{let r=new Map(e.scene.children.map(e=>[e.name,e]));e.scene.updateMatrixWorld(!0);let i=new Map,a=new Map,o=new J,s=new J,c=0,l=0;for(let e of t)for(let t=0;t<e.rows;t++)for(let n=0;n<e.cols;n++){let u=t===0&&n===Math.floor(e.cols/2)?`bay_entry`:(t+n+e.index)%3==0?`bay_double_window`:`bay_large_window`,d=r.get(u);if(!d)throw Error(`Missing coastal module ${u}`);let f=e.x-e.cols*1.5+(n+1)*3,p=-7.95+t*3+.025,m=e.z+e.depth/2+.27;s.makeTranslation(f,p,m),d.traverse(t=>{if(!t.isMesh)return;let n=t.material.name;if(!a.has(n)){let e=t.material.clone();e.vertexColors=!0,e.envMapIntensity=.85,e.normalScale&&e.normalScale.multiplyScalar(.65),e.name=`Native coastal ${n}`,a.set(n,e),i.set(n,[])}o.multiplyMatrices(s,t.matrixWorld);let r=t.geometry.clone().applyMatrix4(o);for(let e of Object.keys(r.attributes))[`position`,`normal`,`uv`,`uv1`,`uv2`,`uv3`,`tangent`].includes(e)||r.deleteAttribute(e);let c=r.attributes.position.count,u=n.includes(`plaster`)?e.colour:new X(1,1,1),d=new Float32Array(c*3);for(let e=0;e<c;e++)u.toArray(d,e*3);r.setAttribute(`color`,new Z(d,3)),i.get(n).push(r),l+=(r.index?.count||c)/3}),c++}for(let[e,t]of i){let r=nf(t,!1);if(!r)throw Error(`Coastal facade attributes do not match`);let i=new Q(r,a.get(e));i.name=e,i.receiveShadow=!0,n.add(i);for(let e of t)e.dispose()}return e.scene.traverse(e=>{e.isMesh&&e.geometry.dispose()}),n.userData.asset={bays:c,triangles:l,draws:n.children.length,photographicTextures:6},document.documentElement.dataset.coastalFacade=`ready`,!0}).catch(e=>(document.documentElement.dataset.coastalFacade=`fallback`,console.warn(`Coastal facade fallback`,e.message),!1))}}function*_p(e,t){let n=new Fo;n.name=`CoastalCity`,n.position.z=-6,e.add(n);let r=new gr(1,1,1),i=new hc(1,1,1,12),a=new hc(1,1,1,20),o=new J,s=new K,c=new pt,l=new K,u=39017,d=()=>(u=u*1664525+1013904223>>>0,u/4294967296),f=(e,t={})=>new cl({color:e,roughness:.76,...t}),p={ivory:f(`#f3debf`),blush:f(`#cd8291`),mint:f(`#8abfb0`),peach:f(`#da9e7b`),white:f(`#ddd9cc`),dark:f(`#25383d`),glass:hf(new ll({color:`#66868a`,metalness:.08,roughness:.18,clearcoat:.65,clearcoatRoughness:.14,envMapIntensity:1.05})),facade:hf(new ll({color:`#55777b`,metalness:.08,roughness:.19,clearcoat:.65,envMapIntensity:1.05}),{worldCells:!0}),gold:f(`#bdaa78`,{metalness:.5,roughness:.4}),window:hf(f(`#bdad8b`,{emissive:`#ffbd73`,emissiveIntensity:.1,roughness:.34}),{warm:!0}),neonPink:f(`#ffa0bd`,{emissive:`#f35598`,emissiveIntensity:1.25}),neonCyan:f(`#8de2dc`,{emissive:`#4cbcaf`,emissiveIntensity:.85}),trunk:f(`#8b7458`),trunkLight:f(`#af8c65`),leaf:f(`#315d48`,{side:2}),frond:gf(),leafLight:f(`#5c8250`,{side:2}),asphalt:f(`#323d49`),curb:f(`#cebd9e`),roadMark:f(`#e7cda0`),tire:f(`#18262c`),metal:f(`#b4bfc0`,{metalness:.7,roughness:.3}),carGlass:f(`#1c4351`,{metalness:.5,roughness:.17}),headlight:f(`#fff1be`,{emissive:`#ffdda4`,emissiveIntensity:1.1})};for(let e of[p.ivory,p.blush,p.mint,p.peach,p.white])Object.assign(e,ff(`stucco`)),e.userData.coastMetres=3.2;Object.assign(p.curb,ff(`stone`)),p.curb.userData.coastMetres=2.5;let m=null;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,12,64,64,64);n.addColorStop(0,`rgba(17,29,36,.48)`),n.addColorStop(.5,`rgba(17,29,36,.26)`),n.addColorStop(1,`rgba(17,29,36,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),m=new Is(e)}p.contact=new Mn({color:16777215,map:m,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let h=new Vr(1,1),g=[`#48727a`,`#c07770`,`#7499a7`,`#a59c80`,`#6b7189`].map(e=>new ll({color:e,metalness:.5,roughness:.23,clearcoat:1})),_=t.map((e,t)=>{let r=new Fo;return r.name=`coastal-district-${t}`,n.add(r),{group:r,batches:new Map,min:e.x0-18,max:e.x1+18}});function v(e,t,n,r,i,a,u=1,d=1,f=1,p=null){s.set(r,i,a),l.set(u,d,f),c.setFromEuler(p||new Xt),o.compose(s,c,l);let m=t.clone().applyMatrix4(o);n.userData.coastMetres&&mf(m,n.userData.coastMetres),e.batches.has(n)||e.batches.set(n,[]),e.batches.get(n).push(m)}let y=(e,t,n,i,a,o,s,c,l=null)=>v(e,r,t,n,i,a,o,s,c,l),b=(e,t,n,r,a,o,s,c=1)=>v(e,i,t,n,r,a,o,s,o*c),x=(e,t,n,r,i,a,o,s)=>{let c=new cf(a,o,s,2,.1);v(e,c,t,n,r,i),c.dispose()},S=-7.95,C=[],w=[],T=(e,t,n,r,i)=>v(e,h,p.contact,t,-7.890000000000001,n,r*1.65,i*1.65,1,new Xt(-Math.PI/2,0,0));function*E(e,t,n,r,i,a,o){let s=Math.max(2,Math.floor(a/2.5)),c=a/s,l=i/o;for(let i of[-1,1])for(let u=0;u<o;u++)for(let o=0;o<s;o++){let s=t+i*(r/2+.025),d=n-a/2+c*(o+.5),f=-5.59+u*l,m=Math.min(1.35,l*.62),h=c*.58;y(e,p.dark,s,f,d,.045,m+.16,h+.2),y(e,(u+o)%5==1?p.window:p.glass,s+i*.031,f,d,.035,m,h);for(let t of[-1,1])y(e,p.white,s+i*.1,f,d+t*(h/2+.045),.2,m+.2,.075);y(e,p.ivory,s+i*.14,f-m/2-.075,d,.32,.1,h+.26),y(e,p.ivory,s+i*.17,f+m/2+.075,d,.38,.12,h+.3),y(e,p.dark,s+i*.055,f,d,.035,m,.035),yield`city-windows`}}function D(e,t,n,r,i,a){T(e,t,n,r+2,11),C.push({x:t,y:S+i/2,z:n,w:r,h:i,d:9}),y(e,p.ivory,t,-6.15,n,r+3,3.6,12),y(e,p.facade,t,S+i/2+2,n,r,i,9);let o=Math.floor(i/2.55);for(let a=1;a<o;a++){let s=-5.95+a*i/o;y(e,p.white,t,s,n+9/2+.08,r+.16,.12,.2),y(e,p.white,t-r/2-.06,s,n,.16,.12,9),y(e,p.white,t+r/2+.06,s,n,.16,.12,9)}for(let a=0;a<=5;a++)y(e,p.gold,t-r/2+r/5*a,-5.95+i*.5,n+9/2+.17,.055,i,.08);for(let a=0;a<o;a++)for(let s=0;s<5;s++)d()>.74&&y(e,p.window,t-r*.4+s*r/5,-4.85+a*i/o,n+9/2+.08,r*.15,1.45,.045);for(let s of[-1,1]){for(let a=1;a<4;a++)y(e,p.gold,t+s*(r/2+.08),-5.95+i*.5,n-9/2+9*a/4,.08,i,.055);for(let c=0;c<o;c++)for(let l=0;l<4;l++)(c*7+l*3+a)%9==1&&y(e,p.window,t+s*(r/2+.05),-4.85+c*i/o,n-3.375+l*9/4,.045,1.45,9*.18)}y(e,p.ivory,t,S+i+2.2,n,r+1,.38,10),y(e,p.dark,t+.9,S+i+3.1,n-1,r*.66,1.45,5.58),y(e,a%2?p.neonPink:p.neonCyan,t,S+i+2.46,n+9/2+.35,r+.4,.06,.06)}function*O(e,t,n,r,i,a,o){let s=r*3,c=i*3,l=7.5,u=o%2==1;T(e,t,n,s,l),C.push({x:t,y:S+c/2,z:n,w:s,h:c,d:l}),x(e,a,t,S+c/2,n,s+.12,c,l),w.push({x:t,z:n,cols:r,rows:i,depth:l,index:o,colour:a.color.clone().lerp(new X(1,1,1),.3)}),yield*E(e,t,n,s,c-2,l,i);for(let r of[-1,1])y(e,p.ivory,t+r*(s/2+.13),S+c/2,n+l/2+.13,.22,c,.28);if(y(e,p.ivory,t,S+c+.16,n,s+.65,.32,8.1),u){for(let a=1;a<i;a++){let i=S+a*3;y(e,p.ivory,t,i-.08,n+l/2+.68,s+.35,.16,1.55),y(e,p.dark,t,i+.82,n+l/2+1.4,s+.15,.055,.055);for(let a=0;a<=r*3;a++)y(e,p.metal,t-s/2+a*s/(r*3),i+.42,n+l/2+1.4,.025,.81,.025)}for(let r=0;r<5;r++)y(e,p.gold,t-s*.36+r*s*.18,S+c+1.52,n+.7,.065,.085,3.6);for(let r of[-1,1])y(e,p.gold,t+r*s*.36,S+c+.82,n+2.2,.065,1.4,.065)}else{b(e,a,t-s*.42,S+c/2,n-1.7,1.2,c,1.08),y(e,a,t,S+c+.85,n-1,s*.62,1.4,l*.62),y(e,p.ivory,t,S+c+1.6,n-1,s*.66,.16,l*.67);for(let r of[-1,1])y(e,p.neonCyan,t+r*(s/2+.15),S+c*.55,n+l/2+.29,.035,c*.7,.045)}}let k=[p.ivory,p.blush,p.mint,p.peach];for(let[e,n]of t.entries()){let t=_[e],r=n.x1-n.x0,i=[...e===0?[-104,-78,-52,-28].map(e=>n.x0+e):[],n.x0-12,n.x0+r*.34,n.x0+r*.79];for(let[n,r]of i.entries())yield*O(t,r,-39-n%2*13,n%3==1?4:3,e===2&&n%2==0?2:3+n%2,k[(n+e)%4],n+e),yield`city-building`;for(let i=0;i<2;i++)D(t,n.x0+r*(i+.25)/2,-112-d()*46,6+d()*4,26+d()*22,i+e),yield`city-tower`;let a=n.x0-(e===0?130:0),o=n.x1-a,s=(a+n.x1)/2;y(t,p.curb,s,-8.120000000000001,-26,o+2,.35,17),y(t,p.asphalt,s,-7.925,-26,o+2,.035,8.2);for(let e of[-30.1,-21.9])y(t,p.white,s,-7.8950000000000005,e,o,.035,.09);for(let e=a;e<n.x1;e+=5.6)y(t,p.roadMark,e+1.25,-7.890000000000001,-26,2.5,.035,.1);for(let e=a;e<n.x1;e+=3.8)y(t,p.white,e,-7.932,-19.3,.025,.025,3.3);yield`city-district`}function A(e,t,n,r,i=1){let a=new Gs([new K(t,S,n),new K(t+i*.1,S+r*.35,n+.12),new K(t+i*.55,S+r*.76,n+.32),new K(t+i,S+r,n+.5)]),o=new ol(a,12,.17,7,!1);v(e,o,p.trunk,0,0,0),o.dispose();for(let t=0;t<12;t++){let n=a.getPoint(.15+t*.065);b(e,p.trunkLight,n.x,n.y,n.z,.18,.055)}let s=a.getPoint(1),c=_f(s,d);v(e,c,p.frond,0,0,0),c.dispose(),b(e,p.trunkLight,s.x,s.y-.24,s.z,.37,.8),b(e,p.ivory,t,-7.8500000000000005,n,.72,.2),b(e,p.leafLight,t,-7.72,n,.62,.15)}for(let[e,n]of t.entries()){let t=_[e];for(let r=n.x0-(e===0?116:6);r<n.x1+4;r+=22.5)A(t,r,-20.5,9.2+d()*2.9,(d()-.5)*2.6),yield`city-palm`,Math.round(r)%3!=0&&A(t,r+8.5,-40,10+d()*3.5,(d()-.5)*3),yield`city-palms`;for(let r=n.x0+(e===0?-105:7);r<n.x1;r+=18){y(t,p.trunk,r,-7.25,-18.8,2.9,.16,.65),y(t,p.trunk,r,-6.9,-19.15,2.9,.65,.12);for(let e of[-1,1])y(t,p.dark,r+e*1.05,-7.63,-18.8,.12,.6,.55);b(t,p.dark,r+5,-4.550000000000001,-20.8,.07,6.8),y(t,p.gold,r+5.55,-1.1500000000000004,-20.8,1.2,.1,.09),y(t,p.headlight,r+6,-1.25,-20.8,.42,.12,.4)}yield`city-district`}let j=new il(1,9,6);function M(e,t,n,r,i=[p.ivory,p.blush]){b(e,p.gold,t,-6.6,n,.035,2.7);let a=[[],[]];for(let i=0;i<12;i++){let o=i*Math.PI/6,s=(i+1)*Math.PI/6;a[i%2].push(0,.43,0,Math.cos(s)*r,0,Math.sin(s)*r,Math.cos(o)*r,0,Math.sin(o)*r);let c=new hc(.012,.012,Math.hypot(r,.43),4),l=new K(Math.cos(o)*r*.5,.215,Math.sin(o)*r*.5),u=new K(Math.cos(o)*r,-.43,Math.sin(o)*r).normalize(),d=new Xt().setFromQuaternion(new pt().setFromUnitVectors(new K(0,1,0),u));v(e,c,p.gold,t+l.x,-5.25+l.y,n+l.z,1,1,1,d),c.dispose()}a.forEach((r,a)=>{let o=new Xn;o.setAttribute(`position`,new Z(r,3)),o.setAttribute(`uv`,new Z(new Float32Array(r.length/3*2),2)),o.computeVertexNormals(),v(e,o,i[a],t,-5.25,n),o.dispose()}),v(e,j,p.gold,t,-4.79,n,.065,.08,.065)}function N(e,t,n,r){let i=new Xt(0,r,0),a=new pt().setFromEuler(i),o=(r,o,s,c,l,u,d)=>{let f=new K(o,s,c).applyQuaternion(a);y(e,r,t+f.x,S+f.y,n+f.z,l,u,d,i)};o(p.trunkLight,0,.47,0,.56,.09,.57),o(p.mint,0,.85,-.25,.56,.52,.075);for(let e of[-1,1])for(let t of[-1,1])o(p.gold,e*.23,.23,t*.23,.035,.46,.035)}function P(e,t,n){y(e,p.trunk,t,-7.65,n,.9,.57,.68);for(let r=0;r<3;r++)for(let i of[-1,1])y(e,p.trunkLight,t,-7.83+r*.18,n+i*.35,.96,.1,.035);for(let r of[-1,1])y(e,p.ivory,t+r*.4,-7.65,n+.38,.04,.56,.035);for(let r=0;r<3;r++)v(e,j,p.metal,t-.26+r*.25,-7.34,n+(r%2?-.06:.07),.09,.045,.27,new Xt(0,(r-1)*.28,0))}for(let[e,n]of t.entries()){let t=_[e],r=n.x0+10,i=-18.3;if(e===0){y(t,p.trunk,r,-7.18,i,2.7,.16,1.05),y(t,p.dark,r,-7.59,i,2.3,.64,.78);for(let e of[-1,1])b(t,p.gold,r+e*1.35,-6.62,-18.6,.035,2.66);for(let e=0;e<8;e++)y(t,e%2?p.ivory:p.mint,r-1.4+e*.4,-5.27,i,.4,.12,1.9,new Xt(.1,0,0));for(let e=0;e<8;e++)v(t,j,e%2?p.ivory:p.mint,r-1.4+e*.4,-5.37,-17.34,.2,.15,.035);y(t,p.metal,r,-7.0600000000000005,i,2.5,.035,.93),P(t,r-1.8,-18),P(t,r+1.8,-18);let e=new al(.27,.075,6,16);v(t,e,p.ivory,r+1.35,-6.33,-18.57),e.dispose(),T(t,r,i,4.8,2.4)}else if(e===1)for(let e=0;e<2;e++){let n=r+e*5.8;M(t,n,i,1.45,[p.ivory,p.peach]),b(t,p.gold,n,-7.55,i,.05,.8),b(t,p.white,n,-7.11,i,.64,.09);for(let e of[-1,1])N(t,n+e*1,i,e>0?-Math.PI/2:Math.PI/2);b(t,p.ivory,n+.19,-7.01,-18.18,.065,.13),b(t,p.gold,n-.18,-7.04,-18.400000000000002,.075,.03),T(t,n,i,2.9,2.7)}else if(e===2){for(let e of[-1,1])y(t,p.trunk,r+e*1.8,-7.12,i,.09,1.65,.09);y(t,p.trunk,r,-6.550000000000001,i,3.8,.09,.1);for(let e=0;e<3;e++){let n=r+(e-1)*1.05,i=new Xt(-.19,0,(e-1)*.09);v(t,j,[p.mint,p.blush,p.peach][e],n,-6.7,-18.05,.32,1.22,.075,i),y(t,p.ivory,n,-6.7,-17.965,.075,2.15,.012,i),y(t,p.gold,n+.15,-7.470000000000001,-18.01,.025,.22,.13,i)}b(t,p.trunkLight,r+2.5,-7.57,i,.35,.7),v(t,j,p.ivory,r+2.5,-7.19,i,.36,.08,.36),M(t,r+5,-18.55,1.7,[p.mint,p.ivory]),N(t,r+5,-17.900000000000002,.2),T(t,r+1.5,i,5.2,2.3)}else{y(t,p.blush,r,-7.15,i,1.9,1.1,1),y(t,p.ivory,r,-6.550000000000001,i,2,.13,1.12);for(let e of[-1,1]){let n=new al(.36,.045,6,16);v(t,n,p.dark,r+e*.65,-7.5600000000000005,-17.73),n.dispose(),v(t,a,p.metal,r+e*.65,-7.5600000000000005,-17.73,.12,.035,.12,new Xt(Math.PI/2,0,0)),b(t,p.gold,r+e*.89,-6.15,-18.66,.027,1)}for(let e=0;e<7;e++)y(t,e%2?p.blush:p.ivory,r-.99+e*.33,-5.59,i,.33,.1,1.55);let e=new gc(.13,.35,8);v(t,e,p.trunkLight,r,-6.3100000000000005,i,.9,1,.9,new Xt(0,0,Math.PI)),e.dispose(),v(t,j,p.ivory,r,-6.07,i,.19,.19,.19),v(t,j,p.peach,r+.04,-5.9,i,.16,.16,.16),T(t,r,i,2.9,1.7)}for(let e=0;e<3;e++){let n=r+9+e*1.1;b(t,p.ivory,n,-7.67,-18.7,.36,.54),v(t,j,p.leaf,n,-7.3,-18.7,.36,.25,.36);for(let e=0;e<4;e++)v(t,j,e%2?p.blush:p.peach,n+Math.sin(e*2.4)*.22,-7.09+e%2*.055,-18.7+Math.cos(e*2.4)*.22,.07,.055,.07)}yield`city-district`}j.dispose();let F=new _c;[[-2.3,.32],[2.3,.32],[2.25,.78],[1.25,.93],[.72,1.45],[-.82,1.45],[-1.45,.94],[-2.25,.8]].forEach(([e,t],n)=>n?F.lineTo(e,t):F.moveTo(e,t)),F.closePath();let ee=new $c(F,{depth:1.65,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.07,bevelThickness:.04});ee.translate(0,0,-.825);let te=new _c;te.moveTo(-1.3,.98),te.lineTo(-.77,1.47),te.lineTo(.68,1.47),te.lineTo(1.2,.98),te.closePath();let ne=new $c(te,{depth:1.38,bevelEnabled:!1});ne.translate(0,.015,-.69);let re=new hc(.35,.35,.18,10);re.rotateX(Math.PI/2);function ie(e,t,n,i,a=0){T(e,t,n,3.5,1.15);let o=new Xt(0,a,0),s=new pt().setFromEuler(o),c=(r,i,a,c,l,u=1,d=1,f=1)=>{let p=new K(a,c,l).applyQuaternion(s);v(e,r,i,t+p.x,S+p.y,n+p.z,u,d,f,o)};c(ee,g[i%g.length],0,0,0),c(ne,p.carGlass,0,0,0);for(let e of[-1.45,1.4])for(let t of[-.86,.86])c(re,p.tire,e,.38,t);for(let e of[-1,1])c(r,p.metal,e*2.27,.47,0,.12,.13,1.65);for(let e of[-.52,.52])c(r,p.headlight,2.3,.73,e,.08,.17,.31)}for(let[e,n]of t.entries()){for(let t=0;t<4;t++)ie(_[e],n.x0+7+t*(n.x1-n.x0-12)/4,-32.7,e,-.12),yield`city-car`;yield`city-district`}let I=new il(1,8,6);for(let[e,n]of t.entries()){let t=_[e];for(let e=0;e<9;e++){let e=n.x0+4+d()*(n.x1-n.x0-8),r=-38-d()*13;b(t,p.trunk,e,-7.885,r,1.2,.12,1.45);for(let n=0;n<3;n++)v(t,I,n%2?p.leaf:p.leafLight,e+(n-1)*.65,-7.45+d()*.22,r+(d()-.5)*.5,.64,.46,.6);let i=[];for(let t=0;t<9;t++){let n=t*Math.PI*2/9,a=Math.cos(n),o=Math.sin(n),s=-o,c=a;i.push(e+s*.08,-7.8500000000000005,r+c*.08,e+a*.58+s*.11,-7.37,r+o*.58+c*.11,e+a*1.05,-7.63,r+o*1.05),i.push(e+s*.08,-7.8500000000000005,r+c*.08,e+a*1.05,-7.63,r+o*1.05,e+a*.58-s*.11,-7.4,r+o*.58-c*.11)}let a=new Xn;a.setAttribute(`position`,new Z(i,3)),a.computeVertexNormals(),a.setAttribute(`uv`,new Z(new Float32Array(i.length/3*2),2)),v(t,a,p.leafLight,0,0,0),a.dispose(),yield`city-courtyard`}yield`city-district`}let L={value:0};for(let[e,t]of[[p.leaf,!0],[p.leafLight,!0],[p.trunk,!1],[p.trunkLight,!1]])e.onBeforeCompile=e=>{e.uniforms.uCoastalWind=L,e.vertexShader=`uniform float uCoastalWind;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float heightMask=smoothstep(-6.8,4.0,position.y);
        float breath=sin(uCoastalWind*.63+position.x*.035+position.z*.025);
        transformed.x+=heightMask*heightMask*breath*${t?`.22`:`.095`};
        transformed.z+=heightMask*sin(uCoastalWind*.49+position.x*.047)*${t?`.13`:`.045`};
        ${t?`transformed.y+=heightMask*sin(uCoastalWind*1.7+position.x*.7+position.z*.5)*.035;`:``}
      `)},e.customProgramCacheKey=()=>t?`coastal-foliage-wind-v1`:`coastal-trunk-wind-v1`;let ae=0,oe=new Map;for(let e of _){for(let[t,n]of e.batches)oe.has(t)||oe.set(t,[]),oe.get(t).push(...n);e.batches.clear()}for(let[e,t]of oe){let r=[];for(let e=0;e<t.length;e++){let n=t[e];r.push(n.index?n.toNonIndexed():n),e%32==31&&(yield`city-flatten`)}let i=nf(r,!1);if(!i)throw Error(`Coastal city geometry attributes do not match`);let a=new Q(i,e);a.castShadow=!1,a.receiveShadow=!0,n.add(a),ae++;for(let e of new Set([...t,...r]))e.dispose();yield`city-batch`}let R=new _s(r,new Mn({colorWrite:!1,depthWrite:!1}),C.length);R.name=`coastal-building-shadow-proxies`,R.castShadow=!0,R.frustumCulled=!1;let z=new fn;C.forEach((e,t)=>{z.position.set(e.x,e.y,e.z),z.scale.set(e.w,e.h,e.d),z.updateMatrix(),R.setMatrixAt(t,z.matrix)}),n.add(R);let se=new _s(ee,g[0],14),ce=new _s(ne,p.carGlass,14),le=new _s(re,p.tire,56),ue=new _s(r,p.headlight,28),de=new _s(r,new cl({color:15096149,emissive:14689569,emissiveIntensity:1.3,roughness:.45}),28);for(let e of[se,ce,le,ue,de])e.frustumCulled=!1,n.add(e);for(let e=0;e<14;e++)se.setColorAt(e,new X([`#b8d5cf`,`#db8a88`,`#c1c6d5`,`#dfc69b`][e%4]));let B=t[0].x0-130,fe=t[t.length-1].x1+25-B,pe=[];for(let[e,n]of t.entries()){let t=n.x1-n.x0;for(let r=0;r<8;r++)pe.push({id:pe.length,w:e,a:n.x0+4+r%2*.85,b:n.x1-5+r%2*.85,z:r<6?-17.82-r%2*.36:-19.7,speed:.72+r%3*.13,phase:r<4?r*.5+e*4:6+r*4,still:r>=6,standX:n.x0+t*.4+(r-6)*.9,scale:.89+d()*.2,skin:d(),x:0,gait:0,pauseOffset:0,cheerUntil:-1,cheerBlend:0,cheerEvent:0,heading:null,lookX:0,lookZ:24});yield`city-district`}let me=pe.length,he=new cl({color:16777215,roughness:.83}),ge=new cl({color:16777215,roughness:.9}),V=new cl({color:16777215,roughness:.87}),H=new _s(I,he,me*7),_e=new _s(new hc(.19,.155,.56,8),ge,me),ve=new _s(r,V,me*5),ye=new _s(new pc(.12,.07,3,8),he,me),be=new _s(new il(.127,8,6,0,Math.PI*2,0,Math.PI*.63),new cl({color:16777215,roughness:.9}),me),xe=new _s(I,new cl({color:2503740,roughness:.84}),me*2),Se=new _s(r,new cl({color:9596490,roughness:.75}),me),Ce=new _s(h,p.contact,me),U=[H,_e,ve,ye,be,xe,Se,Ce];for(let e of U)e.frustumCulled=!1,e.castShadow=!1,n.add(e);let we=[11890023,5406353,13878946,7510150,11509941,13803629],Te=[3361109,5133911,7629659,3626860],Ee=[15778716,12947305,9657411,14986633];pe.forEach((e,t)=>{let n=new X(Ee[Math.floor(e.skin*Ee.length)]);ye.setColorAt(t,n);for(let e=0;e<7;e++)H.setColorAt(t*7+e,n);_e.setColorAt(t,new X(we[t%we.length])),be.setColorAt(t,new X([4799024,3025192,11110480,7557437][t%4]));for(let e=0;e<5;e++)ve.setColorAt(t*5+e,new X(Te[t%4]))});let De=new fn,Oe=new fn,ke=new pt,Ae=new K(0,1,0),je=new K,Me=new K,Ne=0,Pe=0,Fe=[];function Ie(e,t,n,r,i,a,o,s,c,l=0){je.set(r,i,a).multiplyScalar(n.scale).applyQuaternion(ke),Oe.position.set(n.x+je.x,S+je.y,n.z+je.z),Oe.quaternion.copy(ke),l&&Oe.rotateX(l),Oe.scale.set(o*n.scale,s*n.scale,c*n.scale),Oe.updateMatrix(),e.setMatrixAt(t,Oe.matrix)}function Le(e,t,n,r,i,a,o){je.copy(r).add(i).multiplyScalar(.5),Me.copy(i).sub(r);let s=Me.length(),c=new pt().setFromUnitVectors(Ae,Me.normalize()),l=je.clone().multiplyScalar(n.scale).applyQuaternion(ke);Oe.position.set(n.x+l.x,S+l.y,n.z+l.z),Oe.quaternion.copy(ke).multiply(c),Oe.scale.set(a*n.scale,s*(e===H?.5:1)*n.scale,(o||a)*n.scale),Oe.updateMatrix(),e.setMatrixAt(t,Oe.matrix)}function Re(e,t,n){for(let r of pe){let i=n.mode===`playing`&&e<r.cheerUntil;r.cheerBlend+=(+!!i-r.cheerBlend)*(1-Math.exp(-t*8)),i&&(r.pauseOffset+=t);let a=(r.b-r.a)/r.speed,o=3.2,s=a*2+o*2,c=((e-r.pauseOffset+r.phase)%s+s)%s,l=!r.still,u=1;r.still?(r.x=r.standX,l=!1,u=r.id%2?-.18:.18):c<a?r.x=r.a+c*r.speed:c<a+o?(r.x=r.b,l=!1,u=-1):c<a*2+o?(r.x=r.b-(c-a-o)*r.speed,u=-1):(r.x=r.a,l=!1),i&&(l=!1);let d=Math.abs(r.x-Ne)>100,f=r.scale;d&&(r.scale=0);let p=l?Math.sin((e-r.pauseOffset+r.phase)*5.2*r.speed):Math.sin(e*.9+r.id)*.025;r.gait+=(p-r.gait)*(1-Math.exp(-t*16));let m=r.gait,h=r.still?r.id%2?-Math.PI/2:Math.PI/2:u>0?Math.PI/2:-Math.PI/2;i&&(h=Math.atan2(r.lookX-r.x,r.lookZ-r.z)),Number.isFinite(r.heading)?r.heading+=Math.atan2(Math.sin(h-r.heading),Math.cos(h-r.heading))*(1-Math.exp(-t*6)):r.heading=h,ke.setFromAxisAngle(Ae,r.heading);let g=l?Math.abs(m)*.028:0;Ie(Ce,r.id,r,0,.065,0,.58,.4,1,-Math.PI/2),Ie(_e,r.id,r,0,1.03+g,0,1,1,1),Ie(ve,r.id*5,r,0,.73+g,0,.31,.18,.23),Ie(ye,r.id,r,0,1.48+g,0,1,1,1),Ie(be,r.id,r,0,1.53+g,-.015,1,1,1),Ie(H,r.id*7,r,0,1.3+g,0,.072,.095,.07);for(let t of[-1,1]){let n=t<0?0:1,i=m*t*.42,a=new K(t*.09,.71+g,0),o=new K(t*.09,.4+g,Math.sin(i)*.23),s=new K(t*.09,.09,Math.sin(i)*.37);Le(ve,r.id*5+1+n*2,r,a,o,.115,.13),Le(ve,r.id*5+2+n*2,r,o,s,.1,.11),Ie(xe,r.id*2+n,r,s.x,.07,s.z+.035,.1,.065,.17);let c=new K(t*.215,1.24+g,0),l=new K(t*.23,.99+g,-Math.sin(i)*.18),u=new K(t*.22,.76+g,-Math.sin(i)*.29);if(r.still&&n===0&&(l.set(t*.26,1.06+g,.14),u.set(t*.1,1.23+g,.27)),r.cheerBlend>.002){let n=r.cheerBlend,i=.035+Math.abs(Math.sin(e*9+r.id*.3))*.06;l.x+=(t*.29-l.x)*n,l.y+=(1.41+g-l.y)*n,l.z+=(.16-l.z)*n,u.x+=(t*i-u.x)*n,u.y+=(1.49+g-u.y)*n,u.z+=(.32-u.z)*n}Le(H,r.id*7+1+n*3,r,c,l,.055,.06),Le(H,r.id*7+2+n*3,r,l,u,.05,.055),Ie(H,r.id*7+3+n*3,r,u.x,u.y,u.z,.055,.065,.055)}Ie(Se,r.id,r,-.24,.71+g,.02,r.id%4==0?.17:0,r.id%4==0?.22:0,r.id%4==0?.11:0),r.scale=f}for(let e of U)e.instanceMatrix.needsUpdate=!0}function ze(e,t={},r=[]){p.frond.userData.palmTime.value=e;let i=Ve.clamp(e-Pe,0,.05);Pe=e,L.value=e;for(let t of r)if(t.type===`catch`){let r=pe.filter(e=>Math.abs(e.x-t.position.x)<20).sort((e,n)=>Math.abs(e.x-t.position.x)-Math.abs(n.x-t.position.x)).slice(0,4);for(let i of r)i.cheerUntil=e+1.5,i.cheerEvent=t.id,i.lookX=t.position.x,i.lookZ=t.position.z-n.position.z}Re(e,i,t),p.window.emissiveIntensity=.86+Math.sin(e*.23)*.035,p.neonPink.emissiveIntensity=1.3+Math.sin(e*.31)*.055,p.neonCyan.emissiveIntensity=.91+Math.sin(e*.27+.7)*.045,Fe=[];for(let t=0;t<14;t++){let n=t%2?1:-1,r=4.2+t%3*.8,i=t*1.7,a=e*r+1.2/.17*(Math.sin(e*.17+i)-Math.sin(i)),o=B+((t/14*fe+a*n)%fe+fe)%fe;t<4&&Fe.push({x:o,speed:r+1.2*Math.cos(e*.17+i)});let s=n>0?-24.1:-27.9,c=Math.abs(o-Ne)>95;De.position.set(o,S,s),De.rotation.set(0,n<0?Math.PI:0,0),De.scale.setScalar(+!c),De.updateMatrix(),se.setMatrixAt(t,De.matrix),ce.setMatrixAt(t,De.matrix);let l=0;for(let e of[-1.45,1.4])for(let r of[-.86,.86])De.position.set(o+n*e,-7.57,s+n*r),De.updateMatrix(),le.setMatrixAt(t*4+l++,De.matrix);for(let e=0;e<2;e++)De.position.set(o+n*2.3,-7.220000000000001,s+(e?-.52:.52)),De.scale.set(c?0:.08,c?0:.17,c?0:.31),De.updateMatrix(),ue.setMatrixAt(t*2+e,De.matrix),De.position.set(o-n*2.26,-7.23,s+(e?-.54:.54)),De.scale.set(c?0:.08,c?0:.14,c?0:.28),De.updateMatrix(),de.setMatrixAt(t*2+e,De.matrix)}for(let e of[se,ce,le,ue,de])e.instanceMatrix.needsUpdate=!0}let Be=gp(n,w);function W(e){Ne=e}return ze(0),{group:n,update:ze,setFocus:W,lifeState:()=>({time:Pe,wind:Math.sin(Pe*.63)*.22,pedestrians:pe.slice(0,8).map(e=>({x:e.x,z:e.z,gait:e.gait,standing:e.still})),reactions:pe.filter(e=>e.cheerBlend>.1).map(e=>({id:e.id,eventId:e.cheerEvent,x:+e.x.toFixed(3),applause:+e.cheerBlend.toFixed(3)})),traffic:Fe}),ready:Be.ready,stats:{districts:_.length,staticMeshes:ae,trafficVehicles:14,pedestrians:me}}}function vp(e,n,r){let i=new Fo;i.name=`coastalSeabirds`,e.add(i);let a=new pc(.095,.34,3,7);a.rotateX(Math.PI/2);let o=new il(.082,7,5);o.translate(0,.065,.25);let s=new gc(.1,.24,3);s.rotateX(-Math.PI/2),s.translate(0,0,-.34);let c=new gc(.043,.22,6);c.rotateX(Math.PI/2),c.translate(0,.045,.4);let l=new il(.02,5,4);l.translate(-.073,.088,.276);let u=l.clone();u.translate(.146,0,0);let d=[a,o,s,c,l,u].map((e,t)=>{let n=e.index?e.toNonIndexed():e.clone(),r=new X(t===3?`#c6a56c`:t>3?`#22343c`:`#e5e7dd`),i=new Float32Array(n.attributes.position.count*3);for(let e=0;e<i.length;e+=3)i[e]=r.r,i[e+1]=r.g,i[e+2]=r.b;return n.setAttribute(`color`,new Bn(i,3)),n}),f=nf(d,!1);[a,o,s,c,l,u,...d].forEach(e=>e.dispose());let p=[],m=[],h=[];for(let e=0;e<=7;e++){let t=e/7,n=.07+t*.54,r=Math.sin(t*Math.PI)*.06,i=.32*(1-t*.24),a=-.1*t*t;p.push(n,r,a+i*.4,n,r,a-i*.6);let o=new X(e>5?`#34454b`:`#e5e7dd`);if(m.push(o.r,o.g,o.b,o.r,o.g,o.b),e){let t=e*2;h.push(t-2,t,t-1,t-1,t,t+1)}}let g=new Xn;g.setAttribute(`position`,new Z(p,3)),g.setAttribute(`color`,new Z(m,3)),g.setIndex(h),g.computeVertexNormals();let _=[],v=[],y=[];for(let e=0;e<=7;e++){let t=e/7,n=.245*(1-t*.9),r=-.06-t*.2;_.push(t*.52,Math.sin(t*Math.PI)*.025,r+n*.4,t*.52,0,r-n*.6+(e>3&&e%2?-.045:0));let i=new X(e>3?`#34454b`:`#d4d8cd`);if(v.push(i.r,i.g,i.b,i.r,i.g,i.b),e){let t=e*2;y.push(t-2,t,t-1,t-1,t,t+1)}}let b=new Xn;b.setAttribute(`position`,new Z(_,3)),b.setAttribute(`color`,new Z(v,3)),b.setIndex(y),b.computeVertexNormals();let x=new _s(f,new cl({vertexColors:!0,roughness:.8}),12),S=new _s(g,new cl({vertexColors:!0,side:2,roughness:.8}),24),C=new _s(b,S.material,24);x.frustumCulled=S.frustumCulled=C.frustumCulled=!1,i.add(x,S,C);let w=new fn,T=new pt,E=new pt,D=new pt,O=new pt,k=new K(0,0,1),A=new K(0,1,0),j=new Xt(0,0,0,`YXZ`),M=new K;w.rotation.order=`YXZ`;let N=Array.from({length:12},()=>new K),P=r-n+160,F=Array.from({length:2},()=>({at:-100,duration:2.2,origin:new K,height:0,id:0,kind:``})),ee=-100,te=0,ne=0;function re(e,r={},i=[]){ne=e;for(let n of i)if([`release`,`low`].includes(n.type)&&e-ee>2.8){let i=F[te++%2],a=r.bars?.[(r.active||0)+1]?.bar?.position;i.at=e,i.origin.set(n.position.x,n.position.y,n.position.z),i.id=n.id,i.kind=n.type,i.height=n.type===`low`?n.position.y+2.2:Math.max(n.position.y+2.1,(a?.y??n.position.y+1)+1.25),ee=e,r.mode===`playing`&&t.bird?.()}for(let t=0;t<12;t++){let i=Math.floor(t/6),a=t%6,o=n+(e*2.8+50+i*P*.52)%P-40-Math.floor((a+1)/2)*2.2,s=-27-i*21+Math.sin(e*.13+i*2)*4+(a%2?1:-1)*Math.ceil(a/2)*1.65,c=8.5+i*4.5+Math.sin(e*.32+a*.8)*.45,l=Math.atan2(2.8,Math.cos(e*.13+i*2)*.52),u=-Math.cos(e*.32+a*.8)*.048,d=-Math.sin(e*.13+i*2)*.11,f=1,p=a===0?F[i]:null,m=p?(e-p.at)/p.duration:2;if(r.mode===`playing`&&m>=0&&m<1){let e=m,t=1-e;o=p.origin.x+t*t*t*10+3*t*t*e+3*t*e*e*-12+e*e*e*-25,c=p.height+t*t*t*1.1+3*t*t*e*-.2+3*t*e*e*.6+e*e*e*2,s=p.origin.z+t*t*t*-4+3*t*t*e*-3.2+3*t*e*e*-4.2+e*e*e*-4;let n=3*t*t*-9+6*t*e*-13+3*e*e*-13,r=3*t*t*-1.3+6*t*e*.8+3*e*e*1.4,i=3*t*t*(-3.2+4)+6*t*e*-1+3*e*e*(-4+4.2);l=Math.atan2(n,i),u=-Math.atan2(r,Math.hypot(n,i)),d=Math.sin(e*Math.PI)*.38,f=.72}N[t].set(o,c,s),w.position.copy(N[t]),w.rotation.set(u,l,d),w.scale.setScalar(f),w.updateMatrix(),x.setMatrixAt(t,w.matrix),T.setFromEuler(j.set(u,l,d));let h=Ve.smoothstep(Math.sin(e*.38+a*.7),-.05,.5),g=Math.sin(e*5.4+a*.55),_=.025+g*Ve.lerp(.46,.04,h);for(let e=0;e<2;e++){let n=e?1:-1;E.setFromAxisAngle(k,n*_),O.copy(T).multiply(E),w.position.copy(N[t]),w.quaternion.copy(O),w.scale.set(n*f,f,f),w.updateMatrix(),S.setMatrixAt(t*2+e,w.matrix),M.set(n*.61*f,0,-.1*f).applyQuaternion(O).add(N[t]),D.setFromAxisAngle(A,n*Math.max(0,-g)*.44*(1-h)),w.position.copy(M),w.quaternion.copy(O).multiply(D),w.updateMatrix(),C.setMatrixAt(t*2+e,w.matrix)}}x.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=!0}return re(0),{group:i,update:re,positions:()=>N.map(e=>e.toArray().map(e=>+e.toFixed(3))),reactions:()=>F.filter(e=>ne-e.at>=0&&ne-e.at<e.duration).map(e=>({cause:e.kind,eventId:e.id,at:e.at,duration:e.duration,origin:e.origin.toArray()}))}}function yp(e,t,n){let r=new Gs([new K(e-40,n,-23),new K(e+10,n,-25),new K(t-35,n,-24),new K(t+15,n,-19),new K(t-20,n,-12),new K(e+30,n,-11),new K(e-35,n,-14)],!0,`catmullrom`,.16);r.arcLengthDivisions=600;let i=new K,a=new K,o=r.getLength()/2.8;return{sample(e,t,n){let s=((e/o+t)%1+1)%1;return r.getPointAt(s,i),r.getTangentAt(s,a),n.position.copy(i),n.rotation.y=Math.atan2(-a.x,-a.z),n.rotation.z=Math.sin(e*.52+t*10)*.009,n.position.y+=.035+Math.sin(e*.85+t*8)*.045,{x:i.x,z:i.z,dx:a.x,dz:a.z}}}}var bp=Math.PI*2,xp=new K(0,1,0),Sp=(e,t,n)=>Ve.smoothstep(n,e,t),Cp=(e,t)=>(e%t+t)%t,wp=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function Tp(e){let t=e.map(([e,t,n=[0,0,0],r=[1,1,1],i=[0,0,0]])=>{let a=e.clone();if(a.index){let e=a.toNonIndexed();a.dispose(),a=e}a.applyMatrix4(new J().compose(new K(...n),new pt().setFromEuler(new Xt(...i)),new K(...r)));for(let e of Object.keys(a.attributes))[`position`,`normal`].includes(e)||a.deleteAttribute(e);let o=new X(t),s=new Float32Array(a.attributes.position.count*3);for(let e=0;e<s.length;e+=3)s[e]=o.r,s[e+1]=o.g,s[e+2]=o.b;return a.setAttribute(`color`,new Bn(s,3)),a}),n=nf(t,!1);return t.forEach(e=>e.dispose()),n}function Ep(e=!1,t=!1){let n=[],r=[],i=[],a=new X(t?`#459c78`:`#e8e2cf`),o=new X(t?`#2e7292`:`#3c4a4d`);for(let t=0;t<=8;t++){let s=t/8,c=e?s*.66:s*.65,l=e?-.15-s*.23:-s*s*.15,u=e?.29*(1-s*.84):.34*(1-s*.24),d=e&&t>3?t%2?-.07:.035:0;n.push(c,Math.sin(s*Math.PI)*.045,l+u*.42,c,0,l-u*.58+d);let f=e?o:a;if(r.push(f.r,f.g,f.b,f.r,f.g,f.b),t){let e=t*2;i.push(e-2,e,e-1,e-1,e,e+1)}}let s=new Xn;return s.setAttribute(`position`,new Z(n,3)),s.setAttribute(`color`,new Z(r,3)),s.setIndex(i),s.computeVertexNormals(),s}function Dp(e,t,n){let r=new Fo,i=n.sphere,a=n.cone;r.rotation.order=`YXZ`;let o=e===`pelican`,s=[[i,o?`#e9e0c7`:`#399b75`,[0,.08,0],o?[.26,.3,.52]:[.16,.24,.25]],[i,o?`#ddd3af`:`#66b989`,[0,.35,.25],o?[.13,.25,.13]:[.13,.18,.12]],[i,o?`#eee6ce`:`#54a477`,[0,.58,.34],o?[.16,.17,.19]:[.14,.15,.15]],[a,o?`#d59d55`:`#e1c37c`,[0,o?.55:.58,o?.72:.51],o?[.065,.54,.075]:[.065,.17,.08],[Math.PI/2,0,0]],[i,o?`#c7a06a`:`#d7bc74`,[0,o?.49:.52,o?.59:.47],o?[.075,.08,.29]:[.065,.07,.06]],[a,o?`#5e625b`:`#22778b`,[0,-.01,-.49],o?[.14,.34,.11]:[.1,.52,.06],[-Math.PI/2,0,0]]];for(let e of[-1,1])s.push([i,`#b7a26b`,[e*.14,.62,.42],[.047,.045,.03]]),s.push([i,`#152b2c`,[e*.168,.62,.432],[.023,.024,.022]]);o||(s.push([i,`#e1d5a4`,[0,.45,.39],[.09,.11,.1]]),s.push([i,`#d48a62`,[0,.2,.18],[.135,.17,.16]]),s.push([a,`#bd9c60`,[0,.53,.555],[.047,.1,.045],[0,0,Math.PI]]));let c=new Q(Tp(s),t);c.castShadow=!1,r.add(c);let l=new Fo;l.add(new Q(Tp([-1,1].flatMap(e=>[[n.box,o?`#786b4b`:`#5b6856`,[e*.105,-.26,.02],[.045,.22,.045]],[i,o?`#786b4b`:`#5b6856`,[e*.105,-.36,.09],[.1,.035,.13]]])),t)),r.add(l);let u=[];for(let e of[-1,1]){let i=new Fo;i.position.set(e*.15,.18,0),i.scale.x=e;let a=new Q(o?n.wing:n.parrotWing,t);i.add(a);let s=new Fo;s.position.set(.65,0,-.15),i.add(s),s.add(new Q(o?n.outer:n.parrotOuter,t)),r.add(i),u.push({shoulder:i,elbow:s,sign:e})}let d=null;return o&&(d=new Q(n.fish,t),d.position.set(0,.45,.89),d.rotation.set(0,Math.PI/2,.32),d.scale.setScalar(.65),r.add(d)),{group:r,wings:u,body:c,legs:l,fish:d,kind:e}}function Op(e,t,n,r=0,i=0){let a=Math.sin(t*7.4),o=Math.max(0,-a),s=(.12+a*.55)*n;for(let{shoulder:t,elbow:r,sign:i}of e.wings)t.rotation.z=s*i,t.rotation.y=i*Ve.lerp(1.08,-.07,n),t.rotation.x=(1-n)*.4,t.scale.y=Ve.lerp(.7,1,n),r.rotation.y=(1-n)*1.03+o*.46*n,r.rotation.z=o*.18;e.group.rotation.z=r,e.body.rotation.x=i*.18,e.legs.rotation.x=n*.95,e.legs.scale.y=.65+.35*(1-n),e.fish&&(e.fish.rotation.z=.32+Math.sin(t*4.3)*.11,e.fish.visible=n>.2)}function kp(e,n,r){let i=new Fo;i.name=`coastal-authored-surprises`,e.add(i);let a=new il(1,10,7),o=new gr(1,1,1),s=new gc(1,1,10),c=new cl({vertexColors:!0,roughness:.79,side:2}),l=Tp([[a,`#a6c8ca`,[0,0,0],[.1,.12,.36]],[s,`#527d8d`,[0,0,-.37],[.18,.22,.045],[-Math.PI/2,0,0]],[s,`#81a9ac`,[0,.13,-.03],[.07,.17,.13]],...[-1,1].map(e=>[a,`#192e39`,[e*.075,.035,.22],[.025,.025,.025]])]),u={sphere:a,box:o,cone:s,fish:l,wing:Ep(),outer:Ep(!0),parrotWing:Ep(!1,!0),parrotOuter:Ep(!0,!0)},d=[0,2].map((e,t)=>{let a=Dp(`pelican`,c,u);i.add(a.group);let o=n[e].x0+11,s=-10-t*2,l=new K(o,r+1.485,s),d=new Gs([l,new K(o+6,r+4.8,s-4),new K(o+17,r+8.2,s-13),new K(o+3,r+9,s-25),new K(o-17,r+6.5,s-12),new K(o-6,r+3.3,s-3),l],!1,`catmullrom`,.35);return{...a,x:o,z:s,phase:t*11,district:e,route:d,perch:l,lastPhase:``}}),f=Dp(`parrot`,c,u);f.group.scale.setScalar(.63),i.add(f.group);let p=[];for(let e of d)p.push([new hc(.18,.22,1.05,10),`#768d87`,[e.x,r+.49,e.z]]),p.push([new hc(.3,.3,.1,10),`#b5b6a3`,[e.x,r+1.04,e.z]]),p.push([new al(.2,.035,5,12),`#c0a67e`,[e.x,r+.79,e.z],[1,1,1],[Math.PI/2,0,0]]);i.add(new Q(Tp(p),c)),p.forEach(([e])=>e.dispose());let m=new _s(l,c,15);m.frustumCulled=!1,i.add(m);let h=new Vr(1,1);h.rotateX(-Math.PI/2);let g=new ls(new Float32Array(6),1);h.setAttribute(`aFade`,g);let _=new _s(h,new wr({transparent:!0,depthWrite:!1,side:2,uniforms:{uColor:{value:new X(`#bfd9d0`)}},vertexShader:`attribute float aFade;varying vec2 vUv;varying float vFade;varying float vPhase;
      void main(){vUv=uv;vFade=aFade;vPhase=instanceMatrix[3].x*.7+instanceMatrix[3].z*1.3;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uColor;varying vec2 vUv;varying float vFade;varying float vPhase;
      void main(){vec2 p=(vUv-.5)*2.;float angle=atan(p.y,p.x);float radius=length(p)*(1.+.025*sin(angle*5.+vPhase));
        float band=smoothstep(.66,.78,radius)*(1.-smoothstep(.81,.98,radius));float arc=smoothstep(-.35,.65,sin(angle*2.+vPhase));
        gl_FragColor=vec4(uColor,band*arc*vFade*.12);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),6);_.frustumCulled=!1,i.add(_);let v=new _s(new il(.038,5,4),new Mn({color:`#d9f0e8`,transparent:!0,opacity:.75,depthWrite:!1}),18);v.frustumCulled=!1,i.add(v);let y=Array.from({length:3},()=>({at:-100,x:0,z:0,height:1,duration:.9,id:0,cause:``})),b=new Uint8Array(4096);for(let e=0;e<32;e++)for(let t=0;t<32;t++){let n=(e*32+t)*4,r=Math.hypot((t-15.5)/16,(e-15.5)/16);b.set([255,255,255,Math.round(Math.max(0,1-r)**2*150)],n)}let x=new as(b,32,32,M);x.magFilter=x.minFilter=w,x.needsUpdate=!0;let S=new Vr(1,1);S.rotateX(-Math.PI/2);let C=new _s(S,new Mn({color:`#143e41`,map:x,transparent:!0,opacity:.5,depthWrite:!1}),4);C.frustumCulled=!1,i.add(C);let T=new Fo;i.add(T);let E=[[new al(.7,.25,8,20),`#e7b34f`,[0,.22,0],[1,1,.82],[Math.PI/2,0,0]],[a,`#efc45f`,[0,.52,.62],[.3,.51,.28]],[a,`#f4ce6b`,[0,.94,.67],[.34,.32,.34]],[o,`#d77c43`,[0,.88,.99],[.39,.12,.24]],[s,`#efc45f`,[0,.4,-.74],[.21,.48,.11],[-.55,0,0]],...[-1,1].map(e=>[a,`#223748`,[e*.3,1,.78],[.055,.075,.055]])];T.add(new Q(Tp(E),c)),E[0][0].dispose();let D=n[1].x0+12,O=new Fo;i.add(O);let k=new Q(Tp([[a,`#cf7853`,[0,.34,0],[.25,.12,.17]],[a,`#e29c69`,[0,.39,.03],[.18,.07,.13]],...[-1,1].flatMap(e=>[[o,`#bd7357`,[e*.1,.48,.11],[.025,.16,.025]],[a,`#22383a`,[e*.1,.57,.11],[.037,.045,.035]]]),[a,`#a9d2c1`,[0,.12,0],[.88,.065,.34]],[o,`#eee1bd`,[0,.19,0],[.75,.012,.06]]]),c);O.add(k);let A=[];for(let e of[-1,1]){let t=new Fo;t.position.set(e*.27,.35,.03),t.add(new Q(Tp([[a,`#b7614e`,[e*.12,0,.04],[.17,.07,.075]],[a,`#d77b52`,[e*.25,.07,.12],[.13,.14,.08]],[s,`#f1b286`,[e*.19,.22,.12],[.055,.16,.045],[0,0,e*.35]],[s,`#f1b286`,[e*.31,.21,.12],[.055,.15,.045],[0,0,-e*.3]]]),c)),O.add(t),A.push({claw:t,sign:e})}let j=new _s(new pc(.025,.26,2,5),new cl({color:`#a65d4c`,roughness:.82}),6);O.add(j);let N=new _s(Tp([[a,`#d8ac88`,[0,1.2,0],[.13,.16,.12]],[a,`#624b38`,[0,1.3,-.025],[.14,.085,.13]],[o,`#d6d9ca`,[0,.85,0],[.34,.46,.24]],[o,`#476d7d`,[0,.53,0],[.3,.18,.24]],[o,`#476d7d`,[-.09,.27,0],[.12,.44,.15]],[o,`#476d7d`,[.09,.27,0],[.12,.44,.15]],...[-1,1].map(e=>[o,`#243e48`,[e*.09,.035,.035],[.13,.07,.22]])]),c,2);N.frustumCulled=!1,i.add(N);let P=new _s(new pc(.045,.25,2,7),new cl({color:`#cba07e`,roughness:.8}),8);P.frustumCulled=!1,i.add(P);let F=new fn,ee=new K,te=new K,ne=new K,re=new J;F.rotation.order=`YXZ`;let ie=[],I=0,L=n[0].x0,ae={},oe=null,R=-1/0,z=``,se=0,ce=0,le=null,ue=null,de=0,B=(e,t,n,r,i=1)=>{F.position.copy(n).add(r).multiplyScalar(.5),te.copy(r).sub(n);let a=te.length();F.quaternion.setFromUnitVectors(xp,te.normalize()),F.scale.set(i,a/.34,i),F.updateMatrix(),e.setMatrixAt(t,F.matrix)};function fe(e,i={},a=[],o=[]){let s=Math.min(.05,Math.max(0,e-I));I=e,ae=i,L=Number.isFinite(i.hero?.x)?i.hero.x:n[0].x0+8,ie.length=0;let c=i.mode===`playing`&&[`water`,`fumble`].includes(i.phase);if(se+=(+!!c-se)*(1-Math.exp(-s*4)),i.mode!==`playing`){le=ue=null;for(let e of y)e.at=-100}for(let t of o)if(t.type===`catch`&&(le=t),t.type===`water`&&(ue=t),[`low`,`water`].includes(t.type))for(let n=0;n<3;n++){let r=y[n];r.at=e+n*.19,r.x=t.position.x+(n-1)*1.15,r.z=t.position.z-3.1-n*.8,r.height=t.type===`water`?.85:1.1,r.duration=.84+n*.07,r.id=t.id,r.cause=t.type}for(let[n,a]of d.entries()){let s=Cp(e+a.phase,31);for(let e of o)[`low`,`water`].includes(e.type)&&Math.abs(e.position.x-a.x)<24&&s>=5&&s<13&&(a.phase+=13-s,s=13,a.reaction=e.id,t.bird?.());let c=1,l=0,u=s>=5&&s<13,d=s>=13?s-13:s+18,f=Sp(0,1,d/23);u?(a.group.position.copy(a.perch),c=0,l=1,ne.set(.2+Math.sin(e*.38)*.08,0,1)):(a.route.getPoint(f,a.group.position),a.route.getTangent(f,ne),c=Sp(0,.8,d)*(1-Sp(21.8,23,d)),l=Sp(21,23,d));let p=Math.atan2(.2+Math.sin(e*.38)*.08,1),m=Math.atan2(ne.x,ne.z);a.group.rotation.y=s<5?wp(m,p,Sp(3.8,5,s)):s<13?p:s<14.2?wp(p,m,Sp(13,14.2,s)):m;let h=le?e-le.time:99,g=u&&h>=0&&h<1&&Math.abs(le.position.x-a.x)<18?Math.sin(h*Math.PI)*.12:0;Op(a,e+a.phase,Math.max(c,g),Math.sin(f*bp)*.16*c,l),u&&(a.legs.rotation.x=0,a.legs.scale.y=1),a.group.rotation.x=-Math.atan2(ne.y,Math.hypot(ne.x,ne.z))*.45*c,a.fish&&(a.fish.visible=!0,a.fish.scale.setScalar(.65)),a.group.visible=Math.abs(a.group.position.x-L)<48;let _=s<5?`landing`:s<13?`perched`:s<17?`takeoff`:`gliding`;a.group.visible&&(ie.push({kind:`pelican-fish`,phase:_,eventId:a.reaction||0,position:a.group.position.toArray()}),_===`perched`&&a.lastPhase!==`perched`&&i.mode===`playing`&&Math.abs(a.x-L)<20&&t.bird?.()),a.lastPhase=_,F.position.set(a.x,r+1.095,a.z),F.rotation.set(0,0,0),F.scale.setScalar(a.group.visible?(1-c)*.48:0),F.updateMatrix(),C.setMatrixAt(n,F.matrix)}let l=Math.max(0,(i.active||0)-2),u=i.bars?.[l];if(i.mode===`playing`&&(i.active||0)>=3&&u){(!oe||e-R>=23)&&(oe={x:u.x,y:u.py+.435,z:-2.75,bar:l},R=e,de=0);let n=i.bars?.[oe.bar];n&&(oe.x=n.x,oe.y=n.py+.435);let r=e-R;for(let n of o)[`release`,`low`].includes(n.type)&&r>=4&&r<14&&Math.abs(n.position.x-oe.x)<15&&(R=e-14,r=14,de=n.id,t.bird?.());let a=r<4?1-Sp(2.8,4,r):r<14?0:Sp(14,15,r),s=1-Sp(0,4,r),c=Sp(14,20,r);f.group.position.set(oe.x+s*7-c*10,oe.y+s*3+c*4,oe.z-s*8-c*5),f.group.rotation.y=wp(Math.atan2(-7,8),Math.atan2(-10,-5),Sp(13,14.5,r)),Op(f,e+2,a,Math.sin(e*.7)*.11*a,1-a),f.group.visible=Math.abs(f.group.position.x-L)<21&&r<20;let d=a<.1?`perched`:r<4?`landing`:`takeoff`;f.group.visible&&(ie.push({kind:`parrot`,phase:d,bar:oe.bar,eventId:de,position:f.group.position.toArray()}),d===`perched`&&z!==`perched`&&i.mode===`playing`&&t.bird?.()),z=d}else f.group.visible=!1,oe=null,z=``,de=0;for(let t=0;t<15;t++){let i=t<6?0:1,a=t%6,o=n[i*2].x0+13,s=e*.38+i-a*.12,c=se*Math.max(0,1-Math.abs(o-L)/20),l=o+Math.sin(s)*5+c*(o>L?1:-1)*3,u=r-.08+Math.sin(e*.9+t)*.08-c*.12,d=-9-i*3+Math.cos(s)*1.4+(a%2?-.12:.12)-c*2,f=0,p=Math.atan2(Math.cos(s)*1.9,-Math.sin(s)*.532),h=!1;if(t>=12){let i=y[t-12],a=e-i.at;h=i.at>-50&&a<2.8;let o=h?i.duration:1.1,s=h?i.height:1.45,c=(h?a:Cp(e+t*3.8,17))/o;l=h?i.x+c*1.65:n[(t-12)%4].x0+17+c*3,d=h?i.z:-11-(t-12)*2,p=Math.PI/2,c>=0&&c<=1?(u=r+4*s*c*(1-c),f=-Math.atan2(4*s*(1-2*c),h?1.65:3),ie.push({kind:`leaping-fish`,eventId:h?i.id:0,cause:h?i.cause:`ambient`,position:[l,u,d]})):u=r-.6}F.position.set(l,u,d),F.rotation.set(f,p+Math.sin(e*8+t)*.065,Math.sin(e*8+t)*.025),F.scale.setScalar(Math.abs(l-L)<40?h?.9:.65:0),F.updateMatrix(),m.setMatrixAt(t,F.matrix)}m.instanceMatrix.needsUpdate=!0;for(let t=0;t<6;t++){let i=Math.floor(t/2),a=y[i],o=a.at>-50&&e-a.at<2.8,s=o?e-a.at-(t%2?a.duration:0):Cp(e+(i+12)*3.8-(t%2?1.1:0),17),c=1.05,l=.08+Math.max(0,s)*.32,u=s>=0&&s<c?Sp(0,.1,s)*(1-Sp(.18,c,s)):0;F.position.set(o?a.x+(t%2?1.65:0):n[i].x0+17+(t%2?3:0),r+.035,o?a.z:-11-i*2),F.rotation.set(0,0,0),F.scale.setScalar(u>0?l*2:0),F.updateMatrix(),_.setMatrixAt(t,F.matrix),g.setX(t,u)}_.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;for(let t=0;t<18;t++){let n=y[Math.floor(t/6)],i=e-n.at,a=t*2.39996,o=.55+t%3*.18,s=.04+(2.2+t%3*.3)*i-4.5*i*i,c=i>=0&&i<.7&&s>.02;F.position.set(n.x+Math.cos(a)*o*i,r+s,n.z+Math.sin(a)*o*i),F.rotation.set(i*2,a,0),F.scale.set(+!!c,c?1.5:0,+!!c),F.updateMatrix(),v.setMatrixAt(t,F.matrix)}v.instanceMatrix.needsUpdate=!0,T.position.set(D+Math.sin(e*.19)*1.2,r+Math.sin(e*.85)*.055,-9+Math.cos(e*.21)*.4),T.rotation.set(Math.sin(e*.51)*.025,-.5+Math.sin(e*.18)*.22,Math.sin(e*.65)*.045),T.visible=Math.abs(D-L)<40;let p=(t,n)=>{if(!ue)return 0;let r=Math.hypot(t-ue.position.x,n-ue.position.z),i=e-ue.time-r/12;return r<30&&i>=0&&i<3?Math.sin(i*10)*Math.exp(-i*1.7)*(1-r/40):0},h=p(T.position.x,T.position.z);T.rotation.z+=h*.26,T.position.y+=h*.16,F.position.set(T.position.x,r+.018,T.position.z),F.rotation.set(0,0,0),F.scale.set(T.visible?2.1:0,1,T.visible?1.7:0),F.updateMatrix(),C.setMatrixAt(2,F.matrix),T.visible&&ie.push({kind:`duck-float`,position:T.position.toArray()});let b=n[3].x0+12+Math.sin(e*.28)*3;O.position.set(b,r+Math.sin(e*1.1)*.055,-8+Math.cos(e*.28)*.6),O.rotation.set(Math.sin(e*.7)*.025,.35+Math.cos(e*.28)*.1,Math.sin(e*.9)*.045),O.visible=Math.abs(b-L)<40;let x=p(O.position.x,O.position.z);O.rotation.z+=x*.19,O.position.y+=x*.11,F.position.set(O.position.x,r+.018,O.position.z),F.rotation.set(0,O.rotation.y,0),F.scale.set(O.visible?1.9:0,1,O.visible?.7:0),F.updateMatrix(),C.setMatrixAt(3,F.matrix),C.instanceMatrix.needsUpdate=!0,ce+=(+(Math.abs(b-L)<17&&i.mode===`playing`)-ce)*(1-Math.exp(-s*3));let S=le?e-le.time:99,w=S>=0&&S<1.4&&Math.abs(le.position.x-b)<25?Math.sin(S*Math.PI/1.4):0;for(let{claw:t,sign:n}of A)t.rotation.z=n*(.15+ce*.32+w*.3+Math.sin(e*2.5+n)*(.14+ce*.18)),t.rotation.x=Math.sin(e*1.4)*.15+Math.abs(x)*.4;for(let t=0;t<6;t++){let n=t<3?-1:1;F.position.set(n*.26,.27,(t%3-1)*.12),F.rotation.set(0,n*.4,n*(1.1+Math.sin(e*3+t)*.1)),F.scale.setScalar(1),F.updateMatrix(),j.setMatrixAt(t,F.matrix)}j.instanceMatrix.needsUpdate=!0,O.visible&&ie.push({kind:`surfing-crab`,position:O.position.toArray()});for(let t=0;t<2;t++){let n=a.filter(e=>e.transit)[t];if(!n){F.scale.setScalar(0),F.updateMatrix(),N.setMatrixAt(t,F.matrix);for(let e=0;e<4;e++)P.setMatrixAt(t*4+e,F.matrix);continue}n.group.updateMatrixWorld(!0);let r=n.group.matrixWorld;F.position.set(t?-.35:.35,1.35,2.65),F.rotation.set(0,0,0),F.scale.setScalar(1),F.updateMatrix(),re.multiplyMatrices(r,F.matrix),N.setMatrixAt(t,re);let i=le&&e-le.time<1.6&&Math.abs(n.group.position.x-le.position.x)<40,o=le?e-le.time:99,s=i?Sp(0,.25,o)*(1-Sp(1.2,1.6,o)):0,c=Math.abs(n.group.position.x-L)<25;for(let i=0;i<2;i++){let a=i?1:-1,o=new K(t?-.35+a*.21:.35+a*.21,2.4,2.65),l=new K(o.x+a*.13,2.11,2.65),u=new K(o.x+a*.16,1.96,2.72);c&&i===1&&(l.set(o.x+.2,2.61,2.65),u.set(o.x+.25+Math.sin(e*5+t)*.09,2.88,2.65)),s>0&&(l.lerp(new K(o.x+a*.12,2.51,2.8),s),u.lerp(new K((t?-.35:.35)+a*(.035+Math.abs(Math.sin(e*9))*.065),2.56,2.98),s));for(let[e,a,s]of[[o,l,0],[l,u,1]]){ee.copy(e).applyMatrix4(r);let o=a.clone().applyMatrix4(r);B(P,t*4+i*2+s,ee,o,n.group.scale.x)}}(c||i)&&ie.push({kind:i?`boat-cheer`:`boat-wave`,eventId:i?le.id:0,position:n.group.position.toArray()})}N.instanceMatrix.needsUpdate=P.instanceMatrix.needsUpdate=!0}return fe(0),{group:i,update:fe,perchBar:()=>f.group.visible?oe?.bar??-1:-1,state:()=>({time:+I.toFixed(3),focus:+L.toFixed(3),district:ae.district||0,events:ie.map(e=>({...e,position:e.position.map(e=>+e.toFixed(3))})),pool:{pelicans:2,parrots:1,fish:15,ripples:6,droplets:18,duck:1,crab:1,passengers:2},waterScatter:+se.toFixed(3),reactions:{catchId:le?.id||0,waterId:ue?.id||0,fish:y.filter(e=>Ap(I,e.at,2.8)).map(e=>({eventId:e.id,cause:e.cause,at:e.at}))},parrotPerch:oe}),stats:{actors:22,instancedFish:15,pooledRipples:6,pooledDroplets:18}}}var Ap=(e,t,n)=>e>=t&&e-t<n;function jp(){let e=null,t=0,n=-1,r=[],i={release:0,catch:0,low:0,water:0},a=e=>({x:Number(e?.x)||0,y:Number(e?.y)||0,z:Number(e?.z)||0});function o(o,s={}){let c=[];if(s.mode!==`playing`)return e=null,n=-1,c;let l={phase:s.phase,active:s.active??0,release:s.releaseCount,catchAt:s.catchAt,position:a(s.hero)},u=e=>{let n={type:e,id:++t,time:o,position:{...l.position},active:l.active,release:l.release??i.release};c.push(n),r.push(n),r.length>8&&r.shift(),i[e]++};if(e){(Number.isFinite(l.release)&&Number.isFinite(e.release)?l.release>e.release:l.phase===`fly`&&e.phase===`swing`)&&(u(`release`),n=-1),l.phase===`swing`&&e.phase!==`swing`&&l.active!==e.active&&(Number.isFinite(l.catchAt)?l.catchAt>0&&Math.abs(o-l.catchAt)<.3:e.phase===`fly`)&&u(`catch`),l.phase===`swing`&&e.phase===`water`&&(n=-1);let t=l.release??i.release,r=Number.isFinite(s.velocity?.y)?s.velocity.y<-.25:l.position.y<e.position.y-.001;[`fly`,`fumble`].includes(l.phase)&&l.position.y<-2.8&&r&&n!==t&&(u(`low`),n=t),l.phase===`water`&&e.phase!==`water`&&u(`water`)}return e=l,c}return{update:o,state:()=>({counts:{...i},recent:r.map(e=>({...e,position:{...e.position}}))})}}function Mp(e,t,n){let r=new Fo;r.name=`coastal-interactive-details`,e.add(r);let i=new cl({vertexColors:!0,roughness:.72,side:2}),a=new gr(1,1,1),o=new il(1,10,7),s=new Fo;r.add(s);let c=t[0].x0+23,l=new fc([[0,0],[.37,0],[.52,.13],[.48,.3],[.3,.36],[0,.36]].map(e=>new W(...e)),16),u=new gc(.44,.19,10),d=new hc(.028,.028,1.05,6),f=[[l,`#d9954e`],[new hc(.45,.45,.1,16),`#e8d7aa`,[0,.22,0]],[u,`#4d686b`,[0,1.86,0]]];for(let e of[-1,1])for(let t of[-1,1])f.push([d,`#708887`,[e*.25,1.19,t*.25]]);f.push([o,`#c5a575`,[0,1.99,0],[.055,.075,.055]]),s.add(new Q(Tp(f),i));let p=new Fo;p.position.y=1.69,s.add(p);let m=new fc([[.04,.4],[.09,.38],[.14,.32],[.17,.19],[.23,.06],[.3,.02],[.3,0],[.25,0],[.19,.07],[.13,.26],[.04,.34]].map(e=>new W(...e)),16);m.translate(0,-.4,0),p.add(new Q(Tp([[m,`#bd9857`]]),i));let h=new Fo;p.add(h),h.add(new Q(Tp([[new hc(.014,.014,.31,5),`#435859`,[0,-.18,0]],[o,`#635b45`,[0,-.35,0],[.048,.055,.048]]]),i));let g=new K(t[2].x0+15,n+1.03,-8),_=Tp([[new hc(.13,.19,1.15,8),`#758b81`,[g.x,n+.47,g.z]],[new hc(.25,.25,.09,10),`#d1c09c`,[g.x,g.y,g.z]]]);r.add(new Q(_,i));let v=new Fo;v.rotation.order=`YXZ`,r.add(v);let y=[0,.96,0,-.58,0,0,0,0,.075,0,.96,0,0,0,.075,.58,0,0,-.58,0,0,0,-.73,0,0,0,.075,0,0,.075,0,-.73,0,.58,0,0],b=[];for(let e=0;e<4;e++){let t=new X([`#e7a4b2`,`#a3d7c6`,`#e8c98a`,`#d5c1c9`][e]);for(let e=0;e<3;e++)b.push(t.r,t.g,t.b)}let x=new Xn;x.setAttribute(`position`,new Z(y,3)),x.setAttribute(`color`,new Z(b,3)),x.computeVertexNormals(),v.add(new Q(x,i));let S=Tp([[a,`#f1dec0`,[0,.115,-.013],[.018,1.67,.018]],[a,`#f1dec0`,[0,0,-.013],[1.16,.018,.018]]]);v.add(new Q(S,i));let C=new _s(new Vr(.19,.22),new cl({color:`#edc2ba`,roughness:.85,side:2}),6);C.frustumCulled=!1,r.add(C);let w=new Xn;w.setAttribute(`position`,new Z(new Float32Array(30),3));let T=new ws(w,new vs({color:`#d2c4aa`,transparent:!0,opacity:.65}));T.frustumCulled=!1,r.add(T);let E=new fn,D=new K,O=[],k=0,A=null,j=null,M=0;function N(e,r={},i=[]){let a=Math.min(.05,Math.max(0,e-k));k=e,O.length=0;for(let e of i)e.type===`catch`&&(A=e),e.type===`water`&&(j=e);r.mode!==`playing`&&(A=j=null);let o=r.hero?.x??t[0].x0,l=A?e-A.time:99,u=j?e-j.time-Math.abs(j.position.x-c)/12:99,d=l>=0&&l<2&&Math.abs(A.position.x-c)<28?Math.sin(l*16)*Math.exp(-l*2.1):0,f=u>=0&&u<3&&Math.abs(j.position.x-c)<32?Math.sin(u*9)*Math.exp(-u*1.5):0;s.position.set(c,n+.015+Math.sin(e*.8)*.045+f*.13,-7.6),s.rotation.set(Math.sin(e*.55)*.035,0,Math.sin(e*.7)*.045+f*.21),p.rotation.z=d*.5+Math.sin(e*.7)*.025+f*.34,h.rotation.z=-d*.61-f*.39,s.visible=Math.abs(o-c)<42,s.visible&&Math.abs(d)>.04&&O.push({kind:`bell-buoy`,eventId:A.id,cause:`catch`,position:s.position.toArray()});let m=Number.isFinite(r.wind)?r.wind:.2;M+=(m-M)*(1-Math.exp(-a*2.5)),v.position.set(g.x-1.7+Math.sin(e*.53)*.45+M*.42,5.8+Math.sin(e*.76)*.27,g.z-.8+Math.sin(e*.39)*.3),v.rotation.set(-.12+Math.sin(e*.8)*.045,.85+M*.13,.1+Math.sin(e*.9)*.13+M*.07);let _=Math.abs(o-g.x)<45;v.visible=C.visible=T.visible=_,v.updateMatrixWorld(!0);for(let t=0;t<6;t++)D.set(Math.sin(e*3.3-t*.7)*(.07+t*.018),-.9-t*.24,Math.sin(e*2.2-t*.6)*.08),D.applyMatrix4(v.matrixWorld),E.position.copy(D),E.rotation.set(Math.sin(e*3-t)*.24,v.rotation.y,Math.sin(e*3.3-t*.7)*.43),E.scale.setScalar(1-t*.055),E.updateMatrix(),C.setMatrixAt(t,E.matrix);C.instanceMatrix.needsUpdate=!0;let y=w.attributes.position;for(let e=0;e<10;e++){let t=e/9;D.lerpVectors(g,v.position,t),D.y-=Math.sin(t*Math.PI)*.2,y.setXYZ(e,D.x,D.y,D.z)}y.needsUpdate=!0,_&&O.push({kind:`wind-kite`,wind:+M.toFixed(3),position:v.position.toArray()})}return N(0),{group:r,update:N,state:()=>({events:O.map(e=>({...e})),pool:{bellBuoys:1,kites:1,tailPanels:6}})}}function Np(e,t=ff){let n=new Fo;n.name=`coastal-sport-yacht`;let r=new ll({color:`#e7e6db`,roughness:.29,metalness:0,clearcoat:.65,clearcoatRoughness:.22}),i=new cl({color:`#cab18d`,roughness:.84,...t(`timber`)}),a=new ll({color:`#244d58`,metalness:.08,roughness:.12,clearcoat:.8,envMapIntensity:1.2}),o=new cl({color:`#b1bfc3`,metalness:.88,roughness:.24}),s=new ll({color:`#cabca3`,roughness:.91,sheen:.18,sheenRoughness:.8}),c=new cl({color:`#244754`,roughness:.42,metalness:.1}),l=[[-5,1.23],[-4,1.48],[-2,1.61],[.5,1.55],[2.4,1.26],[4,.76],[5.15,.24],[5.55,.035]],u=[[-1,.91],[-.97,.25],[-.74,-.34],[-.31,-.62],[0,-.67],[.31,-.62],[.74,-.34],[.97,.25],[1,.91]],d=u.length,f=[],p=[];function m(e){let t=0;for(;t<l.length-2&&e>l[t+1][0];)t++;let n=l[t],r=l[t+1],i=Ve.clamp((e-n[0])/(r[0]-n[0]),0,1),a=i*i*(3-2*i);return n[1]+(r[1]-n[1])*a}let h=e=>.22*Math.max(0,(e-1)/4.55)**2;for(let e=0;e<=56;e++){let t=-5+e/56*10.55,n=m(t);for(let[e,r]of u)f.push(e*n,r+h(t),t);if(e)for(let t=0;t<d;t++){let n=(e-1)*d+t,r=(e-1)*d+(t+1)%d,i=e*d+t,a=e*d+(t+1)%d;p.push(n,r,i,r,a,i)}}let g=new Xn;g.setAttribute(`position`,new Z(f,3)),g.setIndex(p),g.computeVertexNormals();let _=new Q(g,r);_.name=`lofted-fibreglass-hull`,n.add(_);let v=(e,t,r=0,i=0,a=0)=>{let o=new Q(e,t);return o.position.set(r,i,a),n.add(o),o},y=(e,t,n,r,i,a,o,s=.06)=>v(new cf(i,a,o,2,s),e,t,n,r),b=new _c;for(let e=0;e<=56;e++){let t=-5+e/56*10.55,n=-m(t)*.94;e?b.lineTo(n,-t):b.moveTo(n,-t)}for(let e=56;e>=0;e--){let t=-5+e/56*10.55;b.lineTo(m(t)*.94,-t)}b.closePath();let x=new nl(b);x.rotateX(-Math.PI/2),mf(x,1.5),v(x,i,0,.94,0);let S=[-1.21,1.1,-2.15,1.21,1.1,-2.15,-1.02,2.15,-1.83,1.02,2.15,-1.83,-1.17,1.1,1.35,1.17,1.1,1.35,-.94,2.15,.76,.94,2.15,.76],C=new Xn;C.setAttribute(`position`,new Z(S,3)),C.setIndex([0,2,1,1,2,3,4,5,6,5,7,6,0,4,2,2,4,6,1,3,5,3,7,5,2,6,3,3,6,7]),C.computeVertexNormals(),v(C,a),y(r,0,2.22,-.49,2.6,.18,3.85,.08),y(r,0,1.08,-.42,2.5,.16,3.75,.06);let w=(e,t,n,r=12)=>v(new ol(new Gs(e.map(e=>new K(...e))),r,t,6,!1),n);for(let e of[-1,1])w([[e*1.21,1.1,-2.15],[e*1.02,2.15,-1.83],[e*.94,2.15,.76],[e*1.17,1.1,1.35]],.026,o),w([[e*1.19,1.12,.15],[e*.98,2.15,-.05]],.025,o,4);w([[0,1.1,1.36],[0,2.15,.77]],.026,o,4),y(r,0,1.05,-3.78,2.45,.22,1.5,.12),y(s,0,1.25,-3.93,2.13,.22,.77,.1),y(s,0,1.55,-4.31,2.13,.48,.16,.07);for(let e of[-1,1])y(s,e*.88,1.27,-2.9,.39,.24,1.06,.07);y(s,0,1.16,2.69,1.68,.17,1.58,.09),y(r,0,2.45,-1.08,.98,.2,.8,.08),y(c,0,2.58,-1.08,.67,.06,.53,.025),w([[-.93,2.3,-1.55],[-.88,2.87,-1.28],[.88,2.87,-1.28],[.93,2.3,-1.55]],.042,r,16),v(new hc(.045,.045,.45,8),o,0,3.07,-1.28),y(r,0,3.29,-1.28,.69,.11,.13,.04);for(let e of[-1,1]){let t=[];for(let n=0;n<=20;n++){let r=-4.65+n/20*9.95;t.push([e*m(r)*.92,1.39+h(r),r])}w(t,.021,o,32);for(let t=0;t<9;t++){let n=-4.4+t*1.15,r=e*m(n)*.92,i=.95+h(n);v(new hc(.016,.016,.44,5),o,r,i+.22,n)}for(let t of[-4.4,2.2,4.5])y(o,e*m(t)*.83,1.03+h(t),t,.1,.045,.3,.015);let n=[];for(let t=0;t<=18;t++){let r=-4.8+t/18*10.05;n.push([e*m(r)*.985,.29+h(r),r])}w(n,.025,c,24)}let T=new _c;T.moveTo(-1.23,.91);for(let[e,t]of u.slice(1))T.lineTo(e*1.23,t);T.closePath();let E=new nl(T);return E.rotateY(Math.PI),v(E,r,0,0,-5),n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e(n),n.userData.animated=!0,n}var Pp=Ve.clamp;function Fp(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ip({x:e,z:t,width:n,depth:r,height:i,seaY:a=-8.35,seed:o=1},s,c){let l=(s-e)/(n*.5),u=(c-t)/(r*.5),d=Math.atan2(u,l),f=o*.713,p=1+.1*Math.sin(d*3+f)+.045*Math.sin(d*7-f),m=Math.hypot(l,u)/p;if(m>1)return a-.28;let h=.78+.14*Math.sin(d*2+f)+.08*Math.cos(d*5-f),g=Math.max(0,1-m*m)**1.4;return a-.28+i*g*h+Math.sin(d*5+f)*m*(1-m)*i*.08}function Lp({x:e,z:t,width:n,depth:r,height:i,seaY:a=-8.35,seed:o=1,far:s=!1,park:c=!1}){let l=[],u=[],d=[],f=[],p=c?24:s?32:40,m=c?4:s?5:6,h=new X(`#b3ae88`),g=new X(`#858d77`),_=new X(`#566f4e`),v=new X(`#415e4d`),y=new X,b=o*.713,x=(o,s)=>{let c=1+.1*Math.sin(s*3+b)+.045*Math.sin(s*7-b),f=e+Math.cos(s)*n*.5*o*c,p=t+Math.sin(s)*r*.5*o*c,m=.78+.14*Math.sin(s*2+b)+.08*Math.cos(s*5-b),x=Math.max(0,1-o*o)**1.4,S=a-.28+i*x*m+Math.sin(s*5+b)*o*(1-o)*i*.08;l.push(f,S,p),u.push(f/5,p/5);let C=Ve.smoothstep(S-a,.55,2.6);y.copy(h).lerp(g,Pp((S-a)/1.1,0,1)).lerp(_,C),y.lerp(v,(.5+.5*Math.sin(s*3+b))*C*.24),d.push(y.r,y.g,y.b)};x(0,0);for(let e=1;e<=m;e++)for(let t=0;t<p;t++)x(e/m,t/p*Math.PI*2);for(let e=0;e<p;e++)f.push(0,1+(e+1)%p,1+e);for(let e=1;e<m;e++)for(let t=0;t<p;t++){let n=1+(e-1)*p+t,r=1+(e-1)*p+(t+1)%p,i=n+p,a=r+p;f.push(n,r,i,r,a,i)}let S=new Xn;return S.setAttribute(`position`,new Z(l,3)),S.setAttribute(`uv`,new Z(u,2)),S.setAttribute(`color`,new Z(d,3)),S.setIndex(f),S.computeVertexNormals(),S.computeBoundingSphere(),S}function Rp(e,t){let n=new Fo;n.name=t,e.add(n);let r=new Map,i=new J,a=new pt,o=new K,s=new K;function c(e,t,n=[0,0,0],c=[1,1,1],l=null,u=null){s.fromArray(n),o.fromArray(c),u?a.setFromEuler(u):a.identity(),i.compose(s,a,o);let d=e.clone().applyMatrix4(i);if(d.index){let e=d.toNonIndexed();d.dispose(),d=e}for(let e of Object.keys(d.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||d.deleteAttribute(e);d.attributes.uv||mf(d,3);let f=d.attributes.position.count;if(l||!d.attributes.color){let e=new X(l||`#ffffff`),t=new Float32Array(f*3);for(let n=0;n<f;n++)e.toArray(t,n*3);d.setAttribute(`color`,new Z(t,3))}r.has(t)||r.set(t,[]),r.get(t).push(d)}function*l(){for(let[e,i]of r){let r=nf(i,!1);if(!r)throw Error(`Landscape geometry layout mismatch`);r.computeBoundingBox(),r.computeBoundingSphere();let a=new Q(r,e);a.receiveShadow=!0,a.name=`${t}-${e.name}`,n.add(a),i.forEach(e=>e.dispose()),yield`landscape-batch`}return r.clear(),n}return{add:c,finish:()=>$d(l()),finishSteps:l,group:n}}function*zp(e,t,{seaY:n=-8.35,quayY:r=-7.95,materials:i={},palmMaterial:a=null}={}){if(!t?.length||t.some(e=>!Number.isFinite(e.x0)||!Number.isFinite(e.x1)||e.x1<=e.x0))throw Error(`Landscape requires finite coastal extents`);let o=new Fo;o.name=`sculpted-coastal-landscape`,e.add(o);let s=(e,t,n)=>{let r=e?.clone()||new cl({roughness:1});return r.name=t,r.vertexColors=!0,r.color.set(n||`#ffffff`),r},c=s(i.stone,`island-rock-scrub`);c.roughness=1,c.normalScale&&c.normalScale.multiplyScalar(.48);let l=s(null,`distant-coastal-haze`,`#8ba39a`),u=s(i.grass,`coastal-canopy`);u.bumpScale=.025;let d=s(i.wood,`landscape-timber`),f=s(i.stucco||i.stone,`lighthouse-plaster`),p=s(i.metal,`landscape-bronze`),m=s(null,`lighthouse-lantern`,`#d9be83`);m.emissive.set(`#e0a664`),m.emissiveIntensity=.35,m.roughness=.28;let h=new il(1,8,4),g=new hc(1,1,1,8),_=new gr(1,1,1),v=[],y=[],b=[],x=t[0].x0,S=0;function C(e,t){let r=Lp({...t,seaY:n});e.add(r,t.far?l:c),r.dispose()}function w(e,t,n,r,i){e.add(g,d,[t,i+r*.7,n],[r*.065,r*1.4,r*.065],`#776b50`);for(let a=0;a<3;a++)e.add(h,u,[t+Math.sin(a*2.4)*r*.3,i+r*(1.2+(a===0?.3:0)),n+Math.cos(a*2.4)*r*.27],[r*.63,r*.37,r*.56],[`#64764e`,`#768354`,`#526d4e`][a])}function T(e,t,n,r,i,o){let s=new K(t+.3,i+r,n);if(e.add(g,d,[t+.15,i+r*.5,n],[.12,r,.12],`#8c8060`,new Xt(0,0,-.035)),a){let t=_f(s,o);y.push({geometry:t,zone:e.group})}else for(let r=0;r<7;r++)e.add(h,u,[t+Math.sin(r*2.4),s.y,n+Math.cos(r*2.4)],[1.5,.2,.6],`#657d4b`,new Xt(0,r*2.4,.15))}for(let[e,i]of t.entries()){let t=Fp(9719+e*127),a=i.x1-i.x0,s=(i.x0+i.x1)/2,l=Rp(o,`coastal-vista-${e}`),u=Rp(o,`coastal-park-${e}`),d=e===0?i.x0-180:i.x0,y=i.x1-d,x=Math.ceil(y/28);for(let r=0;r<x;r++){let i=d+(r+.35)*y/x,a=-62-t()*15,o={x:i,z:a,width:24+t()*10,depth:17+t()*8,height:1.3+t()*1.2,seed:e*17+r,seaY:n};C(u,{...o,park:!0}),w(u,i-3,a-1,2.5+t()*1.1,Ip(o,i-3,a-1)),r%2==0&&w(u,i+3,a+2,2.7+t()*1.1,Ip(o,i+3,a+2)),yield`landscape-grove`}C(l,{x:s-18,z:-221-e%2*16,width:a*.83+35,depth:72,height:13+e*2.2,seed:34+e});let S={x:s+a*.34,z:-179,width:52,depth:32,height:5.5+t()*2.5,seed:81+e,seaY:n};C(l,S);for(let e=0;e<3;e++){let n=S.x+(e-1)*8,r=S.z+8+e%2*3;T(l,n,r,7+t()*2,Ip(S,n,r),t)}if(e===0&&(C(l,{x:i.x0-235,z:-185,width:100,depth:48,height:18,seed:412}),C(l,{x:i.x0-310,z:-260,width:170,depth:66,height:19,seed:413})),e%4==1){let e=i.x0-240,t=-178,r={x:e,z:t,width:26,depth:20,height:12,seed:711,seaY:n},a=Ip(r,e,t)+.08;C(l,r);let o=new hc(1.04,1.42,7.6,16);l.add(o,f,[e,a+3.8,t],[1,1,1],`#eee5cd`),o.dispose();let s=new hc(1.7,1.85,.42,16);l.add(s,c,[e,a+.12,t],[1,1,1],`#bab8a3`),s.dispose();for(let n of[a+6.8,a+8.25])l.add(g,p,[e,n,t],[1.4,.13,1.4],`#566966`);for(let n=0;n<8;n++){let r=n*Math.PI/4;l.add(g,p,[e+Math.sin(r)*1.2,a+7.55,t+Math.cos(r)*1.2],[.035,1.4,.035],`#526463`)}l.add(g,m,[e,a+7.55,t],[.74,1.2,.74],`#e2c99c`);let u=new gc(1.55,.88,16);l.add(u,c,[e,a+8.75,t],[1,1,1],`#9b6f5c`),u.dispose(),b.push({kind:`lighthouse`,position:[e,a+4,t]})}if(e%4==2){let e=i.x0-195,t=-179,r=[];for(let i=0;i<=12;i++){let a=i/12*Math.PI;r.push(new K(e+Math.cos(a)*9,n+8.2+Math.sin(a)*7,t+Math.sin(a*2)*.65))}let a=new ol(new Gs(r),24,2.05,7,!1),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setY(e,o.getY(e)+Math.sin(o.getX(e)*1.7+o.getZ(e))*.18);a.computeVertexNormals(),l.add(a,c,[0,0,0],[1,1,1],`#a5a18a`),a.dispose();for(let n of[-1,1])C(l,{x:e+n*9,z:t,width:15,depth:22,height:12,seed:99+n});b.push({kind:`limestone-arch`,position:[e,n+13,t]})}for(let e=0;e<3;e++){let i=d+(e+.5)*y/3;for(let e=0;e<5;e++)u.add(h,c,[i+(t()-.5)*.5,n+.15+t()*.2,-25.3+e*.72],[.65+t()*.35,.35+t()*.25,.65],`#9a9c89`);for(let e=0;e<3;e++)u.add(_,c,[i+2.8,r-.13-e*.16,-24.2+e*.44],[2.2,.24,.62],`#b5b5a1`)}let E=yield*l.finishSteps(),D=yield*u.finishSteps();v.push({group:E,near:D,nearStart:d,x0:i.x0,x1:i.x1,center:s,palms:null}),yield`landscape-zone`}let E=Rp(o,`distant-tropical-headlands`),D=t[0].x0-550,O=t.at(-1).x1+150;for(let e=D,t=0;e<O+160;e+=145,t++)C(E,{x:e,z:-343-t%2*38,width:235,depth:100,height:24+t%3*4,seed:143+t,far:!0});if(yield*E.finishSteps(),y.length)for(let e of v){let t=y.filter(t=>t.zone===e.group).map(e=>e.geometry),n=nf(t,!1);n.computeBoundingSphere();let r=new Q(n,a);r.name=`landscape-wind-palms`,e.group.add(r),e.palms=r,t.forEach(e=>e.dispose()),yield`landscape-palms`}h.dispose(),g.dispose(),_.dispose();let k={zones:v.length,meshes:0,triangles:0,networkTextures:0,palms:y.length,landmarks:b.map(e=>({...e}))};o.traverse(e=>{e.isMesh&&(k.meshes++,k.triangles+=(e.geometry.index?.count||e.geometry.attributes.position.count)/3)});function A(e){if(Number.isFinite(e)){x=e;for(let t of v){let n=Math.max(t.x0-e,0,e-t.x1);t.near.visible=Math.max(t.nearStart-e,0,e-t.x1)<125,t.palms&&(t.palms.visible=n<180)}}}function j(e,t={}){S=Number.isFinite(e)?e:S,A(t.hero?.x)}return A(x),{group:o,update:j,setFocus:A,stats:k,state:()=>({time:+S.toFixed(3),focus:+x.toFixed(3),vista:v.findIndex(e=>x>=e.x0&&x<=e.x1),features:b.map(e=>({...e})),...k})}}var Bp=-8.35,Vp=-7.95,Hp={x:-7,y:-3.5,z:0,width:9,depth:7},Up=new K(-.35,.1,-.93).normalize();function Wp(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);if(e===`deck`){n.fillStyle=`#c6a17a`,n.fillRect(0,0,256,256);for(let e=0;e<8;e++){n.fillStyle=e%2?`#ba946e`:`#c8a783`,n.fillRect(0,e*32+1,256,30),n.fillStyle=`#715c45`,n.fillRect(0,e*32,256,1);for(let t=0;t<12;t++)n.fillStyle=`rgba(86,62,40,${.035+t%3*.012})`,n.fillRect((t*37+e*13)%256,e*32+3+t*2,40+t*8,1);n.fillStyle=`rgba(82,60,38,.45)`,n.fillRect(e%2*128+10,e*32+7,2,2),n.fillRect(e%2*128+10,e*32+24,2,2)}}else{n.fillStyle=e===`sand`?`#d5c7a4`:e===`grass`?`#8d9c79`:`#c1bfb3`,n.fillRect(0,0,256,256);let t=e===`sand`?913:171,r=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let e=0;e<4200;e++){let e=.018+r()*.05;n.fillStyle=r()>.5?`rgba(255,250,226,${e})`:`rgba(61,66,59,${e})`,n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}if(e===`stone`){n.strokeStyle=`rgba(68,76,77,.2)`,n.lineWidth=1;for(let e=0;e<=4;e++)n.beginPath(),n.moveTo(e*64,0),n.lineTo(e*64,256),n.stroke(),n.beginPath(),n.moveTo(0,e*64),n.lineTo(256,e*64),n.stroke()}}let r=new Is(t);return r.colorSpace=z,r.wrapS=r.wrapT=v,r.anisotropy=4,r}function Gp(e,t){let n=e.image.getContext(`2d`).getImageData(0,0,256,256).data,r=new Uint8Array(262144),i=new Uint8Array(r.length);for(let e=0;e<256;e++)for(let a=0;a<256;a++){let o=(e*256+a)*4,s=(n[o]+n[o+1]+n[o+2])/765,c=Math.sin(a*.37+Math.sin(e*.12)*1.7)*Math.sin(a*.063+e*.11),l=t===`sand`?Math.sin(a*.12+e*.035+Math.sin(e*.04))*.1:0,u=Ve.clamp(.48+(s-.56)*.65+c*(t===`deck`?.035:.012)+l,0,1),d=Ve.clamp((t===`deck`?.68:.88)+(1-s)*.12+c*.04,0,1);r[o]=r[o+1]=r[o+2]=u*255,r[o+3]=255,i[o]=i[o+1]=i[o+2]=d*255,i[o+3]=255}let a=t=>{let n=new as(t,256,256,M);return n.wrapS=n.wrapT=v,n.minFilter=E,n.magFilter=w,n.generateMipmaps=!0,n.repeat.copy(e.repeat),n.anisotropy=4,n.needsUpdate=!0,n};return{bumpMap:a(r),bumpScale:t===`deck`?.065:t===`sand`?.11:.045,roughnessMap:a(i)}}function Kp(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||i.material.isShaderMaterial||Array.isArray(i.material))return;for(let t=i;t&&t!==e;t=t.parent)if(t.userData.animated)return;let a=i.material;n.has(a)||n.set(a,{geometries:[],cast:!1,receive:!1});let o=n.get(a),s=i.geometry.clone().applyMatrix4(new J().multiplyMatrices(t,i.matrixWorld));if(s.index){let e=s.toNonIndexed();s.dispose(),s=e}for(let e of Object.keys(s.attributes))[`position`,`normal`,`uv`].includes(e)||s.deleteAttribute(e);s.attributes.uv||s.setAttribute(`uv`,new Z(new Float32Array(s.attributes.position.count*2),2)),o.geometries.push(s),o.cast||(o.cast=i.castShadow),o.receive||(o.receive=i.receiveShadow),r.push(i)});for(let e of r)e.removeFromParent();for(let e of new Set(r.map(e=>e.geometry)))e.dispose();for(let[t,r]of n){let n=nf(r.geometries,!1);if(!n)throw Error(`Coastal material batch could not be merged`);let i=new Q(n,t);i.castShadow=r.cast,i.receiveShadow=r.receive,e.add(i);for(let e of r.geometries)e.dispose()}return{before:r.length,after:n.size}}function qp(e,t){let n=[],r=[],i=[],a=[],o=new X(`#738b58`),s=new X(`#b0ac78`),c=new X;for(let l=0;l<=100;l++){let u=Ve.lerp(e,t,l/100),d=-63.5+Math.sin(u*.037)*3.2+Math.sin(u*.087)*.8,f=-134+Math.sin(u*.025+1)*4.5;for(let e=0;e<=18;e++){let t=e/18,p=Ve.lerp(d,f,t),m=Math.sin(Math.min(1,t*4.8)*Math.PI)*(.34+Math.sin(u*.071)*.15),h=Math.sin(t*Math.PI)**2*(.42+.3*Math.sin(u*.045+t*3.1)+.18*Math.sin(u*.096-t*4)),g=-7.915+m+h+Math.sin(t*Math.PI)*.1;n.push(u,g,p),r.push(u/14,p/14);let _=.5+Math.sin(u*.065+p*.12)*.22+Math.sin(u*.17-p*.07)*.13;if(c.lerpColors(o,s,_*.48),i.push(c.r,c.g,c.b),l&&e){let t=l*19+e;a.push(t-18-2,t,t-1,t-18-2,t-18-1,t)}}}let l=new Xn;return l.setAttribute(`position`,new Z(n,3)),l.setAttribute(`uv`,new Z(r,2)),l.setAttribute(`color`,new Z(i,3)),l.setIndex(a),l.computeVertexNormals(),l}function Jp(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);for(let e=0;e<17;e++){let t=12+e*6.2,n=14+e*31%59;r.strokeStyle=e%3?`#5c7650`:`#a5aa6e`,r.lineWidth=e%3?3:1.6,r.beginPath(),r.moveTo(64,128),r.quadraticCurveTo(60+(t-64)*.3,70,t,n),r.stroke(),e%3==0&&(r.fillStyle=`#b3aa74`,r.beginPath(),r.ellipse(t,n+4,2.4,10,-.3,0,Math.PI*2),r.fill())}let i=new Is(n);i.colorSpace=z;let a=new Vr(2.8,1.5);a.translate(0,.75,0);let o=[a,a.clone().rotateY(Math.PI/3),a.clone().rotateY(-Math.PI/3)],s=nf(o,!1);o.forEach(e=>e.dispose());let c=new cl({map:i,alphaTest:.4,side:2,roughness:1}),l=Math.ceil((t-e)/3.6),u=new _s(s,c,l),d=new fn,f=new X;for(let t=0;t<l;t++){let n=e+t*3.6,r=-64.8+Math.sin(n*.037)*3.2+Math.sin(t*1.77)*2.4;d.position.set(n,-7.8950000000000005,r),d.rotation.y=t*2.39,d.scale.setScalar(.65+t%5*.11),d.updateMatrix(),u.setMatrixAt(t,d.matrix),f.setHSL(.21+t%3*.015,.13,.68+t%4*.035),u.setColorAt(t,f)}return u.receiveShadow=!0,u}function Yp(e,t,n,r,i){let a=[],o=[];for(let i=0;i<=120;i++){let s=Ve.lerp(e,t,i/120),c=n(s);if(a.push(s,Vp,c,s,Vp,r),i){let e=i*2;o.push(e-2,e-1,e,e-1,e+1,e)}}let s=new Xn;s.setAttribute(`position`,new Z(a,3));let c=[];for(let e=0;e<a.length;e+=3)c.push(a[e]/12,a[e+2]/12);s.setAttribute(`uv`,new Z(c,2)),s.setIndex(o),s.computeVertexNormals();let l=new Q(s,i);l.receiveShadow=!0;let u=[],d=[];for(let r=0;r<=120;r++){let i=Ve.lerp(e,t,r/120),a=n(i);if(u.push(i,-7.94,a,i,-9.85,a),r){let e=r*2;d.push(e-2,e-1,e,e-1,e+1,e)}}let f=new Xn;f.setAttribute(`position`,new Z(u,3)),f.setIndex(d),f.computeVertexNormals();let p=new Q(f,new cl({color:10267298,roughness:.92,side:2})),m=new Fo;return m.add(l,p),m}function Xp(e,t){let n=new wr({uniforms:{uTime:{value:0},uSunDirection:{value:Up.clone()},uHorizon:{value:new X(`#f7a28d`)},uZenith:{value:new X(`#7d9fb4`)},uDeep:{value:new X(`#075465`)},uShallow:{value:new X(`#209b9c`)},uEvening:{value:0},uSkyMap:{value:null},uHasSkyMap:{value:0},uSkyTexel:{value:new W(1/1774,1/887)},uSkyMapping:{value:new K(0,.64,.27)},uBoatTrails:{value:[new lt(0,-500,1,0),new lt(0,-500,1,0)]}},vertexShader:`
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
      ${Fu}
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
      }`,side:2}),r=new Vr(t-e+800,1e3,200,100);r.rotateX(-Math.PI/2);let i=new Q(r,n);return i.position.set((e+t)/2,Bp,-100),i.frustumCulled=!1,i.name=`coastalLagoon`,{ocean:i,material:n}}function Zp(){return Np(Kp)}function Qp(e,t){let n=t[0].group.children.filter(e=>e.isMesh),r=n.map(n=>{let r=new _s(n.geometry,n.material,t.length);return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,e.add(r),r}),i=new Set(n.map(e=>e.geometry)),a=new Set(n.map(e=>e.material)),o=new Set,s=new Set;for(let e of t)for(let t of[...e.group.children])i.has(t.geometry)||o.add(t.geometry),a.has(t.material)||s.add(t.material),t.removeFromParent();o.forEach(e=>e.dispose()),s.forEach(e=>e.dispose());function c(){t.forEach((e,t)=>{e.group.updateMatrix(),r.forEach(n=>n.setMatrixAt(t,e.group.matrix))}),r.forEach(e=>{e.instanceMatrix.needsUpdate=!0})}return c(),{update:c,parts:r.length,instances:t.length}}function $p(e,t,n,r,i,a,o,s){let c=new Q(mf(new gr(r,.32,i),1.5),o);c.position.set(t,a-.16,n),c.castShadow=c.receiveShadow=!0,e.add(c);let l=new hc(.16,.2,a-Bp+1.3,8);for(let o of[-1,1])for(let c of[-1,1]){let u=new Q(l,s);u.position.set(t+o*(r/2-.35),-9+(a-Bp+1.3)/2,n+c*(i/2-.5)),e.add(u)}return c}function em(e,t,n){return tf(tm(e,t),n)}function*tm(e,t){let n=new Fo;n.name=`coastalWorld`,e.add(n);let r=Math.min(...t.map(e=>e.x0)),i=Math.max(...t.map(e=>e.x1)),a=r-165,o=i+100,s=Wp(`sand`);s.repeat.set(1,1);let c=Wp(`grass`);c.repeat.set(1,1),yield`world-textures`;let l=new cl({color:14929582,roughness:.85,metalness:0,...ff(`timber`)}),u=new cl({color:12105386,roughness:.88,side:2,...ff(`stone`)}),d=new cl({map:s,color:15916465,roughness:1,side:2,...Gp(s,`sand`)}),f=new cl({color:5729128,roughness:.8}),p=new cl({color:12899020,roughness:.34,metalness:.65}),{ocean:m,material:h}=Xp(a,o);n.add(m),yield`world-ocean`,n.add(Yp(a,o,e=>-23.6-Math.sin(e*.027)*.6-Math.sin(e*.069+.4)*.35,-160,u)),n.add(Yp(a,o,e=>18+Math.sin(e*.022+.3)*2.8,140,d));let g=new Q(qp(a,o),new cl({map:c,color:16777215,vertexColors:!0,roughness:1,side:2,...Gp(c,`grass`)}));g.receiveShadow=!0,n.add(g,Jp(a,o)),yield`world-gardens`;let _=new Q(mf(new gr(o-a,.4,5),1.5),l);_.position.set((a+o)/2,-8.03,21),_.receiveShadow=!0,n.add(_);let v=new Q(mf(new gr(o-a,.35,3.5),2.5),u);v.position.set((a+o)/2,-7.9,-24.7),v.receiveShadow=!0,n.add(v);let y=new Fo;y.name=`marina`,n.add(y);let b=[],x=Zp();yield`world-yacht`;let S=[-95,-56,-12,...Array.from({length:Math.ceil((i-18)/38)},(e,t)=>18+t*38)];for(let[e,t]of S.entries()){$p(y,t,-20.2,1.55,11,-7.75,l,f);let n=e===0?x:x.clone(!0);n.position.set(t+3.8,-8.29,-18.2-e%2*1),n.rotation.y=Math.PI*(.93+e%4*.035),n.scale.setScalar(.66+e%3*.1),y.add(n),b.push({group:n,y:n.position.y,phase:e*1.7,transit:e===2||e===7}),yield`world-moorings`}let C=Qp(n,b),w=yp(r,i,Bp),T=vp(n,r,i);yield`world-birds`;let E=kp(n,t,Bp);yield`world-surprises`;let D=jp(),O=Mp(n,t,Bp);yield`world-details`;let k=0,A=null,j=!1,M=-1/0,N=!1;function P(e){if(!e?.id){A=null,j=!1,M=-1/0,N=!1;return}let t=`${e.id}:${e.variant||0}:${e.runId||0}`,n=A?.token===t;n||(M=-1/0,j=!1,N=!1),e.status===`completed`&&(!n||A.status!==`completed`)&&(j=!0),A={token:t,id:e.id,variant:e.variant||0,environment:e.environment,startIndex:e.startIndex,endIndex:e.endIndex,status:e.status}}let F=[],ee=new Fo;ee.name=`coastalMenuPier`,n.add(ee),$p(ee,Hp.x,0,9,7,Hp.y,l,f);let te=new Q(new gr(9.2,.08,.1),p);te.position.set(-7,Hp.y+.01,-3.42),ee.add(te);let ne=new Q(mf(new gr(3.1,.22,17.8),1.5),l);ne.position.set(-7,-5.68,11.8),ne.rotation.x=Math.atan2(4.45,17.3),ne.receiveShadow=!0,ee.add(ne);let re=new cl({color:10794419,metalness:.65,roughness:.3});for(let e of[-11.55,-2.45]){let t=new Q(new hc(.035,.035,5.8,6),re);t.rotation.x=Math.PI/2,t.position.set(e,-2.5,0),ee.add(t);for(let t of[-2.8,0,2.8]){let n=new Q(new hc(.03,.03,.95,6),re);n.position.set(e,-2.98,t),ee.add(n)}}let ie=new _s(new hc(.085,.12,1.2,6),new cl({color:2111288,roughness:.6,metalness:.45}),Math.ceil((o-a)/9)),I=new _s(new hc(.105,.105,.13,6),new cl({color:16767392,emissive:16759927,emissiveIntensity:.8,roughness:.4}),ie.count),L=new fn;for(let e=0;e<ie.count;e++)L.position.set(a+e*9,-7.3500000000000005,18.6),L.updateMatrix(),ie.setMatrixAt(e,L.matrix),L.position.y+=.48,L.updateMatrix(),I.setMatrixAt(e,L.matrix);n.add(ie,I);let ae=Kp(y),oe=Kp(ee);yield`world-piers`;let R=yield*_p(n,t);R.group.position.z=-6;let z=null;R.group.traverse(e=>{if(e.isMesh){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.userData.palmTime&&(z=e)}});let se=yield*zp(n,t,{seaY:Bp,quayY:Vp,palmMaterial:z,materials:{stone:u,grass:g.material,wood:l,metal:p,stucco:new cl({roughness:.9,...ff(`stucco`)})}}),ce=Hp.x;function le(e,t={}){k=e;let n=D.update(e,t);j&&t.hero&&(j=!1,M=e,n.some(e=>e.type===`catch`&&e.active===A.endIndex)||n.push({type:`catch`,id:`show:${A.token}`,time:e,active:A.endIndex,position:{x:t.hero.x,y:t.hero.y,z:t.hero.z||0},source:`completed-show`})),N=A?.status===`completed`&&e-M<2.2&&t.mode!==`menu`;let r=N?{...t,mode:`playing`}:t;h.uniforms.uTime.value=e,F.length=0;let i=0;for(let t of b)if(t.transit){let n=w.sample(e,i===0?.075:.58,t.group);h.uniforms.uBoatTrails.value[i++].set(n.x,n.z,n.dx,n.dz),F.push(n)}else t.group.position.y=t.y+Math.sin(e*.7+t.phase)*.065,t.group.rotation.z=Math.sin(e*.48+t.phase)*.014;C.update(),T.update(e,r,n),E.update(e,r,b,n),O.update(e,r,n),R.update?.(e,r,n),se.update(e,r)}function ue(e,n){ce=n;let a=Ve.clamp((n-r)/(i-r),0,1);h.uniforms.uEvening.value=a;let o=e.palette;if(o?.sunDirection?.isVector3&&h.uniforms.uSunDirection.value.copy(o.sunDirection),o?.horizon?.isColor&&h.uniforms.uHorizon.value.copy(o.horizon),o?.zenith?.isColor&&h.uniforms.uZenith.value.copy(o.zenith),e.coastalSky?.texture){let t=e.coastalSky;h.uniforms.uSkyMap.value=t.texture,h.uniforms.uHasSkyMap.value=1,h.uniforms.uSkyTexel.value.copy(t.texelSize),h.uniforms.uSkyMapping.value.set(t.panoramaMapping.rotation,t.panoramaMapping.horizon,t.panoramaMapping.strength*.28)}e.setDistrict?.(a*3),R.setFocus?.(ce),se.setFocus(ce),y.visible=!0,ee.visible=n<t[0].x1}return{group:n,update:le,applyMood:ue,setProgramme:P,ready:Promise.all([pf(),R.ready]).then(e=>e.every(Boolean)),perchBar:E.perchBar,spots:[],marquee:null,bulbCount:0,menuPlatform:Hp,water:m,lifeState:()=>({time:+k.toFixed(3),programme:A?{...A,celebrating:N}:null,movingBoats:F.map(e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,+t.toFixed(3)]))),birds:T.positions(),birdReactions:T.reactions(),interactions:D.state(),details:O.state(),city:R.lifeState?.(),surprises:E.state(),landscape:se.state()}),batches:{marina:ae,platform:oe,boats:{materials:C.parts,instances:C.instances},surprises:E.stats,landscape:se.stats}}}var nm=20260718,rm=[[`learning`,`learning`,`learning`,`precision`,`swing`,`monkey`,`swing`,`traverse`,`traverse`,`precision`,`moving`,`moving`,`swing`,`precision`,`swing`,`traverse`,`monkey`,`swing`,`precision`,`traverse`,`swing`,`moving`,`swing`,`moving`],[`learning`,`swing`,`precision`,`swing`,`monkey`,`swing`,`traverse`,`precision`,`moving`,`swing`,`traverse`,`moving`,`precision`,`swing`,`monkey`,`swing`,`traverse`,`precision`,`swing`,`moving`,`traverse`,`swing`,`moving`,`precision`],[`swing`,`precision`,`learning`,`traverse`,`swing`,`monkey`,`swing`,`precision`,`traverse`,`moving`,`swing`,`moving`,`learning`,`swing`,`precision`,`monkey`,`swing`,`traverse`,`precision`,`swing`,`moving`,`traverse`,`swing`,`moving`],[`learning`,`swing`,`precision`,`traverse`,`monkey`,`swing`,`precision`,`swing`,`traverse`,`moving`,`swing`,`moving`,`precision`,`swing`,`traverse`,`swing`,`monkey`,`swing`,`precision`,`moving`,`traverse`,`swing`,`precision`,`moving`]],im={},am=(e,t,n)=>Math.max(t,Math.min(n,e));function om(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function sm(e){let t=e%24,n=Math.floor(e/24),r=rm[n]?.[t]||`swing`;return{type:r,kind:r,index:e,district:n,ring:r===`precision`,assisted:r===`monkey`}}var cm=1.18;1.2*cm;function lm(e){let t=am((e-1)/94,0,1);return(1.2+.1*t)*(cm+.020000000000000018*t)}var um=om(nm),dm=[0];for(let e=1;e<96;e++){let t=Math.floor(e/24),n=sm(e-1),[r,i]=e<4?[4.2,4.6]:[[4,4.7],[4.1,4.9],[4.2,5],[4.3,5.2]][t],a=(r+um()*(i-r))*.85;dm.push(dm[e-1]+(a+(n.type===`traverse`?.65:n.type===`monkey`?.3:0))*lm(e))}function fm(e=nm,t=null){let n=om(e),r=[],i=6.2;for(let e=0;e<96;e++){let t=Math.floor(e/24),a=e%24,o=e?dm[e]-dm[e-1]:0;if(e){let t=(n()-.5)*(e<4?.18:.28)+(6.2-i)*.16;o/lm(e)>4.15&&(t=-.08-n()*.12),i=am(i+t,5.7,6.65)}let s=e>0&&sm(e-1).assisted?1.15:e>1&&sm(e-2).assisted?.82:e>2&&sm(e-3).assisted?.34:0,c=e>0&&(a===23||a===0),l=c||sm(e).type===`moving`||t===1&&a%6==4&&!sm(e).assisted;r.push({x:dm[e],bx:dm[e],py:i+s,w:t,mv:l?(c?.6+t*.04:.12)+n()*.08:0,mvSpd:l?(c?1.05:.35)+n()*.15:0,mvPh:n()*Math.PI*2,theta:(e%2?1:-1)*(e<24?.06:.11)*n(),omega:0,encounter:sm(e)})}if(t){for(let[e,n]of Object.entries(t.heightOffsets||{})){let t=Number(e);r[t]&&(r[t].py+=Number(n)||0)}if(Array.isArray(t.ringLaunches))for(let e of r)e.encounter.ring=t.ringLaunches.includes(e.encounter.index);if(Array.isArray(t.movingTargets))for(let e of t.movingTargets)r[e]&&(r[e].mv=Math.max(.35,r[e].mv)*(t.movingScale||1),r[e].mvSpd=Math.max(.65,r[e].mvSpd))}for(let e=0;e<r.length-1;e++)r[e].encounter.ring&&(r[e].encounter.ringCenter={x:(r[e].x+r[e+1].x)/2+(e===4?.35:0),y:(r[e].py+r[e+1].py)/2-3.3-1.3402+(im[e]??4.55),z:0,radius:e<6?1.6:1.5});return r}var pm=1.92,mm=.6,hm=.55,gm=6,_m=12,vm=48,ym=Ve.clamp,bm=(e,t)=>1-Math.exp(-e*t);function xm(e,t){return Array.isArray(e)?t.set(Number(e[0])||0,Number(e[1])||0,Number(e[2])||0):t.set(Number(e?.x)||0,Number(e?.y)||0,Number(e?.z)||0)}function Sm(e){let t=new Fo;t.name=`flightAtmosphere`,e.scene.add(t);let i=new Float32Array(72),a=new Float32Array(72);for(let e=0;e<_m;e++){let t=new X(e%4==0?`#315362`:e%3?`#e2eeeb`:`#f2d6ba`);t.toArray(a,e*6),t.clone().multiplyScalar(.5).toArray(a,e*6+3)}let o=new Xn;o.setAttribute(`position`,new Bn(i,3).setUsage(me)),o.setAttribute(`color`,new Bn(a,3));let s=new vs({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),c=new Ds(o,s);c.name=`airStreaks`,c.frustumCulled=!1,c.visible=!1,t.add(c);let l=new Float32Array(144).fill(-999),d=new Float32Array(vm),f=new Xn;f.setAttribute(`position`,new Bn(l,3).setUsage(me)),f.setAttribute(`aAlpha`,new Bn(d,1).setUsage(me));let p=new wr({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uColor:{value:new X(`#e9dfcb`)}},vertexShader:`attribute float aAlpha;varying float vAlpha;
      void main(){vAlpha=aAlpha;vec4 view=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(2.8*12./max(1.,-view.z),1.,4.);
        gl_Position=projectionMatrix*view;}`,fragmentShader:`uniform vec3 uColor;varying float vAlpha;
      void main(){float circle=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(uColor,circle*vAlpha*.36);
        #include <colorspace_fragment>
      }`}),m=new Ps(f,p);m.name=`gripChalk`,m.frustumCulled=!1,m.visible=!1,t.add(m);let h=Array.from({length:vm},()=>({position:new K,velocity:new K,life:0,max:1})),g=0,_=6931,v=()=>(_=Math.imul(_,1664525)+1013904223>>>0,_/4294967296),y=new K,b=new K,x=new K,S=new K,C=new K,w=new K,T=new K,E=new K,D=new K,O={releases:0,catches:0,maxFov:0,maxOffset:0,maxLookAhead:0},k=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=1/0,j=1/0,M=0,N=0,P=0,F=0,ee=`idle`,te=0,ne=r(),re=n(),ie=0,I={cameraOffset:new K,lookAhead:new K,fovKick:0,bank:0,release:oe,catch:R,update:le,setReducedMotion(e){k=!!e,k&&L()},haptic(e){return k?0:e===`catch`?Math.round(ym(ie*1.1,7,19)):ne.mode===`monkey`?[9,18,12]:ne.mode===`high`?[7,16,10]:9},debug(){return{...O,phase:ee,reducedMotion:k,speed:te,cameraOffset:I.cameraOffset.toArray(),lookAhead:I.lookAhead.toArray(),fovKick:I.fovKick,bank:I.bank,windVisible:c.visible,windOpacity:s.opacity,liveChalk:h.filter(e=>e.life>0).length,launchMode:ne.mode,launchEffort:ne.effort,launchAge:A,catchAge:j,pressure:{...re}}},dispose(){e.scene.remove(t),o.dispose(),s.dispose(),f.dispose(),p.dispose()}};function L(){x.set(0,0,0),S.set(0,0,0),I.cameraOffset.set(0,0,0),I.lookAhead.set(0,0,0),I.fovKick=0,I.bank=0,M=N=F=0,A=j=1/0,c.visible=!1,s.opacity=0;for(let e of h)e.life=0;m.visible=!1}function ae(e,t,n,r,i=!1){if(!k){for(let a=0;a<n;a++){let n=h[g++%vm];n.position.copy(e),i||(n.position.y+=pm),n.position.x+=(v()-.5)*.15,n.position.z+=(v()-.5)*.5,n.velocity.copy(t).multiplyScalar(.16),n.velocity.x+=(v()-.5)*(r?1.3:.85),n.velocity.y+=.3+v()*.65,n.velocity.z+=(v()-.5)*.65,n.max=n.life=.25+v()*.22}m.visible=!0}}function oe({velocity:e,quality:t=`good`,position:n,gripPosition:i,launchMode:a,effort:o,boost:s,impulse:c}={}){O.releases++,xm(e??b,D),xm(n??y,E),ne=r({velocity:D,quality:t,launchMode:a,effort:o,boost:s,impulse:c}),A=0,j=1/0,M=0,!k&&(S.x-=ym(D.x*1.7,-10,10)*ne.lag,S.y-=ym(D.y*1.3,-6.8,6.8)*ne.liftLag,S.z+=5.2*ne.power,i&&xm(i,E),ae(E,D,12,!1,!!i))}function R({impact:e,position:t,gripPosition:n,quality:r}={}){if(O.catches++,k)return;let i=ym(Number(e)||te||5,1,14);ie=i,j=0,N=I.fovKick,A=1/0,xm(t??y,E),S.y-=ym(i*.26,.8,2.9),S.x+=ym(b.x*.12,-.85,.85),S.z-=.65,M=ym(i/9,.35,1),n&&xm(n,E),ae(E,b,r===`perfect`?10:8,!0,!!n)}function z(e){let t=Math.max(1,Math.ceil(e*120)),n=e/t;for(let e=0;e<t;e++)S.addScaledVector(x,-169*n),S.multiplyScalar(Math.exp(-19.76*n)),x.addScaledVector(S,n)}function se(e){let t=0;for(let n=0;n<vm;n++){let r=h[n];r.life>0?(r.life=Math.max(0,r.life-e),r.velocity.multiplyScalar(Math.exp(-2.2*e)),r.velocity.y-=e*.35,r.position.addScaledVector(r.velocity,e),r.position.toArray(l,n*3),d[n]=Math.sin(Math.min(1,r.life/r.max)*Math.PI*.85),t++):(l[n*3+1]=-999,d[n]=0)}m.visible=t>0&&!k,f.attributes.position.needsUpdate=!0,f.attributes.aAlpha.needsUpdate=!0}function ce(e,t){let n=!k&&t?ym(re.wind,0,1)*.26*(1-re.apex*.22):0;if(F+=(n-F)*bm(n>F?9:5,e),c.visible=F>.003,s.opacity=F,!c.visible)return;w.copy(b),w.z=0,w.lengthSq()<.01?w.set(1,0,0):w.normalize(),T.set(-w.y,w.x,0),P+=te*e;let r=ym(te*.075,.28,.95);for(let e=0;e<_m;e++){let t=(e%2?1:-1)*(1.8+e*7%11*.25),n=(e%3-1)*2.8,a=((e*.61803399*14-P)%14+14)%14-7,o=y.x+w.x*a+T.x*t,s=y.y+1+w.y*a+T.y*t,c=e*6;i[c]=o,i[c+1]=s,i[c+2]=y.z+n,i[c+3]=o-w.x*r,i[c+4]=s-w.y*r,i[c+5]=y.z+n}o.attributes.position.needsUpdate=!0}function le(e,t={}){if(e=ym(Number(e)||0,0,.05),e===0)return I;if(typeof t.reducedMotion==`boolean`&&(k=t.reducedMotion),ee=t.phase||`idle`,xm(t.position??y,y),xm(t.velocity??b,b),te=Number.isFinite(t.speed)?Math.max(0,t.speed):b.length(),re=n({...t,velocity:b,speed:te}),k||[`idle`,`menu`,`over`].includes(ee))return L(),I;if(ee===`paused`)return c.visible=!1,m.visible=!1,I;let r=u(ee);A+=e,j+=e,M*=Math.exp(-6.5*e),z(e),I.cameraOffset.copy(x),r?I.cameraOffset.y-=ym(b.y*.014,-.1,.1):re.attached&&(I.cameraOffset.y-=re.effort*.025,I.cameraOffset.z-=re.effort*.035),I.cameraOffset.clampLength(0,mm),C.copy(b).multiplyScalar(r?.058:ee===`swing`?.016:0).clampLength(0,hm),r&&(C.y+=re.apex*.06),C.clampLength(0,hm),I.lookAhead.lerp(C,bm(8,e));let i=(1-Math.exp(-A/.025))*Math.exp(-A/ne.decay),a=r?ym((te-3)/8,0,1)*.8*(1-re.apex*.5):0,o=Math.min(gm,(r?i*ne.fov*1.2+a:0)+N*Math.exp(-j/.16));I.fovKick+=(o-I.fovKick)*bm(o>I.fovKick?20:7,e);let s=r?ym(-b.x*85e-5-x.x*.004,-.008,.008):0;return I.bank+=(s-I.bank)*bm(7,e),ce(e,r),se(e),O.maxFov=Math.max(O.maxFov,I.fovKick),O.maxOffset=Math.max(O.maxOffset,I.cameraOffset.length()),O.maxLookAhead=Math.max(O.maxLookAhead,I.lookAhead.length()),I}return I}function Cm(e,t=[]){let n=t.map(({mesh:e,label:t,eligible:n},r)=>{let i=e.material.clone();return i.transparent=!0,e.material=i,{mesh:e,material:i,eligible:n,label:t||`support-${r}`,alpha:1}}),r=new gu,i=new K,a=new K,o=new K,s=Array.from({length:16},()=>new K),c=[],l=0;function u(){c=[],l=0;for(let e of n)e.alpha=e.material.opacity=1,e.material.depthWrite=!0}function d(t,d,{enabled:f=!0}={}){if(!f||!t?.visible||!t.userData?.skeleton){u();return}let p=t.userData.skeleton;t.updateWorldMatrix(!0,!0),e.getWorldPosition(i),t.userData.motionRig?.com?a.fromArray(t.userData.motionRig.com):t.getWorldPosition(a);let m=0,h=(e,t=0,n=0,r=0)=>{e&&m<s.length&&(s[m++].set(t,n,r),e.localToWorld(s[m-1]))};h(p.head,0,.16,.015),h(p.torso,0,.3,.025),h(p.pelvis,0,.12,0);for(let e of[`shoulders`,`elbows`,`knees`,`ankles`])for(let t of p[e]||[])h(t);s[m++].copy(a);let g=new Set(n.filter(e=>!e.eligible||e.eligible())),_=n.filter(e=>(e.mesh.updateWorldMatrix(!0,!1),g.has(e)&&Math.abs(e.mesh.matrixWorld.elements[12]-a.x)<8)),v=_.map(e=>e.mesh),y=new Set;for(let e=0;e<m;e++){o.copy(s[e]).sub(i);let t=o.length();if(!(t<.2)){r.set(i,o.multiplyScalar(1/t)),r.near=.05,r.far=t-.1;for(let e of r.intersectObjects(v,!1))y.add(e.object)}}l=m,c=_.filter(e=>y.has(e.mesh)).map(e=>e.label);let b=Math.max(0,Math.min(.05,Number.isFinite(d)?d:0));for(let e of n){if(e.mesh.material!==e.material&&(e.material.copy(e.mesh.material),e.material.transparent=!0,e.mesh.material=e.material),!g.has(e)){e.alpha=e.material.opacity=1,e.material.depthWrite=!0;continue}let t=y.has(e.mesh)?.14:1,n=t<e.alpha?32:8;e.alpha+=(t-e.alpha)*(1-Math.exp(-n*b)),Math.abs(e.alpha-t)<.001&&(e.alpha=t),e.material.opacity=e.alpha,e.material.depthWrite=e.alpha>.995}}function f(){return{registered:n.length,sampled:l,blocked:[...c],faded:n.filter(e=>e.alpha<.995).map(e=>({label:e.label,opacity:e.alpha})),minimumOpacity:Math.min(1,...n.map(e=>e.alpha))}}return{update:d,reset:u,inspect:f}}var wm=Math.PI*2,Tm=(e,t,n)=>Math.max(t,Math.min(n,e)),Em=e=>Math.atan2(Math.sin(e),Math.cos(e)),Dm=e=>e*e*(3-2*e),Om=e=>e*e*e-.5*e*e*e*e;function km(e,t,n,r){let i=n-e,a=t*r;return{kind:`quintic`,duration:r,c:[e,a,0,10*i-6*a,-15*i+8*a,6*i-3*a],goal:n}}function Am(e,t,n){if(Math.abs(e)<1e-10)return Math.abs(t)>1e-10?[-n/t]:[];let r=t*t-4*e*n;return r>=0?[(-t-Math.sqrt(r))/(2*e),(-t+Math.sqrt(r))/(2*e)]:[]}function jm(e,t){let n=e.c,r=[0,1,...Am(20*n[5],12*n[4],6*n[3]).filter(e=>e>0&&e<1)],i=[0,1,...Am(60*n[5],24*n[4],6*n[3]).filter(e=>e>0&&e<1)],a=0,o=1/0,s=0,c=0;for(let n of r){let r=Mm(e,n*e.duration).rate;a=Math.max(a,Math.abs(r)),o=Math.min(o,t*r)}for(let t of i){let r=(6*n[3]*t+12*n[4]*t*t+20*n[5]*t*t*t)/(e.duration*e.duration);s=Math.max(s,Math.abs(r))}for(let t of[0,1,...Math.abs(n[5])>1e-10?[-n[4]/(5*n[5])].filter(e=>e>0&&e<1):[]])c=Math.max(c,Math.abs((6*n[3]+24*n[4]*t+60*n[5]*t*t)/e.duration**3));return{peak:a,minimum:o,acceleration:s,jerk:c}}function Mm(e,t){let n=Tm(t,0,e.duration);if(e.kind===`quintic`){let t=n/e.duration,r=e.c;return{angle:r[0]+r[1]*t+r[3]*t**3+r[4]*t**4+r[5]*t**5,rate:(r[1]+3*r[3]*t*t+4*r[4]*t**3+5*r[5]*t**4)/e.duration}}let{angle:r,rate:i,plateau:a,ramp:o,fall:s,duration:c}=e,l=c-o-s;if(n<=o){let e=n/o;return{angle:r+i*n+(a-i)*o*Om(e),rate:i+(a-i)*Dm(e)}}let u=.5*(i+a)*o;if(n<=o+l)return{angle:r+u+a*(n-o),rate:a};let d=Tm((n-o-l)/s,0,1);return{angle:r+u+a*l+a*s*(d-Om(d)),rate:a*(1-Dm(d))}}function Nm({angle:e,rate:t,target:n,nominal:r,horizon:i}){if(i<.15)return null;if(!r&&Math.abs(t)<1.5){let a=km(e,t,e+Em(n-e),i),o=jm(a,0);return o.peak<=2&&o.acceleration<=360?{...a,...o,direction:0,sourceRate:t,nominal:r}:null}let a=Math.sign(Math.abs(t)>.2*Math.abs(r)?t:r||t),o=Math.max(.01,Math.abs(r||t)),s=Math.max(Math.abs(t),1.35*o),c=(a*(n-e)%wm+wm)%wm,l=null,u=(e,n,i=0)=>{if(n.minimum<-1e-7||n.peak>s+1e-6||n.acceleration>360+1e-6)return;let c=e.kind===`velocity`&&Math.min(e.ramp,e.fall)<.12,u=.15*n.peak/o+.3*n.acceleration/360+.02*(n.jerk||0)/1e4+(c?.4:0)+.001*e.duration+.002*Math.abs(i)/o;(!l||u<l.cost)&&(l={...e,...n,direction:a,sourceRate:t,nominal:r,cap:s,cost:u})};for(let n=0;n<2;n++){let r=a*(c+n*wm),o=[i,2*r/t];for(let e=.25;e<i;e+=.025)o.push(e);for(let n of o){if(!Number.isFinite(n)||n<.15||n>i+1e-8)continue;let o=km(e,t,e+r,n);u(o,jm(o,a))}for(let n of[.05,.075,.1,.15,.2,.25,.3])for(let o of[.05,.075,.1,.15,.2,.25,.3]){if(n+o>i)continue;let s=(r-.5*t*n)/(i-.5*(n+o));a*s<-1e-7||u({kind:`velocity`,angle:e,rate:t,plateau:s,ramp:n,fall:o,duration:i,goal:e+r},{peak:Math.max(Math.abs(t),Math.abs(s)),minimum:Math.min(a*t,a*s,0),acceleration:Math.max(1.5*Math.abs(s-t)/n,1.5*Math.abs(s)/o),jerk:Math.max(6*Math.abs(s-t)/(n*n),6*Math.abs(s)/(o*o))},s)}}return l}var Pm=Object.freeze({tuck:{pitchRate:-10.8,twistRate:0,fold:1,points:120,axis:`pitch`},layout:{pitchRate:8.6,twistRate:0,fold:.08,points:180,axis:`pitch`},twist:{pitchRate:0,twistRate:13.5,fold:.06,points:150,axis:`twist`},pike:{pitchRate:-8.8,twistRate:0,fold:.65,points:150,axis:`pitch`},star:{pitchRate:0,twistRate:5.8,fold:.04,points:130,axis:`twist`},corkscrew:{pitchRate:-8.6,twistRate:8.8,fold:.42,points:230,axis:`both`}}),Fm=.55,Im=Math.PI*2,Lm=(e,t,n)=>Math.max(t,Math.min(n,e)),Rm=e=>Math.atan2(Math.sin(e),Math.cos(e)),zm=e=>{let t=Lm(e,0,1);return t*t*(3-2*t)},Bm=Object.freeze({speed:30,acceleration:360,duration:.4,minDuration:.3}),Vm=.02;function Hm(e){return zm((e-Vm)/.26)}function Um(e,t,n,r){let i=n-e,a=t*r;return{duration:r,c:[e,a,0,10*i-6*a,-15*i+8*a,6*i-3*a]}}function Wm(e,t){let n=Lm(t/e.duration,0,1),r=e.c;return{angle:r[0]+r[1]*n+r[3]*n**3+r[4]*n**4+r[5]*n**5,rate:(r[1]+3*r[3]*n*n+4*r[4]*n**3+5*r[5]*n**4)/e.duration,acceleration:(6*r[3]*n+12*r[4]*n*n+20*r[5]*n**3)/(e.duration*e.duration)}}function Gm({autoOpen:e=!0}={}){return{flightId:0,duration:0,time:0,phase:`open`,type:null,age:0,openAge:0,pitch:0,twist:0,rates:{pitch:0,twist:0},fold:0,opening:1,progress:0,baselinePitch:0,baselineRate:0,targetPitch:0,pitchDirection:0,episode:null,events:[],pendingPoints:0,openingPlan:null,openingStart:1,foldStart:0,lastCommand:null,commandCount:0,openRequestedAt:null,figurePose:null,openingPose:null,autoOpen:!!e,autoOpenTriggered:!1,autoOpenedAt:null,openReason:null,flowPlan:null,flowBrakingAt:null,carriedRates:{pitch:0,twist:0}}}function Km(e,{flightId:t,duration:n,pitch:r,pitchRate:i=0,twist:a=0,targetPitch:o,autoOpen:s=!0}){Object.assign(e,Gm({autoOpen:s}),{flightId:t,duration:n,pitch:r,twist:a,rates:{pitch:i,twist:0},baselinePitch:r,baselineRate:i,targetPitch:r+Rm(o-r)})}function qm(e,t){return t===`twist`?e.twist:e.pitch-(e.baselinePitch+e.baselineRate*e.time)}function Jm(e,t=e.type){let n=Pm[t];return{pitch:n?.pitchRate?Math.abs(n.pitchRate)*(e.pitchDirection||Math.sign(n.pitchRate)):0,twist:n?.twistRate||0}}function Ym(e){let t=Pm[e];if(!t)return 1/0;let n=t.axis===`both`?Math.min(Math.abs(t.pitchRate),Math.abs(t.twistRate)):Math.abs(t.axis===`twist`?t.twistRate:t.pitchRate);return Math.max(.94,Im/(1.35*n)+.2)}function Xm(e,t){return!!Pm[t]&&e.duration-e.time>.5500000100000001&&(!e.autoOpen||!e.flowPlan&&e.phase!==`opening`&&e.duration-e.time>=Ym(t))}function Zm(e,t,n=null){if(!Xm(e,t)||e.phase===`active`&&e.type===t)return!1;let r=Jm(e);!e.pitchDirection&&Pm[t].pitchRate&&(e.pitchDirection=Math.sign(Pm[t].pitchRate));let i=Jm(e,t);return e.carriedRates={pitch:i.pitch===0&&(r.pitch||e.carriedRates.pitch)||0,twist:i.twist===0&&(r.twist||e.carriedRates.twist)||0},e.type=t,e.phase=`active`,e.age=0,e.progress=0,e.openingPlan=null,e.figurePose=n,e.episode={type:t,start:qm(e,t),rawStart:Pm[t].axis===`twist`?e.twist:e.pitch,pitchStart:e.pitch,twistStart:e.twist,credited:0,activeTime:0},e.lastCommand={type:t,at:e.time},e.commandCount++,!0}function Qm(e,t=e.duration-e.time){let n=Math.max(Bm.minDuration,Math.min(Bm.duration,t-.05)),r=(e,t)=>e+Rm(t-e),i=r(e.pitch,e.targetPitch),a=r(e.twist,0),o=Um(e.pitch,e.rates.pitch,i,n),s=Um(e.twist,e.rates.twist,a,n),c=t>=n+.025,l=0,u=0;for(let e=0;e<=64;e++)for(let t of[o,s]){let r=Wm(t,n*e/64);l=Math.max(l,Math.abs(r.rate)),u=Math.max(u,Math.abs(r.acceleration))}return c&&(c=l<=Bm.speed&&u<=Bm.acceleration),{duration:n,pitch:o,twist:s,feasible:c,peakSpeed:l,peakAcceleration:u}}function $m(e,t=null,n=`manual`){return e.phase===`open`||e.phase===`opening`?!1:(e.autoOpen?(e.flowPlan||(e.flowPlan=eh(e)),e.flowPlan&&e.flowBrakingAt===null&&(e.flowBrakingAt=e.time),e.openingPlan={duration:.4}):e.openingPlan=Qm(e),e.openingStart=e.opening,e.foldStart=e.fold,e.openAge=0,e.phase=`opening`,e.openingPose=t,e.openRequestedAt=e.time,e.openReason=n,e.lastCommand={type:`open`,at:e.time,reason:n},e.commandCount++,!0)}function eh(e){let t=Pm[e.type],n=e.duration-e.time-.025;if(!t||n<.15)return null;let r=Jm(e),i=Nm({angle:e.pitch,rate:e.rates.pitch,target:e.targetPitch,nominal:r.pitch||e.carriedRates.pitch,horizon:n}),a=Nm({angle:e.twist,rate:e.rates.twist,target:0,nominal:r.twist||e.carriedRates.twist,horizon:n});return i&&a?{at:e.time,duration:Math.max(i.duration,a.duration),pitch:i,twist:a}:null}function th(e,t){let n=Jm(e),r=Math.max(.15,e.duration-e.time),i=n.pitch||e.carriedRates.pitch||Lm(Rm(e.targetPitch-e.pitch)/r,-1.5,1.5);for(let[r,a,o]of[[`pitch`,i,100],[`twist`,n.twist||e.carriedRates.twist,120]]){let n=e.rates[r],i=n+Lm((a-n)*14,-o,o)*t;e[r]+=(n+i)*.5*t,e.rates[r]=i}}function nh(e,t){if(!e.flowPlan){th(e,t);return}let n=e.time-e.flowPlan.at,r=Mm(e.flowPlan.pitch,n),i=Mm(e.flowPlan.twist,n);e.pitch=r.angle,e.twist=i.angle,e.rates.pitch=r.rate,e.rates.twist=i.rate}function rh(e){let t=e.episode;if(!t||t.activeTime<.24)return;let n=Math.abs(e.pitch-t.pitchStart),r=Math.abs(e.twist-t.twistStart),i=Pm[t.type].axis,a=i===`both`?Math.min(n,r):i===`twist`?r:n,o=Math.floor((a+.35)/Im);for(;t.credited<o;){t.credited++;let i=e.events.filter(e=>e.type===t.type).length,o=Math.round(Pm[t.type].points*Math.max(.25,.6**i));e.events.push({id:e.flightId+`:`+e.events.length,type:t.type,at:e.time,points:o,qualified:!0,relativeRotation:a,rotation:a,pitchRotation:n,twistRotation:r})}e.progress=Lm((a-t.credited*Im)/Im,0,1);let s=new Set(e.events.map(e=>e.type)).size;e.pendingPoints=Math.round(e.events.reduce((e,t)=>e+t.points,0)*(1+.25*Math.max(0,s-1)))}function ih(e,t,{openingPose:n=null}={}){if(e.autoOpen&&e.type&&!e.flowPlan&&e.duration-e.time-t<=.9000000100000001&&(e.flowPlan=eh(e),e.flowPlan&&(e.flowBrakingAt=e.time)),e.autoOpen&&e.phase===`active`&&e.flowPlan&&e.duration-e.time-t<=.5500000100000001&&$m(e,n,`flow`)&&(e.autoOpenTriggered=!0,e.autoOpenedAt=e.time),e.time+=t,e.age+=t,e.phase===`active`){let n=Pm[e.type];e.episode.activeTime+=t,e.autoOpen?nh(e,t):th(e,t),e.fold+=(n.fold-e.fold)*(1-Math.exp(-14*t)),e.opening*=Math.exp(-18*t),rh(e)}else if(e.phase===`opening`){e.openAge+=t;let n=zm(e.openAge/e.openingPlan.duration);if(e.autoOpen)nh(e,t);else{let t=Wm(e.openingPlan.pitch,e.openAge),n=Wm(e.openingPlan.twist,e.openAge);e.pitch=t.angle,e.twist=n.angle,e.rates.pitch=t.rate,e.rates.twist=n.rate}e.fold=e.foldStart*(1-n),e.opening=e.openingStart+(1-e.openingStart)*n,rh(e),e.openAge>=e.openingPlan.duration&&(!e.autoOpen||e.flowPlan&&e.time-e.flowPlan.at>=e.flowPlan.duration-1e-8)&&(e.phase=`open`,e.opening=1,e.fold=0,e.episode=null,e.type=null)}else e.pitch+=e.rates.pitch*t,e.twist+=e.rates.twist*t,e.fold=0,e.opening=1;return e}function ah(e){let t=e.phase===`open`?{feasible:!0,duration:0}:e.phase===`opening`?{feasible:e.duration-e.time>=e.openingPlan.duration-e.openAge+.025,duration:Math.max(0,e.openingPlan.duration-e.openAge)}:e.autoOpen?{feasible:!0,duration:.4}:Qm(e),n=Jm(e);return{flightId:e.flightId,flightT:e.time,duration:e.duration,type:e.type,phase:e.phase,age:e.age,openAge:e.openAge,fold:e.fold,opening:e.opening,progress:e.progress,pitch:e.pitch,twist:e.twist,rates:{...e.rates},completed:e.events.map(e=>({...e})),pendingPoints:e.pendingPoints,styles:[...new Set(e.events.map(e=>e.type))],canOpenSafely:t.feasible,safeOpenDuration:t.duration,openRequestedAt:e.openRequestedAt,lastCommand:e.lastCommand,commandCount:e.commandCount,sourcePose:e.figurePose,openingPose:e.openingPose,autoOpen:e.autoOpen,autoOpenAt:Math.max(0,e.duration-Fm),autoOpenTriggered:e.autoOpenTriggered,autoOpenedAt:e.autoOpenedAt,openReason:e.openReason,figureAvailable:Object.keys(Pm).some(t=>Xm(e,t)),braking:!!e.flowPlan,flowBrakingAt:e.flowBrakingAt,flowBrake:e.flowPlan,carriedRates:{...e.carriedRates},pitchDirection:e.pitchDirection,nominalRates:{pitch:n.pitch||e.carriedRates.pitch,twist:n.twist||e.carriedRates.twist}}}function oh(e){return e.opening>=.94&&e.fold<=.15&&Math.abs(Rm(e.twist))<.2&&Math.abs(e.rates.twist)<1.2}function sh(e){let t={flightId:e.flightId,points:e.pendingPoints,events:e.events.map(e=>({...e})),figures:e.events.map(e=>e.type),styles:[...new Set(e.events.map(e=>e.type))]};return e.pendingPoints=0,e.events=[],e.episode=null,t}function ch(e){e.pendingPoints=0,e.events=[],e.episode=null}var lh=Ve.clamp,uh=(e,t,n)=>Ve.smoothstep(n,e,t),dh=(e,t,n,r,i,a)=>Math.exp(-.5*(((e-n)/i)**2+((t-r)/a)**2)),fh=new X(`#514338`),ph=new X(`#c7b399`),mh=new X(`#917263`);function hh(e,t,n,r){let i=new Xn;return i.setAttribute(`position`,new Z(e,3)),i.setAttribute(`uv`,new Z(t,2)),i.setIndex(n),r&&i.setAttribute(`color`,new Z(r,3)),i.computeVertexNormals(),i}function gh(){let e=[],t=[],n=[],r=[[-.035,.001,.001,-.005],[0,.078,.065,-.005],[.08,.108,.08,-.014],[.18,.119,.09,-.012],[.25,.108,.076,-.006],[.31,.056,.052,0]];for(let i=0;i<=32;i++){let a=-.035+i/32*.345,o=0;for(;o<r.length-2&&a>r[o+1][0];)o++;let s=r[o],c=r[o+1],l=uh(s[0],c[0],a),u=Ve.lerp(s[1],c[1],l),d=Ve.lerp(s[2],c[2],l),f=Ve.lerp(s[3],c[3],l);for(let r=0;r<=32;r++){let o=r/32,s=o*Math.PI*2,c=Math.sin(s)*u,l=Math.cos(s),p=.008*(dh(c,a,-.052,.21,.035,.05)+dh(c,a,.052,.21,.035,.05));if(e.push(c,a,l*d+f+(l>0?p*l**2:-.006*Math.sin(a/.31*Math.PI)*l**2)),t.push(o,i/32),i<32&&r<32){let e=i*33+r,t=e+32+1;n.push(e,e+1,t,e+1,t+1,t)}}}return hh(e,t,n)}function _h(){let e=new il(1,56,40),t=e.attributes.position,n=[];for(let e=0;e<t.count;e++){let r=t.getX(e)*.128,i=t.getY(e)*.145+.025,a=t.getZ(e)*.112,o=uh(.015,.1,a),s=1-uh(-.085,.015,i);r*=1-.14*s;let c=dh(r,i,0,-.065,.073,.045),l=dh(r,i,-.052,.037,.025,.02)+dh(r,i,.052,.037,.025,.02),u=dh(r,i,-.052,.071,.034,.014)+dh(r,i,.052,.071,.034,.014),d=dh(r,i,0,-.1,.069,.035);a+=o*(c*.048+d*.026-l*.02+u*.009),a-=o*.004*dh(r,i,0,-.092,.053,.0035),t.setXYZ(e,r,i,a);let f=1-uh(.08,.119,Math.abs(r)),p=1-uh(.072,.105,i),m=uh(.024,.072,a),h=lh(f*p*m,0,1),g=c*.18,_=fh.clone().lerp(ph,h).lerp(mh,g*h);n.push(_.r,_.g,_.b)}e.setAttribute(`color`,new Z(n,3)),e.computeVertexNormals();let r=t.clone();for(let e=0;e<r.count;e++){let n=t.getX(e),i=t.getY(e),a=t.getZ(e);for(let t of[-1,1]){let o=1-uh(.35,1.05,Math.hypot((n-t*.052)/.032,(i-.037)/.024));a>.065&&o>0&&(r.setY(e,i+(.036-i)*o),r.setZ(e,Math.max(a,a+(.096-a)*o)))}}let i=e.clone();return i.setAttribute(`position`,r),i.computeVertexNormals(),e.morphAttributes.position=[r],e.morphAttributes.normal=[i.attributes.normal],i.dispose(),e}function vh(){let e=[],t=[],n=[],r=[];for(let i=0;i<=8;i++)for(let a=0;a<=36;a++){let o=i/8,s=a/36*Math.PI*2,c=1+.06*Math.sin(s*2),l=Math.cos(s)*.041*o*c,u=Math.sin(s)*.047*o,d=-.014*(1-o*o)+.004*Math.exp(-(((o-.86)/.13)**2));e.push(l,u,d),t.push(.5+l/.09,.5+u/.1);let f=new X(`#ae8571`).lerp(fh,uh(.75,1,o));if(r.push(f.r,f.g,f.b),i<8&&a<36){let e=i*37+a,t=e+36+1;n.push(e,t,e+1,e+1,t,t+1)}}return hh(e,t,n,r)}function yh(e,t,n=`arm`){let r=[],i=[],a=[],o=-t*.52,s=e+t*.36;for(let c=0;c<=26;c++)for(let l=0;l<=20;l++){let u=Ve.lerp(o,s,c/26),d=lh(u/e,0,1),f=l/20*Math.PI*2,p=n===`thigh`?.18:n===`forearm`?.12:.16,m=u<0?Math.sqrt(Math.max(0,1-(u/o)**2)):u>e?Math.sqrt(Math.max(0,1-((u-e)/(s-e))**2)):1,h=t*(1-.34*d+p*Math.sin(d*Math.PI))*m,g=h*(n===`thigh`?1.1:.9);if(r.push(Math.sin(f)*h+.002*Math.sin(d*Math.PI),u,Math.cos(f)*g-.004*Math.sin(d*Math.PI)),i.push(l/20,c/26),c<26&&l<20){let e=c*21+l,t=e+20+1;a.push(e,e+1,t,e+1,t+1,t)}}return hh(r,i,a)}function bh(e,t){let n=new Gs(e.map(e=>new K(...e))),r=new ol(n,14,t,6,!1),i=r.attributes.position;for(let e=0;e<=14;e++){let t=e/14,r=n.getPointAt(t),a=t>.8?Math.sqrt(Math.max(.001,1-((t-.8)/.2)**2)):1,o=(1-t*.27)*a;for(let t=0;t<=6;t++){let n=e*7+t;i.setXYZ(n,r.x+(i.getX(n)-r.x)*o,r.y+(i.getY(n)-r.y)*o,r.z+(i.getZ(n)-r.z)*o)}}return r.computeVertexNormals(),r.toNonIndexed()}function xh(e,t,n){let r=new il(1,18,12);r.scale(n?.032:.029,n?.043:.033,.014),r.translate(0,.006,0);let i=[r.toNonIndexed()],a=[-.019,-.006,.008,.021],o=n?[.042,.057,.055,.04]:[.053,.071,.068,.052];for(let e=0;e<4;e++){let n=a[e],r=o[e];i.push(bh(t?[[n,.026,0],[n,.053,.018],[n,.044,.048],[n,.012,.052],[n,.001,.034]]:[[n,.026,0],[n,.026+r*.4,.003],[n,.026+r*.8,.009],[n,.026+r,.013]],.0052))}i.push(bh(t?[[-e*.021,-.01,.002],[-e*.039,.009,.023],[-e*.027,.03,.044],[-e*.009,.028,.05]]:[[-e*.019,-.01,0],[-e*.041,.001,.009],[-e*.051,.026,.017]],.007));let s=nf(i);for(let e of i)e.dispose();return r.dispose(),s.translate(0,-.006,0),s}function Sh(e,t=!1){let n=xh(e,!1,t),r=xh(e,!0,t);return n.morphAttributes.position=[r.attributes.position],n.morphAttributes.normal=[r.attributes.normal],r.dispose(),n}function Ch(){let e=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=Math.sin(n*1.57+Math.sin(t*.13)*.6)*.5+Math.sin(n*2.47+t*.055)*.22,i=Math.sin(n*127.1+t*311.7)*43758.5453,a=i-Math.floor(i),o=Ve.clamp(.96+r*.018+a*.02,0,1)*255,s=(t*128+n)*4;e.set([o,o*.995,o*.985,255],s)}let t=new as(e,128,128,M);return t.colorSpace=z,t.wrapS=t.wrapT=v,t.repeat.set(3,3),t.minFilter=E,t.generateMipmaps=!0,t.needsUpdate=!0,t}function wh(){return new ol(new Gs([new K(-.05,0,0),new K(-.035,-.025,0),new K(0,-.037,0),new K(.045,-.018,0)]),16,.012,7,!1)}var Th=.245,Eh=.245,Dh=1,Oh=0,kh=new K(0,1,0),Ah=Ve.clamp,jh=(e,t,n)=>Ve.smoothstep(n,e,t),Mh=(e,t=new K)=>Array.isArray(e)?t.fromArray(e):t.set(e?.x||0,e?.y||0,e?.z||0),Nh=e=>e.getWorldPosition(new K);function Ph(e,t,n,r){let i=new Q(new ol(new Gs(e.map(e=>new K(...e))),12,t,6,!1),n);return i.castShadow=!0,r.add(i),i}function Fh(e,t,n,r=0,i=0,a=0){let o=new Q(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o}function Ih(e,t,n,r,i,a,o,s){let c=Fh(e,new il(1,20,14),t,n,r,i);return c.scale.set(a,o,s),c}function Lh(e){let t=e?.scene||e;if(!t?.add)throw TypeError(`Monkey guide needs a Three scene or stage.`);let n=new Fo;n.name=`capuchinGuide`,n.visible=!1,t.add(n);let r=new Fo;n.add(r);let i=Ch(),a=new ll({color:5325624,map:i,roughness:.91,metalness:0,sheen:.24,sheenColor:new X(`#75604c`),sheenRoughness:.94,specularIntensity:.18,envMapIntensity:.3}),o=a.clone();o.color.set(3485225);let s=a.clone();s.color.set(16777215),s.vertexColors=!0,s.map=null;let c=new ll({color:6640199,roughness:.7,specularIntensity:.24,envMapIntensity:.32}),l=c.clone();l.color.set(10255205);let u=new ll({color:2563347,roughness:.18,clearcoat:.8,clearcoatRoughness:.08,specularIntensity:.48,envMapIntensity:.6}),d=u.clone();d.color.set(7029539),d.roughness=.26;let f=u.clone();f.color.set(658185),Fh(r,gh(),a);let p=new Fo;p.position.set(0,.018,-.008),r.add(p);let m=new Fo;m.position.set(0,.356,.014),r.add(m);let h=_h(),g=Fh(m,h,s),_=new Q(h,new Mn);_.updateMatrixWorld(!0);let v=new gu,y=(e,t,n=0)=>(v.set(new K(e,t,1),new K(0,0,-1)),(v.intersectObject(_,!1)[0]?.point.z||.1)+n);for(let e of[-1,1]){let t=Fh(m,vh(),s,e*.128,.02,-.006);t.rotation.y=e*.45,t.rotation.z=e*-.07;let n=Ih(m,u,e*.052,.037,.087,.018,.011,.006);n.castShadow=!1,Ih(m,d,e*.052,.037,.0932,.0074,.0074,9e-4).castShadow=!1,Ih(m,f,e*.052,.037,.094,.0038,.0044,7e-4).castShadow=!1,Ph([[e*.071,.038,.094],[e*.064,.048,.096],[e*.051,.05,.096],[e*.036,.044,.094]],.0019,l,m),Ph([[e*.07,.032,.094],[e*.054,.026,.095],[e*.036,.032,.094]],.0015,l,m)}Ih(m,c,0,-.026,y(0,-.026,.004),.021,.012,.01);for(let e of[-1,1])Ih(m,f,e*.01,-.029,y(e*.01,-.029,.014),.0032,.0025,.0015);Ph([[-.043,-.091],[-.023,-.094],[0,-.095],[.023,-.094],[.043,-.091]].map(([e,t])=>[e,t,y(e,t,.0014)]),.0015,c,m),_.material.dispose();for(let e of[-1,1]){let t=[],n=[];for(let r=0;r<9;r++){let i=.066-r*.018,a=e*(.117-.012*Math.abs(r-3)/6),o=.015+r*.001;t.push(a,i,o,a+e*.018,i-.02,o-.004,a-e*.006,i-.023,o+.01),n.push(0,0,.5,1,1,0)}let r=new Xn;r.setAttribute(`position`,new Z(t,3)),r.setAttribute(`uv`,new Z(n,2)),r.computeVertexNormals();let i=a.clone();i.side=2,Fh(m,r,i)}let b=[],x=[],S=[],C=[],w=[],T=[],E=[];for(let e of[-1,1]){let t=new Fo;t.position.set(e*.106,.284,0),r.add(t),Fh(t,yh(Th,.038,`arm`),a);let n=new Fo;n.position.y=Th,t.add(n),Fh(n,yh(Eh,.031,`forearm`),a);let i=new Fo;i.position.y=Eh,n.add(i);let s=Fh(i,Sh(e),c);b.push(t),x.push(n),S.push(i),C.push(s);let l=new Fo;l.position.set(e*.063,-.015,-.008),p.add(l),Fh(l,yh(.165,.045,`thigh`),a);let u=new Fo;u.position.y=.165,l.add(u),Fh(u,yh(.145,.029,`calf`),o);let d=new Fo;d.position.y=.145,u.add(d),Fh(d,Sh(e,!0),c).geometry.scale(1.1,.91,1),w.push(l),T.push(u),E.push(d)}let D=new Fo;D.position.set(0,.053,.018),S[Dh].add(D);let O=new cl({color:13281101,roughness:.84});Fh(D,wh(),O),Ih(D,new cl({color:5326125,roughness:.92}),-.052,.002,0,.006,.009,.006),Ph([[.042,-.018,0],[.055,-.006,.006],[.055,.017,.012]],.004,O,D);let k=new Xn,A=new Float32Array(1950),j=[],M=[];for(let e=0;e<=64;e++)for(let t=0;t<=9;t++)if(j.push(t/9,e/64),e<64&&t<9){let n=e*10+t,r=n+9+1;M.push(n,n+1,r,n+1,r+1,r)}k.setAttribute(`position`,new Bn(A,3).setUsage(me)),k.setAttribute(`uv`,new Z(j,2)),k.setIndex(M);let N=Fh(n,k,a);N.frustumCulled=!1;let P=new K,F=new K;new K(.08,.76,0);let ee=new K,te=new K(0,0,1),ne=new K(0,1,0),re=new K(-1,0,0),ie=new K,I=new K,L=new K,ae=new K,oe=0,R=1/0,z=`hidden`,se=0,ce=0,le=0,ue=!1,de=null,B=null,fe=0,pe=0,he=new K,ge=0,V=.03,H=0,_e=new K,ve=new K(.14,.22,.16);function ye(e,t){let i=b[e],a=x[e];i.quaternion.identity(),a.quaternion.identity(),n.updateMatrixWorld(!0);let o=Nh(i),s=t.clone().sub(o),c=s.length(),l=Ah(c,.006,.4895),u=s.normalize(),d=new K(e?.2:-.2,0,1).transformDirection(r.matrixWorld);d.addScaledVector(u,-d.dot(u)),d.lengthSq()<.001&&d.set(1,0,0),d.normalize();let f=(Th*Th-Eh*Eh+l*l)/(2*l),p=Math.sqrt(Math.max(0,Th*Th-f*f)),m=o.clone().addScaledVector(u,f).addScaledVector(d,p),h=o.clone().addScaledVector(u,l),g=i.parent.worldToLocal(m.clone()).sub(i.position).normalize();i.quaternion.setFromUnitVectors(kh,g),n.updateMatrixWorld(!0);let _=i.worldToLocal(h.clone()).sub(a.position).normalize();return a.quaternion.setFromUnitVectors(kh,_),n.updateMatrixWorld(!0),c}function be(){let e=n.worldToLocal(p.localToWorld(new K(0,.018,-.068))),t=n.worldToLocal(ae.clone()),r=V+.009,i=[e,e.clone().add(new K(-.025,.12,-.18)),new K(t.x-.015,t.y-.26,-.255-ge*.1),new K(t.x,t.y-r*.1,-r*1.05),new K(t.x,t.y+r,-r*.15),new K(t.x,t.y+r*.36,r),new K(t.x,t.y-r*.93,r*.38),new K(t.x,t.y-r*.44,-r*.88)],a=new Gs(i),o=a.computeFrenetFrames(64,!1);H=1/0;for(let e=0;e<=64;e++){let n=e/64,r=a.getPointAt(n),i=.025*(1-n*.8);for(let n=0;n<=9;n++){let a=n/9*Math.PI*2,s=r.clone().addScaledVector(o.normals[e],Math.cos(a)*i).addScaledVector(o.binormals[e],Math.sin(a)*i);if(k.attributes.position.setXYZ(e*10+n,s.x,s.y,s.z),e>44.8){let e=Math.abs(Math.hypot(s.y-t.y,s.z-t.z)-V);e<H&&(H=e,_e.copy(s))}}}k.attributes.position.needsUpdate=!0,k.computeVertexNormals(),he=n.localToWorld(i.at(-1).clone()),n.localToWorld(_e)}function xe(e=0,t={}){e=Ah(Number(e)||0,0,.1),oe=Number.isFinite(t.time)?t.time:oe+e;let i=t.encounter?.type===`monkey`||t.encounter?.kind===`monkey`,a=i&&(!t.mode||t.mode===`playing`)&&!!t.barPosition;if(n.visible=a,!a){z=`hidden`,se=ce=0,ue=!1,i||(B=null,R=1/0);return}let o=t.encounter?.index??t.active??0;B!==o&&(B=o,R=1/0,se=ce=le=0,ue=!1,de=null),le+=e,Number.isFinite(R)&&(R+=e),Mh(t.barPosition,ee),Mh(t.barAxis||{x:0,y:0,z:1},te).normalize(),ne.set(0,1,0).addScaledVector(te,-te.y).normalize();let s=te.clone().negate();re.crossVectors(s,ne).normalize(),n.quaternion.setFromRotationMatrix(new J().makeBasis(s,ne,re)),n.position.copy(ee).addScaledVector(te,.47).addScaledVector(ne,-.76),n.updateMatrixWorld(!0),P.copy(ee).addScaledVector(te,.55),ae.copy(ee).addScaledVector(te,.4),V=Math.max(.015,Number(t.barRadius)||.03),t.heroContact?Mh(t.heroContact,F):Mh(t.heroPosition,F).add(new K(0,1.1,.25)),Mh(t.heroPosition,L);let c=t.active===void 0||t.encounter?.index===void 0||Number(t.active)===Number(t.encounter.index);c&&!ue&&(ve.copy(n.worldToLocal(Nh(S[Dh]))),ce=0),ue=c;let l=c?Ah(Number(t.charge)||0,0,1):0,u=!Number.isFinite(R),d=Number.isFinite(R)?Math.exp(-(((R-.085)/.09)**2)):0,f=Number.isFinite(R)?Math.exp(-(((R-.31)/.22)**2)):0;ce=c&&u?ce+e:0;let p=n.worldToLocal(F.clone()),h=c?Ah(p.z,-.24,.24):Math.sin(oe*.7)*.025;ge=h,r.position.set(0,.075+Math.abs(h)*.18+l*.044+d*.035-f*.03,h*.86),r.rotation.set(Ah(h*.5-l*.1+d*.2-f*.12,-.35,.35),0,Math.sin(oe*1.5)*.014);let _=u?.4+l*.8:.4+f*.55-d*.35;for(let e=0;e<2;e++)w[e].rotation.set(Math.PI-.5-_*.45+(e?.06:-.06),0,(e?1:-1)*.1),T[e].rotation.x=.65+_*.72-d*.35,E[e].rotation.x=-Math.PI/2-.16*_,C[e].morphTargetInfluences[0]=e===Oh?1:u?.12:Ah(.2-R,0,1);n.updateMatrixWorld(!0);let v=r.worldToLocal(L.clone().add(new K(0,1.22,0))).sub(m.position);m.rotation.y=Ah(Math.atan2(v.x,v.z),-.65,.65),m.rotation.x=Ah(-Math.atan2(v.y,Math.hypot(v.x,v.z)),-.32,.28);let y=(oe+1.17)%5.2;g.morphTargetInfluences[0]=y<.13?Math.sin(y/.13*Math.PI)**2:0;let b=n.localToWorld(c?ve.clone():new K(.15,.52+.025*Math.sin(oe*7),.14)).clone().lerp(F,c?jh(0,.18,ce):0);if(u)z=c?ce<.18?`reach`:l>.08?`prepare`:`contact`:`watch`;else{let e=jh(.035,.16,R),t=I.clone().addScaledVector(ie,Math.min(R,.045)*.88).addScaledVector(ne,d*.05),r=n.localToWorld(new K(.13,.56+.045*Math.sin(oe*7),.12));b.copy(t).lerp(r,e),z=R<.22?`assist`:R<1.8?`wave`:`rest`}ye(Oh,P),ye(Dh,b);let x=Nh(S[Dh]).distanceTo(F);se=u&&c&&x<.035?se+e:u?0:se;let O=!c&&Number(o)%24==5&&le>.25&&le<1.45||!u&&R>2.8&&Math.sin(oe*.62)>.6;D.visible=O,O&&(ye(Dh,r.localToWorld(new K(.06,.32,.16))),C[Dh].morphTargetInfluences[0]=.4,z=`banana`),be(),pe++}function Se({position:e,velocity:t,duration:n,heroContact:r}={}){I.copy(r?Mh(r):F),Mh(t,ie),R=0,fe++,de=Nh(S[Dh]).distanceTo(I),e&&Mh(e,L),z=`assist`,D.visible=!1}function Ce(){n.visible=!1,z=`hidden`,R=1/0,se=ce=le=0,ue=!1,de=null,B=null,fe=0}function U(){n.updateMatrixWorld(!0);let e=[Nh(S[Dh]),Nh(S[Oh])],t=e[1].distanceTo(P),i=e[0].distanceTo(F),a=0,o=0;n.traverse(e=>{e.isMesh&&(a++,o+=(e.geometry.index?.count||e.geometry.attributes.position.count)/3)});let s=b.map((e,t)=>{let n=Nh(e),r=Nh(x[t]),i=Nh(S[t]);return{role:t===Oh?`support`:`contact`,shoulder:n.toArray(),elbow:r.toArray(),palm:i.toArray(),upperLength:n.distanceTo(r),foreLength:r.distanceTo(i)}});return{visible:n.visible,phase:z,time:oe,encounter:B,assists:fe,throwAge:Number.isFinite(R)?R:null,contactTime:se,launchContactGap:de,paws:e.map(e=>e.toArray()),arms:s,supportTarget:P.toArray(),contactTarget:F.toArray(),supportGap:t,contactGap:i,tailGrip:ae.toArray(),tailContact:_e.toArray(),tailSurfaceGap:H,tailTip:he.toArray(),body:Nh(r).toArray(),meshes:a,triangles:o,poseCount:pe,pooled:!0}}function we(){t.remove(n);let e=new Set,r=new Set;n.traverse(t=>{t.isMesh&&(e.add(t.geometry),r.add(t.material))});for(let t of e)t.dispose();for(let e of r)e.dispose();i.dispose()}return{group:n,update:xe,assist:Se,reset:Ce,debug:U,dispose:we}}var Rh=Ve.clamp;function zh(e,t=54,n=32,r=!1){let i=[],a=[],o=new Gs(e.map(([e,t,n,r=0])=>new K(e,t,n)),!1,`catmullrom`,.25);for(let e=0;e<=t;e++){let s=e/t,c=o.getPoint(s),l=c.x,u=Math.max(.006,c.y),d=Math.max(.006,c.z);for(let o=0;o<=n;o++){let s=o/n*Math.PI*2,c=Math.sin(s)*d;if(r&&l>.8&&c<-.09&&(c=Ve.lerp(c,-.09,Ve.smoothstep(l,.8,1.13))),i.push(l,c,Math.cos(s)*u),e<t&&o<n){let t=e*(n+1)+o,r=t+n+1;a.push(t,r,t+1,r,r+1,t+1)}}}let s=new Xn;return s.setAttribute(`position`,new Z(i,3)),s.setIndex(a),s.computeVertexNormals(),s}function Bh(e,t=.055){let n=new _c;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath();let r=new $c(n,{depth:t,bevelEnabled:!0,bevelSize:.018,bevelThickness:.012,bevelSegments:1,steps:1});return r.translate(0,0,-t/2),r}function Vh(e){let t=[.52,-.08,e*.4,-.22,-.22,e*1.44,-.62,-.24,e*1.3,-.48,-.12,e*.38],n=[...t,...t.map((e,t)=>t%3==1?e-.035:e)],r=[0,1,2,0,2,3,4,6,5,4,7,6];for(let e=0;e<4;e++){let t=(e+1)%4;r.push(e,t,e+4,t,t+4,e+4)}if(e>0)for(let e=0;e<r.length;e+=3)[r[e+1],r[e+2]]=[r[e+2],r[e+1]];let i=new Xn;return i.setAttribute(`position`,new Z(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function Hh(e){let t=e.index?e.toNonIndexed():e;t.getAttribute(`uv`)&&t.deleteAttribute(`uv`);let n=t.getAttribute(`position`),r=new Float32Array(n.count*3),i=new X(`#365565`),a=new X(`#77949b`),o=new X(`#d8e0d8`);for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e),c=n.getZ(e),l=a.clone();l.lerp(i,Ve.smoothstep(s,.02,.5)),l.lerp(o,1-Ve.smoothstep(s,-.42,-.13)),l.multiplyScalar(1+.018*Math.sin(t*19+c*31)*Math.sin(s*23)),l.toArray(r,e*3)}return t.setAttribute(`color`,new Bn(r,3)),t}function Uh(e){return nf(e.map(Hh))}function Wh(e=!1){let t=[];for(let n=0;n<15;n++){let r=-Math.PI/2+n/14*Math.PI,i=new gc(.038,e?.105:.135,3,1);e||i.rotateZ(Math.PI),i.translate((e?.13:1.12)+(e?.67:.65)*Math.cos(r),e?.08:-.13,(e?.265:.3)*Math.sin(r)),t.push(i)}return nf(t)}function Gh(){let e=[[-1.78,.055,.085],[-1.45,.13,.17],[-.95,.3,.32],[-.42,.48,.45],[.1,.58,.51],[.65,.56,.48],[1.12,.43,.38],[1.55,.32,.23],[1.84,.16,.13],[1.96,.008,.018]],t=Bh([[-.75,.33],[-.33,1.25],[.31,.42],[-.75,.33]]),n=Bh([[-1.22,.09],[-1.3,.45],[-.88,.18]],.035),r=Vh(-1),i=Vh(1),a=Uh([zh(e,60,36,!0),t,n,r,i]),o=Uh([zh([[-1.15,.05,.06],[-.65,.1,.13],[-.08,.14,.17],[.18,.14,.17]],18,20),Bh([[-.48,.04],[-1.18,1.04],[-1.06,.34],[-.87,.02],[-1.2,-.65],[-.61,-.28],[-.34,-.04]],.07)]),s=zh([[0,.25,.07],[.25,.31,.12],[.59,.28,.1],[.87,.16,.055],[.93,.02,.025]],26,24);s.translate(0,-.025,0);let c=Hh(s),l=[];for(let e of[-1,1])for(let t=0;t<5;t++){let n=.62-t*.115,r=new Gs([new K(n,.23,e*.49),new K(n-.035,.04,e*.568),new K(n-.015,-.12,e*.525)]);l.push(new ol(r,8,.01,4,!1))}let u={skin:new ll({vertexColors:!0,roughness:.4,metalness:0,ior:1.4,specularIntensity:.45,clearcoat:.32,clearcoatRoughness:.18,envMapIntensity:.65}),dark:new cl({color:1322294,roughness:.62}),inside:new cl({color:727072,roughness:.68}),teeth:new cl({color:14869718,roughness:.4}),eye:new ll({color:396304,roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15})};return{geometries:{body:a,tail:o,jaw:c,gills:nf(l),upperTeeth:Wh(),lowerTeeth:Wh(!0),eye:new il(.064,12,8),mouth:new il(1,20,12)},materials:u}}function Kh(e){let{geometries:t,materials:n}=e,r=new Fo;r.name=`coastalShark`;let i=(e,t,n=r)=>{let i=new Q(e,t);return i.castShadow=!0,i.receiveShadow=!0,n.add(i),i};i(t.body,n.skin),i(t.gills,n.dark),i(t.upperTeeth,n.teeth);let a=new Fo;a.position.x=-1.6,r.add(a),i(t.tail,n.skin,a);let o=new Fo;o.position.set(.95,-.12,0),r.add(o),i(t.jaw,n.skin,o),i(t.lowerTeeth,n.teeth,o);let s=i(t.mouth,n.inside);s.position.set(1.5,-.17,0),s.scale.set(.46,.045,.305);for(let e of[-1,1]){let r=i(t.eye,n.eye);r.position.set(1.28,.125,e*.365),r.scale.set(1,.8,.64)}let c=new fn;c.position.copy(s.position),r.add(c);let l=new fn;l.position.set(-.33,1.13,0),r.add(l);function u(e,t=0,n=1){a.rotation.y=Math.sin(e*8.5)*.28*n,a.rotation.x=Math.sin(e*8.5-.55)*.045*n,o.rotation.z=-Rh(t,0,1)*.88,s.position.y=-.17-t*.15,s.scale.y=.045+t*.26,c.position.copy(s.position)}return{root:r,tail:a,jaw:o,mouth:s,mouthPoint:c,dorsalPoint:l,pose:u}}var qh=(e,t,n)=>Math.max(t,Math.min(n,e));function Jh(e={}){let t=Number(e.x)||0,n=Number(e.y)||0,r=Number(e.z)||0,i=Math.hypot(t,r),a=Math.abs(Math.min(0,n)),o=Math.hypot(i,a),s=a/Math.max(.001,o);return{speed:o,horizontal:i,vertical:a,steepness:s,direction:[i>.001?t/i:1,i>.001?r/i:0],power:qh(.54+o*.035,.62,1.26),jet:qh(.48+s*.68,.48,1.16),carry:qh(i*.2,0,2.6),spread:qh(.28+i*.045,.28,.92)}}var Yh=-8.35,Xh=1.4,Zh=3.12,Qh=48,$h=64,eg=Ve.clamp,tg=(e,t,n)=>Ve.smoothstep(n,e,t);function ng(e,t){return Array.isArray(e)?t.fromArray(e):t.set(Number(e?.x)||0,Number(e?.y)||0,Number(e?.z)||0)}function rg(){let e=new _c;return[[1.92,0],[1.3,.35],[.5,.57],[-.2,1.35],[-.6,1.24],[-.65,.42],[-1.6,.12],[-2.5,.65],[-2.2,0],[-2.5,-.65],[-1.6,-.12],[-.65,-.42],[-.6,-1.24],[-.2,-1.35],[.5,-.57],[1.3,-.35]].forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),new nl(e)}function ig(){return new wr({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uAge:{value:0},uOpacity:{value:0},uBiteOffset:{value:new W},uEntry:{value:new lt(1,0,0,1)},uFinA:{value:new lt},uFinB:{value:new lt},uColour:{value:new X(`#e5efdf`)}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 vUv;uniform float uAge,uOpacity;uniform vec2 uBiteOffset;uniform vec4 uEntry,uFinA,uFinB;uniform vec3 uColour;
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
      }`})}function ag(e){let t=new Fo;t.name=`waterFallEncounter`,t.visible=!1,e.scene.add(t);let n=Gh(),r=Kh(n),i=Kh(n);t.add(r.root,i.root),i.root.scale.setScalar(.65);let a=rg(),o=[];for(let e=0;e<2;e++){let e=new Q(a,new Mn({color:601143,transparent:!0,opacity:0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1}));e.rotation.x=-Math.PI/2,e.renderOrder=2,t.add(e),o.push(e)}let s=new Vr(16,16),c=ig(),l=new Q(s,c);l.rotation.x=-Math.PI/2,l.renderOrder=4,t.add(l);let u=new _s(new il(1,7,5),new ll({color:12902363,roughness:.2,metalness:0,transparent:!0,opacity:.76,depthWrite:!1,envMapIntensity:.65}),Qh);u.instanceMatrix.setUsage(me),u.frustumCulled=!1,t.add(u);let d=new Float32Array(192),f=new Float32Array($h),p=new Float32Array($h),m=new Xn;m.setAttribute(`position`,new Bn(d,3).setUsage(me)),m.setAttribute(`aAlpha`,new Bn(f,1).setUsage(me)),m.setAttribute(`aSize`,new Bn(p,1));let h=new Ps(m,new wr({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uColour:{value:new X(`#e1eee6`)}},vertexShader:`attribute float aAlpha,aSize;varying float vAlpha;void main(){vAlpha=aAlpha;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(aSize*180./max(1.,-p.z),1.,8.);gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 uColour;varying float vAlpha;
      void main(){float a=(1.-smoothstep(.16,.5,length(gl_PointCoord-.5)))*vAlpha;
        gl_FragColor=vec4(uColour,a*.42);
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1,t.add(h);let g=()=>({position:new K,velocity:new K,life:0,maxLife:1,size:1}),_=Array.from({length:Qh},g),v=Array.from({length:$h},g),y=new fn,b=new K,x=new K,S=new K,C=new K,w=new K,T=new K(1,0,.48).normalize(),E=new K(-T.z,0,T.x),D=new K,O=new K,k=[new K,new K],A=new K,j=new K,M={active:!1,impacted:!1,hideHero:!1,done:!1,phase:`idle`,age:0,impactAge:-1,surfaceY:Yh,biteAt:Xh,cameraWeight:0,cameraTarget:new K,cameraPosition:new K,impactPosition:new K,headPosition:new K,mouthPosition:new K,sharkJawPosition:new K,sharkPosition:new K,distanceToHead:1/0,foamOcclusion:!1,recovering:!1,recoveryProgress:0,biteDistance:1/0,bitePosition:new K,events:{impact:0,bite:0}};M.sharkTarget=M.sharkPosition;let N=!1,P=Yh,F=-1,ee=0,te=0,ne=0,re=17419,ie=!1,I=!1,L=Jh(),ae=()=>(re=Math.imul(re,1664525)+1013904223>>>0,re/4294967296);function oe(){M.active=M.impacted=M.hideHero=M.done=!1,M.phase=`idle`,M.age=0,M.impactAge=-1,M.cameraWeight=0,M.foamOcclusion=!1,M.distanceToHead=M.biteDistance=1/0,M.recovering=!1,M.recoveryProgress=0,ee=0,F=-1,ie=I=!1,t.visible=!1;for(let e of[..._,...v])e.life=0;return c.uniforms.uOpacity.value=0,o.forEach(e=>e.material.opacity=0),c.uniforms.uBiteOffset.value.set(0,0),c.uniforms.uEntry.value.set(1,0,0,1),c.uniforms.uFinA.value.set(0,0,0,0),c.uniforms.uFinB.value.set(0,0,0,0),j.set(0,0,0),L=Jh(),r.root.visible=i.root.visible=!1,u.visible=h.visible=!1,M}function R(e={}){return oe(),P=Number.isFinite(e.seaY)?e.seaY:Yh,N=!!e.reducedMotion,ng(e.position,S),ng(e.velocity,C),w.copy(S),w.y=P,T.set(1,0,.48),e.approachDirection&&ng(e.approachDirection,T),T.y=0,T.lengthSq()<.01&&T.set(1,0,.48),T.normalize(),E.set(-T.z,0,T.x),M.active=!0,M.phase=`fall`,M.surfaceY=P,M.events.impact=M.events.bite=0,M.impactPosition.copy(w),M.headPosition.copy(S).add(new K(0,.85,0)),M.cameraTarget.copy(S),M.cameraPosition.copy(S).add(new K(5.4,3.5,7.8)),t.visible=!0,r.root.visible=i.root.visible=!0,b.copy(M.headPosition),b.y=eg(b.y,P+.22,P+1.65),le(-.38),M}function z(e,t=1,n=w,r=!1){let i=N?Math.min(e,10):e;for(let e=0;e<i;e++){let e=_[te++%Qh],i=ae()*Math.PI*2,a=.12+ae()*.38;if(e.position.copy(n),e.position.x+=Math.cos(i)*a,e.position.z+=Math.sin(i)*a,e.position.y=P+.03,e.velocity.set(Math.cos(i)*(1+ae()*2.2)*t,(2.8+ae()*3.2)*t,Math.sin(i)*(1+ae()*2.2)*t),r){let t=L.direction[0],n=L.direction[1],r=e.velocity.x*t+e.velocity.z*n,i=-e.velocity.x*n+e.velocity.z*t;e.velocity.set(t*(r*(1+L.carry*.22)+L.carry)-n*i*(.7+L.spread),e.velocity.y*L.jet,n*(r*(1+L.carry*.22)+L.carry)+t*i*(.7+L.spread))}e.life=e.maxLife=.6+ae()*.6,e.size=.025+ae()*.037}if(!N)for(let t=0;t<e;t++){let e=v[ne++%$h],t=ae()*Math.PI*2;e.position.copy(n),e.position.y=P+.1,e.velocity.set(Math.cos(t)*(1+ae()*2),1.3+ae()*2.2,Math.sin(t)*(1+ae()*2)),e.life=e.maxLife=.45+ae()*.65,e.size=.11+ae()*.16,r&&(e.velocity.x+=L.direction[0]*L.carry*.55,e.velocity.z+=L.direction[1]*L.carry*.55,e.velocity.y*=L.jet)}}function se(e={}){return M.active||R(e),M.impacted?M:(e.position?ng(e.position,w):w.copy(S),w.y=P,e.velocity&&ng(e.velocity,C),j.copy(C),L=Jh(j),c.uniforms.uEntry.value.set(L.direction[0],-L.direction[1],L.carry,L.power),M.impactPosition.copy(w),M.impacted=!0,M.events.impact++,M.phase=`splash`,F=0,M.impactAge=0,z(38,L.power,w,!0),M)}function ce(e){let t=0;for(let n=0;n<Qh;n++){let r=_[n];if(y.position.copy(r.position),r.life>0){r.life=Math.max(0,r.life-e),r.velocity.y-=9.81*e,r.position.addScaledVector(r.velocity,e),y.position.copy(r.position);let n=Math.sqrt(r.life/r.maxLife)*r.size;y.scale.set(n,n*(1.6+Math.min(2,Math.abs(r.velocity.y)*.15)),n),t++}else y.scale.setScalar(0);y.rotation.z=0,y.updateMatrix(),u.setMatrixAt(n,y.matrix)}u.visible=t>0,u.instanceMatrix.needsUpdate=!0;let n=0;for(let t=0;t<$h;t++){let r=v[t];r.life>0?(r.life=Math.max(0,r.life-e),r.velocity.y-=2.5*e,r.velocity.multiplyScalar(Math.exp(-1.7*e)),r.position.addScaledVector(r.velocity,e),r.position.toArray(d,t*3),f[t]=Math.sin(r.life/r.maxLife*Math.PI),n++):(d[t*3+1]=-999,f[t]=0),p[t]=r.size}h.visible=n>0&&!N,m.attributes.position.needsUpdate=!0,m.attributes.aAlpha.needsUpdate=!0,m.attributes.aSize.needsUpdate=!0}function le(e){let n=-Math.atan2(T.z,T.x),a=tg(-.12,1.3,e),s=tg(.9,1.31,e),l=tg(1.62,2.25,e),u=Math.sin(Math.PI*a)*(1-a),d=n-u*.48,f=tg(.93,1.23,e)*(1-tg(1.39,1.56,e)),p=(N?.5:.62)*s*(1-l),m=(.55+.9*tg(-.05,.25,e))*(1-.65*tg(.85,1.25,e))+.65*tg(1.62,2.1,e);r.root.rotation.set(0,d,0),r.root.rotateZ(p),r.root.rotateX(N?0:Math.sin(ee*5.5)*.045*(1-s)),r.pose(ee,f,N?.55:m),D.copy(r.mouthPoint.position).applyQuaternion(r.root.quaternion),r.root.position.copy(b).sub(D).addScaledVector(T,-(1-a)*6.6+l*2.5).addScaledVector(E,u*1.25),r.root.position.y=Ve.lerp(P-(M.impacted?.9:1.38),b.y-D.y,s)-l*2.4,r.root.visible=e<2.5;let h=ee*1.6;i.root.position.copy(w).addScaledVector(T,-2.3+Math.sin(h)*1.2).addScaledVector(E,1.7+Math.cos(h)*.45),i.root.position.y=P-.68-tg(1.65,2.6,e)*1.7,i.root.rotation.set(0,n-.35+Math.sin(h)*.16,0),i.root.rotateX(N?0:Math.sin(h)*.035),i.pose(ee+2,0,N?.55:.65+.4*tg(0,.4,e)),i.root.visible=e<2.65;for(let t=0;t<2;t++){let n=t?i:r,a=o[t];a.position.copy(n.root.position),a.position.y=P+.012+t*.002,a.rotation.set(-Math.PI/2,0,n.root.rotation.y),a.scale.setScalar(t?.68:1.05),a.material.opacity=(t?.1:.17)*(1-tg(.92,1.4,e))*(1-tg(2,2.7,e))}t.updateMatrixWorld(!0),r.mouthPoint.getWorldPosition(M.mouthPosition),M.sharkJawPosition.copy(M.mouthPosition),r.root.getWorldPosition(M.sharkPosition);for(let t=0;t<2;t++){let n=t?i:r,a=k[t],o=c.uniforms[t?`uFinB`:`uFinA`].value;n.dorsalPoint.getWorldPosition(a),A.set(1,0,0).applyQuaternion(n.root.quaternion),o.set(a.x-w.x,w.z-a.z,Math.atan2(-A.z,A.x),tg(P-.08,P+.15,a.y)*.23*(1-tg(.94,1.32,e)))}M.distanceToHead=M.mouthPosition.distanceTo(M.headPosition)}function ue(e,n={}){if(!M.active)return M;let r=eg(Number(e)||0,0,.1);if(r===0)return M;ee+=r,M.impacted&&(F+=r),n.reducedMotion!==void 0&&(N=!!n.reducedMotion),n.position&&ng(n.position,S),n.velocity&&ng(n.velocity,C),M.impacted||(w.copy(S),w.y=P,M.impactPosition.copy(w)),n.headPosition?ng(n.headPosition,M.headPosition):M.headPosition.copy(S).add(new K(0,.85,0)),b.copy(ie?x:M.headPosition),b.y=eg(b.y,P+.22,P+1.65);let i=M.impacted?F:-.38+Math.min(.26,ee*.12);return M.age=ee,M.impactAge=F,M.impacted&&(M.phase=i<.32?`splash`:i<.94?`approach`:i<1.28?`breach`:i<1.62?`bite`:i<2.3?`splashdown`:`settle`,!I&&i>=1.94&&(I=!0,z(20,.72,x)),M.hideHero=ie,M.foamOcclusion=i>1.3&&i<1.85),le(i),M.impacted&&!ie&&i>=Xh&&M.distanceToHead<.38&&(ie=!0,x.copy(b),M.events.bite++,M.hideHero=!0,M.biteDistance=M.distanceToHead,M.bitePosition.copy(M.mouthPosition),c.uniforms.uBiteOffset.value.set(M.mouthPosition.x-w.x,w.z-M.mouthPosition.z),z(48,1.02,M.mouthPosition)),l.position.copy(w),l.position.y=P+.12,c.uniforms.uAge.value=Math.max(0,i),c.uniforms.uOpacity.value=M.impacted?1-tg(2.55,Zh,i):0,ce(r),M.cameraTarget.copy(M.impacted?w:S),M.cameraTarget.y=M.impacted?P+.45:S.y,M.impacted&&M.cameraTarget.lerp(M.headPosition,.16*(1-tg(1.4,1.8,i))),M.cameraPosition.copy(M.cameraTarget).add(O.set(5.4,N?3.1:3.5,7.8)),M.recoveryProgress=M.impacted?tg(2.28,Zh,i):0,M.recovering=M.recoveryProgress>0,M.cameraWeight=tg(0,.55,ee)*(1-M.recoveryProgress),M.impacted&&i>=Zh&&(M.done=!0,M.active=!1,M.phase=`done`,t.visible=!1,M.cameraWeight=0),M}function de(){return{active:M.active,impacted:M.impacted,phase:M.phase,age:ee,impactAge:F,surfaceY:P,impactPosition:M.impactPosition.toArray(),headPosition:M.headPosition.toArray(),sharkPosition:M.sharkPosition.toArray(),sharkJawPosition:M.sharkJawPosition.toArray(),distanceToHead:M.distanceToHead,hideHero:M.hideHero,done:M.done,biteAt:Xh,biteDistance:M.biteDistance,bitePosition:M.bitePosition.toArray(),foamOcclusion:M.foamOcclusion,recovering:M.recovering,recoveryProgress:M.recoveryProgress,cameraWeight:M.cameraWeight,events:{...M.events},liveDrops:_.filter(e=>e.life>0).length,liveMist:v.filter(e=>e.life>0).length,reducedMotion:N,entryVelocity:j.toArray(),entryStyle:L.steepness>.72?`vertical`:`skimming`,entrySpeed:L.speed,meanSprayVelocity:_.reduce((e,t)=>t.life>0?e.add(t.velocity):e,new K).multiplyScalar(1/Math.max(1,_.filter(e=>e.life>0).length)).toArray(),finPositions:k.map(e=>e.toArray()),tailAngles:[r.tail.rotation.y,i.tail.rotation.y],sharkCount:2,pooledDrops:Qh,pooledMist:$h}}function B(){oe(),e.scene.remove(t);let n=new Set,r=new Set;t.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&r.add(e.material)}),n.forEach(e=>e.dispose()),r.forEach(e=>e.dispose())}return oe(),{begin:R,trigger:R,impact:se,update:ue,reset:oe,debug:de,dispose:B,state:M,group:t}}var og=1.92,sg=.55,cg=.035,lg=.43,ug=.38,dg=Object.freeze({marc:.92,claire:1.06}),fg=e=>dg[e===`claire`?`claire`:`marc`],pg=e=>.34*fg(e),mg=5e5,hg=3500,gg={url:``,key:``};function _g(){return!!(gg.url&&gg.key)}function vg(e,t){gg={url:e||``,key:t||``}}async function yg(e,t={},n=0){let r=new AbortController,i=setTimeout(()=>r.abort(),hg);try{let n=await fetch(gg.url.replace(/\/$/,``)+`/rest/v1/scores`+e,{...t,headers:{apikey:gg.key,Authorization:`Bearer `+gg.key,"Content-Type":`application/json`,...t.headers||{}},signal:r.signal});if(!n.ok)throw Error(`http `+n.status);return t.method===`POST`?n:await n.json()}catch(r){if(n>0)return yg(e,t,n-1);throw r}finally{clearTimeout(i)}}var bg=20,xg=e=>String(e||``).replace(/[^\p{L}\p{N} '\-]/gu,``).replace(/\s+/g,` `).trim().slice(0,bg).trim()||`PLAYER`,Sg=e=>Math.max(0,Math.min(mg,Math.round(+e||0)));async function Cg(e=10){if(!_g())return null;try{let t=await yg(`?select=initials,score,world,lap&order=score.desc&limit=`+e,{},1);return Array.isArray(t)?t.slice(0,e).map(e=>({i:xg(e.initials),s:Sg(e.score),w:Math.max(0,Math.min(3,e.world|0)),l:Math.max(0,Math.min(999,e.lap|0))})):null}catch{return null}}var wg=!1;function Tg(){wg=!1}async function Eg({name:e,score:t,world:n=0,lap:r=0}){if(!_g()||wg)return!1;wg=!0;try{return await yg(``,{method:`POST`,body:JSON.stringify({initials:xg(e),score:Sg(t),world:Math.max(0,Math.min(3,n|0)),lap:Math.max(0,Math.min(999,r|0))})}),!0}catch{return!1}}var Dg=g({ready:()=>Og}),Og=(async function(){let n=3.3,r=Yu,u=[`Marina`,`Ocean Drive`,`Palm Coast`,`Skyline`],h=-3.6,g=-8.35,_=og,y=[`·`,`🥉`,`🥈`,`🥇`,`💎`],b=[`◉`,`◈`,`≈`,`✦`],x=e=>Number.isFinite(e)&&e>=0?Math.floor(e):0,S=e=>Number.isInteger(e)&&e>=0&&e<=4?e:0;function C(){try{let e=JSON.parse(localStorage.getItem(`ts3d_medals`)||`[0,0,0,0]`);return{high:x(+localStorage.getItem(`ts3d_high`)),combo:x(+localStorage.getItem(`ts3d_combo`)),medals:Array.from({length:4},(t,n)=>S(Array.isArray(e)?e[n]:0)),mute:localStorage.getItem(`ts3d_mute`)===`1`,reduceFx:localStorage.getItem(`ts3d_reducefx`)===`1`,autoOpen:localStorage.getItem(`ts3d_autoopen`)!==`0`}}catch{return{high:0,combo:0,medals:[0,0,0,0],mute:!1,reduceFx:!1,autoOpen:!0}}}let w=C();function T(){try{localStorage.setItem(`ts3d_high`,String(w.high)),localStorage.setItem(`ts3d_combo`,String(w.combo)),localStorage.setItem(`ts3d_medals`,JSON.stringify(w.medals)),localStorage.setItem(`ts3d_mute`,w.mute?`1`:`0`),localStorage.setItem(`ts3d_reducefx`,w.reduceFx?`1`:`0`)}catch{}}l(w.mute);let E=()=>{let e=new Date;return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()},D=`ts3d_show_daily_v3`,O=(e=q.selectedShow,t=q.selectedVariant)=>e+`:`+t;function k(e=E(),t=q.selectedShow,n=q.selectedVariant){try{let r=JSON.parse(localStorage.getItem(D)||`null`),i=r?.scores?.[O(t,n)];return r&&r.d===e&&Number.isFinite(i)&&i>=0?{d:r.d,s:x(i)}:null}catch{return null}}function A(e,t=E(),n=q.selectedShow,r=q.selectedVariant){if(t===E())try{let i=k(t,n,r);if(!i||e>i.s){let i=null;try{i=JSON.parse(localStorage.getItem(D)||`null`)}catch{}let a=i?.d===t&&i.scores&&typeof i.scores==`object`?i.scores:{};a[O(n,r)]=x(e),localStorage.setItem(D,JSON.stringify({version:3,d:t,scores:a}))}}catch{}}let j=!1;try{let e=matchMedia(`(prefers-reduced-motion: reduce)`);j=e.matches;let t=e=>{j=e.matches};e.addEventListener?e.addEventListener(`change`,t):e.addListener&&e.addListener(t)}catch{}let M=()=>j||w.reduceFx,N=()=>w.reduceFx;function P(){try{let e=JSON.parse(localStorage.getItem(`ts3d_board`)||`[]`);return Array.isArray(e)?e.filter(e=>e&&typeof e.i==`string`&&Number.isFinite(e.s)&&e.s>=0).slice(0,10).map(e=>({i:e.i,s:x(e.s),m:S(e.m),l:x(e.l)})):[]}catch{return[]}}let F=P();function ee(){try{localStorage.setItem(`ts3d_board`,JSON.stringify(F))}catch{}}function te(e,t,n,r){let i={i:e,s:t,m:n,l:r};return F.push(i),F.sort((e,t)=>t.s-e.s),F=F.slice(0,10),ee(),F.indexOf(i)}let ne=-1;function re(e){return String(e||``).replace(/[^\p{L}\p{N} '\-]/gu,``).replace(/\s+/g,` `).trim().slice(0,20).trim()||`PLAYER`}let ie=`local`,I=null,L=!1,ae=null,oe=null,R=fm(),z=R[95].x,se=[];for(let e=0;e<4;e++){let t=e===0?-16:(R[e*24-1].x+R[e*24].x)/2,n=e===3?z+14:(R[(e+1)*24-1].x+R[(e+1)*24].x)/2;se.push({x0:t,x1:n})}let ce=s(),le=document.getElementById(`app`),ue=performance.now(),de=0,B=0,fe=!1,pe=0,me=0;function he(){B&&cancelAnimationFrame(B),B=0,de=0}function ge(){B||fe||(ue=performance.now(),de=0,B=requestAnimationFrame(ui))}let V=qu(le),{scene:H,camera:_e}=V,ve={};performance.mark(`trapeze-world-build-start`);let ye=await em(H,se,{budgetMs:8,stats:ve});performance.mark(`trapeze-world-build-ready`);let be=Sm(V),xe=Lh(V),Se=ag(V);be.setReducedMotion(M());let Ce=new Fo;H.add(Ce);let U=[],we=[14736330,14079433,15788246,12766672].map(e=>new cl({color:e,roughness:.58,metalness:.22})),Te=new cl({color:11894103,roughness:.29,metalness:.78}),Ee=new cl({color:14727313,emissive:9267269,emissiveIntensity:.16,roughness:.27,metalness:.76}),De=.62,Oe=new cl({color:10596016,roughness:.28,metalness:.84}),ke=new cl({color:6782594,roughness:.34,metalness:.78});for(let e=0;e<96;e++){let{x:t,py:r,w:i,mv:a,mvSpd:o,mvPh:s}=R[e],c=new Fo,l=[-1,1].map(()=>new Q(new hc(.022,.022,n,7),we[i])),u=new Q(new hc(.03,.03,1.5,12),Te);u.rotation.x=Math.PI/2,u.castShadow=!0,l.forEach(e=>{e.userData.rest=e.geometry.attributes.position.array.slice(),c.add(e)}),c.add(u),Ce.add(c);let d=[-1,1].map(e=>{let n=new Q(new il(.09,8,6),Oe);return n.position.set(t,r,e*De),Ce.add(n),n}),f=new Fo;f.position.x=t,Ce.add(f);let p=new Q(new hc(.065,.11,1,8),ke);p.position.z=-3.2,f.add(p);let m=new Q(new hc(.055,.055,3.2,8),ke);m.rotation.x=Math.PI/2,m.position.z=-1.6,f.add(m);let h=new Q(new gr(.18,.1,2.6),Oe);f.add(h);let g=new Q(new hc(.26,.32,.22,10),ke);g.position.set(0,-8.7,-3.2),f.add(g),U.push({x:t,bx:t,py:r,w:i,mv:a,mvSpd:o,mvPh:s,support:f,mast:p,boom:m,rail:h,theta:R[e].theta,omega:0,g:c,ropes:l,bar:u,anchors:d})}let Ae=Cm(_e,U.flatMap((e,t)=>[...[`rail`,`boom`,`mast`].map(n=>({mesh:e[n],label:`${t}:${n}`})),...[e.bar,...e.ropes,...e.anchors].map((e,n)=>({mesh:e,label:`${t}:passed:${n}`,eligible:()=>[`fly`,`fumble`,`water`].includes(q.state)&&t<=q.active}))])),je=e=>new K(e.x+n*Math.sin(e.theta),e.py-n*Math.cos(e.theta),0),Me=new K(0,1,0),Ne=new K;function Pe(e,t=1/60){e.ropeImpulse=(e.ropeImpulse||0)*Math.exp(-3.4*t);let r=je(e);e.bar.position.copy(r),e.mast.scale.y=e.py+8.7,e.mast.position.y=(e.py-8.7)/2;let i=e.x-e.bx;e.rail.position.set(i,e.py+.13,0),e.boom.position.set(i*.5,e.py+.13,-1.6),Ne.set(i,0,3.2),e.boom.scale.y=Ne.length()/3.2,e.boom.quaternion.setFromUnitVectors(Me,Ne.normalize()),e.ropes.forEach((t,i)=>{let a=i===0?-1:1;t.position.set((e.x+r.x)/2,(e.py+r.y)/2,a*De),t.rotation.z=e.theta;let o=t.geometry.attributes.position,s=t.userData.rest,c=.012+.045*Math.max(0,1-Math.abs(e.omega)/2.2);for(let t=0;t<s.length;t+=3){let r=(s[t+1]+n/2)/n,i=Math.sin(r*Math.PI);o.array[t]=s[t]+i*(c*Math.sin(e.theta)+e.ropeImpulse*Math.sin(r*8+q.t*12))}o.needsUpdate=!0,e.anchors[i].position.set(e.x,e.py,a*De)})}let Fe=new Fo;H.add(Fe);let Ie=[],Le=new cl({color:15056517,emissive:11700821,emissiveIntensity:.12,roughness:.25,metalness:.8}),Re=new _c;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.1:.19,r=Math.cos(t)*n,i=Math.sin(t)*n;e===0?Re.moveTo(r,i):Re.lineTo(r,i)}Re.closePath();let ze=new $c(Re,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,steps:1});ze.translate(0,0,-.0175);for(let e=0;e<95;e++){let t=R[e],r=R[e+1];for(let e=0;e<2;e++){let i=(e+1)/3,a=t.x+i*(r.x-t.x),o=(t.py+r.py)/2-n-_+Math.sin(i*Math.PI)*1.5,s=new Q(ze,Le);s.position.set(a,o,0),Fe.add(s),Ie.push({m:s,got:!1})}}let Be=[];{let e=new cl({color:12048078,emissive:7906457,emissiveIntensity:.14,metalness:.72,roughness:.26}),t=[];for(let e=0;e<95;e++)t.push(e);for(let r of t){if(r+1>=96)continue;let t=R[r],i=R[r+1],a=t.encounter.ringCenter||{x:(t.x+i.x)/2,y:(t.py+i.py)/2-n-1.3402+4.55,radius:r<6?1.6:1.5},o=a.radius,s=new Q(new al(o,.035,8,48),e.clone());s.position.set(a.x,a.y,0),s.rotation.y=Math.PI/2,H.add(s),Be.push({m:s,enabled:!!t.encounter.ring,got:!1,attempted:!1,radius:o,geometryRadius:o,gi:r,baseX:s.position.x,baseY:s.position.y,mvY:!1})}}function W(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.strokeStyle=`#b8c9c4`,n.lineWidth=.7,n.beginPath();for(let e=0;e<=64;e+=16)n.moveTo(e,0),n.lineTo(e,64),n.moveTo(0,e),n.lineTo(64,e);n.stroke();let r=new Is(t);return r.wrapS=r.wrapT=v,r.repeat.set(e,5),r}let He=new Fo;H.add(He);let Ue=[];for(let e=0;e<4;e++){let t=se[e],n=t.x1-t.x0-3,r=new Q(new Vr(n,7),new Mn({map:W(n/1.4),transparent:!0,opacity:.08,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set((t.x0+t.x1)/2,h,0),He.add(r),Ue.push({m:r,used:!1,flashT:0})}function We(e,t=E()){let r=bt.snapshot().route,i=fm(e?t:void 0,r);for(let e=0;e<96;e++){Object.assign(R[e],i[e]);let t=U[e];Object.assign(t,i[e]),t.ropeImpulse=0,t.anchors.forEach(e=>{e.position.y=t.py})}let a=0;for(let e=0;e<95;e++){let t=R[e],r=R[e+1];for(let e=0;e<2;e++){let i=(e+1)/3;Ie[a].m.position.y=(t.py+r.py)/2-n-_+Math.sin(i*Math.PI)*1.5,a++}}for(let e of Be){let t=R[e.gi],r=R[e.gi+1],i=t.encounter.ringCenter||{x:(t.x+r.x)/2,y:(t.py+r.py)/2-n-1.3402+4.55,radius:e.gi<6?1.6:1.5};e.enabled=!!t.encounter.ring,e.radius=i.radius,e.baseY=i.y,e.m.position.set(i.x,e.baseY,0),e.m.scale.setScalar(e.radius/e.geometryRadius)}}let Ge=new Float32Array(108),Ke=new Float32Array(108),qe=new Xn;qe.setAttribute(`position`,new Bn(Ge,3)),qe.setAttribute(`color`,new Bn(Ke,3));let Je=new Ps(qe,new ks({size:.09,vertexColors:!0,transparent:!0,opacity:.35,blending:2,depthWrite:!1,sizeAttenuation:!0}));Je.visible=!1,H.add(Je);let Ye=new X;function Xe(e){for(let t=0;t<36;t++)Ge[t*3]=e.x,Ge[t*3+1]=e.y,Ge[t*3+2]=e.z;qe.attributes.position.needsUpdate=!0}function Ze(e,t,n){for(let e=0;e<35;e++)Ge[e*3]=Ge[(e+1)*3],Ge[e*3+1]=Ge[(e+1)*3+1],Ge[e*3+2]=Ge[(e+1)*3+2];Ge[105]=e.x,Ge[106]=e.y,Ge[107]=e.z;for(let e=0;e<36;e++){let n=e/36;Ye.setHex(t?11066833:15844258),Ye.multiplyScalar(.55+n*.45),Ke[e*3]=Ye.r*n,Ke[e*3+1]=Ye.g*n,Ke[e*3+2]=Ye.b*n}qe.attributes.position.needsUpdate=!0,qe.attributes.color.needsUpdate=!0}let Qe=new Float32Array(108).fill(-999),$e=new Float32Array(108),et=new Xn;et.setAttribute(`position`,new Bn(Qe,3)),et.setAttribute(`color`,new Bn($e,3));let tt=new Ps(et,new ks({size:.055,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1}));H.add(tt);let nt=[];for(let e=0;e<36;e++)nt.push({life:0,x:0,y:-999,z:0,vx:0,vy:0,vz:0});let rt=[15778716,12902100,16769727];function it(e,t,n,r=5){t=Math.min(t,5),r=Math.min(r,.8);let i=0;for(let a=0;a<36&&i<t;a++){let t=nt[a];if(t.life>0)continue;t.life=.25+Math.random()*.25,t.x=e.x,t.y=e.y,t.z=e.z;let o=Math.random()*Math.PI*2,s=Math.random()*Math.PI-Math.PI/2,c=r*(.4+Math.random()*.8);t.vx=Math.cos(o)*Math.cos(s)*c,t.vy=Math.sin(s)*c+.4,t.vz=Math.sin(o)*Math.cos(s)*c*.5,Ye.setHex(n?15778716:rt[Math.random()*rt.length|0]),$e[a*3]=Ye.r,$e[a*3+1]=Ye.g,$e[a*3+2]=Ye.b,i++}}function at(e){let t=!1;for(let n=0;n<36;n++){let r=nt[n];if(r.life<=0){Qe[n*3+1]=-999;continue}t=!0,r.life-=e,r.vy-=9*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,Qe[n*3]=r.x,Qe[n*3+1]=r.y,Qe[n*3+2]=r.z}t&&(et.attributes.position.needsUpdate=!0,et.attributes.color.needsUpdate=!0)}let ot=new Float32Array(420),st=new Xn;st.setAttribute(`position`,new Bn(ot,3));let ct=new Ds(st,new vs({color:13626111,transparent:!0,opacity:0,blending:2,depthWrite:!1}));ct.frustumCulled=!1,H.add(ct);let lt=[];for(let e=0;e<70;e++)lt.push({ox:Math.random()*28-14,y:Math.random()*14-6,z:Math.random()*12-6});function ut(e){if(!G){ct.visible=!1;return}let t=q.mode===`playing`&&Math.abs(q.wind)>.8,n=ct.material;if(n.opacity+=((t?.14:0)-n.opacity)*Math.min(1,e*5),ct.visible=n.opacity>.02,ct.visible){for(let t=0;t<70;t++){let n=lt[t];n.ox+=q.wind*9*e,n.ox>14?n.ox-=28:n.ox<-14&&(n.ox+=28);let r=t*6,i=G.position.x+n.ox,a=n.y+Math.sin(q.t*2+t)*.4;ot[r]=i,ot[r+1]=a,ot[r+2]=n.z,ot[r+3]=i-Math.sign(q.wind)*(.28+Math.abs(q.wind)*.16),ot[r+4]=a+.015,ot[r+5]=n.z}st.attributes.position.needsUpdate=!0}}let dt=Promise.all([V.ready,ye.ready]);document.documentElement.dataset.gameAssets=`loading`,document.documentElement.dataset.characterTextures=`idle`,document.documentElement.dataset.characterTextureCount=`0`,dt.then(([e,t])=>{document.documentElement.dataset.gameAssets=t&&e.every(Boolean)?`ready`:`fallback`}).catch(()=>{document.documentElement.dataset.gameAssets=`fallback`});let G=null,ft,pt,mt,ht=new Map,_t=Td({loadModule:()=>p(()=>import(`./player-CRgXVmsO.js`),[],import.meta.url),compileActor:vt,onState:e=>{let t=document.documentElement.dataset;t.actorState=e.phase,t.actorCharacter=e.selectedCharacter||``,t.characterTextures=e.phase===`ready`?`ready`:e.phase===`error`?`fallback`:e.pendingPlay?`loading`:`idle`,t.characterTextureCount=String(e.characterAssets?.loaded||0);for(let t of[`playBtn`,`dailyBtn`]){let n=document.getElementById(t);n?.setAttribute(`aria-busy`,String(e.pendingPlay)),n?.classList.toggle(`preparing`,e.pendingPlay),n?.style.setProperty(`--prepare-progress`,String(e.progress))}},activate:(e,t)=>{G&&(G.visible=!1),{poseHero:ft,getCOM:pt,getInertia:mt}=e.module,G=e.actor,ht.set(t.character,G),G.parent||H.add(G),G.rotation.y=Math.PI/2,G.visible=!1,En(t.daily)}});async function vt(e,t,n){let r=new Set;e.traverse(e=>{for(let t of Array.isArray(e.material)?e.material:[e.material])if(t)for(let e of Object.values(t))e?.isTexture&&r.add(e)});let i=performance.now();for(let e of r)V.renderer.initTexture(e),performance.now()-i>6&&(await n(),i=performance.now());await V.renderer.compileAsync(e,_e,H)}let yt=Gm(),bt=i(),q={mode:`menu`,char:`marc`,runToken:0,selectedShow:`marina`,selectedVariant:0,runStartedAt:0,primaryCharging:!1,holdAt:0,lastHoldDuration:0,launchEffort:0,queuedFigure:null,launchQueuedFigure:null,twistAngle:0,figurePose:null,openingPose:null,lastJumpTiming:null,lastJumpTimingAt:-1e6,fallCount:0,flightItems:[],pendingCollectible:0,lastBank:null,stylesBanked:[],lastLandedStyles:[],styleChain:0,rescueAvailable:!0,retryT:0,runFinished:!1,com:new K,comVelocity:new K,body:{length:Xu*.92,restLength:Xu*.92,lengthV:0,angle:-.8,omega:0},charge:0,attitude:-.8,angularMomentum:0,tuckFraction:0,tuckWanted:!1,figureArmed:!1,figureCharge:0,preparedRelease:!1,trickStartedAt:0,grabCueFlightId:-1,jumpQueued:!1,jumpQueuedAtSim:0,releaseCount:0,lastJumpWait:0,attachAtSim:0,flipRequested:!1,flipCompleted:!1,flipPlan:null,flipStartedAt:0,flipReserve:1,monkeyContactTime:0,monkeyContactActive:-1,launchPower:0,launchEncounter:null,launchApex:-1/0,ringPasses:0,ringAttempts:0,lastRing:null,diveQueued:!1,fallAt:0,fallPose:null,waterAt:0,waterPose:null,waterEntry:null,waterImpactSpeed:0,waterStage:``,lastWaterFall:null,releasePose:null,incomingPose:null,releaseTheta:0,releaseOmega:0,releaseAttitude:0,catchDisplacement:0,catchEnergyBefore:0,catchEnergyAfter:0,active:0,state:`swing`,score:0,combo:0,comboT:0,lives:3,t:0,spin:0,pumpAmp:1,holding:!1,armed:!1,grade:``,lastFlips:0,lastFlipBonus:0,trick:!1,flipRot:0,salute:0,world:0,wind:0,windOff:0,netBounce:!1,netSaves:0,lap:0,diffN:0,wScore:[0,0,0,0],runMedals:[0,0,0,0],starsGot:0,flipsTot:0,maxCombo:0,flyFrom:new K,flyTo:new K,flyT:0,flyDur:.72,arcH:2.4,flyNext:-1,flyMode:`catch`,vel:new K,flightVelocity:new K,flightGravity:r,simT:0,lastCatchGap:0,lastCatchAngleDelta:0,releaseAt:-1e6,catchAt:-1e6,releaseAnticipation:0,releaseImpulse:0,launchImpulse:{x:0,y:0},incomingVelocity:{x:0,y:0},incomingPitch:0,catchOffset:{x:0,y:0},catchTrickAngle:0,impact:0,trickAngle:0,trickVelocity:0,trickBrakeAt:0,lateTuck:!1,timeScale:1,slowmo:0,fovKick:0,shake:0,attract:!1,daily:!1,dailyRunSeed:null},xt=new Set,St=null;function Ct(){xt.clear(),St=null,q.holding=!1,q.armed=!1,q.figureArmed=!1,q.figureCharge=0,q.jumpQueued=!1,q.diveQueued=!1,q.primaryCharging=!1,rn.classList.remove(`queued`);for(let[e]of dn)e?.classList.remove(`on`)}let wt=-3.5,Tt=new K(-7,wt,0),Et=new Fo;H.add(Et);let Dt={};Et.visible=!1;let Ot={active:!1,done:!0,t:0};function kt(){Ot.active=!1,Ot.done=!0}function At(){Ot.active=!1,Ot.done=!0,Y.introLogo.classList.remove(`show`)}function jt(){document.querySelectorAll(`.pick[data-char]`).forEach(e=>{let t=e.dataset.char===q.char;e.classList.toggle(`sel`,t),e.setAttribute(`aria-pressed`,String(t))})}function Mt(){if(w.high<=0){Y.best.classList.add(`hidden`);return}let e=w.medals.map((e,t)=>b[t]+y[e]).join(`  `);Y.best.innerHTML=`BEST `+w.high.toLocaleString(`en`)+` ⭐ · COMBO x`+w.combo+`<span class="medals">`+e+`</span>`,Y.best.classList.remove(`hidden`)}function Nt(){Y.muteBtn.textContent=`Sound`,Y.muteBtn.setAttribute(`aria-pressed`,String(!w.mute)),Y.muteBtn.setAttribute(`aria-label`,w.mute?`Sound off`:`Sound on`)}function Pt(){Y.fxBtn.textContent=`Motion`,Y.fxBtn.classList.toggle(`on`,w.reduceFx),Y.fxBtn.setAttribute(`aria-pressed`,String(w.reduceFx)),Y.fxBtn.setAttribute(`aria-label`,w.reduceFx?`Flashes reduced — tap to restore`:`Reduce flashes`)}function Ft(e,n){let r=_g(),i=r?ie:`local`,a=`<div class="bTitle">🏆 HIGH SCORES</div>`;if(r&&(a+=`<div class="bTabs"><span class="bTab`+(i===`local`?` sel`:``)+`" data-tab="local">LOCAL</span><span class="bTab`+(i===`world`?` sel`:``)+`" data-tab="world">WORLD</span></div>`),i===`world`){if(L&&!I)a+=`<div class="bEmpty">…</div>`;else if(!I||!I.length)a+=`<div class="bEmpty">No world scores yet —<br>be the first to fly!</div>`;else for(let e=0;e<I.length;e++){let t=I[e],n=oe&&t.i===oe.i&&t.s===oe.s;a+=`<div class="bRow`+(n?` hl`:``)+`"><span class="bRk">`+(e+1)+`</span><span class="bIn">`+re(t.i)+`</span><span class="bMe">`+(t.l>0?`🔁`:b[t.w])+`</span><span class="bSc">`+t.s.toLocaleString(`en`)+`</span></div>`}}else if(!F.length)a+=`<div class="bEmpty">No scores yet —<br>be the first to fly!</div>`;else for(let e=0;e<F.length;e++){let t=F[e],r=t.m>0?y[t.m]:``;a+=`<div class="bRow`+(e===n?` hl`:``)+`"><span class="bRk">`+(e+1)+`</span><span class="bIn">`+re(t.i)+`</span><span class="bMe">`+r+`</span><span class="bSc">`+t.s.toLocaleString(`en`)+`</span></div>`}e.innerHTML=a,e.querySelectorAll(`.bTab`).forEach(e=>e.addEventListener(`click`,n=>{n.stopPropagation(),ie!==e.dataset.tab&&(ie=e.dataset.tab,ie===`world`&&Lt(),It(),t.click())}))}function It(){Ft(Y.menuBoard,ne),!Y.over.classList.contains(`hidden`)&&!Y.overBoard.classList.contains(`hidden`)&&Ft(Y.overBoard,ne)}function Lt(e){if(!_g()||ae&&!e)return;L=!0,It();let t=Cg(10).then(e=>{ae===t&&(L=!1,ae=null,e?I=e:I||(ie=`local`),It())});ae=t}function Rt(){if(Y.entry.classList.contains(`hidden`))return;let e=re(Y.entryInput.value);ne=te(e,q.score,Math.max(...q.runMedals),q.lap),_g()&&!q.daily&&(oe={i:e,s:Math.max(0,Math.min(mg,Math.round(q.score)))},Eg({name:e,score:q.score,world:q.world,lap:q.lap}).then(e=>{e&&Lt(!0)})),Y.entry.classList.add(`hidden`),t.click(),On()}function zt(){let e=k(),t=q.selectedShow.toUpperCase(),n=Yt(`dailyBtn`);Y.dailyBest.textContent=e?t+` · Today's best: `+e.s.toLocaleString(`en`):t+` · New rail every day`,n.firstChild?.nodeType===Node.TEXT_NODE&&(n.firstChild.textContent=`Daily `+t),n.setAttribute(`aria-label`,`Daily `+t+(e?` — best `+e.s.toLocaleString(`en`):``))}function Bt(){q.mode=`menu`,he(),document.body.classList.remove(`in-game`),document.getElementById(`receiverCue`)?.classList.remove(`on`),o(`menu`),ni=!1,Qr.cancel(),fn.update({visible:!1}),_t.cancel(),Ct(),Object.assign(yt,Gm({autoOpen:w.autoOpen})),xe.reset(),Se.reset(),G&&(G.visible=!1),Et.visible=!1,document.getElementById(`settingsDialog`)?.close(),Y.attractBar.classList.remove(`show`),Y.hud.style.display=`none`,rn.classList.remove(`on`),Je.visible=!1,Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.add(`hidden`),Y.introBtn.classList.add(`hidden`),Y.timingCue.style.display=`none`,Ot.active=!1,Ot.done=!0,Y.over.classList.add(`hidden`),Y.entry.classList.add(`hidden`),Ot.active||Y.menu.classList.remove(`hidden`),$n=q.t,jt(),Mt(),It(),_g()&&Lt(),zt(),Sn.menu({definitions:bt.definitions(),selected:{id:q.selectedShow,variant:q.selectedVariant},progress:bt.progress(),autoOpen:w.autoOpen}),ce.returnToMenu()}function Vt(){if(G&&(G.visible=!1),!ht.has(q.char))throw Error(`Player is not prepared`);G=ht.get(q.char),G.rotation.y=Math.PI/2,G.visible=q.mode!==`menu`}function J(){return fg(q.char)}function Ht(){G.position.set(q.com.x,q.com.y-sg,0)}function Ut(e){let t=id(e,q.body,q.simT,n);q.com.set(t.x,t.y,0),q.comVelocity.set(t.vx,t.vy,0),Ht()}function Wt(e,t=e.theta){let n=J();q.body={length:Xu*n,restLength:Xu*n,lengthV:0,angle:t,omega:e.omega},q.twistAngle=0,q.attitude=t,q.angularMomentum=hd(0,n)*q.body.omega,q.tuckFraction=0,q.tuckWanted=!1,q.figureArmed=!1,q.figureCharge=0,q.preparedRelease=!1,q.trick=!1,q.flyT=0,q.releaseAttitude=t,q.catchSimAt=-1e6,q.attachAtSim=q.simT,q.flipRequested=q.flipCompleted=!1,q.flipPlan=null,q.flipReserve=1,q.releasePose=q.incomingPose=null,Ut(e)}function Gt(e){return e?JSON.parse(JSON.stringify(e)):null}function Kt(e){if(!e)return null;let t=je(e),n=G.userData.gripSpan||.34*J();return[{x:t.x,y:t.y,z:n},{x:t.x,y:t.y,z:-n}]}function qt(e){let t=je(e);return G.updateMatrixWorld(!0),Math.max(...G.userData.hands.map(e=>{let n=e.getWorldPosition(new K);return Math.hypot(n.x-t.x,n.y-t.y,Math.max(0,Math.abs(n.z-t.z)-.73))}))}function Jt(e){if(navigator.vibrate)try{navigator.vibrate(e)}catch{}}let Yt=e=>document.getElementById(e),Y={menu:Yt(`menu`),pause:Yt(`pause`),pauseTitle:Yt(`pauseTitle`),pauseBtn:Yt(`pauseBtn`),introBtn:Yt(`introBtn`),timingCue:Yt(`timingCue`),over:Yt(`over`),hud:Yt(`hud`),score:Yt(`score`),lives:Yt(`lives`),combo:Yt(`combo`),grade:Yt(`grade`),comboHold:Yt(`comboHold`),comboFill:Yt(`comboFill`),big:Yt(`bigmsg`),bigsub:Yt(`bigsub`),flash:Yt(`flash`),banner:Yt(`banner`),bannerTxt:Yt(`bannerTxt`),worldTag:Yt(`worldTag`),wind:Yt(`windTag`),best:Yt(`best`),newBest:Yt(`newBest`),overStats:Yt(`overStats`),overMedals:Yt(`overMedals`),muteBtn:Yt(`muteBtn`),fxBtn:Yt(`fxBtn`),gpBadge:Yt(`gpBadge`),menuBoard:Yt(`menuBoard`),overBoard:Yt(`overBoard`),entry:Yt(`entry`),entryRank:Yt(`entryRank`),entryScore:Yt(`entryScore`),entryInput:Yt(`entryInput`),photoWrap:Yt(`photoWrap`),photoImg:Yt(`photoImg`),shareBtn:Yt(`shareBtn`),introLogo:Yt(`introLogo`),attractBar:Yt(`attractBar`),dailyBest:Yt(`dailyBest`)},Xt=-1;function Zt(){let e=document.getElementById(`journeyFill`),t=document.getElementById(`journeyLabel`);e&&(e.style.width=q.active%24/23*100+`%`),t&&(t.textContent=[`ACT I · THE GRAND CIRCUS`,`ACT II · THE ENCHANTED GARDEN`,`ACT III · THE SUNLIT COAST`,`ACT IV · THE STARS`][q.world]),q.score!==Xt&&(Y.score.firstChild.textContent=String(q.score),Y.score.setAttribute(`aria-label`,`Score `+q.score),Y.score.classList.remove(`pop`),Y.score.offsetWidth,Y.score.classList.add(`pop`),Xt=q.score),Y.lives.textContent=`●`.repeat(Math.max(0,q.lives))||`—`,Y.lives.setAttribute(`aria-label`,q.lives+` lives`)}let Qt=0,$t=0;function en(e){let t=String(e).match(/\+\d+/);Y.combo.textContent=t?t[0]:``,Y.combo.style.opacity=t?`1`:`0`,Qt=.6}let tn=0;function nn(e){tn=Math.max(tn,Math.min(.035,N()?e*.04:e*.08))}let rn=Yt(`tapBtn`),an=Yt(`flipBtn`),on=Yt(`layoutBtn`),sn=Yt(`twistBtn`),cn=Yt(`pikeBtn`),ln=Yt(`starBtn`),un=Yt(`corkscrewBtn`),dn=[[an,`tuck`,`Flip`],[on,`layout`,`Layout`],[sn,`twist`,`Twist`],[cn,`pike`,`Pike`],[ln,`star`,`Star`],[un,`corkscrew`,`Cork`]],fn=Jd({container:Yt(`jumpTiming`)});Yt(`diveBtn`)?.addEventListener(`click`,pr),Yt(`introBtn`).addEventListener(`click`,()=>{e(),t.click(),kt()}),Yt(`againBtn`).addEventListener(`click`,()=>{t.click(),Bt()}),Yt(`replayBtn`).addEventListener(`click`,()=>{e(),t.click(),Tn(q.daily)});function pn(e=`manual`){q.mode!==`playing`||q.attract||(q.mode=`paused`,Ct(),zn=!1,m({mode:`paused`}),Y.pauseTitle.textContent=`PAUSED`,Y.pause.classList.remove(`hidden`),Y.pauseBtn.classList.add(`hidden`),Y.pauseBtn.setAttribute(`aria-label`,`Pause game`),rn.classList.remove(`on`),Y.timingCue.style.display=`none`,fn.update({visible:!1}),e!==`hidden`&&Yt(`resumeBtn`).focus({preventScroll:!0}))}function mn(){q.mode===`paused`&&(q.mode=`playing`,Ct(),m({mode:`playing`}),Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.remove(`hidden`),rn.classList.toggle(`on`,[`swing`,`fly`].includes(q.state)),$n=q.t,le.focus({preventScroll:!0}),ge())}Y.pauseBtn.addEventListener(`click`,()=>pn()),Yt(`resumeBtn`).addEventListener(`click`,()=>{t.click(),mn()}),Yt(`pauseMenuBtn`).addEventListener(`click`,()=>{t.click(),Bt()}),addEventListener(`keydown`,e=>{e.code!==`Escape`||e.repeat||q.mode!==`playing`&&q.mode!==`paused`||(e.preventDefault(),q.mode===`playing`?pn():mn())}),addEventListener(`blur`,()=>pn(`hidden`)),document.addEventListener(`visibilitychange`,()=>{document.hidden&&pn(`hidden`)}),Nt(),Pt();function hn(){let e=Yt(`autoOpenBtn`);e?.setAttribute(`aria-pressed`,String(w.autoOpen)),e?.setAttribute(`aria-label`,`Auto-open`)}function gn(e){w.autoOpen=!!e;try{localStorage.setItem(`ts3d_autoopen`,w.autoOpen?`1`:`0`)}catch{}hn(),Cn(),q.mode===`menu`&&Sn.menu({definitions:bt.definitions(),selected:{id:q.selectedShow,variant:q.selectedVariant},progress:bt.progress(),autoOpen:w.autoOpen})}hn();function _n(e){(e===`marc`||e===`claire`)&&q.mode!==`playing`&&q.mode!==`paused`&&(q.char!==e&&_t.cancel(),document.querySelectorAll(`.pick`).forEach(t=>{t.classList.toggle(`sel`,t.dataset.char===e),t.setAttribute(`aria-pressed`,String(t.dataset.char===e))}),q.char=e,ce.syncSelection({character:e}),jt())}Yt(`entryOk`).addEventListener(`click`,()=>Rt()),addEventListener(`keydown`,e=>{Y.entry.classList.contains(`hidden`)||e.code===`Enter`&&(Rt(),e.preventDefault())});function vn(e,t=0){return bt.definitions().some(t=>t.id===e)?((q.selectedShow!==e||q.selectedVariant!==t)&&_t.cancel(),q.selectedShow=e,q.selectedVariant=Math.max(0,Math.floor(Number(t)||0))%3,ce.syncSelection({showId:q.selectedShow,variant:q.selectedVariant}),hn(),Sn.menu({definitions:bt.definitions(),selected:{id:q.selectedShow,variant:q.selectedVariant},progress:bt.progress(),autoOpen:w.autoOpen}),zt(),!0):!1}function yn(){let e=bt.result()?.next;e&&(vn(e.id,e.variant),Tn(!1))}function bn(){let e=ah(yt),t=e.styles,n=t.some(e=>!q.lastLandedStyles.includes(e)),r=t.length?n?Math.min(5,q.styleChain+1):0:q.styleChain,i=t.length?n?1+.2*r:.6:1,a=Math.round(e.pendingPoints*i);return{score:a+q.pendingCollectible,trickScore:a,collectibleScore:q.pendingCollectible,landingBonus:100,figures:e.completed,styles:t,items:q.flightItems.map(e=>({id:e.id,kind:e.kind,points:e.points})),chain:r,multiplier:i}}function xn(){let e=(q.mode===`playing`||q.mode===`paused`)&&q.state===`fly`,t=bn(),n=ah(yt);return e||(n.type=null,n.phase=`open`,n.opening=1,n.fold=0,n.pitch=q.attitude,n.twist=q.twistAngle),{pendingScore:t.score,pendingPoints:t.score,charge:q.primaryCharging?Hm(q.simT-q.holdAt):q.launchEffort,holdAge:q.primaryCharging?q.simT-q.holdAt:0,charging:q.primaryCharging,launchEffort:q.launchEffort,lastHoldDuration:q.lastHoldDuration,lastLaunchWait:q.lastJumpWait,durationFallback:!!q.launchDurationFallback,requestedAir:q.launchRequestedAir,flightId:q.releaseCount,lastReleaseTiming:q.lastJumpTiming,figure:n,pending:t,banked:q.score,styles:[...q.stylesBanked],chain:q.styleChain,queuedFigure:q.queuedFigure,canOpenSafely:n.canOpenSafely,remaining:Math.max(0,q.flyDur-q.flyT),lastBank:q.lastBank,autoOpen:e?yt.autoOpen:w.autoOpen,autoOpenPreference:w.autoOpen,autoOpenAt:Math.max(0,q.flyDur-Fm),autoOpenTriggered:n.autoOpenTriggered,figureAvailable:q.mode===`playing`&&(q.state===`swing`||e&&n.figureAvailable),braking:e&&n.braking,autoBrakeAt:n.flowBrakingAt}}let Sn=ce.view;function Cn(){Sn.hud({show:bt.snapshot(),routine:xn()})}function wn(e=!1){if(q.mode!==`over`){if(fn.update({visible:!1}),e||bt.event({type:`end`,score:q.score,elapsed:q.t-q.runStartedAt}),q.daily){let e=bt.snapshot();A(q.score,q.dailyRunSeed,e.id,e.variant),zt()}q.mode=`over`,q.runFinished=e,Ct(),Y.hud.style.display=`none`,Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.add(`hidden`),Y.entry.classList.add(`hidden`),rn.classList.remove(`on`),m({mode:`over`});for(let[e]of dn)e?.classList.remove(`on`);Je.visible=!1,wr.visible=!1,Tr.visible=!1,document.getElementById(`receiverCue`)?.classList.remove(`on`),Y.over.classList.remove(`hidden`),Y.big.textContent=e?`SHOW COMPLETE`:`ONE MORE TRY`,Y.bigsub.textContent=q.score.toLocaleString(`en`),Y.newBest.classList.add(`hidden`),Y.overBoard.classList.add(`hidden`),Y.overStats.innerHTML=``,Y.overMedals.textContent=``,ii(),Sn.result(bt.result(),bt.progress()),ye.setProgramme?.(bt.snapshot()),e?(d(`show`,1,`show:${q.runToken}`),t.applause(),t.fanfare()):t.fumble()}}function Tn(t){return e(),_t.request({character:q.char,show:q.selectedShow,variant:q.selectedVariant,daily:!!t})}function En(t){e(),q.daily=!!t,q.dailyRunSeed=q.daily?E():null;let n=bt.start({id:q.selectedShow,variant:q.selectedVariant});ye.setProgramme?.(n),We(q.daily,q.dailyRunSeed),q.mode=`playing`,q.state=`swing`,q.active=n.startIndex,q.simT=0,de=0,m({mode:`playing`}),q.runToken++,q.runStartedAt=q.t,q.runFinished=!1,q.primaryCharging=!1,q.lastHoldDuration=q.launchEffort=0,q.queuedFigure=q.launchQueuedFigure=null,q.twistAngle=0,q.figurePose=q.openingPose=null,q.flightItems=[],q.pendingCollectible=0,q.stylesBanked=[],q.lastLandedStyles=[],q.styleChain=0,q.lastBank=null,q.rescueAvailable=!0,q.retryT=0,q.lastJumpTiming=null,q.lastJumpTimingAt=-1e6,q.fallCount=0,q.score=0,Xt=-1,q.combo=0,q.comboT=0,q.lives=3,q.spin=0,q.pumpAmp=1,Ct(),Zn(),q.releaseAt=q.catchAt=q.catchSimAt=-1e6,q.trickAngle=q.trickVelocity=0,q.charge=.85,Object.assign(yt,Gm({autoOpen:w.autoOpen})),q.grabCueFlightId=-1,q.jumpQueued=!1,q.releaseCount=0,q.lastJumpWait=0,q.launchDurationFallback=!1,q.launchRequestedAir=0,q.attachAtSim=0,q.monkeyContactTime=0,q.monkeyContactActive=-1,q.flipRequested=q.flipCompleted=!1,q.flipPlan=null,q.flipReserve=1,xe.reset(),Se.reset(),q.waterEntry=null,q.launchPower=0,q.launchEncounter=null,q.lastWaterFall=null,q.ringPasses=q.ringAttempts=0,q.lastRing=null,q.releasePose=q.incomingPose=null,q.preparedRelease=!1,q.flyT=0,q.flyDur=1,q.launchSpinImpulse=0,q.releaseReaction=0,q.catchDisplacement=q.visualCatchCOMJump=q.catchHandGapAfter=0,q.catchEnergyBefore=q.catchEnergyAfter=0,q.lastCatchGap=1/0,q.catchCOMBefore=q.catchCOMAfter=q.catchVisualCOMBefore=q.catchVisualCOMAfter=null,q.catchOffset={x:0,y:0},q.incomingPitch=0,q.lateTuck=!1,Dr=0,Or=null,q.grade=``,q.lastFlips=0,q.lastFlipBonus=0,q.trick=!1,q.flipRot=0,q.salute=0,q.timeScale=1,q.slowmo=0,q.fovKick=0,q.shake=0,q.world=U[q.active].w,q.wind=0,q.windOff=0,q.netBounce=!1,q.netSaves=0,q.lap=0,q.diffN=0,q.wScore=[0,0,0,0],q.runMedals=[0,0,0,0],q.starsGot=0,q.flipsTot=0,q.maxCombo=0,ne=-1,Tg(),ni=!1,Qr.cancel(),$r.reset(),ti&&(URL.revokeObjectURL(ti),ti=null,ei=null),Y.entry.classList.add(`hidden`),Y.photoWrap.classList.remove(`show`),Y.shareBtn.classList.add(`hidden`),Y.photoImg.removeAttribute(`src`),Y.worldTag.textContent=u[0].toUpperCase(),Y.wind.style.opacity=`0`;for(let e of Ue)e.used=!1,e.flashT=0;U[q.active].theta=-.65,U[q.active].omega=1;for(let e of Ie)e.got=!1,e.m.visible=!0;for(let e of Be)e.got=!1,e.attempted=!1,e.m.visible=!0;Vt(),Pe(U[q.active]),Wt(U[q.active],-.6),qr(),G.visible=!0,Et.visible=!1,document.getElementById(`settingsDialog`)?.close(),Y.menu.classList.add(`hidden`),Y.over.classList.add(`hidden`),Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.remove(`hidden`),Y.introBtn.classList.add(`hidden`),Y.hud.style.display=`flex`,rn.classList.add(`on`),document.body.classList.add(`in-game`),$n=q.t,le.focus({preventScroll:!0}),Zt(),kr(),Cn(),ge()}function Dn(){return wn(!1)}function On(){Y.big.textContent=q.lap>0?`🎉 What a run!`:`Nice flying!`,Y.bigsub.textContent=(q.daily?`📅 DAILY · `:``)+`Score `+q.score.toLocaleString(`en`)+` · Best `+(q.daily?(k(q.dailyRunSeed)||{s:q.score}).s:w.high).toLocaleString(`en`),Y.newBest.classList.toggle(`hidden`,!0),Y.overStats.innerHTML=`<div><b>`+q.starsGot+`</b>⭐ stars</div><div><b>`+q.flipsTot+`</b>🌀 flips</div><div><b>x`+q.maxCombo+`</b>🔥 best combo</div><div><b>`+(q.lap>0?q.lap+(q.lap>1?` laps`:` lap`):u[q.world])+`</b>🌍 `+(q.lap>0?`endless!`:`reached`)+`</div>`,Y.overMedals.textContent=q.runMedals.map((e,t)=>b[t]+y[e]).join(`  `),ne>=0?(Ft(Y.overBoard,ne),Y.overBoard.classList.remove(`hidden`)):Y.overBoard.classList.add(`hidden`),ti?(Y.photoImg.src=ti,Y.photoWrap.classList.add(`show`),Y.shareBtn.classList.remove(`hidden`)):(Y.photoWrap.classList.remove(`show`),Y.shareBtn.classList.add(`hidden`)),Y.over.classList.remove(`hidden`),t.fanfare()}function kn(){if(q.mode!==`playing`||q.state!==`swing`)return!1;e(),$n=q.t,q.diveQueued=!1,q.jumpQueued=!0,q.jumpQueuedAtSim=q.simT;let t=ur(lr());return t||(q.jumpQueued=!1),t}function An(){if(q.mode!==`playing`||q.state!==`fly`)return!1;$n=q.t,q.launchQueuedFigure=null,ft(G,q.t,`fly`,0,ar()),q.openingPose=Gt(G.userData.motionState),q.openingPose&&(q.openingPose.figureType=yt.type);let e=$m(yt,q.openingPose);return e&&(t.grabArm(),Jt(8)),e}function jn(n){if(!Pm[n]||q.mode!==`playing`||![`swing`,`fly`].includes(q.state)||q.state===`fly`&&!Xm(yt,n))return!1;if(e(),$n=q.t,q.state===`swing`)return q.queuedFigure=q.queuedFigure===n?null:n,kr(),!0;ft(G,q.t,`fly`,0,ar()),q.figurePose=Gt(G.userData.motionState);let r=Zm(yt,n,q.figurePose);return r&&(q.flipRequested=!0,q.trick=!0,t.flip({figureType:n}),Jt(8)),r}function Nn(){return q.mode===`playing`&&(q.state===`swing`||q.state===`fly`&&Xm(yt,`tuck`))}function Pn(){return jn(`tuck`)}function Fn(e=`script`){q.mode!==`playing`||xt.has(e)||(xt.add(e),q.holding=!0,$n=q.t,q.state===`swing`?!q.primaryCharging&&!q.jumpQueued&&(q.primaryCharging=!0,q.holdAt=q.simT,q.diveQueued=!1):q.state===`fly`?An():(q.state===`fumble`||q.state===`water`)&&_r())}function In(e=`script`){let t=xt.delete(e);q.holding=xt.size>0,t&&!q.holding&&q.primaryCharging&&q.state===`swing`&&(q.lastHoldDuration=Math.max(0,q.simT-q.holdAt),q.launchEffort=Hm(q.lastHoldDuration),q.primaryCharging=!1,kn())}function Ln(){Fn(`assistive`),In(`assistive`)}let Rn=()=>{let e=document.activeElement;return e&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)},zn=!1,Vn=e=>q.mode===`playing`&&!Rn()&&!(e.target instanceof Element&&e.target.closest(`button,a,input,textarea,select,[role="button"]`));addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;(e.code===`Space`||e.code===`Enter`)&&!e.repeat&&Vn(e)&&(e.preventDefault(),zn=!0,Fn(e.code===`Space`?`space`:`enter`));let t={Digit1:`tuck`,KeyF:`tuck`,ArrowUp:`tuck`,Digit2:`layout`,KeyL:`layout`,Digit3:`twist`,KeyT:`twist`,Digit4:`pike`,KeyP:`pike`,Digit5:`star`,KeyS:`star`,Digit6:`corkscrew`,KeyC:`corkscrew`}[e.code];t&&!Rn()&&q.mode===`playing`&&(e.preventDefault(),e.repeat||jn(t))}),addEventListener(`keyup`,e=>{(e.code===`Space`||e.code===`Enter`)&&(zn&&e.preventDefault(),zn=!1,In(e.code===`Space`?`space`:`enter`))});function Hn(e){if(!(e.pointerType===`mouse`&&e.button!==0||St!==null)){e.preventDefault(),St=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}Fn(`pointer`)}}function Z(e){e.pointerId===St&&(St=null,In(`pointer`))}le.addEventListener(`pointerdown`,Hn),rn.addEventListener(`pointerdown`,e=>{e.stopPropagation(),Hn(e)}),addEventListener(`pointerup`,Z),addEventListener(`pointercancel`,Z),rn.addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),e.repeat||Fn(`tap-keyboard`))}),rn.addEventListener(`keyup`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),In(`tap-keyboard`))}),rn.addEventListener(`click`,e=>{e.detail===0&&Ln()});for(let[e,t]of dn)e?.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),jn(t)}),e?.addEventListener(`click`,e=>{e.detail===0&&jn(t)}),e?.addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),e.repeat||jn(t))}),e?.addEventListener(`keyup`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation())});let Un=!1,Wn=!1,Gn={};function Kn(){Y.gpBadge.style.display=`none`,Y.gpBadge.setAttribute(`aria-label`,Un?`Controller connected`:`Controller disconnected`)}function qn(e){if(q.mode===`playing`&&e===`up`){Pn();return}if(Ot.active||q.attract){rr();return}Y.entry.classList.contains(`hidden`)&&q.mode===`menu`&&(e===`left`?_n(`marc`):e===`right`&&_n(`claire`))}function Jn(n){if(n&&(Ot.active||q.attract)){rr();return}if(n){if($n=q.t,q.mode===`playing`)Fn(`gamepad`);else if(q.mode===`paused`)mn();else if(Y.entry.classList.contains(`hidden`))q.mode===`menu`?(e(),t.click(),Tn(!1)):q.mode===`over`&&(e(),t.click(),Tn(q.daily));else if(Y.entryInput.value.trim())Rt();else{try{Y.entryInput.focus({preventScroll:!0})}catch{Y.entryInput.focus()}Y.entryInput.classList.remove(`needsName`),Y.entryInput.offsetWidth,Y.entryInput.classList.add(`needsName`),t.click()}}else q.mode===`playing`&&In(`gamepad`)}let Yn=!0;function Zn(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n){t=n;break}Wn=!!t?.buttons[0]?.pressed;for(let e=0;e<16;e++)Gn[e]=!!t?.buttons[e]?.pressed;Yn=!t||Math.abs(t.axes[0]||0)<.3&&Math.abs(t.axes[1]||0)<.3}function Qn(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n){t=n;break}if(!!t!==Un&&(Un=!!t,Kn()),!t){xt.delete(`gamepad`)&&(q.holding=xt.size>0,q.holding||(q.armed=!1,pn(`controller`))),Wn=!1;return}let n=!!(t.buttons[0]&&t.buttons[0].pressed);n!==Wn&&(Jn(n),Wn=n);let r=e=>{let n=!!(t.buttons[e]&&t.buttons[e].pressed),r=Gn[e];return Gn[e]=n,n&&!r};r(9)&&(q.mode===`playing`?pn():q.mode===`paused`&&mn()),q.mode===`playing`&&(r(2)&&jn(`tuck`),r(3)&&jn(`layout`),r(1)&&jn(`twist`),r(4)&&jn(`pike`),r(5)&&jn(`star`),r(6)&&jn(`corkscrew`)),r(12)&&qn(`up`),r(13)&&qn(`down`),r(14)&&qn(`left`),r(15)&&qn(`right`);let i=t.axes[0]||0,a=t.axes[1]||0;Math.abs(i)<.3&&Math.abs(a)<.3?Yn=!0:Yn&&(Math.abs(i)>.65||Math.abs(a)>.65)&&(Yn=!1,qn(Math.abs(i)>Math.abs(a)?i>0?`right`:`left`:a>0?`down`:`up`))}addEventListener(`gamepadconnected`,()=>{Un=!0,Kn()}),addEventListener(`gamepaddisconnected`,()=>Qn());let $n=0;function er(){q.mode!==`menu`||Ot.active||q.attract||(q.attract=!0,q.char=Math.random()<.5?`marc`:`claire`,Tn(!1),Y.attractBar.classList.add(`show`))}function tr(){q.attract&&(q.attract=!1,Y.attractBar.classList.remove(`show`),Bt())}function nr(){q.state===`swing`&&!q.jumpQueued&&cr().suitable&&kn()}function rr(){$n=q.t,Ot.active?At():q.attract&&tr()}addEventListener(`keydown`,rr,!0),addEventListener(`pointerdown`,rr,!0);function ir(e,t=q.holding){return q.state===`swing`?Ve.clamp((q.body.restLength-q.body.length)/.28,0,1):0}function ar(){let e=U[q.active],t=Math.max(0,q.t-q.catchAt),r=q.mode===`paused`?`paused`:q.mode===`playing`?`swing`:`idle`,i={x:q.comVelocity.x,y:q.comVelocity.y},a=ir(e),o=+(q.state===`swing`),s=q.state===`fly`?U[q.flyNext]:e;if(q.mode===`playing`&&q.state===`fly`){let e=q.flyDur-q.flyT;if(r=q.flyT<.14?`launch`:e<.3?`reach`:Math.abs(i.y)<1.2||i.y<0?`apex`:`rise`,s){let e=ld(nd(s,q.simT,n),q.com,i,q.active,J()),t=Ve.smoothstep(q.flyT/Math.max(.1,q.flyDur),.48,.88),r=1-Ve.smoothstep(e.radius,Zu*J(),1.75*J()),a=1-Ve.smoothstep(Math.abs(Math.atan2(Math.sin(q.attitude-e.angle),Math.cos(q.attitude-e.angle))),.28,.7);o=t*r*a}}else q.mode===`playing`&&(q.state===`fumble`||q.state===`retry`)?r=`fall`:q.mode===`playing`&&q.state===`water`?r=`water`:q.mode===`playing`&&t<.45?r=`catch`:q.mode===`playing`&&a>.12&&(r=`anticipation`);let c=q.state===`fly`?ah(yt):null,l=U[q.active]?.encounter,u=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},d=l?.type===`monkey`&&q.state===`swing`?.65*u((q.simT-q.attachAtSim)/.72)+.35*(q.primaryCharging?u((q.simT-q.holdAt)/.28):0):0,f=s?je(s):null;return{phase:r,figure:c,figurePose:q.figurePose,openingPose:q.openingPose,twistAngle:q.twistAngle,grabReady:!1,grabArmed:!1,grabAge:0,catchRequested:q.state===`swing`||q.state===`fly`&&oh(yt),grabQuality:q.grade,encounter:l,monkeyCharge:d,lookTarget:l?.type===`monkey`?xe.group.position.clone().add(new K(0,.4,0)):null,launchPower:q.launchPower,fallAge:Math.max(0,q.simT-q.fallAt),fallPose:q.fallPose,waterAge:q.state===`water`?Math.max(0,q.simT-q.waterAt):0,waterPose:q.waterPose,waterPhase:Se.state?.phase||`impact`,waterImpactSpeed:q.waterImpactSpeed,sharkTarget:Se.state?.sharkTarget,waterDepth:Math.max(0,g-q.com.y),flightT:q.flyT,duration:q.flyDur,velocity:i,speed:Math.hypot(i.x,i.y),com:{x:q.com.x,y:q.com.y,z:0},bodySwingAngle:q.body.angle,bodySwingOmega:q.body.omega,bodyLength:q.body.length,bodyRestLength:q.body.restLength,bodyLengthRate:q.body.lengthV,attitudeAngle:q.attitude,attitudeOmega:q.state===`fly`?yt.rates.pitch:q.angularMomentum/hd(0,J()),plannedCatchAngle:q.plannedCatchAngle||0,physicalInertia:q.state===`fly`?yd(c,J()):hd(0,J()),angularMomentum:q.angularMomentum,charging:q.primaryCharging,chargeProgress:q.primaryCharging?Hm(q.simT-q.holdAt):0,launchEffort:q.launchEffort,holding:q.holding,autoBalance:q.mode===`playing`&&q.state===`swing`,jumpQueued:q.jumpQueued,flipRequested:q.flipRequested,pump:q.charge,anticipation:a,releaseAnticipation:q.releaseAnticipation,releaseAge:Math.max(0,q.t-q.releaseAt),catchAge:t,releaseGrade:q.grade,releasePose:q.releasePose,incomingPose:q.incomingPose,releaseTheta:q.releaseTheta,releaseOmega:q.releaseOmega,releaseImpulse:q.releaseImpulse,launchImpulse:q.launchImpulse,incomingVelocity:q.incomingVelocity,incomingPitch:q.incomingPitch,catchOffset:{x:0,y:0},catchTrickAngle:0,impact:q.impact,gripBar:f?{x:f.x,y:f.y,z:0}:null,gripTargets:Kt(s),reachAlpha:o,trick:q.trick,trickAngle:0,trickAge:Math.max(0,q.flyT-q.trickStartedAt),tuckFraction:q.tuckFraction,lateTuck:q.lateTuck,setEffort:q.setEffort||0,figureArmed:q.figureArmed,preparedRelease:q.preparedRelease,theta:e.theta,omega:e.omega}}function or(e){if(!G||q.mode===`menu`){xe.update(e,{mode:`menu`,phase:`idle`,encounter:null});return}let t=U[q.active],n=U[q.active+1]?.encounter?.type===`monkey`?U[q.active+1]:null,r=t.encounter?.type===`monkey`?t:n,i=ar(),a=G.userData.skeleton.shoulders[0].getWorldPosition(new K);xe.update(e,{mode:q.mode,phase:i.phase,active:q.active,encounter:q.mode===`playing`&&[`swing`,`fly`].includes(q.state)?r?.encounter:null,heroPosition:G.position,heroContact:a,barPosition:je(r||t),barAxis:{x:0,y:0,z:1},barRadius:.03,targetPosition:r?je(U[Math.min(95,r.encounter.index+1)]):null,charge:t===r?i.monkeyCharge:0,launchAge:q.state===`fly`&&t===r?q.flyT:0})}function sr(){let e=xe.debug();return{bar:U[q.active],body:q.body,attachedAge:q.simT-q.attachAtSim,monkeyReady:!!e.visible&&e.contactGap<=.035&&q.monkeyContactTime>=.16,com:q.com,velocity:q.comVelocity,bodyAngle:q.body.angle,attitudeAngle:q.attitude,attitudeOmega:q.angularMomentum/hd(0,J()),target:U[q.active+1],time:q.simT,charge:q.charge,skill:q.active,scale:J(),wind:q.wind*.12,gravity:r,encounter:U[q.active]?.encounter,effort:q.launchEffort}}function cr(e=0){return!G||q.state!==`swing`||!U[q.active+1]?null:Rd({...sr(),effort:q.primaryCharging?Hm(q.simT-q.holdAt):q.launchEffort,predictSeconds:e})}function lr(){return q.state!==`swing`||!U[q.active+1]?null:Vd(sr())}function ur(e=lr()){if(!e)return!1;let i=U[q.active];ft(G,q.t,`swing`,0,ar()),or(0),q.lastJumpTiming=e.timing,q.lastJumpTimingAt=q.simT,q.lastJumpWait=q.simT-q.jumpQueuedAtSim,q.jumpQueued=!1,q.releaseCount++,q.launchMonkeyContact=i.encounter?.type===`monkey`?{duration:q.monkeyContactTime,...xe.debug()}:null,q.launchPower=e.launchPower||0,q.launchEncounter={...U[q.active].encounter},q.launchApex=q.com.y,q.launchTargetCOM={x:e.target.x+e.reach.radius*Math.sin(e.reach.angle),y:e.target.y-e.reach.radius*Math.cos(e.reach.angle)},q.releasePose=Gt(G.userData.motionState),q.releaseTheta=i.theta,q.releaseOmega=i.omega,q.releaseAnticipation=ir(i,!0),q.releaseAt=q.t,q.catchAt=-1e6,q.releaseAttitude=q.attitude,q.preparedRelease=!1,q.figureArmed=!1,q.flipRequested=q.flipCompleted=!1,q.flipPlan=null,q.flipReserve=1,q.flyFrom.copy(q.com),q.flyT=0,q.flightGravity=r,q.flightWindAccel=q.wind*.12,q.trick=q.preparedRelease,q.trickStartedAt=0,q.tuckWanted=!1,q.tuckFraction=0,q.flipRot=0,q.lastFlips=q.lastFlipBonus=0,q.windOff=0;let a={x:q.comVelocity.x,y:q.comVelocity.y};q.grade=e.quality,q.flyMode=`catch`,q.flyNext=q.active+1,q.flyDur=e.duration,q.launchDurationFallback=e.durationFallback,q.launchRequestedAir=e.requestedAir,q.plannedCatchAngle=e?.reach.angle||0,q.flightVelocity.set(e?.vx??a.x,e?.vy??a.y,0),q.comVelocity.copy(q.flightVelocity),q.launchImpulse=e?.impulseVector||{x:0,y:0},q.releaseImpulse=e?.impulse||0;let o=hd(0,J()),s=q.angularMomentum;return q.angularMomentum=o*e.angularVelocity,Km(yt,{flightId:q.releaseCount,duration:q.flyDur,pitch:q.attitude,pitchRate:e.angularVelocity,twist:q.twistAngle,targetPitch:q.plannedCatchAngle,autoOpen:w.autoOpen}),q.flightItems=[],q.pendingCollectible=0,q.launchQueuedFigure=q.queuedFigure,q.queuedFigure=null,q.figurePose=q.openingPose=null,q.launchSpinImpulse=q.angularMomentum-s,q.releaseReaction=pd(i,q.body,q.launchImpulse,q.launchSpinImpulse,n),q.figureCharge=0,rn.classList.remove(`queued`),q.state=`fly`,i.ropeImpulse=.1,e.launchMode===`monkey`&&(xe.assist({position:G.position.clone(),velocity:q.comVelocity.clone(),duration:q.flyDur}),t.boost()),be.setReducedMotion(M()),be.release({position:G.position,velocity:q.comVelocity,quality:q.grade,launchMode:e.launchMode,effort:q.launchEffort,boost:q.launchPower,impulse:q.launchImpulse,gripPosition:je(i)}),wr.visible=!1,Tr.visible=!1,Je.visible=!0,Xe(G.position),Jt(be.haptic?.(`launch`)??10),t.whoosh({velocity:q.comVelocity,speed:q.comVelocity.length(),quality:q.grade,launchMode:e.launchMode,effort:q.launchEffort,boost:q.launchPower}),!0}function dr(e){q.world=e,q.lap>0&&q.diffN++,Y.bannerTxt.textContent=``,Y.banner.classList.remove(`show`),Y.worldTag.textContent=u[e].toUpperCase()+(q.lap>0?` · LAP `+(q.lap+1):``),nn(.3),Jt(18),f(e),t.fanfare(),t.applause(),Zt()}function fr(e){if(!oh(yt))return!1;let r=bn(),i=sh(yt);q.grade=i.events.length?`perfect`:`good`;let a=U[e],o=a.theta,s=q.com.clone(),c=pt(G).clone(),l=U[q.active].w;q.catchCOMBefore=s.toArray(),q.catchVisualCOMBefore=c.toArray(),q.incomingPose=Gt(G.userData.motionState),q.incomingVelocity={x:q.comVelocity.x,y:q.comVelocity.y},q.incomingPitch=q.attitude;let u=cd(a,q.com,q.comVelocity,q.simT,n,{inertia:yd(ah(yt),J()),momentum:q.angularMomentum});q.angularMomentum=u.angularMomentum,u.body.restLength=Xu*J(),q.body=u.body,q.catchDisplacement=u.displacement,q.catchEnergyBefore=u.beforeEnergy,q.catchEnergyAfter=u.afterEnergy,q.comVelocity.set(u.velocity.x,u.velocity.y,0),q.active=e,q.state=`swing`,q.catchAt=q.t,q.catchSimAt=q.simT,q.attachAtSim=q.simT,q.catchOffset={x:0,y:0},q.lastCatchAngleDelta=Math.abs(a.theta-o),q.impact=Ve.clamp(u.radialLoss/Math.max(1,u.beforeEnergy),0,1),q.com.copy(s),Ht(),ft(G,q.t,`swing`,0,ar()),q.catchCOMAfter=q.com.toArray(),q.catchVisualCOMAfter=pt(G).toArray(),q.visualCatchCOMJump=pt(G).distanceTo(c),q.catchHandGapAfter=qt(a),q.holding=xt.size>0,q.armed=q.holding,q.tuckWanted=!1,a.ropeImpulse=.06,Je.visible=!1;let f=Math.sqrt(Math.max(0,u.radialLoss)*2);be.catch({impact:f,quality:q.grade,position:G.position,gripPosition:je(a)}),q.lastFlips=i.events.length,q.flipsTot+=i.events.length,q.lastFlipBonus=r.trickScore,q.combo++,q.comboT=6,q.maxCombo=Math.max(q.maxCombo,q.combo),q.styleChain=r.chain,i.styles.length&&(q.lastLandedStyles=i.styles,q.stylesBanked=[...new Set([...q.stylesBanked,...i.styles])]);let p=q.flightItems.filter(e=>e.kind===`ring`).map(e=>e.id),m=q.flightItems.filter(e=>e.kind===`star`).length,h=100+r.score;q.score+=h,q.wScore[a.w]+=h,q.starsGot+=m,q.ringPasses+=p.length;for(let e of q.flightItems)e.kind===`ring`&&q.lastRing?.bar===e.object.gi&&(q.lastRing.awarded=150,q.lastRing.pending=0,q.lastRing.banked=!0,q.lastRing.scoreAfter=q.score);q.lastBank={flightId:q.releaseCount,points:h,trickScore:r.trickScore,collectibleScore:r.collectibleScore,figures:i.figures,rings:p,score:q.score},q.flightItems=[],q.pendingCollectible=0,bt.event({type:`catch`,flightId:q.releaseCount,bar:e,figures:i.figures,rings:p,score:q.score,elapsed:q.t-q.runStartedAt}),en(`+`+h);let g={impact:f,quality:q.grade,velocity:q.comVelocity,speed:q.comVelocity.length()},_=bt.snapshot().finished;if(q.grade===`perfect`?t.perfect(g):t.catch(g),ri({flightId:q.releaseCount,styles:i.styles.length,figures:i.figures.length,perfect:q.grade===`perfect`,final:_}),d(`catch`,i.events.length?.75:.42,`catch:${q.runToken}:${q.releaseCount}`),Jt(be.haptic?.(`catch`)??12),Zt(),Cn(),_){wn(!0);return}a.w!==l&&dr(a.w)}function pr(){return q.mode===`paused`&&mn(),q.mode!==`playing`||![`swing`,`fly`].includes(q.state)?!1:(Ct(),q.diveQueued=!0,$n=q.t,Cd(q.com,q.comVelocity,ye.menuPlatform||{x:-7,y:wt,width:9}).clear&&mr(),!0)}function mr(){q.state!==`fumble`&&q.state!==`water`&&(d(`fall`,.8,`fall:${q.runToken}:${++q.fallCount}`),hr(),ch(yt),q.styleChain=0,bt.event({type:`fall`,flightId:q.releaseCount,score:q.score,elapsed:q.t-q.runStartedAt}),q.fallTwistRate=q.state===`fly`?yt.rates.twist:0,q.waterImpactSpeed=0,q.waterEntry=null,q.diveQueued=!1,q.fallFov=_e.fov,q.fallPose=Gt(G.userData.motionState),q.fallAt=q.simT,q.jumpQueued=!1,q.state=`fumble`,q.netBounce=!1,q.vel.copy(q.comVelocity),q.flipPlan=null,q.flipRequested=q.flipCompleted=!1,q.trick=!1,Se.begin({position:G.position.clone(),velocity:q.vel.clone(),seaY:g,reducedMotion:M()}),q.waterStage=`fall`,$n=q.t)}function hr(){for(let e of q.flightItems)e.object.got=!1,e.object.m.visible=!0,e.kind===`ring`&&(e.object.attempted=!1);for(let e of Be)e.gi===q.active&&!e.got&&(e.attempted=!1);q.flightItems=[],q.pendingCollectible=0,q.lastRing&&!q.lastRing.banked&&(q.lastRing.pending=0)}function _r(){return q.mode!==`playing`||![`fumble`,`water`].includes(q.state)?!1:(q.state=`retry`,q.retryT=.18,G.visible=!1,document.getElementById(`retryFade`)?.classList.add(`on`),!0)}function vr(){let e=q.rescueAvailable;if(q.lastWaterFall={...Se.debug(),rescued:!!e,impactSpeed:q.waterImpactSpeed},Se.reset(),G.visible=!0,q.waterEntry=null,q.jumpQueued=!1,e){q.rescueAvailable=!1,q.netSaves++,q.comboT=6,q.state=`swing`,q.armed=!1;let e=U[q.active];e.theta=-.45,e.omega=0,Wt(e,-.45),t.net()}else yr(),q.mode===`over`&&(G.visible=!1);qr(),document.getElementById(`retryFade`)?.classList.remove(`on`),$n=q.t}function yr(){if(q.lives--,q.combo=0,q.comboT=0,q.netBounce=!1,q.windOff=0,q.shake=.15,nn(.5),Jt(30),t.fumble(),Je.visible=!1,Zt(),q.lives<=0){Dn();return}q.state=`swing`,q.armed=!1;let e=U[q.active];e.theta=-.45,e.omega=0,Wt(e,-.45)}function br(e,t,i){rd(e,t,q.t,r,n)}function xr(e){q.simT+=e;for(let e of U)e.mv&&(e.x=e.bx+Math.sin(q.simT*e.mvSpd+e.mvPh)*e.mv);if(q.world=U[q.active].w,q.world===2){let e=Math.sin(q.simT*.8);q.wind=Math.abs(e)>.55?Math.sign(e)*1.6*((Math.abs(e)-.55)/.45):0}else q.wind=0;Y.wind.textContent=``,Y.wind.style.opacity=Math.abs(q.wind)>.25?`1`:`0`;let i=q.simT,a=i-e;q.charge+=((q.state===`swing`?q.primaryCharging?1:.55:.8)-q.charge)*Math.min(1,e*2.5),q.pumpAmp=.85+.4*q.charge,q.figureArmed&&q.holding&&q.state===`swing`&&(q.figureCharge=Math.min(1,q.figureCharge+e*3.5));for(let t=0;t<96;t++)(t!==q.active||q.state!==`swing`)&&rd(U[t],e,a,r,n);q.state!==`fly`&&(q.tuckFraction*=Math.exp(-12*e));let o=q.state===`fly`?yd(ah(yt),J()):hd(0,J());if(q.state===`swing`){let t=Sd(U[q.active],q.body,e,a,{attitude:q.attitude,momentum:q.angularMomentum,drive:q.charge,holding:q.primaryCharging||q.jumpQueued,catchAge:q.simT-(q.catchSimAt??-1e6),scale:J(),tuck:q.tuckFraction});if(q.attitude=t.attitude,q.angularMomentum=t.momentum,q.setEffort=t.effort,Ut(U[q.active]),q.monkeyContactActive!==q.active&&(q.monkeyContactActive=q.active,q.monkeyContactTime=0),U[q.active].encounter?.type===`monkey`){ft(G,q.t,`swing`,0,ar()),or(0);let t=xe.debug();q.monkeyContactTime=t.visible&&t.contactGap<=.035?q.monkeyContactTime+e:0}q.diveQueued&&Cd(q.com,q.comVelocity,ye.menuPlatform||{x:-7,y:wt,width:9}).clear&&mr()}else if(q.state===`fly`){let a=q.com.clone();if(q.flyT+=e,q.com.x+=q.comVelocity.x*e+.5*q.flightWindAccel*e*e,q.com.y+=q.comVelocity.y*e-.5*r*e*e,q.comVelocity.x+=q.flightWindAccel*e,q.comVelocity.y-=r*e,q.launchApex=Math.max(q.launchApex,q.com.y),q.launchQueuedFigure&&q.flyT>=.1){let e=q.launchQueuedFigure;q.launchQueuedFigure=null,jn(e)}let o=yt.autoOpen&&yt.phase===`active`&&yt.duration-yt.time-e<=.55+1e-8,s=null;o&&(s=Gt(G.userData.motionState),s&&(s.figureType=yt.type),q.openingPose=s),ih(yt,e,{openingPose:s}),o&&yt.autoOpenTriggered&&t.grabArm(),q.attitude=yt.pitch,q.twistAngle=yt.twist,q.tuckFraction=yt.fold,q.angularMomentum=yd(ah(yt),J())*yt.rates.pitch,q.flipCompleted=yt.events.length>0,q.flipRot=Math.abs(q.attitude-q.releaseAttitude),q.trickAngle=q.attitude-q.releaseAttitude,Ht(),Ze(G.position,q.trick,q.t);for(let e of Be){if(!e.enabled||e.gi!==q.active||e.attempted||a.x>e.m.position.x||q.com.x<e.m.position.x)continue;e.attempted=!0,q.ringAttempts++,ft(G,q.t,`fly`,0,ar());let n=new gt().setFromObject(G,!0),r=e.m.position.y,i=e.m.position.z,o=Math.max(...[n.min.y,n.max.y].flatMap(e=>[n.min.z,n.max.z].map(t=>Math.hypot(e-r,t-i)))),s=e.radius-o;q.lastRing={id:q.lap+`:`+q.active,bar:q.active,scoreBefore:q.score,scoreAfter:q.score,awarded:0,clearance:s,passed:s>=.015,bodyBounds:{min:n.min.toArray(),max:n.max.toArray()},center:e.m.position.toArray(),radius:e.radius},s>=.015&&(e.got=!0,e.m.visible=!1,q.lastRing.pending=150,q.flightItems.push({id:`ring:`+q.lap+`:`+e.gi,kind:`ring`,object:e,points:150}),q.pendingCollectible+=150,it(e.m.position,12,!0,4),Jt(8),t.ring())}let c=U[q.flyNext];if(c){let e=ld(nd(c,i,n),q.com,q.comVelocity,q.active,J()),t=Math.abs(Math.atan2(Math.sin(q.attitude-e.angle),Math.cos(q.attitude-e.angle)));if(oh(yt)&&q.flyT>=q.flyDur-.055&&e.reachable&&ud(e.radius,t,q.active,J())){ft(G,q.t,`fly`,0,ar());let e=qt(c);e<=.035&&(q.lastCatchGap=e,fr(q.flyNext))}}q.state===`fly`&&q.flyT>q.flyDur+.35&&mr()}else if(q.state===`fumble`){q.com.x+=q.vel.x*e,q.com.y+=q.vel.y*e-.5*r*e*e,q.vel.y-=r*e,q.comVelocity.copy(q.vel),Ht(),q.angularMomentum*=Math.exp(-.8*e),q.attitude+=q.angularMomentum/o*e;let n=q.fallTwistRate||0;q.fallTwistRate=n*Math.exp(-.9*e),q.twistAngle+=(n+q.fallTwistRate)*.5*e,Ze(G.position,!1,q.t),ft(G,q.t,`fly`,0,ar()),new gt().setFromObject(G).min.y<=g&&(q.state=`water`,q.waterAt=q.simT,q.waterPose=Gt(G.userData.motionState),q.waterImpactSpeed=Math.hypot(q.vel.x,q.vel.y),q.waterEntry={position:q.com.clone(),velocity:q.vel.clone(),angle:q.attitude,omega:q.angularMomentum/o,twist:q.twistAngle,twistRate:q.fallTwistRate||0},Se.impact({position:new K(q.com.x,g,0),velocity:q.vel.clone()}),t.splash(),Je.visible=!1)}else if(q.state===`retry`)q.retryT-=e,q.retryT<=0&&vr();else if(q.state===`water`){let e=q.simT-q.waterAt,t=wd(q.waterEntry,e,g);q.com.set(t.x,t.y,0),q.comVelocity.set(t.vx,t.vy,0),q.attitude=t.angle,q.twistAngle=t.twist,q.angularMomentum=o*t.omega,Ht(),Se.state?.done&&vr()}let s=[`fumble`,`water`,`retry`].includes(q.state)&&q.rescueAvailable;q.combo>0&&!s&&(q.comboT-=e,q.comboT<=0&&(q.combo=0)),q.combo>=2?(Y.comboHold.style.opacity=`1`,Y.comboHold.firstChild.textContent=`COMBO x`+q.combo,Y.comboFill.style.width=Math.max(0,q.comboT/6*100)+`%`):Y.comboHold.style.opacity=`0`;for(let e of Ie)e.got||(e.m.rotation.y=Math.sin(q.simT*1.8+e.m.position.x)*.45,e.m.rotation.z=Math.sin(q.simT*2+e.m.position.x)*.14,q.state===`fly`&&G.position.distanceTo(e.m.position)<1.25&&(e.got=!0,e.m.visible=!1,q.flightItems.push({id:`star:`+Ie.indexOf(e),kind:`star`,object:e,points:25}),q.pendingCollectible+=25,it(e.m.position,8,!0,3),Jt(6),t.star()));for(let e of Be)e.got||(e.m.rotation.y=Math.PI/2,e.m.scale.setScalar(e.radius/e.geometryRadius),e.mvY&&(e.m.position.y=e.baseY+Math.sin(q.t*1.3+e.baseX)*1.2))}let Sr=new Float32Array(75),Cr=new Xn;Cr.setAttribute(`position`,new Bn(Sr,3));let wr=new Ps(Cr,new ks({color:14926752,size:.055,transparent:!0,opacity:.32,depthWrite:!1}));wr.frustumCulled=!1,wr.visible=!1,H.add(wr);let Tr=new Q(new al(.42,.018,6,32),new Mn({color:12181203,transparent:!0,opacity:.72,depthWrite:!1}));Tr.visible=!1,H.add(Tr);let Dr=0,Or=null;function kr(){let e=q.mode===`playing`,t=e&&q.state===`fly`,n=e&&q.state===`swing`,r=e&&[`fumble`,`water`].includes(q.state),i=ah(yt),a=q.state===`fly`?yt.autoOpen:w.autoOpen,o=n?cr():null;fn.update({...o,visible:n,feedback:e&&q.lastJumpTiming&&q.simT-q.lastJumpTimingAt<.8?q.lastJumpTiming.grade:null}),rn.classList.toggle(`on`,n||t&&(i.phase!==`open`||q.launchQueuedFigure)||r),rn.classList.toggle(`charging`,n&&q.primaryCharging),rn.classList.toggle(`air`,t),rn.classList.toggle(`opening`,t&&i.phase===`opening`),rn.classList.toggle(`open-safe`,t&&i.canOpenSafely),rn.classList.toggle(`open-risk`,t&&!i.canOpenSafely),rn.classList.toggle(`retry`,r);for(let e of[`catch-mode`,`catch-ready`,`catch-armed`,`catch-late`,`queued`,`ready`])rn.classList.remove(e);!n&&!t&&document.getElementById(`receiverCue`)?.classList.remove(`on`);let s=r?`RETRY`:t?i.phase===`opening`?`OPENING`:`OPEN`:q.primaryCharging?`RELEASE`:`JUMP`,c=rn.querySelector(`.action-label`);c&&c.textContent!==s&&(c.textContent=s),rn.style.setProperty(`--charge`,String(n&&q.primaryCharging?Hm(q.simT-q.holdAt):q.launchEffort)),rn.style.setProperty(`--opening`,String(i.opening)),rn.setAttribute(`aria-label`,r?`Retry this jump`:t?`Open and prepare to land`:q.primaryCharging?`Release to jump`:`Jump — hold for more airtime`),rn.setAttribute(`aria-disabled`,`false`),rn.setAttribute(`aria-busy`,String(q.jumpQueued)),rn.title=r?`Retry — Space / Enter`:t?`Open — Space / Enter`:`Hold, then release — Space / Enter`;for(let[e,r,o]of dn)if(e){let s=Pm[r],c=s.axis===`both`?Math.min(Math.abs(s.pitchRate),Math.abs(s.twistRate)):Math.abs(s.axis===`twist`?s.twistRate:s.pitchRate),l=Math.PI*2/c+.18+(a?Fm:.4),u=t?q.flyDur-q.flyT:dd(U[q.active].encounter,q.primaryCharging?Hm(q.simT-q.holdAt):q.launchEffort).preferredAir,d=n||t&&Xm(yt,r);e.classList.toggle(`on`,n||t),e.classList.toggle(`figure-active`,t&&i.type===r&&i.phase===`active`),e.classList.toggle(`selected`,n&&q.queuedFigure===r),e.classList.toggle(`danger`,!a&&u<l),e.disabled=!d,e.setAttribute(`aria-label`,o+(d?!a&&u<l?` — risky, little airtime`:``:` — preparing to land`))}wr.visible=!1,Tr.visible=!1,Y.timingCue.style.display=`none`,Y.timingCue.textContent=``,t&&q.flyDur-q.flyT<.6&&oh(yt)&&(Tr.position.copy(je(U[q.flyNext])),Tr.rotation.y=Math.PI/2,Tr.visible=!0)}let Ar=new K,jr=new Er(50,_e.aspect,.1,1e3),Mr=new gt,Nr=new gt,Pr=new gt,Fr=new gt,Ir=new gt,Lr=new K,Rr=new K,zr=new K,Br=new K,Hr=new K,$=new K,Ur=Array.from({length:16},()=>new K),Wr={focus:new K,position:new K};function Gr(){G.updateMatrixWorld(!0),Mr.setFromObject(G);let e=2.26*J(),t=Lr.copy(q.com);t.y+=.2,Pr.min.copy(t).add($.set(-.55,-e*.53,-.55)),Pr.max.copy(t).add($.set(.55,e*.53,.55));let r=Nr.copy(Mr).union(Pr);r.expandByScalar(.07);let i=U[Math.min(95,q.active+1)],a=Rr.set(i.x+n*Math.sin(i.theta),i.py-n*Math.cos(i.theta),0),o=0;if(q.state===`fly`){let e=Ve.clamp((1.15-(q.flyDur-q.flyT))/.7,0,1);o=e*e*(3-2*e)}let s=Fr;s.min.copy(a).add($.set(-.14,-.16,-.55)),s.max.copy(a).add($.set(.14,.16,.55));let c=0;for(let e of[r.min.x,r.max.x])for(let t of[r.min.y,r.max.y])for(let n of[r.min.z,r.max.z])Ur[c++].set(e,t,n);let l=r.getCenter(zr),u=Ir.copy(r).union(s).getCenter(Br),d=Wr.focus.copy(l).lerp(u,o*.65);for(let e of[s.min.x,s.max.x])for(let t of[s.min.y,s.max.y])for(let n of[s.min.z,s.max.z])Ur[c++].copy(l).lerp($.set(e,t,n),o);let f=_e.aspect<.8,p=Ve.degToRad(f?52:32),m=f?.37:.58,h=Math.max(f?5:3.4,e/(2*Math.tan(Ve.degToRad(25))*m));jr.aspect=_e.aspect,jr.updateProjectionMatrix();let g=h,_=55;for(let e=0;e<11;e++){let e=(g+_)/2;jr.position.copy(d).add($.set(Math.sin(p)*e,.16,Math.cos(p)*e)),jr.lookAt(d),jr.updateMatrixWorld();let t=!0;for(let e of Ur){let n=Hr.copy(e).project(jr);if(!(Math.abs(n.x)<.91&&n.y<.83&&n.y>-.73)){t=!1;break}}t?_=e:g=e}return Wr.position.copy(d).add($.set(Math.sin(p)*_,.16,Math.cos(p)*_)),Wr}function Kr(){let e=document.getElementById(`receiverCue`);if(!e)return;if(q.mode!==`playing`||![`swing`,`fly`].includes(q.state)){e.classList.remove(`on`);return}let t=je(U[Math.min(95,q.active+1)]).project(_e),n=Math.abs(t.x)>.87||t.y>.8||t.y<-.68;if(e.classList.toggle(`on`,n),!n)return;let r=Math.max(26,Math.min(innerWidth-26,(t.x+1)*innerWidth*.5)),i=Math.max(90,Math.min(innerHeight-150,(1-t.y)*innerHeight*.5));e.style.left=r+`px`,e.style.top=i+`px`,e.style.transform=`translate(-50%,-50%) rotate(`+Math.atan2(-t.y,t.x)+`rad)`}function qr(){let e=Gr();_e.position.copy(e.position),Ar.copy(e.focus),_e.lookAt(Ar),_e.fov=50,_e.updateProjectionMatrix()}function Jr(){let e=G.position.clone(),t=U[q.active],r=Xu*J(),i=-.45,a=nd({...t,theta:i},q.simT,n);G.position.set(a.x+r*Math.sin(i),a.y-r*Math.cos(i)-sg,0);try{return Gr()}finally{G.position.copy(e),G.updateMatrixWorld(!0)}}function Yr(e){if(q.state===`retry`)return;if((q.state===`fumble`||q.state===`water`)&&Se.state?.active){let t=Se.state,n=t.cameraPosition.clone(),r=t.cameraTarget.clone();if(q.state===`water`&&t.recoveryProgress>0){let e=Jr();n.lerp(e.position,t.recoveryProgress),r.lerp(e.focus,t.recoveryProgress)}_e.position.lerp(n,1-Math.exp(-5*e)),Ar.lerp(r,1-Math.exp(-5*e)),_e.lookAt(Ar),_e.fov=t.recoveryProgress>0?52+-2*t.recoveryProgress:Ve.lerp(q.fallFov||50,52,t.cameraWeight),_e.updateProjectionMatrix();return}let t=Gr();_e.position.lerp(t.position.clone().add(be.cameraOffset),1-Math.exp(-6*e)),Ar.lerp(t.focus.clone().add(be.lookAhead),1-Math.exp(-6*e)),_e.lookAt(Ar),M()||_e.rotateZ(be.bank);let n=50+be.fovKick+q.fovKick*(M()?0:1.5);Math.abs(_e.fov-n)>.05&&(_e.fov=n,_e.updateProjectionMatrix()),q.fovKick=Math.max(0,q.fovKick-e*2.2),Kr()}function Xr(e=!1){let t=_e.aspect>1.2,n=M()?0:Math.sin(q.t*.11)*.26,r=t?new K(-13+n,.4,10.5):new K(-11+n,1,17.5),i=t?new K(-9,-.5,-8):new K(-7,-1,-7);e?_e.position.copy(r):_e.position.lerp(r,.06),_e.lookAt(i);let a=t?52:50;_e.fov!==a&&(_e.fov=a,_e.updateProjectionMatrix())}function Zr(){for(let e in Dt)ft(Dt[e],q.t,`idle`,0,{phase:`idle`,holding:!1})}let Qr=Zd(V.renderer,{timeoutMs:15e3}),$r=Qd(),ei=null,ti=null,ni=!1;function ri(e){$r.consider(e)&&(ni=!0)}function ii(){ti?(Y.photoImg.src=ti,Y.photoWrap.classList.add(`show`),Y.shareBtn.classList.remove(`hidden`)):(Y.photoWrap.classList.remove(`show`),Y.shareBtn.classList.add(`hidden`))}function ai(){let e=q.runToken;Qr.capture().then(t=>{t&&e===q.runToken&&(ti&&URL.revokeObjectURL(ti),ei=t,ti=URL.createObjectURL(t),q.mode===`over`&&ii())})}async function oi(){if(!ei)return;try{let e=new File([ei],`trapeze-stars-photo-finish.png`,{type:`image/png`});if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],title:`Trapeze Stars 3D`,text:`My best catch — score `+q.score.toLocaleString(`en`)+`!`});return}}catch{}let e=document.createElement(`a`);e.href=ti,e.download=`trapeze-stars-photo-finish.png`,document.body.appendChild(e),e.click(),e.remove()}Y.shareBtn.addEventListener(`click`,()=>{t.click(),oi()});let si=!0;function ci(){if(!G)return null;G.updateMatrixWorld(!0);let e=new K(0,1,0).transformDirection(G.userData.skeleton.body.matrixWorld);return Math.atan2(-e.x,e.y)}window.__game={launchTiming:(e=0)=>({...cr(e),lastReleaseTiming:q.lastJumpTiming,lastReleaseAt:q.lastJumpTimingAt}),boot:()=>({..._t.snapshot(),selectedCharacter:q.char}),whenReady:()=>_t.whenReady(),renderPipeline:()=>V.postprocessing(),quality:()=>V.quality(),setQuality:e=>V.setQualityPreset(e),playerAssets:()=>{let e=[];return G?.traverse(t=>{for(let n of Array.isArray(t.material)?t.material:[t.material])if(n?.userData?.surfaceKind){let r=e=>e?.image?.currentSrc||e?.image?.src||null;e.push({mesh:t.name,kind:n.userData.surfaceKind,surfaceKind:n.userData.surfaceKind,character:n.userData.character||G.userData.char,garment:n.userData.garment||null,map:r(n.map),normalMap:r(n.normalMap),roughnessMap:r(n.roughnessMap),width:n.map?.image?.width||0,normalWidth:n.normalMap?.image?.width||0})}}),{character:G?.userData.char||null,sources:e}},supportOcclusion:()=>Ae.inspect(),inspectFrame:()=>({hero:G,scene:H,camera:_e,receiver:U[Math.min(95,q.active+1)].bar}),construction:()=>({...ve}),loop:()=>({scheduled:!!B,frames:pe,renders:me,mode:q.mode}),perf:()=>({scene:V.calls?V.calls():V.renderer.info.render.calls,total:V.callsTotal?V.callsTotal():V.renderer.info.render.calls}),resourceStats:()=>{let e=0,t=0,n=0;return H.traverse(r=>{if(e++,r.isMesh){t++;let e=!0;for(let t=r;t;t=t.parent)if(!t.visible){e=!1;break}e&&n++}}),{sceneObjects:e,meshes:t,visibleMeshes:n,geometries:V.renderer.info.memory.geometries,textures:V.renderer.info.memory.textures,pooledPlayableActors:ht.size,monkey:xe.debug(),waterFall:Se.debug(),coast:ye.lifeState?.()}},marquee:()=>({present:!!ye.marquee,bulbs:ye.bulbCount||0}),coastLife:()=>ye.lifeState?.(),encounter:()=>({current:U[q.active]?.encounter,launch:q.launchEncounter,launchId:q.releaseCount,launchAt:q.releaseAt,power:q.launchPower,apexObserved:q.launchApex,apexPredicted:q.flyFrom.y+q.flightVelocity.y**2/(2*r),targetCOM:q.launchTargetCOM,impulse:q.launchImpulse,wind:q.flightWindAccel,releaseCOM:q.flyFrom.toArray(),velocity:q.flightVelocity.toArray(),gravity:r,duration:q.flyDur,physicalContactTime:q.monkeyContactTime,monkeyAtLaunch:q.launchMonkeyContact,monkey:xe.debug(),ringPasses:q.ringPasses,ringAttempts:q.ringAttempts,lastRing:q.lastRing}),waterFall:()=>({...Se.debug(),last:q.lastWaterFall,waterAge:q.state===`water`?q.simT-q.waterAt:0,entry:q.waterEntry?{position:q.waterEntry.position.toArray(),velocity:q.waterEntry.velocity.toArray(),angle:q.waterEntry.angle,omega:q.waterEntry.omega}:null,heroVisible:!!G?.visible,com:q.com.toArray(),velocity:q.comVelocity.toArray()}),feel:()=>be.debug(),catchControl:()=>({required:!1,automatic:!0,ready:q.state===`fly`&&oh(yt),armed:!1,reason:`open-posture`,catches:bt.snapshot().progress.current}),routine:xn,showProgramme:()=>({snapshot:bt.snapshot(),result:bt.result(),progress:bt.progress()}),selectShow:vn,nextShow:yn,retry:_r,open:An,figure:jn,flip:Pn,dive:pr,forceMissForTest:()=>{q.mode===`playing`&&mr()},inertia:e=>hd(e,J()),motion:()=>!G||q.mode===`menu`?null:{...ar(),measuredCOM:pt(G).toArray(),ballistic:{origin:q.flyFrom.toArray(),velocity:q.flightVelocity.toArray(),gravity:r,wind:q.flightWindAccel||0,age:q.flyT},capture:{comBefore:q.catchCOMBefore,comAfter:q.catchCOMAfter,renderedBefore:q.catchVisualCOMBefore,renderedAfter:q.catchVisualCOMAfter},releaseReaction:q.releaseReaction,releaseSpinImpulse:q.launchSpinImpulse,inertia:mt(G),catchDisplacement:q.catchDisplacement,visualCatchCOMJump:q.visualCatchCOMJump||0,catchHandGapAfter:q.catchHandGapAfter||0,catchEnergyBefore:q.catchEnergyBefore,catchEnergyAfter:q.catchEnergyAfter,rotationSinceRelease:q.attitude-q.releaseAttitude,rootRotation:G.rotation.z,rootYaw:G.rotation.y,rig:{...G.userData.motionRig||{},bodyWorldAngle:ci()},pose:G.userData.motionState||G.userData.lastMotion||null,feel:be.debug()},flight:()=>{let e=lr();return{planned:!!e,quality:e?.quality||null,duration:q.flyDur,progress:q.flyT/q.flyDur,catchGap:q.lastCatchGap,comJump:q.catchDisplacement,angleJump:q.lastCatchAngleDelta,target:q.flyNext}},start:e=>(e&&_n(e),Tn()),down:Fn,up:In,action:()=>{Fn(),In()},state:()=>({mode:q.mode,state:q.state,active:q.active,score:q.score,lives:q.lives,runToken:q.runToken,lastReleaseTiming:q.lastJumpTiming,t:+q.t.toFixed(2),grabReady:!1,grabArmed:!1,primaryAction:[`fumble`,`water`].includes(q.state)?`retry`:q.state===`fly`?`open`:q.primaryCharging?`release`:`jump`,showId:q.selectedShow,charge:q.primaryCharging?Hm(q.simT-q.holdAt):q.launchEffort,pendingScore:bn().score,combo:q.combo,grade:q.grade,holding:q.holding,jumpQueued:q.jumpQueued,jumpWait:q.jumpQueued?q.simT-q.jumpQueuedAtSim:0,releaseCount:q.releaseCount,jumpId:q.releaseCount,lastJumpWait:q.lastJumpWait,flipAvailable:!!Nn(),flipRequested:q.flipRequested,flipCompleted:q.flipCompleted,flyMode:q.flyMode,figureArmed:q.figureArmed,preparedRelease:q.preparedRelease,tuck:q.tuckFraction,flips:q.lastFlips,flipBonus:q.lastFlipBonus,theta:U[q.active]?U[q.active].theta:0,omega:U[q.active]?U[q.active].omega:0,amp:q.pumpAmp,timeScale:q.timeScale,hero:G?.position.toArray()||null,heroPresent:!!G,selectedCharacter:q.char,preparedCharacter:G?.userData.char||null,world:q.world,worldName:u[q.world],netSaves:q.netSaves,wind:+q.wind.toFixed(2),windOff:+q.windOff.toFixed(2),diveQueued:q.diveQueued,encounter:U[q.active]?.encounter?.type,launchPower:q.launchPower,ringPasses:q.ringPasses,waterPhase:Se.state?.phase,lap:q.lap,diffN:q.diffN,starsGot:q.starsGot,flipsTot:q.flipsTot,maxCombo:q.maxCombo}),records:()=>({high:w.high,bestCombo:w.combo,medals:[...w.medals],mute:w.mute,reduceFx:w.reduceFx,autoOpen:w.autoOpen}),a11y:()=>({osReducedMotion:j,reduceFx:w.reduceFx,effective:M()}),setReduceFx:e=>{w.reduceFx=!!e,T(),Pt()},setAutoOpen:gn,photo:()=>({hasPhoto:!!ei,size:ei?ei.size:0,type:ei?ei.type:null,url:!!ti,queued:ni,capture:Qr.stats(),policy:$r.snapshot()}),sharePhoto:()=>oi(),setRender:e=>{si=!!e},over:()=>{q.mode===`playing`&&Dn()},wipe:()=>{try{[`ts3d_high`,`ts3d_combo`,`ts3d_medals`,`ts3d_mute`,`ts3d_board`,`ts3d_daily`,D].forEach(e=>localStorage.removeItem(e))}catch{}w=C(),F=P(),ne=-1,Mt(),zt()},board:()=>F.map(e=>({...e})),entry:()=>({open:!Y.entry.classList.contains(`hidden`),value:Y.entryInput.value}),setEntry:e=>{Y.entryInput.value=String(e??``).slice(0,20)},entryConfirm:()=>Rt(),gp:()=>({active:Un}),net:()=>({configured:_g(),tab:ie,loading:L,rows:I?I.map(e=>({...e})):null,lastSubmit:oe?{...oe}:null}),netTest:(e,t)=>{vg(e,t),ie=`world`,I=null,L=!1,ae=null,Lt(!0)},intro:()=>({active:Ot.active,done:Ot.done,t:+Ot.t.toFixed(2)}),skipIntro:()=>{Ot.active?At():Ot.done=!0},playIntro:()=>kt(),attract:()=>({active:q.attract,idle:+(q.t-$n).toFixed(1)}),startAttract:()=>er(),toMenu:()=>Bt(),pause:()=>pn(),resume:()=>mn(),idleForTest:e=>{$n=q.t-Math.max(0,Number(e)||0)},rig:()=>{if(!G)return null;H.updateMatrixWorld(!0);let e=U[q.active],t=e.bar.getWorldPosition(new K),r=G.userData.hands.map(e=>e.getWorldPosition(new K)),i=Math.max(...r.map(e=>Math.hypot(e.x-t.x,e.y-t.y))),a=Math.max(...r.map(e=>Math.abs(e.z-t.z))),o=0;return e.ropes.forEach((r,i)=>{let a=i===0?-1:1,s=r.localToWorld(new K(0,n/2,0)),c=r.localToWorld(new K(0,-3.3/2,0)),l=e.anchors[i].getWorldPosition(new K),u=t.clone().add(new K(0,0,a*De));o=Math.max(o,s.distanceTo(l),c.distanceTo(u))}),{ropes:e.ropes.length,anchors:e.anchors.length,barHorizontal:Math.abs(e.bar.rotation.x-Math.PI/2)<.001,barAxis:`z`,travelAxis:`x`,heroYaw:G.rotation.y,handGap:+i.toFixed(3),comError:+pt(G).distanceTo(q.com).toFixed(6),barToCOM:+t.distanceTo(pt(G)).toFixed(6),gripGap:+i.toFixed(3),handSpan:+a.toFixed(3),wireGap:+o.toFixed(3),ropeAngle:+e.ropes[0].rotation.z.toFixed(3),theta:+e.theta.toFixed(3),environment:`coastal`,supportZ:e.mast.position.z}},daily:()=>({active:q.daily,seed:q.daily?q.dailyRunSeed:E(),best:(k(q.daily?q.dailyRunSeed:E())||{s:0}).s,bars:R.slice(0,3).map(e=>[+e.x.toFixed(3),+e.py.toFixed(3)]),definition:R.map(e=>({x:e.x,py:e.py,w:e.w,mv:e.mv,mvSpd:e.mvSpd,mvPh:e.mvPh,theta:e.theta}))}),startDaily:()=>Tn(!0),audio:()=>c(),mute:e=>{w.mute=!!e,l(w.mute),T(),Nt()},warp:e=>{if(q.mode!==`playing`)return;e=Math.max(0,Math.min(95,e)),Ct(),Object.assign(yt,Gm({autoOpen:w.autoOpen})),q.grabCueFlightId=-1,xe.reset(),Se.reset(),G.visible=!0,q.waterEntry=null,q.active=e,q.state=`swing`,q.armed=!1,q.holding=!1,q.netBounce=!1,q.windOff=0,q.world=U[e].w,q.catchAt=q.releaseAt=-1e6,q.trickAngle=0,q.trickVelocity=0,Je.visible=!1;let t=U[e];t.theta=-.6,t.omega=1.2,Pe(t),Wt(t,-.6),qr(),Y.worldTag.textContent=u[q.world].toUpperCase(),f(q.world),kr()},pick:e=>_n(e),menu:()=>({visible:!Y.menu.classList.contains(`hidden`),portraitSelection:!0,pooledActors:ht.size,setting:`coastal`,platform:ye.menuPlatform||{x:-7,y:wt,z:0},heroes:0,curtainOpen:1,char:q.char})};function li(e={}){`mute`in e&&(w.mute=!!e.mute,l(w.mute)),`reduceFx`in e&&(w.reduceFx=!!e.reduceFx),`autoOpen`in e&&(w.autoOpen=!!e.autoOpen),T(),Nt(),Pt(),hn()}Bt(),ce.connect({start:async e=>{_n(e.character),vn(e.showId,e.variant),li(e.settings);let t=await Tn(e.daily);if(!t&&_t.snapshot().phase===`error`)throw Error(_t.snapshot().error||`Unable to prepare player`);return!!t},applySettings:li,cancelStart:()=>_t.cancel(),nextShow:yn});function ui(e){if(B=0,q.mode!==`menu`){fe=!0;try{di(e)}finally{fe=!1}q.mode!==`menu`&&!B&&(B=requestAnimationFrame(ui))}}function di(e){pe++;let n=(e-ue)/1e3;if(ue=e,n=Math.max(0,Math.min(n,.05)),Qn(),q.mode===`paused`){o(`paused`),a({phase:`paused`,speed:0,intensity:0,dt:n});return}if(q.t+=n,q.mode===`playing`&&!q.attract&&!q.holding&&q.t-$n>20){pn(`idle`),o(`paused`),a({phase:`paused`,speed:0,intensity:0,dt:n});return}q.timeScale+=(1-q.timeScale)*Math.min(1,n*9);let r=n*q.timeScale;if(ye.update(q.t,{hero:G?.position||Tt,phase:q.state,mode:q.mode,active:q.active,district:q.world,bars:U,encounter:U[q.active]?.encounter,releaseCount:q.releaseCount,releaseId:q.releaseCount,catchAt:q.catchAt,velocity:q.comVelocity,wind:q.wind}),ye.applyMood(V,q.mode===`menu`?-7:G?.position.x??-7),q.mode===`menu`)for(let e of U)e.mv&&(e.x=e.bx+Math.sin(q.t*e.mvSpd+e.mvPh)*e.mv);He.visible=!1;for(let e of Ue)e.flashT>0?(e.flashT-=n,e.m.material.opacity=.12+Math.max(0,e.flashT)*.15,e.m.position.y=h-Math.sin(Math.max(0,e.flashT)*Math.PI)*.6):(e.m.material.opacity=e.used?.025:.08,e.m.position.y=h);if(q.mode===`playing`){for(q.attract&&nr(),de+=r;de>=.008333333333333333&&q.mode===`playing`;)xr(Ju),de-=Ju;if(q.mode===`playing`){let e=ar(),i=q.state===`fly`||q.state===`fumble`||q.state===`water`||q.state===`retry`?`fly`:`swing`;q.salute>0&&(q.salute-=n),ft(G,q.t,i,q.trickAngle,e);let o=G.userData.portraitTarget?.getWorldPosition(new K)||G.position.clone().add(new K(0,1.6,0)),s=Se.update(r,{position:G.position,headPosition:o,velocity:q.comVelocity,reducedMotion:M()});s.active||q.state===`water`?(G.visible=!s.hideHero,s.phase!==q.waterStage&&((s.phase===`bite`||s.phase===`shark`||s.phase===`jump`)&&t.shark(),q.waterStage=s.phase)):G.visible=q.state!==`retry`,q.state===`retry`&&(G.visible=!1),be.update(n,{...e,position:G.position,target:U[q.active+1]?je(U[q.active+1]):null,groundY:h,reducedMotion:M()}),a({...e,altitude:G.position.y-h,intensity:Ve.clamp(e.speed/13,0,1),dt:n}),Yr(n),kr(n),Cn()}}else{if(de=0,wr.visible=!1,Tr.visible=!1,q.mode===`menu`){for(let e=0;e<96;e++)br(U[e],n,!1);Zr(n),Xr()}Ot.active,be.update(n,{phase:`idle`,position:G?.position||Tt,velocity:{x:0,y:0},reducedMotion:M()}),a({phase:`idle`,speed:0,intensity:0,dt:n})}or(r);let i=q.mode===`menu`?-7:G?.position.x??-7,s=ye.perchBar?.()??-1;for(let e=0;e<U.length;e++){let t=U[e],r=(q.mode===`playing`||q.mode===`over`)&&e>=q.active-1&&e<=q.active+3;t.g.visible=r,t.support.visible=r||q.mode===`playing`&&e===s,t.anchors.forEach(e=>{e.visible=r}),r&&Pe(t,n)}for(let e of Ie)e.m.visible=q.mode===`playing`&&!e.got&&Math.abs(e.m.position.x-i)<31;for(let e of Be)e.m.visible=q.mode===`playing`&&e.enabled&&!e.got&&Math.abs(e.m.position.x-i)<31;at(n),ut(n),o(q.mode);for(let e=0;e<96;e++){let t=q.mode===`playing`&&(q.state===`swing`||q.state===`fly`)&&e===q.active+1;U[e].bar.material=t?Ee:Te}Qt>0&&(Qt-=n,Qt<=0&&(Y.combo.style.opacity=`0`)),$t>0&&($t-=n,$t<=0&&(Y.grade.style.opacity=`0`)),tn>0&&(tn=Math.max(0,tn-n*1.4),Y.flash.style.opacity=String(tn)),Ae.update(G,n,{enabled:q.mode===`playing`});let c=ni&&!Qr.stats().busy;(si||c)&&(V.render(),me++,me===1&&performance.mark(`trapeze-first-game-render`)),c&&(ni=!1,ai())}})();export{ll as A,rs as B,w as C,J as D,He as E,gu as F,Vn as G,il as H,v as I,W as K,z as L,pt as M,M as N,Q as O,Vt as P,Hr as R,Fo as S,Ve as T,Rl as U,Nt as V,ol as W,y as _,og as a,as as b,fg as c,gt as d,gr as f,mc as g,Gs as h,ug as i,fn as j,Mn as k,pg as l,Xn as m,dg as n,cg as o,Bn as p,K as q,sg as r,Og as ready,lg as s,Dg as t,nf as u,X as v,E as w,Z as x,hc as y,cs as z};