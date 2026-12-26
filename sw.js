const C='studyflow-v33',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>new URL(e.request.url).origin==location.origin&&e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}return await caches.match(e.request)||r}).catch(()=>caches.match(e.request))));
