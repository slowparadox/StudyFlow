const C='studyflow-v35',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
/* old copies must go: otherwise an earlier version can show up when offline */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('studyflow-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 const saved=()=>caches.open(C).then(async c=>await c.match(q,{ignoreSearch:true})||(q.mode=='navigate'?c.match('./'):undefined));
 e.respondWith(fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(q,x));return r}return await saved()||r}).catch(saved))});
