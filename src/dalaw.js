// Visiting: a farm packed into a link, and the friends saved on this device. No drawing here.
// The farm travels inside the link itself, after the #, so it is never sent to a server.
// A link can come from anyone, so everything in it is checked before it is used.
import{CROPS,ALAGA,DISH}from'./data.js';
import{PALAMUTI,DAANMAX,PALMAX,BAKMAX}from'./pangarap.js';
import{CLASSIC,PARTS,SUIT,goodLook}from'./anyo.js';
import{MAPS,sa,FRUIT,loteRect}from'./maps.js';
const FR=Object.keys(FRUIT),DK=Object.keys(DISH);
import{BUWAN,lumangPetsa}from'./petsa.js';
import*as st from'./state.js';
const KEY='bukid-ni-lola-friends',MAX=30,CELLS=220;
const T={weed:'w',rock:'r',stump:'s',patubig:'p',egg:'e'},BACK=Object.fromEntries(Object.entries(T).map(([a,b])=>[b,a]));
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const to64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const from64=s=>new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
// only what a visitor can see: name, look, field, animals, the season and how many dishes and ribbons
// o = the number of the farm, so a friend sees the real place. Farm 0 keeps the old kind of link
export const pack=S=>sa(S.bukid,()=>{
 const c=[],out=[],cell=o=>{if(!o)return'.';if(o.t!=='soil')return T[o.t]||'.';if(!o.k)return o.wet?'o':'d';let i=c.indexOf(o.k);if(i<0)i=c.push(o.k)-1;return String.fromCharCode(65+i)+(st.stage(o)+(o.wet?4:0));};
 for(const c of MAPS.farm.cells){const q=cell(S.grid[c.join()]),l=out[out.length-1];if(q.length===1&&l&&l[0]===q)l[1]++;else out.push([q,1]);}
 // version 98: the rows of land you own, tile by tile, so a friend sees what grows there
 const hz=[];S.lupa.forEach((q,i)=>{if(q.k!==1)return;const[a,b,e,d]=loteRect(MAPS.farm,i);for(let y=b;y<=d;y++)for(let x=a;x<=e;x++){const v=cell(S.grid[x+','+y]),l=hz[hz.length-1];if(v.length===1&&l&&l[0]===v)l[1]++;else hz.push([v,1]);}});
 const pets={};for(const k in S.pets)if(S.pets[k])pets[k]=[S.pets[k].n||'',S.pets[k].b||0];
 return to64(JSON.stringify({v:S.bukid?2:1,...(S.bukid?{o:S.bukid}:{}),i:S.id,n:S.name||'',l:PARTS.map(k=>(S.me||CLASSIC)[k]),s:S.suit||'',d:[S.season,S.day,S.buwan],h:S.hens,b:[Object.keys(S.best).length,S.ribbons.length],k:S.bond,u:S.gawa||0,...(S.bagong?{f:1}:{}),...(S.puwesto?.balon||S.puwesto?.punla||S.puwesto?.poso?{y:[S.puwesto.balon||0,S.puwesto.punla||0,...(S.puwesto.poso?[S.puwesto.poso]:[])]}:{}),...(S.tinda?.b>1?{t:[...(Array.isArray(S.puwesto?.tinda)?S.puwesto.tinda:[0,0]),...S.tinda.slot.slice(0,4).map(q=>q?DK.indexOf(st.info(q[0]).dish)+1:0)]}:{}),...(Object.values(S.daan||{}).some(v=>v!=='x')?{[hz.length?'j':'z']:Object.entries(S.daan).filter(q=>q[1]!=='x').map(([k,v])=>{const[x,y]=k.split(',').map(Number);return(x+32*y)*2+(v==='b'||v==='d'?1:0);})}:{}),...(S.palamuti?.length?{q:S.palamuti.map(([k,x,y])=>[Object.keys(PALAMUTI).indexOf(k),x,y])}:{}),...(S.lupa?.some(q=>q.k)?{w:S.lupa.map((q,i)=>q.k===3?[3,...q.puno.map(k=>FR.indexOf(k))]:[q.k===1&&!st.dumi(i)?2:q.k])}:{}),...(S.puno?.length?{r:S.puno.map(q=>[FR.indexOf(q[0]),q[1],q[2]])}:{}),...(S.putol?.length?{x:S.putol.map(k=>k.split(',').map(Number))}:{}),...(S.lawa?.length?{a:S.lawa.map(q=>[q.x,q.y,q.a])}:{}),c,g:out.map(([q,n])=>(n>1?n:'')+q).join(''),...(hz.length?{z:hz.map(([q,n])=>(n>1?n:'')+q).join('')}:{}),e:Object.keys(S.grid).filter(k=>S.grid[k].t==='egg'&&!MAPS.farm.field(...k.split(',').map(Number))).map(k=>k.split(',').map(Number)),p:pets}));});
