"""Check the Summer/Upper Prince field points in their original camera views.

The independent tiepoint report keeps the published camera positions. This
second fit shares one small position and aim correction per panorama. The
car roof camera changed height across the two runs and the grade here is
only approximate. Never apply these nuisance parameters to other streets.
"""
from argparse import ArgumentParser
from math import cos, sin
from pathlib import Path
import json
import sys

import numpy as np
from scipy.optimize import least_squares

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))
from tiepoints import solve


def refine(points, stations):
    # Internally use Three (X, Z, Y) so the sign of image depth matches
    # scene.js. The stored tiepoint convention is (X, -Z, Y).
    grid = np.array([row[:2] + [2.55, 0., 0.] for row in stations])
    observations, initial = [], []
    for i, (name, rows) in enumerate(points.items()):
        if len({r[0] for r in rows}) < 2:
            raise ValueError('Only one station at ' + name)
        if len({(r[0], r[1], r[4], r[5]) for r in rows}) != len(rows):
            raise ValueError('Two observations in one frame at ' + name)
        observations.extend([i, *r] for r in rows)
        x, mz, y = solve(dict(stations=stations), rows)['position']
        initial.extend([x, -mz, y])

    site, camera, heading, left, top, zoom, pitch = np.array(observations).T
    site = site.astype(int)
    camera = camera.astype(int)
    f = 264.63 * np.exp2(zoom - .4)
    weight = (640/f)**.65
    k = len(initial)
    n = len(stations)
    prior = 4 / np.array([.52, .52, .151, .67, .33])
    centre = np.array([35., 35., 48., 13., 20.])
    # Keep the local coordinate system tied to the published network.
    # Weight longer lenses less during adjustment. Report unweighted
    # residuals in the original 820 x 485 pixel notebook afterwards.
    def projection(q):
        delta = q[k:].reshape(n, 5)
        X, Z, Y, H, P = (grid + delta)[camera].T
        x, z, y = q[:k].reshape(-1, 3)[site].T
        a, b = np.deg2rad(heading - 245 + H), np.deg2rad(pitch + P)
        sa, ca = np.sin(a), np.cos(a)
        sb, cb = np.sin(b), np.cos(b)
        along = sa*(x-X) - ca*(z-Z)
        across = ca*(x-X) + sa*(z-Z)
        depth = cb*along + sb*(y-Y)
        up = cb*(y-Y) - sb*along
        return delta, sa, ca, sb, cb, along, across, depth, up

    def residual(q, raw=False):
        delta, _, _, _, _, _, across, depth, up = projection(q)
        error = np.column_stack((410 + f*across/depth - left,
                                 242.5 - f*up/depth - top))
        if raw:
            if np.min(depth) <= 0:
                raise ValueError('Control point behind camera')
            return error
        return np.r_[(error*weight[:, None]).ravel(), (delta*prior).ravel(),
                     delta.mean(axis=0)*centre]

    def jacobian(q):
        # A pick couples only its landmark and its camera. Differentiate
        # the perspective divide directly instead of reprojecting every
        # pick once for each unknown.
        _, sa, ca, sb, cb, L, U, D, V = projection(q)
        scale = f*weight/D
        rows = 2*np.arange(len(site))
        J = np.zeros((2*len(site)+5*n+5, k+5*n))
        ax = -scale*cb*U/D
        ay = scale*(sb+cb*V/D)
        for j, (h, v) in enumerate(((ax*sa+scale*ca, ay*sa),
                                     (-ax*ca+scale*sa, -ay*ca),
                                     (-scale*sb*U/D, scale*(sb*V/D-cb)))):
            J[rows, 3*site+j] = h
            J[rows+1, 3*site+j] = v
            J[rows, k+5*camera+j] = -h
            J[rows+1, k+5*camera+j] = -v
        J[rows, k+5*camera+3] = np.deg2rad(ax*U-scale*L)
        J[rows+1, k+5*camera+3] = np.deg2rad(ay*U)
        J[rows, k+5*camera+4] = np.deg2rad(-scale*U*V/D)
        J[rows+1, k+5*camera+4] = np.deg2rad(scale*(D+V*V/D))
        cols = np.arange(n*5)
        J[len(rows)*2+cols, k+cols] = prior[cols%5]
        J[-5+cols%5, k+cols] = centre[cols%5]/n
        return J

    fit = least_squares(residual, np.r_[initial, np.zeros(n*5)], jac=jacobian,
                        loss='soft_l1', f_scale=3, max_nfev=65)
    if not fit.success:
        raise RuntimeError(fit.message)
    offsets = residual(fit.x, raw=True)
    return (fit.x[:k].reshape(-1, 3), fit.x[k:].reshape(n, 5),
            [offsets[site == i] for i in range(len(points))])


