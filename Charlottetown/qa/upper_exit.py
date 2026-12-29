"""Check the projected edges of the upper exit, landing, cheek and roof."""
import json
from pathlib import Path

import numpy as np

from lower_path import observations, project


def check(data, name, targets, minimum):
    groups = [data['points'][key] for key in targets]
    positions = list(targets.values())
    errors = []
    for camera in observations(data, groups):
        position = project(camera, *positions[camera[0]])
        errors.append(np.linalg.norm(np.subtract(position, camera[-2:])))
    rms = np.sqrt(np.mean(np.square(errors)))
    print(f'{name}, {len(errors)} samples, {np.median(errors):.2f} px median, '
          f'{rms:.2f} px RMS, {max(errors):.2f} px maximum')
    assert len(errors) >= minimum and rms < 2.5 and max(errors) < 7


if __name__ == '__main__':
    path = Path(__file__).resolve().parents[1] / 'measurements/simmonsLower.json'
    data = json.loads(path.read_text())
    # Keep the four corners in one rectangular opening. The door plane
    # and metal frame are slightly recessed into the brick.
    check(data, 'Upper door and fixtures', {
        'High exit top of door left': (231.883, 6.526, 317.713),
        'Hollow back door high corner': (233.355, 6.526, 317.713),
        'High exit foot of door left': (231.883, 4.446, 317.713),
        'High exit foot of door right': (233.355, 4.446, 317.713),
        'High exit lamp': (232.205, 7.279, 317.754),
        'High exit lamp right': (232.873, 7.298, 317.754),
        'Sloping return small key at top of lintel': (232.607, 6.733, 317.78),
        'Sloping return dark strip just over lintel': (232.607, 6.516, 317.719),
    }, 140)
    check(data, 'Sloping wall and slab', {
        'Hollow rear stair lower nose': (231.767, 2.202, 323.446),
        'Hollow railing at top': (231.767, 2.979, 323.446),
        'Upper exit left bottom corner of white slab': (231.495, 4.169, 319.207),
        'Upper exit left top corner of white slab': (231.495, 4.407, 319.207),
        'Upper exit near flange on supporting post': (231.862, 3.968, 319.011),
        'Upper exit bend on top edge of concrete': (231.915, 3.147, 323.398),
        'Upper exit white patch on slope low': (233.276, 2.687, 321.608),
        'Upper exit white patch on slope high': (233.919, 3.06, 321.425),
    }, 144)
    check(data, 'Roof and drain', {
        'Hollow tall rear gable east': (235.363, 15.377, 310.212),
        'Hall roof end piece left edge': (235.207, 15.377, 310.212),
        'Hall roof end piece right edge': (235.52, 15.377, 310.212),
        'Hall roof foot of raised end': (235.363, 14.649, 310.212),
        'Hall roof bend of copper at eave': (230.644, 12.409, 317.823),
        'Hall roof low foot of belt by pipe': (229.794, 4.256, 317.85),
        'High exit pipe at roof': (229.838, 12.403, 317.812),
    }, 37)
