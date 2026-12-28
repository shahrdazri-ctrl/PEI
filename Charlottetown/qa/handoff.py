"""Offline consistency check for the project guide and handoff.

Run in Charlottetown/ after regenerating references. This checks local
destinations, heading fragments, and that the cited Google links come
from the registers. It does not check live panorama availability.
"""
import csv
from collections import Counter
from functools import lru_cache
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
FULL = (REPO / 'maloney/scene.js').exists() and (REPO / 'README.md').exists()


def rows(name):
    with (ROOT / name).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


@lru_cache(None)
def anchors(path):
    titles = re.findall(r'^#{1,6} (.+)$', path.read_text(encoding='utf-8'), re.M)
    return {re.sub(r'[^\w -]', '', s.strip().lower()).replace(' ', '-') for s in titles}


def check():
    register = rows('Street-View.csv')
    drafts = rows('continuation/Views.csv')
    direct = {r['Street View link'] for r in register + drafts + rows('Camera-positions.csv')}
    keys = {r['Model view'] for r in register + drafts if r['Model view']}
    ids = {r['Frame'] for r in drafts}
    docs = ['README.md', 'HANDOFF.md', 'PROJECT.md', 'street-view/README.md',
            'Model-references.md', 'continuation/README.md', 'continuation/Photos.md']
    if FULL:
        docs += ['../README.md', '../maloney/README.md']
        for k in ('../maloney/Street-View.csv', '../maloney/Camera-positions.csv'):
            direct.update(r['Street View link'] for r in rows(k))
    errors = []
    stats = Counter()
    for name in docs:
        path = (ROOT / name).resolve()
        content = path.read_text(encoding='utf-8')
        for i, line in enumerate(content.splitlines(), 1):
            for raw in re.findall(r'\]\(([^()\s]+)\)', line):
                url = urlsplit(raw)
                issue = None
                if url.hostname and url.hostname.endswith('google.com'):
                    stats['Street View citations'] += 1
                    if raw not in direct:
                        issue = 'unknown Maps link'
                elif url.hostname in ('localhost', '127.0.0.1'):
                    stats['local URLs'] += 1
                    if url.fragment and url.fragment not in ids and '#' + url.fragment not in keys:
                        issue = 'unknown local camera'
                elif url.scheme:
                    stats['other web references'] += 1
                    if url.scheme != 'https' or not url.hostname:
                        issue = 'bad external address'
                else:
                    dest = (path.parent / unquote(url.path)).resolve() if url.path else path
                    if not FULL and not dest.is_relative_to(ROOT):
                        stats['outside active-only archive'] += 1
                        continue
                    stats['local paths'] += 1
                    if not dest.is_relative_to(REPO) or not dest.exists():
                        issue = 'missing repository file'
                    elif url.fragment and dest.suffix == '.md':
                        stats['heading links'] += 1
                        if unquote(url.fragment) not in anchors(dest):
                            issue = 'missing heading'
                if issue:
                    errors.append(f'{name}:{i} {issue} {raw}')
    if errors:
        raise ValueError('\n'.join(errors[:25]) + f'\n{len(errors)} link issues')
    print(f'{len(docs)} Markdown files', dict(stats))

    # Use the real viewer parser for both the standalone-viewer jump
    # and the Maps share link. A panorama not registered in the current
    # model must remain a photo-only observation.
    js = """
    import {readReference} from './src/references.js'
    import {readFileSync} from 'node:fs'
    import assert from 'node:assert/strict'
    const load = path => JSON.parse(readFileSync(path,'utf8'))
    const places = load('places.json')
    const lookup = new Map()
    for (const [street,positions] of Object.entries(load('cameras.json'))) {
      for (const [x,z,id] of positions) lookup.set(id,[x,z,id,street])
    }
    for (const row of load(0)) {
      const name = row.Frame, pid = row['Panorama ID']
      const pose = readReference(row['Model view'], lookup, places)
      const maps = readReference(row['Street View link'], lookup, places)
      if (!lookup.has(pid)) {
        assert.equal(row['Model view'],'',name)
        assert.equal(row['QA argument'],'',name)
        assert.equal(maps,null,name)
        continue
      }
      const expected = ['Global X','Global Z','Heading','Pitch','Vertical FOV'].map(k=>Number(row[k]))
      assert.equal(pose?.id,pid,name)
      assert.equal(maps?.id,pid,name)
      assert.deepEqual([maps.heading,maps.pitch],expected.slice(2,4),name)
      assert.deepEqual([pose.x,pose.z,pose.heading,pose.pitch,pose.fov],expected,name)
      assert.deepEqual(row['QA argument'].slice(1).split(',').map(Number),expected,name)
    }
    """
    subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT,
                   input=json.dumps(drafts), text=True, check=True)
    print(f'{len(drafts)} notebook frames checked against the viewer parser')


if __name__ == '__main__':
    check()
