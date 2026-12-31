// Kodigo ng bukid: a copy of the farm kept online (the service is ../bukid-imbakan). The phone stays the main copy.
// Sending is quiet: when the game is hidden or closed, and at most every few minutes while the farm changes.
// It never blocks play and never shows a pop-up. A farm on this phone is replaced without asking only when this phone has nothing
// new since its last online save and another phone saved a newer one (one-step undo in localStorage 'bukid-kodigo-dati');
// when both changed, the player chooses.
import*as st from'./state.js';
import{pack}from'./dalaw.js';
import{DAYS,TAON,petsaText as petsaT}from'./petsa.js';
// The online save's address, the only place it is written. While it is empty, every online screen is hidden and nothing is sent.
export const IMBAKAN='https://bukid-imbakan.bukid-imbakan.workers.dev';
const KEY='bukid-kodigo-1';
// Cloudflare's robot check (Turnstile) site key, for jorgelightning.github.io. Empty = not shown. The service checks the
// answer only once its secret is set. On this computer Cloudflare's test key is used instead: it always passes
export const TURNSTILE='0x4AAAAAAG1ij-KdYINfsYGM';
const TS_TEST='1x00000000000000000000AA';
// account names: 3 to 12 small letters or numbers, never a real name. Typing is cleaned as you go
export const ngalan=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);
export const goodAcc=n=>/^[a-z0-9]{3,12}$/.test(n);
// the passwords everybody tries first (the service has the same rule). Only for a new password: an old one still signs in
const COMMON='password passw0rd qwerty qwertyui qwertyuiop asdfghjkl iloveyou sunshine princess football baseball superman welcome letmein trustno1 dragon monkey master admin computer internet whatever pokemon starwars mahalkita mahalko pilipinas philippines bukidnilola kalabaw lola'.split(' ');
export const madali=(p,name)=>{const t=p.toLowerCase(),w=t.replace(/[^a-z]+$/,''),step=[...t].slice(1).map((c,i)=>c.charCodeAt(0)-t.charCodeAt(i));
 return new Set(t).size<4||step.every(d=>d===1||d===-9)||step.every(d=>d===-1||d===9)||COMMON.includes(t)||COMMON.includes(w)||(!!name&&(t===name||w===name||t===name+name));};
const MADALI='That password is too easy to guess. Try two words and a number.';
// version 130: only blame the internet when it is the internet
export const bakitWala=r=>globalThis.navigator?.onLine===false?'No internet now.':r?.s?'The online save had a problem.':'The online save does not answer now.';
let store=null;try{store=globalThis.localStorage;}catch(e){}
const lokal=()=>{try{return['localhost','127.0.0.1'].includes(location.hostname);}catch(e){return false;}};
// on this computer only, a play test may point the game at a local copy of the service
export const saan=()=>IMBAKAN||(lokal()&&store?.getItem('bukid-imbakan-test'))||'';
// 20 of these, from the phone's own random numbers: 100 bits. No I, L, O or U, so nothing looks alike
export const AL='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export const gawaKodigo=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>AL[b&31]).join('');
// typing is forgiving: small letters, O for 0, I or L for 1, U for V; dashes and spaces drop out
export const ayusin=s=>String(s||'').toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/U/g,'V').split('').filter(c=>AL.includes(c)).join('');
export const pangkat=c=>c.match(/.{1,4}/g)||[];
export const tama=c=>typeof c==='string'&&c.length===20&&[...c].every(x=>AL.includes(x));
// the farm's fingerprint, to know if it changed since the last online copy ("seen" changes on every save, so it is left out)
// Keys are sorted, so the same farm gives the same fingerprint after a reload (a new farm's keys come back in another order)
const hash=t=>{let x=2166136261;for(let i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(16)+'.'+t.length;};
const ayos=v=>Array.isArray(v)?'['+v.map(x=>x===undefined||typeof x==='function'?'null':ayos(x)).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).filter(k=>v[k]!==undefined&&typeof v[k]!=='function').sort().map(k=>JSON.stringify(k)+':'+ayos(v[k])).join(',')+'}':JSON.stringify(v)??'null';
// Left out too: what changes with no play at all (the clock, where you stand, a little tiredness, how often the game was started),
// so walking about or leaving the game open is not "new play" that would need a question
export const bakas=S=>{const{kd,ber,...R}=S||{};return hash(ayos({...R,seen:0,min:0,x:0,y:0,d:0,map:0,hilo:0,stat:R.stat?{...R.stat,begun:0}:0}));};
const bakasLuma=S=>hash(JSON.stringify({...S,seen:0})); // versions up to 42 kept this one
// has this phone's farm stayed as it was at its last good online save?
export const pareho=(S,k)=>!!(S&&k?.h)&&(bakas(S)===k.h||bakasLuma(S)===k.h);
// one-step undo: the farm this phone had before the last quiet update from online
export const DATI='bukid-kodigo-dati';
export const dati=()=>{try{const d=JSON.parse(store.getItem(DATI));return d&&st.goodFarm(d.farm)?d:null;}catch(e){return null;}};
// version 130: the two spare farms before that one are kept too, so a second swap does not erase the first
const DATI2='bukid-kodigo-dati2',luma2=()=>{try{const l=JSON.parse(store.getItem(DATI2));return Array.isArray(l)?l.filter(d=>d&&st.goodFarm(d.farm)):[];}catch(e){return[];}};
export const datis=()=>[dati(),...luma2()].filter(Boolean);
export const itago=o=>{const was=dati();if(was&&bakas(was.farm)!==bakas(o.farm))try{store.setItem(DATI2,JSON.stringify([was,...luma2()].slice(0,2)));}catch(e){}try{store.setItem(DATI,JSON.stringify(o));}catch(e){}};
export const basa=()=>{try{const k=JSON.parse(store.getItem(KEY));return k&&tama(k.code)?k:null;}catch(e){return null;}};
export const sulat=k=>{try{if(k)store.setItem(KEY,JSON.stringify(k));else store.removeItem(KEY);}catch(e){}};
const NGALAN='bukid-kodigo-ngalan';
export const naalala=()=>{try{return ngalan(store.getItem(NGALAN)||'');}catch(e){return'';}};
export const tandaan=n=>{try{if(n)store.setItem(NGALAN,ngalan(n));else store.removeItem(NGALAN);}catch(e){}};
const utcDay=()=>new Date().toISOString().slice(0,10);
// one request to the service. Answers {s,j}; s is 0 when there is no internet or the answer is not ours
export const tawag=async(door,body,o={})=>{
 const a=saan();if(!a)return{s:0};const c=new AbortController(),tm=setTimeout(()=>c.abort(),12e3);
 try{const r=await fetch(a.replace(/\/$/,'')+'/v1/'+door,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'omit',keepalive:!!o.keep,signal:o.keep?undefined:c.signal});
  let j=null;try{j=await r.json();}catch(e){}return j&&typeof j==='object'?{s:r.status,j}:{s:0};}
 catch(e){return{s:0};}finally{clearTimeout(tm);}};
