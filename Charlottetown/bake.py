"""Bake ambient occlusion from the project's own meshes. No web requests.
Usage: node build.js --geometry, then python bake.py, then npm run build.
"""
from pathlib import Path
import os, json, argparse, time
import numpy as np
import cv2
from local_bake import LightCache, rotations, angles
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

root=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('--cache',type=Path,default=root/'.cache')
parser.add_argument('--rays',type=int,default=40)
parser.add_argument('--ground',type=int,default=20)
parser.add_argument('--ppm',type=int,default=6)
parser.add_argument('--only',choices=('ground','walls','both'),default='both')
parser.add_argument('--fresh', action='store_true', help='Rebuild and replace the local sample cache')
parser.add_argument('--no-cache', action='store_true', help='Trace the full scene without reading or writing the cache')
args=parser.parse_args()
if min(args.rays, args.ground, args.ppm) < 1:
    parser.error("Sample counts and resolution must be positive")
clock=time.monotonic()
def report(*a):print(round(time.monotonic()-clock,1),'s',*a,flush=True)
mat0={'grass','road','lot','washed','chain','displayGlass','cement','shade','fallen','mark','lawn','street','yard','lane','tuft','paving'}
meta=json.loads((args.cache/'mesh.json').read_text())
raw=np.memmap(args.cache/'mesh.bin',mode='r',dtype='u1')
N=sum(o['n'] for o in meta)
xyz=np.empty((N,3),np.float32)
normal=np.empty_like(xyz)
receive=np.ones(N,dtype=bool)
tri=[]
for o in meta:
    n=o['n']; k=o['k']; p=o['start']; i=o['offset']
    xyz[i:i+n]=np.frombuffer(raw,dtype='f',offset=p,count=n*3).reshape(-1,3)
    normal[i:i+n]=np.frombuffer(raw,dtype='f',offset=p+12*n,count=n*3).reshape(-1,3)
    if o['m'] in mat0 or o['lod']==2:
        receive[i:i+n]=False
        continue
    idx=np.frombuffer(raw,dtype='i',offset=p+24*n,count=k).reshape(-1,3)+i
    tri.append(idx)
assert np.isfinite(xyz).all()
tri=np.vstack(tri)
# Sky visibility through the canopy. Clusters approximate the opaque core of each leaf spray.
spray=np.array(json.loads((args.cache/'foliage.json').read_text()),dtype='f')
spray=spray[spray[:,3]>.2]
unit=np.vstack([np.eye(3),-np.eye(3)]).astype('f')
octa=np.array([[0,1,2],[1,3,2],[3,4,2],[4,0,2],[1,0,5],[3,1,5],[4,3,5],[0,4,5]],dtype='i')
leaves=spray[:,None,:3]+unit[None,:,:]*spray[:,None,3:6]*.831
leafidx=(np.arange(len(spray),dtype='i')[:,None,None]*6+N+octa[None,:,:]).reshape(-1,3)
V=np.vstack([xyz,leaves.reshape(-1,3)])
T=np.vstack([tri,leafidx])
scene=rtcore_scene.EmbreeScene()
mesh=TriangleMesh(scene,V,T)
report(N,'source vertices',len(T),'triangles with foliage')
def hemi(count):
    # Stratified cosine weighted directions
    f=(np.arange(count)+.5)/count
    a=np.arange(count)*2.3999632
    return np.stack((np.cos(a)*np.sqrt(f), np.sqrt(1-f), np.sin(a)*np.sqrt(f)),axis=-1).astype('f')
reach=16.0
cache=LightCache(args,meta,raw,xyz,receive,leaves,reach,report)
def trace(p,d,limit=reach):
    a=np.full(len(p),limit,dtype='f')
    distances=scene.run(np.ascontiguousarray(p),np.ascontiguousarray(d),dists=a,query='DISTANCE')
    return np.minimum(1,1.25*distances/(4.0+distances))
def albedo(level):
    return (np.clip(.25+.75*level**1.26,.22,1)*255+.5).astype('uint8')