def local(positions):
    x, z, y = positions.T
    c, s = cos(-.01), sin(-.01)
    return np.column_stack((c*(x-283.12)-s*(z-401.31), y,
                            s*(x-283.12)+c*(z-401.31)))


def project_wall(rays, stations, offsets, normal, distance, label, verbose):
    """Resolve points visible at just one station on an independently fitted plane."""
    result = {}
    for name, obs in rays.items():
        xyz = []
        assert len({o[0] for o in obs}) == 1
        for j, heading, px, py, zoom, pitch in obs:
            a, b, h, dh, dp = offsets[j] + np.array(stations[j][:2] + [2.55, 0., 0.])
            eye = local(np.array([[a, b, h]]))[0]
            alpha, beta = np.deg2rad([heading - 245 + dh, pitch + dp])
            f = 264.63 * 2**(zoom-.4)
            right, up = (px-410)/f, (242.5-py)/f
            along = cos(beta)-up*sin(beta)
            # Rotate the world ray to Upper Prince in the horizontal plane.
            dx = sin(alpha)*along + cos(alpha)*right
            dz = -cos(alpha)*along + sin(alpha)*right
            ray = np.array([cos(-.01)*dx-sin(-.01)*dz, sin(beta)+up*cos(beta),
                            sin(-.01)*dx+cos(-.01)*dz])
            t = (distance-normal @ eye)/(normal @ ray)
            assert t > 0
            xyz.append(eye+t*ray)
        result[name] = np.median(xyz, axis=0)
        if verbose:
            print('Projected on', label, result[name].round(3), name)
    return result


def sunroom(rays, stations, offsets, points, verbose):
    """Intersect one-camera picks with the sunroom end wall.

    The left roof eave and spring point bound the expected plane.
    These observations do not independently determine wall depth.
    """
    x = (points['Sage garden ridge left'][0] + .15)
    assert len({o[0] for v in rays.values() for o in v}) == 1
    result = project_wall(rays, stations, offsets, np.array([1., 0., 0.]), x, 'garden end', verbose)
    left, right = result['first side glazing crown'], result['second side glazing crown']
    assert 2.65 < right[2]-left[2] < 3.27
    assert abs(left[1]-right[1]) < .11
    for side in ['first', 'second']:
        width = result[side+' side right spring'][2]-result[side+' side left spring'][2]
        assert 1.54 < width < 2.17
def check_hall(data, stations, offsets, points, verbose):
    # The fourth basement sill and the two last pairs in back are
    # occluded at the second Summer station. Do not triangulate these
    # against another zoom from the same panorama.
    along = np.array([cos(.017), 0., sin(.017)])
    outward = np.array([-sin(.017), 0., cos(.017)])
    depth = np.median([outward @ points[f'Rear pair {k} head {side}']
                       for k in range(1, 5) for side in ['left', 'right']])
    back = project_wall(data['rearPlane'], stations, offsets, outward, depth, 'rear wall', verbose)
    end = project_wall(data['endPlane'], stations, offsets, along,
                       along @ points['Hall foot of far corner'], 'end wall', verbose)
    print(len(back), 'rear-wall and', len(end), 'end-wall projections from single stations')
    assert len(back) == 15 and len(end) == 3
    assert .82 < end['End landing edge'][1] < 1.6
    rear = points | back
    columns = []
    for k in range(1, 7):
        left, right = (rear[f'Rear pair {k} head {side}'] for side in ['left', 'right'])
        assert .75 < along @ (left-right) < 1.37, k
        columns.append(along @ ((left+right)/2))
    assert np.all((2.38 < np.diff(columns)) & (np.diff(columns) < 3.39))
    front = []
    for k in range(1, 6):
        left, right = (points[f'Hall bay {k} upper light top {side}'] for side in ['left', 'right'])
        assert .94 < along @ (right-left) < 1.19
        assert 9.41 < outward @ left-depth < 10.18
        front.append(along @ ((left+right)/2))
    assert np.all((2.64 < np.diff(front)) & (np.diff(front) < 3.13))


