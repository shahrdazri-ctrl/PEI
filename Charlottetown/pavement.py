"""Generate seamless road wear masks mathematically. R = coarse broken paving,
G = fine cracks, B = stochastic variations in compaction. All lengths in metres."""
from pathlib import Path
from math import pi, sin, cos, floor
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates

size=1536
extent=11.92
random=np.random.default_rng(4572)
n=size
rng=random.uniform
def fractal_image(grid):
    # Interpolate values on a periodic lattice in road space.
    grid=min(n,grid)
    axis=np.linspace(0,grid,n,endpoint=False,dtype=np.float32)
    s=random.normal(size=(grid,grid)).astype(np.float32)
    return map_coordinates(s,np.stack(np.meshgrid(axis,axis)),order=3,mode='grid-wrap')
noise=sum(w*fractal_image(freq) for w,freq in [(1,5),(.667,14),(.55,37),(.37,75),(.29,170),(.236,406),(.18,960),(.08,n)])
base=Image.new('L',(n,n))
cracks=Image.new('L',(n,n))
coarse=ImageDraw.Draw(base)
fine=ImageDraw.Draw(cracks)
def fissure(canvas,x,y,angle,width,length,colour,depth=3,curl=.225):
    dt=1/75
    mx=width*n/extent
    theta=angle
    step=0
    while step<length:
        dl=rng(.8,2.3)*dt
        theta+=(angle-theta)*.093+rng(-curl,curl)
        phi=theta+rng(-.41,.41)
        dx=dl*cos(phi)
        dy=dl*sin(phi)
        w=max(1,round(mx*rng(.68,1.38)*(1-step/length*.805)))
        col=round(colour*rng(.81,1.081))
        xx,yy=x%extent*n/extent,y%extent*n/extent
        for i in ((0,n) if xx<12 else (0,-n) if xx>n-12 else (0,)):
            for j in ((0,n) if yy<12 else (0,-n) if yy>n-12 else (0,)):
                canvas.line((xx+i,yy+j,xx+i+dx*n/extent,yy+j+dy*n/extent),col,w)
        if depth and random.random()<.046:
            phi=theta+rng(.39,1.55)*random.choice([-1,1])
            fissure(canvas,x,y,phi,.62*width,rng(.08,.45)*length,colour*.8,depth-1,curl*1.345)
        step+=dl
        x+=dx
        y+=dy
for j in range(13):
    fissure(fine,rng(0,extent),rng(0,extent),rng(0,2*pi),rng(.008,.027),rng(1.,5.57),rng(164,252))
for j in range(47):
    x,y=rng(0,extent,2)
    for k in range(random.integers(1,7)):
        fissure(coarse,x+rng(-.31,.31),y+rng(-.2,.2),rng(0,2*pi),rng(.013,.054),rng(.37,2.39),rng(171,249),3,.355)
a,b=np.array(base,dtype=np.float32),np.array(cracks,dtype=np.float32)
def blur(z,k):
    return gaussian_filter(z,k,mode='wrap')
p=a*.77+blur(a,1.7)*.516+blur(a,8)*.428
q=b*.8+blur(b,1.09)*.71+blur(b,4)*.47
rgb=np.dstack((p,q,noise*36+128))
mask=Image.fromarray(np.clip(rgb,0,255).astype(np.uint8))
mask.save(Path(__file__).parent/'assets'/'pavement.webp',quality=86,method=6)
