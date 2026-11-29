// small phone (320 px): nothing may stick out of the screen in any game or main screen
const {openApp,report}=require('./lib');
(async()=>{const {page,errors,close}=await openApp({width:320,height:640});const problems=[];
  const check=async where=>{const bad=await page.evaluate(()=>{const W=document.documentElement.clientWidth,out=[];
      if(document.documentElement.scrollWidth>W+1)out.push('page scrolls sideways ('+document.documentElement.scrollWidth+'px)');
      document.querySelectorAll('.stage button,.stage .opt,.tile,.pstep,.pn,.pcd,.pgo,.gobig').forEach(el=>{const r=el.getBoundingClientRect();if(r.width&&(r.right>W+2||r.left<-2))out.push((el.className||el.tagName).toString().slice(0,30)+' sticks out')});return [...new Set(out)].slice(0,3)});
    bad.forEach(b=>problems.push(where+': '+b))};
  for(const [n,js] of [['home','home()'],['learn','openLearn()'],['play','openPlay()'],['road l',"openPath('l')"],['road m',"openPath('m')"],['steps',"openStep('l',pFlat(pathOf('l'))[0].n.key)"],['hub l',"openHub('l')"],['hub m',"openHub('m')"],['parents','openParents(1)'],['treasure','openTreasure()']]){await page.evaluate(js);await page.waitForTimeout(250);await check(n)}
  const games=await page.evaluate("Object.keys(ROUNDS)");
  for(const g of games){try{await page.evaluate(`start('${g}')`);await page.waitForTimeout(250);await check('game '+g)}catch(e){problems.push(g+': '+String(e).slice(0,80))}}
  errors.forEach(e=>problems.push('page error: '+e));
  report('layout [320px]',problems,`${games.length} games + 10 screens`);await close()})();
