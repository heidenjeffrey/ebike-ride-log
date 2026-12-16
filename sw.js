const C='ride-log-v3',A=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.includes('tile.openstreetmap.org')||u.hostname.includes('arcgisonline.com'))return;
  if(u.origin===location.origin){ // app files: network first so updates show, cache when offline
    e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(u.hostname.endsWith('cdnjs.cloudflare.com')||u.hostname.endsWith('googleapis.com')||u.hostname.endsWith('gstatic.com'))){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res})))});