// the farm as it goes online: your own, never a friend's you are visiting
const bukidKo=()=>st.ako();
// test-only: on localhost, adding ?fast to the address makes the save and check waits ten times shorter. Anywhere else it is 1
export const Z=(()=>{try{return['localhost','127.0.0.1'].includes(location.hostname)&&/[?&]fast(&|$)/.test(location.search)?0.1:1;}catch(e){return 1;}})();
let sending=false,last=0,later=0,ulit=0,hintay=0,tago=0,bago=()=>{},suriT=0,suriNa=false,tanong=null;
export const kapag=f=>{bago=f;};
// version 120: the service takes one save a minute. A save that came too soon is sent again by itself the second it is allowed
export const hintayIlan=()=>hintay,tigilUlit=()=>{clearTimeout(ulit);ulit=0;};
export const ipadala=async why=>{
 const k=basa();if(!saan()||!k||k.two||sending||st.visiting()||!st.S||st.nasaIba())return;
 const S=bukidKo();if(!S?.stat?.begun)return;
 const f=bakas(S),now=Date.now();if(pareho(S,k)&&!k.force&&(!k.acc||k.shown))return;
 if(why!=='now'&&now-last<(why==='timer'?7e4*Z:65e3*Z)){
  // hidden too soon after the last save: try once more when the service allows it, so the other phone sees this play
  if(why==='hide'&&!later)later=setTimeout(()=>{later=0;if(document.hidden)ipadala('hide');},65e3*Z-(now-last)+500);return;}
 if(k.st==='rest'&&k.day===utcDay())return;
 if(globalThis.navigator&&navigator.onLine===false){if(k.st!=='net'||!k.f){k.st='net';k.f=k.f||now;sulat(k);bago();}return'net';}
 sending=true;last=now;const id=gawaKodigo().slice(0,8),body={code:k.code,base:k.n||0,farm:{...S,kd:[...(Array.isArray(S.kd)?S.kd:[]).slice(-7),id]}};if(k.force)body.force=true;
 k.p={n:(k.n||0)+1,h:f,id};sulat(k); // sent, answer not seen yet
 // with an account, friends who visit see this: only what a visitor can see (the same as a farm link)
 if(k.acc)try{const v=pack(S);if(/^[A-Za-z0-9_-]{1,16384}$/.test(v))body.show=v;}catch(e){}
 const r=await tawag('save',body,{keep:why==='hide'&&JSON.stringify(S).length<6e4});
 sending=false;const q=basa();if(!q||q.code!==k.code)return; // turned off or a new code meanwhile
 if(r.s)delete q.p; // the answer came
 if(r.s===200){q.n=r.j.n;q.t=Date.now();q.h=f;q.i=iskor(S);q.st='ok';delete q.force;if(body.show)q.shown=1;}
 else if(r.s===409&&r.j.error==='changed'){if(!pareho(S,q))q.two=r.j.meta||{n:-1};} // both changed: the player chooses next time the game opens. Unchanged here: the next look takes the newer farm
 else if(r.s===404){sulat({gone:1,code:'',n:0});bago();return'gone';}
 else if(r.s===503&&r.j.error==='rest'){q.st='rest';q.day=utcDay();}
 else if(r.s===429){if(q.n){hintay=Math.min(90,Math.max(1,Math.round(+r.j?.wait)||60));if(!ulit)ulit=setTimeout(()=>{ulit=0;ipadala('now');},hintay*1000+500);return'soon';}q.st='wait';} // too soon or busy: next time. Before the first save the player is told
 else if(r.s===400||r.s===413||r.s===403)q.st='bad'; // the service refused this farm: never call that "waiting for internet"
 else q.st='net';
 if(q.st==='net'||q.st==='bad')q.f=q.f||Date.now();else delete q.f; // failing since: the dot turns red after a minute
 sulat(q);bago();return q.two?'two':q.st;};
// when the game opens: did another phone change the online farm?
// Three cases: online moved on and this phone has nothing new = take it quietly (k.newer); both changed = the player chooses (k.two);
// only this phone changed = nothing to do, it just saves
export const tingin=async()=>{
 const k=basa();if(!saan()||!k||!k.n||st.visiting())return k;
 const r=await tawag('peek',{code:k.code});let q=basa();if(!q||q.code!==k.code)return q;
 if(r.s===404){sulat({gone:1,code:'',n:0});return null;}
 if(r.s!==200)return q;
 let o=r.j.meta;const L=bukidKo();
 if(o.n===q.n)delete q.p; // online has not moved: a save noted as sent never arrived
 else if(!pareho(L,q)){
  // it looks like both changed. Often it is not so: this phone's last save went out as the game closed and its answer
  // never came back (its tag is in the online farm), or the two farms are the same. The online farm tells
  const g=await tawag('get',{code:k.code});q=basa();if(!q||q.code!==k.code)return q;
  if(g.s===200&&st.goodFarm(g.j.farm)&&g.j.meta){const F=g.j.farm;o=g.j.meta;
   if(q.p&&Array.isArray(F.kd)&&F.kd.includes(q.p.id)){q.n=q.p.n;q.h=q.p.h;delete q.p;}
   if(bakas(F)===bakas(L)){q.n=o.n;q.h=bakas(L);delete q.p;}}}
 if(o.n!==q.n){if(pareho(L,q)){delete q.two;q.newer=o;}else{q.two=o;delete q.newer;}}else{delete q.two;delete q.newer;}
 sulat(q);return basa();};
// load a farm that came from online, then keep it linked to its code (the account name stays)
export const ilagay=(code,res,o={})=>{if(!st.fromFarm(res.farm))return false;sulat({code,n:res.meta.n,h:bakas(st.S),i:iskor(st.S),t:Date.now(),st:'ok',...(o.acc?{acc:o.acc,shown:1}:{})});return true;};
// (shown: the online copy came with the other phone's visitor view, so this phone need not send the same farm again just for that;
// an extra save of an unchanged farm moves the counter and would make the other phone ask "which one?")
// the newer online farm, taken without asking because this phone has nothing new. The farm it replaces is kept in DATI
export const kunin=async(ligtas=()=>true)=>{
 const k=basa();if(!saan()||!k?.newer||st.visiting()||!pareho(bukidKo(),k))return false;
 const r=await tawag('get',{code:k.code}),q=basa();
 if(r.s!==200||!q||q.code!==k.code||st.visiting()||!st.goodFarm(r.j.farm)||!(r.j.meta?.n>q.n))return false;
 if(!pareho(st.S,q)){q.two=r.j.meta;delete q.newer;sulat(q);return false;} // played meanwhile: now both changed
 if(!ligtas())return false; // not a safe moment now: the next open takes it
 const old=JSON.parse(JSON.stringify(st.S));
 if(!ilagay(k.code,r.j,q))return false;
 itago({t:Date.now(),n:q.n,code:k.code,farm:old});
 return true;};
// ---- both devices played (version 76): no question. The farm with more play stays, and the other is kept in DATI for an undo.
// Play is what the player did (every counted action), never how long the game was open: the clock, sleeping and fainting do not count
export const iskor=S=>{const t=S?.stat||{};let n=0;for(const k in t)if(!['begun','earned','sleep','hilo'].includes(k))n+=+t[k]||0;return n;};
// version 110: the farm that is further along in the game's calendar stays: that is the one the player sees as newer. The same day: more play. Still a tie: the farm played last
export const araw=f=>((f?.year||1)-1)*TAON+(f?.buwan||0)*DAYS+(f?.day||0)+(f?.lipat||0);
// version 120: a device that only sat open (the clock ran, nothing was done) never wins over one that was played. base = play at the last common save
export const alin=(L,F,o,base)=>{if(Number.isFinite(base)){const a=iskor(L)-base,b=iskor(F)-base;if(a<=0&&b>0)return'online';if(b<=0&&a>0)return'dito';}const d=araw(L)-araw(F);if(d)return d>0?'dito':'online';const a=iskor(L),b=iskor(F);return a>b||(a===b&&(L?.seen||0)>=(o?.t||0))?'dito':'online';};
export const pumili=async(ligtas=()=>true)=>{
 const k=basa();if(!saan()||!k?.two||st.visiting())return null;
 const r=await tawag('get',{code:k.code}),q=basa();
 if(r.s!==200||!q?.two||q.code!==k.code||st.visiting()||!st.goodFarm(r.j.farm)||!r.j.meta||!ligtas())return null;
 const F=r.j.farm,o=r.j.meta,w=alin(st.S,F,o,q.i),a=iskor(st.S),b=iskor(F),tahimik=Number.isFinite(q.i)&&(a-q.i<=0||b-q.i<=0),da=araw(st.S),db=araw(F),sa=petsaT(st.S.buwan||0,st.S.day),sb=petsaT(F.buwan||0,F.day);
 if(w==='dito'){itago({t:Date.now(),n:o.n,code:k.code,farm:F,mula:'online'});q.n=o.n;q.force=true;q.h='';delete q.two;delete q.newer;sulat(q);ipadala('now');}
 else{const old=JSON.parse(JSON.stringify(st.S));if(!ilagay(k.code,r.j,q))return null;itago({t:Date.now(),n:q.n,code:k.code,farm:old,mula:'dito'});}
 return{w,a,b,da,db,sa,sb,tahimik};};
