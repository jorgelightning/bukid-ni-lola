// Run before publishing: node tools/build.mjs
// Writes sw.js (the offline copy) with a version made from the files themselves,
// so any change reaches players the next time they open the game online.
import{readFileSync,writeFileSync}from'node:fs';
import{createHash}from'node:crypto';
import{execSync}from'node:child_process';
const files=['index.html','style.css','manifest.webmanifest','vendor/phaser.min.js','vendor/tanda.ttf','icons/icon-192.png','icons/icon-512.png','icons/apple-180.png',...['main','play','pinta','pintatao','pintabukid','pintahayop','pintagusali','pintabayan','pintaloob','pintagamit','pintakuwento','pintadagat','pintagubat','pintalaro','pintaluto','pintasalita','pintauwi','pintamenu','ui','laro','state','maps','data','lang','bayan','art','audio','boses','anyo','salamin','turo','dalaw','kalaro','kaibigan','pangarap','gusali','tahanan','lipat','tulong','bersyon','petsa','kusina','bukid','balita','benta','hapag','premyo','hayop','gubat','ligaw','dagat','surf','sakay','gabay','pagdating','gising','lupa','kodigo','aralin','paaralan','tulungan','lago','kainan','kainanui','bungad','aklat','titik','tinig'].map(f=>'src/'+f+'.js')];
// Every file the game loads must be in the list above, or the game stays blank without internet.
const kulang=[...new Set(files.filter(f=>f.startsWith('src/')).flatMap(f=>[...readFileSync(f,'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]\.\/([\w-]+\.js)['"]/g)].map(m=>'src/'+m[1])))].filter(f=>!files.includes(f));
if(kulang.length){console.error('Missing from the offline list: '+kulang.join(', '));process.exit(1);}
const h=createHash('sha256');for(const f of files)h.update(f).update(readFileSync(f));const v=h.digest('hex').slice(0,10);
// The number players see. A changed game must never go out under a number that is already published.
const n=+readFileSync('src/bersyon.js','utf8').match(/N=(\d+)/)[1];let old='';try{old=execSync('git show HEAD:sw.js',{stdio:['ignore','pipe','ignore']}).toString();}catch(e){}
if(+(old.match(/BERSYON=(\d+)/)||[])[1]>=n&&!old.includes('bukid-'+v)){console.error('The game changed. Raise N in src/bersyon.js above '+n+', then build again.');process.exit(1);}
const{BAGO}=await import('../src/bersyon.js');
writeFileSync('sw.js',`// Made by tools/build.mjs. Do not edit by hand.
// BAGO=${JSON.stringify(BAGO)}
const BERSYON=${n},CACHE='bukid-${v}',FILES=${JSON.stringify(['./',...files.slice(1).map(f=>'./'+f)])};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bukid-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Voices that were made again or are no longer used leave the phone when the fresh list comes in.
const linis=async(c,n)=>{try{const l=await n.json();if(!l||Array.isArray(l))return;for(const q of await c.keys()){const u=new URL(q.url),id=decodeURIComponent(u.pathname.split('/').pop());if(id==='list.json')continue;const v=l[id.replace('.mp3','')];if(v===undefined||(u.searchParams.get('v')||'')!==v)await c.delete(q);}}catch(x){}};
// The saved copy answers first, so the game opens the same with or without internet.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 // Spoken Tagalog (audio/tl) is not in the first install. Each file is fetched when first played and kept in its own cache, so it works offline afterwards. The list is fetched fresh when online.
 if(u.pathname.includes('/audio/tl/'))return e.respondWith(caches.open('boses').then(async c=>{const fresh=u.pathname.endsWith('list.json');if(!fresh){const k=await c.match(r);if(k)return k;}
  try{const n=await fetch(r);if(n.ok){if(fresh)e.waitUntil(linis(c,n.clone()));c.put(r,n.clone());}return n;}catch(x){return(await c.match(r))||Response.error();}}));
 e.respondWith(caches.open(CACHE).then(async c=>(r.mode==='navigate'?await c.match('./'):await c.match(r,{ignoreSearch:true}))||fetch(r)));});
`);
console.log('version '+n+', sw.js '+v+', '+files.length+' files');
