const CACHE='mappy4medot-v0.1.1-alt1';
const ASSETS=['./index.html','./style.css?alt=1','./app.js?alt=1','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);const results=await Promise.allSettled(ASSETS.map(a=>cache.add(a)));results.forEach((r,i)=>{if(r.status==='rejected')console.warn('Cache:',ASSETS[i],r.reason);});await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('mappy4medot-v0.1.1-alt')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(url.origin!==self.location.origin)return;event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)));});
