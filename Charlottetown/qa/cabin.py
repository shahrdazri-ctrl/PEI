"""Reproject the timber shelter and the corner above the Grafton fence."""
import json
from math import cos, sin, atan2
from rear_court import ROOT, check


def wall(x0, x1, a, b):
    angle = atan2(a-b, x1-x0)
    def locate(z, y, recess=0):
        u = (a-z)/sin(angle)
        return x0+u*cos(angle)-recess*sin(angle), y, z-recess*cos(angle)
    return locate


def end(data):
    def point(x, y, z=345.346):
        return x, y, z
    left, right = 252.666, 253.193
    edge = {
        'sill left': point(left, 1.316),
        'sill right': point(right, 1.316),
        'opening upper left': point(left, 1.956),
        'opening upper right': point(right, 1.956),
        'top of upright': point(251.847, 2.92),
        'outer upright top': point(251.994, 2.9355, 345.36),
        'outer upright knot': point(251.916, 1.953, 345.368),
        'inner end of cap': point(251.998, 2.913),
        'end of top course left': point(251.994, 2.88),
        'end of top course right': point(253.782, 2.88),
        'top course seam': point(252.834, 2.818, 345.36),
        'knot above sill course': point(252.416, 2.095),
        'dark knot at belt': point(252.231, 2.381),
        'vertical joint at knot': point(252.8325, 2.902),
        'joint two near wall': point(253.252, 2.89),
        'large knot beside opening': point(253.117, 2.087),
        'upper corner under roof': point(253.811, 3.533),
        'pale knot above third seam': point(253.366, 3.121),
        'centre of trim at knot': point(251.92, 1.987, 345.368)
    }
    for i, name in enumerate(['lower edge of first band', 'top of third board', 'fifth board left',
                              'seventh board left', 'ninth board left']):
        edge[name] = point(251.994, 2.755-max(0, 2*i-1)*.10475)
    check(data, 'End window, seams and knots', {'Cabin end '+name: pos for name, pos in edge.items()},
          447, 3.1, 7.6)


def lights(data):
    a = wall(252.009, 251.974, 337.194, 340.226)
    b = wall(251.901, 251.853, 342.443, 345.19)
    first = {
        'first head left': a(337.194, 2.045),
        'first head right': a(340.226, 2.045),
        'first sill left': a(337.194, 1.32),
        'first sill right': a(340.226, 1.34),
        'cream rectangle at door': a(339.784, 2.22, -.011),
        'low light square at door': a(340.061, 1.172, -.011),
        'dark line above first opening': a(337.776, 2.175, -.01),
        'small dark patch on first board': a(338.66, 2.065, -.01),
        'left end of door lintel': a(340.3, 2.731),
        'dark side of jamb high': a(340.263, 2.731),
        'dark side of jamb low': a(340.263, 1.09)
    }
    second = {
        'second head left': b(342.443, 2.043),
        'second head right': b(345.19, 2.043),
        'second sill left': b(342.443, 1.314),
        'second sill right': b(345.19, 1.337),
        'right end of door lintel': b(342.331, 2.731),
        'first end of red': (252.037, 1.326, 344.269),
        'second end of red': (251.883, 1.396, 344.72)
    }
    for nth, z, d in [('first', 338.181, .096), ('second', 339.194, .093)]:
        first[nth+' mullion at head'] = a(z, 2.045, d)
        first[nth+' mullion at sill'] = a(z, 1.32+.02*(z-337.194)/3.032, d)
    for nth, z, d in [('third', 343.448, .087), ('fourth', 344.333, .09)]:
        second[nth+' mullion at head'] = b(z, 2.043, d)
        second[nth+' mullion at sill'] = b(z, 1.314+.023*(z-342.443)/2.747, d)
    for label, marks, n, rms, limit in [('North lights and jamb', first, 184, 1.7, 5.6),
                                         ('South lights and sill', second, 211, 4.1, 8.1)]:
        check(data, label, {'Cabin west '+name: pos for name, pos in marks.items()}, n, rms, limit)
    checks = data['checks']['Cabin west first end of red']
    fitted = data['points']['Cabin west first end of red']
    assert len(checks) >= 6 and {s[0] for s in fitted}.isdisjoint(s[0] for s in checks)
    panel = {
        'deep board left top': (253.58, 1.7035, 338.066),
        'deep board left foot': (253.58, 1.1905, 338.066),
        'deep board right top': (253.58, 1.7035, 339.856),
        'deep board right foot': (253.58, 1.1905, 339.856),
        'edge of upright': (252.114, 1.726, 342.757),
        'parallelogram top': (252.163, 1.75, 342.864),
        'lower ledge rear': (252.91, 2.057, 337.167),
        'lower ledge right': (253.24, 2.057, 337.167),
        'lower corner of deep square': (253.24, 1.313, 337.167),
        'pale line left': (253.445, 1.202, 337.2185),
        'pale line right': (253.445, 1.202, 339.1375),
        'top of left post in shadow': a(337.082, 2.731),
        'end of pale board on right': b(345.136, 1.961, .095)
    }
    check(data, 'Through the open lights', {'Cabin inside '+name: pos for name, pos in panel.items()},
          110, 2.2, 5.3)


