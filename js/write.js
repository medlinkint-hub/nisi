/* Writing and spelling (loaded after app.js, uses its helpers):
   ductus  – write a letter with the right strokes, start point and direction, on the school's lines
   lines3  – where does the letter sit on the lines? (middle, up, down)
   dictx   – dictation with a keyboard: hear a word or a sentence, type it, see each wrong letter
   pairs2  – the hard pairs: ο/ω, ε/αι, ι/η/υ/ει/οι and letters that look alike, chosen from the child's own mix-ups */

/* ---------- strokes of the Greek letters ----------
   A 100×100 grid with the four notebook lines: 6 top, 36 middle (x-height), 66 baseline, 96 bottom.
   Every stroke is an SVG path drawn in the direction the child should write it. */
const WL={A:6,X:36,B:66,D:96};
const GSTK={
 α:['M62 40 C55 34 39 36 37 50 C35 64 51 70 57 60 C61 53 63 45 64 36 L66 61 Q67 66 72 65'],
 β:['M38 94 L38 22 C38 10 60 8 60 22 C60 32 50 36 44 37 C58 37 64 44 64 52 C64 64 50 70 38 62'],
 γ:['M35 38 C42 36 46 48 50 66 C52 78 50 92 47 92 C44 92 44 80 50 66 L64 37'],
 δ:['M60 12 C52 6 38 10 42 20 C46 28 62 34 63 50 C64 62 56 68 49 67 C40 66 35 58 37 50 C39 42 46 38 54 36'],
 ε:['M61 40 C56 34 40 35 41 44 C42 50 48 51 53 51 C46 51 37 53 37 59 C37 68 54 69 63 62'],
 ζ:['M40 10 C46 14 54 12 60 10 C48 22 36 36 36 50 C36 62 46 66 56 68 C64 70 64 80 56 86'],
 η:['M38 38 L38 66 L38 50 C40 40 48 36 55 36 C62 36 64 42 64 50 L64 94'],
 θ:['M50 8 C38 8 35 26 35 37 C35 50 38 66 50 66 C62 66 65 50 65 37 C65 26 62 8 50 8','M36 37 L64 37'],
 ι:['M45 36 L45 60 Q46 66 54 65'],
 κ:['M40 36 L40 66','M62 36 L42 52 L64 66'],
 λ:['M38 8 L64 66','M51 37 L36 66'],
 μ:['M38 36 L38 94','M38 36 L38 56 C38 68 58 70 58 54 L58 36 L58 60 Q59 66 65 66'],
 ν:['M35 38 Q40 36 42 42 L50 66 C58 54 64 44 63 36'],
 ξ:['M42 10 C48 14 56 12 60 10 C50 14 40 18 42 26 C44 32 52 34 56 34 C46 34 38 40 38 50 C38 60 48 64 56 66 C64 68 62 80 54 86'],
 ο:['M50 36 C40 36 35 44 35 51 C35 59 41 66 50 66 C59 66 65 59 65 51 C65 44 60 36 50 36'],
 π:['M34 37 L66 37','M42 37 L42 66','M58 37 L58 60 Q59 66 64 66'],
 ρ:['M38 94 L38 51 C38 42 44 36 51 36 C59 36 65 42 65 51 C65 60 59 66 51 66 C45 66 40 62 38 58'],
 σ:['M66 36 L50 36 C40 36 35 44 35 51 C35 59 41 66 50 66 C59 66 65 59 65 51 C65 43 58 37 50 36'],
 ς:['M62 38 C56 34 38 36 38 50 C38 60 46 64 54 66 C62 68 62 80 54 86'],
 τ:['M34 37 L66 37','M50 37 L50 60 Q51 66 57 66'],
 υ:['M36 38 Q40 36 41 42 L41 52 C41 62 46 66 51 66 C58 66 64 58 64 48 C64 42 62 38 60 36'],
 φ:['M50 14 L50 94','M50 36 C38 36 34 44 34 51 C34 59 40 66 50 66 C60 66 66 59 66 51 C66 44 62 36 50 36'],
 χ:['M36 36 L64 94','M64 36 L36 94'],
 ψ:['M36 36 L36 50 C36 62 44 66 50 66 C56 66 64 62 64 50 L64 36','M50 12 L50 94'],
 ω:['M42 38 C34 44 34 66 44 66 C50 66 50 56 50 50 C50 56 50 66 56 66 C66 66 66 44 58 38'],
 Α:['M50 6 L32 66','M50 6 L68 66','M39 44 L61 44'],
 Β:['M36 6 L36 66','M36 6 L52 6 C64 6 64 34 50 34 C66 34 68 66 54 66 L36 66'],
 Γ:['M38 6 L38 66','M38 6 L64 6'],
 Δ:['M50 6 L30 66','M50 6 L70 66','M30 66 L70 66'],
 Ε:['M38 6 L38 66','M38 6 L62 6','M38 36 L58 36','M38 66 L62 66'],
 Ζ:['M36 6 L64 6 L36 66 L64 66'],
 Η:['M36 6 L36 66','M64 6 L64 66','M36 36 L64 36'],
 Θ:['M50 6 C34 6 30 24 30 36 C30 48 34 66 50 66 C66 66 70 48 70 36 C70 24 66 6 50 6','M40 36 L60 36'],
 Ι:['M50 6 L50 66'],
 Κ:['M38 6 L38 66','M64 6 L39 38 L65 66'],
 Λ:['M50 6 L32 66','M50 6 L68 66'],
 Μ:['M32 6 L32 66','M32 6 L50 46 L68 6','M68 6 L68 66'],
 Ν:['M34 6 L34 66','M34 6 L66 66','M66 66 L66 6'],
 Ξ:['M36 6 L64 6','M40 36 L60 36','M36 66 L64 66'],
 Ο:['M50 6 C34 6 30 24 30 36 C30 50 34 66 50 66 C66 66 70 50 70 36 C70 24 66 6 50 6'],
 Π:['M36 6 L36 66','M36 6 L64 6','M64 6 L64 66'],
 Ρ:['M38 6 L38 66','M38 6 L52 6 C66 6 66 38 52 38 L38 38'],
 Σ:['M64 6 L36 6 L52 36 L36 66 L64 66'],
 Τ:['M34 6 L66 6','M50 6 L50 66'],
 Υ:['M34 6 L50 36','M66 6 L50 36 L50 66'],
 Φ:['M50 6 L50 66','M50 18 C34 18 30 28 30 36 C30 44 34 54 50 54 C66 54 70 44 70 36 C70 28 66 18 50 18'],
 Χ:['M34 6 L66 66','M66 6 L34 66'],
 Ψ:['M32 14 C32 40 40 46 50 46 C60 46 68 40 68 14','M50 6 L50 66'],
 Ω:['M34 66 L44 66 C30 58 30 48 30 36 C30 18 40 6 50 6 C60 6 70 18 70 36 C70 48 70 58 56 66 L66 66']
};
// points along each stroke, about one grid unit apart (measured by the browser's own SVG engine)
let GSTKSVG=null;const GSTKP={};
function stkPts(l){if(GSTKP[l])return GSTKP[l];
  if(!GSTKSVG){GSTKSVG=document.createElementNS('http://www.w3.org/2000/svg','svg');GSTKSVG.setAttribute('width','0');GSTKSVG.setAttribute('height','0');GSTKSVG.style.position='absolute';GSTKSVG.setAttribute('aria-hidden','true');document.body.appendChild(GSTKSVG)}
  return GSTKP[l]=GSTK[l].map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);GSTKSVG.appendChild(p);
    const L=p.getTotalLength(),n=Math.max(8,Math.ceil(L)),out=[];for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);out.push([q.x,q.y])}GSTKSVG.removeChild(p);return out})}
