const V='zyqr-v19',FILES=['./','index.html','app.css','app.js','vendor.js','qr.js','zyqr-logo.jpg','zyqr-cover.jpg','zyqr-splash.jpg','zyqr-icon-192.png','favicon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const cached=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html').then(x=>x||caches.match('./')):undefined));
 e.respondWith(new Promise(ok=>{let done=false;const fin=v=>{if(!done&&v){done=true;ok(v)}};
  const t=setTimeout(()=>cached().then(fin),3000);
  fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{clearTimeout(t);if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}fin(res)}).catch(()=>{clearTimeout(t);cached().then(m=>fin(m||Response.error()))})}))});
