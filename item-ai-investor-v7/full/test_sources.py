"""Verify exact source bytes, nested dependencies, and reproducible output."""
import hashlib
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
def source(commit, path):
    return subprocess.check_output(['git', 'show', f'{commit}:{path}'])

manifest = json.loads((HERE / 'sources.json').read_text())
for row in manifest:
    assert hashlib.sha256(source(row['commit'], row['path'])).hexdigest() == row['sha256'], row
reverse = 'b8c748764c6e24b99f5ca30a37f0e62a58fb03dd'
scale = 'ae8e791f2c3e336f10e3845de6a9d4ab3acef42a'
returns = 'fc944c04bba6000a747f8bc89943cf95e347f792'
round_commit = '36b7d2c094cbeca4f8a4e4dcc6b6846564881436'
for local, commit, original in [
    ('upstream-scale.js', scale, '06-scale/content.js'),
    ('returns.js', returns, '12-returns/returns.js'),
    ('upstream-round.js', returns, '12-returns/upstream-round.js'),
    ('upstream-round.js', round_commit, '10-round/round.js'),
]:
    assert source(reverse, 'v7/scenes/14-reverse/' + local) == source(commit, 'v7/scenes/' + original)
paths = [HERE / 'index.html', HERE / 'sources.json']
before = [p.read_bytes() for p in paths]
subprocess.run(['python3', str(HERE / 'build.py')], check=True)
assert before == [p.read_bytes() for p in paths]
assert len(manifest) == 55
print('PASS: 55 original hashes; exact 06/10/12 dependencies; reproducible build')
