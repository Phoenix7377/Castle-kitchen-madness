const CACHE_PREFIX='castle-kitchen-shell-';
const VERSION='1.0.1';
const CURRENT=CACHE_PREFIX+VERSION;
const META='castle-kitchen-meta';
const ACTIVE_KEY='/active-shell';
const FILES=['./','./index.html','./manifest.webmanifest','./version.json'];
async function activeCacheName(){const meta=await caches.open(META);return await meta.match(ACTIVE_KEY).then(r=>r?r.text():CURRENT)}
async function setActive(name){const meta=await caches.open(META);await meta.put(ACTIVE_KEY,new Response(name))}
self.addEventListener('install',event=>event.waitUntil(caches.open(CURRENT).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await setActive(CURRENT);const keys=(await caches.keys()).filter(k=>k.startsWith(CACHE_PREFIX)).sort();const keep=keys.slice(-2);await Promise.all(keys.filter(k=>!keep.includes(k)).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='ROLLBACK')event.waitUntil((async()=>{const keys=(await caches.keys()).filter(k=>k.startsWith(CACHE_PREFIX)).sort();const previous=keys.filter(k=>k!==CURRENT).at(-1);if(!previous){event.ports[0]?.postMessage({ok:false,message:'No previous cached release is available on this device yet. It becomes available after an earlier version has been installed.'});return}await setActive(previous);event.ports[0]?.postMessage({ok:true,version:previous.replace(CACHE_PREFIX,'')})})())});
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(url.origin!==location.origin)return;event.respondWith((async()=>{const selected=await activeCacheName();const cache=await caches.open(selected);const cached=await cache.match(event.request);if(cached)return cached;try{const response=await fetch(event.request);if(response.ok)cache.put(event.request,response.clone());return response}catch(e){return cached||(event.request.mode==='navigate'?cache.match('./index.html'):Response.error())}})())});
