"""Reproject the gables, fence and signs below the Grafton terrace.

Use the centre of the fascia and the exposed corner trim. Repeated views
from one position give no extra depth. Compare the western camera's
offset separately so it cannot displace either end of the roofs.
"""
import json

from rear_court import ROOT, check


def gables(data):
    eaves = {
        'Hollow low shed behind fence': (244.5811, 2.323, 326.3194),
        'Hollow low shed ridge': (246.238, 3.047, 326.334),
        'Small yard near eaves right': (247.8949, 2.323, 326.3486),
        'Small yard distant eaves left': (244.6217, 2.323, 321.7046),
        'Small yard near corner post': (244.7602, 1.141, 326.072),
        'Garden shed roof ridge back': (246.2786, 3.047, 321.7192),
        'Garden shed west trim at eave': (244.7602, 2.323, 326.072),
        'Garden shed east trim at eave': (247.7201, 2.323, 326.098),
        'Garden shed back trim at eave': (244.7965, 2.263, 321.9551),
        'Garden shed pale nose on ridge': (246.238, 2.979, 326.334),
    }
    check(data, 'Pale eaves and corners', eaves, 217, 2.47, 6.33)
    door = {
        'Small yard door left top': (245.4109, 2.372, 326.1157),
        'Small yard door right top': (247.0688, 2.372, 326.1303),
        'Play yard brown double door meeting': (246.2399, 2.276, 326.123),
        'Garden shed top of diagonal on left': (245.8219, 2.143, 326.1193),
        'Garden shed top of diagonal on right': (246.6578, 2.143, 326.1267),
        'Garden shed left brace at jamb': (245.4919, 1.849, 326.1164),
        'Garden shed right brace at jamb': (246.9878, 1.849, 326.1296),
        'Garden shed meeting of leaves on low bar': (246.2399, 1.184, 326.123),
        'Garden shed low bar at left jamb': (245.4919, 1.184, 326.1164),
        'Garden shed low bar at right jamb': (246.9878, 1.184, 326.1296),
        'Garden shed metal catch on right door': (246.3239, 1.344, 326.1237),
    }
    check(data, 'Door frame, braces and rail', door, 163, 2.39, 8.82)
    gable = {
        'Small yard dark playhouse gable': (244.386, 2.551, 333.689),
        'Small yard dark playhouse left eave': (244.1824, 1.967, 332.758),
        'Play yard dark gable right eave': (244.5896, 1.967, 334.62),
        'Little roof peak at far end': (245.8865, 2.551, 333.3608),
        'Little roof southern eave back': (246.0901, 1.967, 334.2918),
        'Little roof foot of first gable': (244.1824, 1.823, 332.758),
        'Little roof foot of gable above first post': (244.5896, 1.823, 334.62),
        'Little roof north eave on far gable': (245.6829, 1.967, 332.4299),
        'Little roof south corner of far gable below eave': (246.0901, 1.823, 334.2918),
        'Little roof north corner of far gable below eave': (245.6829, 1.823, 332.4299),
    }
    check(data, 'Short gable and lap ends', gable, 190, 3.11, 7.75)
    # The western camera sees a blue fleck beneath the white tip. No
    # other station confirms what it is. Retain it as a single view.
    spot = data['planePicks']['Garden shed blue spot on right drip']
    assert len(spot['observations']) == 10
    review = dict(data, points=data['checks'])
    def western(targets):
        return {k: v for k, v in targets.items() if k in data['checks']}

    check(review, 'Western camera, shed', western({**eaves, **door}), 154, 18.72, 24.22)
    check(review, 'Western camera, low roof', western(gable), 37, 18.08, 19.17)