def roof(data):
    def edge(z):
        return 251.446+(345.374-z)*.029
    def top(x, z):
        return 2.943+(345.374-z)*.0007+(x-edge(z))*.325
    check(data, 'Roof at the brick and the eave', {
        'Cabin end low eave': (251.46, 2.906, 345.374),
        'Cabin end corner of white fascia': (251.446, 2.943, 345.374),
        'Cabin end low edge below fascia': (251.499, 2.796, 345.39),
        'Cabin end deep end of fascia': (253.849, top(253.849, 345.374), 345.374),
        'Cabin end underside against wall': (253.849, top(253.849, 345.374)-.15, 345.374),
        'Cabin roof far western edge': (edge(337.063), top(edge(337.063), 337.063), 337.063),
        'Cabin west roof edge above first post': (edge(338.758)+.053, 2.79, 338.758),
        'Cabin west roof edge above left jamb': (edge(342.062)+.053, 2.79, 342.062),
        'Cabin west roof edge above right jamb': (edge(343.883)+.053, 2.79, 343.883),
        'Cabin west end of fascia': (251.499, 2.79, 345.374)
    }, 117, 3, 7.9)
    check(data, 'Lines at the lintel', {
        'Cabin cord low point seen through trees': (251.797, 2.581, 341.009),
        'Cabin cord left end': (251.56, 2.701, 340.778),
        'Cabin cord right end': (252.261, 2.701, 341.105),
        'Cabin lower line seen past leaves': (251.949, 2.682, 341.18),
        'Cabin west first pale loop': (251.953, 2.617, 340.834),
        'Cabin west dark raised patch': (251.875, 2.729, 343.108),
        'Cabin west second pale loop': (251.874, 2.443, 343.16),
        'Cabin west hanging point at southern jamb': (251.889, 2.41, 342.117),
        'Cabin inside end of line at little loop': (251.885, 2.688, 342.143)
    }, 90, 2.3, 11.1)


def corner(data):
    marks = {
        'brick corner below ashlar': (253.782, 2.47, 346.917),
        'brick corner above ashlar': (253.782, 2.925, 346.917),
        'ashlar outside low': (253.7265, 2.47, 346.966),
        'ashlar outside high': (253.7265, 2.88, 346.966),
        'end joint low': (254.969, 2.47, 346.971),
        'end joint high': (254.969, 2.925, 346.971),
        'contact with wood foot of belt': (253.7265, 2.47, 345.35),
        'contact with wood top of belt': (253.7265, 2.88, 345.35),
        'conduit turn': (253.742, 3.778, 346.812),
        'conduit below sill': (253.742, 3.778, 345.747)
    }
    check(data, 'Brick and belt', {'Vocational west '+name: pos for name, pos in marks.items()},
          40, 4.2, 7.3)


if __name__ == '__main__':
    survey = json.loads((ROOT/'measurements/simmonsYard.json').read_text())
    end(survey)
    lights(survey)
    roof(survey)
    corner(survey)
