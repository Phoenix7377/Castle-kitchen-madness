const CACHE_PREFIX='castle-kitchen-shell-';
const VERSION='1.0.0';
const CURRENT=CACHE_PREFIX+VERSION;
const FILES=['./','./index.html','./manifest.webmanifest','./version.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CURRENT).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=(await caches.keys()).filter(k=>k.startsWith(CACHE_PREFIX)).sort();const keep=keys.slice(-2);await Promise.all(keys.filter(k=>!keep.includes(k)).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(url.origin!==location.origin)return;event.respondWith((async()=>{const cache=await caches.open(CURRENT);const cached=await cache.match(event.request);if(cached)return cached;try{const response=await fetch(event.request);if(response.ok)cache.put(event.request,response.clone());return response}catch(e){return cached|| (event.request.mode==='navigate'?cache.match('./index.html'):Response.error())}})())});
