#!/usr/bin/env python3
"""Build the inputs of the closing-slide backdrop image (step 1 of 2).

Reads the twin-warehouse film project (dops-new/work/cinema) and writes
  tools/twin/twin-data.js   window.TWIN_DATA: site geometry + inventory snapshot
  tools/twin/three.min.js   three.js r159, deprecation notice removed
  tools/twin/three-LICENSE.txt
These are build inputs: the deck does not load them. Step 2, node tools/twin/render.mjs,
draws the image the deck shows (assets/twin-1920.webp, assets/twin-2880.webp).

Only what the backdrop draws is kept. Lane names, dock numbers, model codes,
quantities and sales figures stay in the film project and are not copied here.
usage: python3 tools/build-twin.py"""
import json, pathlib, re, shutil

deck = pathlib.Path(__file__).resolve().parent.parent
work = deck.parent.parent / 'https-jira-logisticsteam-com-browse-dops-new' / 'work'
src = json.loads((work / 'cinema' / 'scene-data.json').read_text())

r2 = lambda v: round(v, 2)
out = {
    'site': src['site'],
    # [z, building]
    'docks': [[r2(d[1]), d[2]] for d in src['docks']],
    # [x, z, w, l]
    'trailers': [[r2(v) for v in t[:4]] for t in src['trailers']],
    'parking': [[r2(v) for v in t[:4]] for t in src['parking']],
    # [building, x, z, pallets, model index, pallet height, floor slots, direction]
    'lanes': [[l[1], r2(l[2]), r2(l[3]), l[4], l[6], l[8], l[9], l[12]] for l in src['lanes']],
    # screen size per model index, used for pallet height only
    'sizes': [s[1] for s in src['skus']],
    'hoursOut': src['hoursOut'],
    'hoursIn': src['hoursIn'],
    'pallets': sum(l[4] for l in src['lanes']),
}
assert out['pallets'] == src['facts']['pallets'], (out['pallets'], src['facts']['pallets'])
# the closing slide shows the count only as a rounded-down floor ("1.6 万+ 托" / "16K+ pallets" in assets/twin.js and assets/i18n.js):
# if a new snapshot drops below it, update that caption
assert out['pallets'] >= 16000, out['pallets']
data = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
(deck / 'tools' / 'twin' / 'twin-data.js').write_text('window.TWIN_DATA=' + data + ';\n')

three = (work / 'three.min.js').read_text()
three, n = re.subn(r'^console\.warn\([^)]*\),\s*', 'void 0,', three, count=1)
assert n == 1
(deck / 'tools' / 'twin' / 'three.min.js').write_text(three)
shutil.copyfile(work / 'three-LICENSE', deck / 'tools' / 'twin' / 'three-LICENSE.txt')

print('twin-data.js', len(data) // 1024, 'KB ·', out['pallets'], 'pallets ·', len(out['lanes']), 'lanes')
print('three.min.js', len(three) // 1024, 'KB')
