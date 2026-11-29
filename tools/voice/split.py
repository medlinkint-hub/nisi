# split one recorded batch (work/g/<lang>-<batch>.wav) into one clip per phrase (work/new/<lang>/<hash>.mp3)
# usage: python3 tools/voice/split.py <lang> <batch>
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('work/g',exist_ok=True)
import sys,json,subprocess,re,os
lg,i=sys.argv[1],int(sys.argv[2]); wav=f'work/g/{lg}-{i}.wav'
items=json.load(open('batches.json'))[lg][i]; N=len(items)
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav],capture_output=True,text=True).stdout)
o=subprocess.run(['ffmpeg','-hide_banner','-i',wav,'-af','silencedetect=noise=-42dB:d=0.1','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
if len(en)<len(st): en.append(dur)
ch=[];p=0.0
for a,b in zip(st,en):
    if a-p>0.04: ch.append([p,a])
    p=b
if dur-p>0.04: ch.append([p,dur])
M=len(ch)
if M<N: print(lg,i,'TOO FEW CHUNKS',M,N); sys.exit(1)
V='αεηιουωάέήίόύώϊϋΐΰaeiouy'
def syl(t):
    t=t.lower(); return max(1,len(re.findall('['+V+']+',t)))+0.6*len(re.findall(r'[,.;:?!]',t[:-1]))
w=[syl(x[2]) for x in items]
speech=sum(b-a for a,b in ch); k=(ch[-1][1]-ch[0][0]-0.9*(N-1))/sum(w)
INF=1e18; best=[[INF]*(M+1) for _ in range(N+1)]; back=[[0]*(M+1) for _ in range(N+1)]; best[0][0]=0
for ii in range(1,N+1):
    e=k*w[ii-1]
    for b in range(ii,M-(N-ii)+1):
        for a in range(max(ii-1,b-12),b):
            if best[ii-1][a]>=INF: continue
            span=ch[b-1][1]-ch[a][0]; gaps=[ch[j+1][0]-ch[j][1] for j in range(a,b-1)]
            c=((span-e)/(0.3+0.35*e))**2+sum(9*g*g for g in gaps)
            if b<M: c-=2.0*min(ch[b][0]-ch[b-1][1],2.0)
            if best[ii-1][a]+c<best[ii][b]: best[ii][b]=best[ii-1][a]+c; back[ii][b]=a
segs=[];b=M
for ii in range(N,0,-1):
    a=back[ii][b]; segs.append((ch[a][0],ch[b-1][1],b-a)); b=a
segs.reverse()
inner=[]; cutg=[]
for j,(a,b,n) in enumerate(segs):
    if j<N-1: cutg.append(segs[j+1][0]-b)
cut_min=min(cutg) if cutg else 9
gin=[]
for (a,b,n) in segs:
    pass
os.makedirs(f'work/new/{lg}',exist_ok=True);R={}
for (a,b,n),(h,kk,t) in zip(segs,items):
    a2=max(0,a-0.06);b2=min(dur,b+0.15)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',f'{a2:.3f}','-to',f'{b2:.3f}','-i',wav,'-ac','1','-ar','24000','-b:a','40k',f'work/new/{lg}/{h}.mp3'],check=True)
    R[kk]=[h,t,round(a,2),round(b,2),n]
json.dump(R,open(f'work/g/{lg}-{i}.seg.json','w'),ensure_ascii=False)
ratio=[(round((b-a)/(k*wi),2),t) for (a,b,n),wi,(h,kk,t) in zip(segs,w,items)]
odd=[x for x in ratio if x[0]<0.45 or x[0]>2.2]
print(lg,i,'items',N,'chunks',M,'min cut gap %.2f'%cut_min,'odd',odd[:6])
