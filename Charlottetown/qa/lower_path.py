"""Check the two concrete edges, saw cut and campus grade below West Wing."""
import json
from pathlib import Path
import subprocess

import numpy as np

from simmons_plaque import observations, campus_drop

ROOT = Path(__file__).resolve().parents[1]


def profiles():
    # Exercise the identical functions used by the slabs and the walk surface.
    script = """
import {readFileSync} from 'node:fs'
import {createRoadGrade} from './src/roadGrade.js'
const grade=JSON.parse(readFileSync('assets/fitzroy-grade.json'))
const {at,floor,lowerAxis,lowerWidth,lowerWalk}=createRoadGrade(grade)
const [x,z,a]=grade.origin,c=Math.cos(a),s=Math.sin(a)
const datum=floor('simmonsLower.js')+1.2
const height=(u,v)=>at(x+c*u+s*v,z-s*u+c*v)-datum
const strip=k=>Array.from({length:385},(_,i)=>{
 const v=320.54+(358.948-320.54)*i/384
 const u=lowerAxis(v)+k*lowerWidth(v)
 return [u,lowerWalk(u,v),v,height(u,v)]
})
const samples=[]
for(let u=223.5;u<=266;u+=.75)for(let v=306;v<=361.5;v+=.75)
 samples.push([u,v,height(u,v)])
console.log(JSON.stringify({lines:[-1,0,1].map(strip),samples}))
"""
    result = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', script], cwd=ROOT))
    grade = json.loads((ROOT / 'assets/fitzroy-grade.json').read_text())
    errors = [h - 2.56 + campus_drop(u, v) - grade['gradient'] * (u - grade['end'])
              for u, v, h in result['samples']]
    assert max(map(abs, errors)) < 1e-5, max(map(abs, errors))
    strips = np.array(result['lines']).transpose(0, 2, 1)
    for x, y, z, soil in strips:
        assert np.max(np.abs(np.diff(y) / np.diff(z))) < .06
        assert min(y-soil) > -.004, min(y-soil)
        assert max(y-soil) < .162, max(y-soil)
    assert np.allclose(strips[2, 0, [0,-1]] - strips[0, 0, [0,-1]], [3.852, 2.45])
    return strips


def project(camera, x, y, z):
    _, u, v, eye, c, s, cp, sp, f, _, _ = camera
    side = (x-u)*c + (z-v)*s
    depth = (x-u)*s - (z-v)*c
    factor = f / (depth*cp + (y-eye)*sp)
    return 410 + side*factor, 242.5 - ((y-eye)*cp-depth*sp)*factor


def check(data, strips):
    # The grass hides the edge in places. Measure distance to the closest
    # projected segment without assigning spurious depths to those picks.
    errors = []
    for line in data['walkEdges']:
        pose = [line['station'], line['heading'], 0, 0, line['zoom'], line['pitch']]
        camera = next(observations(data, [[pose]]))
        x, y, z, _ = strips[line['edge']+1]
        h, v = project(camera, x, y, z)
        px, py = np.array(line['pixels']).T
        dx, dy = px[:, None]-h[:-1], py[:, None]-v[:-1]
        a, b = np.diff(h), np.diff(v)
        t = np.clip((dx*a + dy*b)/(a*a+b*b), 0, 1)
        errors.extend(np.hypot(dx-a*t, dy-b*t).min(axis=1))
    rms = np.sqrt(np.mean(np.square(errors)))
    median = np.median(errors)
    print(f'West Wing lower walk, {len(errors)} samples, {median:.2f} px median, '
          f'{rms:.2f} px RMS, {max(errors):.2f} px maximum')
    assert len(errors) >= 212 and median < 2 and rms < 3.5 and max(errors) < 23
    for corner in data['landing'].values():
        x, y, z, _ = strips[2]
        v = corner['planeZ']
        point = np.interp(v, z, x), np.interp(v, z, y), v
        distances = []
        for camera in observations(data, [corner['observations']]):
            position = project(camera, *point)
            distances.append(np.linalg.norm(np.subtract(position, camera[-2:])))
        print(f'Landing shoulder, {len(distances)} picks, {max(distances):.2f} px maximum')
        assert max(distances) < 8


if __name__ == '__main__':
    check(json.loads((ROOT / 'measurements/simmonsLower.json').read_text()), profiles())
