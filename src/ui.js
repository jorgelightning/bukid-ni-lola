// Everything that is text or a button. Plain HTML over the game canvas.
import{IKON as SAKAY}from'./sakay.js';
import{A,B,G,sakayNg,uri,emo,Z,ride as sakayan,papel,PINTA,lona}from'./pintamenu.js';import{butil}from'./pintalaro.js';
import*as st from'./state.js';
import{CROPS,ITEMS,ENG,DISH,SEASONS,SEASON_NOTE,LOLA,WISH,FOLK,TAO,ALAGA,KAL_NAMES,HEN_NAMES,HUSAY,ANTAS,LUTO,TIER,GRUPO}from'./data.js';
import{TOOLS,D,W,TEACH,LEVEL,RIDE,SIGN,HAGGLE,TAWAD,AMPON,DUYAN,BALIK,greet,ILAGAY,HINDI}from'./lang.js';
import{sfx,hear,voiceOn,setVoice,voiceReady,hasVoice,anyVoice,autoOn,setAuto,tinigPa,sabiKusa,limotKusa,bagoPa,kusaNa,tumutunog,tahimikIba}from'./audio.js';
import{ihandaTinig}from'./tinig.js';
import{say,vid}from'./boses.js';
import{games,awit}from'./laro.js';
import{tanghal,LAKTAW,bayoSimula,bayoWakas,lutoSimula,lutoWakas}from'./bungad.js';
const{tanda,PALA,TINDAHAN}=G;
import{aklat}from'./aklat.js';
import{PALAMUTI,GAMIT_NG,SALAWIKAIN}from'./pangarap.js';
import{lessons}from'./turo.js';
import{paaralan}from'./paaralan.js';
import{gabay}from'./gabay.js';
import{pagdating}from'./pagdating.js';
import{ulat}from'./gising.js';
import{mirror}from'./salamin.js';
import{kalaro}from'./kalaro.js';
import*as dalaw from'./dalaw.js';
import{SUIT}from'./anyo.js';
import{tahanan,BUKSAN}from'./tahanan.js';
import{tulong}from'./tulong.js';
import{lupa}from'./lupa.js';
import{tulungan}from'./tulungan.js';import{lago}from'./lago.js';
import{kodigo}from'./kodigo.js';
import{HILIG}from'./pangarap.js';
import{KAARAWAN,BUWAN,LINGGO,BIDA,TAMPOK,TIANGGE,arawNg,petsaText}from'./petsa.js';
import{MAPS,dice}from'./maps.js';
import{bukid}from'./bukid.js';
import{benta}from'./benta.js';
import{hapag}from'./hapag.js';import{premyo}from'./premyo.js';
import{kainanUI}from'./kainanui.js';
import{balita}from'./balita.js';
import{ligaw}from'./ligaw.js';
import{surf}from'./surf.js';
import{Hakbang,HAKBANG,buoin,PAANO,puri,bituin,KW,KH,shuffle}from'./kusina.js';
import*as ber from'./bersyon.js';
import{may,ulo,pindot,isulat}from'./titik.js';
const $=id=>document.getElementById(id);
// small element builder: h('div.card',{onclick},child,...). Text always goes in as text, never as markup.
const MAY_EN={h2:ulo,h3:ulo,strong:may,p:may,li:may,button:pindot}; // version 153: a heading or a name shows its English the same way everywhere
const h=(t,p,...c)=>{const[tag,...cl]=t.split('.'),e=document.createElement(tag||'div');if(cl.length)e.className=cl.join(' ');
 for(const k in p||{}){const v=p[k];if(v===false||v==null)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='style')e.style.cssText=v;else e.setAttribute(k,v===true?'':v);}
 for(const x of c.flat(9))if(x!=null&&x!==false)e.append(...(typeof x==='string'&&MAY_EN[tag]?MAY_EN[tag](x):[x]));return e;};
const pic=(c,s=2,cls='')=>h('img'+(cls?'.'+cls:''),{src:uri(c,s),width:Math.round(c.width*s),height:Math.round(c.height*s),alt:'',draggable:'false'});
const item=(k,s=2)=>k.startsWith('d_')?pic(A.plate(st.info(k).pl),1.25):k==='hen'?pic(A.HEN(0,false,Math.min(5,st.S.hens)),s*.8):pic(A.icon(k),s);
const stars=n=>h('span.stars',{'aria-label':n+' of 3 stars',role:'img'},'★'.repeat(n),h('i',{},'★'.repeat(3-n)));
const dalawa=([a,b])=>a===b?'2 '+ITEMS[a][0].toLowerCase():ITEMS[a][0].toLowerCase()+' and '+ITEMS[b][0].toLowerCase();
const at=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
// the speaker next to a Tagalog line: shows only when its voice file exists. With the voice switched off it is the muted one, and a tap says where to switch it on
// version 153: one drawn picture everywhere (tinig.js). It moves while its own line is sounding, no matter who started it
ihandaTinig();papel();document.addEventListener('tinig',e=>{for(const b of document.querySelectorAll('[data-tinig]'))b.classList.toggle('on',b.dataset.tinig.split(' ').some(x=>e.detail.includes(x)));});
// version 79: a voice line is fetched the first time it is heard, so with no internet a new line is silent. Say so, once
let walaNa=false;const walaNet=()=>{if(navigator.onLine!==false)return false;if(!walaNa){walaNa=true;ui.toast('No internet: this voice line is not saved on this phone yet. It will play when you are online.');}return true;};
const hearBtn=text=>{const b=h('button.hear',{type:'button',hidden:true,'aria-label':'Hear it: '+say(text),'data-tinig':vid(text),onclick:async e=>{e.stopPropagation();if(!voiceOn())return ui.toast('The Tagalog voice is off. Switch it on in the Menu.');const r=await hear(b._l||text);if(r==='none'&&!walaNet())b.hidden=true;}},h('i.tinig',{'aria-hidden':'true'}));b.classList.toggle('patay',!voiceOn());b.classList.toggle('on',tumutunog(text));voiceReady().then(()=>{b.hidden=!hasVoice(text);});return b;};
// for the things you say yourself: with the voice off, one muted speaker beside the person's line is enough
const hearAko=text=>voiceOn()?hearBtn(text):null;
// the speaker for a line: always one. It says the whole sentence when that has a voice file, else the [Tagalog] parts that have one, in turn (mgaSabi, the same list as when the line is said by itself)
const wholeHear=(text,tago=false)=>{const b=hearBtn(say(text));voiceReady().then(()=>{const l=mgaSabi(text);b.hidden=!l.length||tago&&kusa();b._l=l;b.dataset.tinig=l.map(vid).join(' ');b.classList.toggle('on',l.some(tumutunog));kusaSabi(text,b);});return b;};
// version 139: where people speak by themselves, the menu of a person carries no speaker buttons (tago). In a talk or a lesson they stay, so you can hear a sentence again. What you say is spoken when you tap it, and the answer waits for it
const kusa=()=>voiceOn()&&autoOn(),tinigUsap=text=>kusa()?null:hearAko(text),sabiKo=t=>{if(kusa()&&hasVoice(t))hear(t,true);};
// version 138: the line speaks by itself a moment after it comes up: the whole sentence, or its Tagalog parts that have a voice, one after the other.
// The same person does not say the same line by themselves again within five minutes, so going from tab to tab or opening a menu again does not repeat it. pilit: an answer just shown, or a person just arrived, is always said
const mgaSabi=text=>{const whole=say(text);return hasVoice(whole)?[whole]:[...text.matchAll(/\[([^\]]*)\]/g)].map(m=>m[1]).filter(hasVoice).filter((t,i)=>!i||t.trim().split(/\s+/).length>1);};/* version 139: after the first part, a lone Tagalog word inside an English sentence is not said */
const kusaSabi=(text,el,ulit=0,pilit=false)=>setTimeout(()=>{if(!voiceOn()||!autoOn()||!el.isConnected)return;{const pa=tinigPa();if(pa>0&&ulit<8)return kusaSabi(text,el,ulit+1,pilit);}const l=mgaSabi(text);if(!l.length)return;const bago=bagoPa((document.querySelector('.panel h2')?.textContent||'')+'|'+text);if(bago||pilit)kusaNa(l);},ulit?Math.min(900,tinigPa()+150):350);
// version 153: a speaker whose line is also said once by itself: a person's new line, or a right answer just shown (pilit)
const sabihin=(t,el,pilit=false)=>{voiceReady().then(()=>kusaSabi('['+t+']',el,0,pilit));return el;},hearNa=(t,pilit=false)=>sabihin(t,hearBtn(t),pilit);
const withHear=(b,text)=>h('div.vrow',{},b,hearAko(text));
const peso=n=>'₱'+n.toLocaleString('en');
// version 158: a double tap does one thing. The second tap of a quick pair, on the same spot, never lands on a button that buys, sells, eats, cooks or gives (.bayad): the first tap may have put another thing under the finger
let unangTap={t:-1e9,x:0,y:0};const ikalawangTap=e=>!!e?.detail&&performance.now()-unangTap.t<350&&Math.hypot(e.clientX-unangTap.x,e.clientY-unangTap.y)<30;
const btn=(label,fn,cls='',o={})=>h('button.btn'+(cls?'.'+cls:''),{type:'button',...o,onclick:e=>{if(cls.includes('bayad')&&ikalawangTap(e))return;sfx('tap');fn();unangTap={t:performance.now(),x:e?.clientX||0,y:e?.clientY||0};}},typeof label==='string'?pindot(label):label);
const TREEFRUIT=['niyog','mangga','sampalok','papaya','malunggay','kalamansi'];
const where=k=>k==='kabibe'?'dagat':k==='harina'?'panaderya':['kawayan','kabute','pulot'].includes(k)?'gubat':k==='bangus'?'Mang Ben':k==='kanin'?'cook rice':CROPS[k]?'grow':TREEFRUIT.includes(k)?'tree':k==='itlog'?'hens':k==='gatas'?'kalabaw':['tilapia','hito'].includes(k)?'bayan':'store';
// How to play, in groups: [name, what is in it, the entries]. An entry in no group shows in the first
const TULONG=[
['Bukid','tools and plants',['Tap the ground','Pick a tool, then tap.','Kamay (hand)','Asarol (hoe)','Binhi (seeds)','Tubig (water)','Patubig','Itak (farm knife)','One tap','Crops grow overnight','Totoy and Nene','Star crop']],
['Araw-araw','every day: lakas, goals, Lola',['Listahan','Balita (news)','Lola','Lakas','The duyan','The kalendaryo','Bayong','The crate','Husay (skill)']],
['Kusina','cooking and guests',['Rice','Guests','A drink','Mga banga','The big feast']],
['Hayop','your animals',['The kalabaw','Alaga']],
['Bahay','home, building and land',['Pagandahin','More land','Trees and ponds','Palamuti','Baul ni Lola','Changing clothes']],
['Bayan','town, neighbors and games',['The bayan','Balik-sigla','Usap po tayo','10 hearts','Fishing','Games']],
['Gubat at dagat','forest and sea',['Gubat (forest)','Wild animals','Night in the gubat','Dagat (the sea)']],
['Iba pa','friends, settings, computer',['Mga kalaro','Your face','Easy to see','On a computer:']]];
let open=null,talk=null,toastT=0,toolI=0,chosen=false,punla='',bukasB=false,wide=true,tips=3,warned=false,back=null;
// a closed screen is a quiet one: only what you just said yourself is heard to its end
const close=()=>{ui.mula=false;if(!open)return;tahimikIba();open.remove();open=null;ui.habol();ui.hud();if(back){back.focus?.();back=null;}};
const panel=(title,body,o={})=>{
 if(ui.mula&&o.onclose)o={...o,onclose:close}; // opened from the bell: ✕ goes back to the farm, not to the menu
 if(open)open.remove();else back=document.activeElement;
 const box=h('div.panel'+(o.small?'.small':''),{role:'dialog','aria-modal':'true','aria-label':title,tabindex:'-1'},
  h('header',{},o.tabi?h('div.ngalan',{},h('h2',{},title),o.tabi):h('h2',{},title),o.side||null,o.locked&&!o.x?null:h('button.x',{type:'button','aria-label':'Close',onclick:()=>{sfx('tap');(o.onclose||close)();}},'✕')),o.ilalim||null,h('div.body',{},body),o.foot?h('footer',{},o.foot):null);
 if([...box.querySelectorAll('.laman.benta em')].some(e=>e.textContent.startsWith('₱')))box.classList.add('may-tolda'); // where things have a price the card wears the awning of a store
 open=h('div.veil'+(o.cls?'.'+o.cls:''),{},box);open.addEventListener('touchstart',e=>e.stopPropagation());open._locked=o.locked;open._close=o.onclose||close;
 open.addEventListener('pointerdown',e=>{if(e.target===open&&!o.locked)open._close();});
 $('ui').append(open);$('tray').hidden=true;box.focus({preventScroll:true});return open;};
