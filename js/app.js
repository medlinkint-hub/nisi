/* nisi – the app (games, books, workbooks, road, voice). Loaded after js/voxt.js. */
(function(){try{const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';d.innerHTML='<div></div><div></div>';
  document.body.appendChild(d);if(d.scrollHeight!==1)document.documentElement.classList.add('nogap');d.remove()}catch(e){}})();
/* ---------- content ---------- */
const LANGS=[
 {id:'en',name:'English',tts:'en'},{id:'el',name:'Ελληνικά',tts:'el'},{id:'ar',name:'العربية',tts:'ar',rtl:1},
 {id:'fr',name:'Français',tts:'fr'},{id:'ru',name:'Русский',tts:'ru'},{id:'bg',name:'Български',tts:'bg'},
 {id:'es',name:'Español',tts:'es'},{id:'de',name:'Deutsch',tts:'de'},{id:'it',name:'Italiano',tts:'it'}];
const ORDER=LANGS.map(l=>l.id);
const W=(e,s)=>{const o={e};s.split('|').forEach((w,i)=>o[ORDER[i]]=w);return o};
const WORDS=[
 W('🐱','cat|γάτα|قطة|chat|кошка|котка|gato|Katze|gatto'),
 W('🐶','dog|σκύλος|كلب|chien|собака|куче|perro|Hund|cane'),
 W('🍎','apple|μήλο|تفاحة|pomme|яблоко|ябълка|manzana|Apfel|mela'),
 W('☀️','sun|ήλιος|شمس|soleil|солнце|слънце|sol|Sonne|sole'),
 W('🐟','fish|ψάρι|سمكة|poisson|рыба|риба|pez|Fisch|pesce'),
 W('🐦','bird|πουλί|طائر|oiseau|птица|птица|pájaro|Vogel|uccello'),
 W('🚗','car|αυτοκίνητο|سيارة|voiture|машина|кола|coche|Auto|macchina'),
 W('⚽','ball|μπάλα|كرة|ballon|мяч|топка|pelota|Ball|palla'),
 W('🌼','flower|λουλούδι|زهرة|fleur|цветок|цвете|flor|Blume|fiore'),
 W('🌳','tree|δέντρο|شجرة|arbre|дерево|дърво|árbol|Baum|albero'),
 W('🏠','house|σπίτι|بيت|maison|дом|къща|casa|Haus|casa'),
 W('⭐','star|αστέρι|نجمة|étoile|звезда|звезда|estrella|Stern|stella'),
 W('🍌','banana|μπανάνα|موزة|banane|банан|банан|plátano|Banane|banana'),
 W('🌙','moon|φεγγάρι|قمر|lune|луна|луна|luna|Mond|luna'),
 W('🐴','horse|άλογο|حصان|cheval|лошадь|кон|caballo|Pferd|cavallo'),
 W('🎂','cake|τούρτα|كعكة|gâteau|торт|торта|pastel|Kuchen|torta'),
 W('🦆','duck|πάπια|بطة|canard|утка|патица|pato|Ente|anatra'),
 W('🐸','frog|βάτραχος|ضفدع|grenouille|лягушка|жаба|rana|Frosch|rana'),
 W('🐻','bear|αρκούδα|دب|ours|медведь|мечка|oso|Bär|orso'),
 W('🦁','lion|λιοντάρι|أسد|lion|лев|лъв|león|Löwe|leone'),
 W('🥚','egg|αυγό|بيضة|œuf|яйцо|яйце|huevo|Ei|uovo'),
 W('🥛','milk|γάλα|حليب|lait|молоко|мляко|leche|Milch|latte'),
 W('🍞','bread|ψωμί|خبز|pain|хлеб|хляб|pan|Brot|pane'),
 W('📚','book|βιβλίο|كتاب|livre|книга|книга|libro|Buch|libro'),
 W('🚌','bus|λεωφορείο|حافلة|bus|автобус|автобус|autobús|Bus|autobus'),
 W('✈️','plane|αεροπλάνο|طائرة|avion|самолёт|самолет|avión|Flugzeug|aereo'),
 W('🚲','bike|ποδήλατο|دراجة|vélo|велосипед|колело|bicicleta|Fahrrad|bicicletta'),
 W('🌧️','rain|βροχή|مطر|pluie|дождь|дъжд|lluvia|Regen|pioggia'),
 W('🍇','grapes|σταφύλι|عنب|raisin|виноград|грозде|uvas|Trauben|uva'),
 W('🐄','cow|αγελάδα|بقرة|vache|корова|крава|vaca|Kuh|mucca'),
 W('🐘','elephant|ελέφαντας|فيل|éléphant|слон|слон|elefante|Elefant|elefante'),
 W('🐝','bee|μέλισσα|نحلة|abeille|пчела|пчела|abeja|Biene|ape')];
WORDS.forEach(w=>ORDER.forEach(k=>w[k]=w[k].normalize('NFC')));
const letters=w=>Array.from(w);
const NUMS={
 en:'one|two|three|four|five|six|seven|eight|nine|ten',
 el:'ένα|δύο|τρία|τέσσερα|πέντε|έξι|επτά|οκτώ|εννέα|δέκα',
 ar:'واحد|اثنان|ثلاثة|أربعة|خمسة|ستة|سبعة|ثمانية|تسعة|عشرة',
 fr:'un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix',
 ru:'один|два|три|четыре|пять|шесть|семь|восемь|девять|десять',
 bg:'едно|две|три|четири|пет|шест|седем|осем|девет|десет',
 es:'uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez',
 de:'eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn',
 it:'uno|due|tre|quattro|cinque|sei|sette|otto|nove|dieci'};
for(const k in NUMS)NUMS[k]=NUMS[k].split('|');
const PRAISE={en:'Well done!',el:'Μπράβο!',ar:'أحسنت!',fr:'Bravo !',ru:'Молодец!',bg:'Браво!',es:'¡Muy bien!',de:'Super!',it:'Bravo!'};
const HOWMANY={en:'How many?',el:'Πόσα;',ar:'كم عددها؟',fr:'Combien ?',ru:'Сколько?',bg:'Колко?',es:'¿Cuántos?',de:'Wie viele?',it:'Quanti?'};
const AGAIN={en:'Try again',el:'Ξανά',ar:'حاول مرة أخرى',fr:'Essaie encore',ru:'Попробуй ещё',bg:'Опитай пак',es:'Otra vez',de:'Noch einmal',it:'Riprova'};

/* ---------- state ---------- */
// each child has their own saved progress; the first child keeps the original 'hoopoe' key
let KPROF={cur:'p0',list:[{id:'p0',n:'',a:'🦊'}]};
try{Object.assign(KPROF,JSON.parse(localStorage.getItem('hoopoe-kids')||'{}'))}catch(e){}
const kidKey=id=>id==='p0'?'hoopoe':'hoopoe-'+id,KEY=kidKey(KPROF.cur);
let S={lang:'el',stars:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(S.lang!=='en')S.lang='el';S.done=S.done||{};
const EN=()=>S.lang==='en';
const tr=(el,en)=>EN()?en:el;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=()=>LANGS.find(l=>l.id===S.lang);
const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const dirAttr=()=>L().rtl?'dir="rtl"':'';
const digit=n=>S.lang==='ar'?String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(n);

/* ---------- mascot ---------- */
const crest=[-50,-25,0,25,50].map(a=>`<g transform="rotate(${a} 62 52)"><ellipse cx="62" cy="24" rx="5.5" ry="15" fill="#E8955A"/><ellipse cx="62" cy="11" rx="4.5" ry="4.5" fill="#2E2A4F"/></g>`).join('');
let MASCOT=`<svg class="hoopoe" viewBox="0 0 140 130" aria-hidden="true">${crest}
<path d="M104 78 L134 70 L130 84 Z" fill="#2E2A4F"/><path d="M118 74 L122 80" stroke="#fff" stroke-width="4"/>
<line x1="72" y1="100" x2="70" y2="120" stroke="#8A6A5A" stroke-width="4" stroke-linecap="round"/>
<line x1="86" y1="100" x2="88" y2="120" stroke="#8A6A5A" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="78" cy="82" rx="34" ry="23" fill="#F2B07A"/>
<ellipse cx="88" cy="78" rx="24" ry="13" transform="rotate(-12 88 78)" fill="#2E2A4F"/>
<path d="M76 70 q6 9 3 18 M86 68 q6 9 3 18 M96 67 q5 8 3 16" stroke="#FFF3C4" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<circle cx="62" cy="52" r="19" fill="#F2B07A"/>
<path d="M45 50 Q28 52 10 66 Q30 58 45 57 Z" fill="#3B3355"/>
<g class="eye"><circle cx="56" cy="47" r="4" fill="#2E2A4F"/><circle cx="57.3" cy="45.7" r="1.3" fill="#fff"/></g></svg>`;
const MASCOT_SVG=MASCOT;MASCOT=`<img class="hoopoe hp" src="img/m/hoopoe.webp" alt="" draggable="false" onerror="this.outerHTML=MASCOT_SVG">`;
$('mascotHome').innerHTML=MASCOT;$('introM').innerHTML=MASCOT;
const ICO_HOME='<svg class="navico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.2 12 3.5l9 7.7" fill="none" stroke="#2E2A4F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 10v10h13V10" fill="#fff" stroke="#2E2A4F" stroke-width="2.4" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="6" rx="1" fill="#E0604F"/></svg>',ICO_BACK='<svg class="navico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" fill="none" stroke="#2E2A4F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('hubBack').innerHTML=ICO_HOME;$('mascotFinish').innerHTML=MASCOT;$('mascotFinish').innerHTML=MASCOT.replace('hoopoe.webp','hoopoe-yay.webp');$('introM').innerHTML=MASCOT.replace('hoopoe.webp','hoopoe-read.webp');$('buddy').innerHTML=MASCOT+'<span class="bub" id="bub"></span>';

/* ---------- speech & sound ---------- */
let voices=[];
const loadVoices=()=>{try{voices=speechSynthesis.getVoices()}catch(e){};voiceNote()};
// pick the most natural voice the phone has: premium/enhanced/neural first, never the novelty voices
const vlang=v=>(v.lang||'').toLowerCase().replace('_','-');
const vscore=(v,t)=>{const n=v.name||'';let sc=0;
  if(/premium/i.test(n))sc+=60;if(/enhanced|neural|natural|wavenet|studio|online/i.test(n))sc+=50;if(/siri/i.test(n))sc+=40;if(/google/i.test(n))sc+=30;
  if(/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph/i.test(n))sc-=100;
  if(/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i.test(n))sc-=40;
  if(vlang(v)===(t==='el'?'el-gr':'en-gb')||vlang(v)==='en-us')sc+=5;if(v.localService)sc+=2;if(v.default)sc+=1;return sc};
const voicesFor=t=>voices.filter(v=>vlang(v).startsWith(t)).sort((a,b)=>vscore(b,t)-vscore(a,t));
const voiceFor=t=>{const all=voicesFor(t),pick=S.voice&&S.voice[t];return all.find(v=>v.voiceURI===pick)||all[0]};
// load voices only now: Safari has them ready at once, and voiceNote() needs voiceFor above
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function voiceNote(){
  const n=$('voiceNote');
  if(!('speechSynthesis' in window)){n.textContent=tr('Αυτός ο browser δεν μπορεί να διαβάσει τις λέξεις φωναχτά. Οι λέξεις φαίνονται κανονικά στην οθόνη.','This browser cannot read the words aloud. The words still show on the screen.');return}
  n.textContent=voices.length&&!voiceFor(S.lang)?tr('Δεν υπάρχει ελληνική φωνή σε αυτή τη συσκευή. Πρόσθεσέ τη από τις ρυθμίσεις μετατροπής κειμένου σε ομιλία.','There is no English voice on this device. Add one in the text-to-speech settings.'):'';
}
let lastSay=null;
// VOXT (the recorded-voice table) lives in js/voxt.js, loaded before this file
/* natural recorded voice: phrases recorded once by a real-sounding voice (voice/<lang>/<hash>.mp3);
   anything not recorded falls back to the phone's own voice */
const vhash=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return('0000000'+h.toString(16)).slice(-8)};
let VSET=null,vtok=0,vsrc=null;
const vset=t=>{VSET=VSET||{};if(!VSET[t]){VSET[t]={};const m=VOXT[t]||{};Object.keys(m).forEach(k=>{VSET[t][m[k]]=1})}return VSET[t]};
let VMAXN={};
const vnorm=(x,t)=>{x=x.toLowerCase();if(t==='en')x=x.replace(/-/g,' ');return x.replace(/[.,?!:;]/g,' ').replace(/[^\p{L}\p{N}\s'-]/gu,' ').split(/\s+/).filter(Boolean)};
// a sentence that was not recorded whole is spoken from recorded pieces (numbers, 'plus', 'equals'…) when every piece exists
function natPlan(text,t){
  const tx=text.trim(),h=vhash(tx);if(vset(t)[h])return[h];
  const m=VOXT[t];if(!m)return null;
  let s=tx;if((t==='en')===EN())s=s.replace(/\d+(?= (δεκάδ|μονάδ|φορές))/g,d=>NWF(+d)).replace(/\d+/g,d=>+d<=100?NW(+d):d);
  const w=vnorm(s,t);if(!w.length||w.length>40)return null;
  if(!VMAXN[t])VMAXN[t]=Math.max.apply(null,Object.keys(m).map(k=>k.split(' ').length));
  // fewest recorded pieces that cover the whole sentence (longer pieces keep the natural flow)
  const N=w.length,best=Array(N+1).fill(Infinity),nxt=Array(N+1);best[N]=0;
  for(let i=N-1;i>=0;i--)for(let n=Math.min(VMAXN[t],N-i);n>0;n--){const k=w.slice(i,i+n).join(' ');if(m[k]&&best[i+n]+1<best[i]){best[i]=best[i+n]+1;nxt[i]=[n,m[k]]}}
  if(best[0]===Infinity)return null;
  const out=[];for(let i=0;i<N;i+=nxt[i][0])out.push(nxt[i][1]);
  return out;
}
const natOn=()=>{if(!S.natV3){S.natV2=1;S.natV3=1;S.nat=1}return S.nat!==0};
// a recorded phrase the phone refused to play is played on the next tap (never by the robot voice)
let PEND=null;const VLOG=[];
function vlog(k,t){try{VLOG.unshift([new Date().toTimeString().slice(0,8),k,VWHY||'',String(t||'').slice(0,28)]);VLOG.length=Math.min(VLOG.length,8)}catch(e){}}
const natOK=()=>natOn()&&!!(window.fetch&&(window.AudioContext||window.webkitAudioContext));
let VSRCS=[];
let VAUD=null,VMODE='',VWHY='';
// when the voice will be done talking, so nothing starts on top of it
let VEND=0;const speechLeft=()=>Math.max(0,VEND-performance.now());
function afterSpeech(min,fn,cap){const t0=performance.now();cap=cap||5000;const step=()=>{const l=speechLeft();if(l>0&&performance.now()-t0<min+cap)setTimeout(step,Math.min(l+120,300));else fn()};setTimeout(step,min)}
function vstop(){VSRCS.forEach(x=>{try{x.stop()}catch(e){}});VSRCS=[];vsrc=null;if(VAUD){try{VAUD.pause()}catch(e){}VAUD=null}}
function htmlPlay(plan,t,fallback,my){let i=0,started=false;VEND=performance.now()+60000;const next=()=>{if(my!==vtok||i>=plan.length){VAUD=null;if(my===vtok)VEND=0;return}
  const a=VEL||new Audio();a.src='voice/'+t+'/'+plan[i++]+'.mp3';VAUD=a;a.onended=next;const fail=e=>{if(my===vtok&&!started){VAUD=null;VWHY='html:'+((e&&e.name)||'error');fallback()}};a.onerror=fail;
  const p=a.play();if(p&&p.then)p.then(()=>{started=true;VMODE='rec'},fail);else started=true};next()}
function hush(){const ie=document.getElementById('intro');if(ie)ie.hidden=true;vtok++;vstop();VEND=0;try{speechSynthesis.cancel()}catch(e){}}
const vbuf=(t,h)=>fetch('voice/'+t+'/'+h+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(buf=>new Promise((ok,no)=>{audio();const p=ac.decodeAudioData(buf,ok,no);if(p&&p.catch)p.catch(no)}));
function natPlay(plan,t,fallback){
  const my=++vtok;vstop();VEND=performance.now()+4000;try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}
  Promise.all(plan.map(h=>vbuf(t,h))).then(bs=>{if(my!==vtok)return;
    if(ac.state!=='running'){try{ac.resume()}catch(e){}}
    const go=()=>{if(my!==vtok)return;if(ac.state!=='running'){VWHY='ac:'+ac.state;htmlPlay(plan,t,fallback,my);return}
      VMODE='rec';let at=ac.currentTime+.02;
      bs.forEach((b,i)=>{const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(at);at+=b.duration-(i<bs.length-1?.12:0);VSRCS.push(s);vsrc=s;
        s.onended=()=>{VSRCS=VSRCS.filter(x=>x!==s);if(vsrc===s)vsrc=null}});VEND=performance.now()+(at-ac.currentTime)*1000};
    ac.state==='running'?go():setTimeout(go,250)})
    .catch(e=>{VWHY='load:'+((e&&e.name)||e);if(my===vtok)htmlPlay(plan,t,fallback,my)});
}
// titles and names: only the recorded natural voice, never the robot voice
const SAYT={'+ ή −;':'συν ή μείον','+ or −?':'Plus or minus?'};
function sayNat(text){if(!text)return;text=SAYT[text.trim()]||text;const tl=L().tts,plan=natOK()?natPlan(text,tl):null;if(plan)natPlay(plan,tl,()=>{})}
function speak(text,lang){
  if(!busy&&text&&text.trim()&&!Object.values(PRAISE).concat(Object.values(AGAIN)).includes(text))lastSay=[text,lang];
  VWHY='';
  const tl=lang||L().tts,plan=text&&text.trim()&&natOK()?natPlan(text,tl):null;
  if(plan){natPlay(plan,tl,()=>{PEND={plan,tl,at:Date.now()};vlog('wait',text)});vlog('rec',text);return}
  vlog('tts',text);
  ttsSpeak(text,lang);
}
function ttsSpeak(text,lang){
  if(!('speechSynthesis' in window))return;VMODE='tts';
  vtok++;vstop();
  try{const say=()=>{try{const u=new SpeechSynthesisUtterance(text);const t=lang||L().tts,v=voiceFor(t);
      if(v)u.voice=v;u.lang=v?v.lang:t;u.rate=t==='el'?.92:.9;u.pitch=1;VEND=performance.now()+800+String(text).length*120;const me=VEND;u.onend=u.onerror=()=>{if(VEND===me)VEND=0};speechSynthesis.speak(u)}catch(e){}};
    // Android Chrome can drop an utterance queued right after cancel(), so wait a moment
    if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(say,80)}else say()}catch(e){}
}
let ac;
const audio=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac};
function tone(freqs,dur=.14,type='sine'){
  try{audio();
    freqs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*dur;
      o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.02);
      g.gain.exponentialRampToValueAtTime(.0001,t+dur*1.8);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur*2)})}catch(e){}
}
// iPhone and Android only allow sound and speech after a tap: unlock both on the first touch
let unlocked=false;
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let VEL=null;
function unlock(){
  // iPhone: sound must be (re)started inside a tap, and it freezes again after calls, notifications or the app going to the background
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  // back from the background: iPhone often leaves a dead sound engine that says it is running, so start a fresh one
  let back=false;if(stale){stale=false;wasHidden=false;back=true;try{if(ac&&ac.close)ac.close()}catch(e){}ac=null;VEL=null}
  try{audio();const cold=ac.state!=='running';if(cold)ac.resume();if(!unlocked||cold||back){const b=ac.createBuffer(1,1,22050),src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);(src.start||src.noteOn).call(src,0)}}catch(e){}
  try{if(!VEL||!VEL.ok){const a=VEL||new Audio();VEL=a;a.setAttribute('playsinline','');a.src=SILENT;const p=a.play();if(p&&p.then)p.then(()=>{a.ok=1},()=>{});else a.ok=1}}catch(e){}
  if(back)againAfterReturn();
  if(PEND){const q=PEND;PEND=null;if(Date.now()-q.at<10000){const my=vtok;setTimeout(()=>{if(vtok===my)natPlay(q.plan,q.tl,()=>{vlog('fail','')})},160)}}
  if(unlocked)return;unlocked=true;
  try{if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}
}
// leaving the app stops the voice; coming back says the question again
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let stale=false,wasHidden=false;
function againAfterReturn(){try{if(!G||G.name==='map'||G.name==='page'||!lastSay||$('game').hidden||!$('finish').hidden||!$('intro').hidden)return;const my=vtok,ls=lastSay;setTimeout(()=>{if(vtok===my&&lastSay===ls)speak(ls[0],ls[1])},450)}catch(e){}}
function onBack(){if(!wasHidden)return;if(IOS){stale=true;return}wasHidden=false;try{if(ac)ac.resume()}catch(e){}
  setTimeout(()=>{if(!ac||ac.state==='running')againAfterReturn();else stale=true},400)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){wasHidden=true;hush()}else onBack()});
window.addEventListener('pagehide',()=>{wasHidden=true});
window.addEventListener('pageshow',e=>{if(e.persisted){wasHidden=true;onBack()}});
['touchstart','touchend','pointerdown','click','keydown'].forEach(t=>document.addEventListener(t,unlock,{capture:true,passive:true}));
// pointer events where available, touch + mouse on older phones (iOS < 13)
function ptr(el,down,move,up){
  if(window.PointerEvent){el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch(_){}down(e)};if(move)el.onpointermove=move;if(up)el.onpointerup=el.onpointercancel=up;return}
  const t=f=>e=>{e.preventDefault();const p=e.changedTouches[0];f({clientX:p.clientX,clientY:p.clientY})};
  el.addEventListener('touchstart',t(down),{passive:false});
  if(move)el.addEventListener('touchmove',t(move),{passive:false});
  if(up){el.addEventListener('touchend',t(up),{passive:false});el.addEventListener('touchcancel',t(up),{passive:false})}
  el.onmousedown=down;if(move)el.onmousemove=move;if(up)el.onmouseup=el.onmouseleave=up;
}
const yay=()=>tone([523,659,784]);
const nope=()=>{tone([220,196],.16,'triangle');onWrong()};

/* ---------- home ---------- */
function updateStars(){$('starCount').textContent=$('starCount2').textContent='⭐ '+S.stars}
updateStars();

/* ---------- game shell ---------- */
const READ=['read','spell','first','listen','count','memory','learn'];
const TEN={read:['Read','Read the word, find the picture'],spell:['Spell the word','Build the word letter by letter'],first:['The first letter','Which letter does it start with?'],
  count:['Count and add','Count and put together'],listen:['Listen','Hear the word, find the picture'],memory:['Pairs','Match pictures and words'],learn:['Picture dictionary','Look, tap, listen'],
  map:['My maths book','All the chapters, in book order'],where:['Where is it?','Above, below, left, right'],shapes:['Shapes','Circle, square, triangle'],compare:['Compare','More, fewer, > < ='],
  sizes:['Big – small','Tall, short, long'],dice:['Dice','How many dots?'],trace:['Write the numbers','Write with your finger'],circle:['Count and circle','Find the right number'],
  nline:['Number line','Which number is missing?'],split:['Number house','5 is 2 and 3'],add:['Addition','How many altogether?'],problems:['Word problems','Read and solve'],
  big:['Numbers to 50','Tens and ones'],ordinal:['Who is first?','First, second, third'],coins:['Euros','Count the money'],lines:['Join the dots','Draw lines 1, 2, 3'],
  pattern:['Patterns','Keep it going'],minus:['Subtraction','How many are left?'],sign:['+ or −?','Find the right sign'],calendar:['Days of the week','Monday, Tuesday, Wednesday…'],
  marbles:['Marbles','Inside, between, on'],drum:['The drum','How many beats?'],match:['Are there enough?','More, fewer, the same'],forms:['Same amount','Dice, birds, lines'],abacus:['Abacus','Make the numbers'],tally:['Little lines','As many lines as fish'],words:['Number words','one, two, three'],
  fingers:['Fingers','How many altogether?'],frog:['The frog','Up, down, left, right'],order:['In order','From the tallest to the shortest'],body:['My body','How many eyes?'],nest:['Nests','How many eggs?'],baskets:['Baskets','Share the apples'],stairs:['Split it','0 and 5, 1 and 4…'],down:['Counting down','10, 9, 8…'],twos:['In twos','2, 4, 6, 8, 10'],
  makecoins:['Make amounts','With coins'],equation:['Write the sum','What does the mathematician write?'],scene:['How many?','Count in the picture'],groups:['Groups','How do they split?'],beads3:['Beads','Three colours'],
  complement:['Making 10','How many are missing?'],commute:['Swap the order','3 + 5 = 5 + 3'],tensones:['Tens and ones','34 = 3 tens and 4 ones'],sum3:['Three numbers','2 + 3 + 1'],
  clock:['The clock','What time is it?'],bridge:['Across ten (+)','8 + 5 = 10 + 3'],bridgeminus:['Across ten (−)','13 − 5 = 10 − 2'],twodig:['Two-digit numbers','23 + 4, 56 − 30'],
  inverse:['Undo it','5 + 3 = 8, 8 − 3 = 5'],calc:['Mental maths','Up to 20'],mult:['Multiplication','Equal groups'],share:['Sharing','Division'],measure:['Measuring','How many squares long?'],
  symmetry:['Symmetry','Mirror pictures'],weight:['The scale','Heavier or lighter?'],money100:['Money to 100€','Notes and coins'],
  'wb:wl':['Reading workbook','Write letters, words, dictation'],'wb:wh':['My first writing book','Write every letter with your finger'],'wb:wm':['Maths workbook','Write the answer yourself'],'wb:wp':['Maths revision sheets','Two sheets and a test for every unit'],'wb:tl':['Greek reading tests','New worksheets'],'wb:tm':['Maths tests','New worksheets'],
  island:['My island','Decorate it with your ⭐'],treasure:['My treasure','Stickers and medals'],parents:['For parents',"Your child's progress"],
  langmap:['My reading book','Letters, words, stories – in book order'],letter:['Letters','Find the letter'],syl:['Syllables','Find the syllable'],join:['Join letters','π + α = πα'],readw:['Read words','Find the picture'],
  listenw:['Listen and read','How is it written?'],missw:['Missing letter','Fill the gap'],spellw:['Write words','Letter by letter'],ccw:['Look, hide, write','Write the word from memory'],endings:['Word endings','One cat, two cats'],family:['Word families','play, playing'],firstl:['First letter','Which letter does it start with?'],caps:['Capital letters','Big and small'],
  accent:['The accent','Where does it go?'],sent:['Sentences','Read and find'],punct:['Punctuation','. ; !']};
const STATIC=[['h1',"The Hoopoe's Island"],['.hero p','Games for reading, writing and numbers for 6-year-olds.'],['#sumLang','Reading games'],['#sumWB','Workbooks and tests'],['#sumMath','Maths games'],['#hubLb','Reading'],['#hubLs','Book, workbooks and games'],['#hubMb','Maths'],['#hubMs','Book, workbooks and games'],['#hgL1','Reading games'],['#hgM0','Workbooks and tests'],['#hgM1','🔢 Numbers'],['#hgM2','➕ Sums'],['#hgM3','🔺 Space and shapes'],['#hgM4','⚖️ Compare and measure'],['#hgM5','🕒 Time, days, money'],['#again','Again'],['#toIsland','To the island'],['[data-game="first"] .ico','Aa']];
function openVoices(){
  const t=S.lang,all=voicesFor(t),good=all.filter(v=>vscore(v,t)>-50),list=good.length?good:all,cur=voiceFor(t);
  $('vtitle').textContent=tr('Διάλεξε φωνή','Choose a voice');
  const nat=natOn();
  $('vlist').innerHTML=`<button data-nat="1" aria-pressed="${nat}">⭐ ${tr('Φυσική ανθρώπινη φωνή','Natural human voice')}<small>${tr('ηχογραφημένη · προτείνεται','recorded · recommended')}</small></button>
    <p class="counter">${tr('Φωνές της συσκευής (ακούγονται πιο ρομποτικά):','Device voices (sound more robotic):')}</p>`+
    (list.length?list.slice(0,10).map(v=>`<button data-uri="${v.voiceURI.replace(/"/g,'&quot;')}" aria-pressed="${!nat&&v===cur}">🤖 ${v.name.replace(/</g,'&lt;')}</button>`).join('')
    :`<p>${tr('Δεν βρέθηκε ελληνική φωνή σε αυτή τη συσκευή.','No English voice was found on this device.')}</p>`);
  $('vhint').textContent=tr('Η φυσική φωνή είναι ηχογραφημένη και δεν χρειάζεται ρυθμίσεις. Αν δεν ακούγεται, ανεβάστε την ένταση πολυμέσων του κινητού.','The natural voice is recorded and needs no setup. If you hear nothing, turn up the phone’s media volume.');
  $('vdiag').textContent=tr('Διάγνωση φωνής:','Voice check:')+' '+(window.AudioContext||window.webkitAudioContext?'ac:'+(ac?ac.state:'-'):'no-ac')+' · nat:'+(natOn()?1:0)+'\n'+VLOG.map(x=>x.join(' ')).join('\n');
  $('vpanel').hidden=false;
}
$('voiceBtn').onclick=openVoices;
$('vclose').onclick=()=>{$('vpanel').hidden=true};
$('vlist').onclick=e=>{const b=e.target.closest('[data-uri],[data-nat]');if(!b)return;
  if(b.dataset.nat){S.nat=1}else{S.nat=0;S.voice=S.voice||{};S.voice[S.lang]=b.dataset.uri}save();
  $('vlist').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));speak(tr('Μπράβο σου!','Well done!'))};
function applyLang(){
  setLangData();renderWho();
  const en=EN();document.documentElement.lang=S.lang;document.title=en?"The Hoopoe's Island":'Το νησί του Τσαλαπετεινού';
  document.querySelectorAll('#langs .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.lang===S.lang));
  const sw=(el,txt)=>{if(!el)return;if(el.dataset.el===undefined)el.dataset.el=el.textContent;el.textContent=en?txt:el.dataset.el};
  STATIC.forEach(([q,t])=>sw(document.querySelector(q),t));
  document.querySelectorAll('.tile').forEach(t=>{const x=TEN[t.dataset.game];if(x){sw(t.querySelector('b'),x[0]);sw(t.querySelector('span'),x[1])}const bb=t.querySelector('b');if(bb)t.classList.toggle('long',/\S{12,}/.test(bb.textContent))});
  $('back').setAttribute('aria-label',tr('Πίσω στο νησί','Back to the island'));if($('tileTL'))$('tileTL').hidden=en;
  $('ver').textContent=tr('έκδοση ','version ')+APPV;$('rep').setAttribute('aria-label',tr('Άκου ξανά','Hear it again'));renderCont();$('voiceBtn').textContent=tr('🗣️ Φωνή','🗣️ Voice');$('voiceBtn').hidden=!('speechSynthesis' in window);voiceNote();
}
$('langs').onclick=e=>{const b=e.target.closest('[data-lang]');if(!b||b.dataset.lang===S.lang)return;S.lang=b.dataset.lang;save();applyLang();speak(tr('Ελληνικά','English'))};
const TITLES={ccw:'Κοιτάζω, κρύβω, γράφω',endings:'Οι καταλήξεις',family:'Οικογένειες λέξεων',letter:'Γράμματα',syl:'Συλλαβές',join:'Ενώνω γράμματα',readw:'Διαβάζω λέξεις',listenw:'Ακούω και διαβάζω',missw:'Ποιο γράμμα λείπει;',spellw:'Γράφω λέξεις',firstl:'Το πρώτο γράμμα',caps:'Κεφαλαία',accent:'Ο τόνος',sent:'Προτάσεις',punct:'Σημεία στίξης',complement:'Το συμπλήρωμα',commute:'Αλλάζω σειρά',tensones:'Δεκάδες και μονάδες',sum3:'Τρεις αριθμοί',clock:'Το ρολόι',bridge:'Υπέρβαση δεκάδας (+)',bridgeminus:'Υπέρβαση δεκάδας (−)',twodig:'Διψήφιοι αριθμοί',inverse:'Αντίστροφες πράξεις',calc:'Υπολογισμοί',mult:'Πολλαπλασιασμός',share:'Μοιράζω',measure:'Μετράω',symmetry:'Συμμετρία',weight:'Η ζυγαριά',money100:'Χρήματα μέχρι 100€',makecoins:'Φτιάχνω ποσά',equation:'Γράφω την πρόσθεση',scene:'Βρες πόσα',groups:'Ομάδες',beads3:'Χάντρες',fingers:'Δάχτυλα',frog:'Ο βάτραχος',order:'Σειρά',body:'Το σώμα μου',nest:'Φωλιές',baskets:'Καλάθια',stairs:'Αναλύω',down:'Κατεβαίνω',twos:'Ανά δύο',marbles:'Βόλοι',drum:'Ταμπουρίνο',match:'Φτάνουν;',forms:'Ίδιο πλήθος',abacus:'Αριθμητήριο',tally:'Γραμμούλες',words:'Λέξεις αριθμών',where:'Πού είναι;',shapes:'Σχήματα',sizes:'Μεγάλο – μικρό',compare:'Σύγκριση',split:'Το σπίτι των αριθμών',add:'Πρόσθεση',problems:'Προβλήματα',big:'Αριθμοί μέχρι το 50',ordinal:'Ποιος είναι πρώτος;',coins:'Τα ευρώ',lines:'Ενώνω τις τελείες',minus:'Αφαίρεση',sign:'+ ή −;',calendar:'Οι μέρες της εβδομάδας',dice:'Ζάρια',nline:'Αριθμογραμμή',trace:'Γράφω τους αριθμούς',circle:'Μετρώ και κυκλώνω',pattern:'Συνεχίζω',read:'Διαβάζω',spell:'Γράφω τη λέξη',first:'Το πρώτο γράμμα',listen:'Ακούω',count:'Μετρώ και προσθέτω',memory:'Ζευγάρια',learn:'Λεξικό με εικόνες'};
let G=null,busy=false;
let NOINTRO=false;
document.querySelectorAll('.games').forEach(g=>g.onclick=e=>{const t=e.target.closest('[data-game]');if(!t)return;const n=t.dataset.game;start(n);if(!ROUNDS[n])sayNat(t.querySelector('b').textContent)});
$('back').onclick=$('toIsland').onclick=()=>G&&G.o&&G.o.pb?G.o.pb():G&&G.o&&G.o.from==='p'?openStep(G.o.pn.split(':')[0],G.o.pn.split(':')[1]):G&&G.o&&G.o.ch?(G.o.from?(G.o.from==='l'?openLangMap(G.o.ch):openMap(G.o.ch)):G.o.wb?openWB(G.o.wb,G.o.ch):G.o.lang?openLangMap(G.o.ch):openMap(G.o.ch)):backHome();
document.querySelectorAll('[data-hub]').forEach(b=>b.onclick=()=>{openPath(b.dataset.hub);sayNat(b.querySelector('b').textContent)});$('hubBack').onclick=home;
$('again').onclick=()=>{NOINTRO=true;start(G.name,G.o)};
function home(){HUBK=null;$('finish').hidden=true;$('game').hidden=true;$('hub').hidden=true;$('home').hidden=false;hush();renderCont();scrollTo(0,0)}
let HUBK=null;
function openHub(k){HUBK=k;$('finish').hidden=true;$('game').hidden=true;$('home').hidden=true;$('hub').hidden=false;hush();
  $('hubL').hidden=k!=='l';$('hubM').hidden=k!=='m';$('hubTitle').textContent=k==='l'?tr('📗 Γλώσσα','📗 Reading'):tr('📘 Μαθηματικά','📘 Maths');
  $('starCount3').textContent='⭐ '+S.stars;{const n=hwDue().length,sp=document.querySelector('#hub [data-game="ccw"] span');if(sp)sp.classList.toggle('due',!!n);if(sp)sp.textContent=n?tr(`📝 ${n} ${n===1?'λέξη':'λέξεις'} για επανάληψη σήμερα`,`📝 ${n} ${n===1?'word':'words'} to practise today`):tr('Γράφω τη λέξη από μνήμης','Write the word from memory')}$('hubBack').setAttribute('aria-label',tr('Πίσω στην αρχή','Back to the start'));if(k==='m')buildCats();scrollTo(0,0)}
/* v50: the maths games open by category (6 big tiles instead of 40) */
let CATOPEN=-1;
function buildCats(){const hub=$('hubM');if(!hub)return;const secs=['hgM1','hgM2','hgM3','hgM4','hgM5'].map(id=>{const h=$(id);return{h,g:h&&h.nextElementSibling}}).filter(x=>x.h&&x.g);
  let box=$('catsM');if(!box){box=document.createElement('div');box.className='games cats';box.id='catsM';secs[0].h.parentNode.insertBefore(box,secs[0].h);
    const t=document.createElement('p');t.className='wbh';t.id='hgMg';box.parentNode.insertBefore(t,box)}
  $('hgMg').textContent=tr('🎮 Παιχνίδια','🎮 Games');
  box.innerHTML=secs.map((x,i)=>{const txt=(typeof etext==='function'?etext(x.h):x.h.textContent).trim(),m=txt.match(/^(\p{Extended_Pictographic}\S*)\s+(.*)$/u),n=x.g.querySelectorAll('.tile').length;
    return`<button class="tile cat${CATOPEN===i?' on':''}" data-cat="${i}"><div class="ico">${m?m[1]:'🎮'}</div><b>${m?m[2]:txt}</b><span>${n} ${tr('παιχνίδια','games')}</span></button>`}).join('');
  secs.forEach((x,i)=>{x.h.hidden=true;x.g.hidden=CATOPEN!==i;x.g.classList.add('catg')});
  box.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{const i=+b.dataset.cat;CATOPEN=CATOPEN===i?-1:i;buildCats();if(CATOPEN>=0){const g=secs[CATOPEN].g;g.scrollIntoView({behavior:'smooth',block:'start'})}})}
const backHome=()=>HUBK?openHub(HUBK):home();
function start(name,o={}){
  if(name==='map')return openMap();
  if(name==='langmap')return openLangMap();
  if(name==='island')return openIsland();if(name==='treasure')return openTreasure();if(name==='parents')return openParents();
  if(name.indexOf('wb:')===0)return openWB(name.slice(3));
  $('finish').hidden=true;$('home').hidden=true;$('hub').hidden=true;$('game').hidden=false;$('gtitle').textContent=o.tt?o.tt:o.ch?(o.lang?o.t:`${o.ch}. ${o.t}`):EN()?(TEN[name]||[TITLES[name]||''])[0]:(TITLES[name]||'');
  const l=o.l,digits=l===5?shuffle([1,2,3,4,5,1,2,3]):l===10?shuffle([6,7,8,9,6,7,8,9]):shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,8);
  lastSay=null;
  G={name,cur:name,streak:0,o,round:0,total:o.total||8,earned:0,gr:!READ.includes(name),lvl:l,mix:o.mix?shuffle(o.mix):null,digits};busy=false;
  $('toIsland').textContent=o.ch?tr('Στο βιβλίο','To the book'):tr('Στο νησί','To the island');
  const run=()=>{(G.mix?mixRound:ROUNDS[name])();drawDots()};
  const skip=NOINTRO||o.ch||window.NOINTRO;NOINTRO=false;
  drawDots();scrollTo(0,0);
  if(skip){run();return}
  stage().innerHTML='';intro($('gtitle').textContent,etext(document.querySelector(`#hub .tile[data-game="${name}"] .ico`)),run);
}
// the hoopoe pops up, says the name of the game, then the game starts (a tap skips it)
function intro(title,icon,cb){const g=G,el=$('intro');let done=false;
  $('introT').textContent=title;$('introI').textContent=icon||'';el.hidden=false;sayNat(title);
  const go=()=>{if(done)return;done=true;el.hidden=true;el.onclick=null;if(G===g)cb()};el.onclick=go;afterSpeech(CALM?900:1300,go,4500)}
function mixRound(){const[f,l]=G.mix[G.round%G.mix.length];G.lvl=l;G.cur=f;ROUNDS[f]()}
function drawDots(){$('back').innerHTML=(G&&G.o&&G.o.ch)||HUBK?ICO_BACK:ICO_HOME;$('game').classList.toggle('play',!!G&&G.name!=='map'&&G.name!=='page'&&G.name!=='learn');$('dots').innerHTML=G.name==='learn'?'':Array.from({length:G.total},(_,i)=>(i<G.round?`<i class="done${i===G.round-1?' new':''}">⭐</i>`:`<i class="${i===G.round?'now':''}"></i>`)).join('')}
function win(next){
  G.solve=null;G.round++;G.earned++;S.stars++;onRight();save();updateStars();drawDots();yay();
  const g=G;afterSpeech(1500,()=>{if(G!==g)return;busy=false;G.round>=G.total?finish():(G.mix?mixRound:next)()});
}
function finish(){
  const lg=S.lang,fresh=!!(G.o&&G.o.ch&&!S.done[G.o.ch]);
  if(G.o&&G.o.ch){S.done[G.o.ch]=1;save()}
  $('finTitle').textContent=PRAISE[lg];$('finTitle').dir=lg==='ar'?'rtl':'ltr';
  $('finText').textContent=tr(`Κέρδισες ${G.earned} ${G.earned===1?'αστέρι':'αστέρια'}. ⭐`,`You earned ${G.earned} ${G.earned===1?'star':'stars'}. ⭐`);
  const m=G.miss||0,k=m<=1?3:m<=4?2:1;$('finRate').innerHTML=[0,1,2].map(i=>`<span class="${i<k?'':'off'}">⭐</span>`).join('');
  $('finish').hidden=false;speak(PRAISE[lg],lg);onFinish(fresh);
}
const stage=()=>$('stage');

/* ---------- 1. listen & tap ---------- */
function listenRound(){
  const pool=shuffle(WORDS),target=pool[0],opts=shuffle(pool.slice(0,6));
  stage().innerHTML=`<button class="hear" id="hear" aria-label="${tr('Άκου ξανά τη λέξη','Hear the word again')}">🔊</button>
   <p class="word" id="reveal" ${dirAttr()}></p>
   <div class="opts c3">${opts.map(w=>`<button class="pic" data-e="${w.e}">${w.e}</button>`).join('')}</div>`;
  $('hear').onclick=()=>speak(target[S.lang]);
  stage().querySelector('.opts').onclick=e=>{
    const b=e.target.closest('.pic');if(!b||busy)return;
    if(b.dataset.e===target.e){busy=true;b.classList.add('ok');$('reveal').textContent=target[S.lang];speak(target[S.lang]);win(listenRound)}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope();sayLater(()=>speak(target[S.lang]),350)}
  };
  sayLater(()=>speak(target[S.lang]),300);
}

/* ---------- 2. count & add ---------- */
const grp=(n,e)=>`<div class="grp">${Array(n).fill(`<span>${e}</span>`).join('')}</div>`;
function countRound(){
  const item=WORDS[Math.random()*WORDS.length|0],add=G.round%2===1;
  let n,html;
  if(add){const x=1+(Math.random()*5|0),y=1+(Math.random()*(Math.min(5,10-x))|0);n=x+y;
    html=`<div class="sum">${grp(x,item.e)}<b>+</b>${grp(y,item.e)}<b>=</b><b>?</b></div>`}
  else{n=4+(Math.random()*7|0);html=`<div class="sum">${grp(n,item.e)}</div>`}
  const choices=new Set([n]);while(choices.size<3){const c=n+[-2,-1,1,2][Math.random()*4|0];if(c>0&&c<=10)choices.add(c)}
  stage().innerHTML=`<p class="prompt" ${dirAttr()}>${HOWMANY[S.lang]}</p>${html}
   <p class="word" id="cnum" ${dirAttr()}></p>
   <div class="opts c3">${shuffle([...choices]).map(c=>`<button class="pic num" data-n="${c}">${digit(c)}</button>`).join('')}</div>`;
  stage().querySelector('.opts').onclick=e=>{
    const b=e.target.closest('.pic');if(!b||busy)return;
    if(+b.dataset.n===n){busy=true;b.classList.add('ok');$('cnum').textContent=NUMS[S.lang][n-1];speak(NUMS[S.lang][n-1]);win(countRound)}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope();speak(AGAIN[S.lang])}
  };
  sayLater(()=>speak(HOWMANY[S.lang]),300);
}

/* ---------- read & tap ---------- */
function readRound(){
  const pool=shuffle(WORDS),target=pool[0],opts=shuffle(pool.slice(0,4));
  stage().innerHTML=`<div class="target" ${dirAttr()}>${target[S.lang]}</div>
   <div class="opts c2">${opts.map(w=>`<button class="pic" data-e="${w.e}">${w.e}</button>`).join('')}</div>`;
  stage().querySelector('.opts').onclick=e=>{
    const b=e.target.closest('.pic');if(!b||busy)return;
    if(b.dataset.e===target.e){busy=true;b.classList.add('ok');speak(target[S.lang]);win(readRound)}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope()}
  };
}

/* ---------- spell it ---------- */
function spellRound(){
  const ok=WORDS.filter(w=>!/\s/.test(w[S.lang])&&letters(w[S.lang]).length<=7);
  const target=ok[Math.random()*ok.length|0],word=letters(target[S.lang]);
  let pos=0;
  stage().innerHTML=`<button class="hear" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${target.e}</button>
   <div class="slots" id="slots" ${dirAttr()}>${word.map(()=>'<span></span>').join('')}</div>
   <p class="word" id="built" ${dirAttr()}></p>
   <div class="letters">${shuffle(word.map((c,i)=>({c,i}))).map(o=>`<button data-c="${o.c}">${o.c}</button>`).join('')}</div>`;
  $('hear').onclick=()=>speak(target[S.lang]);
  stage().querySelector('.letters').onclick=e=>{
    const b=e.target.closest('button');if(!b||busy||b.classList.contains('used'))return;
    if(b.dataset.c===word[pos]){b.classList.add('used');$('slots').children[pos].textContent=b.dataset.c;pos++;
      $('built').textContent=word.slice(0,pos).join('');tone([440+pos*40],.08);
      if(pos===word.length){busy=true;speak(target[S.lang]);win(spellRound)}}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope()}
  };
  sayLater(()=>speak(target[S.lang]),300);
}

/* ---------- first letter ---------- */
const first=w=>letters(w)[0].toLocaleUpperCase();
function firstRound(){
  const target=WORDS[Math.random()*WORDS.length|0],ans=first(target[S.lang]);
  const pool=[...new Set(WORDS.map(w=>first(w[S.lang])))].filter(c=>c!==ans);
  const opts=shuffle([ans,...shuffle(pool).slice(0,3)]);
  stage().innerHTML=`<button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${target.e}</button>
   <p class="word" id="reveal" ${dirAttr()}></p>
   <div class="opts c2" style="max-width:320px">${opts.map(c=>`<button class="pic num" data-c="${c}">${c}</button>`).join('')}</div>`;
  $('hear').onclick=()=>speak(target[S.lang]);
  stage().querySelector('.opts').onclick=e=>{
    const b=e.target.closest('.pic');if(!b||busy)return;
    if(b.dataset.c===ans){busy=true;b.classList.add('ok');$('reveal').textContent=target[S.lang];speak(target[S.lang]);win(firstRound)}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope();speak(target[S.lang])}
  };
  sayLater(()=>speak(target[S.lang]),300);
}

/* ---------- 3. pairs ---------- */
function memoryGame(){
  const picks=shuffle(WORDS).slice(0,8);
  const cards=shuffle([].concat(...picks.map((w,i)=>[{i,face:`<span class="face e">${w.e}</span>`},{i,face:`<span class="face" ${dirAttr()}>${w[S.lang]}</span>`}])));
  stage().innerHTML=`<p class="prompt">${tr('Βρες τα ζευγάρια','Find the pairs')}</p><div class="mem">${cards.map((c,k)=>`<button class="card" data-k="${k}" aria-label="${tr('Κάρτα','Card')} ${k+1}"><span class="back">🪶</span>${c.face}</button>`).join('')}</div>`;
  let open=[];
  stage().querySelector('.mem').onclick=e=>{
    const b=e.target.closest('.card');if(!b||busy||b.classList.contains('open')||b.classList.contains('done'))return;
    const c=cards[b.dataset.k];b.classList.add('open');speak(picks[c.i][S.lang]);open.push(b);
    if(open.length<2)return;
    const [a,z]=open;open=[];
    if(cards[a.dataset.k].i===cards[z.dataset.k].i){
      [a,z].forEach(c=>{c.classList.remove('open');c.classList.add('done')});
      G.round++;G.earned++;S.stars++;save();updateStars();drawDots();yay();
      if(G.round>=G.total){const g=G;afterSpeech(1200,()=>{if(G===g)finish()})}
    }else{busy=true;setTimeout(()=>{nope();a.classList.remove('open');z.classList.remove('open');busy=false},1000)}
  };
}

/* ================= Maths book (Greek) ================= */
const GR=['μηδέν','ένα','δύο','τρία','τέσσερα','πέντε','έξι','επτά','οκτώ','εννέα','δέκα','έντεκα','δώδεκα'];
const gr=t=>speak(t,S.lang);
const bad=b=>{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope()};
const near=(n,lo,hi,k=3)=>{const c=new Set([n]);let guard=0;while(c.size<k&&guard++<50){const v=n+[-2,-1,1,2][Math.random()*4|0];if(v>=lo&&v<=hi)c.add(v)}return shuffle([...c])};
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const die=n=>`<div class="die" aria-label="${n}">${[...Array(9)].map((_,i)=>`<i class="${PIPS[n].includes(i)?'on':''}"></i>`).join('')}</div>`;
// after two wrong tries the right answer gently pulses, so a child never gets stuck
const hintAfter=(box,match)=>{let wrong=0;return()=>{if(++wrong>=2){const c=[...box.querySelectorAll('[data-v],[data-n]')].find(match);if(c){c.classList.add('hint');return true}}return false}};
function pickNum(cls,choices,ans,onOk,next){
  const box=stage().querySelector(cls),miss=hintAfter(box,x=>+x.dataset.n===ans);
  const ok=b=>{busy=true;b.classList.add('ok');gr(NW(ans));onOk&&onOk();win(next)};
  box.onclick=e=>{const b=e.target.closest('.pic');if(!b||busy)return;
    if(+b.dataset.n===ans)ok(b);else{noteMix(ans,b.dataset.n);bad(b);gr(AGAIN[S.lang]);miss()}};
  writeIn(box,ans,ok);
}

function diceRound(){
  const two=G.lvl!==1&&G.round>=4,a=1+(Math.random()*(G.lvl===1?5:6)|0),b=two?1+(Math.random()*6|0):0,n=a+b;
  const q=two?tr('Πόσες τελείες έχουν τα ζάρια;','How many dots are on the dice?'):tr('Πόσες τελείες έχει το ζάρι;','How many dots are on the die?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="dice">${die(a)}${two?die(b):''}</div>
   <div class="opts c3">${near(n,1,12).map(c=>`<button class="pic num" data-n="${c}">${c}</button>`).join('')}</div>`;
  pickNum('.opts',null,n,null,diceRound);sayLater(()=>gr(q),300);
}

function lineRound(){
  const miss=Math.random()*11|0;
  stage().innerHTML=`<p class="prompt">${tr('Ποιος αριθμός λείπει;','Which number is missing?')}</p>
   <div class="nline">${[...Array(11)].map((_,i)=>`<span class="${i===miss?'gap':''}" ${i===miss?'id="gapbox"':''}>${i===miss?'?':i}</span>`).join('')}</div>
   <div class="opts c3">${near(miss,0,10).map(c=>`<button class="pic num" data-n="${c}">${c}</button>`).join('')}</div>`;
  pickNum('.opts',null,miss,()=>{const g=$('gapbox');g.textContent=miss;g.className='fill'},lineRound);
  sayLater(()=>gr(tr('Ποιος αριθμός λείπει;','Which number is missing?')),300);
}

function circleRound(){
  const n=1+(Math.random()*Math.min(G.lvl||10,4+G.round)|0),item=['✏️','🖍️','🐌','🦜','🍀','🐝','🍎','⚽'][Math.random()*8|0];
  let s=n-(Math.random()*3|0);if(s<1)s=1;if(s>8)s=8;
  stage().innerHTML=`<p class="prompt">${tr('Μετρώ και βάζω σε κύκλο τον σωστό αριθμό','Count and circle the right number')}</p>
   <div class="objs">${Array(n).fill(item).join('')}</div>
   <div class="inorder">${[s,s+1,s+2].map(c=>`<button class="pic" data-n="${c}">${c}</button>`).join('')}</div>`;
  pickNum('.inorder',null,n,null,circleRound);sayLater(()=>gr(tr('Μετρώ και βάζω σε κύκλο τον σωστό αριθμό','Count and circle the right number')),300);
}

function patternRound(){
  const r=G.round,E=shuffle(['🍎','🍌','⭐','🐟','🌼','⚽','🐝','🍇']);
  let seq,ans,opts;
  if(r<2){const k=2+r,cyc=E.slice(0,k);seq=[...Array(6)].map((_,i)=>cyc[i%k]);ans=cyc[6%k];opts=shuffle([...new Set([ans,...cyc,E[k]])]).slice(0,3);if(!opts.includes(ans))opts[0]=ans}
  else if(r<4){const a=Math.random()*6|0;seq=[a,a+1,a+2,a+3,a+4];ans=a+5}
  else if(r<6){const k=3+(r-4)*2;seq=[...Array(k+2)].map((_,i)=>1+i%k);ans=1+(k+2)%k}
  else{const a=6+(Math.random()*5|0);seq=[a,a-1,a-2,a-3];ans=a-4}
  if(typeof ans==='number')opts=near(ans,0,10);
  stage().innerHTML=`<p class="prompt">${tr('Συνεχίζω με τον ίδιο τρόπο','Continue the pattern')}</p>
   <div class="seq">${seq.map(x=>`<span>${x}</span>`).join('')}<span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${shuffle(opts).map(c=>`<button class="pic ${typeof c==='number'?'num':''}" data-v="${c}">${c}</button>`).join('')}</div>`;
  stage().querySelector('.opts').onclick=e=>{const b=e.target.closest('.pic');if(!b||busy)return;
    if(b.dataset.v===String(ans)){busy=true;b.classList.add('ok');const g=$('gapbox');g.textContent=ans;g.className='';
      if(typeof ans==='number')gr(NW(ans));win(patternRound)}else bad(b)};
  sayLater(()=>gr(tr('Συνεχίζω με τον ίδιο τρόπο','Continue the pattern')),300);
}

function traceRound(){
  const d=G.lvl===6?rand(6):G.lvl===5?1+rand(5):G.lvl===10?6+rand(4):G.digits[G.round],item=['🐦','🍎','🌼','🐟','⭐'][Math.random()*5|0];
  traceIn(String(d),`${tr('Γράφω τον αριθμό','Write the number')} ${d}`,`<div class="seq small">${d?Array(d).fill(item).join(''):NW(0)}</div>`,
    tr('Γράφω τον αριθμό ','Write the number ')+NW(d),()=>gr(NW(d)),traceRound,
    [tr('Γράψε με το δάχτυλο τον αριθμό','Write with your finger the number')+' '+d,tr('Πέρασε με το δάχτυλο πάνω από τον αριθμό.','Trace over the number with your finger.'),tr('Πέρασε πάνω από όλο τον αριθμό.','Trace over the whole number.'),tr('Μείνε μέσα στον αριθμό.','Stay inside the number.')]);
}
// finger-tracing over a pale guide: digits, letters or short words
function traceIn(d,prompt,extra,ask0,onDone,next,M){
  stage().innerHTML=`<p class="prompt">${prompt}</p>${extra}
   <div class="tracebox"><canvas id="guide"></canvas><canvas id="ink" aria-label="${M[0]}"></canvas></div>
   <p class="counter" id="tmsg">${M[1]}</p>
   <div class="row"><button class="pill" id="clr">${tr('Σβήνω','Clear')}</button><button class="pill main" id="chk">${tr('Έτοιμο','Done')}</button></div>`;
  const box=stage().querySelector('.tracebox'),g=$('guide'),k=$('ink'),dpr=Math.min(2,window.devicePixelRatio||1);
  const W=Math.round(box.clientWidth*dpr);[g,k].forEach(c=>{c.width=c.height=W});
  const gc=g.getContext('2d'),kc=k.getContext('2d');
  const tol=document.createElement('canvas');tol.width=tol.height=W;const tc=tol.getContext('2d');
  let mask,tmask,sc=1;
  const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const drawGuide=()=>{
    gc.font=`700 ${W*.82}px Nisi, sans-serif`;const mw=gc.measureText(d).width;sc=mw>W*.9?W*.9/mw:1;
    const font=`700 ${W*.82*sc}px Nisi, sans-serif`;
    [gc,tc].forEach(c=>{c.clearRect(0,0,W,W);c.font=font;c.textAlign='center';c.textBaseline='middle'});
    gc.fillStyle=css('--guide');gc.fillText(d,W/2,W*.55);
    tc.fillStyle=tc.strokeStyle='#000';tc.lineWidth=W*.09*Math.max(sc,.4);tc.lineJoin='round';tc.fillText(d,W/2,W*.55);tc.strokeText(d,W/2,W*.55);
    mask=gc.getImageData(0,0,W,W).data;tmask=tc.getImageData(0,0,W,W).data;kc.lineWidth=W*.075*Math.max(sc,.4);
  };
  (document.fonts?document.fonts.load('700 100px Nisi',d):Promise.resolve()).then(drawGuide,drawGuide);
  kc.lineCap=kc.lineJoin='round';kc.lineWidth=W*.075;kc.strokeStyle=css('--ink2');
  let down=false;
  const pt=e=>{const rc=k.getBoundingClientRect();return[(e.clientX-rc.left)*W/rc.width,(e.clientY-rc.top)*W/rc.height]};
  ptr(k,e=>{down=true;const[x,y]=pt(e);kc.beginPath();kc.moveTo(x,y);kc.lineTo(x+.1,y);kc.stroke()},
    e=>{if(!down)return;const[x,y]=pt(e);kc.lineTo(x,y);kc.stroke()},()=>{down=false});
  $('clr').onclick=()=>{kc.clearRect(0,0,W,W);$('tmsg').textContent=M[1]};
  $('chk').onclick=()=>{
    if(busy||!mask)return;const ink=kc.getImageData(0,0,W,W).data;let gt=0,cov=0,it=0,out=0;
    for(let i=3;i<ink.length;i+=12){const gm=mask[i]>40,im=ink[i]>40;if(gm){gt++;if(im)cov++}if(im){it++;if(tmask[i]<40)out++}}
    const c=gt?cov/gt:0,o=it?out/it:1;
    if(c>=.6&&o<=.25){busy=true;$('tmsg').textContent=tr('Τέλεια!','Perfect!');onDone();win(next)}
    else{nope();const m=c<.6?M[2]:M[3];$('tmsg').textContent=m;gr(m)}
  };
  G.solve=()=>{busy=true;win(next)};
  sayLater(()=>gr(ask0),300);
}

/* ---------- 5. word book ---------- */
function learnGame(){
  let i=0;
  const draw=()=>{const w=WORDS[i];
    stage().innerHTML=`<button class="learn-card" id="lc" aria-label="${tr('Άκου τη λέξη','Hear the word')}"><span class="big">${w.e}</span><span class="word" ${dirAttr()}>${w[S.lang]}</span></button>
     <div class="row"><button class="pill" id="prev" aria-label="${tr('Προηγούμενη λέξη','Previous word')}">◀</button><span class="counter">${digit(i+1)} / ${digit(WORDS.length)}</span><button class="pill main" id="next" aria-label="${tr('Επόμενη λέξη','Next word')}">▶</button></div>`;
    $('lc').onclick=()=>speak(w[S.lang]);
    $('prev').onclick=()=>{i=(i-1+WORDS.length)%WORDS.length;draw();speak(WORDS[i][S.lang])};
    $('next').onclick=()=>{i=(i+1)%WORDS.length;draw();speak(WORDS[i][S.lang])};
  };
  draw();sayLater(()=>speak(WORDS[0][S.lang]),300);
}
/* ================= Book chapters: new games ================= */
const rand=k=>Math.random()*k|0;
const pick=a=>a[rand(a.length)];
const NUMEN=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const NWF=n=>EN()?NW(n):(({1:'μία',3:'τρεις',4:'τέσσερις'})[n]||NW(n));
const NW=n=>{if(n===100)return tr('εκατό','one hundred');if(n>100&&n<1000){const h=n/100|0,r=n%100;return (EN()?NUMEN[h]+' hundred':(h===1?'εκατόν':['','','διακόσια','τριακόσια','τετρακόσια','πεντακόσια','εξακόσια','επτακόσια','οκτακόσια','εννιακόσια'][h]))+(r?(EN()?' and ':' ')+NW(r):'')}if(EN())return n<20?NUMEN[n]:['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][n/10|0]+(n%10?'-'+NUMEN[n%10]:'');if(n<13)return GR[n];const t=n/10|0,u=n%10;return t===1?'δεκα'+GR[u]:['','δέκα','είκοσι','τριάντα','σαράντα','πενήντα','εξήντα','εβδομήντα','ογδόντα','ενενήντα'][t]+(u?' '+GR[u]:'')};
const btns=(vals,cls='pic num',lab=v=>v)=>vals.map(v=>`<button class="${cls}" data-v="${v}">${lab(v)}</button>`).join('');
function choose(sel,ans,next,say,onOk){
  const box=stage().querySelector(sel),miss=hintAfter(box,x=>x.dataset.v===String(ans));
  const ok=b=>{busy=true;b.classList.add('ok');onOk&&onOk(b);if(say)gr(say);win(next)};
  box.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||busy)return;
    if(b.dataset.v===String(ans))ok(b);else{noteMix(ans,b.dataset.v);bad(b);if(miss()&&say)gr(say);else gr(AGAIN[S.lang])}};
  writeIn(box,ans,ok);
}
const fillGap=v=>()=>{const g=$('gapbox');g.textContent=v;g.className='fill'};
// a sentence said a moment later waits for the voice to finish, and is dropped if the child left the game
const sayLater=(f,ms)=>{const g=G;afterSpeech(ms,()=>{if(G===g)f()},3500)};
const ask=q=>{const g=G;afterSpeech(300,()=>{if(G===g)gr(q)},3500)};

/* ch.1 orientation */
const CENTER=[['🏠','το σπίτι','the house'],['🌳','το δέντρο','the tree'],['📦','το κουτί','the box'],['🚗','το αυτοκίνητο','the car']];
const DIRS=[['πάνω από',1,'above'],['κάτω από',7,'below'],['αριστερά από',3,'to the left of'],['δεξιά από',5,'to the right of']];
function whereRound(){
  const[ce,cel,cen]=pick(CENTER),[del,di,den]=pick(DIRS),pos=G.round>=4?[0,1,2,3,5,6,7,8]:[1,3,5,7];
  const pool=shuffle(WORDS.filter(w=>w.e!==ce)),at={};pos.forEach((p,i)=>at[p]=pool[i]);
  const q=tr(`Τι είναι ${del} ${cel};`,`What is ${den} ${cen}?`);
  stage().innerHTML=`<p class="prompt">${q}</p>
   <div class="grid3">${[...Array(9)].map((_,i)=>i===4?`<div class="mid">${ce}</div>`:at[i]?`<button class="pic" data-v="${i}">${at[i].e}</button>`:'<div></div>').join('')}</div>`;
  choose('.grid3',di,whereRound,at[di][S.lang]);ask(q);
}

/* ch.2 shapes */
const SHAPES=[{k:'c',one:['τον κύκλο','the circle'],nom:['κύκλος','circle'],many:['Πόσους κύκλους βλέπεις;','How many circles do you see?']},
  {k:'s',one:['το τετράγωνο','the square'],nom:['τετράγωνο','square'],many:['Πόσα τετράγωνα βλέπεις;','How many squares do you see?']},
  {k:'t',one:['το τρίγωνο','the triangle'],nom:['τρίγωνο','triangle'],many:['Πόσα τρίγωνα βλέπεις;','How many triangles do you see?']},
  {k:'r',one:['το ορθογώνιο','the rectangle'],nom:['ορθογώνιο','rectangle'],many:['Πόσα ορθογώνια βλέπεις;','How many rectangles do you see?']}];
const L2=a=>a[EN()?1:0];
const COLS=['#FFB677','#9CCB86','#C9B6E8','#FFE08A','#F7A6A0','#7EC8E3'];
const SHP={c:'<circle cx="50" cy="50" r="40"/>',s:'<rect x="14" y="14" width="72" height="72"/>',r:'<rect x="4" y="27" width="92" height="46"/>',t:'<polygon points="50,8 93,86 7,86"/>'};
const shp=(k,px)=>`<svg class="shp" viewBox="0 0 100 100" style="width:${px}"><g fill="${pick(COLS)}" stroke="#2E2A4F" stroke-width="5" stroke-linejoin="round" transform="rotate(${k==='c'?0:pick([0,0,15,-20,90])} 50 50)">${SHP[k]}</g></svg>`;

/* ch.9 sizes */
function sizesRound(){
  const kind=G.round%6,big=Math.random()<.5,rank=shuffle([0,1,2]);let ans=rank.indexOf(big?2:0);
  let q,html,sel='.trio';
  if(kind===0){const e=pick(['🐘','🍎','🐻','⭐','🌳','🐟','🚗','🐶']);q=big?tr('Βρες το πιο μεγάλο','Find the biggest'):tr('Βρες το πιο μικρό','Find the smallest');
    html=`<div class="trio">${rank.map((r,i)=>`<button class="opt" data-v="${i}" style="font-size:min(${[34,60,96][r]}px,${([34,60,96][r]/5.4).toFixed(1)}vw)">${e}</button>`).join('')}</div>`}
  else if(kind===1){const h=shuffle([2,3,4,5,6,7,8]).slice(0,3).sort((a,b)=>a-b),c=pick(COLS);q=big?tr('Ποιος πύργος είναι ο πιο ψηλός;','Which tower is the tallest?'):tr('Ποιος πύργος είναι ο πιο κοντός;','Which tower is the shortest?');
    html=`<div class="trio">${rank.map((r,i)=>`<button class="opt tower" data-v="${i}">${'<i style="background:'+c+'"></i>'.repeat(h[r])}</button>`).join('')}</div>`}
  else if(kind===3){q=big?tr('Ποια συρταριέρα είναι η πιο πλατιά;','Which chest of drawers is the widest?'):tr('Ποια συρταριέρα είναι η πιο στενή;','Which chest of drawers is the narrowest?');
    html=`<div class="trio">${rank.map((r,i)=>`<button class="opt" data-v="${i}"><span class="drawer" style="width:min(${[34,60,92][r]}px,${[34,60,92][r]/3.6}vw)"></span></button>`).join('')}</div>`}
  else if(kind===4){q=big?tr('Ποιο βιβλίο είναι το πιο χοντρό;','Which book is the thickest?'):tr('Ποιο βιβλίο είναι το πιο λεπτό;','Which book is the thinnest?');
    html=`<div class="trio">${rank.map((r,i)=>`<button class="opt" data-v="${i}"><span class="book" style="width:${[10,24,42][r]}px"></span></button>`).join('')}</div>`}
  else if(kind===5){const[a,b]=pick([['🌳','🐦'],['🐴','🐱'],['🏠','🐶'],['🚌','🚲'],['🌳','🧍']]),hi=Math.random()<.5;ans=hi?0:1;
    q=big?tr('Ποιο είναι πιο ψηλό;','Which one is taller?'):tr('Ποιο είναι πιο χαμηλό;','Which one is shorter?');ans=big?(hi?0:1):(hi?1:0);
    html=`<div class="trio">${(hi?[a,b]:[b,a]).map((e,i)=>`<button class="opt" data-v="${i}" style="font-size:min(${(hi?[96,40]:[40,96])[i]}px,${((hi?[96,40]:[40,96])[i]/5.4).toFixed(1)}vw)">${e}</button>`).join('')}</div>`}
  else{sel='.stack';q=big?tr('Ποιο μολύβι είναι το πιο μακρύ;','Which pencil is the longest?'):tr('Ποιο μολύβι είναι το πιο κοντό;','Which pencil is the shortest?');
    html=`<div class="stack">${rank.map((r,i)=>`<button class="opt" data-v="${i}"><span class="pencil" style="width:${[30,55,82][r]}%"></span></button>`).join('')}</div>`}
  stage().innerHTML=`<p class="prompt">${q}</p>${html}`;
  choose(sel,ans,sizesRound,PRAISE[S.lang]);ask(q);
}

/* ch.3, 12 compare */
function compareRound(){
  const l=G.lvl,e=pick(['🍎','⭐','🐟','🌼','🐝','⚽']);
  if(l==='q'||(!l&&G.round<3)){
    const max=l==='q'?5:8,a=1+rand(max);let b;do b=1+rand(max);while(b===a);
    const more=G.round%2===0,ans=more===(a>b)?0:1,q=more?tr('Πού έχει περισσότερα;','Which side has more?'):tr('Πού έχει λιγότερα;','Which side has fewer?');
    stage().innerHTML=`<p class="prompt">${q}</p><div class="vs">${[a,b].map((n,i)=>`<button class="opt grpbtn" data-v="${i}">${Array(n).fill(e).join('')}</button>`).join('')}</div>`;
    choose('.vs',ans,compareRound,null);ask(q);
  }else{
    const gr10=G.lvl==='g',a=gr10?1+rand(10):rand(11),b=Math.random()<.25?a:gr10?1+rand(10):rand(11),sym=a>b?'>':a<b?'<':'=',pics=gr10||(G.round<5&&a<=6&&b<=6);
    const say=tr(`Το ${NW(a)} είναι ${a>b?'μεγαλύτερο από το':a<b?'μικρότερο από το':'ίσο με το'} ${NW(b)}`,`${NW(a)} is ${a>b?'greater than':a<b?'less than':'equal to'} ${NW(b)}`),sq=tr('Ποιο σύμβολο ταιριάζει;','Which sign fits?');
    stage().innerHTML=`<p class="prompt">${sq}</p>
     <div class="seq"><span>${a}</span><span class="gap" id="gapbox">?</span><span>${b}</span></div>
     ${pics?`<div class="sum">${grp(a,e)}<b>&nbsp;</b>${grp(b,e)}</div>`:''}
     <div class="opts c3">${btns(['<','=','>'])}</div>
     <p class="counter">${tr('&gt; μεγαλύτερο · &lt; μικρότερο · = ίσο','&gt; greater · &lt; less · = equal')}</p>`;
    choose('.opts',sym,compareRound,say,fillGap(sym));ask(sq);
  }
}

/* ch.7, 13, 21 number house */
function splitRound(){
  const l=G.lvl||(G.round<4?5:10),lo=G.lvl===10?6:2,n=lo+rand(l-lo+1),a=1+rand(n-1),b=n-a,e=pick(['🍎','⭐','🐟','🌼','🍪','🎈']);
  const q=tr(`Το ${n} είναι ${a} και πόσα;`,`${n} is ${a} and how many?`);
  stage().innerHTML=`<p class="prompt">${q}</p>
   <div class="nhouse"><div class="roof">${n}</div><div class="rooms"><div>${a}<small>${Array(a).fill(e).join('')}</small></div><div class="gap" id="gapbox">?</div></div></div>
   <div class="opts c3">${btns(near(b,1,9))}</div>`;
  choose('.opts',b,splitRound,`${NW(n)}: ${NW(a)} ${tr('και','and')} ${NW(b)}`,()=>{const g=$('gapbox');g.className='';g.innerHTML=`${b}<small>${Array(b).fill(e).join('')}</small>`});
  ask(tr(`Το ${NW(n)} είναι ${NW(a)} και πόσα;`,`${NW(n)} is ${NW(a)} and how many?`));
}

/* ch.14, 18, 19 addition & doubles */
function addRound(){
  const l=G.lvl,max=l===5?5:10,dbl=l==='d'||(l!==5&&G.round>=6),e=pick(['🍎','⭐','🐟','🌼','🍪','🐞']);
  let a,b;if(dbl){a=1+rand(5);b=a}else{a=1+rand(max-1);b=1+rand(max-a)}
  const n=a+b,q=dbl?tr('Τα διπλά: πόσα κάνουν;','Doubles: how many?'):tr('Πόσα κάνουν μαζί;','How many altogether?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="sum">${grp(a,e)}<b>+</b>${grp(b,e)}</div>
   <div class="seq"><span>${a}</span><span>+</span><span>${b}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(n,1,10))}</div>`;
  choose('.opts',n,addRound,tr(`${NW(a)} και ${NW(b)} κάνουν ${NW(n)}`,`${NW(a)} and ${NW(b)} make ${NW(n)}`),fillGap(n));ask(q);
}

/* ch.28, 30 subtraction */
const goneRow=(n,b,e)=>`<div class="objs">${[...Array(n)].map((_,i)=>`<span class="${i>=n-b?'gone':''}">${e}</span>`).join('')}</div>`;
function minusRound(){
  const l=G.lvl||(G.round<4?'s':'b'),e=pick(['🎈','🐦','🍪','🐟','🐤','🍎']);
  let n,b;if(l==='s'){n=3+rand(8);b=1+rand(Math.min(3,n-1))}else{n=5+rand(6);b=n-1-rand(3)}
  const r=n-b;
  stage().innerHTML=`<p class="prompt">${tr('Πόσα μένουν;','How many are left?')}</p>${goneRow(n,b,e)}
   <div class="seq"><span>${n}</span><span>−</span><span>${b}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(r,0,10))}</div>`;
  choose('.opts',r,minusRound,`${NW(n)} ${tr('μείον','minus')} ${NW(b)} ${tr('ίσον','equals')} ${NW(r)}`,fillGap(r));
  ask(tr(`Έχω ${NW(n)}. ${b===1?'Φεύγει ένα':'Φεύγουν '+NW(b)}. Πόσα μένουν;`,`I have ${NW(n)}. ${NW(b).charAt(0).toUpperCase()+NW(b).slice(1)} ${b===1?'goes':'go'} away. How many are left?`));
}

/* ch.29 + or − */
function signRound(){
  const plus=Math.random()<.5;let a,b,r;
  if(plus){a=1+rand(9);b=1+rand(10-a);r=a+b}else{a=2+rand(9);b=1+rand(a-1);r=a-b}
  const s=plus?'+':'−';
  stage().innerHTML=`<p class="prompt">${tr('Βάζω + ή −;','+ or −?')}</p>
   <div class="seq"><span>${a}</span><span class="gap" id="gapbox">?</span><span>${b}</span><span>=</span><span>${r}</span></div>
   <div class="opts c2" style="max-width:320px">${btns(['+','−'])}</div>`;
  choose('.opts',s,signRound,`${NW(a)} ${plus?tr('συν','plus'):tr('μείον','minus')} ${NW(b)} ${tr('ίσον','equals')} ${NW(r)}`,fillGap(s));ask(tr('Βάζω συν ή μείον;','Plus or minus?'));
}

/* ch.15, 22 word problems */
const KIDS=[['Η Άννα','της','Anna','She','her'],['Ο Νίκος','του','Nick','He','him'],['Η Μαρία','της','Maria','She','her'],['Ο Γιάννης','του','John','He','him'],['Η Ελένη','της','Helen','She','her'],['Ο Κώστας','του','Kostas','He','him']];
const THINGS=[['μήλα','🍎','apples'],['μπαλόνια','🎈','balloons'],['λουλούδια','🌼','flowers'],['βιβλία','📚','books'],['ψάρια','🐟','fish'],['αυτοκινητάκια','🚗','toy cars'],['κουλουράκια','🍪','cookies']];
function problemRound(){
  const l=G.lvl,max=l===5?5:l===20?20:10,sub=(l==='x'||l===20||(!l&&G.round>=4))&&Math.random()<.5,[nm,p,enm,he,him]=pick(KIDS),[pl,e,epl]=pick(THINGS);
  let a,b,r,txt;
  const v=rand(2);
  if(sub){a=3+rand(max-2);b=1+rand(a-1);r=a-b;
    txt=tr(`${nm} έχει ${a} ${pl}. ${['Χαρίζει '+b+' στη γιαγιά.','Δίνει '+b+' στον παππού.'][v]}`,`${enm} has ${a} ${epl}. ${he} gives ${b} to ${['grandma','grandpa'][v]}.`)}
  else{a=2+rand(max-3);b=2+rand(max-a-1);r=a+b;
    txt=tr(`${nm} έχει ${a} ${pl}. ${['Βρίσκει άλλα '+b+'.','Η μαμά '+p+' δίνει άλλα '+b+'.'][v]}`,`${enm} has ${a} ${epl}. ${[he+' finds '+b+' more.','Mum gives '+him+' '+b+' more.'][v]}`)}
  txt+=tr(` Πόσα ${pl} έχει τώρα;`,` How many ${epl} does ${he.toLowerCase()} have now?`);
  stage().innerHTML=`<div class="story"><button class="hear sm" id="hear" aria-label="${tr('Άκου το πρόβλημα','Hear the problem')}">🔊</button><p>${txt}</p></div>
   ${sub?goneRow(a,b,e):`<div class="sum">${grp(a,e)}<b>+</b>${grp(b,e)}</div>`}
   <div class="opts c3">${btns(near(r,0,max))}</div>`;
  $('hear').onclick=()=>gr(txt);
  const eq=`${a} ${sub?'−':'+'} ${b} = ${r}`,say=sub?tr(`${NW(a)} μείον ${NW(b)} ίσον ${NW(r)}`,`${NW(a)} minus ${NW(b)} equals ${NW(r)}`):tr(`${NW(a)} συν ${NW(b)} ίσον ${NW(r)}`,`${NW(a)} plus ${NW(b)} equals ${NW(r)}`);
  choose('.opts',r,problemRound,say,()=>{const p=document.createElement('p');p.className='eqshow';p.textContent=eq;stage().querySelector('.story').after(p)});ask(txt);
}

/* ch.17, 25 numbers to 20 / 50 */
function bigRound(){
  const max=G.lvl||(G.round<4?20:50);let ans,q,html;
  if(G.round%2===0){ans=10+rand(max-9);const t=ans/10|0,u=ans%10;q=tr('Πόσα κυβάκια είναι;','How many cubes?');
    html=`<div class="blocks">${('<span class="rod">'+'<i></i>'.repeat(10)+'</span>').repeat(t)}${u?`<span class="ones">${'<i></i>'.repeat(u)}</span>`:''}</div>`}
  else{const after=Math.random()<.5,m=after?10+rand(max-10):11+rand(max-10);ans=after?m+1:m-1;
    q=after?tr(`Ποιος αριθμός έρχεται μετά το ${m};`,`Which number comes after ${m}?`):tr(`Ποιος αριθμός είναι πριν από το ${m};`,`Which number comes before ${m}?`);
    html=`<div class="seq">${after?`<span>${m}</span><span class="gap" id="gapbox">?</span>`:`<span class="gap" id="gapbox">?</span><span>${m}</span>`}</div>`}
  const c=new Set([ans]);shuffle([ans+1,ans-1,ans+10,ans-10,ans+2]).forEach(v=>{if(c.size<3&&v>=0&&v<=max)c.add(v)});
  stage().innerHTML=`<p class="prompt">${q}</p>${html}<div class="opts c3">${btns(shuffle([...c]))}</div>`;
  choose('.opts',ans,bigRound,NW(ans),$('gapbox')?fillGap(ans):null);
  ask(q.replace(/\d+/,d=>NW(+d)));
}

/* ch.19 ordinal numbers */
const ORD=['πρώτο','δεύτερο','τρίτο','τέταρτο','πέμπτο','έκτο','έβδομο','όγδοο','ένατο','δέκατο'];
const ORDEN=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'],ORDN=n=>EN()?n+(['st','nd','rd'][n-1]||'th'):n+'ο';
const ANIMALS=['🐱','🐶','🐟','🐦','🐴','🦆','🐸','🐻','🦁','🐄','🐘','🐝'];
function ordinalRound(){
  const k=G.round<4?5:7,row=shuffle(ANIMALS).slice(0,k),t=rand(k),q=tr(`Ποιο ζώο είναι ${ORD[t]};`,`Which animal is ${ORDEN[t]}?`);
  stage().innerHTML=`<p class="prompt">${q}</p>
   <div class="queue" style="--k:${k}"><span class="flag">🚩</span>${row.map((e,i)=>`<button class="opt" data-v="${i}">${e}<small></small></button>`).join('')}</div>
   <p class="counter">${tr('Η σειρά ξεκινά από τη σημαία','The line starts at the flag')} 🚩</p>`;
  choose('.queue',t,ordinalRound,`${tr(ORD[t],ORDEN[t])}: ${WORDS.find(w=>w.e===row[t])[S.lang]}`,()=>stage().querySelectorAll('.queue small').forEach((s,i)=>s.textContent=ORDN(i+1)));
  ask(q);
}

/* ch.20 coins */
const MONEY={1:'<span class="coin c1">1€</span>',2:'<span class="coin c2">2€</span>',5:'<span class="bill">5€</span>',10:'<span class="bill b10">10€</span>',20:'<span class="bill b20">20€</span>',50:'<span class="bill b50">50€</span>'};
function coinsRound(){
  if(G.lvl===5){const cent=Math.random()<.5,parts=[];let sum=0;const target=2+rand(4);
    while(sum<target){const c=target-sum>=2&&Math.random()<.5?2:1;parts.push(c);sum+=c}
    const q=cent?tr('Πόσα λεπτά είναι όλα;','How many cents altogether?'):tr('Πόσα ευρώ είναι όλα;','How many euros altogether?');
    stage().innerHTML=`<p class="prompt">${q}</p><div class="objs money">${parts.map(c=>cent?`<span class="coin cu">${c}${tr('λ','c')}</span>`:MONEY[c]).join('')}</div>
     <div class="opts c3">${btns(near(target,1,6),'pic num',v=>v+(cent?tr('λ','c'):'€'))}</div>`;
    choose('.opts',target,coinsRound,NW(target)+(cent?tr(' λεπτά',' cents'):tr(' ευρώ',' euros')));ask(q);return}
  const target=G.round>=4?5+rand(6):2+rand(5),parts=[];let sum=0;
  if(target>=5&&Math.random()<.6){parts.push(5);sum=5}
  while(sum<target){const c=target-sum>=2&&Math.random()<.5?2:1;parts.push(c);sum+=c}
  stage().innerHTML=`<p class="prompt">${tr('Πόσα ευρώ είναι;','How many euros?')}</p><div class="objs money">${parts.map(c=>MONEY[c]).join('')}</div>
   <div class="opts c3">${btns(near(target,1,10),'pic num',v=>v+'€')}</div>`;
  choose('.opts',target,coinsRound,NW(target)+tr(' ευρώ',target===1?' euro':' euros'));ask(tr('Πόσα ευρώ είναι;','How many euros?'));
}

/* ch.26 drawing lines: dot to dot */
const FIG=[
 {n:['τρίγωνο','triangle'],c:'#9CCB86',p:[[50,12],[88,84],[12,84]]},
 {n:['τετράγωνο','square'],c:'#7EC8E3',p:[[16,16],[84,16],[84,84],[16,84]]},
 {n:['σπίτι','house'],c:'#FFB677',p:[[20,90],[20,45],[50,12],[80,45],[80,90]]},
 {n:['αστέρι','star'],c:'#FFE08A',p:[[50,8],[75,86],[9,38],[91,38],[25,86]]},
 {n:['βάρκα','boat'],c:'#C9B6E8',p:[[50,8],[80,58],[94,62],[76,88],[24,88],[6,62],[50,62]]},
 {n:['ψάρι','fish'],c:'#F7A6A0',p:[[6,24],[36,44],[58,72],[82,62],[96,50],[82,38],[58,28],[36,58],[6,76]]}];
function linesRound(){
  if(!G.figs){G.figs=shuffle(FIG);if(!G.mix){G.total=FIG.length;drawDots()}}
  const f=G.mix?pick(FIG):G.figs[G.round%FIG.length],P=f.p;let next=0;
  const lab=([x,y])=>{const dx=x-50,dy=y-50,d=Math.hypot(dx,dy)||1;return[x+dx/d*9,y+dy/d*9]};
  stage().innerHTML=`<p class="prompt">${tr('Ενώνω τις τελείες','Join the dots')}: 1, 2, 3…</p>
   <svg class="d2d" viewBox="-8 -8 116 116" aria-label="${tr('Ένωσε τις τελείες με τη σειρά','Join the dots in order')}"><polygon id="dfill" points="${P.join(' ')}" fill="${f.c}" opacity="0"/><polyline class="ln" id="dline" points=""/>
   ${P.map((q,i)=>`<circle class="pt${i?'':' nx'}" cx="${q[0]}" cy="${q[1]}" r="3.4"/><text x="${lab(q)[0]}" y="${lab(q)[1]}">${i+1}</text>`).join('')}</svg>
   <p class="word" id="reveal"></p>`;
  const svg=stage().querySelector('.d2d'),line=$('dline'),pts=[...svg.querySelectorAll('.pt')];
  ptr(svg,e=>{
    if(busy)return;const m=svg.createSVGPoint();m.x=e.clientX;m.y=e.clientY;const[x,y]=(({x,y})=>[x,y])(m.matrixTransform(svg.getScreenCTM().inverse()));
    const dist=i=>Math.hypot(P[i][0]-x,P[i][1]-y);
    if(dist(next)<=12){
      pts[next].classList.remove('nx');pts[next].classList.add('on');
      line.setAttribute('points',P.slice(0,next+1).join(' '));tone([392+next*40],.08);next++;
      if(next<P.length)return;
      busy=true;line.setAttribute('points',[...P,P[0]].join(' '));$('dfill').setAttribute('opacity','.6');$('reveal').textContent=L2(f.n);gr(L2(f.n));win(linesRound);
    }else if(P.some((_,i)=>dist(i)<=10)){nope();pts[next].classList.add('nx')}
  });
  ask(tr('Ενώνω τις τελείες με τη σειρά','Join the dots in order'));
}

/* ch.31 calendar */
const DAYS=[['Δευτέρα','τη Δευτέρα','Monday'],['Τρίτη','την Τρίτη','Tuesday'],['Τετάρτη','την Τετάρτη','Wednesday'],['Πέμπτη','την Πέμπτη','Thursday'],['Παρασκευή','την Παρασκευή','Friday'],['Σάββατο','το Σάββατο','Saturday'],['Κυριακή','την Κυριακή','Sunday']];
const DN=i=>DAYS[i][EN()?2:0];
function calendarRound(){
  const kind=G.round>=6?2:G.round%2,d=rand(7);let ans,q,html;
  if(kind===0){ans=(d+1)%7;q=tr(`Ποια μέρα έρχεται μετά ${DAYS[d][1]};`,`Which day comes after ${DN(d)}?`);html=`<span>${DN(d)}</span><b>➜</b><span class="gap" id="gapbox">?</span>`}
  else if(kind===1){ans=(d+6)%7;q=tr(`Ποια μέρα είναι πριν από ${DAYS[d][1]};`,`Which day comes before ${DN(d)}?`);html=`<span class="gap" id="gapbox">?</span><b>➜</b><span>${DN(d)}</span>`}
  else{ans=d;q=tr('Ποια μέρα λείπει;','Which day is missing?');html=DAYS.map((x,i)=>i===d?'<span class="gap" id="gapbox">?</span>':`<span>${DN(i)}</span>`).join('')}
  stage().innerHTML=`<p class="prompt">${q}</p><div class="week">${html}</div>
   <div class="opts c1">${btns(shuffle([ans,(ans+2)%7,(ans+5)%7]),'pic txt',v=>DN(v))}</div>`;
  choose('.opts',ans,calendarRound,DN(ans),fillGap(DN(ans)));ask(q);
}

/* ================= Book pages, chapters 1-5 ================= */
const svgPt=(svg,e)=>{const m=svg.createSVGPoint();m.x=e.clientX;m.y=e.clientY;const p=m.matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]};

/* ch.1 p.13: marbles inside / between / on the lines */
const RR=[{x:12,y:16,w:70,h:88},{x:118,y:16,w:70,h:88}],RAD=30;
const sdBox=(px,py,b)=>{const cx=b.x+b.w/2,cy=b.y+b.h/2,qx=Math.abs(px-cx)-b.w/2+RAD,qy=Math.abs(py-cy)-b.h/2+RAD;
  return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-RAD};
const zoneOf=(x,y)=>{const r=sdBox(x,y,RR[0]),g=sdBox(x,y,RR[1]);
  return Math.abs(r)<=6?'on-r':Math.abs(g)<=6?'on-g':r<0?'in-r':g<0?'in-g':'mid'};
function marblesRound(){
  const Z=[['in-r','μέσα στην κόκκινη γραμμή','inside the red line'],['in-g','μέσα στην πράσινη γραμμή','inside the green line'],['mid','ανάμεσα στις δύο γραμμές','between the two lines'],
    ['on-r','επάνω στην κόκκινη γραμμή','on the red line'],['on-g','επάνω στην πράσινη γραμμή','on the green line']];
  const[z,zel,zen]=pick(G.round<3?Z.slice(0,3):Z),n=1+rand(4);
  const q=tr(`Βάλε ${n} ${n===1?'βόλο':'βόλους'} ${zel}`,`Put ${n} ${n===1?'marble':'marbles'} ${zen}`);
  stage().innerHTML=`<p class="prompt">${q}</p>
   <svg class="marb" viewBox="0 0 200 120" aria-label="${q}">${RR.map((b,i)=>`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${RAD}" fill="none" stroke="${i?'#4FA88A':'#E0604F'}" stroke-width="4"/>`).join('')}<g id="mg"></g></svg>
   <p class="counter" id="mmsg">${tr('Πάτησε για να βάλεις βόλο. Πάτησε ξανά τον βόλο για να τον βγάλεις.','Tap to put a marble. Tap a marble again to take it away.')}</p>
   <div class="row"><button class="pill main" id="mok">${tr('Έτοιμο','Done')}</button></div>`;
  const svg=stage().querySelector('.marb'),mg=$('mg'),M=[],COL=['#7EC8E3','#FFB677','#C9B6E8','#FFE08A','#9CCB86'];
  const draw=()=>{mg.innerHTML=M.map((m,i)=>`<circle cx="${m[0]}" cy="${m[1]}" r="7" fill="${COL[i%5]}" stroke="#2E2A4F" stroke-width="1.5"/>`).join('')};
  const add=(x,y)=>{const k=M.findIndex(m=>Math.hypot(m[0]-x,m[1]-y)<8);if(k>=0)M.splice(k,1);else M.push([x,y]);draw();tone([520],.06)};
  svg.onclick=e=>{if(busy)return;const[x,y]=svgPt(svg,e);add(x,y)};
  $('mok').onclick=()=>{if(busy)return;const inz=M.filter(m=>zoneOf(m[0],m[1])===z).length;
    if(inz===n&&M.length===n){busy=true;$('mmsg').textContent=PRAISE[S.lang];gr(PRAISE[S.lang]);win(marblesRound)}
    else{nope();const m=inz<n||M.length<n?tr(`Θέλω ${n} ${zel}.`,`I need ${n} ${zen}.`):tr('Έχεις βάλει βόλους σε λάθος μέρος ή παραπάνω.','Some marbles are in the wrong place or too many.');$('mmsg').textContent=m;gr(m)}};
  const spot={'in-r':[[47,45],[47,62],[47,79],[35,60]],'in-g':[[153,45],[153,62],[153,79],[165,60]],'mid':[[100,30],[100,50],[100,70],[100,90]],
    'on-r':[[40,16],[55,16],[40,104],[55,104]],'on-g':[[146,16],[161,16],[146,104],[161,104]]};
  G.solve=()=>{spot[z].slice(0,n).forEach(p=>add(p[0],p[1]));$('mok').click()};
  ask(q);
}

/* ch.2 p.14-15: pictures made of shapes, and solid shapes */
const PIC=[
 {t:[[25,52,50,22,75,52,'#E0604F']],s:[[30,52,40,40,'#FFE08A']],r:[[45,72,10,20,'#8A6A5A']]},
 {t:[[50,8,72,36,28,36,'#9CCB86'],[50,24,78,56,22,56,'#9CCB86'],[50,40,84,76,16,76,'#9CCB86']],r:[[45,76,10,18,'#8A6A5A']]},
 {s:[[38,6,24,24,'#FFB677']],r:[[35,32,30,40,'#FFB677'],[22,34,10,30,'#FFB677'],[68,34,10,30,'#FFB677'],[38,74,9,20,'#FFB677'],[53,74,9,20,'#FFB677']]},
 {c:[[50,40,10,'#FFE08A'],[50,20,8,'#E0604F'],[67,30,8,'#E0604F'],[67,50,8,'#E0604F'],[50,60,8,'#E0604F'],[33,50,8,'#E0604F'],[33,30,8,'#E0604F']],r:[[48,68,4,28,'#9CCB86']]},
 {c:[[42,50,22,'#FFE08A']],t:[[62,50,92,28,92,72,'#7EC8E3'],[30,30,42,10,54,30,'#7EC8E3'],[30,70,54,70,42,90,'#7EC8E3']]},
 {t:[[12,25,12,75,46,50,'#E0604F'],[88,25,88,75,54,50,'#E0604F']],s:[[43,43,14,14,'#8A6A5A']]}];
const picSvg=p=>{const st='stroke="#2E2A4F" stroke-width="2"';let h='';
  (p.r||[]).forEach(([x,y,w,hh,c])=>h+=`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}" ${st}/>`);
  (p.s||[]).forEach(([x,y,w,hh,c])=>h+=`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}" ${st}/>`);
  (p.t||[]).forEach(([a,b,c2,d,e2,f,c])=>h+=`<polygon points="${a},${b} ${c2},${d} ${e2},${f}" fill="${c}" ${st} stroke-linejoin="round"/>`);
  (p.c||[]).forEach(([x,y,r,c])=>h+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${st}/>`);
  return`<svg class="pic2" viewBox="0 0 100 100">${h}</svg>`};
const SOLID={
 s:['σφαίρα','sphere','<circle cx="50" cy="50" r="36" fill="#F7A6A0"/><ellipse cx="50" cy="50" rx="36" ry="11" fill="none" stroke-dasharray="4 3"/><ellipse cx="50" cy="50" rx="11" ry="36" fill="none"/>'],
 k:['κύβος','cube','<polygon points="22,38 38,24 80,24 64,38" fill="#FFE08A"/><polygon points="64,38 80,24 80,66 64,80" fill="#E8C25A"/><rect x="22" y="38" width="42" height="42" fill="#FFF3C4"/>'],
 y:['κύλινδρος','cylinder','<rect x="24" y="22" width="52" height="56" fill="#9CCB86" stroke="none"/><line x1="24" y1="22" x2="24" y2="78"/><line x1="76" y1="22" x2="76" y2="78"/><path d="M24 78 A26 9 0 0 0 76 78" fill="none"/><ellipse cx="50" cy="22" rx="26" ry="9" fill="#C9E7B8"/>'],
 b:['στερεό ορθογώνιο','cuboid','<polygon points="10,44 26,30 90,30 74,44" fill="#C9B6E8"/><polygon points="74,44 90,30 90,62 74,76" fill="#A992D6"/><rect x="10" y="44" width="64" height="32" fill="#E6DDF5"/>'],
 p:['πυραμίδα','pyramid','<polygon points="50,10 16,78 58,90" fill="#FFD3A8"/><polygon points="50,10 58,90 88,70" fill="#FFB677"/>']};
const solidSvg=k=>`<svg class="pic2" viewBox="0 0 100 100"><g stroke="#2E2A4F" stroke-width="2.5" stroke-linejoin="round">${SOLID[k][2]}</g></svg>`;
const OBJS=[['⚽','s'],['🏀','s'],['🍊','s'],['🥁','y'],['🕯️','y'],['🎲','k'],['🎁','k'],['📦','b']];
function shapesRound(){
  const r=G.round;
  if(r===2||r===3){
    const t=pick(SHAPES),n=1+rand(5),others=SHAPES.filter(s=>s!==t),all=shuffle([...Array(n).fill(t.k),...[...Array(3+rand(4))].map(()=>pick(others).k)]);
    stage().innerHTML=`<p class="prompt">${L2(t.many)}</p><div class="board">${all.map(k=>shp(k,40+rand(30)+'px')).join('')}</div>
     <div class="opts c3">${btns(near(n,1,6))}</div>`;
    choose('.opts',n,shapesRound,NW(n));ask(L2(t.many));return;
  }
  if(r<2){
    const t=pick(SHAPES),q=tr('Βρες ','Find ')+L2(t.one);
    stage().innerHTML=`<p class="prompt">${q}</p><div class="opts c2">${shuffle(SHAPES).map(s=>`<button class="pic" data-v="${s.k}">${shp(s.k,'70%')}</button>`).join('')}</div>`;
    choose('.opts',t.k,shapesRound,L2(t.nom));ask(q);
  }else if(r<6){
    const[e,k]=pick(OBJS),opts=shuffle([k,...shuffle(Object.keys(SOLID).filter(x=>x!==k)).slice(0,2)]),q=tr('Τι σχήμα έχει;','What shape is it?');
    stage().innerHTML=`<p class="prompt">${q}</p><div class="big-e">${e}</div>
     <div class="opts c3">${opts.map(o=>`<button class="opt solid" data-v="${o}">${solidSvg(o)}<small>${SOLID[o][EN()?1:0]}</small></button>`).join('')}</div>`;
    choose('.opts',k,shapesRound,SOLID[k][EN()?1:0]);ask(q);
  }else{
    const p=pick(PIC),kinds=Object.keys(p),k=pick(kinds),n=p[k].length,t=SHAPES.find(s=>s.k===k),q=L2(t.many);
    stage().innerHTML=`<p class="prompt">${q}</p><div class="board">${picSvg(p)}</div><div class="opts c3">${btns(near(n,1,7))}</div>`;
    choose('.opts',n,shapesRound,NW(n));ask(q);
  }
}

/* ch.3 p.16: how many times did the drum beat? */
function drumHit(){try{audio();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
  o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(55,t+.18);g.gain.setValueAtTime(.6,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.32)}catch(e){}}
function drumRound(){
  const n=1+rand(5),q=tr('Πόσες φορές χτύπησε το ταμπουρίνο;','How many times did the drum beat?');let timer=[];
  stage().innerHTML=`<p class="prompt">${q}</p><button class="drum" id="drum" aria-label="${tr('Άκου ξανά','Listen again')}">🥁</button>
   <p class="counter">${tr('Πάτησε το ταμπουρίνο για να ακούσεις ξανά.','Tap the drum to hear it again.')}</p>
   <div class="opts c3">${btns(near(n,1,5))}</div>`;
  const play=()=>{timer.forEach(clearTimeout);timer=[];for(let i=0;i<n;i++)timer.push(setTimeout(()=>{drumHit();const d=$('drum');if(d){d.classList.remove('hit');void d.offsetWidth;d.classList.add('hit')}},i*650))};
  $('drum').onclick=play;
  choose('.opts',n,drumRound,NW(n));ask(q);setTimeout(play,2300);
}

/* ch.3 p.17: are there enough? more / fewer / the same */
const PAIRS=[{A:'τα σκυλάκια',B:'τα κόκαλα',g:'n',ea:'dogs',eb:'bones',ia:'🐶',ib:'🍖'},{A:'οι ποδοσφαιριστές',B:'οι μπάλες',g:'f',ea:'footballers',eb:'balls',ia:'👦',ib:'⚽'},
  {A:'οι μέλισσες',B:'τα λουλούδια',g:'n',ea:'bees',eb:'flowers',ia:'🐝',ib:'🌼'},{A:'τα παιδιά',B:'οι καρέκλες',g:'f',ea:'children',eb:'chairs',ia:'👧',ib:'💺'},
  {A:'τα παιδιά',B:'οι τσάντες',g:'f',ea:'children',eb:'bags',ia:'👦',ib:'🎒'}];
function matchRound(){
  const P=pick(PAIRS),a=2+rand(4),b=Math.max(1,a+[-1,0,1][rand(3)]),ans=b>a?'m':b<a?'l':'s',f=P.g==='f';
  const lab={m:tr(f?'Περισσότερες':'Περισσότερα','More'),l:tr(f?'Λιγότερες':'Λιγότερα','Fewer'),s:tr((f?'Όσες':'Όσα')+' και '+P.A,'The same')};
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const q=tr(`${cap(P.B)} είναι ${f?'περισσότερες, λιγότερες ή όσες':'περισσότερα, λιγότερα ή όσα'} και ${P.A};`,`Are there more, fewer or the same number of ${P.eb} as ${P.ea}?`);
  const cols=Math.max(a,b),row=(n,e)=>[...Array(cols)].map((_,i)=>`<span>${i<n?e:''}</span>`).join('');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="pairs" style="grid-template-columns:repeat(${cols},1fr)">${row(a,P.ia)}${row(b,P.ib)}</div>
   <div class="opts c1">${['m','l','s'].map(k=>`<button class="pic txt" data-v="${k}">${lab[k]}</button>`).join('')}</div>`;
  choose('.opts',ans,matchRound,lab[ans],()=>stage().querySelector('.pairs').classList.add('linked'));ask(q);
}

/* ch.4 p.18-19: the same amount in different forms */
const FORMS={h:n=>handSvg(n),d:n=>`<span class="fdig">${n}</span>`,k:n=>die(n),o:n=>`<span class="fobj">${'🐦'.repeat(n)}</span>`,t:n=>`<span class="tally">${'|'.repeat(n)}</span>`};
function formsRound(){
  const n=1+rand(5),fs=shuffle(Object.keys(FORMS)),A=fs[0],B=fs[1],q=tr('Βρες το ίδιο πλήθος','Find the same amount');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="fshow">${FORMS[A](n)}</div>
   <div class="opts c3 fopts">${near(n,1,5).map(v=>`<button class="opt" data-v="${v}">${FORMS[B](v)}</button>`).join('')}</div>`;
  choose('.fopts',n,formsRound,NW(n));ask(q);
}

/* ch.5 p.20: show a number on the abacus */
function abacusRound(){
  const max=G.lvl===10?10:5,n=1+rand(max),q=tr(`Σχηματίζω στο αριθμητήριο το ${n}`,`Show ${n} on the abacus`);let cnt=0;
  stage().innerHTML=`<p class="prompt">${q}</p><div class="abacus"><div class="arod" id="beads">${[...Array(10)].map((_,i)=>`<button class="bead" data-i="${i}" aria-label="${i+1}"></button>`).join('')}</div></div>
   <p class="word" id="acount">0</p><div class="row"><button class="pill main" id="aok">${tr('Έτοιμο','Done')}</button></div>`;
  const set=c=>{cnt=c;stage().querySelectorAll('.bead').forEach((b,i)=>b.classList.toggle('on',i<cnt));$('acount').textContent=cnt;tone([380+cnt*30],.06)};
  $('beads').onclick=e=>{const b=e.target.closest('.bead');if(!b||busy)return;const i=+b.dataset.i;set(i+1===cnt?i:i+1)};
  $('aok').onclick=()=>{if(busy)return;if(cnt===n){busy=true;gr(NW(n));win(abacusRound)}else{nope();gr(tr(`Θέλω ${NW(n)}. Έχεις ${NW(cnt)}.`,`I need ${NW(n)}. You have ${NW(cnt)}.`))}};
  G.solve=()=>{set(n);$('aok').click()};ask(tr(`Σχηματίζω στο αριθμητήριο το ${NW(n)}`,`Show ${NW(n)} on the abacus`));
}

/* ch.5 p.21: match the amount to the number word */
function wordsRound(){
  const max=G.lvl===10?10:5,n=1+rand(max),coin=Math.random()<.5,q=tr('Πόσα είναι; Βρες τη λέξη','How many? Find the word');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="objs money">${coin?'<span class="coin c1">1€</span>'.repeat(n):`<span>${'🍎'.repeat(n)}</span>`}</div>
   <div class="opts c1">${near(n,1,max).map(v=>`<button class="pic txt" data-v="${v}">${NW(v)} (${v})</button>`).join('')}</div>`;
  choose('.opts',n,wordsRound,NW(n));ask(q);
}

/* ch.5 p.21: draw as many lines as there are fish / flowers */
function tallyRound(){
  const n=1+rand(5),[e,el,en]=pick([['🐟','ψάρια','fish'],['🌼','λουλούδια','flowers']]),q=tr(`Σχεδιάζω τόσες γραμμές όσα είναι τα ${el}`,`Draw as many lines as there are ${en}`);let c=0;
  stage().innerHTML=`<p class="prompt">${q}</p><div class="objs">${`<span>${e}</span>`.repeat(n)}</div>
   <div class="tbox" id="tbox" aria-live="polite"></div>
   <div class="row"><button class="pill" id="tdel">${tr('Σβήνω','Clear')}</button><button class="pill tadd" id="tadd" aria-label="${tr('Πρόσθεσε γραμμή','Add a line')}">|</button><button class="pill main" id="tok">${tr('Έτοιμο','Done')}</button></div>`;
  const draw=()=>{$('tbox').textContent='|'.repeat(c)};
  $('tadd').onclick=()=>{if(busy||c>=9)return;c++;draw();tone([420+c*30],.06)};
  $('tdel').onclick=()=>{if(busy)return;c=Math.max(0,c-1);draw()};
  $('tok').onclick=()=>{if(busy)return;if(c===n){busy=true;gr(NW(n));win(tallyRound)}else{nope();gr(c<n?tr('Χρειάζονται κι άλλες γραμμές.','You need more lines.'):tr('Έχεις πολλές γραμμές.','That is too many lines.'))}};
  G.solve=()=>{c=n;draw();$('tok').click()};ask(q);
}

/* ================= Book pages, chapters 6-9 ================= */
// a drawn hand showing n raised fingers (0-5), like the book's finger pictures
function handSvg(n){
  const st='fill="#F6C9A0" stroke="#2E2A4F" stroke-width="2"';let f='';
  [14,23,32,41].forEach((x,i)=>{const up=i<n;f+=`<rect x="${x}" y="${up?4:26}" width="8" height="${up?36:14}" rx="4" ${st}/>`});
  f+=n>=5?`<rect x="2" y="30" width="8" height="26" rx="4" transform="rotate(-35 6 52)" ${st}/>`:`<rect x="6" y="40" width="10" height="12" rx="5" ${st}/>`;
  return`<svg class="hand" viewBox="0 0 60 72" aria-label="${n}">${f}<rect x="12" y="30" width="38" height="38" rx="11" ${st}/></svg>`}

/* ch.6 p.22: how many are the parts of my body? */
const BODY=[['👀','Πόσα μάτια έχω;','How many eyes do I have?',2],['👂','Πόσα αυτιά έχω;','How many ears do I have?',2],['👃','Πόσες μύτες έχω;','How many noses do I have?',1],
  ['👄','Πόσα στόματα έχω;','How many mouths do I have?',1],['🙌','Πόσα χέρια έχω;','How many hands do I have?',2],['👣','Πόσα πόδια έχω;','How many feet do I have?',2],
  ['✋','Πόσα δάχτυλα έχει το ένα χέρι μου;','How many fingers are on one hand?',5]];
function bodyRound(){
  const[e,qel,qen,n]=pick(BODY),q=tr(qel,qen);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="big-e">${e==='✋'?handSvg(5):e}</div><div class="opts c3">${btns(near(n,0,5))}</div>`;
  choose('.opts',n,bodyRound,NW(n));ask(q);
}

/* ch.6 p.22: eggs in the nest, including zero */
const nestSvg=n=>`<svg class="nest" viewBox="0 0 160 100">
  ${[...Array(n)].map((_,i)=>`<ellipse cx="${80-(n-1)*13+i*26}" cy="${44+(i%2)*4}" rx="12" ry="16" fill="#FFFDF6" stroke="#2E2A4F" stroke-width="2"/>`).join('')}
  <path d="M6 52 C14 98 146 98 154 52 Q80 66 6 52Z" fill="#B8864B" stroke="#2E2A4F" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M20 66 Q80 78 140 66 M28 78 Q80 90 132 78 M40 60 l10 10 M70 64 l10 10 M100 64 l10 10 M125 60 l8 10" fill="none" stroke="#7A5530" stroke-width="2"/></svg>`;
function nestRound(){
  const n=Math.random()<.25?0:1+rand(5),q=tr('Πόσα αυγά έχει η φωλιά;','How many eggs are in the nest?');
  stage().innerHTML=`<p class="prompt">${q}</p>${nestSvg(n)}<div class="opts c3">${btns(n<2?[0,1,2]:near(n,0,5))}</div>`;
  choose('.opts',n,nestRound,NW(n));ask(q);
}

/* ch.7 p.24: fingers - how many altogether? */
function fingersRound(){
  const max=G.lvl===10?10:5,a=1+rand(max===5?4:5);const b=1+rand(Math.min(5,max-a)),n=a+b,q=tr('Πόσα δάχτυλα όλα μαζί;','How many fingers altogether?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="hands">${handSvg(a)}<b>${tr('και','and')}</b>${handSvg(b)}</div>
   <div class="seq"><span>${a}</span><span>+</span><span>${b}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(n,1,max))}</div>`;
  choose('.opts',n,fingersRound,tr(`${NW(a)} και ${NW(b)} κάνουν ${NW(n)}`,`${NW(a)} and ${NW(b)} make ${NW(n)}`),fillGap(n));ask(q);
}

/* ch.7 p.25: share the apples between two baskets */
function basketsRound(){
  const n=2+rand(4),a=rand(n+1),b=n-a,q=tr(`Μοιράζω ${n} μήλα σε δύο καλάθια. Πόσα μπαίνουν στο άλλο καλάθι;`,`I share ${n} apples between two baskets. How many go in the other basket?`);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="baskets"><div class="basket">${'🍎'.repeat(a)||'&nbsp;'}<small>${a}</small></div><div class="basket q" id="gapbox">?</div></div>
   <div class="opts c3">${btns(b<2?[0,1,2]:near(b,0,5))}</div>`;
  choose('.opts',b,basketsRound,tr(`${NW(a)} και ${NW(b)} κάνουν ${NW(n)}`,`${NW(a)} and ${NW(b)} make ${NW(n)}`),()=>{const g=$('gapbox');g.className='basket';g.innerHTML=`${'🍎'.repeat(b)||'&nbsp;'}<small>${b}</small>`});
  ask(q);
}

/* ch.7 p.25: split a number into sums (red and green grid) */
function stairsRound(){
  const n=3+rand(3),k=rand(n+1),q=tr(`Αναλύω το ${n}`,`Split ${n}`);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="stairs">${[...Array(n+1)].map((_,r)=>`<div class="srow"><span class="cells">${'<i class="rd"></i>'.repeat(n-r)}${'<i class="gr"></i>'.repeat(r)}</span>
     <span class="slab">${r} ${tr('και','and')} ${r===k?'<b class="gap" id="gapbox">?</b>':n-r}</span></div>`).join('')}</div>
   <div class="opts c3">${btns(n-k<2?[0,1,2]:near(n-k,0,5))}</div>`;
  choose('.opts',n-k,stairsRound,tr(`${NW(k)} και ${NW(n-k)} κάνουν ${NW(n)}`,`${NW(k)} and ${NW(n-k)} make ${NW(n)}`),fillGap(n-k));ask(q);
}

/* ch.8 p.26: count down from 10 */
function downRound(){
  const s=6+rand(5),len=Math.min(s,6),seq=[...Array(len)].map((_,i)=>s-i),g=1+rand(len-1),ans=seq[g],q=tr('Κατεβαίνω: ποιος αριθμός λείπει;','Counting down: which number is missing?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="seq">${seq.map((v,i)=>i===g?'<span class="gap" id="gapbox">?</span>':`<span>${v}</span>`).join('')}</div>
   <div class="opts c3">${btns(near(ans,0,10))}</div>`;
  choose('.opts',ans,downRound,NW(ans),fillGap(ans));ask(q);
}

/* ch.8 p.27, ch.9 p.31: counting in twos */
function twosRound(){
  const seq=[2,4,6,8,10],g=rand(5),ans=seq[g],q=tr('Μετράω ανά δύο: ποιος αριθμός λείπει;','Counting in twos: which number is missing?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="seq clouds">${seq.map((v,i)=>i===g?'<span class="gap" id="gapbox">?</span>':`<span>${v}</span>`).join('')}</div>
   <div class="opts c3">${btns(optsAround(ans,1,11,[1,-1,3]))}</div>`;
  choose('.opts',ans,twosRound,seq.map(NW).join(', '),fillGap(ans));ask(q);
}

/* ch.8 p.26: the frog's path - up, down, left, right */
function frogRound(){
  const C=5,Rw=4,f=[rand(C),rand(Rw)];let t;do t=[rand(C),rand(Rw)];while(Math.abs(t[0]-f[0])+Math.abs(t[1]-f[1])<2);
  const ins=G.lvl==='i',seq=[];let k=0;
  const MV={u:[0,-1,'πάνω','up','⬆️'],d:[0,1,'κάτω','down','⬇️'],l:[-1,0,'αριστερά','left','⬅️'],r:[1,0,'δεξιά','right','➡️']};
  if(ins){const p=[f[0],f[1]],n=3+rand(2);while(seq.length<n){const m=pick('udlr'.split('')),x=p[0]+MV[m][0],y=p[1]+MV[m][1];if(x>=0&&y>=0&&x<C&&y<Rw){seq.push(m);p[0]=x;p[1]=y}}t=[p[0],p[1]]}
  const q=ins?tr('Ακολούθησε τα βέλη','Follow the arrows')+': '+seq.map(m=>MV[m][4]).join(' '):tr('Πήγαινε τον βάτραχο στο λουλούδι','Take the frog to the flower');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="pond" id="pond" style="grid-template-columns:repeat(${C},1fr)"></div>
   <p class="counter" id="fpath"></p>
   <div class="arrows"><span></span><button class="pill" data-m="u" aria-label="${tr('πάνω','up')}">⬆️</button><span></span>
     <button class="pill" data-m="l" aria-label="${tr('αριστερά','left')}">⬅️</button><span></span><button class="pill" data-m="r" aria-label="${tr('δεξιά','right')}">➡️</button>
     <span></span><button class="pill" data-m="d" aria-label="${tr('κάτω','down')}">⬇️</button><span></span></div>`;
  const path=[],draw=()=>{$('pond').innerHTML=[...Array(C*Rw)].map((_,i)=>{const x=i%C,y=i/C|0;return`<span>${x===f[0]&&y===f[1]?'🐸':x===t[0]&&y===t[1]&&(!ins||k===seq.length)?'🌼':''}</span>`}).join('');
    $('fpath').textContent=path.map(m=>MV[m][EN()?3:2]).join(', ')};
  const go=m=>{if(busy)return;const[dx,dy,el,en]=MV[m],x=f[0]+dx,y=f[1]+dy;if(x<0||y<0||x>=C||y>=Rw){nope();return}
    if(ins){if(m!==seq[k]){nope();gr(tr('Όχι εκεί. Κοίτα το βέλος.','Not that way. Look at the arrow.'));return}k++}
    f[0]=x;f[1]=y;path.push(m);draw();gr(tr(el,en));
    if(x===t[0]&&y===t[1]){busy=true;tone([660,880],.1);win(frogRound)}};
  stage().querySelector('.arrows').onclick=e=>{const b=e.target.closest('[data-m]');if(b)go(b.dataset.m)};
  draw();ask(q);
  G.solve=()=>{if(ins){seq.forEach(m=>go(m));return}while(!busy){go(f[0]<t[0]?'r':f[0]>t[0]?'l':f[1]<t[1]?'d':'u')}};
}

/* ch.9 p.31: put them in order, from the tallest to the shortest */
function orderRound(){
  const k=G.round<4?4:5,h=shuffle([30,48,66,84,102,120]).slice(0,k),sorted=[...h].sort((a,b)=>b-a);let next=0;
  const q=tr('Βάλε σειρά: από το πιο ψηλό στο πιο χαμηλό','Put them in order: from the tallest to the shortest');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="bars">${h.map((v,i)=>`<button class="sbar" data-i="${i}"><i style="height:${v}px"></i><b></b></button>`).join('')}</div>`;
  const bs=[...stage().querySelectorAll('.sbar')];
  stage().querySelector('.bars').onclick=e=>{const b=e.target.closest('.sbar');if(!b||busy||b.classList.contains('ok'))return;
    if(h[+b.dataset.i]===sorted[next]){next++;b.classList.add('ok');b.querySelector('b').textContent=next;gr(NW(next));
      if(next===k){busy=true;win(orderRound)}}else bad(b)};
  G.solve=()=>sorted.forEach(v=>bs[h.indexOf(v)].click());ask(q);
}

/* ================= Book pages, chapters 10-14 ================= */
/* ch.10 p.32: count one kind of animal in a busy scene */
const SCENES=[[['🐬','Πόσα δελφίνια βλέπεις;','How many dolphins do you see?'],['🐙','Πόσα χταπόδια βλέπεις;','How many octopuses do you see?'],['🐚','Πόσα κοχύλια βλέπεις;','How many shells do you see?'],['🐠','Πόσα ψάρια βλέπεις;','How many fish do you see?']],
  [['🐝','Πόσες μέλισσες βλέπεις;','How many bees do you see?'],['🐞','Πόσες πασχαλίτσες βλέπεις;','How many ladybirds do you see?'],['🐌','Πόσα σαλιγκάρια βλέπεις;','How many snails do you see?']],
  [['🐦','Πόσα πουλιά βλέπεις;','How many birds do you see?'],['🐤','Πόσα κοτοπουλάκια βλέπεις;','How many chicks do you see?']]];
function sceneRound(){
  const kinds=shuffle(pick(SCENES)).slice(0,3),[e,qel,qen]=kinds[0],n=6+rand(5),q=tr(qel,qen);
  const all=shuffle([...Array(n).fill(e),...[].concat(...kinds.slice(1).map(k=>Array(3+rand(5)).fill(k[0])))]);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="board scene">${all.map(x=>`<span>${x}</span>`).join('')}</div><div class="opts c3">${btns(near(n,3,10))}</div>`;
  choose('.opts',n,sceneRound,NW(n));ask(q);
}

/* ch.10 p.33: how many altogether, and how do they split? */
function groupsRound(){
  const n=6+rand(5),a=1+rand(n-1),b=n-a,e=pick(['🐝','🐞','🐟','⭐']),total=G.round%2===0;
  const q=total?tr('Πόσα είναι όλα μαζί;','How many altogether?'):tr(`Είναι ${n}. Χωρίζονται σε ${a} και πόσα;`,`There are ${n}. They split into ${a} and how many?`);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="sum">${grp(a,e)}<b>${tr('και','and')}</b>${grp(b,e)}</div>
   <div class="opts c3">${btns(total?near(n,3,10):near(b,1,9))}</div>`;
  choose('.opts',total?n:b,groupsRound,tr(`${NW(a)} και ${NW(b)} κάνουν ${NW(n)}`,`${NW(a)} and ${NW(b)} make ${NW(n)}`));ask(q);
}

/* ch.11 p.34, ch.13 p.39: make an amount with coins in different ways */
function makecoinsRound(){
  const eur=G.lvl==='e'||(!G.lvl&&G.round%2===1),target=eur?2+rand(4):G.lvl===20?11+rand(10):3+rand(8),vals=eur?[1,2]:G.lvl===20?[1,2,5,10]:[1,2,5],unit=eur?'€':tr('λ','c');
  const coin=v=>eur?MONEY[v]:`<span class="coin cu">${v}${tr('λ','c')}</span>`,put=[];
  const q=eur?tr(`Φτιάχνω ${target} ευρώ με κέρματα`,`Make ${target} euros with coins`):tr(`Φτιάχνω ${target} λεπτά με κέρματα`,`Make ${target} cents with coins`);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="objs money tray" id="tray"></div><p class="word" id="ctot">0${unit}</p>
   <div class="row cpick">${vals.map(v=>`<button class="opt" data-c="${v}" aria-label="${v}${unit}">${coin(v)}</button>`).join('')}</div>
   <p class="counter">${tr('Πάτησε ένα κέρμα για να το βάλεις. Πάτησε ένα κέρμα πάνω για να το βγάλεις.','Tap a coin to add it. Tap a coin above to take it away.')}</p>
   <div class="row"><button class="pill main" id="cok">${tr('Έτοιμο','Done')}</button></div>`;
  const sum=()=>put.reduce((s,v)=>s+v,0),draw=()=>{$('tray').innerHTML=put.map((v,i)=>`<button class="tc" data-i="${i}">${coin(v)}</button>`).join('');$('ctot').textContent=sum()+unit};
  stage().querySelector('.cpick').onclick=e=>{const b=e.target.closest('[data-c]');if(!b||busy||put.length>=10)return;put.push(+b.dataset.c);draw();tone([500],.06)};
  $('tray').onclick=e=>{const b=e.target.closest('[data-i]');if(!b||busy)return;put.splice(+b.dataset.i,1);draw()};
  $('cok').onclick=()=>{if(busy)return;const s=sum();if(s===target){busy=true;gr(PRAISE[S.lang]);win(makecoinsRound)}
    else{nope();gr(s<target?tr('Θέλει κι άλλα.','You need more.'):tr('Είναι πάρα πολλά.','That is too much.'))}};
  G.solve=()=>{let r=target;while(r>0){const v=[...vals].reverse().find(x=>x<=r);put.push(v);r-=v}draw();$('cok').click()};
  ask(q);
}

/* ch.13 p.39: bead strings in three colours */
function beads3Round(){
  const n=3+rand(4),a=1+rand(n-2),b=1+rand(n-a-1),c=n-a-b,parts=[a,b,c],miss=rand(3),C=['#E0604F','#4FA88A','#4A90C8'];
  stage().innerHTML=`<p class="prompt">${tr('Πόσες χάντρες έχει κάθε χρώμα;','How many beads of each colour?')}</p>
   <div class="bstring"><b>${n}</b>${parts.map((p,i)=>`<i style="background:${C[i]}"></i>`.repeat(p)).join('')}</div>
   <div class="bparts">${parts.map((p,i)=>`<span style="border-color:${C[i]}" ${i===miss?'class="gap" id="gapbox"':''}>${i===miss?'?':p}</span>`).join('')}</div>
   <div class="opts c3">${btns(near(parts[miss],1,5))}</div>`;
  choose('.opts',parts[miss],beads3Round,tr(`${parts.map(NW).join(' και ')} κάνουν ${NW(n)}`,`${parts.map(NW).join(' and ')} make ${NW(n)}`),fillGap(parts[miss]));
  ask(tr('Πόσες χάντρες λείπουν;','How many beads are missing?'));
}

/* ch.14 p.40-41: what does the mathematician write? */
function equationRound(){
  const[nm,p,enm,he,him]=pick(KIDS),[pl,e,epl]=pick(THINGS),a=1+rand(4),b=1+rand(5-a),v=rand(2);
  const txt=tr(`${nm} έχει ${a} ${pl}. ${['Βρίσκει ακόμη '+b+'.','Η μαμά '+p+' δίνει ακόμη '+b+'.'][v]} Πόσα ${pl} έχει τώρα;`,
    `${enm} has ${a} ${epl}. ${[he+' finds '+b+' more.','Mum gives '+him+' '+b+' more.'][v]} How many ${epl} does ${he.toLowerCase()} have now?`);
  const eq=(x,y)=>`${x} + ${y} = ${x+y}`,ok=eq(a,b),opts=[ok];
  [[a,b+1],[a+1,b],[b,b],[a,a],[Math.max(1,a-1),b]].forEach(([x,y])=>{const s=eq(x,y);if(opts.length<3&&!opts.includes(s)&&x+y<=6)opts.push(s)});
  stage().innerHTML=`<div class="story"><button class="hear sm" id="hear" aria-label="${tr('Άκου την ιστορία','Hear the story')}">🔊</button><p>${txt}</p></div>
   <div class="sum">${grp(a,e)}<b>+</b>${grp(b,e)}</div>
   <p class="prompt">${tr('Τι θα γράψει ο μαθηματικός;','What does the mathematician write?')}</p>
   <div class="opts c1">${shuffle(opts).map(s=>`<button class="pic txt eqn" data-v="${s}">${s}</button>`).join('')}</div>`;
  $('hear').onclick=()=>gr(txt);
  choose('.opts',ok,equationRound,tr(`${NW(a)} συν ${NW(b)} ίσον ${NW(a+b)}`,`${NW(a)} plus ${NW(b)} equals ${NW(a+b)}`));ask(txt);
}

/* ================= Β΄ Περίοδος (chapters 31-63) and fixes ================= */
const blocksHtml=n=>`<div class="blocks">${('<span class="rod">'+'<i></i>'.repeat(10)+'</span>').repeat(n/10|0)}${n%10?`<span class="ones">${'<i></i>'.repeat(n%10)}</span>`:''}</div>`;
const optsAround=(ans,lo,hi,steps)=>{const c=new Set([ans]);shuffle(steps).forEach(d=>{const v=ans+d;if(c.size<3&&v>=lo&&v<=hi)c.add(v)});
  for(let d=1;c.size<3;d++){if(ans+d<=hi)c.add(ans+d);if(c.size<3&&ans-d>=lo)c.add(ans-d)}return shuffle([...c])};

/* ch.31: the complement - how many make 10? */
function complementRound(){
  const v=1+rand(9),h=10-v,kids=shuffle([...Array(v).fill(1),...Array(h).fill(0)]),hide=G.round%2===0;
  const q=hide?tr(`Ήταν 10 παιδιά. Βλέπω ${v}. Πόσα κρύφτηκαν;`,`There were 10 children. I can see ${v}. How many are hiding?`):tr(`Έχω ${v}. Πόσα λείπουν για να γίνουν 10;`,`I have ${v}. How many more make 10?`);
  stage().innerHTML=`<p class="prompt">${q}</p>${hide?`<div class="hidekids">${kids.map(k=>`<span>${k?pick(['👧','👦']):'🌳'}</span>`).join('')}</div>`:tenframe(v,0)}
   <div class="opts c3">${btns(h<2?[0,1,2]:near(h,0,10))}</div>`;
  choose('.opts',h,complementRound,tr(`${NW(v)} και ${NW(h)} κάνουν δέκα`,`${NW(v)} and ${NW(h)} make ten`));ask(q);
}
const tenframe=(r,b,x=0)=>`<div class="tf">${[...Array(10)].map((_,i)=>`<i class="${i<r?'r':i<r+b?'b':''}${i>=10-x&&x?' x':''}"></i>`).join('')}</div>`;

/* ch.18: order does not matter (commutative property) */
function commuteRound(){
  const a=1+rand(8);let b;do b=1+rand(10-a);while(b===a);
  stage().innerHTML=`<p class="prompt">${tr('Αλλάζω τη σειρά','I swap the order')}</p>
   <div class="sum">${grp(a,'🍎')}<b>+</b>${grp(b,'🍐')}<b>=</b>${grp(b,'🍐')}<b>+</b>${grp(a,'🍎')}</div>
   <div class="seq"><span>${a}</span><span>+</span><span>${b}</span><span>=</span><span>${b}</span><span>+</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(a,1,9))}</div>`;
  choose('.opts',a,commuteRound,tr(`${NW(a)} συν ${NW(b)} ίσον ${NW(b)} συν ${NW(a)}`,`${NW(a)} plus ${NW(b)} equals ${NW(b)} plus ${NW(a)}`),fillGap(a));
  ask(tr('Αλλάζω τη σειρά. Το άθροισμα μένει ίδιο.','I swap the order. The sum stays the same.'));
}

/* ch.33-34, 39, 52: tens and ones */
function tensonesRound(){
  const max=G.lvl||50,n=10+rand(max-9),t=n/10|0,u=n%10,kind=G.round%3;
  const dek=EN()?`${t} ${t===1?'ten':'tens'}`:`${t} ${t===1?'δεκάδα':'δεκάδες'}`,mon=EN()?`${u} ${u===1?'one':'ones'}`:`${u} ${u===1?'μονάδα':'μονάδες'}`;
  let q,ans,html,opts;
  if(kind===0){q=tr(`Ποιος αριθμός είναι ${dek} και ${mon};`,`Which number is ${dek} and ${mon}?`);ans=n;html=blocksHtml(n);opts=optsAround(n,10,max,[1,-1,10,-10,9])}
  else if(kind===1){q=tr(`Πόσες δεκάδες έχει το ${n};`,`How many tens are in ${n}?`);ans=t;html=`<div class="fshow"><span class="fdig">${n}</span></div>`;opts=optsAround(t,1,10,[1,-1,2])}
  else{q=tr(`Πόσες μονάδες έχει το ${n};`,`How many ones are in ${n}?`);ans=u;html=`<div class="fshow"><span class="fdig">${n}</span></div>`;opts=optsAround(u,0,9,[1,-1,t-u])}
  stage().innerHTML=`<p class="prompt">${q}</p>${html}<div class="opts c3">${btns(opts)}</div>`;
  choose('.opts',ans,tensonesRound,tr(`${NW(n)}: ${dek} και ${mon}`,`${NW(n)}: ${dek} and ${mon}`));ask(q.replace(/\d+(?= (δεκάδ|μονάδ|φορές))/g,d=>NWF(+d)).replace(/\d+/g,d=>NW(+d)));
}

/* ch.35: sums with many terms */
function sum3Round(){
  const a=1+rand(4),b=1+rand(3),c=1+rand(3),n=a+b+c,q=tr('Πόσα είναι όλα μαζί;','How many altogether?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="sum">${grp(a,'🍎')}<b>+</b>${grp(b,'🍐')}<b>+</b>${grp(c,'🍊')}</div>
   <div class="seq"><span>${a}</span><span>+</span><span>${b}</span><span>+</span><span>${c}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(n,1,12))}</div>`;
  choose('.opts',n,sum3Round,tr(`${NW(a)} και ${NW(b)} και ${NW(c)} κάνουν ${NW(n)}`,`${NW(a)} and ${NW(b)} and ${NW(c)} make ${NW(n)}`),fillGap(n));ask(q);
}

/* ch.41: what time is it? */
const HF=['','μία','δύο','τρεις','τέσσερις','πέντε','έξι','επτά','οκτώ','εννιά','δέκα','έντεκα','δώδεκα'];
const clockSvg=(h,m)=>{const hand=(deg,L,w,c)=>{const r=deg*Math.PI/180;return`<line x1="60" y1="60" x2="${60+L*Math.sin(r)}" y2="${60-L*Math.cos(r)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};
  return`<svg class="clock" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#FFFDF6" stroke="#2E2A4F" stroke-width="4"/>
   ${[...Array(12)].map((_,i)=>{const r=(i+1)*30*Math.PI/180;return`<text x="${60+44*Math.sin(r)}" y="${61-44*Math.cos(r)}">${i+1}</text>`}).join('')}
   ${hand((h%12+m/60)*30,27,6,'#E0604F')}${hand(m*6,40,4,'#2E2A4F')}<circle cx="60" cy="60" r="4" fill="#2E2A4F"/></svg>`};
function clockRound(){
  const h=1+rand(12),half=G.round>=4&&Math.random()<.5,m=half?30:0,q=tr('Τι ώρα είναι;','What time is it?');
  const lab=(hh,mm)=>mm?tr(`${hh} και μισή`,`half past ${hh}`):tr(`${hh} η ώρα`,`${hh} o'clock`);
  const say=(hh,mm)=>mm?tr(`${HF[hh]} και μισή`,`half past ${NW(hh)}`):tr(`${HF[hh]} η ώρα`,`${NW(hh)} o'clock`);
  const o=[[h,m],[h%12+1,m],[h,m?0:30]].filter((x,i,arr)=>arr.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i);
  stage().innerHTML=`<p class="prompt">${q}</p>${clockSvg(h,m)}
   <div class="opts c1">${shuffle(o).map(([hh,mm])=>`<button class="pic txt" data-v="${hh}:${mm}">${lab(hh,mm)}</button>`).join('')}</div>`;
  choose('.opts',`${h}:${m}`,clockRound,say(h,m));ask(q);
}

/* ch.42-43: adding and subtracting across ten */
function bridgeRound(){
  const a=6+rand(4),b=11-a+rand(a-1),n=a+b,f=10-a,rest=b-f;
  stage().innerHTML=`<p class="prompt">${a} + ${b} = ;</p><div class="tfs">${tenframe(a,f)}${tenframe(0,rest)}</div>
   <p class="counter hint">${a} + ${f} = 10 · 10 + ${rest} = ?</p><div class="opts c3">${btns(near(n,10,20))}</div>`;
  choose('.opts',n,bridgeRound,tr(`${NW(a)} συν ${NW(b)} ίσον ${NW(n)}`,`${NW(a)} plus ${NW(b)} equals ${NW(n)}`));
  ask(tr(`${NW(a)} συν ${NW(b)}. Πρώτα φτάνω στο δέκα.`,`${NW(a)} plus ${NW(b)}. First make ten.`));
}
function bridgeMinusRound(){
  const n=11+rand(8),u=n-10,b=u+1+rand(9-u),r=n-b;
  stage().innerHTML=`<p class="prompt">${n} − ${b} = ;</p><div class="tfs">${tenframe(10,0,b-u)}${tenframe(u,0,u)}</div>
   <p class="counter hint">${n} − ${u} = 10 · 10 − ${b-u} = ?</p><div class="opts c3">${btns(near(r,1,10))}</div>`;
  choose('.opts',r,bridgeMinusRound,tr(`${NW(n)} μείον ${NW(b)} ίσον ${NW(r)}`,`${NW(n)} minus ${NW(b)} equals ${NW(r)}`));
  ask(tr(`${NW(n)} μείον ${NW(b)}. Πρώτα κατεβαίνω στο δέκα.`,`${NW(n)} minus ${NW(b)}. First go back to ten.`));
}

/* ch.46, 55: two-digit numbers, plus or minus ones (o) or tens (t) */
function twodigRound(){
  const tens=G.lvl==='t',plus=Math.random()<.5;let a,b;
  if(!tens){if(plus){a=10+rand(80);if(a%10===9)a--;b=1+rand(9-a%10)}else{a=11+rand(88);if(a%10===0)a++;b=1+rand(a%10)}}
  else{if(plus){a=10+rand(70);b=10*(1+rand(Math.floor((99-a)/10)))}else{a=20+rand(80);b=10*(1+rand(Math.floor(a/10)-1))}}
  const r=plus?a+b:a-b,s=plus?'+':'−';
  stage().innerHTML=`<p class="prompt">${tr('Υπολογίζω','Work it out')}</p>${blocksHtml(a)}
   <div class="seq"><span>${a}</span><span>${s}</span><span>${b}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(optsAround(r,0,99,tens?[10,-10,1]:[1,-1,10,-10]))}</div>`;
  choose('.opts',r,twodigRound,`${NW(a)} ${plus?tr('συν','plus'):tr('μείον','minus')} ${NW(b)} ${tr('ίσον','equals')} ${NW(r)}`,fillGap(r));
  ask(`${NW(a)} ${plus?tr('συν','plus'):tr('μείον','minus')} ${NW(b)}`);
}

/* ch.47: addition and subtraction undo each other */
function inverseRound(){
  const a=1+rand(9),b=1+rand(10-a),s=a+b,back=Math.random()<.5,ans=back?a:b,take=back?b:a;
  stage().innerHTML=`<p class="prompt">${tr('Η αφαίρεση χαλάει την πρόσθεση','Subtraction undoes addition')}</p><div class="sum">${grp(a,'🍎')}<b>+</b>${grp(b,'🍐')}</div>
   <div class="seq given"><span>${a}</span><span>+</span><span>${b}</span><span>=</span><span>${s}</span></div>
   <div class="seq"><span>${s}</span><span>−</span><span>${take}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(ans,0,10))}</div>`;
  choose('.opts',ans,inverseRound,tr(`${NW(s)} μείον ${NW(take)} ίσον ${NW(ans)}`,`${NW(s)} minus ${NW(take)} equals ${NW(ans)}`),fillGap(ans));
  ask(tr(`Αφού ${NW(a)} συν ${NW(b)} κάνουν ${NW(s)}, πόσο κάνει ${NW(s)} μείον ${NW(take)};`,`If ${NW(a)} plus ${NW(b)} makes ${NW(s)}, what is ${NW(s)} minus ${NW(take)}?`));
}

/* ch.48-49: mental calculations within 20 */
function calcRound(){
  const plus=Math.random()<.5;let a,b;if(plus){a=1+rand(15);b=1+rand(20-a)}else{a=5+rand(16);b=1+rand(a)}
  const r=plus?a+b:a-b;
  stage().innerHTML=`<p class="prompt">${tr('Υπολογίζω με το μυαλό','Work it out in your head')}</p>
   <div class="seq"><span>${a}</span><span>${plus?'+':'−'}</span><span>${b}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(r,0,20))}</div>`;
  choose('.opts',r,calcRound,`${NW(a)} ${plus?tr('συν','plus'):tr('μείον','minus')} ${NW(b)} ${tr('ίσον','equals')} ${NW(r)}`,fillGap(r));
  ask(`${NW(a)} ${plus?tr('συν','plus'):tr('μείον','minus')} ${NW(b)}`);
}

/* ch.53, 59: multiplication as equal groups */
function multRound(){
  const g=2+rand(4),k=2+rand(4),n=g*k,e=pick(['🍎','⭐','🐟','🌼','🍪']),q=tr(`${g} φορές το ${k}. Πόσα είναι όλα;`,`${g} times ${k}. How many altogether?`);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="plates">${[...Array(g)].map(()=>grp(k,e)).join('')}</div>
   <div class="seq">${[...Array(g)].map(()=>`<span>${k}</span>`).join('<span>+</span>')}<span>=</span><span class="gap" id="gapbox">?</span></div>
   <p class="counter">${g} × ${k}</p><div class="opts c3">${btns(optsAround(n,2,25,[k,-k,1,-1]))}</div>`;
  choose('.opts',n,multRound,tr(`${NWF(g)} φορές το ${NW(k)} κάνουν ${NW(n)}`,`${NW(g)} times ${NW(k)} makes ${NW(n)}`),fillGap(n));
  ask(q.replace(/\d+(?= φορές)/g,d=>NWF(+d)).replace(/\d+/g,d=>NW(+d)));
}

/* ch.59: sharing equally (division) */
function shareRound(){
  const g=2+rand(3),k=1+rand(5),t=g*k,[pl,e,epl]=pick(THINGS);
  const q=tr(`Μοιράζω ${t} ${pl} σε ${g} παιδιά εξίσου. Πόσα παίρνει το καθένα;`,`I share ${t} ${epl} equally between ${g} children. How many does each child get?`);
  stage().innerHTML=`<p class="prompt sm">${q}</p><div class="objs">${`<span>${e}</span>`.repeat(t)}</div>
   <div class="plates" id="kids">${[...Array(g)].map(()=>`<div class="grp kid">${pick(['👧','👦'])}<br><span></span></div>`).join('')}</div>
   <div class="opts c3">${btns(near(k,1,6))}</div>`;
  choose('.opts',k,shareRound,tr(`Το καθένα παίρνει ${NW(k)}`,`Each child gets ${NW(k)}`),()=>stage().querySelectorAll('.kid span').forEach(s=>s.textContent=e.repeat(k)));
  ask(q.replace(/\d+/g,d=>NW(+d)));
}

/* ch.54: measuring length with squares */
function measureRound(){
  const L=2+rand(8),[obj,el,en]=pick([['pencil','το μολύβι','the pencil'],['ribbon','η κορδέλα','the ribbon']]);
  const q=obj==='pencil'?tr('Πόσα κουτάκια μακρύ είναι το μολύβι;','How many squares long is the pencil?'):tr('Πόσα κουτάκια μακριά είναι η κορδέλα;','How many squares long is the ribbon?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="measure"><span class="${obj==='pencil'?'pencil':'ribbon'}" style="width:${L*28-(obj==='pencil'?22:0)}px"></span>
   <div class="ruler">${'<i></i>'.repeat(10)}</div></div><div class="opts c3">${btns(near(L,1,10))}</div>`;
  choose('.opts',L,measureRound,NW(L)+tr(' κουτάκια',' squares'));ask(q);
}

/* ch.56: symmetry - which piece completes the picture? */
function symmetryRound(){
  const R=4,C=3;let left,mir,copy;
  do{left=[...Array(R)].map(()=>[...Array(C)].map(()=>Math.random()<.45));mir=left.map(r=>[...r].reverse());copy=left.map(r=>[...r])}
  while(JSON.stringify(mir)===JSON.stringify(copy)||left.flat().filter(Boolean).length<3);
  const odd=mir.map(r=>[...r]);const i=rand(R),j=rand(C);odd[i][j]=!odd[i][j];
  const cells=(g,cls='')=>`<div class="sgrid ${cls}" style="grid-template-columns:repeat(${C},1fr)">${g.flat().map(v=>`<i class="${v?'on':''}"></i>`).join('')}</div>`;
  const opts=shuffle([['m',mir],['c',copy],['o',odd]]),q=tr('Ποιο κομμάτι κάνει την εικόνα συμμετρική;','Which piece makes the picture symmetrical?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="sym">${cells(left)}<span class="axis"></span><div class="sgrid empty" id="gapbox" style="grid-template-columns:repeat(${C},1fr)">${'<i></i>'.repeat(R*C)}</div></div>
   <div class="opts c3">${opts.map(([k,g])=>`<button class="opt" data-v="${k}">${cells(g,'mini')}</button>`).join('')}</div>`;
  choose('.opts','m',symmetryRound,PRAISE[S.lang],()=>{$('gapbox').outerHTML=cells(mir)});ask(q);
}

/* ch.60: weight - the balance scale */
const HEAVY=[['🍉','🍒'],['🐘','🐭'],['📚','✏️'],['🎃','🍓'],['🚗','⚽'],['🍍','🍇']];
function weightRound(){
  const[hv,lt]=pick(HEAVY),left=Math.random()<.5,heavyQ=G.round%2===0,L=left?hv:lt,Rr=left?lt:hv,a=(left?-12:12)*Math.PI/180;
  const ly=60-60*Math.sin(a),ry=60+60*Math.sin(a),lx=80-60*Math.cos(a),rx=80+60*Math.cos(a);
  const pan=(x,y,e)=>`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+22}" stroke="#2E2A4F" stroke-width="2"/><path d="M${x-22} ${y+22} Q${x} ${y+40} ${x+22} ${y+22}Z" fill="#E8C25A" stroke="#2E2A4F" stroke-width="2"/><text x="${x}" y="${y+16}" font-size="26" text-anchor="middle">${e}</text>`;
  const q=heavyQ?tr('Ποιο είναι πιο βαρύ;','Which one is heavier?'):tr('Ποιο είναι πιο ελαφρύ;','Which one is lighter?'),ans=(heavyQ===left)?0:1;
  stage().innerHTML=`<p class="prompt">${q}</p><svg class="scale" viewBox="0 0 160 130"><polygon points="80,60 66,124 94,124" fill="#8A6A5A" stroke="#2E2A4F" stroke-width="2"/>
   <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#2E2A4F" stroke-width="5" stroke-linecap="round"/>${pan(lx,ly,L)}${pan(rx,ry,Rr)}<circle cx="80" cy="60" r="5" fill="#2E2A4F"/></svg>
   <div class="opts c2" style="max-width:320px">${[L,Rr].map((e,i)=>`<button class="pic" data-v="${i}">${e}</button>`).join('')}</div>`;
  choose('.opts',ans,weightRound,PRAISE[S.lang]);ask(q);
}

/* ch.58: money up to 100 euros */
function money100Round(){
  const target=10+rand(91),parts=[];let r=target;
  while(r>0){const ok=[50,20,10,5,2,1].filter(v=>v<=r),v=Math.random()<.75?ok[0]:pick(ok);parts.push(v);r-=v}
  const q=tr('Πόσα ευρώ είναι όλα;','How many euros altogether?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="objs money">${parts.map(v=>MONEY[v]).join('')}</div>
   <div class="opts c3">${btns(optsAround(target,1,100,[10,-10,5,-5,1]),'pic num',v=>v+'€')}</div>`;
  choose('.opts',target,money100Round,NW(target)+tr(' ευρώ',' euros'));ask(q);
}

/* ================= Γλώσσα Α΄ Δημοτικού: letters, syllables, words ================= */
const say=t=>speak(t,EN()?'en':'el');
const sayL=(t,ms)=>{const g=G;afterSpeech(ms,()=>{if(G===g)say(t)},3500)};   // reading content is read in the app's language
const plain=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ς/g,'σ');
let LNAME={α:'άλφα',β:'βήτα',γ:'γάμμα',δ:'δέλτα',ε:'έψιλον',ζ:'ζήτα',η:'ήτα',θ:'θήτα',ι:'γιώτα',κ:'κάπα',λ:'λάμδα',μ:'μι',ν:'νι',ξ:'ξι',ο:'όμικρον',π:'πι',ρ:'ρο',σ:'σίγμα',τ:'ταυ',υ:'ύψιλον',φ:'φι',χ:'χι',ψ:'ψι',ω:'ωμέγα',
  ου:'ου, όπως λουλούδι',οι:'οι, όπως ρολόι',αι:'αι, όπως παιδί',ει:'ει, όπως κλειδί',τσ:'τσ, όπως τσάντα',γκ:'γκ, όπως μυρμήγκι',γγ:'γγ, όπως φεγγάρι',μπ:'μπ, όπως μπάλα',ντ:'ντ, όπως ντομάτα',τζ:'τζ, όπως γλειφιτζούρι',αυ:'αυ, όπως αυτί',ευ:'ευ, όπως Εύα'};
let VOW=['α','ε','η','ι','ο','υ','ω','ου','αι','ει','οι'],DIG=['ου','οι','αι','ει','τσ','γκ','γγ','μπ','ντ','τζ','αυ','ευ'];
let ALL=['α','π','τ','ο','ι','λ','ε','ν','σ','κ','ρ','μ','η','γ','δ','υ','ω','φ','β','χ','θ','ζ','ξ','ψ','ει','ου','οι','αι','τσ','γκ','γγ','μπ','ντ','τζ','αυ','ευ'];
const capL=x=>x.charAt(0).toLocaleUpperCase('el')+x.slice(1);
let LW=['γάτα 🐱','σκύλος 🐶','μήλο 🍎','ήλιος ☀️','ψάρι 🐟','πουλί 🐦','αυτοκίνητο 🚗','μπάλα ⚽','λουλούδι 🌼','δέντρο 🌳','σπίτι 🏠','αστέρι ⭐','μπανάνα 🍌','φεγγάρι 🌙','άλογο 🐴','τούρτα 🎂',
 'παπί 🦆','βάτραχος 🐸','αρκούδα 🐻','λιοντάρι 🦁','αυγό 🥚','γάλα 🥛','ψωμί 🍞','βιβλίο 📚','λεωφορείο 🚌','αεροπλάνο ✈️','ποδήλατο 🚲','βροχή 🌧️','σταφύλι 🍇','αγελάδα 🐄','ελέφαντας 🐘','μέλισσα 🐝',
 'τόπι 🏐','πίτα 🥧','νερό 💧','κότα 🐔','τρένο 🚂','κερί 🕯️','κάστρο 🏰','κεράσι 🍒','καρότο 🥕','νότα 🎵','πατάτα 🥔','ντομάτα 🍅','κάκτος 🌵','λεμόνι 🍋','μέλι 🍯','δάσος 🌲','μανιτάρι 🍄',
 'γαρίδα 🦐','δαχτυλίδι 💍','μολύβι ✏️','γλειφιτζούρι 🍭','χέρι ✋','φωτιά 🔥','χιόνι ❄️','φύλλο 🍃','φίδι 🐍','βάρκα ⛵','τυρί 🧀','ρολόι ⌚','θάλασσα 🌊','ψαλίδι ✂️','κλειδί 🔑','ζέβρα 🦓',
 'ξυπνητήρι ⏰','θερμόμετρο 🌡️','γουρούνι 🐷','κουτάλι 🥄','κουνέλι 🐰','μαϊμού 🐒','σκουλήκι 🐛','καρπούζι 🍉','παιδί 👧','τσάι 🍵','τσάντα 👜','αυτί 👂','μύτη 👃','χελώνα 🐢','ποντίκι 🐭',
 'πιγκουίνος 🐧','ομπρέλα ☂️','καπέλο 🎩','παπούτσι 👟','φόρεμα 👗','μπλούζα 👕','πορτοκάλι 🍊','αχλάδι 🍐','ανανάς 🍍','κολοκύθα 🎃','τηλέφωνο ☎️','κιθάρα 🎸','τύμπανο 🥁','πύραυλος 🚀',
 'σύννεφο ☁️','αστραπή ⚡','καράβι 🚢','ελικόπτερο 🚁','τρακτέρ 🚜','ταξί 🚕','ζωγραφιά 🎨','λύκος 🐺','αλεπού 🦊','πεταλούδα 🦋','μυρμήγκι 🐜','σαλιγκάρι 🐌','χταπόδι 🐙','δελφίνι 🐬','καβούρι 🦀','φάλαινα 🐳','κοχύλι 🐚']
 .map(s=>{const[w,e]=s.split(' ');return{w,e}});
// the letters of a word, digraphs that are taught as units, and whether a set of letters can read it
const canRead=(w,set)=>{let p=plain(w);if(DIG.some(d=>p.includes(d)&&!set.includes(d)))return false;
  set.filter(d=>d.length>1).forEach(d=>{p=p.split(d).join('')});return[...p].every(c=>set.includes(c))};
const lset=()=>(G.lvl&&G.lvl.set)||ALL,lnew=()=>(G.lvl&&G.lvl.nw)||pick(lset());
const words=set=>LW.filter(x=>canRead(x.w,set));
let NOSYL=['γγ','αυ','ευ'];
const sylls=set=>{const C=set.filter(x=>!VOW.includes(x)&&!NOSYL.includes(x)),V=set.filter(x=>VOW.includes(x));return[].concat(...C.map(c=>V.map(v=>c+v)))};
let ALLSYL=sylls(ALL);
const pick3=(ans,pool)=>shuffle([ans,...shuffle([...new Set(pool)].filter(x=>x!==ans)).slice(0,2)]);

/* find the letter you hear */
function letterRound(){
  const set=lset(),t=Math.random()<.6?lnew():pick(set),up=G.round%2===1,q=up?tr('Ποιο είναι το μικρό;','Which is the small letter?'):tr('Άκου και βρες το γράμμα','Listen and find the letter');
  stage().innerHTML=`<p class="prompt">${q}</p>${up?`<div class="target bigl">${capL(t)}</div>`:`<button class="hear" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button>`}
   <div class="opts c3">${pick3(t,set.length>2?set:ALL).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  if(!up)$('hear').onclick=()=>say(LNAME[t]);
  choose('.opts',t,letterRound,null,()=>say(LNAME[t]));setTimeout(()=>up?gr(q):say(LNAME[t]),300);
}
/* hear a syllable, find it */
function sylRound(){
  const set=lset(),nw=lnew(),own=sylls(set),mine=own.filter(s=>s.includes(nw)),t=pick(mine.length?mine:own.length?own:ALLSYL);
  stage().innerHTML=`<p class="prompt">${tr('Άκου και βρες τη συλλαβή','Listen and find the syllable')}</p><button class="hear" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button>
   <div class="opts c3">${pick3(t,own.length>2?own:ALLSYL).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(t);choose('.opts',t,sylRound,null,()=>say(t));sayL(t,300);
}
/* join two letters into a syllable */
function joinRound(){
  const set=lset(),own=sylls(set),nw=lnew(),mine=own.filter(s=>s.includes(nw)),t=pick(mine.length?mine:own.length?own:ALLSYL);
  const v=VOW.slice().sort((a,b)=>b.length-a.length).find(x=>t.endsWith(x)),c=t.slice(0,t.length-v.length);
  stage().innerHTML=`<p class="prompt">${tr('Ενώνω τα γράμματα','Join the letters')}</p>
   <div class="seq lett"><span>${c}</span><span>+</span><span>${v}</span><span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${pick3(t,own.length>2?own:ALLSYL).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  choose('.opts',t,joinRound,null,()=>{fillGap(t)();say(t)});sayL(t,300);
}
const pickWord=(set,nw)=>{const ws=words(set),mine=ws.filter(x=>plain(x.w).includes(nw));return pick(mine.length?mine:ws)};
/* read the word, find the picture */
function readwRound(){
  const set=lset(),ws=words(set);if(ws.length<1)return sylRound();
  const t=pickWord(set,lnew()),opts=[t,...shuffle(LW.filter(x=>x.e!==t.e)).slice(0,3)];
  stage().innerHTML=`<p class="prompt">${tr('Διαβάζω τη λέξη','Read the word')}</p><div class="target lett">${t.w}</div>
   <div class="opts c2">${shuffle(opts).map(x=>`<button class="pic" data-v="${x.e}">${x.e}</button>`).join('')}</div>`;
  choose('.opts',t.e,readwRound,null,()=>say(t.w));ask(tr('Διάβασε τη λέξη και βρες την εικόνα.','Read the word and find the picture.'));
}
/* hear the word, find how it is written */
function listenwRound(){
  const set=lset(),ws=words(set);if(ws.length<3)return joinRound();
  const t=pickWord(set,lnew()),opts=pick3(t.w,ws.map(x=>x.w));
  stage().innerHTML=`<p class="prompt">${tr('Άκου τη λέξη και βρες πώς γράφεται','Listen and find how the word is written')}</p><button class="hear" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button>
   <div class="opts c1">${opts.map(x=>`<button class="pic txt lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(t.w);choose('.opts',t.w,listenwRound,null,()=>say(t.w));stage().querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b&&!busy&&b.dataset.v!==t.w)hwMiss(t.w)});sayL(t.w,300);
}
/* which letter is missing? */
function misswRound(){
  const set=lset(),ws=words(set);if(ws.length<1)return letterRound();
  const nw=lnew(),t=pickWord(set,nw),chars=[...t.w];let i=-1,len=1;
  const p=plain(t.w),di=p.indexOf(nw);
  if(nw.length===2&&di>=0){i=di;len=2}else{const idx=chars.map((c,k)=>k).filter(k=>plain(chars[k])===nw),un=idx.filter(k=>chars[k]===nw);i=un.length?pick(un):idx.length?pick(idx):rand(chars.length)}
  const ans=chars.slice(i,i+len).join(''),pa=plain(ans),pool=(len===2?DIG:set.filter(x=>x.length===1)).filter(x=>x!==pa);
  const opts=shuffle([ans,...shuffle(pool.length>=2?pool:ALL.filter(x=>x.length===len&&x!==pa)).slice(0,2)]);
  stage().innerHTML=`<p class="prompt">${tr('Ποιο γράμμα λείπει;','Which letter is missing?')}</p><div class="big-e">${t.e}</div>
   <div class="target lett">${chars.slice(0,i).join('')}<span class="gapl" id="gapbox">_</span>${chars.slice(i+len).join('')}</div>
   <div class="opts c3">${opts.map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  choose('.opts',ans,misswRound,null,()=>{$('gapbox').textContent=ans;$('gapbox').className='fillw';say(t.w)});stage().querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b&&!busy&&b.dataset.v!==ans)hwMiss(t.w)});sayL(t.w,300);
}
/* build the word letter by letter */
function spellwRound(){
  const set=lset(),ws=words(set).filter(x=>[...x.w].length<=7);if(ws.length<1)return joinRound();
  const t=pickWord(set,lnew()),word=[...t.w];let pos=0;
  stage().innerHTML=`<button class="hear" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button>
   <div class="slots" id="slots">${word.map(()=>'<span></span>').join('')}</div>
   <div class="letters">${shuffle(word.map((c,i)=>({c,i}))).map(o=>`<button data-c="${o.c}">${o.c}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(t.w);
  const tap=b=>{if(busy||b.classList.contains('used'))return;
    if(b.dataset.c===word[pos]){b.classList.add('used');$('slots').children[pos].textContent=b.dataset.c;pos++;tone([440+pos*40],.08);
      if(pos===word.length){busy=true;say(t.w);win(spellwRound)}}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope();if(!missed){missed=1;hwMiss(t.w)}
      // show which place is being written, and after a second slip light up the right letter
      const sl=$('slots').children[pos];sl.classList.remove('want');void sl.offsetWidth;sl.classList.add('want');
      if(++miss2>=2){const c=[...stage().querySelectorAll('.letters button:not(.used)')].find(x=>x.dataset.c===word[pos]);if(c)c.classList.add('hint');say(t.w)}}};
  let missed=0,miss2=0;const _tap=tap;
  stage().querySelector('.letters').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p0=pos;_tap(b);if(pos>p0){miss2=0;stage().querySelectorAll('.letters .hint').forEach(x=>x.classList.remove('hint'))}};
  G.solve=()=>{word.forEach((c,k)=>{const b=[...stage().querySelectorAll('.letters button:not(.used)')].find(x=>x.dataset.c===c);if(b)tap(b)})};
  sayL(t.w,300);
}
/* ---------- hard words: a word spelled wrong comes back after 1, 3 and 7 days until it is written right 3 times ---------- */
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function hwMiss(w){if(!w)return;S.hw=S.hw||{};S.hw[w]={b:0,due:dayN()+1,m:((S.hw[w]||{}).m||0)+1};save()}
function hwHit(w){const h=S.hw&&S.hw[w];if(!h||h.due>dayN())return;h.b++;if(h.b>=3){delete S.hw[w]}else h.due=dayN()+[1,3,7][h.b];save()}
const hwDue=()=>LW.filter(x=>S.hw&&S.hw[x.w]&&S.hw[x.w].due<=dayN());
const hwAll=()=>LW.filter(x=>S.hw&&S.hw[x.w]);
// letters that are easy to mix up in spelling (ο/ω, ι/η/υ, ε/αι …)
const LOOKALIKE={'ο':'ω','ω':'ο','ό':'ώ','ώ':'ό','ι':'η','η':'ι','ί':'ή','ή':'ί','υ':'ι','ύ':'ί','ε':'α','έ':'ά','σ':'ς','ς':'σ','ν':'μ','π':'τ','b':'d','d':'b','e':'i','i':'e','a':'u','u':'a','c':'k','k':'c','o':'a'};
/* Look, say, hide, write, check: the word is shown, hidden, then written from memory */
function ccwRound(){
  const due=hwDue(),set=lset(),ws=words(set).filter(x=>[...x.w].length<=8);if(!due.length&&ws.length<1)return spellwRound();
  const t=due.length?pick(due):pickWord(set,lnew()),word=[...t.w],isHard=!!(S.hw&&S.hw[t.w]);
  const extra=shuffle(word.map(c=>LOOKALIKE[c]||LOOKALIKE[c.toLowerCase()]).filter(c=>c&&word.indexOf(c)<0)).slice(0,3);
  while(extra.length<3){const c=pick([...ABC]);if(word.indexOf(c)<0&&extra.indexOf(c)<0)extra.push(c)}
  let got=[],tries=G.ccwTries=(G.ccwT===t.w?G.ccwTries:0);G.ccwT=t.w;
  const look=()=>{stage().innerHTML=`<p class="prompt">${tr('Κοίτα τη λέξη και πες τη','Look at the word and say it')} 👀</p>${isHard?`<p class="counter">⭐ ${tr('Λέξη για επανάληψη','A word to practise again')}</p>`:''}
     <button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button><div class="target lett ccw-w" style="font-size:min(52px,calc((100vw - 90px)/${(t.w.length*0.64).toFixed(2)}))">${trk(t.w)}</div>${/class="trk"/.test(trk(t.w))?`<p class="counter">🔍 ${tr('Πρόσεξε τα χρωματιστά γράμματα','Watch the coloured letters')}</p>`:''}
     <button class="pill main" id="hide">🙈 ${tr('Κρύψ\' το και γράψ\' το','Hide it and write it')}</button>`;
    $('hear').onclick=()=>say(t.w);$('hide').onclick=write;sayL(t.w,300)};
  const write=()=>{got=[];stage().innerHTML=`<p class="prompt">${tr('Γράψε τη λέξη από μνήμης','Write the word from memory')} ✍️</p>
     <button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button>
     <div class="slots" id="slots">${word.map(()=>'<span></span>').join('')}</div>
     <div class="ckeys">${shuffle(word.concat(extra)).map(c=>`<button data-c="${c}">${c}</button>`).join('')}<button class="kx" data-x="1" aria-label="${tr('Σβήνω','Delete')}">⌫</button></div>
     <button class="pill main" id="chk" disabled>✓ ${tr('Έλεγχος','Check')}</button>`;
    $('hear').onclick=()=>say(t.w);
    const draw=()=>{[...$('slots').children].forEach((sp,i)=>sp.textContent=got[i]||'');$('chk').disabled=got.length<word.length;
      stage().querySelectorAll('.ckeys [data-c]').forEach(b=>b.disabled=got.length>=word.length)};
    stage().querySelector('.ckeys').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;
      if(b.dataset.x){got.pop()}else if(got.length<word.length){got.push(b.dataset.c);tone([440+got.length*40],.06)}draw()};
    $('chk').onclick=check;G.solve=()=>{got=word.slice();check()}};
  const check=()=>{if(busy)return;const ok=got.join('')===word.join('');G.solve=null;
    stage().innerHTML=`<p class="prompt">${ok?tr('Σωστά!','Right!')+' 🎉':tr('Δες πού είναι η διαφορά','See where it is different')}</p>
     <button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button>
     ${ok?'':`<div class="target lett cmp">${word.map((c,i)=>`<span class="${got[i]===c?'ok':'no'}">${got[i]||'_'}</span>`).join('')}</div><p class="counter">${tr('Έγραψες','You wrote')} ↑ · ${tr('Σωστά','Correct')} ↓</p>`}
     <div class="target lett cmp">${word.map((c,i)=>`<span class="${ok||got[i]===c?'':'fix'}">${c}</span>`).join('')}</div>
     ${ok?'':`<button class="pill main" id="again2">👀 ${tr('Κοιτάζω ξανά','Look again')}</button>`}`;
    $('hear').onclick=()=>say(t.w);say(t.w);
    if(ok){busy=true;if(tries===0)hwHit(t.w);win(ccwRound)}
    else{nope();if(tries===0)hwMiss(t.w);G.ccwTries=++tries;$('again2').onclick=look}};
  look();G.solve=()=>{write();got=word.slice();check()};
}
/* ---------- the tricky part of a word, coloured (ω, η, υ, ει, οι, αι, double letters …) ---------- */
function trk(w){const ch=[...w],p=ch.map(c=>plain(c)),out=[];let i=0;
  const en=/[a-z]/i.test(w),EN2=['ee','ea','oa','ai','ay','oo','ow','ou','ck','wh','kn','ph','igh'];
  while(i<ch.length){let n=0;
    if(en){const r=p.slice(i).join('');const m=EN2.find(d=>r.startsWith(d));if(m)n=m.length;else if(p[i+1]===p[i]&&/[a-z]/.test(p[i]))n=2}
    else{const two=p[i]+(p[i+1]||'');
      if(['ου','αυ','ευ'].includes(two)){out.push(ch[i]+ch[i+1]);i+=2;continue}
      if(['ει','οι','αι','υι'].includes(two))n=2;else if(['ω','η','υ'].includes(p[i]))n=1;else if(p[i+1]===p[i]&&/[βγδζθκλμνπρστφχ]/.test(p[i]))n=2}
    if(n){out.push(`<span class="trk">${ch.slice(i,i+n).join('')}</span>`);i+=n}else{out.push(ch[i]);i++}}
  return out.join('')}
/* ---------- word endings: verbs in -ω, plural -ες, -ος (Greek); plural -s / -es (English) ---------- */
const END_EL=[['v','Εγώ παίζ','ω','ο','⚽','Εγώ παίζω.'],['v','Εγώ τρέχ','ω','ο','🏃','Εγώ τρέχω.'],['v','Εγώ γράφ','ω','ο','✍️','Εγώ γράφω.'],['v','Εγώ διαβάζ','ω','ο','📖','Εγώ διαβάζω.'],
  ['v','Εγώ πίν','ω','ο','🥛','Εγώ πίνω.'],['v','Εγώ κολυμπά','ω','ο','🏊','Εγώ κολυμπάω.'],['v','Εγώ ζωγραφίζ','ω','ο','🎨','Εγώ ζωγραφίζω.'],['v','Εγώ χορεύ','ω','ο','💃','Εγώ χορεύω.'],
  ['p','μία γάτα → δύο γάτ','ε','αι','🐱','μία γάτα, δύο γάτες','ς'],['p','μία μπάλα → δύο μπάλ','ε','αι','⚽','μία μπάλα, δύο μπάλες','ς'],['p','μία βάρκα → δύο βάρκ','ε','αι','⛵','μία βάρκα, δύο βάρκες','ς'],['p','μία κότα → δύο κότ','ε','αι','🐔','μία κότα, δύο κότες','ς'],
  ['p','μία πάπια → δύο πάπι','ε','αι','🦆','μία πάπια, δύο πάπιες','ς'],['p','μία μέλισσα → δύο μέλισσ','ε','αι','🐝','μία μέλισσα, δύο μέλισσες','ς'],['p','μία ντομάτα → δύο ντομάτ','ε','αι','🍅','μία ντομάτα, δύο ντομάτες','ς'],['p','μία πεταλούδα → δύο πεταλούδ','ε','αι','🦋','μία πεταλούδα, δύο πεταλούδες','ς'],
  ['o','ο σκύλ','ο','ω','🐶','ο σκύλος','ς'],['o','ο λύκ','ο','ω','🐺','ο λύκος','ς'],['o','ο ήλι','ο','ω','☀️','ο ήλιος','ς'],['o','ο βάτραχ','ο','ω','🐸','ο βάτραχος','ς'],
  ['o','ο ουραν','ό','ώ','🌌','ο ουρανός','ς'],['o','ο δρόμ','ο','ω','🛣️','ο δρόμος','ς'],['o','ο κύκλ','ο','ω','⭕','ο κύκλος','ς'],['o','ο πύραυλ','ο','ω','🚀','ο πύραυλος','ς']];
const END_EN=[['p','one cat → two cat','s','es','🐱','one cat, two cats'],['p','one dog → two dog','s','es','🐶','one dog, two dogs'],['p','one bed → two bed','s','es','🛏️','one bed, two beds'],['p','one pen → two pen','s','es','🖊️','one pen, two pens'],
  ['p','one bus → two bus','es','s','🚌','one bus, two buses'],['p','one box → two box','es','s','📦','one box, two boxes'],['p','one fox → two fox','es','s','🦊','one fox, two foxes'],['p','one dish → two dish','es','s','🍽️','one dish, two dishes'],['p','one watch → two watch','es','s','⌚','one watch, two watches']];
const RULE={v:['Εγώ … <b>ω</b>','I … <b>ω</b>'],p:['πολλά … <b>ες</b>','more … <b>es</b>'],o:['ο … <b>ος</b>','ο … <b>ος</b>']};
function endingsRound(){
  const L=EN()?END_EN:END_EL,[k,stem,ans,alt,e,saying,tail]=pick(L),q=tr('Ποια κατάληξη ταιριάζει;','Which ending fits?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="big-e">${e}</div>
   <div class="target lett endw">${stem}<span class="gapl" id="gapbox">_</span>${tail||''}</div>
   ${EN()?'':`<p class="counter">${tr('Θυμάμαι','Remember')}: ${RULE[k][0]}</p>`}
   <div class="opts c2">${shuffle([ans,alt]).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  choose('.opts',ans,endingsRound,saying,()=>{const g=$('gapbox');g.textContent=ans;g.className='fillw'});ask(q);
}
/* ---------- word families: the same root keeps the same spelling ---------- */
const FAM_EL=[['σπίτι','🏠','σπιτάκι'],['γάτα','🐱','γατάκι'],['σκύλος','🐶','σκυλάκι'],['ψάρι','🐟','ψαράκι'],['πουλί','🐦','πουλάκι'],['μήλο','🍎','μηλιά'],
  ['παιδί','🧒','παιδάκι'],['ψωμί','🍞','ψωμάκι'],['βάρκα','⛵','βαρκούλα'],['μπάλα','⚽','μπαλίτσα'],['λουλούδι','🌼','λουλουδάκι'],['νερό','💧','νεράκι']];
const FAM_EN=[['play','🎲','playing'],['rain','🌧️','rainbow'],['sun','☀️','sunny'],['snow','❄️','snowman'],['farm','🚜','farmer'],['fish','🐟','fishing'],['sleep','😴','sleepy'],['help','🤝','helper'],['jump','🦘','jumping'],['teach','🏫','teacher']];
const rootLen=(a,b)=>{const x=[...plain(a)],y=[...plain(b)];let i=0;while(i<x.length&&x[i]===y[i])i++;return i};
const markRoot=(w,n)=>{const c=[...w];return`<span><span class="root">${c.slice(0,n).join('')}</span>${c.slice(n).join('')}</span>`};
function familyRound(){
  const L=EN()?FAM_EN:FAM_EL,[base,e,fam]=pick(L),q=tr('Ποια λέξη είναι από την ίδια οικογένεια;','Which word is in the same family?');
  const opts=shuffle([fam,...shuffle(L.filter(x=>x[2]!==fam)).slice(0,2).map(x=>x[2])]),n=rootLen(base,fam);
  stage().innerHTML=`<p class="prompt">${q}</p><div class="big-e">${e}</div><div class="target lett" id="famb">${base}</div>
   <div class="opts c1">${opts.map(x=>`<button class="pic txt lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  choose('.opts',fam,familyRound,`${base}, ${fam}`,b=>{$('famb').innerHTML=markRoot(base,n);b.innerHTML=markRoot(fam,n)});ask(q);
}
/* what is the first letter of the picture? */
function firstlRound(){
  const set=lset(),nw=lnew(),cand=LW.filter(x=>set.includes(plain(x.w)[0])),mine=cand.filter(x=>plain(x.w)[0]===nw),t=pick(mine.length?mine:cand.length?cand:LW),a=plain(t.w)[0];
  stage().innerHTML=`<p class="prompt">${tr('Από ποιο γράμμα αρχίζει;','Which letter does it start with?')}</p><button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button>
   <p class="word" id="reveal"></p><div class="opts c3">${pick3(a,(set.length>2?set:ALL).filter(x=>x.length===1)).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(t.w);choose('.opts',a,firstlRound,null,()=>{$('reveal').textContent=t.w;say(t.w)});sayL(t.w,300);
}
/* capital and small letters */
function capsRound(){
  const L1=ALL.filter(x=>x.length===1),t=pick(L1),toSmall=Math.random()<.5;
  const q=toSmall?tr('Βρες το μικρό γράμμα','Find the small letter'):tr('Βρες το κεφαλαίο γράμμα','Find the capital letter');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="target bigl">${toSmall?capL(t):t}</div>
   <div class="opts c3">${pick3(t,L1).map(x=>`<button class="pic num lett" data-v="${x}">${toSmall?x:capL(x)}</button>`).join('')}</div>`;
  choose('.opts',t,capsRound,null,()=>say(LNAME[t]));sayLater(()=>gr(q),300);
}
/* where does the accent go? */
const ACC={α:'ά',ε:'έ',η:'ή',ι:'ί',ο:'ό',υ:'ύ',ω:'ώ'};
function accentRound(){
  const t=pick(LW.filter(x=>[...plain(x.w)].filter(c=>ACC[c]).length>=2&&/[άέήίόύώ]/.test(x.w)&&!/(ου|αι|ει|οι|αυ|ευ)/.test(plain(x.w)))),base=[...plain(t.w)];
  const pos=base.map((c,i)=>ACC[c]?i:-1).filter(i=>i>=0),variants=[...new Set(pos.map(i=>base.map((c,k)=>k===i?ACC[c]:c).join('').replace(/σ$/,'ς')))];
  const right=t.w,opts=shuffle([right,...shuffle(variants.filter(v=>v!==right)).slice(0,2)]);
  stage().innerHTML=`<p class="prompt">${tr('Πού μπαίνει ο τόνος;','Where does the accent go?')}</p><button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button>
   <div class="opts c1">${opts.map(x=>`<button class="pic txt lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(t.w);choose('.opts',right,accentRound,null,()=>say(t.w));sayL(t.w,300);
}
/* read a sentence, find the picture */
let SENT=[['Ο σκύλος τρέχει.','🐶'],['Η μέλισσα πετάει.','🐝'],['Το ψάρι κολυμπάει.','🐟'],['Ο ήλιος λάμπει.','☀️'],['Βρέχει πολύ.','🌧️'],['Το τρένο τρέχει γρήγορα.','🚂'],
  ['Η κότα κάνει αυγά.','🐔'],['Ο βάτραχος πηδάει.','🐸'],['Η βάρκα είναι στη θάλασσα.','⛵'],['Το φεγγάρι βγαίνει τη νύχτα.','🌙'],['Η αγελάδα δίνει γάλα.','🐄'],
  ['Το κουνέλι τρώει.','🐰'],['Το αεροπλάνο πετάει ψηλά.','✈️'],['Το λουλούδι μυρίζει ωραία.','🌼'],['Το χιόνι είναι άσπρο.','❄️'],['Η φωτιά καίει.','🔥'],
  ['Ο ελέφαντας είναι μεγάλος.','🐘'],['Η χελώνα περπατάει σιγά.','🐢'],['Το παιδί διαβάζει.','📚'],['Η μαμά φτιάχνει τούρτα.','🎂']];
function sentRound(){
  const[s,e]=pick(SENT),opts=[e,...shuffle(SENT.filter(x=>x[1]!==e)).slice(0,2).map(x=>x[1])];
  stage().innerHTML=`<p class="prompt">${tr('Διαβάζω την πρόταση','Read the sentence')}</p><div class="story"><button class="hear sm" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button><p class="lett">${s}</p></div>
   <div class="opts c3">${shuffle(opts).map(x=>`<button class="pic" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(s);choose('.opts',e,sentRound,null,()=>say(s));ask(tr('Διάβασε την πρόταση και βρες την εικόνα.','Read the sentence and find the picture.'));
}
/* full stop, question mark or exclamation mark? */
let PUNCT=[['Πού είναι ο Άρης',';'],['Τι ωραία μέρα','!'],['Ο Άρης παίζει μπάλα','.'],['Πώς σε λένε',';'],['Η Λόλα έχει μια γάτα','.'],['Τι μεγάλο καράβι','!'],
  ['Πού πάει η βάρκα',';'],['Βρέχει από το πρωί','.'],['Μπράβο σου','!'],['Τι ώρα είναι',';'],['Το κοχύλι είναι στην άμμο','.'],['Πόσα μήλα έχεις',';'],['Τι όμορφο λουλούδι','!'],['Ο σκύλος γαβγίζει','.']];
function punctRound(){
  const[s,p]=pick(PUNCT),Q=EN()?'?':';',lab={'.':tr('. τελεία','. full stop'),[Q]:tr('; ερωτηματικό','? question mark'),'!':tr('! θαυμαστικό','! exclamation mark')};   // the Greek question mark is ;
  stage().innerHTML=`<p class="prompt">${tr('Τι βάζω στο τέλος;','What goes at the end?')}</p><div class="story"><button class="hear sm" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button><p class="lett">${s}<span class="gapl" id="gapbox">_</span></p></div>
   <div class="opts c1">${['.',Q,'!'].map(k=>`<button class="pic txt" data-v="${k}">${lab[k]}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(s+p);choose('.opts',p,punctRound,null,()=>{$('gapbox').textContent=p;$('gapbox').className='fillw';say(s+p)});sayL(s+p,300);
}

/* ---------- picture cards for the book maps ---------- */
const UCOL=['--t4','--t2','--t3','--t1','--t5'];
let LUIC=['🔍','👫','🎭','🌧️','😜','🔑','⛵','🌸','📚','🐚'],MUIC=['🔺','✋','💶','➖','🔟','🕒','🧩','✖️','💯'];
const GICON={body:'🧍',nest:'🐣',baskets:'🧺',stairs:'📶',down:'⬇️',twos:'👟',words:'🔤',complement:'🔟',commute:'🔁',sum3:'➕',bridge:'🌉',bridgeminus:'🌉',twodig:'🔢',inverse:'↔️',calc:'🧮',share:'🍰',measure:'📏',symmetry:'🦋',money100:'💶',scene:'🐬',groups:'🐝',beads3:'📿',
  caps:'🔠',readw:'📖',spellw:'✏️',ccw:'🙈',endings:'🔚',family:'👨‍👩‍👧',accent:'🗣️',sent:'💬',punct:'❗',letter:'🔤',syl:'🔤',join:'🔗',listenw:'👂',missw:'❓',firstl:'🅰️',dict:'👂',sentb:'💬',tracel:'✍️'};
const CATIC={n:'🔢',o:'➕',g:'🔺',m:'📏',p:'🧩',r:'🏆'};
const gIcon=g=>{const t=document.querySelector(`#home [data-game="${g}"] .ico`);return GICON[g]||(t?etext(t):'')};
const chPic=c=>c[1]==='r'?'🏆':(cmix(c).map(m=>gIcon(m[0])).find(x=>x)||CATIC[c[1]]);
// a picture word for a letter: one that starts with it, else one that contains it (ϊ in μαϊμού is not αι)
const LPX={ι:'⛵',υ:'😴',φ:'🍓',ευ:'🙏'};   // ιστιοφόρο, ύπνος, φράουλα, ευχαριστώ
const LPIC=x=>{if(!EN()&&LPX[x])return LPX[x];const q=o=>o.w.normalize('NFD').replace(/\u0301/g,'').toLowerCase().replace(/ς/g,'σ'),r=new RegExp(x+'(?!\u0308)');
  const w=LW.find(o=>q(o).search(r)===0)||LW.find(o=>r.test(q(o)));return w?w.e:'🔤'};
const card=(id,badge,lb,rev,k,pic,title)=>`<button class="chap lcard${S.done[id]?' done':''}" id="ch${id}" data-ch="${id}"><span class="badge${lb?' lb':''}${rev?' rev':''}" style="--k:${k}"><span>${badge}</span></span><span class="pic2">${pic}</span><span class="t">${title}</span><span class="chk">${S.done[id]?'⭐':''}</span></button>`;
const unitBox=(ui,ic,h,p,body)=>`<div class="unit kidu" style="--c:var(${UCOL[ui%5]})"><div class="uhead"><span class="uic">${ic}</span><span><h3>${h}</h3><p>${p}</p></span></div><div class="path">${body}</div></div>`;
const pbar=(d,n)=>`<div class="pbar" role="progressbar" aria-valuenow="${d}" aria-valuemax="${n}"><i style="width:${n?Math.round(d*100/n):0}%"></i></div>`;
// a tapped card bounces and chimes, then the lesson opens
/* v50 (organisation, phase 1): the tests sit at the end of the book unit they check; the parents say where the child is at school */
const TESTU={l:{1:['TL1','TL2'],4:['TL3','TL4','TL9','TLT'],5:['TL10','TL11','TL14','TL15'],6:['TL12','TL13','TL16','TL17','TL18','TL19'],7:['TL5','TL6','TL7','TL8']},m:{2:['TM1','TM2','TM3','TM4','TM5','TM6','TM7','TMT']}};
const testFind=id=>{const k=id[1]==='L'?'tl':'tm';return{k,l:[].concat(...WB[k].units().map(u=>u.ls)).find(x=>x.id===id)}};
function testCards(sub,ui){if(sub==='l'&&EN())return'';const ids=(TESTU[sub]||{})[ui];if(!ids)return'';
  return ids.map(id=>{const {l}=testFind(id);return l?card(l.id,l.rev?'✓':'📝',1,l.rev,l.rev?'#5BAE6B':'#D9547A',l.pic||'📝',tr('Τεστ: ','Test: ')+tr(l.t[0],l.t[1])):''}).join('')}
function goTest(id,from){const {k,l}=testFind(id);if(!l)return;start('mix',Object.assign({ch:l.id,wb:k,from,tt:tr(l.t[0],l.t[1]),lang:k==='tl'?1:0},l.o))}
function schoolMark(sub,ch){const u=sub==='l'?S.schoolL:S.schoolM;if(u==null||u<0)return;const box=stage().querySelectorAll('.unit')[u];if(!box)return;
  box.classList.add('now');const h=box.querySelector('.uhead > span:last-child');if(h&&!h.querySelector('.nowb'))h.insertAdjacentHTML('beforeend',`<span class="nowb">📍 ${tr('Εδώ είμαστε στο σχολείο','We are here at school')}</span>`);
  if(!ch)setTimeout(()=>box.scrollIntoView({block:'start'}),0)}
const cardTaps=go=>stage().querySelectorAll('.chap').forEach(b=>b.onclick=()=>{if(b.classList.contains('tap'))return;b.classList.add('tap');tone([660,880],.07);setTimeout(()=>go(b.dataset.ch),230)});

/* ---------- the language book map ---------- */
let LUNITS=[
 {t:'Πού είναι ο Άρης;',e:'Where is Aris?',L:['α','π','τ','ο','ι','λ','ε']},
 {t:'Η παρέα',e:'The gang',L:['ν','σ','κ','ρ']},
 {t:'Μια παράσταση στην πλατεία',e:'A show in the square',L:['μ','η','γ','δ']},
 {t:'Το σύννεφο έφερε βροχή',e:'The cloud brought rain',L:['υ','ω','φ','β','χ']},
 {t:'Σκανταλιές',e:'Mischief',L:['θ','ζ','ξ','ψ','ει']},
 {t:'Το χαμένο κλειδί',e:'The lost key',L:['ου','οι','αι','τσ','γκ','γγ']},
 {t:'Καράβια',e:'Boats',L:['μπ','ντ','τζ','αυ','ευ']},
 {t:'Άνοιξη',e:'Spring',X:[['caps','Κεφαλαία και μικρά','Capital and small letters'],['readw','Διαβάζω λέξεις','Reading words'],['spellw','Γράφω λέξεις','Writing words']]},
 {t:'Ο κόσμος των βιβλίων',e:'The world of books',X:[['accent','Ο τόνος','The accent'],['sent','Διαβάζω προτάσεις','Reading sentences']]},
 {t:'Το κοχύλι',e:'The seashell',X:[['punct','Τελεία, ερωτηματικό, θαυμαστικό','Full stop, question and exclamation marks'],['sent','Διαβάζω και καταλαβαίνω','Reading and understanding']]}];
const LACT=['letter','syl','join','readw','listenw','missw','spellw','firstl'];
// the lessons of the reading book, built from the current language's units (English lessons get their own ids)
function buildLessons(){const P=EN()?'E':'L',out=[];let set=[],n=0;LUNITS.forEach((u,ui)=>{const ls=[];
  (u.L||[]).forEach(x=>{set=set.concat([x]);const lv={set:set.slice(),nw:x};n++;
    ls.push({id:P+n,b:capL(x)+' '+x,t:[x.length>1?`Το ${x}`:`Το γράμμα ${capL(x)} ${x}`,x.length>1?`The sound ${x}`:`The letter ${capL(x)} ${x}`],mix:LACT.map(a=>[a,lv])})});
  (u.X||[]).forEach(([a,el,en])=>{n++;ls.push({id:P+n,b:'✎',t:[el,en],mix:[[a,{set:ALL}],[a,{set:ALL}]]})});
  n++;const rv={set:set.length?set.slice():ALL};
  ls.push({id:P+n,rev:1,b:'★',t:['Επανάληψη','Revision'],mix:u.L?[['readw',rv],['missw',rv],['listenw',rv],['spellw',rv],['firstl',rv],['letter',rv]]:[['sent',{set:ALL}],['accent',{set:ALL}],['punct',{set:ALL}],['spellw',{set:ALL}],['caps',{set:ALL}]]});
  out.push({u,ui,ls})});return out}
let LLESSONS=buildLessons();
function openLangMap(ch){
  $('finish').hidden=true;$('home').hidden=true;$('hub').hidden=true;$('game').hidden=false;hush()
  $('gtitle').textContent=tr('Το βιβλίο της Γλώσσας','My reading book');G={name:'map',o:{},round:0,total:0,earned:0};busy=false;drawDots();
  const all=[].concat(...LLESSONS.map(x=>x.ls)),done=all.filter(l=>S.done[l.id]).length;
  stage().innerHTML=`<p class="counter">${tr(`Γλώσσα Α΄ Δημοτικού · ⭐ ${done} από ${all.length} μαθήματα`,`Reading, Grade 1 · ⭐ ${done} of ${all.length} lessons`)}</p>
   ${pbar(done,all.length)}
   ${LLESSONS.map(({u,ui,ls})=>unitBox(ui,LUIC[ui],`${tr('Ενότητα','Unit')} ${ui+1}`,tr(u.t,u.e),ls.map(l=>card(l.id,l.b,1,l.rev,l.rev?'#5BAE6B':'#4A90C8',l.rev?'🏆':l.b==='✎'?GICON[l.mix[0][0]]:LPIC(l.b.split(' ')[1]),tr(l.t[0],l.t[1]))).join('')+testCards('l',ui))).join('')}`;
  cardTaps(id=>/^T[LM]/.test(id)?goTest(id,'l'):launchLang(all.find(x=>x.id===id)));schoolMark('l',ch);
  markNext(ch,all.find(l=>!S.done[l.id]),l=>l.id);
}

const ROUNDS={dice:diceRound,nline:lineRound,trace:traceRound,circle:circleRound,pattern:patternRound,read:readRound,spell:spellRound,first:firstRound,listen:listenRound,count:countRound,memory:memoryGame,learn:learnGame,
  where:whereRound,shapes:shapesRound,sizes:sizesRound,compare:compareRound,split:splitRound,add:addRound,minus:minusRound,sign:signRound,problems:problemRound,big:bigRound,ordinal:ordinalRound,coins:coinsRound,lines:linesRound,calendar:calendarRound,
  marbles:marblesRound,drum:drumRound,match:matchRound,forms:formsRound,abacus:abacusRound,words:wordsRound,tally:tallyRound,
  body:bodyRound,nest:nestRound,fingers:fingersRound,baskets:basketsRound,stairs:stairsRound,down:downRound,twos:twosRound,frog:frogRound,order:orderRound,
  scene:sceneRound,groups:groupsRound,makecoins:makecoinsRound,beads3:beads3Round,equation:equationRound,
  complement:complementRound,commute:commuteRound,tensones:tensonesRound,sum3:sum3Round,clock:clockRound,bridge:bridgeRound,bridgeminus:bridgeMinusRound,twodig:twodigRound,inverse:inverseRound,calc:calcRound,mult:multRound,share:shareRound,measure:measureRound,symmetry:symmetryRound,weight:weightRound,money100:money100Round,
  letter:letterRound,syl:sylRound,join:joinRound,readw:readwRound,listenw:listenwRound,missw:misswRound,spellw:spellwRound,ccw:ccwRound,endings:endingsRound,family:familyRound,firstl:firstlRound,caps:capsRound,accent:accentRound,sent:sentRound,punct:punctRound};

/* ---------- book map (Μαθηματικά Α΄ Δημοτικού, contents) ---------- */
const CAT={n:['Αριθμοί','#5BAE6B'],o:['Πράξεις','#4A90C8'],g:['Γεωμετρία','#E0604F'],m:['Μετρήσεις','#F0A040'],p:['Προβλήματα','#8E7CC3'],r:['Επανάληψη','#5BAE6B']};
const UNITS=[
 {t:'Ενότητα 1',s:'Οι αριθμοί μέχρι το 5 · Χώρος και σχήματα',c:[
  [1,'g','Προσανατολισμός στον χώρο',[['where'],['marbles']]],
  [2,'g','Γεωμετρικά σχήματα','shapes'],
  [3,'n','Σύγκριση και εκτίμηση ποσοτήτων',[['drum'],['match'],['compare','q']]],
  [4,'n','Οι αριθμοί από το 1 έως το 5',[['forms'],['dice',1],['circle',5]]],
  [5,'n','Αρίθμηση, ανάγνωση και γραφή των αριθμών (I)',[['abacus',5],['words'],['tally'],['trace',5]]],
  [6,'n','Αρίθμηση, ανάγνωση και γραφή των αριθμών (II)',[['body'],['nest'],['trace',6],['circle',5],['nline']]],
  [7,'o','Πρόσθεση και ανάλυση των αριθμών μέχρι το 5 (I)',[['fingers',5],['baskets'],['stairs'],['split',5]]],
  [8,'r','Επαναληπτικό μάθημα',[['down'],['match'],['frog'],['twos'],['forms'],['coins',5]]]]},
 {t:'Ενότητα 2',s:'Πρόσθεση και ανάλυση αριθμών μέχρι το 5',c:[
  [9,'m','Σύγκριση μεγεθών',[['sizes'],['order'],['sizes'],['twos']]],
  [10,'n','Οι αριθμοί από το 6 μέχρι το 10 (I)',[['scene'],['fingers',10],['groups'],['trace',10],['dice']]],
  [11,'n','Οι αριθμοί από το 6 μέχρι το 10 (II)',[['abacus',10],['down'],['makecoins','c'],['twos'],['lines'],['nline']]],
  [12,'n','Σύγκριση αριθμών – Τα σύμβολα =, > και <',[['compare','g'],['compare','s'],['words',10]]],
  [13,'o','Πρόσθεση και ανάλυση των αριθμών μέχρι το 5 (II)',[['add',5],['beads3'],['makecoins','e'],['split',5]]],
  [14,'o','Γραφή της πρόσθεσης με τη χρήση συμβόλων',[['equation'],['add',5],['equation'],['problems',5]]],
  [15,'p','Προβλήματα','problems',5],
  [16,'r','Επαναληπτικό μάθημα',[['sizes'],['scene'],['compare','g'],['beads3'],['equation'],['makecoins','c']]]]},
 {t:'Ενότητα 3',s:'Οι αριθμοί μέχρι το 20 · Αθροίσματα μέχρι το 10 · Νομίσματα',c:[
  [17,'n','Οι αριθμοί από το 10 μέχρι το 20','big',20],
  [18,'o','Αθροίσματα μέχρι το 10',[['add',10],['commute']]],
  [19,'n','Οι τακτικοί αριθμοί – Τα διπλά αθροίσματα',[['ordinal'],['add','d']]],
  [20,'m','Τα νομίσματα μέχρι το 10','coins'],
  [21,'o','Προσθετική ανάλυση αριθμών από το 6 μέχρι το 10','split',10],
  [22,'p','Προβλήματα','problems',10],
  [23,'r','Επαναληπτικό μάθημα',[['big',20],['add',10],['ordinal'],['coins'],['split',10],['problems',10]]]]},
 {t:'Ενότητα 4',s:'Αφαίρεση · Χάραξη γραμμών · Μοτίβα',c:[
  [25,'n','Οι αριθμοί μέχρι το 50','big',50],
  [26,'g','Χάραξη γραμμών','lines'],
  [27,'m','Μοτίβα','pattern'],
  [28,'o','Αφαίρεση με αφαιρετέο μικρό αριθμό','minus','s'],
  [29,'o','Διάκριση των συμβόλων «+» και «−»','sign'],
  [30,'o','Αφαίρεση με αφαιρετέο μεγάλο αριθμό','minus','b'],
  [31,'o','Το συμπλήρωμα','complement'],
  [32,'r','Επαναληπτικό μάθημα',[['big',50],['minus'],['sign'],['complement'],['pattern'],['problems','x']]]]},
 {per:['Β΄ Περίοδος','Second period'],t:'Ενότητα 5',s:'Οι αριθμοί μέχρι το 50 · Μονάδες και δεκάδες · Τετραγωνισμένο χαρτί',c:[
  [33,'n','Οργάνωση συλλογών',[['big',50],['tensones',50]]],
  [34,'n','Μονάδες και δεκάδες (Ι)','tensones',50],
  [35,'o','Αθροίσματα με πολλούς όρους','sum3'],
  [36,'g','Κίνηση σε τετραγωνισμένο χαρτί',[['frog','i'],['frog']]],
  [37,'p','Προβλήματα','problems','x'],
  [38,'r','Επαναληπτικό μάθημα',[['tensones',50],['sum3'],['frog','i'],['problems','x'],['big',50],['twos']]]]},
 {t:'Ενότητα 6',s:'Μονάδες και δεκάδες · Γεωμετρικά σχήματα · Ο χρόνος',c:[
  [39,'n','Μονάδες και δεκάδες (ΙΙ)',[['tensones',50],['big',50]]],
  [40,'g','Γεωμετρικά σχήματα','shapes'],
  [41,'m','Ο χρόνος',[['clock'],['calendar']]],
  [42,'o','Προσθέσεις με υπέρβαση της δεκάδας','bridge'],
  [43,'o','Αφαιρέσεις με υπέρβαση της δεκάδας','bridgeminus'],
  [44,'r','Επαναληπτικό μάθημα',[['tensones',50],['shapes'],['clock'],['bridge'],['bridgeminus'],['calendar']]]]},
 {t:'Ενότητα 7',s:'Πρόσθεση και αφαίρεση · Χαράξεις, παζλ και μωσαϊκά',c:[
  [45,'g','Χαράξεις, παζλ και μωσαϊκά',[['lines'],['pattern']]],
  [46,'o','Προσθέσεις και αφαιρέσεις διψήφιων και μονοψήφιων αριθμών','twodig','o'],
  [47,'o','Η πρόσθεση και η αφαίρεση ως αντίστροφες πράξεις','inverse'],
  [48,'o','Υπολογισμοί','calc'],
  [49,'o','Πρόσθεση και αφαίρεση',[['calc'],['sign'],['twodig','o']]],
  [50,'p','Προβλήματα',[['problems',20],['makecoins',20]]],
  [51,'r','Επαναληπτικό μάθημα',[['lines'],['twodig','o'],['inverse'],['calc'],['problems',20],['makecoins',20]]]]},
 {t:'Ενότητα 8',s:'Οι αριθμοί μέχρι το 70 · Πολλαπλασιασμός · Μετρήσεις · Συμμετρία',c:[
  [52,'n','Οι αριθμοί μέχρι το 70',[['big',70],['tensones',70]]],
  [53,'o','Εισαγωγή στον πολλαπλασιασμό','mult'],
  [54,'m','Μέτρηση μεγεθών',[['measure'],['sizes']]],
  [55,'o','Πρόσθεση και αφαίρεση διψήφιων αριθμών (Ι)','twodig','t'],
  [56,'g','Εισαγωγή στη συμμετρία','symmetry'],
  [57,'r','Επαναληπτικό μάθημα',[['big',70],['mult'],['measure'],['twodig','t'],['symmetry'],['tensones',70]]]]},
 {t:'Ενότητα 9',s:'Οι αριθμοί μέχρι το 100 · Χρήμα · Βάρος · Σχήματα',c:[
  [58,'n','Οι αριθμοί μέχρι το 100 – Χρήμα',[['big',100],['money100']]],
  [59,'o','Πολλαπλασιασμός και διαίρεση',[['mult'],['share']]],
  [60,'m','Βάρος','weight'],
  [61,'g','Χαράξεις σχημάτων – Παζλ – Πλακόστρωτο',[['lines'],['shapes'],['symmetry']]],
  [62,'p','Προβλήματα',[['problems',20],['share'],['mult']]],
  [63,'r','Επαναληπτικό μάθημα',[['big',100],['money100'],['share'],['weight'],['twodig','t'],['clock']]]]}];
const CATEN={n:'Numbers',o:'Operations',g:'Geometry',m:'Measurement',p:'Problems',r:'Revision'};
const UNITEN=[['Unit 1','Numbers up to 5 · Space and shapes'],['Unit 2','Adding and splitting numbers up to 5'],['Unit 3','Numbers up to 20 · Sums up to 10 · Coins'],['Unit 4','Subtraction · Drawing lines · Patterns'],
  ['Unit 5','Numbers up to 50 · Tens and ones · Grid paper'],['Unit 6','Tens and ones · Geometric shapes · Time'],['Unit 7','Addition and subtraction · Lines, puzzles and mosaics'],['Unit 8','Numbers up to 70 · Multiplication · Measuring · Symmetry'],['Unit 9','Numbers up to 100 · Money · Weight · Shapes']];
const CHEN={1:'Orientation in space',2:'Geometric shapes',3:'Comparing and estimating amounts',4:'The numbers from 1 to 5',
  5:'Counting, reading and writing numbers (I)',6:'Counting, reading and writing numbers (II)',7:'Adding and splitting numbers up to 5 (I)',8:'Revision',
  9:'Comparing sizes',10:'The numbers from 6 to 10 (I)',11:'The numbers from 6 to 10 (II)',12:'Comparing numbers – the signs =, > and <',
  13:'Adding and splitting numbers up to 5 (II)',14:'Writing addition with symbols',15:'Problems',16:'Revision',17:'The numbers from 10 to 20',
  18:'Sums up to 10',19:'Ordinal numbers – doubles',20:'Coins up to 10',21:'Splitting numbers from 6 to 10',22:'Problems',23:'Revision',
  25:'The numbers up to 50',26:'Drawing lines',27:'Patterns',28:'Subtraction: taking away a small number',29:'Telling «+» and «−» apart',
  30:'Subtraction: taking away a large number',31:'The complement (making 10)',32:'Revision',
  33:'Organising collections',34:'Tens and ones (I)',35:'Sums with many numbers',36:'Moving on grid paper',37:'Problems',38:'Revision',
  39:'Tens and ones (II)',40:'Geometric shapes',41:'Time',42:'Adding across ten',43:'Subtracting across ten',44:'Revision',
  45:'Lines, puzzles and mosaics',46:'Adding and subtracting two-digit and one-digit numbers',47:'Addition and subtraction undo each other',48:'Calculations',49:'Addition and subtraction',50:'Problems',51:'Revision',
  52:'The numbers up to 70',53:'Introduction to multiplication',54:'Measuring sizes',55:'Adding and subtracting two-digit numbers (I)',56:'Introduction to symmetry',57:'Revision',
  58:'The numbers up to 100 – Money',59:'Multiplication and division',60:'Weight',61:'Drawing shapes – puzzles – tiling',62:'Problems',63:'Revision'};
const chT=c=>EN()?CHEN[c[0]]:c[2];
const mathAll=()=>[].concat(...UNITS.map(u=>u.c)),langAll=()=>[].concat(...LLESSONS.map(x=>x.ls));
const launchMath=c=>{const mix=Array.isArray(c[3])?c[3]:null;start(mix?'mix':c[3],{ch:c[0],t:chT(c),l:c[4],mix})};
const launchLang=l=>start('mix',{ch:l.id,t:tr(l.t[0],l.t[1]),mix:l.mix,lang:1});
// highlight the next unfinished lesson and scroll to it (or back to the one just played)
function markNext(ch,nx,id){const n=nx&&$('ch'+id(nx));if(n)n.classList.add('next');const el=(ch&&$('ch'+ch))||n;if(el)el.scrollIntoView({block:'center'});else scrollTo(0,0)}
// "carry on" buttons on the home screen
function renderCont(){
  const l=langAll().find(x=>!S.done[x.id]),m=mathAll().find(c=>!S.done[c[0]]);
  $('cont').innerHTML=(l?`<button id="contL">📗<span><b>${tr('Συνέχισε: Γλώσσα','Carry on: Reading')}</b><span>${tr(l.t[0],l.t[1])}</span></span><span class="go">▶</span></button>`:'')+
    (m?`<button id="contM">📘<span><b>${tr('Συνέχισε: Μαθηματικά','Carry on: Maths')}</b><span>${m[0]}. ${chT(m)}</span></span><span class="go">▶</span></button>`:'');
  if(l)$('contL').onclick=()=>launchLang(l);if(m)$('contM').onclick=()=>launchMath(m);
}
function openMap(ch){
  $('finish').hidden=true;$('home').hidden=true;$('hub').hidden=true;$('game').hidden=false;hush()
  $('gtitle').textContent=tr('Το βιβλίο των Μαθηματικών','My maths book');G={name:'map',o:{},round:0,total:0,earned:0};busy=false;drawDots();
  const all=[].concat(...UNITS.map(u=>u.c)),done=all.filter(c=>S.done[c[0]]).length;
  stage().innerHTML=`<p class="counter">${tr(`Μαθηματικά Α΄ Δημοτικού · ⭐ ${done} από ${all.length} κεφάλαια`,`Maths, Grade 1 · ⭐ ${done} of ${all.length} chapters`)}</p>
   <div class="legend">${Object.keys(CAT).map(k=>[k,CAT[k]]).map(([k,[n,c]])=>`<span><i class="${k==='r'?'rev':''}" style="--k:${c}"></i>${EN()?CATEN[k]:n}</span>`).join('')}</div>
   ${pbar(done,all.length)}
   ${UNITS.map((u,ui)=>`${ui===0?`<h2 class="sect">${tr('Α΄ Περίοδος','First period')}</h2>`:''}${u.per?`<h2 class="sect">${tr(u.per[0],u.per[1])}</h2>`:''}${unitBox(ui,MUIC[ui],EN()?UNITEN[ui][0]:u.t,EN()?UNITEN[ui][1]:u.s,u.c.map(c=>card(c[0],c[0],0,c[1]==='r',CAT[c[1]][1],chPic(c),chT(c))).join('')+testCards('m',ui))}`).join('')}`;
  cardTaps(id=>/^T[LM]/.test(id)?goTest(id,'m'):launchMath(all.find(x=>x[0]==id)));schoolMark('m',ch);
  markNext(ch,all.find(c=>!S.done[c[0]]),c=>c[0]);
}
/* ================= The workbooks (extra units; the books and games above stay as they are) ================= */
/* workbook mode: the child writes the answer on a keypad instead of picking it */
const KEYW=['letter','syl','join','missw','firstl','lastl'];let ABC='αβγδεζηθικλμνξοπρστυφχψω';
function writeIn(box,ans,ok){
  if(!(G&&G.o&&G.o.write)||!box)return;
  const opts=[...box.querySelectorAll('[data-v],[data-n]')],vals=opts.map(b=>b.dataset.v!==undefined?b.dataset.v:b.dataset.n);
  // the keypad only replaces buttons that really show the numbers (not pictures that are numbered inside, like 'which side has more?')
  const shown=opts.every((b,j)=>(b.textContent||'').replace(/\s/g,'')===vals[j]);
  const num=vals.length>1&&shown&&vals.every(v=>/^\d{1,3}$/.test(v)),i=vals.indexOf(String(ans));
  if(i<0||!(num||(KEYW.indexOf(G.cur)>=0&&opts.every(b=>b.classList.contains('lett')))))return;
  const target=num?String(ans):plain(String(ans)),max=Math.min(num?3:6,target.length+(num?1:2));
  let keys;
  if(num)keys=['1','2','3','4','5','6','7','8','9','⌫','0','✓'];
  else{const have=plain(lset().join('')+target);keys=[...ABC].filter(c=>have.indexOf(c)>=0).concat(['⌫','✓'])}
  const wrap=document.createElement('div');wrap.className='kpad';
  wrap.innerHTML=`<p class="counter">${num?tr('Γράψε την απάντηση','Write the answer'):tr('Γράψε με τα γράμματα','Write it with the letters')}</p><div class="kout lett" id="kout"></div>
   <div class="keys${num?' kn':''}">${keys.map(k=>`<button data-k="${k}" class="${k==='✓'?'kok':k==='⌫'?'kx':''}" aria-label="${k==='✓'?tr('Έτοιμο','Done'):k==='⌫'?tr('Σβήνω','Delete'):k}">${k}</button>`).join('')}</div>`;
  box.hidden=true;box.parentNode.insertBefore(wrap,box.nextSibling);
  const out=wrap.querySelector('.kout');let typed='',wrong=0;const show=()=>{out.textContent=typed||' '};show();
  wrap.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||busy)return;const k=b.dataset.k;
    if(k==='⌫'){typed=typed.slice(0,-1);show();return}
    if(k!=='✓'){if(typed.length<max){typed+=k;show();tone([500],.05)}return}
    if(!typed)return;
    if(typed===target){out.classList.add('ok');ok(opts[i])}
    else{out.classList.remove('no');void out.offsetWidth;out.classList.add('no');nope();typed='';show();
      // after two tries the choices come back, so nobody gets stuck
      if(++wrong>=2){wrap.parentNode.removeChild(wrap);box.hidden=false;gr(tr('Διάλεξε τη σωστή απάντηση','Choose the right answer'))}else gr(AGAIN[S.lang])}};
  G.solve=()=>{typed=target;wrap.querySelector('[data-k="✓"]').click()};
}

/* trace letters and short words (Το τετράδιο της πρώτης μου γραφής) */
function tracelRound(){
  const set=lset(),nw=G.lvl&&G.lvl.nw,r=G.round;let t,e='',word=false;
  if(nw&&r<3)t=nw;else if(nw&&r<5)t=capL(nw);
  else if(!nw&&r%2===1)t=capL(pick(ALL.filter(x=>x.length===1)));
  else{const ws=words(set).filter(x=>[...x.w].length<=5),mine=nw?ws.filter(x=>plain(x.w).indexOf(nw)>=0):ws,w=(mine.length?mine:ws).length?pick(mine.length?mine:ws):null;
    if(w){t=w.w;e=w.e;word=true}else{const sy=sylls(set).filter(x=>!nw||x.indexOf(nw)>=0);t=sy.length?pick(sy):nw||pick(set)}}
  const one=!word&&t.length<=2&&LNAME[t.toLowerCase()],sayIt=()=>say(one?LNAME[t.toLowerCase()]:t);
  const what=word?tr('τη λέξη','the word'):one?tr('το γράμμα','the letter'):tr('τη συλλαβή','the syllable');
  traceIn(t,`${tr('Γράφω','Write')} ${what} <span class="lett">${t}</span>`,e?`<div class="big-e">${e}</div>`:'',`${tr('Γράφω','Write')} ${what}`,sayIt,tracelRound,
    [tr('Γράψε με το δάχτυλο','Write with your finger')+' '+t,tr(`Πέρασε με το δάχτυλο πάνω από ${what}.`,`Trace over ${what} with your finger.`),tr(`Πέρασε πάνω από όλο ${what}.`,`Trace over all of ${what}.`),tr('Μείνε μέσα στις γραμμές.','Stay inside the lines.')]);
  sayLater(sayIt,1600);
}
/* dictation: hear the word, write it (no picture to help) */
function dictRound(){
  const set=lset(),ws=words(set).filter(x=>[...x.w].length<=6);if(ws.length<1)return joinRound();
  const t=pickWord(set,lnew()),word=[...t.w],extra=shuffle(set.filter(x=>x.length===1&&plain(t.w).indexOf(x)<0)).slice(0,3);let pos=0;
  stage().innerHTML=`<p class="prompt">${tr('Υπαγόρευση: άκου και γράψε τη λέξη','Dictation: listen and write the word')}</p><button class="hear" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">🔊</button>
   <div class="slots" id="slots">${word.map(()=>'<span></span>').join('')}</div>
   <div class="letters">${shuffle(word.concat(extra)).map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div><p class="big-e" id="reveal"></p>`;
  $('hear').onclick=()=>say(t.w);
  const tap=b=>{if(busy||b.classList.contains('used'))return;
    if(b.dataset.c===word[pos]){b.classList.add('used');$('slots').children[pos].textContent=b.dataset.c;pos++;tone([440+pos*40],.08);
      if(pos===word.length){busy=true;$('reveal').textContent=t.e;say(t.w);win(dictRound)}}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope()}};
  stage().querySelector('.letters').onclick=e=>{const b=e.target.closest('button');if(b)tap(b)};
  G.solve=()=>{word.forEach(c=>{const b=[...stage().querySelectorAll('.letters button:not(.used)')].find(x=>x.dataset.c===c);if(b)tap(b)})};
  sayL(t.w,300);
}
/* put the words in order to make the sentence */
function sentbRound(){
  const[s]=G.lvl&&G.lvl.sents?[pick(G.lvl.sents)]:pick(SENT),ws=s.split(' ');let pos=0;
  stage().innerHTML=`<p class="prompt">${tr('Βάζω τις λέξεις στη σωστή σειρά','Put the words in the right order')}</p><button class="hear" id="hear" aria-label="${tr('Άκου','Listen')}">🔊</button>
   <div class="sline lett" id="sline"></div><div class="wtiles lett">${shuffle(ws.map((w,i)=>({w,i}))).map(o=>`<button data-i="${o.i}">${o.w}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(s);
  const tap=b=>{if(busy||b.classList.contains('used'))return;
    if(ws[+b.dataset.i]===ws[pos]){b.classList.add('used');const x=document.createElement('span');x.textContent=ws[pos];$('sline').appendChild(x);pos++;tone([440+pos*40],.08);
      if(pos===ws.length){busy=true;say(s);win(sentbRound)}}
    else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');nope()}};
  stage().querySelector('.wtiles').onclick=e=>{const b=e.target.closest('button');if(b)tap(b)};
  G.solve=()=>{ws.forEach(w=>{const b=[...stage().querySelectorAll('.wtiles button:not(.used)')].find(x=>x.textContent===w);if(b)tap(b)})};
  sayL(s,300);
}
ROUNDS.tracel=tracelRound;ROUNDS.dict=dictRound;ROUNDS.sentb=sentbRound;

/* ================= New tests (from the teacher's worksheets): maths and Greek ================= */
const wsay=w=>sayNat(w);   // words only in the recorded voice, never the robot
// maths: 6 + ? = 10
function make10Round(){
  const a=1+rand(9),h=10-a,left=G.round%2===0,q=tr('Ποιος αριθμός λείπει για να γίνει δέκα;','Which number is missing to make ten?');
  stage().innerHTML=`<p class="prompt">${q}</p>${tenframe(a,0)}
   <div class="seq">${left?`<span>${a}</span><span>+</span><span class="gap" id="gapbox">?</span>`:`<span class="gap" id="gapbox">?</span><span>+</span><span>${h}</span>`}<span>=</span><span>10</span></div>
   <div class="opts c3">${btns(near(left?h:a,0,10))}</div>`;
  const ans=left?h:a;choose('.opts',ans,make10Round,tr(`${NW(a)} και ${NW(h)} κάνουν δέκα`,`${NW(a)} and ${NW(h)} make ten`),fillGap(ans));ask(q);
}
// maths: vertical sums (two or three numbers)
function vaddRound(){
  let ns;if(G.round%3===2){ns=[1+rand(4),1+rand(3),1+rand(3)]}else{const a=1+rand(8);ns=[a,1+rand(9-a)]}
  const n=ns.reduce((x,y)=>x+y,0),q=tr('Κάνω την κάθετη πρόσθεση.','Do the vertical sum.');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="vadd">${ns.map((x,i)=>`<span>${i===ns.length-1?'<b>+</b>':''}${x}</span>`).join('')}<i></i><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(n,0,10))}</div>`;
  choose('.opts',n,vaddRound,tr(ns.map(NW).join(' συν ')+' ίσον '+NW(n),ns.map(NW).join(' plus ')+' equals '+NW(n)),fillGap(n));ask(q);
}
// maths: word problems with pictures
const WPROB=[
 ()=>{const a=2+rand(5),b=2+rand(Math.min(3,9-a));return{e:['🚗','🚗'],ns:[a,b],t:tr(`Ο Νίκος έχει ${a} αυτοκινητάκια. Ο παππούς του χαρίζει άλλα ${b}. Πόσα αυτοκινητάκια έχει τώρα ο Νίκος;`,`Nick has ${a} toy cars. Grandpa gives him ${b} more. How many toy cars does Nick have now?`),s:tr(`Ο Νίκος έχει ${NW(a)} αυτοκινητάκια. Ο παππούς του χαρίζει άλλα ${NW(b)}. Πόσα αυτοκινητάκια έχει τώρα ο Νίκος;`,null)}},
 ()=>{const a=2+rand(3),b=2+rand(2),c=2+rand(2);return{e:['🍎','🍌','🍓'],ns:[a,b,c],t:tr(`Η Μαρία βάζει στο καλάθι ${a} μήλα, ${b} μπανάνες και ${c} φράουλες. Πόσα φρούτα έβαλε η Μαρία στο καλάθι;`,`Maria puts ${a} apples, ${b} bananas and ${c} strawberries in her basket. How many pieces of fruit are in the basket?`),s:tr(`Η Μαρία βάζει στο καλάθι ${NW(a)} μήλα, ${NWF(b)} μπανάνες και ${NWF(c)} φράουλες. Πόσα φρούτα έβαλε η Μαρία στο καλάθι;`,null)}},
 ()=>{const a=2+rand(4),b=2+rand(Math.min(4,9-a));return{e:['🍪','🍪'],ns:[a,b],t:tr(`Στο ένα βάζο έχει ${a} μπισκότα και στο άλλο ${b}. Πόσα μπισκότα έχουν και τα δύο βάζα;`,`One jar has ${a} cookies and the other has ${b}. How many cookies are in both jars?`),s:tr(`Στο ένα βάζο έχει ${NW(a)} μπισκότα και στο άλλο ${NW(b)}. Πόσα μπισκότα έχουν και τα δύο βάζα;`,null)}},
 ()=>{const a=2+rand(4);return{e:['🐦','🐦','🐦'],ns:[a,1,1],t:tr(`Στο κλαδί κάθονται ${a} πουλάκια. Έρχεται άλλο ένα. Έπειτα έρχεται ακόμα ένα. Πόσα πουλάκια είναι τώρα στο κλαδί;`,`${a} little birds sit on a branch. One more comes. Then one more comes. How many birds are on the branch now?`),s:tr(`Στο κλαδί κάθονται ${NW(a)} πουλάκια. Έρχεται άλλο ένα. Έπειτα έρχεται ακόμα ένα. Πόσα πουλάκια είναι τώρα στο κλαδί;`,null)}},
 ()=>{const a=2+rand(4),b=2+rand(Math.min(4,9-a));return{e:['🐄','🐷'],ns:[a,b],t:tr(`Σε μια φάρμα υπάρχουν ${a} αγελάδες και ${b} γουρουνάκια. Πόσα ζώα είναι όλα μαζί;`,`On a farm there are ${a} cows and ${b} pigs. How many animals are there altogether?`),s:tr(`Σε μια φάρμα υπάρχουν ${NWF(a)} αγελάδες και ${NW(b)} γουρουνάκια. Πόσα ζώα είναι όλα μαζί;`,null)}}];
function wprobRound(){
  const P=WPROB[G.round%WPROB.length](),n=P.ns.reduce((x,y)=>x+y,0);
  stage().innerHTML=`<p class="story wq">${P.t.replace(/(\d+)/g,'<b>$1</b>')}</p>
   <div class="sum">${P.ns.map((x,i)=>grp(x,P.e[i])).join('<b>+</b>')}</div>
   <div class="seq">${P.ns.map(x=>`<span>${x}</span>`).join('<span>+</span>')}<span>=</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c3">${btns(near(n,1,12))}</div>`;
  choose('.opts',n,wprobRound,tr(P.ns.map(NW).join(' συν ')+' ίσον '+NW(n),P.ns.map(NW).join(' plus ')+' equals '+NW(n)),fillGap(n));
  ask(P.s||P.t);
}
// Greek: which word has the letter?
const HASL={θ:{y:['Θάσος','όρθιος','Θανάσης','μαθαίνω','θεατής','σπίθα','παραμύθι','καλάθι','κιθάρα','θάλασσα'],n:['πινέλο','κερί','σοκολάτα','ποτό','κότα','σάκος','νότα','λάσο','πίνακας','τόπι']},
 στ:{y:['σταγόνα','Στάθης','λάστιχο','αστείο','Στέλλα','στεφάνι','αστέρι','στόμα'],n:['κορίτσι','κατσίκι','τσάντα','σοκάκι','πατάτα','κότα']},
 ο:{y:['ποτό','κόκαλο','σοκάκι','τόπι','κότα','σάκος','νότα','σόλα'],n:['πίτα','μύτη','νίκη','πάπια','λάμα','ψάρι']}};
function haslRound(){
  const k=(G.lvl&&G.lvl.k)||'θ',L=HASL[k],w=pick(L.y),opts=shuffle([w,...shuffle(L.n).slice(0,2)]),nm=LNAME[k]||k;
  const q=k==='στ'?tr('Ποια λέξη έχει το στ, όπως στόμα;','Which word has στ?'):tr(`Ποια λέξη έχει το ${nm};`,`Which word has ${k}?`);
  stage().innerHTML=`<p class="prompt">${tr('Ποια λέξη έχει το','Which word has')} <span class="lett tk">${k}</span>;</p>
   <div class="opts c1">${opts.map(x=>`<button class="pic lett wordb" data-v="${x}">${x.replace(new RegExp(k,'gi'),m=>`<u>${m}</u>`)}</button>`).join('')}</div>`;
  stage().querySelectorAll('.wordb u').forEach(u=>{u.outerHTML=u.textContent});
  choose('.opts',w,haslRound,null,b=>{b.innerHTML=w.replace(new RegExp(k,'gi'),m=>`<span class="trk">${m}</span>`);wsay(w)});ask(q);
}
// Greek: which syllable is missing? (with a picture)
const MSYL=[['κα','λά','θι','🧺'],['κο','λο','κύ','θα','🎃'],['κι','θά','ρα','🎸'],['θέ','α','τρο','🎭'],['α','στέ','ρι','⭐'],['στό','μα','👄'],['κά','στα','νο','🌰'],['σπί','τι','🏠'],['πε','πό','νι','🍈'],['πε','ρι','στέ','ρι','🕊️'],['κό','τα','🐔'],['τό','πι','🏐'],['πά','πι','α','🦆'],['μπά','λα','⚽']];
const SIB=x=>{if(!/[αεοιάέόί]$/.test(x)){const all=[...new Set([].concat(...MSYL.map(m=>m.slice(0,-1))))].filter(y=>y!==x&&/[άέόίύ]/.test(y)===/[άέόίύ]/.test(x));return shuffle(all).slice(0,2)}const v=['α','ε','ο','ι','ά','έ','ό','ί'],c=x.replace(/[αεοιάέόί]$/,''),acc=/[άέόί]$/.test(x),vs=acc?['ά','έ','ό','ί']:['α','ε','ο','ι'];return shuffle(vs.map(y=>c+y).filter(y=>y!==x)).slice(0,2)};
function msylRound(){
  const it=pick((G.lvl&&G.lvl.items)?MSYL.filter(m=>G.lvl.items.indexOf(m.slice(0,-1).join(''))>=0):MSYL),e=it[it.length-1],sy=it.slice(0,-1),word=sy.join(''),gi=sy.length>2?1+rand(sy.length-1):rand(sy.length),ans=sy[gi];
  const q=tr('Ποια συλλαβή λείπει;','Which syllable is missing?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="big-e" id="hear">${e}</div>
   <div class="seq lett">${sy.map((x,i)=>i===gi?'<span class="gap" id="gapbox">?</span>':`<span>${x}</span>`).join('')}</div>
   <div class="opts c3">${shuffle([ans,...SIB(ans)]).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>wsay(word);
  choose('.opts',ans,msylRound,null,()=>{fillGap(ans)();wsay(word)});ask(q);
}
// Greek: write it in small letters
const LOWER=[['σπαθί','σπάθι','σπαθι'],['σπίτι','σπιτί','σπιτι'],['θάρρος','θαρρός','θαρρος'],['σκαθάρι','σκάθαρι','σκαθαρι'],['θάλασσα','θαλάσσα','θαλασσα'],['κιθάρα','κίθαρα','κιθαρα'],['θέατρο','θεάτρο','θεατρο'],['καθαρός','καθάρος','καθαρος'],['μαθητής','μάθητης','μαθητης'],['ιστορία','ιστόρια','ιστορια']];
function lowerRound(){
  const it=pick(LOWER),w=it[0],q=tr('Ποια λέξη είναι σωστή με μικρά γράμματα;','Which is right in small letters?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="target lett">${w.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}</div>
   <div class="opts c1">${shuffle(it).map(x=>`<button class="pic lett wordb" data-v="${x}">${x}</button>`).join('')}</div>
   <p class="counter">${tr('Πρόσεξε και τον τόνο!','Mind the accent!')}</p>`;
  choose('.opts',w,lowerRound,null,()=>wsay(w));ask(q);
}
// Greek: what does the picture show?
const PWORD=[['πάπια','🦆'],['πεπόνι','🍈'],['μπάλα','⚽'],['πένα','🖊️'],['κούπα','☕'],['κότα','🐔'],['τόπι','🏐'],['σπίτι','🏠'],['κιθάρα','🎸'],['καλάθι','🧺'],['αστέρι','⭐'],['κολοκύθα','🎃'],['ποτήρι','🥛'],['πατάτα','🥔']];
function pwordRound(){
  const it=pick(PWORD),w=it[0],o=shuffle(PWORD.filter(x=>x[0]!==w)).slice(0,2).map(x=>x[0]),q=tr('Τι δείχνει η εικόνα;','What does the picture show?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="big-e" id="hear">${it[1]}</div>
   <div class="opts c1">${shuffle([w,...o]).map(x=>`<button class="pic lett wordb" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>wsay(w);
  choose('.opts',w,pwordRound,null,()=>wsay(w));ask(q);
}
ROUNDS.make10=make10Round;ROUNDS.vadd=vaddRound;ROUNDS.wprob=wprobRound;ROUNDS.hasl=haslRound;ROUNDS.msyl=msylRound;ROUNDS.lower=lowerRound;ROUNDS.pword=pwordRound;
Object.assign(GICON,{make10:'🔟',vadd:'➕',wprob:'📝',hasl:'🔍',msyl:'🧩',lower:'🔤',pword:'👀'});
KEYW.push('msyl','lower','pword');
Object.assign(TEN,{make10:['Make ten','Find the missing number'],vadd:['Vertical sums','Add in columns'],wprob:['Picture problems','Read and add'],hasl:['Find the letter','Which word has it?'],msyl:['Missing syllable','Which syllable is missing?'],lower:['Small letters','Write it in small letters'],pword:['What is it?','Name the picture']});
if(typeof TITLES!=='undefined')Object.assign(TITLES,{make10:'Συμπληρώνω το 10',vadd:'Κάθετες προσθέσεις',wprob:'Προβλήματα',hasl:'Βρίσκω το γράμμα',msyl:'Η συλλαβή που λείπει',lower:'Μικρά γράμματα',pword:'Τι δείχνει η εικόνα;'});


// maths: the 60 sums of the worksheet "Προσθέσεις μέσα στη 10άδα", in order, with a stopwatch
const FADD=[[3,5],[2,8],[7,2],[0,9],[4,6],[1,7],[5,5],[8,2],[6,4],[10,0],[9,1],[3,6],[7,3],[2,5],[4,4],[1,9],[8,1],[6,3],[0,8],[10,0],
 [2,6],[1,8],[4,3],[7,2],[5,5],[0,9],[3,7],[6,4],[10,0],[9,1],[2,4],[8,2],[5,3],[1,7],[6,1],[4,6],[0,10],[3,5],[9,0],[7,3],
 [3,4],[7,2],[1,9],[5,5],[0,8],[2,6],[4,3],[10,1],[6,2],[9,0],[1,3],[8,2],[7,1],[4,6],[0,10],[5,4],[2,8],[3,7],[9,1],[6,3]];
const clk=()=>{const t=Math.max(0,Math.round((Date.now()-(G.t0||Date.now()))/1000));return `⏱ ${t/60|0}:${String(t%60).padStart(2,'0')}`};
setInterval(()=>{const c=document.getElementById('fclock');if(c)c.textContent=clk()},500);
function faddRound(){
  const col=(G.lvl&&G.lvl.col!=null)?G.lvl.col:rand(3);if(G.round===0||!G.t0)G.t0=Date.now();
  const [a,b]=FADD[col*20+G.round%20],n=a+b,q=tr('Πόσα κάνουν μαζί;','How many altogether?');
  stage().innerHTML=`<p class="counter" id="fclock">${clk()}</p><p class="prompt">${q}</p>
   <div class="seq big">${`<span>${a}</span><span>+</span><span>${b}</span><span>=</span><span class="gap" id="gapbox">?</span>`}</div>
   <div class="opts c3">${btns(near(n,0,11))}</div>`;
  choose('.opts',n,faddRound,tr(`${NW(a)} και ${NW(b)} κάνουν ${NW(n)}`,`${NW(a)} and ${NW(b)} make ${NW(n)}`),fillGap(n));ask(q);
}
// Greek: the articles ο, η, το
const ARTP=[['η','σοκολάτα','🍫'],['το','καρότο','🥕'],['ο','ιπποπόταμος','🦛'],['το','μήλο','🍎'],['η','μπανάνα','🍌'],['ο','σάκος','💰'],
 ['ο','καναπές','🛋️'],['η','πατάτα','🥔'],['το','πινέλο','🖌️'],['ο','ανανάς','🍍'],['το','λεμόνι','🍋'],['ο','αετός','🦅'],['το','καπέλο','👒'],
 ['ο','κήπος','🏡'],['το','λάχανο','🥬'],['η','κότα','🐔'],['η','πάπια','🦆'],['το','σπίτι','🏠'],['η','κιθάρα','🎸'],['το','αστέρι','⭐'],['η','γάτα','🐱'],['το','ψάρι','🐟']];
const ARTW=[['ο','σάκος'],['η','κασετίνα'],['ο','Λάκης'],['η','μασέλα'],['η','Αλέκα'],['ο','πελεκάνος'],['η','Σάσα'],['η','ποσότητα'],['ο','Τάσος'],['η','Νίκη'],['το','τόπι'],['το','ποτό'],['ο','κήπος'],['το','λάχανο'],['η','πατάτα']];
function arthroRound(){
  const m=(G.lvl&&G.lvl.m)||'p',L=m==='w'?ARTW:ARTP;let it=pick(L);if(G.lastArt===it[1])it=pick(L);G.lastArt=it[1];
  const [ar,w,e]=it,q=tr('Ποιο άρθρο ταιριάζει;','Which article fits?');
  stage().innerHTML=`<p class="prompt">${q}</p>${e?`<div class="big-e" id="hear">${e}</div>`:''}
   <div class="seq lett"><span class="gap" id="gapbox">?</span>${m==='o'?'':`<span>${w}</span>`}</div>
   <div class="opts c3">${['ο','η','το'].map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  if(e)$('hear').onclick=()=>wsay(m==='o'?w:ar+' '+w);
  choose('.opts',ar,arthroRound,null,()=>{fillGap(ar)();if(m==='o')stage().querySelector('.seq').insertAdjacentHTML('beforeend',`<span>${w}</span>`);wsay(ar+' '+w)});ask(q);
}
ROUNDS.fadd=faddRound;ROUNDS.arthro=arthroRound;Object.assign(GICON,{fadd:'⏱️',arthro:'📰'});
Object.assign(TEN,{fadd:['Quick sums','Sums up to 10'],arthro:['Articles','ο, η, το']});Object.assign(TITLES,{fadd:'Γρήγορες προσθέσεις',arthro:'Άρθρα ο, η, το'});

// Greek, workbook part B (units 5-6): which letters are missing? (ει/ι/η, αι/ε, οι, μπ/ντ, τσ/στ, γκ/γγ, τζ/τσ, ευ, αυ)
const FG={
 ει:{o:['ει','ι','η'],w:[['γραφείο','ει'],['κλειδί','ει','🔑'],['κροκόδειλος','ει','🐊'],['δίνει','ει'],['είναι','εί'],['μένει','ει'],['παίζει','ει'],['γαβγίζει','ει','🐶'],['γρυλίζει','ει'],['πειρατής','ει','🏴‍☠️']]},
 αι:{o:['αι','ε','ει'],w:[['καινούριος','αι'],['παιχνίδια','αι','🧸'],['παιδιά','αι','🧒'],['παίζω','αί'],['αίνιγμα','αί'],['ονομάζομαι','αι'],['κρύβονται','αι'],['γλείφεται','αι'],['μαχαίρι','αί','🔪'],['κερασάκι','ε','🍒']]},
 οι:{o:['οι','ι','η'],w:[['οικόπεδο','οι'],['πίθηκοι','οι','🐒'],['λύκοι','οι','🐺'],['σκύλοι','οι','🐕'],['φίλοι','οι'],['τοίχος','οί','🧱'],['ποιος','οι'],['λαγοί','οί','🐇'],['κοιμάμαι','οι','😴']]},
 μπ:{o:['μπ','ντ','γκ'],w:[['μπάλα','μπ','⚽'],['μπλε','μπ','🔵'],['τραμπάλα','μπ'],['μπανάνα','μπ','🍌'],['λάμπα','μπ','💡'],['μπαούλο','μπ','🧳'],['ντουλάπα','ντ'],['μανταλάκι','ντ'],['παντελόνι','ντ','👖'],['ντομάτα','ντ','🍅'],['δέντρο','ντ','🌳'],['ελέφαντας','ντ','🐘'],['κοντό','ντ']]},
 τσ:{o:['τσ','στ','τζ'],w:[['τσατσάρα','τσ'],['κατσαβίδι','τσ','🪛'],['βούρτσα','τσ'],['βότσαλα','τσ'],['παπούτσι','τσ','👞'],['τσάντα','τσ','👜'],['πίτσα','τσ','🍕'],['λάστιχο','στ'],['κάστανα','στ','🌰'],['στιλό','στ','🖊️'],['κάστρο','στ','🏰'],['αστείο','στ'],['ποτιστήρι','στ']]},
 γκ:{o:['γκ','γγ','κ'],w:[['πιγκουίνος','γκ','🐧'],['γκρίζα','γκ'],['μαγκούρα','γκ'],['σαλιγκάρι','γκ','🐌'],['αγκάθια','γκ','🌵'],['φεγγάρι','γγ','🌙'],['στρογγυλό','γγ'],['φέγγει','γγ'],['Αγγελική','γγ'],['άγγελος','γγ','👼']]},
 τζ:{o:['τζ','τσ','στ'],w:[['τζίτζικας','τζ','🦗'],['τζάκι','τζ','🔥'],['τζάμι','τζ','🪟'],['φλιτζάνι','τζ','☕'],['νεραντζιά','τζ'],['μελιτζάνα','τζ','🍆'],['φραντζόλα','τζ','🍞'],['σουτζουκάκια','τζ'],['παστίτσιο','τσ'],['πίτσα','τσ','🍕']]},
 ευ:{o:['ευ','εφ','εβ'],w:[['ευχή','ευ'],['Δευτέρα','ευ'],['Παρασκευή','ευ'],['απόγευμα','ευ'],['πεύκο','εύ','🌲'],['χορεύω','εύ','💃'],['αλεύρι','εύ'],['ευρώ','ευ','💶'],['ψεύτης','εύ'],['χορευτής','ευ']]},
 αυ:{o:['αυ','αφ','αβ'],w:[['αυλή','αυ'],['αυτί','αυ','👂'],['ναυαγός','αυ'],['ταυτότητα','αυ','🪪'],['κεραυνός','αυ','⚡'],['ναύτης','αύ'],['πύραυλος','αυ','🚀'],['αυτοκίνητο','αυ','🚗'],['θησαυρός','αυ','💎'],['ταύρος','αύ','🐂']]}};
const ACCL={α:'ά',ε:'έ',η:'ή',ι:'ί',ο:'ό',υ:'ύ',ω:'ώ',Α:'Ά',Ε:'Έ',Ι:'Ί',Ο:'Ό'};
const accLast=x=>{const a=[...x];for(let i=a.length-1;i>=0;i--)if(ACCL[a[i]]){a[i]=ACCL[a[i]];break}return a.join('')};
function fillgRound(){
  const keys=(G.lvl&&G.lvl.g)||['ει'],k=pick(keys),D=FG[k];let it=pick(D.w);if(G.lastFg===it[0])it=pick(D.w);G.lastFg=it[0];
  let [w,t,e]=it,i=w.indexOf(t);if(i<0){t=accLast(t);i=w.indexOf(t)}const ac=/[άέήίόύώΆΈΊΌ]/.test(t),cap=t[0]!==t[0].toLowerCase();
  let opts=D.o.map(o=>ac?accLast(o):o).map(o=>cap?o[0].toUpperCase()+o.slice(1):o);
  if(opts.indexOf(t)<0)opts=[t,...opts.slice(0,2)];
  const q=tr('Ποια γράμματα λείπουν;','Which letters are missing?');
  stage().innerHTML=`<p class="prompt">${q}</p>${e?`<div class="big-e" id="hear">${e}</div>`:''}
   <div class="seq lett"><span>${w.slice(0,i)||'&nbsp;'}</span><span class="gap" id="gapbox">?</span><span>${w.slice(i+t.length)||'&nbsp;'}</span></div>
   <div class="opts c3">${shuffle(opts).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  stage().querySelectorAll('.seq span').forEach(x=>{if(x.innerHTML==='&nbsp;')x.remove()});
  if(e)$('hear').onclick=()=>wsay(w);
  choose('.opts',t,fillgRound,null,()=>{fillGap(t)();wsay(w)});ask(q);
}
// ευ / αυ: do we hear εφ or εβ (αφ or αβ)?
const EVS={ευ:{f:['ευχή','πεύκο','ψεύτης','Δευτέρα','Παρασκευή'],b:['απόγευμα','χορεύω','αλεύρι','χορευτής','ευρώ']},
 αυ:{f:['αυτί','καυσαέριο','ταυτότητα','ναύτης','αυτοκίνητο'],b:['αυλή','ναυαγός','κεραυνός','πύραυλος','θησαυρός']}};
function evsRound(){
  const k=(G.lvl&&G.lvl.k)||'ευ',D=EVS[k],fb=pick(['f','b']),w=pick(D[fb]),v=k[0],ans=v+(fb==='f'?'φ':'β');
  const q=`Στη λέξη ${w}, ακούμε ${v}φ ή ${v}β;`;
  stage().innerHTML=`<p class="prompt">${tr('Τι ακούμε;','What do we hear?')}</p><div class="target lett" id="hear">${w.replace(new RegExp(k+'|'+accLast(k)),m=>`<span class="tk">${m}</span>`)}</div>
   <div class="opts c2">${[v+'φ',v+'β'].map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>wsay(w);
  choose('.opts',ans,evsRound,null,()=>wsay(w));ask(q);
}
// Οι οι: one and many (ο σκίουρος → οι σκίουροι)
const PLUR=['κροκόδειλος','σκίουρος','ξυλουργός','ποντικός','γεωργός','αστακός','βοσκός','κύκνος','μουσικός','αετός','γλάρος','σκύλος','βάτραχος','πίθηκος','λύκος','λαγός'];
function plurRound(){
  let w=pick(PLUR);if(G.lastPl===w)w=pick(PLUR);G.lastPl=w;
  const pl=w.replace(/ος$/,'οι').replace(/ός$/,'οί'),b1=w,b2=w.replace(/ος$/,'ες').replace(/ός$/,'ές'),q=tr('Πώς το λέμε για πολλούς;','How do we say it for many?');
  stage().innerHTML=`<p class="prompt">${q}</p><div class="target lett" id="hear">ο ${w}</div>
   <div class="seq lett"><span>οι</span><span class="gap" id="gapbox">?</span></div>
   <div class="opts c1">${shuffle([pl,b1,b2]).map(x=>`<button class="pic lett wordb" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>wsay('ο '+w);
  choose('.opts',pl,plurRound,null,()=>{fillGap(pl)();wsay('οι '+pl)});ask(q);
}
ROUNDS.fillg=fillgRound;ROUNDS.evs=evsRound;ROUNDS.plur=plurRound;Object.assign(GICON,{fillg:'🧩',evs:'👂',plur:'👥'});
Object.assign(TEN,{fillg:['Missing letters','Which letters are missing?'],evs:['What do we hear?','εφ or εβ?'],plur:['One and many','ο → οι']});Object.assign(TITLES,{fillg:'Ποια γράμματα λείπουν;',evs:'Τι ακούμε;',plur:'Ένας και πολλοί'});

/* the four workbook maps */
const cmix=c=>Array.isArray(c[3])?c[3]:[[c[3],c[4]]];
const langLessons=(mk,xmk,rmk)=>LUNITS.map((u,ui)=>{let set=[];LUNITS.slice(0,ui).forEach(v=>{set=set.concat(v.L||[])});const ls=[];
  (u.L||[]).forEach(x=>{set=set.concat([x]);ls.push(Object.assign({pic:LPIC(x)},mk(x,{set:set.slice(),nw:x})))});
  (u.X||[]).forEach(X=>{const l=xmk(X);if(l)ls.push(l)});
  const rv=rmk(u,{set:set.length?set.slice():ALL});if(rv)ls.push(rv);
  return{ic:LUIC[ui],h:tr('Ενότητα','Unit')+' '+(ui+1),p:tr(u.t,u.e),ls}});
const WB={
 wl:{t:['Τετράδιο Εργασιών Γλώσσας','Reading workbook'],n:['ασκήσεις','exercises'],units:()=>{let n=0;const id=()=>(EN()?'WLE':'WL')+(++n);
   return langLessons((x,lv)=>({id:id(),b:capL(x)+' '+x,t:x.length>1?[`Γράφω το ${x}`,`Writing ${x}`]:[`Γράφω το ${capL(x)} ${x}`,`Writing ${capL(x)} ${x}`],o:{write:1,mix:[['missw',lv],['dict',lv],['firstl',lv],['join',lv],['letter',lv],['spellw',lv],['dict',lv],['missw',lv],['dictx',lv],['pairs2',lv]]}}),
    ([a,el,en])=>({id:id(),b:'✎',t:[el,en],o:{write:1,mix:[[a,{set:ALL}],['dict',{set:ALL}],['sentb',{set:ALL}]]}}),
    (u,rv)=>({id:id(),rev:1,b:'★',t:['Επανάληψη','Revision'],o:{write:1,mix:u.L?[['dict',rv],['missw',rv],['firstl',rv],['spellw',rv],['dictx',rv],['pairs2',rv]]:[['sentb',{set:ALL}],['dict',{set:ALL}],['punct',{set:ALL}],['accent',{set:ALL}],['dictx',{set:ALL}]]}}))}},
 wh:{t:['Το τετράδιο της πρώτης μου γραφής','My first writing book'],n:['σελίδες','pages'],units:()=>{let n=0;const id=()=>(EN()?'WHE':'WH')+(++n);
   return langLessons((x,lv)=>({id:id(),b:capL(x)+' '+x,t:x.length>1?[`Γράφω το ${x}`,`Writing ${x}`]:[`Γράφω το ${capL(x)} ${x}`,`Writing ${capL(x)} ${x}`],o:{mix:x.length===1?[['ductus',lv],['lines3',lv],['ductus',lv],['tracel',lv]]:[['tracel',lv]]}}),
    ()=>null,(u)=>u.L?null:{id:id(),b:'✎',t:['Γράφω λέξεις και κεφαλαία','Writing words and capitals'],o:{mix:[['tracel',{set:ALL}],['ductus',{set:ALL}]]}})}},
 wm:{t:['Τετράδιο Εργασιών Μαθηματικών','Maths workbook'],n:['κεφάλαια','chapters'],units:()=>UNITS.map((u,ui)=>({ic:MUIC[ui],per:u.per,h:EN()?UNITEN[ui][0]:u.t,p:EN()?UNITEN[ui][1]:u.s,
   ls:u.c.map(c=>({pic:chPic(c),id:'W'+c[0],b:c[0],k:CAT[c[1]][1],rev:c[1]==='r',t:[chT(c),chT(c)],num:1,o:{write:1,mix:cmix(c)}}))}))},
 wp:{t:['Φύλλα επανάληψης Μαθηματικών','Maths revision sheets'],n:['φύλλα','sheets'],units:()=>UNITS.map((u,ui)=>{const cs=u.c.filter(c=>c[1]!=='r'),h=Math.ceil(cs.length/2),mx=a=>[].concat(...a.map(cmix));
   return{ic:MUIC[ui],per:u.per,h:EN()?UNITEN[ui][0]:u.t,p:EN()?UNITEN[ui][1]:u.s,ls:[
    {pic:'📝',id:'P'+ui+'a',b:'1',k:'#4A90C8',t:[`Φύλλο εργασίας 1 · κεφ. ${cs[0][0]}–${cs[h-1][0]}`,`Worksheet 1 · ch. ${cs[0][0]}–${cs[h-1][0]}`],o:{mix:mx(cs.slice(0,h))}},
    {pic:'📝',id:'P'+ui+'b',b:'2',k:'#4A90C8',t:[`Φύλλο εργασίας 2 · κεφ. ${cs[h][0]}–${cs[cs.length-1][0]}`,`Worksheet 2 · ch. ${cs[h][0]}–${cs[cs.length-1][0]}`],o:{mix:mx(cs.slice(h))}},
    {pic:'🏅',id:'P'+ui+'t',b:'✓',rev:1,k:'#5BAE6B',t:['Τεστ ενότητας (10 ερωτήσεις, γράφω την απάντηση)','Unit test (10 questions, write the answer)'],o:{mix:mx(cs),write:1,total:10}}]}})},
 tl:{t:['Τεστ Γλώσσας','Reading tests'],n:['τεστ','tests'],units:()=>[
   {ic:'📖',h:'Ο ο · Ι ι · Στ στ',p:'Διαβάζω, βρίσκω, συμπληρώνω',ls:[
    {pic:'📝',id:'TL1',b:'1',k:'#4A90C8',t:['Ο ο: Διαβάζω προτάσεις','Ο ο: reading sentences'],o:{mix:[['sentb',{sents:['Τάσο, πέτα το τόπι.','Ο σάκος έχει πάπιες;','Όχι, έχει κότες!','Ο σάκος έχει κότες.']}],['hasl',{k:'ο'}],['pword']],total:8}},
    {pic:'📝',id:'TL2',b:'2',k:'#4A90C8',t:['Ι ι και Στ στ','Ι ι and Στ στ'],o:{mix:[['hasl',{k:'στ'}],['msyl',{items:['αστέρι','στόμα','κάστανο','περιστέρι','σπίτι','πεπόνι']}],['join',{set:ALL,nw:'σ'}]],total:8}}]},
   {ic:'🎭',h:'Θ θ',p:'Το θέατρο σκιών',ls:[
    {pic:'📝',id:'TL3',b:'3',k:'#4A90C8',t:['Θ θ: βρίσκω και συμπληρώνω','Θ θ: find and fill in'],o:{mix:[['hasl',{k:'θ'}],['join',{set:ALL,nw:'θ'}],['msyl',{items:['καλάθι','κολοκύθα','κιθάρα','θέατρο']}]],total:8}},
    {pic:'📝',id:'TL4',b:'4',k:'#4A90C8',t:['Θ θ: μικρά γράμματα και τόνος','Θ θ: small letters and accents'],o:{mix:[['lower'],['accent',{set:ALL}],['hasl',{k:'θ'}]],total:8}}]},
   {ic:'✍️',h:'Γράφω τη λέξη · Άρθρα',p:'Εικόνες, λέξεις, ο – η – το',ls:[
    {pic:'📝',id:'TL5',b:'5',k:'#4A90C8',t:['Παρατηρώ την εικόνα και γράφω τη λέξη','Look at the picture, write the word'],o:{mix:[['pword'],['msyl'],['pword']],write:1,total:8}},
    {pic:'📝',id:'TL6',b:'6',k:'#4A90C8',t:['Άρθρα: βάζω ο, η, το','Articles: ο, η, το'],o:{mix:[['arthro',{m:'p'}]],total:8}},
    {pic:'📝',id:'TL7',b:'7',k:'#4A90C8',t:['Ο – η – το; Κοιτάζω την εικόνα','Ο – η – το? Look at the picture'],o:{mix:[['arthro',{m:'o'}]],total:8}},
    {pic:'📝',id:'TL8',b:'8',k:'#4A90C8',t:['Διαβάζω και βάζω ο, η, το','Read and add ο, η, το'],o:{mix:[['arthro',{m:'w'}]],total:8}},
    {pic:'🏅',id:'TLT',b:'✓',rev:1,k:'#5BAE6B',t:['Μεγάλο τεστ Γλώσσας (10 ερωτήσεις)','Big reading test (10 questions)'],o:{mix:[['hasl',{k:'θ'}],['msyl'],['lower'],['pword'],['sentb',{sents:['Τάσο, πέτα το τόπι.','Ο σάκος έχει κότες.']}],['hasl',{k:'στ'}],['arthro',{m:'p'}]],write:1,total:10}}]},
   {ic:'🐶',h:'5η ενότητα: Σκανταλιές',p:'Ει ει · Αι αι · Οι οι · Μπ μπ · Ντ ντ',ls:[
    {pic:'🔑',id:'TL9',b:'ει',k:'#4A90C8',t:['Ει ει: ει, ι ή η;','Ει ει'],o:{mix:[['fillg',{g:['ει']}]],total:8}},
    {pic:'🧸',id:'TL10',b:'αι',k:'#4A90C8',t:['Αι αι: αι ή ε;','Αι αι'],o:{mix:[['fillg',{g:['αι']}]],total:8}},
    {pic:'🐒',id:'TL11',b:'οι',k:'#4A90C8',t:['Οι οι: ένας και πολλοί','Οι οι: one and many'],o:{mix:[['fillg',{g:['οι']}],['plur']],total:8}},
    {pic:'⚽',id:'TL12',b:'μπ',k:'#4A90C8',t:['Μπ μπ και Ντ ντ','Μπ and Ντ'],o:{mix:[['fillg',{g:['μπ']}]],total:8}},
    {pic:'🏅',id:'TL13',b:'✓',rev:1,k:'#5BAE6B',t:['Τεστ 5ης ενότητας (10 ερωτήσεις)','Unit 5 test (10 questions)'],o:{mix:[['fillg',{g:['ει']}],['fillg',{g:['αι']}],['fillg',{g:['οι']}],['plur'],['fillg',{g:['μπ']}]],write:1,total:10}}]},
   {ic:'🗝️',h:'6η ενότητα: Το χαμένο κλειδί',p:'Τσ τσ · Γκ γκ γγ · Τζ τζ · Ευ ευ · Αυ αυ',ls:[
    {pic:'👞',id:'TL14',b:'τσ',k:'#4A90C8',t:['Τσ τσ: τσ ή στ;','Τσ or στ?'],o:{mix:[['fillg',{g:['τσ']}]],total:8}},
    {pic:'🐧',id:'TL15',b:'γκ',k:'#4A90C8',t:['Γκ γκ γγ: γκ ή γγ;','Γκ or γγ?'],o:{mix:[['fillg',{g:['γκ']}]],total:8}},
    {pic:'🦗',id:'TL16',b:'τζ',k:'#4A90C8',t:['Τζ τζ: τζ ή τσ;','Τζ or τσ?'],o:{mix:[['fillg',{g:['τζ']}]],total:8}},
    {pic:'💶',id:'TL17',b:'ευ',k:'#4A90C8',t:['Ευ ευ: ακούμε εφ ή εβ;','Ευ: εφ or εβ?'],o:{mix:[['fillg',{g:['ευ']}],['evs',{k:'ευ'}]],total:8}},
    {pic:'🚗',id:'TL18',b:'αυ',k:'#4A90C8',t:['Αυ αυ: ακούμε αφ ή αβ;','Αυ: αφ or αβ?'],o:{mix:[['fillg',{g:['αυ']}],['evs',{k:'αυ'}]],total:8}},
    {pic:'🏅',id:'TL19',b:'✓',rev:1,k:'#5BAE6B',t:['Τεστ 6ης ενότητας (10 ερωτήσεις)','Unit 6 test (10 questions)'],o:{mix:[['fillg',{g:['τσ']}],['fillg',{g:['γκ']}],['fillg',{g:['τζ']}],['evs',{k:'ευ'}],['fillg',{g:['αυ']}],['evs',{k:'αυ'}]],write:1,total:10}}]}]},
 tm:{t:['Τεστ Μαθηματικών','Maths tests'],n:['τεστ','tests'],units:()=>[
   {ic:'➕',h:tr('Αθροίσματα μέχρι το 10','Sums up to 10'),p:tr('Προσθέσεις, κάθετες προσθέσεις, προβλήματα','Sums, vertical sums, word problems'),ls:[
    {pic:'🔟',id:'TM1',b:'1',k:'#4A90C8',t:['Συμπληρώνω ώστε να γίνει 10','Fill in to make 10'],o:{mix:[['make10']],total:8}},
    {pic:'➕',id:'TM2',b:'2',k:'#4A90C8',t:['Προσθέσεις οριζόντια, αλλάζω σειρά','Sums across, swap the order'],o:{mix:[['add'],['commute']],total:8}},
    {pic:'📏',id:'TM3',b:'3',k:'#4A90C8',t:['Κάθετες προσθέσεις','Vertical sums'],o:{mix:[['vadd']],total:8}},
    {pic:'📝',id:'TM4',b:'4',k:'#4A90C8',t:['Προβλήματα με εικόνες','Word problems with pictures'],o:{mix:[['wprob']],total:5}},
    {pic:'🏅',id:'TMT',b:'✓',rev:1,k:'#5BAE6B',t:['Μεγάλο τεστ (10 ερωτήσεις, γράφω την απάντηση)','Big test (10 questions, write the answer)'],o:{mix:[['make10'],['vadd'],['wprob'],['add'],['commute']],write:1,total:10}}]},
   {ic:'⏱️',h:tr('Γρήγορες προσθέσεις μέσα στη 10άδα','Quick sums up to 10'),p:tr('60 προσθέσεις σε 3 στήλες, με χρονόμετρο','60 sums in 3 columns, with a stopwatch'),ls:[
    {pic:'⏱️',id:'TM5',b:'1',k:'#4A90C8',t:['Στήλη 1 (20 προσθέσεις)','Column 1 (20 sums)'],o:{mix:[['fadd',{col:0}]],write:1,total:20}},
    {pic:'⏱️',id:'TM6',b:'2',k:'#4A90C8',t:['Στήλη 2 (20 προσθέσεις)','Column 2 (20 sums)'],o:{mix:[['fadd',{col:1}]],write:1,total:20}},
    {pic:'⏱️',id:'TM7',b:'3',k:'#4A90C8',t:['Στήλη 3 (20 προσθέσεις)','Column 3 (20 sums)'],o:{mix:[['fadd',{col:2}]],write:1,total:20}}]}]},};
function openWB(key,ch){
  const B=WB[key],units=B.units(),all=[].concat(...units.map(u=>u.ls)),done=all.filter(l=>S.done[l.id]).length;
  $('finish').hidden=true;$('home').hidden=true;$('hub').hidden=true;$('game').hidden=false;hush()
  $('gtitle').textContent=tr(B.t[0],B.t[1]);G={name:'map',o:{},round:0,total:0,earned:0};busy=false;drawDots();
  stage().innerHTML=`<p class="counter">${tr(B.t[0],B.t[1])} · ⭐ ${done} ${tr('από','of')} ${all.length} ${tr(B.n[0],B.n[1])}</p>
   ${pbar(done,all.length)}
   ${units.map((u,ui)=>`${key==='wm'||key==='wp'?(ui===0?`<h2 class="sect">${tr('Α΄ Περίοδος','First period')}</h2>`:'')+(u.per?`<h2 class="sect">${tr(u.per[0],u.per[1])}</h2>`:''):''}${unitBox(ui,u.ic,u.h,u.p,u.ls.map(l=>card(l.id,l.b,!l.num,l.rev,l.k||(l.rev?'#5BAE6B':'#8E7CC3'),l.pic||(l.rev?'🏆':GICON[l.o.mix[0][0]]||'✍️'),tr(l.t[0],l.t[1]))).join(''))}`).join('')}`;
  const go=l=>{const o=Object.assign({ch:l.id,wb:key,tt:(l.num?l.b+'. ':'')+tr(l.t[0],l.t[1]),lang:key[1]==='l'||key[1]==='h'?1:0},l.o);start('mix',o)};
  cardTaps(id=>go(all.find(x=>x.id===id)));
  markNext(ch,all.find(l=>!S.done[l.id]),l=>l.id);
}
/* ================= Fun layer: effects, buddy, streaks, stickers, island, medals, drag & drop, parents, profiles ================= */
const CALM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const dkey=(d=new Date())=>d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
S.log=S.log||{};S.gs=S.gs||{};S.conf=S.conf||{};S.stk=S.stk||{};S.isl=S.isl||[];S.spent=S.spent||0;S.medals=S.medals||{};S.best=S.best||0;S.free=S.free||0;
// days in a row
(()=>{const t=dkey(),y=dkey(new Date(Date.now()-864e5));const d=S.days||{last:'',n:0};if(d.last!==t){d.n=d.last===y?d.n+1:1;d.last=t}S.days=d;
  const keep=Object.keys(S.log).sort().slice(-40);Object.keys(S.log).forEach(k=>{if(keep.indexOf(k)<0)delete S.log[k]});save()})();
const today=()=>S.log[dkey()]||(S.log[dkey()]={t:0,l:0,r:0,w:0});

/* where the finger last touched, so effects start from there */
let lastXY=[innerWidth/2,innerHeight/2];
['pointerdown','touchstart','mousedown'].forEach(t=>document.addEventListener(t,e=>{const p=e.touches?e.touches[0]:e;if(p)lastXY=[p.clientX,p.clientY]},{capture:true,passive:true}));

/* 1. confetti and fireworks */
const FXC=['#E0604F','#F0A040','#FFD34D','#5BAE6B','#4A90C8','#8E7CC3'];
function burst(x,y,n,chars,spread){
  if(CALM)return;const fx=$('fx');spread=spread||1;
  for(let i=0;i<n;i++){const p=document.createElement('span'),a=Math.random()*Math.PI*2,d=(50+Math.random()*110)*spread,c=chars&&pick(chars);
    p.className='fxp'+(c?'':' dot');if(c)p.textContent=c;else p.style.background=pick(FXC);
    p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',(Math.sin(a)*d-30*spread)+'px');p.style.setProperty('--r',(rand(720)-360)+'deg');
    p.style.animationDuration=(.7+Math.random()*.5)+'s';fx.appendChild(p);setTimeout(()=>p.remove(),1300)}
}
function fireworks(){for(let k=0;k<6;k++)setTimeout(()=>{burst(40+Math.random()*(innerWidth-80),60+Math.random()*innerHeight*.45,22,k%2?['⭐','✨','🎉']:null,1.3)},k*260)}
let toastT;
function toast(html){const t=$('toast');t.innerHTML=html;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200)}
function bigText(t){const b=$('sbig');b.textContent=t;b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}

/* 2. the hoopoe buddy reacts */
let bubT;
let poseT;
function pose(el,name,ms){const im=el&&el.querySelector('img.hp');if(!im)return;im.src='img/m/hoopoe'+(name?'-'+name:'')+'.webp';clearTimeout(el._pt);if(ms)el._pt=setTimeout(()=>{im.src='img/m/hoopoe.webp'},ms)}
function buddy(mood,text){const b=$('buddy');if(!b)return;b.classList.remove('happy','sad');void b.offsetWidth;b.classList.add(mood);pose(b,mood==='happy'?'yay':mood==='sad'?'think':'',1800);
  const u=$('bub');if(text){u.textContent=text;u.classList.add('on');clearTimeout(bubT);bubT=setTimeout(()=>u.classList.remove('on'),1600)}}
const CHEER=[['Μπράβο!','Well done!'],['Τέλεια!','Perfect!'],['Πολύ ωραία!','Great!'],['Σούπερ!','Super!'],['Ναι!','Yes!']];
/* 3. streaks + stats for the parents page */
function onRight(){
  if(!G)return;const c=G.cur||G.name;G.streak=(G.streak||0)+1;if(G.streak>S.best)S.best=G.streak;
  today().r++;(S.gs[c]=S.gs[c]||[0,0])[0]++;
  burst(lastXY[0],lastXY[1],14,['⭐','✨',null]);buddy('happy',L2(pick(CHEER)));
  if(G.streak>=3&&G.streak%3===0){bigText('🔥 '+G.streak+' '+tr('στη σειρά!','in a row!'));setTimeout(()=>burst(innerWidth/2,innerHeight*.4,26,['🔥','⭐',null],1.4),150)}
}
function onWrong(){
  if(!G||G.name==='map'||G.name==='page')return;const c=G.cur||G.name;G.streak=0;today().w++;(S.gs[c]=S.gs[c]||[0,0])[1]++;
  G.miss=(G.miss||0)+1;buddy('sad',tr('Πάμε ξανά!','Try again!'));save();
}
// which answers get mixed up (ε ↔ η, 6 ↔ 9 …)
function noteMix(ans,got){ans=String(ans);got=String(got);if(ans.length>3||got.length>3||ans===got)return;const k=ans+'→'+got;S.conf[k]=(S.conf[k]||0)+1}

/* 4. stickers */
const STK=[['🐶','σκυλάκι','puppy'],['🐱','γατούλα','kitten'],['🐭','ποντικάκι','mouse'],['🐹','χάμστερ','hamster'],['🐰','κουνελάκι','bunny'],['🦊','αλεπού','fox'],['🐻','αρκουδάκι','bear'],['🐼','πάντα','panda'],
 ['🐨','κοάλα','koala'],['🐯','τίγρης','tiger'],['🦁','λιοντάρι','lion'],['🐮','αγελάδα','cow'],['🐷','γουρουνάκι','piglet'],['🐸','βατραχάκι','frog'],['🐵','μαϊμού','monkey'],['🐔','κότα','hen'],
 ['🐧','πιγκουίνος','penguin'],['🐤','κοτοπουλάκι','chick'],['🦆','παπάκι','duckling'],['🦉','κουκουβάγια','owl'],['🐴','αλογάκι','pony'],['🦄','μονόκερος','unicorn'],['🐝','μέλισσα','bee'],['🐛','κάμπια','caterpillar'],
 ['🦋','πεταλούδα','butterfly'],['🐌','σαλιγκάρι','snail'],['🐞','πασχαλίτσα','ladybird'],['🐢','χελώνα','turtle'],['🐙','χταπόδι','octopus'],['🦀','καβουράκι','crab'],['🐠','ψαράκι','fish'],['🐬','δελφίνι','dolphin'],
 ['🐳','φάλαινα','whale'],['🦈','καρχαρίας','shark'],['🐊','κροκόδειλος','crocodile'],['🦓','ζέβρα','zebra'],['🐘','ελέφαντας','elephant'],['🦒','καμηλοπάρδαλη','giraffe'],['🐪','καμήλα','camel'],['🐑','προβατάκι','lamb'],
 ['🐐','κατσικούλα','goat'],['🦌','ελάφι','deer'],['🐿️','σκίουρος','squirrel'],['🦔','σκαντζόχοιρος','hedgehog'],['🦜','παπαγάλος','parrot'],['🦚','παγώνι','peacock'],['🦢','κύκνος','swan'],['🐓','κόκορας','rooster']];
function giveSticker(){const own=STK.filter(s=>S.stk[s[0]]),pool=STK.filter(s=>!S.stk[s[0]]),s=pick(pool.length?pool:STK);S.stk[s[0]]=(S.stk[s[0]]||0)+1;return s}
function onFinish(fresh){
  today().l++;let s=null;
  S.dailyDone=S.dailyDone||{};
  if(G.o&&G.o.daily){if(!S.dailyDone[dkey()]){S.dailyDone[dkey()]=1;S.stars+=5;updateStars();s=giveSticker()}}
  else if(fresh)s=giveSticker();else if(!(G.o&&G.o.ch)&&++S.free%3===0)s=giveSticker();
  $('finStk').innerHTML=s?`${tr('Νέο αυτοκόλλητο!','New sticker!')}<br><span>${s[0]}</span><br>${tr(s[1],s[2])}`:'';
  save();fireworks();setTimeout(checkMedals,1400);
}

/* 6. medals */
const doneN=()=>Object.keys(S.done).length,stkN=()=>Object.keys(S.stk).length;
const allDone=ids=>ids.length&&ids.every(i=>S.done[i]);
const MEDALS=[
 ['first','🎈','Πρώτο μάθημα','First lesson','Τελείωσε ένα μάθημα','Finish a lesson',()=>doneN()>=1],
 ['l10','🥉','10 μαθήματα','10 lessons','Τελείωσε 10 μαθήματα','Finish 10 lessons',()=>doneN()>=10],
 ['l50','🥈','50 μαθήματα','50 lessons','Τελείωσε 50 μαθήματα','Finish 50 lessons',()=>doneN()>=50],
 ['l100','🥇','100 μαθήματα','100 lessons','Τελείωσε 100 μαθήματα','Finish 100 lessons',()=>doneN()>=100],
 ['s100','⭐','100 αστέρια','100 stars','Μάζεψε 100 ⭐','Collect 100 ⭐',()=>S.stars>=100],
 ['s500','🌟','500 αστέρια','500 stars','Μάζεψε 500 ⭐','Collect 500 ⭐',()=>S.stars>=500],
 ['s1000','💫','1000 αστέρια','1000 stars','Μάζεψε 1000 ⭐','Collect 1000 ⭐',()=>S.stars>=1000],
 ['uL1','📗','Ενότητα 1 Γλώσσας','Reading unit 1','Όλα τα μαθήματα της 1ης ενότητας','Every lesson of unit 1',()=>allDone(LLESSONS[0].ls.map(l=>l.id))],
 ['uM1','📘','Ενότητα 1 Μαθηματικών','Maths unit 1','Όλα τα κεφάλαια της 1ης ενότητας','Every chapter of unit 1',()=>allDone(UNITS[0].c.map(c=>c[0]))],
 ['abc','🔤','Όλα τα γράμματα!','All the letters!','Όλα τα μαθήματα γραμμάτων','Every letter lesson',()=>allDone([].concat(...LLESSONS.filter(x=>x.u.L).map(x=>x.ls.map(l=>l.id))))],
 ['math','🧮','Όλα τα Μαθηματικά!','All of maths!','Όλα τα κεφάλαια του βιβλίου','Every chapter in the book',()=>allDone(mathAll().map(c=>c[0]))],
 ['wb','📒','Τα τετράδια','The workbooks','Ένα μάθημα από τετράδιο','A lesson from a workbook',()=>Object.keys(S.done).some(k=>/^(W|P)/.test(k))],
 ['d3','📅','3 μέρες στη σειρά','3 days in a row','Παίξε 3 μέρες στη σειρά','Play 3 days in a row',()=>S.days.n>=3],
 ['d7','🗓️','7 μέρες στη σειρά','7 days in a row','Παίξε 7 μέρες στη σειρά','Play 7 days in a row',()=>S.days.n>=7],
 ['d10','🏅','10 μέρες στη σειρά','10 days in a row','Παίξε 10 μέρες στη σειρά','Play 10 days in a row',()=>S.days.n>=10],
 ['fire','🔥','Φωτιά!','On fire!','9 σωστές στη σειρά','9 right answers in a row',()=>S.best>=9],
 ['stk10','🎁','10 αυτοκόλλητα','10 stickers','Μάζεψε 10 αυτοκόλλητα','Collect 10 stickers',()=>stkN()>=10],
 ['stkAll','👑','Όλο το άλμπουμ!','The whole album!','Μάζεψε όλα τα αυτοκόλλητα','Collect every sticker',()=>stkN()>=STK.length],
 ['daily','🎯','Σημερινή εξάσκηση','Daily practice','Κάνε την εξάσκηση της ημέρας','Do today\'s practice',()=>!!S.dailyDone&&Object.keys(S.dailyDone).length>=1],
 ['isl5','🏝️','Χτίζω το νησί','Island builder','Βάλε 5 πράγματα στο νησί','Put 5 things on the island',()=>S.isl.length>=5]];
function checkMedals(){const nw=MEDALS.filter(m=>!S.medals[m[0]]&&m[6]());nw.forEach(m=>{S.medals[m[0]]=dkey()});if(!nw.length)return;save();
  const m=nw[0];toast(`🏅 ${tr('Νέο μετάλλιο','New medal')}: ${m[1]} ${tr(m[2],m[3])}`);fireworks();tone([523,659,784,1046],.12)}

/* page shell for the extra screens */
function page(title){$('finish').hidden=true;$('home').hidden=true;$('hub').hidden=true;$('game').hidden=false;hush()
  $('gtitle').textContent=title;G={name:'page',o:{},round:0,total:0,earned:0};busy=false;drawDots();scrollTo(0,0)}

/* 5. my island: buy with stars, drag to arrange */
const ISL=[['🌼',5,'λουλούδι','flower'],['🍄',5,'μανιτάρι','mushroom'],['🐚',8,'κοχύλι','shell'],['🌴',10,'φοίνικας','palm tree'],['🌳',10,'δέντρο','tree'],['🦀',12,'καβουράκι','crab',1],
 ['🐢',15,'χελώνα','turtle'],['🐠',15,'ψαράκι','fish',1],['🐑',15,'προβατάκι','lamb'],['🐓',15,'κόκορας','rooster'],['🐬',20,'δελφίνι','dolphin',1],['⛺',20,'σκηνή','tent'],
 ['⛵',25,'βαρκούλα','sailing boat',1],['🏠',30,'σπιτάκι','little house'],['🚂',40,'τρενάκι','little train'],['⛲',40,'συντριβάνι','fountain'],['🌈',50,'ουράνιο τόξο','rainbow'],['🐳',50,'φάλαινα','whale',1],
 ['🎡',60,'ρόδα','big wheel'],['🏰',80,'κάστρο','castle']];
const wallet=()=>Math.max(0,S.stars-S.spent);
function openIsland(){
  page(tr('Το νησί μου','My island'));
  const draw=()=>{
    stage().innerHTML=`<p class="counter">⭐ <b>${wallet()}</b> ${tr('αστέρια για να ψωνίσεις','stars to spend')}</p>
     <div class="isl" id="isl"><span class="sun">☀️</span><div class="land"><i></i></div>${S.isl.map((o,i)=>`<span class="it" data-i="${i}" style="left:${o.x}%;top:${o.y}%">${o.e}</span>`).join('')}</div>
     <p class="counter">${tr('Πάτησε κάτι για να το αγοράσεις. Σύρε τα πράγματα όπου θέλεις!','Tap something to buy it. Drag things wherever you like!')}</p>
     <div class="shop">${ISL.map((x,i)=>`<button data-buy="${i}" class="${wallet()<x[1]?'poor':''}" aria-label="${tr(x[2],x[3])}">${x[0]}<small>⭐ ${x[1]}</small></button>`).join('')}</div>`;
    const isl=$('isl');
    isl.querySelectorAll('.it').forEach(el=>{let st=null;
      ptr(el,e=>{st=[e.clientX,e.clientY,false]},e=>{if(!st)return;if(Math.abs(e.clientX-st[0])+Math.abs(e.clientY-st[1])>6)st[2]=true;if(!st[2])return;
        const r=isl.getBoundingClientRect(),o=S.isl[+el.dataset.i];o.x=Math.max(3,Math.min(97,(e.clientX-r.left)*100/r.width));o.y=Math.max(4,Math.min(96,(e.clientY-r.top)*100/r.height));el.style.left=o.x+'%';el.style.top=o.y+'%'},
        ()=>{if(!st)return;const moved=st[2];st=null;if(moved){save();return}
          const o=S.isl[+el.dataset.i],it=ISL.find(x=>x[0]===o.e);el.classList.remove('boing');void el.offsetWidth;el.classList.add('boing');tone([700,900],.06);if(it)gr(tr(it[2],it[3]))})});
    stage().querySelector('.shop').onclick=e=>{const b=e.target.closest('[data-buy]');if(!b)return;const x=ISL[+b.dataset.buy];
      if(wallet()<x[1]){nope();toast(tr(`Χρειάζεσαι ακόμα ${x[1]-wallet()} ⭐ — παίξε και μάζεψε!`,`You need ${x[1]-wallet()} more ⭐ — play and collect!`));return}
      if(S.isl.length>=40){toast(tr('Το νησί γέμισε!','The island is full!'));return}
      const sea=!!x[4];S.isl.push({e:x[0],x:sea?8+rand(84):22+rand(56),y:sea?84+rand(10):36+rand(34)});S.spent+=x[1];save();
      tone([523,784,1046],.09);gr(tr(x[2],x[3]));draw();const it=$('isl').lastElementChild,r=it.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,18,['✨','⭐',null]);checkMedals()};
  };
  draw();
}

/* 4+6. my treasure: medals and the sticker album */
function openTreasure(){NAVK='treasure';
  page(tr('Ο θησαυρός μου','My treasure'));checkMedals();
  const got=MEDALS.filter(m=>S.medals[m[0]]).length;
  stage().innerHTML=`<h2 class="sect">🏅 ${tr('Μετάλλια','Medals')} ${got}/${MEDALS.length}</h2>
   <div class="medals">${MEDALS.map(m=>S.medals[m[0]]?`<div class="med"><span>${m[1]}</span><b>${tr(m[2],m[3])}</b><small>${tr(m[4],m[5])}</small></div>`:`<div class="med no"><span>${m[1]}</span><b>🔒 ${tr(m[2],m[3])}</b><small>${tr(m[4],m[5])}</small></div>`).join('')}</div>
   <h2 class="sect">🎁 ${tr('Αυτοκόλλητα','Stickers')} ${stkN()}/${STK.length}</h2>
   <p class="counter">${tr('Κάθε καινούριο μάθημα που τελειώνεις σου χαρίζει ένα αυτοκόλλητο!','Every new lesson you finish gives you a sticker!')}</p>
   <div class="album">${STK.map((s,i)=>S.stk[s[0]]?`<button class="stk" data-s="${i}" aria-label="${tr(s[1],s[2])}">${s[0]}${S.stk[s[0]]>1?`<sup>×${S.stk[s[0]]}</sup>`:''}</button>`:'<span class="stk no">?</span>').join('')}</div>`;
  stage().querySelector('.album').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=STK[+b.dataset.s];b.classList.remove('boing');void b.offsetWidth;b.classList.add('boing');tone([660,880],.06);gr(tr(s[1],s[2]))};
}

/* 7. drag & drop: drag an answer onto the gap, a letter onto the line, a word into the sentence */
(()=>{let drag=null,swallow=null;
  const dropT=()=>stage().querySelector('#gapbox,#slots,#sline');
  const near=(d,x,y)=>{const r=d.getBoundingClientRect();return x>r.left-30&&x<r.right+30&&y>r.top-30&&y<r.bottom+30};
  const down=(x,y,t)=>{if(!t||!t.closest||busy||!G||G.name==='map'||G.name==='page')return;const b=t.closest('#stage .opts [data-v],#stage .opts [data-n],#stage .inorder [data-n],#stage .letters button,#stage .wtiles button');
    if(!b||b.classList.contains('used')||b.closest('[hidden]')||!dropT())return;drag={b,x,y,g:null}};
  const move=(x,y,e)=>{if(!drag)return;
    if(!drag.g){if(Math.abs(x-drag.x)+Math.abs(y-drag.y)<10)return;const r=drag.b.getBoundingClientRect(),g=drag.b.cloneNode(true);g.classList.add('ghost');g.removeAttribute('id');
      g.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:20;pointer-events:none`;document.body.appendChild(g);drag.g=g;drag.ox=x-r.left;drag.oy=y-r.top}
    drag.g.style.left=(x-drag.ox)+'px';drag.g.style.top=(y-drag.oy)+'px';const d=dropT();if(d)d.classList.toggle('dropok',near(d,x,y));if(e&&e.cancelable)e.preventDefault()};
  const up=(x,y)=>{if(!drag)return;const{b,g}=drag;drag=null;if(!g)return;g.remove();const d=dropT();
    if(d){d.classList.remove('dropok');if(near(d,x,y)&&!busy)b.click()}swallow={b,t:Date.now()}};
  // the browser may still send a click to the dragged button: ignore it
  document.addEventListener('click',e=>{if(swallow&&Date.now()-swallow.t<500&&swallow.b.contains(e.target)&&e.isTrusted){e.stopPropagation();e.preventDefault();swallow=null}},true);
  if(window.PointerEvent){document.addEventListener('pointerdown',e=>{if(e.isPrimary)down(e.clientX,e.clientY,e.target)},true);
    document.addEventListener('pointermove',e=>move(e.clientX,e.clientY,e),{capture:true,passive:false});document.addEventListener('pointerup',e=>up(e.clientX,e.clientY),true);
    document.addEventListener('pointercancel',()=>{if(drag&&drag.g)drag.g.remove();drag=null},true)}
  else{const P=f=>e=>{const p=e.changedTouches[0];f(p.clientX,p.clientY,e)};document.addEventListener('touchstart',P((x,y,e)=>down(x,y,e.target)),{capture:true,passive:true});
    document.addEventListener('touchmove',P(move),{capture:true,passive:false});document.addEventListener('touchend',P(up),true)}
  // let the page know when something can be dragged (stops scrolling while dragging)
  if(window.MutationObserver)new MutationObserver(()=>{stage().classList.toggle('dnd',!!dropT())}).observe(stage(),{childList:true,subtree:true});
})();

/* 8+9. tap anything: pictures bounce and sparkle, letters, words and numbers speak */
stage().addEventListener('click',e=>{
  const t=e.target;if(!G||G.name==='map'||G.name==='page'||!t.closest||t.closest('button,canvas,input,a,.tracebox,.kpad'))return;
  const el=t.closest('.lett,.target,.word,.story p,.slots span,.sline span,.seq span,.nline span,.bigl,.big-e,.objs,.grp,.board span,.board,.dice,.die')||t;
  if(el===stage())return;
  el.classList.remove('boing');void el.offsetWidth;el.classList.add('boing');tone([880+rand(300)],.05);burst(lastXY[0],lastXY[1],6,['✨']);
  const txt=(el.textContent||'').trim();
  if(/^\d{1,3}$/.test(txt))gr(NW(+txt));
  else if(/^[Ͱ-Ͽἀ-῿]{1,2}$/.test(txt)&&LNAME[txt.toLowerCase()])say(LNAME[txt.toLowerCase()]);
  else if(/[Ͱ-Ͽἀ-῿]/.test(txt)&&txt.length<60)say(txt.replace(/_/g,''));
  else if(EN()&&/^[a-z]{1,2}$/i.test(txt)&&LNAME[txt.toLowerCase()])say(LNAME[txt.toLowerCase()]);
  else if(EN()&&/[a-z]/i.test(txt)&&txt.length<60)say(txt.replace(/_/g,''));
});

/* 10. for parents (with a grown-up question first) */
const LANGG=['ccw','endings','family','letter','syl','join','readw','listenw','missw','spellw','firstl','caps','accent','sent','punct','dict','sentb','tracel','read','spell','first','listen','memory','learn'];
const XT={lastl:['Το τελευταίο γράμμα','The last letter'],dict:['Υπαγόρευση','Dictation'],sentb:['Φτιάχνω προτάσεις','Building sentences'],tracel:['Γράφω γράμματα','Writing letters'],mix:['Μαθήματα','Lessons']};
const gName=c=>XT[c]?tr(XT[c][0],XT[c][1]):EN()?(TEN[c]?TEN[c][0]:c):(TITLES[c]||c);
function openParents(ok){NAVK='parents';
  page(tr('Για γονείς','For parents'));
  if(!ok){const a=6+rand(4),b=6+rand(4),ans=a*b;
    stage().innerHTML=`<p class="prompt">${tr('Μόνο για μεγάλους 🙂','Grown-ups only 🙂')}</p><p class="word">${a} × ${b} = ?</p><div class="opts c3">${btns(shuffle([ans,ans+a,ans-b]))}</div>`;
    stage().querySelector('.opts').onclick=e=>{const x=e.target.closest('[data-v]');if(!x)return;if(+x.dataset.v===ans)openParents(1);else{bad(x);home()}};return}
  const t=today(),days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return[d,S.log[dkey(d)]||{t:0,l:0,r:0,w:0}]}),mx=Math.max(60,...days.map(x=>x[1].t));
  const wd=EN()?['Su','Mo','Tu','We','Th','Fr','Sa']:['Κυ','Δε','Τρ','Τε','Πε','Πα','Σα'];
  const area=f=>{let r=0,w=0;Object.keys(S.gs).forEach(k=>{if(f(k)){r+=S.gs[k][0];w+=S.gs[k][1]}});return[r,w]};
  const pct=([r,w])=>r+w?Math.round(r*100/(r+w)):0,la=area(k=>LANGG.indexOf(k)>=0),ma=area(k=>LANGG.indexOf(k)<0);
  const hard=Object.keys(S.gs).filter(k=>S.gs[k][0]+S.gs[k][1]>=5).sort((a,b)=>pct(S.gs[a])-pct(S.gs[b])).slice(0,5);
  const conf=Object.keys(S.conf).sort((a,b)=>S.conf[b]-S.conf[a]).slice(0,6);
  const cnt=re=>Object.keys(S.done).filter(k=>re.test(k)).length;
  stage().innerHTML=`<div class="pcard"><h3>${tr('Σήμερα','Today')}</h3><div class="nums">
     <div><b>${Math.round(t.t/60)}′</b>${tr('λεπτά','minutes')}</div><div><b>${t.l}</b>${tr('μαθήματα','lessons')}</div><div><b>${t.r}</b>${tr('σωστές','right')}</div><div><b>${t.w}</b>${tr('λάθη','mistakes')}</div></div></div>
   <div class="pcard"><h3>${tr('Τελευταίες 7 μέρες (λεπτά)','Last 7 days (minutes)')}</h3><div class="bars">${days.map(([d,x])=>`<div><small>${x.t&&x.t<60?'<1':Math.round(x.t/60)}</small><i style="height:${Math.round(x.t*80/mx)}px"></i>${wd[d.getDay()]}</div>`).join('')}</div>
     <p>🔥 ${tr('Μέρες στη σειρά','Days in a row')}: <b>${S.days.n}</b> · ⭐ ${S.stars} · 🎁 ${stkN()}/${STK.length} · 🏅 ${Object.keys(S.medals).length}/${MEDALS.length}</p></div>
   <div class="pcard"><h3>${tr('Επιτυχία','Accuracy')}</h3>
     ${tr('Γλώσσα','Reading & writing')}: <b>${pct(la)}%</b> <small>(${la[0]}/${la[0]+la[1]})</small><div class="abar"><i style="width:${pct(la)}%"></i></div>
     ${tr('Μαθηματικά','Maths')}: <b>${pct(ma)}%</b> <small>(${ma[0]}/${ma[0]+ma[1]})</small><div class="abar"><i style="width:${pct(ma)}%"></i></div></div>
   <div class="pcard"><h3>${tr('Εδώ δυσκολεύεται','Finds these harder')}</h3>${hard.length?`<ul>${hard.map(k=>`<li>${gName(k)}: ${pct(S.gs[k])}% ${tr('σωστά','right')}</li>`).join('')}</ul>`:`<p>${tr('Χρειάζεται λίγο ακόμα παιχνίδι για να φανεί.','A little more play is needed to tell.')}</p>`}
     ${conf.length?`<h3>${tr('Μπερδεύει','Mixes up')}</h3><ul>${conf.map(k=>{const[a,b]=k.split('→');return`<li>${tr(`το <b>${a}</b> με το <b>${b}</b>`,`<b>${a}</b> with <b>${b}</b>`)} (${S.conf[k]} ${S.conf[k]===1?tr('φορά','time'):tr('φορές','times')})</li>`}).join('')}</ul>`:''}</div>
   <div class="pcard"><h3>📝 ${tr('Λέξεις για επανάληψη','Words to practise')}</h3>${(()=>{const hw=hwAll();return hw.length?`<p>${tr('Γράφτηκαν λάθος και ξαναέρχονται σε 1, 3 και 7 μέρες, ώσπου να γραφτούν σωστά 3 φορές. Καλό είναι να τις γράψετε και σε χαρτί.','They were written wrong and come back after 1, 3 and 7 days until written right 3 times. Writing them on paper helps too.')}</p><ul class="hwl">${hw.map(x=>`<li>${x.e} <b>${x.w}</b> ${'●'.repeat(S.hw[x.w].b)}${'○'.repeat(3-S.hw[x.w].b)}</li>`).join('')}</ul>`:`<p>${tr('Καμία ακόμα — μπράβο!','None yet — well done!')}</p>`})()}</div>
   <div class="pcard"><h3>📍 ${tr('Πού είναι το παιδί στο σχολείο;','Where is your child at school?')}</h3><p>${tr('Η ενότητα τονίζεται στο βιβλίο και η σημερινή εξάσκηση ξεκινά από αυτή.','The unit is highlighted in the book and today\'s practice starts from it.')}</p>
     <label class="sch">📗 ${tr('Γλώσσα','Reading')}<select id="schL"><option value="-1">${tr('— δεν ορίστηκε —','— not set —')}</option>${LLESSONS.map(({u},i)=>`<option value="${i}"${S.schoolL===i?' selected':''}>${tr('Ενότητα','Unit')} ${i+1}: ${tr(u.t,u.e)}</option>`).join('')}</select></label>
     <label class="sch">📘 ${tr('Μαθηματικά','Maths')}<select id="schM"><option value="-1">${tr('— δεν ορίστηκε —','— not set —')}</option>${UNITS.map((u,i)=>`<option value="${i}"${S.schoolM===i?' selected':''}>${EN()?UNITEN[i][0]+': '+UNITEN[i][1]:u.t+': '+u.s}</option>`).join('')}</select></label>
     <label class="sch2"><input type="checkbox" id="openAll"${S.lockOrder===1?' checked':''}> ${tr('Τα μαθήματα και τα βήματα ανοίγουν με τη σειρά (κλείδωμα)','Lessons and steps open in order (locked)')}</label></div>
   <div class="pcard"><h3>${tr('Πρόοδος','Progress')}</h3><ul>
     <li>📗 ${tr('Βιβλίο Γλώσσας','Reading book')}: ${langAll().filter(l=>S.done[l.id]).length}/${langAll().length}</li><li>📘 ${tr('Βιβλίο Μαθηματικών','Maths book')}: ${mathAll().filter(c=>S.done[c[0]]).length}/${mathAll().length}</li>
     <li>📓 ${tr('Τετράδιο Γλώσσας','Reading workbook')}: ${cnt(/^WL/)}</li><li>✍️ ${tr('Τετράδιο γραφής','Writing book')}: ${cnt(/^WH/)}</li><li>📒 ${tr('Τετράδιο Μαθηματικών','Maths workbook')}: ${cnt(/^W\d/)}</li><li>📙 ${tr('Φύλλα εργασίας','Worksheets')}: ${cnt(/^P/)}</li></ul></div>
   <div class="row"><button class="pill" id="kidsBtn">👧👦 ${tr('Παιδιά','Children')}</button><button class="pill main" id="bkBtn">💾 ${tr('Αποθήκευση προόδου','Save progress')}</button><button class="pill" id="resetKid">🗑️ ${tr('Μηδενισμός προόδου','Reset progress')}</button></div>
   <div class="pcard"><h3>🔊 ${tr('Φυσική φωνή','Natural voice')}</h3><p>${tr('Οι λέξεις και οι οδηγίες ακούγονται με ηχογραφημένη ανθρώπινη φωνή. Ό,τι δεν είναι ηχογραφημένο το διαβάζει η φωνή της συσκευής.','Words and instructions are played with a recorded human-sounding voice. Anything not recorded is read by the device voice.')}</p>
     <div class="row"><button class="pill${natOn()?' main':''}" id="natBtn">${natOn()?tr('✅ Ενεργή','✅ On'):tr('⬜ Ανενεργή','⬜ Off')}</button><button class="pill" id="natTest">▶️ ${tr('Δοκιμή','Test')}</button><button class="pill" id="natDl">📥 ${tr('Λήψη για χρήση χωρίς ίντερνετ','Download for offline use')}</button></div><p class="counter" id="natMsg"></p></div>`;
  $('kidsBtn').onclick=openKids;$('bkBtn').onclick=openBackup;$('schL').onchange=e=>{S.schoolL=+e.target.value;save()};$('openAll').onchange=e=>{S.lockOrder=e.target.checked?1:0;save()};$('schM').onchange=e=>{S.schoolM=+e.target.value;save()};
  $('natBtn').onclick=()=>{S.nat=natOn()?0:1;save();openParents(1)};
  $('natTest').onclick=()=>{VMODE='';VWHY='';speak(tr('Μπράβο σου!','Well done!'));setTimeout(()=>{if($('natMsg'))$('natMsg').textContent=VMODE==='rec'?tr('✅ Ακούγεται η ηχογραφημένη φυσική φωνή.','✅ The recorded natural voice is playing.'):VMODE==='tts'?tr('⚠️ Ακούγεται η φωνή της συσκευής. Κωδικός: ','⚠️ The device voice is playing. Code: ')+(VWHY||(natOn()?'plan':'off')):tr('🔇 Δεν ακούστηκε ήχος. Ανεβάστε την ένταση.','🔇 No sound played. Turn the volume up.')},1500)};
  $('natDl').onclick=()=>{const t=L().tts,ks=Object.keys(vset(t));if(!ks.length||!window.fetch)return;let i=0,d=0,f=0;$('natDl').disabled=true;
    const next=()=>{if(i>=ks.length){if(d+f>=ks.length){$('natMsg').textContent=f?tr('Έτοιμο, με ','Done, with ')+f+tr(' σφάλματα. Δοκιμάστε ξανά.',' errors. Try again.'):tr('✅ Έτοιμο! Η φωνή δουλεύει και χωρίς ίντερνετ.','✅ Done! The voice now works offline too.');$('natDl').disabled=false}return}
      const k=ks[i++];fetch('voice/'+t+'/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(()=>d++,()=>f++).then(()=>{if($('natMsg'))$('natMsg').textContent=Math.round((d+f)*100/ks.length)+'%';next()})};
    for(let j=0;j<6;j++)next()};
  $('resetKid').onclick=()=>{if(!confirm(tr('Να σβηστεί όλη η πρόοδος αυτού του παιδιού;','Erase all of this child\'s progress?')))return;const l=S.lang;S={lang:l,stars:0};save();location.reload()};
}
setInterval(()=>{if(document.visibilityState!=='hidden'&&!$('game').hidden&&G&&G.name!=='map'&&G.name!=='page'){today().t+=15;save()}},15000);

/* 11. one profile per child */
const AV=['🦊','🐻','🐼','🐯','🦁','🐸','🐵','🦄','🐱','🐶','🐰','🐧'];
const kidName=k=>k.n||tr('Παιδί','Child');
const saveKids=()=>{try{localStorage.setItem('hoopoe-kids',JSON.stringify(KPROF))}catch(e){}};
function switchKid(id){save();KPROF.cur=id;saveKids();location.reload()}
function openKids(){
  page(tr('Τα παιδιά','Children'));
  const stars=k=>{try{return(JSON.parse(localStorage.getItem(kidKey(k.id))||'{}').stars)||0}catch(e){return 0}};
  let av=pick(AV);
  stage().innerHTML=`<p class="counter">${tr('Κάθε παιδί έχει τη δική του πρόοδο, αστέρια και νησί.','Each child has their own progress, stars and island.')}</p>
   <div class="kids">${KPROF.list.map(k=>`<button class="kidc${k.id===KPROF.cur?' cur':''}" data-k="${k.id}"><span>${k.a}</span><b>${kidName(k)}</b>⭐ ${k.id===KPROF.cur?S.stars:stars(k)}</button>`).join('')}</div>
   <div class="pcard"><h3>${tr('Όνομα και εικόνα','Name and picture')}</h3><input class="kname" id="kn" maxlength="20" placeholder="${tr('Όνομα','Name')}"><div class="avs" id="avs">${AV.map(a=>`<button data-a="${a}">${a}</button>`).join('')}</div>
     <div class="row" style="flex-wrap:wrap;justify-content:center"><button class="pill main" id="kAdd">➕ ${tr('Νέο παιδί','New child')}</button><button class="pill" id="kEdit">✏️ ${tr('Αλλαγή τρέχοντος','Change current')}</button><button class="pill" id="kDel">🗑️ ${tr('Διαγραφή','Delete')}</button></div></div>`;
  const cur=KPROF.list.find(k=>k.id===KPROF.cur)||KPROF.list[0];$('kn').value=cur.n||'';av=cur.a;
  const mark=()=>stage().querySelectorAll('#avs button').forEach(b=>b.classList.toggle('on',b.dataset.a===av));mark();
  $('avs').onclick=e=>{const b=e.target.closest('[data-a]');if(b){av=b.dataset.a;mark()}};
  stage().querySelector('.kids').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&b.dataset.k!==KPROF.cur)switchKid(b.dataset.k)};
  $('kEdit').onclick=()=>{cur.n=$('kn').value.trim();cur.a=av;saveKids();renderWho();openKids()};
  $('kAdd').onclick=()=>{const k={id:'p'+Date.now(),n:$('kn').value.trim(),a:av};KPROF.list.push(k);saveKids();
    try{localStorage.setItem(kidKey(k.id),JSON.stringify({lang:S.lang,stars:0}))}catch(e){}switchKid(k.id)};
  $('kDel').onclick=()=>{if(KPROF.list.length<2){toast(tr('Χρειάζεται τουλάχιστον ένα παιδί.','At least one child is needed.'));return}
    if(!confirm(tr(`Να διαγραφεί το παιδί «${kidName(cur)}» και η πρόοδός του;`,`Delete «${kidName(cur)}» and their progress?`)))return;
    KPROF.list=KPROF.list.filter(k=>k!==cur);try{localStorage.removeItem(kidKey(cur.id))}catch(e){}KPROF.cur=KPROF.list[0].id;saveKids();location.reload()};
}
function renderWho(){const k=KPROF.list.find(x=>x.id===KPROF.cur)||KPROF.list[0];$('who').textContent=k.a+' '+(k.n?tr('Γεια σου, ','Hi, ')+k.n+'!':kidName(k))}
$('who').onclick=openKids;renderWho();
setTimeout(checkMedals,1500);
// ask the browser to keep the saved progress (stars, stickers, lessons) instead of clearing it when space runs low
try{if(navigator.storage&&navigator.storage.persist)Promise.resolve(navigator.storage.persisted?navigator.storage.persisted():false).then(p=>{if(!p)navigator.storage.persist()}).catch(()=>{})}catch(e){}
/* ================= English reading content: used whenever the app is in English ================= */
const ELD={LNAME,VOW,DIG,ALL,LW,SENT,PUNCT,LUNITS,ABC,LUIC,NOSYL};
const END={
 LNAME:Object.assign({},...'abcdefghijklmnopqrstuvwxyz'.split('').map(c=>({[c]:c.toUpperCase()})),{qu:'qu, as in queen',ch:'ch, as in chick',sh:'sh, as in ship',th:'th, as in bath',ng:'ng, as in ring',
   ai:'ai, as in rain',ee:'ee, as in tree',oa:'oa, as in boat',ie:'ie, as in pie',oo:'oo, as in moon',ar:'ar, as in car',or:'or, as in fork',er:'er, as in tiger',ou:'ou, as in house',oi:'oi, as in oil'}),
 VOW:['a','e','i','o','u','ai','ee','oa','ie','oo','ar','or','er','ou','oi'],
 DIG:['qu','ch','sh','th','ng','ai','ee','oa','ie','oo','ar','or','er','ou','oi'],
 ALL:['s','a','t','i','p','n','c','k','e','h','r','m','d','g','o','u','l','f','b','j','z','w','v','y','x','qu','ch','sh','th','ng','ai','ee','oa','ie','oo','ar','or','er','ou','oi'],
 LW:['ant 🐜','pan 🍳','pin 📌','tap 🚰','tin 🥫','cat 🐱','hat 🎩','bat 🦇','bed 🛏️','hen 🐔','rat 🐀','red 🔴','map 🗺️','man 👨','ten 🔟','pen 🖊️','net 🥅','dog 🐶','sun ☀️','bus 🚌','mug ☕',
  'pig 🐷','egg 🥚','frog 🐸','drum 🥁','duck 🦆','sock 🧦','clock 🕰️','bag 👜','bell 🔔','nut 🥜','tent ⛺','lamp 💡','gift 🎁','hand ✋','robot 🤖','parrot 🦜','rabbit 🐰','lemon 🍋','melon 🍈',
  'apple 🍎','banana 🍌','tomato 🍅','pencil ✏️','camel 🐪','bird 🐦','milk 🥛','cake 🎂','lion 🦁','snake 🐍','turtle 🐢','octopus 🐙','crab 🦀','umbrella ☂️','rocket 🚀','nose 👃','bread 🍞',
  'grapes 🍇','ball ⚽','fox 🦊','box 📦','jet ✈️','van 🚐','web 🕸️','zebra 🦓','yellow 💛','wolf 🐺','owl 🦉','cow 🐄','key 🔑','whale 🐳','pizza 🍕','monkey 🐒','ship 🚢','fish 🐟','shell 🐚',
  'chick 🐤','queen 👸','bath 🛁','ring 💍','king 🤴','chips 🍟','penguin 🐧','rain 🌧️','snail 🐌','train 🚂','tree 🌳','bee 🐝','sheep 🐑','feet 🦶','goat 🐐','boat ⛵','coat 🧥','tie 👔','pie 🥧',
  'moon 🌙','book 📚','cheese 🧀','rainbow 🌈','car 🚗','star ⭐','fork 🍴','corn 🌽','horn 📯','tiger 🐯','house 🏠','mouse 🐭','cloud ☁️','oil 🛢️','shark 🦈','carrot 🥕','bear 🐻','ear 👂','horse 🐴',
  'water 💧','butterfly 🦋','guitar 🎸','flower 🌼','letter ✉️','cherry 🍒','heart ❤️'].map(s=>{const[w,e]=s.split(' ');return{w,e}}),
 SENT:[['The dog can run.','🐶'],['The cat is on the mat.','🐱'],['A fish can swim.','🐟'],['The sun is hot.','☀️'],['It is raining.','🌧️'],['The train is fast.','🚂'],['The hen has an egg.','🐔'],
  ['The frog can jump.','🐸'],['The boat is on the sea.','⛵'],['The moon comes out at night.','🌙'],['The cow gives us milk.','🐄'],['The rabbit eats a carrot.','🐰'],['The plane flies high.','✈️'],
  ['The flower smells nice.','🌼'],['The snow is white.','❄️'],['The fire is hot.','🔥'],['The elephant is big.','🐘'],['The turtle is slow.','🐢'],['The girl reads a book.','📚'],['Mum makes a cake.','🎂']],
 PUNCT:[['Where is my hat','?'],['What a big ship','!'],['The cat sits on the mat','.'],['What is your name','?'],['I have a red ball','.'],['Look at the rainbow','!'],['Where is the boat going','?'],
  ['It is raining today','.'],['Well done','!'],['What time is it','?'],['The shell is on the sand','.'],['How many apples do you have','?'],['What a pretty flower','!'],['The dog runs in the park','.']],
 LUNITS:[{t:'Sam the ant',e:'Sam the ant',L:['s','a','t','i','p','n']},{t:'The red hen',e:'The red hen',L:['c','k','e','h','r','m','d']},{t:'Go, frog, go!',e:'Go, frog, go!',L:['g','o','u','l','f','b']},
  {t:'Jump, zebra!',e:'Jump, zebra!',L:['j','z','w','v','y','x']},{t:'The ship and the fish',e:'The ship and the fish',L:['qu','ch','sh','th','ng']},{t:'Rain on the train',e:'Rain on the train',L:['ai','ee','oa','ie','oo']},
  {t:'Stars in the dark',e:'Stars in the dark',L:['ar','or','er','ou','oi']},
  {t:'Spring',e:'Spring',X:[['caps','Capital and small letters','Capital and small letters'],['readw','Reading words','Reading words'],['spellw','Writing words','Writing words']]},
  {t:'The world of books',e:'The world of books',X:[['lastl','The last letter','The last letter'],['sent','Reading sentences','Reading sentences']]},
  {t:'The seashell',e:'The seashell',X:[['punct','Full stop, question and exclamation marks','Full stop, question and exclamation marks'],['sent','Reading and understanding','Reading and understanding']]}],
 ABC:'abcdefghijklmnopqrstuvwxyz',LUIC:['🐜','🐔','🐸','🦓','🐟','🚂','⭐','🌸','📚','🐚'],NOSYL:['ng','x']};
function setLangData(){const d=EN()?END:ELD;LNAME=d.LNAME;VOW=d.VOW;DIG=d.DIG;ALL=d.ALL;LW=d.LW;SENT=d.SENT;PUNCT=d.PUNCT;LUNITS=d.LUNITS;ABC=d.ABC;LUIC=d.LUIC;NOSYL=d.NOSYL;
  ALLSYL=sylls(ALL);LLESSONS=buildLessons();const f=document.querySelector('#home [data-game="first"] .ico');if(f)f.textContent=EN()?'Aa':'Αα'}
/* which letter does the word end with? (English takes this place of the Greek accent lesson) */
function lastlRound(){
  const set=lset(),L1=set.filter(x=>x.length===1),cand=LW.filter(x=>L1.indexOf(plain(x.w).slice(-1))>=0&&canRead(x.w,set)),t=pick(cand.length?cand:LW),a=plain(t.w).slice(-1);
  stage().innerHTML=`<p class="prompt">${tr('Με ποιο γράμμα τελειώνει;','Which letter does it end with?')}</p><button class="big-e" id="hear" aria-label="${tr('Άκου τη λέξη','Hear the word')}">${t.e}</button>
   <p class="word" id="reveal"></p><div class="opts c3">${pick3(a,(L1.length>2?L1:ALL.filter(x=>x.length===1))).map(x=>`<button class="pic num lett" data-v="${x}">${x}</button>`).join('')}</div>`;
  $('hear').onclick=()=>say(t.w);choose('.opts',a,lastlRound,null,()=>{$('reveal').textContent=t.w;say(t.w)});sayL(t.w,300);
}
ROUNDS.lastl=lastlRound;GICON.lastl='🔚';
{const acc=ROUNDS.accent;ROUNDS.accent=()=>(EN()?lastlRound:acc)()}
/* ================= 1. Today's practice: a short daily mix built from what the child finds hard ================= */
const NOPRAC=['memory','learn','mix','map','page','tracel','trace','lines'];
const DGOAL=20;   // right answers a day fill the goal ring
// the letters the child already met in the reading book (current language)
const knownSet=()=>{let set=[];langAll().forEach(l=>{if(S.done[l.id]&&!l.rev&&l.b!=='✎')set=set.concat(l.mix[0][1].set)});
  set=set.filter((x,i)=>set.indexOf(x)===i);return set.length>=4?set:ALL};
/* ================= v51: the road (phase 2) – one road per subject: unit → lesson → steps ================= */
const PT_L={ο:'TL1',ι:'TL2',θ:'TL3',ει:'TL9',αι:'TL10',οι:'TL11',μπ:'TL12',τσ:'TL14',γκ:'TL15',τζ:'TL16',ευ:'TL17',αυ:'TL18'};
const T2=x=>tr(x[0],x[1]);
function pathL(){const wl=WB.wl.units(),wh=WB.wh.units(),out=[],used=Object.values(PT_L);
  LLESSONS.forEach(({u,ui,ls})=>{const W=(wl[ui]||{ls:[]}).ls,H=(wh[ui]||{ls:[]}).ls,nodes=[];let xi=0;
    ls.forEach(l=>{if(l.rev)return;const X=l.b==='✎',steps=[{id:l.id,kind:'lb',l,ico:'📖',name:tr('Μαθαίνω','Learn'),desc:tr('Το βιβλίο','The book')}];
      const w=X?W.filter(x=>x.b==='✎')[xi]:W.find(x=>x.b===l.b);
      if(w)steps.push({id:w.id,kind:'w',o:w.o,title:T2(w.t),lang:1,ico:'✏️',name:tr('Εξασκούμαι','Practise'),desc:tr('Τετράδιο Εργασιών','Workbook')});
      const h=X?(xi===0?H.find(x=>x.b==='✎'):null):H.find(x=>x.b===l.b);
      if(h)steps.push({id:h.id,kind:'w',o:h.o,title:T2(h.t),lang:1,ico:'✍️',name:tr('Γράφω','Write'),desc:tr('Τετράδιο γραφής','Writing book')});
      if(!X){const x=l.b.split(' ')[1],tid=!EN()&&PT_L[x],tl=tid&&testFind(tid).l;
        if(tl)steps.push({id:tl.id,kind:'w',o:tl.o,title:T2(tl.t),lang:1,ico:'📝',name:tr('Τεστ','Test'),desc:T2(tl.t)});
        else{const lv=l.mix[0][1];steps.push({id:'PT'+l.id,kind:'w',o:{write:1,total:6,mix:[['missw',lv],['spellw',lv],['firstl',lv],['dict',lv]]},title:T2(l.t),lang:1,ico:'📝',name:tr('Τεστ','Test'),desc:tr('Δείχνω τι έμαθα','Show what I learned')})}}
      if(X)xi++;
      nodes.push({key:'l'+l.id,big:X?(GICON[l.mix[0][0]]||'✎'):l.b.split(' ')[1],title:T2(l.t),steps})});
    const rv=ls.find(l=>l.rev),wr=W.find(x=>x.rev),st=[];
    if(rv)st.push({id:rv.id,kind:'lb',l:rv,ico:'📖',name:tr('Επανάληψη','Revision'),desc:tr('Το βιβλίο','The book')});
    if(wr)st.push({id:wr.id,kind:'w',o:wr.o,title:tr('Επανάληψη','Revision'),lang:1,ico:'✏️',name:tr('Επανάληψη','Revision'),desc:tr('Τετράδιο Εργασιών','Workbook')});
    if(!EN())((TESTU.l||{})[ui]||[]).filter(id=>used.indexOf(id)<0).forEach(id=>{const t=testFind(id).l;if(t)st.push({id:t.id,kind:'w',o:t.o,title:T2(t.t),lang:1,ico:'🏅',name:tr('Τεστ','Test'),desc:T2(t.t)})});
    if(st.length)nodes.push({key:'lu'+ui,big:'🏅',title:tr('Τεστ ενότητας','Unit test'),steps:st,unit:1});
    out.push({ui,title:`${tr('Ενότητα','Unit')} ${ui+1}`,sub:tr(u.t,u.e),ic:LUIC[ui],nodes})});return out}
function pathM(){const W=[].concat(...WB.wm.units().map(x=>x.ls)),wp=WB.wp.units(),out=[];
  UNITS.forEach((u,ui)=>{const nodes=[];
    u.c.forEach(c=>{const steps=[{id:c[0],kind:'mb',c,ico:'📖',name:tr('Μαθαίνω','Learn'),desc:tr('Το βιβλίο','The book')}];
      const w=W.find(x=>x.b==String(c[0]));if(w)steps.push({id:w.id,kind:'w',o:w.o,title:T2(w.t),ico:'✏️',name:tr('Εξασκούμαι','Practise'),desc:tr('Τετράδιο Εργασιών','Workbook')});
      const mx=(cmix(c)||[]).filter(m=>NOPRAC.indexOf(m[0])<0);
      if(mx.length)steps.push({id:'PM'+c[0],kind:'w',o:{write:1,total:5,mix:mx},title:chT(c),ico:'📝',name:tr('Τεστ','Test'),desc:tr('Δείχνω τι έμαθα','Show what I learned')});
      nodes.push({key:'m'+c[0],big:String(c[0]),title:chT(c),steps})});
    const st=((wp[ui]||{ls:[]}).ls).map(l=>({id:l.id,kind:'w',o:l.o,title:T2(l.t),ico:l.rev?'🏅':'📝',name:l.rev?tr('Τεστ ενότητας','Unit test'):tr('Φύλλο εργασίας','Worksheet'),desc:T2(l.t)}));
    ((TESTU.m||{})[ui]||[]).forEach(id=>{const t=testFind(id).l;if(t)st.push({id:t.id,kind:'w',o:t.o,title:T2(t.t),ico:'🏅',name:tr('Τεστ','Test'),desc:T2(t.t)})});
    if(st.length)nodes.push({key:'mu'+ui,big:'🏅',title:tr('Τεστ ενότητας','Unit test'),steps:st,unit:1});
    out.push({ui,title:EN()?UNITEN[ui][0]:u.t,sub:EN()?UNITEN[ui][1]:u.s,ic:MUIC[ui],nodes})});return out}
const pathOf=sub=>sub==='l'?pathL():pathM();
const nDone=n=>n.steps.every(s=>S.done[s.id]);
const OPENALL=()=>S.lockOrder!==1;
const sOpen=(n,i)=>OPENALL()||i===0||!!S.done[n.steps[i-1].id];
function pFlat(P){const a=[];P.forEach(U=>U.nodes.forEach((n,i)=>a.push({U,n,i})));return a}
function nOpen(sub,P,key){if(OPENALL())return true;const a=pFlat(P),k=a.findIndex(x=>x.n.key===key);if(k<=0)return true;
  const sc=sub==='l'?S.schoolL:S.schoolM;if(sc>=0&&a[k].U.ui<=sc)return true;
  const prev=a[k-1].n;return !!S.done[prev.steps[0].id]||nDone(prev)}
// the next thing to do: from the unit the child is in at school (or the start), the first lesson with a step left
function pNext(sub){const P=pathOf(sub),a=pFlat(P),sc=sub==='l'?S.schoolL:S.schoolM;
  const from=sc>=0?Math.max(0,a.findIndex(x=>x.U.ui===sc)):0;
  const order=a.slice(from).concat(a.slice(0,from));
  for(const x of order){if(!nOpen(sub,P,x.n.key))continue;const i=x.n.steps.findIndex(s=>!S.done[s.id]);if(i>=0&&sOpen(x.n,i))return{P,U:x.U,n:x.n,i,s:x.n.steps[i]}}
  return null}
function stepGo(sub,n,s){S.lastSub=sub;save();const o={from:'p',pn:sub+':'+n.key};
  if(s.kind==='lb')return start('mix',Object.assign(o,{ch:s.l.id,t:T2(s.l.t),mix:s.l.mix,lang:1}));
  if(s.kind==='mb'){const c=s.c,mix=Array.isArray(c[3])?c[3]:null;return start(mix?'mix':c[3],Object.assign(o,{ch:c[0],t:chT(c),l:c[4],mix}))}
  return start('mix',Object.assign({ch:s.id,tt:s.title,lang:s.lang?1:0},s.o,o))}
function openPath(sub,focus){S.lastSub=sub;NAVK='learn';const P=pathOf(sub),nx=pNext(sub);
  page(sub==='l'?tr('📗 Γλώσσα','📗 Reading'):tr('📘 Μαθηματικά','📘 Maths'));G.o.pb=home;
  const sc=sub==='l'?S.schoolL:S.schoolM,all=pFlat(P),stT=all.reduce((a,x)=>a+x.n.steps.length,0),stD=all.reduce((a,x)=>a+x.n.steps.filter(s=>S.done[s.id]).length,0);
  const isX=n=>sub==='l'&&!n.unit&&n.steps[0].l.b==='✎',label=n=>n.unit?tr('Τεστ','Test'):sub==='m'?n.big:(isX(n)?n.title:n.steps[0].l.b);
  const pic=n=>n.unit?'🏆':sub==='m'?chPic(n.steps[0].c):(n.steps[0].l.b==='✎'?(GICON[n.steps[0].l.mix[0][0]]||'✎'):LPIC(n.steps[0].l.b.split(' ')[1]));
  stage().innerHTML=`${nx?`<button class="pgo" id="pgo"><img class="hoopoe hp" src="img/m/hoopoe-read.webp" alt=""><span><b>${tr('Συνέχισε','Carry on')}: ${label(nx.n)}</b><small>${tr('Βήμα','Step')} ${nx.i+1} ${tr('από','of')} ${nx.n.steps.length} · ${nx.s.name}</small></span><span class="pgp">▶</span></button>`:''}
   <p class="counter">⭐ ${stD} ${tr('από','of')} ${stT} ${tr('βήματα','steps')}</p>${pbar(stD,stT)}
   ${P.map((U,k)=>{const ud=U.nodes.every(nDone),dn=U.nodes.filter(nDone).length;return`<section class="pu2${sc===U.ui?' sch':''}" style="--c:var(${UCOL[k%5]})" id="pu${U.ui}">
     <div class="pu2h"><span class="uic">${U.ic}</span><span class="pu2t"><b>${U.title}</b><small>${U.sub}</small>${sc===U.ui?`<span class="nowb">📍 ${tr('Εδώ είμαστε στο σχολείο','We are here at school')}</span>`:''}</span><span class="pu2n">${ud?'⭐':dn+'/'+U.nodes.length}</span></div>
     <div class="pgrid">${U.nodes.map(n=>{const op=nOpen(sub,P,n.key),d=nDone(n),now=nx&&nx.n.key===n.key,got=n.steps.filter(s=>S.done[s.id]).length,pc=Math.round(got*100/n.steps.length);
       return`<button class="pcd${d?' done':''}${now?' now':''}${op?'':' lock'}${n.unit?' unit':''}${sub==='m'?' m':''}${isX(n)?' x':''}" data-k="${n.key}" id="pn${n.key}" aria-label="${n.title}">${d?'<span class="pok">⭐</span>':''}
         <span class="pL">${op?label(n):'🔒'}</span><span class="pP">${pic(n)}</span>${sub==='m'&&!n.unit?`<span class="pT">${n.title}</span>`:''}<span class="pB"><i style="width:${pc}%"></i></span></button>`}).join('')}</div></section>`}).join('')}`;
  if(nx)$('pgo').onclick=()=>{tone([620,930],.05);stepGo(sub,nx.n,nx.s)};
  stage().querySelectorAll('.pcd').forEach(b=>b.onclick=()=>{if(b.classList.contains('lock')){bad(b);sayNat(tr('Πρώτα τελείωσε το προηγούμενο μάθημα.','Finish the lesson before first.'));return}tone([660,880],.07);setTimeout(()=>openStep(sub,b.dataset.k),180)});
  const f=(focus&&$('pn'+focus))||(sc>=0&&$('pu'+sc));if(f)setTimeout(()=>f.scrollIntoView({block:focus?'center':'start'}),0)}
function openStep(sub,key){NAVK='learn';const P=pathOf(sub),x=pFlat(P).find(y=>y.n.key===key);if(!x)return openPath(sub);const n=x.n;
  page(`${n.title}`);G.o.pb=()=>openPath(sub,key);
  const k=n.steps.findIndex(s=>!S.done[s.id]);
  stage().innerHTML=`<div class="phero"><img class="hoopoe hp" src="img/m/hoopoe-read.webp" alt=""><div><b>${n.title}</b><small>${x.U.title} · ${x.U.sub}</small></div></div>
   ${n.steps.map((s,i)=>{const d=S.done[s.id],op=sOpen(n,i);return`<button class="pstep${d?' done':''}${i===k?' now':''}${op?'':' lock'}" data-i="${i}"><span class="pn2">${s.ico}</span><span class="pt"><b>${i+1}. ${s.name}</b><small>${s.desc}</small></span><span class="pst">${d?'⭐':op?'▶':'🔒'}</span></button>`}).join('')}
   <p class="counter">${OPENALL()?tr('Όλα τα βήματα είναι ανοιχτά.','All steps are open.'):tr('Τα βήματα ανοίγουν με τη σειρά.','The steps open in order.')}</p>`;
  stage().querySelectorAll('.pstep').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(b.classList.contains('lock')){bad(b);sayNat(tr('Πρώτα τελείωσε το προηγούμενο βήμα.','Finish the step before first.'));return}tone([660,880],.07);setTimeout(()=>stepGo(sub,n,n.steps[i]),200)});
  scrollTo(0,0)}
// home: one big "carry on" button, the subjects open their road
function renderGo(){const sub=S.lastSub==='m'?'m':'l',nx=pNext(sub)||pNext(sub==='l'?'m':'l');let c=$('goWrap');if(!c){const h=document.querySelector('#home .hero');if(!h)return;c=document.createElement('div');c.id='goWrap';h.parentNode.insertBefore(c,h.nextSibling)}$('cont').style.display='none';
  if(!nx){c.innerHTML='';return}const sb=nx.n.key[0]==='l'?'l':'m';
  c.innerHTML=`<button class="gobig" id="goBig"><span class="gpl">▶</span><span><b>${tr('Συνέχισε','Carry on')}</b><small>${sb==='l'?tr('Γλώσσα','Reading'):tr('Μαθηματικά','Maths')} · ${nx.n.title} · ${nx.s.name}</small></span></button>`;
  $('goBig').onclick=()=>{tone([620,930],.05);stepGo(sb,nx.n,nx.s)};
  document.querySelectorAll('#home [data-hub]').forEach(b=>{const s=b.dataset.hub,P=pathOf(s),a=pFlat(P),nn=pNext(s);
    const tot=a.reduce((x,y)=>x+y.n.steps.length,0),dn=a.reduce((x,y)=>x+y.n.steps.filter(z=>S.done[z.id]).length,0),pc=tot?Math.round(dn*100/tot):0;
    let pr=b.querySelector('.sprog');if(!pr){pr=document.createElement('span');pr.className='sprog';b.appendChild(pr)}
    pr.innerHTML=`<small>${nn?nn.U.title:tr('Όλα ⭐','All ⭐')} · ${pc}%</small><i><em style="width:${pc}%"></em></i>`});
  let td=$('todayCard');if(!td){td=document.createElement('div');td.id='todayCard';const fun=document.querySelector('#home .games.fun');fun.parentNode.insertBefore(td,fun)}
  const t=today();td.innerHTML=`<h3>${tr('Σήμερα','Today')}</h3><div class="tdr"><div><span>🔥</span><b>${(S.days&&S.days.n)||1}</b><small>${tr('μέρες στη σειρά','days in a row')}</small></div>
    <div><span>⭐</span><b>${t.r}</b><small>${tr('σωστές σήμερα','right today')}</small></div><div><span>🎁</span><b>${stkN()}</b><small>${tr('αυτοκόλλητα','stickers')}</small></div></div>`;
  td.onclick=()=>openTreasure()}
// bottom navigation bar
function navBuild(){if($('nav'))return;const n=document.createElement('nav');n.id='nav';n.className='tabbar';
  n.innerHTML=[['home','🏠',['Αρχική','Home']],['learn','📚',['Μαθαίνω','Learn']],['play','🎮',['Παίζω','Play']],['treasure','🎁',['Θησαυρός','Treasure']],['parents','👪',['Γονείς','Parents']]].map(([k,i,t])=>`<button data-nav="${k}"><span>${i}</span><b data-el="${t[0]}" data-en="${t[1]}">${t[0]}</b></button>`).join('');
  document.body.appendChild(n);
  n.onclick=e=>{const b=e.target.closest('[data-nav]');if(!b)return;tone([620,930],.035);const k=b.dataset.nav;NAVK=k;
    if(k==='home')home();else if(k==='learn')openLearn();else if(k==='play')openPlay();else if(k==='treasure')openTreasure();else openParents()}}
let NAVK='home';
function navSync(){const n=$('nav');if(!n)return;const inGame=!$('game').hidden&&G&&G.name!=='map'&&G.name!=='page';const show=!inGame&&$('finish').hidden&&!(($('intro')||{}).hidden===false);
  n.hidden=!show;document.body.classList.toggle('hasnav',show);
  let k=!$('home').hidden?'home':!$('hub').hidden?(HUBK?'learn':'home'):NAVK;n.querySelectorAll('[data-nav]').forEach(b=>{b.classList.toggle('on',b.dataset.nav===k);const t=b.querySelector('b');t.textContent=EN()?t.dataset.en:t.dataset.el})}
function openLearn(){NAVK='learn';page(tr('📚 Μαθαίνω','📚 Learn'));G.o.pb=home;const nl=pNext('l'),nm=pNext('m');
  stage().innerHTML=`<div class="games subj"><button class="tile subj" data-p="l" style="--c:var(--t2)"><div class="ico">📗</div><b>${tr('Ο δρόμος της Γλώσσας','The reading road')}</b><span>${nl?nl.U.title+' · '+nl.n.title:'⭐'}</span></button>
   <button class="tile subj" data-p="m" style="--c:var(--t1)"><div class="ico">📘</div><b>${tr('Ο δρόμος των Μαθηματικών','The maths road')}</b><span>${nm?nm.U.title+' · '+nm.n.title:'⭐'}</span></button></div>
   <p class="wbh">📚 ${tr('Βιβλιοθήκη: όλα τα βιβλία, τα τετράδια και τα τεστ','Library: all books, workbooks and tests')}</p>
   <div class="games"><button class="tile" data-h="l" style="--c:var(--t6)"><div class="ico">📓</div><b>${tr('Γλώσσα','Reading')}</b><span>${tr('Βιβλίο, τετράδια, τεστ','Book, workbooks, tests')}</span></button>
   <button class="tile" data-h="m" style="--c:var(--t3)"><div class="ico">📒</div><b>${tr('Μαθηματικά','Maths')}</b><span>${tr('Βιβλίο, τετράδια, τεστ','Book, workbooks, tests')}</span></button></div>`;
  stage().querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>openPath(b.dataset.p));stage().querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{NAVK='learn';openHub(b.dataset.h)})}
function openPlay(){NAVK='play';page(tr('🎮 Παίζω','🎮 Play'));G.o.pb=home;
  stage().innerHTML=`<div class="games"><button class="tile" data-g="l" style="--c:var(--t2)"><div class="ico">🔤</div><b>${tr('Παιχνίδια Γλώσσας','Reading games')}</b><span>${tr('Διαβάζω, γράφω, ακούω','Read, write, listen')}</span></button>
   <button class="tile" data-g="m" style="--c:var(--t1)"><div class="ico">🔢</div><b>${tr('Παιχνίδια Μαθηματικών','Maths games')}</b><span>${tr('Αριθμοί, πράξεις, σχήματα','Numbers, sums, shapes')}</span></button>
   <button class="tile" data-g="i" style="--c:var(--t6)"><div class="ico">🏝️</div><b>${tr('Το νησί μου','My island')}</b><span>${tr('Στόλισέ το με τα ⭐','Decorate it with your ⭐')}</span></button>
   <button class="tile" data-g="d" style="--c:var(--t4)"><div class="ico">🎯</div><b>${tr('Η σημερινή εξάσκηση','Today\'s practice')}</b><span>${tr('10 ερωτήσεις για σήμερα','10 questions for today')}</span></button></div>`;
  stage().querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=b.dataset.g;if(g==='i')return openIsland();if(g==='d')return startDaily();NAVK='play';openHub(g);
    setTimeout(()=>{const t=g==='l'?$('hgL1'):$('hgMg');if(t)t.scrollIntoView({block:'start'})},60)})}

function schoolMix(mix){
  if(S.schoolL>=0&&LLESSONS[S.schoolL]){shuffle(LLESSONS[S.schoolL].ls.filter(l=>l.mix)).slice(0,2).forEach(l=>{const m=pick(l.mix);if(m&&NOPRAC.indexOf(m[0])<0)mix.push(m)})}
  if(S.schoolM>=0&&UNITS[S.schoolM]){shuffle(UNITS[S.schoolM].c.filter(c=>c[1]!=='r')).slice(0,2).forEach(c=>{const m=pick(cmix(c));if(m&&NOPRAC.indexOf(m[0])<0)mix.push(m)})}
}
function dailyMix(){
  const mix=[];schoolMix(mix);const hd=Math.min(3,hwDue().length);for(let i=0;i<hd;i++)mix.push(['ccw',{set:ALL}]);const ks=knownSet(),lv=f=>LANGG.indexOf(f)>=0?{set:ks}:undefined;
  // 1) the games with the lowest score (at least 3 tries)
  const acc=k=>{const g=S.gs[k];return g[0]/(g[0]+g[1])};
  Object.keys(S.gs).filter(k=>ROUNDS[k]&&NOPRAC.indexOf(k)<0&&S.gs[k][0]+S.gs[k][1]>=3&&acc(k)<.85).sort((a,b)=>acc(a)-acc(b)).slice(0,3)
    .forEach(k=>{mix.push([k,lv(k)]);mix.push([k,lv(k)])});
  // 2) letters that get mixed up: practise them side by side
  Object.keys(S.conf).sort((a,b)=>S.conf[b]-S.conf[a]).map(k=>k.split('→')).filter(([a,b])=>ALL.indexOf(a)>=0&&ALL.indexOf(b)>=0).slice(0,2)
    .forEach(([a,b])=>{const set=[a,b].concat(shuffle(ks.filter(x=>x!==a&&x!==b)).slice(0,3));mix.push(['letter',{set,nw:a}]);mix.push(['missw',{set,nw:b}])});
  // 3) a little review of lessons already finished (spaced repetition)
  const done=shuffle(langAll().filter(l=>S.done[l.id])).slice(0,2).concat(shuffle(mathAll().filter(c=>S.done[c[0]])).slice(0,2));
  done.forEach(l=>{const m=l.mix?pick(l.mix):pick(cmix(l));if(m&&NOPRAC.indexOf(m[0])<0)mix.push(m)});
  // 4) nothing played yet: start with the next lesson of each book
  if(mix.length<4){const nl=langAll().find(l=>!S.done[l.id]),nm=mathAll().find(c=>!S.done[c[0]]);
    if(nl)nl.mix.slice(0,4).forEach(m=>mix.push(m));if(nm)cmix(nm).forEach(m=>{if(NOPRAC.indexOf(m[0])<0)mix.push(m)})}
  return mix.length?mix:[['add'],['readw',{set:ALL}],['compare'],['missw',{set:ALL}]];
}
function startDaily(){start('mix',{daily:1,tt:tr('🎯 Η σημερινή εξάσκηση','🎯 Today\'s practice'),mix:dailyMix(),total:10})}
function renderDaily(){
  let d=$('daily');if(!d){d=document.createElement('div');d.id='daily';$('cont').parentNode.insertBefore(d,$('cont'))}
  const t=today(),p=Math.min(100,Math.round(t.r*100/DGOAL)),doneToday=S.dailyDone&&S.dailyDone[dkey()];
  d.innerHTML=`<button class="daily${doneToday?' did':''}" id="dailyBtn"><span class="ring" style="--p:${p}"><b>${doneToday?'✓':'🎯'}</b></span>
    <span><b>${doneToday?tr('Μπράβο! Έκανες τη σημερινή εξάσκηση','Well done! Today\'s practice is done'):tr('Η σημερινή εξάσκηση','Today\'s practice')}</b>
    <span>${t.r>=DGOAL?`✓ ${DGOAL}/${DGOAL}${t.r>DGOAL?' · +'+(t.r-DGOAL)+' '+tr('έξτρα','extra'):''}`:`⭐ ${t.r}/${DGOAL}`}</span></span><span class="go">▶</span></button>`;
  $('dailyBtn').onclick=startDaily;
}
renderCont=(f=>function(){f();renderDaily();try{renderGo()}catch(e){console.error(e)}})(renderCont);
navBuild();setInterval(navSync,250);
// a soft 'pop' on every menu button, so the child knows the tap worked
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tile,.cont button,.daily,.iconbtn.nav,.chip,.pill,#intro');if(b)tone([620,930],.035)},true);
openParents=(f=>function(ok){f(ok);if(ok&&G&&G.name==='page')stage().insertAdjacentHTML('beforeend',`<p class="counter" style="opacity:.7">${tr('έκδοση ','version ')+APPV}</p>`)})(openParents);
// a new island is not empty: three welcome gifts
openIsland=(f=>function(){let gift=false;if(!S.islGift){S.islGift=1;if(!S.isl.length){S.isl.push({e:'🌴',x:38,y:48},{e:'🌼',x:60,y:58},{e:'🐚',x:30,y:88});gift=true}save()}
  f();if(gift){toast('🎁 '+tr('Δώρο! Το πρώτο σου φοινικόδεντρο, ένα λουλούδι κι ένα κοχύλι.','A gift! Your first palm tree, a flower and a shell.'));const r=$('isl').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,24,['🎁','✨','⭐',null],1.2);tone([523,659,784,1046],.1)}})(openIsland);

/* ================= 3. Back up and move the progress; install on the home screen ================= */
const allKeys=()=>['hoopoe-kids'].concat(KPROF.list.map(k=>kidKey(k.id)));
function backupCode(){save();const data={};allKeys().forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data[k]=v});
  return btoa(unescape(encodeURIComponent(JSON.stringify({app:'nisi',v:1,at:dkey(),data}))))}
function restoreFrom(code){
  let o;try{o=JSON.parse(decodeURIComponent(escape(atob(code.trim().replace(/\s/g,'')))))}catch(e){try{o=JSON.parse(code)}catch(e2){o=null}}
  if(!o||o.app!=='nisi'||!o.data){toast(tr('Ο κωδικός δεν είναι σωστός.','That code is not right.'));return}
  if(!confirm(tr('Να αντικατασταθεί η πρόοδος σε αυτή τη συσκευή με την αποθηκευμένη;','Replace the progress on this device with the saved one?')))return;
  try{Object.keys(o.data).forEach(k=>localStorage.setItem(k,o.data[k]))}catch(e){toast(tr('Δεν υπάρχει χώρος στη συσκευή.','No space on this device.'));return}
  location.reload();
}
let installEvt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
const installed=()=>!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
const isIOS=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function openBackup(){
  page(tr('Αποθήκευση προόδου','Save progress'));
  stage().innerHTML=`<div class="pcard"><h3>📲 ${tr('Στην αρχική οθόνη','On the home screen')}</h3>
     ${installed()?`<p>✅ ${tr('Η εφαρμογή είναι εγκατεστημένη. Η πρόοδος φυλάγεται με ασφάλεια.','The app is installed. Progress is kept safely.')}</p>`:
      `<p>${tr('Βάλτε την εφαρμογή στην αρχική οθόνη: ανοίγει σαν κανονική εφαρμογή, δουλεύει χωρίς ίντερνετ και η πρόοδος δεν σβήνεται.','Put the app on the home screen: it opens like a normal app, works offline and the progress is not erased.')}</p>
      ${installEvt?`<div class="row"><button class="pill main" id="instBtn">📲 ${tr('Εγκατάσταση','Install')}</button></div>`:''}
      <ul>${isIOS()?`<li>${tr('Πατήστε το κουμπί <b>Κοινή χρήση</b> ⬆️ κάτω στο Safari','Tap the <b>Share</b> button ⬆️ at the bottom of Safari')}</li><li>${tr('Επιλέξτε <b>«Προσθήκη στην οθόνη Αφετηρίας»</b> ➕','Choose <b>“Add to Home Screen”</b> ➕')}</li><li>${tr('Πατήστε <b>Προσθήκη</b>','Tap <b>Add</b>')}</li>`
        :`<li>${tr('Πατήστε το μενού <b>⋮</b> πάνω δεξιά στο Chrome','Tap the <b>⋮</b> menu at the top right of Chrome')}</li><li>${tr('Επιλέξτε <b>«Εγκατάσταση εφαρμογής»</b> ή <b>«Προσθήκη στην αρχική οθόνη»</b>','Choose <b>“Install app”</b> or <b>“Add to Home screen”</b>')}</li>`}</ul>`}</div>
   <div class="pcard"><h3>💾 ${tr('Αποθήκευση','Save')}</h3><p>${tr('Κρατήστε ένα αντίγραφο της προόδου όλων των παιδιών (αστέρια, μαθήματα, αυτοκόλλητα, νησί).','Keep a copy of every child\'s progress (stars, lessons, stickers, island).')}</p>
     <div class="row"><button class="pill main" id="bkFile">⬇️ ${tr('Αρχείο','File')}</button><button class="pill" id="bkCopy">📋 ${tr('Αντιγραφή κωδικού','Copy code')}</button></div>
     <textarea class="kname bkcode" id="bkOut" readonly rows="3" hidden></textarea></div>
   <div class="pcard"><h3>📥 ${tr('Επαναφορά ή μεταφορά σε άλλη συσκευή','Restore or move to another device')}</h3><p>${tr('Ανοίξτε το αρχείο ή επικολλήστε τον κωδικό στη νέα συσκευή.','Open the file or paste the code on the new device.')}</p>
     <div class="row"><label class="pill main" for="bkIn">📂 ${tr('Άνοιγμα αρχείου','Open file')}</label><input type="file" id="bkIn" accept=".json,.txt,application/json,text/plain" hidden></div>
     <textarea class="kname bkcode" id="bkPaste" rows="3" placeholder="${tr('Επικολλήστε εδώ τον κωδικό','Paste the code here')}"></textarea>
     <div class="row"><button class="pill" id="bkRestore">✅ ${tr('Επαναφορά','Restore')}</button></div></div>`;
  if($('instBtn'))$('instBtn').onclick=()=>{installEvt.prompt();installEvt.userChoice.then(()=>{installEvt=null;openBackup()},()=>{})};
  $('bkFile').onclick=()=>{const code=backupCode();try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download=`nisi-${dkey()}.txt`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('💾 '+tr('Αποθηκεύτηκε!','Saved!'))}catch(e){$('bkOut').hidden=false;$('bkOut').value=code}};
  $('bkCopy').onclick=()=>{const code=backupCode(),o=$('bkOut');o.hidden=false;o.value=code;o.select();
    const ok=()=>toast('📋 '+tr('Ο κωδικός αντιγράφηκε. Στείλτε τον στον εαυτό σας (π.χ. email).','Code copied. Send it to yourself (e.g. email).'));
    try{navigator.clipboard.writeText(code).then(ok,()=>{document.execCommand('copy');ok()})}catch(e){try{document.execCommand('copy');ok()}catch(e2){}}};
  $('bkIn').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>restoreFrom(String(r.result));r.readAsText(f)};
  $('bkRestore').onclick=()=>{const v=$('bkPaste').value;if(v.trim())restoreFrom(v)};
}
S.open=S.open||{};
['moreLang','moreMath'].forEach(id=>{const d=$(id);if(!d)return;d.open=S.open[id]!==false;d.addEventListener('toggle',()=>{S.open[id]=d.open;save()})});
$('rep').onclick=()=>{if(lastSay)speak(lastSay[0],lastSay[1])};
applyLang();
/* Fluent Emoji 3D pictures (Microsoft, MIT licence) instead of the phone's own emoji: they look the same on every phone and never show as empty boxes.
   A picture that cannot load falls back to the normal emoji. */
const EMAP={"⭐":"2b50","🗣️":"1f5e3-fe0f","📗":"1f4d7","📘":"1f4d8","🏝️":"1f3dd-fe0f","🎁":"1f381","👪":"1f46a","📓":"1f4d3","✍️":"270d-fe0f","🙈":"1f648","🐱":"1f431","👨‍👩‍👧":"1f468-200d-1f469-200d-1f467","👀":"1f440","✏️":"270f-fe0f","👂":"1f442","🃏":"1f0cf","📖":"1f4d6","📒":"1f4d2","📙":"1f4d9","🔢":"1f522","🔴":"1f534","✌️":"270c-fe0f","✋":"270b","🎲":"1f3b2","🥁":"1f941","⭕":"2b55","📏":"1f4cf","📊":"1f4ca","🚩":"1f6a9","🔟":"1f51f","➕":"2795","➖":"2796","❔":"2754","📝":"1f4dd","🏠":"1f3e0","✖️":"2716-fe0f","🔺":"1f53a","📍":"1f4cd","🐸":"1f438","🔁":"1f501","⚖️":"2696-fe0f","🐶":"1f436","🔵":"1f535","🐘":"1f418","🕒":"1f552","📅":"1f4c5","💶":"1f4b6","💰":"1f4b0","🔊":"1f50a","🍎":"1f34e","☀️":"2600-fe0f","🐟":"1f41f","🐦":"1f426","🚗":"1f697","⚽":"26bd","🌼":"1f33c","🌳":"1f333","🍌":"1f34c","🌙":"1f319","🐴":"1f434","🎂":"1f382","🦆":"1f986","🐻":"1f43b","🦁":"1f981","🥚":"1f95a","🥛":"1f95b","🍞":"1f35e","📚":"1f4da","🚌":"1f68c","✈️":"2708-fe0f","🚲":"1f6b2","🌧️":"1f327-fe0f","🍇":"1f347","🐄":"1f404","🐝":"1f41d","🦊":"1f98a","🤖":"1f916","🪶":"1fab6","🖍️":"1f58d-fe0f","🐌":"1f40c","🦜":"1f99c","🍀":"1f340","📦":"1f4e6","🧍":"1f9cd","🍪":"1f36a","🎈":"1f388","🐞":"1f41e","🐤":"1f424","🏀":"1f3c0","🍊":"1f34a","🕯️":"1f56f-fe0f","🍖":"1f356","👦":"1f466","👧":"1f467","💺":"1f4ba","🎒":"1f392","👃":"1f443","👄":"1f444","🙌":"1f64c","👣":"1f463","⬆️":"2b06-fe0f","⬇️":"2b07-fe0f","⬅️":"2b05-fe0f","➡️":"27a1-fe0f","🐬":"1f42c","🐙":"1f419","🐚":"1f41a","🐠":"1f420","🍐":"1f350","🍉":"1f349","🍒":"1f352","🐭":"1f42d","🎃":"1f383","🍓":"1f353","🍍":"1f34d","🏐":"1f3d0","🥧":"1f967","💧":"1f4a7","🐔":"1f414","🚂":"1f682","🏰":"1f3f0","🥕":"1f955","🎵":"1f3b5","🥔":"1f954","🍅":"1f345","🌵":"1f335","🍋":"1f34b","🍯":"1f36f","🌲":"1f332","🍄":"1f344","🦐":"1f990","💍":"1f48d","🍭":"1f36d","🔥":"1f525","❄️":"2744-fe0f","🍃":"1f343","🐍":"1f40d","⛵":"26f5","🧀":"1f9c0","⌚":"231a","🌊":"1f30a","✂️":"2702-fe0f","🔑":"1f511","🦓":"1f993","⏰":"23f0","🌡️":"1f321-fe0f","🐷":"1f437","🥄":"1f944","🐰":"1f430","🐒":"1f412","🐛":"1f41b","🍵":"1f375","👜":"1f45c","🐢":"1f422","🐧":"1f427","☂️":"2602-fe0f","🎩":"1f3a9","👟":"1f45f","👗":"1f457","👕":"1f455","☎️":"260e-fe0f","🎸":"1f3b8","🚀":"1f680","☁️":"2601-fe0f","⚡":"26a1","🚢":"1f6a2","🚁":"1f681","🚜":"1f69c","🚕":"1f695","🎨":"1f3a8","🐺":"1f43a","🦋":"1f98b","🐜":"1f41c","🦀":"1f980","🐳":"1f433","🔍":"1f50d","🎉":"1f389","🏃":"1f3c3","🏊":"1f3ca","💃":"1f483","🌌":"1f30c","🛣️":"1f6e3-fe0f","🛏️":"1f6cf-fe0f","🖊️":"1f58a-fe0f","🍽️":"1f37d-fe0f","🧒":"1f9d2","😴":"1f634","🤝":"1f91d","🦘":"1f998","🏫":"1f3eb","👫":"1f46b","🎭":"1f3ad","😜":"1f61c","🌸":"1f338","🧩":"1f9e9","💯":"1f4af","🐣":"1f423","🧺":"1f9fa","📶":"1f4f6","🔤":"1f524","🌉":"1f309","↔️":"2194-fe0f","🧮":"1f9ee","🍰":"1f370","📿":"1f4ff","🔠":"1f520","🔚":"1f51a","💬":"1f4ac","❗":"2757","🔗":"1f517","❓":"2753","🅰️":"1f170-fe0f","🏆":"1f3c6","🙏":"1f64f","🏅":"1f3c5","✨":"2728","🐹":"1f439","🐼":"1f43c","🐨":"1f428","🐯":"1f42f","🐮":"1f42e","🐵":"1f435","🦉":"1f989","🦄":"1f984","🦈":"1f988","🐊":"1f40a","🦒":"1f992","🐪":"1f42a","🐑":"1f411","🐐":"1f410","🦌":"1f98c","🐿️":"1f43f-fe0f","🦔":"1f994","🦚":"1f99a","🦢":"1f9a2","🐓":"1f413","🥉":"1f949","🥈":"1f948","🥇":"1f947","🌟":"1f31f","💫":"1f4ab","🗓️":"1f5d3-fe0f","👑":"1f451","🎯":"1f3af","🌴":"1f334","⛺":"26fa","⛲":"26f2","🌈":"1f308","🎡":"1f3a1","🔒":"1f512","🙂":"1f642","💾":"1f4be","🗑️":"1f5d1-fe0f","✅":"2705","⬜":"2b1c","▶️":"25b6-fe0f","📥":"1f4e5","⚠️":"26a0-fe0f","🔇":"1f507","🍳":"1f373","📌":"1f4cc","🚰":"1f6b0","🥫":"1f96b","🦇":"1f987","🐀":"1f400","🗺️":"1f5fa-fe0f","👨":"1f468","🥅":"1f945","☕":"2615","🧦":"1f9e6","🕰️":"1f570-fe0f","🔔":"1f514","🥜":"1f95c","💡":"1f4a1","🍈":"1f348","🚐":"1f690","🕸️":"1f578-fe0f","💛":"1f49b","🍕":"1f355","👸":"1f478","🛁":"1f6c1","🤴":"1f934","🍟":"1f35f","🦶":"1f9b6","🧥":"1f9e5","👔":"1f454","🍴":"1f374","🌽":"1f33d","📯":"1f4ef","🛢️":"1f6e2-fe0f","✉️":"2709-fe0f","❤️":"2764-fe0f","📲":"1f4f2","📋":"1f4cb","📂":"1f4c2"};
// our own storybook pictures (img/w), drawn in the app's style; they take the place of the 3D emoji where they exist
const WPIC={"🐜":"ant","🍎":"apple","🍌":"banana","🐻":"bear","🐝":"bee","🐦":"bird","🐪":"camel","🥕":"carrot","🐱":"cat","🐤":"chick","🐄":"cow","🐮":"cow","🦀":"crab","🐶":"dog","🦆":"duck","🐘":"elephant","🐟":"fish","🦊":"fox","🐸":"frog","🐐":"goat","🍇":"grapes","🐴":"horse","🦁":"lion","🍈":"melon","🐭":"mouse","🍄":"mushroom","🐙":"octopus","🍊":"orange","🦉":"owl","🐧":"penguin","🐷":"pig","🍍":"pineapple","🥔":"potato","🐰":"rabbit","🐀":"rat","🦈":"shark","🐑":"sheep","🐚":"shell","🦐":"shrimp","🐌":"snail","🐍":"snake","🍅":"tomato","🐢":"turtle","🐛":"worm","☀️":"sun","🌼":"flower","🌳":"tree","🌙":"moon","🎂":"cake","🥚":"egg","🥛":"milk","🍞":"bread","🌧️":"rain","🥧":"pie","💧":"water","🍒":"cherry","🌵":"cactus","🍋":"lemon","🍯":"honey","🌲":"fir","🔥":"fire","❄️":"snow","🍃":"leaf","🧀":"cheese","🌊":"sea","🍉":"watermelon","🍵":"tea","🍐":"pear","🎃":"pumpkin","☁️":"cloud","⚡":"lightning","🍳":"pan","🥜":"nut","🍕":"pizza","🍟":"chips","🌽":"corn","🌈":"rainbow","🌴":"palm","🚗":"car","⚽":"ball","🏠":"house","📚":"book","🚌":"bus","✈️":"plane","🚲":"bicycle","🏐":"volleyball","🚂":"train","🕯️":"candle","🏰":"castle","🎵":"note","💍":"ring","✏️":"pencil","🍭":"lollipop","⛵":"boat","⌚":"watch","✂️":"scissors","🔑":"key","⏰":"alarm","🌡️":"thermometer","🥄":"spoon","👜":"bag","☂️":"umbrella","🎩":"hat","👟":"shoe","👗":"dress","👕":"shirt","☎️":"phone","🎸":"guitar","🥁":"drum","🚀":"rocket","🚢":"ship","🚁":"helicopter","🚜":"tractor","🚕":"taxi","🎨":"palette","🐔":"hen","🦓":"zebra","🐒":"monkey","🐵":"monkey","🐺":"wolf","🦋":"butterfly","🐬":"dolphin","🐳":"whale","🦇":"bat","🦜":"parrot","🐯":"tiger","🐠":"tropicalfish","🐓":"rooster","🐹":"hamster","🐼":"panda","🐨":"koala","🦄":"unicorn","🐞":"ladybird","🐊":"crocodile","🦒":"giraffe","🦌":"deer","🐿️":"squirrel","🦔":"hedgehog","🦚":"peacock","🦢":"swan","👧":"girl","👨":"man","👸":"queen","🤴":"king","👂":"ear","👃":"nose","✋":"hand","🦶":"feet","📌":"pin","🚰":"tap","🥫":"tin","🛏️":"bed","🗺️":"map","🖊️":"pen","🥅":"net","☕":"mug","🧦":"sock","🕰️":"clock","🔔":"bell","⛺":"tent","💡":"lamp","🎁":"gift","🤖":"robot","📦":"box","🚐":"van","🕸️":"web","🛁":"bath","🧥":"coat","👔":"tie","🍴":"fork","📯":"horn","🛢️":"oil","✉️":"letter","❤️":"heart","⛲":"fountain","🎡":"bigwheel","⭐":"star","🗣️":"speaking","🎯":"target","📗":"bookgreen","📘":"bookblue","🏝️":"island","👪":"family","👨‍👩‍👧":"family","📓":"notebook","✍️":"writing","🙈":"monkeyhide","👀":"eyes","🃏":"cards","📖":"openbook","📒":"notebookyellow","📙":"bookorange","🔢":"numbers","🔴":"redball","✌️":"victory","🎲":"dice","⭕":"ring0","📏":"ruler","📊":"chart","🚩":"flag","🔟":"ten","➕":"plus","➖":"minus","❔":"question","📝":"memo","✖️":"times","🔺":"triangle","📍":"locpin","🔁":"repeat","⚖️":"scale","🔵":"blueball","🕒":"clockface","📅":"calendar","🗓️":"calendar","💶":"euro","💰":"moneybag","🔊":"speaker","🔤":"abc|abc_el","🔠":"ABC|ABCD","🧍":"person","🧺":"basket","⬇️":"down","⬆️":"up","⬅️":"left","➡️":"right","📿":"beads","🧩":"puzzle","🌉":"bridge","↔️":"leftright","🧮":"abacus","💯":"hundred","🍰":"cakeslice","🏆":"trophy","🔍":"magnifier","👫":"twokids","🎭":"masks","😴":"sleepy","🍓":"strawberry","😜":"wink","🙏":"pray","🌸":"blossom","💬":"speech","❗":"exclaim","🎉":"party","💛":"yellowheart","🔚":"ending","🏅":"medal","🎈":"balloon","🔒":"lock","🥇":"gold","🥈":"silver","🥉":"bronze","🌟":"glowstar","💫":"shootstar","👑":"crown","✨":"sparkles","🪶":"feather"};
// house-style pictures drawn with tools/pics/draw.py, replacing the remaining 3D emoji
Object.assign(WPIC,{"🎮": "gamepad", "👯": "hardpairs", "🐂": "ox", "🐣": "hatch", "🍪": "cookie", "🍆": "eggplant", "🍖": "drumstick", "🌰": "chestnut", "🍀": "clover", "🍫": "chocolate", "🏀": "basketball", "🎒": "backpack", "🏫": "school", "🧸": "teddy", "🧱": "bricks", "🧳": "suitcase", "👖": "jeans", "💎": "gem", "🐕": "dog", "🐇": "rabbit", "👞": "shoe", "🗝️": "key", "🗝": "key", "👣": "feet", "❓": "question", "⚠️": "exclaim", "⚠": "exclaim", "🏡": "house", "👦": "boy", "🧒": "child", "🏃": "runner", "🏊": "swimmer", "💃": "dancer", "👼": "angel", "🙌": "handsup", "🤝": "handshake", "🙂": "smiley", "👄": "mouth", "✅": "check", "⬜": "square", "🅰️": "letter_a", "🅰": "letter_a", "🌌": "galaxy", "🍽️": "plate", "🍽": "plate", "🏴‍☠️": "pirate", "🏴‍☠": "pirate", "💺": "seat", "💾": "floppy", "📂": "folder", "📋": "clipboard", "📥": "inbox", "📲": "phone_in", "📶": "signal", "🔇": "mute", "🔗": "link", "🔪": "knife", "🖍️": "crayon", "🖍": "crayon", "🗑️": "bin", "🗑": "bin", "🛣️": "road", "🛣": "road", "🦗": "cricket", "🦘": "kangaroo", "🪛": "screwdriver", "🪟": "window", "🪪": "idcard", "👥": "twokids", "👒": "strawhat", "📰": "newspaper", "🕊️": "dove", "🕊": "dove", "🖌️": "paintbrush", "🖌": "paintbrush", "🛋️": "sofa", "🛋": "sofa", "🥬": "lettuce", "🦅": "eagle", "🦛": "hippo"});
function etext(el){return el?[...el.childNodes].map(n=>n.nodeType===3?n.nodeValue:(n.alt||n.textContent||'')).join(''):''}
(()=>{if(!('MutationObserver' in window)||!document.createTreeWalker)return;
  Object.assign(EMAP,{"🏴‍☠️": "1f3f4-200d-2620-fe0f", "🧸": "1f9f8", "🔪": "1f52a", "🐕": "1f415", "🧱": "1f9f1", "🐇": "1f407", "🧳": "1f9f3", "👖": "1f456", "🪛": "1fa9b", "👞": "1f45e", "🌰": "1f330", "👼": "1f47c", "🦗": "1f997", "🪟": "1fa9f", "🍆": "1f346", "🪪": "1faaa", "💎": "1f48e", "🐂": "1f402", "🗝️": "1f5dd-fe0f", "👥": "1f465"});Object.assign(EMAP,{'🍫':'1f36b','🦛':'1f99b','🛋️':'1f6cb-fe0f','🛋':'1f6cb-fe0f','🖌️':'1f58c-fe0f','🖌':'1f58c-fe0f','🦅':'1f985','🥬':'1f96c','🏡':'1f3e1','👒':'1f452'});
  Object.keys(EMAP).forEach(k=>{const n=k.replace(/\uFE0F/g,'');if(n&&n!==k&&!EMAP[n])EMAP[n]=EMAP[k]});['▶','◀','↔'].forEach(k=>{delete EMAP[k]});
  Object.keys(WPIC).forEach(k=>{const n=k.replace(/\uFE0F/g,'');if(!WPIC[n])WPIC[n]=WPIC[k];if(!EMAP[k])EMAP[k]='w';if(n&&!EMAP[n])EMAP[n]='w'});
  const RE=new RegExp(Object.keys(EMAP).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+'(\uFE0F)?','g');
  const SKIP={SCRIPT:1,STYLE:1,TITLE:1,OPTION:1,TEXTAREA:1,INPUT:1,SELECT:1,NOSCRIPT:1};
  function back(){try{this.replaceWith(document.createTextNode(this.alt))}catch(e){}}
  function fix(tn){const p=tn.parentNode,s=tn.nodeValue;if(!p||SKIP[p.nodeName]||!s)return;RE.lastIndex=0;if(!RE.test(s))return;RE.lastIndex=0;
    const f=document.createDocumentFragment();let i=0,m;
    while((m=RE.exec(s))){if(m.index>i)f.appendChild(document.createTextNode(s.slice(i,m.index)));const em=m[0].replace(/\uFE0F$/,'')in EMAP&&!(m[0]in EMAP)?m[0].replace(/\uFE0F$/,''):m[0];
      const im=document.createElement('img');im.className='em';im.alt=m[0];im.draggable=false;im.decoding='async';im.onerror=back;let wp=WPIC[em]||WPIC[m[0]]||WPIC[m[0].replace(/\uFE0F/g,'')];if(wp&&wp.indexOf('|')>0)wp=wp.split('|')[S.lang==='el'?1:0];if(wp)im.classList.add('wp');im.src=wp?'img/w3/'+wp+'.webp':'img/e2/'+(EMAP[m[0]]||EMAP[em])+'.webp';f.appendChild(im);i=m.index+m[0].length}
    if(i<s.length)f.appendChild(document.createTextNode(s.slice(i)));p.replaceChild(f,tn)}
  function walk(n){if(n.nodeType===3){fix(n);return}if(n.nodeType!==1||SKIP[n.nodeName])return;const w=document.createTreeWalker(n,4),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(fix)}
  walk(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(walk)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
  // keep every picture on the phone for offline play (once, in the background)
  setTimeout(()=>{try{if(!navigator.onLine||localStorage.getItem('nisi-em')==='10')return;const all=[...new Set(Object.values(EMAP))].filter(c=>c!=='w').map(c=>'img/e2/'+c+'.webp').concat([...new Set([].concat(...Object.values(WPIC).map(w=>w.split('|'))))].map(w=>'img/w3/'+w+'.webp'));let k=0;
    const next=()=>{const batch=all.slice(k,k+12);k+=12;if(!batch.length){try{localStorage.setItem('nisi-em','10')}catch(e){}return}
      Promise.all(batch.map(u=>fetch(u).catch(()=>{}))).then(()=>setTimeout(next,150))};next()}catch(e){}},6000);
})();
if('serviceWorker' in navigator){
  const hadCtl=!!navigator.serviceWorker.controller;let reloaded=false;
  // a new version took over: reload once so the phone shows it straight away
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadCtl&&!reloaded){reloaded=true;location.reload()}});
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update()})}).catch(()=>{}));
}
