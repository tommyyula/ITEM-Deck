"""Deterministic offline builder; reviewed source bundle supplies the models."""
from pathlib import Path
from decimal import Decimal
import json,subprocess
root=Path(__file__).parent
sources=json.loads((root/'sources.json').read_text())
# Execute only the reviewed round and return model scripts, never the preview DOM.
model_program="""
const fs=require('fs'),vm=require('vm');
const sources=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));
const scripts=[...sources['12-returns'].html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
const ctx={};for(const s of scripts.slice(0,2))vm.runInNewContext(s[1],ctx);
const values={};for(const diluted of [false,true])for(const multiple of [3,5,10]){
values[(diluted?'DIL':'BASE')+multiple]=ctx.ItemReturns.calculate({multiple,diluted,years:5}).equityUSD;}
console.log(JSON.stringify(values));
"""
values=json.loads(subprocess.check_output(['node','-e',model_program,str(root/'sources.json')]))
shell=(root/'shell.html').read_text()
for key,number in values.items():
 for suffix,unit in [('B',10**9),('YI',10**8)]:
  value=format(Decimal(number)/Decimal(unit),'f').rstrip('0').rstrip('.')
  shell=shell.replace('__'+key+'_'+suffix+'__',value)
assert '__BASE' not in shell and '__DIL' not in shell
payload=json.dumps(sources,ensure_ascii=False).replace('<','\\u003c')
(root/'index.html').write_text(shell.replace('/* REVIEWED_SOURCES */',payload))
