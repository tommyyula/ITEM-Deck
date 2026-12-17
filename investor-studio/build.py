"""Build both offline editions. Run with --previews after editing source or media."""
import argparse
from pathlib import Path
from subprocess import run
import sys
root=Path(__file__).resolve().parent
p=argparse.ArgumentParser()
p.add_argument('--previews',action='store_true')
p.add_argument('--edition', choices=['brief','full','both'], default='brief')
p.add_argument('--verify',action='store_true')
p.add_argument('--out',type=Path,default=root.parent)
p.add_argument('--chrome')
args=p.parse_args()
matrix=['--langs','en,zh,ja','--themes','light,dark']
if args.chrome:matrix.extend(['--chrome',args.chrome])
for edition,entry,target in [('brief','index.html','item-ai-investor-brief-v7'),('full','full.html','item-ai-investor-v7')]:
    if args.edition not in [edition,'both']: continue
    file=args.out.resolve()/target/'index.html'
    file.parent.mkdir(parents=True,exist_ok=True)
    if args.previews:
        run(['node','scripts/build_previews.mjs','.','--entry',entry,'--out-prefix','assets/'+edition,*matrix],cwd=root,check=True)
    run([sys.executable,'scripts/build_single.py','.','--entry',entry,'-o',file,'--json'],cwd=root,check=True)
    if args.verify:
        run(['node','scripts/verify_deck.mjs',file,*matrix,'--offline','--expect-brand','#753BBD','--steps','--no-shots'],cwd=root,check=True)
