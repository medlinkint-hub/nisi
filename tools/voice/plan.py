# Plan a new recording batch from a text file (one phrase per line).
# usage: python3 tools/voice/plan.py <el|en> phrases.txt
# Prints the batch number and the text to give to the voice (phrases separated by blank lines).
import sys,json,re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def vhash(t):  # same FNV-1a as vhash() in js/app.js
    h=0x811c9dc5
    for c in t: h^=ord(c);h=(h*0x01000193)&0xffffffff
    return '%08x'%h
def norm(t,lg):
    t=t.lower()
    if lg=='en': t=t.replace('-',' ')
    return ' '.join(re.sub(r'[.,?!:;]',' ',t).split())
lg=sys.argv[1];ph=[l.strip() for l in open(sys.argv[2],encoding='utf-8') if l.strip()]
b=json.load(open('batches.json'));i=len(b[lg]);b[lg].append([[vhash(t),norm(t,lg),t] for t in ph])
json.dump(b,open('batches.json','w'),ensure_ascii=False)
print('batch',lg,i,'·',len(ph),'phrases\n---- text for the voice ----');print('\n\n'.join(ph))