def survey(name, args, min_stations, min_points, min_observations):
    """Check a local survey without changing the shared panorama network."""
    print(name)
    data = json.loads((root/'measurements'/f'{name}.json').read_text())
    picks, stations = data['points'], data['stations']
    xyz, offsets, residuals = refine(picks, stations)
    args.heights.append((stations, offsets))
    coords = dict(zip(picks, local(xyz)))
    rms = np.array([np.sqrt(np.mean(e**2)) for e in residuals])
    errors = np.concatenate(residuals)
    if args.list:
        print('X Y Z (Upper Prince, m), per-axis RMS (px), count, landmark')
        for (name, pos), e in zip(coords.items(), rms):
            print('%8.3f %6.3f %7.3f  %4.2f %3d' % (*pos, e, len(picks[name])), name)
        print('Panorama corrections in world X, Z, height, heading and pitch')
        for row, delta in zip(stations, offsets):
            print(row[2], delta.round(3))
    overall = np.sqrt(np.mean(errors**2))
    print(f'{len(stations)} stations, {len(picks)} points, {len(errors)} observations')
    print(f'Per-axis RMS {overall:.2f}px, median landmark {np.median(rms):.2f}px, worst {np.max(rms):.2f}px')
    assert len(stations) >= min_stations and len(picks) >= min_points
    assert len(errors) >= min_observations
    assert set(range(len(stations))) == {r[0] for rows in picks.values() for r in rows}
    assert overall < 3.2 and np.max(rms) < 5 and np.median(rms) < 2.7
    assert np.max(np.abs(offsets[:, :2])) < .75
    if 'rearPlane' in data:
        check_hall(data, stations, offsets, coords, args.list)
    if 'wallRays' in data:
        sunroom(data['wallRays'], stations, offsets, coords, args.list)
    return coords


def crossing_profile(heights, verbose):
    """Infer two road slopes with a separate vertical origin per survey.

    The panorama corrections include car motion and camera calibration.
    Long, grazing views are poor height constraints, even when bearing
    is good. A soft loss limits the effect of those residuals.
    """
    rows, values, labels = [], [], []
    for i, (stations, offsets) in enumerate(heights):
        for (x, z, pid), delta in zip(stations, offsets):
            u, _, v = local(np.array([[x, z, 0.]]))[0]
            rows.append([float(i == j) for j in range(len(heights))]
                        + [min(41, -u-130), min(38, v), max(0, v)])
            labels.append((pid, u, v, i))
            values.append(delta[2])
    A, b = np.asarray(rows), np.asarray(values)
    def residual(p):
        return A @ p - b
    fit = least_squares(residual, np.linalg.lstsq(A, b, rcond=None)[0],
                        loss='soft_l1', f_scale=.092)
    p = fit.x
    count = len({pid for pid, *_ in labels})
    print(f'{count} positions in {len(heights)} surveys, {len(A)} camera height estimates')
    print('Relative origins (m)', np.round(p[:-3], 3))
    print('Slopes from Upper Prince toward higher addresses, then west and east on Summer')
    print(np.round([-p[-3], -p[-2], p[-2]+p[-1]], 5))
    print('Absolute height residuals (m), median and maximum',
          np.round(np.percentile(np.abs(fit.fun), [50, 100]), 3))
    if verbose:
        print('Panorama, Upper Prince X and Z, adjusted height, predicted, residual (m)')
        for i, (pid, u, v, group) in enumerate(labels):
            print(pid, np.round([u, v, b[i]-p[group], A[i] @ p-p[group], fit.fun[i]], 3))
    assert count >= 21 and len(heights) == 4 and fit.success
    assert .016 < p[-3] < .024 and .009 < p[-2] < .017
    assert .006 < p[-2]+p[-1] < .013 and np.median(np.abs(fit.fun)) < .08