const plen=a=>{let s=0;for(let i=1;i<a.length;i++)s+=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);return s};
// the same line as n points spread evenly along its length
function resamp(a,n){const L=plen(a),out=[a[0]];if(L===0)return Array(n).fill(a[0]);let acc=0,j=1;
  for(let i=1;i<n;i++){const want=L*i/(n-1);while(j<a.length-1&&acc+Math.hypot(a[j][0]-a[j-1][0],a[j][1]-a[j-1][1])<want){acc+=Math.hypot(a[j][0]-a[j-1][0],a[j][1]-a[j-1][1]);j++}
    const seg=Math.hypot(a[j][0]-a[j-1][0],a[j][1]-a[j-1][1])||1,t=Math.min(1,Math.max(0,(want-acc)/seg));out.push([a[j-1][0]+(a[j][0]-a[j-1][0])*t,a[j-1][1]+(a[j][1]-a[j-1][1])*t])}
  return out}
// is the child's line the expected stroke? 'ok', or why not: 'start' (wrong place), 'dir' (backwards), 'path' (wrong shape)
function judgeStroke(u,s){const N=24,U=resamp(u,N),P=resamp(s,N);let m=0,mx=0,r=0;
  for(let i=0;i<N;i++){const d=Math.hypot(U[i][0]-P[i][0],U[i][1]-P[i][1]);m+=d;mx=Math.max(mx,d);r+=Math.hypot(U[i][0]-P[N-1-i][0],U[i][1]-P[N-1-i][1])}
  m/=N;r/=N;const d0=Math.hypot(u[0][0]-s[0][0],u[0][1]-s[0][1]);
  if(d0<=14&&m<=10.5&&mx<=24&&plen(u)>=plen(s)*.45)return'ok';
  if(r+2<m)return'dir';if(d0>14)return'start';return'path'}

