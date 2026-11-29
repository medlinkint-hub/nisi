// every phrase spoken in the tests and the road must have a recorded natural voice
const {openApp,play,report}=require('./lib');
const lang=process.argv[2]||'el';
(async()=>{const {page,errors,close}=await openApp({lang});
  await page.evaluate(()=>{window.__miss=new Set();const tl=L().tts;const o=window.speak;window.speak=function(t){if(t&&t.trim()&&!natPlan(t,tl))__miss.add(t);return o.apply(this,arguments)};
    const on=window.sayNat;window.sayNat=function(t){const x=SAYT[(t||'').trim()]||t;if(x&&!natPlan(x,tl))__miss.add('[nat] '+t);return on.apply(this,arguments)};natPlay=()=>{};ttsSpeak=()=>{};S.openAll=1});
  const list=await page.evaluate("['l','m'].flatMap(s=>pFlat(pathOf(s)).flatMap(x=>x.n.steps.map((st,i)=>[s,x.n.key,i])))");
  for(const [s,k,i] of list){try{await page.evaluate(([s,k,i])=>{const x=pFlat(pathOf(s)).find(y=>y.n.key===k);stepGo(s,x.n,x.n.steps[i])},[s,k,i]);await play(page,4)}catch(e){}}
  const miss=await page.evaluate('[...__miss]');
  errors.forEach(e=>miss.push('page error: '+e));
  report(`natural voice [${lang}]`,miss,`${list.length} steps`);await close()})();
