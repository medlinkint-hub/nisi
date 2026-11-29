// write mode: when the keypad replaces the answer buttons, those buttons must have shown exactly the
// value written on them (numbers / letters), and pictures must never be hidden behind a keypad
const {openApp,report}=require('./lib');
(async()=>{const problems=[];let rounds=0,pads=0;
  for(const lang of ['el','en']){const {page,errors,close}=await openApp({lang});
    for(const op of ["openWB('wm')","openWB('wp')","openWB('wl')","openWB('tm')"].concat(lang==='el'?["openWB('tl')"]:[])){await page.evaluate(op);const ids=await page.$$eval('.chap',e=>e.map(x=>x.dataset.ch));
      for(const id of ids){await page.evaluate(op);await page.evaluate(i=>document.getElementById('ch'+i).click(),id);
        for(let r=0;r<8;r++){await page.waitForTimeout(80);const st=await page.evaluate(()=>{const k=document.querySelector('.kpad');if(!k)return{k:0,g:G&&(G.cur||G.name)};const box=k.previousElementSibling;const bs=box?[...box.querySelectorAll('[data-v],[data-n]')]:[];
            return {k:1,g:G.cur||G.name,ok:bs.every(x=>(x.textContent||'').replace(/\s/g,'')===(x.dataset.v!==undefined?x.dataset.v:x.dataset.n)),pics:!!(box&&box.querySelector('img.em'))}});
          rounds++;if(st.k){pads++;if(!st.ok||st.pics)problems.push(`${lang}:${id} (${st.g}) keypad over ${st.pics?'pictures':'answers not written on the buttons'}`)}
          const nm=await page.evaluate('G&&G.name');if(!nm||nm==='map'||nm==='page'||!(await page.locator('#finish').isHidden()))break;
          const r0=await page.evaluate('G.round');await page.evaluate("G.solve?G.solve():(()=>{for(const x of document.querySelectorAll('.stage [data-v],.stage [data-n],.stage [data-k]')){if(busy)break;x.click()}})()");
          try{await page.waitForFunction(`G.round>${r0}||!document.getElementById('finish').hidden`,null,{timeout:1500})}catch(e){break}}}}
    errors.forEach(e=>problems.push(lang+' page error: '+e));await close()}
  report('keypad',[...new Set(problems)],`${rounds} questions, ${pads} with keypad`)})();
