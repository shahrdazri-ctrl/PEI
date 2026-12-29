"""Sight the play yard, upper rails and hanging lines from Grafton."""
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


def timber(data):
    # Share the horizontal position across all marks on an upright.
    # Fitting the top and bottom separately can give a large lean when
    # the rise of the lawn hides one end from all but two stations.
    west = [(245.645, 339.961), (245.565, 341.666), (245.492, 343.236),
            (245.384, 344.604), (245.408, 346.172)]
    heads = [3.036, 3.061, 3.063, 3.052, 3.032]
    cap = [3.159, 3.149, 3.145, 3.152, 3.143]
    rails = [2.644, 2.64, 2.64, 2.636, 2.62]
    names = ['left', 'second', 'middle', 'fourth', 'right']
    posts = {}
    for i, (x, z) in enumerate(west):
        nth = ['first', 'second', 'third', 'fourth', 'fifth'][i]
        label = ['Play yard timber frame upper rail', 'Play yard timber mid post',
                 'Play yard third timber post', 'Yard deck fourth post at upper rail',
                 'Yard deck fifth post at upper rail'][i]
        posts[label] = (x, rails[i], z)
        posts[f'Yard deck beam at {names[i]} post'] = (x, cap[i], z)
        foot = f'Yard deck {nth} post at floor' if i else 'Play yard timber frame far bottom'
        head = f'Yard deck {nth} post head' if i else 'Play yard timber frame corner'
        posts[foot], posts[head] = (x, 1.686, z), (x, heads[i], z)
    check(data, 'Five uprights, western row', posts, 509, 3.97, 10.83)
    posts = {}
    for x, z, y, label in [(247.072, 340.108, 2.67, 'last'),
                            (246.943, 341.63, 2.658, 'third'),
                            (246.875, 344.46, 2.632, 'second')]:
        posts[f'Yard deck {label} post east upper'] = (x, y, z)
        posts[f'Yard deck {label} post east foot'] = (x, 1.686, z)
    posts.update({
        'Yard deck eastern post above entry': (246.983, 2.611, 346.296),
        'Yard deck eastern post at ramp': (246.983, 1.686, 346.296),
        'Deck east eastern post head': (246.983, 2.989, 346.296),
        'Deck east second last post head': (246.875, 3.029, 344.46),
    })
    check(data, 'Four uprights, eastern row', posts, 167, 2.94, 8.69)
    boards = {
        'Yard deck pale notch on high beam': (246.36, 3.1, 342.046),
        'Yard deck beam left end': (246.421, 3.098, 338.703),
        'Yard deck rope from beam': (246.109, 3.002, 340.551),
        'Yard deck rope at deck': (246.205, 1.694, 340.442),
        'Yard deck rope knot high': (246.206, 2.424, 345.735),
        'Yard deck rope knot low': (246.203, 2.24, 345.741),
    }
    for i, name in enumerate(['second', 'third', 'lowest']):
        y, h = [(2.236, 2.232), (2.013, 2.024), (1.811, 1.819)][i]
        boards[f'Yard deck {name} rail near shed'] = (245.718, y, 340.066)
        boards[f'Yard deck {name} rail at end'] = (245.473, h, 344.461)
        boards[f'Yard deck end {name} rail'] = (246.991, h, 346.217)
    check(data, 'Deck rails and lines', boards, 251, 4.12, 11.02)
    check(data, 'Inclines and hardware', {
        'Deck east ramp high left': (247.005, 1.684, 346.363),
        'Deck east ramp high right': (247.064, 1.684, 344.46),
        'Deck east bottom of visible ramp left': (247.154, 1.451, 346.368),
        'Deck east bottom of visible ramp right': (247.237, 1.414, 344.466),
        'Deck east metal fixing': (247.158, 1.535, 344.77),
        'Grafton play dark fastening upper': (247.12, 1.609, 344.728),
        'Grafton play dark fastening lower': (247.193, 1.474, 344.807),
        'Grafton play front of beam at right': (247.132, 1.671, 346.398),
        'Grafton play bottom edge of beam': (247.333, 1.354, 346.407),
        'Yard deck high corner above sloping plank': (246.997, 1.759, 346.281),
        'Deck east elbow at outer slider top': (247.096, 2.45, 340.105),
        'Deck east elbow at outer slider bottom': (247.096, 1.451, 338.906),
        'Deck east bottom of visible steps': (247.096, 1.229, 338.906),
        'Yard deck upper edge of sloping rail': (247.096, 2.526, 340.083),
        'Grafton play stair light patch': (247.096, 2.006, 339.451),
        'Grafton play stair on fence line': (247.096, 1.772, 339.312),
    }, 143, 3.22, 12.7)