const keepScroll=f=>{const y=open?.querySelector('.body')?.scrollTop||0;f();const b=open?.querySelector('.body');if(b)b.scrollTop=y;};
const tabs=(list,cur,go)=>h('div.tabs',{role:'tablist'},list.map(([k,n])=>h('button',{type:'button',role:'tab','aria-selected':String(k===cur),onclick:()=>{sfx('tap');go(k);}},typeof n==='string'?ulo(n):n)));
const gold=()=>h('span.gold',{},peso(st.S.gold));
// speech as words. Tagalog sits in [brackets] and each word is a button; help shows its meaning
const norm=w=>w.toLowerCase().replace(/[^a-zñ-]/g,'');
// the kwaderno words fill in where the dictionary has nothing. iba: meanings for this one line, by plain word; '' leaves that word alone
const WD={};for(const k in W){const a=W[k];if(a&&typeof a[0]==='string'&&typeof a[1]==='string'&&!a[0].includes(' ')){const n=norm(a[0]);if(n&&!WD[n])WD[n]=a[1];}}
const words=(text,help,iba={})=>text.split(/(\[[^\]]*\])/).flatMap(s=>{const tl=s[0]==='[';return(tl?s.slice(1,-1):s).split(' ').filter(Boolean).map(x=>{const[w,m='']=x.split('|'),tail=m.replace(/[a-z ]/gi,''),en=tl&&(m.replace(/[^a-z ]/gi,'')||(norm(w)in iba?iba[norm(w)]:D[norm(w)]||WD[norm(w)]));// version 122: a tapped word turns to English right where it stands, and back again on the next tap
 return en?h('button.w',{type:'button','aria-label':w+', tap for English',onclick:e=>{const b=e.currentTarget,on=!b.classList.contains('on');e.stopPropagation();sfx('tap');b.classList.toggle('on',on);b.textContent=(on?en.split(/[;,(]/)[0].trim()||en:w)+tail;if(on&&help){help.textContent=norm(w)+' = '+en;help.hidden=false;}}},w+tail):h('span',{},w+tail);});});
const after=()=>ui.scene.after();
// the picture on a reply tile, from its words
const IKON=[[/mamaya|later|not now|not yet|hindi po|huwag|paalam|goodbye|wala po/i,'👋'],[/salamat|thank/i,'🙏'],[/turuan|teach|aral|lesson|learn|paano/i,'📖'],[/bili|buy|isa nga|magkano|bayad|pay|₱|piso|benta|sell/i,'🪙'],[/kain|eat|luto|cook|ulam/i,'🍲'],[/gawa|build|tayo ng|make|ayos|fix/i,'🔨'],[/tulong|help|trabaho|work|hire|upa/i,'🤝'],[/lupa|land|bukid|farm/i,'🌾'],[/laro|play|game/i,'🎲'],[/gamot|medicine|sakit|check/i,'💊'],[/opo|^oo|yes|sige|i understand|a little/i,'👍']];
const ikon=r=>{const s=r.t+' '+(r.en||'');for(const[q,i]of IKON)if(q.test(s))return i;return'💬';};

let hilaT=0; // when a finger went down on a decoration in the tray, 0 when none is down
export const ui={scene:null,closeAll:close,
 busy:()=>!!(open||talk||ui.scene?.nap||ui.scene?.lipatan),
 hud(){
  const S=st.S;if(!S)return;this.hitsura();this.kodigoDot?.();const t=Math.floor(S.min/10)*10,H=Math.floor(t/60),m=t%60;
  $('time').textContent=(this._en||'')+((H+11)%12+1)+':'+String(m).padStart(2,'0')+(H<12?' am':' pm')+(this.scene?.sit?' · pahinga':S.rain?' · rain':st.isFiesta()?' · fiesta':'');
  this.kasya();const n=Math.round(S.en);$('en').style.width=n/S.max*100+'%';$('en').className=n<20?'low':'';$('lakas').setAttribute('aria-label','Lakas '+n+' of '+S.max);
  const tg=st.lupaLayunin()?'':st.tindaLayunin(),lg=st.lupaLayunin()||tg,g=lg?null:st.goalNow(),have=g?Math.min(g[2],S.stat[g[1]]||0):0;$('goal').hidden=!(g||lg)||!this.scene?.live||(!lg&&S.goal>5&&!['farm','house'].includes(S.map)&&!GRUPO.bayan[2].includes(g[1]));if(lg)$('goal').textContent=lg;else if(g)$('goal').textContent=st.maikli(g)+(g[2]>1?'  '+have+'/'+g[2]:'');
  if(st.malaya()&&!st.guestsHere()&&this.scene?.live){$('goal').hidden=false;$('goal').textContent='Your time now: look around. Hapunan at home, 5 pm';}
  if(st.unaPa()&&st.guestsHere()&&!S.served&&this.scene?.live){$('goal').hidden=false;$('goal').textContent=S.map==='house'?'Hapunan: tap the table':'Hapunan: go home, '+FOLK[S.guest[0]].n+' is here';}
  const gl=$('goal'),bis=S.guest.length&&!st.unaPa()&&!S.served&&S.min<st.CLOSE&&this.scene?.live;
  if(bis){gl.hidden=false;gl.textContent=(S.guest.length>2?S.guest.length+' guests':st.sinoBisita())+(S.min<st.OPEN?', 5 pm':' at the house')+(st.ulam().length?' · ulam ready ✓':' · needs ulam')+' ›';}const bk=!bis&&g&&!st.malaya()&&!(st.unaPa()&&st.guestsHere()&&!S.served)&&(S.goal>5?'listahan':BUKSAN[g[1]]);if(bk&&!gl.hidden)gl.textContent+=' ›';gl.classList.toggle('tap',!!(bis||bk));gl.onclick=bis?()=>{if(!this.busy()){sfx('tap');this.handa();}}:bk?()=>{if(!this.busy()){sfx('tap');this[bk]();}}:null;
  if(!bis&&tg&&!gl.hidden&&gl.textContent===tg){gl.textContent+=' ›';gl.classList.add('tap');gl.onclick=()=>{if(!this.busy()){sfx('tap');this.tindaUsad(false);}};}
  if(st.ubos()&&S.hilo&&this.scene?.live){gl.hidden=false;gl.classList.remove('tap');gl.onclick=null;gl.textContent='No lakas left: eat, rest or sleep';}$('lakas').classList.toggle('ubos',st.ubos());
  const turo=S.gabay&&this.scene?.live&&!bis&&!(st.ubos()&&S.hilo)&&!(st.unaPa()&&st.guestsHere()&&!S.served);if(turo){gl.hidden=false;gl.textContent=this.gabayBanner();gl.classList.add('tap');gl.onclick=()=>{if(!this.busy()){sfx('tap');this.gabaySabi();}};}
  const mahalaga=turo||st.ubos()&&S.hilo||st.unaPa()&&st.guestsHere()&&!S.served;
  const u=S.utos,q=u&&st.utosDone(),e=$('utos');e.hidden=!u||!this.scene?.live||S.lang<0||turo&&S.gabay===1&&u.item==='kangkong'&&q[0]<q[1];if(u){e.textContent=st.utosText().t+(q[0]>=q[1]?' ✓ Go to Lola':q[1]>1?' '+q[0]+'/'+q[1]:'');e.onclick=()=>{if(!this.busy()){sfx('tap');this.askLola();}};}
  this.gabayIlaw();this.tiklop(gl,mahalaga);this.tiklop(e);this.ibaba();this.kampana();
  const ck=$('clock');if(!ck.onclick){ck.onclick=()=>{if(!this.busy()&&this.scene?.live&&!st.visiting()){sfx('tap');this.kalendaryo();}};ck.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();ck.onclick();}};}
  const f=$('ako'),c=A.WHO.me.code;if(f._sig!==c){f._sig=c;f.replaceChildren(pic(A.FACE('me'),2));}
  {const n=st.damitTuldok().filter(k=>S.damitBago[k]===2).length;$('avw').classList.toggle('damit',n>0);f.setAttribute('aria-label','Me: my lakas, animals and friends'+(n?'. New clothes':''));}
  this.belt();this.tray();this.sabiV();
 },
 // the row at the top: the full date if it fits, then a short month, then short money
 kasya(){
  // small phones: when the top buttons wrap to a second row (☰ drops down), Lola's task and the goal move below them so the ☰ stays tappable
  if(!this._baba){this._baba=new ResizeObserver(()=>{const h=$('hud');$('top').style.top=h.offsetHeight>74?h.offsetTop+h.offsetHeight+6+'px':'';});this._baba.observe($('hud'));}
  const S=st.S,sig=[S.buwan,S.day,S.gold,innerWidth,S.malaki,$('time').textContent.length,this.scene?.live,document.fonts?.status].join();if(sig===this._kasya)return;this._kasya=sig;
  {const T=$('time');T.textContent=T.textContent.slice((this._en||'').length);this._en='';}
  for(const i of[1,2,3]){$('day').textContent=petsaText(S.buwan,S.day,Math.min(2,i));$('gold').textContent=i>2&&S.gold>9999?'₱'+Math.floor(S.gold/1000)+'k':peso(S.gold);if($('menu').offsetTop<9)break;}
  // version 84: the date in English beside the time, as much of it as fits, so Lun, Enero 1 reads Mon, Jan 1
  {const T=$('time'),t=T.textContent.slice((this._en||'').length),w=LINGGO[S.day-1][1].slice(0,3),b=BUWAN[S.buwan][1].slice(0,3);const C=$('clock'),w0=C.offsetWidth,m0=$('menu').offsetTop;for(const e of[w+', '+b+' '+S.day+' · ',w+' · ',w+' ','']){this._en=e;T.textContent=e+t;const K=$('right').firstElementChild;if($('menu').offsetTop===m0&&K.offsetTop<9&&C.getBoundingClientRect().right<=K.getBoundingClientRect().left-4)break;}}
 },
 // ---- the tool belt. A tap only does the job of the tool in your hand
 tool:()=>TOOLS[st.visiting()?0:toolI],
 belt(){
  // version 114: on a phone the belt is one button, what is in your hand. Tap it and all the tools open; pick one and they fold away
  const S=st.S,el=$('belt'),makitid=matchMedia('(max-width:700px)').matches;el.classList.remove('tiklop','buka');
  // the bag sits beside what is in your hand on a phone, and stays on top on a wide screen. The money is in the top strip on both
  {const bag=$('bag'),sa=makitid?$('hilera'):$('right');if(bag.parentNode!==sa){if(makitid)sa.append(bag);else sa.prepend(bag);this._kasya='';}}
  if(!el._labas){el._labas=1;document.addEventListener('pointerdown',e=>{if(bukasB&&!el.contains(e.target)){bukasB=false;el._sig='';this.belt();}},true);}
  if(S.map==='gubat'&&this.scene?.live)return this.gubatBelt(el);if(this.scene?.live&&this.scene.sakayan&&S.map==='farm')return this.kalBelt(el);const show=!!this.scene?.live&&S.map==='farm'&&!st.visiting();el.hidden=!show;if(!show)return;const may=st.mayPalamuti();if(!may&&TOOLS[toolI][0]==='palamuti')toolI=0;if(!makitid)bukasB=false;el.classList.toggle('tiklop',makitid&&!bukasB);el.classList.toggle('buka',makitid&&bukasB);const sig=toolI+'|'+S.lang+S.seed+chosen+may+bukasB;if(el._sig===sig)return;el._sig=sig;el.classList.toggle('anim',may);
  el.replaceChildren(...TOOLS.map((t,i)=>t[0]==='palamuti'&&!may?null:h('button',{type:'button','data-i':String(i),'aria-pressed':String(i===toolI),'aria-label':t[1]+', '+t[2]+(makitid&&!bukasB&&i===toolI?'. In your hand. Tap to change':''),'aria-expanded':makitid&&i===toolI?String(bukasB):null,onclick:()=>{if(makitid&&!bukasB&&i===toolI){sfx('tap');bukasB=true;return this.belt();}const was=bukasB;bukasB=false;if(was&&i===toolI){sfx('tap');return this.belt();}this.pickTool(i);this.belt();}},t[0]==='palamuti'?pic(PALA('parol'),1):pic(A.icon(t[0]==='tubig'?'regadera':t[0]),1.8),h('span',{},t[1]),S.lang>1?null:h('small',{},t[2]))).filter(Boolean));
 },
 // the buttons while you ride
 kalBelt(el){const sc=this.scene,on=sc.mode==='plow'||sc.act?.plow?1:0,n=st.rowsLeft(),sig='kal'+on+n+st.S.lang;el.hidden=false;if(el._sig===sig)return;el._sig=sig;el.replaceChildren(...[[A.KAL(0,true),'Sakay','ride',1],[sakayNg(SAKAY).araro(),'Araro',n>0?'plow, '+n+' left':'she is tired',1.8],[sakayNg(SAKAY).baba(),'Baba','get off',1.8]].map(([c,t,e,z],i)=>h('button'+(i===1&&n<1?'.malabo':''),{type:'button','aria-pressed':String(i===on),'aria-label':t+', '+e,onclick:()=>this.kalPili(i)},pic(c,z),h('span',{},t),h('small',{},e))));},
 kalPili(i){const sc=this.scene;if(this.busy()||!sc.live||sc.fade||sc.act||!sc.sakayan||sc.sakayan.up<1)return;sfx('tap');if(i===2)return sc.bumaba();if(i===1){const m=st.plowNote();if(m){sfx('no');return this.toast(m);}}if(i<2)sc.plowMode(i===1);},
 kamay(){toolI=0;},
 // Mang Isko: you talk to him first, then he builds or makes things for you
 kausapIsko(tab){return this.menuNi('isko',tab);},
 batiIsko(){const S=st.S,una=!S.iskoKilala,u=st.susunod(),alok=!S.tinda?.b&&st.tindaKaya(),laki=S.tinda?.b>1&&!S.tinda.up&&st.tindaLaki();S.iskoKilala=1;if(una)st.learn(['karpintero']);if(alok||laki)st.learn(['tindahan']);
  const[text,en]=alok&&!una?['Naririnig ko, nagluluto ka na! Gusto mo ba ng maliit na [tindahan] sa bahay ni Lola?','I hear you are cooking now! Would you like a little store at Lola\'s house?']:laki&&!una?['Ang dami nang bumibili sa [tindahan] mo, apo! Gusto mo bang palakihin natin?','So many people buy at your store now, apo! Shall we make it bigger?']:S.tinda?.b===1||S.tinda?.up===1?['Ginagawa na namin ang tindahan mo, apo! Umuwi ka at tingnan mo.','We are already building your store, apo! Go home and see.']:una?['Magandang araw! Ako si Mang Isko, ang [karpintero] ng bayan. Kaibigan ako ng Lolo mo. Ano ang [gawa] natin?','Good day! I am Mang Isko, the town carpenter. I was your Lolo\'s friend. What shall we make?']:S.ipatayo?['Ginagawa na namin, apo! Umuwi ka at tingnan mo.','We are already building it, apo! Go home and see.']:['Uy, apo! Ano ang [gawa] natin ngayon? Para mas [maganda] ang bukid mo.','Hey, apo! What shall we make today? To make your farm more beautiful.'];
  const bato=!S.iskoBato&&!una;if(bato)S.iskoBato=1;const alam=bato&&!alok&&!laki;
  return{text:alam?'[Gusto mo ng batong daan? Kaya mo na iyan, apo!]':text,en:alam?'Do you want a stone path? You can do that yourself now, apo!':en,note:una?h('p.note',{},'He builds more on your farm, and makes decorations from money, kahoy, kawayan or kabibe.'):null};},
 // a word you just used: learn it, or it grows
 salita(id){const fresh=st.learn([id]);if(fresh.length)this.toast(W[id][0]+' = '+W[id][1]);else this.grew(st.use([id]));},
 // Kamay on a decoration that does something
 palGamit(i){
  const S=st.S,e=S.palamuti[i];if(!e)return;const k=e[0],q=PALAMUTI[k],g=GAMIT_NG[k],sc=this.scene,wala={t:'Mamaya na.',en:'later',plain:true};
  const pag=g==='upo'?[{t:'Upo muna',en:'sit for a while (1 hour)',w:['upo'],go:()=>sc.upo(i,false)}]:g==='higa'?(st.naps().length?[{t:'Higa muna',en:'lie down until '+st.naps()[0][0],go:()=>sc.upo(i,true)}]:[]):
   g==='ilaw'?[{t:'Sindihan ang ilaw',en:'light the lamps',go:()=>{const m=st.sindihan();if(m){sfx('no');return this.toast(m);}sfx('good');this.salita('ilaw');sc.after();}}]:
   g==='huni'?[{t:'Patunugin',en:'ring it',go:()=>{sfx('huni');sc.kislap?.([e[1]*16+8,e[2]*16]);this.salita('hangin');}}]:
   [{t:'Maghulog ng piso',en:'toss in ₱1 and make a wish',go:()=>this.hiling()}];
  const[text,en]=g==='upo'?['[Ang ganda ng '+q.n.toLowerCase()+'. Upo muna?]','What a nice '+q.e+'. Sit for a while?']:g==='higa'?['[Pagod ka na ba? Higa muna?]','Are you tired? Lie down for a while?']:g==='ilaw'?['[Gabi na. Sindihan ang ilaw?]','It is night. Light the lamps?']:g==='huni'?['[Ang hangin ay nagpapatunog ng palawit.]','The wind rings the shell chime.']:['[Hulog ka ng piso, at humiling ka.]','Toss in a peso, and make a wish.'];
  this.speak({who:'ikaw',name:q.n+' ('+q.e+')',text,en,note:q.d?h('p.note',{},q.d):null,reps:[...pag,wala]});},
 // after sitting: Lola or a visitor sat with you
 katabi(who,[tl,en],gain,then){st.count('katabi');this.speak({who,name:who==='lola'?'Lola':FOLK[who]?.n,text:'['+tl+']',en,note:h('div',{},h('p.note',{},(who==='lola'?'Lola':FOLK[who]?.n||'A friend')+' sat with you.'+(gain?'':' You were already full of lakas.')),this.premyo({lakas:gain})),reps:[{t:'Oo nga po.',en:'yes, indeed',go:then},{t:'Salamat po!',en:'thank you',w:['salamat'],plain:true,go:then}]});},
 gumising(gain,higa,then){this.speak({who:'ikaw',text:higa?'[Ang sarap ng tulog!]':'[Ang sarap magpahinga.]',en:higa?'What a good sleep!':'Resting feels so good.',note:gain?this.premyo({lakas:gain}):h('p.note',{},'You were already full of lakas.'),reps:[{t:'Tara na!',en:"let's go",go:then}]});},
 // the bukal: one wish a day, and an old saying for it
 hiling(){const m=st.hiling();if(m){sfx('no');return this.toast(m);}sfx('hiling');this.scene.after();this.salita('hiling');const S=st.S,[tl,en]=SALAWIKAIN[(S.hilingN-1)%SALAWIKAIN.length];
  this.speak({who:'lola',text:'Plop! [Sabi ng matatanda:] ['+tl+']',en:'Plop! The old folks say: '+en,note:h('p.note',{},'One wish a day. Lola tells you an old saying (salawikain) for each one.'),reps:[{t:'Salamat po, Lola!',en:'thank you, Lola',w:['salamat']}]});},
 palamutiTool(k){const i=TOOLS.findIndex(t=>t[0]==='palamuti');const pk=k&&st.S.gamit?.[k]>0;if(pk)st.S.palPili=k;if(toolI!==i)this.pickTool(i);if(pk)wide=false;this.hud();},
 pickTool(i){
  if(this.busy()||!this.scene.live||st.S.map!=='farm'||st.visiting())return;const again=i===toolI,id=TOOLS[i][0],sc=this.scene;sfx('tap');if(sc.mode)sc.plowMode(false);sc.pend=[];if(!again){sc.stop();sc.pull=false;wide=true;}toolI=i;
  if(id==='binhi'){const l=st.seedList();if(!l.length&&!st.punlaList().length)this.toast('No seeds left. Aling Nena sells them down the road.');}
  const fresh=st.learn([id]);if(fresh.length)this.toast(W[id][0]+' = '+W[id][1]);else this.grew(st.use([id]));this.hud();
 },
 // the tapped thing needs another tool: point at it
 wrongTool(kind){const i=TOOLS.findIndex(t=>t[3].includes(kind)),b=$('belt').querySelector('[data-i="'+i+'"]');if(!b||i===toolI)return;b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash');if(tips-->0)this.toast('Pick '+TOOLS[i][1]+' for that.');},
 tray(){
  /* version 136: while a finger that began on a tray button is still down, the tray is not rebuilt. A button taken away under the finger never tells the game the finger lifted, and the next tap on the farm was lost */if(hilaT&&performance.now()-hilaT<20000)return;
  let hila=false;const S=st.S,l=st.seedList(),el=$('tray');if(st.visiting()){el.hidden=true;return;}
  if(TOOLS[toolI][0]==='asarol'&&this.scene?.live&&!this.scene.mode&&!this.scene.sakayan&&!this.scene.tawag&&S.map==='farm'&&S.bond>=st.TRUST&&st.rowsLeft()>0&&!this.busy()){const n=st.rowsLeft(),sig='araro'+n+st.petName('kal');el.hidden=false;el.classList.remove('dami');if(el._sig!==sig){el._sig=sig;el.replaceChildren(h('button.araro',{type:'button',onclick:()=>{sfx('tap');const m=st.plowNote();if(m)return this.toast(m);this.scene.tawagin(true);}},pic(A.KAL(0,true),1.2),h('span',{},'Ride '+(st.named('kal')?st.petName('kal'):'the kalabaw')+' to plow'),h('i',{},n+(n>1?' rows':' row'))));}return;}
  if(TOOLS[toolI][0]==='palamuti'&&this.scene?.live&&!this.scene.mode&&!this.scene.sakayan&&S.map==='farm'&&!this.busy()){const g=['daang','batong',...st.gamitList()],bato=S.inv.bato|0;if(!g.includes(S.palPili))S.palPili='';if(!S.palPili)wide=true;const col=!wide&&!!S.palPili,sig='pal'+bato+g.map(k=>k+(S.gamit[k]||S.punla[k.slice(6)]||'')).join()+S.palPili+col;el.hidden=false;el.classList.toggle('dami',!col);if(el._sig===sig)return;el._sig=sig;
   el.replaceChildren(h('button.hide',{type:'button','aria-label':'Put the decorations away',onclick:()=>{this.pickTool(0);}},'✕'),...(g.length?g:[]).filter(k=>!col||k===S.palPili).map(k=>{const pu=k.startsWith('punla_')?k.slice(6):'',c=pu?A.tree(pu,true):PALA(k);return h('button'+(k==='batong'&&!bato?'.off':''),{type:'button','aria-pressed':String(k===S.palPili),'aria-label':k==='daang'?'Daang lupa, a dirt path':k==='batong'?'Batong daan, a stone path, '+(bato?bato+' bato left':'no bato left'):pu?ITEMS[pu][0]+' seedling, '+S.punla[pu]:PALAMUTI[k].n+', '+PALAMUTI[k].e+', '+S.gamit[k],onclick:()=>{if(hila)return;sfx('tap');if(col){wide=true;return this.tray();}if(k==='batong'&&!bato){sfx('no');return this.toast(st.WALANG_BATO);}S.palPili=k;wide=false;this.hud();},style:'touch-action:pan-x',onpointerdown:e=>{const sc=this.scene;hila=false;if(!sc?.multoPuwede(k))return;hilaT=performance.now();const x0=e.clientX,y0=e.clientY,id=e.pointerId,
     gal=v=>{if(v.pointerId!==id)return;if(!hila){if(Math.hypot(v.clientX-x0,v.clientY-y0)<12)return;hila=true;sfx('tap');S.palPili=k;sc.multoSimula(k);sc.multo.tray=true;}if(sc.multo)sc.multoGalaw(sc.aimSa(v.clientX,v.clientY));},
     tap=v=>{if(v.pointerId!==id)return;removeEventListener('pointermove',gal,true);removeEventListener('pointerup',tap,true);removeEventListener('pointercancel',tap,true);if(!hila){hilaT=0;return;}const sa=document.elementFromPoint(v.clientX,v.clientY);sc.multoBitaw(v.type==='pointerup'&&sa?.tagName==='CANVAS');wide=false;/* the tray is drawn again a moment later, after the browser has told the game the finger lifted */setTimeout(()=>{hila=false;hilaT=0;el._sig='';this.hud();},60);};
    addEventListener('pointermove',gal,true);addEventListener('pointerup',tap,true);addEventListener('pointercancel',tap,true);}},pic(c,Math.min(1.3,26/c.height)),k==='daang'?null:h('b',{},String(k==='batong'?bato:pu?S.punla[pu]:S.gamit[k])));}),
   h('span.say',{onclick:col?()=>{sfx('tap');wide=true;this.tray();}:null},col?S.palPili==='batong'?'Batong daan: tap grass, dirt or a road. '+bato+' bato (stone) left. Tap here for more.':S.palPili==='daang'?'Daang lupa: tap the grass. Tap here for more.':'Drag on grass or a path to see where it fits. Tap here for more.':'Drag one onto grass or a path, or pick one and tap.'));return;}
  // version 110: tree seedlings are planted from here, with the seeds, not from the decorations
  const pl=st.punlaList();if(!pl.includes(punla))punla='';
  const show=TOOLS[toolI][0]==='binhi'&&!!this.scene?.live&&!this.scene.mode&&S.map==='farm'&&(l.length>0||pl.length>0)&&!this.busy();el.hidden=!show;if(!show)return;
  if(!l.includes(S.seed))chosen=false;if(!chosen&&!punla)wide=true;const col=(chosen||!!punla)&&!wide,n=k=>S.inv[k==='patubig'?k:'s_'+k],sig=punla+pl.map(k=>k+S.punla[k]).join()+l.map(k=>k+n(k)).join()+S.seed+S.season+chosen+col;el.classList.toggle('dami',!col);if(el._sig===sig)return;el._sig=sig;
  el.replaceChildren(h('button.hide',{type:'button','aria-label':'Put the seeds away',onclick:()=>{this.pickTool(0);}},'✕'),...l.map((k,i)=>[k,i]).filter(([k])=>!col||(!punla&&k===S.seed)).map(([k,i])=>{const bad=k!=='patubig'&&!CROPS[k].in.includes(S.season)&&S.gawa<3;return h('button'+(bad?'.off':''),{type:'button','aria-label':ITEMS[k][0]+', '+n(k),'aria-pressed':String(chosen&&!punla&&k===S.seed),onclick:()=>{if(col){sfx('tap');wide=true;return this.tray();}this.pickSeed(i);}},pic(A.icon(k==='patubig'?k:'s_'+k),1.4),h('b',{},String(n(k))));}),
   ...pl.filter(k=>!col||k===punla).map(k=>{const c=A.tree(k,true);return h('button.punla',{type:'button','aria-label':ITEMS[k][0]+' tree seedling, '+S.punla[k],'aria-pressed':String(k===punla),onclick:()=>{sfx('tap');if(col){wide=true;return this.tray();}punla=k;chosen=false;wide=false;this.hud();}},pic(c,Math.min(1.3,26/c.height)),h('b',{},String(S.punla[k])));}),
   h('span.say',{onclick:col?()=>{sfx('tap');wide=true;this.tray();}:null},col?punla?'Tap open grass: you dig a hole and the young '+ITEMS[punla][0].toLowerCase()+' tree goes in. Tap here for more.':'Tap the ground to plant '+ITEMS[S.seed][0].toLowerCase()+'. Tap here for more.':'What will you plant?'));
 },
 // a one-line instruction with a way out, shown where the seeds normally are
 hint(t,cancel,more){const e=$('hint');e.hidden=!t;const ms=!more?[]:Array.isArray(more[0])?more:[more];if(t)e.replaceChildren(h('span',{},t),...ms.map(m=>h('button.btn'+(m[2]?'.'+m[2]:''),{type:'button',onclick:()=>{sfx('tap');m[1]();}},m[0])),h('button',{type:'button','aria-label':'Stop',onclick:()=>{sfx('tap');cancel();}},'✕'));},
 kalabaw(){
  const S=st.S,m=st.plowNote(),n=S.inv.kangkong||0,trust=S.bond>=st.TRUST;
  panel(st.petName('kal'),h('div.served',{},pic(A.KAL(0,true),3),h('p.hearts',{'aria-label':S.bond+' of 10 hearts',role:'img'},'♥'.repeat(S.bond),h('i',{},'♥'.repeat(10-S.bond))),
   h('p',{},trust?(m?m+' You can still ride her.':`Get on and ride around the farm. From her back you can plow ${st.rowsLeft()} more row${st.rowsLeft()>1?'s':''} today, weeds and all.`):`Pet her and bring kangkong every day. At ${st.TRUST} hearts she lets you ride her and plow.`),
   h('p.note',{},'Petted today'+(S.kfed?', and full of kangkong.':n?'. You have '+n+' kangkong.':'. She would love some kangkong.'))),
   {small:true,foot:[btn(S.kfed?'She has eaten':'Feed kangkong',()=>{const r=st.feedKal();if(!r){sfx('no');return this.toast(S.kfed?'She has eaten today.':'You have no kangkong. Grow some, it is her favorite.');}sfx('pet');after();this.kalabaw();this.abot(r.ready?'She trusts you now! You can ride her.':'She loves it!',{puso:{kal:r.gain?1:0}});},S.kfed||!n?'plain.dim':trust?'plain':''),st.named('kal')?null:btn('Name',()=>this.pangalan('kal',()=>this.kalabaw()),'plain'),trust?btn('Sakay! (ride)',()=>{close();this.scene.tawagin();}):null]});
 },
 bunot(x,y){const o=st.S.grid[x+','+y];this.ask('Pull out this '+ITEMS[o.k][0].toLowerCase()+'?'+(st.ripe(o)?' You keep the ripe one.':o.age?'':' You get the seed back.'),'Pull it out',()=>{const s=this.scene;s.pull=true;s.job({x,y,kind:'pull'});s.sw=null;this.toast('Tap more plants to pull them too. Change tools to stop.');},'Keep it');},
 // ---- resting in the duyan, and coming back after time away
 duyan(){
  const l=st.naps(),S=st.S;if(!l.length)return this.toast('The day is almost over. Your bed is in the house.');const[text,en]=S.rain?DUYAN.cool:DUYAN.ask;
  this.speak({who:'ikaw',text,en,note:h('p.note',{},'Swing until later in the day. You get '+st.SWING+' lakas for each hour.'),reps:[...l.map(([k,m])=>({t:'Hanggang '+k+' ('+(m>720?m/60-12+' pm':'12 pm')+')',en:{tanghali:'noon',merienda:'snack time',gabi:'evening'}[k],go:()=>this.scene.swing(k,m)})),{t:'Mamaya na.',en:'later'}]});
 },
 gising(id,gain,then){const[tl,en,l]=DUYAN[id],S=st.S,text=(S.name&&id!=='gabi'?S.name+'! ':'')+tl,g=id==='gabi'&&st.guestsHere();this.speak({who:'lola',text,en,note:h('p.note',{},(g?S.guest.map(k=>FOLK[k].n).join(' and ')+(S.guest.length>1?' are':' is')+' at the house. ':l+' ')+(gain?'+'+gain+' lakas':'You were already full of lakas.')),reps:[{t:'Salamat po!',en:'thank you, with respect',go:then}]});},
 balik(hours){
  // version 145: on a new real day the bundle comes in place of the short welcome; after two weeks away the long welcome follows it
  if(this.pabaonSilip(hours>=336?()=>this.balik(hours):null))return;
  const S=st.S;if(hours<1||!S.intro||S.lang<0||this.busy())return;const n=hours<20?0:hours<336?1:2,[tl,en]=BALIK[n],text=(S.name?S.name+'! ':'')+tl,l=st.todo();if(n===2)S.en=S.max;this.scene.greet();
  this.speak({who:'lola',text,en,body:[h('p.note',{},(n===2?'Lola kept a plate for you, so your lakas is full. ':n?'Nothing withered while you were away. ':'')+'It is still '+petsaText(S.buwan,S.day)+'.'),h('ul.plain',{},n===2?h('li',{},'To play: pick a tool below, then tap'):null,l.length?l.map(t=>h('li',{},t)):h('li',{},'All done for today. Rest in the duyan, or ride to the bayan'))],reps:[{t:'Salamat po!',en:'thank you, with respect',go:()=>{this.scene.part();this.scene.lolaGoes();after();}}]});
 },
 // version 145: pabaon ni Lola. Once each real day, at home, Lola hands you a small bundle with one sentence. Given the moment it shows, so closing it loses nothing
 pabaonSilip(then){
  const s=this.scene;if(!s?.live||s.fade||s.nap||this.busy()||!['farm','house','taas'].includes(s.map))return false;const r=st.pabaon();if(!r)return false;
  s.saveT=.8;sfx('goal');s.greet();const wakas=()=>{if(s.map==='farm'){s.part();s.lolaGoes();}after();this.kuha(r.k,r.n);then&&then();};
  this.speak({who:'lola',name:'Pabaon ni Lola',text:r.tl,en:r.en,sara:wakas,body:[h('div.pabaon',{},pic(tanda('pabaon'),3),this.premyo(r.k==='piso'?{piso:r.n}:{gamit:{[r.k]:r.n}})),h('p.note',{},'Pabaon is something packed for you to take along. Lola has one for you today.')],reps:[{t:'Salamat po!',en:'thank you, with respect',go:wakas}]});return true;},
 // ---- alaga: the animals you look after
 petPic:(id,s=3)=>pic(id==='kal'?A.KAL(0,true):ALAGA[id]?A.HAYOP(id==='tupa'&&st.S.pets.tupa&&!st.handaAni(id)?'tupagupit':id,0,false):A.HEN(0,false,+id[1]),s),
 heartRow:n=>h('p.hearts',{'aria-label':n+' of 10 hearts',role:'img'},'♥'.repeat(n),h('i',{},'♥'.repeat(10-n))),
 hayop(id,back){
  const a=ALAGA[id],hn=st.hen(id),p=st.pet(id),fed=p.f===st.today(),t=st.treat(id),shut=back||close;
  panel(st.petName(id),h('div.served',{},this.petPic(id,4),this.heartRow(p.b),a?h('p',{},a.n+' means '+a.e+'. '+a.does):[h('p',{},hn.say),h('p.note',{},p.b<st.LAMBING?'At '+st.LAMBING+' hearts she sometimes leaves you an extra egg.':'Some mornings she leaves you an extra egg.')],
   a?h('p.note',{},p.b<st.TIWALA?'She starts helping at '+st.TIWALA+' hearts. Pet her and feed her every day.':p.b<st.LAMBING?'At '+st.LAMBING+' hearts she does even more.':'She is as happy as can be.'):null,
   a?.ani?h('p.note',{},st.handaAni(id)?(id==='tupa'?'Her wool is ready.':'She has milk for you.')+' Tap her on the farm with Kamay.':p.b<st.TIWALA?null:id==='tupa'?'Her wool needs '+(st.LANA-(p.w||0))+' more night'+(st.LANA-(p.w||0)>1?'s':'')+' with a full tummy.':'She has milk tomorrow if she eats today.'):null,
   h('p.note',{},fed?'She has eaten today.':'Likes: '+(a||hn).eat.map(k=>ITEMS[k][0].toLowerCase()).join(', ')+'.')),
   {small:true,onclose:shut,foot:[st.named(id)?null:btn('Name',()=>this.pangalan(id,()=>this.hayop(id,back)),'plain'),btn(fed?'Full':t?'Feed '+ITEMS[t][0].toLowerCase():'No food',()=>{const r=st.feed(id);if(!r){sfx('no');return this.toast(fed?st.petName(id)+' has eaten today.':'You have nothing she likes.');}sfx('pet');after();this.hayop(id,back);this.abot(r.b===st.TIWALA?st.petName(id)+' trusts you now!':'She loves it! '+r.b+' of 10 hearts.',{puso:{[id]:r.gain}});},fed||!t?'plain.dim':'')]});
 },
 // the dog, version 121: tap her and tell her to stay here or to come along. r = the heart she just gave you, if any
 asoUsap(r){
  const S=st.S,p=st.pet('aso'),n=st.petName('aso'),higa=!S.asoDito&&this.scene.aso?.a==='gala',sabi=(dito,k,t)=>()=>{this.scene.asoSabi(dito);sfx('pet');this.toast(t);this.salita(k);};
  const[text,en]=S.asoDito?['Aw! [Dito lang siya.]','Woof! She is staying here.']:higa?['Aw! [Nagpapahinga siya.]','Woof! She is resting.']:['Aw! [Sumasama siya sa iyo.]','Woof! She is coming along with you.'];
  this.speak({who:'aso',name:n,text,en,note:h('p.note',{},(r?'You petted her. +1 heart: ':'')+p.b+' of 10 hearts.'+(p.f===st.today()?' She has eaten today.':' She has not eaten today.')),reps:[
   {i:'🏡',t:'Dito ka lang.',en:'stay here',w:['dito'],hot:!S.asoDito,go:sabi(true,'dito',n+' will stay here until you tell her to come.')},
   {i:'🐾',t:'Sama ka!',en:'come along',w:['sama'],hot:!!S.asoDito,go:sabi(false,'sama',n+' is coming with you!')},
   {i:'🍚',t:'Kumusta ka?',en:'her food, hearts and name',go:()=>this.hayop('aso')},
   {t:'Mamaya na.',en:'later',plain:true}]});},
 pangalan(id,then,typed=''){
  const l=id==='kal'?KAL_NAMES:ALAGA[id]?ALAGA[id].names:HEN_NAMES,inp=h('input',{type:'text',maxlength:'12',autocomplete:'off',autocapitalize:'words',spellcheck:'false',enterkeyhint:'done','aria-label':'Name',placeholder:'Type a name'});inp.value=typed;
  const ok=()=>{const n=inp.value.replace(/\s+/g,' ').trim();if(!n){sfx('no');return this.toast('Pick a name, or type your own.');}const again=()=>this.pangalan(id,then,n);
   panel('Name her '+n+'?',h('div.served',{},this.petPic(id,3),h('p',{},'A name is forever. You cannot change it later.')),{small:true,onclose:again,foot:[btn('Go back',again,'plain'),btn('Yes, '+n,()=>{st.rename(id,n);sfx('good');after();then();})]});};inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok();}});
  panel('Ano ang pangalan niya?',h('div.served',{},this.petPic(id,3),h('p.note',{},'What is her name?'),inp,h('div.chips',{},l.map(n=>btn(n,()=>{inp.value=n;},'plain')))),{small:true,onclose:then,foot:btn('That is her name',ok)});
 },
 ampon(k,then){ // someone has an animal for you
  const a=ALAGA[k],[t,e]=AMPON(k);this.speak({who:a.who,text:a.say+' ['+t+']',en:e,body:h('div.served',{},k==='tupa'?pic(A.HAYOP('tupagupit',0,false),3):this.petPic(k,3)),reps:[{t:'Salamat po!',en:'thank you',w:['salamat'],go:()=>{const m=st.adopt(k);if(m){sfx('no');return this.toast(m);}st.learn([k]);sfx('goal');after();this.pangalan(k,()=>{close();after();this.toast(st.petName(k)+' is waiting for you at the farm.');});}},{t:'Mamaya na po.',en:'later',go:then}]});
 },
 alaga(){
  const S=st.S,ids=['kal',...Array.from({length:S.hens},(_,i)=>'h'+i)],back=()=>this.alaga(),row=(id,t,b)=>h('li',{},this.petPic(id,id==='kal'?1.1:1.5),h('div.what',{},h('strong',{},st.petName(id)),h('span',{},t)),b);
  panel('Mga alaga: your animals',h('ul.rows',{},ids.map(id=>row(id,(id==='kal'?S.bond:(S.pets[id]||{b:0}).b)+' of 10 hearts'+(st.hen(id)?' · likes '+ITEMS[st.hen(id).eat[0]][0].toLowerCase():''),st.hen(id)?btn('See',()=>this.hayop(id,back),'plain',{'aria-label':'See '+st.petName(id)}):st.named(id)?null:btn('Name',()=>this.pangalan(id,back),'plain',{'aria-label':'Name '+st.petName(id)}))),Object.keys(ALAGA).map(k=>S.pets[k]?row(k,S.pets[k].b+' of 10 hearts'+(S.pets[k].f===st.today()?' · fed':' · hungry')+(st.handaAni(k)?k==='tupa'?' · wool is ready':' · has milk':''),btn('See',()=>this.hayop(k,back),'plain')):h('li.locked',{},this.petPic(k,1.5),h('div.what',{},h('strong',{},ALAGA[k].n+' ('+ALAGA[k].e+')'),h('span',{},ALAGA[k].hint))))),{onclose:()=>this.ako()});
 },
 seedReady:()=>chosen&&st.seedList().includes(st.S.seed),
 askSeed(){if(!st.seedList().length){this.toast('No seeds left. Aling Nena sells them down the road.');return false;}chosen=false;wide=true;toolI=2;this.hud();return true;},
 punlaPili(){return TOOLS[toolI][0]==='binhi'?punla:'';},
 pickSeed(i){const k=st.seedList()[i],S=st.S;if(!k||$('tray').hidden)return;sfx('tap');punla='';const off=k!=='patubig'&&!CROPS[k].in.includes(S.season);if(off&&S.gawa<3)return this.toast(ITEMS[k][0]+' will not grow in '+SEASONS[S.season]+'.');S.seed=k;chosen=true;wide=false;this.hud();if(off)this.toast(ITEMS[k][0]+' only grows in the punlaan this season, below the road.');if(k==='patubig'&&!this.scene.pend.length)this.toast('Tap dug soil in the middle of your plants. It waters the 8 tiles around it.');this.scene.plantPend();},
 say(text,who,then){
  if(talk)talk._end();const nauna=h('span',{},''),natira=h('span.dipa',{},text),p=h('p',{},nauna,natira);/* version 153: the letters still to come already hold their place, so no word jumps to another line while it is written */let i=0,tm;const isa=()=>{nauna.textContent=text.slice(0,i);natira.textContent=text.slice(i);};
  const full=()=>{clearInterval(tm);i=text.length;isa();};
  const end=()=>{clearInterval(tm);talk.remove();talk=null;removeEventListener('keydown',key,true);};
  const next=()=>{if(i<text.length)return full();end();this.hud();then&&then();};
  const key=e=>{if([' ','Enter','e','E','Escape'].includes(e.key)){e.preventDefault();e.stopPropagation();if(!e.repeat)next();}};
  talk=h('div.talkveil',{onclick:next},h('div.talk',{role:'dialog','aria-label':text},who?pic(A.FACE(who),3,'face'):null,p,h('span.more',{},'▼')));talk._end=end;$('ui').append(talk);$('tray').hidden=true;addEventListener('keydown',key,true);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)full();else tm=setInterval(()=>{i++;isa();if(i%3===0)sfx('text');if(i>=text.length)clearInterval(tm);},22);
 },
 // before the game starts, "no" leads back to the title instead of into the game
 ask(q,yes,fn,no='Not yet',safe){const out=this.scene.live?close:()=>this.title();const m=/^([^?]*\?) (.+)$/.exec(q);panel(m?m[1]:q,null,{small:true,tabi:m?h('p.dagdag',{},m[2]):null,onclose:out,foot:[btn(no,out,safe?'':'plain'),btn(yes,()=>{close();fn();},safe?'plain':'')]});},
 // ---- Tagalog. One line of speech whose words can be tapped, with replies to choose from
 speak({who,name,text,en,reps,body,note,top,tiles,sara,side}){
  // version 109: every talk with replies to choose from looks the same: picture tiles. A reply with no picture gets one from its words, and a long list shows two, "Iba pa po" and the last one (most often "later")
  const buo=arguments[0];tiles=tiles??true;
  if(tiles){reps=reps.map(r=>r.i?r:{...r,i:ikon(r)});if(reps.length>4){const iba=reps.slice(2,-1);reps=[reps[0],reps[1],{i:'⋯',t:'Iba pa po.',en:'something else',go:()=>this.speak({who,name,text:'Yes? What else is on your mind?',tiles:true,sara,side,reps:[...iba,{i:'↩️',t:'Bumalik po.',en:'go back',go:()=>this.speak(buo)}]})},reps[reps.length-1]];}}
  const S=st.S,show=S.lang<1,help=h('p.help',{role:'status'},show&&en?en:'Tap a word to see what it means.');if(!text.includes('['))help.hidden=true;else if(tiles&&!(show&&en))help.textContent='';
  const foot=h(tiles?'div.pilian':'div.menu',{},reps.map((r,j)=>{const hid=S.lang>1||(r.w&&r.w.length&&r.w.every(k=>st.isRipe(k)));
    // version 92: the people menus are picture tiles, two in a row, with the English under the Tagalog
    if(tiles)return h('div.tile'+(reps.length%2&&j===reps.length-1?'.wide':''),{},btn([emo(r.i||'💬')?pic(emo(r.i||'💬'),1.5):h('i',{'aria-hidden':'true'},r.i||'💬'),h('span',{},r.t),r.en?h('small',{},hid?'':r.en):null],()=>{sabiKo(r.t);close();r.go&&r.go();},'reply.pili'+(r.hot?'':'.plain')),hearAko(r.t));
    return withHear(btn([h('span',{},r.t),r.en?h('small',{},hid?'':r.en):null],()=>{sabiKo(r.t);close();r.go&&r.go();},'reply'+(r.hot?'':reps.length>1||r.plain?'.plain':'')),r.t);}),
   en&&!show?withHear(btn([h('span',{},'Ano po?'),h('small',{},'what was that?')],()=>{sabiKo('Ano po?');help.textContent=en;help.hidden=false;[...foot.children].forEach((b,i)=>{const s=b.querySelector('small');if(s&&!s.textContent)s.textContent=reps[i].en;});},'reply.plain'),'Ano po?'):null);
  panel(name||(who==='lola'?'Lola':who==='me'?'Bayan':who==='ikaw'?'Ikaw (you)':st.person(who).n),[h('div.speech',{},pic(who==='aso'?A.HAYOP('aso',0,false):who==='me'?B.SIMBAHAN():who==='health'?B.HEALTH(false):A.FACE(who==='ikaw'?'me':who),who==='me'?.55:who==='health'?1.2:who==='aso'?2.2:3,'face'),h('div.line',{},words(text,help),wholeHear(text))),help,note||null,body||null],{small:true,locked:!sara,onclose:sara?()=>{close();sara();}:null,side,foot}).classList.add('low',...top?['high']:[]);
 },
 level(text,then,note,en){this.speak({who:'lola',text,en,note,reps:['Not yet. English, please','A little','I understand it'].map((t,i)=>({t,go:()=>{st.S.lang=i;then();}}))});},
 // the first day: you come home from America. version 133: two windows, the mano and the blessing with her first task, and you
 // stand on the farm. The rest waits for its moment (S.salubong): 1 the meal talk, on your first visit inside the house (kainMuna),
 // 2 how much Tagalog, in that same talk (until then the English shows), 4 the offer to be taught, after the first harvest (gabay.js)
 arrive(){
  const S=st.S,end=()=>{S.intro=true;S.salubong=5|(S.lang<0?2:0);S.unangAraw=st.today();if(S.lang<0)S.lang=0;st.learn(['mano','apo','halika','salamat','opo']);if(st.unaPa()&&!S.guest.length)S.guest=['dong'];S.utos={k:'bring',item:'kangkong',n:3,f:0};S.utosDay=st.today();st.learn(st.utosWords());S.gabay=1;const p=this.scene.p;this.scene.enter('farm',p.x,p.y,'d');after();this.scene.save();this.toast('This is your farm! Want a different one? Tap ☰, then Roll another.');};
  this.speak({who:'lola',text:'My [apo!] You are so big now. [Halika, apo.]',en:'Come here, grandchild.',note:h('p.note',{},(S.maikli?'You came home from America to help Lola on the farm.':'You grew up in America. Lola is getting older, so you came home with a suitcase and a box of pasalubong to help on the farm.')+' She holds out her hand. Take it and touch it to your forehead. This is pagmamano: how we greet our elders and ask for their blessing.'),reps:[{t:'Mano po, Lola.',en:'your blessing please, Lola',go:()=>
   this.speak({who:'lola',text:'[Kaawaan ka ng Diyos, apo.] The farm grew wild while you were away. [Pakikuha ng tatlong kangkong.]',en:'God bless you, grandchild. Please get three kangkong.',note:h('p.note',{},'It is ripe, in the dug soil near the house. Tap it with your Kamay (hand), then bring it to Lola inside.'),reps:[{t:'Opo, Lola!',en:'yes, Lola!',go:end}]})}]});
 },
 // the first time inside the house: have you eaten? And how much Tagalog do you speak?
 kainMuna(){
  const S=st.S,tapos=()=>{S.salubong&=~3;st.learn(['kain']);after();this.scene.save();};
  const eat=(una,en)=>S.salubong&2?this.level(una+' You can always eat again. Do you speak Tagalog, [apo?]',tapos,h('p.note',{},'You can change this any time: tap ☰, then Settings.'),en):this.speak({who:'lola',text:una+' You can always eat again.',en,reps:[{t:'Opo, Lola!',en:'yes, Lola!',go:tapos}]});
  const yes={t:'Opo, Lola.',en:'yes, with respect',go:()=>eat('[Halika, kain tayo!]','Come, let us all eat!')};
  this.speak({who:'lola',text:(S.name?S.name+'! ':'')+'[Apo! Kumain ka na ba?]',en:'Grandchild! Have you eaten yet? (It means: I missed you.)',note:h('p.note',{},'You say “Mano po” to elders when you arrive and when you leave.'),reps:[{t:'Oo.',en:'yes',go:()=>this.speak({who:'lola',text:'[Opo, apo.] To our elders, we add [po.]',note:h('p.note',{},'She is smiling. Try it again.'),reps:[yes]})},yes,{t:'Hindi pa po.',en:'not yet, with respect',go:()=>eat('[Hindi pa? Halika, kain tayo!]','Not yet? Come, let us all eat!')}]});
 },
 lola(){
  const S=st.S;if(S.lang<0)return this.level('Let us speak more Tagalog at home, [apo.] How much do you know?',()=>this.lola());
  if(S.sakit)return this.lunas();
  if(st.tampok()==='undas'&&!S.gave.lola&&!this.bati){this.bati=true;return this.speak({who:'lola',text:'Your Lolo would have been so happy to see you here.',note:h('p.note',{},'Today is Undas, when we remember the people we miss.'),reps:[{t:'Kain po tayo, para kay Lolo.',en:'let us eat, for Lolo',go:()=>this.kaarawanNiLola(true)},{t:'Mamaya na po.',en:'later',go:()=>this.lola()}]});}if(st.kaarawan()==='lola'&&!S.gave.lola&&!this.bati){this.bati=true;return this.speak({who:'lola',text:greet(S.min)+' What is that smile for?',reps:[{t:'Maligayang bati, Lola!',en:'happy birthday, Lola!',go:()=>this.kaarawanNiLola()},{t:'Mamaya na po.',en:'later',go:()=>this.lola()}]});}this.bati=false;
  if(S.utos){const[a,b]=st.utosDone();if(a>=b)return S.utos.k==='bring'?this.give():this.thanks();return this.utosNiLola();}
  if(S.utosDay<st.today()){st.newUtos();return this.utosNiLola(true);}
  S.lola=(S.lola||0)%LOLA.length;this.menuNi('lola','','',{text:greet(S.min)+' '+LOLA[S.lola++]});
 },
 // her task, face to face: the same menu as everyone
 utosNiLola(first){const u=st.S.utos,t=st.utosText(),q=st.utosDone();this.menuNi('lola','','',{text:(first?greet(st.S.min)+' ':'')+'['+t.t+']',en:t.e,note:u.k!=='bring'?null:q[0]<q[1]?this.kulang(u,q):h('p.state.ok',{},'You have '+(q[1]>1?'all '+q[1]:'it')+'. Talk to her again to give it.')});},
 askLola(first){const u=st.S.utos,t=st.utosText(),q=st.utosDone(),b=u.k==='bring';this.speak({who:'lola',text:(first?greet(st.S.min)+' ':'')+'['+t.t+']',en:t.e,body:b?q[0]<q[1]?this.kulang(u,q):h('p.state.ok',{},'You have '+(q[1]>1?'all '+q[1]:'it')+'. Bring it to Lola.'):null,reps:[{t:'Opo, Lola!',en:'yes, Lola!',w:['opo'],go:()=>{this.grew(st.use(['opo']));after();}}]});},
 // what is missing, and where to get it
 kulang(u,q){return h('div.hanapin',{},h('div.cell',{},item(u.item,2.4)),h('div',{},h('strong',{},ITEMS[u.item][0]+': you have '+q[0]+' of '+q[1]),h('p',{},st.hanapan(u.item))));},
 // hand things over by picture: only a few to choose from. A wrong one only teaches you its name
 give(msg,en,n=0){
  const S=st.S,u=S.utos,t=st.utosText(),q=st.utosDone();if(q[0]<q[1])return this.askLola();
  if(this._u!==u){this._u=u;this._mali=new Set();}const mali=this._mali,ngalan=S.ngalan<0?S.lang<2:!!S.ngalan,ks=st.pagpipilian(u);
  this.speak({who:'lola',text:'['+(msg||t.t)+']',en:en||t.e,note:h('div.pumili',{},h('p.note',{},n?`Given: ${n} of ${u.n}`:'Tap what you will give her.'),btn(ngalan?'Hide names':'Show names',()=>{S.ngalan=ngalan?0:1;this.give(msg,en,n);},'plain')),
   body:h('div.alok',{},ks.map(k=>{const left=S.inv[k]-(k===u.item?n:0),alam=ngalan||mali.has(k);return h('button.cell',{type:'button','aria-label':alam?ITEMS[k][0]:'Something you have not named yet',disabled:mali.has(k),onclick:()=>{
    if(k!==u.item){sfx('no');st.learn([k]);mali.add(k);return this.give(ITEMS[k][0]+' iyan, apo.','That is '+W[k][1]+', dear. '+t.e,n);}
    sfx('pick');if(n+1>=u.n)return this.thanks();this.give(t.t,t.e,n+1);}},item(k,2.6),alam?h('span',{},ITEMS[k][0]):null,h('b',{},String(left)));})),
   reps:[{t:'Sandali lang po.',en:'just a moment',plain:1,go:after}]});
 },
 thanks(){const r=st.finishUtos();if(!r)return;sfx('goal');this.speak({who:'lola',text:'[Salamat, apo! Ang galing mo!]',en:'Thank you, dear! You did so well!',note:this.premyo({gamit:{[r.seed]:3},lakas:r.lakas}),reps:[{t:'Salamat din po!',en:'thank you too',w:['salamat'],go:()=>{this.grew(r.ripe);after();}}]});},
 grew(l){if(l.length){sfx('goal');this.ibalita({k:'hinog',p:'aklat',t:'Ripe in your kwaderno',x:l.map(k=>W[k][0]),g:'words'});}},
 // a neighbor teaches one line, then "then" runs
 teach(id,then){
  const L=st.lessonFor(id);if(!L)return then();const fresh=st.learn(L.w),done=()=>{st.endLesson(id);after();if(fresh.length)this.ibalita({k:'salita',p:'aklat',t:'New words in your kwaderno',x:fresh.map(k=>W[k][0]),g:'words'});then();};
  this.speak({who:id,text:'['+L.l+']',en:L.e,reps:L.r.map(([t,en,w])=>({t,en,w,go:()=>{this.grew(st.use(w));if(!L.a)return done();this.speak({who:id,text:'['+L.a+']',en:L.ae,reps:[{t:'Salamat po!',en:'thank you',w:['salamat'],go:done}]});}}))});
 },
 visit(){this.teach('nena',()=>st.kuwento('nena')?this.kuwento('nena',()=>this.store()):this.store());},
 // ---- the jeepney. Nothing here is timed: the jeep waits at the last stop until you call out
 // version 128: the jeep, its driver and the sign all open this, on the farm and in the bayan
 sakay(tab){const note=st.rideNote();if(note){sfx('no');return this.toast(note);}if(st.kuwento('dong'))return this.kuwento('dong',()=>this.sakay());this.menuNi('dong',tab);},
 arriveAt(home){const sc=this.scene;sc.hatid=home;home?sc.go('farm',MAPS.farm.J(360),414+MAPS.farm.o.J[1]*16,'u'):sc.go('bayan',...MAPS.bayan.start,'d');sc.fade.end=()=>{sc.after();if(!home&&st.marketDay())this.toast('It is market day! Better prices at the palengke.');};},
 ride(home){
  const S=st.S,cv=h('canvas',{width:156*Z,height:214*Z,role:'img','aria-label':'Inside the jeepney'}),g=cv.getContext('2d'),line=h('div.line',{}),who=h('strong',{}),face=h('div',{}),help=h('p.help',{role:'status'}),foot=h('div.menu',{}),t0=performance.now();let k=0,last=t0,d=0,coin=null,paid=false,leg=0,stop=false,raf=0,msg='';
  const tell=(id,key)=>{msg=key;const[t,e]=RIDE[key];who.textContent=st.person(id).n;face.replaceChildren(pic(A.FACE(id),2.4,'face'));line.replaceChildren(...words('['+t+']',help));help.textContent=S.lang<1?e:'Tap a word to see what it means.';limotKusa();voiceReady().then(()=>{if(msg===key)setTimeout(()=>{if(msg===key&&cv.isConnected)sabiKusa(t);},Math.min(1500,tinigPa()+120));});};
  const opt=(t,e,fn,hot)=>withHear(btn([h('span',{},t),h('small',{},S.lang>1?'':e)],()=>{sabiKo(t);fn();},'reply'+(hot?'':'.plain')),t);
  const out=()=>{cancelAnimationFrame(raf);close();this.grew(st.use(['para','bayad','bayan']));this.arriveAt(home);};
  const para=()=>{if(leg<2)return tell('dong','malayo');stop=true;tell('dong','ingat');foot.replaceChildren(opt('Salamat po!','thank you, get off',out,true));};
  const pay=()=>{const r=st.ride();paid=true;st.learn(['bayad','sukli','para','bayan']);this.hud();if(r.free)tell('dong','libre');else{coin=0;sfx('coin');tell('puring','abot');}foot.replaceChildren(opt('Para po!','stop here, please',para));};
  const draw=n=>{if(!cv.isConnected){msg='';return;}raf=requestAnimationFrame(draw);const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;if(!stop)k+=dt;if(coin!=null){const was=coin;coin+=dt;if(was<2.2&&coin>=2.2){sfx('coin');if(msg==='abot')tell('dong','sukli');}}
   if(paid&&!stop){d+=dt;const l=d>11?2:d>5?1:0;if(l!==leg){leg=l;tell(l===1?'joy':'andres',l===1?'tulay':'dito');if(l===2)foot.querySelector('.btn').classList.remove('plain');}}
   g.setTransform(Z,0,0,Z,0,0);sakayan(g,{k,leg,near:Math.max(0,Math.min(1,(d-11)/5)),home,coin,stop});};
  foot.append(opt('Bayad po!','here is my fare',pay,true),opt('Magkano po?','how much is it?',()=>{this.grew(st.use(['magkano']));tell('dong','kinse');}));
  panel(home?'Pauwi: going home':'Sakay: to the bayan',[h('div.speech',{},face,h('div',{},who,line)),h('div.jeep',{},cv),help],{small:true,locked:true,foot});tell('puring','start');raf=requestAnimationFrame(draw);
 },
 // a seller who has a question for you today
 // ---- people of the bayan
 hearts(id){const n=st.S.hearts[id]||0;return h('p.hearts',{'aria-label':n+' of 10 hearts',role:'img'},'♥'.repeat(n),h('i',{},'♥'.repeat(10-n)));},
 tao(id,no,tab){
  if(id==='dong'){if(st.S.map!=='farm')st.meet(id);return this.sakay(tab);}
  st.meet(id);if(st.lessonFor(id))return this.teach(id,()=>this.tao(id,no,tab));const of=st.offerFrom(id);if(of&&!no)return this.ampon(of,()=>this.tao(id,true,tab));if(st.kuwento(id))return this.kuwento(id,()=>this.tao(id,true,tab));
  this.menuNi(id,tab);
 },
 // give someone a dish you cooked, once a day
 bigay(id,sel){
  const S=st.S,f=st.person(id),alam=(S.hearts[id]||0)>2||st.naipasa(3),back=()=>this.menuNi(id,'usap');
  if(S.gave[id]){sfx('no');return this.toast('You already brought '+f.n+' food today.');}
  this.isangLuto({pamagat:'For '+f.n,sel,again:k=>this.bigay(id,k),back,itaas:[this.pasaBtn(id,back),this.hearts(id),h('p.note',{},(alam?f.n+' loves '+at(f.love.map(d=>DISH[d].n.toLowerCase()))+'.':'Bring food a few times and you will learn what they love.')+' One dish a day.')],
   tag:k=>alam&&f.love.includes(st.info(k).dish)?'favorite':'',sabi:'Give',wala:'You have no cooked dish with you. Cook one at home, and bring it along.',foot:btn('Back',back,'plain'),
   gawa:k=>{const r=st.give(id,k);if(!r)return;sfx('goal');
    panel(f.n,h('div.served',{},pic(A.FACE(id),4,'face'),h('p',{},'“'+r.line+'”'),this.hearts(id),r.bday||r.love?h('p.note',{},(r.bday?'Happy birthday! ':'')+(r.love?'A favorite!':'')):null,this.premyo({puso:{[id]:r.gain},gamit:Object.fromEntries(r.gift.map(x=>[x,r.n]))})),{small:true,foot:btn('Walang anuman (you are welcome)',()=>{close();after();if(r.story)this.say(r.story,id);})});after();}});
 },
 // ---- the palengke
 tinda(id,sub){this.menuNi(id,'tinda',sub);},
 // asking nicely is what works
 tawad(id){
  const back=()=>this.tinda(id,'buy'),say=(k,go,t,e)=>this.speak({who:id,text:'['+HAGGLE[k][0]+']',en:HAGGLE[k][1],note:k==='nice'?h('p.new',{},'10% off here for today'):h('p.note',{},'Try asking politely. Remember po.'),reps:[{t,en:e,go}]});
  const[mt,me]=shuffle(TAWAD.magalang)[0],tama={t:mt,en:me,i:'🙏',go:()=>{st.S.tawad[id]=true;st.learn(['tawad']);this.grew(st.use(['tawad','suki']));sfx('good');say('nice',()=>{after();back();},'Salamat po!','thank you');}};
  this.speak({who:'ikaw',text:'How will you ask for a discount?',reps:shuffle([tama,...shuffle(TAWAD.bastos).slice(0,2).map(([t,en])=>({t,en,i:'💬',go:()=>{sfx('no');say('no',()=>this.tawad(id),'Ay, sorry po.','oh, sorry');}}))])});
 },
 // ---- places in the bayan
 lugar(id){
  const S=st.S,sign=(k,more,reps)=>this.speak({who:'me',text:'['+SIGN[k][0]+'] '+more,en:SIGN[k][1],reps:reps||[{t:'Sige po.',en:'okay',go:after}]});
  if(id==='silungan')return this.toast('The silungan. A roof and a bench for everyone who waits for the jeepney.');if(id==='sorbetes')return this.sorbetesan();if(id==='aklatan')return this.aklatan();
  if(id==='simbahan'&&st.flores()&&!st.floresNa())return this.speak({who:'joy',text:'[Mag-alay tayo ng bulaklak.]',en:'Let us offer flowers.',note:h('p.note',{},'Flores de Mayo: in May, children dressed in white bring flowers to Mary at the church.'),sara:after,reps:[{t:'Opo.',en:'yes',go:()=>{const r=st.alay();if(!r)return;sfx('good');after();this.abot('You lay your flowers at the church.',r);}},{t:'Mamaya na po.',en:'later',go:after}]});
  if(id==='sine'&&st.pistahan())return this.pistaPlaza();
  if(id==='simbahan')return S.dasal?this.toast('You already sat here today. The candles are still burning.'):sign('simbahan','Rest here for a while?',[{t:'Opo.',en:'yes',go:()=>{S.dasal=true;st.count('kandila');const lakas=st.dagLakas(20);sfx('good');after();this.abot('You light a candle for Lola.',{lakas});}},{t:'Mamaya na po.',en:'later',go:after}]);
  if(id==='eskwela')return this.paaralan();
  if(id==='health')return this.health();
  if(id==='sine')return st.naipasa(23)?this.sine():this.say('Just an open corner of the plaza, apo. Good for a show.');
  if(id==='halamanan')return this.say('Mine has a leaf! Mine has a leaf! And tomorrow we water yours again.','nene');
  const tulong=k=>[{t:'Tutulong po ako.',en:'I will help rebuild it',go:()=>this.sigla(k)},{t:'Sige po.',en:'okay',go:after}];if(id==='panaderya'&&st.tapos('pan'))return this.tinapay();if(id==='damuhan'&&st.tapos('kort'))return this.liga();
  if(id==='panaderya')return sign('sarado','The oven is cold and the window is boarded up. It still smells a little of pandesal.',tulong('pan'));
  if(id==='damuhan')return sign('damo','There was a basketball court here once.',tulong('kort'));
  if(id==='rizal')return this.say('Dr. Jose Rizal. He wrote two books, and a country woke up. Somebody leaves him fresh flowers.');
  if(id==='karpinterya')return this.kausapIsko();
  if(id==='buwanan')return st.maySama()?this.buwanan():this.say('A shady spot in the plaza, apo. Children like to wait here.');
  if(id==='kainan')return this.kainan();
  if(id==='pier'){st.learn(['hila']);return this.isda();}if(id==='preso'){st.learn(['tsinelas','lata','laro']);return this.preso();}
 },
 // ---- kwaderno: your words, growing
 plant(k){const l=Object.keys(CROPS);let c=0;for(const x of k)c+=x.charCodeAt(0);return A.cropArt(l[c%l.length],st.S.words[k].n);},
 words(sel){
  const S=st.S,ks=Object.keys(S.words).filter(k=>W[k]),uh=st.uhaw(),due=[...st.due(),...uh];if(!ks.includes(sel))sel=ks[ks.length-1];const w=sel&&W[sel],n=sel&&S.words[sel].n;
  panel('Kwaderno',[btn(S.lang<0?'Tagalog level: not chosen · choose in Settings':'Level: '+LEVEL[S.lang][0]+' · change in Settings',()=>this.tagalogLevel(()=>this.words(sel)),'plain'),
   btn('Ang, ng, sa: the little words',()=>this.pananda(()=>this.words(sel)),'plain'),
   ks.length?h('div.words',{},ks.map(k=>h('button',{type:'button','aria-pressed':String(k===sel),class:uh.includes(k)?'uhaw':null,'aria-label':uh.includes(k)?W[k][0]+', ripe, needs water':null,onclick:()=>{sfx('tap');keepScroll(()=>this.words(k));}},pic(this.plant(k),2.4),h('span',{},W[k][0])))):h('p.empty',{},'No words yet. Talk to Lola at home.')],
   {side:h('span',{},ks.filter(k=>st.isRipe(k)).length+' of '+ks.length+' ripe'),onclose:()=>this.menu(),foot:sel?h('div.detail',{},h('div',{},h('strong',{},w[0]+' = '+w[1]),h('span',{},TEACH[w[2]]+'. '+['New. Use it on 3 more days.','Sprouting. 2 more days.','Almost ripe. 1 more day.',uh.includes(sel)?'Ripe, and thirsty. Water it to keep it fresh.':'Ripe!'][n])),hearBtn(w[0]),due.length?btn('Water '+Math.min(5,due.length),()=>this.review(due.slice(0,5))):null):null});
 },
 // remember a word and it grows. Forget it, and you just see it again tomorrow
 review(l,i=0){
  if(i>=l.length){this.words();return this.toast('Your words are watered. Come back tomorrow.');}
  const k=l[i],w=W[k],all=[...new Set(Object.values(W).map(x=>x[1]))].filter(x=>x!==w[1]),o=[w[1]];while(o.length<3)o.push(all.splice(Math.floor(Math.random()*all.length),1)[0]);o.splice(0,3,...shuffle(o));
  const tinig=hearBtn(w[0]),res=h('p.res',{role:'status'},'What does it mean?'),img=h('div',{},pic(this.plant(k),4)),foot=h('div.menu',{},o.map(x=>btn(x,()=>{const ok=x===w[1];let r=[];sfx(ok?'good':'no');sabihin(w[0],tinig,true);const luma=st.isRipe(k),bal=luma?st.dilig(k,ok):0;if(luma);else if(ok)r=st.use([k]);else st.S.words[k].d=st.today();img.replaceChildren(pic(this.plant(k),4));res.textContent=luma?(ok?'Tama! Still fresh. It will ask again in '+bal+' days.':w[0]+' means '+w[1]+'. It stays ripe, and asks again in '+bal+' days.'):ok?(r.length?'Ripe! You know this one.':'Tama! It grew.'):w[0]+' means '+w[1]+'. It will wait for tomorrow.';after();foot.replaceChildren(btn(i+1<l.length?'Next word':'Done',()=>this.review(l,i+1)));},'plain')));
  panel('Word '+(i+1)+' of '+l.length,h('div.served.sulok',{},img,h('h3.word',{},w[0]),tinig,res),{small:true,onclose:()=>this.words(k),foot});
 },

 patubig(x,y){
  panel('Patubig',h('div.served',{},pic(A.OBJ('patubig'),3),h('p',{},'It waters the 8 tiles around it every morning, so you do not have to. Anything you plant there is watered right away.')),{small:true,foot:[btn('Pick it up',()=>{close();this.scene.add_({x,y,kind:'lift',ok:1});},'plain'),btn('Leave it',close)]});
 },
 // ---- Aling Nena
 board(){
  const S=st.S,f=st.susunodMesa(),B=BUWAN[S.buwan];panel('Barangay board',[h('p',{},`${petsaText(S.buwan,S.day)}, year ${S.year}. ${B[0]} is ${B[1]}. It is ${SEASONS[S.season]} (${SEASON_NOTE[S.season]}).`),h('p',{},f.n?`The next fiesta is ${TAMPOK[f.b].n}: ${petsaText(f.b,f.d)}, ${f.n===1?'tomorrow':'in '+f.n+' days'}. Bring a dish to the long table.`:`Today is ${TAMPOK[f.b].n}! Bring a dish to the long table.`),h('p',{},'Growing well now: '+Object.keys(CROPS).filter(k=>CROPS[k].in.includes(S.season)).map(k=>ITEMS[k][0].toLowerCase()).join(', ')+'.'),
   h('p',{},`The judges hope for ${WISH[BUWAN[f.b][2]].t}. A dish that won a ribbon before scores a little less.`),h('p',{},h('strong.red',{},'Star crop of '+B[0]+': '),ITEMS[BIDA[S.buwan]][0].toLowerCase()+'. Buyers pay more for it all month, at the crate and in the palengke.'),btn('Kalendaryo',()=>this.kalendaryo(0,()=>this.board()),'plain'),h('h3',{},'Friends'),h('ul.plain',{},[...Object.keys(FOLK),...Object.keys(TAO).filter(k=>S.met[k])].map(k=>h('li',{},h('strong',{},st.person(k).n),`, ${st.person(k).job}: ${S.hearts[k]||0} of 10 hearts`))),h('h3',{},'Fiesta ribbons'),S.ribbons.length?h('ul.plain',{},S.ribbons.slice().reverse().map(r=>h('li',{},`${['','First','Second','Third'][r.place]} place: ${DISH[r.dish].n}, ${r.buwan===undefined?SEASONS[r.season]:BUWAN[r.buwan][0]} of year ${r.year}`))):h('p',{},'None yet. Six months of the year have a fiesta with a long table.')]);
 },
 // ---- husay: getting better with practice
 antasBar(n,at,lv){const top=lv>2,q=top?100:(n-at[lv])/(at[lv+1]-at[lv])*100;return h('div.antas',{role:'img','aria-label':top?'top level':(at[lv+1]-n)+' more to the next level'},h('i',{style:'width:'+q+'%'}));},
 husay(){
  const row=t=>{const q=HUSAY[t],lv=st.antas(t),n=st.practice(t);return h('li',{},pic(A.icon(t==='tubig'?'regadera':t),2),h('div.what',{},h('strong',{},q.n+': '+ANTAS[lv][0]),h('span',{},ANTAS[lv][1]+(lv<3?' · '+(q.at[lv+1]-n)+' more to '+ANTAS[lv+1][0]:' · the top')),this.antasBar(n,q.at,lv),h('span.ok',{},'Now: '+q.p[lv]),lv<3?h('span',{},'Next: '+q.p[lv+1]):null));};
  panel('Husay: my skills',[h('p.note',{},'The more you use a tool, the better you get. Everything you have done so far counts.'),h('ul.rows.husay',{},Object.keys(HUSAY).map(row)),h('p.note',{},'Dishes have skill too. Cook the same one many times, and look at it at the kalan.')],{onclose:()=>this.ako()});
 },
 husayUp(t){
  const q=HUSAY[t],lv=st.antas(t),go=btn('Salamat!',close);go.disabled=true;setTimeout(()=>{go.disabled=false;},600);
  panel(q.n+': '+ANTAS[lv][0]+'!',h('div.served',{},pic(A.icon(t==='tubig'?'regadera':t),4),h('p.new',{},'You are now '+(lv===2?'skilled':lv===3?'an expert':'good')+' at this.'),h('p',{},q.p[lv]),h('p.note',{},'See all your skills: tap your face, then Husay.')),{small:true,locked:true,foot:go});
 },
 // ---- cooking
 // how to get rice, from seed to bowl
 bigas(back){
  const S=st.S,grows=CROPS.palay.in.includes(S.season)||S.gawa>2,li=(c,s,a,b)=>h('li',{},pic(c,s),h('div.what',{},h('strong',{},a),h('span',{},b)));
  panel('How to make rice',[h('p',{},'Palay is the rice plant. Kanin is cooked rice.'),h('ul.rows.bigas',{},
   grows?[li(A.icon('s_palay'),2,'1. Get palay seeds','Aling Nena sells them, down the road from the house.'),li(A.cropArt('palay',1),2,'2. Plant and water',CROPS.palay.in.includes(S.season)?'Pick Binhi, choose palay, tap dug soil. Water it every day.':'It is not the season, so plant it in your punlaan. Water it every day.'),li(A.cropArt('palay',3),2,'3. Pick it','It is ripe after '+CROPS.palay.d+' watered nights. Tap it with Kamay.')]
    :[li(A.icon('palay'),2,'1. Buy palay','It does not grow in '+SEASONS[S.season]+'. Ride the jeepney to the bayan, and buy it at the vegetable stall in the palengke.')],
   li(A.icon('kanin'),2,(grows?4:2)+'. Cook it here','Tap the kalan at home and pick Kanin. One palay makes 4 bowls.')),
   h('p.note',{},'Eat kanin with a dish for more lakas. Guests need a bowl each, and so do you and Lola.')],{small:true,onclose:back,foot:btn('Got it',back)});
 },
 // three or four steps with your finger (version 149: every step drawn is played). ready = you said you know how, or just had the lesson
 cook(id,ready,x=1){
  if(!st.recipe(id).ok)return;if(!ready&&!st.S.alam.kusina)return this.alamin('kusina',()=>this.cook(id,true,x));
  const unang=!st.S.best[id];if(!st.spend(id,x))return;const niluluto=st.S.niluluto;st.S.alam.kusina=1;this.hud();
  const d=DISH[id],lv=st.lutoLv(id),steps=globalThis.dbg?.klasiko?HAKBANG[id]:buoin(id,lv),lang=Math.max(0,st.S.lang),tier=lang+lv,new_=[],ripe=[],score=[],cv=h('canvas',{width:KW,height:KH,role:'img'}),g=lona(cv),a=h('h3',{},''),b=h('p.res',{role:'status'},''),num=h('span.hakbang',{},'');let n=0,now=null,raf=0,last=0,off=false,asked='',fix=null;const an=tanghal(cv);
  const eng=k=>ENG[k]||ITEMS[k][0].toLowerCase(),same=k=>eng(k)===ITEMS[k][0].toLowerCase();
  // a wrong pick: "Hindi iyan. Ito ang sibuyas: onion." (the thing that was picked, named kindly)
  const name=k=>{fix={k,t:same(k)?HINDI(k):HINDI(k).slice(0,-1)+': '+eng(k)+'.'};return fix.t;};
  // Lola asks for one ingredient in Tagalog. Help follows the player: tier = how much Tagalog they chose + the dish level.
  // Beginner: the English shows small under it. Higher: English only after a wrong pick. Top (tier 4+): a voice-only request with a repeat tap, when a voice file exists.
  const ask=w=>{const line=ILAGAY(w),mali=!!now.q.mali,listen=tier>=4&&!mali&&voiceOn()&&hasVoice(line),en=lang===0||tier<2||mali,key=w+"|"+(now.q.in||[]).length;
   a.replaceChildren(...(listen?[h('span',{},'Listen to Lola…')]:[h('span',{},'“'+line+'”'),...(en&&!same(w)?[h('small',{},eng(w))]:[])]),hearBtn(line));
   if(asked!==key){asked=key;voiceReady().then(()=>{if(asked===key&&!off&&cv.isConnected&&hasVoice(line))kusaNa(line,listen).then(r=>{if(r==='none'&&listen&&asked===key){a.replaceChildren(h('span',{},'“'+line+'”'),hearBtn(line));walaNet();}});});}return listen;};
  // the step's Tagalog, and the name of what you picked by mistake, are each said once when they come up
  const nasabi=new Set(),minsan=(k,t)=>{if(nasabi.has(k))return;nasabi.add(k);voiceReady().then(()=>{if(!off&&cv.isConnected&&hasVoice(t))kusaNa(t);});};
  const say=t=>{const w=now&&now.tawag,listen=w?ask(w):(a.replaceChildren(steps[n][2],hearBtn(steps[n][2])),minsan('hakbang '+n,steps[n][2]),false);if(t&&fix&&t===fix.t){b.replaceChildren(t,hearBtn(HINDI(fix.k)));minsan(fix,HINDI(fix.k));}else b.textContent=t||(listen?'Tap the food Lola asks for. Tap the speaker to hear her again.':steps[n][3]+'. '+PAANO[steps[n][0]]);};
  // each ingredient picked right goes in the Kwaderno like any word learned
  const sagot=(k,tama)=>{if(!tama)return;const f=st.learn([k]);if(f.length)new_.push(k);else ripe.push(...st.use([k]));};
  const simula=()=>{const s=steps[n];num.textContent=(n+1)+' of '+steps.length;cv.setAttribute('aria-label',s[3]);now=new Hakbang(s,{ulam:id,hirap:steps.length>1?n/(steps.length-1):0,bihasa:lv>0,sfx,say,name,sagot,tier,avoid:Object.keys(d.need),tell:v=>{if(off)return;score.push(v);a.textContent=s[2];sfx(v>.55?'good':'tap');b.textContent=puri(v);setTimeout(()=>{if(off)return;n++;n<steps.length?simula():tapos();},850);}});say();};
  const P=e=>{const r=cv.getBoundingClientRect(),z=Math.min(r.width/KW,r.height/KH);return[(e.clientX-r.left-(r.width-KW*z)/2)/z,(e.clientY-r.top-(r.height-KH*z)/2)/z];};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}now?.press(...P(e));});cv.addEventListener('pointermove',e=>now?.drag(...P(e)));for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>now?.lift());cv.addEventListener('contextmenu',e=>e.preventDefault());
  const go=t=>{if(off)return;if(last&&!cv.isConnected){off=true;if(st.ibalikLuto(niluluto))after();return;}raf=requestAnimationFrame(go);const raw=(t-(last||t))/1000,dt=Math.min(.05,raw);last=t;if(an.hakbang()||!now)return;now.step(dt,Math.min(raw,.5));now.draw(g);};
  const tapos=()=>{num.textContent='';a.replaceChildren('Luto na!');b.textContent='It is cooked. '+LAKTAW;an.wakas((g,p,T)=>lutoWakas(g,p,T,{plato:A.plate(id+(st.timpla(id)?'_'+st.timpla(id):''))}),hain);};
  const hain=()=>{off=true;cancelAnimationFrame(raf);const s=bituin(score),was=st.lutoLv(id),k=st.finish(id,s,x),i=st.info(k),lvl=st.lutoLv(id),lahat=st.serves(id)*x,pili=lvl>2&&!st.timpla(id);sfx('goal');
   // the kalan stays open: cook the same again, pick another dish, or ✕. Everything was counted in finish and after, once
   const m=st.cookNote(id),muli=st.recipe(id).ok&&!m,dalawa=x>1&&muli&&st.doble(id),isa=btn(dalawa?'Cook 2 portions again':'Cook again',()=>this.cook(id,true,dalawa?2:1)),iba=btn('Other dishes',()=>this.kitchen(id),muli?'plain':'');
   for(const x of[isa,iba]){x.disabled=true;setTimeout(()=>{x.disabled=false;},600);}
   panel(i.name,h('div.served',{},x>1?h('div.parade',{},pic(A.plate(i.pl),3.6),pic(A.plate(i.pl),3.6)):pic(A.plate(i.pl),5),stars(s),lvl>was?h('p.new',{},ANTAS[lvl][0]+'! '+LUTO.p[lvl]):null,this.premyo({gamit:{[k]:lahat},iba:[unang?['aklat','+1 new dish in your cookbook']:null,...new_.map(k=>['aklat','+1 word: '+W[k][0]+' = '+W[k][1]])]}),h('p',{},['','Lola eats every bite. Next time, go slowly.','Masarap! Lola wants seconds.','Perfect. Lola is wiping her eyes.'][s]),s<3?h('p.note.tala',{},'Slow, careful hands make 3 stars. More stars sell for more.'):null,h('p',{},`${d.inom?'Drink':'Eat'} it for ${i.e} lakas, sell it at your tindahan for ${peso(i.p)}, ${d.inom?'or serve it with dinner for +1 heart.':'save it for a guest, or bring it to the fiesta.'}`),pili?btn('Choose my timpla',()=>this.timpla(id,()=>this.kitchen(id)),'plain'):null,muli?null:h('p.note.ubos',{},m||'Not enough left to cook it again.')),{small:true,foot:[muli?isa:null,iba]});after();this.grew(ripe);};
  if(globalThis.dbg){dbg.kamay=()=>now;dbg.punto=()=>score;} // test hooks, only on localhost
  voiceReady().then(()=>{if(!off&&now&&now.tawag)say();}); // the voice list may arrive after the first request: show it again
  panel(x>1?d.n+': 2 portions':d.n,h('div.cooking.kamay',{},cv,h('div',{},a,b)),{small:true,locked:true,side:num});raf=requestAnimationFrame(go);isulat(a,'Papunta sa kalan: to the stove');b.textContent='Lola lights the fire. '+LAKTAW;an.simula(lutoSimula,simula);
 },
 // ---- version 154: the plaza on a festival day, and the New Year's jump
 pistaPlaza(){
  if(st.flores())return this.speak({who:'nena',text:'[Ang ganda ng Reyna Elena!]',en:'Reyna Elena is so beautiful!',note:h('p.note',{},'The Santacruzan is the May procession. Reyna Elena walks under an arch of flowers holding a small cross, for Queen Helena, who found the cross of Jesus. Her escort wears a barong.'+(st.floresNa()?'':' Bring your flowers to the church behind you.')),sara:after,reps:[{t:'Oo nga po.',en:'yes, it is true',go:after}]});
  this.speak({who:'nena',text:'[Manigong Bagong Taon!]',en:'Happy New Year!',note:h('p.note',{},'Twelve round fruits for twelve lucky months, and torotot horns to chase bad luck away.'+(st.talonNa()?'':' Jump at the long table on your farm, or at home before you sleep.')),sara:after,reps:[{t:'Manigong Bagong Taon din po!',en:'happy New Year to you too',go:after}]});
 },
 // tapos = what comes after (going to sleep). mesa = you are at the long table, so a dish can be shared too
 medyaNoche(tapos,mesa){
  const done=tapos||after,talon=()=>{this.scene.stop();sfx('goal');this.scene.lundag={t:1.5,go:()=>{const r=st.talon();after();if(!r)return done();sfx('goal');
    this.speak({who:'lola',text:'[Manigong Bagong Taon, apo!]',en:'Happy New Year, grandchild!',body:this.premyo(r),note:h('p.note',{},'Biko for the Media Noche, so the family sticks together, and coins for a year that is not empty.'),sara:done,reps:[{t:'Salamat po!',en:'thank you',go:done}]});}};};
  this.speak({who:'lola',text:'[Tumalon ka, para tumangkad ka!]',en:'Jump, so you grow taller!',note:h('p.note',{},'Media Noche is the New Year’s Eve table: twelve round fruits, one for each month. The torotot horns are loud, to chase bad luck away. At midnight the children jump, to grow taller.'),sara:done,
   reps:[{t:'Tatalon po ako!',en:'I will jump',i:'🎉',go:talon},...mesa&&st.isFiesta()&&!st.S.fiesta?[{t:'May ulam po ako.',en:'I have a dish to share',i:'🍲',go:()=>this.fiesta()}]:[],{t:'Mamaya na po.',en:'later',go:done}]});
 },
 fiesta(sel){
  const S=st.S;if(S.fiesta)return this.say('You have already shared a dish today. Everyone is still talking about it.','nena');
  this.isangLuto({pamagat:'Fiesta table',sel,again:k=>this.fiesta(k),itaas:[h('p.note',{},`The judges hope for ${WISH[S.season].t}. They care how well it is cooked, not what it cost.`)],sabi:'Share',wala:'The table is waiting, but you have no cooked dish. Go home, cook something at the kalan, and come back before midnight.',
   gawa:k=>{const r=st.judge(k);if(!r)return;sfx('goal');after();panel('Fiesta table',h('div.served',{},pic(A.FACE('nena'),4,'face'),h('h3',{},`${['','First','Second','Third'][r.place]} place!`),h('p',{},'“'+(r.fits?'Just what we were hoping for.':'Next time, check the board for what we are craving.')+'”'),this.premyo({piso:r.prize})),{small:true,foot:btn('Salamat po!',()=>{close();after();})});}});
 },
 // ---- dinner with guests
 mesa(inom,ks,sel){
  const S=st.S,names=st.sinoBisita(),verb=S.guest.length>1?' are':' is';
  if(!S.guest.length)return this.say(st.isFiesta()?'No guests tonight, apo. Everyone is at the fiesta.':'No guests tonight. Just us. Cook rice anyway, someone always comes.','lola');
  if(S.served)return this.say('Everyone is full. That is the best sound, a quiet table.','lola');
  if(S.min<st.OPEN&&st.unaPa())return this.say(names+verb+' coming at 5 pm. I am cooking tonight, so just be home by then. Next time it will be your turn.','lola');
  if(S.min<st.OPEN)return this.handa();
  if(S.min>=st.CLOSE)return this.say('It is late, they went home. There will be another night.','lola');
  const u=st.ulam(),own=st.ownRice(),gl=st.gulay();
  // a drink and something from the banga: tap to add it. Then pick the ulam, and serve
  const dr=st.drinks(),bn=st.kasama();if(!dr.includes(inom))inom='';if(!bn.includes(ks))ks='';const kape=inom&&st.info(inom).pl,luto=st.niLola(),muli=(a,b,c)=>{sfx('tap');keepScroll(()=>this.mesa(a,b,c));};
  const L=[...luto?[{k:'lola',img:pic(A.plate(luto),1.25),n:DISH[luto].n,star:3,s:'cooked by Lola',pl:luto}]:[],...u.map(k=>{const i=st.info(k),love=!luto&&S.guest.some(g=>FOLK[g].love.includes(i.dish));return{k,n:i.name,star:i.stars,b:S.inv[k],tag:love?'love it':'',s:luto?'cooked by you':DISH[i.dish].eng+(love?' · a favorite!':'')+(i.mine?' · your timpla, +1 heart':''),pl:i.pl};}),...!luto&&gl?[{k:'gulay',img:pic(A.plate('gulay'),1.25),n:'Ginisang gulay',s:'simple vegetables, uses '+dalawa(gl),pl:'gulay'}]:[]],q=L.find(q=>q.k===sel)||L[0];
  const dagdag=[inom?st.info(inom).name+': +1 heart':'',ks?ITEMS[ks][0]+': +1 heart, or +2 with '+st.BANGA[ks].with:''].filter(Boolean).join('. ');
  panel('Hapunan',[h('div.served',{},pic(A.DINE(S.guest,'',kape),2.4,'scene')),luto?h('p.state.ok',{},'Lola cooked the ulam and a pot of kanin. Serve it to '+names+'.'):[h('p',{},S.guest.map(k=>FOLK[k].n+': '+FOLK[k].wish).join(' ')),h('p.state.ok',{},own?'Your own kanin for everyone. They will love that: +1 heart.':'Lola cooked the kanin. You only need to bring one ulam.')],
   L.length?[h('h3',{},'Ulam (main dish)'),this.selda_(L.map(o=>this.selda({...o,on:o===q,go:()=>muli(inom,ks,o.k)})))]:h('p.note',{},'Nothing to serve yet. Pick any two vegetables on your farm, or cook an ulam. They wait until 10 pm.'),
   dr.length?[h('h3',{},'Inumin (drink)'),this.selda_(dr.map(k=>this.selda({k,n:st.info(k).name,star:st.info(k).stars,b:S.inv[k],on:k===inom,em:k===inom?'✓':'+1 heart',go:()=>muli(k===inom?'':k,ks,q?.k)})))]:luto?null:h('p.note',{},'A drink gives +1 heart. Make one at the kalan: buko juice needs only a niyog.'),
   bn.length?[h('h3',{},'Kasama (on the side)'),this.selda_(bn.map(k=>this.selda({k,n:ITEMS[k][0],b:S.inv[k],on:k===ks,em:k===ks?'✓':'+1 heart',go:()=>muli(inom,k===ks?'':k,q?.k)})))]:null,
   luto?h('p.note',{},'Dinner is always one ulam (main dish) with kanin (rice) for everyone.'):!u.length&&gl?h('p.note',{},'Cooked ulam makes them happier, but this is enough. They wait until 10 pm.'):null],
   {foot:q?this.kahera(q.n,q.star,[q.s,dagdag?'With '+dagdag+'.':''],this.bilangan({quick:u.length||luto?null:btn('What can I cook?',()=>this.handa(),'plain'),act:this.gawin('Serve','',()=>this.dined(q.pl,st.dinner(q.k,inom,ks),kape))})):btn('What can I cook?',()=>this.handa(),'plain')});
 },
 // planning the dinner: who is coming, what they love, and what is still missing
 handa(){
  const S=st.S,names=st.sinoBisita(),home=S.map==='house',p=st.plan(),u=st.ulam(),gl=st.gulay(),need=st.bowls(),have=S.inv.kanin||0,D1=DISH[p.k];
  const li=(c,s,a,b,x)=>h('li',{},pic(c,s),h('div.what',{},h('strong',{},a),b),x||null);
  panel('Hapunan for '+names,[S.guest.map(k=>h('div.handa',{},pic(A.FACE(k),2.4,'face'),h('p',{},FOLK[k].n+' loves '+at(FOLK[k].love.filter(d=>DISH[d].ulam&&st.recipe(d).open).map(d=>DISH[d].n))+'. Any ulam is welcome.'))),
   h('ul.rows',{},u.length?li(A.plate(st.info(u[0]).pl),1.25,'Ulam: ready ✓',h('span',{},u.map(k=>st.info(k).name).join(', ')))
     :li(A.plate(p.k),1.25,'Ulam: cook '+D1.n,[h('span',{},p.love?'A favorite, +1 more heart':'The easiest one for you today'),h('ul.need',{},Object.keys(D1.need).map(n=>h('li'+(p.miss.includes(n)?'':'.ok'),{},pic(A.icon(n),1.5),h('span',{},ITEMS[n][0]),h('b',{},p.miss.includes(n)?where(n):'✓'))))],home?btn('Cook',()=>this.kitchen(p.k),p.miss.length?'plain':''):null),
    li(A.icon('kanin'),2,have>=need?'Kanin: your own ✓':'Kanin: Lola cooks it ✓',h('span',{},have>=need?'+1 heart, they can taste it':'Bring '+need+' bowls of your own for +1 heart. You have '+have+'.')),
    li(A.plate(st.drinks()[0]?st.info(st.drinks()[0]).pl:'bukojuice'),1.25,st.drinks().length?'Inumin: drink ready ✓':'Inumin: a drink, if you like',h('span',{},st.drinks().length?at(st.drinks().map(k=>st.info(k).name))+', +1 heart':'+1 heart. Easiest: buko juice, from 1 niyog tree.')),
    li(A.KUBO(),.35,S.min<st.OPEN?'Be home from 5 to 10 pm':'They are waiting at home',h('span',{},'Tap the table to serve.'))),
   u.length?null:h('p.note',{},gl?'No time? At the table you can serve a simple ginisang gulay with your '+dalawa(gl)+'.':'No time? Any two vegetables from your farm make a simple ginisang gulay.')],{small:true,foot:btn('Got it',close)});
 },
 nahimatay(n){this.speak({who:'lola',text:'[Nahimatay ka, apo!] Kuya Dong found you and carried you home. You slept for two hours.',en:'You fainted, grandchild!',note:h('p.note',{},(n?'You dropped '+n+' of the kahoy you picked today. ':'')+'When your lakas is empty you get slow, and then you faint. Eat from your bayong, drink at the poso, swing in the duyan, or sleep.'),reps:[{t:'Salamat po, Lola.',en:'thank you, Lola',w:['salamat'],go:()=>{this.grew(st.use(['salamat']));close();after();}}]});},
 dined(dish,res,drink){
  if(!res)return;const una=st.S.stat.dinner===1,a=res[0],bd=res.find(r=>r.bday),dahil=[a.own?'your own kanin':'',a.inom?'a drink':'',a.mine?'your own timpla':'',a.side?'something from your banga':'',bd?FOLK[bd.id].n+'’s birthday':''].filter(Boolean);
  sfx('goal');panel('Hapunan',h('div.served',{},pic(A.DINE(st.S.guest,dish,drink),2.4,'scene'),res.map(r=>[h('p',{},h('strong.red',{},FOLK[r.id].n+': '),r.line),this.hearts(r.id),this.premyo({puso:{[r.id]:r.gain},gamit:Object.fromEntries(r.gift.map(g=>[g,r.n]))})]),dahil.length?h('p.note',{},'More hearts for '+at(dahil)+'.'):null,this.premyo({lakas:res.lakas})),{small:true,foot:btn('Salamat!',()=>{close();after();const t=res.filter(r=>r.story),who=res.map(r=>r.id),tell=()=>{const r=t.shift();if(r)return this.say(r.story,r.id,tell);if(una)return this.ikawNaman();const id=who.shift();if(id)this.teach(id,tell);};tell();})});
 },
 // the first dinner: Lola has cooked, you bring it to the table
 unang(){
  const S=st.S,n=FOLK[S.guest[0]].n;this.speak({who:'lola',text:'[May bisita tayo!] '+n+' is here for hapunan. I cooked the '+DISH[st.niLola()].n.toLowerCase()+' and the kanin. You serve it, apo.',en:'We have a guest!',reps:[{t:'Opo, Lola!',en:'yes, Lola!',w:['opo'],go:()=>{this.grew(st.use(['opo']));close();this.mesa();}}]});
 },
 ikawNaman(){const una=st.S.goal===5&&!this._busog;if(una){this._busog=1;return this.speak({who:'lola',text:'[Busog ka na ba, apo?] It is good to have you home.',en:'Are you full now, grandchild?',reps:[{t:'Opo, Lola. Busog na po.',en:'yes, Lola, I am full now',go:()=>this.speak({who:'lola',text:'[Matulog ka na.] Tomorrow I will show you my list.',en:'Go to sleep now.',note:h('p.note',{},'Your bed is here in the house. Tap it when you are ready.'),reps:[{t:'Magandang gabi po, Lola.',en:'good night, Lola',go:()=>this.ikawNaman()}]})}]});}
  this.speak({who:'lola',text:'[Ikaw naman sa susunod!]',en:'Next time, it is your turn!',note:h('p.note',{},'When a guest comes, cook one ulam at the kalan. I will make the rice. Tap the bell to see what you need. Guests bring gifts and become closer friends.'),reps:[{t:'Opo, Lola!',en:'yes, Lola!',w:['opo'],go:()=>{this.grew(st.use(['opo']));close();after();}},{t:'Paano po?',en:'how do I cook rice?',go:()=>this.bigas(()=>{close();after();})}]});},
 // ---- pounding rice with Lola: tap when the gold ring touches the lusong.
 // Nothing is timed until you say so: first a practice ring that waits for you, then Start, then a count of three.
 train(p){
  if(!p&&!st.S.alam.bayo)return this.alamin('bayo',q=>this.train(q));
  // version 101: the beat changes. Steady pounds, quick ones (bilis), and a long breath (hinga). Lola counts in Tagalog, and good hits in a row make the rice fly
  const BEATS=12,LEAD=1.3,BILANG=['Isa','Dalawa','Tatlo','Apat','Lima','Anim','Pito','Walo','Siyam','Sampu','Labing-isa','Labindalawa'],uri=d=>d<1.2?'bilis':d>2.1?'hinga':'',ipa=[];const HUGIS=[['Bilog','circle'],['Parisukat','square'],['Tatsulok','triangle']],anyo=i=>hugis[i];let sunod=0,haba=0,agwat=[],hugis=[],huli=null,daya=[]; // version 127: a new beat and new shapes every round (awit in laro.js). The shape says nothing about the beat
  // version 107: two trick shapes a round. A trick slides in between two beats and is not the shape of the outline: let it pass. A swipe on it breaks your run
  const cv=h('canvas',{width:132,height:A.BH,role:'img','aria-label':'You and Lola pounding rice. Shapes slide along a track toward an outline.'}),g=lona(cv),step=h('h3',{},''),res=h('p.res',{role:'status'},''),go=btn('',()=>{},'big'),out=btn('Not now',()=>stop(),'plain'),more=btn('Paano?',()=>{stop();this.turo('bayo',()=>this.train('learn'));},'plain');
  let mode='',n=0,score=0,hitT=-9,raf=0,t1=0,at=[],lola=-1;const an=tanghal(cv),now=()=>(performance.now()-t0)/1000;let t0=performance.now(),huliT=t0;
  const stop=()=>{cancelAnimationFrame(raf);removeEventListener('keydown',key,true);alisHila();close();};
  // version 102: you pound with a swipe down, anywhere on the screen, like bringing the pestle down. A fast one is a strong one (malakas).
  // Moving up first is fine: the swipe is measured from the highest point. The big button still works with a tap, and so do Space and Enter
  let hila=null,malakas=false;const HABA=26,dati=document.documentElement.style.touchAction;
  const baba=e=>{if((mode!=='go'&&mode!=='learn')||go.contains(e.target)||out.contains(e.target)||more.contains(e.target))return;hila={y:e.clientY,t:performance.now(),id:e.pointerId};},
   galaw=e=>{if(!hila||e.pointerId!==hila.id)return;const d=e.clientY-hila.y;if(d<0){hila.y=e.clientY;hila.t=performance.now();return;}if(d>=HABA){malakas=d/Math.max(1,performance.now()-hila.t)>.9;hila=null;tap();malakas=false;}},
   taas=()=>{hila=null;},alisHila=()=>{removeEventListener('pointerdown',baba,true);removeEventListener('pointermove',galaw,true);removeEventListener('pointerup',taas,true);removeEventListener('pointercancel',taas,true);removeEventListener('touchmove',pigil,{capture:true});document.documentElement.style.touchAction=dati;},pigil=e=>{if(e.cancelable)e.preventDefault();};
  // version 103: while you pound there is no button. Lola calls it: Hintay (wait), then Bayo! (pound!)
  const SABI={'Wait...':['Hintay...','wait'],'Swipe down!':['Bayo!','pound, swipe down!'],'Salamat!':['Salamat, apo!','thank you']},sabi=h('p.res.sigaw',{},'');
  const look=(t,hot)=>{if(go.textContent!==t)go.textContent=t;go.classList.toggle('plain',!hot);const q=SABI[t],x=q?'Lola: '+q[0]+' ('+q[1]+')':'';go.hidden=!!q;sabi.hidden=!q;if(sabi.textContent!==x)isulat(sabi,x);sabi.style.color=hot?'#b3471d':'';sabi.style.transform=hot?'scale(1.12)':'';};
  const learn=()=>{mode='learn';n=0;t1=now()+.4;more.hidden=true;out.hidden=false;step.textContent='Practice';res.textContent='A shape slides along the top. Swipe down anywhere when it sits inside its outline.';};
  const ready=first=>{mode='ready';look('Start',true);if(first)st.S.alam.bayo=1;more.hidden=first;out.hidden=false;step.textContent=first?'You have it!':'Pound rice with Lola';res.textContent=first?'Now '+BEATS+' in a row. The beat changes, and a wrong shape sneaks in now and then: let it pass.':'Shapes slide toward an outline. Swipe down anywhere when a shape fits inside it. Let the wrong shapes pass. Uses '+st.TRAIN+' lakas.';};
  const simula=()=>{mode='simula';for(const b of[more,out,go])b.hidden=true;sabi.hidden=false;sabi.style.color=sabi.style.transform='';isulat(sabi,'Lola: Handa na! (get ready)');step.textContent='Papunta sa lusong';res.textContent='Lola pours the palay in. '+LAKTAW;an.simula((g,p,T)=>bayoSimula(A.bayuhan,g,p,T),begin);},wakas=()=>{mode='wakas';look('Salamat!',false);step.textContent='Tapos na!';res.textContent='White rice for dinner. '+LAKTAW;an.wakas((g,p,T)=>bayoWakas(A.bayuhan,g,p,T,{ok:score>=BEATS}),()=>end());};
  const begin=()=>{mode='go';n=0;score=0;lola=-1;more.hidden=out.hidden=true;res.textContent='Watch the shapes...';at=[];sunod=haba=0;ipa.length=0;const A1=awit();agwat=A1.agwat;hugis=A1.hugis;let t=now()+3.2;for(let i=0;i<BEATS;i++){t+=agwat[i];at.push(t);}
   daya=A1.daya.map(({i,k})=>({i,t:(at[i-1]+at[i])/2,k,x:1,tapos:0}));cv._t={daya,now,at,agwat,hugis};};
  const hatol=h('b.hatol',{'aria-hidden':'true',hidden:true},''),kuwadro=h('div.kuwadro',{},cv,hatol),hatulan=(q,t)=>{const c=q===2?'sakto':q?'ayos':'mintis';hatol.textContent=t||(q===2?'Sakto!':q?'Puwede':'Mintis!');hatol.hidden=false;hatol.className='hatol '+c;kuwadro.className='kuwadro';void kuwadro.offsetWidth;kuwadro.className='kuwadro '+c;try{navigator.vibrate?.(q===2?18:q?10:[40,50,40]);}catch(e){}};
  const judge=q=>{hatulan(q);huli=[q,now(),anyo(n)];score+=q;n++;sunod=q?sunod+1:0;haba=Math.max(haba,sunod);const k=n<BEATS?uri(agwat[n]):'',dati=n>1?uri(agwat[n-1]):'',susunod=k&&k!==dati?(k==='bilis'?' Bilis! Quick ones now.':' Hinga... a long breath.'):'';
   if(q&&(sunod>2||malakas))for(let j=0;j<Math.min(14,sunod*2)+(malakas?8:0);j++)ipa.push({x:66+(Math.random()-.5)*10,y:56,vx:(Math.random()-.5)*46,vy:-28-Math.random()*34,l:.7});
   res.textContent=(q===2?'Sakto! '+HUGIS[huli[2]][0]+' ('+HUGIS[huli[2]][1]+').':q?'Good.':'Missed.')+(q&&malakas?' Malakas (strong)!':'')+(sunod>2?' '+sunod+' sunod-sunod (in a row)!':'')+susunod;};
  const tap=()=>{const T=now();
   if(mode==='ready'){sfx('tap');return simula();}
   if(mode==='learn'){if(T<t1+2){if(T>t1+.3)res.textContent='A little early. Wait until the shape is inside its outline.';return;}hatulan(2);huli=[2,T,n%3];hitT=T;sfx('bayo');n++;t1=T+.8;if(n>=3)return ready(true);res.textContent='That is it! '+(3-n)+' more to practice.';return;}
   if(mode!=='go'||n>=BEATS)return;const dy=daya.find(q=>!q.tapos&&Math.abs(T-q.t)<.3);if(dy){dy.tapos=1;hatulan(0,'Naku!');huli=[0,T,dy.k];hitT=T;sfx('no');sunod=0;score=Math.max(0,score-1);res.textContent='Naku! A trick. That was a '+HUGIS[dy.k][0].toLowerCase()+' ('+HUGIS[dy.k][1]+'), and the outline is a '+HUGIS[anyo(n)][0].toLowerCase()+'.';return;}if(T<at[n]-.7)return;const d=Math.abs(T-at[n]);hitT=T;sfx(d<.4?'bayo':'no');if(d<.17)sfx('good');judge(d<.17?2:d<.4?1:0);};
  const end=()=>{mode='end';cancelAnimationFrame(raf);removeEventListener('keydown',key,true);alisHila();const s=score>=BEATS*1.6?3:score>=BEATS?2:1,r=st.train(s);sfx('goal');panel('Pagbabayo',h('div.served',{},pic(A.LUSONG(),4),stars(s),h('p',{},['','It takes practice, apo. Come back tomorrow.','Good rhythm! We will have rice for days.','Sakto every time! Look at those arms.'][s]),haba>2?h('p',{},'Longest run: '+haba+' sunod-sunod (in a row).'):null,h('p.new',{},r&&r.gain?`Your lakas bar now holds ${r.max}.`:'You are as strong as a kalabaw already.'),r?this.premyo({max:r.gain,gamit:{darak:1},pagod:st.TRAIN}):null),{small:true,foot:btn('Salamat, Lola',()=>{close();after();})});after();};
  const kis=T=>huli?[huli[0],T-huli[1],huli[2]]:null,draw=una=>{if(una&&!cv.isConnected){mode='end';removeEventListener('keydown',key,true);return alisHila();}const pn=performance.now();if(pn-huliT>500)t0+=pn-huliT;huliT=pn;const T=now(),a=T-hitT<.16?0:Math.min(1,(T-hitT-.16)*3),hit=Math.max(0,1-(T-hitT)*3);raf=requestAnimationFrame(draw);if(an.hakbang())return;
   if(mode==='learn'){const r=Math.max(0,1-(T-t1)/2);look(r?'Wait...':'Swipe down!',!r);return A.bayuhan(g,a,1,hit,{list:T<t1?[]:[{d:Math.max(0,t1+2-T),k:n%3}],flash:kis(T)});}
   if(mode==='ready'){look('Start',true);return A.bayuhan(g,a,1,hit,{});}
   if(n<BEATS&&T>at[n]+.4)judge(0);if(n>=BEATS){look('Salamat!',false);A.bayuhan(g,a,1,hit,{flash:kis(T)});if(T>hitT+.9&&T>at[BEATS-1]+.5)wakas();return;}
   const left=at[n]-T,first=n===0&&left>LEAD;step.textContent=first?(left>3.4?'Handa...':left>2.4?'Ready...':'Bayo!'):BILANG[n]+' · '+(n+1)+' of '+BEATS;
   const mid=n&&agwat[n]>=1.4?(at[n-1]+at[n])/2-.15:-9;if(mid>0&&T>mid&&lola<n){lola=n;sfx('bayo2');}
   look(Math.abs(left)<.3?'Swipe down!':'Wait...',Math.abs(left)<.3);const list=[];for(let i=n;i<BEATS;i++)list.push({d:at[i]-T,k:anyo(i)});for(const q of daya){if(!q.tapos&&T>q.t+.3){q.tapos=2;hatulan(1,'Good eye!');res.textContent='Good eye! That '+HUGIS[q.k][0].toLowerCase()+' did not match.';}if(q.tapos!==1)list.push({d:q.t-T,k:q.k,x:1});}A.bayuhan(g,a,Math.min(1,Math.abs(T-mid)*3.2),hit,{list,flash:kis(T)});
   const dt=Math.min(.05,T-(draw.t||T));draw.t=T;for(let j=ipa.length-1;j>=0;j--){const p=ipa[j];p.l-=dt;if(p.l<=0){ipa.splice(j,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt;if(PINTA){butil(g,p.x,p.y,j);continue;}g.fillStyle=j%2?'#fff6df':'#f2d98a';g.fillRect(Math.round(p.x),Math.round(p.y),2,1);}};
  const key=e=>{if(e.key===' '||e.key==='Enter'){if(document.activeElement===out||document.activeElement===more)return;e.preventDefault();e.stopPropagation();if(!e.repeat)tap();}};
  // answer on touch-down, not on release, so the beat feels right
  go.addEventListener('pointerdown',tap);
  panel('Pagbabayo',h('div.cooking.bayo',{},kuwadro,h('div',{},sabi,step,res)),{small:true,locked:true,foot:[out,more,go]});addEventListener('keydown',key,true);addEventListener('pointerdown',baba,true);addEventListener('pointermove',galaw,true);addEventListener('pointerup',taas,true);addEventListener('pointercancel',taas,true);addEventListener('touchmove',pigil,{capture:true,passive:false});document.documentElement.style.touchAction='none';p==='learn'?learn():ready(false);draw();
 },
 // ---- menu, saves
 // you: tap your face
 ako(){
  if(!this.scene.live)return;const bagoD=st.damitTuldok();const S=st.S,n=Math.round(S.en),home=S.map==='house'||S.map==='taas',back=()=>this.ako(),on=SUIT[S.suit],go=(tl,en,f)=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>{sfx('tap');f();}},h('span',{},tl),h('small',{},en));const kh=(p,a,b,f)=>{const c=tanda(p);return h('button.kahon',{type:'button',onclick:()=>{sfx('tap');f();}},pic(c,34/Math.max(c.width,c.height)),h('span',{},a),h('small',{},b));};
  panel(S.name||'Ako (me)',[bagoD.length&&!home?h('p.state.ok',{},'Bagong damit! '+bagoD.map(k=>SUIT[k].n).join(', ')+(bagoD.length>1?' are':' is')+' waiting at home. Tap the aparador, the tall wardrobe by the kalan.'):null,h('div.harap',{},h('div.salamin',{},pic(A.person(A.WHO.me,'d'),3.4)),h('div',{},h('strong',{},'Lakas '+n+' of '+S.max),h('div.lakas',{},h('i'+(n<20?'.low':''),{style:'width:'+n/S.max*100+'%'})),h('p.note',{},'Wearing: '+(on?on.n+' ('+on.e+')':'my own clothes')),h('p.note',{},st.cooked()+' of '+Object.keys(DISH).length+' dishes cooked'))),this.kodigoAkoPahina?.(),
   h('h3',{},'People'),h('div.kahons',{},kh('puso','Mga kalaro','friends who play',()=>this.kalaro()),kh('mukha:andres','Mga kapitbahay','the neighbors',()=>this.kaibigan()),kh('itlog','Mga alaga','my animals',()=>this.alaga())),
   h('h3',{},'My farm'),h('div.kahons',{},home?[(e=>{if(bagoD.length)e.append(h('b.bagotag',{},'bago'));return e;})(kh('toga','Damit','my clothes',()=>this.aparador(S.suit,back))),kh('mukha:me','Sino ka?','look and name',()=>this.sino({back,then:back}))]:null,kh('flag','Listahan','Lola’s hopes',()=>this.listahan(back)),kh('asarol','Husay','my skills',()=>this.husay()),kh('araw','Balik-sigla','bring the town back',()=>this.sigla('',back))),
   h('h3',{},'Found'),h('div.kahons',{},kh('aklatan','Aklat ng Bukid','all you found',()=>this.aklat('ani',null,back)),kh('larawan','Baul ni Lola','photos',()=>this.baul('','larawan',back))),home?null:h('p.note',{},'To change your clothes, look or name, go home and tap the aparador, the tall wardrobe by the kalan.')],{small:true});
 },
 kaibigan(){
  const S=st.S,l=[...Object.keys(FOLK),...Object.keys(TAO).filter(k=>S.met[k])].sort((a,b)=>(S.hearts[b]||0)-(S.hearts[a]||0));
  panel('Mga kapitbahay: the neighbors',[h('p.note',{},'Cook for people and talk to them to become closer. People in the bayan show up here after you meet them.'),h('ul.rows',{},l.map(k=>h('li',{},pic(A.FACE(k),2,'face'),h('div.what',{},h('strong',{},st.person(k).n),h('span',{},st.person(k).job+(KAARAWAN[k]?' · birthday: '+BUWAN[KAARAWAN[k][0]][0]+' '+KAARAWAN[k][1]:'')),(S.hearts[k]||0)>2&&HILIG[k]?h('span',{},HILIG[k]):null,this.heartRow(S.hearts[k]||0),st.kuwento(k)?h('span.ok',{},'Has something to tell you. Go and see them!'):null,this.pasaBtn(k,()=>this.kaibigan(),true)))))],{onclose:()=>this.ako()});
 },
 // everything that is not about your character
 menu(){
  if(!this.scene.live)return;const S=st.S,bk=()=>this.menu(),t=(p,a,b,go)=>{const c=typeof p==='string'?tanda(p):p;return h('button.kahon',{type:'button',onclick:()=>{sfx('tap');go();}},pic(c,40/Math.max(c.width,c.height)),h('span',{},a),h('small',{},b));};
  panel('Menu',[h('div.kahons',{},t('mukha:lola','How to play','lessons',()=>this.aralan(bk)),t('aklatan','Aklat ng Bukid','all you found',()=>this.aklat('ani',null,bk)),t('petsa','Kalendaryo','calendar',()=>this.kalendaryo(0,bk)),t('laro','Mga laro','mini games',()=>this.mgaLaro()),t('aklat','Kwaderno','my words',()=>this.words()),S.tinda?.b||S.stat.cook?t(TINDAHAN(['pitlog','',''],0),'Tindahan','my store',()=>this.tindaUsad(bk)):null,st.puwedeIba()?t('asarol','Roll another','a different farm',()=>this.bukidMo()):null,(k=>{const x=this.kdTile?.();if(x)k.append(x);return k;})(t('ayos','Settings','account, backup',()=>this.ayos()))),
   // three sound switches, each on its own. Music and effects travel with the farm; the voice is kept on this phone
   h('div.dalawahan',{},[['Music','walaMusika'],['Sound effects','walaEpekto']].map(([n,k])=>btn([h('i.tinig'+(S[k]?'.patay':''),{'aria-hidden':'true'}),n+(S[k]?': off':': on')],()=>{S[k]=!S[k];this.scene.save();this.menu();},'plain',{'aria-pressed':String(!S[k])}))),
   h('div.dalawahan',{},anyVoice()?btn([h('i.tinig'+(voiceOn()?'':'.patay'),{'aria-hidden':'true'}),voiceOn()?'Tagalog voice: on':'Tagalog voice: off'],()=>{setVoice(!voiceOn());this.menu();},'plain',{'aria-pressed':String(voiceOn())}):null,btn(this.bagoV?'Get version '+this.bagoV:'Version '+ber.N,()=>this.bersyon(),this.bagoV?'':'plain')),
   anyVoice()&&voiceOn()?btn(autoOn()?'People speak by themselves: on':'People speak by themselves: off',()=>{setAuto(!autoOn());this.menu();},'plain',{'aria-pressed':String(autoOn())}):null,
   anyVoice()&&voiceOn()?h('p.note',{},'A voice line needs internet the first time you hear it.'):null],{small:true});
 },
 // something went wrong: text to copy and send to a friend who can help
 ulat(){
  const t=h('textarea',{readonly:true,rows:6,'aria-label':'Problem report'}),m=h('p.note',{role:'status'},'');t.value=ulat();
  panel('Report a problem',[h('p',{},'Did the game freeze or act strange? Copy this and send it to the person who shared the game with you. Tell them what you were doing.'),t,btn('Copy',async()=>{try{await navigator.clipboard.writeText(t.value);m.textContent='Copied.';}catch(e){t.focus();t.select();m.textContent='Press and hold the text to copy it.';}}),m,h('p.note',{},'It has the version, the kind of phone and the last errors. It does not have your name or your farm.')],{small:true,onclose:()=>this.ayos()});
 },
 // the things you set once
 ayos(){
  const S=st.S,bk=()=>this.ayos(),r=(a,b,go,o={})=>h('button.btn.plain.dalawa',{type:'button',...o,onclick:()=>{sfx('tap');go();}},h('span',{},a),h('small',{},b));
  panel('Settings',h('div.menu',{},this.kodigoAyos(),this.ofLayn(),h('h3',{},'Game'),r('Tagalog level',S.lang<0?'not chosen yet':LEVEL[S.lang][0]+': '+LEVEL[S.lang][1],()=>this.tagalogLevel(bk)),r('Easy to see','big letters, signs',()=>this.makita(bk)),r('Swipe to work many tiles',S.swipe?'on: one swipe does a whole row':'off: one tap does one tile',()=>{S.swipe=!S.swipe;this.scene.save();this.ayos();},{'aria-pressed':String(!!S.swipe)}),r('Put on my Home Screen','so it works without internet',()=>this.offline()),r('Report a problem','if it freezes',()=>this.ulat()),r('Start over','a new farm',()=>this.ulit()),h('p.note',{},'Your farm saves by itself on this device.')),{small:true,onclose:()=>this.menu()});
 },
 // how much Tagalog people use: one place in Settings (asked once when the farm starts, and then only here)
 tagalogLevel(back){const S=st.S,again=()=>this.tagalogLevel(back);panel('Tagalog level',[h('p',{},'How much Tagalog should people use?'),h('div.tabs',{role:'tablist'},LEVEL.map((l,i)=>h('button',{type:'button',role:'tab','aria-selected':String(i===S.lang),onclick:()=>{sfx('tap');S.lang=i;S.salubong&=~2;after();again();}},l[0]))),h('p.note',{},S.lang<0?'Choose one.':LEVEL[S.lang][1])],{small:true,onclose:back});},
 // version 146: the Cookbook is the Ulam part of the Aklat ng Bukid
 book(){this.aklat('ulam',null,()=>this.menu());},
 // version 130: the long list in groups, each opens in place (like Save my farm offline)
 help(back){const L=(a,b)=>[a,h('li',{},h('strong',{},a),' '+b)],l=[L('Tap the ground','to walk there.'),L('Pick a tool, then tap.','Each tool does only its own job. If you miss by a little, it finds the closest thing it can work on.'),L('Kamay (hand)','picks crops and eggs, shakes trees and pets animals.'),L('Asarol (hoe)','digs new soil. Tap empty soil with it to bring the grass back. Soil with nothing planted turns back to grass after '+st.BARE+' nights.'),L('Binhi (seeds)','plants. Choose a seed first.'),L('Tubig (water)','waters plants. Dry ones have blue corners.'),L('Patubig','is a sprinkler from Aling Nena. Choose it with Binhi and put it on dug soil in the middle of your plants. It waters the 8 tiles around it every day.'),L('Itak (farm knife)','clears weeds, stumps and rocks. Tap a plant with it to pull the plant out.'),L('One tap','does one tile. To work on a whole row with one swipe, turn on Swipe to work many tiles in ☰, Settings.'),L('Listahan','is Lola’s list. Three cards are open, and you can swap any of them. Find your goal in the bell at the top.'),L('Balita (news)','is the bell. Goals, guests, ripe words and big days wait there. A red number means something new.'),L('Gubat (forest)','is past the edge of your farm. Follow the road to the sign with a tree on it. Wood, stone, bamboo, mushrooms and honey grow back there in a few nights.'),L('Wild animals','are each met their own way: soft steps, holding out food, watching where one hides, or holding your breath. You learn the name, then tap its picture. They go in your book.'),L('Dagat (the sea)','is past the pier in the bayan. Follow the sand to the sign with a wave on it, and surf with Kai until 6 pm.'),L('Night in the gubat','starts at 6 pm. Some nights are quiet and some are wild: you hear which when you walk in. Creatures never come to your farm.'),L('Bayong','has five pockets: food, harvest, cooking, seeds and things.'),L('Totoy and Nene','wait by the field until 6 pm. Tap them to hire help for the day.'),L('Palamuti','are decorations from Mang Isko in the bayan. Pick Palamuti, pick one, tap the ground. To put one back in your bayong, pick Palamuti and tap it. Kamay (hand) uses it: sit, light, ring.'),L('Usap po tayo','lets you make a Tagalog sentence with a neighbor, once a day, after their three lessons.'),L('The big feast','needs a lot of food. In Balik-sigla, tap Feast to set food aside safely.'),L('Easy to see','in ☰, Settings has big letters, signs on plants and fewer words.'),L('Husay (skill)','grows when you use a tool or cook the same dish again. Tap your face, then Husay.'),L('A drink','like buko juice or salabat gives +1 heart when you serve it with dinner.'),L('Lakas','is your energy. Eat, or sleep at home, to get it back. At zero you walk slowly, and after a while you faint. Pound rice at the lusong once a day to raise it for good.'),L('The duyan','is the hammock by the coop. Swing until noon, 3 pm or 6 pm to get lakas back. If you put the phone down, you sit and the clock waits for you.'),L('Your face','at the top opens your own things: lakas, skills, animals and friends.'),L('Mga kalaro','are your friends who play. Tap your face, then Mga kalaro, to send them your farm and visit theirs.'),L('Changing clothes','happens at home. Tap the aparador, the tall wardrobe by the kalan, to change your clothes, look or name. Clothes you earn hang there too.'),L('Rice','is called palay on the plant and kanin in the bowl. Plant palay, pick it, then tap the kalan at home and pick Kanin. One palay makes 4 bowls.'),L('Guests','come for hapunan on some evenings, 5 to 10 pm. Tap the bell, then the guest, to see what they love and what you need. Lola makes the rice, you bring one ulam. Any two vegetables work too.'),L('Lola','asks for something in Tagalog every day. Tap an underlined word for its meaning. Words you use on different days grow ripe in your kwaderno, in the ☰ menu.'),L('The kalabaw','likes to be petted and fed kangkong once a day. With '+st.TRUST+' hearts you can ride her. Tap her, then Sakay. While you ride, pick Araro and touch the field to plow a row. Baba gets you off.'),L('Alaga','are the animals you look after. Pet and feed each one once a day and they help you back. Tap your face at the top to name them and see where to find more.'),L('The kalendaryo','shows the whole month and the whole year: rain, birthdays, market days and big days. Tap the clock at the top, or the calendar on the wall at home.'),L('Star crop','is the crop buyers want most this month.'),L('Pagandahin','is building: a dirty kitchen, a balon, a punlaan and a stone house. Talk to Mang Isko in the bayan.'),L('More land','Kapitan Rey at the plaza sells three rows below your farm. They come clear and ready to dig.'),L('Trees and ponds','With 150 lakas, Aling Puring sells young trees: plant them with Binhi, on open grass. Mang Ben digs a small fish pond with you. The Itak cuts a tree down once your hands know it well.'),L('Balik-sigla','is bringing the town back: the bakery, the school, the court, then one long table. Give 3 gifts to each.'),L('Mga banga','are the three jars by the house. Put something in, sleep a few nights, and serve it on the side at hapunan.'),L('Baul ni Lola','is the wooden chest at home. It keeps Lolo’s fish notes and your photos. Other fish come out in the morning, at night and in the rain.'),L('10 hearts','with someone means they have something to tell you. Look for the mark above them.'),L('Fishing','at the pier shows which fish are biting now. Hold to lift the green box and keep the fish inside it. Each kind swims its own way.'),L('Games','in the bayan: fish at the pier, play tumbang preso with the kids at the old court, and sungka with Lolo Andres.'),L('Crops grow overnight','if you watered them.'),L('The bayan','is a jeepney ride away. Tap Kuya Dong’s jeepney at the end of the road. The palengke pays more than your crate, most of all every '+arawNg(TIANGGE)+', and sells fish and vegetables you cannot grow right now.'),L('The crate','by the house buys what you grow. Aling Nena, down the road, sells seeds.'),L('On a computer:','click, or use arrow keys or WASD to walk, 1 to 5 to pick a tool, Space to use what is in front of you, B for bayong, C for your own things, Esc for menu.')],na=TULONG.flatMap(g=>g[2]);
  panel('How to play',h('div.menu',{},TULONG.map(([t,e,ks],i)=>this.tupi(t,e,h('ul.plain',{},l.filter(([a])=>ks.includes(a)||(!i&&!na.includes(a))).map(q=>q[1])),false))),{onclose:back||(()=>this.menu())});},
 // a row that opens in place
 tupi(t,e,body,bukas){const arr=h('i.kd-arr',{'aria-hidden':'true'},bukas?'▾':'▸'),fold=h('div.kd-fold',{hidden:!bukas},body),b=h('button.btn.plain.dalawa.kd-foldbtn',{type:'button','aria-expanded':String(!!bukas),onclick:()=>{sfx('tap');const o=fold.hidden;fold.hidden=!o;b.setAttribute('aria-expanded',String(o));arr.textContent=o?'▾':'▸';if(o)fold.scrollIntoView?.({block:'nearest'});}},h('span',{},t),h('small',{},e),arr);return[b,fold];},
 // ---- a newer version on the website. Nothing pops up: the bell, the menu and the first screen show it
 bagoV:0,tingin:-1e9,
 async tingnan(){
  if(this.bagoV||document.hidden||navigator.onLine===false||performance.now()-this.tingin<3e5)return;this.tingin=performance.now();const n=await ber.latest();if(!n){this.tingin=-1e9;return;}if(n<=ber.N)return;
  this.bagoV=n;this.sabiV();const l=$('verT');if(l&&!this.scene?.live)l.replaceWith(this.verBtn());},
 // version 100: the thank-you, once, for a farm that was here before
 ika100(){const S=st.S;if(!S.v100msg)return;S.v100msg=0;sfx('fanfare');this.scene.save();
  panel('Version 100!',[h('div.handa',{},pic(PALA('ginto'),2),h('p',{},h('strong',{},'Maraming salamat!'),' This is the 100th version of Bukid ni Lola. Thank you for playing.')),h('p',{},'A gift is in your bayong: a Gintong kalabaw, a golden carabao. Nobody sells it. It is only for farms that were here before version 100.'),h('p.note',{},'To place it: on your farm, tap Palamuti, pick it, then tap the grass.'),btn('Salamat!',()=>close(),'big')],{small:true});},
 nakitaV(){try{return+localStorage.getItem('bukid-nakitaV')||0;}catch(e){return 0;}},
 sabiV(){if(!this.bagoV||!this.scene?.live||st.visiting())return;this.kampana();if(this._sabiV||this.nakitaV()>=this.bagoV||this.busy()||st.S.gabay||!st.S.intro)return;this._sabiV=true;this.ulap('Version '+this.bagoV+' is ready! Tap the bell.');},
 verBtn(){return h('button'+(this.bagoV?'.btn':'.ber'),{id:'verT',type:'button',onclick:()=>this.bersyon()},this.bagoV?'Get version '+this.bagoV:'Version '+ber.N);},
 // which version this is, what changed, and whether the website has a newer one
 bersyon(){
  const p=h('p.state',{role:'status'},'Checking for a newer version...'),slot=h('div.menu',{}),L=t=>h('ul.plain',{},t.map(x=>h('li',{},x)));
  panel('Version '+ber.N,[h('p',{},ber.ARAW),p,slot,h('h3',{},'New in version '+ber.N),L(ber.BAGO),h('h3',{},'New in version '+(ber.N-1)),L(ber.DATI)],{onclose:()=>this.scene.live?this.menu():this.title()});
  ber.latest().then(n=>{if(!n){p.textContent='No internet right now, so I cannot check. You can keep playing.';return;}
   if(n<=ber.N){p.classList.add('ok');p.textContent='You have the newest version.';return;}
   this.bagoV=n;try{localStorage.setItem('bukid-nakitaV',n);}catch(e){}this.kampana();p.classList.add('ok');p.textContent='Version '+n+' is ready. Your farm stays the same.';if(ber.susunod.length)slot.append(h('div',{},h('h3',{},'New in version '+n),L(ber.susunod)));
   const b=btn('Get version '+n,async()=>{b.hidden=true;p.replaceChildren('Saving the new version on this device. This can take a minute, so keep this page open.',h('span.usad',{},h('i',{})));if(this.scene.live)this.scene.save();try{await ber.kunin();location.reload();}catch(e){b.hidden=false;p.textContent='That did not finish. Check your internet, then try again.';}},'big');slot.prepend(b);});
 },
 offline(){const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ready=!!window.offlineReady;
  panel('Put on my Home Screen',[h('p.state'+(ready?'.ok':''),{},ready?'This device has the whole game saved. It works without internet.':'Not saved for offline yet. Keep this page open with internet for a few seconds, then look here again.'),app?h('p',{},'You are playing the installed app.'):h('ol.plain',{},(ios?['Open this page in Safari.','Tap the Share button.','Tap Add to Home Screen.']:['Open the browser menu (⋮) in Chrome.','Tap Add to Home screen, then Install.']).map(t=>h('li',{},t)),h('li',{},'Open the game from its new icon once while you still have internet. Then test it in airplane mode.')),ios&&!app?h('p.note',{},'On iPhone the Home Screen app keeps its own save. If you have already started a farm here, copy your backup code first.'):null],{onclose:()=>this.scene.live?this.ayos():this.title()});},
 backup(){
  this.scene.save();const out=h('textarea',{readonly:true,rows:4,'aria-label':'Your backup code'}),inp=h('textarea',{rows:4,placeholder:'Paste a backup code','aria-label':'Paste a backup code'}),msg=h('p.note',{role:'status'},'');out.value=st.code(dalaw.all());
  panel('Back up or move my farm',[h('p',{},'This code is your whole farm. Keep it in your notes, or send it to your other device.'),out,btn('Copy code',async()=>{try{await navigator.clipboard.writeText(out.value);msg.textContent='Copied.';}catch(e){out.focus();out.select();msg.textContent='Press and hold the code to copy it.';}}),h('h3',{},'Load a farm'),inp,btn('Load this code',()=>{const t=inp.value;if(!t.trim().startsWith('BNL1.')){msg.textContent='That is not a complete backup code.';return;}this.loadBackup(t);},'plain'),msg],{onclose:()=>this.ayos()});
 },
 // Save my farm offline: one row that opens in place. A backup code is the whole farm as text: it needs no internet and no account
 ofLayn(){
  const has=!!st.S?.stat?.begun,closed='a code you keep yourself, no internet needed',arr=h('i.kd-arr',{'aria-hidden':'true'},'▸'),sm=h('small',{},closed);
  const r2=(a,b,go,c='plain')=>h('button.btn.dalawa'+(c?'.'+c:''),{type:'button',onclick:()=>{sfx('tap');go();}},h('span',{},a),h('small',{},b));
  const copy=async()=>{this.scene.save();const c=st.code(dalaw.all());try{await navigator.clipboard.writeText(c);this.toast('Copied. Paste it in your notes.');}
   catch(e){const t=h('textarea',{readonly:true,rows:4,'aria-label':'Your backup code'});t.value=c;body.querySelector('textarea')?.remove();body.append(t);t.focus();t.select();this.toast('Press and hold the code to copy it.');}};
  const body=h('div.kd-fold',{hidden:true},h('p.kd-keep',{},'Your farm lives on this phone. If the phone is lost, broken or reset, the farm is gone, unless you kept a code.'),
   h('p.note',{},'A backup code is your whole farm as text. Copy it and keep it in your notes, or send it to yourself. It works without internet and without an account. Make a new one now and then: it keeps the farm as it is when you copy it.'),
   h('div.menu',{},has?r2('Copy my backup code','keep it somewhere safe',copy,''):null,r2('Load a backup code','it starts with BNL1',()=>this.kodigoBNL()),st.itinabi().length?r2('Open the farm that was put aside','an older farm this device could not open',()=>has?this.ask('Open the farm that was put aside? It takes the place of the farm here now.','Open it',()=>{this.kodigoHiwalay();this.buksanItinabi();},'Keep mine',true):this.buksanItinabi()):null,this.kodigoOn?.()?r2('I have a save code','20 signs, like 7KQ2-…',()=>this.kodigoTipa()):null));
  const b=h('button.btn.plain.dalawa.kd-foldbtn',{type:'button','aria-expanded':'false',onclick:()=>{sfx('tap');const o=body.hidden;body.hidden=!o;b.setAttribute('aria-expanded',String(o));arr.textContent=o?'▾':'▸';sm.textContent=o?'tap to close':closed;if(o)body.scrollIntoView?.({block:'nearest'});}},h('span',{},'Save my farm offline'),sm,arr);
  return[b,body];},
 // load a backup code (here, or pasted on the "I have a save code" screen); asks first when this phone already has a farm
 loadBackup(t,done){const go=()=>{const r=st.fromCode(t);if(r){this.kodigoAlis();dalaw.merge(r.kalaro);const S=st.S;this.scene.enter(S.map,S.x,S.y,'d');this.toast('Farm loaded.');done?.();}else this.toast('That code is damaged or incomplete. Your farm was not changed.');};
  if(!st.S?.stat?.begun)return go();this.ask('Replace the farm on this device?','Replace',go,'Keep mine');},
 // the farm was opened in another window after this one
 ibangBintana(){if(open?.classList.contains('bintana'))return;panel('Open in another window',h('p',{},'Your farm is open in another window on this device. This one rests, so nothing gets mixed up.'),{small:true,locked:true,foot:btn('Play here',()=>location.reload(),'big')}).classList.add('bintana');},
 warnSave(){if(warned)return;warned=true;this.say('This browser is not letting the game save. Private browsing is the usual reason. Open the game in a normal window to keep your farm.');},
 // starting over asks twice, and the second answer needs a moment, so a fast double tap cannot erase a farm
 ulit(){
  const S=st.S,keep='Keep my farm';this.ask('Start over? You will lose '+(S.name?S.name+'’s farm':'this farm')+': '+petsaText(S.buwan,S.day)+(S.year>1?' of year '+S.year:'')+', '+peso(S.gold)+', your animals and everything you grew.','Start over',()=>{
   this.ask('Are you sure? This erases the farm for good. It cannot be undone.','Yes, erase it',()=>{const{malaki,tanda,maikli,walaMusika,walaEpekto}=st.S;this.kodigoAlis();this.scene.live=false;document.body.classList.remove('playing');try{localStorage.removeItem('bukid-dating');}catch(e){}Object.assign(st.newGame(dice()),{malaki,tanda,maikli,walaMusika,walaEpekto});this.scene.enter('farm',st.S.x,st.S.y,'d');st.save();this.title();},keep,true);
   const b=[...open.querySelectorAll('footer .btn')].pop();b.disabled=true;setTimeout(()=>{b.disabled=false;},1200);},keep,true);
 },
 // version 130: the farm on this device could not be opened. It is on the shelf (state.js), and nothing writes over it
 diMabuksan:di=>h('p.kd-keep',{role:'status'},di==='puno'?'Your farm could not be opened, and this device has no room to put it aside. Do not start a new farm yet. Get the newest version below, then try again.':'Your farm could not be opened. It is kept safe on this device.'+(di==='luma'?' It was saved by a newer version of the game: get that version below, then try again.':' Get the newest version below, then try again.')),
 buksanItinabi(){if(!st.buksanItinabi()){sfx('no');return this.toast('It does not open yet. It is still kept safe.');}const S=st.S;this.scene.enter(S.map,S.x,S.y,'d');sfx('good');if(this.scene.live){close();this.hud();}else this.title();this.toast('Your farm is back!');},
 title(){
  const has=!!st.S.stat.begun,di=has?'':st.hindiMabuksan();this.hitsura();
  const start=()=>{if(di)this.kodigoHiwalay();const gone=has?st.away():0;st.count('begun');close();document.body.classList.add('playing');this.scene.live=true;this.scene.save();this.hud();const next=()=>{if(!st.S.intro)this.pagdatingUna(()=>this.arrive());else if(st.S.lang<0)this.level('Let us speak more Tagalog at home, [apo.] How much do you know?',()=>{after();this.toast('Lola has something to ask you, inside the house.');});else this.balik(gone);};if(st.S.asked)next();else this.pili(next,st.S.intro);};
  const bago=this.incoming&&dalaw.friend(this.incoming);
  panel('Bukid ni Lola',h('div.title',{},h('div.parade',{},pic(A.person(A.WHO.lola,'d'),3),pic(A.plate('sinigang'),3),pic(A.person(A.WHO.me,'d'),3)),h('p',{},'Come home, grow the ingredients, cook with Lola, and learn Tagalog along the way.'),this.kodigoAko(),bago?h('div.dating',{},this.face(bago),h('p',{},h('strong',{},bago.name+' sent you a farm!'),' It is saved with your friends.')):null,di?this.diMabuksan(di):null),{small:true,locked:true,foot:h('div.menu',{},
   bago?btn('Visit '+bago.name+'’s farm',()=>this.dumalaw(bago.id),'big'):null,
   di?btn('Try to open my farm',()=>this.buksanItinabi(),'big'):null,
   btn(has?'Continue · '+petsaText(st.S.buwan,st.S.day):di?'Start a new farm':'Start farming',di==='puno'?()=>this.ask('Start a new farm? The farm that could not be opened will be erased.','Start new',start,'Not yet',true):start,bago||di?'plain':'big'),
   this.ibaBtn(),this.ofLayn(),this.verBtn())}).classList.add('titleveil');this.kodigoTingin();
 }};
