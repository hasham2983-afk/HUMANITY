const CACHE='humanity-1000-foundation-v2';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const INDEX=new URL('./index.html',self.location.href).href;
const ROOT=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('humanity-1000-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;if(e.request.mode==='navigate'&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL(INDEX).pathname)){e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error('offline');return r}).catch(()=>caches.open(CACHE).then(c=>c.match(INDEX))));return}if(!FILES.some(f=>new URL(f,self.location.href).href===u.href))return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
