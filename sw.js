const V='nisi-v65',A='nisi-voice2',E='nisi-emoji1';
const CORE=['./','index.html','css/app.css','fonts/nisi-greek-500.woff2','fonts/nisi-greek-700.woff2','fonts/nisi-greek-800.woff2','fonts/nisi-latin-500.woff2','fonts/nisi-latin-700.woff2','fonts/nisi-latin-800.woff2','js/voxt.js','js/app.js','js/write.js','manifest.json','icon-192.png','icon-512.png','img/m/hoopoe.webp','img/m/sky.svg','img/m/hoopoe-yay.webp','img/m/hoopoe-think.webp','img/m/hoopoe-read.webp'];
// cache:'reload' skips the browser's HTTP cache so a new version never stores an old copy
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==A&&x!==E).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(req,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(V).then(x=>x.put(req,c))}return r};
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  // the app code and styles (css/, js/): network first too, so a new version never mixes with an old file
  if(/\/(css|js)\/[\w-]+\.(css|js)$/.test(new URL(req.url).pathname)){
    e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>put(req,r)).catch(()=>caches.match(req,{ignoreSearch:true})));
    return;
  }
  // the page itself: network first (revalidated) so updates arrive at once, cached copy when offline
  if(req.mode==='navigate'||/\/([\w-]+\.html)?$/.test(new URL(req.url).pathname)){
    e.respondWith(fetch(req.url,{cache:'no-cache'}).then(r=>put(req,r)).catch(()=>caches.match(req,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
    return;
  }
  // recorded voice clips never change: keep them in their own cache that survives app updates
  // Safari asks for audio in byte ranges; let those go straight to the network
  if(req.headers.has('range'))return;
  if(/\/voice\/[a-z]+\/[0-9a-f]+\.mp3$/.test(new URL(req.url).pathname)){
    e.respondWith(caches.open(A).then(c=>c.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r}))));
    return;
  }
  // the Fluent emoji pictures never change either: their own lasting cache
  if(/\/img\/(e2?\/[0-9a-f-]+\.webp|w\/[a-z0-9-]+\.v\d+\.svg|w3\/[A-Za-z0-9_-]+\.webp)$/.test(new URL(req.url).pathname)){
    e.respondWith(caches.open(E).then(c=>c.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r}))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>{
    const net=fetch(req).then(r=>put(req,r)).catch(()=>hit);
    return hit||net;
  }));
});
