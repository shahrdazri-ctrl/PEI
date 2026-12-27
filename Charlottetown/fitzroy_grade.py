"""Fit relative grade from repeated image heights on east Fitzroy.

Only the direct Street View survey and its existing horizontal triangulation
are used. The unknown absolute height of each feature cancels out between
stations. The camera mast is assumed to stay at the same height above the
road over this short run. Local bumps and movement of the camera contribute
to residuals. This is an estimate of relative grade, not a survey elevation.
"""
import argparse
import csv
import io
import json
import math
from collections import defaultdict
from pathlib import Path

import numpy as np
from scipy.optimize import least_squares

ROOT = Path(__file__).resolve().parent
STRUCTURES = ('BlueRow', 'DoubleDoors', 'Court', 'Cottage', 'Shop',
              'ShopGable', 'Narrow', 'Octagon', 'OctagonSide',
              'Corner', 'CornerPower', 'CornerLanding', 'CornerStairs')
VEHICLES = ('Copper', 'Cross', 'Sedan')
START, END = 188.12, 302.974  # nearest measured road cuts


def read(file):
    return json.loads((ROOT/file).read_text())


def local(row, basis):
    x0, z0, angle = basis
    x, z, _ = row
    c, s = math.cos(angle), math.sin(angle)
    return (x-x0)*c-(z-z0)*s, (x-x0)*s+(z-z0)*c


def observations(files, line, report, links):
    readings = defaultdict(list)
    for suffix in files:
        file = 'fitzroy'+suffix
        source = 'survey/'+file+'.json'
        data = read(source)
        basis = data['basis']
        for name, points in data['facades'].items():
            X, _, Z, _ = report[file+'/'+name]['metres']
            for number, (i, h, _, _, y) in enumerate(points, 1):
                station = data['stations'][i]
                pid = station[2]
                if pid not in line:
                    continue
                x, z = local(station, basis)
                angle = basis[2]+math.radians(h-245)
                depth = (X-x)*math.sin(angle)-(Z-z)*math.cos(angle)
                # survey coordinates are rectified onto a level horizon
                height = (242.5-y)*depth/264.63
                link = links[source, name, str(number)]
                assert link['Street View panorama ID'] == pid
                readings[file, name, pid].append((height, link))
    # A zoom or a second crop from one photo is not a second baseline.
    features = defaultdict(list)
    for (file, name, pid), rows in readings.items():
        y = float(np.median([r[0] for r in rows]))
        example = min(rows, key=lambda r: abs(r[0]-y))[1]
        features[file, name].append((line[pid], y, example, len(rows)))
    return [sorted(a, key=lambda r: r[0]) for a in features.values() if len(a) >= 2]


def pairs(tracks):
    dx, dy, weight = [], [], []
    for track in tracks:
        for i, (a, y, _, _) in enumerate(track):
            for b, z, _, _ in track[i+1:]:
                dx.append(max(START, min(b, END))-max(START, min(a, END)))
                dy.append(z-y)
                weight.append(1/np.sqrt(len(track)-1))
    return np.array(dx), np.array(dy), np.array(weight)


def fit(horizontal, vertical, weights):
    result = least_squares(lambda p: weights*(horizontal*p[0]+vertical),
                           [0.], loss='soft_l1', f_scale=.026)
    assert result.success
    return round(float(result.x[0]), 7)


def evaluate(name, tracks, gradient):
    x, y, _ = pairs(tracks)
    raw = np.median(np.abs(y))
    residual = np.median(np.abs(y+x*gradient))
    print(f'{name} • {len(tracks)} features, {len(x)} pairs, '
          f'median absolute difference {raw:.3f} m to {residual:.3f} m')
    if residual >= raw:
        raise ValueError('No reduction in vertical disagreement for '+name)


def solve():
    street = read('survey/fitzroyCorner.json')
    basis = street['basis']
    line = {s[2]: local(s, basis)[0] for s in street['stations'][2:15]}
    report = read('fit-report.json')
    with (ROOT/'Street-View.csv').open(encoding='utf-8') as f:
        links = {(r['Source file'], r['Subject'], r['View number']): r
                 for r in csv.DictReader(f) if r['Source file'].startswith('survey/fitzroy')}
    fixed = observations(STRUCTURES, line, report, links)
    held = observations(VEHICLES, line, report, links)
    g = fit(*pairs(fixed))
    evaluate('Architecture', fixed, g)
    evaluate('Parked vehicles held out of fit', held, g)
    print(f'{g*100:.3f}% over {END-START:.3f} m, relative change {(END-START)*g:.3f} m')
    table = io.StringIO(newline='')
    out = csv.writer(table)
    out.writerow(['Subject', 'Street View link', 'Model view', 'Source file', 'Fit role',
                  'Street View panorama ID', 'Fitzroy station (m)', 'Image height above camera (m)',
                  'Relative road height (m)', 'Centred residual (m)', 'Crops from this station'])
    for label, tracks in [('Fit', fixed), ('Check', held)]:
        for track in tracks:
            grades = [g*(max(START, min(x, END))-START) for x, *_ in track]
            level = np.median([grade+row[1] for grade, row in zip(grades, track)])
            for (x, y, link, n), z in zip(track, grades):
                out.writerow([link['Subject'], link['Street View link'], link['Model view'],
                              link['Source file'], label, link['Street View panorama ID'],
                              round(x, 3), round(y, 4), round(z, 4), round(z+y-level, 4), n])
    profile = dict(origin=basis, start=START, end=END, gradient=g)
    return {'assets/fitzroy-grade.json':json.dumps(profile, indent=1)+'\n',
            'measurements/fitzroy-grade.csv':table.getvalue()}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for file, data in solve().items():
        path = ROOT / file
        if args.check:
            if path.read_bytes() != data.encode():
                raise SystemExit('Run python3 fitzroy_grade.py to rebuild '+file)
        else:
            path.write_bytes(data.encode())
