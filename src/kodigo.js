// Kodigo ng bukid: a copy of the farm kept online (the service is ../bukid-imbakan). The phone stays the main copy.
// Sending is quiet: when the game is hidden or closed, and at most every few minutes while the farm changes.
// It never blocks play, never shows a pop-up, and never replaces a farm on this phone without the player choosing.
import*as st from'./state.js';
// The online save's address, the only place it is written. While it is empty, every online screen is hidden and nothing is sent.
export const IMBAKAN='https://bukid-imbakan.bukid-imbakan.workers.dev';
const KEY='bukid-kodigo-1';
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
export const bakas=S=>{const t=JSON.stringify({...S,seen:0});let x=2166136261;for(let i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(16)+'.'+t.length;};
export const basa=()=>{try{const k=JSON.parse(store.getItem(KEY));return k&&tama(k.code)?k:null;}catch(e){return null;}};
export const sulat=k=>{try{if(k)store.setItem(KEY,JSON.stringify(k));else store.removeItem(KEY);}catch(e){}};
const utcDay=()=>new Date().toISOString().slice(0,10);
// one request to the service. Answers {s,j}; s is 0 when there is no internet or the answer is not ours
export const tawag=async(door,body,o={})=>{
 const a=saan();if(!a)return{s:0};const c=new AbortController(),tm=setTimeout(()=>c.abort(),12e3);
 try{const r=await fetch(a.replace(/\/$/,'')+'/v1/'+door,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'omit',keepalive:!!o.keep,signal:o.keep?undefined:c.signal});
  let j=null;try{j=await r.json();}catch(e){}return j&&typeof j==='object'?{s:r.status,j}:{s:0};}
 catch(e){return{s:0};}finally{clearTimeout(tm);}};
// the farm as it goes online: your own, never a friend's you are visiting
const bukidKo=()=>st.ako();
let sending=false,last=0,bago=()=>{};
export const kapag=f=>{bago=f;};
export const ipadala=async why=>{
 const k=basa();if(!saan()||!k||k.two||sending||st.visiting()||!st.S)return;
 const S=bukidKo();if(!S?.stat?.begun)return;
 const f=bakas(S),now=Date.now();if(f===k.h&&!k.force)return;
 if(why!=='now'&&now-last<(why==='timer'?18e4:65e3))return;
 if(k.st==='rest'&&k.day===utcDay())return;
 if(globalThis.navigator&&navigator.onLine===false){if(k.st!=='net'){k.st='net';sulat(k);bago();}return'net';}
 sending=true;last=now;const body={code:k.code,base:k.n||0,farm:S};if(k.force)body.force=true;
 const r=await tawag('save',body,{keep:why==='hide'&&JSON.stringify(S).length<6e4});
 sending=false;const q=basa();if(!q||q.code!==k.code)return; // turned off or a new code meanwhile
 if(r.s===200){q.n=r.j.n;q.t=Date.now();q.h=f;q.st='ok';delete q.force;}
 else if(r.s===409&&r.j.error==='changed')q.two=r.j.meta||{n:-1}; // two phones: the player chooses next time the game opens
 else if(r.s===404){sulat({gone:1,code:'',n:0});bago();return'gone';}
 else if(r.s===503&&r.j.error==='rest'){q.st='rest';q.day=utcDay();}
 else if(r.s===429){if(q.n)return'soon';q.st='wait';} // too soon or busy: next time. Before the first save the player is told
 else if(r.s===400||r.s===413||r.s===403)q.st='bad'; // the service refused this farm: never call that "waiting for internet"
 else q.st='net';
 sulat(q);bago();return q.two?'two':q.st;};
// when the game opens: did another phone change the online farm?
export const tingin=async()=>{
 const k=basa();if(!saan()||!k||k.two||!k.n||st.visiting())return k;
 const r=await tawag('peek',{code:k.code}),q=basa();if(!q||q.code!==k.code)return q;
 if(r.s===200&&r.j.meta.n!==q.n){q.two=r.j.meta;sulat(q);}
 else if(r.s===404){sulat({gone:1,code:'',n:0});return null;}
 return basa();};
