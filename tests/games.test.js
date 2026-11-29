// plays every game, every workbook lesson and every book chapter (Greek and English)
const {openApp,play,ROBOT_CANNOT,report}=require('./lib');
const lang=process.argv[2]||'el';
(async()=>{const {page,errors,close}=await openApp({lang});const problems=[];
  const games=await page.evaluate("Object.keys(ROUNDS).filter(k=>!['tracel'].includes(k))");
  for(const g of games){try{await page.evaluate(`start('${g}')`);const s=await play(page);if(s&&!ROBOT_CANNOT.includes(s))problems.push('stuck in game '+g+' ('+s+')')}catch(e){problems.push(g+': '+String(e).slice(0,100))}}
  const openers=['openMap()','openLangMap()',"openWB('wl')","openWB('wh')","openWB('wm')","openWB('wp')","openWB('tm')"].concat(lang==='el'?["openWB('tl')"]:[]);
  let lessons=0;
  for(const op of openers){await page.evaluate(op);const ids=await page.$$eval('.chap',e=>e.map(x=>x.dataset.ch));
    for(const id of ids){try{await page.evaluate(op);await page.evaluate(i=>document.getElementById('ch'+i).click(),id);await page.waitForTimeout(300);lessons++;const s=await play(page);if(s&&!ROBOT_CANNOT.includes(s))problems.push(`stuck in ${op} ${id} (${s})`)}catch(e){problems.push(`${op} ${id}: `+String(e).slice(0,100))}}}
  errors.forEach(e=>problems.push('page error: '+e));
  report(`games [${lang}]`,[...new Set(problems)],`${games.length} games, ${lessons} lessons`);await close()})();
