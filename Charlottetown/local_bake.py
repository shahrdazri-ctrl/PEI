"""Local dependencies for the offline lighting pass.

The tracer stops at 16 m. Retain raw ground samples and wall values only
outside the union of the old and new geometry bounds plus that distance.
No cache files are required by the viewer.
"""
from pathlib import Path
import json
import os
import zlib
import hashlib
import tempfile
import zipfile

import numpy as np


def angles(x, z):
    """Choose a stable rotation per pixel in world space across atlas resizes."""
    t = x.astype('uint32') * np.uint32(0x9e3779b1) + z.astype('uint32') * np.uint32(0x85ebca6b)
    t ^= t >> 16
    t *= np.uint32(0x7feb352d)
    t ^= t >> 15
    t *= np.uint32(0x846ca68b)
    t ^= t >> 16
    return ((t >> 8).astype('f') * np.float32(2 * np.pi / 16777216))[:, None]


def rotations(key, n):
    """Keep the wall sequence independent of the order of other batches."""
    rng = np.random.default_rng(zlib.crc32(key.encode(), 2612))
    return rng.uniform(0, 2 * np.pi, (n, 1)).astype('f')


def stamp(points, data):
    lo = points.min(axis=0)
    hi = points.max(axis=0)
    return [float(lo[0]), float(lo[2]), float(hi[0]), float(hi[2]),
            hashlib.blake2b(data, digest_size=16).hexdigest()]


def geometry(meta, raw, xyz, receive, leaves):
    result = {}
    for item in meta:
        i, n, start = item['offset'], item['n'], item['start']
        if not receive[i]:
            continue
        block = raw[start:start + n * 24 + item['k'] * 4]
        result[item['key']] = stamp(xyz[i:i+n], block)
    # Leaves in separate cells do not all move when one tree is edited.
    if len(leaves):
        cells = np.floor(leaves[:, 0, [0, 2]] / 32).astype('i')
        code = cells[:, 0].astype('int64') * 4294967296 + cells[:, 1]
        order = np.argsort(code, kind='stable')
        sorted_code = code[order]
        splits = np.flatnonzero(np.diff(sorted_code)) + 1
        for part in np.split(order, splits):
            points = np.ascontiguousarray(leaves[part].reshape(-1, 3))
            result['foliage/' + str(code[part[0]])] = stamp(points, points)
    return result


def changes(before, after, reach):
    dirty = []
    for key in before.keys() | after.keys():
        if after.get(key) != before.get(key):
            for shape in [before.get(key), after.get(key)]:
                if shape is not None:
                    x, z, u, v = shape[:4]
                    dirty.append([x - reach, z - reach, u + reach, v + reach])
    return np.array(dirty, 'f').reshape(-1, 4)


class LightCache:
    def __init__(self, args, meta, raw, xyz, receive, leaves, limit, report):
        self.path = args.cache / f'light-{args.rays}-{args.ground}-{args.ppm}.npz'
        self.report = report
        self.previous = {}
        self.old_values = None
        self.previous_ground = None
        self.areas = geometry(meta, raw, xyz, receive, leaves)
        # Invalidate the entire cache when sampling code or configuration changes.
        source = Path(__file__).read_bytes() + Path(__file__).with_name('bake.py').read_bytes()
        self.version = hashlib.sha256(source).hexdigest()
        self.offsets = {o['key']: [o['offset'], o['n']] for o in meta}
        self.enabled = not args.no_cache and args.only == 'both'
        if self.enabled and not args.fresh and self.path.exists():
            try:
                with np.load(self.path, allow_pickle=False) as data:
                    previous = json.loads(str(data['info']))
                    if previous['version'] == self.version:
                        wall, ground = data['light'], data['ground']
                        if wall.ndim != 1 or ground.ndim != 2:
                            raise ValueError('Invalid sample dimensions')
                        self.old_values = wall
                        self.previous_ground = ground
                        self.previous = previous
            except (ValueError, KeyError, OSError, EOFError, zipfile.BadZipFile) as e:
                report('Ignoring unreadable light cache', str(e))
        # Rays start 38 mm above the surface. Allow extra rounding margin.
        self.dirty = changes(self.previous.get('areas', {}), self.areas, limit + .1)
        self.bounds = None
        self.raw_ground = None

    def copy_walls(self, target, item):
        if self.old_values is None:
            return False
        q = item['key']
        if q not in self.previous['offsets']:
            return False
        a, n = self.previous['offsets'][q]
        if n != item['n'] or a + n > len(self.old_values):
            return False
        x, z, u, v = self.areas[q][:4]
        if len(self.dirty):
            X, Z, U, V = self.dirty.T
            if np.any((x <= U) & (u >= X) & (z <= V) & (v >= Z)):
                return False
        target[item['offset']:item['offset'] + n] = self.old_values[a:a+n]
        return True

    def ground(self, mask, low, ppm):
        # Zero represents an unsampled pixel. Albedo values are at least 56.
        output = np.zeros_like(mask)
        self.bounds = np.rint(low * ppm).astype(int).tolist()
        self.raw_ground = output
        if self.previous_ground is None:
            return output
        dx, dz = np.array(self.previous['bounds']) - self.bounds
        old = self.previous_ground
        h, w = output.shape
        x0, x1 = max(0, dx), min(w, old.shape[1] + dx)
        z0, z1 = max(0, dz), min(h, old.shape[0] + dz)
        if x1 > x0 and z1 > z0:
            output[z0:z1, x0:x1] = old[z0-dz:z1-dz, x0-dx:x1-dx]
        for x, z, u, v in self.dirty:
            l, t = np.floor(([x, z] - low) * ppm).astype(int)
            r, b = np.ceil(([u, v] - low) * ppm).astype(int)
            output[max(0, t):max(0, b), max(0, l):max(0, r)] = 0
        output[mask == 0] = 0
        self.report('ground pixels reused', np.count_nonzero(output))
        return output

    def save(self, light):
        if not self.enabled:
            return
        payload = json.dumps(dict(version=self.version, areas=self.areas,
                                  offsets=self.offsets, bounds=self.bounds))
        # Publish only a complete cache. A cancelled bake leaves the old one intact.
        with tempfile.NamedTemporaryFile(dir=self.path.parent, delete=False) as tmp:
            np.savez(tmp, info=payload, light=light, ground=self.raw_ground)
        os.replace(tmp.name, self.path)