// with Fewer words: only the two things that matter most today, one sentence each
export const paikliin=l=>{const R=[/fainted|fell asleep/,/your first season|Each plant has its seasons/,/^Tapos na, your/,/coming for hapunan/,/Fiesta|birthday|has begun/,/withered/,/Lola has something/,/raining/],k=t=>{const i=R.findIndex(r=>r.test(t));return i<0?9:i;};return l.map((t,i)=>[k(t),i,t.split(/(?<=[.!?]) /)[0]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,2).map(q=>q[2]);};
Object.assign(ui,premyo({h,pic}),hapag({h,pic,item,btn,stars,panel,close,after,peso,keepScroll,gold,where}),kainanUI({h,pic,item,btn,stars,panel,close,after,keepScroll,peso,gold,hearNa,words}),paaralan({h,pic,btn,panel,close,after,hearBtn,hearNa,words}),lessons({h,pic,btn,panel,close,after}),games({h,pic,btn,stars,panel,close,after}),tulungan({h,pic,btn,panel,close,after,tabs,hearBtn:tinigUsap,sabiKo,wholeHear,words}),lago({h,pic,btn,panel,close,after,peso}),mirror({h,pic,btn,panel,close,after,words,hearBtn}),kalaro({h,pic,btn,panel}),tahanan({h,pic,item,btn,stars,panel,close,after,tabs,keepScroll,peso,at,gold}),tulong({h,pic,btn,panel,close,after,keepScroll,peso,gold,words,hearNa}),lupa({h,pic,item,btn,panel,close,after,peso,gold,hearBtn,withHear}),bukid({h,btn,panel,close,after}),ligaw({h,pic,btn,panel,close,after,words,keepScroll}),surf({h,pic,btn,stars,panel,close,after}),gabay({h,pic,btn,panel,close,after}),pagdating({h,btn,panel,close,words}),balita({h,pic,item,btn,stars,panel,close,after,peso,gold,keepScroll,bukas:()=>open}),benta({h,pic,icon:A.icon,item,btn,stars,panel,after,peso,keepScroll,bukas:()=>open}),kodigo({h,pic,btn,panel,close,peso,A,petsaText}),aklat({h,pic,btn,stars,panel,close,tabs,keepScroll,words,hearBtn,hearNa}));
addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape'&&!open._locked){e.preventDefault();e.stopImmediatePropagation();open._close();}
 else if(e.key==='Tab'){const f=[...open.querySelectorAll('button:not(:disabled),textarea,input')];if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}},true);