// version 120: a game update changes the saved farm a little as it loads (new things get their starting values). That is not play:
// if the farm on this device matched its online copy before loading, it still does after
export const hilaw=()=>{try{return JSON.parse(store.getItem('bukid-ni-lola-1'));}catch(e){return null;}};
export const gising=raw=>{const k=basa();if(!k||!raw||!st.S||!pareho(raw,k)||pareho(st.S,k))return false;k.h=bakas(st.S);sulat(k);return true;};
// undo the last quiet update: this phone's farm from before comes back, and goes online from here
// version 130: a new password; iba: with a new save code in the same step, kept on this phone right away. half: the password is new, the code is not
export const palitPw=async(code,pw,iba)=>{const to=iba?gawaKodigo():'';let r=await tawag('repass',{code,pw,...(to?{to}:{})});
 if(to&&r.s===400&&r.j?.error!=='easy'){r=await tawag('repass',{code,pw});if(r.s===200){const q=await tawag('rotate',{code,to,pw});if(q.s!==200&&(q.s||(await tawag('peek',{code:to})).s!==200))return{r,to:'',half:true};}} // a service from before version 130: two steps
 else if(to&&!r.s&&(await tawag('peek',{code:to})).s===200)r={s:200,j:{}}; // it was done, only the answer got lost
 if(to&&r.s===200)sulat({...basa(),code:to});return{r,to};};
export const ibalik=(i=0)=>{const l=datis(),d=l[i];if(!d||!st.fromFarm(d.farm))return false;try{if(i||!dati())store.setItem(DATI2,JSON.stringify(luma2().filter(z=>z.t!==d.t)));else store.removeItem(DATI);}catch(e){}const q=basa();if(q){delete q.newer;delete q.two;sulat(q);}return true;};
export const simula=()=>{if(!saan())return;const go=w=>()=>{ipadala(w);};setInterval(go('timer'),6e4);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){tago=Date.now();ipadala('hide');}});addEventListener('pagehide',go('hide'));addEventListener('online',go('online'));addEventListener('blur',go('blur'));};
// version 122: signed in, and the farm here is not the one online yet
export const hindiPa=()=>{try{const k=basa();if(!saan()||!k||k.gone||k.two||st.visiting()||!st.S||st.nasaIba())return false;const S=bukidKo();return !!S?.stat?.begun&&!pareho(S,k);}catch(e){return false;}};
// leaving: what to do when the player goes back. dirty = not online yet, huli = when we last warned. 'babala' = warn and stay, 'alis' = let them go
export const pagAlis=(dirty,huli,now=Date.now())=>dirty&&now-huli>6000?'babala':'alis';
export const naka=()=>{const k=basa();return k&&!k.gone?k:null;};
// the save-status dot (green tick, yellow three dots, red slash, grey dash). Pure, so the rules test it without the game
export const SAGOT=6e4;
export const minuto=(t,now=Date.now())=>{if(!t)return'';const m=Math.floor((now-t)/6e4);return m<1?'just now':m<60?m+(m===1?' minute ago':' minutes ago'):kailan(t,now);};
export const dotKulay=(on,k,same,now=Date.now())=>{
 if(!on)return null;
 if(!k)return{c:'grey',line:'Not signed in. Your farm is only on this phone.',btn:'in'};
 if(k.two)return{c:'yellow',line:'Two farms are different. The one further along in the calendar is kept when there is internet.',btn:'choose'};
 if(k.st==='rest')return{c:'yellow',line:'Online saving rests until tomorrow. Your farm is safe on this phone.'};
 if((k.st==='net'||k.st==='bad')&&k.f&&now-k.f>=SAGOT)return{c:'red',line:'Could not save online. Your farm is safe on this phone.',btn:'again'};
 if(k.st==='wait')return{c:'yellow',line:'Online saving is busy. It tries again by itself.'};
 if(!same||k.p||k.force||k.st==='net'||k.st==='bad')return{c:'yellow',line:'New play is waiting to be sent.',btn:'now'};
 if(!k.n)return{c:'yellow',line:'Not saved online yet. It saves by itself when there is internet.',btn:'now'};
 return{c:'green',line:'Saved online '+minuto(k.t,now)+'.'};};
export const dotState=(now=Date.now())=>{const k=basa(),n=naka(),d=dotKulay(!!saan(),n,!n||pareho(bukidKo(),n),now);if(d&&!n&&k?.gone)d.line='The online copy was moved or deleted. Your farm is only on this phone.';return d;};
const LOLA='bukid-kodigo-lola',lolaTold=v=>{try{if(v)store.setItem(LOLA,'1');return!!store.getItem(LOLA);}catch(e){return true;}};
const oras=t=>{const d=new Date(t),H=d.getHours();return((H+11)%12+1)+':'+String(d.getMinutes()).padStart(2,'0')+(H<12?' am':' pm');};
export const kailan=(t,now=Date.now())=>{if(!t)return'';if(now-t<6e4)return'just now';const a=new Date(t),b=new Date(now),d=Math.round((new Date(b.toDateString())-new Date(a.toDateString()))/864e5);return d<=0?'today '+oras(t):d===1?'yesterday':d+' days ago';};

// ---------- the screens ----------
// version 160: an answer from the internet may come late. Ask before, look after: true = the same window is still in front. If not, the answer opens nothing
export const naritoPa=()=>{const q=()=>document.querySelector('.panel,.talk'),p=q();return()=>q()===p;};
let ts=null;const robot=()=>{const d=h0('div','kd-robot');if(!TURNSTILE)return null;const draw=()=>{try{d.dataset.w=globalThis.turnstile.render(d,{sitekey:lokal()?TS_TEST:TURNSTILE});}catch(e){}};
 if(globalThis.turnstile)setTimeout(draw,0);else{ts=ts||new Promise(ok=>{const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.onload=ok;sc.onerror=()=>{ts=null;sc.remove();d.textContent='Cannot reach the check. Look at your internet, then close this and try again.';};document.head.append(sc);});ts.then(draw);}return d;};
