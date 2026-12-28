"""Check the separate W33–W39 study without activating cameras or editing assets."""
from pathlib import Path

from review import assemble, link, load, require
from comparison_heights import extend, read
from tiepoints import solve


def check():
    frames, _ = assemble()
    data = load(Path(__file__).with_name('north-wall.json'))
    views = data['views']
    require(len(views) == len(data['stations']) == 7, 'Need W33 through W39')
    for i, view in enumerate(views):
        key = view['camera']
        frame = frames[key]
        require(key == f'W{i+33}', key)
        require(data['stations'][i] == [frame['X'], frame['Z'], frame['pano']], key)
        require(link(frame['pano'], view['heading'], view['pitch'], view['zoom']) == view['url'], key)
    for name, rows in data['points'].items():
        require(len({row[0] for row in rows}) == len(rows) >= 3, name)
        for i, h, u, v, zoom, pitch in rows:
            require(0 <= i < len(views) and 10 <= u <= 810 and 10 <= v <= 475, name)
            view = views[i]
            require((h, pitch, zoom) == (view['heading'], view['pitch'], view['zoom']), name)

    # Triangulate from W33–W36 first, keeping W37–W39 out of the baseline.
    heights = read('assets/comparison-heights.json')
    extend(heights, '../continuation/north-wall', 4, 3)
    print(sum(map(len, data['points'].values())), 'observations')
    print('Subject / Euston X, relative Y, Euston Z / RMS pixels / residuals in observation order')
    for name, rows in data['points'].items():
        result = solve(data, rows, heights)
        print(name, result['fitzroy'], result['rmsPowerPx'], result['offsetsPx'])


if __name__ == '__main__':
    check()
