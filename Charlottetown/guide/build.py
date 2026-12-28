"""Build the optional offline reading edition of the project and handoff.

Run python3 guide/build.py in Charlottetown/ after npm ci. Only this
documentation export uses Pandoc (GFM reader, tested with 3.1.11.1).
The viewer and its two build targets do not depend on this file.
"""
import argparse
from base64 import b64encode
from html import escape, unescape
import json
from pathlib import Path
import posixpath
import re
import subprocess
from urllib.parse import quote, urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
REPO = 'https://github.com/shahrdazri-ctrl/PEI'
PAGES = {
    'PROJECT.md': ('project', 'Illustrated tour'),
    'HANDOFF.md': ('handoff', 'Agent handoff'),
    'continuation/README.md': ('next', 'The next block'),
    'continuation/Photos.md': ('photos', 'Photo list'),
}
OUT = ROOT / 'Field-Guide.html'


def read(path):
    return (ROOT / path).read_text(encoding='utf-8')


def embed(match):
    path = (HERE / match.group(1)).resolve()
    assert path.parent == HERE and path.suffix == '.jpg'
    return 'src="data:image/jpeg;base64,' + b64encode(path.read_bytes()).decode() + '"'


def chapter(name, key):
    result = subprocess.run(
        ['pandoc', '-f', 'gfm', '-t', 'html5', '--wrap=none', '--no-highlight'],
        input=read(name), text=True, stdout=subprocess.PIPE, check=True).stdout

    def href(m):
        url = urlsplit(unescape(m[1]))
        if url.scheme:
            assert url.scheme == 'https' or (url.scheme == 'http' and url.hostname in ('127.0.0.1', 'localhost'))
            return m[0] + ' target="_blank" rel="noopener noreferrer"'
        target = posixpath.normpath(posixpath.join(posixpath.dirname(name), url.path)) if url.path else name
        if target in PAGES:
            identity = PAGES[target][0] + ('-' + url.fragment if url.fragment else '')
            return 'href="#' + escape(identity) + '"'
        if target.startswith('../'):
            path = target[3:]
        else:
            path = 'Charlottetown' if target == '.' else 'Charlottetown/' + target
        folder = url.path.endswith('/') or (ROOT / target).is_dir()
        result = REPO + ('/tree/main/' if folder else '/blob/main/') + quote(path)
        if url.fragment:
            result += '#' + url.fragment
        return 'href="' + escape(result) + '" target="_blank" rel="noopener noreferrer"'

    result = re.sub(r' id="([^"]+)"', lambda m: ' id="' + key + '-' + m[1] + '"', result)
    result = re.sub(r'href="([^"]+)"', href, result)
    result = re.sub(r'src="(?:\.\./)?guide/([\w-]+\.jpg)"', embed, result)
    result = re.sub(r'<table>.*?</table>', lambda m:
                    '<div class="table-wrap' + (' pairs' if '<img ' in m[0] else '') +
                    '" tabindex="0">' + m[0] + '</div>', result, flags=re.S)
    # The regular chapter navigation already gives access to these shortcuts.
    if key == 'project':
        result = result.replace('Maloney Drive to Holland College</h1>',
                                'Maloney&nbsp;Drive to Holland&nbsp;College</h1>')
        result = re.sub(r'<p><strong>A field guide .*?</strong></p>\n', '', result, count=1)
        result = re.sub(r'<p><a [^\n]+Download this viewer[^\n]+</p>\n', '', result, count=1)
    return result.replace('↗', '<span class="out" aria-hidden="true">→</span>')


