const prefix='sd-meu-treino-'+self.registration.scope+'-';
const cacheName=prefix+'v22';
const files=['./favicon.png','./apple-touch-icon.png','./icon-maskable-512.png','./biceps.png','./superiores.png','./superiores-extra.png','./inferiores.png','./aparelhos.png','./','./index.html','./main.js','./style.css','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith((async()=>{const c=await caches.open(cacheName);return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('./index.html'):null)||fetch(e.request)})())});