/* the notebook paper: middle band, its two lines, and the faint top and bottom lines */
function paper(c,W,H){H=H||W;const u=H/100;c.clearRect(0,0,W,H);c.fillStyle='#FFF7DB';c.fillRect(0,WL.X*u,W,(WL.B-WL.X)*u);
  c.lineCap='butt';c.setLineDash([u*2.2,u*2.2]);c.strokeStyle='#B7C4E6';c.lineWidth=Math.max(1,u*.5);
  [WL.A,WL.D].forEach(y=>{c.beginPath();c.moveTo(0,y*u);c.lineTo(W,y*u);c.stroke()});
  c.setLineDash([]);c.strokeStyle='#7E95D2';c.lineWidth=Math.max(1.5,u*.7);c.beginPath();c.moveTo(0,WL.X*u);c.lineTo(W,WL.X*u);c.stroke();
  c.strokeStyle='#E07A7A';c.lineWidth=Math.max(2,u*.9);c.beginPath();c.moveTo(0,WL.B*u);c.lineTo(W,WL.B*u);c.stroke()}
const line=(c,pts,u)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0]*u,p[1]*u):c.moveTo(p[0]*u,p[1]*u));c.stroke()};
// small arrowheads along a stroke, pointing the way to write it
function arrows(c,pts,u,col){const L=plen(pts),n=Math.max(1,Math.round(L/16));c.fillStyle=col;
  for(let k=1;k<=n;k++){const want=L*(k-.35)/n;let acc=0,j=1;while(j<pts.length-1&&acc<want){acc+=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]);j++}
    const a=pts[Math.max(0,j-2)],b=pts[Math.min(pts.length-1,j)],ang=Math.atan2(b[1]-a[1],b[0]-a[0]),x=pts[j-1][0]*u,y=pts[j-1][1]*u,s=u*3.2;
    c.save();c.translate(x,y);c.rotate(ang);c.beginPath();c.moveTo(s,0);c.lineTo(-s*.8,-s*.8);c.lineTo(-s*.3,0);c.lineTo(-s*.8,s*.8);c.closePath();c.fill();c.restore()}}
