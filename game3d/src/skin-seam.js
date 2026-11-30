// A UV/Float32 split can straddle a rounded grid cell while remaining less than
// two micrometres from its partner. The grid accelerates a geometric test; it
// must never replace that test. Bounding rejection keeps full-body setup cheap.
export function createPointMatcher(entries,getPoint=entry=>entry.point,{tolerance=2e-6,cellSize=1e-4}={}){
  if(!(tolerance>0&&cellSize>tolerance*2))throw Error('Invalid seam search scale');
  const cells=new Map(),lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],limit=tolerance*tolerance;
  const key=(x,y,z)=>`${x},${y},${z}`;
  for(const entry of entries){
    const p=getPoint(entry),v=[p.x,p.y,p.z];
    if(!v.every(Number.isFinite))throw Error('Non-finite seam position');
    for(let axis=0;axis<3;axis++){lo[axis]=Math.min(lo[axis],v[axis]);hi[axis]=Math.max(hi[axis],v[axis]);}
    const k=key(...v.map(value=>Math.round(value/cellSize)));
    if(!cells.has(k))cells.set(k,[]);cells.get(k).push({entry,p});
  }
  const search=(bucket,p)=>bucket?.find(item=>(item.p.x-p.x)**2+(item.p.y-p.y)**2+(item.p.z-p.z)**2<limit)?.entry;
  return p=>{
    if(p.x<lo[0]-tolerance||p.x>hi[0]+tolerance||p.y<lo[1]-tolerance||p.y>hi[1]+tolerance||p.z<lo[2]-tolerance||p.z>hi[2]+tolerance)return;
    const x=Math.round(p.x/cellSize),y=Math.round(p.y/cellSize),z=Math.round(p.z/cellSize),direct=search(cells.get(key(x,y,z)),p);
    if(direct)return direct;
    for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++){
      if(dx===0&&dy===0&&dz===0)continue;
      const found=search(cells.get(key(x+dx,y+dy,z+dz)),p);if(found)return found;
    }
  };
}
