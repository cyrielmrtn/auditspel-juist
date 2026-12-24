const C='auditspel-03f28aab',F=['./','index.html','manifest.webmanifest','icoon-180.png','icoon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x.startsWith('auditspel')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* de pagina zelf: kort proberen of er een nieuwere versie is, anders meteen de bewaarde */
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const lokaal=()=>caches.open(C).then(c=>c.match('index.html'));
 if(e.request.mode=='navigate')e.respondWith(Promise.race([fetch(e.request).then(r=>r.ok?r:Promise.reject()),new Promise((_,n)=>setTimeout(n,2000))]).catch(()=>lokaal().then(r=>r||fetch(e.request))));
 else e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