function startDot(c,p,u,n){c.fillStyle='#3FA35B';c.strokeStyle='#fff';c.lineWidth=u*.8;c.beginPath();c.arc(p[0]*u,p[1]*u,u*4.4,0,7);c.fill();c.stroke();
  c.fillStyle='#fff';c.font=`800 ${u*5.4}px Nisi, sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),p[0]*u,p[1]*u+u*.3)}

const DUC={start:['Ξεκίνα από την πράσινη τελεία.','Start at the green dot.'],dir:['Πρόσεξε τη φορά του βέλους.','Follow the way the arrow points.'],
  path:['Ακολούθησε τη γραμμή.','Follow the line.'],go:['Ξεκίνα από την πράσινη τελεία και ακολούθησε τα βελάκια.','Start at the green dot and follow the arrows.'],
  free:['Τώρα γράψε το χωρίς βοήθεια.','Now write it without help.'],show:['Δες πώς γράφεται.','Watch how it is written.']};
const D2=k=>tr(DUC[k][0],DUC[k][1]);

/* ---------- Α + Β: write the letter the right way, on the lines ---------- */
function ductusRound(){
  if(EN())return tracelRound();
  const set=lset(),nw=G.lvl&&G.lvl.nw,r=G.round,singles=set.filter(x=>x.length===1&&GSTK[x]);let l;
  if(nw&&GSTK[nw])l=nw==='σ'&&r%3===2?'ς':r%2?capL(nw):nw;
  else if(singles.length){const b=pick(singles);l=r%2?capL(b):b}
  else return tracelRound();
  if(!GSTK[l])l=l.toLowerCase();
  const strokes=stkPts(l),cap=l!==l.toLowerCase(),name=LNAME[l.toLowerCase()]||LNAME[l==='ς'?'σ':l]||l,free=r%4===3;
  const ask=tr(cap?'Γράφω το κεφαλαίο':'Γράφω το γράμμα',cap?'Write the capital':'Write the letter')+' '+name;
  stage().innerHTML=`<p class="prompt">${tr(cap?'Γράφω το κεφαλαίο':'Γράφω το γράμμα',cap?'Write the capital':'Write the letter')} <span class="lett">${l}</span></p>
   <div class="dbox"><canvas id="dpap"></canvas><canvas id="dink" aria-label="${ask}"></canvas></div>
   <p class="counter" id="tmsg">${free?D2('free'):D2('go')}</p>
   <div class="row"><button class="pill" id="dshow">👀 ${tr('Δείξε μου','Show me')}</button><button class="pill" id="clr">${tr('Σβήνω','Clear')}</button></div>`;
  const box=stage().querySelector('.dbox'),pc=$('dpap'),ik=$('dink'),dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(box.clientWidth*dpr),u=W/100;
  [pc,ik].forEach(c=>{c.width=c.height=W});const P=pc.getContext('2d'),K=ik.getContext('2d');K.lineCap=K.lineJoin=P.lineCap=P.lineJoin='round';
  const g=G,done=[],fails=strokes.map(()=>0);let k=0,cur=null,demo=false,hint=!free;
  const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||'#2E2A4F';
  const draw=()=>{paper(P,W);
    if(!free){P.strokeStyle='#DCD6EE';P.lineWidth=u*7.5;strokes.forEach(s=>line(P,s,u))}
    else if(hint&&strokes[k]){P.strokeStyle='#DCD6EE';P.lineWidth=u*7.5;line(P,strokes[k],u)}
    P.strokeStyle=css('--ink2');P.lineWidth=u*4.2;done.forEach(s=>line(P,s,u));
    if(k<strokes.length&&(hint||k>0||!free)){if(hint)arrows(P,strokes[k],u,'#F0A04B');startDot(P,strokes[k][0],u,k+1)}};
  const msg=t=>{$('tmsg').textContent=t};
  // the model stroke drawn slowly by a moving pencil dot
  const play=(list,cb)=>{demo=true;let i=0;const step=()=>{if(G!==g)return;if(i>=list.length){K.clearRect(0,0,W,W);demo=false;cb&&cb();return}
      const s=strokes[list[i]],t0=performance.now(),dur=Math.max(650,plen(s)*13);
      const fr=now=>{if(G!==g)return;const f=Math.min(1,(now-t0)/dur),n=Math.max(2,Math.round(s.length*f));K.clearRect(0,0,W,W);
        K.strokeStyle='#F0A04B';K.lineWidth=u*4.6;line(K,s.slice(0,n),u);const p=s[n-1];K.fillStyle='#E0604F';K.beginPath();K.arc(p[0]*u,p[1]*u,u*3.2,0,7);K.fill();
        if(f<1)requestAnimationFrame(fr);else{i++;setTimeout(step,260)}};requestAnimationFrame(fr)};step()};
  const finish=()=>{busy=true;msg(tr('Τέλεια!','Perfect!'));win(ductusRound)};
  const accept=pts=>{done.push(pts);k++;tone([520+k*60],.08);hint=!free;draw();if(k>=strokes.length)finish()};
  const pt=e=>{const rc=ik.getBoundingClientRect();return[(e.clientX-rc.left)*100/rc.width,(e.clientY-rc.top)*100/rc.height]};
  ptr(ik,e=>{if(demo||busy||k>=strokes.length)return;cur=[pt(e)];K.clearRect(0,0,W,W);K.strokeStyle=css('--ink2');K.lineWidth=u*4.2},
    e=>{if(!cur)return;const p=pt(e),q=cur[cur.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])<.6)return;cur.push(p);line(K,cur.slice(-2),u)},
    ()=>{if(!cur)return;const pts=cur;cur=null;if(plen(pts)<3){K.clearRect(0,0,W,W);return}
      const v=judgeStroke(pts,strokes[k]);K.clearRect(0,0,W,W);
      if(v==='ok'){accept(pts);return}
      nope();fails[k]++;hint=true;draw();msg(D2(v));gr(D2(v));
      // after three misses on the same stroke, it is shown and drawn for the child, so nobody gets stuck
      if(fails[k]>=3){const kk=k;play([kk],()=>accept(strokes[kk]))}else if(fails[k]===2)play([k])});
  $('clr').onclick=()=>{if(demo||busy)return;done.length=0;k=0;hint=!free;K.clearRect(0,0,W,W);draw();msg(free?D2('free'):D2('go'))};
  $('dshow').onclick=()=>{if(demo||busy)return;hint=true;draw();msg(D2('show'));play(strokes.map((_,i)=>i).slice(k))};
  G.solve=()=>{busy=true;win(ductusRound)};
  const begin=()=>{draw();gr(ask);if(free)sayLater(()=>gr(D2('free')),400);else sayLater(()=>play(strokes.map((_,i)=>i),()=>{if(G===g&&!busy)gr(D2('go'))}),300)};
  (document.fonts?document.fonts.load('800 40px Nisi'):Promise.resolve()).then(begin,begin);
}

/* ---------- Β: where does the letter sit on the lines? ---------- */
const L3T={mid:['Μένει ανάμεσα στις δύο γραμμές.','It stays between the two lines.'],asc:['Ανεβαίνει ψηλά.','It goes up high.'],
  desc:['Κατεβαίνει κάτω από τη γραμμή.','It goes down below the line.'],both:['Ανεβαίνει ψηλά και κατεβαίνει κάτω από τη γραμμή.','It goes up high and down below the line.']};
function lines3Round(){
  const set=lset(),nw=G.lvl&&G.lvl.nw,abc=EN()?'abcdefghijklmnopqrstuvwxyz':'αβγδεζηθικλμνξοπρστυφχψω',pool=set.filter(x=>x.length===1&&abc.indexOf(x)>=0);
  const l=nw&&nw.length===1&&abc.indexOf(nw)>=0&&G.round%2===0?nw:pick(pool.length?pool:[...abc]);
  const go=()=>{
  const name=LNAME[l]||l,ask=tr('Πού κάθεται το γράμμα','Where does the letter sit')+' '+name+(EN()?'?':';');
  // the font tells how tall the letter is: up above the middle line, down below the baseline, or both
  const mc=document.createElement('canvas').getContext('2d');mc.font='700 100px Nisi, sans-serif';
  const xm=mc.measureText(EN()?'x':'ο'),lm=mc.measureText(l),xh=xm.actualBoundingBoxAscent||52,asc=lm.actualBoundingBoxAscent||xh,des=lm.actualBoundingBoxDescent||0;
  const up=asc>xh*1.3,dn=des>xh*.18,kind=up&&dn?'both':up?'asc':dn?'desc':'mid',f=30/xh*100;  // font size in grid units
  const V={ok:[f,WL.B]};
  if(kind==='mid'){V.big=[f*1.9,WL.B];V.low=[f,WL.B+24]}
  else{const tot=(asc+des)/100*f,f2=f*30/tot;V.in=[f2,WL.X+asc/100*f2];if(dn)V.up=[f,WL.B-des/100*f];else V.down=[f,WL.B+(asc-xh)/100*f]}
  const keys=shuffle(Object.keys(V));
  stage().innerHTML=`<p class="prompt">${tr('Πού κάθεται το γράμμα','Where does the letter sit')} <span class="lett">${l}</span>${EN()?'?':';'}</p>
   <div class="opts l3">${keys.map(k=>`<button class="pic l3b" data-v="${k}" aria-label="${k}"><canvas></canvas></button>`).join('')}</div><p class="counter" id="tmsg"></p>`;
  stage().querySelectorAll('.l3b').forEach(b=>{const c=b.querySelector('canvas'),dpr=Math.min(2,window.devicePixelRatio||1),cs=getComputedStyle(b),ih=b.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),iw=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);c.style.width=iw+'px';c.style.height=ih+'px';const r=c.getBoundingClientRect(),W=Math.round((r.width||300)*dpr),H=Math.round((r.height||130)*dpr);
    c.width=W;c.height=H;const x=c.getContext('2d'),u=H/100,[fs,base]=V[b.dataset.v];paper(x,W,H);
    x.fillStyle='#2E2A4F';x.font=`700 ${fs*u}px Nisi, sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';x.fillText(l,W/2,base*u)});
  const box=stage().querySelector('.opts');
  box.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||busy)return;
    if(b.dataset.v==='ok'){busy=true;b.classList.add('ok');const t=tr(L3T[kind][0],L3T[kind][1]);$('tmsg').textContent=t;gr(t);win(lines3Round)}
    else{bad(b);gr(AGAIN[S.lang])}};
  G.solve=()=>stage().querySelector('[data-v="ok"]').click();
  sayLater(()=>gr(ask),300)};
  const g=G;const go2=()=>{if(G===g)go()};(document.fonts?document.fonts.load('700 40px Nisi',l):Promise.resolve()).then(go2,go2);
}

