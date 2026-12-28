const C='bella-v6';
const CORE=['./','index.html','assets/css/style.css','assets/js/data.js','assets/js/smart-search.js','assets/js/app.js','assets/icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const isImg=/\.(webp|png|jpg|jpeg|svg)$/i.test(u.pathname);
const put=res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res};
if(isImg){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)));return}
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
