const C='ride-log-v2',A=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.hostname.includes('tile.openstreetmap.org'))return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(u.origin===location.origin||u.hostname.endsWith('cdnjs.cloudflare.com')||u.hostname.endsWith('googleapis.com')||u.hostname.endsWith('gstatic.com'))){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res})))});