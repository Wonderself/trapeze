"""Build skin atlases for the authored head and body MakeHuman UVs.

Requires NumPy and Pillow. The two native skin albedos are pinned CC0 assets;
the script verifies their source SHA-256 and downloads only on a cache miss.
Runtime uses only local WebP files. Roughness/pore detail is authored from the
anatomical positions, with no extra light, shadow or geometry baked into it.
"""
from pathlib import Path
import json, hashlib, argparse, urllib.request,struct,zlib,concurrent.futures
import numpy as np
from PIL import Image,ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'game3d/src/data/human-heads.json'
OUT = ROOT / 'game3d/public/textures/characters'
SIZE = 1024
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source-dir', default='/tmp/trapeze-character-sources')
parser.add_argument('--output-dir', type=Path, default=OUT)
parser.add_argument('--character', choices=['marc','claire'])
args = parser.parse_args()
OUT=args.output_dir
source_dir = Path(args.source_dir); source_dir.mkdir(parents=True,exist_ok=True)
SOURCE_SKINS = {
    'marc': ('skin_young_caucasian_male.jpg','39bedb0ed14b1df21812992ee10f276702ef52d3bdc9dd851c717a9ed242f5d3'),
    'claire': ('skin_young_caucasian_female.jpg','5166b8240a52b06dfb7665345978a70393195ef1a19b10abef9940505445534b'),
}
SOURCE_BASE='https://raw.githubusercontent.com/ffunch/vrm-avatar-maker/1435345c66da752e0e7a3b6cbae2c09bb1766c98/web/assets/textures/'
for character,(filename,expected) in SOURCE_SKINS.items():
    file=source_dir/f'{character}-skin-source.jpg'
    if not file.exists():file.write_bytes(urllib.request.urlopen(SOURCE_BASE+filename,timeout=40).read())
    if hashlib.sha256(file.read_bytes()).hexdigest()!=expected:raise SystemExit(f'Skin source checksum mismatch: {character}')
DETAIL=json.loads((ROOT/'docs/HUMAN-SKIN-DETAIL-SOURCES.json').read_text())
def fetch_detail(record):
    file=source_dir/record['filename']
    if not file.exists():
        start=record['offset'];length=record['compressed']+1024
        def piece(bounds):
            a,b=bounds;request=urllib.request.Request(DETAIL['packURL'],headers={'Range':f'bytes={a}-{b}'})
            with urllib.request.urlopen(request,timeout=45) as response:
                if response.status!=206:raise ValueError('Skin source server must honor byte ranges')
                return response.read()
        bounds=[(start+i,min(start+length-1,start+i+524287))for i in range(0,length,524288)]
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:binary=b''.join(pool.map(piece,bounds))
        if binary[:4]!=b'PK\x03\x04':raise ValueError('Pinned skin ZIP entry moved')
        n,e=struct.unpack_from('<HH',binary,26);data=zlib.decompress(binary[30+n+e:30+n+e+record['compressed']],-15)
        if len(data)!=record['uncompressed']or zlib.crc32(data)&0xffffffff!=record['crc']:raise ValueError('Skin ZIP CRC mismatch')
        file.write_bytes(data)
    if hashlib.sha256(file.read_bytes()).hexdigest()!=record['sha256']:raise ValueError('Skin detail SHA-256 mismatch')
    return Image.open(file).convert('RGB').resize((SIZE,SIZE),Image.Resampling.LANCZOS)
detail_images={record['filename']:fetch_detail(record)for record in DETAIL['sourceFiles']}
DATA = json.loads(SOURCE.read_text())
UV = np.array(DATA['uv'], dtype=np.float64).reshape(-1, 2)
TRIANGLES = np.array(DATA['index'], dtype=np.int32).reshape(-1, 3)

def smooth(a, b, value):
    u = np.clip((value-a)/(b-a), 0, 1)
    return u*u*(3-2*u)

def field(x, y, z, frequency, seed):
    # Continuous over the UV seams, because the field lives on the real head.
    q = np.sin((x*12.9898+y*78.233+z*37.719)*frequency+seed)*43758.5453
    return q-np.floor(q)

