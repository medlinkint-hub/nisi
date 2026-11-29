// opens every step of the road (both subjects) and plays a few questions in each
const {openApp,play,ROBOT_CANNOT,report}=require('./lib');
const lang=process.argv[2]||'el';
(async()=>{const {page,errors,close}=await openApp({lang});const problems=[];
  await page.evaluate('S.openAll=1');
  const list=await page.evaluate("['l','m'].flatMap(s=>pFlat(pathOf(s)).flatMap(x=>x.n.steps.map((st,i)=>[s,x.n.key,i])))");
  for(const [s,k,i] of list){try{
    const nm=await page.evaluate(([s,k,i])=>{const x=pFlat(pathOf(s)).find(y=>y.n.key===k);stepGo(s,x.n,x.n.steps[i]);return G&&G.name},[s,k,i]);
    if(!nm||nm==='map'||nm==='page'){problems.push(`${s}:${k} step ${i+1} did not start`);continue}
    const st=await play(page,3);if(st&&!ROBOT_CANNOT.includes(st))problems.push(`${s}:${k} step ${i+1} stuck (${st})`);
    await page.evaluate("$('back').click()");const back=await page.evaluate("G&&G.name");if(back!=='page')problems.push(`${s}:${k} back did not return to the steps`);
  }catch(e){problems.push(`${s}:${k} step ${i+1}: `+String(e).slice(0,100))}}
  errors.forEach(e=>problems.push('page error: '+e));
  report(`road [${lang}]`,[...new Set(problems)],`${list.length} steps`);await close()})();
