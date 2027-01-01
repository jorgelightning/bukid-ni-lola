// The screens for friends who play: share your farm, add a friend, visit.
import{A}from'./pintamenu.js';
import*as st from'./state.js';
import*as D from'./dalaw.js';
import{petsaText}from'./petsa.js';
import{MAPS,WATER,bukid}from'./maps.js';
import{sfx}from'./audio.js';
import*as K from'./kaibigan.js';
import{naritoPa,saan,kailan,ngalan,goodAcc,ipadala,Z,bakitWala}from'./kodigo.js';
export const when=at=>{const d=Math.round((new Date().setHours(0,0,0,0)-new Date(at).setHours(0,0,0,0))/864e5);return d<1?'sent today':d<2?'sent yesterday':'sent '+d+' days ago';};
export const HELLO=['Tuloy ka! = Come in!','Kumain ka na ba? = Have you eaten?','Salamat sa dalaw! = Thank you for visiting!'];
let koreoT=0,regalo=null; // when the gifts were last asked for, and the ones not shown yet
export const kalaro=({h,pic,btn,panel})=>({
 face:f=>{A.kalaro(st.lookOfFriend(f));return pic(A.FACE('kalaro'),2,'face');},
 kalaro(){
  const l=D.friends(),msg=h('p.note',{role:'status'},''),box=h('textarea',{rows:2,placeholder:'Paste your friend’s link','aria-label':'Paste your friend’s link'}),out=h('textarea',{readonly:true,rows:3,hidden:true,'aria-label':'Your farm link'});
  const copy=async()=>{const u=D.link(st.ako());try{await navigator.clipboard.writeText(u);msg.textContent='Link copied. Paste it in a message to your friend.';}catch(e){out.hidden=false;out.value=u;out.focus();out.select();msg.textContent='Press and hold the link to copy it.';}};
  const send=async()=>{if(!navigator.share)return copy();try{await navigator.share({title:'Bukid ni Lola',text:'Dalaw ka! Come visit my farm in Bukid ni Lola.',url:D.link(st.ako())});msg.textContent='Your friend can open the link to visit.';}catch(e){if(e.name!=='AbortError')copy();}};
  const add=()=>{const r=D.addFriend(box.value,st.ako().id);if(r.why){sfx('no');msg.textContent=D.WHY[r.why];return;}sfx('good');this.kalaro();this.toast(r.f.name+(r.isNew?' is now your friend.':'’s farm is up to date.'));};
  const sendL=[h('p',{},'Send your farm to a friend. When they send theirs back, you can visit each other, even without internet.'),
   h('div.dalawahan',{},btn('Send my farm',send),navigator.share?btn('Copy link',copy,'plain'):null),out,msg,
   h('p.note',{},'The link holds your name in the game, your look, your farm and your animals, as they are right now. Anyone with the link can look. Nobody can change your farm.')],addL=[h('p.note',{},'Open their link, or paste it here. If you play from an iPhone Home Screen icon, paste it.'),box,btn('Add friend',add,'plain')],listL=[l.length?h('ul.rows',{},l.map(f=>h('li',{},this.face(f),h('div.what',{},h('strong',{},f.name),h('span',{},petsaText(f.buwan,f.day)+' · '+WATER[bukid(f.bukid).water][1]+' · '+when(f.at))),btn('Visit',()=>this.dumalaw(f.id),'',{'aria-label':'Visit '+f.name}),btn('Remove',()=>this.ask('Remove '+f.name+' from your friends? You can add them again with a new link.','Remove',()=>{D.dropFriend(f.id);this.kalaro();},'Keep',true),'plain.alis',{'aria-label':'Remove '+f.name})))):h('p.note',{},'Open a link from a friend and their farm shows up here.'),
   l.length?h('p.note',{},'You see each farm as it was when they sent it. Ask for a new link to see what has grown.'):null];
  // with an account, friends by name come first; the link way waits under one button (link friends you already have stay in view)
  if(K.may()&&saan()){const more=h('div.kb-link',{hidden:true},h('h3',{},'Friend without an account?'),...sendL,h('h3',{},'Add a friend by link'),...addL),mb=btn([h('span',{},'Friend without an account?'),h('small',{},'send your farm as a link')],()=>{mb.remove();more.hidden=false;},'plain.dalawa');
   panel('Mga kalaro: friends who play',[...this.kaibiganTop(),...(l.length?[h('h3',{},'Friends by link'),...listL]:[]),mb,more],{onclose:()=>this.ako()});return;}
  panel('Mga kalaro: friends who play',[...this.kaibiganTop(),h('h3',{},'Send your farm as a link'),...sendL,h('h3',{},l.length?'Visit a friend':'No friends yet'),...listL,h('h3',{},'Add a friend'),...addL],{onclose:()=>this.ako()});
 },
 // friends by account name: shown at the top of Mga kalaro when this phone has an account
 kaibiganTop(){
  if(!saan())return[];
  if(!K.may())return[h('div.kd-lola',{},pic(A.person(A.WHO.lola,'d'),2),h('p.kd-say',{},'“Sign in or make an account first, apo. Then your friends can find you by name.”')),btn('Sign in',()=>this.kodigoPasok(),'plain')];
  const box=h('div.kb-list',{},h('p.note',{role:'status'},'Looking for your friends…')),msg=h('p.kd-kind',{role:'status'},'');
  const say=t=>{msg.textContent=t;};
  const fill=async()=>{const r=await K.listahan();if(!box.isConnected)return;
   if(r.s!==200){box.replaceChildren(h('p.note',{},K.bakit(r)));return;}
   const l=r.j.list,asked=l.filter(x=>x.asked),ok=l.filter(x=>x.ok),sent=l.filter(x=>x.sent);
   const ans=(n,yes)=>async()=>{const q=await K.sagot(n,yes);if(q.s!==200){sfx('no');return say(K.bakit(q));}sfx(yes?'good':'tap');say(yes?'You and '+n+' are friends now.':'Request removed. '+n+' is not told. If you change your mind, add them by name.');fill();};
   box.replaceChildren(...[
    asked.length?h('ul.rows.kb-ask',{},asked.map(x=>h('li',{},h('div.what',{},h('strong',{},x.name+' wants to be friends'),h('span',{},'they can visit your farm and leave gifts')),btn('Accept',ans(x.name,true),'',{'aria-label':'Accept '+x.name}),btn('No',ans(x.name,false),'plain',{'aria-label':'Say no to '+x.name})))):null,
    ok.length?h('ul.rows',{},ok.map(x=>h('li',{},h('div.what',{},h('strong',{},x.name),h('span',{},(x.day?petsaText(x.buwan,x.day)+' · ':'')+(x.t?'saved online '+kailan(x.t):'not online yet'))),
     btn('Visit',()=>this.dumalawNgalan(x.name),'',{'aria-label':'Visit '+x.name}),
     btn('Remove',()=>this.ask('Remove '+x.name+' from your friends? They can no longer visit you, and you cannot visit them.','Remove',async()=>{const dito=naritoPa(),q=await K.alisin(x.name);if(dito())this.kalaro();if(q.s!==200)this.toast(K.bakit(q));},'Keep',true),'plain.alis',{'aria-label':'Remove '+x.name})))):asked.length?null:h('p.note',{},'No friends by name yet.'),
    sent.length?h('p.note',{},'Waiting for: '+sent.map(x=>x.name).join(', ')):null].filter(Boolean));};
  fill();
  return[h('p.note',{},'You are '+K.ako_ngalan()+'. Only friends you accept can visit your farm.'),box,msg,btn('Add a friend by name',()=>this.kaibiganDagdag(),'big')];
 },
 kaibiganDagdag(){
  const inp=h('input.kd-text',{type:'text',maxlength:12,autocomplete:'off',autocapitalize:'none',spellcheck:'false','aria-label':'Friend’s account name',oninput:()=>{const c=ngalan(inp.value);if(c!==inp.value)inp.value=c;}}),msg=h('p.kd-kind',{role:'status'},'');
  const send=async()=>{const n=ngalan(inp.value);if(!goodAcc(n)){sfx('no');msg.textContent='Account name: 3 to 12 small letters or numbers.';return;}
   b.disabled=true;const dito=naritoPa(),r=await K.hingi(n);b.disabled=false;
   if(r.s!==200){sfx('no');msg.textContent=K.bakit(r);return;}
   sfx('good');if(dito())this.kalaro();this.toast(r.j.friends?'You and '+n+' are friends now.':'Request sent to '+n+'. They can accept it next time they play.');};
  const b=btn('Send request',send,'big');
  panel('Add a friend by name',[h('p.note',{},'Ask your friend for their account name. They see your request the next time they open the game.'),h('label.kd-fld',{},h('span',{},'Friend’s account name'),inp),msg],{small:true,onclose:()=>this.kalaro(),foot:h('div.menu',{},b,btn('Back',()=>this.kalaro(),'plain'))});
  setTimeout(()=>inp.focus(),50);
 },
 async dumalawNgalan(name){
  if(this.kbBusy)return;this.kbBusy=true;const dito=naritoPa(),r=await K.silip(name);this.kbBusy=false;if(!dito())return;
  if(r.s!==200){sfx('no');return this.toast(K.bakit(r));}
  const f=r.j.show&&D.unpack(r.j.show);
  if(!f)return this.toast(name+'’s farm is not online yet. Ask them to play a little, then try again.');
  this.dumalaw(null,{...f,online:name,at:r.j.meta?.t||0});
 },
 // while visiting a friend by name: a gift or watering that really arrives
 dalawMenu(f){
  const M=st.ako(),dry=K.tuyo(st.S),c=K.LAKAS(dry);
  panel('Visiting '+f.online,[h('p.note',{},'As last saved: '+(f.at?kailan(f.at):'')+'. The farm does not change, except for your gift and your watering.')],{small:true,foot:h('div.menu',{},
   btn('Leave a gift',()=>this.dalawBigay(f),'big'),
   dry?btn('Water '+dry+' dry plants · '+c+' lakas',async()=>{if(M.en<c){sfx('no');return this.toast('Not enough lakas. Eat something first.');}
     const G=st.S,dito=naritoPa(),r=await K.bigay(f.online,'water'); // version 160: you may be home again when the answer comes: only the friend's field gets wet
     if(r.s!==200){sfx('no');return this.toast(r.j?.error==='today'?'You already watered for '+f.online+' today.':K.bakit(r));}
     M.en=Math.max(0,M.en-c);st.saveAko();if(st.S===G){const basa=Object.keys(G.grid).filter(k=>!G.grid[k].wet);K.diligin(G);for(const k of basa)if(G.grid[k].wet)this.scene.tile(...k.split(',').map(Number));}if(dito())this.closeAll();sfx('good');this.hud();this.toast('Salamat! '+f.online+'’s plants get your water the next time they play.');},'plain'):h('p.note',{},'No dry plants here today.'),
   btn('Go home',()=>{this.closeAll();this.uwi();},'plain'))});
 },
 dalawBigay(f){
  const M=st.ako(),l=K.kaya(M);let pick='',n=1,padala=false;
  const msg=h('p.kd-kind',{role:'status'},''),grid=h('div.laman.benta.puno'),nums=h('div');pick=l[0]||'';let go=null;
  const draw=()=>{grid.replaceChildren(...l.map(k=>this.selda({k,n:K.ngalanNg(k),b:M.inv[k],star:st.info(k).stars,on:pick===k,go:()=>{sfx('tap');pick=k;n=1;draw();}})));
   const most=pick?Math.min(K.BIGAY_MAX,M.inv[pick]):1;
   nums.replaceChildren(this.kahera(K.ngalanNg(pick),st.info(pick)?.stars,['You can give up to '+most+'.'],this.bilangan({n,top:most,num:m=>{sfx('tap');n=m;draw();},act:m=>go=this.gawin('Give '+m,K.ngalanNg(pick),()=>give())})));};
  const give=async()=>{if(padala||!pick||(M.inv[pick]||0)<n)return;padala=true;go.disabled=true;const k=pick,m=n,dito=naritoPa(),r=await K.bigay(f.online,'gift',k,m);padala=false; // version 160: what was sent is what leaves the bag, even if you tap another thing meanwhile
   if(r.s!==200){go.disabled=false;sfx('no');if(r.s===400&&m>3){n=3;draw();msg.textContent='The gift road takes only 3 at a time for now. Try 3.';return;}msg.textContent=r.j?.error==='today'?'You already left a gift for '+f.online+' today. Come back tomorrow.':r.s===0?bakitWala(r)+' Your gift stays in your bayong.':K.bakit(r);return;}
   M.inv[k]=(M.inv[k]||0)-m;if(M.inv[k]<=0)delete M.inv[k];st.saveAko();if(dito())this.closeAll();sfx('good');this.toast('Your gift is on its way. '+f.online+' gets it the next time they play.');};
  if(l.length)draw();
  panel('Leave a gift',[h('p.note',{},'One gift a day for each friend, from your own bayong. As many of one thing as you like.'),l.length?grid:h('p.note',{},'Your bayong has nothing to give yet.'),msg],{onclose:()=>this.dalawMenu(f),foot:l.length?nums:btn('Back',()=>this.dalawMenu(f),'plain')});
 },
 // when the game opens: what friends left while you were away
 // version 130: also while you play, when you come back to the game or now and then. They are always put on your own farm first;
 // on the first screen Lola shows them, in play they wait in the bell
 async kaibiganDating(){
  if(!K.may()||st.nasaIba())return;koreoT=Date.now();const lines=await K.kuninRegalo();if(!lines.length)return;
  if(st.visiting()){regalo=lines;return;}ipadala('now'); // gifts and water go online soon, so another phone gets them too
  if(!this.scene?.live&&document.querySelector('.titleveil'))return this.regalo(lines);
  this.regaloBalita(lines);
 },
 kaibiganSilip(){if(Date.now()-koreoT>3e5*Z)this.kaibiganDating();},
 regaloBalita(lines){
  regalo=lines;const s=this.scene,g=st.S.grid;if(s?.live&&s.map==='farm')for(const k in g)if(g[k].wet)s.tile(...k.split(',').map(Number));
  this.ibalita({k:'regalo',p:'mukha:lola',t:'Your friends came by!',x:lines.map(x=>x[1]),g:'regalo'},true);if(s?.live){s.saveT=.8;this.hud();this.toast(lines.length>1?'Your friends left you something. It is in the bell.':lines[0][1]);}else st.save();
 },
 // the list of what came, with a way to say thanks. From the bell it goes back to the farm
 regalo(lines=regalo){
  if(!lines)return this.kalaro();regalo=null;const live=this.scene.live,tapos=()=>live?this.closeAll():this.title();
  const who=[...new Set(lines.map(x=>x[0]))];let sent=false;
  const thanks=btn('Say salamat',async()=>{if(sent)return;sent=true;thanks.disabled=true;await Promise.all(who.map(n=>K.bigay(n,'salamat')));thanks.textContent='Salamat sent';},'plain');
  panel('While you were away',[h('div.kd-lola',{},pic(A.person(A.WHO.lola,'d'),2),h('p.kd-say',{},'“Your friends came by, apo! Look what they left.”')),h('ul.rows',{},lines.map(x=>h('li',{},h('div.what',{},h('strong',{},x[1]),h('span',{},x[2])))))],{small:true,onclose:tapos,foot:h('div.menu',{},lines.some(x=>!/salamat/.test(x[1]))?thanks:null,btn(live?'OK':'Play',tapos,'big'))});
 },
 // ride to a friend's farm. Your own farm waits, saved, until you come back
 dumalaw(id,f0){
  const f=f0||D.friend(id),sc=this.scene;if(!f||sc.fade||st.visiting())return;const title=!sc.live;this.incoming=null;
  if(!title)sc.save();this.closeAll();sc.live=true;sc.fromTitle=title;document.body.classList.add('playing');
  sc.go('farm',0,0,'l',()=>{st.visit(f);const o=MAPS.farm.o.T;sc.fade.at=[296+o[0]*16,380+o[1]*16];A.kalaro(st.lookOfFriend(f));document.body.classList.add('dalaw');});
  sc.fade.end=()=>{this.hint('Visiting '+(f.online||f.name),()=>this.uwi(),f.online?[['Gift · water',()=>this.dalawMenu(f)],['Go home',()=>this.uwi(),'plain']]:['Go home',()=>this.uwi()]);this.toast(f.name+': '+HELLO[0]);};
 },
 uwi(){
  const sc=this.scene,m=st.ako();if(!st.visiting()||sc.fade)return;this.hint('');
  sc.go(m.map,m.x,m.y,'d',()=>{st.uwi();document.body.classList.remove('dalaw');});
  sc.fade.end=()=>{if(sc.fromTitle){sc.live=false;document.body.classList.remove('playing');this.hud();this.title();}else{this.toast('Home again.');if(regalo){ipadala('now');this.regaloBalita(regalo);}}};
 },
 // a link was opened: at the start, or while the game is running
 linkIn(text){
  const r=D.addFriend(text,st.ako().id);if(r.why){this.toast(D.WHY[r.why]);return;}
  if(!this.scene?.live){this.incoming=r.f.id;if(this.scene)this.title();return;}
  if(this.busy()||st.visiting()||this.scene.act||this.scene.fade)return this.toast(r.f.name+'’s farm is saved with your friends.');
  this.ask(r.f.name+' sent you a farm. Visit now?','Visit',()=>this.dumalaw(r.f.id),'Later');
 }
});
