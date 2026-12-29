"""Reproject surveyed features around the terrace and both brick faces.

The end of the west wall comes from a joint fit with the south windows.
The last few verticals differ by up to ten pixels between the distant
views. Keep the jambs, stiles and sills aligned between floors. Do not
infer survey precision from the repeated directions at one station.
"""
import json

from rear_court import ROOT, check


def terrace():
    data = json.loads((ROOT / 'measurements/simmonsLower.json').read_text())
    check(data, 'Brown door and wall light', {
        'Lower entrance top left of brown door': (246.24, 5.576, 294.0402),
        'Lower entrance brown door light': (246.628, 6.57, 294.1833),
        'Upper court door top right': (247.228, 5.576, 293.9539),
        'Upper court door hinge edge at rail': (246.24, 3.543, 294.0372),
        'Upper court door other edge at rail': (247.228, 3.543, 293.9509),
        'Upper court narrow slit top': (246.495, 5.365, 293.9979),
        'Upper court lamp upper left': (246.449, 6.794, 294.127),
        'Upper court lamp lower right': (246.807, 6.357, 294.1607),
    }, 186, 1.46, 2.71)
    check(data, 'Triple windows', {
        'Lower entrance lower left corner of big window': (242.567, 4.989, 294.2892),
        'Lower entrance upper left corner of big window': (242.567, 6.664, 294.2892),
        'Upper court west triple top left': (239.38, 6.664, 294.5678),
        'Upper court west triple top right': (241.534, 6.664, 294.3795),
        'Upper court west triple low left': (239.38, 4.989, 294.5678),
        'Upper court west triple low right': (241.534, 4.989, 294.3795),
        'Upper court west triple first cross': (240.0671, 5.82, 294.5077),
        'Upper court west triple second cross': (240.8469, 5.82, 294.4396),
        'Upper court east triple top right': (244.769, 6.664, 294.0968),
        'Upper court east triple low right': (244.769, 4.989, 294.0968),
        'Upper court east triple first cross': (243.2694, 5.82, 294.2279),
        'Upper court east triple second cross': (244.0666, 5.82, 294.1582),
        'Upper court light strip in west triple': (239.694, 6.356, 294.4923),
        'Upper court light strip in east triple': (242.887, 6.372, 294.2143),
        'Upper court low notice first panel': (242.719, 5.389, 294.203),
        'Upper court white mark on last panel': (244.342, 5.308, 294.0611),
    }, 357, 1.48, 3.1)
    check(data, 'Upper panes and end pier', {
        'Lower entrance upper inner right window': (254.225, 10.563, 293.2703),
        'Lower entrance low outer right window': (253.221, 8.933, 293.3581),
        'Upper court upper east sash top left': (253.221, 10.563, 293.3581),
        'Upper court upper east sash bottom right': (254.289, 8.895, 293.2647),
        'Upper court upper east sash centre rail': (253.723, 9.754, 293.3142),
        'Upper court east pair first upper corner': (247.277, 10.438, 293.8746),
        'Upper court east pair upper right': (248.959, 10.444, 293.7306),
        'Upper court east pair bottom right': (248.959, 9.039, 293.7306),
        'Upper court east pair lower left': (247.022, 9.039, 293.8999),
        'Upper court east pair cross': (247.999, 9.7415, 293.8145),
        'Upper court narrow pier top left': (254.636, 10.676, 293.5364),
        'Upper court narrow pier top right': (255.046, 10.676, 293.5006),
        'Upper court end of the belt lower': (254.647, 7.28, 293.4045),
        'Upper court end of the belt upper': (254.647, 7.656, 293.4045),
    }, 458, 2.5, 5.75)
    check(data, 'Short return', {
        'Upper court west single upper left': (236.0, 8.777, 300.985),
        'Upper court west single low left': (236.0, 7.495, 300.985),
        'Upper court west single lower row': (236.0, 5.394, 300.985),
        'Upper court west cross at right jamb': (236.848, 8.152, 300.985),
        'Upper court west cross at left jamb': (236.0, 8.152, 300.985),
        'Upper court west top right': (236.848, 8.777, 300.985),
        'Upper court west foot right': (236.848, 7.495, 300.985),
        'Upper court west lower top right': (236.848, 5.394, 300.985),
    }, 62, 1.39, 3.87)
    check(data, 'Screen and brick return', {
        'Lower entrance fence top outer': (255.141, 6.111, 297.923),
        'Lower entrance west corner of brick': (255.091, 12.658, 297.7571),
        'Upper court west corner of wire': (254.738, 6.111, 293.753),
        'Brick return upper triple left': (255.0981, 10.932, 299.2786),
        'Brick return upper triple right': (255.0077, 10.932, 303.4657),
        'Brick return upper triple sill left': (255.0512, 8.212, 299.2776),
        'Brick return upper triple sill right': (254.9607, 8.212, 303.4647),
        'Brick return upper triple first left stile': (255.1165, 9.269, 300.6974),
        'Brick return upper triple first right stile': (255.0873, 9.269, 302.0491),
        'Brick return upper triple bar': (255.1019, 9.269, 301.3732),
        'Brick return wall lamp': (254.5453, 11.371, 307.4586),
        'Brick return middle upper left': (254.9365, 10.932, 306.7594),
        'Brick return middle upper right': (254.9054, 10.932, 308.2001),
        'Brick return middle upper foot left': (254.8896, 8.212, 306.7584),
        'Brick return middle upper foot right': (254.8584, 8.212, 308.199),
        'Brick return middle upper rail': (255.005, 9.269, 307.4815),
        'Brick return lower triple top left': (255.0981, 6.715, 299.2786),
        'Brick return lower triple top right': (255.0077, 6.715, 303.4657),
        'Brick return belt over first window': (254.9902, 7.1, 301.4058),
        'Brick return belt at west end': (255.069, 7.1, 297.7567),
        'Brick return lower centre left': (254.9365, 6.715, 306.7594),
        'Brick return lower centre right': (254.9054, 6.715, 308.2001),
        'Brick return lower centre meeting rail': (255.005, 5.119, 307.4815),
        'Brick return roof at south corner': (254.6732, 12.658, 317.0966),
        'Brick return belt at south corner': (254.6512, 7.1, 317.0961),
        'Brick return last triple left': (254.8353, 10.932, 311.4448),
        'Brick return last triple right': (254.7472, 10.932, 315.5239),
        'Brick return last triple low left': (254.7883, 8.212, 311.4438),
        'Brick return last triple low right': (254.7002, 8.212, 315.5228),
        'Brick return lower end window left': (254.8353, 6.715, 311.4448),
        'Brick return lower end window right': (254.7472, 6.715, 315.5239),
    }, 754, 1.91, 6.8)
    check(data, 'Metalwork on the roof', {
        'Upper court top of white round vent': (254.369, 13.197, 292.924),
        'Brick return short hood near rooftop': (254.6951, 13.298, 314.74),
        'Brick return round hole on hood': (254.5576, 13.022, 315.7338),
        'Terrace roof high west cap': (240.952, 13.883, 293.301),
        'Terrace roof middle cap': (246.261, 14.049, 288.287),
        'Terrace roof bottom of nearer vent': (246.106, 13.532, 288.287),
        'Terrace roof base of west cap': (240.653, 12.791, 293.301),
        'Terrace roof low rooflight in the middle': (246.947, 13.059, 292.916),
    }, 118, 2.39, 6.1)
    check(data, 'Corner facing Grafton', {
        'Facing Grafton wide upper left': (255.8999, 10.932, 317.1231),
        'Facing Grafton wide upper right': (260.1999, 10.932, 317.216),
        'Facing Grafton wide upper sill left': (255.8988, 8.212, 317.1731),
        'Facing Grafton wide upper sill right': (260.1988, 8.212, 317.266),
        'Facing Grafton first stile': (256.6604, 9.269, 317.0875),
        'Facing Grafton second stile': (257.3557, 9.269, 317.1026),
        'Facing Grafton third stile': (258.7464, 9.269, 317.1326),
        'Facing Grafton fourth stile': (259.4417, 9.269, 317.1476),
        'Facing Grafton middle meeting rail': (258.0511, 9.269, 317.1156),
        'Facing Grafton wide lower left': (255.8999, 6.715, 317.1231),
        'Facing Grafton wide lower right': (260.1999, 6.715, 317.216),
        'Facing Grafton lower meeting rail': (258.0511, 5.119, 317.1156),
        'Facing Grafton upper pair left': (261.5476, 10.932, 317.2451),
        'Facing Grafton upper pair right': (262.9923, 10.932, 317.2763),
        'Facing Grafton bright brick limit': (255.8217, 12.236, 317.124),
        'Facing Grafton end of first lintel': (260.0837, 11.449, 317.216),
        'Facing Grafton top paired stile': (262.2706, 10.905, 317.2223),
        'Facing Grafton paired stile at rail': (262.2706, 9.269, 317.2223),
        'Facing Grafton wide first top stile': (256.6615, 10.894, 317.0951),
        'Facing Grafton left exposed sash at first meeting rail': (256.6617, 5.119, 317.0871),
        'Facing Grafton left exposed second stile at meeting rail': (257.3565, 5.119, 317.1021),
        'Facing Grafton left exposed third stile at meeting rail': (258.7452, 5.119, 317.1321),
        'Facing Grafton upper corner of narrow lower opening': (261.5474, 6.715, 317.2446),
    }, 212, 3.42, 9.54)


if __name__ == '__main__':
    terrace()
