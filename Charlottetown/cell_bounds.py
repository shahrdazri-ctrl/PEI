"""Bound local batches from the same transformed vertices as the light bake."""
from pathlib import Path
import json
import numpy as np
root=Path(__file__).resolve().parent

def export_bounds(meta,xyz):
    cells=[]
    for batch in meta:
        n=batch['n']
        start=batch['offset']
        vertices=xyz[start:start+n].astype(np.float64,copy=False)
        c=(vertices.max(axis=0)+vertices.min(axis=0))*.5
        r=np.max(np.linalg.norm(vertices-c,axis=1))
        cells.append([batch['key'],n,*c.tolist(),r])
    (root/'assets'/'cells.json').write_text(json.dumps(cells,separators=(',',':')))

if __name__=='__main__':
    meta=json.loads((root/'.cache'/'mesh.json').read_text())
    raw=np.memmap(root/'.cache'/'mesh.bin',mode='r',dtype='u1')
    xyz=np.empty((sum(o['n'] for o in meta),3),np.float32)
    for item in meta:
        x,n=item['offset'],item['n']
        xyz[x:x+n]=np.frombuffer(raw,dtype='f',offset=item['start'],count=n*3).reshape(-1,3)
    export_bounds(meta,xyz)