// the packed farm as a checked object, or null if anything in it is wrong
export const unpack=code=>{try{
 if(typeof code!=='string'||code.length>16384)return null;const o=JSON.parse(from64(code));
 if(!o||o.v!==1&&o.v!==2||o.v===2&&!int(o.o,1,999999)||typeof o.i!=='string'||!/^[a-z0-9]{6,30}$/.test(o.i)||typeof o.g!=='string'||!Array.isArray(o.c)||o.c.length>26||!o.c.every(k=>typeof k==='string'&&own(CROPS,k))||!Array.isArray(o.l)||o.l.length!==PARTS.length)return null;
 const me=Object.fromEntries(PARTS.map((k,i)=>[k,o.l[i]]));if(!goodLook(me)||!Array.isArray(o.d)||!int(o.d[0],0,2)||!int(o.d[1],1,10)||!int(o.h,0,6))return null;
 const bukid=o.v===2?o.o:0,[buwan,day]=int(o.d[2],0,11)&&o.d[1]<8?[o.d[2],o.d[1]]:lumangPetsa(o.d[0],o.d[1]);return sa(bukid,()=>{
 const grid={};let n=0;const left=o.g.replace(/([A-Z])([0-7])|(\d{0,3})([.wrspedo])/g,(_,c,s,r,t)=>{
  const many=c?1:+(r||1);if(n+many>CELLS)throw 0;for(let i=0;i<many;i++,n++){const k=MAPS.farm.cells[n].join();
   if(c){const id=o.c[c.charCodeAt(0)-65];if(!id)throw 0;const d=CROPS[id].d,g=s%4;grid[k]={t:'soil',k:id,age:[0,1,Math.ceil(d/2),d][g],...(s>3?{wet:1}:{})};}
   else if(t==='d'||t==='o')grid[k]={t:'soil',...(t==='o'?{wet:1}:{})};else if(t!=='.')grid[k]={t:BACK[t]};}return'';});
 if(left||n!==CELLS)return null;
 for(const e of Array.isArray(o.e)?o.e.slice(0,12):[])if(Array.isArray(e)&&int(e[0],0,31)&&int(e[1],3,34)&&!st.solidAt('farm',e[0],e[1]))grid[e[0]+','+e[1]]={t:'egg'};
 const pets={};for(const k in o.p||{})if(own(ALAGA,k)||k==='kal'||/^h[0-5]$/.test(k)){const[a,b]=o.p[k];pets[k]={n:st.cleanName(a),b:int(b,0,10)?b:0};}
 const num=v=>int(v,0,999)?v:0;
 // decorations: only known ones, only on open ground, a road or a path, never two on one tile
 const palamuti=[],used=new Set();for(const e of Array.isArray(o.q)?o.q.slice(0,PALMAX+BAKMAX):[]){const k=Array.isArray(e)&&Object.keys(PALAMUTI)[e[0]];if(!k||!int(e[1],0,31)||!int(e[2],3,47))continue;const l=st.lapag(k,e[1],e[2]);if(!l.every(t=>!used.has(t)&&st.lapagan(...t.split(',').map(Number))))continue;for(const t of l)used.add(t);palamuti.push([k,e[1],e[2]]);}
 // the new land: 0 wild, 1 theirs and wild, 2 a clear field, 3 fruit trees, 4 a pond
 const lupa=[0,1,2].map(i=>{const e=Array.isArray(o.w)&&Array.isArray(o.w[i])?o.w[i]:[0],k=int(e[0],0,4)?e[0]:0;return k===3?{k:3,puno:[1,2,3,4,5,6].map(j=>FR[e[j]]||'mangga')}:k===2?{k:1,m:2}:{k};});
 // paths: only on the farm's own open ground
 // version 130: paths moved to j when the farm has its own rows, which were always in z: before, those rows took the paths' place
 const daan={},jz=Array.isArray(o.j)?o.j:o.z;for(const n of Array.isArray(jz)?jz.slice(0,DAANMAX):[]){if(!int(n,0,4000))continue;const c=n>>1,x=c%32,y=c>>5;if(y>=3&&!MAPS.farm.field(x,y)&&!MAPS.farm.solid.has(x+','+y))daan[x+','+y]=n%2?'b':'l';}
 // version 85: where they chose to put the well, the punlaan and the poso, anywhere on their land. The farm itself checks that the spot is good
 const spot=e=>Array.isArray(e)&&e.length===2&&int(e[0],0,31)&&int(e[1],3,47)?[e[0],e[1]]:null,puwesto={};if(Array.isArray(o.y)){const b=spot(o.y[0]),u=spot(o.y[1]);if(b)puwesto.balon=b;if(u)puwesto.punla=u;const ps=spot(o.y[2]);if(ps)puwesto.poso=ps;}
 // version 90: the window store, where it stands and what is on its shelf
 const tinda=Array.isArray(o.t)&&o.t.length>=2?o.t.slice(2,6).map(i=>int(i,1,DK.length)?DK[i-1]:''):null;if(tinda){const p=spot(o.t.slice(0,2));if(p)puwesto.tinda=p;}
 // version 93: the trees they planted and cut down, and the ponds they placed. The farm itself drops what does not fit
 const xy=e=>Array.isArray(e)&&int(e[0],0,31)&&int(e[1],3,47),puno=(Array.isArray(o.r)?o.r.slice(0,12):[]).filter(e=>Array.isArray(e)&&int(e[0],0,FR.length-1)&&xy(e.slice(1))).map(e=>[FR[e[0]],e[1],e[2]]),putol=(Array.isArray(o.x)?o.x.slice(0,40):[]).filter(xy).map(e=>e[0]+','+e[1]),lawa=(Array.isArray(o.a)?o.a.slice(0,2):[]).filter(e=>xy(e)&&(int(e[2],1,2)||int(-e[2],1,2))).map(e=>[e[0],e[1],e[2]]);
 let hanay=null;if(typeof o.z==='string'&&o.z.length<=600)try{const ts=[];lupa.forEach((q,i)=>{if(q.k!==1)return;const[a,b,e,d]=loteRect(MAPS.farm,i);for(let y=b;y<=d;y++)for(let x=a;x<=e;x++)ts.push(x+','+y);});let m=0;const h={};
  const rest=o.z.replace(/([A-Z])([0-7])|(\d{0,3})([.wrspedo])/g,(_,c,s,r,t)=>{const many=c?1:+(r||1);if(m+many>ts.length)throw 0;for(let i=0;i<many;i++,m++){const k=ts[m];
   if(c){const id=o.c[c.charCodeAt(0)-65];if(!id)throw 0;const d=CROPS[id].d,g=s%4;h[k]={t:'soil',k:id,age:[0,1,Math.ceil(d/2),d][g],...(s>3?{wet:1}:{})};}else if(t==='d'||t==='o')h[k]={t:'soil',...(t==='o'?{wet:1}:{})};else if(/[wrs]/.test(t))h[k]={t:BACK[t]};}return'';});
  if(!rest&&m===ts.length)hanay=h;}catch(e){}
 return{hanay,puno,putol,lawa,tinda,puwesto,daan,bagong:o.f===1?1:0,lupa,id:o.i,name:st.cleanName(o.n)||'Kaibigan',me,suit:typeof o.s==='string'&&own(SUIT,o.s)?o.s:'',season:BUWAN[buwan][2],buwan,day,bukid,hens:o.h,bond:int(o.k,0,10)?o.k:0,gawa:int(o.u,0,4)?o.u:0,dishes:num(o.b?.[0]),ribbons:num(o.b?.[1]),grid,pets,palamuti};});
}catch(e){return null;}};
export const link=S=>location.origin+location.pathname+'#dalaw='+pack(S);
// a whole message can be pasted, the link is found inside it
export const codeIn=text=>(/#dalaw=([A-Za-z0-9_-]+)/.exec(String(text||''))||[])[1]||'';
// ---- friends, kept apart from the farm, so starting over does not lose them
let store=null;try{store=globalThis.localStorage;}catch(e){}
const read=()=>{try{const o=JSON.parse(store.getItem(KEY));return o&&typeof o==='object'&&!Array.isArray(o)?o:{};}catch(e){return{};}};
const write=o=>{try{store.setItem(KEY,JSON.stringify(o));return true;}catch(e){return false;}};
export const friends=()=>Object.values(read()).map(q=>{const f=q&&unpack(q.c);return f&&{...f,at:+q.at||0};}).filter(Boolean).sort((a,b)=>b.at-a.at);
export const friend=id=>friends().find(f=>f.id===id);
// {f} saved, {f,isNew}, or {why}: bad, self, full or store. A newer link from the same friend replaces the old one
export const addFriend=(text,myId)=>{const c=codeIn(text),f=c&&unpack(c);if(!f)return{why:'bad'};if(f.id===myId)return{why:'self'};const o=read(),isNew=!own(o,f.id);if(isNew&&Object.keys(o).length>=MAX)return{why:'full'};o[f.id]={c,at:Date.now()};return write(o)?{f,isNew}:{why:'store'};};
export const dropFriend=id=>{const o=read();delete o[id];write(o);};
export const all=read;
export const merge=l=>{const o=read();for(const id in l||{}){const f=l[id]&&unpack(l[id].c);if(f&&f.id===id&&Object.keys(o).length<MAX&&(!own(o,id)||o[id].at<l[id].at))o[id]={c:l[id].c,at:+l[id].at||0};}write(o);};
export const WHY={bad:'That farm link is broken or incomplete. Ask your friend to send it again.',self:'That is your own farm. Send the link to a friend.',full:'You have '+MAX+' friends saved. Remove one first.',store:'This browser is not letting the game save your friend.'};
