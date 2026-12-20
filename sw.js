self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>new Response("<h1 style='font-family:sans-serif;color:#ccc;background:#1a1b1e'>Offline</h1>",{headers:{"Content-Type":"text/html"}})))});
