"""Reproject a single rigid rectangle and its post on the Performance Hall lawn."""
from math import cos, radians, sin
from pathlib import Path
import json
import sys

import numpy as np
from scipy.optimize import least_squares

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))
from continuation.review import euston
from tiepoints import campus_drop


def observations(data, groups):
    grade = json.loads((root / 'assets/fitzroy-grade.json').read_text())
    heights = json.loads((root / 'assets/comparison-heights.json').read_text())
    for i, group in enumerate(groups):
        for j, h, px, py, k, p in group:
            x, z, pid = data['stations'][j]
            u, v = euston(x, z)
            # Heights relative to the common campus model floor.
            station = min(grade['end'], max(grade['start'], u))
            eye = (heights.get(pid, 2.55) + 2.56 - campus_drop(u, v)
                   + grade['gradient'] * (station - grade['end']))
            a = radians(h-245) + grade['origin'][2]
            yield (i, u, v, eye, cos(a), sin(a), cos(radians(p)), sin(radians(p)),
                   264.63 * 2**(k-.4), px, py)


def target(i, x, y, z, width, height, yaw, slope):
    if i < 2:
        return x, (4.107, 4.95)[i], z
    m, k = [(0, 1), (0, -1), (-1, 1), (1, 1), (-1, -1), (1, -1)][i-2]
    u, v = width*m/2, height*k/2
    t = -sin(slope)*v
    return x+cos(yaw)*u+sin(yaw)*t, y+cos(slope)*v, z-sin(yaw)*u+cos(yaw)*t


def residual(q, rows):
    errors = []
    for i, u, v, eye, c, s, cp, sp, f, px, py in rows:
        x, y, z = target(i, *q)
        side = (x-u)*c+(z-v)*s
        depth = (x-u)*s-(z-v)*c
        factor = f/(depth*cp+(y-eye)*sp)
        errors.extend([410+side*factor-px, 242.5-((y-eye)*cp-depth*sp)*factor-py])
    return errors


if __name__ == '__main__':
    data = json.loads((root / 'measurements/simmonsBeds.json').read_text())
    suffixes = ('foot', 'neck', 'high edge centre', 'low edge centre',
                'upper left', 'upper right', 'lower left', 'lower right')
    groups = [data['points']['Performance Hall north lawn plaque '+n] for n in suffixes]
    rows = list(observations(data, groups))
    result = least_squares(residual, [189.625, 5.038, 283.977, .402, .41, -.44, .672],
                           args=(rows,), loss='soft_l1', f_scale=2)
    rms = np.sqrt(np.mean(result.fun**2))
    print(f'{len(rows)} picks, RMS per image axis {rms:.3f} px', result.x.round(5))
    assert result.success and rms < 3.1
    np.testing.assert_allclose(result.x, [189.667, 5.044, 283.967, .357, .416, -.4357, .69],
                               atol=.003, rtol=0)


    # All three views of the upper blind share a station. Intersect
    # their bearings with the surveyed sash plane to obtain the hem.
    first = data['wallPicks']['first north upper blind']
    samples = first['observations']
    assert len({j for j, *_ in samples}) == 1
    hits = []
    for _, u, v, eye, c, s, cp, sp, f, px, py in observations(data, [samples]):
        side, rise = px - 410, 242.5 - py
        depth = f*cp - rise*sp
        t = (first['frameX'] - u) / (s*depth + c*side)
        hits.append([eye + t*(f*sp + rise*cp), v + t*(-c*depth + s*side)])
    print('First upper blind on the sash plane (y, z)', np.round(hits, 4))
    assert len(hits) == 3
    np.testing.assert_allclose(hits, [[11.065, 280.79]]*3, atol=.012, rtol=0)
