"""Verify and solve the west side of the college walk without activating it."""
from pathlib import Path

from review import ROOT, link, load, require
from tiepoints import solve


def check():
    data = load(Path(__file__).with_name('kent-west.json'))
    cameras = load(ROOT / 'cameras.json')
    stations = data['stations']
    views = set()
    for view in data['views']:
        name = view['camera']
        street = 'Kent Street' if name.startswith('K') or name == 'S7' else 'Cumberland Street'
        i = ['S5', 'S6', 'S7', 'K0', 'K1'].index(name)
        require(stations[i] in cameras[street], name)
        h, p, z = view['heading'], view['pitch'], view['zoom']
        require(view['url'] == link(stations[i][2], h, p, z), name)
        views.add((i, h, p, z))
        print(name, view['url'])
    used = set()
    print('Feature / Euston X, campus Y, Euston Z (m) / RMS (px)')
    for name, rows in data['points'].items():
        require(len({row[0] for row in rows}) == len(rows) >= 3, name)
        for i, h, u, v, z, p in rows:
            require(10 <= u <= 810 and 10 <= v <= 475, name)
            used.add((i, h, p, z))
        result = solve(data, rows)
        print(name, result['fitzroy'], result['rmsPowerPx'])
    require(used == views, 'Check camera settings against observations')
    print(len(data['points']), 'features from', sum(map(len, data['points'].values())), 'observations')


if __name__ == '__main__':
    check()
