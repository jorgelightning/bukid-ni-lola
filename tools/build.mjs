// Run before publishing: node tools/build.mjs
// Writes sw.js (the offline copy) with a version made from the files themselves,
// so any change reaches players the next time they open the game online.
import{readFileSync,writeFileSync}from'node:fs';
import{createHash}from'node:crypto';
const files=['index.html','style.css','manifest.webmanifest','vendor/phaser.min.js','vendor/jersey-15.woff2','icons/icon-192.png','icons/icon-512.png','icons/apple-180.png',...['main','play','ui','laro','state','maps','data','lang','bayan','art','audio','anyo','salamin','turo','dalaw','kalaro','pangarap','gusali','tahanan'].map(f=>'src/'+f+'.js')];
const h=createHash('sha256');for(const f of files)h.update(f).update(readFileSync(f));const v=h.digest('hex').slice(0,10);
writeFileSync('sw.js',`// Made by tools/build.mjs. Do not edit by hand.
const CACHE='bukid-${v}',FILES=${JSON.stringify(['./',...files.slice(1).map(f=>'./'+f)])};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bukid-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The saved copy answers first, so the game opens the same with or without internet.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>(r.mode==='navigate'?await c.match('./'):await c.match(r,{ignoreSearch:true}))||fetch(r)));});
`);
console.log('sw.js '+v+', '+files.length+' files');
