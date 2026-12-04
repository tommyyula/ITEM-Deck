#!/usr/bin/env python3
"""Bundle deck v3 into ONE self-contained HTML file that opens straight from disk (file://).

usage: python3 tools/build-single.py [out.html]      (default: dist/unis-omnichannel-fulfillment-v3.html)

What gets inlined
  - <link rel=stylesheet> / <script src>      → <style> / <script>, CSS url() → data URIs
  - static media paths (assets/….webp|png|jpg|svg|mp4|xlsx) in HTML / CSS / JS → data URIs
  - paths the JS builds at runtime (logos, site photos, aerials, xlsx downloads, the lazily
    loaded 3D scripts) → an asset map in <head>, looked up through window.__A(path)
  - the ItemGPT icon sprite → inline <svg> (external <use href> does not work from file://)
Every runtime-path rewrite is asserted by exact match count, so a source change that moves
one of them fails the build instead of silently shipping a broken page.
"""
import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist' / 'unis-omnichannel-fulfillment-v3.html'

MIME = {
    '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.js': 'text/javascript', '.css': 'text/css',
    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}
MEDIA = r'(?:webp|png|jpe?g|svg|mp4|xlsx)'
STATIC_MEDIA = re.compile(r'(?<![\w/.-])assets/[\w./-]+\.' + MEDIA + r'(?:\?[\w.=&-]*)?(?![\w/.-])')

stats = {}   # rel path → number of times embedded


def rel(path):
    return path.resolve().relative_to(ROOT).as_posix()


def data_uri(path):
    if not path.is_file():
        sys.exit(f'missing asset: {rel(path) if path.is_absolute() else path}')
    key = rel(path)
    stats[key] = stats.get(key, 0) + 1
    return f'data:{MIME[path.suffix.lower()]};base64,' + base64.b64encode(path.read_bytes()).decode()


def strip_query(p):
    return re.split(r'[?#]', p, maxsplit=1)[0]


def patch(text, old, new, count, where):
    found = text.count(old)
    if found != count:
        sys.exit(f'{where}: expected {count}× {old!r}, found {found} — update build-single.py')
    return text.replace(old, new)


def inline_static_media(text):
    return STATIC_MEDIA.sub(lambda m: data_uri(ROOT / strip_query(m.group(0))), text)


def inline_css(path):
    css = path.read_text()

    def url(m):
        q, ref = m.group(1), m.group(2)
        if ref.startswith(('data:', '#', 'http:', 'https:')):
            return m.group(0)
        return f'url({q}{data_uri(path.parent / strip_query(ref))}{q})'

    css = re.sub(r'url\((["\']?)([^"\')]+)\1\)', url, css)
    if '</style' in css.lower():
        sys.exit(f'{rel(path)}: contains </style')
    return css


# ---------- JS sources: rewrite the paths built at runtime ----------
RUNTIME = '${__A(`%s`)}'   # inside an existing template literal

JS_PATCHES = {
    'deck.js': [
        ('assets/logos/${file}', RUNTIME % 'assets/logos/${file}', 1),
    ],
    'assets/portal.js': [
        ('assets/real/${image}', RUNTIME % 'assets/real/${image}', 1),
        ('assets/real/${file}', RUNTIME % 'assets/real/${file}', 1),
        ('assets/portal-aerial-${facility.id}.webp', RUNTIME % 'assets/portal-aerial-${facility.id}.webp', 1),
    ],
    'assets/itemgpt.js': [
        ('href="assets/itemgpt-icons.svg#${name}"', 'href="#ig-${name}"', 1),
        ('href="assets/${workbook.name}"', 'href="${__A(`assets/${workbook.name}`)}"', 1),
    ],
    'assets/warehouse-cover.js': [   # the 3D engine loads three.js + scene scripts on demand
        ("new URL('.', document.currentScript.src)", "new URL('assets/', location.href)", 1),
        ('script.src = new URL(path, base);', 'script.src = __A(new URL(path, base).href);', 1),
    ],
}

# files reached only through the runtime lookups above
RUNTIME_ASSETS = (
    [p for p in (ROOT / 'assets/logos').iterdir() if p.name in (ROOT / 'deck.js').read_text()]
    + [p for p in (ROOT / 'assets/real').glob('*.webp') if f"'{p.name}'" in (ROOT / 'assets/portal.js').read_text()]
    + sorted((ROOT / 'assets').glob('portal-aerial-*.webp'))
    + [p for p in (ROOT / 'assets').glob('*.xlsx') if f"'{p.name}'" in (ROOT / 'assets/itemgpt-el-paso.js').read_text()]
    + [ROOT / 'tools/twin/three.min.js', ROOT / 'assets/warehouse-layout.js', ROOT / 'assets/warehouse-scene.js']
)


def inline_js(path):
    js = path.read_text()
    for old, new, n in JS_PATCHES.get(rel(path), []):
        js = patch(js, old, new, n, rel(path))
    js = inline_static_media(js)
    if re.search(r'<!--|<script', js, re.I):
        sys.exit(f'{rel(path)}: contains <!-- or <script, which breaks an inline <script>')
    return js.replace('</script', '<\\/script').replace('</SCRIPT', '<\\/SCRIPT')


def resolver_script():
    amap = {rel(p): data_uri(p) for p in RUNTIME_ASSETS}
    return ('<script>\n/* single-file build: assets the JS resolves at runtime (see tools/build-single.py) */\n'
            '(() => {\nconst M = ' + json.dumps(amap, separators=(',', ':')) + ';\n'
            "const dir = new URL('.', location.href).href;\n"
            'window.__A = p => {\n'
            '  const href = new URL(String(p), location.href).href.split(/[?#]/)[0];\n'
            '  const k = href.startsWith(dir) ? decodeURIComponent(href.slice(dir.length)) : null;\n'
            "  if (k && k in M) return M[k];\n"
            "  console.error('[single-file] asset not bundled:', p);\n"
            '  return p;\n};\n})();\n</script>')


def icon_sprite():
    svg = (ROOT / 'assets/itemgpt-icons.svg').read_text()
    body = svg[svg.index('>', svg.index('<svg')) + 1:svg.rindex('</svg>')]
    body = patch(body, '<symbol id="', '<symbol id="ig-', body.count('<symbol id="'), 'itemgpt-icons.svg')
    return ('<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" '
            'style="position:absolute;width:0;height:0;overflow:hidden">' + body + '</svg>')


# ---------- page ----------
html = (ROOT / 'index.html').read_text()

html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
              lambda m: '<style>\n' + inline_css(ROOT / strip_query(m.group(1))) + '\n</style>', html)
html = re.sub(r'<script src="([^"]+)"></script>',
              lambda m: '<script>\n' + inline_js(ROOT / strip_query(m.group(1))) + '\n</script>', html)
html = inline_static_media(html)

if re.search(r'(?:src|href)="(?!data:|#|https?:|mailto:)[^"$]+"', html):
    left = re.findall(r'(?:src|href)="(?!data:|#|https?:|mailto:)[^"$]+"', html)
    sys.exit(f'unbundled references left: {sorted(set(left))[:10]}')

html = patch(html, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + resolver_script(), 1, 'index.html')
html = patch(html, '</body>', icon_sprite() + '\n</body>', 1, 'index.html')

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(html)

dupes = {k: n for k, n in stats.items() if n > 1}
print(f'{rel(OUT)}  {OUT.stat().st_size / 1e6:.1f} MB  ({len(stats)} assets embedded)')
if dupes:
    print('embedded more than once:', ', '.join(f'{k}×{n}' for k, n in sorted(dupes.items())))
