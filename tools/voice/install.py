# Put the clips of one or more split batches into the app: loudness-normalise, copy to voice/<lang>/,
# and add them to the voice table in js/voxt.js.   usage: python3 tools/voice/install.py <lang> <batch> [<batch> ...]
import sys,json,re,os,subprocess,shutil
here=os.path.dirname(os.path.abspath(__file__));root=os.path.abspath(os.path.join(here,'..','..'))
lg=sys.argv[1];B=json.load(open(os.path.join(here,'batches.json')))
p=os.path.join(root,'js','voxt.js');s=open(p,encoding='utf-8').read()
m=re.search(r'const VOXT=(\{.*?\});/\*VOXEND\*/',s,re.S);V=json.loads(m.group(1))
for i in map(int,sys.argv[2:]):
    for h,k,t in B[lg][i]:
        f=os.path.join(here,'work','new',lg,h+'.mp3')
        subprocess.run(['bash',os.path.join(here,'norm.sh'),f],check=True)
        shutil.copy(f,os.path.join(root,'voice',lg,h+'.mp3'));V[lg][k]=h;print(lg,h,t)
s=s[:m.start(1)]+json.dumps(V,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
open(p,'w',encoding='utf-8').write(s);print('voice table:',len(V[lg]),lg,'phrases')
