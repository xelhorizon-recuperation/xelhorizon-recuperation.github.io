// Copie complète du lecteur sur l’appareil. Une fois enregistrée, elle est servie d’ici, pas d’Internet : sa version ne change que si ce fichier change.
const NOM='xel-lecteur-91302c84feac',L=['./','index.html','icone.png'];
addEventListener('install',e=>e.waitUntil(caches.open(NOM).then(c=>c.addAll(L.map(x=>new Request(x,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('xel-lecteur-')&&x!==NOM).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(NOM).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r??fetch(e.request)));});
