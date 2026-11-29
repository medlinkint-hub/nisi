# fix one badly cut clip by hand: python3 tools/voice/recut.py <lang> <batch> <normalised key> <start s> <end s>
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('work/g',exist_ok=True)
import sys,json,subprocess
# usage: recut.py lg i key a b [key a b ...]
lg,i=sys.argv[1],sys.argv[2];p=f'work/g/{lg}-{i}.seg.json';d=json.load(open(p));wav=f'work/g/{lg}-{i}.wav'
a=sys.argv[3:]
for j in range(0,len(a),3):
    k,s,e=a[j],float(a[j+1]),float(a[j+2]);h=d[k][0];d[k][2:4]=[s,e]
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',f'{max(0,s-0.06):.3f}','-to',f'{e+0.15:.3f}','-i',wav,'-ac','1','-ar','24000','-b:a','40k',f'work/new/{lg}/{h}.mp3'],check=True)
    print(k,h,s,e)
json.dump(d,open(p,'w'),ensure_ascii=False)
