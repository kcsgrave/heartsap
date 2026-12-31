const C='heartsap-507dea104b';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-512-m.png','music-ari.js','music-home.js','music-kabuto.js','music-kamakiri.js','music-king.js','music-sasori.js','music-yaga.js','heartsap-extra.js','heartsap-retro.html'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('heartsap-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// saved copy first so it opens fast and offline; a new upload installs in the background and shows next launch
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(h=>h||fetch(r).then(n=>{if(n.ok||n.type==='opaque'){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n})))});
