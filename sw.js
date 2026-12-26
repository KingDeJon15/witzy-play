/* Witzy offline worker. The page itself is fetched from the network first, so a new upload reaches
   installed phones on their next launch with a connection; everything falls back to the cache offline. */
const CACHE='witzy-1ddb5a1758';
const FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "art.js?v=b18fbda7", "anim.js?v=3bf7ed2b"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{ if(res.ok){ const copy=res.clone(); caches.open(CACHE).then(c=>c.put('index.html',copy)); } return res; })
      .catch(()=>caches.match('index.html')));
    return; }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));
});
