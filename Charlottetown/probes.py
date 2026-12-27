"""Bake local reflections from model geometry, never from Street View images.

Directions are equirectangular strips. Alpha distinguishes the sky and stores an
coverage-weighted ray distance for parallax correction. A 2-D lookup texture
associates model positions with a nearby strip. No browser readback is used.
"""
from pathlib import Path
import os, json, time, math
import numpy as np
import cv2
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
root=Path(__file__).resolve().parent
cache=Path(os.getenv("SCENE_CACHE",root/'.cache'))
meta=json.loads((cache/'mesh.json').read_text())
raw=np.memmap(cache/'mesh.bin',mode='r',dtype='u1')
start=time.monotonic()
N=sum(b['n'] for b in meta)
V=np.empty((N,3),dtype='f')
color=np.empty_like(V)
T=[]
for b in meta:
    i=b['offset']; p=b['start']; n=b['n']; k=b['k']
    V[i:i+n]=np.frombuffer(raw,dtype='f',count=n*3,offset=p).reshape(-1,3)
    color[i:i+n]=np.frombuffer(raw,dtype='f',count=n*3,offset=p+24*n+4*k).reshape(-1,3)
    if b['m'] in ('grass','lot','washed','chain','cement','road','shade','mark','fallen','street','carproxy','yard','lane') or b['lod']>0:
        continue
    if b['m']=='glass':color[i:i+n]*=.751
    if b['m']=='brick':color[i:i+n]*=[.814,.683,.719]
    ids=np.frombuffer(raw,dtype='i',count=k,offset=p+24*n).reshape(-1,3)+i
    T.append(ids)
assert np.isfinite(color).all()
spray=np.array(json.loads((cache/'foliage.json').read_text()),dtype='f')
spray=spray[spray[:,3]>.173]
unit=np.vstack([np.eye(3),-np.eye(3)]).astype('f')
octa=np.array([[0,1,2],[1,3,2],[3,4,2],[4,0,2],[1,0,5],[3,1,5],[4,3,5],[0,4,5]],dtype='i')
leaves=spray[:,None,:3]+unit[None,:,:]*spray[:,None,3:6]*1.045
idx=(np.arange(len(spray),dtype='i')[:,None,None]*6+N+octa[None,:,:]).reshape(-1,3)
V=np.vstack([V,leaves.reshape(-1,3)])
c=spray[:,6].astype('i')
rgb=(np.column_stack((c>>16,(c>>8)&255,c&255))/255.)**2.2
color=np.vstack([color,np.repeat(rgb*.902,6,axis=0)]).astype('f')
T=np.vstack(T+[idx])
scene=rtcore_scene.EmbreeScene()
mesh=TriangleMesh(scene,V,T)
rng=np.random.default_rng(1247)
cameras=json.loads((root/'cameras.json').read_text())
spots=np.array([[x,1.93,z] for row in cameras.values() for x,z,_ in row],dtype='f')
h,w=116,352
cols=math.ceil(math.sqrt(len(spots)*h/w))
rows=math.ceil(len(spots)/cols)
atlas=np.zeros((rows*h,cols*w,4),dtype='uint8')
# Average several rays in linear light so the glint of a narrow
# object does not fill a whole angular pixel. The final atlas and
# GPU storage stay at the same resolution.
ss=int(os.environ.get('PROBE_SUPERSAMPLE','2'))
if ss<1 or ss>4:
    raise ValueError('PROBE_SUPERSAMPLE must be between 1 and 4')
tw,th=w*ss,h*ss
# Upper ranges are reserved for the procedural sky and lower ones for local ground.
A=((np.arange(tw)+.5)/tw-.5)*math.tau
E=(np.arange(th)+.5)*1.635/th-.543
e,a=np.meshgrid(E,A,indexing='ij')
dirs=np.stack([np.cos(e)*np.sin(a),np.sin(e),-np.cos(e)*np.cos(a)],axis=-1).reshape(-1,3).astype('f')
sun=np.array([-.71,.72,-.38],dtype='f')
for j,eye in enumerate(spots):
    origin=np.broadcast_to(eye[None,:],dirs.shape).copy()
    hits=scene.run(origin,dirs,output=1)
    prim=hits["primID"]
    length=hits['tfar']
    floor=eye[1]/np.maximum(-dirs[:,1],1e-4)
    sky=np.logical_and(np.minimum(length,floor)>185,prim==-1)
    ground=(length>=floor)&(floor<185)
    valid=(~sky)&(~ground)&(prim>=0)
    c=np.full_like(origin,.112)
    c[ground]=np.column_stack([.103+dirs[ground,1]*.036,.097+dirs[ground,1]*.026,.082+dirs[ground,1]*.013])
    n=hits['Ng'][valid]
    n/=np.maximum(.0001,np.linalg.norm(n,axis=-1,keepdims=True))
    n[(n*dirs[valid]).sum(axis=1)>0]*=-1
    diffuse=np.maximum(0,n@sun)
    ids=T[prim[valid],0]
    factor=.426+diffuse*.763
    wood=ids>=N
    factor[wood]*=rng.uniform(.532,1.29,wood.sum())
    c[valid]=color[ids]*factor[:,None]
    alpha=np.clip(np.round((np.log2(1+np.minimum(length,floor)))*4)*7+17,32,254)
    alpha[sky]=0
    c[np.logical_and(sky,~ground)]=.0
    # Directions wrap horizontally inside one camera, never into
    # another tile. Filter coverage and energy together so a ray
    # that sees the sky cannot leave a black edge on a roof.
    hit=(~sky).astype('f')
    data=np.column_stack([c[:,::-1],alpha/255.,hit]).astype('f').reshape(th,tw,5)
    radius=ss*2
    pad=np.concatenate((data[:,-radius:],data,data[:,:radius]),axis=1)
    blur=cv2.GaussianBlur(pad,(2*radius+1,)*2,ss*.542,borderType=cv2.BORDER_REPLICATE)
    filt=blur[:,radius:-radius].reshape(h,ss,w,ss,5).mean(axis=(1,3))
    radiance=filt[:,:,:3]/np.maximum(filt[:,:,4:],.001)
    tile=np.empty((h,w,4),dtype='uint8')
    tile[:,:,:3]=np.rint(np.clip(radiance,0,1)**(1/2.2)*255).astype('uint8')
    # Keep six bits of filtered log distance to compress the alpha plane.
    tile[:,:,3]=np.minimum(255,np.rint(filt[:,:,3]*(255/4))*4).astype('uint8')
    y,x=divmod(j,cols)
    atlas[y*h:y*h+h,x*w:x*w+w]=tile
atlas=cv2.copyMakeBorder(atlas,0,0,0,0,cv2.BORDER_REPLICATE)
cv2.imwrite(str(root/'assets'/'local-light.webp'),atlas,[cv2.IMWRITE_WEBP_QUALITY,82])
(root/'assets'/'reflections.json').write_text(json.dumps(dict(grid=[cols,rows,w,h],positions=spots[:,[0,2]].round(2).astype(float).round(2).tolist()),separators=(',',':')))
print(len(spots),'probes',ss**2,'rays per pixel',atlas.shape[:2],'in',round(time.monotonic()-start,2),'s')
