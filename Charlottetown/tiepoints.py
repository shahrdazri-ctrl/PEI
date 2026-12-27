"""Triangulate individual architectural and street details by sight.
Use only hand-picked correspondences from the visible Street View window.
Each observation is [street station index, true bearing, image X, image Y, zoom].
World coordinates here are [right, forward, height], forward along Maloney.
"""
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
import json,sys
root=Path(__file__).resolve().parent
def solve(data, obs):
    pos=np.asarray([data["stations"][o[0]][:2]+[2.55] for o in obs])
    pos[:,1]*=-1
    A=np.radians([o[1]-245 for o in obs])
    F=264.63*np.exp2([o[4]-.4 if len(o)>4 else 0 for o in obs])
    L=np.array([o[2]-410 for o in obs])
    U=np.array([242.5-o[3] for o in obs])
    co=np.cos(A)
    si=np.sin(A)
    ray=np.stack((si*F+co*L,co*F-si*L,U),axis=1)
    ray/=np.linalg.norm(ray,axis=1)[:,None]
    M=np.eye(3)[None]-ray[:,:,None]*ray[:,None,:]
    p0=np.linalg.lstsq(M.sum(axis=0),np.einsum('nij,nj->i',M,pos),rcond=None)[0]
    def cost(q):
        x,s,y=(q[None]-pos).T
        scale=F/(si*x+co*s)
        return np.stack((((co*x-si*s)*scale-L),y*scale-U),axis=1).ravel()
    result=least_squares(cost,p0,loss='soft_l1',f_scale=5)
    q=result.x
    return dict(position=np.round(q,3).tolist(),rmsPowerPx=round(float(np.mean(result.fun**2)**.5),2),offsetsPx=result.fun.round(2).reshape(-1,2).tolist(),evaluations=result.nfev)
def main():
    records={}
    for name in sorted((root/'measurements').glob('*.json')):
        data=json.loads(name.read_text())
        for k,obs in data["points"].items():
            d=solve(data,obs)
            records[name.stem+'/'+k]=d
            print(k,d['position'],d['rmsPowerPx'])
    (root/'tiepoint-report.json').write_text(json.dumps(records,indent=2))
if __name__=='__main__':main()
