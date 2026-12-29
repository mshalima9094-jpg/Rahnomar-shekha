const C='rahnuma-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;
e.respondWith(fetch(r).then(x=>{const y=x.clone();if(x.ok)caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r)))});
