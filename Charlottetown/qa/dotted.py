"""Compare marked bark, both silhouettes and bare forks beside the campus path."""
from math import cos, hypot, sin
import json
import numpy as np
from lower_path import observations, project
from rear_court import ROOT, check


# Height, centre and radius in the Euston frame. Stop before the crotch.
SECTIONS = np.array([
    [.498, 245.84, 355.745, .264],
    [.674, 245.859, 355.739, .235],
    [.927, 245.879, 355.739, .213],
    [1.245, 245.897, 355.749, .2],
    [1.585, 245.911, 355.755, .193],
    [1.881, 245.92, 355.757, .195],
    [2.103, 245.94, 355.762, .21],
    [2.317, 245.971, 355.771, .237],
    [2.497, 245.999, 355.774, .271],
]).T


def section(h):
    return tuple(np.interp(h, SECTIONS[0], v) for v in SECTIONS[1:])


def edges(data):
    # A tangent is local to the view. Intersect the horizontal component
    # of the calibrated ray with the normal through the leaning centre.
    rows, signs = [], []
    for view in data['trunkProfiles']:
        for y, left, right in view['edges']:
            for k, x in [(-1, left), (1, right)]:
                rows.append([view['station'], view['heading'], x, y, view['zoom'], view['pitch']])
                signs.append(k)
    delta = []
    for sign, camera in zip(signs, observations(data, [rows])):
        _, x, z, eye, c, s, cp, sp, f, u, v = camera
        up = 242.5-v
        dep = f*cp-up*sp
        dx, dz = s*dep+c*(u-410), -c*dep+s*(u-410)
        norm = hypot(dx, dz)
        dx, dz, dy = dx/norm, dz/norm, (f*sp+up*cp)/norm
        h = 1.5
        for _ in range(5):
            a, b, radius = section(h)
            h = eye + (dx*(a-x)+dz*(b-z))*dy
        delta.append((b-z)*dx-(a-x)*dz+sign*radius)
    widths = abs(np.subtract(delta[1::2], delta[::2]))
    centres = np.abs(.5*np.add(delta[1::2], delta[::2]))
    print(f'{len(widths)} pairs, median width error {np.median(widths)*1000:.1f} mm, '
          f'median lateral offset {np.median(centres)*1000:.1f} mm')
    # A station may put both edges too far to the same side. Test width
    # and offset independently, keeping all of the western silhouettes.
    assert np.median(widths) < .020 and np.percentile(widths, 90) < .050
    assert np.median(centres) < .020 and max(centres) < .110
    delta = np.abs(delta)
    print(f'{len(delta)} tangents, {np.median(delta)*1000:.1f} mm median, '
          f'{np.percentile(delta, 90)*1000:.1f} mm 90th percentile, {max(delta)*1000:.1f} mm maximum')
    assert len(delta) == 100 and np.median(delta) < .022 and max(delta) < .116


def marks(data):
    def bark(angle, h):
        x, z, r = section(h)
        return x+r*cos(angle), h, z+r*sin(angle)
    paint = {
        'centre low': bark(1.335, 1.136), 'centre middle': bark(1.242, 1.928),
        'centre high': bark(1.373, 2.222), 'centre west': bark(-.018, 1.609),
        'mark facing street': bark(2.3, 1.691), 'dot just below fork': bark(3.126, 1.99),
        'low on south west': bark(-2.889, 1.329), 'lowest right': bark(-.167, .895),
    }
    check(data, 'Eight marks on the tapered stem',
          {'Play yard orange '+k: p for k, p in paint.items()}, 98, 6.1, 14)


def forks(data):
    limbs = {
        'Painted tree stub tip': (246.268, 3.152, 354.729),
        'Painted tree north branch first junction': (246.482, 3.56, 356.223),
        'Painted tree crook in long branch': (247.428, 3.196, 357.488),
        'Painted tree long branch first bend': (247.086, 3.32, 356.937),
        'Painted tree western sag': (247.008, 2.953, 357.335),
        'Painted tree upper right bend': (245.573, 4.738, 356.838),
        'Painted tree thick side shoot': (246.259, 3.261, 355.834),
        'Dotted maple top of bare Y above windows': (248.186, 4.541, 359.003),
        'Dotted maple point below Y': (248.487, 4.081, 359.287),
        'Dotted maple branch between main arms': (246.022, 3.044, 355.701),
        'Dotted maple cut tip beside main arms': (248.197, 3.205, 355.058),
        'Dotted maple prong at upper bare fork': (244.88, 5.015, 358.961),
        'Dotted maple top of bare fork west': (245.449, 6.08, 359.601),
        'Dotted maple elbow on left of bough': (243.946, 5.527, 359.403),
        'Dotted maple first elbow before outer tip': (245.154, 6.667, 361.428),
        'Dotted maple end of final twig': (244.736, 6.809, 361.73),
        'Dotted maple outer fine tip': (245.035, 6.736, 361.733),
        'Painted tree raised tip to east': (245.05, 6.825, 361.695),
        'Painted tree tip of tall bare twig': (250.616, 11.359, 357.089),
        'Painted tree middle clump': (246.983, 10.591, 358.781),
        'Painted tree secondary peak': (246.388, 10.35, 359.071),
        'Painted tree tip of foremost bare branch': (243.726, 10.87, 357.947),
        'Painted maple tiny twig over north crown': (244.393, 10.178, 359.264),
        'Painted maple tip over the west clump': (244.598, 11.773, 357.416),
        'Dotted crown tall spur to side of yellow leaves': (246.287, 11.75, 357.994),
        'Dotted crown second prong behind the twig': (245.109, 10.511, 358.973),
    }
    check(data, 'Crotch, low arms and exposed tips', limbs, 235, 5.5, 17)


def crown(data):
    # These are regions in individual photographs. Foliage moves and
    # occludes the far side of the crown. Do not fit these as shared tips.
    groups = {
        'outerSpray': (251.426, 8.468, 358.705),
        'bareWest': (241.098, 8.389, 358.007),
        'lowCopper': (250.524, 6.227, 358.307),
        'centralSprays': (247.402, 9.507, 357.325),
        'backSprays': (249.545, 8.74, 355.27),
    }
    count = 0
    for name, xyz in groups.items():
        views = data['crownChecks'][name]
        assert len({v[0] for v in views}) >= 2
        for j, h, p, zoom, (l, t, r, b) in views:
            cam, = observations(data, [[[j, h, (l+r)/2, (t+b)/2, zoom, p]]])
            u, v = project(cam, *xyz)
            assert l <= u <= r and t <= v <= b, (name, u, v, h)
            count += 1
    assert count == 11
    print(f'{count} silhouette checks on five high and low branches')


if __name__ == '__main__':
    data = json.loads((ROOT/'measurements/simmonsYard.json').read_text())
    edges(data)
    marks(data)
    forks(data)
    crown(data)