/* ---------- Γ: dictation with a keyboard ---------- */
const TON={α:'ά',ε:'έ',η:'ή',ι:'ί',ο:'ό',υ:'ύ',ω:'ώ',ά:'α',έ:'ε',ή:'η',ί:'ι',ό:'ο',ύ:'υ',ώ:'ω'};
const DKEYS={el:[['ε','ρ','τ','υ','θ','ι','ο','π'],['α','σ','δ','φ','γ','η','ξ','κ','λ'],['ζ','χ','ψ','ω','β','ν','μ','ς'],['΄','␣','⌫','✓']],
  en:[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['z','x','c','v','b','n','m'],['␣','⌫','✓']]};
const lowr=s=>EN()?s.toLowerCase():s.toLocaleLowerCase('el');
// letter-by-letter differences: '=' same, 's' wrong letter, 'd' letter left out, 'i' extra letter
function align(a,b){a=[...a];b=[...b];const n=a.length,m=b.length,D=[];for(let i=0;i<=n;i++){D.push([i]);for(let j=1;j<=m;j++)D[i][j]=i?0:j}
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  const ops=[];let i=n,j=m;while(i>0||j>0){if(i&&j&&D[i][j]===D[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){ops.unshift([a[i-1]===b[j-1]?'=':'s',a[i-1],b[j-1]]);i--;j--}
    else if(j&&D[i][j]===D[i][j-1]+1){ops.unshift(['d',null,b[j-1]]);j--}else{ops.unshift(['i',a[i-1],null]);i--}}
  return ops}
const DX={hear:['Άκου και γράψε.','Listen and write.'],sent:['Άκου και γράψε την πρόταση.','Listen and write the sentence.'],
  fix:['Σχεδόν! Διόρθωσε τα κόκκινα γράμματα.','Almost! Fix the red letters.'],show:['Δες πώς γράφεται σωστά.','See how it is written.']};
const DXT=k=>tr(DX[k][0],DX[k][1]);
function dictxRound(){
  const set=lset(),nw=lnew(),strip=s=>s.replace(/[.,!;?·]/g,'').trim();
  const sents=SENT.filter(([s])=>strip(s).split(/\s+/).every(w=>canRead(w,set))),ws=words(set).filter(x=>[...x.w].length<=7);
  let T,pic,isS=false;
  if(G.round%2===1&&sents.length){const s=pick(sents);T=s[0];pic=s[1];isS=true}
  else if(ws.length){const mine=ws.filter(x=>plain(x.w).includes(nw)),w=pick(mine.length?mine:ws);T=w.w;pic=w.e}
  else if(sents.length){const s=pick(sents);T=s[0];pic=s[1];isS=true}
  else{const sy=sylls(set);if(!sy.length)return dictRound();T=pick(sy.filter(x=>x.includes(nw)).length?sy.filter(x=>x.includes(nw)):sy);pic=''}
  const target=strip(T),punct=T.slice(target.length).trim(),goal=lowr(target),capFirst=target.charAt(0)!==lowr(target.charAt(0));
  const rows=DKEYS[EN()?'en':'el'];let typed='',tries=0,marks=null;
  stage().innerHTML=`<p class="prompt">${isS?DXT('sent'):DXT('hear')}</p>
   <div class="dxtop"><button class="hear" id="hear" aria-label="${tr('Άκου ξανά','Hear again')}">🔊</button>${pic?`<span class="dxpic">${pic}</span>`:''}</div>
   <div class="dxout lett" id="dxout" aria-live="polite"></div><div class="dxfix" id="dxfix"></div>
   <div class="dkeys">${rows.map(r=>`<div class="drow2">${r.map(k=>`<button data-k="${k}" class="${k==='✓'?'kok':k==='⌫'?'kx':k==='␣'?'ksp':k==='΄'?'kac':''}" aria-label="${k==='✓'?tr('Έτοιμο','Done'):k==='⌫'?tr('Σβήνω','Delete'):k==='␣'?tr('Κενό','Space'):k==='΄'?tr('Τόνος','Accent'):k}">${k==='␣'?tr('κενό','space'):k}</button>`).join('')}</div>`).join('')}</div>`;
  const out=$('dxout'),fix=$('dxfix'),show=()=>{const t=capFirst&&typed?typed.charAt(0).toLocaleUpperCase(EN()?'en':'el')+typed.slice(1):typed;
    if(marks){out.innerHTML=marks}else out.innerHTML=(t?[...t].map(c=>c===' '?'<i class="sp"> </i>':`<b>${c}</b>`).join(''):'')+'<i class="caret"></i>'+(typed&&typed.length>=target.length&&punct?`<b class="pu">${punct}</b>`:'')};show();
  const hear=()=>say(T);$('hear').onclick=hear;
  const check=()=>{const a=lowr(typed.trim().replace(/\s+/g,' '));if(!a)return;
    if(a===goal){busy=true;marks=null;out.classList.add('ok');show();goal.split(' ').forEach(w=>hwHit(w));say(T);win(dictxRound);return}
    const ops=align(a,goal);ops.forEach(o=>{if(o[0]==='s'&&o[1]!==' '&&o[2]!==' ')noteMix(o[2],o[1])});nope();tries++;
    // the words that were written wrong come back later in "Look, hide, write"
    const tw=goal.split(' '),aw=a.split(' ');if(tw.length===aw.length)tw.forEach((w,i)=>{if(w!==aw[i]&&LW.some(x=>x.w===w))hwMiss(w)});
    const cf=c=>capFirst&&c?c.toLocaleUpperCase(EN()?'en':'el'):c;let first=true;
    const mine=ops.map(o=>{const c=o[1]===' '?' ':o[1];let h;if(o[0]==='=')h=`<b class="g">${first?cf(c):c}</b>`;else if(o[0]==='d')h='<b class="m">‸</b>';else h=`<b class="r">${first?cf(c):c}</b>`;if(o[1]!==null)first=false;return h}).join('');
    if(tries<2){marks=mine;show();fix.textContent=DXT('fix');gr(DXT('fix'))}
    else{busy=true;marks=mine;show();fix.innerHTML=`<span>${DXT('show')}</span><b class="lett">${T}</b>`;gr(DXT('show'));sayLater(()=>say(T),400);setTimeout(()=>{if(G&&G.cur==='dictx')win(dictxRound)},2600)}};
  stage().querySelector('.dkeys').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||busy)return;const k=b.dataset.k;
    if(marks){marks=null;fix.textContent=''}
    if(k==='✓'){check();return}
    if(k==='⌫')typed=typed.slice(0,-1);
    else if(k==='␣'){if(typed&&!typed.endsWith(' '))typed+=' '}
    else if(k==='΄'){const c=typed.slice(-1);if(TON[c])typed=typed.slice(0,-1)+TON[c]}
    else if(typed.length<60){typed+=k;tone([500],.04)}
    show()};
  G.solve=()=>{typed=goal;marks=null;check()};
  sayLater(hear,300);
}