const robotToken=d=>{try{return d?globalThis.turnstile.getResponse(d.dataset.w)||'':'';}catch(e){return'';}};
const h0=(t,c)=>{const e=document.createElement(t);e.className=c;return e;};
const BACKUP='That is a backup code (it starts with BNL1), not a save code. Paste the whole backup code here, or load it with “Save my farm offline”, on the first screen or in Settings.';
export const kodigo=({h,pic,btn,panel,close,peso,A,petsaText})=>{
 let dotAt=0,tipT=0,tipOn=0;
 const sdi=(c,big)=>h('i.sdi.'+c+(big?'.lg':''),{role:'img','aria-label':{green:'Green dot, saved online',yellow:'Yellow dot, waiting to be sent',red:'Red dot, could not save',grey:'Grey dot, not signed in'}[c]});
 const DOTBTN={now:'Save now',again:'Try again',choose:'Choose'};
 const dotGo=(me,b)=>{if(b==='in')return me.kodigoPasok();if(b==='choose')return me.kodigoDalawa();
  ipadala('now').then(r=>{me.kodigoDot(true);me.toast(r==='ok'?'Saved online.':r==='net'?'No internet yet. It tries again by itself.':r==='soon'?'It saved a moment ago. The new play goes in about '+hintayIlan()+' seconds, by itself.':'Not saved yet. It tries again by itself.');
   if(document.querySelector('.panel .kd-st'))me.scene?.live?me.ayos():me.title();});};
 let said='',typed=['','','','',''],tries=0,restUntil=0,found=null,tinignan=false;
 const kind=t=>h('p.kd-kind',{role:'status'},t),note=t=>h('p.note',{},t);
 const lola=t=>h('div.kd-lola',{},pic(A.person(A.WHO.lola,'d'),2),h('p.kd-say',{},t));
 const malaki=c=>h('div.kd-code',{role:'img','aria-label':'Save code '+pangkat(c).join(' ')},pangkat(c).map(g=>h('span',{},g)));
 const row=(a,b,go,o={})=>h('button.btn.plain.dalawa',{type:'button',...o,onclick:()=>{go();}},h('span',{},a),h('small',{},b));
 const menu=(...b)=>h('div.menu',{},b);
 const gold=(a,b,go)=>h('button.btn.dalawa',{type:'button',onclick:()=>{go();}},h('span',{},a),h('small',{},b));
 const dis=(b,x)=>{b.disabled=!!x;return b;};
 const where=f=>petsaText(f.buwan||0,f.day);
 return{
 kodigoOn:()=>!!saan(),
 kdBtn(d){return d.btn&&DOTBTN[d.btn]?btn(DOTBTN[d.btn],()=>dotGo(this,d.btn)):null;},
 kodigoDot(force){const e=document.getElementById('sd');if(!e)return;const now=Date.now();if(!force&&now-dotAt<4e3)return;dotAt=now;
  const d=this.scene?.live&&!st.visiting()?dotState(now):null,av=document.getElementById('avw');e.hidden=!d||d.c==='green';if(av){if(d)av.dataset.net=d.c;else delete av.dataset.net;}
  if(!d){this.kodigoTip(false);return;}
  if(e._c!==d.c){e._c=d.c;e.firstChild.className='sdi '+d.c;e.lastChild.textContent={green:'Saved online',yellow:'Not sent yet',red:'Offline',grey:'Not signed in'}[d.c];e.className=d.c;e.setAttribute('aria-label',{green:'Saved online',yellow:'Waiting to be sent',red:'Could not save online',grey:'Not signed in'}[d.c]+'. Tap to read.');}
  if(d.c==='red'&&!lolaTold()&&!this.busy()&&!this.scene.fade){lolaTold(1);this.say('Don’t worry, apo. Your farm is still safe on this phone. I will send it when the internet is back.','lola');}
  if(tipOn)this.kodigoTip(true);},
 kodigoTip(open=!tipOn){const t=document.getElementById('sdtip');if(!t)return;clearTimeout(tipT);
  const d=open&&dotState();if(!d){tipOn=0;t.hidden=true;return;}
  tipOn=1;t.replaceChildren(...[h('span',{},d.line),d.btn?btn(DOTBTN[d.btn]||'Sign in',()=>{this.kodigoTip(false);dotGo(this,d.btn);}):null].filter(Boolean));t.hidden=false;
  if(!t._o){t._o=1;document.addEventListener('pointerdown',e=>{if(tipOn&&!t.contains(e.target)&&!e.target.closest('#sd')){tipOn=0;t.hidden=true;}},true);}
  tipT=setTimeout(()=>{tipOn=0;t.hidden=true;},9e3);},
 // back to Settings, with the online part in sight (on short phones it is below the fold)
 kodigoBalik(){if(!this.scene?.live)return this.title();this.ayos();const e=[...document.querySelectorAll('.panel .kd-online,.panel .kd-kind')].pop();e?.scrollIntoView({block:'nearest'});},
 // done: back to the first screen, or back to playing
 kdTapos(){if(this.scene?.live){close();this.hud?.();}else this.title();},
 // the status line and its buttons, inside Settings
 kodigoAyos(){
  if(!saan())return[];const k=basa(),on=naka(),bk=()=>this.kodigoBalik(),out=[h('h3',{},'My account')],dd=dotState();
  const line=(c,a,b,x)=>h('div.kd-online'+(c&&c[0]!=='#'?'.kd-st.kc-'+c:''),{},c?c[0]==='#'?h('i.kd-dot',{style:'background:'+c}):sdi(c,1):null,h('div.what',{},h('strong',{},a),h('span',{},b)),x||null);
  if(!on){const nm=naalala();out.push(line('grey','Not signed in',k?.gone?'the online copy was moved or deleted on another phone':nm?'last signed in as '+nm:'your farm is only on this phone'),
   menu(nm?gold('Sign in as '+nm,'type your password',()=>this.kodigoPasok()):gold('Sign in','or make an account',()=>this.kodigoPasok())));}
  else{
   const st0=on.two?['#d9bf8c','Two farms are different','the one further along in the calendar is kept by itself; the other stays as a backup']:!on.n?['#d9bf8c','Not saved online yet',on.st==='bad'?'Lola could not save this farm online; it is safe on this phone':on.st==='wait'?'online saving is busy; it tries again by itself':on.st==='rest'?'online saving rests until tomorrow':'it saves when there is internet; your code works after that']:on.st==='bad'?['#d9bf8c','Could not save online lately','last saved online: '+kailan(on.t)+'; your farm is safe on this phone']:on.st==='rest'?['#d9bf8c','Online saving rests until tomorrow','the free limit is used up today; your farm is safe on this phone']:on.st==='net'?['#d9bf8c','Waiting for internet','it saves online when the internet is back']:['#2f7d36','Saved online: '+kailan(on.t),'your farm is safe online too'];
   const dbtn=dd?this.kdBtn(dd):null;if(on.acc){out.push(line(dd?.c||'green','Signed in as '+on.acc,'your name and password open this farm on any phone',dbtn));st0[0]=null;}else st0[0]=dd?.c||st0[0];
   out.push(line(...st0,on.acc?null:dbtn));
   let shown=false,once=0,held=false,th=0;const a=h('span',{},'Show my code'),b=h('small',{},'•••• hidden: tap twice or hold');
   const show=v=>{shown=v;a.textContent=v?pangkat(on.code).join('-'):'Show my code';b.textContent=v?'tap to hide':'•••• hidden: tap twice or hold';sb.setAttribute('aria-label',v?'Hide my code':'Show my code, tap twice or hold');};
   const sb=h('button.btn.plain.dalawa.kodigo',{type:'button','aria-label':'Show my code, tap twice or hold',
    onclick:()=>{if(held){held=false;return;}if(shown)return show(false);if(once&&Date.now()-once<2000){once=0;return show(true);}once=Date.now();b.textContent='tap once more to see it';},
    onpointerdown:()=>{held=false;clearTimeout(th);th=setTimeout(()=>{held=true;show(true);},600);},onpointerup:()=>clearTimeout(th),onpointerleave:()=>clearTimeout(th)},a,b);
   const ds=datis(),d=ds[0],undo=ds.length>1?row('Bring back an older farm',ds.length+' farms from your devices are kept',()=>this.kodigoIbalik()):d?row(d.mula==='online'?'Bring back the other farm':'Undo the update from online',(d.mula==='online'?'the farm from your other device, ':'bring back this phone’s farm from ')+where(d.farm),()=>this.kodigoIbalik()):null;
   const more=h('div.menu',{hidden:true},undo,sb,row('Make a new code','if someone saw your code',()=>this.kodigoBago()),row('Turn off and delete the online copy','the farm stays on this phone',()=>this.kodigoPatay()));
   const mb=row('More about my online farm',d?'undo the update, save code, new code':'save code, new code, delete',()=>{mb.remove();more.hidden=false;});mb.classList.add('kd-more');
   out.push(menu(on.acc?row('Change my password','choose a new one',()=>this.kodigoPalit()):gold('Sign in','I already have an account',()=>this.kodigoPasok()),
    on.acc?null:row('Add a name and password','make an account for this farm',()=>this.kodigoGawa()),
    on.acc?row('Sign out on this phone','the farm stays here and online',()=>this.kodigoLabas()):null,mb,more));
  }
  if(said){out.push(kind(said));said='';}
  return out;},
 // a new code (Make a new code): shown once
 kodigoIpakita(c,sabi){
  const bk=()=>{said='New code ready. The old one does not work anymore.';this.kodigoBalik();},m=h('p.note',{role:'status',style:'text-align:center'},'');
  panel('Your new save code',[sabi?h('p',{},sabi):null,malaki(c),h('p.kd-keep',{},'Write this down or take a photo. Anyone with this code can open your farm. Lola cannot find it for you. The old code no longer works.'),m],{small:true,onclose:bk,foot:menu(
   btn('I wrote it down',bk,'big'),
   btn('Copy',async()=>{try{await navigator.clipboard.writeText(pangkat(c).join('-'));m.textContent='Copied. Paste it in a safe place, like a note to your parent.';}catch(e){m.textContent='Could not copy on this phone. Write the code down on paper instead.';}},'plain'))});},
 kodigoBago(){
  const bk=()=>this.kodigoBalik();
  const acc=naka()?.acc,[p,e]=this.kdPw('current-password','Your password'),m=h('div',{});
  panel('Make a new code?',[h('p',{},'Your old code will stop working. Anyone who has it cannot open your farm anymore. You will get a new code to write down.'),acc?this.kdFld('Your password',p,'',e):null,m],{small:true,onclose:bk,foot:menu(btn('Keep my code',bk,'big'),btn('Make a new code',async()=>{
   const k=naka();if(!k)return bk();if(acc&&!p.value)return m.replaceChildren(kind('Type your password first.'));const dito=naritoPa(),to=gawaKodigo(),r=await tawag('rotate',acc?{code:k.code,to,pw:p.value}:{code:k.code,to});
   if(r.s===200){sulat({...basa(),code:to});if(dito())this.kodigoIpakita(to);else said='New code ready. The old one does not work anymore. Tap “Show my code” to write it down.';}
   else if(r.s===404&&acc)m.replaceChildren(kind(r.j.wait?'Please wait a minute, then try again.':'That password is not right. Your code is the same.'));
   else if(r.s===429)m.replaceChildren(kind('Please wait a minute, then try again. Your code is the same.'));
   else if(r.s===404){sulat({gone:1,code:'',n:0});if(dito())bk();}
   else{said=r.s===503?'Online saving rests until tomorrow. Your code is the same.':bakitWala(r)+' Your code is the same; try again later.';if(dito())bk();}},'plain'))});},
 kodigoPatay(){
  const bk=()=>this.kodigoBalik();
  panel('Turn off and delete?',[h('p',{},'Your farm stays on this phone. The online copy and its code are deleted. This cannot be undone.')],{small:true,onclose:bk,foot:menu(btn('Keep it online',bk,'big'),btn('Turn off and delete',async()=>{
   const k=naka();if(!k)return bk();const dito=naritoPa(),r=await tawag('delete',{code:k.code});
   if(r.s===200||r.s===404){sulat(null);said='The online copy is deleted. Your farm is still on this phone.';}
   else said=r.s===503?'Online saving rests until tomorrow. Nothing was deleted yet.':bakitWala(r)+' Nothing was deleted; try again later.';
   if(dito())bk();},'plain'))});},
 // 2. a new phone: "Sign in", or "Save my farm offline" for a save code or a backup code
 // first screen: one way in for a farm that lives somewhere else
 kodigoAko(){if(!saan())return null;const k=naka(),d=dotState();if(!d)return null;
  return h('div.kd-online.kd-st.kc-'+d.c,{},sdi(d.c,1),h('div.what',{},h('strong',{},k?.acc?'Signed in as '+k.acc:k?'Saved online with a save code':'Not signed in'),h('span',{},k?d.line:'Your farm is only on this phone.')),d.btn&&d.btn!=='in'?this.kdBtn(d):null);},

 ibaBtn(){return saan()&&!naka()?.acc?row('Sign in',naka()?'I already have an account':'or make an account',()=>this.kodigoPasok()):null;},
 // my page and the Menu tile: signed in or not
 kodigoAkoPahina(){if(!saan())return null;const k=naka();return k?.acc?h('p.kd-ako',{},'Signed in as '+k.acc):h('p.note',{},k?'Saved online with a save code':'Not signed in · your farm is only on this phone');},
 kdTile(){if(!saan())return null;const a=naka()?.acc;return a?h('small.kd-tile',{},'✓ '+a):h('small.kd-tile.kd-no',{},'not signed in');},
 kodigoBNL(){const back=()=>this.kodigoBalik(),inp=h('textarea',{rows:4,placeholder:'Paste the backup code','aria-label':'Paste the backup code'}),m=kind('');
  panel('Load a backup code',[note('Paste the whole code. It starts with BNL1 and works without internet.'),inp,m],{small:true,locked:false,onclose:back,foot:menu(btn('Load this farm',()=>{const t=inp.value,j=t.indexOf('BNL1.');if(j<0){m.textContent='That is not a complete backup code.';return;}this.loadBackup(t.slice(j).trim(),()=>this.kodigoBalik());},'big'),btn('Back',back,'plain'))});},
 // ---------- accounts: a name and password for the online farm. The password is sent only to the save service ----------
 kdFld(label,inp,help,extra){inp.setAttribute('aria-label',label);return h('div.kd-fld',{},h('label',{},label),h('div.kd-row',{},inp,extra||null),help?h('small',{},help):null);},
 kdPw(ac){const i=h('input.kd-text',{type:'password',maxlength:'64',autocomplete:ac,autocapitalize:'none',spellcheck:'false'}),
  e=h('button.btn.plain.kd-eye',{type:'button','aria-pressed':'false',onclick:()=>{const s=i.type==='password';i.type=s?'text':'password';e.textContent=s?'Hide':'Show';e.setAttribute('aria-pressed',String(s));}},'Show');return[i,e];},
 kdName(v=''){const i=h('input.kd-text',{type:'text',maxlength:'24',autocomplete:'username',autocapitalize:'none',spellcheck:'false',value:v});i.addEventListener('input',()=>{const t=ngalan(i.value);if(t!==i.value)i.value=t;});return i;},
 // make an account: a new online farm with it, or a name and password for the farm already online
 kodigoGawa(from){
  const bk=from==='pasok'?()=>this.kodigoPasok():()=>this.kodigoBalik(),k=naka(),n=this.kdName(),[p,e]=this.kdPw('new-password'),m=h('div',{}),rb=robot();let busy=false;
  const go=async()=>{if(busy)return;const name=ngalan(n.value),pw=p.value;
   if(!goodAcc(name))return m.replaceChildren(kind('Account name: 3 to 12 small letters or numbers.'));
   if(pw.length<8)return m.replaceChildren(kind('Password: at least 8 letters or numbers.'));if(madali(pw,name))return m.replaceChildren(kind(MADALI));
   const code=k?.code||gawaKodigo(),body={code,name,pw,farm:bukidKo()};
   if(rb){body.ts=robotToken(rb);if(!body.ts)return m.replaceChildren(kind('Wait for the robot check, then try again.'));}
   busy=true;m.replaceChildren(note('Making your account…'));const dito=naritoPa(),r=await tawag('join',body);busy=false;if(r.s===200)last=Date.now(); // it was a save: the next one keeps the usual gap
   if(r.s===200){if(k){const q=basa();if(q?.code===code){q.acc=name;sulat(q);}if(!dito()){said='Your farm is saved online under '+name+'.';return;}return this.kodigoAkawnt(name);}
    sulat({code,n:r.j.n,h:bakas(bukidKo()),t:Date.now(),st:'ok',acc:name});this.scene.save();if(!dito()){said='Your farm is saved online under '+name+'. Tap “Show my code” and write it down: it opens your farm if you forget your password.';return;}return this.kodigoIpakita2(code,name);}
   if(r.s===409&&r.j.error==='has'){const q=basa();if(q){q.acc=r.j.name;sulat(q);}said='This farm already has an account: '+r.j.name+'.';return dito()&&bk();}
   try{if(rb)globalThis.turnstile.reset(rb.dataset.w);}catch(q){}
   m.replaceChildren(kind(r.s===409?'That name is taken. Try another, like adding a number.':r.s===403&&r.j.error==='full'?'Lola’s online save is full for now: 50 farms already. Your farm is safe on this phone, and “Save my farm offline” still works.':r.s===403?'The robot check did not pass. Try again.':r.s===429&&r.j.error==='many'?'Too many new accounts from this internet today. Try again tomorrow. Your farm is safe on this phone.':r.s===429?'Please wait a minute, then try again.':r.s===503&&r.j.error==='rest'?'Online saving rests until tomorrow. Nothing was made.':r.s===400&&r.j.error==='easy'?MADALI:r.s===400?'Check the name and password, then try again.':bakitWala(r)+' Nothing was made. Try again later.'));};
  p.addEventListener('keydown',ev=>{if(ev.key==='Enter')go();});
  panel(k?'Add a name and password':'Make an account',[note('With a name and password, your farm comes back on any phone. No email, no real name.'),this.kdFld('Account name',n,'Not your real name. Small letters and numbers, like kit2026.'),this.kdFld('Password',p,'At least 8. Not the same as your other passwords.',e),rb,note('Lola never keeps your password. She keeps only a scrambled check of it, so nobody can read it, not even us.'),m],{small:true,onclose:bk,foot:menu(btn(k?'Save my name and password':'Make my account',go,'big'),btn(from==='pasok'?'Back':'Not now',bk,'plain'))});
  setTimeout(()=>n.focus(),0);},
 // the save code, shown once: it fixes a forgotten password
 kodigoIpakita2(c,name){
  const m=h('p.note',{role:'status',style:'text-align:center'},''),done=()=>this.kodigoAkawnt(name);
  panel('Your save code',[lola('“One more thing, apo. Keep this code too.”'),h('p',{},'If you ever forget your password, this save code opens your farm and lets you make a new one.'),malaki(c),h('p.kd-keep',{},'Write this down or take a photo, with your account name: '+name+'. Lola cannot find it for you.'),m],{small:true,onclose:done,foot:menu(btn('I wrote it down',done,'big'),
   btn('Copy',async()=>{try{await navigator.clipboard.writeText(name+' '+pangkat(c).join('-'));m.textContent='Copied. Paste it in a safe place, like a note to your parent.';}catch(e){m.textContent='Could not copy on this phone. Write the code down on paper instead.';}},'plain'))});},
 kodigoAkawnt(name){said='Salamat po! Your farm now has a copy online. It saves by itself when there is internet.';
  panel('Saved online',[lola('“Ayos na, apo! Salamat po.”'),note('Your farm is saved online under '+name+'. On another phone or computer, tap “Sign in” on the first screen.')],{small:true,onclose:()=>this.kodigoBalik(),foot:menu(btn('OK',()=>this.kodigoBalik(),'big'))});},
 kodigoPalit(){
  const bk=()=>this.kodigoBalik(),[p,e]=this.kdPw('new-password'),m=h('div',{});
  // iba: someone else may know the old password. The save code changes too, so every other device has to sign in again
  let busy=false;const go=async iba=>{
   const k=naka(),pw=p.value;if(!k)return bk();if(busy)return;if(pw.length<8)return m.replaceChildren(kind('Password: at least 8 letters or numbers.'));if(madali(pw,k.acc))return m.replaceChildren(kind(MADALI));
   busy=true;const dito=naritoPa(),{r,to,half}=await palitPw(k.code,pw,iba);
   if(half){busy=false;said='Your password is changed, but your other devices are still signed in. Tap “Make a new code” to sign them out.';return dito()&&bk();}
   busy=false;if(r.s===200&&to){if(!dito()){said='Your password is changed, and you have a new save code. Tap “Show my code” to write it down.';return;}return this.kodigoIpakita(to,'Your password is changed. Your other devices need to sign in again with the new one.');}
   if(r.s===200){said='Your password is changed. Use it next time you sign in.';return dito()&&bk();}
   m.replaceChildren(kind(r.s===400&&r.j.error==='easy'?MADALI:r.s===429?'Please wait a minute, then try again.':r.s===503?'Online saving rests until tomorrow. Nothing changed.':r.s===404?'This farm has no account online now. Nothing changed.':bakitWala(r)+' Nothing changed; try again later.'));};
  panel('Change my password',[this.kdFld('New password',p,'At least 8.',e),m,note('Does someone else know the old one? Then sign out your other devices too. You get a new save code to write down.')],{small:true,onclose:bk,foot:menu(btn('Save new password',()=>go(false),'big'),row('Save and sign out other devices','with a new save code',()=>go(true)),btn('Back',bk,'plain'))});},
 kodigoLabas(){
  const bk=()=>this.kodigoBalik();
  panel('Sign out on this phone?',[h('p',{},'Your farm stays on this phone and online. This phone stops saving it online until you sign in again.'),note('This phone remembers your account name, so next time you only type your password.')],{small:true,onclose:bk,foot:menu(btn('Stay signed in',bk,'big'),btn('Sign out',()=>{tandaan(naka()?.acc);sulat(null);said='Signed out on this phone. Your farm is still here and online.';bk();},'plain'))});},
 // sign in on a phone: the name and password open the farm and its code
 kodigoPasok(){
  const back=()=>this.kodigoBalik(),nm=naalala(),n=this.kdName(nm),[p,e]=this.kdPw('current-password'),m=h('div',{});let busy=false;
  const go=async()=>{if(busy||Date.now()<restUntil)return;const name=ngalan(n.value);if(!goodAcc(name)||!p.value)return m.replaceChildren(kind('Type your account name and password.'));
   busy=true;m.replaceChildren(note('Looking for your farm…'));const dito=naritoPa(),r=await tawag('login',{name,pw:p.value});busy=false;if(!dito())return;
   if(r.s===200&&st.goodFarm(r.j.farm)&&tama(r.j.code)){found={code:r.j.code,farm:r.j.farm,meta:r.j.meta,acc:name};return this.kodigoNakita();}
   if(r.s===404||r.s===429){if(r.s===429||r.j.wait){restUntil=Date.now()+Math.max(60,r.j.wait||0)*1000;return m.replaceChildren(kind('Please wait a minute, then try again. Your farm is not going anywhere.'));}
    return m.replaceChildren(kind('The name or password is not right. Check small letters and numbers.'));}
   m.replaceChildren(kind(r.s===503?'Online saving rests until tomorrow. Try again tomorrow.':bakitWala(r)+' Try again later.'));};
  p.addEventListener('keydown',ev=>{if(ev.key==='Enter')go();});
  panel('Sign in',[note('Your account name and password bring your farm to this phone.'),this.kdFld('Account name',n,nm?'Filled in from last time. Not you? Type your own name.':''),this.kdFld('Password',p,'',e),m,menu(btn('Sign in',go,'big'),btn('Forgot my password',()=>this.kodigoLimot(),'plain'),btn('Back',back,'plain')),h('h3.kd-nag',{},'No account yet?'),menu(row('Make an account','free, no email, about a minute',()=>this.kodigoGawa('pasok')))],{small:true,locked:false,onclose:back});
  setTimeout(()=>(nm?p:n).focus(),0);},
 // forgot the password: the save code and a new password
 kodigoLimot(){
  const c=h('input.kd-text',{type:'text',maxlength:'40',autocomplete:'off',autocapitalize:'characters',spellcheck:'false',placeholder:'XXXX-XXXX-XXXX-XXXX-XXXX'}),[p,e]=this.kdPw('new-password'),m=h('div',{});
  const go=async()=>{const code=ayusin(c.value);if(!tama(code))return m.replaceChildren(kind('The save code has 20 letters and numbers. Check each one.'));if(p.value.length<8)return m.replaceChildren(kind('Password: at least 8 letters or numbers.'));if(madali(p.value))return m.replaceChildren(kind(MADALI));
   if(Date.now()<restUntil)return m.replaceChildren(kind('Please wait a minute, then try again.'));
   const dito=naritoPa(),r=await tawag('repass',{code,pw:p.value});
   if(r.s===200){const g=await tawag('get',{code});if(!dito()){said='Your password is changed. Use it next time you sign in.';return;}if(g.s===200&&st.goodFarm(g.j.farm)){found={code,farm:g.j.farm,meta:g.j.meta,acc:r.j.name};said='';return this.kodigoNakita();}}
   if(r.s===404||r.s===429){if(r.s===429||r.j.wait){restUntil=Date.now()+Math.max(60,r.j.wait||0)*1000;return m.replaceChildren(kind('Please wait a minute, then try again.'));}return m.replaceChildren(kind('No account has this save code. Check each letter.'));}
   m.replaceChildren(kind(r.s===400&&r.j.error==='easy'?MADALI:r.s===503?'Online saving rests until tomorrow.':bakitWala(r)+' Try again later.'));};
  panel('Forgot my password',[h('p',{},'Type the save code you wrote down when you made your account. Then choose a new password.'),this.kdFld('Save code',c),this.kdFld('New password',p,'At least 8.',e),note('No save code? If another phone is still signed in, open Settings there and tap “Change my password”.'),m],{small:true,onclose:()=>this.kodigoPasok(),foot:menu(btn('Save new password',go,'big'),btn('Back',()=>this.kodigoPasok(),'plain'))});
  setTimeout(()=>c.focus(),0);},
 kodigoTipa(msg){
  const back=()=>this.kodigoBalik(),boxes=[0,1,2,3,4].map(i=>h('input.kd-box',{autocomplete:'off',autocapitalize:'characters',spellcheck:'false',maxlength:'40','aria-label':'Part '+(i+1)+' of 5 of the save code',value:typed[i]}));
  const wait=Date.now()<restUntil,find=dis(btn('Find my farm',()=>this.kodigoHanap(),'big'),1),m=h('div',{},msg?kind(msg):null);
  const upd=()=>{typed=boxes.map(b=>b.value);boxes.forEach(b=>b.classList.toggle('full',b.value.length===4));find.disabled=typed.join('').length<20||Date.now()<restUntil;};
  const spread=(i,t)=>{let j=i;while(t&&j<5){boxes[j].value=t.slice(0,4);t=t.slice(4);j++;}const e=boxes.findIndex(b=>b.value.length<4);const f=boxes[e<0?4:e];f.focus();const n=f.value.length;try{f.setSelectionRange(n,n);}catch(q){}m.replaceChildren();upd();};
  boxes.forEach((b,i)=>{
   b.addEventListener('input',()=>{if(/BNL1/i.test(b.value)){b.value='';upd();return m.replaceChildren(kind(BACKUP));}const t=ayusin(b.value);if(t.length>4)return spread(i,t);b.value=t;if(t.length===4&&i<4)boxes[i+1].focus();m.replaceChildren();upd();});
   b.addEventListener('paste',e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text'),j=t.indexOf('BNL1.');if(j>=0)return this.kodigoBackup(t.slice(j));spread(i,ayusin(t));});
   b.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!b.value&&i>0){e.preventDefault();const p=boxes[i-1];p.value=p.value.slice(0,-1);p.focus();upd();}else if(e.key==='Enter'&&!find.disabled)this.kodigoHanap();});});
  if(wait)setTimeout(()=>{if(find.isConnected)upd();},restUntil-Date.now()+50);
  panel('Type your save code',[note('Small letters are fine. You can also paste the whole code.'),h('div.kd-boxes',{},boxes),m],{small:true,locked:false,onclose:back,foot:menu(find,btn('Back',back,'plain'))});
  upd();const e=boxes.findIndex(b=>b.value.length<4);setTimeout(()=>boxes[e<0?4:e].focus(),0);},
 // a backup code holds the whole farm, so it needs no internet: offer to load it here
 kodigoBackup(t){const has=!!st.S?.stat?.begun,load=()=>this.loadBackup(t,()=>{typed=['','','','',''];this.kodigoBalik();});
  panel('This is a backup code',[note('It starts with BNL1, so it is a backup code, not a save code. It holds a whole farm, and it works without internet.'+(has?' Loading it replaces the farm on this phone.':''))],{small:true,onclose:()=>this.kodigoTipa(),foot:menu(btn('Load this farm',load,'big'),btn('Back',()=>this.kodigoTipa(),'plain'))});},
 async kodigoHanap(){
  const c=typed.join('');if(!tama(c)||Date.now()<restUntil)return;
  const dito=naritoPa(),r=await tawag('get',{code:c});if(!dito())return;
  if(r.s===200&&st.goodFarm(r.j.farm)){tries=0;found={code:c,...r.j};return this.kodigoNakita();}
  if(r.s===404||r.s===429){tries++;if(r.s===429||r.j.wait||tries>=3){restUntil=Date.now()+Math.max(60,(r.j.wait||0))*1000;tries=0;return this.kodigoTipa('Please wait a minute, then try again. Your farm is not going anywhere.');}return this.kodigoTipa('No farm has this code. Check each letter.');}
  if(r.s===503&&r.j.error==='rest')return this.kodigoTipa('Online saving rests until tomorrow. Your code is fine, try again tomorrow.');
  if(r.s===400)return this.kodigoTipa('No farm has this code. Check each letter.');
  panel(globalThis.navigator?.onLine===false?'No internet':'Not now',[kind(bakitWala(r)+' Your code is fine, try again later.')],{small:true,onclose:()=>this.kodigoBalik(),foot:menu(btn('Try again',()=>this.kodigoHanap(),'big'),btn('Back',()=>this.kodigoBalik(),'plain'))});},
 kodigoCard(f,head,when,here,go,newer){return h('div.kd-card'+(here?'.kd-here':''),{},h('h3',{},head),newer?h('strong.kd-new',{},'Further along'):null,this.face(f),h('span',{},(f.name||'Farmer')+' · '+where(f)),h('span',{},peso(Math.round(f.gold))),h('span',{},when),go?btn('Keep this one',go):null);},
 kodigoNakita(){
  const f=found.farm,has=!!st.S.stat.begun;
  panel('Is this your farm?',[h('div.kd-farm',{},this.face(f),h('div.what',{},h('strong',{},(f.name||'Your')+'’s farm'),h('span',{},where(f)+' · '+peso(Math.round(f.gold))),h('span',{},'saved '+kailan(found.meta.t))))],{small:true,onclose:()=>this.kodigoBalik(),foot:menu(btn('This is my farm',()=>has&&bakas(st.S)!==bakas(f)?this.kodigoAlin():this.kodigoKuha(),'big'),btn('Not mine, go back',()=>found?.acc?this.kodigoPasok():this.kodigoTipa(),'plain'))});},
 kodigoAlin(sure){
  const S=st.S,f=found.farm,acc=found.acc,mine=araw(S)!==araw(f)?araw(S)>araw(f):(S.seen||0)>(found.meta.t||0),up=!acc||mine,keep=btn('Keep this phone’s farm',()=>this.kodigoTapos(false),up?'big':'plain');
  if(sure)return panel('Which farm?',[h('h3.red',{},'Are you sure?'),h('p',{},'The farm on this phone ('+where(S)+', '+peso(S.gold)+') will be gone for good. The online farm ('+where(f)+') comes in its place.')],{small:true,onclose:()=>this.kodigoBalik(),foot:menu(keep,btn('Yes, replace it',()=>this.kodigoKuha(),'plain'))});
  const take=btn(acc?'Use the online farm':'Replace it with the online farm',()=>this.kodigoAlin(true),up?'plain':'big');
  panel('Which farm?',[h('h3.red',{},'This phone already has a farm'),h('p',{},acc?'Either way, this phone signs in as '+acc+'. Which farm do you keep? The other one is replaced.'+(naka()&&!naka().acc?' The copy saved online with this phone’s save code stays online; it just stops updating.':''):'If you open the online farm, the farm on this phone will be replaced.'),h('div.kd-two',{},this.kodigoCard(S,'On this phone','played '+kailan(S.seen),true,null,acc&&mine),this.kodigoCard(f,'Online','saved '+kailan(found.meta.t),false,null,acc&&!mine))],{small:true,onclose:()=>this.kodigoBalik(),foot:menu(...(up?[keep,take]:[take,keep]))});},
 kodigoKuha(){
  if(!ilagay(found.code,found)){const t=(st.masBago(found.farm)?'That farm was saved by a newer version of the game. Get the newest version first.':'That farm could not be opened.')+' Your farm was not changed.';if(!found.acc)return this.kodigoTipa(t);said=t;return this.kodigoBalik();}
  if(found.acc){const q=basa();if(q){q.acc=found.acc;q.shown=1;sulat(q);}}
  typed=['','','','',''];const S=st.S;this.scene.enter(S.map,S.x,S.y,'d');this.kodigoTapos(true);},
 kodigoTapos(got){
  const name=found?.farm?.name,a=!got&&found?.acc?found:null;found=null;
  if(a){typed=['','','','',''];sulat({code:a.code,n:a.meta.n,h:'',t:Date.now(),st:'ok',acc:a.acc,force:true});ipadala('now');
   return this.kodigoPinili('Signed in as '+a.acc+'. The farm on this phone is now your online farm, and it keeps saving online.');}
  panel(got?'Welcome back':'Your farm',[lola(got?'“Welcome back'+(name?', '+name:'')+'! Salamat po for keeping the code safe.”':'“Sige, apo. We keep the farm on this phone.”'),note(got?'Your farm is on this phone now, and it keeps saving online by itself.':'Nothing changed. The online farm is still there if you need it later.')],{small:true,onclose:()=>this.kdTapos(),foot:menu(btn('Play',()=>this.kdTapos(),'big'))});},
 // 3. two phones: only when the game opens, never while playing; nothing is replaced until the player chooses
 // a farm from a backup code, or a new farm: this phone stops sending to the old code (the online copy stays, and the code still opens it)
 // the same, and the account name stays filled in for the next sign in
 kodigoHiwalay(){if(!basa())return;tandaan(naka()?.acc);sulat(null);},
 kodigoAlis(){if(basa())sulat(null);},
 async kodigoTingin(){
  if(!saan()||tinignan)return;tinignan=true;const k=await tingin();
  if(k?.newer&&await this.kodigoKusa())return this.kaibiganDating?.(); // friends' gifts arrive after, into the farm that stays
  if(this.scene?.live&&k?.two)return;if(k?.two)await this.kodigoPili();this.kaibiganDating?.();},
 // a safe moment to swap the farm: on the first screen with nothing else open, or in play with nothing open, not walking a path,
 // not riding, napping, working or changing place, and never while visiting. The farm here is unchanged, so nothing is lost
 kodigoLigtas(){const sc=this.scene;if(!sc||st.visiting()||sc.fade||sc.nap||sc.sakayan||sc.act||sc.mode)return false;
  return sc.live?!this.busy()&&!sc.path?.length&&!sc.q?.length:!!document.querySelector('.titleveil');},
 async kodigoKusa(){
  if(!this.kodigoLigtas())return false;const title=!this.scene.live;
  if(!await kunin(()=>this.kodigoLigtas()&&title===!this.scene.live))return false;
  const N=st.S;this.scene.enter(N.map,N.x,N.y,'d');if(title)this.title();else{this.scene.save();this.hud?.();}
  this.toast('Updated from your other device · '+where(N));bago();return true;},
 // the game comes back after being hidden: take the other phone's newer farm if this one has nothing new, then greet
 // while playing: is the online farm newer? Nothing new here = take it quietly. Both changed = ask now, once, at a safe moment
 // (before version 61 a refused save waited silently for the next time the game opened, and this device stopped saving online)
 async kodigoSuri(why){
  const k=naka(),now=Date.now();if(!saan()||!k?.n||st.visiting()||!this.scene?.live||document.hidden||suriNa||st.nasaIba())return;
  if(!k.two&&now-suriT<(why==='timer'?55e3*Z:5e3*Z))return;suriNa=true;
  try{const q=k.two?k:await tingin();suriT=Date.now();if(!this.scene?.live)return;
   if(q?.newer&&!pareho(bukidKo(),q)){q.two=q.newer;delete q.newer;sulat(q);} // played here too since the last save: both changed
   if(q?.newer)return void await this.kodigoKusa();
   if(q?.two){if(this.kodigoLigtas()&&!this.busy())await this.kodigoPili();}else this.kaibiganSilip?.();} // version 130: friends' gifts also arrive while you play
  finally{suriNa=false;}},
 async kodigoBumalik(hours){
  if(saan()&&naka()?.n&&!st.visiting()&&Date.now()-tago>=3e4*Z){const k=await tingin();if(k?.newer&&await this.kodigoKusa())return;}
  if(this.scene?.live&&!st.visiting())this.balik(hours);},
 async kodigoPili(){
  if(!this.kodigoLigtas()||this.busy?.())return false;const title=!this.scene.live,r=await pumili(()=>this.kodigoLigtas()&&title===!this.scene.live);if(!r)return false;
  const N=st.S,dito=r.w==='dito',iba=r.da!==r.db,t=(dito?'Kept this device’s farm: ':'Took your other device’s farm: ')+(iba?'it is further along':'it has more play'),s=(iba?(dito?'This device was on '+r.sa+', the other on '+r.sb:'The other device was on '+r.sb+', this one on '+r.sa):dito?r.a+' things done here, '+r.b+' there':r.b+' things done there, '+r.a+' here')+'. The other farm is kept as a backup: Settings, then More about my online farm.';
  if(!dito)this.scene.enter(N.map,N.x,N.y,'d');if(title)this.title();else{this.scene.save();this.hud?.();}
  if(r.tahimik){if(!dito)this.toast('Updated from your other device · '+where(N));bago();return true;}
  this.ibalita?.({k:'pili',p:'ayos',t,s},true);this.toast(t+'.');
  // the note in the bell is not new play: without this, this device would send the farm back and the other one would have to choose again
  if(!dito){this.scene.save?.();const q=basa();if(q){q.h=bakas(st.S);sulat(q);}}bago();return true;},
 kodigoDalawa(laro){
  const k=naka();if(!k?.two)return laro?this.kdTapos():this.kodigoBalik();const S=st.S,o=k.two,O={...S,...o,me:S.me,suit:S.suit},una=araw(S)!==araw(O)?araw(S)>araw(O):(S.seen||0)>(o.t||0);
  const phone=async()=>{const q=naka(),dito=naritoPa();if(!q)return this.kodigoBalik();const r=await tawag('get',{code:k.code});if(r.s===200&&st.goodFarm(r.j.farm))itago({t:Date.now(),n:o.n,code:k.code,farm:r.j.farm});
   q.n=o.n;q.force=true;q.h='';delete q.two;sulat(q);ipadala('now');if(dito())this.kodigoPinili('You kept the farm from this phone ('+where(S)+'). The online copy now matches it.');};
  const online=async()=>{const dito=naritoPa(),r=await tawag('get',{code:k.code});if(!dito())return;
   const old=JSON.parse(JSON.stringify(st.S));
   if(r.s===200&&ilagay(k.code,r.j,k)){itago({t:Date.now(),n:k.n,code:k.code,farm:old});const N=st.S;this.scene.enter(N.map,N.x,N.y,'d');return this.kodigoPinili('This phone now has the farm from your other phone ('+where(N)+'). It keeps saving online.');}
   panel('Two farms',[kind(r.s===503?'Online saving rests until tomorrow. Nothing was replaced.':bakitWala(r)+' Nothing was replaced; try again later.')],{small:true,onclose:()=>this.kodigoBalik(),foot:menu(btn('Back',()=>this.kodigoBalik(),'big'))});};
  panel('Two farms',[h('p',{},'Your farm on this phone and your online farm are different. Maybe you played on another phone. Which one do you keep?'),h('div.kd-two',{},this.kodigoCard(S,'This phone','played '+kailan(S.seen),true,phone,una),this.kodigoCard(O,'Online','saved '+kailan(o.t),false,online,!una)),note('Nothing is replaced until you choose. The farm you do not keep is saved on this device as a backup (Settings, then More about my online farm).')],{small:true,onclose:()=>laro?this.kdTapos():this.kodigoBalik()});},
 kodigoIbalik(i){const l=datis(),d=l[i||0],bk=()=>this.kodigoBalik();if(!d)return bk();
  if(l.length>1&&i===undefined)return panel('Which farm?',[note('These farms were here, or on your other device, before a newer one took their place.'),menu(l.map((q,j)=>row(where(q.farm)+' · '+peso(Math.round(q.farm.gold)),(q.mula==='online'?'from your other device':'from this phone')+', kept '+kailan(q.t),()=>this.kodigoIbalik(j))))],{small:true,onclose:bk,foot:menu(btn('Back',bk,'big'))});
  panel('Undo the update?',[h('p',{},(d.mula==='online'?'This phone kept its own farm '+kailan(d.t)+' because it was further along. This brings back the farm from your other device (':'This phone took the farm from online '+kailan(d.t)+'. Undo brings back the farm this phone had then (')+where(d.farm)+', '+peso(Math.round(d.farm.gold))+'), and it goes online from here. The farm on this phone now ('+where(st.S)+') will be replaced.')],{small:true,onclose:bk,foot:menu(btn('Keep it as it is',bk,'big'),btn('Undo the update',()=>{
   if(!ibalik(i||0)){said='That did not work. Nothing changed.';return bk();}const N=st.S;this.scene.enter(N.map,N.x,N.y,'d');this.scene.save();ipadala('now');said=d.mula==='online'?'The farm from your other device is here now.':'This phone’s farm from before is back.';bk();},'plain'))});},
 kodigoPinili(t){panel('Saved online',[lola('“Ayos na, apo! Salamat po.”'),note(t)],{small:true,onclose:()=>this.kdTapos(),foot:menu(btn('Play',()=>this.kdTapos(),'big'))});},
 };};
