"""Check common wall planes and the diagonals of the cooler in the west court."""
import json
from pathlib import Path

import numpy as np

from lower_path import observations, project

ROOT = Path(__file__).resolve().parents[1]


def check(data, label, targets, minimum, rms_limit, limit):
    errors = []
    for key, point in targets.items():
        picks = data['points'].get(key)
        if picks is None:
            mark = data['planePicks'][key]
            picks = mark['observations']
            assert len({row[0] for row in picks}) == 1
        for camera in observations(data, [picks]):
            px = project(camera, *point)
            e = np.linalg.norm(np.subtract(px, camera[-2:]))
            errors.append(e)
            if e > limit:
                print(key, point, camera[-2:], e)
    rms = np.sqrt(np.mean(np.square(errors)))
    print(f'{label}, {len(errors)} picks, {np.median(errors):.2f} px median, '
          f'{rms:.2f} px RMS, {max(errors):.2f} px maximum')
    assert len(errors) >= minimum and rms < rms_limit and max(errors) < limit


def rear(x, y, recess=0):
    # Same modest yaw for the entire wall. Sills project in front of
    # the brick and each set of panes is behind the frame.
    z = 317.713 + (x-229.821)*.098
    shift = recess/np.hypot(1, .098)
    return x+.098*shift, y, z-shift