def red_hoop(data):
    check(data, 'Centre and lines beside the stair', {
        'Yard deck centre of red hoop': (246.763, 2.82, 338.44),
        'Yard deck foot of line below hoop': (246.818, 1.932, 338.348),
        'Yard deck top of short end below hoop': (246.953, 2.555, 338.365),
        'Yard deck short loose end below hoop': (246.987, 2.285, 338.365),
    }, 44, 1.81, 5.35)
    a = np.arange(960)*np.pi/480
    u, v = np.cos(a), np.sin(a)
    rim = (246.763+.325*cos(.3)*u, 2.82+.325*v, 338.44-.325*sin(.3)*u)
    low = (246.79+.2415*u, 1.837-.009*u, 338.466+.2415*v)
    errors = []
    for view in data['hoopProfiles']:
        cam = camera(data, view)
        x, y = project(cam, *rim)
        base = project(cam, *low)[0]
        limits = [min(x), max(x), min(y), max(y), min(base), max(base)]
        for key, px in zip(['left', 'right', 'top', 'bottom', 'lowLeft', 'lowRight'], limits):
            if key in view:
                errors.append(px-view[key][int(key in ('top', 'bottom'))])
    profile('Hoop outlines', errors, 74, 1.72, 4.01)

def north_tree(data):
    check(data, 'North trunk and visible forks', {
        'Play maple north at low rail': (246.081, 2.266, 338.393),
        'Play maple north at upper rail': (245.992, 2.682, 338.358),
        'Play maple north fork sloping left': (245.505, 3.079, 338.406),
        'Play maple north fork slot': (247.037, 3.891, 337.87),
        'Maple beyond deck first split under the red fan': (247.178, 7.723, 338.66),
        'Maple beyond deck dark lower fork behind posts': (244.849, 3.231, 338.523),
        'Maple beyond deck lower fork centre above bark': (245.505, 3.079, 338.406),
    }, 113, 7.36, 23.1)
    check(data, 'Sunlit branches and crown', {
        'Play maple north highest red patch': (242.244, 8.556, 339.198),
        'Play maple north bright clump': (243.45, 11.089, 336.999),
        'Play maple north end of bare twig': (247.996, 11.971, 338.06),
        'Maple beyond deck tip above the sheds': (243.766, 7.385, 331.386),
        'Maple beyond deck low copper bunch': (241.89, 7.009, 340.909),
        'Maple beyond deck low green tongue': (242.075, 5.152, 333.515),
        'Maple beyond deck low orange leaves at sloping wall': (242.053, 4.258, 338.707),
        'Maple beyond deck end of sprays behind the small roof': (242.658, 3.345, 336.528),
        'Maple beyond deck below highest red': (241.429, 8.257, 339.425),
        'Maple beyond deck highest small tip at west': (244.522, 10.749, 338.556),
        'Maple beyond deck highest bare point': (248.959, 12.393, 338.007),
        'Maple beyond deck patch left of bare twig': (245.449, 10.336, 338.365),
        'Maple beyond deck orange patch at top of arm': (242.395, 8.674, 339.649),
        'Maple beyond deck red fan on high twig': (248.871, 11.8, 337.12),
        'Maple beyond deck red fan far left': (247.909, 11.099, 337.242),
        'Maple beyond deck fork on sunlit side': (241.944, 7.66, 340.076),
        'Maple beyond deck copper spray in middle': (242.412, 7.795, 341.173),
        'Maple beyond deck pale golden leaves at corner': (240.131, 5.776, 340.325),
        'Maple beyond deck tip of upper fan': (241.295, 6.669, 338.581),
        'Maple beyond deck middle of red leaves at far end': (242.141, 3.762, 337.636),
        'Maple beyond deck outermost point of lower branch': (242.756, 3.155, 335.519),
        'Maple beyond deck gap in lower limb': (244.696, 2.919, 333.966),
        'Maple beyond deck end of uppermost dark spray': (245.15, 2.237, 334.588),
    }, 163, 6.0, 20.17)
    # One camera station for this silhouette before the brickwork
    # eclipses it. These checks cannot constrain depth.
    check(data, 'Single-station east outline', {
        'Maple beyond deck nose below two shelves': (252.247, 7.409, 337.22),
        'Maple beyond deck low leaf above white sign': (248.266, 3.252, 334.76),
        'Maple beyond deck upper branch below wire': (252, 9.585, 337.22),
        'Maple beyond deck east profile at low straight tip': (251.832, 8.474, 337.22),
        'Maple beyond deck tip above the stair': (249.065, 2.558, 341.8),
        'Maple beyond deck descending side leaf on right': (252.395, 6.335, 337.22),
        'Maple beyond deck lowest bunch beside stair': (251.264, 4.732, 337.22),
        'Maple beyond deck dark foliage above ramp': (246.851, 3.247, 342.68),
        'Maple beyond deck hanging leaf to right of lime patch': (250.62, 11.199, 337.22),
        'Maple beyond deck arm reaching for the tall wall': (250.168, 5.68, 337.22),
        'Maple beyond deck spur over upper pines': (251.181, 10.353, 337.22),
        'Maple beyond deck second point under spur': (250.575, 8.256, 337.22),
    }, 44, 5.49, 19.04)


