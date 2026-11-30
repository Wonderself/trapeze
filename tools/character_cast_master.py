"""Authored broad casting fields over CC0 anatomy, never a replacement face topology.
The editable control source is art/characters/casting-master.json. Physical
link lengths, palm sockets, proxy mass points and the lower head seam are fixed.
"""
from pathlib import Path
import json, math
ROOT=Path(__file__).resolve().parent.parent
MASTER=json.loads((ROOT/'art/characters/casting-master.json').read_text())
def smooth(a,b,x):
 t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def gaussian(p,c,r):return math.exp(-.5*sum(((a-b)/s)**2 for a,b,s in zip(p,c,r)))
def head_point(p,character,eyes=None):
 x,y,z=p;out=[x,y,z];fade=smooth(-.205,-.175,y)
 if not fade:return list(p)
 for field in MASTER[character]['head']:
  for side in ([-1,1]if field.get('mirror')else[1]):
   center=list(field['center']);center[0]*=side
   w=gaussian(p,center,field['radius'])*fade;delta=list(field['delta']);delta[0]*=side
   for axis in range(3):out[axis]+=delta[axis]*w
   out[0]+=x*field.get('spreadX',0)*w
 if eyes:
  for eye in eyes:
   w=math.exp(-.5*(((x-eye[0])/.039)**2+((y-eye[1])/.026)**2))*smooth(eye[2]-.012,eye[2]+.020,z)
   out[1]+=(y-eye[1])*(MASTER[character]['eyeAperture']-1)*w
   front=smooth(eye[2]+.004,eye[2]+.019,z);span=math.exp(-.5*((x-eye[0])/.030)**4)
   upper=math.exp(-.5*((y-eye[1]-.010)/.010)**2);lower=math.exp(-.5*((y-eye[1]+.008)/.008)**2)
   out[1]+=(MASTER[character].get('upperLidLift',0)*upper+MASTER[character].get('lowerLidLift',0)*lower)*front*span
 return [round(v,6)for v in out]
def cloth_point(p,character,part,waist_taper=None):
 x,y,z=p;out=[x,y,z];spec=MASTER[character];side=-1 if x<0 else 1
 if part=='top':
  body=math.exp(-.5*(x/.255)**6);front=math.tanh(z/.055)
  waist=math.exp(-.5*((y-.48)/.19)**2)*body
  taper=spec['waistTaper']if waist_taper is None else waist_taper
  out[0]-=side*taper*waist*smooth(.04,.13,abs(x));out[2]-=taper*.55*waist*front
  # Large cloth compression folds anchored to waist and underarm, not a grid.
  folds=0
  for yy,xx,tilt,amp,width in[(.365,.12,.30,.0040,.020),(.438,.16,-.38,.0030,.024),(.70,.19,.48,.0024,.028)]:
   band=math.exp(-.5*(((abs(x)-xx)/.075)**2+((y-yy-tilt*(abs(x)-xx))/width)**2))
   valley=math.exp(-.5*(((abs(x)-xx)/.080)**2+((y-yy-.025-tilt*(abs(x)-xx))/(width*1.2))**2))
   folds+=amp*(band-.50*valley)
  out[2]+=folds*front*body*spec['foldScale']
  # An athletic chest plane is distinct from a uniform inflated shirt shell.
  if character=='marc':out[2]+=spec['chestDrape']*math.exp(-.5*(((abs(x)-.105)/.075)**2+((y-.80)/.095)**2))*max(0,front)*body
  else:out[2]-=.004*math.exp(-.5*(((abs(x)-.095)/.080)**2+((y-.745)/.085)**2))*max(0,front)*body
 elif part=='bottom':
  # Existing topology/UVs; broad folded cloth at the knee and ankle, not tubes.
  front=math.tanh(z/.035);leg=math.exp(-.5*((abs(x)-.108)/.105)**4)
  out[2]+=.0045*(math.exp(-.5*((y+.245)/.023)**2)-.55*math.exp(-.5*((y+.282)/.030)**2))*front*leg
  out[2]+=.0030*math.exp(-.5*((y+.645)/.036)**2)*front*leg
 return [round(v,6)for v in out]

