"""Sight the tube, angled legs, blue fabric and tree from Grafton."""
import json
from math import cos, sin

import numpy as np

from rear_court import ROOT, check, observations, project


def rig(x, y, z):
    """Survey space, including the small turn of the frame."""
    c, s = cos(.029), sin(.029)
    return 248.206 + c*x + s*z, y, 350.493 - s*x + c*z


def camera(data, p):
    row = [p['station'], p['heading'], 0, 0, p['zoom'], p['pitch']]
    return next(observations(data, [[row]]))


def profile(label, errors, n, rms_limit, peak):
    rms = np.sqrt(np.mean(np.square(errors)))
    high = np.max(np.abs(errors))
    print(f'{label}, {len(errors)} cuts, {rms:.2f} px RMS, {high:.2f} px maximum')
    assert len(errors) >= n and rms < rms_limit and high < peak


def swing(data):
    bar = {
        'Swing north end of top bar': rig(0, 2.616, -1.312),
        'Swing south end of top bar': rig(0, 2.606, 1.312),
        'Swing dark cap': rig(0, 2.58, -1.312),
        'Swing white end cap': rig(0, 2.57, 1.312),
    }
    for i, a in enumerate([-.862, -.319, .276, .837]):
        label = ('first', 'second', 'third', 'fourth')[i]
        bar[f'Swing {label} suspension'] = rig(0, 2.591-a*.00381, a)
    check(data, 'Tube ends and suspensions', bar, 117, 4.32, 11.48)
    # At each end, measure the apparent spread of the two legs at
    # the top of the fence relative to the photographed pivot. This
    # separates changes of angle from the panorama offsets above.
    errors = []
    for view in data['swingProfiles']:
        cam = camera(data, view)
        for key, s in [('north', -1), ('south', 1)]:
            x, y, base, left, right = view[key]
            h = 2.611-.005*s
            cuts = []
            for side in (-1, 1):
                def pixel(d):
                    p = rig(side*(.026+.335*d), h-d, s*(1.312+.116*d))
                    return np.array(project(cam, *p))
                dx, dy = pixel(1)-pixel(0)
                cuts.append(x+dx/dy*(base-y))
            errors.extend(np.sort(cuts)-[left, right])
    profile('Leg centres at fence', errors, 32, 2.71, 8.42)


def fabric(data):
    check(data, 'Hoop, knot and hanging line', {
        'Swing blue rim centre': (244.5, 2.432, 347.663),
        'Swing knot above ring': (244.402, 2.557, 347.495),
        'Swing top of down line': (244.417, 2.755, 347.49),
    }, 21, 3.09, 6.91)
    # The outside edges are silhouettes. A different point of the rim
    # occupies the left and right extrema as the viewer moves east.
    a = np.arange(960)*np.pi/480
    x, z = .382*np.cos(a), .382*np.sin(a)
    hoop = (244.5+x, 2.432-.265*x+.086*z, 347.663+z)
    errors = []
    for view in data['rimProfiles']:
        px, py = project(camera(data, view), *hoop)
        for k, edge in [(np.argmin(px), 'left'), (np.argmax(px), 'right')]:
            errors.append(np.linalg.norm([px[k]-view[edge][0], py[k]-view[edge][1]]))
    profile('Hoop tangents', errors, 18, 4.59, 10.49)
    check(data, 'Print across the folds', {
        'Swing fabric circle A': (244.152, 2.329, 347.757),
        'Swing fabric circle B': (244.381, 2.338, 347.995),
        'Swing fabric circle C': (244.238, 2.153, 347.869),
        'Swing fabric circle D': (244.452, 2.134, 348.031),
        'Swing fabric circle E': (244.328, 2.015, 347.944),
        'Swing fabric circle F': (244.525, 1.932, 348.011),
    }, 48, 4.38, 8.19)


def canopy(data):
    check(data, 'Stem and first limb', {
        'Play maple stem behind fabric at bottom rail': (246.017, 2.28, 347.018),
        'Play maple stem above fabric': (245.994, 2.664, 347.002),
        'Play maple first limb over swing': (245.634, 2.795, 347.073),
        'Play maple first visible tip': (245.421, 2.915, 347.444),
    }, 88, 4.42, 15.16)
    # Colour patches and silhouettes are less definite than timber.
    # Keep them in their own group, including the angle from the east.
    check(data, 'Crown, lower sprays and orange tips', {
        'Yard maples highest dense clump': (247.116, 12.766, 345.581),
        'Yard maples highest red patch': (247.732, 10.189, 347.492),
        'Play maple high leaf group to left': (247.647, 12.432, 346.09),
        'Play maple lower edge above first pane': (249.827, 2.932, 350.495),
        'Play maple flank closest to bar': (244.272, 3.227, 351.849),
        'Play maple top west': (245.07, 11.987, 347.636),
        'Play maple tip above bright triangle': (244.961, 3.985, 348.422),
        'Play maple low branch over small hook': (244.191, 4.32, 349.73),
        'Play maple shoulder at tower': (248.179, 8.093, 350.635),
        'Play maple cut in canopy above swing': (250.46, 7.663, 349.022),
        'Play maple upper notch west': (246.757, 11.197, 348.196),
        'Play maple orange tips over path': (246.931, 10.917, 348.084),
        'Play maple orange left edge': (246.502, 11.243, 348.017),
        'Play maple orange junction': (247.209, 10.178, 347.792),
        'Play maple highest twig beyond orange tip': (247.89, 11.633, 348.503),
    }, 79, 5.33, 15.8)


if __name__ == '__main__':
    survey = json.loads((ROOT/'measurements/simmonsYard.json').read_text())
    swing(survey)
    fabric(survey)
    canopy(survey)