/* ---------- Δ: the hard pairs ---------- */
const VG=[['ο','ω'],['ε','αι'],['ι','η','υ','ει','οι']];
const LOOKG={el:[['ν','υ','γ'],['π','τ','ι'],['ρ','φ','β'],['ε','ξ','ζ'],['ο','σ','δ'],['η','μ','ν'],['κ','χ','λ']],en:[['b','d','p'],['p','q','g'],['m','n','u'],['h','n','r'],['i','j','l']]};
const bas=c=>c.normalize('NFD').replace(/[́̀͂]/g,'').normalize('NFC');
const hasTon=c=>/[́]/.test(c.normalize('NFD'));
const ACCV=g=>{const c=[...g],i=c.length-1;c[i]=TON[c[i]]||c[i];return c.join('')};
// a Greek word cut into its sounds: digraphs (αι, ει, οι, ου, αυ, ευ) stay together unless an accent or ϊ splits them
function gsplit(w){const c=[...w],out=[];for(let i=0;i<c.length;i++){const a=c[i],b=c[i+1];
    if(b){const pair=bas(a).toLowerCase()+bas(b).toLowerCase().replace('ϊ','#').replace('ϋ','#');
      if(['αι','ει','οι','ου','αυ','ευ'].indexOf(pair)>=0&&!hasTon(a)){out.push(a+b);i++;continue}}
    out.push(a)}return out}
