"""Join scene files to their observed features and generate a clickable GitHub index."""
from collections import defaultdict
from pathlib import Path
import json
import re


def scene_modules(root):
    """Walk the same nested static fragments assembled by sourceFiles.js."""
    modules = set()

    def collect(source):
        for name in re.findall(r'// INCLUDE ([\w/-]+)', source):
            if name in modules:
                raise ValueError('Repeated scene module ' + name)
            modules.add(name)
            collect((root / (name + '.js')).read_text(encoding='utf-8'))

    source = (root / 'scene.js').read_text(encoding='utf-8')
    collect(source.split('// Geometry begins')[1].split('// INCLUDE motion')[0])
    return modules


def annotated_model(path, view):
    """Keep one clickable source next to the model without altering its code."""
    label = ' '.join(view[0].split())
    code = path.read_bytes()
    marker = b'// Street View source: '
    if code.startswith(marker):
        # Only replace the two lines owned by this generator. A hand edit
        # or a partial merge must never consume the first line of geometry.
        _, sep, rest = code.partition(b'\n')
        url, next_line, code = rest.partition(b'\n')
        if not (sep and next_line and re.fullmatch(rb'// https://www\.google\.com/maps/@\?[^\s]+\r?', url)):
            raise ValueError(f'Check the first two lines of {path.name} for an incomplete source header')
    eol = b'\r\n' if b'\r\n' in code else b'\n'
    header = marker + label.encode('utf-8') + b' (see Street-View.csv)' + eol
    return header + b'// ' + view[1].encode('ascii') + eol + code


def index_models(root, cameras, rows, link):
    mapping = json.loads((root / 'model-sources.json').read_text(encoding='utf-8'))
    shared = set(mapping['shared'])
    sources = defaultdict(list)
    by_file = defaultdict(list)
    for row in rows[1:]:
        name, url, path = row[:3]
        key = name if path == 'places.json' else Path(path).stem + '/' + name
        sources[key].append(row)
        by_file[Path(path).stem].append(row)
    modules, matches, leads = set(), defaultdict(list), {}
    page = ['# Street View by model file', '',
            'Find a JavaScript filename or a place with **Ctrl+F** or **⌘F**. '
            'The first column opens the source code. The other links open Google Maps. '
            'Numbered links show additional measurements of the same feature.', '',
            'A *review* link marks a separate inspection angle. '
            'The [full CSV](Street-View.csv) and [CSVs by camera street](street-view/README.md) include close-ups. '
            'The camera address can differ from the façade in view. '
            'Its **View type** column distinguishes recorded views from measurement frames. '
            'See [all cameras](Camera-positions.csv) for the positions between buildings.', '']
    page.append(' · '.join(f'[{street}](#{street.lower().replace(" ", "-")})'
                           for street in mapping['streets']))
    for street, group in mapping['streets'].items():
        page.extend(['', '## ' + street, '', '| JavaScript | Street View |', '|---|---|'])
        for module, subjects in group.items():
            if module in modules or module in shared or not subjects:
                raise ValueError('Missing or duplicate model reference for ' + module)
            modules.add(module)
            file = module + '.js'
            anchors = []
            for subject in subjects:
                if isinstance(subject, dict):
                    label, pid = subject['label'], subject['pano']
                    h, p, z = subject['heading'], subject['pitch'], subject['zoom']
                    url = link(pid, h, p, z)
                    row = [label, url, 'model-sources.json', 1, '', cameras[pid][2], h, p, z, pid]
                    rows.append(row)
                    related = [row]
                    anchors.append(f'[{label}]({url}) *review*')
                elif subject.endswith('/*'):
                    related = by_file[subject[:-2]]
                    anchors.append(f'[{len(related)} detail observations](Street-View.csv)')
                else:
                    related = sources[subject]
                    if related:
                        label = related[0][0].split(' • ')[-1].replace('|', r'\|')
                        anchors.append(' '.join(f'[{label if i == 1 else i}]({row[1]})'
                                                for i, row in enumerate(related, 1)))
                if not related:
                    raise ValueError(f'{file} points to missing subject {subject!r}')
                leads.setdefault(root / file, []).extend(related)
                for row in related:
                    matches[id(row)].append(file)
            page.append(f'| [{file}]({file}) | ' + ' · '.join(anchors) + ' |')

    included = scene_modules(root)
    difference = included ^ (modules | shared)
    if difference:
        raise ValueError('Update model-sources.json for ' + ', '.join(sorted(difference)))
    rows[0].append('Model files')
    for row in rows[1:]:
        row.append(', '.join(sorted(set(matches[id(row)]))))
    page.extend(['', '## Shared code', '',
                 'The following files build shared geometry, materials and rendering utilities. '
                 'Their uses are documented with the buildings and streets above.', '',
                 ' · '.join(f'[{name}.js]({name}.js)' for name in sorted(shared)), '',
                 'Generated by [coverage.py](coverage.py) from [model-sources.json](model-sources.json). '
                 '[How to update the links](README.md#street-view-references).', ''])
    return '\n'.join(page).encode('utf-8'), leads
