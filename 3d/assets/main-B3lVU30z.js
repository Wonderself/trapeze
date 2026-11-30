const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./player-C5_fZBtg.js","./index-kP7gRNND.js"])))=>i.map(i=>d[i]);
import{C as e,E as t,S as n,T as r,_ as i,a,b as o,f as s,g as c,h as l,m as u,n as d,o as f,p,t as m,v as h,w as g,x as _,y as v}from"./index-kP7gRNND.js";var y=Object.defineProperty,b=(e,t)=>{let n={};for(var r in e)y(n,r,{get:e[r],enumerable:!0});return t||y(n,Symbol.toStringTag,{value:`Module`}),n},x=`attached`,S=1e3,C=1001,w=1002,T=1003,E=1004,D=1005,O=1006,k=1007,A=1008,j=1009,M=1014,N=1015,P=1016,F=1020,ee=1023,te=1026,ne=1027,I=2300,re=2301,L=2302,R=2400,z=2401,ie=2402,B=3e3,ae=3001,oe=3200,se=3201,ce=`srgb`,le=`srgb-linear`,ue=`display-p3`,V=`display-p3-linear`,de=`linear`,fe=`srgb`,pe=`rec709`,me=7680,he=35044,ge=35048,H=1035,_e=2e3,ve=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},ye=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),be=1234567,xe=Math.PI/180,Se=180/Math.PI;function Ce(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ye[e&255]+ye[e>>8&255]+ye[e>>16&255]+ye[e>>24&255]+`-`+ye[t&255]+ye[t>>8&255]+`-`+ye[t>>16&15|64]+ye[t>>24&255]+`-`+ye[n&63|128]+ye[n>>8&255]+`-`+ye[n>>16&255]+ye[n>>24&255]+ye[r&255]+ye[r>>8&255]+ye[r>>16&255]+ye[r>>24&255]).toLowerCase()}function we(e,t,n){return Math.max(t,Math.min(n,e))}function U(e,t){return(e%t+t)%t}function Te(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Ee(e,t,n){return e===t?0:(n-e)/(t-e)}function De(e,t,n){return(1-n)*e+n*t}function Oe(e,t,n,r){return De(e,t,1-Math.exp(-n*r))}function ke(e,t=1){return t-Math.abs(U(e,t*2)-t)}function Ae(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function je(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Me(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ne(e,t){return e+Math.random()*(t-e)}function Pe(e){return e*(.5-Math.random())}function Fe(e){e!==void 0&&(be=e);let t=be+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ie(e){return e*xe}function Le(e){return e*Se}function Re(e){return!(e&e-1)&&e!==0}function ze(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Be(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ve(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function He(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ue(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var We={DEG2RAD:xe,RAD2DEG:Se,generateUUID:Ce,clamp:we,euclideanModulo:U,mapLinear:Te,inverseLerp:Ee,lerp:De,damp:Oe,pingpong:ke,smoothstep:Ae,smootherstep:je,randInt:Me,randFloat:Ne,randFloatSpread:Pe,seededRandom:Fe,degToRad:Ie,radToDeg:Le,isPowerOfTwo:Re,ceilPowerOfTwo:ze,floorPowerOfTwo:Be,setQuaternionFromProperEuler:Ve,normalize:Ue,denormalize:He},W=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(we(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ke.makeScale(e,t)),this}rotate(e){return this.premultiply(Ke.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ke.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ke=new Ge;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(e){e in Xe||(Xe[e]=!0,console.warn(e))}var Qe=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$e=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),et={[le]:{transfer:de,primaries:pe,toReference:e=>e,fromReference:e=>e},[ce]:{transfer:fe,primaries:pe,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[V]:{transfer:de,primaries:`p3`,toReference:e=>e.applyMatrix3($e),fromReference:e=>e.applyMatrix3(Qe)},[ue]:{transfer:fe,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3($e),fromReference:e=>e.applyMatrix3(Qe).convertLinearToSRGB()}},tt=new Set([le,V]),nt={enabled:!0,_workingColorSpace:le,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!tt.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=et[t].toReference,i=et[n].fromReference;return i(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return et[e].primaries},getTransfer:function(e){return e===``?de:et[e].transfer}};function rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function it(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var at,ot=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{at===void 0&&(at=Je(`canvas`)),at.width=e.width,at.height=e.height;let n=at.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=at}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rt(t[e]/255)*255):t[e]=rt(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},st=0,ct=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=Ce(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lt(r[t].image)):e.push(lt(r[t]))}else e=lt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ot.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var ut=0,dt=class e extends ve{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=C,i=C,a=O,o=A,s=ee,c=j,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ut++}),this.uuid=Ce(),this.name=``,this.source=new ct(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u==`string`?this.colorSpace=u:(Ze(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=u===3001?ce:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case S:e.x-=Math.floor(e.x);break;case C:e.x=e.x<0?0:1;break;case w:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case S:e.y-=Math.floor(e.y);break;case C:e.y=e.y<0?0:1;break;case w:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ze(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?ae:B}set encoding(e){Ze(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?ce:``}};dt.DEFAULT_IMAGE=null,dt.DEFAULT_MAPPING=300,dt.DEFAULT_ANISOTROPY=1;var ft=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pt=class extends ve{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Ze(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?ce:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:O,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new dt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ct(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},mt=class extends pt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ht=class extends dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T,this.minFilter=T,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gt=class extends dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T,this.minFilter=T,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _t.copy(this).projectOnVector(e),this.sub(_t)}reflect(e){return this.sub(_t.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(we(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_t=new K,vt=new G,yt=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xt):xt.fromBufferAttribute(r,t),xt.applyMatrix4(e.matrixWorld),this.expandByPoint(xt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),St.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),St.copy(e.boundingBox)),St.applyMatrix4(e.matrixWorld),this.union(St)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,xt),xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kt),At.subVectors(this.max,kt),Ct.subVectors(e.a,kt),wt.subVectors(e.b,kt),Tt.subVectors(e.c,kt),Et.subVectors(wt,Ct),Dt.subVectors(Tt,wt),Ot.subVectors(Ct,Tt);let t=[0,-Et.z,Et.y,0,-Dt.z,Dt.y,0,-Ot.z,Ot.y,Et.z,0,-Et.x,Dt.z,0,-Dt.x,Ot.z,0,-Ot.x,-Et.y,Et.x,0,-Dt.y,Dt.x,0,-Ot.y,Ot.x,0];return!Mt(t,Ct,wt,Tt,At)||(t=[1,0,0,0,1,0,0,0,1],!Mt(t,Ct,wt,Tt,At))?!1:(jt.crossVectors(Et,Dt),t=[jt.x,jt.y,jt.z],Mt(t,Ct,wt,Tt,At))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bt=[new K,new K,new K,new K,new K,new K,new K,new K],xt=new K,St=new yt,Ct=new K,wt=new K,Tt=new K,Et=new K,Dt=new K,Ot=new K,kt=new K,At=new K,jt=new K,q=new K;function Mt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){q.fromArray(e,a);let o=i.x*Math.abs(q.x)+i.y*Math.abs(q.y)+i.z*Math.abs(q.z),s=t.dot(q),c=n.dot(q),l=r.dot(q);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Nt=new yt,Pt=new K,Ft=new K,It=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Nt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pt.subVectors(e,this.center);let t=Pt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Pt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ft.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pt.copy(e.center).add(Ft)),this.expandByPoint(Pt.copy(e.center).sub(Ft))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Lt=new K,Rt=new K,zt=new K,Bt=new K,Vt=new K,Ht=new K,Ut=new K,Wt=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Lt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Lt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Lt.copy(this.origin).addScaledVector(this.direction,t),Lt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rt.copy(e).add(t).multiplyScalar(.5),zt.copy(t).sub(e).normalize(),Bt.copy(this.origin).sub(Rt);let i=e.distanceTo(t)*.5,a=-this.direction.dot(zt),o=Bt.dot(this.direction),s=-Bt.dot(zt),c=Bt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Rt).addScaledVector(zt,d),f}intersectSphere(e,t){Lt.subVectors(e.center,this.origin);let n=Lt.dot(this.direction),r=Lt.dot(Lt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Lt)!==null}intersectTriangle(e,t,n,r,i){Vt.subVectors(t,e),Ht.subVectors(n,e),Ut.crossVectors(Vt,Ht);let a=this.direction.dot(Ut),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bt.subVectors(this.origin,e);let s=o*this.direction.dot(Ht.crossVectors(Bt,Ht));if(s<0)return null;let c=o*this.direction.dot(Vt.cross(Bt));if(c<0||s+c>a)return null;let l=-o*Bt.dot(Ut);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Kt.setFromMatrixColumn(e,0).length(),i=1/Kt.setFromMatrixColumn(e,1).length(),a=1/Kt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jt,e,Yt)}lookAt(e,t,n){let r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Xt.crossVectors(n,Qt),Xt.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Xt.crossVectors(n,Qt)),Xt.normalize(),Zt.crossVectors(Qt,Xt),r[0]=Xt.x,r[4]=Zt.x,r[8]=Qt.x,r[1]=Xt.y,r[5]=Zt.y,r[9]=Qt.y,r[2]=Xt.z,r[6]=Zt.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Kt.set(r[0],r[1],r[2]).length(),a=Kt.set(r[4],r[5],r[6]).length(),o=Kt.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],qt.copy(this);let s=1/i,c=1/a,l=1/o;return qt.elements[0]*=s,qt.elements[1]*=s,qt.elements[2]*=s,qt.elements[4]*=c,qt.elements[5]*=c,qt.elements[6]*=c,qt.elements[8]*=l,qt.elements[9]*=l,qt.elements[10]*=l,t.setFromRotationMatrix(qt),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=_e){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_e){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kt=new K,qt=new Gt,Jt=new K(0,0,0),Yt=new K(1,1,1),Xt=new K,Zt=new K,Qt=new K,$t=new Gt,en=new G,tn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-we(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(we(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $t.makeRotationFromQuaternion(e),this.setFromRotationMatrix($t,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return en.setFromEuler(this),this.setFromQuaternion(en,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER=`XYZ`;var nn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},rn=0,an=new K,on=new G,sn=new Gt,J=new K,Y=new K,cn=new K,ln=new G,un=new K(1,0,0),dn=new K(0,1,0),fn=new K(0,0,1),pn={type:`added`},mn={type:`removed`},hn=class e extends ve{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=Ce(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new tn,r=new G,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Ge}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return on.setFromAxisAngle(e,t),this.quaternion.multiply(on),this}rotateOnWorldAxis(e,t){return on.setFromAxisAngle(e,t),this.quaternion.premultiply(on),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return an.copy(e).applyQuaternion(this.quaternion),this.position.add(an.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?J.copy(e):J.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Y.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Y,J,this.up):sn.lookAt(J,Y,this.up),this.quaternion.setFromRotationMatrix(sn),r&&(sn.extractRotation(r.matrixWorld),on.setFromRotationMatrix(sn),this.quaternion.premultiply(on.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(pn)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Y,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Y,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};hn.DEFAULT_UP=new K(0,1,0),hn.DEFAULT_MATRIX_AUTO_UPDATE=!0,hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new K,_n=new K,vn=new K,yn=new K,bn=new K,xn=new K,Sn=new K,Cn=new K,wn=new K,Tn=new K,En=!1,Dn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gn.subVectors(r,t),_n.subVectors(n,t),vn.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(_n),s=gn.dot(vn),c=_n.dot(_n),l=_n.dot(vn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yn)!==null&&yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getUV(e,t,n,r,i,a,o,s){return En===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),En=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yn.x),s.addScaledVector(a,yn.y),s.addScaledVector(o,yn.z),s)}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),_n.subVectors(e,t),gn.cross(_n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),gn.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return En===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),En=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bn.subVectors(r,n),xn.subVectors(i,n),Cn.subVectors(e,n);let s=bn.dot(Cn),c=xn.dot(Cn);if(s<=0&&c<=0)return t.copy(n);wn.subVectors(e,r);let l=bn.dot(wn),u=xn.dot(wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(bn,a);Tn.subVectors(e,i);let f=bn.dot(Tn),p=xn.dot(Tn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bn,a).addScaledVector(xn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},An={h:0,s:0,l:0};function jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ce){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=U(e,1),t=we(t,0,1),n=we(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=jn(i,r,e+1/3),this.g=jn(i,r,e),this.b=jn(i,r,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=ce){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ce){let n=On[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rt(e.r),this.g=rt(e.g),this.b=rt(e.b),this}copyLinearToSRGB(e){return this.r=it(e.r),this.g=it(e.g),this.b=it(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ce){return nt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(we(Mn.r*255,0,255))*65536+Math.round(we(Mn.g*255,0,255))*256+Math.round(we(Mn.b*255,0,255))}getHexString(e=ce){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,i=Mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ce){nt.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(An);let n=De(kn.h,An.h,t),r=De(kn.s,An.s,t),i=De(kn.l,An.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new X;X.NAMES=On;var Nn=0,Pn=class extends ve{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nn++}),this.uuid=Ce(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=me,this.stencilZFail=me,this.stencilZPass=me,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Fn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},In=Ln();function Ln(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Rn(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=we(e,-65504,65504),In.floatView[0]=e;let t=In.uint32View[0],n=t>>23&511;return In.baseTable[n]+((t&8388607)>>In.shiftTable[n])}function zn(e){let t=e>>10;return In.uint32View[0]=In.mantissaTable[In.offsetTable[t]+(e&1023)]+In.exponentTable[t],In.floatView[0]}var Bn={toHalfFloat:Rn,fromHalfFloat:zn},Vn=new K,Hn=new W,Un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=he,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=N,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix3(e),this.setXY(t,Hn.x,Hn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=He(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ue(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=He(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=He(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=He(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=He(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ue(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array),r=Ue(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ue(t,this.array),n=Ue(n,this.array),r=Ue(r,this.array),i=Ue(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Wn=class extends Un{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Gn=class extends Un{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends Un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kn=0,qn=new Gt,Jn=new hn,Yn=new K,Xn=new yt,Zn=new yt,Qn=new K,$n=class e extends ve{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kn++}),this.uuid=Ce(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(qe(e)?Gn:Wn)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ge().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Jn.lookAt(e),Jn.updateMatrix(),this.applyMatrix4(Jn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new Z(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Xn.setFromBufferAttribute(n),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Zn.setFromBufferAttribute(n),this.morphTargetsRelative?(Qn.addVectors(Xn.min,Zn.min),Xn.expandByPoint(Qn),Qn.addVectors(Xn.max,Zn.max),Xn.expandByPoint(Qn)):(Xn.expandByPoint(Zn.min),Xn.expandByPoint(Zn.max))}Xn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Qn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Qn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Qn.fromBufferAttribute(a,t),o&&(Yn.fromBufferAttribute(e,t),Qn.add(Yn)),r=Math.max(r,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Un(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new K,l[e]=new K;let u=new K,d=new K,f=new K,p=new W,m=new W,h=new W,g=new K,_=new K;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new K,x=new K,S=new K,C=new K;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Un(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Un(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=new Gt,tr=new Wt,nr=new It,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new K,lr=new W,ur=new W,dr=new W,fr=new K,pr=new K,mr=new K,hr=new K,gr=new K,_r=class extends hn{constructor(e=new $n,t=new Fn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){cr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(sr.fromBufferAttribute(s,e),a?cr.addScaledVector(sr,r):cr.addScaledVector(sr.sub(t),r))}t.add(cr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),tr.copy(e.ray).recast(e.near),!(nr.containsPoint(tr.origin)===!1&&(tr.intersectSphere(nr,rr)===null||tr.origin.distanceToSquared(rr)>(e.far-e.near)**2))&&(er.copy(i).invert(),tr.copy(e.ray).applyMatrix4(er),(n.boundingBox===null||tr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=yr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=yr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=yr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=yr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;gr.copy(s),gr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(gr);return l<n.near||l>n.far?null:{distance:l,point:gr.clone(),object:e}}function yr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ir),e.getVertexPosition(c,ar),e.getVertexPosition(l,or);let u=vr(e,t,n,r,ir,ar,or,hr);if(u){i&&(lr.fromBufferAttribute(i,s),ur.fromBufferAttribute(i,c),dr.fromBufferAttribute(i,l),u.uv=Dn.getInterpolation(hr,ir,ar,or,lr,ur,dr,new W)),a&&(lr.fromBufferAttribute(a,s),ur.fromBufferAttribute(a,c),dr.fromBufferAttribute(a,l),u.uv1=Dn.getInterpolation(hr,ir,ar,or,lr,ur,dr,new W),u.uv2=u.uv1),o&&(fr.fromBufferAttribute(o,s),pr.fromBufferAttribute(o,c),mr.fromBufferAttribute(o,l),u.normal=Dn.getInterpolation(hr,ir,ar,or,fr,pr,mr,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new K,materialIndex:0};Dn.getNormal(ir,ar,or,e.normal),u.face=e}return u}var br=class e extends $n{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Sr(e){let t={};for(let n=0;n<e.length;n++){let r=xr(e[n]);for(let e in r)t[e]=r[e]}return t}function Cr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wr(e){return e.getRenderTarget()===null?e.outputColorSpace:nt.workingColorSpace}var Tr={clone:xr,merge:Sr},Er=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Or=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Er,this.fragmentShader=Dr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=Cr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kr=class extends hn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=_e}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ar=class extends kr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Se*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Se*2*Math.atan(Math.tan(xe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Mr=1,Nr=class extends hn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ar(jr,Mr,e,t);r.layers=this.layers,this.add(r);let i=new Ar(jr,Mr,e,t);i.layers=this.layers,this.add(i);let a=new Ar(jr,Mr,e,t);a.layers=this.layers,this.add(a);let o=new Ar(jr,Mr,e,t);o.layers=this.layers,this.add(o);let s=new Ar(jr,Mr,e,t);s.layers=this.layers,this.add(s);let c=new Ar(jr,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pr=class extends dt{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fr=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Ze(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?ce:``),this.texture=new Pr(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?O:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new br(5,5,5),i=new Or({name:`CubemapFromEquirect`,uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _r(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=O),new Nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ir=new K,Lr=new K,Rr=new Ge,zr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ir),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new It,Vr=new K,Hr=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_e){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Vr.x=r.normal.x>0?e.max.x:e.min.x,Vr.y=r.normal.y>0?e.max.y:e.min.y,Vr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ur(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wr(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer();e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback();let c;if(i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}function o(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)}function s(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))}function c(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}return{get:o,remove:s,update:c}}var Gr=class e extends $n{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Kr={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},qr={basic:{uniforms:Sr([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Kr.meshbasic_vert,fragmentShader:Kr.meshbasic_frag},lambert:{uniforms:Sr([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Kr.meshlambert_vert,fragmentShader:Kr.meshlambert_frag},phong:{uniforms:Sr([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30}}]),vertexShader:Kr.meshphong_vert,fragmentShader:Kr.meshphong_frag},standard:{uniforms:Sr([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kr.meshphysical_vert,fragmentShader:Kr.meshphysical_frag},toon:{uniforms:Sr([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Kr.meshtoon_vert,fragmentShader:Kr.meshtoon_frag},matcap:{uniforms:Sr([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Kr.meshmatcap_vert,fragmentShader:Kr.meshmatcap_frag},points:{uniforms:Sr([Q.points,Q.fog]),vertexShader:Kr.points_vert,fragmentShader:Kr.points_frag},dashed:{uniforms:Sr([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kr.linedashed_vert,fragmentShader:Kr.linedashed_frag},depth:{uniforms:Sr([Q.common,Q.displacementmap]),vertexShader:Kr.depth_vert,fragmentShader:Kr.depth_frag},normal:{uniforms:Sr([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Kr.meshnormal_vert,fragmentShader:Kr.meshnormal_frag},sprite:{uniforms:Sr([Q.sprite,Q.fog]),vertexShader:Kr.sprite_vert,fragmentShader:Kr.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kr.background_vert,fragmentShader:Kr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Kr.backgroundCube_vert,fragmentShader:Kr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kr.cube_vert,fragmentShader:Kr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kr.equirect_vert,fragmentShader:Kr.equirect_frag},distanceRGBA:{uniforms:Sr([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kr.distanceRGBA_vert,fragmentShader:Kr.distanceRGBA_frag},shadow:{uniforms:Sr([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Kr.shadow_vert,fragmentShader:Kr.shadow_frag}};qr.physical={uniforms:Sr([qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Kr.meshphysical_vert,fragmentShader:Kr.meshphysical_frag};var Jr={r:0,b:0,g:0};function Yr(e,t,n,r,i,a,o){let s=new X(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(a,m){let g=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:t).get(_)),_===null?h(s,c):_&&_.isColor&&(h(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new _r(new br(1,1,1),new Or({name:`BackgroundCubeMaterial`,uniforms:xr(qr.backgroundCube.uniforms),vertexShader:qr.backgroundCube.vertexShader,fragmentShader:qr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=nt.getTransfer(_.colorSpace)!==fe,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new _r(new Gr(2,2),new Or({name:`BackgroundMaterial`,uniforms:xr(qr.background.uniforms),vertexShader:qr.background.vertexShader,fragmentShader:qr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=nt.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}function h(t,n){t.getRGB(Jr,wr(e)),r.buffers.color.setClear(Jr.r,Jr.g,Jr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:m}}function Xr(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=g(null),l=c,u=!1;function d(t,r,i,a,s){let c=!1;if(o){let e=h(a,i,r);l!==e&&(l=e,p(l.object)),c=_(t,a,i,s),c&&v(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,w(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function p(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function m(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function h(e,t,n){let r=n.wireframe===!0,i=s[e.id];i===void 0&&(i={},s[e.id]=i);let a=i[t.id];a===void 0&&(a={},i[t.id]=a);let o=a[r];return o===void 0&&(o=g(f()),a[r]=o),o}function g(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function _(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function v(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function y(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function b(e){x(e,0)}function x(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function S(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function C(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function w(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;y();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)x(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)x(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}S()}function T(){O();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e]}}function E(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e.id]}function D(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)m(r[e].object),delete r[e];delete n[e.id]}}function O(){k(),u=!0,l!==c&&(l=c,p(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:b,disableUnusedAttributes:S}}function Zr(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}function s(t,r){e.drawArrays(a,t,r),n.update(r,a,1)}function c(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)}function l(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.render=s,this.renderInstances=c,this.renderMultiDraw=l}function Qr(e,t,n){let r;function i(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,s=n.precision===void 0?`highp`:n.precision,c=a(s);c!==s&&(console.warn(`THREE.WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=o||t.has(`WEBGL_draw_buffers`),u=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||t.has(`OES_texture_float`),x=y&&b,S=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:a,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:x,maxSamples:S}}function $r(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function ei(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new Fr(a.height/2);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var ti=class extends kr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ni=4,ri=[.125,.215,.35,.446,.526,.582],ii=20,ai=new ti,oi=new X,si=null,ci=0,li=0,ui=(1+Math.sqrt(5))/2,di=1/ui,fi=[new K(1,1,1),new K(-1,1,1),new K(1,1,-1),new K(-1,1,-1),new K(0,ui,di),new K(0,ui,-di),new K(di,0,ui),new K(-di,0,ui),new K(ui,di,0),new K(-ui,di,0)],pi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){si=this._renderer.getRenderTarget(),ci=this._renderer.getActiveCubeFace(),li=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(si,ci,li),e.scissorTest=!1,gi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),si=this._renderer.getRenderTarget(),ci=this._renderer.getActiveCubeFace(),li=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:O,minFilter:O,generateMipmaps:!1,type:P,format:ee,colorSpace:le,depthBuffer:!1},r=hi(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hi(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mi(r)),this._blurMaterial=_i(r,e,t)}return r}_compileMaterial(e){let t=new _r(this._lodPlanes[0],e);this._renderer.compile(t,ai)}_sceneToCubeUV(e,t,n,r){let i=new Ar(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(oi),s.toneMapping=0,s.autoClear=!1;let u=new Fn({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new _r(new br,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(oi),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;gi(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yi()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vi());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new _r(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;gi(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ai)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=fi[(t-1)%fi.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new _r(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ii;m>ii&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ii}`);let h=[],g=0;for(let e=0;e<ii;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];gi(t,3*v*(r>_-ni?r-_+ni:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,ai)}};function mi(e){let t=[],n=[],r=[],i=e,a=e-ni+1+ri.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-ni?s=ri[o-e+ni-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new $n;h.setAttribute(`position`,new Un(f,3)),h.setAttribute(`uv`,new Un(p,2)),h.setAttribute(`faceIndex`,new Un(m,1)),t.push(h),i>ni&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function hi(e,t,n){let r=new mt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gi(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _i(e,t,n){let r=new Float32Array(ii),i=new K(0,1,0);return new Or({name:`SphericalGaussianBlur`,defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bi(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vi(){return new Or({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bi(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yi(){return new Or({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bi(){return`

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
	`}function xi(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let i=t.get(r);return n===null&&(n=new pi(e)),i=s?n.fromEquirectangular(r,i):n.fromCubemap(r,i),t.set(r,i),i.texture}if(t.has(r))return t.get(r).texture;{let o=r.image;if(s&&o&&o.height>0||c&&o&&i(o)){n===null&&(n=new pi(e));let i=s?n.fromEquirectangular(r):n.fromCubemap(r);return t.set(r,i),r.addEventListener(`dispose`,a),i.texture}return null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Si(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ci(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(qe(n)?Gn:Wn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function wi(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}let s,c;function l(e){s=e.type,c=e.bytesPerElement}function u(t,r){e.drawElements(a,r,s,t*c),n.update(r,a,1)}function d(r,o,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,o,s,r*c,l),n.update(o,a,l)}function f(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t]/c,r[t]);else{o.multiDrawElementsWEBGL(a,r,0,s,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function Ti(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ei(e,t){return e[0]-t[0]}function Di(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Oi(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new ft,s=[];for(let e=0;e<8;e++)s[e]=[e,0];function c(c,l,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],d=l.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=l.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*i),g=new ht(h,p,m,i);g.type=N,g.needsUpdate=!0;let _=f*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=d[t],l=p*m*4*t;for(let t=0;t<i.count;t++){let c=t*_;e===!0&&(o.fromBufferAttribute(i,t),h[l+c+0]=o.x,h[l+c+1]=o.y,h[l+c+2]=o.z,h[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),h[l+c+4]=o.x,h[l+c+5]=o.y,h[l+c+6]=o.z,h[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),h[l+c+8]=o.x,h[l+c+9]=o.y,h[l+c+10]=o.z,h[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:g,size:new W(p,m)},a.set(l,s);function v(){g.dispose(),a.delete(l),l.removeEventListener(`dispose`,v)}l.addEventListener(`dispose`,v)}let c=0;for(let e=0;e<d.length;e++)c+=d[e];let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,d),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=d===void 0?0:d.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=d[e]}n.sort(Di);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(Ei);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}return{update:c}}function ki(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Ai=class extends dt{constructor(e,t,n,r,i,a,o,s,c,l){if(l=l===void 0?te:l,l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=M),n===void 0&&l===1027&&(n=F),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?T:o,this.minFilter=s===void 0?T:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ji=new dt,Mi=new Ai(1,1);Mi.compareFunction=515;var Ni=new ht,Pi=new gt,Fi=new Pr,Ii=[],Li=[],Ri=new Float32Array(16),zi=new Float32Array(9),Bi=new Float32Array(4);function Vi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ii[i];if(a===void 0&&(a=new Float32Array(i),Ii[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hi(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ui(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wi(e,t){let n=Li[t];n===void 0&&(n=new Int32Array(t),Li[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ki(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hi(n,t))return;e.uniform2fv(this.addr,t),Ui(n,t)}}function qi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hi(n,t))return;e.uniform3fv(this.addr,t),Ui(n,t)}}function Ji(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hi(n,t))return;e.uniform4fv(this.addr,t),Ui(n,t)}}function Yi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hi(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ui(n,t)}else{if(Hi(n,r))return;Bi.set(r),e.uniformMatrix2fv(this.addr,!1,Bi),Ui(n,r)}}function Xi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hi(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ui(n,t)}else{if(Hi(n,r))return;zi.set(r),e.uniformMatrix3fv(this.addr,!1,zi),Ui(n,r)}}function Zi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hi(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ui(n,t)}else{if(Hi(n,r))return;Ri.set(r),e.uniformMatrix4fv(this.addr,!1,Ri),Ui(n,r)}}function Qi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hi(n,t))return;e.uniform2iv(this.addr,t),Ui(n,t)}}function ea(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hi(n,t))return;e.uniform3iv(this.addr,t),Ui(n,t)}}function ta(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hi(n,t))return;e.uniform4iv(this.addr,t),Ui(n,t)}}function na(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hi(n,t))return;e.uniform2uiv(this.addr,t),Ui(n,t)}}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hi(n,t))return;e.uniform3uiv(this.addr,t),Ui(n,t)}}function aa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hi(n,t))return;e.uniform4uiv(this.addr,t),Ui(n,t)}}function oa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?Mi:ji;n.setTexture2D(t||a,i)}function sa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pi,i)}function ca(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Fi,i)}function la(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ni,i)}function ua(e){switch(e){case 5126:return Gi;case 35664:return Ki;case 35665:return qi;case 35666:return Ji;case 35674:return Yi;case 35675:return Xi;case 35676:return Zi;case 5124:case 35670:return Qi;case 35667:case 35671:return $i;case 35668:case 35672:return ea;case 35669:case 35673:return ta;case 5125:return na;case 36294:return ra;case 36295:return ia;case 36296:return aa;case 35678:case 36198:case 36298:case 36306:case 35682:return oa;case 35679:case 36299:case 36307:return sa;case 35680:case 36300:case 36308:case 36293:return ca;case 36289:case 36303:case 36311:case 36292:return la}}function da(e,t){e.uniform1fv(this.addr,t)}function fa(e,t){let n=Vi(t,this.size,2);e.uniform2fv(this.addr,n)}function pa(e,t){let n=Vi(t,this.size,3);e.uniform3fv(this.addr,n)}function ma(e,t){let n=Vi(t,this.size,4);e.uniform4fv(this.addr,n)}function ha(e,t){let n=Vi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ga(e,t){let n=Vi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _a(e,t){let n=Vi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function va(e,t){e.uniform1iv(this.addr,t)}function ya(e,t){e.uniform2iv(this.addr,t)}function ba(e,t){e.uniform3iv(this.addr,t)}function xa(e,t){e.uniform4iv(this.addr,t)}function Sa(e,t){e.uniform1uiv(this.addr,t)}function Ca(e,t){e.uniform2uiv(this.addr,t)}function wa(e,t){e.uniform3uiv(this.addr,t)}function Ta(e,t){e.uniform4uiv(this.addr,t)}function Ea(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||ji,a[e])}function Da(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pi,a[e])}function Oa(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Fi,a[e])}function ka(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ni,a[e])}function Aa(e){switch(e){case 5126:return da;case 35664:return fa;case 35665:return pa;case 35666:return ma;case 35674:return ha;case 35675:return ga;case 35676:return _a;case 5124:case 35670:return va;case 35667:case 35671:return ya;case 35668:case 35672:return ba;case 35669:case 35673:return xa;case 5125:return Sa;case 36294:return Ca;case 36295:return wa;case 36296:return Ta;case 35678:case 36198:case 36298:case 36306:case 35682:return Ea;case 35679:case 36299:case 36307:return Da;case 35680:case 36300:case 36308:case 36293:return Oa;case 36289:case 36303:case 36311:case 36292:return ka}}var ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ua(t.type)}},Ma=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Aa(t.type)}},Na=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pa=/(\w+)(\])?(\[|\.)?/g;function Fa(e,t){e.seq.push(t),e.map[t.id]=t}function Ia(e,t,n){let r=e.name,i=r.length;for(Pa.lastIndex=0;;){let a=Pa.exec(r),o=Pa.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fa(n,l===void 0?new ja(s,e,t):new Ma(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Na(s),Fa(n,e)),n=e}}}var La=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ia(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ra(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var za=37297,Ba=0;function Va(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function Ha(e){let t=nt.getPrimaries(nt.workingColorSpace),n=nt.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case le:case V:return[r,`LinearTransferOETF`];case ce:case ue:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function Ua(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Va(e.getShaderSource(t),r)}return i}function Wa(e,t){let n=Ha(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Ga(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Ka(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(Xa).join(`
`)}function qa(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``].filter(Xa).join(`
`)}function Ja(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ya(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Xa(e){return e!==``}function Za(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qa(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $a=/^[ \t]*#include +<([\w\d./]+)>/gm;function eo(e){return e.replace($a,no)}var to=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function no(e,t){let n=Kr[t];if(n===void 0){let e=to.get(t);if(e!==void 0)n=Kr[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return eo(n)}var ro=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function io(e){return e.replace(ro,ao)}function ao(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function oo(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function so(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function co(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function lo(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function uo(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function fo(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function po(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=so(n),l=co(n),u=lo(n),d=uo(n),f=fo(n),p=n.isWebGL2?``:Ka(n),m=qa(n),h=Ja(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Xa).join(`
`),_.length>0&&(_+=`
`),v=[p,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(Xa).join(`
`),v.length>0&&(v+=`
`)):(_=[oo(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Xa).join(`
`),v=[p,oo(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Kr.tonemapping_pars_fragment,n.toneMapping===0?``:Ga(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Kr.colorspace_pars_fragment,Wa(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Xa).join(`
`)),o=eo(o),o=Za(o,n),o=Qa(o,n),s=eo(s),s=Za(s,n),s=Qa(s,n),o=io(o),s=io(s),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=Ra(i,i.VERTEX_SHADER,b),C=Ra(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g).trim(),r=i.getShaderInfoLog(S).trim(),a=i.getShaderInfoLog(C).trim(),o=!0,s=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=Ua(i,S,`vertex`),t=Ua(i,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:a,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new La(i,g),E=Ya(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,za)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ba++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var mo=0,ho=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new go(e),t.set(e,n)),n}},go=class{constructor(e){this.id=mo++,this.code=e,this.usedTimes=0}};function _o(e,t,n,r,i,a,o){let s=new nn,c=new ho,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}function g(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=qr[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,P=!!a.map,F=!!a.matcap,ee=!!x,te=!!a.aoMap,ne=!!a.lightMap,I=!!a.bumpMap,re=!!a.normalMap,L=!!a.displacementMap,R=!!a.emissiveMap,z=!!a.metalnessMap,ie=!!a.roughnessMap,B=a.anisotropy>0,ae=a.clearcoat>0,oe=a.iridescence>0,se=a.sheen>0,ce=a.transmission>0,ue=B&&!!a.anisotropyMap,V=ae&&!!a.clearcoatMap,de=ae&&!!a.clearcoatNormalMap,fe=ae&&!!a.clearcoatRoughnessMap,pe=oe&&!!a.iridescenceMap,me=oe&&!!a.iridescenceThicknessMap,he=se&&!!a.sheenColorMap,ge=se&&!!a.sheenRoughnessMap,H=!!a.specularMap,_e=!!a.specularColorMap,ve=!!a.specularIntensityMap,ye=ce&&!!a.transmissionMap,be=ce&&!!a.thicknessMap,xe=!!a.gradientMap,Se=!!a.alphaMap,Ce=a.alphaTest>0,we=!!a.alphaHash,U=!!a.extensions,Te=!!y.attributes.uv1,Ee=!!y.attributes.uv2,De=!!y.attributes.uv3,Oe=0;return a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,instancing:M,instancingColor:M&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:le,map:P,matcap:F,envMap:ee,envMapMode:ee&&x.mapping,envMapCubeUVHeight:S,aoMap:te,lightMap:ne,bumpMap:I,normalMap:re,displacementMap:f&&L,emissiveMap:R,normalMapObjectSpace:re&&a.normalMapType===1,normalMapTangentSpace:re&&a.normalMapType===0,metalnessMap:z,roughnessMap:ie,anisotropy:B,anisotropyMap:ue,clearcoat:ae,clearcoatMap:V,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,iridescence:oe,iridescenceMap:pe,iridescenceThicknessMap:me,sheen:se,sheenColorMap:he,sheenRoughnessMap:ge,specularMap:H,specularColorMap:_e,specularIntensityMap:ve,transmission:ce,transmissionMap:ye,thicknessMap:be,gradientMap:xe,opaque:a.transparent===!1&&a.blending===1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:te&&h(a.aoMap.channel),lightMapUv:ne&&h(a.lightMap.channel),bumpMapUv:I&&h(a.bumpMap.channel),normalMapUv:re&&h(a.normalMap.channel),displacementMapUv:L&&h(a.displacementMap.channel),emissiveMapUv:R&&h(a.emissiveMap.channel),metalnessMapUv:z&&h(a.metalnessMap.channel),roughnessMapUv:ie&&h(a.roughnessMap.channel),anisotropyMapUv:ue&&h(a.anisotropyMap.channel),clearcoatMapUv:V&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:de&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:he&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ge&&h(a.sheenRoughnessMap.channel),specularMapUv:H&&h(a.specularMap.channel),specularColorMapUv:_e&&h(a.specularColorMap.channel),specularIntensityMapUv:ve&&h(a.specularIntensityMap.channel),transmissionMapUv:ye&&h(a.transmissionMap.channel),thicknessMapUv:be&&h(a.thicknessMap.channel),alphaMapUv:Se&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(re||B),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:Te,vertexUv2s:Ee,vertexUv3s:De,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(P||Se),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,useLegacyLights:e._useLegacyLights,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&nt.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:U&&a.extensions.derivatives===!0,extensionFragDepth:U&&a.extensions.fragDepth===!0,extensionDrawBuffers:U&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:U&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:U&&a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=qr[t];n=Tr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new po(e,n,t,a),l.push(r)),r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function vo(){let e=new WeakMap;function t(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function n(t){e.delete(t)}function r(t,n,r){e.get(t)[n]=r}function i(){e=new WeakMap}return{get:t,remove:n,update:r,dispose:i}}function yo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xo(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||yo),r.length>1&&r.sort(t||bo),i.length>1&&i.sort(t||bo)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function So(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new xo,e.set(t,[i])):n>=r.length?(i=new xo,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Co(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new K,color:new X};break;case`SpotLight`:n={position:new K,direction:new K,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function wo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var To=0;function Eo(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Do(e,t){let n=new Co,r=wo(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new K);let a=new K,o=new Gt,s=new Gt;function c(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(Eo);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Q.LTC_FLOAT_1,i.rectAreaLTC2=Q.LTC_FLOAT_2):(i.rectAreaLTC1=Q.LTC_HALF_1,i.rectAreaLTC2=Q.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Q.LTC_FLOAT_1,i.rectAreaLTC2=Q.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=Q.LTC_HALF_1,i.rectAreaLTC2=Q.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=To++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:c,setupView:l,state:i}}function Oo(e,t){let n=new Do(e,t),r=[],i=[];function a(){r.length=0,i.length=0}function o(e){r.push(e)}function s(e){i.push(e)}function c(e){n.setup(r,e)}function l(e){n.setupView(r,e)}return{init:a,state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ko(e,t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new Oo(e,t),n.set(r,[o])):i>=a.length?(o=new Oo(e,t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var Ao=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=oe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Mo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,No=`uniform sampler2D shadow_pass;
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
}`;function Po(e,t,n){let r=new Hr,i=new W,a=new W,o=new ft,s=new Ao({depthPacking:se}),c=new jo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Mo,fragmentShader:No}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new $n;m.setAttribute(`position`,new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new _r(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:T,magFilter:T};d.map!==null&&d.map.dispose(),d.map=new mt(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new mt(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fo(e,t,n){let r=n.isWebGL2;function i(){let t=!1,n=new ft,r=null,i=new ft(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function a(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?B(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}}function o(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let s=new i,c=new a,l=new o,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new X(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(ee)[1]),P=F>=1);let te=null,ne={},I=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),L=new ft().fromArray(I),R=new ft().fromArray(re);function z(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let ie={};ie[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(ie[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),B(e.DEPTH_TEST),c.setFunc(3),fe(!1),pe(1),B(e.CULL_FACE),V(0);function B(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function ae(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function oe(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n)),!0)}function se(r,i){let a=h,o=!1;if(r){if(a=m.get(i),a===void 0&&(a=[],m.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))}function ce(t){return g!==t&&(e.useProgram(t),g=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)le[103]=e.MIN,le[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(le[103]=e.MIN_EXT,le[104]=e.MAX_EXT)}let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function V(t,n,r,i,a,o,s,c,l,u){if(t===0){_===!0&&(ae(e.BLEND),_=!1);return}if(_===!1&&(B(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}return}a=a||n,o=o||r,s=s||i,(n!==y||a!==S)&&(e.blendEquationSeparate(le[n],le[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function de(t,n){t.side===2?ae(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?V(0):V(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),c.setFunc(t.depthFunc),c.setTest(t.depthTest),c.setMask(t.depthWrite),s.setMask(t.colorWrite);let i=t.stencilWrite;l.setTest(i),i&&(l.setMask(t.stencilWriteMask),l.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),l.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function pe(t){t===0?ae(e.CULL_FACE):(B(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function me(t){t!==A&&(P&&e.lineWidth(t),A=t)}function he(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(e.polygonOffset(n,r),j=n,M=r)):ae(e.POLYGON_OFFSET_FILL)}function ge(t){t?B(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function H(t){t===void 0&&(t=e.TEXTURE0+N-1),te!==t&&(e.activeTexture(t),te=t)}function _e(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+N-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function ve(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function U(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))}function ke(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function Ae(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function je(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},te=null,ne={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new X(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:B,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:V,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:H,bindTexture:_e,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:Ee,texImage3D:De,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:U,texStorage3D:Te,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:Oe,viewport:ke,reset:Me}}function Io(e,t,n,r,i,a,o){let s=i.isWebGL2,c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):Je(`canvas`)}function h(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?Be:Math.floor,a=r(i*e.width),o=r(i*e.height);d===void 0&&(d=m(a,o));let s=n?m(a,o):d;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function g(e){return Re(e.width)&&Re(e.height)}function _(e){return s?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}function v(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function y(t){e.generateMipmap(t)}function b(n,r,i,a,o=!1){if(s===!1)return r;if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c=r;if(r===e.RED&&(i===e.FLOAT&&(c=e.R32F),i===e.HALF_FLOAT&&(c=e.R16F),i===e.UNSIGNED_BYTE&&(c=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.R8UI),i===e.UNSIGNED_SHORT&&(c=e.R16UI),i===e.UNSIGNED_INT&&(c=e.R32UI),i===e.BYTE&&(c=e.R8I),i===e.SHORT&&(c=e.R16I),i===e.INT&&(c=e.R32I)),r===e.RG&&(i===e.FLOAT&&(c=e.RG32F),i===e.HALF_FLOAT&&(c=e.RG16F),i===e.UNSIGNED_BYTE&&(c=e.RG8)),r===e.RGBA){let t=o?de:nt.getTransfer(a);i===e.FLOAT&&(c=e.RGBA32F),i===e.HALF_FLOAT&&(c=e.RGBA16F),i===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),c}function x(e,t,n){return v(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(t){return t===1003||t===1004||t===1005?e.NEAREST:e.LINEAR}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),ee(t),t.isVideoTexture&&u.delete(t)}function P(e){let t=e.target;t.removeEventListener(`dispose`,P),ne(t)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=t.texture,i=r.get(t),a=r.get(n);if(a.__webglTexture!==void 0&&(e.deleteTexture(a.__webglTexture),o.memory.textures--),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(i.__webglFramebuffer[t]))for(let n=0;n<i.__webglFramebuffer[t].length;n++)e.deleteFramebuffer(i.__webglFramebuffer[t][n]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer[t])}else{if(Array.isArray(i.__webglFramebuffer))for(let t=0;t<i.__webglFramebuffer.length;t++)e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);if(i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer),i.__webglMultisampledFramebuffer&&e.deleteFramebuffer(i.__webglMultisampledFramebuffer),i.__webglColorRenderbuffer)for(let t=0;t<i.__webglColorRenderbuffer.length;t++)i.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);i.__webglDepthRenderbuffer&&e.deleteRenderbuffer(i.__webglDepthRenderbuffer)}if(t.isWebGLMultipleRenderTargets)for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture&&(e.deleteTexture(i.__webglTexture),o.memory.textures--),r.remove(n[t])}r.remove(n),r.remove(t)}let I=0;function re(){I=0}function L(){let e=I;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),I+=1,e}function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function z(t,i){let a=r.get(t);if(t.isVideoTexture&&Ce(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{V(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){V(a,t,i);return}n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){V(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){fe(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[S]:e.REPEAT,[C]:e.CLAMP_TO_EDGE,[w]:e.MIRRORED_REPEAT},se={[T]:e.NEAREST,[E]:e.NEAREST_MIPMAP_NEAREST,[D]:e.NEAREST_MIPMAP_LINEAR,[O]:e.LINEAR,[k]:e.LINEAR_MIPMAP_NEAREST,[A]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a,o){if(o?(e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter])):(e.texParameteri(n,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(n,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(a.wrapS!==1001||a.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),e.texParameteri(n,e.TEXTURE_MAG_FILTER,j(a.magFilter)),e.texParameteri(n,e.TEXTURE_MIN_FILTER,j(a.minFilter)),a.minFilter!==1003&&a.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){let o=t.get(`EXT_texture_filter_anisotropic`);if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1||s===!1&&a.type===1016&&t.has(`OES_texture_half_float_linear`)===!1)return;(a.anisotropy>1||r.get(a).__currentAnisotropy)&&(e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy)}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=R(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function V(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=ue(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){n.activeTexture(e.TEXTURE0+c);let t=nt.getPrimaries(nt.workingColorSpace),r=o.colorSpace===``?null:nt.getPrimaries(o.colorSpace),p=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=_(o)&&g(o.image)===!1,S=h(o.image,m,!1,i.maxTextureSize);S=we(o,S);let C=g(S)||s,w=a.convert(o.format,o.colorSpace),T=a.convert(o.type),E=b(o.internalFormat,w,T,o.colorSpace,o.isVideoTexture);le(l,o,C);let D,O=o.mipmaps,k=s&&o.isVideoTexture!==!0&&E!==36196,A=f.__version===void 0||u===!0,j=x(o,S,C);if(o.isDepthTexture)E=e.DEPTH_COMPONENT,s?E=o.type===1015?e.DEPTH_COMPONENT32F:o.type===1014?e.DEPTH_COMPONENT24:o.type===1020?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:o.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),o.format===1026&&E===e.DEPTH_COMPONENT&&o.type!==1012&&o.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),o.type=M,T=a.convert(o.type)),o.format===1027&&E===e.DEPTH_COMPONENT&&(E=e.DEPTH_STENCIL,o.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),o.type=F,T=a.convert(o.type))),A&&(k?n.texStorage2D(e.TEXTURE_2D,1,E,S.width,S.height):n.texImage2D(e.TEXTURE_2D,0,E,S.width,S.height,0,w,T,null));else if(o.isDataTexture){if(O.length>0&&C){k&&A&&n.texStorage2D(e.TEXTURE_2D,j,E,O[0].width,O[0].height);for(let t=0,r=O.length;t<r;t++)D=O[t],k?n.texSubImage2D(e.TEXTURE_2D,t,0,0,D.width,D.height,w,T,D.data):n.texImage2D(e.TEXTURE_2D,t,E,D.width,D.height,0,w,T,D.data);o.generateMipmaps=!1}else k?(A&&n.texStorage2D(e.TEXTURE_2D,j,E,S.width,S.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,w,T,S.data)):n.texImage2D(e.TEXTURE_2D,0,E,S.width,S.height,0,w,T,S.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){k&&A&&n.texStorage3D(e.TEXTURE_2D_ARRAY,j,E,O[0].width,O[0].height,S.depth);for(let t=0,r=O.length;t<r;t++)D=O[t],o.format===1023?k?n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,D.width,D.height,S.depth,w,T,D.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,E,D.width,D.height,S.depth,0,w,T,D.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):k?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,D.width,D.height,S.depth,w,D.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,E,D.width,D.height,S.depth,0,D.data,0,0)}else{k&&A&&n.texStorage2D(e.TEXTURE_2D,j,E,O[0].width,O[0].height);for(let t=0,r=O.length;t<r;t++)D=O[t],o.format===1023?k?n.texSubImage2D(e.TEXTURE_2D,t,0,0,D.width,D.height,w,T,D.data):n.texImage2D(e.TEXTURE_2D,t,E,D.width,D.height,0,w,T,D.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):k?n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,D.width,D.height,w,D.data):n.compressedTexImage2D(e.TEXTURE_2D,t,E,D.width,D.height,0,D.data)}}else if(o.isDataArrayTexture)k?(A&&n.texStorage3D(e.TEXTURE_2D_ARRAY,j,E,S.width,S.height,S.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,w,T,S.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,E,S.width,S.height,S.depth,0,w,T,S.data);else if(o.isData3DTexture)k?(A&&n.texStorage3D(e.TEXTURE_3D,j,E,S.width,S.height,S.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,w,T,S.data)):n.texImage3D(e.TEXTURE_3D,0,E,S.width,S.height,S.depth,0,w,T,S.data);else if(o.isFramebufferTexture){if(A){if(k)n.texStorage2D(e.TEXTURE_2D,j,E,S.width,S.height);else{let t=S.width,r=S.height;for(let i=0;i<j;i++)n.texImage2D(e.TEXTURE_2D,i,E,t,r,0,w,T,null),t>>=1,r>>=1}}}else if(O.length>0&&C){k&&A&&n.texStorage2D(e.TEXTURE_2D,j,E,O[0].width,O[0].height);for(let t=0,r=O.length;t<r;t++)D=O[t],k?n.texSubImage2D(e.TEXTURE_2D,t,0,0,w,T,D):n.texImage2D(e.TEXTURE_2D,t,E,w,T,D);o.generateMipmaps=!1}else k?(A&&n.texStorage2D(e.TEXTURE_2D,j,E,S.width,S.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,w,T,S)):n.texImage2D(e.TEXTURE_2D,0,E,w,T,S);v(o,C)&&y(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,c){if(o.image.length!==6)return;let l=ue(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=nt.getPrimaries(nt.workingColorSpace),r=o.colorSpace===``?null:nt.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,_=[];for(let e=0;e<6;e++)!p&&!m?_[e]=h(o.image[e],!1,!0,i.maxCubemapSize):_[e]=m?o.image[e].image:o.image[e],_[e]=we(o,_[e]);let S=_[0],C=g(S)||s,w=a.convert(o.format,o.colorSpace),T=a.convert(o.type),E=b(o.internalFormat,w,T,o.colorSpace),D=s&&o.isVideoTexture!==!0,O=d.__version===void 0||l===!0,k=x(o,S,C);le(e.TEXTURE_CUBE_MAP,o,C);let A;if(p){D&&O&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,S.width,S.height);for(let t=0;t<6;t++){A=_[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,w,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,i.width,i.height,0,w,T,i.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):D?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,w,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,i.width,i.height,0,i.data)}}}else{A=o.mipmaps,D&&O&&(A.length>0&&k++,n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,_[0].width,_[0].height));for(let t=0;t<6;t++)if(m){D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_[t].width,_[t].height,w,T,_[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,_[t].width,_[t].height,0,w,T,_[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,w,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,i.width,i.height,0,w,T,i.data)}}else{D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,w,T,_[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,w,T,_[t]);for(let r=0;r<A.length;r++){let i=A[r];D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,w,T,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,w,T,i.image[t])}}}v(o,C)&&y(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.colorSpace);if(!r.get(i).__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer&&!n.stencilBuffer){let i=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(r||Se(n)){let t=n.depthTexture;t&&t.isDepthTexture&&(t.type===1015?i=e.DEPTH_COMPONENT32F:t.type===1014&&(i=e.DEPTH_COMPONENT24));let r=xe(n);Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,r,i,n.width,n.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,n.width,n.height)}else e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(n.depthBuffer&&n.stencilBuffer){let i=xe(n);r&&Se(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=n.isWebGLMultipleRenderTargets===!0?n.texture:[n.texture];for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,s,l,o.colorSpace),d=xe(n);r&&Se(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);(!r.get(i.depthTexture).__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),z(i.depthTexture,0);let a=r.get(i.depthTexture).__webglTexture,o=xe(i);if(i.depthTexture.format===1026)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0);else if(i.depthTexture.format===1027)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0);else throw Error(`Unknown depthTexture format`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);he(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)}function ve(t){let c=t.texture,l=r.get(t),u=r.get(c);t.addEventListener(`dispose`,P),t.isWebGLMultipleRenderTargets!==!0&&(u.__webglTexture===void 0&&(u.__webglTexture=e.createTexture()),u.__version=c.version,o.memory.textures++);let d=t.isWebGLCubeRenderTarget===!0,f=t.isWebGLMultipleRenderTargets===!0,p=g(t)||s;if(d){l.__webglFramebuffer=[];for(let t=0;t<6;t++)if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer[t]=[];for(let n=0;n<c.mipmaps.length;n++)l.__webglFramebuffer[t][n]=e.createFramebuffer()}else l.__webglFramebuffer[t]=e.createFramebuffer()}else{if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer=[];for(let t=0;t<c.mipmaps.length;t++)l.__webglFramebuffer[t]=e.createFramebuffer()}else l.__webglFramebuffer=e.createFramebuffer();if(f){if(i.drawBuffers){let n=t.texture;for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(s&&t.samples>0&&Se(t)===!1){let r=f?c:[c];l.__webglMultisampledFramebuffer=e.createFramebuffer(),l.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let i=r[n];l.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let o=a.convert(i.format,i.colorSpace),s=a.convert(i.type),c=b(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,l.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(l.__webglDepthRenderbuffer=e.createRenderbuffer(),me(l.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d){n.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),le(e.TEXTURE_CUBE_MAP,c,p);for(let n=0;n<6;n++)if(s&&c.mipmaps&&c.mipmaps.length>0)for(let r=0;r<c.mipmaps.length;r++)pe(l.__webglFramebuffer[n][r],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);v(c,p)&&y(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(f){let i=t.texture;for(let a=0,o=i.length;a<o;a++){let o=i[a],s=r.get(o);n.bindTexture(e.TEXTURE_2D,s.__webglTexture),le(e.TEXTURE_2D,o,p),pe(l.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,0),v(o,p)&&y(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s?r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),n.bindTexture(r,u.__webglTexture),le(r,c,p),s&&c.mipmaps&&c.mipmaps.length>0)for(let n=0;n<c.mipmaps.length;n++)pe(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,r,n);else pe(l.__webglFramebuffer,t,c,e.COLOR_ATTACHMENT0,r,0);v(c,p)&&y(r),n.unbindTexture()}t.depthBuffer&&ge(t)}function ye(t){let i=g(t)||s,a=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let o=0,s=a.length;o<s;o++){let s=a[o];if(v(s,i)){let i=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,a=r.get(s).__webglTexture;n.bindTexture(i,a),y(i),n.unbindTexture()}}}function be(t){if(s&&t.samples>0&&Se(t)===!1){let i=t.isWebGLMultipleRenderTargets?t.texture:[t.texture],a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=[],u=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,d=r.get(t),f=t.isWebGLMultipleRenderTargets===!0;if(f)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,d.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let n=0;n<i.length;n++){c.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&c.push(u);let p=d.__ignoreDepthValues!==void 0&&d.__ignoreDepthValues;if(p===!1&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),f&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d.__webglColorRenderbuffer[n]),p===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[u]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[u])),f){let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,c)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),f)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglMultisampledFramebuffer)}}function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return s&&e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function we(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||r!==`srgb-linear`&&r!==``&&(nt.getTransfer(r)===`srgb`?s===!1?t.has(`EXT_sRGB`)===!0&&i===1023?(e.format=H,e.minFilter=O,e.generateMipmaps=!1):n=ot.sRGBToLinear(n):(i!==1023||a!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,r)),n}this.allocateTextureUnit=L,this.resetTextureUnits=re,this.setTexture2D=z,this.setTexture2DArray=ie,this.setTexture3D=B,this.setTextureCube=ae,this.rebindTextures=_e,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Se}function Lo(e,t,n){let r=n.isWebGL2;function i(n,i=``){let a,o=nt.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`),a===null?null:a.HALF_FLOAT_OES);if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return a=t.get(`EXT_sRGB`),a===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return a=t.get(`WEBGL_compressed_texture_etc1`),a===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`),a===null?null:a.UNSIGNED_INT_24_8_WEBGL):e[n]===void 0?null:e[n]}return{convert:i}}var Ro=class extends Ar{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zo=class extends hn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Bo={type:`move`},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ho=class extends ve{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=t.getContextAttributes(),h=null,g=null,_=[],v=[],y=new W,b=null,x=new Ar;x.layers.enable(1),x.viewport=new ft;let S=new Ar;S.layers.enable(2),S.viewport=new ft;let C=[x,S],w=new Ro;w.layers.enable(1),w.layers.enable(2);let T=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=_[e];return t===void 0&&(t=new Vo,_[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=_[e];return t===void 0&&(t=new Vo,_[e]=t),t.getGripSpace()},this.getHand=function(e){let t=_[e];return t===void 0&&(t=new Vo,_[e]=t),t.getHandSpace()};function D(e){let t=v.indexOf(e.inputSource);if(t===-1)return;let n=_[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function O(){r.removeEventListener(`select`,D),r.removeEventListener(`selectstart`,D),r.removeEventListener(`selectend`,D),r.removeEventListener(`squeeze`,D),r.removeEventListener(`squeezestart`,D),r.removeEventListener(`squeezeend`,D),r.removeEventListener(`end`,O),r.removeEventListener(`inputsourceschange`,k);for(let e=0;e<_.length;e++){let t=v[e];t!==null&&(v[e]=null,_[e].disconnect(t))}T=null,E=null,e.setRenderTarget(h),f=null,d=null,u=null,r=null,g=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(h=e.getRenderTarget(),r.addEventListener(`select`,D),r.addEventListener(`selectstart`,D),r.addEventListener(`selectend`,D),r.addEventListener(`squeeze`,D),r.addEventListener(`squeezestart`,D),r.addEventListener(`squeezeend`,D),r.addEventListener(`end`,O),r.addEventListener(`inputsourceschange`,k),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new mt(f.framebufferWidth,f.framebufferHeight,{format:ee,type:j,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,a=null,o=null;m.depth&&(o=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=m.stencil?ne:te,a=m.stencil?F:M);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new mt(d.textureWidth,d.textureHeight,{format:ee,type:j,depthTexture:new Ai(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let c=e.properties.get(g);c.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function k(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=v.indexOf(n);r>=0&&(v[r]=null,_[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=v.indexOf(n);if(r===-1){for(let e=0;e<_.length;e++)if(e>=v.length){v.push(n),r=e;break}else if(v[e]===null){v[e]=n,r=e;break}if(r===-1)break}let i=_[r];i&&i.connect(n)}}let A=new K,N=new K;function P(e,t,n){A.setFromMatrixPosition(t.matrixWorld),N.setFromMatrixPosition(n.matrixWorld);let r=A.distanceTo(N),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;w.near=S.near=x.near=e.near,w.far=S.far=x.far=e.far,(T!==w.near||E!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,E=w.far);let t=e.parent,n=w.cameras;I(w,t);for(let e=0;e<n.length;e++)I(n[e],t);n.length===2?P(w,x,S):w.projectionMatrix.copy(x.projectionMatrix),re(e,w,t)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Se*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)};let L=null;function R(t,r){if(l=r.getViewerPose(c||a),p=r,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let n=!1;t.length!==w.cameras.length&&(w.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(g,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(g))}let o=C[r];o===void 0&&(o=new Ar,o.layers.enable(r),o.viewport=new ft,C[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(w.matrix.copy(o.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),n===!0&&w.cameras.push(o)}}for(let e=0;e<_.length;e++){let t=v[e],n=_[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}L&&L(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),p=null}let z=new Ur;z.setAnimationLoop(R),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}};function Uo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,wr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wo(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16;o!==0&&16-o<a.boundary&&(n+=16-o),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Go=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;d=n===null?a:n.getContextAttributes().alpha;let f=new Uint32Array(4),p=new Int32Array(4),m=null,h=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ce,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let v=this,y=!1,b=0,x=0,S=null,C=-1,w=null,T=new ft,E=new ft,D=null,O=new X(0),k=0,M=t.width,N=t.height,F=1,ee=null,te=null,ne=new ft(0,0,M,N),I=new ft(0,0,M,N),re=!1,L=new Hr,R=!1,z=!1,ie=null,B=new Gt,ae=new W,oe=new K,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ue(){return S===null?F:1}let V=n;function de(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r160`),t.addEventListener(`webglcontextlost`,Ie,!1),t.addEventListener(`webglcontextrestored`,Le,!1),t.addEventListener(`webglcontextcreationerror`,Re,!1),V===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(v.isWebGL1Renderer===!0&&t.shift(),V=de(t,e),V===null)throw de(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&V instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let fe,pe,me,he,ge,H,_e,ve,ye,be,xe,Se,Ce,we,U,Te,Ee,De,Oe,ke,Ae,je,Me,Ne;function Pe(){fe=new Si(V),pe=new Qr(V,fe,e),fe.init(pe),je=new Lo(V,fe,pe),me=new Fo(V,fe,pe),he=new Ti(V),ge=new vo,H=new Io(V,fe,me,ge,pe,je,he),_e=new ei(v),ve=new xi(v),ye=new Wr(V,pe),Me=new Xr(V,fe,ye,pe),be=new Ci(V,ye,he,Me),xe=new ki(V,be,ye,he),Oe=new Oi(V,pe,H),Te=new $r(ge),Se=new _o(v,_e,ve,fe,pe,Me,Te),Ce=new Uo(v,ge),we=new So,U=new ko(fe,pe),De=new Yr(v,_e,ve,me,xe,d,s),Ee=new Po(v,xe,pe),Ne=new Wo(V,he,pe,me),ke=new Zr(V,fe,he,pe),Ae=new wi(V,fe,he,pe),he.programs=Se.programs,v.capabilities=pe,v.extensions=fe,v.properties=ge,v.renderLists=we,v.shadowMap=Ee,v.state=me,v.info=he}Pe();let Fe=new Ho(v,V);this.xr=Fe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&(F=e,this.setSize(M,N,!1))},this.getSize=function(e){return e.set(M,N)},this.setSize=function(e,n,r=!0){if(Fe.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}M=e,N=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(M*F,N*F).floor()},this.setDrawingBufferSize=function(e,n,r){M=e,N=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(T)},this.getViewport=function(e){return e.copy(ne)},this.setViewport=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),me.viewport(T.copy(ne).multiplyScalar(F).floor())},this.getScissor=function(e){return e.copy(I)},this.setScissor=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),me.scissor(E.copy(I).multiplyScalar(F).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(e){me.setScissorTest(re=e)},this.setOpaqueSort=function(e){ee=e},this.setTransparentSort=function(e){te=e},this.getClearColor=function(e){return e.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(S!==null){let t=S.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=S.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=De.getClearColor(),r=De.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(f[0]=i,f[1]=a,f[2]=o,f[3]=r,V.clearBufferuiv(V.COLOR,0,f)):(p[0]=i,p[1]=a,p[2]=o,p[3]=r,V.clearBufferiv(V.COLOR,0,p))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ie,!1),t.removeEventListener(`webglcontextrestored`,Le,!1),t.removeEventListener(`webglcontextcreationerror`,Re,!1),we.dispose(),U.dispose(),ge.dispose(),_e.dispose(),ve.dispose(),xe.dispose(),Me.dispose(),Ne.dispose(),Se.dispose(),Fe.dispose(),Fe.removeEventListener(`sessionstart`,Ke),Fe.removeEventListener(`sessionend`,qe),ie&&(ie.dispose(),ie=null),Je.stop()};function Ie(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),y=!0}function Le(){console.log(`THREE.WebGLRenderer: Context Restored.`),y=!1;let e=he.autoReset,t=Ee.enabled,n=Ee.autoUpdate,r=Ee.needsUpdate,i=Ee.type;Pe(),he.autoReset=e,Ee.enabled=t,Ee.autoUpdate=n,Ee.needsUpdate=r,Ee.type=i}function Re(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ze(e){let t=e.target;t.removeEventListener(`dispose`,ze),Ve(t)}function Ve(e){He(e),ge.remove(e)}function He(e){let t=ge.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=se);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=it(e,t,n,r,i);me.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Me.setup(i,r,s,n,c);let h,g=ke;if(c!==null&&(h=ye.get(c),g=Ae,g.setIndex(h)),i.isMesh)r.wireframe===!0?(me.setLineWidth(r.wireframeLinewidth*ue()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),me.setLineWidth(e*ue()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ue(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tt(e,t,n),e.side=0,e.needsUpdate=!0,tt(e,t,n),e.side=2):tt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),h=U.get(n),h.init(),_.push(h),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),h.setupLights(v._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ue(a,n,e),r.add(a)}else Ue(t,n,e),r.add(t)}}),_.pop(),h=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){ge.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let We=null;function Ge(e){We&&We(e)}function Ke(){Je.stop()}function qe(){Je.start()}let Je=new Ur;Je.setAnimationLoop(Ge),typeof self<`u`&&Je.setContext(self),this.setAnimationLoop=function(e){We=e,Fe.setAnimationLoop(e),e===null?Je.stop():Je.start()},Fe.addEventListener(`sessionstart`,Ke),Fe.addEventListener(`sessionend`,qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(y===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(t),t=Fe.getCamera()),e.isScene===!0&&e.onBeforeRender(v,e,t,S),h=U.get(e,_.length),h.init(),_.push(h),B.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),L.setFromProjectionMatrix(B),z=this.localClippingEnabled,R=Te.init(this.clippingPlanes,z),m=we.get(e,g.length),m.init(),g.push(m),Xe(e,t,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ee,te),this.info.render.frame++,R===!0&&Te.beginShadows();let n=h.state.shadowsArray;if(Ee.render(n,e,t),R===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),De.render(m,e),h.setupLights(v._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];Ze(m,e,r,r.viewport)}}else Ze(m,e,t);S!==null&&(H.updateMultisampleRenderTarget(S),H.updateRenderTargetMipmap(S)),e.isScene===!0&&e.onAfterRender(v,e,t),Me.resetDefaultState(),C=-1,w=null,_.pop(),h=_.length>0?_[_.length-1]:null,g.pop(),m=g.length>0?g[g.length-1]:null};function Xe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)h.pushLight(e),e.castShadow&&h.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||L.intersectsSprite(e)){r&&oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(B);let t=xe.update(e),i=e.material;i.visible&&m.push(e,t,i,n,oe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||L.intersectsObject(e))){let t=xe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),oe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),oe.copy(e.boundingSphere.center)),oe.applyMatrix4(e.matrixWorld).applyMatrix4(B)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&m.push(e,t,s,n,oe.z,o)}}else i.visible&&m.push(e,t,i,n,oe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Xe(i[e],t,n,r)}function Ze(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;h.setupLightsView(n),R===!0&&Te.setGlobalState(v.clippingPlanes,n),a.length>0&&Qe(i,a,t,n),r&&me.viewport(T.copy(r)),i.length>0&&$e(i,t,n),a.length>0&&$e(a,t,n),o.length>0&&$e(o,t,n),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Qe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=pe.isWebGL2;ie===null&&(ie=new mt(1,1,{generateMipmaps:!0,type:fe.has(`EXT_color_buffer_half_float`)?P:j,minFilter:A,samples:i?4:0})),v.getDrawingBufferSize(ae),i?ie.setSize(ae.x,ae.y):ie.setSize(Be(ae.x),Be(ae.y));let a=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(O),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear();let o=v.toneMapping;v.toneMapping=0,$e(e,n,r),H.updateMultisampleRenderTarget(ie),H.updateRenderTargetMipmap(ie);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,et(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(H.updateMultisampleRenderTarget(ie),H.updateRenderTargetMipmap(ie)),v.setRenderTarget(a),v.setClearColor(O,k),v.toneMapping=o}function $e(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&et(o,t,n,s,c,l)}}function et(e,t,n,r,i,a){e.onBeforeRender(v,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(v,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=2):v.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(v,t,n,r,i,a)}function tt(e,t,n){t.isScene!==!0&&(t=se);let r=ge.get(e),i=h.state.lights,a=h.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ve:_e).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,ze),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return rt(e,s),u}else s.uniforms=Se.getUniforms(e),e.onBuild(n,s,v),e.onBeforeCompile(s,v),u=Se.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Te.uniform),rt(e,s),r.needsLights=ot(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=La.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rt(e,t){let n=ge.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function it(e,t,n,r,i){t.isScene!==!0&&(t=se),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:le,c=(r.isMeshStandardMaterial?ve:_e).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(m=v.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,y=ge.get(r),b=h.state.lights;if(R===!0&&(z===!0||e!==w)){let t=e===w&&r.id===C;Te.setState(r,e,t)}let x=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===s?i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null?x=!0:y.envMap===c?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Te.numPlanes||y.numIntersection!==Te.numIntersection)?x=!0:y.vertexAlphas===l&&y.vertexTangents===u&&y.morphTargets===d&&y.morphNormals===f&&y.morphColors===p&&y.toneMapping===m?pe.isWebGL2===!0&&y.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=r.version);let T=y.currentProgram;x===!0&&(T=tt(r,t,i));let E=!1,D=!1,O=!1,k=T.getUniforms(),A=y.uniforms;if(me.useProgram(T.program)&&(E=!0,D=!0,O=!0),r.id!==C&&(C=r.id,D=!0),E||w!==e){k.setValue(V,`projectionMatrix`,e.projectionMatrix),k.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(V,oe.setFromMatrixPosition(e.matrixWorld)),pe.logarithmicDepthBuffer&&k.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),w!==e&&(w=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(V,i,`bindMatrix`),k.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(pe.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(V,`boneTexture`,e.boneTexture,H)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(k.setOptional(V,i,`batchingTexture`),k.setValue(V,`batchingTexture`,i._matricesTexture,H));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0&&pe.isWebGL2===!0)&&Oe.update(i,n,T),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(V,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),D&&(k.setValue(V,`toneMappingExposure`,v.toneMappingExposure),y.needsLights&&at(A,O),a&&r.fog===!0&&Ce.refreshFogUniforms(A,a),Ce.refreshMaterialUniforms(A,r,F,N,ie),La.upload(V,nt(y),A,H)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(La.upload(V,nt(y),A,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(V,`center`,i.center),k.setValue(V,`modelViewMatrix`,i.modelViewMatrix),k.setValue(V,`normalMatrix`,i.normalMatrix),k.setValue(V,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(pe.isWebGL2){let n=e[t];Ne.update(n,T),Ne.bind(n,T)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return T}function at(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(e,t,n){ge.get(e.texture).__webglTexture=t,ge.get(e.depthTexture).__webglTexture=n;let r=ge.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||fe.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=ge.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){S=e,b=t,x=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=ge.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?H.setupRenderTarget(e):s.__hasExternalTextures&&H.rebindTextures(e,ge.get(e.texture).__webglTexture,ge.get(e.depthTexture).__webglTexture):(me.bindFramebuffer(V.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=ge.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=pe.isWebGL2&&e.samples>0&&H.useMultisampledRTT(e)===!1?ge.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,T.copy(e.viewport),E.copy(e.scissor),D=e.scissorTest}else T.copy(ne).multiplyScalar(F).floor(),E.copy(I).multiplyScalar(F).floor(),D=re;if(me.bindFramebuffer(V.FRAMEBUFFER,i)&&pe.drawBuffers&&r&&me.drawBuffers(e,i),me.viewport(T),me.scissor(E),me.setScissorTest(D),a){let r=ge.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=ge.get(e.texture),i=t||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}C=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=ge.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){me.bindFramebuffer(V.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&je.convert(s)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(fe.has(`EXT_color_buffer_half_float`)||pe.isWebGL2&&fe.has(`EXT_color_buffer_float`));if(c!==1009&&je.convert(c)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(pe.isWebGL2||fe.has(`OES_texture_float`)||fe.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,je.convert(s),je.convert(c),a)}finally{let e=S===null?null:ge.get(S).__webglFramebuffer;me.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);H.setTexture2D(t,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,e.x,e.y,i,a),me.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=je.convert(n.format),s=je.convert(n.type);H.setTexture2D(n,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,n.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(v.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=je.convert(r.format),l=je.convert(r.type),u;if(r.isData3DTexture)H.setTexture3D(r,0),u=V.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)H.setTexture2DArray(r,0),u=V.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,r.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,r.unpackAlignment);let d=V.getParameter(V.UNPACK_ROW_LENGTH),f=V.getParameter(V.UNPACK_IMAGE_HEIGHT),p=V.getParameter(V.UNPACK_SKIP_PIXELS),m=V.getParameter(V.UNPACK_SKIP_ROWS),h=V.getParameter(V.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,g.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,g.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,e.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,e.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?V.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),V.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):V.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),V.pixelStorei(V.UNPACK_ROW_LENGTH,d),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,f),V.pixelStorei(V.UNPACK_SKIP_PIXELS,p),V.pixelStorei(V.UNPACK_SKIP_ROWS,m),V.pixelStorei(V.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&V.generateMipmap(u),me.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),me.unbindTexture()},this.resetState=function(){b=0,x=0,S=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _e}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=nt.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?ae:B}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?ce:le}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},Ko=class extends Go{};Ko.prototype.isWebGL1Renderer=!0;var qo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new X(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Jo=class extends hn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Yo=new K,Xo=new ft,Zo=new ft,Qo=new K,$o=new Gt,es=new K,ts=new It,ns=new Gt,rs=new Wt,is=class extends _r{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=x,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yt),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,es),this.boundingBox.expandByPoint(es)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new It),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,es),this.boundingSphere.expandByPoint(es)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(r),e.ray.intersectsSphere(ts)!==!1&&(ns.copy(r).invert(),rs.copy(e.ray).applyMatrix4(ns),(this.boundingBox===null||rs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Xo.fromBufferAttribute(r.attributes.skinIndex,e),Zo.fromBufferAttribute(r.attributes.skinWeight,e),Yo.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=Zo.getComponent(e);if(r!==0){let i=Xo.getComponent(e);$o.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Qo.copy(Yo).applyMatrix4($o),r)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn(`THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151.`),this.applyBoneTransform(e,t)}},as=class extends hn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},os=class extends dt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=T,l=T,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ss=new Gt,cs=new Gt,ls=class e{constructor(e=[],t=[]){this.uuid=Ce(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Gt;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:cs;ss.multiplyMatrices(i,t[r]),ss.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new os(t,e,e,ee,N);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new as),this.bones.push(i),this.boneInverses.push(new Gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},us=class extends Un{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new Gt,fs=new Gt,ps=[],ms=new yt,hs=new Gt,gs=new _r,_s=new It,vs=class extends _r{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),ms.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(ms)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new It),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),_s.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ds),fs.multiplyMatrices(n,ds),gs.matrixWorld=fs,gs.raycast(e,ps);for(let e=0,n=ps.length;e<n;e++){let n=ps[e];n.instanceId=i,n.object=this,t.push(n)}ps.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},ys=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bs=new K,xs=new K,Ss=new Gt,Cs=new Wt,ws=new It,Ts=class extends hn{constructor(e=new $n,t=new ys){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bs.fromBufferAttribute(t,e-1),xs.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bs.distanceTo(xs);e.setAttribute(`lineDistance`,new Z(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),ws.radius+=i,e.ray.intersectsSphere(ws)===!1)return;Ss.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Ss);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new K,l=new K,u=new K,d=new K,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),Cs.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),Cs.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},Es=new K,Ds=new K,Os=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Es.fromBufferAttribute(t,e),Ds.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Es.distanceTo(Ds);e.setAttribute(`lineDistance`,new Z(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ks=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As=new Gt,js=new Wt,Ms=new It,Ns=new K,Ps=class extends hn{constructor(e=new $n,t=new ks){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(r),Ms.radius+=i,e.ray.intersectsSphere(Ms)===!1)return;As.copy(r).invert(),js.copy(e.ray).applyMatrix4(As);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ns.fromBufferAttribute(l,n),Fs(Ns,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ns.fromBufferAttribute(l,a),Fs(Ns,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Fs(e,t,n,r,i,a,o){let s=js.distanceSqToPoint(e);if(s<n){let n=new K;js.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,object:o})}}var Is=class extends dt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new K,r=[],i=[],a=[],o=new K,s=new Gt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(we(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(we(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rs=class extends Ls{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let n=t||new W,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zs=class extends Rs{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Bs(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Vs=new K,Hs=new Bs,Us=new Bs,Ws=new Bs,Gs=class extends Ls{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Vs.subVectors(r[0],r[1]).add(r[0]),c=Vs);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Vs.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Vs),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Hs.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Us.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ws.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Hs.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Us.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ws.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Hs.calc(s),Us.calc(s),Ws.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ks(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function qs(e,t){let n=1-e;return n*n*t}function Js(e,t){return 2*(1-e)*e*t}function Ys(e,t){return e*e*t}function Xs(e,t,n,r){return qs(e,t)+Js(e,n)+Ys(e,r)}function Zs(e,t){let n=1-e;return n*n*n*t}function Qs(e,t){let n=1-e;return 3*n*n*e*t}function $s(e,t){return 3*(1-e)*e*e*t}function ec(e,t){return e*e*e*t}function tc(e,t,n,r,i){return Zs(e,t)+Qs(e,n)+$s(e,r)+ec(e,i)}var nc=class extends Ls{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(tc(e,r.x,i.x,a.x,o.x),tc(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Ls{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(tc(e,r.x,i.x,a.x,o.x),tc(e,r.y,i.y,a.y,o.y),tc(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Ls{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Ls{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Ls{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Xs(e,r.x,i.x,a.x),Xs(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Ls{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Xs(e,r.x,i.x,a.x),Xs(e,r.y,i.y,a.y),Xs(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ks(o,s.x,c.x,l.x,u.x),Ks(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:zs,CatmullRomCurve3:Gs,CubicBezierCurve:nc,CubicBezierCurve3:rc,EllipseCurve:Rs,LineCurve:ic,LineCurve3:ac,QuadraticBezierCurve:oc,QuadraticBezierCurve3:sc,SplineCurve:cc}),uc=class extends Ls{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new lc[n.type]().fromJSON(n))}return this}},dc=class extends uc{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ic(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new oc(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nc(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cc([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Rs(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fc=class e extends $n{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`normal`,new Z(o,3)),this.setAttribute(`uv`,new Z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pc=class e extends $n{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mc=class e extends pc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hc=class e extends $n{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},gc=class extends dc{constructor(e){super(e),this.uuid=Ce(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dc().fromJSON(n))}return this}},_c={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vc(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=Tc(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return bc(a,o,n,s,c,p,0),o}};function vc(e,t,n,r,i){let a,o;if(i===Jc(e,t,n,r)>0)for(a=t;a<n;a+=r)o=Gc(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=Gc(a,e[a],e[a+1],o);return o&&Lc(o,o.next)&&(Kc(o),o=o.next),o}function yc(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Lc(n,n.next)||Ic(n.prev,n,n.next)===0)){if(Kc(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ac(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;){if(c=e.prev,l=e.next,a?Sc(e,r,i,a):xc(e)){t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),Kc(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=Cc(yc(e),t,n),bc(e,t,n,r,i,a,2)):o===2&&wc(e,t,n,r,i,a):bc(yc(e),t,n,r,i,a,1);break}}}function xc(e){let t=e.prev,n=e,r=e.next;if(Ic(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Pc(i,s,a,c,o,l,m.x,m.y)&&Ic(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sc(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ic(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=Mc(p,m,t,n,r),v=Mc(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pc(s,u,c,d,l,f,y.x,y.y)&&Ic(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pc(s,u,c,d,l,f,b.x,b.y)&&Ic(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pc(s,u,c,d,l,f,y.x,y.y)&&Ic(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pc(s,u,c,d,l,f,b.x,b.y)&&Ic(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cc(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!Lc(i,a)&&Rc(i,r,r.next,a)&&Hc(i,a)&&Hc(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),Kc(r),Kc(r.next),r=e=a),r=r.next}while(r!==e);return yc(r)}function wc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Fc(o,e)){let s=Wc(o,e);o=yc(o,o.next),s=yc(s,s.next),bc(o,t,n,r,i,a,0),bc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tc(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=vc(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(Nc(l));for(i.sort(Ec),a=0;a<i.length;a++)n=Dc(i[a],n);return n}function Ec(e,t){return e.x-t.x}function Dc(e,t){let n=Oc(e,t);if(!n)return t;let r=Wc(n,e);return yc(r,r.next),yc(n,n.next)}function Oc(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&Pc(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),Hc(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&kc(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function kc(e,t){return Ic(e.prev,e,t.prev)<0&&Ic(t.next,e,e.next)<0}function Ac(e,t,n,r){let i=e;do i.z===0&&(i.z=Mc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,jc(i)}function jc(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function Mc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Nc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Pc(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Fc(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Vc(e,t)&&(Hc(e,t)&&Hc(t,e)&&Uc(e,t)&&(Ic(e.prev,e,t.prev)||Ic(e,t.prev,t))||Lc(e,t)&&Ic(e.prev,e,e.next)>0&&Ic(t.prev,t,t.next)>0)}function Ic(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Lc(e,t){return e.x===t.x&&e.y===t.y}function Rc(e,t,n,r){let i=Bc(Ic(e,t,n)),a=Bc(Ic(e,t,r)),o=Bc(Ic(n,r,e)),s=Bc(Ic(n,r,t));return!!(i!==a&&o!==s||i===0&&zc(e,n,t)||a===0&&zc(e,r,t)||o===0&&zc(n,e,r)||s===0&&zc(n,t,r))}function zc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Bc(e){return e>0?1:e<0?-1:0}function Vc(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Rc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Hc(e,t){return Ic(e.prev,e,e.next)<0?Ic(e,t,e.next)>=0&&Ic(e,e.prev,t)>=0:Ic(e,t,e.prev)<0||Ic(e,e.next,t)<0}function Uc(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Wc(e,t){let n=new qc(e.i,e.x,e.y),r=new qc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Gc(e,t,n,r){let i=new qc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Kc(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qc(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Yc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Xc(e),Zc(n,e);let a=e.length;t.forEach(Xc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Zc(n,t[e]);let o=_c.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Xc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Zc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Qc=class e extends $n{constructor(e=new gc([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`uv`,new Z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?$c:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new K,b=new K,x=new K),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Yc.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Yc.isClockWise(t)&&(w[e]=t.reverse())}}let T=Yc.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(E[e],E[n],E[r]);let M=[],N,P=j.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);I(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);I(i.x,i.y,-n)}}}let F=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],P[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),I(x.x,x.y,x.z)):I(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],P[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),I(x.x,x.y,x.z)):I(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);I(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],N[e],r);_?I(i.x,i.y+g[s-1].y,g[s-1].x+n):I(i.x,i.y,c+n)}}}ee(),te();function ee(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<k;e++){let n=T[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];re(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];re(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);L(t+r+n,t+i+n,t+i+a,t+r+a)}}}function I(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);z(o[0]),z(o[1]),z(o[2])}function L(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);z(s[0]),z(s[1]),z(s[3]),z(s[1]),z(s[2]),z(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function z(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return el(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lc[i.type]().fromJSON(i)),new e(r,t.options)}},$c={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function el(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var tl=class e extends $n{constructor(e=new gc([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`normal`,new Z(i,3)),this.setAttribute(`uv`,new Z(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Yc.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Yc.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Yc.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return nl(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function nl(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var rl=class e extends $n{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},il=class e extends hc{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},al=class e extends $n{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new K,u=new K,d=new K;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Z(o,3)),this.setAttribute(`normal`,new Z(s,3)),this.setAttribute(`uv`,new Z(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ol=class e extends $n{constructor(e=new sc(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new W,l=new K,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new lc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},sl=class extends Or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cl=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends cl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ul=class extends Pn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new X(16777215),this.specular=new X(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Pn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new X(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function fl(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ml=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},hl=class extends ml{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case z:i=e,o=2*t-n;break;case ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case z:a=e,s=2*n-t;break;case ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_l=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fl(t,this.TimeBufferType),this.values=fl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fl(e.times,Array),values:fl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case I:t=this.InterpolantFactoryMethodDiscrete;break;case re:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return I;case this.InterpolantFactoryMethodLinear:return re;case this.InterpolantFactoryMethodSmooth:return L}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&pl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vl.prototype.TimeBufferType=Float32Array,vl.prototype.ValueBufferType=Float32Array,vl.prototype.DefaultInterpolation=re;var yl=class extends vl{};yl.prototype.ValueTypeName=`bool`,yl.prototype.ValueBufferType=Array,yl.prototype.DefaultInterpolation=I,yl.prototype.InterpolantFactoryMethodLinear=void 0,yl.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends vl{};bl.prototype.ValueTypeName=`color`;var xl=class extends vl{};xl.prototype.ValueTypeName=`number`;var Sl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)G.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cl=class extends vl{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Cl.prototype.ValueTypeName=`quaternion`,Cl.prototype.DefaultInterpolation=re,Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends vl{};wl.prototype.ValueTypeName=`string`,wl.prototype.ValueBufferType=Array,wl.prototype.DefaultInterpolation=I,wl.prototype.InterpolantFactoryMethodLinear=void 0,wl.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends vl{};Tl.prototype.ValueTypeName=`vector`;var El={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Dl=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},Ol=class{constructor(e){this.manager=e===void 0?Dl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ol.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var kl={},Al=class extends Error{constructor(e,t){super(e),this.response=t}},jl=class extends Ol{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=El.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(kl[e]!==void 0){kl[e].push({onLoad:t,onProgress:n,onError:r});return}kl[e]=[],kl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=kl[e],r=t.body.getReader(),i=t.headers.get(`Content-Length`)||t.headers.get(`X-File-Size`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}})}}});return new Response(c)}throw new Al(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===void 0)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{El.add(e,t);let n=kl[e];delete kl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=kl[e];if(n===void 0)throw this.manager.itemError(e),t;delete kl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Ml=class extends Ol{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=El.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=Je(`img`);function s(){l(),El.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},Nl=class extends Ol{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new os,o=new jl(this.manager);return o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){if(r!==void 0)r(e);else{console.error(e);return}}n.image===void 0?n.data!==void 0&&(a.image.width=n.width,a.image.height=n.height,a.image.data=n.data):a.image=n.image,a.wrapS=n.wrapS===void 0?C:n.wrapS,a.wrapT=n.wrapT===void 0?C:n.wrapT,a.magFilter=n.magFilter===void 0?O:n.magFilter,a.minFilter=n.minFilter===void 0?O:n.minFilter,a.anisotropy=n.anisotropy===void 0?1:n.anisotropy,n.colorSpace===void 0?n.encoding!==void 0&&(a.encoding=n.encoding):a.colorSpace=n.colorSpace,n.flipY!==void 0&&(a.flipY=n.flipY),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.mipmaps!==void 0&&(a.mipmaps=n.mipmaps,a.minFilter=A),n.mipmapCount===1&&(a.minFilter=O),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),a.needsUpdate=!0,t&&t(a,n)},n,r),a}},Pl=class extends Ol{constructor(e){super(e)}load(e,t,n,r){let i=new dt,a=new Ml(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Fl=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Il=class extends Fl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ll=new Gt,Rl=new K,zl=new K,Bl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rl),zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zl),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vl=class extends Bl{constructor(){super(new ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hl=class extends Fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ul=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Wl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Wl(){return(typeof performance>`u`?Date:performance).now()}var Gl=`\\[\\]\\.:\\/`,Kl=RegExp(`[\\[\\]\\.:\\/]`,`g`),ql=`[^\\[\\]\\.:\\/]`,Jl=`[^`+Gl.replace(`\\.`,``)+`]`,Yl=`((?:WC+[\\/:])*)`.replace(`WC`,ql),Xl=`(WCOD+)?`.replace(`WCOD`,Jl),Zl=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ql),Ql=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ql),$l=RegExp(`^`+Yl+Xl+Zl+Ql+`$`),eu=[`material`,`materials`,`bones`,`map`],tu=class{constructor(e,t,n){let r=n||nu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Kl,``)}static parseTrackName(e){let t=$l.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);eu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nu.Composite=tu,nu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nu.prototype.GetterByBindingType=[nu.prototype._getValue_direct,nu.prototype._getValue_array,nu.prototype._getValue_arrayElement,nu.prototype._getValue_toArray],nu.prototype.SetterByBindingTypeAndVersioning=[[nu.prototype._setValue_direct,nu.prototype._setValue_direct_setNeedsUpdate,nu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nu.prototype._setValue_array,nu.prototype._setValue_array_setNeedsUpdate,nu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nu.prototype._setValue_arrayElement,nu.prototype._setValue_arrayElement_setNeedsUpdate,nu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nu.prototype._setValue_fromArray,nu.prototype._setValue_fromArray_setNeedsUpdate,nu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ru=class{constructor(e,t,n=0,r=1/0){this.ray=new Wt(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new nn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(iu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)au(e[r],this,n,t);return n.sort(iu),n}};function iu(e,t){return e.distance-t.distance}function au(e,t,n,r){if(e.layers.test(t.layers)&&e.raycast(t,n),r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)au(r[e],t,n,!0)}}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`160`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`160`);var ou={schema:1,policy:`posed-angle-material-frame-v1`,enabledFullVersions:[21],enabledParts:[`top`],bindings:[{character:`marc`,part:`top`,signature:`d636288b`,vertexCount:4120,groupCount:4003,groups:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,24,26,27,28,29,30,31,32,33,34,22,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,56,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,78,92,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,8,179,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,223,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,410,413,414,415,416,417,418,419,420,421,421,422,423,424,425,423,426,427,428,429,424,430,431,432,433,434,434,435,436,437,438,439,440,441,442,443,441,444,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,182,608,593,609,610,611,612,613,607,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,452,631,349,632,346,633,359,634,365,635,376,636,386,637,395,428,638,427,639,640,448,641,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840,841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,916,922,923,924,925,926,927,928,929,918,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960,961,962,963,964,965,966,967,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1e3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1007,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,921,1021,1023,1024,1025,1026,1027,422,1028,1029,1030,1031,1032,1033,1034,1034,1035,1036,1037,1038,1039,1040,1038,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1081,1107,1108,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1107,1124,1122,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200,1201,1202,1203,1204,1205,1206,1207,1208,1202,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,209,208,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1238,1248,1246,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,236,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,291,238,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,324,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,390,389,391,392,1407,394,395,396,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1418,1419,1419,1420,1421,1422,1423,1424,1425,1426,1425,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1435,1438,1439,1440,1437,1441,1442,1443,1444,1445,1446,1446,1447,1448,1449,1450,1451,1452,1453,1454,1453,1455,1136,1456,1456,1457,1458,1459,1460,1455,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,626,1635,1636,1637,1638,1639,1365,1640,1364,1641,1376,1642,1383,1643,1394,1644,1404,1645,395,1646,1647,1439,1440,1648,1649,1461,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,652,1661,1662,1663,1664,1665,659,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,674,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,688,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,702,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,716,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,731,746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,766,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,781,782,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,899,1894,1895,1896,1897,1898,1899,906,1900,1019,1901,1902,1903,1904,1905,910,1906,1907,1908,911,912,1909,1910,1911,1912,1913,1914,1915,1909,1916,1912,1917,1918,1915,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1882,1941,1942,1943,1944,1945,1946,1947,1948,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2e3,2001,2002,2003,2004,2005,2006,2007,2008,2009,2007,2010,2011,2012,2013,2014,2015,2016,2014,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2027,2028,2029,2028,1911,2030,2031,2032,2032,2033,2009,2034,2035,2036,2037,2038,2039,2040,2041,2042,2029,2043,1914,2043,2044,2045,2046,1945,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520,2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580,2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640,2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700,2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760,2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820,2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880,2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3e3,3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060,3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120,3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180,3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240,3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300,3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360,3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420,3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480,3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540,3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600,3601,3602,3603,3604,3605,3606,3607,3608,3609,3610,3611,3612,3613,3614,3615,3616,3617,3618,3619,3620,3621,3622,3623,3624,3625,3626,3627,3628,3629,3630,3631,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652,3653,3654,3655,3656,3657,3658,3659,3660,3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3672,3673,3674,3675,3676,3677,3678,3679,3680,3681,3682,3683,3684,3685,3686,3687,3688,3689,3690,3691,3692,3693,3694,3695,3696,3697,3698,3699,3700,3701,3702,3703,3704,3705,3706,3707,3708,3709,3710,3711,3712,3713,3714,3715,3716,3717,3718,3719,3720,3721,3722,3723,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3750,3751,3752,3753,3754,3755,3756,3757,3758,3759,3760,3761,3762,3763,3764,3765,3766,3767,3768,3769,3770,3771,3772,3773,3774,3775,3776,3777,3778,3779,3780,3781,3782,3783,3784,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803,3804,3805,3806,3807,3808,3809,3810,3811,3812,3813,3814,3815,3816,3817,3818,3819,3820,3821,3822,3823,3824,3825,3826,3827,3828,3829,3830,3831,3832,3833,3834,3835,3836,3837,3838,3839,3840,3841,3842,3843,3844,3845,3846,3847,3848,3849,3850,3851,3852,3853,3854,3855,3856,3857,3858,3859,3860,3861,3862,3863,3864,3865,3866,3867,3868,3869,3870,3871,3872,3873,3874,3875,3876,3877,3878,3879,3880,3881,3882,3883,3884,3885,3886,3887,3888,3889,3890,3891,3892,3893,3894,3895,3896,3897,3898,3899,3900,3901,3902,3903,3904,3905,3906,3907,3908,3909,3910,3911,3912,3913,3914,3915,3916,3917,3918,3919,3920,3921,3922,3923,3924,3925,3926,3927,3928,3929,3930,3931,3932,3933,3934,3935,3936,3937,3938,3939,3940,3941,3942,3943,3944,3945,3946,3947,3948,3949,3950,3951,3952,3953,3954,3955,3956,3957,3958,3959,3960,3961,3962,3963,3964,3965,3966,3967,3968,3969,3970,3971,3972,3973,3974,3975,3976,3977,3978,3979,3980,3981,3982,3983,3984,3985,3986,3987,3988,3989,3990,3991,3992,3993,3994,3995,3996,3997,3998,3999,4e3,4001,4002],sourceBlendSHA256:`89326fbaebfcda12d6db130062d43d0446d0423018d724dbb3bdccf9ef3d8d2c`,sourceRimMapSHA256:`f6357c1e654ec45a938541f96100ebb0286ee41144f4b45a0cc9d7cfdf032d42`,rimTriangles:652},{character:`claire`,part:`top`,signature:`8493694b`,vertexCount:4224,groupCount:4097,groups:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,50,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,97,101,100,102,103,104,105,106,107,108,109,110,111,112,113,114,98,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,229,232,233,234,235,236,234,231,237,237,238,239,240,241,242,243,244,245,246,247,248,241,228,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,397,399,400,396,401,402,403,404,405,406,407,408,402,409,410,411,412,413,414,415,416,417,418,411,419,420,421,422,423,424,424,425,426,427,428,428,429,430,431,432,433,434,129,435,436,437,438,439,440,441,442,443,444,445,446,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,130,583,584,585,586,587,588,227,589,590,591,592,593,594,595,596,597,598,599,600,601,602,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,331,623,330,329,624,338,346,357,625,366,626,376,440,627,439,628,629,630,631,632,633,634,635,636,634,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,649,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840,841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,849,868,869,870,871,872,869,873,874,875,876,877,878,879,880,881,882,882,883,884,885,886,887,886,878,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,771,909,910,908,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,856,928,921,929,930,931,932,933,934,929,925,935,936,937,938,939,940,941,942,943,940,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960,959,960,961,962,963,964,965,966,967,968,969,970,971,972,973,974,972,975,976,975,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1e3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1025,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1042,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1208,1213,1214,1215,1216,1217,1218,1216,1219,1220,1221,1222,1223,1224,1167,1225,1226,1227,1206,1228,1229,1230,1229,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,270,204,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,302,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,368,369,370,371,1342,373,1343,376,375,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1371,1373,1374,1375,1375,1373,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1369,1388,1389,1390,1391,1392,1393,1394,1395,1378,1396,1397,1398,1399,1399,1400,1401,1402,1403,1397,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1113,1099,1417,1418,1419,1420,1421,1421,1422,1423,1424,1422,1377,1425,1426,1400,1412,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1115,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1218,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,620,1600,1601,1602,1303,1300,1299,1603,1312,1320,1331,1604,1340,1605,376,1606,1607,1423,1424,1608,1609,1610,1611,1612,1613,1614,1613,1615,1616,1617,1618,1619,1620,1621,1622,1623,644,1624,1625,1626,1627,1628,1629,1627,1630,653,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,668,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,682,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,696,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,710,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,725,740,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,760,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,779,780,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1808,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1835,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1738,1864,1863,1865,1866,912,1867,1868,1869,1870,1871,1872,1873,1874,1875,1873,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1883,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,953,1915,1916,1917,1918,1919,1920,1921,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1601,1942,1943,1944,1939,1942,1945,1946,1947,1924,1948,203,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2e3,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520,2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580,2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640,2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700,2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760,2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820,2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880,2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3e3,3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060,3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120,3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180,3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240,3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300,3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360,3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420,3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480,3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540,3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600,3601,3602,3603,3604,3605,3606,3607,3608,3609,3610,3611,3612,3613,3614,3615,3616,3617,3618,3619,3620,3621,3622,3623,3624,3625,3626,3627,3628,3629,3630,3631,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652,3653,3654,3655,3656,3657,3658,3659,3660,3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3672,3673,3674,3675,3676,3677,3678,3679,3680,3681,3682,3683,3684,3685,3686,3687,3688,3689,3690,3691,3692,3693,3694,3695,3696,3697,3698,3699,3700,3701,3702,3703,3704,3705,3706,3707,3708,3709,3710,3711,3712,3713,3714,3715,3716,3717,3718,3719,3720,3721,3722,3723,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3750,3751,3752,3753,3754,3755,3756,3757,3758,3759,3760,3761,3762,3763,3764,3765,3766,3767,3768,3769,3770,3771,3772,3773,3774,3775,3776,3777,3778,3779,3780,3781,3782,3783,3784,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803,3804,3805,3806,3807,3808,3809,3810,3811,3812,3813,3814,3815,3816,3817,3818,3819,3820,3821,3822,3823,3824,3825,3826,3827,3828,3829,3830,3831,3832,3833,3834,3835,3836,3837,3838,3839,3840,3841,3842,3843,3844,3845,3846,3847,3848,3849,3850,3851,3852,3853,3854,3855,3856,3857,3858,3859,3860,3861,3862,3863,3864,3865,3866,3867,3868,3869,3870,3871,3872,3873,3874,3875,3876,3877,3878,3879,3880,3881,3882,3883,3884,3885,3886,3887,3888,3889,3890,3891,3892,3893,3894,3895,3896,3897,3898,3899,3900,3901,3902,3903,3904,3905,3906,3907,3908,3909,3910,3911,3912,3913,3914,3915,3916,3917,3918,3919,3920,3921,3922,3923,3924,3925,3926,3927,3928,3929,3930,3931,3932,3933,3934,3935,3936,3937,3938,3939,3940,3941,3942,3943,3944,3945,3946,3947,3948,3949,3950,3951,3952,3953,3954,3955,3956,3957,3958,3959,3960,3961,3962,3963,3964,3965,3966,3967,3968,3969,3970,3971,3972,3973,3974,3975,3976,3977,3978,3979,3980,3981,3982,3983,3984,3985,3986,3987,3988,3989,3990,3991,3992,3993,3994,3995,3996,3997,3998,3999,4e3,4001,4002,4003,4004,4005,4006,4007,4008,4009,4010,4011,4012,4013,4014,4015,4016,4017,4018,4019,4020,4021,4022,4023,4024,4025,4026,4027,4028,4029,4030,4031,4032,4033,4034,4035,4036,4037,4038,4039,4040,4041,4042,4043,4044,4045,4046,4047,4048,4049,4050,4051,4052,4053,4054,4055,4056,4057,4058,4059,4060,4061,4062,4063,4064,4065,4066,4067,4068,4069,4070,4071,4072,4073,4074,4075,4076,4077,4078,4079,4080,4081,4082,4083,4084,4085,4086,4087,4088,4089,4090,4091,4092,4093,4094,4095,4096],sourceBlendSHA256:`0b2d5108d8754e0f696673948d2576295103ba2aafd3ff28d8faa8cc2f5388c9`,sourceRimMapSHA256:`8366764d484a4597cec6ede53db5ef2629e4cc9b086462de81b8c094df9e046d`,rimTriangles:716}]},su=class{constructor({positions:e,normal:t,index:n,skinIndex:r,skinWeight:i,normalGroup:a,boneCount:o}){Object.assign(this,{positions:e,normal:t,index:n,skinIndex:r,skinWeight:i,normalGroup:a,boneCount:o}),this.count=e.length/3,this.groups=0;for(let e of a)this.groups=Math.max(this.groups,e+1);this.posedPosition=new Float32Array(e.length),this.poseNormal=Float32Array.from(t),this.bindGeo=new Float64Array(t.length),this.accumulator=new Float64Array(this.groups*3),this.fallback=Float64Array.from(t),this.components=new Float64Array(t.length),this.edgeFrom=new Int32Array(this.groups).fill(-1),this.edgeTo=new Int32Array(this.groups).fill(-1),this.secondFrom=new Int32Array(this.groups).fill(-1),this.secondTo=new Int32Array(this.groups).fill(-1),this.bindTangent=new Float64Array(this.groups*3),this.secondOrientation=new Float64Array(this.groups*2),this.tangentScratch=new Float64Array(3),this.transforms=Array.from({length:o},()=>new Gt),this.bind=new Gt,this.inverse=new Gt,this.bone=new Gt,this.zeroCofactors=0,this.zeroGeometricGroups=0,this.invalidFinalNormals=0,this.tangentFallbacks=0,this.geometric(e,this.bindGeo);let s=new Float64Array(this.groups);this.minimumBindSourceDot=1;let c=(t,n,r=!1)=>{let i=a[t],o=t*3,c=n*3,l=this.bindGeo[o],u=this.bindGeo[o+1],d=this.bindGeo[o+2],f=e[c]-e[o],p=e[c+1]-e[o+1],m=e[c+2]-e[o+2],h=f*l+p*u+m*d;f-=h*l,p-=h*u,m-=h*d;let g=f*f+p*p+m*m;if(r){let e=i*3,t=this.bindTangent[e],n=this.bindTangent[e+1],r=this.bindTangent[e+2],a=p*r-m*n,o=m*t-f*r,s=f*n-p*t;g=a*a+o*o+s*s}g>s[i]&&(s[i]=g,r?(this.secondFrom[i]=t,this.secondTo[i]=n):(this.edgeFrom[i]=t,this.edgeTo[i]=n))};for(let e=0;e<n.length;e+=3)for(let t=0;t<3;t++)c(n[e+t],n[e+(t+1)%3]),c(n[e+t],n[e+(t+2)%3]);for(let t=0;t<this.groups;t++){let n=this.edgeFrom[t],r=this.edgeTo[t],i=n;i<0&&(i=a.indexOf(t),n=i,r=i);let o=i*3,s=this.bindGeo[o],c=this.bindGeo[o+1],l=this.bindGeo[o+2],u=this.tangent(e,n,r,s,c,l);this.bindTangent.set(u,t*3)}s.fill(0);for(let e=0;e<n.length;e+=3)for(let t=0;t<3;t++)c(n[e+t],n[e+(t+1)%3],!0),c(n[e+t],n[e+(t+2)%3],!0);for(let t=0;t<this.groups;t++){let n=this.secondFrom[t],r=this.secondTo[t],i=n*3,a=t*3;if(n<0)continue;let o=this.bindGeo[i],s=this.bindGeo[i+1],c=this.bindGeo[i+2],l=this.tangent(e,n,r,o,s,c),u=this.bindTangent[a],d=this.bindTangent[a+1],f=this.bindTangent[a+2];this.secondOrientation[t*2]=l[0]*u+l[1]*d+l[2]*f,this.secondOrientation[t*2+1]=l[0]*(s*f-c*d)+l[1]*(c*u-o*f)+l[2]*(o*d-s*u)}for(let e=0;e<this.count;e++){let n=e*3,r=a[e]*3,i=this.bindGeo[n],o=this.bindGeo[n+1],s=this.bindGeo[n+2],c=this.bindTangent[r],l=this.bindTangent[r+1],u=this.bindTangent[r+2],d=o*u-s*l,f=s*c-i*u,p=i*l-o*c,m=Math.hypot(t[n],t[n+1],t[n+2]);this.components[n]=(t[n]*c+t[n+1]*l+t[n+2]*u)/m,this.components[n+1]=(t[n]*d+t[n+1]*f+t[n+2]*p)/m,this.components[n+2]=(t[n]*i+t[n+1]*o+t[n+2]*s)/m,this.minimumBindSourceDot=Math.min(this.minimumBindSourceDot,this.components[n+2])}this.bytes=this.posedPosition.byteLength+this.poseNormal.byteLength+this.bindGeo.byteLength+this.accumulator.byteLength+this.fallback.byteLength+this.components.byteLength+this.bindTangent.byteLength+this.secondOrientation.byteLength+this.tangentScratch.byteLength+this.groups*16+a.byteLength+o*16*8}tangent(e,t,n,r,i,a){let o=this.tangentScratch,s=0,c=0,l=0;if(t>=0&&n>=0){let o=t*3,u=n*3;s=e[u]-e[o],c=e[u+1]-e[o+1],l=e[u+2]-e[o+2];let d=s*r+c*i+l*a;s-=d*r,c-=d*i,l-=d*a}let u=Math.hypot(s,c,l);return u>1e-15&&Number.isFinite(u)?(o[0]=s/u,o[1]=c/u,o[2]=l/u):o.fill(0),o}materialTangent(e,t,n,r,i){let a=this.tangent(e,this.edgeFrom[t],this.edgeTo[t],n,r,i);if(a[0]||a[1]||a[2])return a;if(this.tangentFallbacks++,a=this.tangent(e,this.secondFrom[t],this.secondTo[t],n,r,i),a[0]||a[1]||a[2]){let e=a[0],o=a[1],s=a[2],c=this.secondOrientation[t*2],l=this.secondOrientation[t*2+1];a[0]=c*e-l*(r*s-i*o),a[1]=c*o-l*(i*e-n*s),a[2]=c*s-l*(n*o-r*e)}return a}geometric(e,t){let n=this.accumulator,r=this.normalGroup,i=this.index;n.fill(0);for(let t=0;t<i.length;t+=3){let a=i[t]*3,o=i[t+1]*3,s=i[t+2]*3,c=e[o]-e[a],l=e[o+1]-e[a+1],u=e[o+2]-e[a+2],d=e[s]-e[a],f=e[s+1]-e[a+1],p=e[s+2]-e[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.hypot(m,h,g);if(_>0&&Number.isFinite(_))for(let a=0;a<3;a++){let o=i[t+a]*3,s=i[t+(a+1)%3]*3,c=i[t+(a+2)%3]*3,l=e[s]-e[o],u=e[s+1]-e[o+1],d=e[s+2]-e[o+2],f=e[c]-e[o],p=e[c+1]-e[o+1],v=e[c+2]-e[o+2],y=Math.atan2(Math.hypot(u*v-d*p,d*f-l*v,l*p-u*f),l*f+u*p+d*v),b=r[i[t+a]]*3;n[b]+=m/_*y,n[b+1]+=h/_*y,n[b+2]+=g/_*y}}for(let e=0;e<this.count;e++){let i=r[e]*3,a=e*3,o=Math.hypot(n[i],n[i+1],n[i+2]);if(!(o>0)||!Number.isFinite(o)){this.zeroGeometricGroups++;let e=this.fallback,n=Math.hypot(e[a],e[a+1],e[a+2])||1;t[a]=e[a]/n,t[a+1]=e[a+1]/n,t[a+2]=e[a+2]/n}else t[a]=n[i]/o,t[a+1]=n[i+1]/o,t[a+2]=n[i+2]/o}}update({palette:e,bindMatrix:t,bindMatrixInverse:n}){this.bind.fromArray(t),this.inverse.fromArray(n);let r=!0;for(let t=0;t<this.boneCount;t++){let n=this.transforms[t].multiplyMatrices(this.inverse,this.bone.fromArray(e,t*16)).multiply(this.bind).elements;for(let e=0;e<16;e++)Math.abs(n[e]-+(e%5==0))>1e-12&&(r=!1)}if(r)return this.posedPosition.set(this.positions),this.poseNormal.set(this.normal),this.poseNormal;let i=this.positions,a=this.skinIndex,o=this.skinWeight,s=this.posedPosition;for(let e=0;e<this.count;e++){let t=e*3,n=e*4,r=i[t],c=i[t+1],l=i[t+2],u=0,d=0,f=0,p=0,m=0,h=0;for(let e=0;e<4;e++){let i=o[n+e];if(!i)continue;let s=this.transforms[a[n+e]].elements;u+=i*(s[0]*r+s[4]*c+s[8]*l+s[12]),d+=i*(s[1]*r+s[5]*c+s[9]*l+s[13]),f+=i*(s[2]*r+s[6]*c+s[10]*l+s[14]),p+=i*(s[0]*this.normal[t]+s[4]*this.normal[t+1]+s[8]*this.normal[t+2]),m+=i*(s[1]*this.normal[t]+s[5]*this.normal[t+1]+s[9]*this.normal[t+2]),h+=i*(s[2]*this.normal[t]+s[6]*this.normal[t+1]+s[10]*this.normal[t+2])}s[t]=u,s[t+1]=d,s[t+2]=f;let g=Math.hypot(p,m,h);this.fallback[t]=g>0&&Number.isFinite(g)?p/g:this.normal[t],this.fallback[t+1]=g>0&&Number.isFinite(g)?m/g:this.normal[t+1],this.fallback[t+2]=g>0&&Number.isFinite(g)?h/g:this.normal[t+2]}this.geometric(s,this.poseNormal);for(let e=0;e<this.count;e++){let t=e*3,n=this.normalGroup[e],r=this.poseNormal[t],i=this.poseNormal[t+1],a=this.poseNormal[t+2],o=this.materialTangent(s,n,r,i,a);if(!(o[0]||o[1]||o[2]))continue;let c=o[0],l=o[1],u=o[2],d=i*u-a*l,f=a*c-r*u,p=r*l-i*c,m=c*this.components[t]+d*this.components[t+1]+r*this.components[t+2],h=l*this.components[t]+f*this.components[t+1]+i*this.components[t+2],g=u*this.components[t]+p*this.components[t+1]+a*this.components[t+2],_=Math.hypot(m,h,g);_>0&&Number.isFinite(_)?(this.poseNormal[t]=m/_,this.poseNormal[t+1]=h/_,this.poseNormal[t+2]=g/_):(this.invalidFinalNormals++,this.poseNormal[t]=this.fallback[t],this.poseNormal[t+1]=this.fallback[t+1],this.poseNormal[t+2]=this.fallback[t+2])}return this.poseNormal}},cu=ou.policy,lu=new WeakMap,uu=new Set,du=new WeakSet;function fu(e){let t=2166136261;for(let n of[e.attributes.position.array,e.attributes.normal.array,e.attributes.uv.array,e.index.array,e.attributes.skinIndex.array,e.attributes.skinWeight.array])for(let e of new Uint8Array(n.buffer,n.byteOffset,n.byteLength))t^=e,t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,`0`)}function pu(e,t){if(!e.authoredSource||globalThis.__TRAPEZE_POSED_NORMALS_DISABLED__===!0)return null;let n=e.renderRigVersion||e.bones.length;if(!ou.enabledFullVersions.includes(n))return null;let r={hero:t,wardrobe:e,dirty:!0,revision:0,records:[]};for(let n of e.parts){let e=n.name.replace(`Native `,``);if(!ou.enabledParts.includes(e))continue;let i=n.geometry,a=fu(i),o=ou.bindings.find(n=>n.character===t.userData.char&&n.part===e&&n.signature===a);if(!o||o.vertexCount!==i.attributes.position.count)throw Error(`Explicit source normal-group binding required: `+t.userData.char+`/`+e+`/`+a);let s=new su({positions:i.attributes.position.array,normal:i.attributes.normal.array,index:i.index.array,skinIndex:i.attributes.skinIndex.array,skinWeight:i.attributes.skinWeight.array,normalGroup:Uint16Array.from(o.groups),boneCount:n.skeleton.bones.length}),c=new Un(s.poseNormal,3).setUsage(ge),l={enabled:!0,policy:cu,space:`posed mesh-local; after skinnormal; before normalMatrix`,signature:a,updates:0,uploads:0,uploadedVersion:-1,sourceNormalVersion:i.attributes.normal.version,zeroCofactors:0,zeroGeometricGroups:0,invalidFinalNormals:0,tangentFallbacks:0};i.setAttribute(`posedNormal`,c),n.userData.posedNormals=l,i.userData.posedNormalPolicy=cu,c.onUpload(()=>{l.uploads++,l.uploadedVersion=c.version});let u={mesh:n,cache:s,attribute:c,meta:l,lastPalette:new Float32Array(s.boneCount*16),lastBind:new Float64Array(16),lastInverse:new Float64Array(16),initialized:!1};r.records.push(u),i.addEventListener(`dispose`,()=>{r.records=r.records.filter(e=>e!==u),r.records.length||uu.delete(r.reference)})}return r.records.length?(lu.set(e,r),r.reference=new WeakRef(r),uu.add(r.reference),e.posedNormals={policy:cu,meshes:r.records.map(e=>e.mesh),state:r},e.posedNormals):null}function mu(e){let t=lu.get(e);t&&(t.dirty=!0,t.revision++)}function hu(e){let t=lu.get(e);if(!t)return{enabled:!1,updates:0};let n=0;for(let e of t.records){let r=e.mesh;if(!r.visible)continue;r.skeleton.update();let i=r.skeleton.boneMatrices,a=r.bindMatrix.elements,o=r.bindMatrixInverse.elements,s=e.initialized;for(let t=0;t<e.lastPalette.length&&s;t++)s=e.lastPalette[t]===i[t];for(let t=0;t<16&&s;t++)s=e.lastBind[t]===a[t]&&e.lastInverse[t]===o[t];s||(e.cache.update({palette:i,bindMatrix:a,bindMatrixInverse:o}),e.attribute.needsUpdate=!0,e.lastPalette.set(i.subarray(0,e.lastPalette.length)),e.lastBind.set(a),e.lastInverse.set(o),e.initialized=!0,e.meta.updates++,n++,e.meta.zeroCofactors=e.cache.zeroCofactors,e.meta.zeroGeometricGroups=e.cache.zeroGeometricGroups,e.meta.invalidFinalNormals=e.cache.invalidFinalNormals,e.meta.tangentFallbacks=e.cache.tangentFallbacks,e.meta.attributeVersion=e.attribute.version,e.meta.revision=t.revision)}return t.dirty=!1,{enabled:!0,updates:n}}function gu(e){if(du.has(e))return;du.add(e);let t=e.onBeforeRender;e.onBeforeRender=function(...n){t?.apply(this,n);for(let t of uu){let n=t.deref();if(!n){uu.delete(t);continue}let r=!0,i=!1;for(let t=n.hero;t;t=t.parent){if(!t.visible){r=!1;break}if(t===e){i=!0;break}}i&&r&&hu(n.wardrobe)}}}function _u(e){if(e.userData.posedNormalPolicy===cu)return e;let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.defines={...e.defines,USE_POSED_GARMENT_NORMALS:1},e.onBeforeCompile=function(n,...r){if(t?.call(this,n,...r),!n.vertexShader.includes(`#include <skinnormal_vertex>`))throw Error(`Expected real native skin normal chunk`);n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
#ifdef USE_POSED_GARMENT_NORMALS
attribute vec3 posedNormal;
#endif`).replace(`#include <skinnormal_vertex>`,`#include <skinnormal_vertex>
#ifdef USE_POSED_GARMENT_NORMALS
objectNormal = posedNormal;
#endif`),e.userData.posedNormalCompiled={policy:cu,afterSkinNormal:!0,beforeNormalMatrix:!0}},e.customProgramCacheKey=()=>n+`|`+cu,e.userData.posedNormalPolicy=cu,e.needsUpdate=!0,e}var vu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},yu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},bu=new ti(-1,1,1,-1,0,1),xu=new class extends $n{constructor(){super(),this.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Z([0,2,0,0,2,0],2))}},Su=class{constructor(e){this._mesh=new _r(xu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Cu=class extends yu{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof Or?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tr.clone(e.uniforms),this.material=new Or({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Su(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},wu=class extends yu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Tu=class extends yu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Eu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:P}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cu(vu),this.copyPass.material.blending=0,this.clock=new Ul}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}wu!==void 0&&(r instanceof wu?n=!0:r instanceof Tu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Du=class extends yu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Ou={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},ku=class e extends yu{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new X(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mt(i,a,{type:P}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new mt(i,a,{type:P});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new mt(i,a,{type:P});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ou;this.highPassUniforms=Tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Or({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=vu;this.copyUniforms=Tr.clone(l.uniforms),this.blendMaterial=new Or({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new X,this.oldClearAlpha=1,this.basic=new Fn,this.fsQuad=new Su(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Or({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Or({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ku.BlurDirectionX=new W(1,0),ku.BlurDirectionY=new W(0,1);var Au={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},ju=class extends yu{constructor(){super();let e=Au;this.uniforms=Tr.clone(e.uniforms),this.material=new sl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Su(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6&&(this.material.defines.AGX_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Mu={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new W(1/1024,1/512)}},vertexShader:`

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
	`},Nu=`
vec3 coastalPanoramaCoordinates(vec3 direction,float rotation,float horizon) {
  if(horizon<0.){
    // Identical to Three r160 common.glsl equirectUv, including PMREM input.
    float u=fract(.5+atan(direction.z,direction.x)/6.28318530718+rotation);
    float v=.5+asin(clamp(direction.y,-1.,1.))/3.14159265359;
    return vec3(u,clamp(v,.001,.999),1.);
  }
  float u=.5+atan(direction.x,-direction.z)/6.28318530718*2.0+rotation;
  float v=asin(clamp(direction.y,-1.,1.))/3.14159265359*2.5+1.-horizon;
  float edge=smoothstep(.005,.045,u)*(1.-smoothstep(.955,.995,u));
  return vec3(clamp(u,.005,.995),clamp(v,.005,.995),edge);
}
`,Pu=Nu+`
uniform float uSkyRGBMRange;
vec3 sampleEnvironmentRadiance(sampler2D skyMap,vec2 uv){
  vec4 encoded=texture2D(skyMap,uv);
  return encoded.rgb*(uSkyRGBMRange>0.?encoded.a*uSkyRGBMRange:1.);
}
vec3 sampleCoastalReflection(
  sampler2D skyMap, vec3 reflectedDirection, vec3 fallbackSky,
  vec2 skyTexel, vec3 panoramaMapping, float roughness
) {
  vec3 direction=normalize(reflectedDirection);
  vec3 panorama=coastalPanoramaCoordinates(direction,panoramaMapping.x,panoramaMapping.y);
  vec2 uv=panorama.xy;
  vec2 spread=skyTexel*(1.5+clamp(roughness,0.,1.)*32.0);
  vec3 reflected=sampleEnvironmentRadiance(skyMap,uv)*.5;
  vec2 plus=uv+spread*vec2(.85,.65),minus=uv-spread*vec2(.85,.65);
  plus=panoramaMapping.y<0.?vec2(fract(plus.x),clamp(plus.y,.001,.999)):clamp(plus,.005,.995);
  minus=panoramaMapping.y<0.?vec2(fract(minus.x),clamp(minus.y,.001,.999)):clamp(minus,.005,.995);
  reflected+=sampleEnvironmentRadiance(skyMap,plus)*.25;
  reflected+=sampleEnvironmentRadiance(skyMap,minus)*.25;
  float front=panoramaMapping.y<0.?1.:1.-smoothstep(-.40,-.02,direction.z);
  float horizon=panoramaMapping.y<0.?1.:1.-smoothstep(.30,.76,abs(direction.y));
  return mix(fallbackSky,reflected,clamp(panoramaMapping.z,0.,1.)*front*horizon*panorama.z);
}
`,Fu=class extends Nl{constructor(e){super(e),this.type=P}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.RGBELoader: Read Error: `+(t||``));case 2:throw Error(`THREE.RGBELoader: Write Error: `+(t||``));case 3:throw Error(`THREE.RGBELoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.RGBELoader: Memory Error: `+(t||``))}},n=function(e,t,n){t=t||1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;){if(c.string+=l+`
`,l.charAt(0)===`#`){c.comments+=l+`
`;continue}if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break}return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Bn.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Bn.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Bn.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Bn.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case N:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=N;break;case P:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=P;break;default:throw Error(`THREE.RGBELoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p}}setDataType(e){return this.type=e,this}load(e,t,n,r){function i(e,n){switch(e.type){case N:case P:e.colorSpace=le,e.minFilter=O,e.magFilter=O,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,n)}return super.load(e,i,n,r)}},Iu={marina:{sky:`./textures/environments/marina-sky-c128eb13fb8c.webp`,lighting:`./textures/environments/marina-ibl-dc780d43a0fb.hdr`,sunDirection:[-.3313439954655649,.741980411720831,-.582817488834628],sourceAsset:`kloofendal_48d_partly_cloudy_puresky`,projection:`equirectangular`,encoding:`rgbm`,rgbmRange:16},airshow:{sky:`./textures/environments/airshow-sky-3f2a379224f1.webp`,lighting:`./textures/environments/airshow-ibl-88caeb98ed87.hdr`,sunDirection:[-.4807471609962669,.6994733446402838,-.5287903245443928],sourceAsset:`kloofendal_misty_morning_puresky`,projection:`equirectangular`,encoding:`rgbm`,rgbmRange:16},regatta:{sky:`./textures/environments/regatta-sky-ea0a1ac4fa25.webp`,lighting:`./textures/environments/regatta-ibl-f2cb9e56ac0f.hdr`,sunDirection:[.32994192233902747,.6817240741716497,-.6529859221897776],sourceAsset:`kloofendal_43d_clear_puresky`,projection:`equirectangular`,encoding:`rgbm`,rgbmRange:16}},Lu=e=>{for(let t of Object.values(e))t&&typeof t==`object`&&Lu(t);return Object.freeze(e)},Ru=Lu({marina:{id:`marina`,...Iu.marina,label:`Sunlit Riviera bay`,horizon:`#d7e9ed`,zenith:`#80c5eb`,fog:`#b7d8dc`,fogDensity:.0015,fogProgress:16e-5,water:`#0ba9c0`,deepWater:`#146c99`,shallowWater:`#59dcc8`,skyTop:`#80c5eb`,lowerSky:`#93bac4`,sunColor:`#ffe5ba`,sunHalo:.08,keyColor:`#fff0d7`,keyIntensity:2.45,ambientSky:`#daeaf3`,ambientGround:`#747b62`,ambientIntensity:.6,rimColor:`#ffe8c9`,rimIntensity:.45,fillColor:`#eaf0f1`,fillIntensity:1.08,exposure:1},airshow:{id:`airshow`,...Iu.airshow,label:`Jade limestone morning`,horizon:`#d3e7e4`,zenith:`#a9d7e9`,fog:`#b7d4cc`,fogDensity:.0032,fogProgress:28e-5,water:`#16ab91`,deepWater:`#1e6e73`,shallowWater:`#68d3ab`,skyTop:`#8fa8bc`,lowerSky:`#536e6b`,sunColor:`#f2dec0`,sunHalo:.06,keyColor:`#fff0d8`,keyIntensity:2.25,ambientSky:`#d9edf0`,ambientGround:`#647961`,ambientIntensity:.6,rimColor:`#e2ede1`,rimIntensity:.4,fillColor:`#edf1eb`,fillIntensity:.95,exposure:1},regatta:{id:`regatta`,...Iu.regatta,label:`Daylit basalt ocean`,horizon:`#c2dce7`,zenith:`#7ebae2`,fog:`#9abfcf`,fogDensity:.0017,fogProgress:2e-4,water:`#147dbe`,deepWater:`#205b9a`,shallowWater:`#43bbcf`,skyTop:`#7ebae2`,lowerSky:`#8eafc3`,sunColor:`#fff0d4`,sunHalo:.06,keyColor:`#fff1db`,keyIntensity:2.45,ambientSky:`#d9e9f3`,ambientGround:`#53646b`,ambientIntensity:.58,rimColor:`#ddeaf1`,rimIntensity:.5,fillColor:`#eef1ef`,fillIntensity:1.05,exposure:1.02}});function zu(e){let t=e===`boardwalk`?`airshow`:e;if(!Object.prototype.hasOwnProperty.call(Ru,t))throw RangeError(`Unknown environment: ${e}`);return t}var Bu=e=>Ru[zu(e)];function Vu({load:e,dispose:t,onChange:n=()=>{}}){let r=new Map,i=null,a=null,o=!1;function s(e){let n=r.get(e);n?.resource&&(t(n.resource),n.resource=null),n?.status!==`loading`&&r.delete(e)}function c(){for(let[e,t]of r)e!==a&&e!==i&&(t.status===`loading`?t.controller.abort():s(e))}function l(){return{requested:i,active:a,resident:[...r.values()].filter(e=>e.resource).map(e=>e.id),records:[...r.values()].map(({id:e,status:t,error:n})=>({id:e,status:t,error:n}))}}function u(s){if(o)return Promise.resolve(!1);i=s;let u=r.get(s);return u?.status===`ready`?(c(),n(l()),Promise.resolve(!0)):u?.status===`loading`&&!u.controller.signal.aborted?(n(l()),u.promise):(u={id:s,status:`loading`,resource:null,error:null,promise:null,controller:new AbortController},r.set(s,u),c(),n(l()),u.promise=Promise.resolve().then(()=>e(s,{signal:u.controller.signal})).then(e=>o||u.controller.signal.aborted||i!==s&&a!==s?(t(e),r.get(s)===u&&r.delete(s),n(l()),!1):(u.resource=e,u.status=`ready`,c(),n(l()),!0)).catch(e=>(u.status=`error`,u.error=String(e?.message||e),(o||u.controller.signal.aborted||i!==s&&a!==s)&&r.get(s)===u&&r.delete(s),n(l()),!1)),u.promise)}function d(e){let t=r.get(e);return o||i!==e||t?.status!==`ready`?null:(a=e,c(),n(l()),t.resource)}function f(){a=null,c(),n(l())}function p(){i=a,c(),n(l())}function m(){o=!0,i=null,a=null;for(let[e,t]of r)t.controller.abort(),s(e);n(l())}function h(){let e=r.get(i);return e?.status===`ready`?Promise.resolve(!0):e?.promise||Promise.resolve(!1)}return{prepare:u,activate:d,deactivate:f,cancel:p,ready:h,dispose:m,state:l,get:e=>r.get(e)?.resource||null}}var Hu=Bu(`marina`);function Uu(e,t=!1){if(![`low`,`balanced`,`high`].includes(e))throw RangeError(`Unknown rendering quality: ${e}`);return{preset:e,maxDpr:e===`high`?t?1.75:2:e===`balanced`?t?1.35:1.5:1,pixelBudget:t?28e5:4e6,bloom:e===`high`,shadowSize:e===`low`?512:e===`balanced`?t?768:1024:t?1024:2048}}function Wu(){let e=new Uint8Array(65536),t=4327;for(let n=0;n<16384;n++){t=Math.imul(t,1664525)+1013904223>>>0;let r=t>>>24;e.set([r,r,r,255],n*4)}let n=new os(e,128,128,ee);return n.wrapS=n.wrapT=S,n.minFilter=n.magFilter=O,n.needsUpdate=!0,n}function Gu(e){let t={uTime:{value:0},uDistrict:{value:0},uSun:{value:new K().fromArray(Hu.sunDirection)},uHorizon:{value:new X(Hu.horizon)},uZenith:{value:new X(Hu.zenith)},uTop:{value:new X(Hu.skyTop)},uLower:{value:new X(Hu.lowerSky)},uSunColor:{value:new X(Hu.sunColor)},uHalo:{value:Hu.sunHalo},uNoise:{value:Wu()},uPanorama:{value:null},uPanoramaMix:{value:0},uPanoramaRotation:{value:0},uPanoramaHorizon:{value:-1},uPanoramaRGBMRange:{value:0}},n=new Or({side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!0,uniforms:t,vertexShader:`varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      precision highp float;
      varying vec3 vDirection;
      uniform float uTime, uDistrict, uPanoramaMix, uPanoramaRotation, uPanoramaHorizon, uHalo, uPanoramaRGBMRange;
      uniform vec3 uSun, uHorizon, uZenith, uTop, uLower, uSunColor;
      uniform sampler2D uNoise, uPanorama;
      const float PI = 3.14159265359;
      ${Nu}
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
        vec3 upper = mix(uZenith,uTop,smoothstep(.0,.88,elevation));
        vec3 horizon = uHorizon;
        vec3 sky = mix(horizon,upper,pow(smoothstep(-.045,.65,d.y),.63));
        // A warm lower atmosphere and broad scattering halo, not a flat colour.
        sky += uSunColor*uHalo * pow(towardsSun,5.0) * exp(-elevation*3.0);
        sky += uSunColor*uHalo*.6 * pow(towardsSun,35.0);
        float disk = smoothstep(cos(.025),cos(.021),towardsSun);
        sky += uSunColor*4.*uHalo * disk;
        sky += uSunColor*uHalo * pow(towardsSun,400.0);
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
          vec3 cloud = mix(uTop,uSunColor,sunlight*.5);
          cloud = mix(cloud,uHorizon,smoothstep(.52,.62,body)*.42);
          float silver = smoothstep(.48,.55,body)*(1.0-smoothstep(.55,.61,body));
          cloud += uSunColor*.15*silver*sunlight;
          sky = mix(sky,cloud,min(.82,layer*.66+cirrus));
        }
        // An optional authored panorama adds distant coastal detail while the
        // foreground, water, buildings and palms remain real moving geometry.
        if(uPanoramaMix>.001) {
          vec3 panorama=coastalPanoramaCoordinates(d,uPanoramaRotation,uPanoramaHorizon);
          vec4 encoded=texture2D(uPanorama,panorama.xy);
          vec3 coast=encoded.rgb*(uPanoramaRGBMRange>0.?encoded.a*uPanoramaRGBMRange:1.);
          float horizonBand=uPanoramaHorizon<0.?1.:(1.0-smoothstep(.30,.76,abs(d.y)))*(1.0-smoothstep(-.40,-.02,d.z))*panorama.z;
          sky=mix(sky,coast,uPanoramaMix*horizonBand);
        }
        sky = mix(sky,uLower,(1.0-smoothstep(-.35,-.04,d.y)));
        gl_FragColor=vec4(sky,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new _r(new rl(800,40,20),n);return r.name=`showEnvironmentAtmosphere`,r.frustumCulled=!1,r.renderOrder=-100,e.add(r),{dome:r,uniforms:t,dispose(){r.removeFromParent(),r.geometry.dispose(),n.dispose(),t.uNoise.value.dispose()}}}var Ku=()=>new Promise(e=>setTimeout(e,0));function qu(e){if(e.aborted)throw new DOMException(`Environment intention superseded`,`AbortError`)}function Ju(e){e.sky?.dispose(),e.sky?.image?.close?.(),e.ibl?.dispose(),e.environment?.dispose()}async function Yu(e,t){let n=new Blob([e],{type:`image/webp`}),r;if(typeof createImageBitmap==`function`)r=await createImageBitmap(n,{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});else{let e=URL.createObjectURL(n);r=new Image;try{await new Promise((t,n)=>{r.onload=t,r.onerror=()=>n(Error(`RGBM image decode failed`)),r.src=e})}finally{URL.revokeObjectURL(e)}}t.aborted&&(r.close?.(),qu(t));let i=new dt(r);return i.flipY=!r.close,i.colorSpace=``,i.premultiplyAlpha=!1,i.wrapS=S,i.minFilter=i.magFilter=O,i.generateMipmaps=!1,i.needsUpdate=!0,i}async function Xu(e,t,{signal:n}){let r=new AbortController,i=r.signal,a=()=>r.abort();n.addEventListener(`abort`,a,{once:!0}),n.aborted&&a();let o=setTimeout(a,2e4),s,c,l;try{let n=await Promise.allSettled([t.sky,t.lighting].map(async e=>{let t=await fetch(e,{signal:i});if(!t.ok)throw Error(`Atmosphere HTTP ${t.status}`);return t.arrayBuffer()})),r=n.find(e=>e.status===`rejected`);if(r)throw r.reason;let a=n[0].value,o=n[1].value,u=async e=>{let t=globalThis.crypto?.subtle?await crypto.subtle.digest(`SHA-256`,e):null;return t?[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,`0`)).join(``):null},[d,f]=await Promise.all([u(a),u(o)]);qu(i),await Ku(),qu(i);let p=new Fu().setDataType(P).parse(o);c=new os(p.data,p.width,p.height,ee,P),c.name=`${t.id}-linear-IBL512`,c.colorSpace=le,c.minFilter=c.magFilter=O,c.generateMipmaps=!1,c.flipY=!0,c.mapping=303,c.needsUpdate=!0,c.userData={environmentId:t.id,sourceUrl:new URL(t.lighting,document.baseURI).href,sourceSHA256:f,linearRadiance:!0,borrowedEnvironment:!0},s=await Yu(a,i),s.name=`${t.id}-RGBM2k-linear-atmosphere`,s.userData={environmentId:t.id,sourceUrl:new URL(t.sky,document.baseURI).href,sourceSHA256:d,linearRadiance:!1,encoding:`rgbm`,rgbmRange:t.rgbmRange,borrowedEnvironment:!0},await Ku(),qu(i);let m=new pi(e),h=performance.now();try{l=m.fromEquirectangular(c)}finally{m.dispose()}l.texture.userData={sourceUrl:c.userData.sourceUrl,sourceSHA256:f,generatedPMREM:!0,sourceDimensions:[p.width,p.height]};let g=performance.now()-h;return await Ku(),qu(i),e.initTexture(s),{id:t.id,sky:s,ibl:c,environment:l,rgbmRange:t.rgbmRange,pmremSubmissionMs:g,urls:[t.sky,t.lighting]}}catch(e){throw Ju({sky:s,ibl:c,environment:l}),e}finally{clearTimeout(o),n.removeEventListener(`abort`,a)}}var Zu={name:`CoastalGrade`,uniforms:{tDiffuse:{value:null},uAspect:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float uAspect;varying vec2 vUv;
    void main(){
      vec3 c=texture2D(tDiffuse,vUv).rgb;
      float luminance=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(luminance),c,1.13);
      // Very light teal in shade and warm highlights; neutral whites survive.
      float shadows=1.-smoothstep(.02,.34,luminance);
      c+=vec3(-.002,.001,.003)*shadows;
      c*=.98+.035*smoothstep(.08,.80,luminance);
      c+=vec3(.004,.002,-.001)*smoothstep(.35,1.2,luminance);
      vec2 p=vUv-.5;p.x*=min(1.35,uAspect);
      float vignette=1.-smoothstep(.25,.88,length(p))*.075;
      gl_FragColor=vec4(max(vec3(0.),c*vignette),1.);
    }`};function Qu(e,t,n,{lowfx:r=!1,touchScreen:i=!1,width:a,height:o,qualityPreset:s=`high`}){let c=!r&&!i&&e.capabilities.isWebGL2?Math.min(2,e.capabilities.maxSamples):0,l=new Eu(e,c?new mt(a,o,{type:P,samples:c,depthBuffer:!0}):void 0),u=new Du(t,n);l.addPass(u);let d=new ku(new W(a,o),.09,.46,1.45);d.enabled=Uu(s,i).bloom;let f=[d.renderTargetBright,...d.renderTargetsHorizontal,...d.renderTargetsVertical];for(let e of f)e.depthBuffer=!1,e.stencilBuffer=!1;l.addPass(d);let p=new Cu(Zu);l.addPass(p);let m=new ju;l.addPass(m);let h=new Cu(Mu);h.enabled=c===0,l.addPass(h);let g=new Map([[u,`RenderPass`],[d,`UnrealBloomPass`],[p,`CoastalGrade`],[m,`OutputPass`],[h,`FXAA`]]);function _(){let t=[l.renderTarget1,l.renderTarget2,...f].map((e,t)=>({name:t<2?`composer-${t+1}`:e.texture.name,width:e.width,height:e.height,type:e.texture.type,samples:e.samples,active:!r&&(t<2||d.enabled),role:t<2?`scene`:`bloom`,depthBuffer:e.depthBuffer,stencilBuffer:e.stencilBuffer,estimatedColorTextureBytes:e.width*e.height*(e.texture.type===1016?8:e.texture.type===1015?16:4)}));return{active:!r,antialias:r?`native`:c?`MSAA2`:`FXAA`,passOrder:l.passes.map(e=>g.get(e)||e.constructor.name),enabledPasses:r?[]:l.passes.filter(e=>e.enabled).map(e=>g.get(e)||e.constructor.name),outputColorSpace:e.outputColorSpace,toneMapping:e.toneMapping,exposure:e.toneMappingExposure,targets:t,estimatedColorTextureBytes:t.reduce((e,t)=>e+t.estimatedColorTextureBytes,0),estimatedActiveColorTextureBytes:t.filter(e=>e.active).reduce((e,t)=>e+t.estimatedColorTextureBytes,0)}}function v(e){let t=Uu(e,i).bloom;if(d.enabled&&!t)for(let e of f)e.dispose();d.enabled=t}return{composer:l,bloom:d,grade:p,fxaa:h,msaaSamples:c,postprocessing:_,setQualityPreset:v}}function $u(e){let t=matchMedia(`(hover: none), (pointer: coarse)`).matches,n=new URLSearchParams(location.search),r=n.has(`lowfx`),i=n.get(`quality`),a=Uu([`low`,`balanced`,`high`].includes(i)?i:r?`low`:t?`balanced`:`high`,t),o=new Go({antialias:r,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),s=()=>Math.min(window.devicePixelRatio||1,a.maxDpr,Math.sqrt(a.pixelBudget/(innerWidth*innerHeight))),c=s(),l=c;o.setPixelRatio(l),o.setSize(innerWidth,innerHeight),o.outputColorSpace=ce,o.toneMapping=4,o.toneMappingExposure=1.03,o.shadowMap.enabled=!0,o.shadowMap.type=2,e.appendChild(o.domElement);let u=new Jo;gu(u),u.background=new X(Hu.horizon),u.fog=new qo(Hu.fog,Hu.fogDensity),u.environment=null,document.documentElement.dataset.coastalLighting=`unprepared`;let d=new Ar(50,innerWidth/innerHeight,.1,1200);d.position.set(-8,5,16);let f=Gu(u),p=new Il(11125725,2702648,.38);u.add(p);let m=new Hl(16767917,3);m.position.set(-36,22,-50),m.castShadow=!0,m.shadow.mapSize.set(a.shadowSize,a.shadowSize),Object.assign(m.shadow.camera,{near:1,far:170,left:-15,right:15,top:22,bottom:-18}),m.shadow.bias=-8e-5,m.shadow.normalBias=.008,u.add(m,m.target);let h=new Hl(16762021,.65);h.position.set(25,18,-35),u.add(h);let g=new Hl(13032703,1.25);g.position.set(18,14,35),u.add(g);let _=Qu(o,u,d,{lowfx:r,touchScreen:t,width:innerWidth,height:innerHeight,qualityPreset:a.preset}),{composer:v,grade:y,fxaa:b,msaaSamples:x,postprocessing:S}=_,C=new K().fromArray(Hu.sunDirection),w={environmentId:null,status:`unprepared`,projection:`equirectangular`,encoding:`rgbm`,rgbmRange:0,sunDirection:C,waterHorizon:new X(Hu.horizon),waterZenith:new X(Hu.zenith),texture:null,texelSize:new W(1/1024,1/512),panoramaMapping:{rotation:0,horizon:-1,strength:1}},T={sunDirection:C,sunColor:new X(Hu.sunColor),horizon:w.waterHorizon,zenith:w.waterZenith,water:new X(Hu.water),deepWater:new X(Hu.deepWater),shallowWater:new X(Hu.shallowWater),fog:new X(Hu.fog)};T.deep=T.deepWater,T.shallow=T.shallowWater;let E=null,D=Hu,O=0,k=0,A=0,j=!1,M=Vu({load:(e,t)=>Xu(o,Bu(e),t),dispose:Ju,onChange:e=>{if(j)return;let t=e.records.find(t=>t.id===e.requested)?.status||`unprepared`;document.documentElement.dataset.environmentReady=t===`ready`?e.active===e.requested?`ready`:`prepared`:t,document.documentElement.dataset.stageEnvironment=E||e.requested||``,document.documentElement.dataset.coastalLighting=t===`ready`&&e.active===e.requested?`ready`:t===`error`?`fallback`:t===`ready`?`prepared`:t}});function N(e){return M.prepare(zu(e))}function P(e,t={}){let n=zu(e),r=typeof t==`number`?{progress:t}:t||{},i=M.state();if(n!==E&&i.requested!==n)return!1;let a=n===E?M.get(n):M.activate(n);if(!a)return!1;if(E!==n){E=n,D=Bu(n);let e=D;u.userData.environmentId=n,w.environmentId=n,w.status=`ready`,T.sunDirection.fromArray(e.sunDirection).normalize(),T.sunColor.set(e.sunColor),T.horizon.set(e.horizon),T.zenith.set(e.zenith),T.water.set(e.water),T.deepWater.set(e.deepWater),T.shallowWater.set(e.shallowWater),T.fog.set(e.fog),u.background.set(e.horizon),u.fog.color.set(e.fog),u.environment=a.environment.texture,p.color.set(e.ambientSky),p.groundColor.set(e.ambientGround),p.intensity=e.ambientIntensity,m.color.set(e.keyColor),m.intensity=e.keyIntensity,h.color.set(e.rimColor),h.intensity=e.rimIntensity,g.color.set(e.fillColor),g.intensity=e.fillIntensity,o.toneMappingExposure=e.exposure,f.uniforms.uSun.value.copy(T.sunDirection),f.uniforms.uHorizon.value.copy(T.horizon),f.uniforms.uZenith.value.copy(T.zenith),f.uniforms.uTop.value.set(e.skyTop),f.uniforms.uLower.value.set(e.lowerSky),f.uniforms.uSunColor.value.set(e.sunColor),f.uniforms.uHalo.value=e.sunHalo,w.texture=a.sky,w.texelSize.set(1/a.sky.image.width,1/a.sky.image.height),w.rgbmRange=a.rgbmRange,f.uniforms.uPanoramaRGBMRange.value=a.rgbmRange,f.uniforms.uPanorama.value=a.sky,f.uniforms.uPanoramaMix.value=1,f.uniforms.uPanoramaRotation.value=0,f.uniforms.uPanoramaHorizon.value=-1,O=0,k=0}Number.isFinite(r.progress)&&(O=We.clamp(r.progress,0,1));let s=typeof r.wind==`number`?r.wind:r.wind?.x;return Number.isFinite(s)&&(k=s),u.fog.density=D.fogDensity+O*D.fogProgress,document.documentElement.dataset.coastalLighting=`ready`,document.documentElement.dataset.environmentReady=`ready`,document.documentElement.dataset.stageEnvironment=n,!0}function F(){let e=M.state(),t=e.records.find(t=>t.id===(e.requested||E)),n=M.get(E);return{id:E,requested:e.requested,status:t?.status||`unprepared`,progress:O,wind:k,projection:w.projection,encoding:w.encoding,rgbmRange:w.rgbmRange,sourceAsset:E?D.sourceAsset:null,skyUrl:E?D.sky:null,lightingUrl:E?D.lighting:null,residentEnvironments:e.resident,residentCount:e.resident.length,pmremSubmissionMs:n?.pmremSubmissionMs??null,error:t?.error||null}}let ee=performance.now();function te(e=(performance.now()-ee)/1e3,t=d.position.x){f.uniforms.uTime.value=e,f.uniforms.uDistrict.value=O,f.dome.position.copy(d.position);let n=Math.round(t*16)/16;m.target.position.set(n,-3.5,0),m.position.copy(T.sunDirection).multiplyScalar(90).add(m.target.position),u.fog.density=D.fogDensity+O*D.fogProgress}function ne(e){E&&P(E,{progress:We.clamp((Number(e)||0)/3,0,1)})}function I(){let e=innerWidth,t=innerHeight;c=s(),l=c,o.setPixelRatio(l),d.aspect=e/t,d.updateProjectionMatrix(),o.setSize(e,t),v.setPixelRatio(1),v.setSize(o.domElement.width,o.domElement.height),b.material.uniforms.resolution.value.set(1/o.domElement.width,1/o.domElement.height),y.material.uniforms.uAspect.value=e/t}function re(){return{preset:a.preset,pixelRatio:l,maxPixelRatio:c,touch:t,lowfx:r,antialias:r?`native`:x?`MSAA2`:`FXAA`,pixelBudget:a.pixelBudget,bloom:_.bloom.enabled,shadowSize:m.shadow.mapSize.x,adaptive:!1,preserveDrawingBuffer:o.getContextAttributes().preserveDrawingBuffer,viewportSize:[innerWidth,innerHeight],canvasSize:[o.domElement.width,o.domElement.height],targetSize:[v.readBuffer.width,v.readBuffer.height]}}function L(e){let n=Uu(e,t);return n.preset===a.preset?re():(a=n,_.setQualityPreset(e),m.shadow.mapSize.x!==a.shadowSize&&(m.shadow.map?.dispose(),m.shadow.map=null,m.shadow.mapSize.set(a.shadowSize,a.shadowSize),o.shadowMap.needsUpdate=!0),I(),re())}I(),addEventListener(`resize`,I),o.info.autoReset=!1,u.onAfterRender=()=>{A=o.info.render.calls};let R=null;function z(e){if(e!==null&&typeof e!=`function`)throw TypeError(`Before-render hook must be a function or null`);R=e}function ie(e={}){te(),o.info.reset(),R?.(e),r?o.render(u,d):v.render()}function B(){R=null,j=!0,removeEventListener(`resize`,I),u.environment=null,f.uniforms.uPanorama.value=null,w.texture=null,M.dispose(),f.dispose();for(let e of v.passes)e.dispose?.();v.dispose(),m.shadow.map?.dispose(),o.dispose(),o.domElement.remove()}return{renderer:o,scene:u,camera:d,composer:v,key:m,ambient:p,rim:h,fill:g,render:ie,get ready(){return M.ready()},calls:()=>A,callsTotal:()=>o.info.render.calls,updateAtmosphere:te,setBeforeRender:z,setDistrict:ne,prepareEnvironment:N,setEnvironment:P,environmentState:F,cancelPreparation:M.cancel,coastalSky:w,postprocessing:S,setQualityPreset:L,quality:re,palette:T,dispose:B}}var ed=1/120,td=9.81,nd=1.3402,rd=1.3435,id=.22,ad=(e,t,n)=>Math.max(t,Math.min(n,e)),od=e=>Math.atan2(Math.sin(e),Math.cos(e));function sd(e,t){if(!e.mv)return{x:e.bx??e.x,vx:0,ax:0};let n=t*e.mvSpd+e.mvPh;return{x:e.bx+Math.sin(n)*e.mv,vx:Math.cos(n)*e.mv*e.mvSpd,ax:-Math.sin(n)*e.mv*e.mvSpd**2}}function cd(e,t,n=3.3){let r=sd(e,t);return{x:r.x+n*Math.sin(e.theta),y:e.py-n*Math.cos(e.theta),vx:r.vx+n*e.omega*Math.cos(e.theta),vy:n*e.omega*Math.sin(e.theta)}}function ld(e,t,n,r=td,i=3.3){let a=sd(e,n);e.omega+=(-(r*Math.sin(e.theta)+a.ax*Math.cos(e.theta))/i-.012*e.omega)*t,e.theta+=e.omega*t,e.x=sd(e,n+t).x}function ud(e,t,n,r=3.3){let i=cd(e,n,r),a=t.length;return{x:i.x+a*Math.sin(t.angle),y:i.y-a*Math.cos(t.angle),vx:i.vx+a*t.omega*Math.cos(t.angle)+(t.lengthV||0)*Math.sin(t.angle),vy:i.vy+a*t.omega*Math.sin(t.angle)-(t.lengthV||0)*Math.cos(t.angle)}}function dd(e,t,n,r,i,a,o){let[s,c,l,u,d,f]=e,p=id,m=s-l,h=n.inertiaStart===void 0?n.inertia||0:n.inertiaStart+(n.inertiaRate||0)*(r-n.inertiaTime),g=1.22*o**2,_=1*d**2+h,v=1*o*d*Math.cos(m),y=sd(t,r),b=n.restLength||1.3402,x={x:o*c*Math.cos(s),y:o*c*Math.sin(s)},S={x:x.x+d*u*Math.cos(l)+f*Math.sin(l),y:x.y+d*u*Math.sin(l)-f*Math.cos(l)},C=.5*p*(x.x**2+x.y**2)+.5*(S.x**2+S.y**2)+1.22*a*o*(1-Math.cos(s))+1*a*(b-d*Math.cos(l)),w=a*(1.22*o+1*b)*(1-Math.cos(.75)),T=b-i*ad((w-C)/(w*.35),0,1)*.28*(.5+.5*Math.tanh((s+c*.12)*c/(s*s+c*c*(o+b)/a+1e-6)*6)),E=n.fixedLength?0:ad(120*(T-d)-18*f,-4,4),D=ad(6*od(s-l)+.65*(c-u),-6,6),O=-D-.004*g*c,k=D-.004*_*u+(n.postureTorque||0),A=O-1*o*d*Math.sin(m)*u**2-2*o*f*u*Math.cos(m)+1*o*E*Math.sin(m)-1.22*a*o*Math.sin(s)-1.22*o*Math.cos(s)*y.ax,j=k-(n.inertiaRate||0)*u+1*o*d*Math.sin(m)*c**2-2*d*f*u-1*a*d*Math.sin(l)-1*d*Math.cos(l)*y.ax,M=g*_-v*v;return[c,(A*_-j*v)/M,u,(j*g-A*v)/M,f,E]}function fd(e,t,n,r,i=0,a=td,o=3.3){let s=[e.theta,e.omega,t.angle,t.omega,t.length,t.lengthV||0],c=(e,t,n)=>e.map((e,r)=>e+t[r]*n),l=dd(s,e,t,r,i,a,o),u=dd(c(s,l,n/2),e,t,r+n/2,i,a,o),d=dd(c(s,u,n/2),e,t,r+n/2,i,a,o),f=dd(c(s,d,n),e,t,r+n,i,a,o),p=s.map((e,t)=>e+n*(l[t]+2*u[t]+2*d[t]+f[t])/6);[e.theta,e.omega,t.angle,t.omega,t.length,t.lengthV]=p,e.x=sd(e,r+n).x}function pd(e,t,n,r,i=3.3){let a=cd(e,r,i),o=sd(e,r);return .5*id*((a.vx-o.vx)**2+a.vy**2)+.5*((n.x-o.vx)**2+n.y**2)}function md(e,t,n,r,i=3.3,a=null){let o=cd(e,r,i),s=sd(e,r),c=t.x-o.x,l=t.y-o.y,u={length:Math.hypot(c,l),lengthV:0,angle:Math.atan2(c,-l),omega:0},d=u.length,f=Math.cos(e.theta-u.angle),p=Math.max(0,a?.inertia||0),m=p&&a.momentum||0;u.inertia=p;let h=1.22*i**2,g=1*d**2+p,_=1*i*d*f,v={x:o.vx-s.vx,y:o.vy},y={x:n.x-s.vx,y:n.y},b=i*(Math.cos(e.theta)*(id*v.x+1*y.x)+Math.sin(e.theta)*(id*v.y+1*y.y)),x=1*d*(Math.cos(u.angle)*y.x+Math.sin(u.angle)*y.y)+m,S=h*g-_*_,C=pd(e,u,n,r,i)+(p?m*m/(2*p):0);e.omega=(b*g-x*_)/S,u.omega=(x*h-b*_)/S;let w=ud(e,u,r,i),T=pd(e,u,{x:w.vx,y:w.vy},r,i)+.5*p*u.omega**2;return{body:u,velocity:{x:w.vx,y:w.vy},angularMomentum:p*u.omega,beforeEnergy:C,afterEnergy:T,displacement:Math.hypot(w.x-t.x,w.y-t.y),radialLoss:C-T}}function hd(e,t,n,r=0,i=1){let a=t.x-e.x,o=t.y-e.y,s=Math.hypot(a,o),c=Math.atan2(a,-o),l=s?((n.x-e.vx)*a+(n.y-e.vy)*o)/s:1/0;return{radius:s,angle:c,radialSpeed:l,reachable:s>=(r<4?1.3002:1.337)*i-1e-7&&s<=1.3435*i+1e-7&&o<-.72&&Math.abs(c)<.72&&l>-1.1&&l<12.5}}function gd(e,t,n=0,r=1,i=!1){return!(t>(n<4?.25:i?.115:.14)+1e-8||n<4&&t>.12&&e>1.3202*r+1e-7||n<4&&t>.2&&e>1.3102*r+1e-7)}function _d(e=null,t=0){let n=e?.type||`swing`,r=ad(t,0,1),i=n===`monkey`,a=i?2.6+.15*r:1.95+.35*r;return{type:n,minAir:a,responsiveAir:i?a:a-.35*r,maxAir:a+.18,preferredAir:a+.025,maxImpulse:i?17:14,maxSideImpulse:i?14:12,maxVy:i?15:13,minGrip:i?.28:.2,loadTime:.025,effort:r}}function vd({com:e,velocity:t,target:n,time:r,charge:i=1,skill:a=0,wind:o=0,gravity:s=td,scale:c=1,attitudeAngle:l=0,encounter:u=null,effort:d=0}){let f=_d(u,d),p={...n},m=null;for(let n=1;n<=Math.ceil(f.maxAir/ed);n++){ld(p,ed,r+(n-1)*ed,s);let i=n*ed;if(i<f.responsiveAir)continue;let d=cd(p,r+i);for(let n of[-.32,-.16,0,.16,.32]){let r=nd*c,p={x:d.x+r*Math.sin(n),y:d.y-r*Math.cos(n)},h=(p.x-e.x-.5*o*i*i)/i,g=(p.y-e.y+.5*s*i*i)/i,_={x:h-t.x,y:g-t.y},v=Math.hypot(_.x,_.y);if(v>f.maxImpulse||Math.abs(_.x)>f.maxSideImpulse||_.y<-3||h<.2-.15*f.effort||h>10||g<1.2||g>f.maxVy)continue;let y=hd(d,p,{x:h+o*i,y:g-s*i},a,c);if(!y.reachable)continue;let b=Math.atan2(Math.sin(n-l),Math.cos(n-l))/i;if(Math.abs(b)>3)continue;let x=u?.ringCenter,S=x?Math.abs(o)<1e-8?(x.x-e.x)/h:(Math.sqrt(Math.max(0,h*h+2*o*(x.x-e.x)))-h)/o:0,C=x&&S>0&&S<i?Math.abs(e.y+g*S-.5*s*S*S-x.y):0,w=i>=f.minAir,T=v*.25+Math.abs(i-f.preferredAir)*2+Math.abs(y.radialSpeed)*.15+Math.abs(n)*.12+C*.8;(!m||w&&!m.preferred||w===m.preferred&&T<m.cost)&&(m={preferred:w,durationFallback:!w,requestedAir:f.minAir,duration:i,vx:h,vy:g,impulse:v,impulseVector:_,angularVelocity:b,cost:T,reach:y,target:d,ringPredictedError:C,encounter:f.type,launchPower:f.type===`monkey`?1:f.effort,launchMode:f.type===`monkey`?`monkey`:f.effort>.5?`charged`:`tap`,effort:f.effort,quality:Math.abs(y.radialSpeed)<3.5?`perfect`:`good`})}}return m}function yd(e,t,n,r=0,i=3.3){let a=-(1*((i*Math.cos(e.theta)+t.length*Math.cos(t.angle))*n.x+(i*Math.sin(e.theta)+t.length*Math.sin(t.angle))*n.y)+r)/(id*i**2);return e.omega+=a,a}var bd=[.35363352,.31256221,.25993701,.22654243,.17690943];function xd(e=0,t=1){let n=ad(e,0,1)*4,r=Math.min(3,Math.floor(n)),i=n-r,a=bd.slice(1).map((e,t)=>e-bd[t]),o=e=>e===0?a[0]:e===4?a[3]:2*a[e-1]*a[e]/(a[e-1]+a[e]),s=2*i*i*i-3*i*i+1,c=i*i*i-2*i*i+i,l=-2*i*i*i+3*i*i,u=i*i*i-i*i;return(s*bd[r]+c*o(r)+l*bd[r+1]+u*o(r+1))*t*t}var Sd=[.3326656118,.2842938051,.2396667845,.1907317739,.1399817644],Cd={layout:.2653323585,twist:.3065070996,pike:.1807409705,corkscrew:.254953867},wd=[[0,.35201972777],[.25/2.3,.299034830551],[.5/2.3,.260989878365],[.85/2.3,.260738661517],[1.2/2.3,.26188562231],[1.7/2.3,.287785444837],[2.05/2.3,.349845392296],[1,.349226744838]];function Td(e,t=1){let n=ad(e?.opening??1,0,1),r=ad(e?.fold||0,0,1),i=e?.type,a=Math.min(3,Math.floor(r*4)),o=r*4-a,s=i===`tuck`?Sd[a]+(Sd[a+1]-Sd[a])*o:i===`star`?.19718848+.14321666*Math.sin(e.twist||0)**2:Cd[i]??.35363352,c=ad((e?.flightT||0)/Math.max(.01,e?.duration||1),0,1),l=wd[wd.length-1][1];for(let e=1;e<wd.length;e++)if(c<=wd[e][0]){let t=wd[e-1],n=wd[e],r=ad((c-t[0])/(n[0]-t[0]),0,1),i=r*r*(3-2*r);l=t[1]+(n[1]-t[1])*i;break}return(s*(1-n)+l*n)*t*t}function Ed(e,t,n,r,i,a,o=0){let s=ad((e.theta+.75)/.9,0,1),c=a?s*s*(3-2*s)*ad(e.omega/.5,0,1):0,l=-.65*c;return{effort:c,torque:ad((od(t.angle-n)+l)*5.5+(t.omega-r/i)*1.4,-2.4,2.4)}}function Dd(e,t=1){let n=e.length/t,r=.5302,i=.845,a=(n*n+r*r-i*i)/(2*n*r),o=ad((1.14-n)/.11,0,1),s=.115+.04*o*o*(3-2*o);return Math.max(.08,Math.acos(ad(a,-1,1))-s)}function Od(e,t,n,r,{attitude:i,momentum:a,drive:o=0,holding:s=!1,scale:c=1,tuck:l=0}){let u=xd(l,c),d=t.previousInertia||t.inertia||u;t.initialGripOffset===void 0&&(t.initialGripOffset=Math.min(.25,Math.abs(od(i-t.angle))));let f=e=>Math.abs(od(e.attitude-e.body.angle))-Dd(e.body,c),p=c=>{let l={...e},f={...t,inertia:0,inertiaStart:void 0,inertiaRate:0,fixedLength:!1,braced:!1},{torque:p,effort:m}=Ed(l,f,i,a,d,s);f.postureTorque=-p,fd(l,f,c,r,o);let h=a+p*c;return{bar:l,body:f,attitude:i+h/(d+(u-d)*c/n)*c,momentum:h,effort:m,braced:!1}},m=n=>(Object.assign(e,n.bar),Object.assign(t,n.body),t.previousInertia=u,{attitude:n.attitude,momentum:n.momentum,effort:n.effort,braced:n.braced}),h=(e,t,n,r,i,a,o)=>{t.fixedLength=!0,t.lengthV=0,t.postureTorque=0,t.inertiaStart=o,t.inertiaTime=a,t.inertiaRate=i?(u-o)/i:0,t.inertia=u;let s=t.angle;return i>1e-10&&fd(e,t,i,a,0),t.braced=!0,{bar:e,body:t,attitude:n+t.angle-s,momentum:u*t.omega,effort:0,braced:!0}},g={body:t,attitude:i},_=1e-5*c,v=(Dd({...t,length:t.length+_},c)-Dd({...t,length:t.length-_},c))/(2*_),y=od(i-t.angle),b=Math.sign(y)*(a/d-t.omega)-v*(t.lengthV||0),x=f(g)>-.002&&b>0,S=[];for(let e=1;e<=8;e++)S.push(p(n*e/8));let C=S.findIndex(e=>f(e)>0),w=S[7];if(!x&&C<0)return m(w);if(t.braced)return m(h({...e},{...t},i,a,n,r,d));let T=0,E=x?0:n*(C+1)/8;if(x||(T=n*C/8),!x)for(let e=0;e<18;e++){let e=(T+E)/2;f(p(e))<=-1e-8?T=e:E=e}let D=p(T),O=d+(u-d)*T/n,k=ud(D.bar,D.body,r+T),A=md(D.bar,k,{x:k.vx,y:k.vy},r+T,3.3,{inertia:O,momentum:D.momentum});return Object.assign(D.body,A.body,{restLength:t.restLength,initialGripOffset:t.initialGripOffset,stopCount:(t.stopCount||0)+1,stopEnergyGain:Math.max(t.stopEnergyGain||-1/0,A.afterEnergy-A.beforeEnergy)}),m(h(D.bar,D.body,D.attitude,A.angularMomentum,n-T,r+T,O))}function kd(e,t,n){let r=n.x-n.width/2,i=n.x+n.width/2,a=n.y,o=n=>Math.max(0,(t.y+Math.sqrt(Math.max(0,t.y*t.y+2*td*(e.y-n))))/td),s=o(a+1.45),c=o(a-1.45),l=e.x+t.x*s,u=e.x+t.x*c,d=Math.min(l,u),f=Math.max(l,u),p=Math.max(r-f-1.45,d-i-1.45);return{clear:p>=0,margin:p,first:s,last:c,span:[d,f]}}function Ad(e,t,n=-8.35){let r=Math.max(0,t),i=n-.3,a=e.position.y-i,o=e.velocity.y+7*a,s=Math.exp(-7*r),c=e.angle+od(.2-e.angle),l=e.angle-c,u=e.omega+6*l,d=Math.exp(-6*r),f=e.twist||0,p=f+od(-f),m=f-p,h=(e.twistRate||0)+6*m;return{x:e.position.x+e.velocity.x*(1-Math.exp(-4*r))/4,y:i+(a+o*r)*s,vx:e.velocity.x*Math.exp(-4*r),vy:(o-7*(a+o*r))*s,angle:c+(l+u*r)*d,omega:(u-6*(l+u*r))*d,twist:p+(m+h*r)*d,twistRate:(h-6*(m+h*r))*d}}function jd({loadModule:e,prepareScene:t=async()=>null,cancelScene:n=()=>{},compileActor:r=async()=>{},yieldControl:i=()=>new Promise(e=>setTimeout(e,0)),onState:a=()=>{},activate:o}){let s=new Map,c=new Map,l,u=null,d=0,f={phase:`idle`,selectedCharacter:null,preparedCharacter:null,pendingPlay:!1,characterAssets:null,progress:0,error:null},p=e=>{f={...f,...e},a({...f})},m=e=>u?.intent.character===e,h=(e,t)=>{m(e)&&p(t)};async function g(t){if(s.has(t))return s.get(t);if(c.has(t))return c.get(t);let n=(async()=>{h(t,{phase:`module`,progress:.05});let n=await(l??(l=e()));await n.prepareCharacterGeometry?.(t),h(t,{phase:`textures`,progress:.12});let r=await n.prepareCharacterSurfaces([t],{retryFailed:!0});if(h(t,{characterAssets:r}),r.loaded!==r.expected||r.failed?.length)throw Error(`Selected character textures unavailable`);h(t,{phase:`building`,progress:.35});let a={actor:await n.createHeroAsync(t,{yieldControl:i,onProgress:e=>h(t,{phase:`building`,progress:.35+.45*Math.max(0,Math.min(1,e.progress||0))})}),module:n,assets:r,compiledFor:new Set,gpuWarmEpoch:0};return s.set(t,a),a})();c.set(t,n);try{return await n}catch(e){throw c.delete(t),l=null,e}}function _(e){let n=JSON.stringify(e);if(u?.key===n)return u.promise;let a=++d;u={key:n,token:a,intent:{...e},promise:null},p({phase:`module`,selectedCharacter:e.character,preparedCharacter:null,pendingPlay:!0,characterAssets:null,progress:0,error:null});let s=Promise.resolve().then(()=>u?.token===a?t({...e},{isCurrent:()=>u?.token===a,report:e=>{u?.token===a&&p(e)}}):null),c=Promise.all([g(e.character),s]).then(async([t,n])=>{if(u?.token!==a)return null;let s=n?.cacheKey??e.show??`default`;if(p({phase:`compiling`,progress:.85}),!t.compiledFor.has(s)){let n=t.gpuWarmEpoch,o=await r(t.actor,t.module,i,{character:e.character,isCurrent:()=>u?.token===a});if(u?.token!==a)return null;if(o===!1||t.gpuWarmEpoch!==n)throw Error(`Selected actor GPU warm did not remain current`);t.compiledFor.add(s)}return u?.token===a?(o(t,{...e},n),u=null,p({phase:`ready`,selectedCharacter:e.character,preparedCharacter:e.character,pendingPlay:!1,characterAssets:t.assets,progress:1,error:null}),t):null}).catch(e=>(u?.token===a&&(u=null,p({phase:`error`,pendingPlay:!1,progress:0,error:e.message})),null));return u?.token===a&&(u.promise=c),c}function v(){d++,u=null,n(),p({phase:`idle`,pendingPlay:!1,progress:0,error:null})}function y(e){let t=s.get(e);return t?(t.compiledFor.clear(),t.gpuWarmEpoch++,!0):!1}return{request:_,cancel:v,invalidateGPUWarmth:y,whenReady:()=>u?.promise||Promise.resolve(null),snapshot:()=>({...f}),preparedCount:()=>s.size}}var Md=e=>typeof e==`object`&&!!e;function Nd(e,t,n=null){if(e&&e!==n){t(e);for(let r of e.children||[])Nd(r,t,n)}}function Pd(e,{skip:t=null}={}){let n=new Set,r=new WeakSet,i=e=>{if(Md(e)&&!r.has(e)){if(r.add(e),e.isTexture){n.add(e);return}for(let t of Object.values(e))i(t)}},a=e=>{for(let t of Array.isArray(e)?e:e?[e]:[]){for(let e of Object.values(t))e?.isTexture&&n.add(e);i(t.uniforms)}};return Nd(e,e=>{a(e.material),a(e.customDepthMaterial),a(e.customDistanceMaterial),a(e.overrideMaterial);for(let t of[`environment`,`background`])e[t]?.isTexture&&n.add(e[t])},t),n}function Fd(e){let t=new Set;return Nd(e,e=>{for(let n of Array.isArray(e.material)?e.material:[e.material])if(n)for(let e of Object.values(n))e?.isTexture&&t.add(e)}),t}function Id(e,t,n){if(e.isDataTexture||e.isDataArrayTexture||e.isData3DTexture||e.isRenderTargetTexture||e.isCubeTexture||e.isVideoTexture)return null;let r=[e.userData?.sourceUrl,e.image?.currentSrc,e.image?.src].filter(e=>typeof e==`string`&&e.length);if(!r.length)return null;let i=null;for(let e of r){let r;try{r=new URL(e,n)}catch{return null}let a=f.find(e=>{let i=new URL(`./textures/characters/${t}-${e}.webp`,n);return r.origin===i.origin&&r.pathname===i.pathname});if(!a||i&&i!==a)return null;i=a}return i}function Ld(e,t,n){let r=new URL(`./textures/characters/${t}-`,n);return[e.userData?.sourceUrl,e.image?.currentSrc,e.image?.src].some(e=>{if(typeof e!=`string`)return!1;try{let t=new URL(e,n);return t.origin===r.origin&&t.pathname.startsWith(r.pathname)&&/\.(?:webp|png|jpe?g|avif|ktx2?)$/i.test(t.pathname)}catch{return!1}})}function Rd(e){let t=new Set,n=new Set,r=e=>{Md(e)&&!n.has(e)&&(n.add(e),Array.isArray(e)&&e.forEach(r))};for(let n of e)Md(n.source)&&t.add(n.source),r(n.image),r(n.source?.data);return{sources:t,images:n}}function zd(e,t){let n=!1;return Nd(e,e=>{if(n||!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let r=Array.isArray(e.material)?e.material:[e.material];if(!(r.length&&r.every(e=>e?.visible===!1)))for(let r=e;r;r=r.parent){if(r.visible===!1)return;if(r===t){n=!0;return}}}),n}function Bd({scene:e,invalidateGPUWarmth:t,baseURI:n=globalThis.document?.baseURI||`http://actor-card.invalid/`}={}){let r=new Map;function i(e,t){if(!d.includes(e)||!t)throw Error(`Known actor identity required`);let n=r.get(e);if(n&&n.actor!==t)throw Error(`Do not replace a retained actor identity`);n||r.set(e,{actor:t,resident:!1})}function o(e){let t=r.get(e);if(!t)throw Error(`Register actor before GPU warm`);t.resident=!0}function s(i){let o=[];for(let[s,c]of r){if(s===i||!c.resident)continue;if(zd(c.actor,e)){o.push({character:s,status:`PROTECTED_VISIBLE_IN_SCENE`});continue}let l=Pd(c.actor),u=new Map,d=new Map,f=!1;for(let e of l){let t=Id(e,s,n);t?(u.set(e,t),d.set(t,(d.get(t)||0)+1)):Ld(e,s,n)&&(f=!0)}if(f||u.size!==a||d.size!==a||[...d.values()].some(e=>e!==1)){o.push({character:s,status:`PROTECTED_NOT_EXACT_PROFILE_CARDS`});continue}let p=Pd(e,{skip:c.actor});for(let[e,t]of r)if(e!==s)for(let e of Pd(t.actor))p.add(e);let m=Rd(p),h=!1;for(let e of u.keys()){let t=Rd([e]);if(p.has(e)||[...t.sources].some(e=>m.sources.has(e))||[...t.images].some(e=>m.images.has(e))){h=!0;break}}if(h){o.push({character:s,status:`PROTECTED_SHARED_TEXTURE_SOURCE_OR_IMAGE`});continue}t(s);for(let e of u.keys())e.dispose();c.resident=!1,o.push({character:s,status:`GPU_CARDS_DISPOSED`,cards:a,parts:[...d.keys()].sort()})}return o}return{register:i,markResident:o,evictInactive:s,inspect:()=>[...r].map(([e,t])=>({character:e,resident:t.resident}))}}function Vd({scene:e,renderer:t,camera:n,residency:r,secondaryResidency:i=null,now:a=()=>performance.now()}){let o=Promise.resolve(),s=i?[r,i]:[r];return function(r,i,c,{character:l=r?.userData?.char,isCurrent:u=()=>!0}={}){for(let e of s)e.register(l,r);let d=o.then(async()=>{if(!u())return!1;for(let e of s)e.evictInactive(l);if(!u()||(await i.prepareOpticalLOD(r,{yieldControl:c}),!u()))return!1;let o=Fd(r),d=a();for(let e of s)e.markResident(l);for(let e of o){if(!u())return!1;if(t.initTexture(e),a()-d>6){if(await c(),!u())return!1;d=a()}}return u()?(await t.compileAsync(r,n,e),u()):!1});return o=d.then(()=>void 0,()=>void 0),d}}var Hd=[`marc`,`claire`];function Ud(e,t,n=null){if(e&&e!==n){t(e);for(let r of e.children||[])Ud(r,t,n)}}function Wd(e,{skip:t=null}={}){let n=new Set;return Ud(e,e=>{e.geometry?.isBufferGeometry&&n.add(e.geometry)},t),n}function Gd(e){let t=new Set,n=e=>{e&&t.add(e.isInterleavedBufferAttribute?e.data:e)};for(let t of Object.values(e.attributes))n(t);n(e.index);for(let t of Object.values(e.morphAttributes))for(let e of t)n(e);return t}function Kd({scene:e,invalidateGPUWarmth:t}={}){if(!e?.isScene||typeof t!=`function`)throw Error(`Scene and GPU warmth invalidator required`);let n=new Map;function r(e,t){if(!Hd.includes(e)||!t)throw Error(`Known actor identity required`);let r=n.get(e);if(r&&r.actor!==t)throw Error(`Do not replace a retained actor identity`);r||n.set(e,{actor:t,resident:!1,evictions:0})}function i(e){let t=n.get(e);if(!t)throw Error(`Register actor before GPU warm`);t.resident=!0}function a(r){if(!Hd.includes(r)||!n.has(r))throw Error(`Register selected actor before GPU eviction`);let i=[];for(let[a,o]of n){if(a===r||!o.resident)continue;if(zd(o.actor,e)){i.push({character:a,status:`PROTECTED_VISIBLE_IN_SCENE`});continue}let s=Wd(o.actor),c=Wd(e,{skip:o.actor});for(let[e,t]of n)if(e!==a)for(let e of Wd(t.actor))c.add(e);for(let e of s)e.attributes.posedNormal&&c.add(e);let l=new Set;for(let e of c)for(let t of Gd(e))l.add(t);let u=[],d={posedNormal:0,sharedGeometry:0,sharedBuffer:0};for(let e of s){if(e.attributes.posedNormal){d.posedNormal++;continue}if(c.has(e)){d.sharedGeometry++;continue}if([...Gd(e)].some(e=>l.has(e))){d.sharedBuffer++;continue}u.push(e)}if(!u.length){i.push({character:a,status:`NO_PRIVATE_ELIGIBLE_GEOMETRIES`,disposalRequests:0,protected:d});continue}t(a);for(let e of u)e.dispose();o.resident=!1,o.evictions++,i.push({character:a,status:`GPU_GEOMETRY_DISPOSAL_REQUESTED`,disposalRequests:u.length,morphGeometryRequests:u.filter(e=>Object.values(e.morphAttributes).some(e=>e.length)).length,protected:d})}return i}return{register:r,markResident:i,evictInactive:a,inspect:()=>[...n].map(([e,t])=>({character:e,resident:t.resident,evictions:t.evictions}))}}var qd=2*Math.PI,Jd=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Yd=e=>(e%1+1)%1,Xd=e=>{let t=Jd(e);return t*t*(3-2*t)},Zd=Object.freeze([.124,.416]),Qd=Object.freeze([.24,.32]),$d=Object.freeze([.124,.356]),ef=Object.freeze([.24,.3]),tf=e=>e.encounter?.type===`monkey`&&e.monkeyReady!==!0?null:e.encounter;function nf({bar:e,com:t,velocity:n,time:r=0,target:i,gravity:a=td}){let o=sd(e,r),s=(i?.bx??i?.x??(e.bx??e.x)+1)>=(e.bx??e.x)?1:-1,c=(t.x-o.x)*s,l=e.py-t.y,u=Math.max(.1,Math.hypot(c,l)),d=Math.atan2(c,l),f=(l*(n.x-o.vx)*s+c*n.y)/(u*u),p=Math.sqrt(a/u);return{cursor:Yd((Math.atan2(d*p,f)+Math.PI/2)/qd),angle:d,omega:f,frequency:p,travel:s,moving:Math.hypot(d*p,f)>1e-5}}function rf(e,t,n=Zd,r=Qd){return!t||e<n[0]?`early`:e>n[1]?`late`:e>=r[0]&&e<=r[1]?`perfect`:`good`}function af(e,t,n){if(!n||!e.body)return Yd(t.cursor+t.frequency*n/qd);let r={...e.bar},i={...e.body},a=e.scale??1,o=0,s=e.attitudeAngle??i.angle,c=xd(0,a)*(e.attitudeOmega??i.omega),l=e.charge??.55;for(;o<n-1e-10;){let t=Math.min(ed,n-o);l+=(1-l)*t*2.5;let u=Od(r,i,t,(e.time??0)+o,{attitude:s,momentum:c,drive:l,holding:!0,catchAge:(e.attachedAge??0)+o,scale:a});s=u.attitude,c=u.momentum,o+=t}let u=ud(r,i,(e.time??0)+n);return nf({...e,bar:r,com:u,velocity:{x:u.vx,y:u.vy},time:(e.time??0)+n}).cursor}function of(e){let t=tf(e),n=nf(e),r=_d(t,e.effort),i=e.attachedAge??1/0,a=t?.type===`monkey`,o=a?$d:Zd,s=a?ef:Qd,c=i>=r.minGrip-1e-8,l=c&&n.moving,u=Math.max(0,e.predictSeconds??0),d=n.cursor,f=rf(d,l,o,s),p=af(e,n,u);return{cursor:d,good:[...o],perfect:[...s],grade:f,suitable:f===`good`||f===`perfect`,ready:l,direction:n.omega>=0?1:-1,angle:n.angle,angularVelocity:n.omega,reason:c?n.moving?f:`still`:`settling`,predicted:{cursor:p,grade:rf(p,n.moving&&i+u>=r.minGrip-1e-8,o,s),seconds:u}}}function sf(e,t,n,r){let i={...e},a=0;for(;a<n-1e-10;){let e=Math.min(ed,n-a);ld(i,e,t+a,r),a+=e}return cd(i,t+n)}function cf(e,t){let n=Jd(e.x,-t.maxSideImpulse,t.maxSideImpulse),r=Math.max(-3,e.y),i=Math.hypot(n,r);return i>t.maxImpulse&&(n*=t.maxImpulse/i,r*=t.maxImpulse/i),{x:n,y:r}}function lf(e){let{bar:t,com:n,velocity:r,target:i,time:a=0,scale:o=1,skill:s=0,wind:c=0,gravity:l=td,attitudeAngle:u=0}=e,d=e.encounter?.type===`monkey`&&e.monkeyReady===!0,f=tf(e),p={...e,encounter:f},m=_d(f,e.effort),h=of(p),g=vd(p),_=g?.duration??m.preferredAir,v=g?.target??sf(i,a,_,l),y=Math.min(m.maxVy,(v.y-nd*o-n.y+.5*l*_*_)/_),b=cd(t,a),x=b.x-n.x,S=b.y-n.y,C=Math.max(.1,Math.hypot(x,S)),w={x:x/C,y:Math.max(.15,S/C)},T=Math.max(0,y-r.y)/w.y,E=cf({x:w.x*T,y:w.y*T},m),D=h.cursor<h.good[0]?h.good[0]-h.cursor:Math.max(0,h.cursor-h.good[1]),O=h.ready&&g?1-Xd(D/.075):0,k=g?{x:E.x+(g.impulseVector.x-E.x)*O,y:E.y+(g.impulseVector.y-E.y)*O}:E,A=r.x+k.x,j=r.y+k.y,M=hd(v,{x:n.x+A*_+.5*c*_*_,y:n.y+j*_-.5*l*_*_},{x:A+c*_,y:j-l*_},s,o),N=Math.atan2(Math.sin(M.angle-u),Math.cos(M.angle-u));return g||(h.suitable=!1,h.reason=`power-limit`),{...g,duration:_,vx:A,vy:j,impulseVector:k,impulse:Math.hypot(k.x,k.y),angularVelocity:O===1?g.angularVelocity:Jd(N/_,-3,3),reach:M,target:v,quality:h.grade,timing:{...h,assistance:O,interceptAvailable:!!g,monkeyAssisted:d},requestedAir:m.minAir,durationFallback:g?.durationFallback??!1,launchMode:d?`monkey`:m.effort>.5?`charged`:`tap`,launchPower:d?1:m.effort,effort:m.effort,encounter:m.type}}var uf=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0)),df={early:`EARLY`,late:`LATE`,good:`GOOD`,perfect:`NICE`},ff=e=>Object.prototype.hasOwnProperty.call(df,e),pf={early:`Too early. Release in the green window.`,late:`Too late. Release in the green window.`,good:`Good release timing.`,perfect:`Perfect release timing.`},mf=e=>Array.isArray(e)&&e.length===2?e.map(uf).sort((e,t)=>e-t):[0,0];function hf(e={}){let t=mf(e.good),n=mf(e.perfect).map(e=>Math.min(t[1],Math.max(t[0],e))),r=e.grade||e.phase,i=ff(e.feedback)?e.feedback:null;return{visible:e.visible===!0,cursor:uf(e.cursor),good:t,perfect:n,grade:ff(r)?r:`waiting`,feedback:i,suitable:e.suitable!==!1,direction:e.direction<0?`backward`:`forward`}}function gf({container:e}){if(!e?.ownerDocument)throw TypeError(`A timing gauge container is required`);let t=e.ownerDocument,n=(e,n)=>{let r=t.createElement(`span`);return r.className=e,n.append(r),r};e.classList.add(`jump-timing`),e.hidden=!0;let r=n(`timing-track`,e);r.setAttribute(`role`,`meter`),r.setAttribute(`aria-label`,`Jump release timing`),r.setAttribute(`aria-valuemin`,`0`),r.setAttribute(`aria-valuemax`,`100`);let i=n(`timing-good`,r),a=n(`timing-perfect`,r),o=n(`timing-cursor`,r);for(let e of[i,a,o])e.setAttribute(`aria-hidden`,`true`);let s=n(`timing-feedback`,e);s.setAttribute(`role`,`status`),s.setAttribute(`aria-live`,`polite`),s.setAttribute(`aria-atomic`,`true`);let c=hf(),l=(e,t)=>{e.style.transform!==t&&(e.style.transform=t)},u=(e,t,n)=>{e.getAttribute(t)!==n&&e.setAttribute(t,n)};function d(t){c=hf(t);let n=c;e.hidden=!n.visible&&!n.feedback,r.hidden=!n.visible,s.hidden=!n.feedback,e.dataset.grade=n.grade,e.dataset.feedback=n.feedback||``,e.dataset.direction=n.direction,e.dataset.suitable=String(n.suitable),l(i,`translateX(${n.good[0]*100}%) scaleX(${n.good[1]-n.good[0]})`),l(a,`translateX(${n.perfect[0]*100}%) scaleX(${n.perfect[1]-n.perfect[0]})`),l(o,`translateX(${n.cursor*100}%)`),u(r,`aria-valuenow`,String(Math.round(n.cursor*100))),u(r,`aria-valuetext`,n.grade===`good`||n.grade===`perfect`?`Release now — green window.`:`Wait for the green release window.`);let d=n.feedback?df[n.feedback]:``;return s.textContent!==d&&(s.textContent=d),u(s,`aria-label`,n.feedback?pf[n.feedback]:``),n}return d({}),{update:d,debug:()=>c,destroy:()=>{r.remove(),s.remove(),e.hidden=!0,e.classList.remove(`jump-timing`)}}}var _f=20260718,vf=4.55,yf=[[`learning`,`learning`,`learning`,`precision`,`swing`,`monkey`,`swing`,`traverse`,`traverse`,`precision`,`moving`,`moving`,`swing`,`precision`,`swing`,`traverse`,`monkey`,`swing`,`precision`,`traverse`,`swing`,`moving`,`swing`,`moving`],[`learning`,`swing`,`precision`,`swing`,`monkey`,`swing`,`traverse`,`precision`,`moving`,`swing`,`traverse`,`moving`,`precision`,`swing`,`monkey`,`swing`,`traverse`,`precision`,`swing`,`moving`,`traverse`,`swing`,`moving`,`precision`],[`swing`,`precision`,`learning`,`traverse`,`swing`,`monkey`,`swing`,`precision`,`traverse`,`moving`,`swing`,`moving`,`learning`,`swing`,`precision`,`monkey`,`swing`,`traverse`,`precision`,`swing`,`moving`,`traverse`,`swing`,`moving`],[`learning`,`swing`,`precision`,`traverse`,`monkey`,`swing`,`precision`,`swing`,`traverse`,`moving`,`swing`,`moving`,`precision`,`swing`,`traverse`,`swing`,`monkey`,`swing`,`precision`,`moving`,`traverse`,`swing`,`precision`,`moving`]],bf={},xf=(e,t,n)=>Math.max(t,Math.min(n,e));function Sf(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Cf(e){let t=e%24,n=Math.floor(e/24),r=yf[n]?.[t]||`swing`;return{type:r,kind:r,index:e,district:n,ring:r===`precision`,assisted:r===`monkey`}}var wf=1.18;1.2*wf;function Tf(e){let t=xf((e-1)/94,0,1);return(1.2+.1*t)*(wf+.020000000000000018*t)}var Ef=Sf(_f),Df=[0];for(let e=1;e<96;e++){let t=Math.floor(e/24),n=Cf(e-1),[r,i]=e<4?[4.2,4.6]:[[4,4.7],[4.1,4.9],[4.2,5],[4.3,5.2]][t],a=(r+Ef()*(i-r))*.85;Df.push(Df[e-1]+(a+(n.type===`traverse`?.65:n.type===`monkey`?.3:0))*Tf(e))}function Of(e=_f,t=null){let n=Sf(e),r=[],i=6.2;for(let e=0;e<96;e++){let t=Math.floor(e/24),a=e%24,o=e?Df[e]-Df[e-1]:0;if(e){let t=(n()-.5)*(e<4?.18:.28)+(6.2-i)*.16;o/Tf(e)>4.15&&(t=-.08-n()*.12),i=xf(i+t,5.7,6.65)}let s=e>0&&Cf(e-1).assisted?1.15:e>1&&Cf(e-2).assisted?.82:e>2&&Cf(e-3).assisted?.34:0,c=e>0&&(a===23||a===0),l=c||Cf(e).type===`moving`||t===1&&a%6==4&&!Cf(e).assisted;r.push({x:Df[e],bx:Df[e],py:i+s,w:t,mv:l?(c?.6+t*.04:.12)+n()*.08:0,mvSpd:l?(c?1.05:.35)+n()*.15:0,mvPh:n()*Math.PI*2,theta:(e%2?1:-1)*(e<24?.06:.11)*n(),omega:0,encounter:Cf(e)})}if(t){for(let[e,n]of Object.entries(t.heightOffsets||{})){let t=Number(e);r[t]&&(r[t].py+=Number(n)||0)}if(Array.isArray(t.ringLaunches))for(let e of r)e.encounter.ring=t.ringLaunches.includes(e.encounter.index);if(Array.isArray(t.movingTargets))for(let e of t.movingTargets)r[e]&&(r[e].mv=Math.max(.35,r[e].mv)*(t.movingScale||1),r[e].mvSpd=Math.max(.65,r[e].mvSpd))}for(let e=0;e<r.length-1;e++)r[e].encounter.ring&&(r[e].encounter.ringCenter={x:(r[e].x+r[e+1].x)/2+(e===4?.35:0),y:(r[e].py+r[e+1].py)/2-3.3-1.3402+(bf[e]??4.55),z:0,radius:e<6?1.6:1.5});return r}function kf(e,t,n,{ropeLength:r=3.3,bodyLength:i=nd,arcHeight:a=vf}={}){return{x:e.x+(t.x-e.x)*n,y:e.py+(t.py-e.py)*n-r-i+4*a*n*(1-n),z:0}}function Af(e,t,n){let r=n.x-t.x,i=n.y-t.y,a=(n.z||0)-(t.z||0),o=r*r+i*i+a*a,s=o?Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*i+((e.z||0)-(t.z||0))*a)/o)):0;return(e.x-t.x-s*r)**2+(e.y-t.y-s*i)**2+((e.z||0)-(t.z||0)-s*a)**2}function jf(e,t,n,r=1.05){return Af(e,t,n)<=r*r}function Mf(e,t,n,r={x:0,y:0,z:0}){let i=new K,a=new yt,o=0,s=0,c=null;e.updateWorldMatrix(!0,!0);function l(e){if(e.visible){if(e.isMesh&&e.geometry?.attributes.position){let n=e.geometry.attributes.position.count;for(let l=0;l<n;l++){e.getVertexPosition(l,i).applyMatrix4(e.matrixWorld),i.x+=r.x,i.y+=r.y,i.z+=r.z,a.expandByPoint(i);let n=Math.hypot(i.y-t.y,i.z-t.z);(!c||n>o)&&(o=n,c={mesh:e.name,vertex:l,point:i.toArray()}),s++}}for(let t of e.children)l(t)}}return l(e),{clearance:s?n-o:-1/0,radial:o,vertices:s,bounds:a,witness:c}}function Nf(e,t,n){let r=t*4,i=new Uint8Array(r);for(let t=0;t<Math.floor(n/2);t++){let a=t*r,o=(n-1-t)*r;i.set(e.subarray(a,a+r)),e.copyWithin(a,o,o+r),e.set(i,o)}return e}function Pf(e,t,n){let r=typeof OffscreenCanvas==`function`?new OffscreenCanvas(t,n):null,i=r?.getContext(`2d`,{alpha:!1,willReadFrequently:!0});if(!i&&typeof document<`u`&&(r=document.createElement(`canvas`),r.width=t,r.height=n,i=r.getContext(`2d`,{alpha:!1,willReadFrequently:!0})),!i)throw Error(`Photo encoder is unavailable`);let a=i.createImageData(t,n);return a.data.set(e),i.putImageData(a,0,0),r.convertToBlob?r.convertToBlob({type:`image/png`}):new Promise(e=>r.toBlob(e,`image/png`))}function Ff(e,{pollIntervalMs:t=12,timeoutMs:n=5e3,onError:r=()=>{},now:i=()=>performance.now(),setTimer:a=setTimeout,clearTimer:o=clearTimeout,encodePixels:s=Pf}={}){let c=null;try{c=e.getContext()}catch{}let l=e.domElement,u=!!c&&typeof c.fenceSync==`function`&&typeof c.clientWaitSync==`function`&&typeof c.getBufferSubData==`function`&&c.PIXEL_PACK_BUFFER!==void 0,d=Math.max(4,Math.min(100,t)),f=Math.max(50,n),p=null,m=0,h=null,g=null,_=!1,v=null,y=0,b={requests:0,captures:0,reused:0,completed:0,errors:0,cancelled:0,fallbacks:0,contextLosses:0,pboAllocations:0,pboDeletes:0,fenceDeletes:0},x=e=>g===e&&!e.finished;function S(e){if(e.fence){try{c.deleteSync(e.fence)}catch{}e.fence=null,b.fenceDeletes++}}function C(){if(p){try{c.deleteBuffer(p)}catch{}p=null,m=0,b.pboDeletes++}}function w(e,t,n,a=null){if(x(e)){if(e.finished=!0,e.timer!==null&&o(e.timer),e.timer=null,S(e),n!==`complete`&&C(),e.timing.totalWallMs=i()-e.started,v={...e.timing,state:n,error:a?.message||null},g=null,t)b.completed++;else if(n===`cancelled`)b.cancelled++;else{b.errors++;try{r(a||Error(`Photo capture failed`))}catch{}}e.resolve(t||null)}}function T(e,t){w(e,null,`failed`,t instanceof Error?t:Error(String(t)))}function E(){if(c.getError){let e=c.getError();if(e!==c.NO_ERROR)throw Error(`Photo WebGL error ${e}`)}}function D(e,t){let n=i();Nf(t,e.width,e.height),e.timing.flipMs=i()-n;let r=i();e.timing.phase=`encoding`;let a;try{a=s(t,e.width,e.height)}catch(t){T(e,t);return}Promise.resolve(a).then(t=>{if(x(e)){if(e.timing.encodeMs=i()-r,!t||t.type!==`image/png`){T(e,Error(`Photo encoder returned no PNG`));return}w(e,t,`complete`)}},t=>{x(e)&&T(e,t)})}function O(e){if(x(e)){e.timer=null;try{if(c.isContextLost?.())throw Error(`Photo WebGL context lost`);if(i()-e.started>f)throw Error(`Photo GPU wait timed out`);let t=i(),n=c.clientWaitSync(e.fence,0,0);if(e.timing.pollMs+=i()-t,e.timing.polls++,n===c.TIMEOUT_EXPIRED){e.timer=a(()=>O(e),d);return}if(n!==c.ALREADY_SIGNALED&&n!==c.CONDITION_SATISFIED)throw Error(`Photo GPU fence failed`);e.timing.waitMs=i()-e.enqueued;let r=i(),o=c.getParameter(c.PIXEL_PACK_BUFFER_BINDING);(!h||h.byteLength!==e.bytes)&&(h=new Uint8Array(e.bytes));try{c.bindBuffer(c.PIXEL_PACK_BUFFER,p),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,h),E()}finally{c.bindBuffer(c.PIXEL_PACK_BUFFER,o)}e.timing.readbackMs=i()-r,S(e),D(e,h)}catch(t){T(e,t)}}}function k(e){let t=i(),n=c.getParameter(c.READ_FRAMEBUFFER_BINDING),r=c.getParameter(c.READ_BUFFER),o=c.getParameter(c.PIXEL_PACK_BUFFER_BINDING),s=[c.PACK_ALIGNMENT,c.PACK_ROW_LENGTH,c.PACK_SKIP_ROWS,c.PACK_SKIP_PIXELS],l=s.map(e=>c.getParameter(e)),u=r;try{if(c.bindFramebuffer(c.READ_FRAMEBUFFER,null),n!==null&&(u=c.getParameter(c.READ_BUFFER)),c.readBuffer(c.BACK),s.forEach((e,t)=>c.pixelStorei(e,+(t===0))),!p){if(p=c.createBuffer(),!p)throw Error(`Photo PBO allocation failed`);b.pboAllocations++}if(c.bindBuffer(c.PIXEL_PACK_BUFFER,p),m<e.bytes&&(c.bufferData(c.PIXEL_PACK_BUFFER,e.bytes,c.STREAM_READ),m=e.bytes),c.readPixels(0,0,e.width,e.height,c.RGBA,c.UNSIGNED_BYTE,0),e.fence=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0),!e.fence)throw Error(`Photo GPU fence allocation failed`);c.flush()}finally{c.bindBuffer(c.PIXEL_PACK_BUFFER,o),s.forEach((e,t)=>c.pixelStorei(e,l[t])),c.readBuffer(u),c.bindFramebuffer(c.READ_FRAMEBUFFER,n),c.readBuffer(r),e.timing.enqueueMs=i()-t}e.enqueued=i(),e.timing.phase=`waiting`,e.timer=a(()=>O(e),d)}function A(e){if(b.fallbacks++,e.timing.phase=`canvas-fallback`,!l?.toBlob){T(e,Error(`Canvas photo capture is unavailable`));return}let t=i();try{l.toBlob(n=>{if(x(e)){if(e.timing.encodeMs=i()-t,!n||n.type!==`image/png`){T(e,Error(`Canvas photo capture returned no PNG`));return}w(e,n,`complete`)}},`image/png`)}catch(t){T(e,t)}finally{e.timing.enqueueMs=i()-t}}function j(){if(b.requests++,_)return Promise.resolve(null);if(g)return b.reused++,g.promise;let e,t=new Promise(t=>{e=t}),n=c?.drawingBufferWidth||l?.width,r=c?.drawingBufferHeight||l?.height,a={id:++y,promise:t,resolve:e,width:n,height:r,bytes:n*r*4,started:i(),enqueued:0,timer:null,fence:null,finished:!1,timing:{id:y,mode:u?`pbo`:`canvas`,width:n,height:r,phase:`enqueue`,enqueueMs:0,polls:0,pollMs:0,waitMs:0,readbackMs:0,flipMs:0,encodeMs:0}};g=a,b.captures++;try{if(!Number.isInteger(n)||!Number.isInteger(r)||n<=0||r<=0)throw Error(`Photo drawing buffer is empty`);if(c?.isContextLost?.())throw Error(`Photo WebGL context lost`);u?k(a):A(a)}catch(e){T(a,e)}return t}function M(){let e=!!g;return g?w(g,null,`cancelled`):C(),h=null,e}function N(){b.contextLosses++,g?T(g,Error(`Photo WebGL context lost`)):C(),h=null}function P(){g?T(g,Error(`Photo WebGL context restored during capture`)):C(),h=null}return l?.addEventListener?.(`webglcontextlost`,N),l?.addEventListener?.(`webglcontextrestored`,P),{capture:j,cancel:M,dispose(){M(),_=!0,l?.removeEventListener?.(`webglcontextlost`,N),l?.removeEventListener?.(`webglcontextrestored`,P)},stats:()=>({...b,mode:u?`pbo`:`canvas`,busy:!!g,disposed:_,cachedBufferBytes:m,last:v?{...v}:null,pending:g?{...g.timing}:null})}}function If(){let e=0,t=-1/0,n=!1,r=new Set;function i(){e=0,t=-1/0,n=!1,r.clear()}function a({flightId:i,styles:a=0,figures:o=0,perfect:s=!1,final:c=!1}={}){if(n||!Number.isInteger(i)||i<1||r.has(i))return!1;r.add(i);let l=(e,t)=>Number.isFinite(e)?Math.max(0,Math.min(t,e)):0,u=l(a,6)*10+l(o,8)+(s?.5:0);return(c?!n:e===0||e<2&&u>t)&&(e++,t=Math.max(t,u),c&&(n=!0),!0)}return{reset:i,consider:a,snapshot:()=>({captures:e,best:Number.isFinite(t)?t:null,finalSaved:n})}}function Lf(e){let t;do t=e.next();while(!t.done);return t.value}var Rf=()=>globalThis.scheduler?.yield?globalThis.scheduler.yield():new Promise(e=>setTimeout(e,0));async function zf(e,{budgetMs:t=8,yieldControl:n=Rf,onProgress:r=()=>{},stats:i,measureUnits:a=!!i}={}){let o=i||{},s=()=>performance.now(),c=s(),l=c,u=0,d=0,f=0,p=0,m=null,h=0,g=`world`;for(await n(),l=s();;){let i=a?s():0,_=e.next(),v=s();if(u++,typeof _.value==`string`&&(g=_.value),a){let e=v-i;e>p&&(p=e,m=_.done?`world-finish`:g)}let y=v-l;if(_.done)return h+=y,f=Math.max(f,y),Object.assign(o,{units:u,yields:d,cpuMs:h,maxSliceMs:f,wallMs:s()-c},a?{maxUnitMs:p,slowestPhase:m}:{}),r({phase:`ready`,...o}),_.value;y>=t&&(h+=y,f=Math.max(f,y),d++,Object.assign(o,{units:u,yields:d,cpuMs:h,maxSliceMs:f,wallMs:s()-c},a?{maxUnitMs:p,slowestPhase:m}:{}),r({phase:g,...o}),await n(),l=s())}}function Bf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new $n,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Vf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Vf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function Vf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(s.isInterleavedBufferAttribute)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.`),null;if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.array.length}let o=new t(a),s=0;for(let t=0;t<e.length;++t)o.set(e[t].array,s),s+=e[t].array.length;let c=new Un(o,n,r);return i!==void 0&&(c.gpuType=i),c}var $=-8.35,Hf=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);function Uf({rx:e=10,rz:t=8,height:n=18,seed:r=1,kind:i=`karst`,segments:a=32,rings:o=18}={}){let s=Hf(r)()*6.28,c=[],l=[],u=[],d=[],f=new X(i===`basalt`?`#303b42`:`#626a62`),p=new X(i===`basalt`?`#69747a`:`#b3ae92`),m=new X;for(let r=0;r<=o;r++){let h=r/o,g=Math.floor(h*5)/5,_=i===`basalt`?1.02-.12*h-.13*g+.075*Math.sin(h*27+s):h<.1?.78+2.2*h:1.04-.09*h-.11*Math.max(0,(h-.72)/.28)+.07*Math.sin(h*33+s);for(let i=0;i<=a;i++){let o=i/a*Math.PI*2,g=1+.15*Math.sin(o*5+s)+.075*Math.cos(o*9-s)+.04*Math.sin(o*17+h*5),v=.97+.045*Math.sin(o*3+s)+.025*Math.cos(o*7)+.01*Math.sin(o*15),y=.045*Math.sin(o*11+s)*Math.sin(h*17+s),b=Math.cos(o)*e*(_+y)*g+.15*e*h*h*Math.sin(s),x=Math.sin(o)*t*(_-y)*g,S=h*n*v+.1*Math.sin(o*9+h*15)*Math.sin(h*Math.PI);c.push(b,S,x),l.push(o*e/3,S/3);let C=.45+.13*Math.sin(S*.82+Math.sin(o*4))+.1*Math.sin(o*3+s)+.11*h;if(m.lerpColors(f,p,We.clamp(C,0,1)),u.push(m.r,m.g,m.b),r&&i){let e=r*(a+1)+i;d.push(e-a-2,e-1,e,e-a-2,e,e-a-1)}}}let h=c.length/3;c.push(.15*e*Math.sin(s),n*.965,0),l.push(.15*e*Math.sin(s)/4,0),u.push(p.r,p.g,p.b);let g=c.length/3;for(let e=0;e<=a;e++){let t=(o*(a+1)+e)*3;c.push(c[t],c[t+1],c[t+2]),l.push(c[t]/4,c[t+2]/4),u.push(p.r,p.g,p.b)}for(let e=0;e<a;e++)d.push(g+e,h,g+e+1);let _=new $n;_.setAttribute(`position`,new Z(c,3)),_.setAttribute(`normal`,new Z(new Float32Array(c.length),3)),_.setAttribute(`uv`,new Z(l,2)),_.setAttribute(`color`,new Z(u,3)),_.setIndex(d),_.computeVertexNormals();let v=_.attributes.normal;for(let e=0;e<=o;e++){let t=e*(a+1),n=t+a,r=new K(v.getX(t)+v.getX(n),v.getY(t)+v.getY(n),v.getZ(t)+v.getZ(n)).normalize();v.setXYZ(t,r.x,r.y,r.z),v.setXYZ(n,r.x,r.y,r.z)}return _}function Wf({rx:e=30,rz:t=20,height:n=5,seed:r=1,kind:i=`basalt`,segments:a=40,rings:o=8,arc:s=1}={}){let c=Hf(r)()*6.28,l=[],u=[],d=[],f=[],p=new X,m=new X(i===`basalt`?`#343e46`:`#748976`),h=new X(i===`basalt`?`#788281`:`#a5aa8a`);for(let r=0;r<=o;r++)for(let g=0;g<=a;g++){let _=r/o,v=g/a*Math.PI*2*s,y=_*(1+.16*Math.sin(v*3+c)+.065*Math.sin(v*9)+.045*Math.cos(v*13)),b=_<.55?.88-.16*_:_<.76?.79-(_-.55)*1.2:.53-(_-.76)*2.4,x=i===`basalt`?b*n*(.88+.16*Math.sin(v*3+c))-.9:(1-_*_)**1.8*n*(.85+.2*Math.sin(v*3+c))-.9;if(l.push(Math.cos(v)*e*y,x,Math.sin(v)*t*y),u.push(Math.cos(v)*e*y/3,Math.sin(v)*t*y/3),p.lerpColors(m,h,.25+.45*(1-_)+.08*Math.sin(v*8)),d.push(p.r,p.g,p.b),r&&g){let e=r*(a+1)+g;f.push(e-a-2,e,e-1,e-a-2,e-a-1,e)}}let g=new $n;return g.setAttribute(`position`,new Z(l,3)),g.setAttribute(`uv`,new Z(u,2)),g.setAttribute(`color`,new Z(d,3)),g.setIndex(f),g.computeVertexNormals(),g}function Gf({radius:e=1,height:t=5,seed:n=1}={}){let r=Hf(n),i=[],a=[],o=[],s=Array.from({length:6},()=>t*(.88+r()*.2)),c=Array.from({length:6},()=>e*(.86+r()*.28));for(let t=0;t<=4;t++)for(let r=0;r<=6;r++){let l=r%6,u=l/6*Math.PI*2,d=t/4,f=c[l]*(t===4?.83:t===1?1.08:1)+.025*Math.sin(l*3+t*5);if(i.push(Math.cos(u)*f+.08*e*Math.sin(d*8+n),s[l]*d,Math.sin(u)*f),a.push(u*e/3,s[l]*d/3),t&&r){let e=t*7+r;o.push(e-6-2,e-1,e,e-6-2,e,e-6-1)}}let l=i.length/3;i.push(0,t*.97,0),a.push(.5,.5);for(let e=0;e<6;e++)o.push(28+e,l,28+e+1);let u=new $n;u.setAttribute(`position`,new Z(i,3)),u.setAttribute(`uv`,new Z(a,2)),u.setIndex(o);let d=u.toNonIndexed();u.dispose(),d.computeVertexNormals();let f=d.attributes.position,p=d.attributes.normal,m=d.attributes.uv;for(let e=0;e<f.count;e++)p.getY(e)>.45&&m.setXY(e,f.getX(e)/3,f.getZ(e)/3);return d}function Kf(e=12,t=3){let n=[],r=[],i=[];for(let a=0;a<=24;a++){let o=a/24,s=(o-.5)*e,c=Math.sin(Math.PI*(.06+o*.9))**.68*t*.5;for(let e=0;e<=8;e++){let l=e/8*Math.PI,u=-Math.cos(l)*c,d=.12-Math.sin(l)*t*.24+.13*(2*o-1)**4;if(n.push(u,d,s),r.push(e/8,o),a&&e){let t=a*9+e;i.push(t-8-2,t,t-1,t-8-2,t-8-1,t)}}}let a=new $n;return a.setAttribute(`position`,new Z(n,3)),a.setAttribute(`uv`,new Z(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function qf({height:e=15,foot:t=6.5,camber:n=.65,side:r=1,rows:i=12,columns:a=7}={}){let o=[],s=[],c=[];for(let l=0;l<=i;l++)for(let u=0;u<=a;u++){let d=l/i,f=u/a,p=r*(t*(1-d))*f;if(o.push(p,1.15+d*e,n*Math.sin(f*Math.PI)*(1-d)*Math.sin(d*Math.PI*.9)),s.push(f,d),l&&u){let e=l*(a+1)+u;c.push(e-a-2,e-1,e,e-a-2,e,e-a-1)}}let l=new $n;return l.setAttribute(`position`,new Z(o,3)),l.setAttribute(`uv`,new Z(s,2)),l.setIndex(c),l.computeVertexNormals(),l}function Jf(e=2,t=.55,n=.4,r=9){let i=[],a=[],o=[],s=r;for(let r=0;r<=s;r++){let c=r/s,l=Math.sin(c*Math.PI)**.7*t;for(let t of[-1,0,1])i.push(t*l,e*c,n*c*c-Math.abs(t)*.14*l),a.push((t+1)/2,c);if(r)for(let e=0;e<2;e++){let t=r*3+e;o.push(t-3,t,t+1,t-3,t+1,t-2)}}let c=new $n;return c.setAttribute(`position`,new Z(i,3)),c.setAttribute(`uv`,new Z(a,2)),c.setIndex(o),c.computeVertexNormals(),c}function Yf(e){let t=new hn,n=new Map,r=new Set,i=new Set,a=new Set,o=[],s=[],c=(e,i,a=0,o=0,s=0,c=1,l=1,u=1,d=0,f=0,p=0,m=``)=>{t.position.set(a,o,s),t.rotation.set(f,d,p),t.scale.set(c,l,u),t.updateMatrix();let h=e.index?e.toNonIndexed():e.clone();h.applyMatrix4(t.matrix);for(let e of Object.keys(h.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||h.deleteAttribute(e);if(h.attributes.uv||h.setAttribute(`uv`,new Z(new Float32Array(h.attributes.position.count*2),2)),i.userData.albedoVertexLift&&h.attributes.color){let e=h.attributes.color;for(let t=0;t<e.count;t++)e.setXYZ(t,.78+e.getX(t)*.22,.78+e.getY(t)*.22,.78+e.getZ(t)*.22)}if(i.userData.physicalUV){let e=h.attributes.position,t=h.attributes.normal,n=new Float32Array(e.count*2),r=i.userData.physicalUV;for(let i=0;i<e.count;i++){let a=Math.abs(t.getX(i)),o=Math.abs(t.getY(i)),s=Math.abs(t.getZ(i));n[i*2]=(o>=a&&o>=s?e.getX(i):a>s?e.getZ(i):e.getX(i))/r,n[i*2+1]=(o>=a&&o>=s?e.getZ(i):e.getY(i))/r}h.setAttribute(`uv`,new Z(n,2))}if(!h.attributes.color){let e=new Float32Array(h.attributes.position.count*3),t=new X(i.userData.vertexFallback||`#ffffff`);for(let n=0;n<e.length;n+=3)e[n]=t.r,e[n+1]=t.g,e[n+2]=t.b;h.setAttribute(`color`,new Z(e,3))}let g=`${m||Math.floor(a/42)}:${i.uuid}`;return n.has(g)||n.set(g,{parts:[],material:i,zone:m||Math.floor(a/42)}),n.get(g).parts.push(h),r.add(i),e.dispose(),h},l=(e,t,n,r,i,a,o,s=0,l)=>c(new br(i,a,o),e,t,n,r,1,1,1,s,0,0,l),u=(e,t,n,r,i,a,o=10,s=i,l)=>c(new pc(s,i,a,o),e,t,n,r,1,1,1,0,0,0,l),d=(e,t,n,r=.06,i=6,a)=>{let o=new K(...t),s=new K(...n),l=s.clone().sub(o),u=new pc(r,r,l.length(),i);u.applyQuaternion(new G().setFromUnitVectors(new K(0,1,0),l.normalize()));let d=o.add(s).multiplyScalar(.5);return c(u,e,d.x,d.y,d.z,1,1,1,0,0,0,a)};function*f(){for(let[t,r]of n){let n=Bf(r.parts,!1);for(let e of r.parts)e.dispose();n.computeBoundingSphere();let i=new _r(n,r.material);i.name=`authored-${t.split(`:`)[0]}-${r.material.name}`,i.castShadow=!!r.material.userData.castShadow,i.receiveShadow=!0,e.add(i),a.add(n),o.push(i),yield`batch-${r.zone}`}return n.clear(),o}let p=e=>(s.push(e),e);function m(){for(let e of n.values())for(let t of e.parts)t.dispose();n.clear(),e.traverse(e=>{if(e.geometry&&a.add(e.geometry),e.material)for(let t of Array.isArray(e.material)?e.material:[e.material])r.add(t)});for(let e of a)e.dispose();for(let e of r){for(let t of Object.values(e))t?.isTexture&&!t.userData.borrowedEnvironment&&i.add(t);e.dispose()}for(let e of i)e.dispose();e.removeFromParent(),e.clear()}return{add:c,box:l,cylinder:u,beam:d,finish:f,track:p,dispose:m,materials:r,textures:i,zones:o}}var Xf=-8.35,Zf=new K(-.35,.1,-.93).normalize();function Qf(e,t,{id:n,deep:r,shallow:i,waveScale:a=1}){let o=new Or({uniforms:{uTime:{value:0},uWaveScale:{value:a},uSunColor:{value:new X(n===`marina`?`#ffd7a6`:n===`airshow`?`#f2dec0`:`#c6d7ef`)},uSunDirection:{value:Zf.clone()},uHorizon:{value:new X(`#f7a28d`)},uZenith:{value:new X(`#7d9fb4`)},uDeep:{value:new X(r)},uShallow:{value:new X(i)},uEvening:{value:0},uSkyMap:{value:null},uHasSkyMap:{value:0},uSkyRGBMRange:{value:0},uSkyTexel:{value:new W(1/1774,1/887)},uSkyMapping:{value:new K(0,.64,.27)},uBoatTrails:{value:[new ft(0,-500,1,0),new ft(0,-500,1,0)]}},vertexShader:`
      uniform float uTime, uWaveScale;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * .24 + uTime * .7) * cos(p.z * .31 + uTime * .38) * .075 * uWaveScale;
        p.y += sin(p.x * .59 - p.z * .42 + uTime * .92) * .028 * uWaveScale;
        vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,fragmentShader:`
      uniform float uTime, uWaveScale;
      uniform vec3 uSunDirection, uSunColor, uHorizon, uZenith, uDeep, uShallow;
      uniform float uEvening;
      uniform sampler2D uSkyMap;
      uniform float uHasSkyMap;
      uniform vec2 uSkyTexel;
      uniform vec3 uSkyMapping;
      uniform vec4 uBoatTrails[2];
      varying vec3 vWorld;
      ${Pu}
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
        vec3 water = mix(uShallow, uDeep, depth * ${n===`regatta`?`.66 + .32`:`.78 + .15`});
        float caustic = pow(max(0.0, sin(p.x * 1.8 + uTime * .18) * sin(p.y * 2.1 - uTime * .13)), 7.0);
        water += vec3(.016, .045, .032) * caustic * (1.0 - depth);
        vec3 colour = mix(water, sky, fresnel * .73);
        float sun = max(0.0, dot(reflection, uSunDirection));
        float sparkle = pow(sun, 320.0) * 2.0 + pow(sun, 30.0) * .12;
        colour += uSunColor * sparkle;
        // Stretch the sunset into a broken path across the small surface ripples.
        float sunTrack = pow(max(dot(normalize(reflection.xz), normalize(uSunDirection.xz)), 0.0), 54.0);
        sunTrack *= exp(-abs(reflection.y - uSunDirection.y) * 6.0);
        float broken = .2 + .8 * pow(max(0.0, sin(p.x * 5.1 + p.y * 7.4 + uTime * .65)), 4.0);
        colour += uSunColor * sunTrack * broken * .18;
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
      }`,side:2}),s=new Gr(t-e+800,1e3,80,48);s.rotateX(-Math.PI/2);let c=new _r(s,o);return c.position.set((e+t)/2,Xf,-100),c.frustumCulled=!1,c.name=`${n}Water`,c.userData.environmentId=n,{ocean:c,material:o}}var $f={airshow:{albedo:`./textures/geology/airshow-albedo-2588b93fabfe.webp`,normal:`./textures/geology/airshow-normal-7ea65655b462.webp`,orm:`./textures/geology/airshow-orm-18b46ddd3346.webp`,normalScale:.32},regatta:{albedo:`./textures/geology/regatta-albedo-1f52dafc59bf.webp`,normal:`./textures/geology/regatta-normal-54c7a90bafdf.webp`,orm:`./textures/geology/regatta-orm-6e3d7be31814.webp`,normalScale:.38}};function ep(e,{warm:t=!1,worldCells:n=!1}={}){return e.onBeforeCompile=e=>{e.uniforms.coastRoomWarm={value:+!!t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
      totalEmissiveRadiance+=vec3(.10,.052,.018)*lamp*coastRoomWarm;`)},e.customProgramCacheKey=()=>`coastal-interior-1-${Number(t)}-${Number(n)}`,e}var tp=Math.PI*2,np=We.clamp,rp=e=>{let t=np(e,0,1);return t*t*(3-2*t)},ip=(e,t)=>e>=0&&e<t?Math.sin(Math.PI*e/t)**2:0,ap=e=>e&&[e.x,e.y,e.z].every(Number.isFinite),op=e=>({x:e.x,y:e.y,z:e.z}),sp=Object.freeze({marina:{altitude:-1.2,depth:-24,radius:12,birdRate:.14,fish:1,fishHeight:1.35,signature:`quay-gulls-and-harbour-yield`},airshow:{altitude:10.5,depth:-31,radius:16,birdRate:.11,fish:2,fishHeight:1.8,signature:`gorge-thermal-and-silver-leaps`},regatta:{altitude:.8,depth:-26,radius:15,birdRate:.13,fish:3,fishHeight:1.6,signature:`paired-tack-and-flying-fish`}});function cp(){let e=[],t=[],n=[],r=[],i=[[-.38,.025],[-.27,.09],[-.08,.13],[.14,.115],[.31,.065],[.4,.01]];for(let[r,a]of i)for(let i=0;i<8;i++){let o=i/8*tp;e.push(r,Math.cos(o)*a,Math.sin(o)*a*.64),t.push(0,Math.cos(o),Math.sin(o));let s=new X(Math.cos(o)>0?`#527b7d`:`#d7ddd0`);n.push(s.r,s.g,s.b)}for(let e=1;e<i.length;e++)for(let t=0;t<8;t++){let n=(e-1)*8+t,i=(e-1)*8+(t+1)%8;r.push(n,n+8,i,i,n+8,i+8)}let a=e.length/3;e.push(-.33,0,0,-.58,.17,0,-.5,0,0,-.58,-.17,0),t.push(0,0,1,0,0,1,0,0,1,0,0,1);for(let e=0;e<4;e++)n.push(.29,.43,.42);r.push(a,a+1,a+2,a,a+2,a+3);let o=new $n;return o.setAttribute(`position`,new Z(e,3)),o.setAttribute(`normal`,new Z(t,3)),o.setAttribute(`color`,new Z(n,3)),o.setIndex(r),o.computeVertexNormals(),o.computeBoundingSphere(),o}function lp(e,t){let n=e?.mesh,r=n?.geometry,i=n?.material;if(!r||!i||Array.isArray(i))return null;let a=r.getAttribute(`lifeWing`),o=i.onBeforeCompile,s=i.customProgramCacheKey,c=new us(new Float32Array(t*3),3);c.setUsage(ge),r.setAttribute(`lifeWing`,c);let l={value:0};return i.onBeforeCompile=function(e,t){o.call(this,e,t),e.uniforms.uEnvironmentLifeTime=l,e.vertexShader=`uniform float uEnvironmentLifeTime;\nattribute vec3 lifeWing;\n${e.vertexShader}`,e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      float lifeNormalAngle = sign(position.x) * smoothstep(.08, .72, abs(position.x)) * lifeWing.y * (.08 + .34 * sin(uEnvironmentLifeTime * 7.4 + lifeWing.x));
      float lifeNormalX = objectNormal.x;
      objectNormal.x = cos(lifeNormalAngle) * lifeNormalX - sin(lifeNormalAngle) * objectNormal.y;
      objectNormal.y = sin(lifeNormalAngle) * lifeNormalX + cos(lifeNormalAngle) * objectNormal.y;
    `),e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float lifeReach = smoothstep(.08, .72, abs(position.x));
      float lifeBeat = sin(uEnvironmentLifeTime * 7.4 + lifeWing.x);
      float lifeAngle = sign(position.x) * lifeReach * lifeWing.y * (.08 + .34 * lifeBeat);
      float lifeX = transformed.x;
      transformed.x = cos(lifeAngle) * lifeX - sin(lifeAngle) * transformed.y;
      transformed.y = sin(lifeAngle) * lifeX + cos(lifeAngle) * transformed.y;
      transformed.x *= 1.0 - lifeWing.z * lifeReach * .78;
      transformed.z -= abs(position.x) * lifeWing.z * .35;
    `)},i.customProgramCacheKey=function(){return`${s.call(this)}|environment-life-wings-v1`},i.needsUpdate=!0,{time:l,phases:c,dispose(){a?r.setAttribute(`lifeWing`,a):r.deleteAttribute(`lifeWing`),i.onBeforeCompile=o,i.customProgramCacheKey=s,i.needsUpdate=!0}}}function up({environmentId:e=`marina`,group:t,boats:n=[],birds:r=null,route:i,seaY:a=-8.35}={}){if(!t?.isObject3D)throw TypeError(`Environment life needs its owning group`);if(!i||!Number.isFinite(i.startX)||!Number.isFinite(i.endX)||i.endX<=i.startX)throw TypeError(`Environment life needs a finite route`);let o=sp[e]?e:`marina`,s=sp[o],c=new zo;c.name=`${o}-local-life`,t.add(c);let l=new hn,u=new Gt,d=new cl({color:`#ffffff`,vertexColors:!0,roughness:.58,metalness:.08,side:2}),f=new vs(cp(),d,3);f.name=`${o}-leaping-fish`,f.frustumCulled=!1,f.count=0;let p=new Fn({color:`#d4e2dd`,transparent:!0,opacity:.32,depthWrite:!1}),m=new vs(new il(.085),p,9);m.name=`${o}-fish-spray`,m.frustumCulled=!1,m.count=0,f.instanceMatrix.setUsage(ge),m.instanceMatrix.setUsage(ge),c.add(f,m);let h=Math.min(6,r?.mesh?.count??r?.vectors?.length??0),g=r?.vectors??Array.from({length:h},()=>new K),_=lp(r,h),v=n.filter(e=>e?.group?.isObject3D).map((e,t)=>({...e,phase:Number.isFinite(e.phase)?e.phase:t*.81,baseX:Number.isFinite(e.baseX)?e.baseX:e.group.position.x,baseZ:Number.isFinite(e.baseZ)?e.baseZ:e.group.position.z,baseYaw:Number.isFinite(e.baseYaw)?e.baseYaw:e.group.rotation.y,scale:Number.isFinite(e.scale)?e.scale:e.group.scale.x,transit:e.transit===!0&&!e.main,velocity:new K,reactionAt:-1/0,reactionSide:1})),y=v.filter(e=>e.transit).slice(0,2);for(let e of v)e.transit&&!y.includes(e)&&(e.transit=!1);let b=[new ft(0,-500,1,0),new ft(0,-500,1,0)],x=v.filter(e=>!e.transit),S=Array.from({length:h},()=>({at:-1/0,duration:4.6,strength:0,kind:null})),C=Array.from({length:3},()=>({at:-1/0,x:0,z:-13,direction:1,height:1,duration:1.25,delay:0})),w=new Set,T=[],E=[],D={release:0,catch:0,low:0,water:0},O=i.endX-i.startX,k=0,A=null,j=0,M=!1,N=-1/0,P=0,F=0,ee=0,te=-1/0,ne=0,I=null;function re(e,t){if(!e||!Object.hasOwn(D,e.type)||!Number.isFinite(e.time)||!ap(e.position))return;let n=`${e.id??``}:${e.time}:${e.type}`;if(w.has(n))return;w.add(n),T.push(n),T.length>32&&w.delete(T.shift()),D[e.type]++,I={type:e.type,time:e.time,active:e.active,id:e.id,position:op(e.position)},E.push(I),E.length>8&&E.shift();let r=e.position.x-24,i=-1,a=-1,c=1/0,l=1/0;for(let e=0;e<h;e++){let t=Math.abs(g[e].x-r);t<c?(a=i,l=c,i=e,c=t):t<l&&(a=e,l=t)}if(e.type!==`release`||D.release%3==1)for(let t of[i,a])t>=0&&Math.abs(g[t].x-r)<65&&(S[t].at=e.time,S[t].strength=e.type===`water`?1.25:e.type===`low`?1:.65,S[t].kind=e.type,ee++);if(e.type===`water`||e.type===`low`||o===`regatta`&&e.type===`catch`&&D.catch%3==0)for(let t of y)Math.abs(t.group.position.x-r)<52&&(t.reactionAt=e.time,t.reactionSide=t.group.position.x<r?-1:1,F++);let u=e.type===`catch`&&D.catch%(o===`marina`?4:o===`airshow`?3:5)==1;if(u&&(te=e.time,ne++),(e.type===`low`||e.type===`water`||u)&&e.time-N>=4.5){N=e.time;let n=Number.isFinite(t.velocity?.x)&&t.velocity.x<0?-1:1;for(let t=0;t<s.fish;t++)Object.assign(C[t],{at:e.time,x:e.position.x-16.5+t*.62,z:-13.5-t*.6,direction:n,height:s.fishHeight+t*.13,duration:1.2+t*.05,delay:t*.17}),P++}}function L(e){let t=np(j/4,-1,1);for(let n of v){let r=n.group.position,i=n.group.rotation,s=e-n.reactionAt,c=ip(s,7),l=s>=0&&s<7?Math.sin(2*Math.PI*s/7)*Math.PI/7:0;if(n.transit){let t=Math.min(o===`regatta`?17:12,O/9),a=o===`regatta`?.041:.034,s=e*a+n.phase;r.x=n.baseX+Math.sin(s)*t+c*n.reactionSide*2,r.z=Math.min(-12,n.baseZ-3.3-Math.cos(s)*1.5-c*2.4),n.velocity.set(Math.cos(s)*t*a+l*n.reactionSide*2,0,Math.sin(s)*1.5*a-l*2.4),i.y=Math.atan2(n.velocity.x,n.velocity.z)}else r.x=n.baseX,r.z=n.baseZ,n.velocity.set(0,0,0),i.y=n.baseYaw+Math.sin(e*.18+n.phase)*.009;r.y=a+.1+Math.sin(e*.68+n.phase)*.035,i.x=Math.cos(e*.39+n.phase)*.008,i.z=Math.sin(e*.55+n.phase)*.009+t*(n.main?.006:.018),n.group.updateMatrix()}for(let e=0;e<b.length;e++){let t=y[e];if(!t||t.velocity.lengthSq()<.0025){b[e].set(0,-500,1,0);continue}let n=t.velocity.length();b[e].set(t.group.position.x,t.group.position.z,t.velocity.x/n,t.velocity.z/n)}}function R(e,t=!0){if(h){t&&r.update?.(e,(i.startX+i.endX)/2),_&&(_.time.value=e);for(let t=0;t<h;t++){let n=t*1.71,a=e*s.birdRate+n,c=i.startX+O*(t+.5)/h-27,u=S[t],d=ip(e-u.at,u.duration)*u.strength,f=o===`airshow`?ip(e-te-t*.1,7):0,p=g[t];p.set(c+Math.sin(a)*s.radius,s.altitude+t%2*2.5+Math.sin(a*.71)*1.5,s.depth-t%3*2.4+Math.cos(a)*3),p.x+=d*(t%2?-3:3),p.y+=d*3.4+f*4.5,p.z-=d*3;let m=0;if(o===`marina`&&t%3==0&&x.length){let n=x[t/3%x.length],r=(e+t*4.7)%42;m=r<18?1:r<22?1-rp((r-18)/4):r>38?rp((r-38)/4):0,m*=1-np(d*1.5,0,1),l.position.set(.65,.4+.04/n.scale,-1.4).applyMatrix4(n.group.matrix),p.lerp(l.position,m)}let v=Math.cos(a)*s.radius*s.birdRate,y=-Math.sin(a)*3*s.birdRate,b=Math.atan2(v,y),C=Math.sin(a)*.3+d*(t%2?-.28:.28);if(l.position.copy(p),l.rotation.set(-.035+f*.12,b,C*(1-m)),l.scale.setScalar((o===`airshow`?1.12:.86)*(1-m*.05)),l.updateMatrix(),r.mesh?.setMatrixAt(t,l.matrix),_){let r=(e+t*.37)%6<1.65||d>.1?1:.14;_.phases.setXYZ(t,n,r*(1-m),m)}}r.mesh&&(r.mesh.instanceMatrix.needsUpdate=!0),_&&(_.phases.needsUpdate=!0)}}function z(e){let t=0,n=0;for(let r=0;r<C.length;r++){let i=C[r],s=(e-i.at-i.delay)/i.duration;if(s<0||s>1)continue;let c=o===`regatta`?2.5:1.9,u=i.x+i.direction*c*s,d=a+.09+Math.sin(s*Math.PI)*i.height,p=Math.cos(s*Math.PI)*Math.PI*i.height/i.duration;if(l.position.set(u,d,i.z-Math.sin(s*Math.PI)*.24),l.rotation.set(0,i.direction<0?Math.PI:0,Math.atan2(p,c/i.duration)),l.scale.setScalar(.95+r*.06),l.updateMatrix(),f.setMatrixAt(t++,l.matrix),s>.77)for(let e=0;e<3;e++){let t=(s-.77)/.23,o=e*tp/3+r;l.position.set(i.x+i.direction*c+Math.cos(o)*t*.45,a+.12+Math.sin(t*Math.PI)*.36,i.z+Math.sin(o)*t*.45),l.rotation.set(o,t*2,o*.7),l.scale.setScalar((1-t)*.6),l.updateMatrix(),m.setMatrixAt(n++,l.matrix)}}f.count=t,m.count=n,t&&(f.instanceMatrix.needsUpdate=!0),n&&(m.instanceMatrix.needsUpdate=!0)}function ie(e,t={},n=[]){if(!(M||!Number.isFinite(e)||t.mode&&t.mode!==`playing`)){if(A!==null&&e<A-.01){w.clear(),T.length=0,N=-1/0,te=-1/0;for(let e of S)e.at=-1/0;for(let e of C)e.at=-1/0;for(let e of y)e.reactionAt=-1/0}k=e,j=Number.isFinite(t.wind)?t.wind:0,A===null&&n.length&&(L(e),R(e,!1));for(let e of n)re(e,t);L(e),R(e),z(e),A=e}}function B(){let e=e=>{let t=[];for(let n=0;n<e.count;n++)e.getMatrixAt(n,u),t.push(op(new K().setFromMatrixPosition(u)));return t};return{environmentId:o,disposed:M,time:k,wind:j,counts:{...D},recent:E.map(e=>({...e,position:{...e.position}})),lastEvent:I?{...I,position:{...I.position}}:null,signature:{kind:s.signature,count:ne,active:ip(k-te,7)>0},boats:v.map(e=>({main:!!e.main,transit:e.transit,anchor:{x:e.baseX,z:e.baseZ},position:op(e.group.position),yaw:e.group.rotation.y,velocity:op(e.velocity),reacting:ip(k-e.reactionAt,7)>0})),birds:g.slice(0,h).map((e,t)=>({...op(e),reacting:ip(k-S[t].at,S[t].duration)>0,perched:_?_.phases.getZ(t)>.95:!1,wingbeat:_?_.phases.getY(t):null})),fish:e(f),spray:e(m),boatTrails:b.map(e=>e.toArray()),totals:{fishLeaps:P,boatYields:F,birdResponses:ee},resources:{ownedMeshes:M?0:2,ownedGeometries:M?0:2,ownedMaterials:M?0:2,fishCapacity:3,sprayCapacity:9,birdCapacity:h,navigationCapacity:y.length,historyCapacity:8,dedupCapacity:32,networkAssets:0}}}function ae(){if(!M){M=!0,_?.dispose();for(let e of[f,m])e.count=0,e.geometry.dispose(),e.material.dispose(),e.dispose();c.removeFromParent(),c.clear();for(let e of b)e.set(0,-500,1,0)}}return{update:ie,inspect:B,dispose:ae,group:c,boatTrails:b}}function dp(){let e;if(typeof document<`u`){let t=document.createElement(`canvas`);t.width=512,t.height=1024;let n=t.getContext(`2d`);for(let e=1;e<25;e++){let t=e/25,r=(1-t)*1024,i=Math.sin(t*Math.PI)*238;for(let a of[-1,1]){let o=256+a*i,s=r+63+21*t,c=n.createLinearGradient(256,r,o,s);c.addColorStop(0,`#526a37`),c.addColorStop(.55,e%3?`#78904b`:`#839751`),c.addColorStop(1,`#a4a664`),n.fillStyle=c,n.beginPath(),n.moveTo(256,r-10),n.bezierCurveTo(256+a*i*.4,r+1,o-a*i*.13,s-20,o,s),n.bezierCurveTo(o-a*i*.22,s+5,256+a*i*.35,r+27,256,r+14),n.closePath(),n.fill(),n.strokeStyle=`rgba(195,197,130,.24)`,n.lineWidth=1.2,n.beginPath(),n.moveTo(256,r+1),n.quadraticCurveTo(256+a*i*.48,r+28,o,s),n.stroke()}}n.strokeStyle=`#96a45e`,n.lineWidth=5,n.beginPath(),n.moveTo(256,1024),n.lineTo(256,0),n.stroke();let r=n.getImageData(0,0,512,1024);for(let e=0;e<r.data.length;e+=4)r.data[e+3]||(r.data[e]=106,r.data[e+1]=128,r.data[e+2]=71);n.putImageData(r,0,0),e=new Is(t),e.colorSpace=ce,e.anisotropy=4}let t={value:0},n=new cl({color:16777215,map:e,roughness:.93,metalness:0,envMapIntensity:.58,emissive:2109967,emissiveIntensity:.12,side:2,alphaTest:e?.09:0,alphaToCoverage:!0});return n.userData.palmTime=t,n.onBeforeCompile=e=>{e.uniforms.coastPalmTime=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 palmWind;attribute vec3 palmTangent;attribute vec3 palmRoot;uniform float coastPalmTime;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      vec3 palmShift=vec3(sin(coastPalmTime*.83+palmWind.y)*.11,sin(coastPalmTime*1.17+palmWind.y)*.045,cos(coastPalmTime*.61+palmWind.y)*.08);
      vec3 palmSlope=palmTangent+2.*palmWind.x*palmShift;
      objectNormal=normalize(cross(vec3(palmWind.z,0.,palmWind.w),palmSlope));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float rootMask=smoothstep(-6.8,4.,palmRoot.y);
      vec3 rootShift=vec3(rootMask*rootMask*sin(coastPalmTime*.63+palmRoot.x*.035+palmRoot.z*.025)*.095,0.,rootMask*sin(coastPalmTime*.49+palmRoot.x*.047)*.045);
      transformed+=rootShift+palmShift*palmWind.x*palmWind.x;`)},n.customProgramCacheKey=()=>`coast-palm-frond-v2`,n}function fp(e,t){let n=[],r=[],i=[],a=[],o=[],s=[];for(let c=0;c<16;c++){let l=c*2.39996+.25*t(),u=3.4+t()*1.8,d=c<3,f=c>=3&&c<10,p=Math.cos(l),m=Math.sin(l),h=-m,g=p,_=n.length/3;for(let t=0;t<=14;t++){let c=t/14,v=u*c*(d?.55:1),y=d?3.2*c-1.1*c*c:Math.sin(c*Math.PI*.88)*(f?1.9:1.3)-c*c*(f?1.25:2.4),b=d?3.2-2.2*c:Math.cos(c*Math.PI*.88)*Math.PI*.88*(f?1.9:1.3)-2*c*(f?1.25:2.4),x=u*(d?.55:1);for(let t of[-1,1])n.push(e.x+p*v+h*1.02*t,e.y+y,e.z+m*v+g*1.02*t),r.push((t+1)/2,c),a.push(c,l+e.x*.11,h,g),o.push(p*x,b,m*x),s.push(e.x,e.y,e.z);if(t){let e=_+(t-1)*2,n=e+1,r=e+2,a=e+3;i.push(e,n,r,n,a,r)}}}let c=new $n;return c.setAttribute(`position`,new Z(n,3)),c.setAttribute(`uv`,new Z(r,2)),c.setAttribute(`palmWind`,new Z(a,4)),c.setAttribute(`palmTangent`,new Z(o,3)),c.setAttribute(`palmRoot`,new Z(s,3)),c.setIndex(i),c.computeVertexNormals(),c}var pp=Object.freeze([`marina`,`airshow`,`regatta`]),mp=e=>e===`boardwalk`?`airshow`:pp.includes(e)?e:`marina`,hp=Of(),gp={marina:[0,20],airshow:[24,52],regatta:[56,92]},_p={marina:{deep:`#206c86`,shallow:`#64cfc6`,waves:.72,stone:`#d9ccb1`,wood:`#af8155`,leaf:`#598a47`,metal:`#6f8a8a`,landmarks:[`tide-pavilion`,`courtyard-hotel`,`lighthouse-jetty`]},airshow:{deep:`#236f70`,shallow:`#75cbb2`,waves:.46,stone:`#d9d0af`,wood:`#827052`,leaf:`#58a35d`,metal:`#687c74`,landmarks:[`stone-portal`,`hanging-cascade`,`eagles-belvedere`]},regatta:{deep:`#205a84`,shallow:`#45aebc`,waves:1.15,stone:`#465d70`,wood:`#8c7c65`,leaf:`#6f8f6a`,metal:`#718da0`,landmarks:[`sunken-organ-pipes`,`fan-sail-trimaran`,`caldera-crown`]}};function vp(e){let t=gp[mp(e)];return{startIndex:t[0],endIndex:t[1],startX:hp[t[0]].x,endX:hp[t[1]].x}}var yp=(e,t)=>e+t*1.22;function bp(e,t){let n=_p[e],r=[],i=[],a=[],o=[],s=(n,r,i={})=>{let a=new cl({color:r,roughness:.88,...i});return a.name=`${e}-${n}`,t.materials.add(a),a},c=s(`geology`,`#ffffff`,{vertexColors:!0,roughness:.94});c.userData.vertexFallback=n.stone;let l=new Uint8Array(65536),u=new Uint8Array(65536);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=(e*128+t)*4,r=Math.sin(t*.61+e*.27)*Math.sin(e*.42-t*.13),i=Math.cos(t*.38-e*.71);l[n]=128+r*8,l[n+1]=128+i*7,l[n+2]=254,l[n+3]=255,u[n]=u[n+1]=u[n+2]=215+r*12,u[n+3]=255}let d=e=>{let n=new os(e,128,128,ee);return n.wrapS=n.wrapT=S,n.generateMipmaps=!0,n.minFilter=A,n.needsUpdate=!0,t.textures.add(n),n};c.normalMap=d(l),c.normalScale=new W(.25,.25),c.roughnessMap=d(u);let f={rock:c,stone:s(`cut-stone`,n.stone),wood:s(`marine-timber`,n.wood),metal:s(`patinated-metal`,n.metal,{metalness:.65,roughness:.42}),cream:s(`mineral-ivory`,`#ead9b5`),terracotta:s(`terracotta`,`#cd795f`),sage:s(`sage-stucco`,`#91b9a4`),glass:s(`recessed-glazing`,`#3a5a60`,{metalness:.58,roughness:.2,envMapIntensity:1.1}),leaf:s(`broadleaf`,n.leaf,{side:2,roughness:.93,vertexColors:!1}),sail:s(`woven-sail`,`#f0e4c8`,{side:2,roughness:.89}),hull:s(`painted-hull`,e===`regatta`?`#df795e`:`#e5ede5`,{roughness:.36,metalness:.12}),soffit:s(`shaded-soffits`,`#726f62`),room:s(`room-curtains`,`#d1c6b0`),seam:s(`sail-seams`,`#9aa9aa`,{roughness:1}),foam:s(`waterfall`,`#b4ced1`,{roughness:.32,metalness:.1,side:2}),poolFoam:s(`cascade-foam`,`#a4bebc`,{transparent:!0,opacity:.24,depthWrite:!1,side:2}),warm:s(`practical-lamps`,`#e4b67a`,{emissive:`#d6a35f`,emissiveIntensity:e===`regatta`?.85:.15,roughness:.7})};ep(f.glass,{warm:!0});for(let e of[`rock`,`cream`,`sage`,`terracotta`,`wood`,`stone`])f[e].userData.castShadow=!0;if(e===`marina`&&typeof document<`u`){let e=new Pl;for(let[n,s]of[[`stone`,`stone`],[`wood`,`timber`],[`cream`,`stucco`]]){let c=(n,c=!1)=>{let l=`./textures/coast/${s}-${n}.webp`;o.push(l);let u=e.load(l,()=>{i.push(l)},void 0,()=>{a.push(l)});return u.colorSpace=c?ce:``,u.wrapS=u.wrapT=S,u.anisotropy=4,t.textures.add(u),r.push(new Promise(e=>{let t=()=>{i.includes(l)?e(!0):a.includes(l)?e(!1):setTimeout(t,12)};t()})),u},l=c(`arm`);Object.assign(f[n],{map:c(`albedo`,!0),normalMap:c(`normal`),roughnessMap:l,aoMap:l,aoMapIntensity:.35,normalScale:new W(.25,.25)})}for(let e of[f.sage,f.terracotta]){for(let t of[`map`,`normalMap`,`roughnessMap`,`aoMap`])e[t]=f.cream[t];e.normalScale=f.cream.normalScale.clone(),e.aoMapIntensity=.35,e.userData.physicalUV=2.5}}if(e!==`marina`&&typeof document<`u`){let n=new Pl,s=$f[e],l=(e,s=!1)=>{o.push(e);let c=n.load(e,()=>i.push(e),void 0,()=>a.push(e));return c.colorSpace=s?ce:``,c.wrapS=c.wrapT=S,c.anisotropy=4,t.textures.add(c),r.push(new Promise(t=>{let n=()=>{i.includes(e)?t(!0):a.includes(e)?t(!1):setTimeout(n,12)};n()})),c};c.map=l(s.albedo,!0),c.normalMap=l(s.normal);let u=l(s.orm);c.roughnessMap=u,c.aoMap=u,c.aoMapIntensity=.55,c.normalScale.set(s.normalScale,s.normalScale),c.userData.physicalUV=0,c.userData.albedoVertexLift=!0,c.userData.vertexFallback=`#eeeeea`}for(let e of[`cream`,`stone`,`wood`])f[e].userData.physicalUV=e===`wood`?1.5:2.5;return{m:f,assets:o,loaded:i,failed:a,ready:Promise.all(r).then(e=>e.every(Boolean))}}function xp(e,t,n,r,i=5,a=8,o=$+.55){e.box(t.wood,n,o-.14,r,i,.28,a);for(let s of[-i*.42,i*.42])for(let i of[-a*.4,a*.4])e.cylinder(t.wood,n+s,$-.45+(o-$)/2,r+i,.14,o-$+1.3,8);for(let s of[-i*.43,i*.43])e.beam(t.metal,[n+s,o+.08,r-a*.48],[n+s,o+.08,r+a*.48],.035)}function Sp(e,t,n,r,i,a,o,s,c=.9){let l=new gc;l.moveTo(-a/2+c,-s/2),l.lineTo(a/2-c,-s/2),l.quadraticCurveTo(a/2,-s/2,a/2,-s/2+c),l.lineTo(a/2,s/2-c),l.quadraticCurveTo(a/2,s/2,a/2-c,s/2),l.lineTo(-a/2+c,s/2),l.quadraticCurveTo(-a/2,s/2,-a/2,s/2-c),l.lineTo(-a/2,-s/2+c),l.quadraticCurveTo(-a/2,-s/2,-a/2+c,-s/2);let u=new Qc(l,{depth:o,bevelEnabled:!1,curveSegments:5,steps:1});u.rotateX(-Math.PI/2),e.add(u,t,n,r,i)}function*Cp(e,t,n,r,{width:i=16,height:a=12,depth:o=11,color:s=t.cream}={}){let c=$+.55,l=Math.max(2,Math.round(a/3.1)),u=2.95,d=Math.max(3,Math.round(i/3.4)),f=(i-1.2)/d,p=r+o/2;e.box(s,n,c+a/2,r-o/2+.2,i,a,.4),e.box(t.soffit,n,c+.25,r,i,.5,o);for(let a=0;a<l;a++){let l=c+1.5+a*u;e.box(s,n,l-1.32,r,i,.3,o);for(let r=0;r<d;r++){let o=n-i/2+.6+f*(r+.5),c=f*.69;e.box(s,o-f/2+.12,l,p,.3,2.6,.65),e.box(s,o,l+1.1,p,f,.4,.65),e.box(t.soffit,o,l-1.1,p-.22,f,.16,1.05),e.box(t.glass,o,l,p-.78,c,1.96,.1);for(let n of[-1,1])e.box(t.stone,o+n*c*.55,l,p-.35,.13,2.08,.82);e.box(t.metal,o+.13,l,p-.69,.035,1.96,.055),(r+a)%3!=0&&e.box(t.room,o-c*.32,l+.04,p-.66,.21,1.88,.025),e.box(s,o,l-1.13,p+.55,f-.12,.2,1.48),e.box(t.soffit,o,l-1.26,p+.55,f-.18,.055,1.4),e.box(t.stone,o,l-.87,p+1.2,f-.13,.34,.17),e.beam(t.metal,[o-f*.44,l-.34,p+1.2],[o+f*.44,l-.34,p+1.2],.035);for(let t of[-1,1])e.box(s,o+f*.46*t,l-.79,p+.55,.14,.7,1.4)}let m=(o-1)/3;for(let a=0;a<3;a++){let c=r-o/2+.5+m*(a+.5),u=n+i/2;e.box(s,u,l,c-m*.5+.1,.6,2.6,.25),e.box(s,u,l+1.1,c,.6,.4,m),e.box(t.glass,u-.72,l,c,.08,1.96,m*.63),e.box(t.soffit,u-.2,l-1.1,c,1,.16,m),e.box(s,u+.46,l-1.13,c,1.3,.2,m-.15),e.box(t.stone,u+1.03,l-.87,c,.17,.34,m-.15),e.beam(t.metal,[u+1.03,l-.34,c-m*.4],[u+1.03,l-.34,c+m*.4],.035)}yield`marina-constructed-loggias`}let m=c+l*u;Sp(e,s,n,m,r,i+.8,.28,o+.8,1.2);for(let t of[-1,1])e.box(s,n+t*i/2,m+.5,r,.28,.7,o),e.box(s,n,m+.5,r+t*o/2,i,.7,.28),e.cylinder(s,n+t*(i/2-.45),c+a*.48,p-.3,.48,a*.96,14);for(let r=0;r<3;r++)e.box(t.stone,n,m-.7+r*.25,p+.14,i,.12,.3);let h=n-i*.2,g=r-o*.16;for(let n of[-1,1])for(let r of[-1,1])e.box(t.wood,h+n*2.4,m+1.1,g+r*1.6,.12,1.9,.12);for(let n=0;n<7;n++)e.box(t.wood,h-2.5+n*.83,m+2.02,g,.15,.14,3.5);e.box(s,n+i*.27,m+.45,r-o*.2,2.3,.6,1.9),wp(e,t,n+i*.27,m+.76,r-o*.2,{scale:.7,seed:Math.abs(Math.round(n*10))})}function wp(e,t,n,r,i,{scale:a=1,seed:o=1,tree:s=!1}={}){let c=Hf(o);if(s&&t.leaf.name===`airshow-broadleaf`){e.beam(t.wood,[n,r,i],[n+.45*a,r+5*a,i-.2*a],.18*a,7);for(let o=0;o<3;o++){let s=o*2.39996+.22*c(),l=[n+.3*a,r+3.45*a,i-.13*a],u=[n+Math.cos(s)*1.15*a,r+(4.8+o%2*.2)*a,i+Math.sin(s)*1.15*a];e.beam(t.wood,l,u,.055*a,6);for(let n=0;n<9;n++){let r=.52+n*.055,i=We.lerp(l[0],u[0],r),d=We.lerp(l[1],u[1],r),f=We.lerp(l[2],u[2],r);e.add(Jf((.85+c()*.2)*a,.32*a,.18*a,3),t.leaf,i,d,f,1,1,1,s+n*2.39996,.42+n%3*.24,.1*Math.sin(o+n))}}return}s&&e.beam(t.wood,[n,r,i],[n+.45*a,r+5*a,i-.2*a],.18*a,7);let l=r+(s?4.6*a:0),u=s?11:7;for(let r=0;r<u;r++){let o=r*2.39996+c()*.3,u=s?.9+c()*.5:.35+c()*.8;e.add(Jf((s?2.3:1.6)*a,(s?.75:.4)*a,.5*a),t.leaf,n,l,i,1,1,1,o,u,0)}}function Tp(e,t,n,r,i,a){let o=Hf(a),s=r+7;e.beam(t.wood,[n,r,i],[n+.35,r+3.5,i-.15],.24,8),e.beam(t.wood,[n+.35,r+3.5,i-.15],[n+.65,s,i-.25],.15,8);for(let a=0;a<6;a++){let c=a*2.39996,l=1.8+o()*1.4,u=n+.5+Math.cos(c)*l,d=i+Math.sin(c)*l,f=s-.8+o()*1.2;e.beam(t.wood,[n+.45,r+4.8,i-.15],[u,f,d],.065,6);for(let n=0;n<2;n++){let r=c+(n?1:-1)*.58,i=u+Math.cos(r)*.78,s=d+Math.sin(r)*.78,l=f+.18+o()*.28;e.beam(t.wood,[u,f,d],[i,l,s],.025,5);for(let n=0;n<3;n++){let c=.32+n*.3,p=u+(i-u)*c,m=f+(l-f)*c,h=d+(s-d)*c;e.add(Jf(.82+o()*.34,.21+o()*.11,.2),t.leaf,p,m,h,1,1,1,r+(n%2?-.78:.78),.72+o()*.4,.13*Math.sin(a+n))}}}}function Ep(){let e=Wf({rx:5.2,rz:3.5,height:1.7,seed:881,kind:`coastal`,segments:20,rings:5}),t=Array.from(e.attributes.position.array),n=Array.from(e.attributes.uv.array),r=Array.from(e.attributes.color.array),i=Array.from(e.index.array),a=t.length/3;for(let e=0;e<=20;e++)t[e*3+1]=.55;t.push(0,-1.65,0),n.push(0,0),r.push(...r.slice(315,318));let o=t.length/3;for(let e=0;e<=20;e++){let i=105+e;t.push(...t.slice(i*3,i*3+3)),n.push(t[i*3]/3,t[i*3+2]/3),r.push(...r.slice(i*3,i*3+3))}for(let e=0;e<20;e++)i.push(a,o+e,o+e+1);return e.setAttribute(`position`,new Z(t,3)),e.setAttribute(`uv`,new Z(n,2)),e.setAttribute(`color`,new Z(r,3)),e.setIndex(i),e.deleteAttribute(`normal`),e.computeVertexNormals(),e}function Dp(e,t,n,r,i,a){let o=new _r(n,t.rock);o.position.set(r,i,a),o.updateMatrixWorld(!0);let s=new ru,c=new K(0,-1,0),l=(e,t)=>{s.set(new K(r+e,i+12,a+t),c);let n=s.intersectObject(o,!1)[0];if(!n||n.face.normal.y<.6)throw Error(`Grounded grove needs a real upward ledge face`);return n.point},u=[[0,0],[-1.6,-.15],[1.5,.3]].map(([e,t])=>l(e,t)),d=u[0],f=d.clone().add(new K(.2,3.8,-.1));e.beam(t.wood,d.toArray(),f.toArray(),.15,8);for(let[n,r]of[[-.85,-.3],[.75,.3],[.1,.75]]){let i=l(n,r);e.beam(t.wood,[d.x,d.y+.34,d.z],i.toArray(),.07,6)}for(let n=0;n<4;n++){let r=n*2.39996,i=f.x+Math.cos(r)*1.15,a=f.z+Math.sin(r)*1.15,o=f.y-.35+n%2*.3;e.beam(t.wood,[d.x+.12,d.y+2.8,d.z],[i,o,a],.055,6);for(let n=0;n<6;n++){let s=.4+n*.12,c=We.lerp(d.x+.12,i,s),l=We.lerp(d.y+2.8,o,s),u=We.lerp(d.z,a,s);e.add(Jf(.72+n%3*.11,.22,.18),t.leaf,c,l,u,1,1,1,r+(n%2?-.85:.85),.76+n%3*.12,.08*Math.sin(n))}}for(let n=1;n<3;n++){let r=u[n];for(let n=0;n<6;n++)e.add(Jf(.65+n%2*.12,.2,.16),t.leaf,r.x,r.y+.08,r.z,1,1,1,n*2.39996,.38+n%3*.14)}}function Op(e,t,n,r,i,{scale:a=1,main:o=!1,phase:s=0}={}){let c=new zo;c.name=o?`regattaFanSail`:`regattaRacingBoat`,c.position.set(r,$+.1,i),c.rotation.y=o?-.48:.4+s,c.scale.setScalar(a),n.add(c);let l=Yf(c),u=o?4.4:2.8,d=o?13:8.5;for(let e of[-1,1])l.add(Kf(d,o?1.2:.9),t.hull,e*u/2,0,0),l.box(t.wood,e*u/2,.2,-.35,o?.8:.65,.14,d*.73);l.box(t.sail,0,.24,-.2,u,.16,d*.58),l.box(t.metal,0,.44,1,u+.4,.12,.17);let f=o?16:10;l.beam(t.metal,[0,.4,0],[0,f+1.15,0],.065,8),l.add(qf({height:f,foot:o?7:4.2,camber:o?.8:.45}),t.sail,0,0,0),l.add(qf({height:f*.78,foot:o?4.8:2.7,camber:.42,side:-1}),t.sail,0,.2,-.12),l.beam(t.metal,[0,1.15,0],[o?7:4.2,1.15,0],.045);for(let e=1;e<6;e++){let n=e/6,r=(o?7:4.2)*(1-n),i=1.15+n*f;l.beam(t.seam,[0,i,0],[r*.5,i,.6*Math.sin(n*Math.PI)],.012,5),l.beam(t.seam,[r*.5,i,.6*Math.sin(n*Math.PI)],[r,i,0],.012,5)}for(let e of[-1,1])l.beam(t.metal,[e*u/2,.35,-d*.34],[0,f*.85,0],.018,5);return l.cylinder(t.warm,-u*.36,.55,-d*.22,.075,.12,8),{group:c,steps:l.finish(),baseX:r,baseZ:i,baseYaw:c.rotation.y,phase:s,scale:a,main:o,transit:!1}}function kp(e,t,n){n.startIndex===0?(xp(e,t,-7,0,9,7,-3.5),e.add(new br(3.1,.22,17.8),t.wood,-7,-5.68,11.8,1,1,1,0,Math.atan2(4.45,17.3))):xp(e,t,n.startX-7,-10.5,6,5,$+.55)}function Ap(e){let t=0,n=0,r=0,i=new Set,a=new Set;return e.traverse(e=>{e.isMesh&&(t++,i.add(e.material),a.has(e.geometry)||(a.add(e.geometry),r+=e.geometry.attributes.position.count,n+=(e.geometry.index?.count||e.geometry.attributes.position.count)/3))}),{meshes:t,triangles:n,vertices:r,materials:i.size,geometries:a.size}}function*jp(e,t,n,r,i,a){let o=r.startX,s=r.endX,c=Hf(311),l=s-78,u=s+28;for(let n=o-150;n<s+75;n+=38){let r=n-19,i=n+19,a=[[r,Math.min(i,l),!1],[Math.max(r,l),Math.min(i,u),!0],[Math.max(r,u),i,!1]];for(let[n,r,i]of a){if(r<=n)continue;let a=(n+r)/2,o=r-n,s=i?-53:-21;e.box(t.stone,a,-8,i?-70:-37,o,.65,34),e.box(t.stone,a,-8.25,s,o,1.35,.8),e.box(t.wood,a,-7.55,s-1.2,o,.18,2.2)}for(let r=0;r<4;r++){let i=n-15+r*9,a=i>l&&i<u?-53:-21;e.cylinder(t.metal,i,-7.3,a-1.7,.13,.8,8),e.cylinder(t.warm,i,-6.87,a-1.7,.15,.1,8)}yield`marina-waterfront`}for(let[n,r]of[[l,-1],[u,1]])e.box(t.stone,n,-8.25,-37,.8,1.35,32),e.box(t.wood,n+r*1.1,-7.55,-37,2.2,.18,32);for(let n=0,r=o-140;r<s+65;n++,r+=22){let i=yp(o+(s-o)*.49,-34);Math.abs(r-i)<24||r>l-4&&r<u+4||(yield*Cp(e,t,r,-38-c()*6,{width:14+c()*5,height:8.5+c()*4.5,depth:10+c()*3,color:n%4==0?t.sage:n%4==2?t.terracotta:t.cream}),yield`marina-loggias`)}let d={id:`tide-pavilion`,x:yp(o,-30),y:1.1,z:-30,progress:.12};i.push(d);let f=$+.6,p=$+6.4;Sp(e,t.cream,d.x,f,d.z-1.3,15,5.8,6.4,2),e.box(t.stone,d.x,f+.12,d.z,15,.24,9);for(let n of[-6.65,-2.2,2.2,6.65])e.box(t.cream,d.x+n,f+2.65,d.z+4,.7,5.3,1);e.box(t.cream,d.x,p-.28,d.z+3.2,15,.56,3.4),e.box(t.soffit,d.x,p-.62,d.z+3.1,13.6,.12,3.1),Sp(e,t.cream,d.x,p,d.z+3.4,17,.28,4.5,1.8),e.box(t.stone,d.x,p+.46,d.z+4.35,16,.44,1.05);for(let n=0;n<5;n++)e.box(t.glass,d.x-5+n*2.5,$+3.5,d.z+1.96,1.55,3.2,.1);for(let n=0;n<4;n++)Sp(e,t.stone,d.x,$+.5-n*.18,d.z+7+n*.65,11+n*.8,.18,.7,.2);yield`marina-pavilion`;let m={id:`courtyard-hotel`,x:yp(o+(s-o)*.5,-34),y:5,z:-34,progress:.5};i.push(m),yield*Cp(e,t,m.x-12,m.z-5,{width:12,height:15,depth:18}),yield*Cp(e,t,m.x+12,m.z-8,{width:12,height:12,depth:15,color:t.sage}),e.box(t.stone,m.x,$+.7,m.z,12,.3,15);for(let n=0;n<5;n++){let r=m.x-5+n*2.5;e.cylinder(t.cream,r,$+2.4,m.z+4,.2,3.5,10),e.box(t.wood,r,$+4.35,m.z,.16,.18,10)}e.box(t.cream,m.x,$+4.25,m.z+4,14,.35,.65);for(let n of[m.x-4,m.x+4])wp(e,t,n,$+.9,m.z-1,{scale:1.1,seed:Math.floor(n+300),tree:!0});yield`marina-patio`;let h={id:`lighthouse-jetty`,x:yp(s-6,-29)-15,y:7,z:-29,progress:.92};i.push(h),e.box(t.stone,h.x,$+.48,-35,4,.42,34),e.box(t.stone,h.x-7,$+.48,-51.6,17,.42,3),e.cylinder(t.cream,h.x,$+5.1,h.z,1.55,9.6,20,1.05),e.cylinder(t.terracotta,h.x,$+7.25,h.z,1.25,.75,20,1.18),e.cylinder(t.stone,h.x,$+10.05,h.z,2,.28,20),e.cylinder(t.glass,h.x,$+10.85,h.z,1,1.3,16),e.add(new mc(1.9,.9,20),t.metal,h.x,$+12,h.z),e.cylinder(t.warm,h.x,$+10.8,h.z,.38,.5,12);for(let n=0;n<8;n++){let r=n/8*Math.PI*2;e.beam(t.metal,[h.x+Math.cos(r)*1.6,$+10.1,h.z+Math.sin(r)*1.6],[h.x+Math.cos(r)*1.6,$+10.8,h.z+Math.sin(r)*1.6],.025)}yield`marina-lighthouse`;let g=dp();e.materials.add(g),g.map&&e.textures.add(g.map),a.palm=g.userData.palmTime;for(let r=0;r<17;r++){let i=o-100+r*(s-o+150)/17,a=-28-r%3*6,c=$+8+r%4*.75;if(Math.abs(i-m.x)<12||i>l&&i<u)continue;e.beam(t.wood,[i,$+.5,a],[i+.35,c,a-.22],.16,8);let d=new _r(fp(new K(i+.35,c,a-.22),Hf(r+19)),g);d.name=`marinaPalmCrown`,d.receiveShadow=!0,n.add(d),r%4==0&&wp(e,t,i-2,$+.6,a+1,{scale:.8,seed:r+1}),yield`marina-palms`}for(let r=0;r<5;r++){let i=o-34+r*(s-o+45)/5,c=i>l&&i<u,d=c?-30-r%2*2:-13-r%2*3;xp(e,t,i,c?-43:-18,1.6,c?20:8);let f=Op(e,t,n,i+4,d,{scale:.55,phase:r*.7});yield*f.steps,f.transit=r===1||r===3,a.boats.push(f),yield`marina-day-sailers`}for(let n=0;n<4;n++)e.add(Wf({rx:58,rz:29,height:11+n*2,seed:111+n,kind:`coastal`}),t.rock,o-190+n*85,$,-125-n%2*20);yield`marina-coastal-depth`}function*Mp(e,t,n,r,i,a){let{startX:o,endX:s}=r,c=Hf(701),l={id:`stone-portal`,x:yp(o+20,-38)-15,y:14,z:-38,progress:.12},u={id:`hanging-cascade`,x:yp(o+(s-o)*.5,-43),y:11,z:-43,progress:.5},d={id:`eagles-belvedere`,x:yp(s-12,-40)-15,y:14,z:-40,progress:.92};i.push(l,u,d);for(let n=0,r=o-135;r<s+45;r+=17,n++){if(Math.abs(r-l.x)<23||Math.abs(r-u.x)<12||Math.abs(r-d.x)<13)continue;let i=-43-c()*13,a=22+c()*21,o=9+c()*4;e.add(Uf({rx:o,rz:12+c()*5,height:a,seed:710+n}),t.rock,r,$-1,i,1,1,1,c()*.3);for(let s=0;s<2;s++)e.add(Uf({rx:o*.25,rz:5,height:a*(.48+s*.19),seed:1400+n*2+s,segments:14,rings:9}),t.rock,r-o*.5+s*o*.75,$-1,i+10,1,1,1,s*.3);for(let s=0;s<4;s++)wp(e,t,r+(s-2)*o*.34,$+a*(s===2?.88:.38+s*.07),i+(s===2?0:8),{scale:1.55,seed:n*7+s,tree:s===2});yield`airshow-karst-wall`}for(let n=0;n<8;n++)e.add(Uf({rx:16+n%3*5,rz:17,height:34+n%4*8,seed:910+n,segments:20,rings:9}),t.rock,o-180+n*49,$-2,-105-n%3*12),yield`airshow-far-gorge`;for(let n of[-1,1])e.add(Uf({rx:8,rz:9,height:n<0?31:27,seed:812+n}),t.rock,l.x+n*16,$-1,l.z);let f=new ol(new Gs([new K(-17,24,0),new K(-8,29,-.8),new K(4,29.5,.4),new K(16,24,0)]),28,4.6,12,!1),p=f.attributes.uv,m=f.attributes.position,h=f.attributes.normal;for(let e=0;e<m.count;e++){let t=p.getX(e),n=p.getY(e),r=.22*Math.sin(t*37+n*19)+.1*Math.cos(n*31-t*21);m.setXYZ(e,m.getX(e)+h.getX(e)*r,m.getY(e)+h.getY(e)*r,m.getZ(e)+h.getZ(e)*r),p.setXY(e,t*12,n*6)}f.computeVertexNormals(),e.add(f,t.rock,l.x,$,l.z);let g=Ep(),_=l.x-12,v=$+17,y=l.z+11;Dp(e,t,g,_,v,y),e.add(g,t.rock,_,v,y),yield`airshow-portal`,e.add(Uf({rx:10,rz:10,height:30,seed:899}),t.rock,u.x,$-1,u.z-3);let b=new Gr(2.4,25,4,22),x=b.attributes.position;for(let e=0;e<x.count;e++){let t=x.getY(e);x.setZ(e,.16*Math.sin(t*.32)+.07*Math.sin(x.getX(e)*3+t))}b.computeVertexNormals();let C=new _r(b,t.foam);C.position.set(u.x+2,$+13,u.z+7.4),C.name=`airshowHangingCascade`,n.add(C),a.cascade=C;for(let n=0;n<12;n++){let r=n*2.39996,i=.6+n%4*.55,a=new fc(.24+n%3*.1,7);a.rotateX(-Math.PI/2),e.add(a,t.poolFoam,u.x+2+Math.cos(r)*i,$+.12,u.z+7.8+Math.sin(r)*i*.7,1.6,1,.7)}for(let n=0;n<8;n++)wp(e,t,u.x-9+c()*17,$+2+c()*6,u.z+8,{scale:1.25,seed:90+n});xp(e,t,u.x-8,u.z+12,6,4,$+4.2),e.beam(t.metal,[u.x-10,$+4.1,u.z+11],[u.x-13,$+1,u.z+8],.1);let w=new Uint8Array(262144);for(let e=0;e<512;e++)for(let t=0;t<128;t++){let n=(e*128+t)*4,r=t/127-.5,i=.39+.03*Math.sin(e*.021)+.018*Math.cos(e*.047),a=We.clamp((i-Math.abs(r))/.075,0,1),o=.5+.5*Math.sin(t*.48+Math.sin(e*.025)*.65),s=.5+.5*Math.sin(t*1.31+e*.018),c=.78+.22*Math.sin(e*.061+t*.09);w[n]=160+o*65,w[n+1]=190+o*45,w[n+2]=190+o*45,w[n+3]=Math.max(0,Math.min(255,a*(.08+.7*o*o+.22*s)*c*255))}let T=new os(w,128,512,ee);T.colorSpace=ce,T.wrapS=T.wrapT=S,T.generateMipmaps=!0,T.minFilter=A,T.needsUpdate=!0,e.textures.add(T),t.foam.map=T,t.foam.alphaTest=.4,t.foam.alphaToCoverage=!0,a.cascadeMap=T,yield`airshow-cascade`,e.add(Uf({rx:7.5,rz:9,height:24,seed:890}),t.rock,d.x,$-1,d.z),e.add(Uf({rx:11,rz:10,height:16,seed:891}),t.rock,d.x+20,$-1,d.z+2),wp(e,t,d.x+1.5,$+21,d.z,{scale:.95,seed:51,tree:!0}),xp(e,t,d.x+20,-28,8,4,$+13.3);for(let n of[-29,-27])e.beam(t.metal,[d.x+16,$+13.5,n],[d.x+24,$+13.5,n],.045);yield`airshow-belvedere`;for(let n=0;n<7;n++){let r=o-45+n*43,i=n%2?21:-20;e.add(Wf({rx:10,rz:7,height:3.8,seed:92+n,kind:`coastal`,segments:26}),t.rock,r,$-.6,i);for(let a=0;a<2;a++)wp(e,t,r-3+a*6,$+1.5,i,{scale:1,seed:190+n*3+a});yield`airshow-wet-ledges`}for(let n=0;n<5;n++){let r=o+(s-o)*(.15+n*.15),i=-25-n%2*5,a=yp(r,i)+(n%2?15:-12);e.add(Wf({rx:7,rz:5,height:3.6,seed:1800+n,kind:`coastal`,segments:20,rings:5}),t.rock,a,$,i),Tp(e,t,a,$+2.5,i,200+n);for(let r=0;r<2;r++)wp(e,t,a-2+r*4,$+2.8,i+1,{scale:1.3,seed:620+n*2+r});yield`airshow-midground-canopies`}}function*Np(e,t,n,r,i,a){let{startX:o,endX:s}=r,c=Hf(159),l={id:`sunken-organ-pipes`,x:yp(o+22,-29)-20,y:1,z:-29,progress:.12},u={id:`fan-sail-trimaran`,x:yp(o+(s-o)*.51,-29)-12,y:8,z:-29,progress:.51},d={id:`caldera-crown`,x:yp(s-8,-95),y:8,z:-95,progress:.94};i.push(l,u,d);for(let n=0;n<9;n++){let r=o-110+n*45,i=n%3==0?-29:-48-n%2*18;if(!(Math.abs(r-u.x)<24)){e.add(Wf({rx:14+c()*10,rz:9+c()*5,height:4+c()*5,seed:190+n}),t.rock,r,$,i);for(let a=0;a<6;a++){let o=3+c()*5;e.add(Gf({radius:1+c(),height:o,seed:n*13+a}),t.rock,r-8+a*3.1,$-.75,i-2+c()*5,1,1,1,a*.23)}n%3==0&&(xp(e,t,r+9,i+7,5,3),e.cylinder(t.warm,r+10,$+1,i+7,.11,.2,8)),yield`regatta-island`}}for(let n=0;n<23;n++){let r=n*2.39996,i=Math.sqrt((n+.5)/23)*12,a=2.8+Math.sin(n*1.71)**2*8;e.add(Gf({radius:.85+n%4*.12,height:a,seed:200+n}),t.rock,l.x+Math.cos(r)*i,$-1,l.z+Math.sin(r)*i*.52,1,1,1,r*.13)}e.add(Wf({rx:17,rz:10,height:2,seed:161}),t.rock,l.x,$-.6,l.z),yield`regatta-organ-pipes`;let f=Op(e,t,n,u.x,u.z,{scale:1,main:!0,phase:.3});yield*f.steps,a.boats.push(f);let p=new _r(Kf(14,1.4),t.hull);p.position.set(0,-.1,1),f.group.add(p),yield`regatta-fan-sail`;for(let n=0;n<11;n++){let r=.7+(Math.PI*2-Math.PI*1.33)*.5+n/10*Math.PI*1.33,i=d.x+Math.cos(r)*65,a=d.z+Math.sin(r)*30,o=8+Math.sin(n/10*Math.PI)*19;e.add(Uf({rx:13+n%3*3,rz:12,height:o,seed:600+n,kind:`basalt`,segments:18,rings:7}),t.rock,i,$-2,a,1,1,1,r*.13),yield`regatta-caldera-rim`}for(let r=0;r<7;r++){let i=r>=4,c=i?yp(s-5,-45)+(r-5)*9:o-30+r*(s-o+38)/7,l=i?r===4?-58:-45-r%2*3:-20-r%3*6;if(Math.abs(c-u.x)<23)continue;let d=Op(e,t,n,c,l,{scale:.4+r%3*.08,phase:r*.81});yield*d.steps,d.transit=r===1||r===4,a.boats.push(d),yield`regatta-flotilla`}let m=yp(s-5,-26);xp(e,t,m,-26,12,4);for(let n=0;n<5;n++)e.cylinder(t.metal,m-5+n*2.5,$+1.15,-24.5,.08,1.4,6),e.cylinder(t.warm,m-5+n*2.5,$+1.9,-24.5,.12,.12,8);yield`regatta-finish-pontoon`}function Pp(e,t,n,r){let i=new $n;i.setAttribute(`position`,new Z([0,.04,.26,-.11,0,-.18,.11,0,-.18,-.07,0,.08,-.8,.09,-.12,-.45,0,-.26,.07,0,.08,.45,0,-.26,.8,.09,-.12],3)),i.computeVertexNormals();let a=new cl({color:n===`airshow`?`#51635b`:`#c4c9bf`,roughness:.95,side:2}),o=new vs(i,a,6);o.name=`${n}Birds`,o.frustumCulled=!1,e.add(o),t.materials.add(a);let s=new hn,c=Array.from({length:6},()=>new K);return{mesh:o,vectors:c,update(e,t){for(let t=0;t<6;t++){let i=e*.055+t*.25,a=r.endX-r.startX+160,l=r.startX-65+(e*1.6+t*a/6)%a,u=n===`airshow`?18+Math.sin(i)*4:7+t*.55,d=-35-t*3;c[t].set(l,u,d),s.position.copy(c[t]),s.rotation.set(.04*Math.sin(e+t),-Math.PI/2,.1*Math.sin(e*.4+t)),s.scale.setScalar(n===`airshow`?1.3:1),s.updateMatrix(),o.setMatrixAt(t,s.matrix)}o.instanceMatrix.needsUpdate=!0},positions:()=>c.map(e=>({x:e.x,y:e.y,z:e.z}))}}function*Fp(e,{segs:t=[],programme:n=null,onAllocate:r=()=>{}}={}){let i=mp(e),a=vp(i),o=_p[i],s=new zo;s.name=`environment-${i}`,s.userData.environmentId=i;let c=Yf(s),l=[],u={boats:[],palm:null,cascade:null},d=null,f=!1,p=a.startX,m=0,h=0,g=0,_=n?.variant||0,v=()=>{f||(f=!0,d?.dispose(),c.dispose())};r({group:s,dispose:v});let y=bp(i,c),b=y.m;yield`${i}-materials`;let x=Qf(a.startX-180,a.endX+100,{id:i,deep:o.deep,shallow:o.shallow,waveScale:o.waves});s.add(x.ocean),c.materials.add(x.material),yield`${i}-ocean`,kp(c,b,a),yield`${i}-start-platform`,i===`marina`?yield*jp(c,b,s,a,l,u):i===`airshow`?yield*Mp(c,b,s,a,l,u):yield*Np(c,b,s,a,l,u),yield*c.finish();let S=Pp(s,c,i,a);d=up({environmentId:i,group:s,boats:u.boats,birds:S,route:a,seaY:$}),x.material.uniforms.uBoatTrails.value=d.boatTrails;let C=Ap(s),w={releases:0,catches:0,water:0,lastEvent:null,celebrating:!1},T=y.ready.then(e=>!f&&e),E=e=>{let t=e.palette,n=e.coastalSky,r=x.material.uniforms;t?.sunDirection?.isVector3&&r.uSunDirection.value.copy(t.sunDirection),t?.sunColor?.isColor&&r.uSunColor.value.copy(t.sunColor),t?.horizon?.isColor&&r.uHorizon.value.copy(t.horizon),t?.zenith?.isColor&&r.uZenith.value.copy(t.zenith);for(let[e,n]of[[`uDeep`,t?.deep||t?.deepWater||t?.waterDeep],[`uShallow`,t?.shallow||t?.shallowWater||t?.waterShallow]])n?.isColor&&r[e].value.copy(n);if(r.uSkyMap.value=n?.texture||null,r.uHasSkyMap.value=+!!n?.texture,r.uSkyRGBMRange.value=n?.rgbmRange||0,n?.texelSize&&r.uSkyTexel.value.copy(n.texelSize),n?.panoramaMapping){let e=n.panoramaMapping;r.uSkyMapping.value.set(e.rotation,e.horizon,e.strength*.28)}};function D(e,t={},r=[]){if(!f){m=e,p=t.hero?.x??p,h=Number.isFinite(t.wind)?t.wind:0,x.material.uniforms.uTime.value=e,x.material.uniforms.uEvening.value=0,u.palm&&(u.palm.value=e),u.cascade&&(u.cascade.scale.x=1+Math.sin(e*1.4)*.015),u.cascadeMap&&(u.cascadeMap.offset.y=e*.38),d.update(e,t,r);for(let e of r)e.type===`release`&&w.releases++,e.type===`catch`&&w.catches++,e.type===`water`&&w.water++,w.lastEvent={type:e.type,at:e.time,active:e.active};w.celebrating=n?.status===`completed`&&t.mode!==`menu`}}let O=e=>{n=e?{...e}:null,_=e?.variant||0,g=typeof e?.progress==`number`?e.progress:(e?.progress?.current||0)/(e?.progress?.total||1)};return O(n),{id:i,group:s,water:x.ocean,ready:T,route:a,anchors:l,dispose:v,update:D,applyStage:E,setProgramme:O,setFocus:e=>{p=e,g=We.clamp((e-a.startX)/(a.endX-a.startX),0,1)},progress:()=>g,inspect:()=>({id:i,environmentId:i,disposed:f,time:m,progress:g,wind:h,variant:_,route:{...a},surfaceY:$,groupName:s.name,geometry:{...C},landmarks:l.map(e=>({...e})),assets:{expected:y.assets.length,loaded:y.loaded.length,failed:[...y.failed],urls:[...y.assets]},topology:i===`marina`?`horizontal-urban-quay`:i===`airshow`?`vertical-karst-gorge`:`disconnected-basalt-archipelago`,life:d.inspect(),boats:u.boats.length,birds:6}),activity:()=>d.inspect(),batches:{biome:i,...C},birds:S.positions}}function Ip(){let e=null,t=0,n=-1,r=[],i={release:0,catch:0,low:0,water:0},a=e=>({x:Number(e?.x)||0,y:Number(e?.y)||0,z:Number(e?.z)||0});function o(o,s={}){let c=[];if(s.mode!==`playing`)return e=null,n=-1,c;let l={phase:s.phase,active:s.active??0,release:s.releaseCount,catchAt:s.catchAt,position:a(s.hero)},u=e=>{let n={type:e,id:++t,time:o,position:{...l.position},active:l.active,release:l.release??i.release};c.push(n),r.push(n),r.length>8&&r.shift(),i[e]++};if(e){(Number.isFinite(l.release)&&Number.isFinite(e.release)?l.release>e.release:l.phase===`fly`&&e.phase===`swing`)&&(u(`release`),n=-1),l.phase===`swing`&&e.phase!==`swing`&&l.active!==e.active&&(Number.isFinite(l.catchAt)?l.catchAt>0&&Math.abs(o-l.catchAt)<.3:e.phase===`fly`)&&u(`catch`),l.phase===`swing`&&e.phase===`water`&&(n=-1);let t=l.release??i.release,r=Number.isFinite(s.velocity?.y)?s.velocity.y<-.25:l.position.y<e.position.y-.001;[`fly`,`fumble`].includes(l.phase)&&l.position.y<-2.8&&r&&n!==t&&(u(`low`),n=t),l.phase===`water`&&e.phase!==`water`&&u(`water`)}return e=l,c}return{update:o,state:()=>({counts:{...i},recent:r.map(e=>({...e,position:{...e.position}}))})}}var Lp=Object.freeze({x:-7,y:-3.5,z:0,width:9,depth:7});function Rp(e,t,n={}){let r=new zo;r.name=`activeEnvironmentWorld`,e.add(r);let i=null,a=null,o=null,s=0,c=null,l=null,u=!1,d=0,f=0,p=Promise.resolve(!0),m=0,h=0,g=0,_=Ip(),v={budgetMs:n.budgetMs??8,...n},y=e=>{e&&(e.dispose(),h++)};function b(){s++,a&&(a.dispose(),a=null,g++),c=null,l=null}function*x(e,n){let r=Fp(e,{segs:t,programme:o,onAllocate:e=>{n===s?a=e:e.dispose()}});try{for(;;){if(u||n!==s)return null;let e=r.next();if(e.done)return e.value;yield e.value}}finally{r.return?.()}}function S(e,{programme:t,...n}={}){if(u)return Promise.reject(Error(`World controller is disposed`));let d=mp(e);if(t&&w(t),i?.id===d)return i.setProgramme(o),p=i.ready,p;if(c===d&&l)return l;b();let f=s;return c=d,y(i),i=null,r.clear(),l=(async()=>{let e;try{if(e=await zf(x(d,f),{...v,...n}),!e)return!1;let t=await e.ready;if(u||f!==s)return e.dispose(),!1;if(!t)throw e.dispose(),Error(`Environment ${d} has missing material assets`);return i=e,a=null,r.add(e.group),e.setProgramme(o),m++,!0}catch(t){throw e?e.dispose():f===s&&a?.dispose(),f===s&&(a=null),t}finally{f===s&&(c=null,l=null)}})(),p=l,l}function C(e){return b(),y(i),i=Lf(x(mp(e),s)),a=null,r.add(i.group),p=i.ready,m++,i}function w(e){o=e?{...e}:null,i?.setProgramme(o)}function T(e,t={}){d=e,f=Number.isFinite(t.wind)?t.wind:0;let n=_.update(e,t);i?.update(e,t,n)}function E(e,t){i&&(i.setFocus(t),e.setEnvironment?.(i.id,{progress:i.progress(),wind:f}),i.applyStage(e))}function D(){return{activeId:i?.id||null,requestedId:c,generation:s,building:!!a,activePacks:+!!i,preparedCount:m,disposedCount:h,cancelledCount:g,disposed:u,programme:o?{...o}:null,pack:i?.inspect()||null}}function O(){u||(b(),y(i),i=null,r.removeFromParent(),r.clear(),u=!0)}return{group:r,prepareEnvironment:S,cancelPreparation:b,setProgramme:w,update:T,applyMood:E,inspectEnvironment:D,dispose:O,get ready(){return p},get water(){return i?.water||null},get batches(){return i?.batches||{}},perchBar:()=>-1,spots:[],marquee:null,bulbCount:0,menuPlatform:Lp,lifeState:()=>{let e=i?.activity();return{time:d,programme:o,environment:D(),interactions:_.state(),birds:e?.birds||[],birdReactions:e?.totals||{},movingBoats:e?.boats||[],details:e||null,landscape:i?.inspect()||null}},_prepareSync:C}}async function zp(e,t,n={}){let r=Rp(e,t,n);return!n.deferEnvironment&&n.environmentId!==null&&await r.prepareEnvironment(n.environmentId||`marina`),r}var Bp=1.92,Vp=.6,Hp=.55,Up=6,Wp=12,Gp=48,Kp=We.clamp,qp=(e,t)=>1-Math.exp(-e*t);function Jp(e,t){return Array.isArray(e)?t.set(Number(e[0])||0,Number(e[1])||0,Number(e[2])||0):t.set(Number(e?.x)||0,Number(e?.y)||0,Number(e?.z)||0)}function Yp(t){let r=new zo;r.name=`flightAtmosphere`,t.scene.add(r);let i=new Float32Array(72),a=new Float32Array(72);for(let e=0;e<Wp;e++){let t=new X(e%4==0?`#315362`:e%3?`#e2eeeb`:`#f2d6ba`);t.toArray(a,e*6),t.clone().multiplyScalar(.5).toArray(a,e*6+3)}let o=new $n;o.setAttribute(`position`,new Un(i,3).setUsage(ge)),o.setAttribute(`color`,new Un(a,3));let s=new ys({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),c=new Os(o,s);c.name=`airStreaks`,c.frustumCulled=!1,c.visible=!1,r.add(c);let l=new Float32Array(144).fill(-999),u=new Float32Array(Gp),d=new $n;d.setAttribute(`position`,new Un(l,3).setUsage(ge)),d.setAttribute(`aAlpha`,new Un(u,1).setUsage(ge));let f=new Or({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uColor:{value:new X(`#e9dfcb`)}},vertexShader:`attribute float aAlpha;varying float vAlpha;
      void main(){vAlpha=aAlpha;vec4 view=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(2.8*12./max(1.,-view.z),1.,4.);
        gl_Position=projectionMatrix*view;}`,fragmentShader:`uniform vec3 uColor;varying float vAlpha;
      void main(){float circle=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(uColor,circle*vAlpha*.36);
        #include <colorspace_fragment>
      }`}),p=new Ps(d,f);p.name=`gripChalk`,p.frustumCulled=!1,p.visible=!1,r.add(p);let m=Array.from({length:Gp},()=>({position:new K,velocity:new K,life:0,max:1})),h=0,g=6931,v=()=>(g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296),y=new K,b=new K,x=new K,S=new K,C=new K,w=new K,T=new K,E=new K,D=new K,O={releases:0,catches:0,maxFov:0,maxOffset:0,maxLookAhead:0},k=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=1/0,j=1/0,M=0,N=0,P=0,F=0,ee=`idle`,te=0,ne=n(),I=_(),re=0,L={cameraOffset:new K,lookAhead:new K,fovKick:0,bank:0,release:ie,catch:B,update:ce,setReducedMotion(e){k=!!e,k&&R()},haptic(e){return k?0:e===`catch`?Math.round(Kp(re*1.1,7,19)):ne.mode===`monkey`?[9,18,12]:ne.mode===`high`?[7,16,10]:9},debug(){return{...O,phase:ee,reducedMotion:k,speed:te,cameraOffset:L.cameraOffset.toArray(),lookAhead:L.lookAhead.toArray(),fovKick:L.fovKick,bank:L.bank,windVisible:c.visible,windOpacity:s.opacity,liveChalk:m.filter(e=>e.life>0).length,launchMode:ne.mode,launchEffort:ne.effort,launchAge:A,catchAge:j,pressure:{...I}}},dispose(){t.scene.remove(r),o.dispose(),s.dispose(),d.dispose(),f.dispose()}};function R(){x.set(0,0,0),S.set(0,0,0),L.cameraOffset.set(0,0,0),L.lookAhead.set(0,0,0),L.fovKick=0,L.bank=0,M=N=F=0,A=j=1/0,c.visible=!1,s.opacity=0;for(let e of m)e.life=0;p.visible=!1}function z(e,t,n,r,i=!1){if(!k){for(let a=0;a<n;a++){let n=m[h++%Gp];n.position.copy(e),i||(n.position.y+=Bp),n.position.x+=(v()-.5)*.15,n.position.z+=(v()-.5)*.5,n.velocity.copy(t).multiplyScalar(.16),n.velocity.x+=(v()-.5)*(r?1.3:.85),n.velocity.y+=.3+v()*.65,n.velocity.z+=(v()-.5)*.65,n.max=n.life=.25+v()*.22}p.visible=!0}}function ie({velocity:e,quality:t=`good`,position:r,gripPosition:i,launchMode:a,effort:o,boost:s,impulse:c}={}){O.releases++,Jp(e??b,D),Jp(r??y,E),ne=n({velocity:D,quality:t,launchMode:a,effort:o,boost:s,impulse:c}),A=0,j=1/0,M=0,!k&&(S.x-=Kp(D.x*1.7,-10,10)*ne.lag,S.y-=Kp(D.y*1.3,-6.8,6.8)*ne.liftLag,S.z+=5.2*ne.power,i&&Jp(i,E),z(E,D,12,!1,!!i))}function B({impact:e,position:t,gripPosition:n,quality:r}={}){if(O.catches++,k)return;let i=Kp(Number(e)||te||5,1,14);re=i,j=0,N=L.fovKick,A=1/0,Jp(t??y,E),S.y-=Kp(i*.26,.8,2.9),S.x+=Kp(b.x*.12,-.85,.85),S.z-=.65,M=Kp(i/9,.35,1),n&&Jp(n,E),z(E,b,r===`perfect`?10:8,!0,!!n)}function ae(e){let t=Math.max(1,Math.ceil(e*120)),n=e/t;for(let e=0;e<t;e++)S.addScaledVector(x,-169*n),S.multiplyScalar(Math.exp(-19.76*n)),x.addScaledVector(S,n)}function oe(e){let t=0;for(let n=0;n<Gp;n++){let r=m[n];r.life>0?(r.life=Math.max(0,r.life-e),r.velocity.multiplyScalar(Math.exp(-2.2*e)),r.velocity.y-=e*.35,r.position.addScaledVector(r.velocity,e),r.position.toArray(l,n*3),u[n]=Math.sin(Math.min(1,r.life/r.max)*Math.PI*.85),t++):(l[n*3+1]=-999,u[n]=0)}p.visible=t>0&&!k,d.attributes.position.needsUpdate=!0,d.attributes.aAlpha.needsUpdate=!0}function se(e,t){let n=!k&&t?Kp(I.wind,0,1)*.26*(1-I.apex*.22):0;if(F+=(n-F)*qp(n>F?9:5,e),c.visible=F>.003,s.opacity=F,!c.visible)return;w.copy(b),w.z=0,w.lengthSq()<.01?w.set(1,0,0):w.normalize(),T.set(-w.y,w.x,0),P+=te*e;let r=Kp(te*.075,.28,.95);for(let e=0;e<Wp;e++){let t=(e%2?1:-1)*(1.8+e*7%11*.25),n=(e%3-1)*2.8,a=((e*.61803399*14-P)%14+14)%14-7,o=y.x+w.x*a+T.x*t,s=y.y+1+w.y*a+T.y*t,c=e*6;i[c]=o,i[c+1]=s,i[c+2]=y.z+n,i[c+3]=o-w.x*r,i[c+4]=s-w.y*r,i[c+5]=y.z+n}o.attributes.position.needsUpdate=!0}function ce(t,n={}){if(t=Kp(Number(t)||0,0,.05),t===0)return L;if(typeof n.reducedMotion==`boolean`&&(k=n.reducedMotion),ee=n.phase||`idle`,Jp(n.position??y,y),Jp(n.velocity??b,b),te=Number.isFinite(n.speed)?Math.max(0,n.speed):b.length(),I=_({...n,velocity:b,speed:te}),k||[`idle`,`menu`,`over`].includes(ee))return R(),L;if(ee===`paused`)return c.visible=!1,p.visible=!1,L;let r=e(ee);A+=t,j+=t,M*=Math.exp(-6.5*t),ae(t),L.cameraOffset.copy(x),r?L.cameraOffset.y-=Kp(b.y*.014,-.1,.1):I.attached&&(L.cameraOffset.y-=I.effort*.025,L.cameraOffset.z-=I.effort*.035),L.cameraOffset.clampLength(0,Vp),C.copy(b).multiplyScalar(r?.058:ee===`swing`?.016:0).clampLength(0,Hp),r&&(C.y+=I.apex*.06),C.clampLength(0,Hp),L.lookAhead.lerp(C,qp(8,t));let i=(1-Math.exp(-A/.025))*Math.exp(-A/ne.decay),a=r?Kp((te-3)/8,0,1)*.8*(1-I.apex*.5):0,o=Math.min(Up,(r?i*ne.fov*1.2+a:0)+N*Math.exp(-j/.16));L.fovKick+=(o-L.fovKick)*qp(o>L.fovKick?20:7,t);let s=r?Kp(-b.x*85e-5-x.x*.004,-.008,.008):0;return L.bank+=(s-L.bank)*qp(7,t),se(t,r),oe(t),O.maxFov=Math.max(O.maxFov,L.fovKick),O.maxOffset=Math.max(O.maxOffset,L.cameraOffset.length()),O.maxLookAhead=Math.max(O.maxLookAhead,L.lookAhead.length()),L}return L}var Xp=1/.86;function Zp(e){return e.position.sub(e.focus).multiplyScalar(Xp).add(e.focus),e}function Qp(e,t=[]){let n=t.map(({mesh:e,label:t,eligible:n},r)=>{let i=e.material.clone();return i.transparent=!0,e.material=i,{mesh:e,material:i,eligible:n,label:t||`support-${r}`,alpha:1}}),r=new ru,i=new K,a=new K,o=new K,s=Array.from({length:16},()=>new K),c=[],l=0;function u(){c=[],l=0;for(let e of n)e.alpha=e.material.opacity=1,e.material.depthWrite=!0}function d(t,d,{enabled:f=!0}={}){if(!f||!t?.visible||!t.userData?.skeleton){u();return}let p=t.userData.skeleton;t.updateWorldMatrix(!0,!0),e.getWorldPosition(i),t.userData.motionRig?.com?a.fromArray(t.userData.motionRig.com):t.getWorldPosition(a);let m=0,h=(e,t=0,n=0,r=0)=>{e&&m<s.length&&(s[m++].set(t,n,r),e.localToWorld(s[m-1]))};h(p.head,0,.16,.015),h(p.torso,0,.3,.025),h(p.pelvis,0,.12,0);for(let e of[`shoulders`,`elbows`,`knees`,`ankles`])for(let t of p[e]||[])h(t);s[m++].copy(a);let g=new Set(n.filter(e=>!e.eligible||e.eligible())),_=n.filter(e=>(e.mesh.updateWorldMatrix(!0,!1),g.has(e)&&Math.abs(e.mesh.matrixWorld.elements[12]-a.x)<8)),v=_.map(e=>e.mesh),y=new Set;for(let e=0;e<m;e++){o.copy(s[e]).sub(i);let t=o.length();if(!(t<.2)){r.set(i,o.multiplyScalar(1/t)),r.near=.05,r.far=t-.1;for(let e of r.intersectObjects(v,!1))y.add(e.object)}}l=m,c=_.filter(e=>y.has(e.mesh)).map(e=>e.label);let b=Math.max(0,Math.min(.05,Number.isFinite(d)?d:0));for(let e of n){if(e.mesh.material!==e.material&&(e.material.copy(e.mesh.material),e.material.transparent=!0,e.mesh.material=e.material),!g.has(e)){e.alpha=e.material.opacity=1,e.material.depthWrite=!0;continue}let t=y.has(e.mesh)?.14:1,n=t<e.alpha?32:8;e.alpha+=(t-e.alpha)*(1-Math.exp(-n*b)),Math.abs(e.alpha-t)<.001&&(e.alpha=t),e.material.opacity=e.alpha,e.material.depthWrite=e.alpha>.995}}function f(){return{registered:n.length,sampled:l,blocked:[...c],faded:n.filter(e=>e.alpha<.995).map(e=>({label:e.label,opacity:e.alpha})),minimumOpacity:Math.min(1,...n.map(e=>e.alpha))}}return{update:d,reset:u,inspect:f}}var $p=Math.PI*2,em=(e,t,n)=>Math.max(t,Math.min(n,e)),tm=e=>Math.atan2(Math.sin(e),Math.cos(e)),nm=e=>e*e*(3-2*e),rm=e=>e*e*e-.5*e*e*e*e;function im(e,t,n,r){let i=n-e,a=t*r;return{kind:`quintic`,duration:r,c:[e,a,0,10*i-6*a,-15*i+8*a,6*i-3*a],goal:n}}function am(e,t,n){if(Math.abs(e)<1e-10)return Math.abs(t)>1e-10?[-n/t]:[];let r=t*t-4*e*n;return r>=0?[(-t-Math.sqrt(r))/(2*e),(-t+Math.sqrt(r))/(2*e)]:[]}function om(e,t){let n=e.c,r=[0,1,...am(20*n[5],12*n[4],6*n[3]).filter(e=>e>0&&e<1)],i=[0,1,...am(60*n[5],24*n[4],6*n[3]).filter(e=>e>0&&e<1)],a=0,o=1/0,s=0,c=0;for(let n of r){let r=sm(e,n*e.duration).rate;a=Math.max(a,Math.abs(r)),o=Math.min(o,t*r)}for(let t of i){let r=(6*n[3]*t+12*n[4]*t*t+20*n[5]*t*t*t)/(e.duration*e.duration);s=Math.max(s,Math.abs(r))}for(let t of[0,1,...Math.abs(n[5])>1e-10?[-n[4]/(5*n[5])].filter(e=>e>0&&e<1):[]])c=Math.max(c,Math.abs((6*n[3]+24*n[4]*t+60*n[5]*t*t)/e.duration**3));return{peak:a,minimum:o,acceleration:s,jerk:c}}function sm(e,t){let n=em(t,0,e.duration);if(e.kind===`quintic`){let t=n/e.duration,r=e.c;return{angle:r[0]+r[1]*t+r[3]*t**3+r[4]*t**4+r[5]*t**5,rate:(r[1]+3*r[3]*t*t+4*r[4]*t**3+5*r[5]*t**4)/e.duration}}let{angle:r,rate:i,plateau:a,ramp:o,fall:s,duration:c}=e,l=c-o-s;if(n<=o){let e=n/o;return{angle:r+i*n+(a-i)*o*rm(e),rate:i+(a-i)*nm(e)}}let u=.5*(i+a)*o;if(n<=o+l)return{angle:r+u+a*(n-o),rate:a};let d=em((n-o-l)/s,0,1);return{angle:r+u+a*l+a*s*(d-rm(d)),rate:a*(1-nm(d))}}function cm({angle:e,rate:t,target:n,nominal:r,horizon:i}){if(i<.15)return null;if(!r&&Math.abs(t)<1.5){let a=im(e,t,e+tm(n-e),i),o=om(a,0);return o.peak<=2&&o.acceleration<=360?{...a,...o,direction:0,sourceRate:t,nominal:r}:null}let a=Math.sign(Math.abs(t)>.2*Math.abs(r)?t:r||t),o=Math.max(.01,Math.abs(r||t)),s=Math.max(Math.abs(t),1.35*o),c=(a*(n-e)%$p+$p)%$p,l=null,u=(e,n,i=0)=>{if(n.minimum<-1e-7||n.peak>s+1e-6||n.acceleration>360+1e-6)return;let c=e.kind===`velocity`&&Math.min(e.ramp,e.fall)<.12,u=.15*n.peak/o+.3*n.acceleration/360+.02*(n.jerk||0)/1e4+(c?.4:0)+.001*e.duration+.002*Math.abs(i)/o;(!l||u<l.cost)&&(l={...e,...n,direction:a,sourceRate:t,nominal:r,cap:s,cost:u})};for(let n=0;n<2;n++){let r=a*(c+n*$p),o=[i,2*r/t];for(let e=.25;e<i;e+=.025)o.push(e);for(let n of o){if(!Number.isFinite(n)||n<.15||n>i+1e-8)continue;let o=im(e,t,e+r,n);u(o,om(o,a))}for(let n of[.05,.075,.1,.15,.2,.25,.3])for(let o of[.05,.075,.1,.15,.2,.25,.3]){if(n+o>i)continue;let s=(r-.5*t*n)/(i-.5*(n+o));a*s<-1e-7||u({kind:`velocity`,angle:e,rate:t,plateau:s,ramp:n,fall:o,duration:i,goal:e+r},{peak:Math.max(Math.abs(t),Math.abs(s)),minimum:Math.min(a*t,a*s,0),acceleration:Math.max(1.5*Math.abs(s-t)/n,1.5*Math.abs(s)/o),jerk:Math.max(6*Math.abs(s-t)/(n*n),6*Math.abs(s)/(o*o))},s)}}return l}var lm=Object.freeze({tuck:{pitchRate:-10.8,twistRate:0,fold:1,points:120,axis:`pitch`},layout:{pitchRate:8.6,twistRate:0,fold:.08,points:180,axis:`pitch`},twist:{pitchRate:0,twistRate:13.5,fold:.06,points:150,axis:`twist`},pike:{pitchRate:-8.8,twistRate:0,fold:.65,points:150,axis:`pitch`},star:{pitchRate:0,twistRate:5.8,fold:.04,points:130,axis:`twist`},corkscrew:{pitchRate:-8.6,twistRate:8.8,fold:.42,points:230,axis:`both`}}),um=.55,dm=Math.PI*2,fm=(e,t,n)=>Math.max(t,Math.min(n,e)),pm=e=>Math.atan2(Math.sin(e),Math.cos(e)),mm=e=>{let t=fm(e,0,1);return t*t*(3-2*t)},hm=Object.freeze({speed:30,acceleration:360,duration:.4,minDuration:.3}),gm=.02;function _m(e){return mm((e-gm)/.26)}function vm(e,t,n,r){let i=n-e,a=t*r;return{duration:r,c:[e,a,0,10*i-6*a,-15*i+8*a,6*i-3*a]}}function ym(e,t){let n=fm(t/e.duration,0,1),r=e.c;return{angle:r[0]+r[1]*n+r[3]*n**3+r[4]*n**4+r[5]*n**5,rate:(r[1]+3*r[3]*n*n+4*r[4]*n**3+5*r[5]*n**4)/e.duration,acceleration:(6*r[3]*n+12*r[4]*n*n+20*r[5]*n**3)/(e.duration*e.duration)}}function bm({autoOpen:e=!0}={}){return{flightId:0,duration:0,time:0,phase:`open`,type:null,age:0,openAge:0,pitch:0,twist:0,rates:{pitch:0,twist:0},fold:0,opening:1,progress:0,baselinePitch:0,baselineRate:0,targetPitch:0,pitchDirection:0,episode:null,events:[],pendingPoints:0,openingPlan:null,openingStart:1,foldStart:0,lastCommand:null,commandCount:0,openRequestedAt:null,figurePose:null,openingPose:null,autoOpen:!!e,autoOpenTriggered:!1,autoOpenedAt:null,openReason:null,flowPlan:null,flowBrakingAt:null,carriedRates:{pitch:0,twist:0}}}function xm(e,{flightId:t,duration:n,pitch:r,pitchRate:i=0,twist:a=0,targetPitch:o,autoOpen:s=!0}){Object.assign(e,bm({autoOpen:s}),{flightId:t,duration:n,pitch:r,twist:a,rates:{pitch:i,twist:0},baselinePitch:r,baselineRate:i,targetPitch:r+pm(o-r)})}function Sm(e,t){return t===`twist`?e.twist:e.pitch-(e.baselinePitch+e.baselineRate*e.time)}function Cm(e,t=e.type){let n=lm[t];return{pitch:n?.pitchRate?Math.abs(n.pitchRate)*(e.pitchDirection||Math.sign(n.pitchRate)):0,twist:n?.twistRate||0}}function wm(e){let t=lm[e];if(!t)return 1/0;let n=t.axis===`both`?Math.min(Math.abs(t.pitchRate),Math.abs(t.twistRate)):Math.abs(t.axis===`twist`?t.twistRate:t.pitchRate);return Math.max(.94,dm/(1.35*n)+.2)}function Tm(e,t){return!!lm[t]&&e.duration-e.time>.5500000100000001&&(!e.autoOpen||!e.flowPlan&&e.phase!==`opening`&&e.duration-e.time>=wm(t))}function Em(e,t,n=null){if(!Tm(e,t)||e.phase===`active`&&e.type===t)return!1;let r=Cm(e);!e.pitchDirection&&lm[t].pitchRate&&(e.pitchDirection=Math.sign(lm[t].pitchRate));let i=Cm(e,t);return e.carriedRates={pitch:i.pitch===0&&(r.pitch||e.carriedRates.pitch)||0,twist:i.twist===0&&(r.twist||e.carriedRates.twist)||0},e.type=t,e.phase=`active`,e.age=0,e.progress=0,e.openingPlan=null,e.figurePose=n,e.episode={type:t,start:Sm(e,t),rawStart:lm[t].axis===`twist`?e.twist:e.pitch,pitchStart:e.pitch,twistStart:e.twist,credited:0,activeTime:0},e.lastCommand={type:t,at:e.time},e.commandCount++,!0}function Dm(e,t=e.duration-e.time){let n=Math.max(hm.minDuration,Math.min(hm.duration,t-.05)),r=(e,t)=>e+pm(t-e),i=r(e.pitch,e.targetPitch),a=r(e.twist,0),o=vm(e.pitch,e.rates.pitch,i,n),s=vm(e.twist,e.rates.twist,a,n),c=t>=n+.025,l=0,u=0;for(let e=0;e<=64;e++)for(let t of[o,s]){let r=ym(t,n*e/64);l=Math.max(l,Math.abs(r.rate)),u=Math.max(u,Math.abs(r.acceleration))}return c&&(c=l<=hm.speed&&u<=hm.acceleration),{duration:n,pitch:o,twist:s,feasible:c,peakSpeed:l,peakAcceleration:u}}function Om(e,t=null,n=`manual`){return e.phase===`open`||e.phase===`opening`?!1:(e.autoOpen?(e.flowPlan||(e.flowPlan=km(e)),e.flowPlan&&e.flowBrakingAt===null&&(e.flowBrakingAt=e.time),e.openingPlan={duration:.4}):e.openingPlan=Dm(e),e.openingStart=e.opening,e.foldStart=e.fold,e.openAge=0,e.phase=`opening`,e.openingPose=t,e.openRequestedAt=e.time,e.openReason=n,e.lastCommand={type:`open`,at:e.time,reason:n},e.commandCount++,!0)}function km(e){let t=lm[e.type],n=e.duration-e.time-.025;if(!t||n<.15)return null;let r=Cm(e),i=cm({angle:e.pitch,rate:e.rates.pitch,target:e.targetPitch,nominal:r.pitch||e.carriedRates.pitch,horizon:n}),a=cm({angle:e.twist,rate:e.rates.twist,target:0,nominal:r.twist||e.carriedRates.twist,horizon:n});return i&&a?{at:e.time,duration:Math.max(i.duration,a.duration),pitch:i,twist:a}:null}function Am(e,t){let n=Cm(e),r=Math.max(.15,e.duration-e.time),i=n.pitch||e.carriedRates.pitch||fm(pm(e.targetPitch-e.pitch)/r,-1.5,1.5);for(let[r,a,o]of[[`pitch`,i,100],[`twist`,n.twist||e.carriedRates.twist,120]]){let n=e.rates[r],i=n+fm((a-n)*14,-o,o)*t;e[r]+=(n+i)*.5*t,e.rates[r]=i}}function jm(e,t){if(!e.flowPlan){Am(e,t);return}let n=e.time-e.flowPlan.at,r=sm(e.flowPlan.pitch,n),i=sm(e.flowPlan.twist,n);e.pitch=r.angle,e.twist=i.angle,e.rates.pitch=r.rate,e.rates.twist=i.rate}function Mm(e){let t=e.episode;if(!t||t.activeTime<.24)return;let n=Math.abs(e.pitch-t.pitchStart),r=Math.abs(e.twist-t.twistStart),i=lm[t.type].axis,a=i===`both`?Math.min(n,r):i===`twist`?r:n,o=Math.floor((a+.35)/dm);for(;t.credited<o;){t.credited++;let i=e.events.filter(e=>e.type===t.type).length,o=Math.round(lm[t.type].points*Math.max(.25,.6**i));e.events.push({id:e.flightId+`:`+e.events.length,type:t.type,at:e.time,points:o,qualified:!0,relativeRotation:a,rotation:a,pitchRotation:n,twistRotation:r})}e.progress=fm((a-t.credited*dm)/dm,0,1);let s=new Set(e.events.map(e=>e.type)).size;e.pendingPoints=Math.round(e.events.reduce((e,t)=>e+t.points,0)*(1+.25*Math.max(0,s-1)))}function Nm(e,t,{openingPose:n=null}={}){if(e.autoOpen&&e.type&&!e.flowPlan&&e.duration-e.time-t<=.9000000100000001&&(e.flowPlan=km(e),e.flowPlan&&(e.flowBrakingAt=e.time)),e.autoOpen&&e.phase===`active`&&e.flowPlan&&e.duration-e.time-t<=.5500000100000001&&Om(e,n,`flow`)&&(e.autoOpenTriggered=!0,e.autoOpenedAt=e.time),e.time+=t,e.age+=t,e.phase===`active`){let n=lm[e.type];e.episode.activeTime+=t,e.autoOpen?jm(e,t):Am(e,t),e.fold+=(n.fold-e.fold)*(1-Math.exp(-14*t)),e.opening*=Math.exp(-18*t),Mm(e)}else if(e.phase===`opening`){e.openAge+=t;let n=mm(e.openAge/e.openingPlan.duration);if(e.autoOpen)jm(e,t);else{let t=ym(e.openingPlan.pitch,e.openAge),n=ym(e.openingPlan.twist,e.openAge);e.pitch=t.angle,e.twist=n.angle,e.rates.pitch=t.rate,e.rates.twist=n.rate}e.fold=e.foldStart*(1-n),e.opening=e.openingStart+(1-e.openingStart)*n,Mm(e),e.openAge>=e.openingPlan.duration&&(!e.autoOpen||e.flowPlan&&e.time-e.flowPlan.at>=e.flowPlan.duration-1e-8)&&(e.phase=`open`,e.opening=1,e.fold=0,e.episode=null,e.type=null)}else e.pitch+=e.rates.pitch*t,e.twist+=e.rates.twist*t,e.fold=0,e.opening=1;return e}function Pm(e){let t=e.phase===`open`?{feasible:!0,duration:0}:e.phase===`opening`?{feasible:e.duration-e.time>=e.openingPlan.duration-e.openAge+.025,duration:Math.max(0,e.openingPlan.duration-e.openAge)}:e.autoOpen?{feasible:!0,duration:.4}:Dm(e),n=Cm(e);return{flightId:e.flightId,flightT:e.time,duration:e.duration,type:e.type,phase:e.phase,age:e.age,openAge:e.openAge,fold:e.fold,opening:e.opening,progress:e.progress,pitch:e.pitch,twist:e.twist,rates:{...e.rates},completed:e.events.map(e=>({...e})),pendingPoints:e.pendingPoints,styles:[...new Set(e.events.map(e=>e.type))],canOpenSafely:t.feasible,safeOpenDuration:t.duration,openRequestedAt:e.openRequestedAt,lastCommand:e.lastCommand,commandCount:e.commandCount,sourcePose:e.figurePose,openingPose:e.openingPose,autoOpen:e.autoOpen,autoOpenAt:Math.max(0,e.duration-um),autoOpenTriggered:e.autoOpenTriggered,autoOpenedAt:e.autoOpenedAt,openReason:e.openReason,figureAvailable:Object.keys(lm).some(t=>Tm(e,t)),braking:!!e.flowPlan,flowBrakingAt:e.flowBrakingAt,flowBrake:e.flowPlan,carriedRates:{...e.carriedRates},pitchDirection:e.pitchDirection,nominalRates:{pitch:n.pitch||e.carriedRates.pitch,twist:n.twist||e.carriedRates.twist}}}function Fm(e){return e.opening>=.94&&e.fold<=.15&&Math.abs(pm(e.twist))<.2&&Math.abs(e.rates.twist)<1.2}function Im(e){let t={flightId:e.flightId,points:e.pendingPoints,events:e.events.map(e=>({...e})),figures:e.events.map(e=>e.type),styles:[...new Set(e.events.map(e=>e.type))]};return e.pendingPoints=0,e.events=[],e.episode=null,t}function Lm(e){e.pendingPoints=0,e.events=[],e.episode=null}var Rm=We.clamp,zm=(e,t,n)=>We.smoothstep(n,e,t),Bm=(e,t,n,r,i,a)=>Math.exp(-.5*(((e-n)/i)**2+((t-r)/a)**2)),Vm=new X(`#514338`),Hm=new X(`#c7b399`),Um=new X(`#917263`);function Wm(e,t,n,r){let i=new $n;return i.setAttribute(`position`,new Z(e,3)),i.setAttribute(`uv`,new Z(t,2)),i.setIndex(n),r&&i.setAttribute(`color`,new Z(r,3)),i.computeVertexNormals(),i}function Gm(){let e=[],t=[],n=[],r=[[-.035,.001,.001,-.005],[0,.078,.065,-.005],[.08,.108,.08,-.014],[.18,.119,.09,-.012],[.25,.108,.076,-.006],[.31,.056,.052,0]];for(let i=0;i<=32;i++){let a=-.035+i/32*.345,o=0;for(;o<r.length-2&&a>r[o+1][0];)o++;let s=r[o],c=r[o+1],l=zm(s[0],c[0],a),u=We.lerp(s[1],c[1],l),d=We.lerp(s[2],c[2],l),f=We.lerp(s[3],c[3],l);for(let r=0;r<=32;r++){let o=r/32,s=o*Math.PI*2,c=Math.sin(s)*u,l=Math.cos(s),p=.008*(Bm(c,a,-.052,.21,.035,.05)+Bm(c,a,.052,.21,.035,.05));if(e.push(c,a,l*d+f+(l>0?p*l**2:-.006*Math.sin(a/.31*Math.PI)*l**2)),t.push(o,i/32),i<32&&r<32){let e=i*33+r,t=e+32+1;n.push(e,e+1,t,e+1,t+1,t)}}}return Wm(e,t,n)}function Km(){let e=new rl(1,56,40),t=e.attributes.position,n=[];for(let e=0;e<t.count;e++){let r=t.getX(e)*.128,i=t.getY(e)*.145+.025,a=t.getZ(e)*.112,o=zm(.015,.1,a),s=1-zm(-.085,.015,i);r*=1-.14*s;let c=Bm(r,i,0,-.065,.073,.045),l=Bm(r,i,-.052,.037,.025,.02)+Bm(r,i,.052,.037,.025,.02),u=Bm(r,i,-.052,.071,.034,.014)+Bm(r,i,.052,.071,.034,.014),d=Bm(r,i,0,-.1,.069,.035);a+=o*(c*.048+d*.026-l*.02+u*.009),a-=o*.004*Bm(r,i,0,-.092,.053,.0035),t.setXYZ(e,r,i,a);let f=1-zm(.08,.119,Math.abs(r)),p=1-zm(.072,.105,i),m=zm(.024,.072,a),h=Rm(f*p*m,0,1),g=c*.18,_=Vm.clone().lerp(Hm,h).lerp(Um,g*h);n.push(_.r,_.g,_.b)}e.setAttribute(`color`,new Z(n,3)),e.computeVertexNormals();let r=t.clone();for(let e=0;e<r.count;e++){let n=t.getX(e),i=t.getY(e),a=t.getZ(e);for(let t of[-1,1]){let o=1-zm(.35,1.05,Math.hypot((n-t*.052)/.032,(i-.037)/.024));a>.065&&o>0&&(r.setY(e,i+(.036-i)*o),r.setZ(e,Math.max(a,a+(.096-a)*o)))}}let i=e.clone();return i.setAttribute(`position`,r),i.computeVertexNormals(),e.morphAttributes.position=[r],e.morphAttributes.normal=[i.attributes.normal],i.dispose(),e}function qm(){let e=[],t=[],n=[],r=[];for(let i=0;i<=8;i++)for(let a=0;a<=36;a++){let o=i/8,s=a/36*Math.PI*2,c=1+.06*Math.sin(s*2),l=Math.cos(s)*.041*o*c,u=Math.sin(s)*.047*o,d=-.014*(1-o*o)+.004*Math.exp(-(((o-.86)/.13)**2));e.push(l,u,d),t.push(.5+l/.09,.5+u/.1);let f=new X(`#ae8571`).lerp(Vm,zm(.75,1,o));if(r.push(f.r,f.g,f.b),i<8&&a<36){let e=i*37+a,t=e+36+1;n.push(e,t,e+1,e+1,t,t+1)}}return Wm(e,t,n,r)}function Jm(e,t,n=`arm`){let r=[],i=[],a=[],o=-t*.52,s=e+t*.36;for(let c=0;c<=26;c++)for(let l=0;l<=20;l++){let u=We.lerp(o,s,c/26),d=Rm(u/e,0,1),f=l/20*Math.PI*2,p=n===`thigh`?.18:n===`forearm`?.12:.16,m=u<0?Math.sqrt(Math.max(0,1-(u/o)**2)):u>e?Math.sqrt(Math.max(0,1-((u-e)/(s-e))**2)):1,h=t*(1-.34*d+p*Math.sin(d*Math.PI))*m,g=h*(n===`thigh`?1.1:.9);if(r.push(Math.sin(f)*h+.002*Math.sin(d*Math.PI),u,Math.cos(f)*g-.004*Math.sin(d*Math.PI)),i.push(l/20,c/26),c<26&&l<20){let e=c*21+l,t=e+20+1;a.push(e,e+1,t,e+1,t+1,t)}}return Wm(r,i,a)}function Ym(e,t){let n=new Gs(e.map(e=>new K(...e))),r=new ol(n,14,t,6,!1),i=r.attributes.position;for(let e=0;e<=14;e++){let t=e/14,r=n.getPointAt(t),a=t>.8?Math.sqrt(Math.max(.001,1-((t-.8)/.2)**2)):1,o=(1-t*.27)*a;for(let t=0;t<=6;t++){let n=e*7+t;i.setXYZ(n,r.x+(i.getX(n)-r.x)*o,r.y+(i.getY(n)-r.y)*o,r.z+(i.getZ(n)-r.z)*o)}}return r.computeVertexNormals(),r.toNonIndexed()}function Xm(e,t,n){let r=new rl(1,18,12);r.scale(n?.032:.029,n?.043:.033,.014),r.translate(0,.006,0);let i=[r.toNonIndexed()],a=[-.019,-.006,.008,.021],o=n?[.042,.057,.055,.04]:[.053,.071,.068,.052];for(let e=0;e<4;e++){let n=a[e],r=o[e];i.push(Ym(t?[[n,.026,0],[n,.053,.018],[n,.044,.048],[n,.012,.052],[n,.001,.034]]:[[n,.026,0],[n,.026+r*.4,.003],[n,.026+r*.8,.009],[n,.026+r,.013]],.0052))}i.push(Ym(t?[[-e*.021,-.01,.002],[-e*.039,.009,.023],[-e*.027,.03,.044],[-e*.009,.028,.05]]:[[-e*.019,-.01,0],[-e*.041,.001,.009],[-e*.051,.026,.017]],.007));let s=Bf(i);for(let e of i)e.dispose();return r.dispose(),s.translate(0,-.006,0),s}function Zm(e,t=!1){let n=Xm(e,!1,t),r=Xm(e,!0,t);return n.morphAttributes.position=[r.attributes.position],n.morphAttributes.normal=[r.attributes.normal],r.dispose(),n}function Qm(){let e=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=Math.sin(n*1.57+Math.sin(t*.13)*.6)*.5+Math.sin(n*2.47+t*.055)*.22,i=Math.sin(n*127.1+t*311.7)*43758.5453,a=i-Math.floor(i),o=We.clamp(.96+r*.018+a*.02,0,1)*255,s=(t*128+n)*4;e.set([o,o*.995,o*.985,255],s)}let t=new os(e,128,128,ee);return t.colorSpace=ce,t.wrapS=t.wrapT=S,t.repeat.set(3,3),t.minFilter=A,t.generateMipmaps=!0,t.needsUpdate=!0,t}function $m(){return new ol(new Gs([new K(-.05,0,0),new K(-.035,-.025,0),new K(0,-.037,0),new K(.045,-.018,0)]),16,.012,7,!1)}var eh=.245,th=.245,nh=1,rh=0,ih=new K(0,1,0),ah=We.clamp,oh=(e,t,n)=>We.smoothstep(n,e,t),sh=(e,t=new K)=>Array.isArray(e)?t.fromArray(e):t.set(e?.x||0,e?.y||0,e?.z||0),ch=e=>e.getWorldPosition(new K);function lh(e,t,n,r){let i=new _r(new ol(new Gs(e.map(e=>new K(...e))),12,t,6,!1),n);return i.castShadow=!0,r.add(i),i}function uh(e,t,n,r=0,i=0,a=0){let o=new _r(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o}function dh(e,t,n,r,i,a,o,s){let c=uh(e,new rl(1,20,14),t,n,r,i);return c.scale.set(a,o,s),c}function fh(e){let t=e?.scene||e;if(!t?.add)throw TypeError(`Monkey guide needs a Three scene or stage.`);let n=new zo;n.name=`capuchinGuide`,n.visible=!1,t.add(n);let r=new zo;n.add(r);let i=Qm(),a=new ll({color:5325624,map:i,roughness:.91,metalness:0,sheen:.24,sheenColor:new X(`#75604c`),sheenRoughness:.94,specularIntensity:.18,envMapIntensity:.3}),o=a.clone();o.color.set(3485225);let s=a.clone();s.color.set(16777215),s.vertexColors=!0,s.map=null;let c=new ll({color:6640199,roughness:.7,specularIntensity:.24,envMapIntensity:.32}),l=c.clone();l.color.set(10255205);let u=new ll({color:2563347,roughness:.18,clearcoat:.8,clearcoatRoughness:.08,specularIntensity:.48,envMapIntensity:.6}),d=u.clone();d.color.set(7029539),d.roughness=.26;let f=u.clone();f.color.set(658185),uh(r,Gm(),a);let p=new zo;p.position.set(0,.018,-.008),r.add(p);let m=new zo;m.position.set(0,.356,.014),r.add(m);let h=Km(),g=uh(m,h,s),_=new _r(h,new Fn);_.updateMatrixWorld(!0);let v=new ru,y=(e,t,n=0)=>(v.set(new K(e,t,1),new K(0,0,-1)),(v.intersectObject(_,!1)[0]?.point.z||.1)+n);for(let e of[-1,1]){let t=uh(m,qm(),s,e*.128,.02,-.006);t.rotation.y=e*.45,t.rotation.z=e*-.07;let n=dh(m,u,e*.052,.037,.087,.018,.011,.006);n.castShadow=!1,dh(m,d,e*.052,.037,.0932,.0074,.0074,9e-4).castShadow=!1,dh(m,f,e*.052,.037,.094,.0038,.0044,7e-4).castShadow=!1,lh([[e*.071,.038,.094],[e*.064,.048,.096],[e*.051,.05,.096],[e*.036,.044,.094]],.0019,l,m),lh([[e*.07,.032,.094],[e*.054,.026,.095],[e*.036,.032,.094]],.0015,l,m)}dh(m,c,0,-.026,y(0,-.026,.004),.021,.012,.01);for(let e of[-1,1])dh(m,f,e*.01,-.029,y(e*.01,-.029,.014),.0032,.0025,.0015);lh([[-.043,-.091],[-.023,-.094],[0,-.095],[.023,-.094],[.043,-.091]].map(([e,t])=>[e,t,y(e,t,.0014)]),.0015,c,m),_.material.dispose();for(let e of[-1,1]){let t=[],n=[];for(let r=0;r<9;r++){let i=.066-r*.018,a=e*(.117-.012*Math.abs(r-3)/6),o=.015+r*.001;t.push(a,i,o,a+e*.018,i-.02,o-.004,a-e*.006,i-.023,o+.01),n.push(0,0,.5,1,1,0)}let r=new $n;r.setAttribute(`position`,new Z(t,3)),r.setAttribute(`uv`,new Z(n,2)),r.computeVertexNormals();let i=a.clone();i.side=2,uh(m,r,i)}let b=[],x=[],S=[],C=[],w=[],T=[],E=[];for(let e of[-1,1]){let t=new zo;t.position.set(e*.106,.284,0),r.add(t),uh(t,Jm(eh,.038,`arm`),a);let n=new zo;n.position.y=eh,t.add(n),uh(n,Jm(th,.031,`forearm`),a);let i=new zo;i.position.y=th,n.add(i);let s=uh(i,Zm(e),c);b.push(t),x.push(n),S.push(i),C.push(s);let l=new zo;l.position.set(e*.063,-.015,-.008),p.add(l),uh(l,Jm(.165,.045,`thigh`),a);let u=new zo;u.position.y=.165,l.add(u),uh(u,Jm(.145,.029,`calf`),o);let d=new zo;d.position.y=.145,u.add(d),uh(d,Zm(e,!0),c).geometry.scale(1.1,.91,1),w.push(l),T.push(u),E.push(d)}let D=new zo;D.position.set(0,.053,.018),S[nh].add(D);let O=new cl({color:13281101,roughness:.84});uh(D,$m(),O),dh(D,new cl({color:5326125,roughness:.92}),-.052,.002,0,.006,.009,.006),lh([[.042,-.018,0],[.055,-.006,.006],[.055,.017,.012]],.004,O,D);let k=new $n,A=new Float32Array(1950),j=[],M=[];for(let e=0;e<=64;e++)for(let t=0;t<=9;t++)if(j.push(t/9,e/64),e<64&&t<9){let n=e*10+t,r=n+9+1;M.push(n,n+1,r,n+1,r+1,r)}k.setAttribute(`position`,new Un(A,3).setUsage(ge)),k.setAttribute(`uv`,new Z(j,2)),k.setIndex(M);let N=uh(n,k,a);N.frustumCulled=!1;let P=new K,F=new K;new K(.08,.76,0);let ee=new K,te=new K(0,0,1),ne=new K(0,1,0),I=new K(-1,0,0),re=new K,L=new K,R=new K,z=new K,ie=0,B=1/0,ae=`hidden`,oe=0,se=0,ce=0,le=!1,ue=null,V=null,de=0,fe=0,pe=new K,me=0,he=.03,H=0,_e=new K,ve=new K(.14,.22,.16);function ye(e,t){let i=b[e],a=x[e];i.quaternion.identity(),a.quaternion.identity(),n.updateMatrixWorld(!0);let o=ch(i),s=t.clone().sub(o),c=s.length(),l=ah(c,.006,.4895),u=s.normalize(),d=new K(e?.2:-.2,0,1).transformDirection(r.matrixWorld);d.addScaledVector(u,-d.dot(u)),d.lengthSq()<.001&&d.set(1,0,0),d.normalize();let f=(eh*eh-th*th+l*l)/(2*l),p=Math.sqrt(Math.max(0,eh*eh-f*f)),m=o.clone().addScaledVector(u,f).addScaledVector(d,p),h=o.clone().addScaledVector(u,l),g=i.parent.worldToLocal(m.clone()).sub(i.position).normalize();i.quaternion.setFromUnitVectors(ih,g),n.updateMatrixWorld(!0);let _=i.worldToLocal(h.clone()).sub(a.position).normalize();return a.quaternion.setFromUnitVectors(ih,_),n.updateMatrixWorld(!0),c}function be(){let e=n.worldToLocal(p.localToWorld(new K(0,.018,-.068))),t=n.worldToLocal(z.clone()),r=he+.009,i=[e,e.clone().add(new K(-.025,.12,-.18)),new K(t.x-.015,t.y-.26,-.255-me*.1),new K(t.x,t.y-r*.1,-r*1.05),new K(t.x,t.y+r,-r*.15),new K(t.x,t.y+r*.36,r),new K(t.x,t.y-r*.93,r*.38),new K(t.x,t.y-r*.44,-r*.88)],a=new Gs(i),o=a.computeFrenetFrames(64,!1);H=1/0;for(let e=0;e<=64;e++){let n=e/64,r=a.getPointAt(n),i=.025*(1-n*.8);for(let n=0;n<=9;n++){let a=n/9*Math.PI*2,s=r.clone().addScaledVector(o.normals[e],Math.cos(a)*i).addScaledVector(o.binormals[e],Math.sin(a)*i);if(k.attributes.position.setXYZ(e*10+n,s.x,s.y,s.z),e>44.8){let e=Math.abs(Math.hypot(s.y-t.y,s.z-t.z)-he);e<H&&(H=e,_e.copy(s))}}}k.attributes.position.needsUpdate=!0,k.computeVertexNormals(),pe=n.localToWorld(i.at(-1).clone()),n.localToWorld(_e)}function xe(e=0,t={}){e=ah(Number(e)||0,0,.1),ie=Number.isFinite(t.time)?t.time:ie+e;let i=t.encounter?.type===`monkey`||t.encounter?.kind===`monkey`,a=i&&(!t.mode||t.mode===`playing`)&&!!t.barPosition;if(n.visible=a,!a){ae=`hidden`,oe=se=0,le=!1,i||(V=null,B=1/0);return}let o=t.encounter?.index??t.active??0;V!==o&&(V=o,B=1/0,oe=se=ce=0,le=!1,ue=null),ce+=e,Number.isFinite(B)&&(B+=e),sh(t.barPosition,ee),sh(t.barAxis||{x:0,y:0,z:1},te).normalize(),ne.set(0,1,0).addScaledVector(te,-te.y).normalize();let s=te.clone().negate();I.crossVectors(s,ne).normalize(),n.quaternion.setFromRotationMatrix(new Gt().makeBasis(s,ne,I)),n.position.copy(ee).addScaledVector(te,.47).addScaledVector(ne,-.76),n.updateMatrixWorld(!0),P.copy(ee).addScaledVector(te,.55),z.copy(ee).addScaledVector(te,.4),he=Math.max(.015,Number(t.barRadius)||.03),t.heroContact?sh(t.heroContact,F):sh(t.heroPosition,F).add(new K(0,1.1,.25)),sh(t.heroPosition,R);let c=t.active===void 0||t.encounter?.index===void 0||Number(t.active)===Number(t.encounter.index);c&&!le&&(ve.copy(n.worldToLocal(ch(S[nh]))),se=0),le=c;let l=c?ah(Number(t.charge)||0,0,1):0,u=!Number.isFinite(B),d=Number.isFinite(B)?Math.exp(-(((B-.085)/.09)**2)):0,f=Number.isFinite(B)?Math.exp(-(((B-.31)/.22)**2)):0;se=c&&u?se+e:0;let p=n.worldToLocal(F.clone()),h=c?ah(p.z,-.24,.24):Math.sin(ie*.7)*.025;me=h,r.position.set(0,.075+Math.abs(h)*.18+l*.044+d*.035-f*.03,h*.86),r.rotation.set(ah(h*.5-l*.1+d*.2-f*.12,-.35,.35),0,Math.sin(ie*1.5)*.014);let _=u?.4+l*.8:.4+f*.55-d*.35;for(let e=0;e<2;e++)w[e].rotation.set(Math.PI-.5-_*.45+(e?.06:-.06),0,(e?1:-1)*.1),T[e].rotation.x=.65+_*.72-d*.35,E[e].rotation.x=-Math.PI/2-.16*_,C[e].morphTargetInfluences[0]=e===rh?1:u?.12:ah(.2-B,0,1);n.updateMatrixWorld(!0);let v=r.worldToLocal(R.clone().add(new K(0,1.22,0))).sub(m.position);m.rotation.y=ah(Math.atan2(v.x,v.z),-.65,.65),m.rotation.x=ah(-Math.atan2(v.y,Math.hypot(v.x,v.z)),-.32,.28);let y=(ie+1.17)%5.2;g.morphTargetInfluences[0]=y<.13?Math.sin(y/.13*Math.PI)**2:0;let b=n.localToWorld(c?ve.clone():new K(.15,.52+.025*Math.sin(ie*7),.14)).clone().lerp(F,c?oh(0,.18,se):0);if(u)ae=c?se<.18?`reach`:l>.08?`prepare`:`contact`:`watch`;else{let e=oh(.035,.16,B),t=L.clone().addScaledVector(re,Math.min(B,.045)*.88).addScaledVector(ne,d*.05),r=n.localToWorld(new K(.13,.56+.045*Math.sin(ie*7),.12));b.copy(t).lerp(r,e),ae=B<.22?`assist`:B<1.8?`wave`:`rest`}ye(rh,P),ye(nh,b);let x=ch(S[nh]).distanceTo(F);oe=u&&c&&x<.035?oe+e:u?0:oe;let O=!c&&Number(o)%24==5&&ce>.25&&ce<1.45||!u&&B>2.8&&Math.sin(ie*.62)>.6;D.visible=O,O&&(ye(nh,r.localToWorld(new K(.06,.32,.16))),C[nh].morphTargetInfluences[0]=.4,ae=`banana`),be(),fe++}function Se({position:e,velocity:t,duration:n,heroContact:r}={}){L.copy(r?sh(r):F),sh(t,re),B=0,de++,ue=ch(S[nh]).distanceTo(L),e&&sh(e,R),ae=`assist`,D.visible=!1}function Ce(){n.visible=!1,ae=`hidden`,B=1/0,oe=se=ce=0,le=!1,ue=null,V=null,de=0}function we(){n.updateMatrixWorld(!0);let e=[ch(S[nh]),ch(S[rh])],t=e[1].distanceTo(P),i=e[0].distanceTo(F),a=0,o=0;n.traverse(e=>{e.isMesh&&(a++,o+=(e.geometry.index?.count||e.geometry.attributes.position.count)/3)});let s=b.map((e,t)=>{let n=ch(e),r=ch(x[t]),i=ch(S[t]);return{role:t===rh?`support`:`contact`,shoulder:n.toArray(),elbow:r.toArray(),palm:i.toArray(),upperLength:n.distanceTo(r),foreLength:r.distanceTo(i)}});return{visible:n.visible,phase:ae,time:ie,encounter:V,assists:de,throwAge:Number.isFinite(B)?B:null,contactTime:oe,launchContactGap:ue,paws:e.map(e=>e.toArray()),arms:s,supportTarget:P.toArray(),contactTarget:F.toArray(),supportGap:t,contactGap:i,tailGrip:z.toArray(),tailContact:_e.toArray(),tailSurfaceGap:H,tailTip:pe.toArray(),body:ch(r).toArray(),meshes:a,triangles:o,poseCount:fe,pooled:!0}}function U(){t.remove(n);let e=new Set,r=new Set;n.traverse(t=>{t.isMesh&&(e.add(t.geometry),r.add(t.material))});for(let t of e)t.dispose();for(let e of r)e.dispose();i.dispose()}return{group:n,update:xe,assist:Se,reset:Ce,debug:we,dispose:U}}var ph=We.clamp;function mh(e,t=54,n=32,r=!1){let i=[],a=[],o=new Gs(e.map(([e,t,n,r=0])=>new K(e,t,n)),!1,`catmullrom`,.25);for(let e=0;e<=t;e++){let s=e/t,c=o.getPoint(s),l=c.x,u=Math.max(.006,c.y),d=Math.max(.006,c.z);for(let o=0;o<=n;o++){let s=o/n*Math.PI*2,c=Math.sin(s)*d;if(r&&l>.8&&c<-.09&&(c=We.lerp(c,-.09,We.smoothstep(l,.8,1.13))),i.push(l,c,Math.cos(s)*u),e<t&&o<n){let t=e*(n+1)+o,r=t+n+1;a.push(t,r,t+1,r,r+1,t+1)}}}let s=new $n;return s.setAttribute(`position`,new Z(i,3)),s.setIndex(a),s.computeVertexNormals(),s}function hh(e,t=.055){let n=new gc;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath();let r=new Qc(n,{depth:t,bevelEnabled:!0,bevelSize:.018,bevelThickness:.012,bevelSegments:1,steps:1});return r.translate(0,0,-t/2),r}function gh(e){let t=[.52,-.08,e*.4,-.22,-.22,e*1.44,-.62,-.24,e*1.3,-.48,-.12,e*.38],n=[...t,...t.map((e,t)=>t%3==1?e-.035:e)],r=[0,1,2,0,2,3,4,6,5,4,7,6];for(let e=0;e<4;e++){let t=(e+1)%4;r.push(e,t,e+4,t,t+4,e+4)}if(e>0)for(let e=0;e<r.length;e+=3)[r[e+1],r[e+2]]=[r[e+2],r[e+1]];let i=new $n;return i.setAttribute(`position`,new Z(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function _h(e){let t=e.index?e.toNonIndexed():e;t.getAttribute(`uv`)&&t.deleteAttribute(`uv`);let n=t.getAttribute(`position`),r=new Float32Array(n.count*3),i=new X(`#365565`),a=new X(`#77949b`),o=new X(`#d8e0d8`);for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e),c=n.getZ(e),l=a.clone();l.lerp(i,We.smoothstep(s,.02,.5)),l.lerp(o,1-We.smoothstep(s,-.42,-.13)),l.multiplyScalar(1+.018*Math.sin(t*19+c*31)*Math.sin(s*23)),l.toArray(r,e*3)}return t.setAttribute(`color`,new Un(r,3)),t}function vh(e){return Bf(e.map(_h))}function yh(e=!1){let t=[];for(let n=0;n<15;n++){let r=-Math.PI/2+n/14*Math.PI,i=new mc(.038,e?.105:.135,3,1);e||i.rotateZ(Math.PI),i.translate((e?.13:1.12)+(e?.67:.65)*Math.cos(r),e?.08:-.13,(e?.265:.3)*Math.sin(r)),t.push(i)}return Bf(t)}function bh(){let e=[[-1.78,.055,.085],[-1.45,.13,.17],[-.95,.3,.32],[-.42,.48,.45],[.1,.58,.51],[.65,.56,.48],[1.12,.43,.38],[1.55,.32,.23],[1.84,.16,.13],[1.96,.008,.018]],t=hh([[-.75,.33],[-.33,1.25],[.31,.42],[-.75,.33]]),n=hh([[-1.22,.09],[-1.3,.45],[-.88,.18]],.035),r=gh(-1),i=gh(1),a=vh([mh(e,60,36,!0),t,n,r,i]),o=vh([mh([[-1.15,.05,.06],[-.65,.1,.13],[-.08,.14,.17],[.18,.14,.17]],18,20),hh([[-.48,.04],[-1.18,1.04],[-1.06,.34],[-.87,.02],[-1.2,-.65],[-.61,-.28],[-.34,-.04]],.07)]),s=mh([[0,.25,.07],[.25,.31,.12],[.59,.28,.1],[.87,.16,.055],[.93,.02,.025]],26,24);s.translate(0,-.025,0);let c=_h(s),l=[];for(let e of[-1,1])for(let t=0;t<5;t++){let n=.62-t*.115,r=new Gs([new K(n,.23,e*.49),new K(n-.035,.04,e*.568),new K(n-.015,-.12,e*.525)]);l.push(new ol(r,8,.01,4,!1))}let u={skin:new ll({vertexColors:!0,roughness:.4,metalness:0,ior:1.4,specularIntensity:.45,clearcoat:.32,clearcoatRoughness:.18,envMapIntensity:.65}),dark:new cl({color:1322294,roughness:.62}),inside:new cl({color:727072,roughness:.68}),teeth:new cl({color:14869718,roughness:.4}),eye:new ll({color:396304,roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.15})};return{geometries:{body:a,tail:o,jaw:c,gills:Bf(l),upperTeeth:yh(),lowerTeeth:yh(!0),eye:new rl(.064,12,8),mouth:new rl(1,20,12)},materials:u}}function xh(e){let{geometries:t,materials:n}=e,r=new zo;r.name=`coastalShark`;let i=(e,t,n=r)=>{let i=new _r(e,t);return i.castShadow=!0,i.receiveShadow=!0,n.add(i),i};i(t.body,n.skin),i(t.gills,n.dark),i(t.upperTeeth,n.teeth);let a=new zo;a.position.x=-1.6,r.add(a),i(t.tail,n.skin,a);let o=new zo;o.position.set(.95,-.12,0),r.add(o),i(t.jaw,n.skin,o),i(t.lowerTeeth,n.teeth,o);let s=i(t.mouth,n.inside);s.position.set(1.5,-.17,0),s.scale.set(.46,.045,.305);for(let e of[-1,1]){let r=i(t.eye,n.eye);r.position.set(1.28,.125,e*.365),r.scale.set(1,.8,.64)}let c=new hn;c.position.copy(s.position),r.add(c);let l=new hn;l.position.set(-.33,1.13,0),r.add(l);function u(e,t=0,n=1){a.rotation.y=Math.sin(e*8.5)*.28*n,a.rotation.x=Math.sin(e*8.5-.55)*.045*n,o.rotation.z=-ph(t,0,1)*.88,s.position.y=-.17-t*.15,s.scale.y=.045+t*.26,c.position.copy(s.position)}return{root:r,tail:a,jaw:o,mouth:s,mouthPoint:c,dorsalPoint:l,pose:u}}var Sh=(e,t,n)=>Math.max(t,Math.min(n,e));function Ch(e={}){let t=Number(e.x)||0,n=Number(e.y)||0,r=Number(e.z)||0,i=Math.hypot(t,r),a=Math.abs(Math.min(0,n)),o=Math.hypot(i,a),s=a/Math.max(.001,o);return{speed:o,horizontal:i,vertical:a,steepness:s,direction:[i>.001?t/i:1,i>.001?r/i:0],power:Sh(.54+o*.035,.62,1.26),jet:Sh(.48+s*.68,.48,1.16),carry:Sh(i*.2,0,2.6),spread:Sh(.28+i*.045,.28,.92)}}var wh=-8.35,Th=1.4,Eh=3.12,Dh=48,Oh=64,kh=We.clamp,Ah=(e,t,n)=>We.smoothstep(n,e,t);function jh(e,t){return Array.isArray(e)?t.fromArray(e):t.set(Number(e?.x)||0,Number(e?.y)||0,Number(e?.z)||0)}function Mh(){let e=new gc;return[[1.92,0],[1.3,.35],[.5,.57],[-.2,1.35],[-.6,1.24],[-.65,.42],[-1.6,.12],[-2.5,.65],[-2.2,0],[-2.5,-.65],[-1.6,-.12],[-.65,-.42],[-.6,-1.24],[-.2,-1.35],[.5,-.57],[1.3,-.35]].forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),new tl(e)}function Nh(){return new Or({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uAge:{value:0},uOpacity:{value:0},uBiteOffset:{value:new W},uEntry:{value:new ft(1,0,0,1)},uFinA:{value:new ft},uFinB:{value:new ft},uColour:{value:new X(`#e5efdf`)}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 vUv;uniform float uAge,uOpacity;uniform vec2 uBiteOffset;uniform vec4 uEntry,uFinA,uFinB;uniform vec3 uColour;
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
      }`})}function Ph(e){let t=new zo;t.name=`waterFallEncounter`,t.visible=!1,e.scene.add(t);let n=bh(),r=xh(n),i=xh(n);t.add(r.root,i.root),i.root.scale.setScalar(.65);let a=Mh(),o=[];for(let e=0;e<2;e++){let e=new _r(a,new Fn({color:601143,transparent:!0,opacity:0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1}));e.rotation.x=-Math.PI/2,e.renderOrder=2,t.add(e),o.push(e)}let s=new Gr(16,16),c=Nh(),l=new _r(s,c);l.rotation.x=-Math.PI/2,l.renderOrder=4,t.add(l);let u=new vs(new rl(1,7,5),new ll({color:12902363,roughness:.2,metalness:0,transparent:!0,opacity:.76,depthWrite:!1,envMapIntensity:.65}),Dh);u.instanceMatrix.setUsage(ge),u.frustumCulled=!1,t.add(u);let d=new Float32Array(192),f=new Float32Array(Oh),p=new Float32Array(Oh),m=new $n;m.setAttribute(`position`,new Un(d,3).setUsage(ge)),m.setAttribute(`aAlpha`,new Un(f,1).setUsage(ge)),m.setAttribute(`aSize`,new Un(p,1));let h=new Ps(m,new Or({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uColour:{value:new X(`#e1eee6`)}},vertexShader:`attribute float aAlpha,aSize;varying float vAlpha;void main(){vAlpha=aAlpha;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(aSize*180./max(1.,-p.z),1.,8.);gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 uColour;varying float vAlpha;
      void main(){float a=(1.-smoothstep(.16,.5,length(gl_PointCoord-.5)))*vAlpha;
        gl_FragColor=vec4(uColour,a*.42);
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1,t.add(h);let g=()=>({position:new K,velocity:new K,life:0,maxLife:1,size:1}),_=Array.from({length:Dh},g),v=Array.from({length:Oh},g),y=new hn,b=new K,x=new K,S=new K,C=new K,w=new K,T=new K(1,0,.48).normalize(),E=new K(-T.z,0,T.x),D=new K,O=new K,k=[new K,new K],A=new K,j=new K,M={active:!1,impacted:!1,hideHero:!1,done:!1,phase:`idle`,age:0,impactAge:-1,surfaceY:wh,biteAt:Th,cameraWeight:0,cameraTarget:new K,cameraPosition:new K,impactPosition:new K,headPosition:new K,mouthPosition:new K,sharkJawPosition:new K,sharkPosition:new K,distanceToHead:1/0,foamOcclusion:!1,recovering:!1,recoveryProgress:0,biteDistance:1/0,bitePosition:new K,events:{impact:0,bite:0}};M.sharkTarget=M.sharkPosition;let N=!1,P=wh,F=-1,ee=0,te=0,ne=0,I=17419,re=!1,L=!1,R=Ch(),z=()=>(I=Math.imul(I,1664525)+1013904223>>>0,I/4294967296);function ie(){M.active=M.impacted=M.hideHero=M.done=!1,M.phase=`idle`,M.age=0,M.impactAge=-1,M.cameraWeight=0,M.foamOcclusion=!1,M.distanceToHead=M.biteDistance=1/0,M.recovering=!1,M.recoveryProgress=0,ee=0,F=-1,re=L=!1,t.visible=!1;for(let e of[..._,...v])e.life=0;return c.uniforms.uOpacity.value=0,o.forEach(e=>e.material.opacity=0),c.uniforms.uBiteOffset.value.set(0,0),c.uniforms.uEntry.value.set(1,0,0,1),c.uniforms.uFinA.value.set(0,0,0,0),c.uniforms.uFinB.value.set(0,0,0,0),j.set(0,0,0),R=Ch(),r.root.visible=i.root.visible=!1,u.visible=h.visible=!1,M}function B(e={}){return ie(),P=Number.isFinite(e.seaY)?e.seaY:wh,N=!!e.reducedMotion,jh(e.position,S),jh(e.velocity,C),w.copy(S),w.y=P,T.set(1,0,.48),e.approachDirection&&jh(e.approachDirection,T),T.y=0,T.lengthSq()<.01&&T.set(1,0,.48),T.normalize(),E.set(-T.z,0,T.x),M.active=!0,M.phase=`fall`,M.surfaceY=P,M.events.impact=M.events.bite=0,M.impactPosition.copy(w),M.headPosition.copy(S).add(new K(0,.85,0)),M.cameraTarget.copy(S),M.cameraPosition.copy(S).add(new K(5.4,3.5,7.8)),t.visible=!0,r.root.visible=i.root.visible=!0,b.copy(M.headPosition),b.y=kh(b.y,P+.22,P+1.65),ce(-.38),M}function ae(e,t=1,n=w,r=!1){let i=N?Math.min(e,10):e;for(let e=0;e<i;e++){let e=_[te++%Dh],i=z()*Math.PI*2,a=.12+z()*.38;if(e.position.copy(n),e.position.x+=Math.cos(i)*a,e.position.z+=Math.sin(i)*a,e.position.y=P+.03,e.velocity.set(Math.cos(i)*(1+z()*2.2)*t,(2.8+z()*3.2)*t,Math.sin(i)*(1+z()*2.2)*t),r){let t=R.direction[0],n=R.direction[1],r=e.velocity.x*t+e.velocity.z*n,i=-e.velocity.x*n+e.velocity.z*t;e.velocity.set(t*(r*(1+R.carry*.22)+R.carry)-n*i*(.7+R.spread),e.velocity.y*R.jet,n*(r*(1+R.carry*.22)+R.carry)+t*i*(.7+R.spread))}e.life=e.maxLife=.6+z()*.6,e.size=.025+z()*.037}if(!N)for(let t=0;t<e;t++){let e=v[ne++%Oh],t=z()*Math.PI*2;e.position.copy(n),e.position.y=P+.1,e.velocity.set(Math.cos(t)*(1+z()*2),1.3+z()*2.2,Math.sin(t)*(1+z()*2)),e.life=e.maxLife=.45+z()*.65,e.size=.11+z()*.16,r&&(e.velocity.x+=R.direction[0]*R.carry*.55,e.velocity.z+=R.direction[1]*R.carry*.55,e.velocity.y*=R.jet)}}function oe(e={}){return M.active||B(e),M.impacted?M:(e.position?jh(e.position,w):w.copy(S),w.y=P,e.velocity&&jh(e.velocity,C),j.copy(C),R=Ch(j),c.uniforms.uEntry.value.set(R.direction[0],-R.direction[1],R.carry,R.power),M.impactPosition.copy(w),M.impacted=!0,M.events.impact++,M.phase=`splash`,F=0,M.impactAge=0,ae(38,R.power,w,!0),M)}function se(e){let t=0;for(let n=0;n<Dh;n++){let r=_[n];if(y.position.copy(r.position),r.life>0){r.life=Math.max(0,r.life-e),r.velocity.y-=9.81*e,r.position.addScaledVector(r.velocity,e),y.position.copy(r.position);let n=Math.sqrt(r.life/r.maxLife)*r.size;y.scale.set(n,n*(1.6+Math.min(2,Math.abs(r.velocity.y)*.15)),n),t++}else y.scale.setScalar(0);y.rotation.z=0,y.updateMatrix(),u.setMatrixAt(n,y.matrix)}u.visible=t>0,u.instanceMatrix.needsUpdate=!0;let n=0;for(let t=0;t<Oh;t++){let r=v[t];r.life>0?(r.life=Math.max(0,r.life-e),r.velocity.y-=2.5*e,r.velocity.multiplyScalar(Math.exp(-1.7*e)),r.position.addScaledVector(r.velocity,e),r.position.toArray(d,t*3),f[t]=Math.sin(r.life/r.maxLife*Math.PI),n++):(d[t*3+1]=-999,f[t]=0),p[t]=r.size}h.visible=n>0&&!N,m.attributes.position.needsUpdate=!0,m.attributes.aAlpha.needsUpdate=!0,m.attributes.aSize.needsUpdate=!0}function ce(e){let n=-Math.atan2(T.z,T.x),a=Ah(-.12,1.3,e),s=Ah(.9,1.31,e),l=Ah(1.62,2.25,e),u=Math.sin(Math.PI*a)*(1-a),d=n-u*.48,f=Ah(.93,1.23,e)*(1-Ah(1.39,1.56,e)),p=(N?.5:.62)*s*(1-l),m=(.55+.9*Ah(-.05,.25,e))*(1-.65*Ah(.85,1.25,e))+.65*Ah(1.62,2.1,e);r.root.rotation.set(0,d,0),r.root.rotateZ(p),r.root.rotateX(N?0:Math.sin(ee*5.5)*.045*(1-s)),r.pose(ee,f,N?.55:m),D.copy(r.mouthPoint.position).applyQuaternion(r.root.quaternion),r.root.position.copy(b).sub(D).addScaledVector(T,-(1-a)*6.6+l*2.5).addScaledVector(E,u*1.25),r.root.position.y=We.lerp(P-(M.impacted?.9:1.38),b.y-D.y,s)-l*2.4,r.root.visible=e<2.5;let h=ee*1.6;i.root.position.copy(w).addScaledVector(T,-2.3+Math.sin(h)*1.2).addScaledVector(E,1.7+Math.cos(h)*.45),i.root.position.y=P-.68-Ah(1.65,2.6,e)*1.7,i.root.rotation.set(0,n-.35+Math.sin(h)*.16,0),i.root.rotateX(N?0:Math.sin(h)*.035),i.pose(ee+2,0,N?.55:.65+.4*Ah(0,.4,e)),i.root.visible=e<2.65;for(let t=0;t<2;t++){let n=t?i:r,a=o[t];a.position.copy(n.root.position),a.position.y=P+.012+t*.002,a.rotation.set(-Math.PI/2,0,n.root.rotation.y),a.scale.setScalar(t?.68:1.05),a.material.opacity=(t?.1:.17)*(1-Ah(.92,1.4,e))*(1-Ah(2,2.7,e))}t.updateMatrixWorld(!0),r.mouthPoint.getWorldPosition(M.mouthPosition),M.sharkJawPosition.copy(M.mouthPosition),r.root.getWorldPosition(M.sharkPosition);for(let t=0;t<2;t++){let n=t?i:r,a=k[t],o=c.uniforms[t?`uFinB`:`uFinA`].value;n.dorsalPoint.getWorldPosition(a),A.set(1,0,0).applyQuaternion(n.root.quaternion),o.set(a.x-w.x,w.z-a.z,Math.atan2(-A.z,A.x),Ah(P-.08,P+.15,a.y)*.23*(1-Ah(.94,1.32,e)))}M.distanceToHead=M.mouthPosition.distanceTo(M.headPosition)}function le(e,n={}){if(!M.active)return M;let r=kh(Number(e)||0,0,.1);if(r===0)return M;ee+=r,M.impacted&&(F+=r),n.reducedMotion!==void 0&&(N=!!n.reducedMotion),n.position&&jh(n.position,S),n.velocity&&jh(n.velocity,C),M.impacted||(w.copy(S),w.y=P,M.impactPosition.copy(w)),n.headPosition?jh(n.headPosition,M.headPosition):M.headPosition.copy(S).add(new K(0,.85,0)),b.copy(re?x:M.headPosition),b.y=kh(b.y,P+.22,P+1.65);let i=M.impacted?F:-.38+Math.min(.26,ee*.12);return M.age=ee,M.impactAge=F,M.impacted&&(M.phase=i<.32?`splash`:i<.94?`approach`:i<1.28?`breach`:i<1.62?`bite`:i<2.3?`splashdown`:`settle`,!L&&i>=1.94&&(L=!0,ae(20,.72,x)),M.hideHero=re,M.foamOcclusion=i>1.3&&i<1.85),ce(i),M.impacted&&!re&&i>=Th&&M.distanceToHead<.38&&(re=!0,x.copy(b),M.events.bite++,M.hideHero=!0,M.biteDistance=M.distanceToHead,M.bitePosition.copy(M.mouthPosition),c.uniforms.uBiteOffset.value.set(M.mouthPosition.x-w.x,w.z-M.mouthPosition.z),ae(48,1.02,M.mouthPosition)),l.position.copy(w),l.position.y=P+.12,c.uniforms.uAge.value=Math.max(0,i),c.uniforms.uOpacity.value=M.impacted?1-Ah(2.55,Eh,i):0,se(r),M.cameraTarget.copy(M.impacted?w:S),M.cameraTarget.y=M.impacted?P+.45:S.y,M.impacted&&M.cameraTarget.lerp(M.headPosition,.16*(1-Ah(1.4,1.8,i))),M.cameraPosition.copy(M.cameraTarget).add(O.set(5.4,N?3.1:3.5,7.8)),M.recoveryProgress=M.impacted?Ah(2.28,Eh,i):0,M.recovering=M.recoveryProgress>0,M.cameraWeight=Ah(0,.55,ee)*(1-M.recoveryProgress),M.impacted&&i>=Eh&&(M.done=!0,M.active=!1,M.phase=`done`,t.visible=!1,M.cameraWeight=0),M}function ue(){return{active:M.active,impacted:M.impacted,phase:M.phase,age:ee,impactAge:F,surfaceY:P,impactPosition:M.impactPosition.toArray(),headPosition:M.headPosition.toArray(),sharkPosition:M.sharkPosition.toArray(),sharkJawPosition:M.sharkJawPosition.toArray(),distanceToHead:M.distanceToHead,hideHero:M.hideHero,done:M.done,biteAt:Th,biteDistance:M.biteDistance,bitePosition:M.bitePosition.toArray(),foamOcclusion:M.foamOcclusion,recovering:M.recovering,recoveryProgress:M.recoveryProgress,cameraWeight:M.cameraWeight,events:{...M.events},liveDrops:_.filter(e=>e.life>0).length,liveMist:v.filter(e=>e.life>0).length,reducedMotion:N,entryVelocity:j.toArray(),entryStyle:R.steepness>.72?`vertical`:`skimming`,entrySpeed:R.speed,meanSprayVelocity:_.reduce((e,t)=>t.life>0?e.add(t.velocity):e,new K).multiplyScalar(1/Math.max(1,_.filter(e=>e.life>0).length)).toArray(),finPositions:k.map(e=>e.toArray()),tailAngles:[r.tail.rotation.y,i.tail.rotation.y],sharkCount:2,pooledDrops:Dh,pooledMist:Oh}}function V(){ie(),e.scene.remove(t);let n=new Set,r=new Set;t.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&r.add(e.material)}),n.forEach(e=>e.dispose()),r.forEach(e=>e.dispose())}return ie(),{begin:B,trigger:B,impact:oe,update:le,reset:ie,debug:ue,dispose:V,state:M,group:t}}var Fh=1.92,Ih=.55,Lh=.035,Rh=.43,zh=.38,Bh=Object.freeze({marc:.92,claire:1.06}),Vh=e=>Bh[e===`claire`?`claire`:`marc`],Hh=e=>.34*Vh(e),Uh=5e5,Wh=3500,Gh={url:``,key:``};function Kh(){return!!(Gh.url&&Gh.key)}function qh(e,t){Gh={url:e||``,key:t||``}}async function Jh(e,t={},n=0){let r=new AbortController,i=setTimeout(()=>r.abort(),Wh);try{let n=await fetch(Gh.url.replace(/\/$/,``)+`/rest/v1/scores`+e,{...t,headers:{apikey:Gh.key,Authorization:`Bearer `+Gh.key,"Content-Type":`application/json`,...t.headers||{}},signal:r.signal});if(!n.ok)throw Error(`http `+n.status);return t.method===`POST`?n:await n.json()}catch(r){if(n>0)return Jh(e,t,n-1);throw r}finally{clearTimeout(i)}}var Yh=20,Xh=e=>String(e||``).replace(/[^\p{L}\p{N} '\-]/gu,``).replace(/\s+/g,` `).trim().slice(0,Yh).trim()||`PLAYER`,Zh=e=>Math.max(0,Math.min(Uh,Math.round(+e||0)));async function Qh(e=10){if(!Kh())return null;try{let t=await Jh(`?select=initials,score,world,lap&order=score.desc&limit=`+e,{},1);return Array.isArray(t)?t.slice(0,e).map(e=>({i:Xh(e.initials),s:Zh(e.score),w:Math.max(0,Math.min(3,e.world|0)),l:Math.max(0,Math.min(999,e.lap|0))})):null}catch{return null}}var $h=!1;function eg(){$h=!1}async function tg({name:e,score:t,world:n=0,lap:r=0}){if(!Kh()||$h)return!1;$h=!0;try{return await Jh(``,{method:`POST`,body:JSON.stringify({initials:Xh(e),score:Zh(t),world:Math.max(0,Math.min(3,n|0)),lap:Math.max(0,Math.min(999,r|0))})}),!0}catch{return!1}}var ng=b({ready:()=>rg}),rg=(async function(){let e=3.3,n=td,a=[`Marina`,`Ocean Drive`,`Palm Coast`,`Skyline`],d=-3.6,f=-8.35,_=[`·`,`🥉`,`🥈`,`🥇`,`💎`],y=[`◉`,`◈`,`≈`,`✦`],b=e=>Number.isFinite(e)&&e>=0?Math.floor(e):0,x=e=>Number.isInteger(e)&&e>=0&&e<=4?e:0;function C(){try{let e=JSON.parse(localStorage.getItem(`ts3d_medals`)||`[0,0,0,0]`);return{high:b(+localStorage.getItem(`ts3d_high`)),combo:b(+localStorage.getItem(`ts3d_combo`)),medals:Array.from({length:4},(t,n)=>x(Array.isArray(e)?e[n]:0)),mute:localStorage.getItem(`ts3d_mute`)===`1`,reduceFx:localStorage.getItem(`ts3d_reducefx`)===`1`,autoOpen:localStorage.getItem(`ts3d_autoopen`)!==`0`}}catch{return{high:0,combo:0,medals:[0,0,0,0],mute:!1,reduceFx:!1,autoOpen:!0}}}let w=C();function T(){try{localStorage.setItem(`ts3d_high`,String(w.high)),localStorage.setItem(`ts3d_combo`,String(w.combo)),localStorage.setItem(`ts3d_medals`,JSON.stringify(w.medals)),localStorage.setItem(`ts3d_mute`,w.mute?`1`:`0`),localStorage.setItem(`ts3d_reducefx`,w.reduceFx?`1`:`0`)}catch{}}c(w.mute);let E=()=>{let e=new Date;return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()},D=`ts3d_show_daily_v3`,O=(e=q.selectedShow,t=q.selectedVariant)=>e+`:`+t;function k(e=E(),t=q.selectedShow,n=q.selectedVariant){try{let r=JSON.parse(localStorage.getItem(D)||`null`),i=r?.scores?.[O(t,n)];return r&&r.d===e&&Number.isFinite(i)&&i>=0?{d:r.d,s:b(i)}:null}catch{return null}}function A(e,t=E(),n=q.selectedShow,r=q.selectedVariant){if(t===E())try{let i=k(t,n,r);if(!i||e>i.s){let i=null;try{i=JSON.parse(localStorage.getItem(D)||`null`)}catch{}let a=i?.d===t&&i.scores&&typeof i.scores==`object`?i.scores:{};a[O(n,r)]=b(e),localStorage.setItem(D,JSON.stringify({version:3,d:t,scores:a}))}}catch{}}let j=!1;try{let e=matchMedia(`(prefers-reduced-motion: reduce)`);j=e.matches;let t=e=>{j=e.matches};e.addEventListener?e.addEventListener(`change`,t):e.addListener&&e.addListener(t)}catch{}let M=()=>j||w.reduceFx,N=()=>w.reduceFx;function P(){try{let e=JSON.parse(localStorage.getItem(`ts3d_board`)||`[]`);return Array.isArray(e)?e.filter(e=>e&&typeof e.i==`string`&&Number.isFinite(e.s)&&e.s>=0).slice(0,10).map(e=>({i:e.i,s:b(e.s),m:x(e.m),l:b(e.l)})):[]}catch{return[]}}let F=P();function ee(){try{localStorage.setItem(`ts3d_board`,JSON.stringify(F))}catch{}}function te(e,t,n,r){let i={i:e,s:t,m:n,l:r};return F.push(i),F.sort((e,t)=>t.s-e.s),F=F.slice(0,10),ee(),F.indexOf(i)}let ne=-1;function I(e){return String(e||``).replace(/[^\p{L}\p{N} '\-]/gu,``).replace(/\s+/g,` `).trim().slice(0,20).trim()||`PLAYER`}let re=`local`,L=null,R=!1,z=null,ie=null,B=Of(),ae=B[95].x,oe=[];for(let e=0;e<4;e++){let t=e===0?-16:(B[e*24-1].x+B[e*24].x)/2,n=e===3?ae+14:(B[(e+1)*24-1].x+B[(e+1)*24].x)/2;oe.push({x0:t,x1:n})}let se=g(),ce=document.getElementById(`app`),le=performance.now(),ue=0,V=0,de=!1,fe=0,pe=0;function me(){V&&cancelAnimationFrame(V),V=0,ue=0}function he(){V||de||(le=performance.now(),ue=0,V=requestAnimationFrame(wi))}let H=$u(ce),{scene:_e,camera:ve}=H,ye={};performance.mark(`trapeze-world-controller-start`);let be=await zp(_e,oe,{environmentId:null,deferEnvironment:!0,budgetMs:8,stats:ye});performance.mark(`trapeze-world-controller-ready`);let xe=Yp(H),Se=fh(H),Ce=Ph(H);xe.setReducedMotion(M());let we=new zo;_e.add(we);let U=[],Te=[14736330,14079433,15788246,12766672].map(e=>new cl({color:e,roughness:.58,metalness:.22})),Ee=new cl({color:11894103,roughness:.29,metalness:.78}),De=new cl({color:14727313,emissive:9267269,emissiveIntensity:.16,roughness:.27,metalness:.76}),Oe=.62,ke=new cl({color:10596016,roughness:.28,metalness:.84}),Ae=new cl({color:6782594,roughness:.34,metalness:.78});for(let t=0;t<96;t++){let{x:n,py:r,w:i,mv:a,mvSpd:o,mvPh:s}=B[t],c=new zo,l=[-1,1].map(()=>new _r(new pc(.022,.022,e,7),Te[i])),u=new _r(new pc(.03,.03,1.5,12),Ee);u.rotation.x=Math.PI/2,u.castShadow=!0,l.forEach(e=>{e.userData.rest=e.geometry.attributes.position.array.slice(),c.add(e)}),c.add(u),we.add(c);let d=[-1,1].map(e=>{let t=new _r(new rl(.09,8,6),ke);return t.position.set(n,r,e*Oe),we.add(t),t}),f=new zo;f.position.x=n,we.add(f);let p=new _r(new pc(.065,.11,1,8),Ae);p.position.z=-3.2,f.add(p);let m=new _r(new pc(.055,.055,3.2,8),Ae);m.rotation.x=Math.PI/2,m.position.z=-1.6,f.add(m);let h=new _r(new br(.18,.1,2.6),ke);f.add(h);let g=new _r(new pc(.26,.32,.22,10),Ae);g.position.set(0,-8.7,-3.2),f.add(g),U.push({x:n,bx:n,py:r,w:i,mv:a,mvSpd:o,mvPh:s,support:f,mast:p,boom:m,rail:h,theta:B[t].theta,omega:0,g:c,ropes:l,bar:u,anchors:d})}let je=Qp(ve,U.flatMap((e,t)=>[...[`rail`,`boom`,`mast`].map(n=>({mesh:e[n],label:`${t}:${n}`})),...[e.bar,...e.ropes,...e.anchors].map((e,n)=>({mesh:e,label:`${t}:passed:${n}`,eligible:()=>[`fly`,`fumble`,`water`].includes(q.state)&&t<=q.active}))])),Me=t=>new K(t.x+e*Math.sin(t.theta),t.py-e*Math.cos(t.theta),0),Ne=new K(0,1,0),Pe=new K;function Fe(t,n=1/60){t.ropeImpulse=(t.ropeImpulse||0)*Math.exp(-3.4*n);let r=Me(t);t.bar.position.copy(r),t.mast.scale.y=t.py+8.7,t.mast.position.y=(t.py-8.7)/2;let i=t.x-t.bx;t.rail.position.set(i,t.py+.13,0),t.boom.position.set(i*.5,t.py+.13,-1.6),Pe.set(i,0,3.2),t.boom.scale.y=Pe.length()/3.2,t.boom.quaternion.setFromUnitVectors(Ne,Pe.normalize()),t.ropes.forEach((n,i)=>{let a=i===0?-1:1;n.position.set((t.x+r.x)/2,(t.py+r.y)/2,a*Oe),n.rotation.z=t.theta;let o=n.geometry.attributes.position,s=n.userData.rest,c=.012+.045*Math.max(0,1-Math.abs(t.omega)/2.2);for(let n=0;n<s.length;n+=3){let r=(s[n+1]+e/2)/e,i=Math.sin(r*Math.PI);o.array[n]=s[n]+i*(c*Math.sin(t.theta)+t.ropeImpulse*Math.sin(r*8+q.t*12))}o.needsUpdate=!0,t.anchors[i].position.set(t.x,t.py,a*Oe)})}let Ie=new zo;_e.add(Ie);let Le=[],Re=new cl({color:15056517,emissive:11700821,emissiveIntensity:.12,roughness:.25,metalness:.8}),ze=new gc;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.1:.19,r=Math.cos(t)*n,i=Math.sin(t)*n;e===0?ze.moveTo(r,i):ze.lineTo(r,i)}ze.closePath();let Be=new Qc(ze,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,steps:1});Be.translate(0,0,-.0175);for(let t=0;t<95;t++){let n=B[t],r=B[t+1];for(let i=0;i<2;i++){let a=kf(n,r,(i+1)/3,{ropeLength:e}),o=new _r(Be,Re);o.position.set(a.x,a.y,a.z),Ie.add(o),Le.push({m:o,got:!1,gi:t,id:`star:${t}:${i}`})}}let Ve=[];{let t=new cl({color:12048078,emissive:7906457,emissiveIntensity:.14,metalness:.72,roughness:.26}),n=[];for(let e=0;e<95;e++)n.push(e);for(let r of n){if(r+1>=96)continue;let n=B[r],i=B[r+1],a=n.encounter.ringCenter||{x:(n.x+i.x)/2,y:(n.py+i.py)/2-e-1.3402+4.55,radius:r<6?1.6:1.5},o=a.radius,s=new _r(new al(o,.035,8,48),t.clone());s.position.set(a.x,a.y,0),s.rotation.y=Math.PI/2,_e.add(s),Ve.push({m:s,enabled:!!n.encounter.ring,got:!1,attempted:!1,radius:o,geometryRadius:o,gi:r,baseX:s.position.x,baseY:s.position.y,mvY:!1})}}function He(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.strokeStyle=`#b8c9c4`,n.lineWidth=.7,n.beginPath();for(let e=0;e<=64;e+=16)n.moveTo(e,0),n.lineTo(e,64),n.moveTo(0,e),n.lineTo(64,e);n.stroke();let r=new Is(t);return r.wrapS=r.wrapT=S,r.repeat.set(e,5),r}let Ue=new zo;_e.add(Ue);let W=[];for(let e=0;e<4;e++){let t=oe[e],n=t.x1-t.x0-3,r=new _r(new Gr(n,7),new Fn({map:He(n/1.4),transparent:!0,opacity:.08,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set((t.x0+t.x1)/2,d,0),Ue.add(r),W.push({m:r,used:!1,flashT:0})}function Ge(t,n=E()){let r=jt.snapshot().route,i=Of(t?n:void 0,r);for(let e=0;e<96;e++){Object.assign(B[e],i[e]);let t=U[e];Object.assign(t,i[e]),t.ropeImpulse=0,t.anchors.forEach(e=>{e.position.y=t.py})}let a=0;for(let t=0;t<95;t++){let n=B[t],r=B[t+1];for(let t=0;t<2;t++){let i=kf(n,r,(t+1)/3,{ropeLength:e});Le[a].m.position.set(i.x,i.y,i.z),a++}}for(let t of Ve){let n=B[t.gi],r=B[t.gi+1],i=n.encounter.ringCenter||{x:(n.x+r.x)/2,y:(n.py+r.py)/2-e-1.3402+4.55,radius:t.gi<6?1.6:1.5};t.enabled=!!n.encounter.ring,t.radius=i.radius,t.baseY=i.y,t.m.position.set(i.x,t.baseY,0),t.m.scale.setScalar(t.radius/t.geometryRadius)}}let Ke=new Float32Array(108),qe=new Float32Array(36),Je=new $n;Je.setAttribute(`position`,new Un(Ke,3).setUsage(ge)),Je.setAttribute(`aFade`,new Un(qe,1).setUsage(ge));let Ye=new Or({transparent:!0,opacity:.14,blending:2,depthTest:!0,depthWrite:!1,toneMapped:!0,uniforms:{uColor:{value:new X(13034991)},uOpacity:{value:.14},uSize:{value:.04},uViewportHeight:{value:1}},vertexShader:`attribute float aFade; varying float vFade;
    uniform float uSize; uniform float uViewportHeight;
    void main(){ vFade=aFade; vec4 view=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(uSize*projectionMatrix[1][1]*uViewportHeight*.5/max(.1,-view.z),1.,6.);
    }`,fragmentShader:`uniform vec3 uColor; uniform float uOpacity; varying float vFade;
    void main(){ float radius=length(gl_PointCoord*2.-1.);
      float soft=1.-smoothstep(.16,1.,radius);
      gl_FragColor=vec4(uColor,uOpacity*vFade*soft*soft);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Xe=new Ps(Je,Ye);Xe.name=`flightTrail`,Xe.userData.effectId=`flight-trail`,Xe.userData.poolSize=36,Xe.frustumCulled=!1,Xe.visible=!1,Xe.onBeforeRender=e=>{Ye.uniforms.uViewportHeight.value=e.domElement.height},_e.add(Xe);let Ze=new X,Qe=new K,$e=0;function et(e,t){Qe.copy(e);let n=Math.hypot(t.x,t.y,t.z);return n>1e-5&&Qe.addScaledVector(t,-.45/n),Qe}function tt(e,t){let n=et(e,t);$e=0,qe.fill(0);for(let e=0;e<36;e++)Ke[e*3]=n.x,Ke[e*3+1]=n.y,Ke[e*3+2]=n.z;Je.attributes.position.needsUpdate=!0,Je.attributes.aFade.needsUpdate=!0}function nt(e,t){let n=et(e,t);for(let e=0;e<35;e++)Ke[e*3]=Ke[(e+1)*3],Ke[e*3+1]=Ke[(e+1)*3+1],Ke[e*3+2]=Ke[(e+1)*3+2];Ke[105]=n.x,Ke[106]=n.y,Ke[107]=n.z,$e=Math.min(36,$e+1);let r=36-$e;for(let e=0;e<36;e++){let t=e<r?0:(e-r+1)/$e;qe[e]=t*t}Ye.uniforms.uOpacity.value=M()?0:.14,Je.attributes.position.needsUpdate=!0,Je.attributes.aFade.needsUpdate=!0}let rt=new Float32Array(108).fill(-999),it=new Float32Array(108),at=new $n;at.setAttribute(`position`,new Un(rt,3)),at.setAttribute(`color`,new Un(it,3));let ot=new Ps(at,new ks({size:.055,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1}));_e.add(ot);let st=[];for(let e=0;e<36;e++)st.push({life:0,x:0,y:-999,z:0,vx:0,vy:0,vz:0});let ct=[15778716,12902100,16769727];function lt(e,t,n,r=5){t=Math.min(t,5),r=Math.min(r,.8);let i=0;for(let a=0;a<36&&i<t;a++){let t=st[a];if(t.life>0)continue;t.life=.25+Math.random()*.25,t.x=e.x,t.y=e.y,t.z=e.z;let o=Math.random()*Math.PI*2,s=Math.random()*Math.PI-Math.PI/2,c=r*(.4+Math.random()*.8);t.vx=Math.cos(o)*Math.cos(s)*c,t.vy=Math.sin(s)*c+.4,t.vz=Math.sin(o)*Math.cos(s)*c*.5,Ze.setHex(n?15778716:ct[Math.random()*ct.length|0]),it[a*3]=Ze.r,it[a*3+1]=Ze.g,it[a*3+2]=Ze.b,i++}}function ut(e){let t=!1;for(let n=0;n<36;n++){let r=st[n];if(r.life<=0){rt[n*3+1]=-999;continue}t=!0,r.life-=e,r.vy-=9*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,rt[n*3]=r.x,rt[n*3+1]=r.y,rt[n*3+2]=r.z}t&&(at.attributes.position.needsUpdate=!0,at.attributes.color.needsUpdate=!0)}let dt=new Float32Array(420),ft=new $n;ft.setAttribute(`position`,new Un(dt,3));let pt=new Os(ft,new ys({color:13626111,transparent:!0,opacity:0,blending:2,depthWrite:!1}));pt.frustumCulled=!1,_e.add(pt);let mt=[];for(let e=0;e<70;e++)mt.push({ox:Math.random()*28-14,y:Math.random()*14-6,z:Math.random()*12-6});function ht(e){if(!G){pt.visible=!1;return}let t=q.mode===`playing`&&Math.abs(q.wind)>.8,n=pt.material;if(n.opacity+=((t?.14:0)-n.opacity)*Math.min(1,e*5),pt.visible=n.opacity>.02,pt.visible){for(let t=0;t<70;t++){let n=mt[t];n.ox+=q.wind*9*e,n.ox>14?n.ox-=28:n.ox<-14&&(n.ox+=28);let r=t*6,i=G.position.x+n.ox,a=n.y+Math.sin(q.t*2+t)*.4;dt[r]=i,dt[r+1]=a,dt[r+2]=n.z,dt[r+3]=i-Math.sign(q.wind)*(.28+Math.abs(q.wind)*.16),dt[r+4]=a+.015,dt[r+5]=n.z}ft.attributes.position.needsUpdate=!0}}Promise.resolve(!1),document.documentElement.dataset.gameAssets=`idle`,document.documentElement.dataset.characterTextures=`idle`,document.documentElement.dataset.characterTextureCount=`0`;async function gt(e,{isCurrent:t,report:n}){let r=jt.definitions().find(t=>t.id===e.show)||jt.definitions()[0],i=r.environment===`boardwalk`?`airshow`:r.environment,a={...r,variant:e.variant,status:`preparing`,progress:{current:0,total:r.transfers}},o=document.documentElement.dataset;performance.mark(`trapeze-environment-prepare-start`),o.gameAssets=`loading`,o.environment=i,n({environmentState:`loading`,environmentId:i});let s=(async()=>{if((await Promise.all([H.prepareEnvironment(i),be.prepareEnvironment(i,{programme:a})])).some(e=>e===!1))throw Error(`Selected environment unavailable`);if(!t())return null;if((await Promise.all([H.ready,be.ready])).some(e=>e===!1||Array.isArray(e)&&e.some(e=>e===!1)))throw Error(`Selected environment textures unavailable`);return!t()||(H.setEnvironment(i,{progress:0,wind:0}),be.applyMood(H,B[r.startIndex].x),await H.renderer.compileAsync(_e,ve),!t())?null:(performance.mark(`trapeze-environment-ready`),o.gameAssets=`ready`,n({environmentState:`ready`,environmentId:i}),{cacheKey:i,environmentId:i})})();try{return await s}catch(e){throw t()&&(o.gameAssets=`fallback`,n({environmentState:`error`})),e}}let G=null,_t,vt,bt,xt,St,Ct;H.setBeforeRender(({forceHighOptics:e=!1,opticalReason:t=`gameplay`}={})=>{G&&xt&&xt(G,ve,H.renderer.domElement.height,{forceHigh:e,reason:t})});let wt=new Map,Tt=Bd({scene:_e,baseURI:document.baseURI,invalidateGPUWarmth:e=>Ot.invalidateGPUWarmth(e)}),Et=Kd({scene:_e,invalidateGPUWarmth:e=>Ot.invalidateGPUWarmth(e)}),Dt=Vd({scene:_e,renderer:H.renderer,camera:ve,residency:Tt,secondaryResidency:Et}),Ot=jd({loadModule:()=>m(()=>import(`./player-C5_fZBtg.js`),__vite__mapDeps([0,1]),import.meta.url),prepareScene:gt,cancelScene:()=>{be.cancelPreparation?.(),H.cancelPreparation?.()},compileActor:kt,onState:e=>{let t=document.documentElement.dataset;t.actorState=e.phase,t.actorCharacter=e.selectedCharacter||``,t.characterTextures=e.phase===`ready`?`ready`:e.phase===`error`?`fallback`:e.pendingPlay?`loading`:`idle`,t.characterTextureCount=String(e.characterAssets?.loaded||0);for(let t of[`playBtn`,`dailyBtn`]){let n=document.getElementById(t);n?.setAttribute(`aria-busy`,String(e.pendingPlay)),n?.classList.toggle(`preparing`,e.pendingPlay),n?.style.setProperty(`--prepare-progress`,String(e.progress))}},activate:(e,n)=>{G&&(G.visible=!1,St?.(G)),{poseHero:_t,getCOM:vt,getInertia:bt,updateOpticalLOD:xt,suspendOpticalLOD:St,inspectOpticalLOD:Ct}=e.module,G=e.actor,wt.set(n.character,G),G.userData.identityHash=t(n.character),G.parent||_e.add(G),G.rotation.y=Math.PI/2,G.visible=!1,zn(n.daily)}});async function kt(e,t,n,r){return Dt(e,t,n,r)}let At=bm(),jt=r(),q={mode:`menu`,char:`marc`,runToken:0,selectedShow:`marina`,selectedVariant:0,runStartedAt:0,primaryCharging:!1,holdAt:0,lastHoldDuration:0,launchEffort:0,queuedFigure:null,launchQueuedFigure:null,twistAngle:0,figurePose:null,openingPose:null,lastJumpTiming:null,lastJumpTimingAt:-1e6,fallCount:0,flightItems:[],pendingCollectible:0,lastBank:null,stylesBanked:[],lastLandedStyles:[],styleChain:0,rescueAvailable:!0,retryT:0,runFinished:!1,com:new K,comVelocity:new K,body:{length:nd*.92,restLength:nd*.92,lengthV:0,angle:-.8,omega:0},charge:0,attitude:-.8,angularMomentum:0,tuckFraction:0,tuckWanted:!1,figureArmed:!1,figureCharge:0,preparedRelease:!1,trickStartedAt:0,grabCueFlightId:-1,jumpQueued:!1,jumpQueuedAtSim:0,releaseCount:0,lastJumpWait:0,attachAtSim:0,flipRequested:!1,flipCompleted:!1,flipPlan:null,flipStartedAt:0,flipReserve:1,monkeyContactTime:0,monkeyContactActive:-1,launchPower:0,launchEncounter:null,launchApex:-1/0,ringPasses:0,ringAttempts:0,lastRing:null,diveQueued:!1,fallAt:0,fallPose:null,waterAt:0,waterPose:null,waterEntry:null,waterImpactSpeed:0,waterStage:``,lastWaterFall:null,releasePose:null,incomingPose:null,releaseTheta:0,releaseOmega:0,releaseAttitude:0,catchDisplacement:0,catchEnergyBefore:0,catchEnergyAfter:0,active:0,state:`swing`,score:0,combo:0,comboT:0,lives:3,t:0,spin:0,pumpAmp:1,holding:!1,armed:!1,grade:``,lastFlips:0,lastFlipBonus:0,trick:!1,flipRot:0,salute:0,world:0,wind:0,windOff:0,netBounce:!1,netSaves:0,lap:0,diffN:0,wScore:[0,0,0,0],runMedals:[0,0,0,0],starsGot:0,flipsTot:0,maxCombo:0,flyFrom:new K,flyTo:new K,flyT:0,flyDur:.72,arcH:2.4,flyNext:-1,flyMode:`catch`,vel:new K,flightVelocity:new K,flightGravity:n,simT:0,lastCatchGap:0,lastCatchAngleDelta:0,releaseAt:-1e6,catchAt:-1e6,releaseAnticipation:0,releaseImpulse:0,launchImpulse:{x:0,y:0},incomingVelocity:{x:0,y:0},incomingPitch:0,catchOffset:{x:0,y:0},catchTrickAngle:0,impact:0,trickAngle:0,trickVelocity:0,trickBrakeAt:0,lateTuck:!1,timeScale:1,slowmo:0,fovKick:0,shake:0,attract:!1,daily:!1,dailyRunSeed:null},Mt=new Set,Nt=null;function Pt(){Mt.clear(),Nt=null,q.holding=!1,q.armed=!1,q.figureArmed=!1,q.figureCharge=0,q.jumpQueued=!1,q.diveQueued=!1,q.primaryCharging=!1,hn.classList.remove(`queued`);for(let[e]of Sn)e?.classList.remove(`on`)}let Ft=-3.5,It=new K(-7,Ft,0),Lt=new zo;_e.add(Lt);let Rt={};Lt.visible=!1;let zt={active:!1,done:!0,t:0};function Bt(){zt.active=!1,zt.done=!0}function Vt(){zt.active=!1,zt.done=!0,Y.introLogo.classList.remove(`show`)}function Ht(){document.querySelectorAll(`.pick[data-char]`).forEach(e=>{let t=e.dataset.char===q.char;e.classList.toggle(`sel`,t),e.setAttribute(`aria-pressed`,String(t))})}function Ut(){if(w.high<=0){Y.best.classList.add(`hidden`);return}let e=w.medals.map((e,t)=>y[t]+_[e]).join(`  `);Y.best.innerHTML=`BEST `+w.high.toLocaleString(`en`)+` ⭐ · COMBO x`+w.combo+`<span class="medals">`+e+`</span>`,Y.best.classList.remove(`hidden`)}function Wt(){Y.muteBtn.textContent=`Sound`,Y.muteBtn.setAttribute(`aria-pressed`,String(!w.mute)),Y.muteBtn.setAttribute(`aria-label`,w.mute?`Sound off`:`Sound on`)}function Gt(){Y.fxBtn.textContent=`Motion`,Y.fxBtn.classList.toggle(`on`,w.reduceFx),Y.fxBtn.setAttribute(`aria-pressed`,String(w.reduceFx)),Y.fxBtn.setAttribute(`aria-label`,w.reduceFx?`Flashes reduced — tap to restore`:`Reduce flashes`)}function Kt(e,t){let n=Kh(),r=n?re:`local`,i=`<div class="bTitle">🏆 HIGH SCORES</div>`;if(n&&(i+=`<div class="bTabs"><span class="bTab`+(r===`local`?` sel`:``)+`" data-tab="local">LOCAL</span><span class="bTab`+(r===`world`?` sel`:``)+`" data-tab="world">WORLD</span></div>`),r===`world`){if(R&&!L)i+=`<div class="bEmpty">…</div>`;else if(!L||!L.length)i+=`<div class="bEmpty">No world scores yet —<br>be the first to fly!</div>`;else for(let e=0;e<L.length;e++){let t=L[e],n=ie&&t.i===ie.i&&t.s===ie.s;i+=`<div class="bRow`+(n?` hl`:``)+`"><span class="bRk">`+(e+1)+`</span><span class="bIn">`+I(t.i)+`</span><span class="bMe">`+(t.l>0?`🔁`:y[t.w])+`</span><span class="bSc">`+t.s.toLocaleString(`en`)+`</span></div>`}}else if(!F.length)i+=`<div class="bEmpty">No scores yet —<br>be the first to fly!</div>`;else for(let e=0;e<F.length;e++){let n=F[e],r=n.m>0?_[n.m]:``;i+=`<div class="bRow`+(e===t?` hl`:``)+`"><span class="bRk">`+(e+1)+`</span><span class="bIn">`+I(n.i)+`</span><span class="bMe">`+r+`</span><span class="bSc">`+n.s.toLocaleString(`en`)+`</span></div>`}e.innerHTML=i,e.querySelectorAll(`.bTab`).forEach(e=>e.addEventListener(`click`,t=>{t.stopPropagation(),re!==e.dataset.tab&&(re=e.dataset.tab,re===`world`&&Jt(),qt(),h.click())}))}function qt(){Kt(Y.menuBoard,ne),!Y.over.classList.contains(`hidden`)&&!Y.overBoard.classList.contains(`hidden`)&&Kt(Y.overBoard,ne)}function Jt(e){if(!Kh()||z&&!e)return;R=!0,qt();let t=Qh(10).then(e=>{z===t&&(R=!1,z=null,e?L=e:L||(re=`local`),qt())});z=t}function Yt(){if(Y.entry.classList.contains(`hidden`))return;let e=I(Y.entryInput.value);ne=te(e,q.score,Math.max(...q.runMedals),q.lap),Kh()&&!q.daily&&(ie={i:e,s:Math.max(0,Math.min(Uh,Math.round(q.score)))},tg({name:e,score:q.score,world:q.world,lap:q.lap}).then(e=>{e&&Jt(!0)})),Y.entry.classList.add(`hidden`),h.click(),Vn()}function Xt(){let e=k(),t=q.selectedShow.toUpperCase(),n=J(`dailyBtn`);Y.dailyBest.textContent=e?t+` · Today's best: `+e.s.toLocaleString(`en`):t+` · New rail every day`,n.firstChild?.nodeType===Node.TEXT_NODE&&(n.firstChild.textContent=`Daily `+t),n.setAttribute(`aria-label`,`Daily `+t+(e?` — best `+e.s.toLocaleString(`en`):``))}function Zt(){q.mode=`menu`,me(),document.body.classList.remove(`in-game`),document.getElementById(`receiverCue`)?.classList.remove(`on`),v(`menu`),gi=!1,fi.cancel(),Cn.update({visible:!1}),Ot.cancel(),Pt(),Object.assign(At,bm({autoOpen:w.autoOpen})),Se.reset(),Ce.reset(),G&&(G.visible=!1,St?.(G)),Lt.visible=!1,document.getElementById(`settingsDialog`)?.close(),Y.attractBar.classList.remove(`show`),Y.hud.style.display=`none`,hn.classList.remove(`on`),Xe.visible=!1,Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.add(`hidden`),Y.introBtn.classList.add(`hidden`),Y.timingCue.style.display=`none`,zt.active=!1,zt.done=!0,Y.over.classList.add(`hidden`),Y.entry.classList.add(`hidden`),zt.active||Y.menu.classList.remove(`hidden`),dr=q.t,Ht(),Ut(),qt(),Kh()&&Jt(),Xt(),Nn.menu({definitions:jt.definitions(),selected:{id:q.selectedShow,variant:q.selectedVariant},progress:jt.progress(),autoOpen:w.autoOpen}),se.returnToMenu()}function Qt(){if(G&&(G.visible=!1),!wt.has(q.char))throw Error(`Player is not prepared`);G=wt.get(q.char),G.rotation.y=Math.PI/2,G.visible=q.mode!==`menu`}function $t(){return Vh(q.char)}function en(){G.position.set(q.com.x,q.com.y-Ih,0)}function tn(t){let n=ud(t,q.body,q.simT,e);q.com.set(n.x,n.y,0),q.comVelocity.set(n.vx,n.vy,0),en()}function nn(e,t=e.theta){let n=$t();q.body={length:nd*n,restLength:nd*n,lengthV:0,angle:t,omega:e.omega},q.twistAngle=0,q.attitude=t,q.angularMomentum=xd(0,n)*q.body.omega,q.tuckFraction=0,q.tuckWanted=!1,q.figureArmed=!1,q.figureCharge=0,q.preparedRelease=!1,q.trick=!1,q.flyT=0,q.releaseAttitude=t,q.catchSimAt=-1e6,q.attachAtSim=q.simT,q.flipRequested=q.flipCompleted=!1,q.flipPlan=null,q.flipReserve=1,q.releasePose=q.incomingPose=null,tn(e)}function rn(e){return e?JSON.parse(JSON.stringify(e)):null}function an(e){if(!e)return null;let t=Me(e),n=G.userData.gripSpan||.34*$t();return[{x:t.x,y:t.y,z:n},{x:t.x,y:t.y,z:-n}]}function on(e){let t=Me(e);return G.updateMatrixWorld(!0),Math.max(...G.userData.hands.map(e=>{let n=e.getWorldPosition(new K);return Math.hypot(n.x-t.x,n.y-t.y,Math.max(0,Math.abs(n.z-t.z)-.73))}))}function sn(e){if(navigator.vibrate)try{navigator.vibrate(e)}catch{}}let J=e=>document.getElementById(e),Y={menu:J(`menu`),pause:J(`pause`),pauseTitle:J(`pauseTitle`),pauseBtn:J(`pauseBtn`),introBtn:J(`introBtn`),timingCue:J(`timingCue`),over:J(`over`),hud:J(`hud`),score:J(`score`),lives:J(`lives`),combo:J(`combo`),grade:J(`grade`),comboHold:J(`comboHold`),comboFill:J(`comboFill`),big:J(`bigmsg`),bigsub:J(`bigsub`),flash:J(`flash`),banner:J(`banner`),bannerTxt:J(`bannerTxt`),worldTag:J(`worldTag`),wind:J(`windTag`),best:J(`best`),newBest:J(`newBest`),overStats:J(`overStats`),overMedals:J(`overMedals`),muteBtn:J(`muteBtn`),fxBtn:J(`fxBtn`),gpBadge:J(`gpBadge`),menuBoard:J(`menuBoard`),overBoard:J(`overBoard`),entry:J(`entry`),entryRank:J(`entryRank`),entryScore:J(`entryScore`),entryInput:J(`entryInput`),photoWrap:J(`photoWrap`),photoImg:J(`photoImg`),shareBtn:J(`shareBtn`),introLogo:J(`introLogo`),attractBar:J(`attractBar`),dailyBest:J(`dailyBest`)},cn=-1;function ln(){let e=document.getElementById(`collectibleCount`),t=`★ ${q.starsGot} · ◎ ${q.ringPasses}`;e&&e.textContent!==t&&(e.textContent=t,e.setAttribute(`aria-label`,`${q.starsGot} banked stars, ${q.ringPasses} banked rings`));let n=document.getElementById(`journeyFill`),r=document.getElementById(`journeyLabel`);n&&(n.style.width=q.active%24/23*100+`%`),r&&(r.textContent=[`ACT I · THE GRAND CIRCUS`,`ACT II · THE ENCHANTED GARDEN`,`ACT III · THE SUNLIT COAST`,`ACT IV · THE STARS`][q.world]),q.score!==cn&&(Y.score.firstChild.textContent=String(q.score),Y.score.setAttribute(`aria-label`,`Score `+q.score),Y.score.classList.remove(`pop`),Y.score.offsetWidth,Y.score.classList.add(`pop`),cn=q.score),Y.lives.textContent=`●`.repeat(Math.max(0,q.lives))||`—`,Y.lives.setAttribute(`aria-label`,q.lives+` lives`)}let un=0,dn=0;function fn(e){let t=String(e).match(/\+\d+/);Y.combo.textContent=t?t[0]:``,Y.combo.style.opacity=t?`1`:`0`,un=.6}let pn=0;function mn(e){pn=Math.max(pn,Math.min(.035,N()?e*.04:e*.08))}let hn=J(`tapBtn`),gn=J(`flipBtn`),_n=J(`layoutBtn`),vn=J(`twistBtn`),yn=J(`pikeBtn`),bn=J(`starBtn`),xn=J(`corkscrewBtn`),Sn=[[gn,`tuck`,`Flip`],[_n,`layout`,`Layout`],[vn,`twist`,`Twist`],[yn,`pike`,`Pike`],[bn,`star`,`Star`],[xn,`corkscrew`,`Cork`]],Cn=gf({container:J(`jumpTiming`)});J(`diveBtn`)?.addEventListener(`click`,Dr),J(`introBtn`).addEventListener(`click`,()=>{l(),h.click(),Bt()}),J(`againBtn`).addEventListener(`click`,()=>{h.click(),Zt()}),J(`replayBtn`).addEventListener(`click`,()=>{l(),h.click(),Ln(q.daily)});function wn(e=`manual`){q.mode!==`playing`||q.attract||(q.mode=`paused`,Pt(),Zn=!1,o({mode:`paused`}),Y.pauseTitle.textContent=`PAUSED`,Y.pause.classList.remove(`hidden`),Y.pauseBtn.classList.add(`hidden`),Y.pauseBtn.setAttribute(`aria-label`,`Pause game`),hn.classList.remove(`on`),Y.timingCue.style.display=`none`,Cn.update({visible:!1}),e!==`hidden`&&J(`resumeBtn`).focus({preventScroll:!0}))}function Tn(){q.mode===`paused`&&(q.mode=`playing`,Pt(),o({mode:`playing`}),Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.remove(`hidden`),hn.classList.toggle(`on`,[`swing`,`fly`].includes(q.state)),dr=q.t,ce.focus({preventScroll:!0}),he())}Y.pauseBtn.addEventListener(`click`,()=>wn()),J(`resumeBtn`).addEventListener(`click`,()=>{h.click(),Tn()}),J(`pauseMenuBtn`).addEventListener(`click`,()=>{h.click(),Zt()}),addEventListener(`keydown`,e=>{e.code!==`Escape`||e.repeat||q.mode!==`playing`&&q.mode!==`paused`||(e.preventDefault(),q.mode===`playing`?wn():Tn())}),addEventListener(`blur`,()=>wn(`hidden`)),document.addEventListener(`visibilitychange`,()=>{document.hidden&&wn(`hidden`)}),Wt(),Gt();function En(){let e=J(`autoOpenBtn`);e?.setAttribute(`aria-pressed`,String(w.autoOpen)),e?.setAttribute(`aria-label`,`Auto-open`)}function Dn(e){w.autoOpen=!!e;try{localStorage.setItem(`ts3d_autoopen`,w.autoOpen?`1`:`0`)}catch{}En(),Pn(),q.mode===`menu`&&Nn.menu({definitions:jt.definitions(),selected:{id:q.selectedShow,variant:q.selectedVariant},progress:jt.progress(),autoOpen:w.autoOpen})}En();function On(e){(e===`marc`||e===`claire`)&&q.mode!==`playing`&&q.mode!==`paused`&&(q.char!==e&&Ot.cancel(),document.querySelectorAll(`.pick`).forEach(t=>{t.classList.toggle(`sel`,t.dataset.char===e),t.setAttribute(`aria-pressed`,String(t.dataset.char===e))}),q.char=e,se.syncSelection({character:e}),Ht())}J(`entryOk`).addEventListener(`click`,()=>Yt()),addEventListener(`keydown`,e=>{Y.entry.classList.contains(`hidden`)||e.code===`Enter`&&(Yt(),e.preventDefault())});function kn(e,t=0){return jt.definitions().some(t=>t.id===e)?((q.selectedShow!==e||q.selectedVariant!==t)&&Ot.cancel(),q.selectedShow=e,q.selectedVariant=Math.max(0,Math.floor(Number(t)||0))%3,se.syncSelection({showId:q.selectedShow,variant:q.selectedVariant}),En(),Nn.menu({definitions:jt.definitions(),selected:{id:q.selectedShow,variant:q.selectedVariant},progress:jt.progress(),autoOpen:w.autoOpen}),Xt(),!0):!1}function An(){let e=jt.result()?.next;e&&(kn(e.id,e.variant),Ln(!1))}function jn(){let e=Pm(At),t=e.styles,n=t.some(e=>!q.lastLandedStyles.includes(e)),r=t.length?n?Math.min(5,q.styleChain+1):0:q.styleChain,i=t.length?n?1+.2*r:.6:1,a=Math.round(e.pendingPoints*i);return{score:a+q.pendingCollectible,trickScore:a,collectibleScore:q.pendingCollectible,landingBonus:100,figures:e.completed,styles:t,items:q.flightItems.map(e=>({id:e.id,kind:e.kind,points:e.points})),chain:r,multiplier:i}}function Mn(){let e=(q.mode===`playing`||q.mode===`paused`)&&q.state===`fly`,t=jn(),n=Pm(At);return e||(n.type=null,n.phase=`open`,n.opening=1,n.fold=0,n.pitch=q.attitude,n.twist=q.twistAngle),{pendingScore:t.score,pendingPoints:t.score,charge:q.primaryCharging?_m(q.simT-q.holdAt):q.launchEffort,holdAge:q.primaryCharging?q.simT-q.holdAt:0,charging:q.primaryCharging,launchEffort:q.launchEffort,lastHoldDuration:q.lastHoldDuration,lastLaunchWait:q.lastJumpWait,durationFallback:!!q.launchDurationFallback,requestedAir:q.launchRequestedAir,flightId:q.releaseCount,lastReleaseTiming:q.lastJumpTiming,figure:n,pending:t,banked:q.score,styles:[...q.stylesBanked],chain:q.styleChain,queuedFigure:q.queuedFigure,canOpenSafely:n.canOpenSafely,remaining:Math.max(0,q.flyDur-q.flyT),lastBank:q.lastBank,autoOpen:e?At.autoOpen:w.autoOpen,autoOpenPreference:w.autoOpen,autoOpenAt:Math.max(0,q.flyDur-um),autoOpenTriggered:n.autoOpenTriggered,figureAvailable:q.mode===`playing`&&(q.state===`swing`||e&&n.figureAvailable),braking:e&&n.braking,autoBrakeAt:n.flowBrakingAt}}let Nn=se.view;function Pn(){Nn.hud({show:jt.snapshot(),routine:Mn()})}function In(e=!1){if(q.mode!==`over`){if(Cn.update({visible:!1}),e||jt.event({type:`end`,score:q.score,elapsed:q.t-q.runStartedAt}),q.daily){let e=jt.snapshot();A(q.score,q.dailyRunSeed,e.id,e.variant),Xt()}q.mode=`over`,q.runFinished=e,Pt(),Y.hud.style.display=`none`,Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.add(`hidden`),Y.entry.classList.add(`hidden`),hn.classList.remove(`on`),o({mode:`over`});for(let[e]of Sn)e?.classList.remove(`on`);Xe.visible=!1,zr.visible=!1,Br.visible=!1,document.getElementById(`receiverCue`)?.classList.remove(`on`),Y.over.classList.remove(`hidden`),Y.big.textContent=e?`SHOW COMPLETE`:`ONE MORE TRY`,Y.bigsub.textContent=q.score.toLocaleString(`en`),Y.newBest.classList.add(`hidden`),Y.overBoard.classList.add(`hidden`),Y.overStats.innerHTML=``,Y.overMedals.textContent=``,vi(),Nn.result(jt.result(),jt.progress()),be.setProgramme?.(jt.snapshot()),e?(p(`show`,1,`show:${q.runToken}`),h.applause(),h.fanfare()):h.fumble()}}function Ln(e){return l(),(q.mode===`menu`||q.mode===`over`)&&me(),Ot.request({character:q.char,show:q.selectedShow,variant:q.selectedVariant,daily:!!e})}function Rn(){i({marina:0,airshow:1,regatta:2}[q.selectedShow]??0)}function zn(e){l(),q.daily=!!e,q.dailyRunSeed=q.daily?E():null;let t=jt.start({id:q.selectedShow,variant:q.selectedVariant});be.setProgramme?.(t),Ge(q.daily,q.dailyRunSeed),q.mode=`playing`,q.state=`swing`,q.active=t.startIndex,q.simT=0,ue=0,o({mode:`playing`}),q.runToken++,q.runStartedAt=q.t,q.runFinished=!1,q.primaryCharging=!1,q.lastHoldDuration=q.launchEffort=0,q.queuedFigure=q.launchQueuedFigure=null,q.twistAngle=0,q.figurePose=q.openingPose=null,q.flightItems=[],q.pendingCollectible=0,q.stylesBanked=[],q.lastLandedStyles=[],q.styleChain=0,q.lastBank=null,q.rescueAvailable=!0,q.retryT=0,q.lastJumpTiming=null,q.lastJumpTimingAt=-1e6,q.fallCount=0,q.score=0,cn=-1,q.combo=0,q.comboT=0,q.lives=3,q.spin=0,q.pumpAmp=1,Pt(),lr(),q.releaseAt=q.catchAt=q.catchSimAt=-1e6,q.trickAngle=q.trickVelocity=0,q.charge=.85,Object.assign(At,bm({autoOpen:w.autoOpen})),q.grabCueFlightId=-1,q.jumpQueued=!1,q.releaseCount=0,q.lastJumpWait=0,q.launchDurationFallback=!1,q.launchRequestedAir=0,q.attachAtSim=0,q.monkeyContactTime=0,q.monkeyContactActive=-1,q.flipRequested=q.flipCompleted=!1,q.flipPlan=null,q.flipReserve=1,Se.reset(),Ce.reset(),q.waterEntry=null,q.launchPower=0,q.launchEncounter=null,q.lastWaterFall=null,q.ringPasses=q.ringAttempts=0,q.lastRing=null,q.releasePose=q.incomingPose=null,q.preparedRelease=!1,q.flyT=0,q.flyDur=1,q.launchSpinImpulse=0,q.releaseReaction=0,q.catchDisplacement=q.visualCatchCOMJump=q.catchHandGapAfter=0,q.catchEnergyBefore=q.catchEnergyAfter=0,q.lastCatchGap=1/0,q.catchCOMBefore=q.catchCOMAfter=q.catchVisualCOMBefore=q.catchVisualCOMAfter=null,q.catchOffset={x:0,y:0},q.incomingPitch=0,q.lateTuck=!1,Vr=0,Hr=null,q.grade=``,q.lastFlips=0,q.lastFlipBonus=0,q.trick=!1,q.flipRot=0,q.salute=0,q.timeScale=1,q.slowmo=0,q.fovKick=0,q.shake=0,q.world=U[q.active].w,q.wind=0,q.windOff=0,q.netBounce=!1,q.netSaves=0,q.lap=0,q.diffN=0,q.wScore=[0,0,0,0],q.runMedals=[0,0,0,0],q.starsGot=0,q.flipsTot=0,q.maxCombo=0,ne=-1,eg(),gi=!1,fi.cancel(),pi.reset(),hi&&(URL.revokeObjectURL(hi),hi=null,mi=null),Y.entry.classList.add(`hidden`),Y.photoWrap.classList.remove(`show`),Y.shareBtn.classList.add(`hidden`),Y.photoImg.removeAttribute(`src`),Y.worldTag.textContent=t.name,Rn(),Y.wind.style.opacity=`0`;for(let e of W)e.used=!1,e.flashT=0;U[q.active].theta=-.65,U[q.active].omega=1;for(let e of Le)e.got=!1,e.m.visible=!0;for(let e of Ve)e.got=!1,e.attempted=!1,e.m.visible=!0;Qt(),Fe(U[q.active]),nn(U[q.active],-.6),si(),G.visible=!0,Lt.visible=!1,document.getElementById(`settingsDialog`)?.close(),Y.menu.classList.add(`hidden`),Y.over.classList.add(`hidden`),Y.pause.classList.add(`hidden`),Y.pauseBtn.classList.remove(`hidden`),Y.introBtn.classList.add(`hidden`),Y.hud.style.display=`flex`,hn.classList.add(`on`),document.body.classList.add(`in-game`),dr=q.t,ce.focus({preventScroll:!0}),ln(),Ur(),Pn(),he()}function Bn(){return In(!1)}function Vn(){Y.big.textContent=q.lap>0?`🎉 What a run!`:`Nice flying!`,Y.bigsub.textContent=(q.daily?`📅 DAILY · `:``)+`Score `+q.score.toLocaleString(`en`)+` · Best `+(q.daily?(k(q.dailyRunSeed)||{s:q.score}).s:w.high).toLocaleString(`en`),Y.newBest.classList.toggle(`hidden`,!0),Y.overStats.innerHTML=`<div><b>`+q.starsGot+`</b>⭐ stars</div><div><b>`+q.flipsTot+`</b>🌀 flips</div><div><b>x`+q.maxCombo+`</b>🔥 best combo</div><div><b>`+(q.lap>0?q.lap+(q.lap>1?` laps`:` lap`):a[q.world])+`</b>🌍 `+(q.lap>0?`endless!`:`reached`)+`</div>`,Y.overMedals.textContent=q.runMedals.map((e,t)=>y[t]+_[e]).join(`  `),ne>=0?(Kt(Y.overBoard,ne),Y.overBoard.classList.remove(`hidden`)):Y.overBoard.classList.add(`hidden`),hi?(Y.photoImg.src=hi,Y.photoWrap.classList.add(`show`),Y.shareBtn.classList.remove(`hidden`)):(Y.photoWrap.classList.remove(`show`),Y.shareBtn.classList.add(`hidden`)),Y.over.classList.remove(`hidden`),h.fanfare()}function Hn(){if(q.mode!==`playing`||q.state!==`swing`)return!1;l(),dr=q.t,q.diveQueued=!1,q.jumpQueued=!0,q.jumpQueuedAtSim=q.simT;let e=wr(Cr());return e||(q.jumpQueued=!1),e}function Wn(){if(q.mode!==`playing`||q.state!==`fly`)return!1;dr=q.t,q.launchQueuedFigure=null,_t(G,q.t,`fly`,0,vr()),q.openingPose=rn(G.userData.motionState),q.openingPose&&(q.openingPose.figureType=At.type);let e=Om(At,q.openingPose);return e&&(h.grabArm(),sn(8)),e}function Gn(e){if(!lm[e]||q.mode!==`playing`||![`swing`,`fly`].includes(q.state)||q.state===`fly`&&!Tm(At,e))return!1;if(l(),dr=q.t,q.state===`swing`)return q.queuedFigure=q.queuedFigure===e?null:e,Ur(),!0;_t(G,q.t,`fly`,0,vr()),q.figurePose=rn(G.userData.motionState);let t=Em(At,e,q.figurePose);return t&&(q.flipRequested=!0,q.trick=!0,h.flip({figureType:e}),sn(8)),t}function Z(){return q.mode===`playing`&&(q.state===`swing`||q.state===`fly`&&Tm(At,`tuck`))}function Kn(){return Gn(`tuck`)}function qn(e=`script`){q.mode!==`playing`||Mt.has(e)||(Mt.add(e),q.holding=!0,dr=q.t,q.state===`swing`?!q.primaryCharging&&!q.jumpQueued&&(q.primaryCharging=!0,q.holdAt=q.simT,q.diveQueued=!1):q.state===`fly`?Wn():(q.state===`fumble`||q.state===`water`)&&Mr())}function Jn(e=`script`){let t=Mt.delete(e);q.holding=Mt.size>0,t&&!q.holding&&q.primaryCharging&&q.state===`swing`&&(q.lastHoldDuration=Math.max(0,q.simT-q.holdAt),q.launchEffort=_m(q.lastHoldDuration),q.primaryCharging=!1,Hn())}function Yn(){qn(`assistive`),Jn(`assistive`)}let Xn=()=>{let e=document.activeElement;return e&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)},Zn=!1,Qn=e=>q.mode===`playing`&&!Xn()&&!(e.target instanceof Element&&e.target.closest(`button,a,input,textarea,select,[role="button"]`));addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;(e.code===`Space`||e.code===`Enter`)&&!e.repeat&&Qn(e)&&(e.preventDefault(),Zn=!0,qn(e.code===`Space`?`space`:`enter`));let t={Digit1:`tuck`,KeyF:`tuck`,ArrowUp:`tuck`,Digit2:`layout`,KeyL:`layout`,Digit3:`twist`,KeyT:`twist`,Digit4:`pike`,KeyP:`pike`,Digit5:`star`,KeyS:`star`,Digit6:`corkscrew`,KeyC:`corkscrew`}[e.code];t&&!Xn()&&q.mode===`playing`&&(e.preventDefault(),e.repeat||Gn(t))}),addEventListener(`keyup`,e=>{(e.code===`Space`||e.code===`Enter`)&&(Zn&&e.preventDefault(),Zn=!1,Jn(e.code===`Space`?`space`:`enter`))});function er(e){if(!(e.pointerType===`mouse`&&e.button!==0||Nt!==null)){e.preventDefault(),Nt=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}qn(`pointer`)}}function tr(e){e.pointerId===Nt&&(Nt=null,Jn(`pointer`))}ce.addEventListener(`pointerdown`,er),hn.addEventListener(`pointerdown`,e=>{e.stopPropagation(),er(e)}),addEventListener(`pointerup`,tr),addEventListener(`pointercancel`,tr),hn.addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),e.repeat||qn(`tap-keyboard`))}),hn.addEventListener(`keyup`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),Jn(`tap-keyboard`))}),hn.addEventListener(`click`,e=>{e.detail===0&&Yn()});for(let[e,t]of Sn)e?.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),Gn(t)}),e?.addEventListener(`click`,e=>{e.detail===0&&Gn(t)}),e?.addEventListener(`keydown`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation(),e.repeat||Gn(t))}),e?.addEventListener(`keyup`,e=>{(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),e.stopPropagation())});let nr=!1,rr=!1,ir={};function ar(){Y.gpBadge.style.display=`none`,Y.gpBadge.setAttribute(`aria-label`,nr?`Controller connected`:`Controller disconnected`)}function or(e){if(q.mode===`playing`&&e===`up`){Kn();return}if(zt.active||q.attract){hr();return}Y.entry.classList.contains(`hidden`)&&q.mode===`menu`&&(e===`left`?On(`marc`):e===`right`&&On(`claire`))}function sr(e){if(e&&(zt.active||q.attract)){hr();return}if(e){if(dr=q.t,q.mode===`playing`)qn(`gamepad`);else if(q.mode===`paused`)Tn();else if(Y.entry.classList.contains(`hidden`))q.mode===`menu`?(l(),h.click(),Ln(!1)):q.mode===`over`&&(l(),h.click(),Ln(q.daily));else if(Y.entryInput.value.trim())Yt();else{try{Y.entryInput.focus({preventScroll:!0})}catch{Y.entryInput.focus()}Y.entryInput.classList.remove(`needsName`),Y.entryInput.offsetWidth,Y.entryInput.classList.add(`needsName`),h.click()}}else q.mode===`playing`&&Jn(`gamepad`)}let cr=!0;function lr(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n){t=n;break}rr=!!t?.buttons[0]?.pressed;for(let e=0;e<16;e++)ir[e]=!!t?.buttons[e]?.pressed;cr=!t||Math.abs(t.axes[0]||0)<.3&&Math.abs(t.axes[1]||0)<.3}function ur(){let e=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let n of e)if(n){t=n;break}if(!!t!==nr&&(nr=!!t,ar()),!t){Mt.delete(`gamepad`)&&(q.holding=Mt.size>0,q.holding||(q.armed=!1,wn(`controller`))),rr=!1;return}let n=!!(t.buttons[0]&&t.buttons[0].pressed);n!==rr&&(sr(n),rr=n);let r=e=>{let n=!!(t.buttons[e]&&t.buttons[e].pressed),r=ir[e];return ir[e]=n,n&&!r};r(9)&&(q.mode===`playing`?wn():q.mode===`paused`&&Tn()),q.mode===`playing`&&(r(2)&&Gn(`tuck`),r(3)&&Gn(`layout`),r(1)&&Gn(`twist`),r(4)&&Gn(`pike`),r(5)&&Gn(`star`),r(6)&&Gn(`corkscrew`)),r(12)&&or(`up`),r(13)&&or(`down`),r(14)&&or(`left`),r(15)&&or(`right`);let i=t.axes[0]||0,a=t.axes[1]||0;Math.abs(i)<.3&&Math.abs(a)<.3?cr=!0:cr&&(Math.abs(i)>.65||Math.abs(a)>.65)&&(cr=!1,or(Math.abs(i)>Math.abs(a)?i>0?`right`:`left`:a>0?`down`:`up`))}addEventListener(`gamepadconnected`,()=>{nr=!0,ar()}),addEventListener(`gamepaddisconnected`,()=>ur());let dr=0;function fr(){q.mode!==`menu`||zt.active||q.attract||(q.attract=!0,q.char=Math.random()<.5?`marc`:`claire`,Ln(!1),Y.attractBar.classList.add(`show`))}function pr(){q.attract&&(q.attract=!1,Y.attractBar.classList.remove(`show`),Zt())}function mr(){q.state===`swing`&&!q.jumpQueued&&Sr().suitable&&Hn()}function hr(){dr=q.t,zt.active?Vt():q.attract&&pr()}addEventListener(`keydown`,hr,!0),addEventListener(`pointerdown`,hr,!0);function gr(e,t=q.holding){return q.state===`swing`?We.clamp((q.body.restLength-q.body.length)/.28,0,1):0}function vr(){let t=U[q.active],n=Math.max(0,q.t-q.catchAt),r=q.mode===`paused`?`paused`:q.mode===`playing`?`swing`:`idle`,i={x:q.comVelocity.x,y:q.comVelocity.y},a=gr(t),o=+(q.state===`swing`),s=q.state===`fly`?U[q.flyNext]:t;if(q.mode===`playing`&&q.state===`fly`){let t=q.flyDur-q.flyT;if(r=q.flyT<.14?`launch`:t<.3?`reach`:Math.abs(i.y)<1.2||i.y<0?`apex`:`rise`,s){let t=hd(cd(s,q.simT,e),q.com,i,q.active,$t()),n=We.smoothstep(q.flyT/Math.max(.1,q.flyDur),.48,.88),r=1-We.smoothstep(t.radius,rd*$t(),1.75*$t()),a=1-We.smoothstep(Math.abs(Math.atan2(Math.sin(q.attitude-t.angle),Math.cos(q.attitude-t.angle))),.28,.7);o=n*r*a}}else q.mode===`playing`&&(q.state===`fumble`||q.state===`retry`)?r=`fall`:q.mode===`playing`&&q.state===`water`?r=`water`:q.mode===`playing`&&n<.45?r=`catch`:q.mode===`playing`&&a>.12&&(r=`anticipation`);let c=q.state===`fly`?Pm(At):null,l=U[q.active]?.encounter,u=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},d=l?.type===`monkey`&&q.state===`swing`?.65*u((q.simT-q.attachAtSim)/.72)+.35*(q.primaryCharging?u((q.simT-q.holdAt)/.28):0):0,p=s?Me(s):null;return{phase:r,figure:c,figurePose:q.figurePose,openingPose:q.openingPose,twistAngle:q.twistAngle,grabReady:!1,grabArmed:!1,grabAge:0,catchRequested:q.state===`swing`||q.state===`fly`&&Fm(At),grabQuality:q.grade,encounter:l,monkeyCharge:d,lookTarget:l?.type===`monkey`?Se.group.position.clone().add(new K(0,.4,0)):null,launchPower:q.launchPower,fallAge:Math.max(0,q.simT-q.fallAt),fallPose:q.fallPose,waterAge:q.state===`water`?Math.max(0,q.simT-q.waterAt):0,waterPose:q.waterPose,waterPhase:Ce.state?.phase||`impact`,waterImpactSpeed:q.waterImpactSpeed,sharkTarget:Ce.state?.sharkTarget,waterDepth:Math.max(0,f-q.com.y),flightT:q.flyT,duration:q.flyDur,velocity:i,speed:Math.hypot(i.x,i.y),com:{x:q.com.x,y:q.com.y,z:0},bodySwingAngle:q.body.angle,bodySwingOmega:q.body.omega,bodyLength:q.body.length,bodyRestLength:q.body.restLength,bodyLengthRate:q.body.lengthV,attitudeAngle:q.attitude,attitudeOmega:q.state===`fly`?At.rates.pitch:q.angularMomentum/xd(0,$t()),plannedCatchAngle:q.plannedCatchAngle||0,physicalInertia:q.state===`fly`?Td(c,$t()):xd(0,$t()),angularMomentum:q.angularMomentum,charging:q.primaryCharging,chargeProgress:q.primaryCharging?_m(q.simT-q.holdAt):0,launchEffort:q.launchEffort,holding:q.holding,autoBalance:q.mode===`playing`&&q.state===`swing`,jumpQueued:q.jumpQueued,flipRequested:q.flipRequested,pump:q.charge,anticipation:a,releaseAnticipation:q.releaseAnticipation,releaseAge:Math.max(0,q.t-q.releaseAt),catchAge:n,releaseGrade:q.grade,releasePose:q.releasePose,incomingPose:q.incomingPose,releaseTheta:q.releaseTheta,releaseOmega:q.releaseOmega,releaseImpulse:q.releaseImpulse,launchImpulse:q.launchImpulse,incomingVelocity:q.incomingVelocity,incomingPitch:q.incomingPitch,catchOffset:{x:0,y:0},catchTrickAngle:0,impact:q.impact,gripBar:p?{x:p.x,y:p.y,z:0}:null,gripTargets:an(s),reachAlpha:o,trick:q.trick,trickAngle:0,trickAge:Math.max(0,q.flyT-q.trickStartedAt),tuckFraction:q.tuckFraction,lateTuck:q.lateTuck,setEffort:q.setEffort||0,figureArmed:q.figureArmed,preparedRelease:q.preparedRelease,theta:t.theta,omega:t.omega}}function yr(e){if(!G||q.mode===`menu`){Se.update(e,{mode:`menu`,phase:`idle`,encounter:null});return}let t=U[q.active],n=U[q.active+1]?.encounter?.type===`monkey`?U[q.active+1]:null,r=t.encounter?.type===`monkey`?t:n,i=vr(),a=G.userData.skeleton.shoulders[0].getWorldPosition(new K);Se.update(e,{mode:q.mode,phase:i.phase,active:q.active,encounter:q.mode===`playing`&&[`swing`,`fly`].includes(q.state)?r?.encounter:null,heroPosition:G.position,heroContact:a,barPosition:Me(r||t),barAxis:{x:0,y:0,z:1},barRadius:.03,targetPosition:r?Me(U[Math.min(95,r.encounter.index+1)]):null,charge:t===r?i.monkeyCharge:0,launchAge:q.state===`fly`&&t===r?q.flyT:0})}function xr(){let e=Se.debug();return{bar:U[q.active],body:q.body,attachedAge:q.simT-q.attachAtSim,monkeyReady:!!e.visible&&e.contactGap<=.035&&q.monkeyContactTime>=.16,com:q.com,velocity:q.comVelocity,bodyAngle:q.body.angle,attitudeAngle:q.attitude,attitudeOmega:q.angularMomentum/xd(0,$t()),target:U[q.active+1],time:q.simT,charge:q.charge,skill:q.active,scale:$t(),wind:q.wind*.12,gravity:n,encounter:U[q.active]?.encounter,effort:q.launchEffort}}function Sr(e=0){return!G||q.state!==`swing`||!U[q.active+1]?null:of({...xr(),effort:q.primaryCharging?_m(q.simT-q.holdAt):q.launchEffort,predictSeconds:e})}function Cr(){return q.state!==`swing`||!U[q.active+1]?null:lf(xr())}function wr(t=Cr()){if(!t)return!1;let r=U[q.active];_t(G,q.t,`swing`,0,vr()),yr(0),q.lastJumpTiming=t.timing,q.lastJumpTimingAt=q.simT,q.lastJumpWait=q.simT-q.jumpQueuedAtSim,q.jumpQueued=!1,q.releaseCount++,q.launchMonkeyContact=r.encounter?.type===`monkey`?{duration:q.monkeyContactTime,...Se.debug()}:null,q.launchPower=t.launchPower||0,q.launchEncounter={...U[q.active].encounter},q.launchApex=q.com.y,q.launchTargetCOM={x:t.target.x+t.reach.radius*Math.sin(t.reach.angle),y:t.target.y-t.reach.radius*Math.cos(t.reach.angle)},q.releasePose=rn(G.userData.motionState),q.releaseTheta=r.theta,q.releaseOmega=r.omega,q.releaseAnticipation=gr(r,!0),q.releaseAt=q.t,q.catchAt=-1e6,q.releaseAttitude=q.attitude,q.preparedRelease=!1,q.figureArmed=!1,q.flipRequested=q.flipCompleted=!1,q.flipPlan=null,q.flipReserve=1,q.flyFrom.copy(q.com),q.flyT=0,q.flightGravity=n,q.flightWindAccel=q.wind*.12,q.trick=q.preparedRelease,q.trickStartedAt=0,q.tuckWanted=!1,q.tuckFraction=0,q.flipRot=0,q.lastFlips=q.lastFlipBonus=0,q.windOff=0;let i={x:q.comVelocity.x,y:q.comVelocity.y};q.grade=t.quality,q.flyMode=`catch`,q.flyNext=q.active+1,q.flyDur=t.duration,q.launchDurationFallback=t.durationFallback,q.launchRequestedAir=t.requestedAir,q.plannedCatchAngle=t?.reach.angle||0,q.flightVelocity.set(t?.vx??i.x,t?.vy??i.y,0),q.comVelocity.copy(q.flightVelocity),q.launchImpulse=t?.impulseVector||{x:0,y:0},q.releaseImpulse=t?.impulse||0;let a=xd(0,$t()),o=q.angularMomentum;return q.angularMomentum=a*t.angularVelocity,xm(At,{flightId:q.releaseCount,duration:q.flyDur,pitch:q.attitude,pitchRate:t.angularVelocity,twist:q.twistAngle,targetPitch:q.plannedCatchAngle,autoOpen:w.autoOpen}),q.flightItems=[],q.pendingCollectible=0,q.launchQueuedFigure=q.queuedFigure,q.queuedFigure=null,q.figurePose=q.openingPose=null,q.launchSpinImpulse=q.angularMomentum-o,q.releaseReaction=yd(r,q.body,q.launchImpulse,q.launchSpinImpulse,e),q.figureCharge=0,hn.classList.remove(`queued`),q.state=`fly`,r.ropeImpulse=.1,t.launchMode===`monkey`&&(Se.assist({position:G.position.clone(),velocity:q.comVelocity.clone(),duration:q.flyDur}),h.boost()),xe.setReducedMotion(M()),xe.release({position:G.position,velocity:q.comVelocity,quality:q.grade,launchMode:t.launchMode,effort:q.launchEffort,boost:q.launchPower,impulse:q.launchImpulse,gripPosition:Me(r)}),zr.visible=!1,Br.visible=!1,Xe.visible=!0,tt(q.com,q.comVelocity),sn(xe.haptic?.(`launch`)??10),h.whoosh({velocity:q.comVelocity,speed:q.comVelocity.length(),quality:q.grade,launchMode:t.launchMode,effort:q.launchEffort,boost:q.launchPower}),!0}function Tr(e){q.world=e,q.lap>0&&q.diffN++,Y.bannerTxt.textContent=``,Y.banner.classList.remove(`show`),Y.worldTag.textContent=jt.snapshot().name+(q.lap>0?` · LAP `+(q.lap+1):``),mn(.3),sn(18),Rn(),h.fanfare(),h.applause(),ln()}function Er(t){if(!Fm(At))return!1;let n=jn(),r=Im(At);q.grade=r.events.length?`perfect`:`good`;let i=U[t],a=i.theta,o=q.com.clone(),s=vt(G).clone(),c=U[q.active].w;q.catchCOMBefore=o.toArray(),q.catchVisualCOMBefore=s.toArray(),q.incomingPose=rn(G.userData.motionState),q.incomingVelocity={x:q.comVelocity.x,y:q.comVelocity.y},q.incomingPitch=q.attitude;let l=md(i,q.com,q.comVelocity,q.simT,e,{inertia:Td(Pm(At),$t()),momentum:q.angularMomentum});q.angularMomentum=l.angularMomentum,l.body.restLength=nd*$t(),q.body=l.body,q.catchDisplacement=l.displacement,q.catchEnergyBefore=l.beforeEnergy,q.catchEnergyAfter=l.afterEnergy,q.comVelocity.set(l.velocity.x,l.velocity.y,0),q.active=t,q.state=`swing`,q.catchAt=q.t,q.catchSimAt=q.simT,q.attachAtSim=q.simT,q.catchOffset={x:0,y:0},q.lastCatchAngleDelta=Math.abs(i.theta-a),q.impact=We.clamp(l.radialLoss/Math.max(1,l.beforeEnergy),0,1),q.com.copy(o),en(),_t(G,q.t,`swing`,0,vr()),q.catchCOMAfter=q.com.toArray(),q.catchVisualCOMAfter=vt(G).toArray(),q.visualCatchCOMJump=vt(G).distanceTo(s),q.catchHandGapAfter=on(i),q.holding=Mt.size>0,q.armed=q.holding,q.tuckWanted=!1,i.ropeImpulse=.06,Xe.visible=!1;let u=Math.sqrt(Math.max(0,l.radialLoss)*2);xe.catch({impact:u,quality:q.grade,position:G.position,gripPosition:Me(i)}),q.lastFlips=r.events.length,q.flipsTot+=r.events.length,q.lastFlipBonus=n.trickScore,q.combo++,q.comboT=6,q.maxCombo=Math.max(q.maxCombo,q.combo),q.styleChain=n.chain,r.styles.length&&(q.lastLandedStyles=r.styles,q.stylesBanked=[...new Set([...q.stylesBanked,...r.styles])]);let d=q.flightItems.filter(e=>e.kind===`ring`).map(e=>e.id),f=q.flightItems.filter(e=>e.kind===`star`).length,m=100+n.score;q.score+=m,q.wScore[i.w]+=m,q.starsGot+=f,q.ringPasses+=d.length;for(let e of q.flightItems)e.kind===`ring`&&q.lastRing?.bar===e.object.gi&&(q.lastRing.awarded=150,q.lastRing.pending=0,q.lastRing.banked=!0,q.lastRing.scoreAfter=q.score);q.lastBank={flightId:q.releaseCount,points:m,trickScore:n.trickScore,collectibleScore:n.collectibleScore,figures:r.figures,rings:d,score:q.score},q.flightItems=[],q.pendingCollectible=0,jt.event({type:`catch`,flightId:q.releaseCount,bar:t,figures:r.figures,rings:d,score:q.score,elapsed:q.t-q.runStartedAt}),fn(`+`+m);let g={impact:u,quality:q.grade,velocity:q.comVelocity,speed:q.comVelocity.length()},_=jt.snapshot().finished;if(q.grade===`perfect`?h.perfect(g):h.catch(g),_i({flightId:q.releaseCount,styles:r.styles.length,figures:r.figures.length,perfect:q.grade===`perfect`,final:_}),p(`catch`,r.events.length?.75:.42,`catch:${q.runToken}:${q.releaseCount}`),sn(xe.haptic?.(`catch`)??12),ln(),Pn(),_){In(!0);return}i.w!==c&&Tr(i.w)}function Dr(){return q.mode===`paused`&&Tn(),q.mode!==`playing`||![`swing`,`fly`].includes(q.state)?!1:(Pt(),q.diveQueued=!0,dr=q.t,kd(q.com,q.comVelocity,be.menuPlatform||{x:-7,y:Ft,width:9}).clear&&kr(),!0)}function kr(){q.state!==`fumble`&&q.state!==`water`&&(p(`fall`,.8,`fall:${q.runToken}:${++q.fallCount}`),jr(),Lm(At),q.styleChain=0,jt.event({type:`fall`,flightId:q.releaseCount,score:q.score,elapsed:q.t-q.runStartedAt}),q.fallTwistRate=q.state===`fly`?At.rates.twist:0,q.waterImpactSpeed=0,q.waterEntry=null,q.diveQueued=!1,q.fallFov=ve.fov,q.fallPose=rn(G.userData.motionState),q.fallAt=q.simT,q.jumpQueued=!1,q.state=`fumble`,q.netBounce=!1,q.vel.copy(q.comVelocity),q.flipPlan=null,q.flipRequested=q.flipCompleted=!1,q.trick=!1,Ce.begin({position:G.position.clone(),velocity:q.vel.clone(),seaY:f,reducedMotion:M()}),q.waterStage=`fall`,dr=q.t)}function jr(){for(let e of q.flightItems)e.object.got=!1,e.object.m.visible=!0,e.kind===`ring`&&(e.object.attempted=!1);for(let e of Ve)e.gi===q.active&&!e.got&&(e.attempted=!1);q.flightItems=[],q.pendingCollectible=0,q.lastRing&&!q.lastRing.banked&&(q.lastRing.pending=0)}function Mr(){return q.mode!==`playing`||![`fumble`,`water`].includes(q.state)?!1:(q.state=`retry`,q.retryT=.18,G.visible=!1,document.getElementById(`retryFade`)?.classList.add(`on`),!0)}function Nr(){let e=q.rescueAvailable;if(q.lastWaterFall={...Ce.debug(),rescued:!!e,impactSpeed:q.waterImpactSpeed},Ce.reset(),G.visible=!0,q.waterEntry=null,q.jumpQueued=!1,e){q.rescueAvailable=!1,q.netSaves++,q.comboT=6,q.state=`swing`,q.armed=!1;let e=U[q.active];e.theta=-.45,e.omega=0,nn(e,-.45),h.net()}else Pr(),q.mode===`over`&&(G.visible=!1);si(),document.getElementById(`retryFade`)?.classList.remove(`on`),dr=q.t}function Pr(){if(q.lives--,q.combo=0,q.comboT=0,q.netBounce=!1,q.windOff=0,q.shake=.15,mn(.5),sn(30),h.fumble(),Xe.visible=!1,ln(),q.lives<=0){Bn();return}q.state=`swing`,q.armed=!1;let e=U[q.active];e.theta=-.45,e.omega=0,nn(e,-.45)}function Fr(t,r,i){ld(t,r,q.t,n,e)}function Ir(t){q.simT+=t;for(let e of U)e.mv&&(e.x=e.bx+Math.sin(q.simT*e.mvSpd+e.mvPh)*e.mv);if(q.world=U[q.active].w,q.world===2){let e=Math.sin(q.simT*.8);q.wind=Math.abs(e)>.55?Math.sign(e)*1.6*((Math.abs(e)-.55)/.45):0}else q.wind=0;Y.wind.textContent=``,Y.wind.style.opacity=Math.abs(q.wind)>.25?`1`:`0`;let r=q.simT,i=r-t;q.charge+=((q.state===`swing`?q.primaryCharging?1:.55:.8)-q.charge)*Math.min(1,t*2.5),q.pumpAmp=.85+.4*q.charge,q.figureArmed&&q.holding&&q.state===`swing`&&(q.figureCharge=Math.min(1,q.figureCharge+t*3.5));for(let r=0;r<96;r++)(r!==q.active||q.state!==`swing`)&&ld(U[r],t,i,n,e);q.state!==`fly`&&(q.tuckFraction*=Math.exp(-12*t));let a=q.state===`fly`?Td(Pm(At),$t()):xd(0,$t());if(q.state===`swing`){let e=Od(U[q.active],q.body,t,i,{attitude:q.attitude,momentum:q.angularMomentum,drive:q.charge,holding:q.primaryCharging||q.jumpQueued,catchAge:q.simT-(q.catchSimAt??-1e6),scale:$t(),tuck:q.tuckFraction});if(q.attitude=e.attitude,q.angularMomentum=e.momentum,q.setEffort=e.effort,tn(U[q.active]),q.monkeyContactActive!==q.active&&(q.monkeyContactActive=q.active,q.monkeyContactTime=0),U[q.active].encounter?.type===`monkey`){_t(G,q.t,`swing`,0,vr()),yr(0);let e=Se.debug();q.monkeyContactTime=e.visible&&e.contactGap<=.035?q.monkeyContactTime+t:0}q.diveQueued&&kd(q.com,q.comVelocity,be.menuPlatform||{x:-7,y:Ft,width:9}).clear&&kr()}else if(q.state===`fly`){let i=q.com.clone();if(q.flyT+=t,q.com.x+=q.comVelocity.x*t+.5*q.flightWindAccel*t*t,q.com.y+=q.comVelocity.y*t-.5*n*t*t,q.comVelocity.x+=q.flightWindAccel*t,q.comVelocity.y-=n*t,q.launchApex=Math.max(q.launchApex,q.com.y),q.launchQueuedFigure&&q.flyT>=.1){let e=q.launchQueuedFigure;q.launchQueuedFigure=null,Gn(e)}let a=At.autoOpen&&At.phase===`active`&&At.duration-At.time-t<=.55+1e-8,o=null;a&&(o=rn(G.userData.motionState),o&&(o.figureType=At.type),q.openingPose=o),Nm(At,t,{openingPose:o}),a&&At.autoOpenTriggered&&h.grabArm(),q.attitude=At.pitch,q.twistAngle=At.twist,q.tuckFraction=At.fold,q.angularMomentum=Td(Pm(At),$t())*At.rates.pitch,q.flipCompleted=At.events.length>0,q.flipRot=Math.abs(q.attitude-q.releaseAttitude),q.trickAngle=q.attitude-q.releaseAttitude,en(),nt(q.com,q.comVelocity);for(let e of Ve){if(!e.enabled||e.gi!==q.active||e.attempted||i.x>e.m.position.x||q.com.x<e.m.position.x)continue;e.attempted=!0,q.ringAttempts++,_t(G,q.t,`fly`,0,vr());let t=(e.m.position.x-i.x)/(q.com.x-i.x),n=i.y+(q.com.y-i.y)*t,r=Mf(G,e.m.position,e.radius,{x:e.m.position.x-q.com.x,y:n-q.com.y,z:0}),{clearance:a,bounds:o}=r;q.lastRing={id:q.lap+`:`+q.active,bar:q.active,scoreBefore:q.score,scoreAfter:q.score,awarded:0,clearance:a,passed:a>=.015,measurement:`visible-skinned-vertices`,vertices:r.vertices,witness:r.witness,bodyBounds:{min:o.min.toArray(),max:o.max.toArray()},center:e.m.position.toArray(),radius:e.radius},a>=.015&&(e.got=!0,e.m.visible=!1,q.lastRing.pending=150,q.flightItems.push({id:`ring:`+q.lap+`:`+e.gi,kind:`ring`,object:e,points:150}),q.pendingCollectible+=150,lt(e.m.position,12,!0,4),fn(`◎ +150`),sn(8),h.ring())}for(let e of Le)e.gi===q.active&&!e.got&&jf(e.m.position,i,q.com)&&(e.got=!0,e.m.visible=!1,q.flightItems.push({id:e.id,kind:`star`,object:e,points:25}),q.pendingCollectible+=25,lt(e.m.position,8,!0,3),fn(`★ +25`),sn(6),h.star());let s=U[q.flyNext];if(s){let t=hd(cd(s,r,e),q.com,q.comVelocity,q.active,$t()),n=Math.abs(Math.atan2(Math.sin(q.attitude-t.angle),Math.cos(q.attitude-t.angle)));if(Fm(At)&&q.flyT>=q.flyDur-.055&&t.reachable&&gd(t.radius,n,q.active,$t())){_t(G,q.t,`fly`,0,vr());let e=on(s);e<=.035&&(q.lastCatchGap=e,Er(q.flyNext))}}q.state===`fly`&&q.flyT>q.flyDur+.35&&kr()}else if(q.state===`fumble`){q.com.x+=q.vel.x*t,q.com.y+=q.vel.y*t-.5*n*t*t,q.vel.y-=n*t,q.comVelocity.copy(q.vel),en(),q.angularMomentum*=Math.exp(-.8*t),q.attitude+=q.angularMomentum/a*t;let e=q.fallTwistRate||0;q.fallTwistRate=e*Math.exp(-.9*t),q.twistAngle+=(e+q.fallTwistRate)*.5*t,nt(q.com,q.comVelocity),_t(G,q.t,`fly`,0,vr()),new yt().setFromObject(G).min.y<=f&&(q.state=`water`,q.waterAt=q.simT,q.waterPose=rn(G.userData.motionState),q.waterImpactSpeed=Math.hypot(q.vel.x,q.vel.y),q.waterEntry={position:q.com.clone(),velocity:q.vel.clone(),angle:q.attitude,omega:q.angularMomentum/a,twist:q.twistAngle,twistRate:q.fallTwistRate||0},Ce.impact({position:new K(q.com.x,f,0),velocity:q.vel.clone()}),h.splash(),Xe.visible=!1)}else if(q.state===`retry`)q.retryT-=t,q.retryT<=0&&Nr();else if(q.state===`water`){let e=q.simT-q.waterAt,t=Ad(q.waterEntry,e,f);q.com.set(t.x,t.y,0),q.comVelocity.set(t.vx,t.vy,0),q.attitude=t.angle,q.twistAngle=t.twist,q.angularMomentum=a*t.omega,en(),Ce.state?.done&&Nr()}let o=[`fumble`,`water`,`retry`].includes(q.state)&&q.rescueAvailable;q.combo>0&&!o&&(q.comboT-=t,q.comboT<=0&&(q.combo=0)),q.combo>=2?(Y.comboHold.style.opacity=`1`,Y.comboHold.firstChild.textContent=`COMBO x`+q.combo,Y.comboFill.style.width=Math.max(0,q.comboT/6*100)+`%`):Y.comboHold.style.opacity=`0`;for(let e of Le)e.got||(e.m.rotation.y=Math.sin(q.simT*1.8+e.m.position.x)*.45,e.m.rotation.z=Math.sin(q.simT*2+e.m.position.x)*.14);for(let e of Ve)e.got||(e.m.rotation.y=Math.PI/2,e.m.scale.setScalar(e.radius/e.geometryRadius),e.mvY&&(e.m.position.y=e.baseY+Math.sin(q.t*1.3+e.baseX)*1.2))}let Lr=new Float32Array(75),Rr=new $n;Rr.setAttribute(`position`,new Un(Lr,3));let zr=new Ps(Rr,new ks({color:14926752,size:.055,transparent:!0,opacity:.32,depthWrite:!1}));zr.frustumCulled=!1,zr.visible=!1,_e.add(zr);let Br=new _r(new al(.42,.018,6,32),new Fn({color:12181203,transparent:!0,opacity:.72,depthWrite:!1}));Br.visible=!1,_e.add(Br);let Vr=0,Hr=null;function Ur(){let e=q.mode===`playing`,t=e&&q.state===`fly`,n=e&&q.state===`swing`,r=e&&[`fumble`,`water`].includes(q.state),i=Pm(At),a=q.state===`fly`?At.autoOpen:w.autoOpen,o=n?Sr():null;Cn.update({...o,visible:n,feedback:e&&q.lastJumpTiming&&q.simT-q.lastJumpTimingAt<.8?q.lastJumpTiming.grade:null}),hn.classList.toggle(`on`,n||t&&(i.phase!==`open`||q.launchQueuedFigure)||r),hn.classList.toggle(`charging`,n&&q.primaryCharging),hn.classList.toggle(`air`,t),hn.classList.toggle(`opening`,t&&i.phase===`opening`),hn.classList.toggle(`open-safe`,t&&i.canOpenSafely),hn.classList.toggle(`open-risk`,t&&!i.canOpenSafely),hn.classList.toggle(`retry`,r);for(let e of[`catch-mode`,`catch-ready`,`catch-armed`,`catch-late`,`queued`,`ready`])hn.classList.remove(e);!n&&!t&&document.getElementById(`receiverCue`)?.classList.remove(`on`);let s=r?`RETRY`:t?i.phase===`opening`?`OPENING`:`OPEN`:q.primaryCharging?`RELEASE`:`JUMP`,c=hn.querySelector(`.action-label`);c&&c.textContent!==s&&(c.textContent=s),hn.style.setProperty(`--charge`,String(n&&q.primaryCharging?_m(q.simT-q.holdAt):q.launchEffort)),hn.style.setProperty(`--opening`,String(i.opening)),hn.setAttribute(`aria-label`,r?`Retry this jump`:t?`Open and prepare to land`:q.primaryCharging?`Release to jump`:`Jump — hold for more airtime`),hn.setAttribute(`aria-disabled`,`false`),hn.setAttribute(`aria-busy`,String(q.jumpQueued)),hn.title=r?`Retry — Space / Enter`:t?`Open — Space / Enter`:`Hold, then release — Space / Enter`;for(let[e,r,o]of Sn)if(e){let s=lm[r],c=s.axis===`both`?Math.min(Math.abs(s.pitchRate),Math.abs(s.twistRate)):Math.abs(s.axis===`twist`?s.twistRate:s.pitchRate),l=Math.PI*2/c+.18+(a?um:.4),u=t?q.flyDur-q.flyT:_d(U[q.active].encounter,q.primaryCharging?_m(q.simT-q.holdAt):q.launchEffort).preferredAir,d=n||t&&Tm(At,r);e.classList.toggle(`on`,n||t),e.classList.toggle(`figure-active`,t&&i.type===r&&i.phase===`active`),e.classList.toggle(`selected`,n&&q.queuedFigure===r),e.classList.toggle(`danger`,!a&&u<l),e.disabled=!d,e.setAttribute(`aria-label`,o+(d?!a&&u<l?` — risky, little airtime`:``:` — preparing to land`))}zr.visible=!1,Br.visible=!1,Y.timingCue.style.display=`none`,Y.timingCue.textContent=``,t&&q.flyDur-q.flyT<.6&&Fm(At)&&(Br.position.copy(Me(U[q.flyNext])),Br.rotation.y=Math.PI/2,Br.visible=!0)}let Wr=new K,Kr=new Ar(50,ve.aspect,.1,1e3),Q=new yt,qr=new yt,Jr=new yt,Yr=new yt,Xr=new yt,Zr=new K,Qr=new K,$r=new K,ei=new K,ti=new K,ni=new K,ri=Array.from({length:16},()=>new K),ii={focus:new K,position:new K};function ai(){G.updateMatrixWorld(!0),Q.setFromObject(G);let t=2.26*$t(),n=Zr.copy(q.com);n.y+=.2,Jr.min.copy(n).add(ni.set(-.55,-t*.53,-.55)),Jr.max.copy(n).add(ni.set(.55,t*.53,.55));let r=qr.copy(Q).union(Jr);r.expandByScalar(.07);let i=U[Math.min(95,q.active+1)],a=Qr.set(i.x+e*Math.sin(i.theta),i.py-e*Math.cos(i.theta),0),o=0;if(q.state===`fly`){let e=We.clamp((1.15-(q.flyDur-q.flyT))/.7,0,1);o=e*e*(3-2*e)}let s=Yr;s.min.copy(a).add(ni.set(-.14,-.16,-.55)),s.max.copy(a).add(ni.set(.14,.16,.55));let c=0;for(let e of[r.min.x,r.max.x])for(let t of[r.min.y,r.max.y])for(let n of[r.min.z,r.max.z])ri[c++].set(e,t,n);let l=r.getCenter($r),u=Xr.copy(r).union(s).getCenter(ei),d=ii.focus.copy(l).lerp(u,o*.65);for(let e of[s.min.x,s.max.x])for(let t of[s.min.y,s.max.y])for(let n of[s.min.z,s.max.z])ri[c++].copy(l).lerp(ni.set(e,t,n),o);let f=ve.aspect<.8,p=We.degToRad(f?52:32),m=f?.37:.58,h=Math.max(f?5:3.4,t/(2*Math.tan(We.degToRad(25))*m));Kr.aspect=ve.aspect,Kr.updateProjectionMatrix();let g=h,_=55;for(let e=0;e<11;e++){let e=(g+_)/2;Kr.position.copy(d).add(ni.set(Math.sin(p)*e,.16,Math.cos(p)*e)),Kr.lookAt(d),Kr.updateMatrixWorld();let t=!0;for(let e of ri){let n=ti.copy(e).project(Kr);if(!(Math.abs(n.x)<.91&&n.y<.83&&n.y>-.73)){t=!1;break}}t?_=e:g=e}return ii.position.copy(d).add(ni.set(Math.sin(p)*_,.16,Math.cos(p)*_)),Zp(ii)}function oi(){let e=document.getElementById(`receiverCue`);if(!e)return;if(q.mode!==`playing`||![`swing`,`fly`].includes(q.state)){e.classList.remove(`on`);return}let t=Me(U[Math.min(95,q.active+1)]).project(ve),n=Math.abs(t.x)>.87||t.y>.8||t.y<-.68;if(e.classList.toggle(`on`,n),!n)return;let r=Math.max(26,Math.min(innerWidth-26,(t.x+1)*innerWidth*.5)),i=Math.max(90,Math.min(innerHeight-150,(1-t.y)*innerHeight*.5));e.style.left=r+`px`,e.style.top=i+`px`,e.style.transform=`translate(-50%,-50%) rotate(`+Math.atan2(-t.y,t.x)+`rad)`}function si(){let e=ai();ve.position.copy(e.position),Wr.copy(e.focus),ve.lookAt(Wr),ve.fov=50,ve.updateProjectionMatrix()}function ci(){let t=G.position.clone(),n=U[q.active],r=nd*$t(),i=-.45,a=cd({...n,theta:i},q.simT,e);G.position.set(a.x+r*Math.sin(i),a.y-r*Math.cos(i)-Ih,0);try{return ai()}finally{G.position.copy(t),G.updateMatrixWorld(!0)}}function li(e){if(q.state===`retry`)return;if((q.state===`fumble`||q.state===`water`)&&Ce.state?.active){let t=Ce.state,n=t.cameraPosition.clone(),r=t.cameraTarget.clone();if(q.state===`water`&&t.recoveryProgress>0){let e=ci();n.lerp(e.position,t.recoveryProgress),r.lerp(e.focus,t.recoveryProgress)}ve.position.lerp(n,1-Math.exp(-5*e)),Wr.lerp(r,1-Math.exp(-5*e)),ve.lookAt(Wr),ve.fov=t.recoveryProgress>0?52+-2*t.recoveryProgress:We.lerp(q.fallFov||50,52,t.cameraWeight),ve.updateProjectionMatrix();return}let t=ai();ve.position.lerp(t.position.clone().add(xe.cameraOffset),1-Math.exp(-6*e)),Wr.lerp(t.focus.clone().add(xe.lookAhead),1-Math.exp(-6*e)),ve.lookAt(Wr),M()||ve.rotateZ(xe.bank);let n=50+xe.fovKick+q.fovKick*(M()?0:1.5);Math.abs(ve.fov-n)>.05&&(ve.fov=n,ve.updateProjectionMatrix()),q.fovKick=Math.max(0,q.fovKick-e*2.2),oi()}function ui(e=!1){let t=ve.aspect>1.2,n=M()?0:Math.sin(q.t*.11)*.26,r=t?new K(-13+n,.4,10.5):new K(-11+n,1,17.5),i=t?new K(-9,-.5,-8):new K(-7,-1,-7);e?ve.position.copy(r):ve.position.lerp(r,.06),ve.lookAt(i);let a=t?52:50;ve.fov!==a&&(ve.fov=a,ve.updateProjectionMatrix())}function di(){for(let e in Rt)_t(Rt[e],q.t,`idle`,0,{phase:`idle`,holding:!1})}let fi=Ff(H.renderer,{timeoutMs:15e3}),pi=If(),mi=null,hi=null,gi=!1;function _i(e){pi.consider(e)&&(gi=!0)}function vi(){hi?(Y.photoImg.src=hi,Y.photoWrap.classList.add(`show`),Y.shareBtn.classList.remove(`hidden`)):(Y.photoWrap.classList.remove(`show`),Y.shareBtn.classList.add(`hidden`))}function yi(){let e=q.runToken;fi.capture().then(t=>{t&&e===q.runToken&&(hi&&URL.revokeObjectURL(hi),mi=t,hi=URL.createObjectURL(t),q.mode===`over`&&vi())})}async function bi(){if(!mi)return;try{let e=new File([mi],`trapeze-stars-photo-finish.png`,{type:`image/png`});if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],title:`Trapeze Stars 3D`,text:`My best catch — score `+q.score.toLocaleString(`en`)+`!`});return}}catch{}let e=document.createElement(`a`);e.href=hi,e.download=`trapeze-stars-photo-finish.png`,document.body.appendChild(e),e.click(),e.remove()}Y.shareBtn.addEventListener(`click`,()=>{h.click(),bi()});let xi=!0;function Si(){if(!G)return null;G.updateMatrixWorld(!0);let e=new K(0,1,0).transformDirection(G.userData.skeleton.body.matrixWorld);return Math.atan2(-e.x,e.y)}window.__game={launchTiming:(e=0)=>({...Sr(e),lastReleaseTiming:q.lastJumpTiming,lastReleaseAt:q.lastJumpTimingAt}),boot:()=>({...Ot.snapshot(),selectedCharacter:q.char}),whenReady:()=>Ot.whenReady(),renderPipeline:()=>H.postprocessing(),environment:()=>({id:document.documentElement.dataset.environment||null,stage:H.environmentState?.(),world:be.inspectEnvironment?.(),assets:document.documentElement.dataset.gameAssets}),quality:()=>H.quality(),setQuality:e=>H.setQualityPreset(e),playerAssets:()=>{let e=[];return G?.traverse(t=>{for(let n of Array.isArray(t.material)?t.material:[t.material])if(n?.userData?.surfaceKind){let r=e=>e?.image?.currentSrc||e?.image?.src||null;e.push({mesh:t.name,kind:n.userData.surfaceKind,surfaceKind:n.userData.surfaceKind,character:n.userData.character||G.userData.char,garment:n.userData.garment||null,map:r(n.map),normalMap:r(n.normalMap),roughnessMap:r(n.roughnessMap),width:n.map?.image?.width||0,normalWidth:n.normalMap?.image?.width||0})}}),{character:G?.userData.char||null,sources:e}},supportOcclusion:()=>je.inspect(),inspectFrame:()=>({hero:G,scene:_e,camera:ve,environment:be.group,renderer:H.renderer,render:(e={})=>H.render({opticalReason:`inspect-frame`,...e}),receiver:U[Math.min(95,q.active+1)].bar}),opticalLOD:()=>G?Ct?.(G):null,construction:()=>({...ye}),loop:()=>({scheduled:!!V,frames:fe,renders:pe,mode:q.mode}),perf:()=>({scene:H.calls?H.calls():H.renderer.info.render.calls,total:H.callsTotal?H.callsTotal():H.renderer.info.render.calls}),resourceStats:()=>{let e=0,t=0,n=0;return _e.traverse(r=>{if(e++,r.isMesh){t++;let e=!0;for(let t=r;t;t=t.parent)if(!t.visible){e=!1;break}e&&n++}}),{sceneObjects:e,meshes:t,visibleMeshes:n,geometries:H.renderer.info.memory.geometries,textures:H.renderer.info.memory.textures,pooledPlayableActors:wt.size,monkey:Se.debug(),waterFall:Ce.debug(),coast:be.lifeState?.()}},marquee:()=>({present:!!be.marquee,bulbs:be.bulbCount||0}),coastLife:()=>be.lifeState?.(),encounter:()=>({current:U[q.active]?.encounter,launch:q.launchEncounter,launchId:q.releaseCount,launchAt:q.releaseAt,power:q.launchPower,apexObserved:q.launchApex,apexPredicted:q.flyFrom.y+q.flightVelocity.y**2/(2*n),targetCOM:q.launchTargetCOM,impulse:q.launchImpulse,wind:q.flightWindAccel,releaseCOM:q.flyFrom.toArray(),velocity:q.flightVelocity.toArray(),gravity:n,duration:q.flyDur,physicalContactTime:q.monkeyContactTime,monkeyAtLaunch:q.launchMonkeyContact,monkey:Se.debug(),ringPasses:q.ringPasses,ringAttempts:q.ringAttempts,lastRing:q.lastRing}),waterFall:()=>({...Ce.debug(),last:q.lastWaterFall,waterAge:q.state===`water`?q.simT-q.waterAt:0,entry:q.waterEntry?{position:q.waterEntry.position.toArray(),velocity:q.waterEntry.velocity.toArray(),angle:q.waterEntry.angle,omega:q.waterEntry.omega}:null,heroVisible:!!G?.visible,com:q.com.toArray(),velocity:q.comVelocity.toArray()}),feel:()=>xe.debug(),catchControl:()=>({required:!1,automatic:!0,ready:q.state===`fly`&&Fm(At),armed:!1,reason:`open-posture`,catches:jt.snapshot().progress.current}),collectibles:()=>({stars:q.starsGot,rings:q.ringPasses,pending:q.flightItems.map(({id:e,kind:t,points:n})=>({id:e,kind:t,points:n})),objects:Le.filter(e=>e.gi===q.active).map(e=>({id:e.id,got:e.got,position:e.m.position.toArray()}))}),routine:Mn,showProgramme:()=>({snapshot:jt.snapshot(),result:jt.result(),progress:jt.progress()}),selectShow:kn,nextShow:An,retry:Mr,open:Wn,figure:Gn,flip:Kn,dive:Dr,forceMissForTest:()=>{q.mode===`playing`&&kr()},inertia:e=>xd(e,$t()),motion:()=>!G||q.mode===`menu`?null:{...vr(),measuredCOM:vt(G).toArray(),ballistic:{origin:q.flyFrom.toArray(),velocity:q.flightVelocity.toArray(),gravity:n,wind:q.flightWindAccel||0,age:q.flyT},capture:{comBefore:q.catchCOMBefore,comAfter:q.catchCOMAfter,renderedBefore:q.catchVisualCOMBefore,renderedAfter:q.catchVisualCOMAfter},releaseReaction:q.releaseReaction,releaseSpinImpulse:q.launchSpinImpulse,inertia:bt(G),catchDisplacement:q.catchDisplacement,visualCatchCOMJump:q.visualCatchCOMJump||0,catchHandGapAfter:q.catchHandGapAfter||0,catchEnergyBefore:q.catchEnergyBefore,catchEnergyAfter:q.catchEnergyAfter,rotationSinceRelease:q.attitude-q.releaseAttitude,rootRotation:G.rotation.z,rootYaw:G.rotation.y,rig:{...G.userData.motionRig||{},bodyWorldAngle:Si()},pose:G.userData.motionState||G.userData.lastMotion||null,feel:xe.debug()},flight:()=>{let e=Cr();return{planned:!!e,quality:e?.quality||null,duration:q.flyDur,progress:q.flyT/q.flyDur,catchGap:q.lastCatchGap,comJump:q.catchDisplacement,angleJump:q.lastCatchAngleDelta,target:q.flyNext}},start:e=>(e&&On(e),Ln()),down:qn,up:Jn,action:()=>{qn(),Jn()},state:()=>({mode:q.mode,state:q.state,active:q.active,score:q.score,lives:q.lives,runToken:q.runToken,lastReleaseTiming:q.lastJumpTiming,t:+q.t.toFixed(2),grabReady:!1,grabArmed:!1,primaryAction:[`fumble`,`water`].includes(q.state)?`retry`:q.state===`fly`?`open`:q.primaryCharging?`release`:`jump`,showId:q.selectedShow,charge:q.primaryCharging?_m(q.simT-q.holdAt):q.launchEffort,pendingScore:jn().score,combo:q.combo,grade:q.grade,holding:q.holding,jumpQueued:q.jumpQueued,jumpWait:q.jumpQueued?q.simT-q.jumpQueuedAtSim:0,releaseCount:q.releaseCount,jumpId:q.releaseCount,lastJumpWait:q.lastJumpWait,flipAvailable:!!Z(),flipRequested:q.flipRequested,flipCompleted:q.flipCompleted,flyMode:q.flyMode,figureArmed:q.figureArmed,preparedRelease:q.preparedRelease,tuck:q.tuckFraction,flips:q.lastFlips,flipBonus:q.lastFlipBonus,theta:U[q.active]?U[q.active].theta:0,omega:U[q.active]?U[q.active].omega:0,amp:q.pumpAmp,timeScale:q.timeScale,hero:G?.position.toArray()||null,heroPresent:!!G,selectedCharacter:q.char,preparedCharacter:G?.userData.char||null,world:q.world,worldName:jt.snapshot().name,sectorName:a[q.world],netSaves:q.netSaves,wind:+q.wind.toFixed(2),windOff:+q.windOff.toFixed(2),diveQueued:q.diveQueued,encounter:U[q.active]?.encounter?.type,launchPower:q.launchPower,ringPasses:q.ringPasses,waterPhase:Ce.state?.phase,lap:q.lap,diffN:q.diffN,starsGot:q.starsGot,flipsTot:q.flipsTot,maxCombo:q.maxCombo}),records:()=>({high:w.high,bestCombo:w.combo,medals:[...w.medals],mute:w.mute,reduceFx:w.reduceFx,autoOpen:w.autoOpen}),a11y:()=>({osReducedMotion:j,reduceFx:w.reduceFx,effective:M()}),setReduceFx:e=>{w.reduceFx=!!e,T(),Gt()},setAutoOpen:Dn,photo:()=>({hasPhoto:!!mi,size:mi?mi.size:0,type:mi?mi.type:null,url:!!hi,queued:gi,capture:fi.stats(),policy:pi.snapshot()}),sharePhoto:()=>bi(),setRender:e=>{xi=!!e},over:()=>{q.mode===`playing`&&Bn()},wipe:()=>{try{[`ts3d_high`,`ts3d_combo`,`ts3d_medals`,`ts3d_mute`,`ts3d_board`,`ts3d_daily`,D].forEach(e=>localStorage.removeItem(e))}catch{}w=C(),F=P(),ne=-1,Ut(),Xt()},board:()=>F.map(e=>({...e})),entry:()=>({open:!Y.entry.classList.contains(`hidden`),value:Y.entryInput.value}),setEntry:e=>{Y.entryInput.value=String(e??``).slice(0,20)},entryConfirm:()=>Yt(),gp:()=>({active:nr}),net:()=>({configured:Kh(),tab:re,loading:R,rows:L?L.map(e=>({...e})):null,lastSubmit:ie?{...ie}:null}),netTest:(e,t)=>{qh(e,t),re=`world`,L=null,R=!1,z=null,Jt(!0)},intro:()=>({active:zt.active,done:zt.done,t:+zt.t.toFixed(2)}),skipIntro:()=>{zt.active?Vt():zt.done=!0},playIntro:()=>Bt(),attract:()=>({active:q.attract,idle:+(q.t-dr).toFixed(1)}),startAttract:()=>fr(),toMenu:()=>Zt(),pause:()=>wn(),resume:()=>Tn(),idleForTest:e=>{dr=q.t-Math.max(0,Number(e)||0)},rig:()=>{if(!G)return null;_e.updateMatrixWorld(!0);let t=U[q.active],n=t.bar.getWorldPosition(new K),r=G.userData.hands.map(e=>e.getWorldPosition(new K)),i=Math.max(...r.map(e=>Math.hypot(e.x-n.x,e.y-n.y))),a=Math.max(...r.map(e=>Math.abs(e.z-n.z))),o=0;return t.ropes.forEach((r,i)=>{let a=i===0?-1:1,s=r.localToWorld(new K(0,e/2,0)),c=r.localToWorld(new K(0,-3.3/2,0)),l=t.anchors[i].getWorldPosition(new K),u=n.clone().add(new K(0,0,a*Oe));o=Math.max(o,s.distanceTo(l),c.distanceTo(u))}),{ropes:t.ropes.length,anchors:t.anchors.length,barHorizontal:Math.abs(t.bar.rotation.x-Math.PI/2)<.001,barAxis:`z`,travelAxis:`x`,heroYaw:G.rotation.y,handGap:+i.toFixed(3),comError:+vt(G).distanceTo(q.com).toFixed(6),barToCOM:+n.distanceTo(vt(G)).toFixed(6),gripGap:+i.toFixed(3),handSpan:+a.toFixed(3),wireGap:+o.toFixed(3),ropeAngle:+t.ropes[0].rotation.z.toFixed(3),theta:+t.theta.toFixed(3),environment:document.documentElement.dataset.environment||null,supportZ:t.mast.position.z}},daily:()=>({active:q.daily,seed:q.daily?q.dailyRunSeed:E(),best:(k(q.daily?q.dailyRunSeed:E())||{s:0}).s,bars:B.slice(0,3).map(e=>[+e.x.toFixed(3),+e.py.toFixed(3)]),definition:B.map(e=>({x:e.x,py:e.py,w:e.w,mv:e.mv,mvSpd:e.mvSpd,mvPh:e.mvPh,theta:e.theta}))}),startDaily:()=>Ln(!0),audio:()=>s(),mute:e=>{w.mute=!!e,c(w.mute),T(),Wt()},warp:e=>{if(q.mode!==`playing`)return;e=Math.max(0,Math.min(95,e)),Pt(),Object.assign(At,bm({autoOpen:w.autoOpen})),q.grabCueFlightId=-1,Se.reset(),Ce.reset(),G.visible=!0,q.waterEntry=null,q.active=e,q.state=`swing`,q.armed=!1,q.holding=!1,q.netBounce=!1,q.windOff=0,q.world=U[e].w,q.catchAt=q.releaseAt=-1e6,q.trickAngle=0,q.trickVelocity=0,Xe.visible=!1;let t=U[e];t.theta=-.6,t.omega=1.2,Fe(t),nn(t,-.6),si(),Y.worldTag.textContent=jt.snapshot().name,Rn(),Ur()},pick:e=>On(e),menu:()=>({visible:!Y.menu.classList.contains(`hidden`),portraitSelection:!0,pooledActors:wt.size,setting:q.selectedShow,platform:be.menuPlatform||{x:-7,y:Ft,z:0},heroes:0,curtainOpen:1,char:q.char})};function Ci(e={}){`mute`in e&&(w.mute=!!e.mute,c(w.mute)),`reduceFx`in e&&(w.reduceFx=!!e.reduceFx),`autoOpen`in e&&(w.autoOpen=!!e.autoOpen),T(),Wt(),Gt(),En()}Zt(),se.connect({start:async e=>{On(e.character),kn(e.showId,e.variant),Ci(e.settings);let t=await Ln(e.daily);if(!t&&Ot.snapshot().phase===`error`)throw Error(Ot.snapshot().error||`Unable to prepare player`);return!!t},applySettings:Ci,cancelStart:()=>Ot.cancel(),nextShow:An});function wi(e){if(V=0,q.mode!==`menu`){de=!0;try{Ti(e)}finally{de=!1}q.mode!==`menu`&&!V&&(V=requestAnimationFrame(wi))}}function Ti(e){fe++;let t=(e-le)/1e3;if(le=e,t=Math.max(0,Math.min(t,.05)),ur(),q.mode===`paused`){v(`paused`),u({phase:`paused`,speed:0,intensity:0,dt:t});return}if(q.t+=t,q.mode===`playing`&&!q.attract&&!q.holding&&q.t-dr>20){wn(`idle`),v(`paused`),u({phase:`paused`,speed:0,intensity:0,dt:t});return}q.timeScale+=(1-q.timeScale)*Math.min(1,t*9);let n=t*q.timeScale;if(be.update(q.t,{hero:G?.position||It,phase:q.state,mode:q.mode,active:q.active,district:q.world,bars:U,encounter:U[q.active]?.encounter,releaseCount:q.releaseCount,releaseId:q.releaseCount,catchAt:q.catchAt,velocity:q.comVelocity,wind:q.wind}),be.applyMood(H,q.mode===`menu`?-7:G?.position.x??-7,{wind:q.wind}),q.mode===`menu`)for(let e of U)e.mv&&(e.x=e.bx+Math.sin(q.t*e.mvSpd+e.mvPh)*e.mv);Ue.visible=!1;for(let e of W)e.flashT>0?(e.flashT-=t,e.m.material.opacity=.12+Math.max(0,e.flashT)*.15,e.m.position.y=d-Math.sin(Math.max(0,e.flashT)*Math.PI)*.6):(e.m.material.opacity=e.used?.025:.08,e.m.position.y=d);if(q.mode===`playing`){for(q.attract&&mr(),ue+=n;ue>=.008333333333333333&&q.mode===`playing`;)Ir(ed),ue-=ed;if(q.mode===`playing`){let e=vr(),r=q.state===`fly`||q.state===`fumble`||q.state===`water`||q.state===`retry`?`fly`:`swing`;q.salute>0&&(q.salute-=t),_t(G,q.t,r,q.trickAngle,e);let i=G.userData.portraitTarget?.getWorldPosition(new K)||G.position.clone().add(new K(0,1.6,0)),a=Ce.update(n,{position:G.position,headPosition:i,velocity:q.comVelocity,reducedMotion:M()});a.active||q.state===`water`?(G.visible=!a.hideHero,a.phase!==q.waterStage&&((a.phase===`bite`||a.phase===`shark`||a.phase===`jump`)&&h.shark(),q.waterStage=a.phase)):G.visible=q.state!==`retry`,q.state===`retry`&&(G.visible=!1),xe.update(t,{...e,position:G.position,target:U[q.active+1]?Me(U[q.active+1]):null,groundY:d,reducedMotion:M()}),u({...e,altitude:G.position.y-d,intensity:We.clamp(e.speed/13,0,1),dt:t}),li(t),Ur(t),Pn()}}else{if(ue=0,zr.visible=!1,Br.visible=!1,q.mode===`menu`){for(let e=0;e<96;e++)Fr(U[e],t,!1);di(t),ui()}zt.active,xe.update(t,{phase:`idle`,position:G?.position||It,velocity:{x:0,y:0},reducedMotion:M()}),u({phase:`idle`,speed:0,intensity:0,dt:t})}yr(n);let r=q.mode===`menu`?-7:G?.position.x??-7,i=be.perchBar?.()??-1;for(let e=0;e<U.length;e++){let n=U[e],r=(q.mode===`playing`||q.mode===`over`)&&e>=q.active-1&&e<=q.active+3;n.g.visible=r,n.support.visible=r||q.mode===`playing`&&e===i,n.anchors.forEach(e=>{e.visible=r}),r&&Fe(n,t)}for(let e of Le)e.m.visible=q.mode===`playing`&&!e.got&&Math.abs(e.m.position.x-r)<31;for(let e of Ve)e.m.visible=q.mode===`playing`&&e.enabled&&!e.got&&Math.abs(e.m.position.x-r)<31;ut(t),ht(t),v(q.mode);for(let e=0;e<96;e++){let t=q.mode===`playing`&&(q.state===`swing`||q.state===`fly`)&&e===q.active+1;U[e].bar.material=t?De:Ee}un>0&&(un-=t,un<=0&&(Y.combo.style.opacity=`0`)),dn>0&&(dn-=t,dn<=0&&(Y.grade.style.opacity=`0`)),pn>0&&(pn=Math.max(0,pn-t*1.4),Y.flash.style.opacity=String(pn)),je.update(G,t,{enabled:q.mode===`playing`});let a=gi&&!fi.stats().busy;(xi||a)&&(H.render({forceHighOptics:a,opticalReason:a?`photo-capture`:`gameplay`}),pe++,pe===1&&performance.mark(`trapeze-first-game-render`)),a&&(gi=!1,yi())}})();export{Gt as A,ce as B,os as C,A as D,O as E,hn as F,Pl as G,is as H,G as I,W as J,ol as K,ee as L,Fn as M,ul as N,We as O,dl as P,Wt as R,pc as S,zo as T,It as U,ls as V,rl as W,K as Y,$n as _,Fh as a,C as b,Vh as c,_u as d,mu as f,Un as g,br as h,zh as i,_r as j,Ge as k,Hh as l,yt as m,Bh as n,Lh as o,pu as p,Wn as q,Ih as r,rg as ready,Rh as s,ng as t,Bf as u,Gs as v,Z as w,X as x,fc as y,ru as z};