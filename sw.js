self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('shop').then(c=>c.addAll(['./','manifest.json','icon-192.png'])))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('shop').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
