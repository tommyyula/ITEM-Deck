"""Build only the full entry; upstream scene bytes are read from approved Git objects."""
import hashlib
import json
import posixpath
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOURCES = [
 ('01','01-yard','8bf747e2289ebee504aa3f565114dca08b7f183a'),
 ('02','02-traction','e5bbd975353fe7cd9bcd85efe50a27ba4208a769'),
 ('03','03-arn','5f705f5a3c73ce13963a8c6b366a932ea6cf6889'),
 ('04','04-land','87c87b29d63dfe6ea7bac0befe0ee35fa00aa99b'),
 ('06','06-scale','ae8e791f2c3e336f10e3845de6a9d4ab3acef42a'),
 ('07','07-release','6706954d58613b9e50797152bc897b507c9da8b1'),
 ('08','08-activation','21c1cde6046e24a5386afbf1c516cc75d23d58ef'),
 ('09','09-catalog','d9d47a56eb8b686f1200de1cb7f1d71775bd122d'),
 ('10','10-round','36b7d2c094cbeca4f8a4e4dcc6b6846564881436'),
 ('11','11-vendors','0bf46ae84e2c299e943ec5dbca6cd5822c2e62e1'),
 ('12','12-returns','fc944c04bba6000a747f8bc89943cf95e347f792'),
 ('13','13-recovery','f27ddb0835fb9b964e1593cafaaeaa9389e245c0'),
 ('14','14-reverse','b8c748764c6e24b99f5ca30a37f0e62a58fb03dd'),
]
def read(sha,path):
    return subprocess.check_output(['git','show',f'{sha}:{path}']).decode()
manifest=[]
def inline(sha, directory):
    base=f'v7/scenes/{directory}'
    def asset(name):
        path=posixpath.normpath(f'{base}/{name}')
        if not path.startswith(base+'/'): raise ValueError(path)
        data=read(sha,path)
        manifest.append({'path':path,'commit':sha,'sha256':hashlib.sha256(data.encode()).hexdigest()})
        return data
    html=asset('index.html')
    html=re.sub(r'<link\b[^>]*href="([^"]+\.css)"[^>]*>',lambda m:'<style>'+asset(m[1])+'</style>',html)
    # Deferred scripts must still run after the parsed DOM, in source order.
    deferred=[]
    def script(m):
        code=asset(m[2]).replace('</script','<\\/script')
        tag='<script>'+code+'</script>'
        if 'defer' in m[1]+m[3]: deferred.append(tag); return ''
        return tag
    html=re.sub(r'<script\b([^>]*?)src="([^"]+)"([^>]*)>\s*</script>',script,html)
    if deferred: html=html.replace('</body>', ''.join(deferred)+'</body>')
    return html
scenes={key:{'html':inline(sha,directory),'sha':sha} for key,directory,sha in SOURCES}
v6=read('9074598','item-ai-investor-v6/index.html')
cover=json.loads(re.search(r'<script type="application/json" id="page-data">(.*?)</script>',v6,re.S)[1])[0]
payload={'scenes':scenes,'cover':{k:cover[k] for k in ['title','kicker','sub','note']},'manifest':manifest}
data=json.dumps(payload,ensure_ascii=False).replace('</','<\\/')
(HERE/'index.html').write_text((HERE/'shell.html').read_text().replace('/*PAYLOAD*/',data))
(HERE/'sources.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(f'Built {len(scenes)} approved scenes, {len(manifest)} hashed source files')
