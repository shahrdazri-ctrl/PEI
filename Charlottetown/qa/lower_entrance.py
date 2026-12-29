"""Check the common plane of the West Wing door set against the Grafton views."""
from pathlib import Path
import json

import numpy as np

from lower_path import observations, project
from simmons_plaque import campus_drop

ROOT = Path(__file__).resolve().parents[1]


def check(data):
    # Constrain all four bays to one recess. Only the projecting
    # corners of the concrete and the board are on different planes.
    targets = {
        'Hollow door left foot': (239.786, -.163),
        'Hollow door right foot': (243.533, -.163),
        'Lower bridge top of leaf rail': (241.654, .838),
        'Lower bridge left hinge foot': (240.757, -.144),
        'Lower bridge right hinge foot': (242.551, -.144),
        'Lower bridge leaf joint at rail': (241.654, .644),
        'Lower bridge foot of corner left': (239.792, -.236),
        'Lower bridge foot of corner right': (243.524, -.236),
        'Fence yellow in door': (242.721, .424),
    }
    errors = []
    for name, (x, y) in targets.items():
        mark = data['planePicks'][name]
        assert len({v[0] for v in mark['observations']}) == 1
        for camera in observations(data, [mark['observations']]):
            position = project(camera, x, y, mark['planeZ'])
            errors.append(np.linalg.norm(np.subtract(position, camera[-2:])))
    rms = np.sqrt(np.mean(np.square(errors)))
    print(f'Door reveal and glazing, {len(errors)} picks, '
          f'{rms:.2f} px RMS, {max(errors):.2f} px maximum')
    assert len(errors) >= 53 and rms < 3.8 and max(errors) < 8

    grade = json.loads((ROOT / 'assets/fitzroy-grade.json').read_text())
    mark = data['planePicks']['Edge of bank under the west vent']
    z = mark['planeZ']
    xs = np.linspace(234, 240, 1501)
    ys = [2.56 - campus_drop(x, z) + grade['gradient'] * (x - grade['end']) for x in xs]
    errors = []
    for camera in observations(data, [mark['observations']]):
        xp, yp = project(camera, xs, np.array(ys), z)
        errors.append(np.min(np.hypot(xp-camera[-2], yp-camera[-1])))
    print(f'Wall and turf, {len(errors)} picks, {np.median(errors):.2f} px median, '
          f'{max(errors):.2f} px maximum')
    assert len(errors) == 11 and np.median(errors) < 3 and max(errors) < 6


if __name__ == '__main__':
    check(json.loads((ROOT / 'measurements/simmonsLower.json').read_text()))
