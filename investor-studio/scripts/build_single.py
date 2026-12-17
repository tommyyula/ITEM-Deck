#!/usr/bin/env python3
"""Bundle a Keynote HTML Deck directory into a single offline-ready HTML file (file://).

Usage:
  python3 build_single.py <deck_dir> [-o out.html] [--entry index.html]
                          [--runtime-manifest manifest.json]
                          [--svg-sprite assets/icons.svg:prefix] [--json]
"""
import argparse
import base64
import json
import re
import sys
from pathlib import Path

MIME = {
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.css': 'text/css',
    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
}
MEDIA_EXT = '(?:webp|png|jpe?g|gif|svg|mp4|webm|xlsx|woff2?)'
STATIC_MEDIA = re.compile(r'(?<![\w/.-])assets/[\w./-]+\.' + MEDIA_EXT + r'(?:\?[\w.=&-]*)?(?![\w/.-])')


def strip_query(p: str) -> str:
    return re.split(r'[?#]', p, maxsplit=1)[0]


def parse_args():
    ap = argparse.ArgumentParser(
        description='Bundle a Keynote HTML Deck into a self-contained single HTML file.'
    )
    ap.add_argument('deck_dir', help='Deck source directory containing index.html and assets/')
    ap.add_argument('-o', '--output', help='Output HTML path (default: <deck_dir>/dist/deck.html)')
    ap.add_argument('--entry', default='index.html', help='Entry HTML filename (default: index.html)')
    ap.add_argument(
        '--runtime-manifest',
        help='Optional JSON file: {"patches":{"rel.js":[{"old":"...","new":"...","count":1}]}, "assets":["assets/..."]}',
    )
    ap.add_argument(
        '--svg-sprite',
        help='Optional external SVG sprite to inline for file:// support, format: <rel_path>:<id_prefix>',
    )
    ap.add_argument('--json', action='store_true', help='Print structured JSON summary to stdout')
    return ap.parse_args()


