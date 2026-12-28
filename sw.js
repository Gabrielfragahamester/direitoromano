// Guarda o painel no aparelho para que abra sem internet depois da primeira visita.
const C='casos-dcf414a658',F=['./','index.html','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('casos-')&&x!==C).map(x=>caches.delete(x))).then(a=>self.clients.claim().then(()=>a.length?self.clients.matchAll({type:'window'}).then(w=>w.forEach(j=>j.navigate(j.url).catch(()=>{}))):0)))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('./'):null)||fetch(e.request))))});
