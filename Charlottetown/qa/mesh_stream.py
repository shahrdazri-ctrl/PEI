"""Compare original and regrouped bake streams, independent of vertex and cell order.

Pass two paths such as previous/mesh and .cache/mesh, excluding .json/.bin.
All three corners must match, including winding, normal, tint, LOD and
storefront variant. Sorting keeps multiplicities and avoids numeric tolerances.
"""
from collections import defaultdict
import json
from pathlib import Path
import sys
import numpy as np


class Stream:
    def __init__(self, path):
        self.raw = np.memmap(path+'.bin', dtype=np.uint8, mode='r')
        self.by_surface = defaultdict(list)
        self.n = self.t = 0
        self.dimensions = []
        for b in json.loads(Path(path+'.json').read_text()):
            name = b['key'].split('_', 2)[2]
            assert name.startswith(f"{b['m']}_{b['lod']}_")
            p = b['start']
            n, k = b['n'], b['k']
            xyz = np.frombuffer(self.raw, 'f', 3*n, p).reshape(-1, 3)
            normal = np.frombuffer(self.raw, 'f', 3*n, p+12*n).reshape(-1, 3)
            ix = np.frombuffer(self.raw, 'I', k, p+24*n)
            tint = np.frombuffer(self.raw, 'f', 3*n, p+24*n+4*k).reshape(-1, 3)
            assert k % 3 == 0 and ix.max() < n
            ext = np.ptp(xyz, axis=0)
            self.dimensions.append((max(ext[0], ext[2]), b['key'], n))
            self.by_surface[name].append((xyz, normal, ix, tint))
            self.n += n
            self.t += k//3
        print(path, self.n, 'vertices,', self.t, 'triangles,', len(self.dimensions), 'groups,',
              sum(w > 150 for w, *_ in self.dimensions), 'over 150 m')
        for w, key, n in sorted(self.dimensions, reverse=True)[:10]:
            print(f' {w:7.2f} m {key:33s} {n:7d} vertices')

    def packets(self, name, vertices):
        src = self.by_surface[name]
        n = sum(len(v) if vertices else len(ix) for v, _, ix, _ in src)
        full = np.empty((n, 9), np.float32)
        i = 0
        for xyz, normal, ix, tint in src:
            q = np.column_stack((xyz, normal, tint))
            if not vertices:
                q = q[ix]
            full[i:i+len(q)] = q
            i += len(q)
        raw = full.view('V36') if vertices else full.reshape(-1, 27).view('V108')
        raw = raw.ravel()
        raw.sort()
        return raw


if len(sys.argv) != 3:
    raise SystemExit('Usage: python3 qa/mesh_stream.py previous/mesh .cache/mesh')

a, b = map(Stream, sys.argv[1:])
assert a.n == b.n and a.t == b.t
assert a.by_surface.keys() == b.by_surface.keys()
for vertices in (False, True):
    for name in a.by_surface:
        assert np.array_equal(a.packets(name, vertices), b.packets(name, vertices)), name
    print('Identical', 'vertices' if vertices else 'ordered triangles', 'in', len(a.by_surface), 'surface groups')
