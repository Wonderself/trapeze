import * as THREE from 'three';

// Alpha-mipped leaflets keep their coverage in a distant crown. The old tiny
// separate triangles flickered into a checkerboard at phone resolution.
export function createPalmLeafMaterial(){
  let map;
  if(typeof document!=='undefined'){
    const c=document.createElement('canvas');c.width=512;c.height=1024;const ctx=c.getContext('2d');
    for(let j=1;j<25;j++){
      const t=j/25,y=(1-t)*1024,length=Math.sin(t*Math.PI)*238;
      for(const side of[-1,1]){
        const x=256+side*length,tipY=y+63+21*t;
        const gradient=ctx.createLinearGradient(256,y,x,tipY);gradient.addColorStop(0,'#526a37');gradient.addColorStop(.55,j%3?'#78904b':'#839751');gradient.addColorStop(1,'#a4a664');
        // Broad, tapered blades retain a visible area at the crown's actual
        // screen size. The former 7px roots vanished into striped mip levels.
        ctx.fillStyle=gradient;ctx.beginPath();ctx.moveTo(256,y-10);
        ctx.bezierCurveTo(256+side*length*.40,y+1,x-side*length*.13,tipY-20,x,tipY);
        ctx.bezierCurveTo(x-side*length*.22,tipY+5,256+side*length*.35,y+27,256,y+14);ctx.closePath();ctx.fill();
        ctx.strokeStyle='rgba(195,197,130,.24)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(256,y+1);ctx.quadraticCurveTo(256+side*length*.48,y+28,x,tipY);ctx.stroke();
      }
    }
    ctx.strokeStyle='#96a45e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(256,1024);ctx.lineTo(256,0);ctx.stroke();
    // Colour dilation prevents dark halos when the transparent atlas is mipped.
    const pixels=ctx.getImageData(0,0,512,1024);for(let i=0;i<pixels.data.length;i+=4)if(!pixels.data[i+3]){pixels.data[i]=106;pixels.data[i+1]=128;pixels.data[i+2]=71;}ctx.putImageData(pixels,0,0);
    map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  }
  const time={value:0};
  const material=new THREE.MeshStandardMaterial({color:0xffffff,map,roughness:.93,metalness:0,envMapIntensity:.58,emissive:0x20320f,emissiveIntensity:.12,side:THREE.DoubleSide,alphaTest:map?.09:0,alphaToCoverage:true});
  material.userData.palmTime=time;
  material.onBeforeCompile=shader=>{
    shader.uniforms.coastPalmTime=time;
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      attribute vec4 palmWind;attribute vec3 palmTangent;attribute vec3 palmRoot;uniform float coastPalmTime;`)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
      vec3 palmShift=vec3(sin(coastPalmTime*.83+palmWind.y)*.11,sin(coastPalmTime*1.17+palmWind.y)*.045,cos(coastPalmTime*.61+palmWind.y)*.08);
      vec3 palmSlope=palmTangent+2.*palmWind.x*palmShift;
      objectNormal=normalize(cross(vec3(palmWind.z,0.,palmWind.w),palmSlope));`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
      float rootMask=smoothstep(-6.8,4.,palmRoot.y);
      vec3 rootShift=vec3(rootMask*rootMask*sin(coastPalmTime*.63+palmRoot.x*.035+palmRoot.z*.025)*.095,0.,rootMask*sin(coastPalmTime*.49+palmRoot.x*.047)*.045);
      transformed+=rootShift+palmShift*palmWind.x*palmWind.x;`);
  };
  material.customProgramCacheKey=()=> 'coast-palm-frond-v2';return material;
}

export function createPalmFronds(crown,random){
  const position=[],uv=[],indices=[],wind=[],tangents=[],roots=[],rows=14;
  for(let f=0;f<16;f++){
    const angle=f*2.39996+.25*random(),length=3.4+random()*1.8,young=f<3,mature=f>=3&&f<10;
    const dx=Math.cos(angle),dz=Math.sin(angle),sx=-dz,sz=dx,offset=position.length/3;
    for(let row=0;row<=rows;row++){
      const t=row/rows,along=length*t*(young?.55:1),height=young?3.2*t-1.1*t*t:Math.sin(t*Math.PI*.88)*(mature?1.9:1.3)-t*t*(mature?1.25:2.4);
      const dy=young?3.2-2.2*t:Math.cos(t*Math.PI*.88)*Math.PI*.88*(mature?1.9:1.3)-2*t*(mature?1.25:2.4),speed=length*(young?.55:1);
      for(const side of[-1,1]){
        position.push(crown.x+dx*along+sx*1.02*side,crown.y+height,crown.z+dz*along+sz*1.02*side);
        uv.push((side+1)/2,t);wind.push(t,angle+crown.x*.11,sx,sz);tangents.push(dx*speed,dy,dz*speed);roots.push(crown.x,crown.y,crown.z);
      }
      if(row){const a=offset+(row-1)*2,b=a+1,c=a+2,d=a+3;indices.push(a,b,c,b,d,c);}
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setAttribute('palmWind',new THREE.Float32BufferAttribute(wind,4));geometry.setAttribute('palmTangent',new THREE.Float32BufferAttribute(tangents,3));geometry.setAttribute('palmRoot',new THREE.Float32BufferAttribute(roots,3));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}