def hair_point(p,character):
    finish=MASTER[character].get('braidFinish')
    if not finish:return p
    blend=smooth(-finish['blendTop'],-finish['blendEnd'],-p[1]);x,y,z=p
    sx=1+(finish['crossScaleX']-1)*blend;sz=1+(finish['crossScaleZ']-1)*blend
    return [round(finish['centerX']+(x-finish['centerX'])*sx,6),y,round(finish['centerZ']+(z-finish['centerZ'])*sz-finish['backClearance']*blend,6)]

def finish_collar(source,character):
    """A sewn inner collar stand, connected to the authentic neckline loop.
    This is real cloth construction/lining, not missing body or a shader mask.
    """
    from collections import Counter,defaultdict
    p=source['positions'];points=[tuple(p[i:i+3])for i in range(0,len(p),3)];weld={};ids=[];represent={}
    for i,point in enumerate(points):
        key=tuple(round(v,6)for v in point)
        if key not in weld:weld[key]=len(weld)
        ids.append(weld[key]);represent[weld[key]]=i
    edges=Counter();direct={}
    for i in range(0,len(source['index']),3):
        tri=source['index'][i:i+3]
        for k in range(3):
            a,b=tri[k],tri[(k+1)%3];key=tuple(sorted((ids[a],ids[b])));edges[key]+=1;direct[key]=(ids[a],ids[b])
    adjacency=defaultdict(set)
    for edge,n in edges.items():
        if n==1:
            a,b=edge;adjacency[a].add(b);adjacency[b].add(a)
    pending=set(adjacency);loops=[]
    while pending:
        start=pending.pop();component={start};stack=[start]
        while stack:
            a=stack.pop()
            for b in adjacency[a]:
                if b in pending:pending.remove(b);component.add(b);stack.append(b)
        coords=[points[represent[i]]for i in component]
        if max(v[1]for v in coords)>1.03 and min(v[1]for v in coords)>.80 and max(abs(v[0])for v in coords)<.16:loops.append(component)
    if not loops:raise ValueError('No authentic neckline loop found')
    loop=min(loops,key=lambda ids:min(points[represent[i]][1]for i in ids));start=min(loop);first=next(iter(adjacency[start]));edge=direct[tuple(sorted((start,first)))];ordered=[edge[0],edge[1]]
    while len(ordered)<len(loop):ordered.append(next(v for v in adjacency[ordered[-1]]if v!=ordered[-2]))
    count=len(ordered);previous=[represent[i]for i in ordered];rx,rz=MASTER[character]['neckRadius'];added=0
    for row in range(1,5):
        t=row/4;ease=t*t*(3-2*t);current=[]
        for welded in ordered:
            original=represent[welded];x,y,z=points[original];angle=math.atan2(x,z+.003)
            activation=smooth(.975,1.025,y)if character=='marc'else 1
            target=[math.sin(angle)*(rx+.002),y+.004*activation,math.cos(angle)*(rz+.002)-.003]
            target=[(a+(b-a)*activation)for a,b in zip([x,y,z],target)]
            # A tiny outward fold defines the turned stand instead of a paper rim.
            n=[math.sin(angle),0,math.cos(angle)];q=[a+(b-a)*ease+n[k]*.0012*math.sin(t*math.pi)*activation for k,(a,b)in enumerate(zip([x,y,z],target))]
            current.append(len(p)//3);p.extend(round(v,6)for v in q);source['uv'].extend(source['uv'][original*2:original*2+2]);source['skinIndex'].extend(source['skinIndex'][original*4:original*4+4]);source['skinWeight'].extend(source['skinWeight'][original*4:original*4+4])
        for i in range(count):
            j=(i+1)%count
            for tri in [[previous[j],previous[i],current[i]],[previous[j],current[i],current[j]]]:
                a,b,c=[p[v*3:v*3+3]for v in tri];u=[b[k]-a[k]for k in range(3)];v=[c[k]-a[k]for k in range(3)];cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
                if sum(v*v for v in cross)>1e-17:source['index'].extend(tri);added+=1
        previous=current
    source['authoredCollarStand']={'nativeLoopVertices':count,'triangles':added,'clearance':.002,'source':'art/characters/casting-master.json'}
