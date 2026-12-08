// Naikkan angka VERSI setiap kali index.html diperbarui, supaya HP/laptop dapat tombol "Update Sekarang"
const VERSI='tokotidi-v1.2.0',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=VERSI).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data=='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;let u=new URL(e.request.url);if(u.origin!=location.origin&&!/cdn\.jsdelivr\.net/.test(u.host))return;e.respondWith(fetch(e.request).then(r=>{let own=new URL(e.request.url).origin==location.origin;if((r.ok&&own)||(r.type=='opaque'&&/cdn\.jsdelivr\.net/.test(e.request.url))){let c=r.clone();caches.open(VERSI).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
