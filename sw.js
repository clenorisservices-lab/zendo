const V='zyqr-2.15',FILES=['./','index.html','app.css','app.js','vendor.js','qr.js','zyqr-logo.jpg','zyqr-cover.jpg','zyqr-splash.jpg','zyqr-icon-192.png','zyqr-icon-512.png','apple-touch-icon.png','favicon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('index.html'):undefined)).then(m=>m||fetch(r))))});
