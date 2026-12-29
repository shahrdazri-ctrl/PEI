"""Reproject both small gables below the Grafton terrace.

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


if __name__ == '__main__':
    measurements = json.loads((ROOT / 'measurements/simmonsYard.json').read_text())
    gables(measurements)
