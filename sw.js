const cacheName='pilat192-ui2'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png'])).then(()=>self.skipWaiting()))
self.onfetch=e=>{if(!e.request.url.startsWith(self.registration.scope)||e.request.url.endsWith('.bin')||e.request.method!=='GET')return;e.respondWith(caches.open(cacheName).then(async c=>{let r=await c.match(e.request);if(r)return r;r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}))}