def main():
    args = parse_args()
    root = Path(args.deck_dir).resolve()
    entry = (root / args.entry).resolve()
    if not entry.is_file():
        sys.exit(f'Entry HTML not found: {entry}')

    out = Path(args.output).resolve() if args.output else (root / 'dist' / 'deck.html')
    stats = {}

    def rel(path: Path) -> str:
        return path.resolve().relative_to(root).as_posix()

    def data_uri(path: Path) -> str:
        resolved = path.resolve()
        if not resolved.is_file():
            sys.exit(f'Missing asset referenced in deck: {path}')
        ext = resolved.suffix.lower()
        if ext not in MIME:
            sys.exit(f'Unsupported asset MIME extension ({ext}): {resolved}')
        key = rel(resolved)
        stats[key] = stats.get(key, 0) + 1
        return f'data:{MIME[ext]};base64,' + base64.b64encode(resolved.read_bytes()).decode('ascii')

    def patch(text: str, old: str, new: str, count: int, where: str) -> str:
        found = text.count(old)
        if found != count:
            sys.exit(f'{where}: expected {count}x {old!r}, found {found}')
        return text.replace(old, new)

    def inline_static_media(text: str) -> str:
        return STATIC_MEDIA.sub(lambda m: data_uri(root / strip_query(m.group(0))), text)

    def inline_css(path: Path) -> str:
        if not path.is_file():
            sys.exit(f'Missing stylesheet: {path}')
        css = path.read_text(encoding='utf-8')

        def replace_url(m):
            q, ref = m.group(1), m.group(2).strip()
            if not ref or ref.startswith(('data:', '#', 'http:', 'https:', 'blob:')):
                return m.group(0)
            return f'url({q}{data_uri(path.parent / strip_query(ref))}{q})'

        css = re.sub(r'url\((["\']?)([^"\')]+)\1\)', replace_url, css)
        if '</style' in css.lower():
            sys.exit(f'{rel(path)}: contains </style which would break inline <style>')
        return css

    manifest = {}
    if args.runtime_manifest:
        mpath = Path(args.runtime_manifest).resolve()
        if not mpath.is_file():
            sys.exit(f'Runtime manifest not found: {mpath}')
        manifest = json.loads(mpath.read_text(encoding='utf-8'))

    js_patches = manifest.get('patches', {})
    runtime_assets = [root / p for p in manifest.get('assets', [])]

    def inline_js(path: Path) -> str:
        if not path.is_file():
            sys.exit(f'Missing script: {path}')
        js = path.read_text(encoding='utf-8')
        key = rel(path)
        for item in js_patches.get(key, []):
            js = patch(js, item['old'], item['new'], int(item.get('count', 1)), key)
        js = inline_static_media(js)
        if re.search(r'<!--|<script', js, re.I):
            sys.exit(f'{key}: contains raw <!-- or <script which breaks inline <script>')
        return js.replace('</script', '<\\/script').replace('</SCRIPT', '<\\/SCRIPT')

    def resolver_script() -> str:
        amap = {rel(p): data_uri(p) for p in runtime_assets}
        return (
            '<script>\n'
            '(() => {\nconst M = ' + json.dumps(amap, separators=(',', ':')) + ';\n'
            "const dir = new URL('.', location.href).href;\n"
            'window.__A = p => {\n'
            '  const href = new URL(String(p), location.href).href.split(/[?#]/)[0];\n'
            '  const k = href.startsWith(dir) ? decodeURIComponent(href.slice(dir.length)) : null;\n'
            '  if (k && k in M) return M[k];\n'
            "  console.error('[single-file] asset not bundled:', p);\n"
            '  return p;\n'
            '};\n})();\n</script>'
        )

    def inline_sprite_svg(spec: str) -> str:
        if ':' not in spec:
            sys.exit('--svg-sprite must use format <rel_path>:<prefix>')
        rel_path, prefix = spec.split(':', 1)
        spath = root / rel_path
        if not spath.is_file():
            sys.exit(f'SVG sprite not found: {spath}')
        svg = spath.read_text(encoding='utf-8')
        body = svg[svg.index('>', svg.index('<svg')) + 1:svg.rindex('</svg>')]
        if prefix:
            n = body.count('<symbol id="')
            body = patch(body, '<symbol id="', f'<symbol id="{prefix}', n, rel_path)
        return (
            '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" '
            'style="position:absolute;width:0;height:0;overflow:hidden">' + body + '</svg>'
        )

    html = entry.read_text(encoding='utf-8')

    link_re = re.compile(r'<link\b(?=[^>]*\brel=["\']stylesheet["\'])(?=[^>]*\bhref=["\']([^"\']+)["\'])[^>]*>', re.I)
    html = link_re.sub(lambda m: '<style>\n' + inline_css(root / strip_query(m.group(1))) + '\n</style>', html)

    script_re = re.compile(r'<script\b(?=[^>]*\bsrc=["\']([^"\']+)["\'])[^>]*>\s*</script>', re.I)
    html = script_re.sub(lambda m: '<script>\n' + inline_js(root / strip_query(m.group(1))) + '\n</script>', html)

    html = inline_static_media(html)

    unbundled = re.findall(r'(?:src|href)=["\'](?!data:|#|https?:|mailto:|tel:|javascript:|blob:)([^"\'$]+)["\']', html)
    if unbundled:
        sys.exit(f'Unbundled relative references left: {sorted(set(unbundled))[:10]}')

    if runtime_assets:
        html = patch(html, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + resolver_script(), 1, args.entry)
    if args.svg_sprite:
        html = patch(html, '</body>', inline_sprite_svg(args.svg_sprite) + '\n</body>', 1, args.entry)

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding='utf-8')

    summary = {
        'output': str(out),
        'bytes': out.stat().st_size,
        'embedded_count': len(stats),
        'duplicates': {k: n for k, n in stats.items() if n > 1},
    }
    if args.json:
        print(json.dumps(summary, ensure_ascii=False, indent=2))
    else:
        print(f'{out}  {summary["bytes"] / 1e6:.2f} MB  ({len(stats)} assets embedded)')


if __name__ == '__main__':
    main()