if args.only!='ground':
    light=np.full(N,255,dtype='uint8')
    # Deduplicate and sample each local batch independently. Adding a house
    # cannot change the ray sequence of a distant, unchanged wall.
    count=args.rays
    samples=hemi(count)
    reused=0
    rows=[]
    unique_count=0
    for o in meta:
        i,n=o['offset'],o['n']
        if not receive[i]:
            continue
        if cache.copy_walls(light,o):
            reused+=n
            continue
        row=np.column_stack((np.rint(xyz[i:i+n]*85),np.rint(normal[i:i+n]*40))).astype('i')
        key=np.ascontiguousarray(row).view(np.dtype(('V',row.strides[0]))).ravel()
        _,first,reverse=np.unique(key,return_index=True,return_inverse=True)
        rows.append((i,n,first+i,reverse.reshape(-1),rotations(o['key'],len(first))))
        unique_count+=len(first)
    report('wall vertices reused',reused,'unique samples to trace',unique_count)
    candidates=np.concatenate([r[2] for r in rows]) if rows else []
    phase=np.concatenate([r[4] for r in rows]) if rows else []
    dots=np.zeros(unique_count,dtype='f')
    for j in range(0,len(candidates),4096):
        index=candidates[j:j+4096];points=xyz[index];norm=normal[index].copy()
        norm/=np.maximum(.00001,np.linalg.norm(norm,axis=1,keepdims=True))
        up=np.zeros_like(norm)
        up[:,1]=1
        up[np.abs(norm[:,1])>.93]=[1,0,0]
        tangent=np.cross(up,norm)
        tangent/=np.maximum(.00001,np.linalg.norm(tangent,axis=1,keepdims=True))
        bitangent=np.cross(norm,tangent)
        # Rotate each sequence to reduce low-frequency noise on broad walls.
        angle=phase[j:j+len(index)]
        t=np.cos(angle)*tangent+np.sin(angle)*bitangent
        b=-np.sin(angle)*tangent+np.cos(angle)*bitangent
        basis=np.stack([t,norm,b],axis=1)
        d=(samples@basis).reshape(-1,3)
        p=np.repeat(points+norm*.038,count,axis=0)
        u=trace(p,d)
        # Allow some diffuse bounce from the ground
        u*=np.clip(1.05+d[:,1]*.34,.64,1)
        dots[j:j+len(index)]=u.reshape(-1,count).mean(axis=1)
    k=0
    for i,n,first,reverse,_ in rows:
        light[i:i+n]=albedo(dots[k:k+len(first)][reverse])
        k+=len(first)
    del candidates,phase,rows,dots
    light.tofile(root/'assets'/'ao.bin')
    from cell_bounds import export_bounds
    export_bounds(meta,xyz[:N])
    report('wall AO values',np.percentile(light[receive],[2,25,50,75,98]))
if args.only!='walls':
    ppm=args.ppm
    # Round bounds out to 16 metre blocks.
    pts=V[np.where((V[:,1]>.19)&(V[:,1]<42))][:,[0,2]]
    low=np.floor((pts.min(axis=0)-20)/16)*16
    high=np.ceil((pts.max(axis=0)+20)/16)*16
    W,H=np.rint((high-low)*ppm).astype(int)
    bounds=[float(z) for z in np.r_[low,high-low]]
    mask=np.zeros((H,W),np.uint8)
    uv=np.floor((pts-low)*ppm).astype('i')
    mask[uv[:,1],uv[:,0]]=1
    mask=cv2.dilate(mask,np.ones((23*ppm,23*ppm),np.uint8))
    output=cache.ground(mask,low,ppm)
    rows,columns=np.where((mask!=0)&(output==0))
    ux,uz=np.rint(low*ppm).astype(int)
    s=hemi(args.ground)
    count=len(s)
    report('ground size',W,H,'pixels to trace',len(rows),'samples per pixel',count)
    for j in range(0,len(rows),16384):
        rr,cc=rows[j:j+16384],columns[j:j+16384]
        n=len(rr)
        p=np.column_stack((low[0]+(cc+.5)/ppm,np.full(n,.135),low[1]+(rr+.5)/ppm)).astype('f')
        ang=angles(cc+ux,rr+uz)
        cos=np.cos(ang);sin=np.sin(ang)
        d=np.empty((n,count,3),dtype='f')
        d[:,:,0]=s[:,0]*cos-s[:,2]*sin
        d[:,:,1]=s[:,1]
        d[:,:,2]=s[:,0]*sin+s[:,2]*cos
        value=trace(np.repeat(p,count,axis=0),d.reshape(-1,3)).reshape(-1,count).mean(axis=1)
        output[rr,cc]=albedo(value)
        if j%(16384*64)==0:report(round(100*j/len(rows)),'percent')
    if args.only=='both':
        cache.save(light)
    output[mask==0]=255
    output=cv2.GaussianBlur(output,(7,7),.9)
    cv2.imwrite(str(root/'assets'/'contact.webp'),output,[cv2.IMWRITE_WEBP_QUALITY,91])
    (root/'assets'/'bounds.json').write_text(json.dumps(bounds))
    report('ground extents',bounds)
report('done')

