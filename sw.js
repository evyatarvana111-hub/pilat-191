const shell='pilat192-ui4';
self.oninstall=e=>e.waitUntil((async()=>{
const c=await caches.open(shell);
await c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png'].map(path=>new Request(path,{cache:'reload'})));
await self.skipWaiting()
})());
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
const req=e.request;
if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
if(req.mode==='navigate'){
 e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok)return r;throw Error()}).catch(async()=> (await caches.open(shell)).match('./index.html')));
}else if(['icon.png','manifest.webmanifest'].includes(req.url.slice(self.registration.scope.length))){
 e.respondWith(caches.open(shell).then(async c=>(await c.match(req))||fetch(req)))
}
}