// load a farm that came from online, then keep it linked to its code
export const ilagay=(code,res)=>{if(!st.fromFarm(res.farm))return false;sulat({code,n:res.meta.n,h:bakas(st.S),t:Date.now(),st:'ok'});return true;};
export const simula=()=>{if(!saan())return;const go=w=>()=>{ipadala(w);};setInterval(go('timer'),6e4);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)ipadala('hide');});addEventListener('pagehide',go('hide'));addEventListener('online',go('online'));};
export const naka=()=>{const k=basa();return k&&!k.gone?k:null;};
const oras=t=>{const d=new Date(t),H=d.getHours();return((H+11)%12+1)+':'+String(d.getMinutes()).padStart(2,'0')+(H<12?' am':' pm');};
export const kailan=(t,now=Date.now())=>{if(!t)return'';if(now-t<6e4)return'just now';const a=new Date(t),b=new Date(now),d=Math.round((new Date(b.toDateString())-new Date(a.toDateString()))/864e5);return d<=0?'today '+oras(t):d===1?'yesterday':d+' days ago';};

// ---------- the screens ----------
const BACKUP='That is a backup code (it starts with BNL1), not a save code. Paste the whole backup code here, or load it in Settings, “Back up or move my farm”.';
export const kodigo=({h,pic,btn,panel,close,peso,A,petsaText})=>{
 let said='',typed=['','','','',''],tries=0,restUntil=0,found=null,akin='',tinignan=false;
 const kind=t=>h('p.kd-kind',{role:'status'},t),note=t=>h('p.note',{},t);
 const lola=t=>h('div.kd-lola',{},pic(A.person(A.WHO.lola,'d'),2),h('p.kd-say',{},t));
 const malaki=c=>h('div.kd-code',{role:'img','aria-label':'Save code '+pangkat(c).join(' ')},pangkat(c).map(g=>h('span',{},g)));
 const row=(a,b,go,o={})=>h('button.btn.plain.dalawa',{type:'button',...o,onclick:()=>{go();}},h('span',{},a),h('small',{},b));
 const menu=(...b)=>h('div.menu',{},b);
 const dis=(b,x)=>{b.disabled=!!x;return b;};
 const where=f=>petsaText(f.buwan||0,f.day);
 return{
 kodigoOn:()=>!!saan(),
 // back to Settings, with the online part in sight (on short phones it is below the fold)
 kodigoBalik(){this.ayos();const e=[...document.querySelectorAll('.panel .kd-online,.panel .kd-kind')].pop();e?.scrollIntoView({block:'nearest'});},
 // the status line and its buttons, inside Settings
 kodigoAyos(){
  if(!saan())return[];const k=basa(),on=naka(),bk=()=>this.kodigoBalik(),out=[h('h3',{},'Kodigo ng bukid')];
  const line=(c,a,b,x)=>h('div.kd-online',{},h('i.kd-dot',{style:'background:'+c}),h('div.what',{},h('strong',{},a),h('span',{},b)),x||null);
  if(!on)out.push(line('#d9bf8c','Keep my farm online: Off',k?.gone?'the online copy was moved or deleted on another phone':'if the phone is lost, the farm is safe',btn('Turn on',()=>this.kodigoBukas())));
  else{
   const st0=on.two?['#d9bf8c','Two farms are different','choose which to keep when you open the game']:!on.n?['#d9bf8c','Not saved online yet',on.st==='bad'?'Lola could not save this farm online; it is safe on this phone':on.st==='wait'?'online saving is busy; it tries again by itself':on.st==='rest'?'online saving rests until tomorrow':'it saves when there is internet; your code works after that']:on.st==='bad'?['#d9bf8c','Could not save online lately','last saved online: '+kailan(on.t)+'; your farm is safe on this phone']:on.st==='rest'?['#d9bf8c','Online saving rests until tomorrow','the free limit is used up today; your farm is safe on this phone']:on.st==='net'?['#d9bf8c','Waiting for internet','it saves online when the internet is back']:['#2f7d36','Saved online: '+kailan(on.t),'your farm is safe online too'];
   out.push(line(...st0));
   let shown=false,once=0,held=false,th=0;const a=h('span',{},'Show my code'),b=h('small',{},'•••• hidden: tap twice or hold');
   const show=v=>{shown=v;a.textContent=v?pangkat(on.code).join('-'):'Show my code';b.textContent=v?'tap to hide':'•••• hidden: tap twice or hold';sb.setAttribute('aria-label',v?'Hide my code':'Show my code, tap twice or hold');};
   const sb=h('button.btn.plain.dalawa.kodigo',{type:'button','aria-label':'Show my code, tap twice or hold',
    onclick:()=>{if(held){held=false;return;}if(shown)return show(false);if(once&&Date.now()-once<2000){once=0;return show(true);}once=Date.now();b.textContent='tap once more to see it';},
    onpointerdown:()=>{held=false;clearTimeout(th);th=setTimeout(()=>{held=true;show(true);},600);},onpointerup:()=>clearTimeout(th),onpointerleave:()=>clearTimeout(th)},a,b);
   out.push(menu(sb,row('Make a new code','if someone saw your code',()=>this.kodigoBago()),row('Turn off and delete the online copy','the farm stays on this phone',()=>this.kodigoPatay())));
  }
  if(said){out.push(kind(said));said='';}
  return out;},
 // 1. turning it on: Lola says why, the code is shown once, then "type the last 4"
 kodigoBukas(){
  const bk=()=>this.kodigoBalik();
  panel('Kodigo ng bukid',[lola('“If this phone is lost, your farm can still come back, apo. Keep the code I give you.”'),note('Lola keeps only the farm online: no name, no email, no password. Your phone stays the main copy, and the game still works with no internet.')],{small:true,onclose:bk,foot:menu(btn('Sige po, turn it on',()=>{akin=gawaKodigo();this.kodigoIpakita(akin,false);},'big'),btn('Not now',bk,'plain'))});},
 kodigoIpakita(c,bago){
  const bk=()=>this.kodigoBalik(),m=h('p.note',{role:'status',style:'text-align:center'},'');
  panel('Kodigo ng bukid',[h('p',{style:'text-align:center'},bago?'Your new save code':'Your save code'),malaki(c),h('p.kd-keep',{},'Write this down or take a photo. Anyone with this code can open your farm. Lola cannot find it for you.'+(bago?' The old code no longer works.':'')),m],{small:true,onclose:bago?()=>{said='New code ready. The old one does not work anymore.';bk();}:bk,foot:menu(
   btn('I wrote it down',()=>{if(bago){said='New code ready. The old one does not work anymore.';bk();}else this.kodigoSuri(c,0);},'big'),
   btn('Copy',async()=>{try{await navigator.clipboard.writeText(pangkat(c).join('-'));}catch(e){}m.textContent='Copied. Paste it in a safe place, like a note to your parent.';},'plain'))});},
 kodigoSuri(c,miss){
  const bk=()=>this.kodigoBalik(),inp=h('input.kd-one',{maxlength:'8',autocomplete:'off',autocapitalize:'characters',spellcheck:'false','aria-label':'Last 4 of your code'});
  const go=()=>{if(ayusin(inp.value).slice(0,4)===c.slice(16))this.kodigoSimula(c);else this.kodigoSuri(c,miss+1);};
  const chk=dis(btn('Check',go,'big'),1);
  inp.addEventListener('input',()=>{const t=ayusin(inp.value).slice(0,4);if(inp.value!==t)inp.value=t;chk.disabled=t.length<4;});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!chk.disabled)go();});
  panel('Kodigo ng bukid',[h('h3',{},'Type the last 4 to check'),note('Look at your paper or photo. Small letters are fine.'),h('div.kd-tail',{},h('span',{},pangkat(c).slice(0,4).join('-')+'-'),inp),miss?kind('Look again. It is the last group of four on your paper.'+(miss>1?' Or tap “Show the code again”.':'')):null],{small:true,onclose:bk,foot:menu(chk,btn('Show the code again',()=>this.kodigoIpakita(c,false),'plain'))});
  setTimeout(()=>inp.focus(),0);},
 // checked: link this phone to the code and send the first copy, and say honestly how it went (with no internet it waits)
 kodigoSimula(c){
  sulat({code:c,n:0,h:'',st:'net'});akin='';this.scene.save();const bk=()=>this.kodigoBalik();
  const wait=note('Saving your farm online…');panel('Kodigo ng bukid',[wait],{small:true,onclose:bk});
  // the first save is waited for: the code is called working only once the farm is really online
  ipadala('now').then(r=>{
   const k=naka(),ok=k?.code===c&&k.n>0;if(!ok&&r==='bad')sulat(null); // refused: this code will never work, so it is not kept
   said=ok?'Salamat po! Your farm now has a copy online. It saves by itself when there is internet.':r==='bad'?'Lola could not save this farm online, so that code does not work. Your farm is safe on this phone.':'';
   const why=ok?'Your farm saves by itself on this phone, and online when there is internet.':r==='bad'?'Lola could not save this farm online, so this code does not work. Your farm is safe on this phone. To move it, use “Back up or move my farm” in Settings.':r==='net'?'No internet now. Lola saves your farm online by herself when the internet is back. Your code works once Settings says “Saved online”.':r!=='rest'?'Online saving is busy right now. Lola tries again by herself in a few minutes. Your code works once Settings says “Saved online”.':'Online saving rests until tomorrow. Lola tries again then. Your code works once Settings says “Saved online”.';
   if(!wait.isConnected)return; // the player left this screen: Settings shows how it went
   panel('Kodigo ng bukid',[lola(ok?'“Ayos na, apo! Salamat po.”':'“Not yet, apo.”'),note(why)],{small:true,onclose:bk,foot:menu(btn('OK',bk,'big'))});});},
 kodigoBago(){
  const bk=()=>this.kodigoBalik();
  panel('Kodigo ng bukid',[h('h3',{},'Make a new code?'),h('p',{},'Your old code will stop working. Anyone who has it cannot open your farm anymore. You will get a new code to write down.')],{small:true,onclose:bk,foot:menu(btn('Keep my code',bk,'big'),btn('Make a new code',async()=>{
   const k=naka();if(!k)return bk();const to=gawaKodigo(),r=await tawag('rotate',{code:k.code,to});
   if(r.s===200){sulat({...basa(),code:to});this.kodigoIpakita(to,true);}
   else if(r.s===404){sulat({gone:1,code:'',n:0});bk();}
   else{said=r.s===503?'Online saving rests until tomorrow. Your code is the same.':'No internet now. Your code is the same; try again later.';bk();}},'plain'))});},
 kodigoPatay(){
  const bk=()=>this.kodigoBalik();
  panel('Kodigo ng bukid',[h('h3.red',{},'Turn off and delete?'),h('p',{},'Your farm stays on this phone. The online copy and its code are deleted. This cannot be undone.')],{small:true,onclose:bk,foot:menu(btn('Keep it online',bk,'big'),btn('Turn off and delete',async()=>{
   const k=naka();if(!k)return bk();const r=await tawag('delete',{code:k.code});
   if(r.s===200||r.s===404){sulat(null);said='The online copy is deleted. Your farm is still on this phone.';}
   else said=r.s===503?'Online saving rests until tomorrow. Nothing was deleted yet.':'No internet now. Nothing was deleted; try again later.';
   bk();},'plain'))});},
 // 2. a new phone: the first screen's "I have a save code"
 kodigoBtn(){return saan()?row('I have a save code','bring my farm to this phone',()=>this.kodigoTipa()):null;},
 kodigoTipa(msg){
  const back=()=>this.title(),boxes=[0,1,2,3,4].map(i=>h('input.kd-box',{autocomplete:'off',autocapitalize:'characters',spellcheck:'false',maxlength:'40','aria-label':'Part '+(i+1)+' of 5 of the save code',value:typed[i]}));
  const wait=Date.now()<restUntil,find=dis(btn('Find my farm',()=>this.kodigoHanap(),'big'),1),m=h('div',{},msg?kind(msg):null);
  const upd=()=>{typed=boxes.map(b=>b.value);boxes.forEach(b=>b.classList.toggle('full',b.value.length===4));find.disabled=typed.join('').length<20||Date.now()<restUntil;};
  const spread=(i,t)=>{let j=i;while(t&&j<5){boxes[j].value=t.slice(0,4);t=t.slice(4);j++;}const e=boxes.findIndex(b=>b.value.length<4);const f=boxes[e<0?4:e];f.focus();const n=f.value.length;try{f.setSelectionRange(n,n);}catch(q){}m.replaceChildren();upd();};
  boxes.forEach((b,i)=>{
   b.addEventListener('input',()=>{if(/BNL1/i.test(b.value)){b.value='';upd();return m.replaceChildren(kind(BACKUP));}const t=ayusin(b.value);if(t.length>4)return spread(i,t);b.value=t;if(t.length===4&&i<4)boxes[i+1].focus();m.replaceChildren();upd();});
   b.addEventListener('paste',e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text'),j=t.indexOf('BNL1.');if(j>=0)return this.kodigoBackup(t.slice(j));spread(i,ayusin(t));});
   b.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!b.value&&i>0){e.preventDefault();const p=boxes[i-1];p.value=p.value.slice(0,-1);p.focus();upd();}else if(e.key==='Enter'&&!find.disabled)this.kodigoHanap();});});
  if(wait)setTimeout(()=>{if(find.isConnected)upd();},restUntil-Date.now()+50);
  panel('Kodigo ng bukid',[h('h3',{},'Type your save code'),note('Small letters are fine. You can also paste the whole code.'),h('div.kd-boxes',{},boxes),m],{small:true,locked:false,onclose:back,foot:menu(find,btn('Back',back,'plain'))});
  upd();const e=boxes.findIndex(b=>b.value.length<4);setTimeout(()=>boxes[e<0?4:e].focus(),0);},
 // a backup code holds the whole farm, so it needs no internet: offer to load it here
 kodigoBackup(t){const has=!!st.S?.stat?.begun,load=()=>this.loadBackup(t,()=>{typed=['','','','',''];this.title();});
  panel('Kodigo ng bukid',[h('h3',{},'This is a backup code'),note('It starts with BNL1, so it is a backup code, not a save code. It holds a whole farm, and it works without internet.'+(has?' Loading it replaces the farm on this phone.':''))],{small:true,onclose:()=>this.kodigoTipa(),foot:menu(btn('Load this farm',load,'big'),btn('Back',()=>this.kodigoTipa(),'plain'))});},
 async kodigoHanap(){
  const c=typed.join('');if(!tama(c)||Date.now()<restUntil)return;
  const r=await tawag('get',{code:c});
  if(r.s===200&&st.goodFarm(r.j.farm)){tries=0;found={code:c,...r.j};return this.kodigoNakita();}
  if(r.s===404||r.s===429){tries++;if(r.s===429||r.j.wait||tries>=3){restUntil=Date.now()+Math.max(60,(r.j.wait||0))*1000;tries=0;return this.kodigoTipa('Please wait a minute, then try again. Your farm is not going anywhere.');}return this.kodigoTipa('No farm has this code. Check each letter.');}
  if(r.s===503&&r.j.error==='rest')return this.kodigoTipa('Online saving rests until tomorrow. Your code is fine, try again tomorrow.');
  if(r.s===400)return this.kodigoTipa('No farm has this code. Check each letter.');
  panel('Kodigo ng bukid',[kind('No internet now. Your code is fine, try again later.')],{small:true,onclose:()=>this.title(),foot:menu(btn('Try again',()=>this.kodigoHanap(),'big'),btn('Back',()=>this.title(),'plain'))});},
 kodigoCard(f,head,when,here,go){return h('div.kd-card'+(here?'.kd-here':''),{},h('h3',{},head),this.face(f),h('span',{},(f.name||'Farmer')+' · '+where(f)),h('span',{},peso(Math.round(f.gold))),h('span',{},when),go?btn('Keep this one',go):null);},
 kodigoNakita(){
  const f=found.farm,has=!!st.S.stat.begun;
  panel('Kodigo ng bukid',[h('p',{},'Is this your farm?'),h('div.kd-farm',{},this.face(f),h('div.what',{},h('strong',{},(f.name||'Your')+'’s farm'),h('span',{},where(f)+' · '+peso(Math.round(f.gold))),h('span',{},'saved '+kailan(found.meta.t))))],{small:true,onclose:()=>this.title(),foot:menu(btn('This is my farm',()=>has?this.kodigoAlin():this.kodigoKuha(),'big'),btn('Not mine, go back',()=>this.kodigoTipa(),'plain'))});},
 kodigoAlin(sure){
  const S=st.S,f=found.farm,keep=btn('Keep this phone’s farm',()=>this.kodigoTapos(false),'big');
  if(sure)return panel('Which farm?',[h('h3.red',{},'Are you sure?'),h('p',{},'The farm on this phone ('+where(S)+', '+peso(S.gold)+') will be gone for good. The online farm ('+where(f)+') comes in its place.')],{small:true,onclose:()=>this.title(),foot:menu(keep,btn('Yes, replace it',()=>this.kodigoKuha(),'plain'))});
  panel('Which farm?',[h('h3.red',{},'This phone already has a farm'),h('p',{},'If you open the online farm, the farm on this phone will be replaced.'),h('div.kd-two',{},this.kodigoCard(S,'On this phone','played '+kailan(S.seen),true),this.kodigoCard(f,'Online','saved '+kailan(found.meta.t)))],{small:true,onclose:()=>this.title(),foot:menu(keep,btn('Replace it with the online farm',()=>this.kodigoAlin(true),'plain'))});},
 kodigoKuha(){
  if(!ilagay(found.code,found))return this.kodigoTipa('That farm could not be opened. Your farm was not changed.');
  typed=['','','','',''];const S=st.S;this.scene.enter(S.map,S.x,S.y,'d');this.kodigoTapos(true);},
 kodigoTapos(got){
  const name=found?.farm?.name;found=null;
  panel('Kodigo ng bukid',[lola(got?'“Welcome back'+(name?', '+name:'')+'! Salamat po for keeping the code safe.”':'“Sige, apo. We keep the farm on this phone.”'),note(got?'Your farm is on this phone now, and it keeps saving online by itself.':'Nothing changed. The online farm is still there if you need it later.')],{small:true,onclose:()=>this.title(),foot:menu(btn('Play',()=>this.title(),'big'))});},
 // 3. two phones: only when the game opens, never while playing; nothing is replaced until the player chooses
 // a farm from a backup code, or a new farm: this phone stops sending to the old code (the online copy stays, and the code still opens it)
 kodigoAlis(){if(basa())sulat(null);},
 async kodigoTingin(){
  if(!saan()||tinignan)return;tinignan=true;const k=await tingin();
  if(!k?.two||this.scene?.live)return;this.kodigoDalawa();},
 kodigoDalawa(){
  const k=naka();if(!k?.two)return this.title();const S=st.S,o=k.two;
  const phone=()=>{const q=naka();if(!q)return this.title();q.n=o.n;q.force=true;q.h='';delete q.two;sulat(q);ipadala('now');this.kodigoPinili('You kept the farm from this phone ('+where(S)+'). The online copy now matches it.');};
  const online=async()=>{const r=await tawag('get',{code:k.code});
   if(r.s===200&&ilagay(k.code,r.j)){const N=st.S;this.scene.enter(N.map,N.x,N.y,'d');return this.kodigoPinili('This phone now has the farm from your other phone ('+where(N)+'). It keeps saving online.');}
   panel('Two farms',[kind(r.s===503?'Online saving rests until tomorrow. Nothing was replaced.':'No internet now. Nothing was replaced; try again later.')],{small:true,onclose:()=>this.title(),foot:menu(btn('Back',()=>this.title(),'big'))});};
  panel('Two farms',[h('p',{},'Your farm on this phone and your online farm are different. Maybe you played on another phone. Which one do you keep?'),h('div.kd-two',{},this.kodigoCard(S,'This phone','played '+kailan(S.seen),true,phone),this.kodigoCard({...S,...o,me:S.me,suit:S.suit},'Online','saved '+kailan(o.t),false,online)),note('This only shows when you open the game, never while you play. Nothing is replaced until you choose.')],{small:true,onclose:()=>this.title()});},
 kodigoPinili(t){panel('Kodigo ng bukid',[lola('“Ayos na, apo! Salamat po.”'),note(t)],{small:true,onclose:()=>this.title(),foot:menu(btn('Play',()=>this.title(),'big'))});},
 };};