function pairs2Round(){
  const set=lset();
  const look=LOOKG[EN()?'en':'el'].filter(g=>g.every(x=>set.indexOf(x)>=0));
  const vow=EN()?[]:VG.map(g=>g.filter(x=>set.indexOf(x)>=0)).filter(g=>g.length>=2).map(g=>{const c=[];words(set).forEach(w=>{gsplit(w.w).forEach((t,i)=>{if(g.indexOf(bas(t))>=0)c.push([w,i])})});return[g,c]}).filter(x=>x[1].length);
  if(!look.length&&!vow.length)return letterRound();
  // groups the child has mixed up before come up more often
  const wt=g=>1+3*Object.keys(S.conf||{}).reduce((s,k)=>{const[a,b]=k.split('→');return s+(a&&b&&g.indexOf(bas(a))>=0&&g.indexOf(bas(b))>=0?S.conf[k]:0)},0);
  const items=[].concat(vow.map(v=>({k:'v',g:v[0],c:v[1],w:wt(v[0])*(G.round%2?1:2)})),look.map(g=>({k:'l',g,w:wt(g)*(G.round%2?2:1)})));
  let r=Math.random()*items.reduce((s,x)=>s+x.w,0),it=items[0];for(const x of items){r-=x.w;if(r<=0){it=x;break}}
  if(it.k==='v'){const[w,i]=pick(it.c),parts=gsplit(w.w),t=parts[i],acc=hasTon(t),ans=t,opts=shuffle(it.g.map(x=>acc?ACCV(x):x));
    stage().innerHTML=`<p class="prompt">${tr('Ποιο γράμμα λείπει;','Which letter is missing?')}</p><button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${w.e}</button>
     <div class="target lett">${parts.map((p,j)=>j===i?'<span class="gap" id="gapbox">?</span>':p).join('')}</div>
     <div class="opts c${opts.length>3?4:opts.length}">${opts.map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
    $('hear').onclick=()=>say(w.w);
    choose('.opts',ans,pairs2Round,null,()=>{fillGap(ans)();say(w.w)});
    sayLater(()=>{gr(tr('Ποιο γράμμα λείπει;','Which letter is missing?'));sayLater(()=>say(w.w),200)},300);return}
  const t=pick(it.g),ask=tr('Βρες το γράμμα','Find the letter')+' '+(LNAME[t]||t);
  stage().innerHTML=`<p class="prompt">${tr('Βρες το γράμμα','Find the letter')}</p><button class="hear" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button>
   <div class="opts c3">${shuffle(it.g).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>gr(ask);
  choose('.opts',t,pairs2Round,null,()=>say(LNAME[t]||t));sayLater(()=>gr(ask),300);
}

ROUNDS.ductus=ductusRound;ROUNDS.lines3=lines3Round;ROUNDS.dictx=dictxRound;ROUNDS.pairs2=pairs2Round;
Object.assign(GICON,{ductus:'✍️',lines3:'📏',dictx:'⌨️',pairs2:'👯'});
Object.assign(TITLES,{ductus:'Γράφω σωστά',lines3:'Πού κάθεται το γράμμα;',dictx:'Υπαγόρευση με πληκτρολόγιο',pairs2:'Δύσκολα ζευγάρια'});
Object.assign(TEN,{ductus:['Write it right','Start at the dot, follow the arrows'],lines3:['Where does it sit?','Middle, up high or down low'],
  dictx:['Dictation','Hear it, type it, fix it'],pairs2:['Tricky pairs','Letters that are easy to mix up']});
LANGG.push('ductus','lines3','dictx','pairs2');
STATIC.push(['#hgL2','Writing and spelling']);
if(EN()){const h=$('hgL2');if(h)h.textContent='Writing and spelling';document.querySelectorAll('#hgL2+.games .tile').forEach(t=>{const x=TEN[t.dataset.game];if(x){t.querySelector('b').textContent=x[0];t.querySelector('span').textContent=x[1]}})}