def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--list', action='store_true', help='Show each local X, Y, Z and per-axis pixel RMS')
    parser.add_argument('--profile', action='store_true', help='List relative camera heights')
    args = parser.parse_args()
    args.heights = []
    coords = survey('summerCrossing', args, 11, 143, 1453)
    # Absolute heights and the tops of trees are less certain than the
    # separation between objects on the same side of the intersection.
    for name, x, z in [('Crossing pole at base', -123.84, -5.79),
                       ('Crossing west stop post foot', -132.826, -9.019),
                       ('Crossing white fence corner post', -133.403, 4.078),
                       ('Crossing hydrant head', -119.121, -7.313),
                       ('Pickets last post at grass', -134.2, -8.61),
                       ('Drive front hub facing lawn', -134.89, 29.0),
                       ('Drive rear hub facing lawn', -137.57, 28.98),
                       ('Gate top of arch above wreath', -139.178, 27.716)]:
        assert np.linalg.norm(coords[name][[0, 2]] - [x, z]) < .19, name

    house = survey('princeHoney', args, 7, 78, 970)
    for name, x, z in [('porch tip', -159.38, -12.08),
                       ('sill beside door', -159.42, -13.15),
                       ('left rear hub', -153.29, -11.35),
                       ('right front hub', -151.92, -14.21),
                       ('drive meter', -154.29, -15.01),
                       ('last paver before sidewalk', -159.28, -6.65),
                       ('end bin foot', -152.22, -20.6)]:
        assert np.linalg.norm(house['Honey '+name][[0, 2]] - [x, z]) < .16, name
    # The gutter cover ties the height of each wheel to the street.
    # Avoid fixing the height of the whole block from this short span.
    for side in ['left rear', 'right front']:
        assert abs(house['Honey '+side+' hub'][1] - house['Honey lid'][1] - .55) < .09

    sage = survey('princeSage', args, 13, 125, 1459)
    for name, x, z in [('bay roof tip', -140.02, -21.17),
                       ('threshold', -140.02, -18.15),
                       ('garden ridge left', -148.79, -22.52),
                       ('garden arch at crown', -147.1, -19.56),
                       ('end wall arched light head', -134.36, -23.38),
                       ('shed ridge at front', -152.81, -27.06),
                       ('bottom at garden corner', -134.66, -32.97),
                       ('gate header right', -140.83, -33.18),
                       ('stake tree base', -138.65, -12.27),
                       ('rail on ground', -151.8, -20.55),
                       ('blue bin base beyond sedan', -152.15, -20.48),
                       ('pale planter rim', -153.86, -19.5)]:
        assert np.linalg.norm(sage['Sage '+name][[0, 2]] - [x, z]) < .16, name
    assert abs(sage['Sage gate header left'][0]-sage['Sage gate header right'][0]-1.23) < .08

    hall = survey('gospelHall', args, 16, 252, 2782)
    for name, x, z in [('Hall canopy left tip', -116.46, -25),
                       ('Hall rake peak at Summer', -116.7, -32.5),
                       ('Hall near column foot', -116.03, -25.6),
                       ('Hall foot of ramp guard', -110.14, -25.77),
                       ('Hall notice top left', -109.94, -26.9),
                       ('Hall handles', -114.5, -26.86),
                       ('Lot stripe bend by Summer', -119.1, -24.54),
                       ('Lot pole base', -94.16, -6.52),
                       ('Lot outside edge at grass', -95.94, -26.2),
                       ('Power transformer lid', -94.57, -6.51)]:
        assert np.linalg.norm(hall[name][[0, 2]] - [x, z]) < .22, name
    for first, last in [('SUV front hub at grass', 'SUV rear hub at grass'),
                        ('Lot front hub facing Summer', 'Lot rear hub facing Summer')]:
        assert 2.38 < np.linalg.norm(hall[first] - hall[last]) < 2.99
    plank = hall['Yard swing plank left'] - hall['Yard swing plank right']
    assert .34 < np.linalg.norm(plank) < .46
    assert 15.2 < hall['Yard highest visible tip'][1]-hall['Yard broad trunk'][1] < 16.45
    assert 11.7 < hall['Yard right branch of crown'][0]-hall['Yard left tip of canopy'][0] < 12.8
    assert 1.68 < hall['Hall canopy left tip'][2]-hall['Hall door head left'][2] < 2.23
    assert 1.19 < hall['Hall raised gutter right'][1]-hall['Hall canopy right tip'][1] < 1.51
    crossing_profile(args.heights, args.profile)


if __name__ == '__main__':
    main()