def fencing(data):
    # Survey axes are in metres. Check the exposed face, not the middle
    # of the post behind it. Single-view heights use the board plane.
    check(data, 'Fence beside path', {
        'Yard cap near lower wall': (244.34, 1.066, 321.55),
        'Yard low cap behind first sign': (244.314, 1.184, 326.825),
        'Yard fence low end of incline': (244.22, 1.17, 328.571),
        'Yard fence high end of incline': (244.21, 1.624, 330.93),
        'Yard cap above incline': (244.285, 1.676, 330.93),
        'Yard cap in front of short gable': (244.051, 1.818, 334.234),
        'Yard cap below grille left': (244.033, 1.833, 336.695),
        'Yard cap below grille right': (244.234, 1.887, 338.69),
        'Yard change to deeper rail': (244.161, 1.818, 346.356),
        'Yard post by blue fabric': (244.107, 1.814, 348.871),
        'Yard post behind small white card': (244.066, 1.831, 350.476),
        'Grafton fence cap at west corner': (244.035, 1.832, 352.582),
    }, 294, 4.43, 12.3)
    check(data, 'Front and return caps', {
        'Street fence first pale cap': (247.62, 1.801, 352.653),
        'Street fence middle pale cap': (249.443, 1.769, 352.694),
        'Street fence last pale cap': (251.562, 1.786, 352.728),
        'Grafton fence cap at east corner': (253.509, 1.822, 352.686),
        'Street fence first step at the end': (253.677, 1.805, 350.726),
        'Street fence second step at end': (253.757, 1.833, 348.804),
        'Yard end of top rail by brick': (253.758, 1.736, 346.951),
    }, 75, 3.53, 9.3)
    check(data, 'Wood at the grass line', {
        'Yard boards bottom at tip of wall': (244.34, -0.051, 321.544),
        'Yard boards bottom below white cup': (244.239, -0.143, 325.881),
        'Yard boards bottom at low end of rise': (244.226, -0.046, 328.536),
        'Yard boards bottom at high end of rise': (244.193, 0.277, 331.33),
        'Yard boards bottom at short gable': (244.021, 0.418, 334.249),
        'Yard boards bottom under dark cap': (244.021, 0.467, 336.699),
        'Yard boards bottom below pair of sheets': (244.173, 0.539, 341.649),
        'Yard boards bottom before bend': (244.155, 0.52, 343.79),
        'Yard boards bottom at change of timber': (244.09, 0.484, 346.313),
        'Yard boards bottom at last post near corner': (244.01, 0.484, 350.526),
        'Grafton fence west corner on grass': (243.958, 0.485, 352.65),
        'Yard foot under first pale cap': (247.7, 0.347, 352.742),
        'Yard foot under middle pale cap': (249.558, 0.321, 352.742),
        'Yard foot under last pale cap': (251.567, 0.296, 352.742),
        'Grafton fence east corner on grass': (253.551, 0.249, 352.693),
        'Yard foot at eastern return': (253.738, 0.286, 350.726),
        'Yard foot of end board by brick': (253.762, 0.247, 346.952),
    }, 122, 5.25, 15.5)
    # Hole centres given on the outer faces of the individual boards.
    check(data, 'Path openings', {
        'Yard hole on west run 1': (244.0895, 0.888, 346.9839),
        'Yard hole on west run 2': (244.0758, 1.217, 347.6239),
        'Yard hole on west run 3': (244.0473, 1.246, 348.9377),
        'Yard hole on west run 4': (244.0297, 0.854, 349.6267),
        'Yard hole on west run 5': (244.0138, 1.28, 350.2487),
        'Yard hole on west run 6': (244.0036, 0.914, 350.7713),
        'Yard hole on west run 7': (243.9921, 1.27, 351.5573),
        'Yard hole on west run 8': (243.9814, 0.855, 352.2833),
    }, 48, 5.56, 8.7)
    check(data, 'Street openings', {
        'Yard hole on street run 1': (244.3049, 1.269, 352.6381),
        'Yard hole on street run 2': (244.9139, 0.833, 352.6515),
        'Yard hole on street run 3': (245.5329, 1.286, 352.6651),
        'Yard hole on street run 4': (246.0649, 0.812, 352.6768),
        'Yard hole on street run 5': (246.7309, 1.22, 352.6915),
        'Yard hole on street run 6': (247.8229, 1.275, 352.7156),
        'Yard hole on street run 7': (249.1759, 1.229, 352.746),
        'Yard hole on street run 8': (249.6142, 0.825, 352.7548),
        'Yard hole on street run 9': (250.4362, 1.24, 352.7679),
        'Yard hole on street run 10': (251.2792, 0.785, 352.7815),
        'Yard hole on street run 11': (251.8471, 1.286, 352.7799),
        'Yard hole on street run 12': (252.5191, 0.85, 352.7654),
        'Yard hole on street run 13': (253.2121, 1.344, 352.7504),
    }, 109, 4.19, 12.2)
    check(data, 'Return openings', {
        'Yard hole on east run 1': (253.5879, 0.844, 352.3735),
        'Yard hole on east run 2': (253.7047, 0.845, 351.0675),
        'Yard hole on east run 3': (253.8033, 1.38, 349.0871),
        'Yard hole on east run 4': (253.8084, 0.92, 348.5537),
        'Yard hole on east run 5': (253.7936, 1.28, 347.9927),
        'Yard hole on east run 6': (253.7785, 0.818, 347.4247),
    }, 27, 4.08, 6.35)
    check(data, 'Notices by the shed and frame', {
        'Yard first white plate': (244.277, 0.827, 324.566),
        'Yard boards first tag by shed top left': (244.2782, 0.924, 324.42),
        'Yard boards first tag by shed lower right': (244.2758, 0.73, 324.712),
        'Yard first blue plate': (244.266, 0.823, 324.891),
        'Yard second white plate': (244.169, 0.952, 327.754),
        'Yard second white sign upper left': (244.1758, 1.0505, 327.6152),
        'Yard second white sign lower right': (244.1622, 0.8535, 327.8928),
        'Yard second blue plate': (244.149, 0.932, 328.152),
        'Yard second blue sign upper left': (244.1563, 1.0385, 328.0037),
        'Yard second blue sign lower right': (244.1417, 0.8255, 328.3003),
        'Yard blue plate below short roof': (243.97, 1.462, 334.106),
        'Yard gable plate upper left': (243.9738, 1.563, 333.9585),
        'Yard gable plate lower right': (243.9662, 1.361, 334.2535),
        'Yard pair of plates blue centre': (244.167, 1.511, 341.18),
        'Yard boards blue card high left': (244.1658, 1.6235, 341.0435),
        'Yard boards blue card low right': (244.1682, 1.3985, 341.3165),
    }, 197, 2.75, 13.2)
    check(data, 'Notices near the corner', {
        'Yard pair of plates white centre': (244.163, 1.556, 341.718),
        'Yard boards paired white notice upper left': (244.1649, 1.668, 341.563),
        'Yard boards paired white notice lower right': (244.1611, 1.444, 341.873),
        'Yard blue plate against deep rail': (244.076, 1.382, 346.576),
        'Yard blue plate at bend upper left': (244.0788, 1.504, 346.445),
        'Yard blue plate at bend lower right': (244.0732, 1.26, 346.707),
        'Yard white plate at bend': (243.976, 1.638, 349.912),
        'Yard white notice at bend upper left': (243.9799, 1.74, 349.7631),
        'Yard white notice at bend lower right': (243.9721, 1.536, 350.0609),
        'Yard camera notice centre': (243.939, 1.398, 351.91),
        'Yard camera notice upper left': (243.9416, 1.524, 351.7365),
        'Yard camera notice lower right': (243.9364, 1.272, 352.0835),
        'Yard notice with red strip centre': (243.931, 1.38, 352.43),
        'Yard red strip upper left': (243.9339, 1.5325, 352.2355),
        'Yard red strip lower right': (243.9281, 1.2275, 352.6245),
    }, 252, 4.46, 10.4)
    check(data, 'White objects on rails', {
        'Yard white cup in front of shed': (244.287, 1.1965, 325.947),
        'Yard white cup at shed foot': (244.287, 1.119, 325.947),
        'Yard white cup at brick wing': (253.714, 1.8465, 347.336),
    }, 47, 3.62, 9.4)
    check(dict(data, points=data['checks']), 'Western camera, white object', {
        'Yard white cup in front of shed': (244.287, 1.1965, 325.947),
    }, 11, 24.32, 25.02)


if __name__ == '__main__':
    measurements = json.loads((ROOT / 'measurements/simmonsYard.json').read_text())
    gables(measurements)
    fencing(measurements)
