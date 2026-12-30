const C='studyflow-v43',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
/* old copies must go: otherwise an earlier version can show up when offline */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('studyflow-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 const saved=()=>caches.open(C).then(async c=>await c.match(q,{ignoreSearch:true})||(q.mode=='navigate'?c.match('./'):undefined));
 /* the saved copy opens at once, even on a bad connection; a newer one is fetched quietly for the next opening */
 e.respondWith(saved().then(hit=>{const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
