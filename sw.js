const SW_VER='4';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).catch(()=>new Response('Offline',{headers:{'Content-Type':'text/plain; charset=utf-8'}})));
});