def pendant(data):
    # Hold one plumb line from the binding to the lowest point.
    x, z = 245.717, 337.686
    check(data, 'Pale shape, branch and eye', {
        'Facing Grafton yellow pendant head': (x, 2.532, z),
        'Facing Grafton yellow pendant foot': (x, 2.285, z),
        'Maple beyond deck small dark bar above light centre': (x, 2.656, z),
        'Maple beyond deck upper eye above light': (x, 2.58, z),
        'Maple beyond deck left tip of dark bar above light': (245.44, 2.618, 337.714),
        'Maple beyond deck right end of dark bar above light': (245.801, 2.659, 337.714),
    }, 128, 3.45, 6.83)
    a = np.arange(512)*np.pi/256
    errors = []
    for name, side in [('left', min), ('right', max)]:
        picks = data['points'][f'Maple beyond deck {name} edge of light figure']
        for cam in observations(data, [picks]):
            u, _ = project(cam, x+.074*np.cos(a), 2.311, z+.074*np.sin(a))
            errors.append(side(u)-cam[-2])
    profile('Pale shape width', errors, 18, 3.21, 4.38)


def timber_box(data):
    def plane(name, x, y, z):
        key = 'Red vessel '+name
        assert data['planePicks'][key]['planeZ'] == z
        return key, (x, y, z)

    check(data, 'Red rim, cap and dark tip', {
        'Red vessel rolled rim centre': (248.204, 1.779, 337.711),
        'Red vessel dark tip on right': (248.301, 1.839, 337.651),
        'Red vessel upper edge of raised end': (248.113, 1.942, 337.659),
        'Red vessel sloped cap': (247.984, 1.884, 337.644),
        'Red vessel foot at wood': (248.204, 1.38, 337.746),
        'Red vessel bright patch below rim': (248.178, 1.43, 338.008),
    }, 144, 1.25, 4.05)
    # A silhouette pick rotates around the body as the camera moves.
    # Use the projected tangents of the mesh at each change of radius.
    errors = []
    theta = np.arange(1024)*np.pi/512
    for l, r, y, radius in [('rim left', 'rim right', 1.777, .259),
                            ('left side below rim', 'right side below rim', 1.697, .202),
                            ('left shoulder', 'right shoulder', 1.546, .296),
                            ('left end of foot', 'right end of foot', 1.387, .297)]:
        for name, side in [(l, np.argmin), (r, np.argmax)]:
            picks = data['points']['Red vessel '+name]
            for cam in observations(data, [picks]):
                u, v = project(cam, 248.204+radius*np.cos(theta), y, 337.711+radius*np.sin(theta))
                j = side(u)
                errors.append(np.hypot(u[j]-cam[-2], v[j]-cam[-1]))
    profile('Four pairs of side tangents', errors, 138, 1.07, 2.55)
    check(data, 'Timber and blue end', {
        'Red vessel timber left corner': (247.969, 1.381, 338.048),
        'Red vessel timber middle post': (248.262, 1.389, 338.054),
        'Red vessel timber right corner': (249.555, 1.422, 337.96),
        'Red vessel top edge of grey arc': (247.773, 1.539, 337.753),
        'Red vessel left edge of arc at white block': (247.648, 1.415, 337.802),
        'Red vessel right side of arc': (247.905, 1.415, 337.782),
        'Red vessel cream front left corner': (247.665, 1.445, 338.002),
        'Red vessel cream front right corner': (247.916, 1.445, 337.982),
        'Red vessel lower edge of cream face': (247.792, 1.242, 337.997),
    }, 129, 1.47, 3.36)
    cuts = dict(plane(n, x, y, 338.008) for n, x, y in [
        ('low corner of blue', 247.917, .969), ('yellow patch', 247.897, .938)])
    cuts.update(plane(n, x, y, 338.06) for n, x, y in [
        ('end of bottom board', 249.555, .878), ('bottom of middle post', 248.262, .845),
        ('white top left', 249.546, 1.319), ('white far right', 249.814, 1.319),
        ('white edge at support', 249.678, 1.04), ('underside of rail', 249.68, .884),
        ('pink left', 249.774, .92), ('pink right', 250.238, .945),
        ('pink low', 249.867, .827), ('rail end at right', 250.575, .881),
        ('low dark edge', 250.555, .817), ('upper edge of pale bar at deep stop', 250.174, 1.009)])
    check(data, 'Outline beyond swing leg', cuts, 109, 1.94, 6.08)


