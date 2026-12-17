"""Maintainer-only import from the nine reviewed, immutable Git versions."""
from pathlib import Path
import subprocess,re,json,hashlib,posixpath
root=Path(__file__).parent
pins=[('01-yard','8bf747e2289ebee504aa3f565114dca08b7f183a'),('02-traction','e5bbd975353fe7cd9bcd85efe50a27ba4208a769'),('03-arn','5f705f5a3c73ce13963a8c6b366a932ea6cf6889'),('04-land','87c87b29d63dfe6ea7bac0befe0ee35fa00aa99b'),('06-scale','ae8e791f2c3e336f10e3845de6a9d4ab3acef42a'),('07-release','6706954d58613b9e50797152bc897b507c9da8b1'),('08-activation','21c1cde6046e24a5386afbf1c516cc75d23d58ef'),('11-vendors','0bf46ae84e2c299e943ec5dbca6cd5822c2e62e1'),('12-returns','fc944c04bba6000a747f8bc89943cf95e347f792')]
result={}
for scene,sha in pins:
 base='v7/scenes/'+scene+'/'
 files={}
 def read(name):
  p=posixpath.normpath(base+name)
  b=subprocess.check_output(['git','show',sha+':'+p]);files[p]=hashlib.sha256(b).hexdigest()
  text=b.decode()
  if scene=='03-arn' and name=='content.js':
   text=re.sub(r"case: '[^']*'", "case: '#arn-evidence'", text)
   text=re.sub(r"metrics: \{old: \[[^]]*\], newer: \[[^]]*\]\}", "metrics: {old: [], newer: []}", text)
   replacements={
    'status':['Anonymous illustrative flow · original production observations omitted.','匿名示例流程，已省略原生产观察值。','匿名の例示フロー。本番観測値は省略。'],
    'provenance':['Illustrative navigation and test conditions only. No measured speed or accuracy claim.','仅示例导航与测试条件，不宣称实测速度或准确率。','経路とテスト条件の例示のみ。実測速度や精度は主張しません。'],
    'caseSummary':['The reviewed handling path informs this anonymous illustration. Original counters, internal source link and production values are omitted. No successful execution receipt is supplied.','按已复审处理路径形成匿名示例。已省略原计数、内部来源链接与生产值，未提供执行成功回执。','審査済みの処理経路に基づく匿名例。元の回数、内部資料リンク、本番数値は省略。実行成功の応答はありません。'],
    'caseLink':['Original evidence withheld','原始证据未外发','原証拠は非掲載']}
   for key,values in replacements.items():
    count=[0]
    def replace(m):
     value=values[count[0]];count[0]+=1
     return key+": "+repr(value)
    text=re.sub(key+r": '[^']*'",replace,text)
  return text
 s=read('index.html')
 s=re.sub(r'<link\b[^>]*href="([^"]+)"[^>]*>',lambda m:'<style>'+read(m[1])+'</style>',s)
 scripts=[]
 def script(m):
  attr=m[1];src=re.search(r'src="([^"]+)"',attr)
  scripts.append(read(src[1]) if src else m[2]);return ''
 s=re.sub(r'<script([^>]*)>(.*?)</script>',script,s,flags=re.S)
 s=re.sub(r'</body>|</html>','',s)
 s+=''.join('<script>'+code.replace('</script','<\\/script')+'</script>' for code in scripts)+'</body></html>'
 result[scene]={'sha':sha,'files':files,'html':s}
(root/'sources.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
