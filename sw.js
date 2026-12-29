const CACHE='boombino-v5';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','peerjs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('boombino-')||k.startsWith('kitchen-table-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// newest version when online, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
