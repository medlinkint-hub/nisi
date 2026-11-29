// shared helpers for the tests: a tiny static server and a browser page with a silent voice stub
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.jpg':'image/jpeg','.css':'text/css'};
function serve(){return new Promise(ok=>{const s=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith(path.sep)||f.endsWith('/'))f=path.join(f,'index.html');
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});
  s.listen(0,'127.0.0.1',()=>ok(s))})}
// opens the app with a fake device voice that "finishes" at once, natural voice off, timers sped up
async function openApp({lang='el',width=390,height=800}={}){
  const {chromium}=require('playwright');const srv=await serve();const port=srv.address().port;
  const browser=await chromium.launch();const page=await (await browser.newContext({viewport:{width,height}})).newPage();
  const errors=[];page.on('pageerror',e=>errors.push(String(e).slice(0,200)));
  await page.addInitScript(()=>{window.__spk=[];const V=[['Melina','el-GR'],['Samantha','en-US']].map(([name,lang])=>({name,lang,voiceURI:name,localService:true}));
    window.SpeechSynthesisUtterance=function(t){this.text=t};speechSynthesis.getVoices=()=>V;
    speechSynthesis.speak=u=>{if(u.text&&u.text.trim())__spk.push([u.lang,u.text]);setTimeout(()=>{u.onend&&u.onend()},5)}});
  await page.goto(`http://127.0.0.1:${port}/index.html`);await page.waitForTimeout(800);
  if(lang==='en')await page.click('[data-lang="en"]',{force:true});
  await page.evaluate("window.NOINTRO=1;S.natV2=1;S.natV3=1;S.nat=0;window._st=window.setTimeout;window.setTimeout=(f,t)=>_st(f,Math.min(t,40))");
  const close=async()=>{await browser.close();srv.close()};
  return {page,errors,close};
}
// plays up to n rounds of whatever game is open; returns the game name if it got stuck
async function play(page,n=12){
  for(let r=0;r<n;r++){
    if(!(await page.locator('#finish').isHidden()))return null;
    const nm=await page.evaluate('G&&(G.cur||G.name)');if(!nm||nm==='map'||nm==='page')return null;
    try{await page.waitForFunction("document.querySelectorAll('.stage [data-v],.stage [data-n],.stage [data-e],.stage [data-c]').length>0&&!busy||(G&&G.solve)||!document.getElementById('finish').hidden",null,{timeout:2500})}catch(e){}
    const r0=await page.evaluate('G.round');
    await page.evaluate("G.solve?G.solve():(()=>{for(let k=0;k<10&&!busy;k++)for(const x of document.querySelectorAll('.stage [data-v],.stage [data-n],.stage [data-e],.stage [data-c]')){if(busy)break;if(!x.classList.contains('used'))x.click()}})()");
    try{await page.waitForFunction(`G.round>${r0}||!document.getElementById('finish').hidden`,null,{timeout:3000})}catch(e){return nm}
    try{await page.waitForFunction('!busy||!document.getElementById("finish").hidden',null,{timeout:3000})}catch(e){}
  }
  return null;
}
// games the robot cannot play by clicking: drawing lines, the drag-and-drop mix, the pairs (memory) game and the
// picture dictionary (learn, it has no questions). They are not counted as failures.
const ROBOT_CANNOT=['lines','mix','memory','learn'];
function report(name,problems,extra=''){const ok=!problems.length;console.log(`${ok?'PASS':'FAIL'} ${name}${extra?' · '+extra:''}${ok?'':'\n  - '+problems.slice(0,25).join('\n  - ')}`);process.exitCode=ok?(process.exitCode||0):1}
module.exports={ROOT,serve,openApp,play,ROBOT_CANNOT,report};
