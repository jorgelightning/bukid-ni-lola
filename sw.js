// Made by tools/build.mjs. Do not edit by hand.
const BERSYON=19,CACHE='bukid-e171f2be36',FILES=["./","./style.css","./manifest.webmanifest","./vendor/phaser.min.js","./vendor/jersey-15.woff2","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-180.png","./src/main.js","./src/play.js","./src/ui.js","./src/laro.js","./src/state.js","./src/maps.js","./src/data.js","./src/lang.js","./src/bayan.js","./src/art.js","./src/audio.js","./src/anyo.js","./src/salamin.js","./src/turo.js","./src/dalaw.js","./src/kalaro.js","./src/pangarap.js","./src/gusali.js","./src/tahanan.js","./src/tulong.js","./src/bersyon.js","./src/petsa.js","./src/kusina.js","./src/bukid.js","./src/balita.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bukid-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The saved copy answers first, so the game opens the same with or without internet.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>(r.mode==='navigate'?await c.match('./'):await c.match(r,{ignoreSearch:true}))||fetch(r)));});