def rings(data):
    # One camera sees the markings between two of the shed roofs.
    # Use the front of the ribbed wall as the common drawing plane.
    targets = {
        'top': (249.212, 2.052), 'left': (248.534, 1.406), 'centre': (249.212, 1.406),
        'right': (249.89, 1.406), 'bottom': (249.212, .76),
        'inner top': (249.155, 1.836), 'inner left': (248.784, 1.456),
        'inner right': (249.526, 1.456), 'inner foot': (249.155, 1.076),
        'mark northwest': (248.865, 1.81), 'mark east': (249.62, 1.606),
        'mark southwest': (248.952, 1.302), 'central strokes left': (248.961, 1.478),
        'central strokes right': (249.356, 1.677), 'change in tone at top': (249.019, 2.062),
        'inner short band head': (249.302, 1.578), 'inner short band end': (249.099, 1.51),
        'inner short band edge': (249.049, 1.413),
    }
    check(data, 'Pale rings beside grille', {
        'Pale rings on formwork '+name: (x, y, 321.346) for name, (x, y) in targets.items()
    }, 151, 1.12, 4.85)


if __name__ == '__main__':
    survey = json.loads((ROOT/'measurements/simmonsYard.json').read_text())
    swing(survey)
    fabric(survey)
    canopy(survey)
    timber(survey)
    red_hoop(survey)
    north_tree(survey)
    pendant(survey)
    timber_box(survey)
    rings(survey)
