"""Fit street-facing edges to the same points picked in consecutive panoramas.
Every input row is [camera index, compass bearing, left eave x, right eave x, eave y].
Pixels are measured in a visible 800 by 465 window 10 px from the top left.
Either horizontal position can be null when that end lies outside the frame.
The edge labels follow screen order. Elevations are relative to a level street.
"""
import json, math, sys
import numpy as np
from pathlib import Path
from scipy.optimize import least_squares
from collections import Counter
root=Path(__file__).resolve().parent
F=264.63
CAM_H=2.55
def local(data):
    x0,z0,rad=data["basis"]
    ca,sa=math.cos(rad),math.sin(rad)
    return np.array([[(x-x0)*ca-(z-z0)*sa,(x-x0)*sa+(z-z0)*ca] for x,z,_ in data['stations']])

def fit(data,points,jitter=128):
    coords=local(data)
    index,heading,left,right,y=np.asarray(points,dtype=float).T
    x,z=coords[index.astype(int)].T
    theta=np.deg2rad(heading-245)+data["basis"][2]
    cs=np.cos(theta)
    sn=np.sin(theta)
    # u and d are the image-plane lateral axis and optical axis in the street frame.
    # The derivative of u/d with x has opposite signs on opposite sides of the street.
    side=-np.sign(np.mean(cs))
    n=len(x)
    def project(model):
        center,width,depth,height=model
        dx=center-x[:,None]+np.array([.5,-.5])*width*side
        dz=depth-z[:,None]
        d=dx*sn[:,None]-dz*cs[:,None]
        u=dx*cs[:,None]+dz*sn[:,None]
        return np.c_[410+F*u/d,242.5+F*(CAM_H-height)/d.mean(axis=1)]
    uv=np.stack([left,right,y],axis=1)
    observed=np.isfinite(uv)
    edges=observed[:,:2].ravel()
    if edges.sum()<3 or not observed[:,2].any():
        raise ValueError('Need at least three horizontal picks and one height')
    def linear(uv,cam):
        actualx=cam[:,:,0:1]
        actualz=cam[:,:,1:2]
        a=(uv[:,:,:2]-410)/F
        k=(cs[:,None]-a*sn[:,None])
        q=(sn[:,None]+a*cs[:,None])
        design=np.stack([k,k*np.array([.5,-.5])*side,q],axis=-1)
        target=k*actualx+q*actualz
        a=design.reshape((-1,n*2,3))
        estimate=(np.linalg.pinv(a[:,edges])@target.reshape((-1,n*2,1))[:,edges]).squeeze(-1)
        d=(estimate[:,0,None]-actualx[:,:,0])*sn-(estimate[:,2,None]-actualz[:,:,0])*cs
        h=CAM_H+np.median(((242.5-uv[:,:,2])*d/F)[:,observed[:,2]],axis=1)
        return np.c_[estimate,h]
    cam=coords[index.astype(int)]
    start=linear(uv[None],cam[None])[0]
    result=least_squares(lambda m:(project(m)-uv)[observed],start,loss='soft_l1',f_scale=5)
    # Sensitivity to imperfect camera centres and ambiguous overhangs
    rng=np.random.default_rng(26)
    trials=linear(uv+rng.normal(0,3,(jitter,n,3)),cam+rng.normal(0,.20,(jitter,n,2)))
    offsets=project(result.x)-uv
    return dict(xwhz_key=["centre","width","setback","height"],metres=np.round(result.x,2).tolist(),
                projectedOffsetsPx=np.where(observed,np.round(offsets,1).astype(object),None).tolist(),
                rmsPx=round(float(np.mean(offsets[observed]**2)**.5),2),
                sensitivityMetres=np.round(np.std(trials,axis=0),2).tolist(),
                evaluations=result.nfev,perturbations=jitter)
def main():
    costs=Counter()
    records={}
    for path in sorted((root/'survey').glob('*.json')):
        data=json.loads(path.read_text())
        for label,points in data['facades'].items():
            f=fit(data,points)
            print(label,f['metres'],'RMS px',f['rmsPx'])
            records[path.stem+'/'+label]=f
            costs.update({k:f[k] for k in ['evaluations','perturbations']})
    print(len(records),'fronts',dict(costs))
    (root/'fit-report.json').write_text(json.dumps(records,indent=2))
if __name__=='__main__':main()