def make():
    version = json.loads(read('package.json'))['version']
    poses = json.loads(read('assets/observations.json'))
    cameras = json.loads(read('cameras.json'))
    stats = f"{len(poses['poses']):,} reference rows · {sum(map(len, cameras.values())):,} cameras"
    series = list(PAGES.values()) + [('index', 'Source index')]
    source = f'''<h1>Find a Street View source</h1>
<p>Search {len(poses["poses"]):,} references in the released model. Look up a place, feature,
street, panorama ID or JavaScript filename. You can also paste a direct Maps link from the register.
For unbuilt work start with the <a href="#photos">next block’s photo list</a>.</p>
<div class="search">
<label for="query">Search the reference register</label>
<input type="search" id="query" placeholder="Try a street, place or filename" autocomplete="off">
<div class="examples"><span>Try</span>
<button>blueHouse.js</button><button>adlReceiving.js</button><button>Gutter west</button>
<button>Fitzroy Street</button><button>Hashem’s Variety</button></div>
</div>
<p class="subtle">Choose <b>Street View</b> for the photograph. Copy the model view into
<b>Places</b> in the Three.js viewer. The links to code and data open GitHub.</p>
<noscript>Use <a href="{REPO}/blob/main/Charlottetown/street-view/README.md">the street tables on GitHub</a>
or enable JavaScript for local search.</noscript>
<div id="total" role="status"></div>
<div id="results"></div><button hidden id="more">Show more</button>'''
    sections = [chapter(name, key) for name, (key, title) in PAGES.items()] + [source]
    short = ['Tour', 'Handoff', 'Block', 'Photos', 'Index']
    nav, body = '', ''
    for n, ((key, title), content) in enumerate(zip(series, sections), 1):
        nav += (f'<a href="#{key}" aria-label="{title}"><span>{n:02}</span>'
                f'<b>{title}</b><i>{short[n-1]}</i></a>\n')
        after = series[n] if n < len(series) else series[0]
        label = 'Next' if n < len(series) else 'Back to'
        body += f'''<article id="{key}" aria-label="{title}">
<div class="mast"><span>Prince Edward Island</span><span>{n:02} / {len(series):02}</span></div>
{content}
<a class="next" href="#{after[0]}">{label} · {after[1]} <span aria-hidden="true">→</span></a>
</article>'''
    data = json.dumps([poses, cameras], ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    # Bundle the production viewer's tested source parser instead of copying
    # its query rules or reconstructing the links from display labels.
    script = subprocess.run(['node', '--input-type=module', '-e', """
        import {build} from 'esbuild'
        const out=await build({entryPoints:['guide/reader.js'],write:false,
          platform:'browser',format:'iife',bundle:true,target:'es2020',charset:'utf8'})
        process.stdout.write(out.outputFiles[0].text)
        """], cwd=ROOT, check=True, stdout=subprocess.PIPE, text=True).stdout
    assert '</script' not in script.lower()
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="application-version" content="{version}">
<title>Charlottetown · Field guide and handoff · {version}</title>
<style>{read("guide/print.css")}</style>
</head>
<body>
<a class="skip" href="#content">Skip to the text</a>
<aside>
<a class="brand" href="#project">
<svg viewBox="0 0 56 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">
<path d="M3 29 L27 7 L51 29 M9 23 V38 M45 23 V38 M21 38 V24 H33 V38"/>
<path stroke="#97cfbb" d="M3 38 Q9 35 15 38 T27 38 T39 38 T51 38 M3 45 Q9 42 15 45 T27 45 T39 45 T51 45"/>
</svg><div>Charlottetown<small>Field guide · {version}</small></div></a>
<nav id="chapters" aria-label="Chapters">{nav}</nav>
<nav id="topics" aria-label="In this chapter"></nav>
<footer>
<a href="{REPO}" target="_blank" rel="noopener">GitHub <span class="out" aria-hidden="true">→</span></a>
<a href="{REPO}/raw/refs/heads/main/Charlottetown/Charlottetown.html" target="_blank" rel="noopener">3D viewer ↓</a>
</footer>
</aside>
<main id="content" tabindex="-1">
{body}
<div class="end">Charlottetown · Three.js {version} · {stats}</div>
</main>
<script id="register" type="application/json">{data}</script>
<script>{script}</script>
</body></html>
'''.encode('utf-8')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--check', action='store_true')
    args = ap.parse_args()
    html = make()
    if args.check:
        if not OUT.is_file() or OUT.read_bytes() != html:
            raise SystemExit('Run python3 guide/build.py to refresh the reading edition')
    else:
        OUT.write_bytes(html)
    print(OUT.name, len(html), 'bytes')
