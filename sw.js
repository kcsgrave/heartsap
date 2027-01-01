const C='heartsap-71969ea39a';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-512-m.png','music-ari.js','music-home.js','music-intro.js','music-kabuto.js','music-kamakiri.js','music-king.js','music-sasori.js','music-select.js','music-yaga.js','heartsap-retro.html','intro-video.js'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('heartsap-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// saved copy first so it opens fast and offline; a new upload installs in the background and shows next launch
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const g=r.headers.get('range');
if(g){e.respondWith(caches.match(r.url).then(h=>h?h.arrayBuffer().then(b=>{const m=/bytes=(\d*)-(\d*)/.exec(g)||[],n=b.byteLength,s=m[1]?+m[1]:n-+m[2],t=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;return new Response(b.slice(s,t+1),{status:206,headers:{'Content-Type':h.headers.get('Content-Type')||'video/mp4','Content-Range':'bytes '+s+'-'+t+'/'+n,'Content-Length':String(t-s+1),'Accept-Ranges':'bytes'}})}):fetch(r)));return}
e.respondWith(caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(h=>h||fetch(r).then(n=>{if(n.ok||n.type==='opaque'){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n})))});
