"""Check the drop between the Kent light well and the transformer pole.

A cable has no common points along its length in two photographs. Pick
an image column and compare the height where the projected line crosses
it. The lower pair is the reliable line. The thinner upper line is an
estimate. Run from Charlottetown after comparison_heights.py.
"""
import json
import math
from pathlib import Path
import sys
import numpy as np
from scipy.optimize import least_squares

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))
from tiepoints import campus_drop


def read(path):
    return json.loads((root / path).read_text())


def fit():
    data = read('measurements/simmonsWell.json')
    heights = read('assets/comparison-heights.json')
    grade = read('assets/fitzroy-grade.json')
    x0, z0, angle = grade['origin']
    c, s = math.cos(angle), math.sin(angle)
    # Trace rows are [station, heading, zoom, pitch, [[pixel x, y], ...]].
    views = []
    for j, heading, zoom, pitch, picks in data['cable']:
        x, z, pid = data['stations'][j]
        u = (x-x0)*c - (z-z0)*s
        v = (x-x0)*s + (z-z0)*c
        run = min(grade['end'], max(grade['start'], u)) - grade['end']
        eye = 2.56 + grade['gradient']*run - campus_drop(u, v) + heights.get(pid, 2.55)
        focal = 264.63 * 2**(zoom-.4)
        h, p = math.radians(heading-245) + angle, math.radians(pitch)
        views.append((u, v, eye, focal, math.sin(h), math.cos(h),
                      math.sin(p), math.cos(p), np.array(picks).T))
    # Same nine spans and sine curve as serviceLine in streetscape.js.
    t = np.linspace(0, 1, 10)
    x = 197.071 + (183.51-197.071)*t
    z = 268.068 + (253.85-268.068)*t

    def residual(params):
        sag, start, end = params
        y = start + (end-start)*t - sag*np.sin(np.pi*t)
        error = []
        for u, v, eye, f, sh, ch, sp, cp, (a, b) in views:
            depth = sh*(x-u) + ch*(v-z)
            scale = f / (depth*cp + (y-eye)*sp)
            ix = 410 + (ch*(x-u) - sh*(v-z))*scale
            iy = 242.5 - ((y-eye)*cp - depth*sp)*scale
            assert np.all(np.diff(ix) > 0) and ix[0] <= a.min() and a.max() <= ix[-1]
            error.extend(np.interp(a, ix, iy) - b)
        return np.array(error)

    result = least_squares(residual, [.4, 10, 9], loss='soft_l1', f_scale=4)
    model = [.954, 10.118, 8.834]
    assert result.success and max(abs(result.x-model)) < .03
    errors = abs(residual(model))
    print(len(views), 'views,', len(errors), 'cable picks, fitted sag and ends',
          result.x.round(3), 'median vertical error', round(float(np.median(errors)), 2),
          'px, max', round(float(errors.max()), 2))
    assert np.median(errors) < 3 and errors.max() < 7


if __name__ == '__main__':
    fit()