if __name__ == '__main__':
    data = json.loads((ROOT/'measurements/simmonsLower.json').read_text())
    check(data, 'Tall windows', {
        'High exit upper left of tall row': rear(225.293, 9.386),
        'High exit upper right of tall row': rear(228.124, 9.386),
        'High exit left sill tall row': rear(225.293, 5.213, -.109),
        'High exit right sill tall row': rear(228.124, 5.213, -.109),
        'Rear windows low rail left end': rear(225.398, 6.719, .078),
        'Rear windows low rail right end': rear(228.014, 6.719, .078),
        'Rear windows upper rail left end': rear(225.398, 8.062, .078),
        'Rear windows upper rail right end': rear(228.014, 8.062, .078),
        'Rear windows left sash meeting bead': rear(225.972, 6.719, .062),
        'Rear windows central post': rear(226.704, 6.719, .062),
        'Rear windows narrow right post': rear(227.47, 6.719, .062),
        'Rear windows white angle A': rear(225.444, 6.424, .139),
        'Rear windows white angle B': rear(225.74, 5.655, .139),
        'Rear glazing centre pair left sill': rear(219.473, 5.333, -.109),
        'Rear glazing centre pair right sill': rear(222.561, 5.333, -.109),
        'Rear glazing middle post': rear(220.991, 6.786, .062),
        'Rear glazing outer bead west': rear(220.227, 6.786, .062),
        'Rear glazing outer bead east': rear(221.799, 6.786, .062),
        'Rear glazing west pair left sill': rear(213.78, 5.325, -.109),
        'Rear glazing west pair right sill': rear(216.767, 5.325, -.109),
    }, 214, 3, 8)
    check(data, 'Short edge on ridge', {
        'Court roof start of raised edge': (226.604, 14.834, 309.857),
        'Court roof end of raised edge': (227.612, 14.834, 309.956),
    }, 6, 2, 4)
    check(data, 'Rear basement', {
        'High exit left basement sill': rear(225.86, 2.571),
        'High exit right basement sill': rear(228.02, 2.578),
        'High exit opening left': rear(225.86, 3.822),
        'High exit opening right': rear(228.02, 3.822),
        'Rear glazing first basement sill west': rear(219.422, 2.506),
        'Rear glazing first basement sill east': rear(220.403, 2.506),
        'Rear glazing second basement sill west': rear(220.91, 2.516),
        'Rear glazing second basement sill east': rear(221.875, 2.516),
        'Rear glazing west basement left sill': rear(213.713, 2.535),
        'Rear glazing west basement right sill': rear(216.748, 2.535),
        'Rear glazing west basement top left': rear(213.713, 3.909),
        'Rear glazing west basement top right': rear(216.748, 3.909),
    }, 136, 3, 8)
    check(data, 'Cooler and recess', {
        'Corner equipment cooler upper left': (212.886, 4.32, 320.325),
        'Corner equipment cooler upper right': (213.284, 4.32, 319.437),
        'Corner equipment cooler lower left': (212.886, 3.39, 320.325),
        'Corner equipment cooler lower right': (213.284, 3.39, 319.437),
        'Corner equipment bottom of loop': (213.245, 3.079, 320.373),
        'Corner equipment elbow at inlet': (212.828, 3.671, 320.643),
        'Corner equipment right return on line': (213.199, 3.195, 319.578),
        'Corner equipment left of tall opening': (212.714, 4.778, 318.948),
        'Corner equipment right of tall opening': (212.714, 4.778, 317.116),
        'Corner equipment bar at tall glass': (212.545, 3.66, 318.032),
        'Corner equipment adjacent window lower left': (212.714, 2.547, 321.627),
        'Corner equipment extra window edge': (212.714, 2.547, 322.152),
    }, 84, 1.5, 3)
    check(data, 'West Wing return', {
        'West Wing return near end of lintel': (223.368, 3.878, 346.583),
        'West Wing return far end of lintel': (223.4345, 3.878, 335.361),
        **{f'West Wing return {name}': (223.4295 if u > 5 else 223.3665, 2.45, 346.458-u-.0285)
           for name, u in [
               ('end of first sill', 2.601), ('second sill at jamb', 4.463),
               ('third sill at jamb', 5.853), ('fourth sill at jamb', 7.351),
               ('end of last sill', 9.092)]},
    }, 55, 4, 8)
    # Pick the wood at bends. On a leafy edge the mark is on the
    # outside of the spray, not at the twig at the centre of it.
    check(data, 'Trunk and open branches', {
        'Hollow tree root centre': (222.197, 2.524, 326.547),
        'Hollow tree root west': (221.849, 2.517, 326.569),
        'Hollow tree root east': (222.53, 2.531, 326.478),
        'Hollow tree low white point on trunk': (222.491, 2.689, 326.569),
        'Hollow tree elbow on low right limb': (222.555, 5.215, 326.541),
        'Hollow tree tip of low limb': (223.584, 5.335, 326.872),
        'Hollow tree bright fork just above elbow': (223.528, 6.03, 327.737),
        'Court tree narrow fork left of trunk': (220.885, 8.043, 327.39),
        'Court tree thin twig against middle sash': (224.377, 7.425, 325.236),
        'Court tree small stem crossing sash': (223.115, 6.854, 326.061),
        'Court tree elbow on main west limb': (222.81, 7.362, 328.897),
        'Court tree end of shaded twig': (223.002, 7.103, 329.357),
        'Court tree white twig bent at upper rail': (224.59, 7.348, 325.714),
        'Court tree east twig above gutter': (225.21, 10.233, 330.7),
    }, 177, 3, 8)
    check(data, 'Outer leaf groups', {
        'Hollow tree lower right clump': (225.739, 5.936, 324.756),
        'Hollow tree small yellow clump': (222.285, 4.669, 330.22),
        'Court tree copper at crown': (224.103, 15.943, 328.894),
        'Court tree high east fan outer edge': (225.808, 15.411, 327.769),
        'Court tree isolated knob': (225.555, 13.827, 328.187),
        'Court tree east tuft tip': (226.712, 12.859, 328.925),
        'Court tree east end under knob': (227.01, 12.166, 330.177),
        'Court tree tip just below': (226.903, 11.843, 329.837),
        'Court tree square cluster below gap': (227.237, 11.376, 329.778),
        'Court tree small circle beside cluster': (225.783, 11.408, 329.952),
        'Court tree droop against ridge': (227.217, 10.668, 328.092),
        'Court tree highest red leaf on low fan': (226.601, 9.731, 325.813),
        'Court tree orange above white frame': (226.518, 7.357, 325.608),
        'Court tree red beyond short stub': (227.104, 8.548, 327.176),
        'Court tree third red group': (225.688, 10.887, 324.231),
        'Court tree top of centre tuft': (224.66, 11.765, 332.56),
        'Court tree bud above crown': (224.389, 16.065, 328.757),
        'Court tree tip left of low white arm': (222.93, 4.975, 329.153),
        'Court tree left fan tuft above red tip': (222.367, 6.33, 329.785),
        'Court tree low copper against shaded brick': (222.956, 5.488, 330.804),
        'Court tree left tuft above elbow': (223.715, 5.867, 329.89),
        'Court tree left edge beside first panel': (222.435, 5.75, 332.275),
        'Court tree low yellow spray at trunk': (222.797, 5.049, 330.558),
        'Court tree green beside left cluster': (222.383, 6.991, 331.08),
        'Court tree lower leaf on shaded fan': (221.891, 4.865, 330.33),
        'Court tree left tuft at light gap': (222.899, 8.068, 331.59),
    }, 275, 3, 8)
