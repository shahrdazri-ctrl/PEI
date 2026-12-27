"""Compare incremental light to full traces after localized geometry edits."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

import numpy as np


project = Path(__file__).resolve().parents[1]


def scene(folder, case):
    # Independent surfaces on both sides of the origin. Moving a screen near
    # one of them should affect that surface but leave the other one alone.
    features = [('west', -70, 0), ('east', 60, 0), ('control', 0, 50)]
    if case == 1:
        features.insert(0, ('screen', 60, 2))
    elif case == 2:
        features.append(('screen', -70, 2))
    elif case == 3:
        features.append(('distant', 130, 1))
    vertices = 0
    batches = []
    with (folder / 'mesh.bin').open('wb') as file:
        for key, x, z in features:
            points = np.array([[x-4, .16, z], [x+4, .16, z], [x+4, 8, z], [x-4, 8, z]], 'f')
            normals = np.tile(np.array([0, 0, 1], 'f'), (4, 1))
            indices = np.array([0, 1, 2, 0, 2, 3], 'i')
            batches.append(dict(key=key, m='plain', n=4, k=6, lod=0, offset=vertices, start=file.tell()))
            for array in (points, normals, indices):
                file.write(array.tobytes())
            vertices += len(points)
    (folder / 'mesh.json').write_text(json.dumps(batches))
    canopy = [[4, 6, 4, 1, 1, 1, 0]]
    if case == 4:
        canopy.append([61, 5, 2, 3, 4, 3, 0])
    (folder / 'foliage.json').write_text(json.dumps(canopy))


def render(work, *options):
    proc = subprocess.run([sys.executable, 'bake.py', '--rays', '32', '--ground', '12',
                           '--ppm', '2', *options], cwd=work, text=True, stdout=subprocess.PIPE, check=True)
    return {f.name: f.read_bytes() for f in (work / 'assets').iterdir()}, proc.stdout


def main():
    with tempfile.TemporaryDirectory() as scratch:
        folder = Path(scratch)
        for name in ('bake.py', 'cell_bounds.py', 'local_bake.py'):
            shutil.copy(project / name, folder / name)
        cache = folder / '.cache'
        cache.mkdir()
        (folder / 'assets').mkdir()
        scene(cache, 0)
        original, _ = render(folder, '--fresh')
        for case in (0, 1, 2, 3, 4, 0):
            scene(cache, case)
            copied, log = render(folder)
            full, _ = render(folder, '--no-cache')
            assert copied.keys() == full.keys()
            for name in full:
                assert copied[name] == full[name], (name, case)
            assert 'wall vertices reused 0 ' not in log and 'ground pixels reused 0\n' not in log, log
            if case == 0:
                assert copied == original
            if case == 4:
                assert copied['contact.webp'] != original['contact.webp']
        print('Lighting matches a full bake for unchanged, added, moved and removed geometry, atlas resizing and foliage.')


if __name__ == '__main__':
    main()