def raster_positions(positions,coords=UV,triangles=TRIANGLES):
    # Author from the same Float32 coordinates consumed by Three. Text-only
    # lossless serialization may shorten doubles without changing GPU bits.
    positions = np.asarray(positions, dtype=np.float32).astype(np.float64)
    coords = np.asarray(coords, dtype=np.float32).astype(np.float64)
    pos = np.zeros((SIZE, SIZE, 3), np.float32)
    depth = np.full((SIZE, SIZE), -np.inf, np.float32)
    screen = coords * [SIZE-1, -(SIZE-1)] + [0, SIZE-1]
    for ids in triangles:
        a,b,c = screen[ids]
        left,right = max(0,int(np.floor(min(a[0],b[0],c[0])))),min(SIZE-1,int(np.ceil(max(a[0],b[0],c[0]))))
        top,bottom = max(0,int(np.floor(min(a[1],b[1],c[1])))),min(SIZE-1,int(np.ceil(max(a[1],b[1],c[1]))))
        det = (b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(det)<1e-8: continue
        yy,xx = np.mgrid[top:bottom+1,left:right+1]
        u=((b[1]-c[1])*(xx-c[0])+(c[0]-b[0])*(yy-c[1]))/det
        v=((c[1]-a[1])*(xx-c[0])+(a[0]-c[0])*(yy-c[1]))/det
        w=1-u-v
        p=u[...,None]*positions[ids[0]]+v[...,None]*positions[ids[1]]+w[...,None]*positions[ids[2]]
        view=depth[top:bottom+1,left:right+1]
        inside=(u>=-1e-5)&(v>=-1e-5)&(w>=-1e-5)&(p[...,2]>view)
        view[inside]=p[...,2][inside]
        pos[top:bottom+1,left:right+1][inside]=p[inside]
    return pos,np.isfinite(depth)

def pad_edges(array, mask, passes=12):
    # Atlas gutters prevent grey borders when mipmaps/minification cross islands.
    out=array.copy(); known=mask.copy()
    for _ in range(passes):
        total=np.zeros_like(out);count=np.zeros(mask.shape,np.float32)
        for dy,dx in [(-1,0),(1,0),(0,-1),(0,1)]:
            k=np.roll(known,(dy,dx),(0,1));s=np.roll(out,(dy,dx),(0,1))
            if dy<0:k[-1]=False
            if dy>0:k[0]=False
            if dx<0:k[:,-1]=False
            if dx>0:k[:,0]=False
            total+=s*k[...,None] if out.ndim==3 else s*k
            count+=k
        add=(~known)&(count>0)
        out[add]=total[add]/count[add,None] if out.ndim==3 else total[add]/count[add]
        known|=add
    return out

OUT.mkdir(parents=True,exist_ok=True)
report={'authoring':'Native CC0 head and authored-body UV albedo; filtered CC0 normal/specular detail and authored regional roughness. Body coverage follows the selected exported geometry.','nativeSources':{k:{'url':SOURCE_BASE+v[0],'sha256':v[1]}for k,v in SOURCE_SKINS.items()},'detailSources':DETAIL,'skinTones':{},'size':SIZE,'headsSHA256':hashlib.sha256(SOURCE.read_bytes()).hexdigest(),'maps':{}}
wardrobe_path=ROOT/'art/characters/native/legacy-wardrobe.json'
wardrobe=json.loads(wardrobe_path.read_text())if wardrobe_path.exists()else None
authored_path=ROOT/'game3d/src/data/human-sport.json'
authored_body=json.loads(authored_path.read_text())if authored_path.exists()else {'characters':{}}
report['bodyGeometrySources']={}
report['attributePrecision']='Float32 GPU coordinates, promoted to Float64 for deterministic CPU raster arithmetic'
for character, reference in [('marc',[201,155,121]),('claire',[217,180,151])]:
    if args.character and character!=args.character:continue
    head=DATA['heads'][character];pos,mask=raster_positions(np.array(head['positions']).reshape(-1,3))
    x,y,z=pos.transpose(2,0,1);male=character=='marc';mouth=head['landmarks']['mouth'][1]
    gauss=lambda cx,cy,sx,sy:np.exp(-.5*(((x-cx)/sx)**2+((y-cy)/sy)**2))
    front=smooth(.02,.12,z);neck=smooth(-.235,-.18,y)
    cheek=(gauss(-.090,mouth+.075,.043,.035)+gauss(.090,mouth+.075,.043,.035))*front
    nose=gauss(0,head['landmarks']['noseTip'][1],.029,.042)*front
    ear=np.exp(-.5*((np.abs(x)-.162)/.022)**2)*gauss(0,-.02,1,.065)*(1-smooth(.075,.13,z))
    under=(gauss(-.060,.013,.036,.016)+gauss(.060,.013,.036,.016))*front
    forehead=gauss(0,.137,.105,.052)*front
    inner=(gauss(-.030,.034,.011,.009)+gauss(.030,.034,.011,.009))*front
    chin=gauss(0,mouth-.057,.047,.027)*front
    width=1-smooth(.043,.061,np.abs(x))
    cupid=.003*np.exp(-(x/.011)**2)-.003*np.exp(-((np.abs(x)-.020)/.013)**2)
    upper=np.exp(-.5*((y-(mouth+.005+cupid))/.0045)**2)*width
    lower=np.exp(-.5*((y-(mouth-.009+.004*(x/.05)**2))/.006)**2)*width
    lip=np.clip(upper+lower,0,1)*front*smooth(head['landmarks']['mouth'][2]-.038,head['landmarks']['mouth'][2]-.012,z)
    colour=np.zeros((SIZE,SIZE,3),np.float32);colour[:]=np.array(reference)*.989
    colour+=cheek[...,None]*[8.0,-1.7,-1.3]+nose[...,None]*[8,-2.2,-1.8]
    colour+=ear[...,None]*[8,-2.5,-3.5]+inner[...,None]*[6,-2.2,-1.5]
    colour+=forehead[...,None]*[2.2,.8,-.8]+under[...,None]*[-4.0,-3.2,.4]+chin[...,None]*[2,-.7,-.5]
    pigment=np.sin(x*107+y*83+np.sin(z*59))*.55+np.sin(x*49-y*131+z*97)*.28+np.sin(x*233+y*171)*.17
    colour+=pigment[...,None]*np.array([1.8,1.3,1.1])*neck[...,None]
    beard=np.zeros_like(x)
    if male:
        beard=(1-smooth(mouth+.026,mouth+.062,y))*smooth(-.235,-.18,y)*(1-smooth(.105,.150,np.abs(x)))*front*(1-lip*.9)
        colour+=beard[...,None]*[-5.2,-3.1,-.6]
        stubble=(field(x,y,z,590,37)>.91)*beard
        colour-=stubble[...,None]*[2.2,1.8,1.2]
    lipcolour=np.array(reference)*([.99,.72,.76] if male else [1.01,.72,.78])
    colour=colour*(1-lip[...,None]*.82)+lipcolour*lip[...,None]*.82
    # Sparse low-contrast pigment variation, much smaller than facial landmarks.
    fine=field(x,y,z,930,71)
    freckles=smooth(.985,1,fine)*cheek*(.45 if male else .75)
    colour-=freckles[...,None]*[8,9,7]
    pores=field(x,y,z,1610,13);pores=np.maximum(0,(pores-.68)/.32)**3
    colour-=pores[...,None]*.65
    rough=np.full((SIZE,SIZE),.575,np.float32)-forehead*.090-nose*.125-lip*.19+beard*.035+pigment*.008
    rough=np.clip(rough,.34,.64)
    # Pore and lip microrelief only; anatomical creases remain real geometry.
    height=.5-pores*.012+(fine-.5)*.003
    height+=lip*np.sin(x*1600+y*230)*.0025
    height=pad_edges(height,mask)
    gy,gx=np.gradient(height);normal=np.stack((-gx*1.5,gy*1.5,np.ones_like(gx)),axis=-1)
    normal/=np.linalg.norm(normal,axis=-1)[...,None]
    normal=np.clip((normal*.5+.5)*255,0,255).astype('uint8')
    normal[~mask]=[128,128,255]
    albedo=np.clip(pad_edges(colour,mask),0,255).astype('uint8')
    # Empty portions are neutral matching skin, not white/black UV leaks.
    albedo[~mask]=np.array(reference)*.989
    albedo=pad_edges(albedo.astype(np.float32),mask).astype('uint8')
    rough=(pad_edges(rough,mask)*255).astype('uint8')
    # Keep native pigment in the head and the actual exported skin UVs.
    # A newly authored body can expose areas absent from the old garment mask;
    # re-bake its coverage from that geometry, never stretch an old crop over it.
    native=np.array(Image.open(source_dir/f'{character}-skin-source.jpg').convert('RGB').resize((SIZE,SIZE),Image.Resampling.LANCZOS))
    headmask=mask&(y>=-.35)
    coverage=headmask.copy()
    actor=authored_body.get('characters',{}).get(character)
    if actor or wardrobe:
        chest=actor['chest'] if actor else wardrobe['characters'][character]['chest']
        geometry_path=authored_path if actor else wardrobe_path
        report['bodyGeometrySources'][character]={'file':str(geometry_path.relative_to(ROOT)),
            'sha256':hashlib.sha256(geometry_path.read_bytes()).hexdigest(),'authoredFullGeometry':bool(actor)}
        exposed=chest.get('visibleIndex',chest['index'])
        _,chestmask=raster_positions(np.array(chest['positions']).reshape(-1,3),np.array(chest['uv']).reshape(-1,2),np.array(exposed).reshape(-1,3));coverage|=chestmask
    neckring=headmask&(np.abs(y+.23)<.014)&(z>.015)
    tone=np.median(native[neckring],axis=0).astype('uint8') if np.any(neckring) else np.array(reference,dtype='uint8')
    report['skinTones'][character]=[int(v)for v in tone]
    albedo=np.where(coverage[...,None],native,tone).astype(np.float32)
    # Subdue the legacy diffuse's unusually red orbital rim without painting
    # illumination or erasing its real eyelid structure. Preserve local value.
    orbit=np.zeros_like(x)
    for key in ['leftEyeCenter','rightEyeCenter']:
        eye=head['landmarks'][key]
        orbit=np.maximum(orbit,np.exp(-.5*(((x-eye[0])/.043)**2+((y-eye[1])/.024)**2))*smooth(eye[2]-.012,eye[2]+.024,z))
    excess=np.maximum(0,albedo[...,0]-(albedo[...,1]+albedo[...,2])*.5-27)
    amount=orbit*excess*.24
    albedo[...,0]-=amount*.65;albedo[...,1]+=amount*.32;albedo[...,2]+=amount*.33
    albedo=pad_edges(albedo,coverage).astype('uint8')
    # The shared native UVs allow real authored fine skin relief. Remove broad
    # mole/painted crease shapes, then add restrained detail; female strength is
    # lower. This is not a new scan or a displacement of the anatomical head.
    original=np.array(detail_images['Aksel_Skin_NRM.png']).astype(np.float32)/127.5-1
    low=np.array(detail_images['Aksel_Skin_NRM.png'].filter(ImageFilter.GaussianBlur(3))).astype(np.float32)/127.5-1
    detail=(original[...,:2]-low[...,:2])*(.68 if male else .30)+original[...,:2]*(.10 if male else .035)
    detail=np.clip(detail,-.21,.21)
    authored_normal=np.stack((detail[...,0],detail[...,1],np.ones_like(x)),axis=-1);authored_normal/=np.linalg.norm(authored_normal,axis=-1)[...,None]
    normal=np.clip((authored_normal*.5+.5)*255,0,255).astype('uint8');normal[~coverage]=[128,128,255];normal=pad_edges(normal.astype(np.float32),coverage).astype('uint8')
    spec=np.array(detail_images['Aksel_Skin_SPEC.png']).astype(np.float32).mean(axis=-1)/255
    rough=np.clip(rough.astype(np.float32)/255-(spec-.5)*(.12 if male else .045),.34,.68)
    rough=(pad_edges(rough,coverage)*255).astype('uint8')
    colourfile=OUT/f'{character}-face-color.webp';surfacefile=OUT/f'{character}-face-surface.webp'
    # Share one RGBA upload: tangent normal in RGB, perceptual roughness in A.
    # The material reads roughness from alpha instead of the standard green.
    surface=np.concatenate((normal,rough[...,None]),axis=-1)
    # Two-code-value precision is well below the restrained normal amplitude
    # and avoids shipping high-entropy subvisual noise. The WebP remains lossless.
    surface=np.clip(np.rint(surface.astype(np.float32)/2)*2,0,255).astype('uint8')
    Image.fromarray(albedo).save(colourfile,quality=96,method=6)
    Image.fromarray(surface).save(surfacefile,lossless=True,method=6)
    for f in [colourfile,surfacefile]:report['maps'][f.name]={'bytes':f.stat().st_size,'sha256':hashlib.sha256(f.read_bytes()).hexdigest()}
# Hair assets are prepared by prepare_character_hair.py, with their own pinned
# CC0 provenance. Include their actual public hashes when already available.
for character in ['marc','claire']:
    file=OUT/f'{character}-hair.webp'
    if file.exists():report['maps'][file.name]={'bytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest()}
for key in['marc-top','marc-bottom','claire-top','claire-bottom']:
    file=OUT/f'{key}.webp'
    if file.exists():report['maps'][file.name]={'bytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest()}
report['runtimeAssetCount']=len(report['maps'])
report['expectedCompleteRuntimeAssetCount']=10
(OUT/'atlas-provenance.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
