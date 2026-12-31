// What the game tells you while you play, kept small: things you pick up count under the bayong, short notes
// float over your head, and news waits in the bell until you want it. The bayong with its five pockets is here too
import*as A from'./art.js';
import*as G from'./gusali.js';
import*as st from'./state.js';
import{CROPS,ITEMS,ENG,DISH,SEASONS}from'./data.js';
import{BUKSAN}from'./tahanan.js';
import{PALAMUTI}from'./pangarap.js';
import{sfx,sabiKusa,bagoPa}from'./audio.js';
import{INAAYOS_SABI}from'./maps.js';
const $=id=>document.getElementById(id),still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const FRUIT=['niyog','mangga','sampalok','papaya','malunggay','kalamansi'],LUTO_NA=['kanin','pandesal','atsara','maalat','daing'],GAMIT=['lana','kabibe','kahoy','bato','kawayan','darak','patubig'];
export const BULSA=[['Pagkain','food','kanin','Cooked food and drinks go here. Cook at the kalan.'],['Ani','harvest','kamatis','Crops and fruit go here. Pick ripe plants and shake the trees.'],['Sangkap','to cook','itlog','Eggs, fish, meat and sauces go here. Aling Nena sells some.'],['Binhi','seeds','s_kangkong','Seeds go here. Aling Nena sells them down the road.'],['Gamit','things','kahoy','Wood, stone and feed go here. Clear stumps and rocks with the itak.']];
export const bulsa=k=>k.startsWith('pal:')?4:k.startsWith('d_')||LUTO_NA.includes(k)?0:k.startsWith('s_')?3:GAMIT.includes(k)?4:CROPS[k]||FRUIT.includes(k)?1:2;
const USE={lana:'Wool from your tupa. Mang Isko in the bayan makes a kumot, a blanket, from it. After 6 lana, Aling Puring knits you a panlamig, a sweater.',kabibe:'Mang Isko the karpintero, in the bayan, makes a palawit or a payong from it.',kawayan:'Cook Binakol in it, or Mang Isko the karpintero makes a papag or a sulo from it.',kahoy:'For building, and gifts to the town.',bato:'For stone paths (pick Palamuti on your belt), building, and gifts to the town.',darak:'Feed your hens with it at the coop.',patubig:'Pick Binhi, then put it on dug soil.'};
let kain=1,taas=60,bub=null,kanino=null,w=0,ht=0,tB=0,tG=0,tT=0,bag=0,pili='';const got=new Map();
export const balita=({h,pic,item,btn,stars,panel,close,after,peso,gold,keepScroll,bukas})=>({
 // ---- one short message. In a menu it is a box at the top; on the farm it is a note over your head
 toast(t,sa){
  if(this.scene?.live&&!bukas())return this.ulap(t,sa);
  const e=$('toast');e.replaceChildren(t);e.hidden=false;e.style.top='';e.classList.remove('in');void e.offsetWidth;e.classList.add('in');clearTimeout(tT);tT=setTimeout(()=>{e.hidden=true;},2600);},
 // version 152: the inside is still being fixed. In a menu it is a slip at the top of it; on the farm it joins the note over your head
 inaayos(){const[tl,en,pa]=INAAYOS_SABI,slip=h('p.inaayos',{},h('strong',{},tl),' ('+en+') '+pa),body=document.querySelector('.panel .body');if(bagoPa('inaayos'))sabiKusa(tl);
  if(body)return body.prepend(slip);const u=$('ulap'),dati=u.hidden?'':u.textContent;this.toast(h('span',{},dati?h('span',{},dati+' '):null,slip));},
 // a menu just closed: what it was still saying moves over your head
 habol(){const e=$('toast');if(e.hidden||!this.scene?.live)return;e.hidden=true;this.ulap(e.firstElementChild||e.textContent);},
 ulap(t,sa){const e=$('ulap');bub=t;kanino=sa||null;const haba=(t.textContent??t).length;e.replaceChildren(t);e.hidden=false;w=e.offsetWidth;ht=e.offsetHeight;e.classList.remove('in');void e.offsetWidth;e.classList.add('in');clearTimeout(tB);tB=setTimeout(()=>{bub=null;e.hidden=true;},Math.max(2200,Math.min(5200,1100+haba*48)));this.sukat();this.sunod();},
 // keeps the note above whoever is talking, and always on the screen
 // nothing may cover it: it stays below the goal and the count
 sukat(){taas=Math.max(60,...['top','kuha'].map(i=>$(i)).filter(q=>!q.hidden).map(q=>q.getBoundingClientRect()).filter(r=>r.height&&(innerHeight>480||r.right>innerWidth*.75)).map(r=>r.bottom));},
 sunod(){
  if(!bub)return;const s=this.scene,c=s.cameras.main,k=c.zoom/(devicePixelRatio||1),z=kanino||s.p,X=(z.x-c.scrollX)*k,Y=(z.y-c.scrollY)*k,e=$('ulap'),up=Y-(kanino?30:s.sakayan?58:38)*k-ht,top=taas+4,x=Math.max(8,Math.min(innerWidth-w-8,X-w/2)),y=up<top?Math.min(innerHeight-ht-8,Y+6*k):up;
  e.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)';},
 // ---- picked up: it flies into the bayong, and the count adds up under it
 kuha(k,n=1){
  if(st.visiting())return;const b=$('bag').getBoundingClientRect(),e=$('kuha');got.set(k,(got.get(k)||0)+n);while(got.size>3)got.delete(got.keys().next().value);
  e.replaceChildren(...[...got].map(([q,m])=>h('div',{},'+'+(q==='piso'?peso(m):m+' '+st.info(q).name))));e.hidden=false;this.ibaba();e.style.right=Math.round(Math.max(8,innerWidth-b.right))+'px';
  this.sukat();clearTimeout(tG);tG=setTimeout(()=>{got.clear();e.hidden=true;},2400);
  if(k==='piso'||still()||document.querySelectorAll('.lipad').length>3||!b.width)return;const s=this.scene,c=s.cameras.main,z=c.zoom/(devicePixelRatio||1),i=item(k,1.6);i.classList.add('lipad');$('ui').append(i);
  const x0=(s.p.x-c.scrollX)*z-14,y0=(s.p.y-c.scrollY-30)*z,x1=b.x+b.width/2-14,y1=b.y+8,f=(x,y,q)=>`translate(${Math.round(x)}px,${Math.round(y)}px) scale(${q})`;
  const a=i.animate([{transform:f(x0,y0,1)},{transform:f((x0+x1)/2,Math.min(y0,y1)+Math.abs(y0-y1)*.35,1.15),offset:.45},{transform:f(x1,y1,.6)}],{duration:480,easing:'ease-in'});a.onfinish=a.oncancel=()=>i.remove();},
 // the count sits under the bayong, and under the goal while that one shows
 ibaba(){const e=$('kuha'),t=$('top').getBoundingClientRect();if(e.hidden)return;const b=$('bag').getBoundingClientRect();/* version 114: on a phone the bayong is at the bottom, so the count sits above it */if(b.top>innerHeight/2){e.style.top=Math.round(b.top-e.offsetHeight-6)+'px';return;}e.style.top=Math.round(Math.max(b.bottom,innerHeight>480&&t.height?t.bottom:0)+5)+'px';},
 // ---- the bell. k = what kind of news (the same kind on the same day is updated, not repeated), g = where a tap leads
 ibalita(q,tahimik){if(st.visiting())return;st.ibalita(q);if(!tahimik&&!st.S.alam.balita){st.S.alam.balita=1;this.ulap('News! Tap the bell to read it.');}this.kampana();},
 kampana(){const v=this.bagoV&&this.nakitaV()<this.bagoV?1:0,n=(st.S?.bago||0)+v,b=$('balita');$('bilang').hidden=!n;$('bilang').textContent=n>9?'9+':n;b.classList.toggle('bago',!!n);b.setAttribute('aria-label',n?'Balita: '+n+' new':'Balita: news');const i=b.firstElementChild;if(!i.src)i.src=A.url(G.tanda('kampana'));$('menu').classList.toggle('may',!!this.bagoV);},
 // the note at the top shows for a moment when it changes, then waits in the bell
 tiklop(e,stay){
  if(e.hidden)return;const now=performance.now(),k=e.textContent+'|'+st.S.day;if(stay){e._k=k;e._til=now;e._nakita=true;return;}
  if(e._k!==k){if(this.busy())return;const ms=st.S.goal<6?9000:5500;e._k=k;e._til=now+ms;e._nakita=true;setTimeout(()=>this.scene?.live&&this.hud(),ms+60);}
  else if(now>=e._til){e.hidden=true;if(e._nakita){e._nakita=false;const b=$('balita');b.classList.remove('tunog');void b.offsetWidth;b.classList.add('tunog');}}},
 // what is waiting for you now, always first in the bell
 nakapako(){
  const S=st.S,l=[],g=st.goalNow();
  if(this.bagoV)l.push([G.tanda('ayos'),'Version '+this.bagoV+' is ready','Tap to see what is new. Your farm stays the same.',()=>this.bersyon()]);
  if(S.guest.length&&!S.served&&S.min<st.CLOSE)l.push([A.FACE(S.guest[0]),st.sinoBisita()+(S.min<st.OPEN?' at 5 pm':S.guest.length>1?' are here':' is here'),'Hapunan. '+(st.unaPa()?'Lola is cooking tonight. Just be home.':st.ulam().length?'Your ulam is ready ✓':'You still need an ulam.'),st.unaPa()?null:()=>this.handa()]);
  if(S.utos&&S.lang>=0){const q=st.utosDone();l.push([A.FACE('lola'),st.utosText().t+(q[1]>1?' '+q[0]+'/'+q[1]:''),q[0]>=q[1]?'Done ✓ Go to Lola':'Lola asked you',()=>this.askLola()]);}
  if(g){const n=Math.min(g[2],S.stat[g[1]]||0),to=S.goal>5?'listahan':BUKSAN[g[1]];l.push([G.tanda('flag'),st.maikli(g)+(g[2]>1?' '+n+'/'+g[2]:''),'Your goal, +₱'+st.gantimpala()+(S.goal>5?' · '+(S.listahan[0]===st.today()?S.listahan[1]:0)+' of 3 today':''),to?()=>this[to]():null]);}
  else if(st.pahingaLista())l.push([G.tanda('flag'),'All three of Lola’s tasks are done ✓','More from Lola tomorrow.',null]);
  return l;},
 balita(){
  if(!this.scene.live||st.visiting())return;const S=st.S,bago=S.bago||0;S.bago=0;if(this.bagoV)try{localStorage.setItem('bukid-nakitaV',this.bagoV);}catch(e){}$('ulap').hidden=true;bub=null;this.kampana();this.scene.saveT=.8;
  const row=([p,t,s,go],cls,r)=>h(go?'button.kardo':'div.kardo',{type:go?'button':null,class:'kardo '+cls,onclick:go?()=>{sfx('tap');close();this.mula=true;go();}:null},h('span.kuha',{},pic(p,p.width>30?1.1:p.width>20?1.7:2)),h('span.what',{},h('strong',{},t),s?h('span',{},s):null),r||go?h('small',{},r||'',go?' ›':''):null);
  const oras=m=>((Math.floor(m/60)+11)%12+1)+(m<720?' am':' pm'),GO={regalo:()=>this.regalo(),words:()=>this.words(),kalendaryo:()=>this.kalendaryo(),listahan:()=>this.listahan(),ako:()=>this.ako(),libro:()=>this.libro(),damit:()=>this.damitPunta()};
  const now=this.nakapako(),l=st.mgaBalita(),ng=st.ngayon().filter(q=>q.k!=='hapunan'||S.served||S.min>=st.CLOSE),SABI={ngayon:'now',mamaya:'later',tapos:'over',araw:''};
  panel('Balita: news',[now.length?h('div.kards',{},now.map(q=>row(q,'pako'))):null,ng.length?h('h3.ngayon',{},'Ngayon: today'):null,ng.length?h('ul.ngayon',{},ng.map(q=>h('li.'+q.on,{},pic(G.tanda(q.p),q.p.startsWith('mukha:')?1.5:1.3),h('span.what',{},h('strong',{},q.t),q.s?h('span',{},q.s):null),h('small',{},q.oras,SABI[q.on]?h('b',{},SABI[q.on]):null)))):null,l.length&&ng.length?h('h3.ngayon',{},'News'):null,l.length?h('div.kards',{},l.map((q,i)=>row([G.tanda(q.p||'aklat'),q.t,q.s,!q.g?null:q.g.startsWith('husay:')?()=>this.husayUp(q.g.slice(6)):GO[q.g]],i<bago?'bagong':'',q.d===st.today()?oras(q.m):'kahapon'))):h('p.note.keep',{},'No other news yet. Ripe words, visitors and big days show up here.')]);},
 // the morning: two lines from Lola's house, everything else in the bell
 umaga(note,ikli){if(note.length)this.ibalita({k:'umaga',p:'araw',t:'Magandang umaga! This morning',s:note.map(t=>'• '+t).join('\n')},true);return ikli(note).join(' ')+(note.length>2?' The rest is in the bell.':'');},
 // ---- bayong: five pockets, names under the pictures
 bag(sel,bulsaNo){
  if(!this.scene.live)return;const S=st.S,ks=[...Object.keys(S.inv).filter(k=>S.inv[k]>0),...st.gamitList().map(k=>'pal:'+k)],laman=i=>ks.filter(k=>bulsa(k)===i);
  // decorations from Mang Isko sit in the Gamit pocket until you place them
  const pal=q=>q.startsWith('pal:')?PALAMUTI[q.slice(4)]:null,inf=q=>pal(q)?{name:pal(q).n,e:0}:st.info(q),ilan=q=>pal(q)?S.gamit[q.slice(4)]:S.inv[q],larawan=q=>pal(q)?pic(G.PALA(q.slice(4)),Math.min(1.6,30/G.PALA(q.slice(4)).height)):item(q);
  const dati=pili;if(bulsaNo!=null){bag=bulsaNo;pili='';}else if(sel!==undefined){pili=sel;if(ks.includes(sel))bag=bulsa(sel);}else if(!laman(bag).length)bag=Math.max(0,BULSA.findIndex((_,i)=>laman(i).length));
  const l=laman(bag).sort((a,b)=>(bag?0:inf(b).e-inf(a).e)||inf(a).name.localeCompare(inf(b).name));if(!l.includes(pili)){pili=l[0]||'';kain=1;}if(dati!==pili)kain=1;
  const k=pili,P=k&&pal(k),i=k&&!P&&st.info(k),go=q=>{sfx('tap');keepScroll(()=>this.bag(q));};let note=[],act=null;
  if(P){note=[P.e,'Made by Mang Isko. Pick Palamuti on your belt on the farm, then tap grass or a path.'];if(S.map==='farm'&&!st.visiting())act=this.gawin('Place it','',()=>{close();this.palamutiTool(k.slice(4));});}
  if(i){
   const eng=i.dish?DISH[i.dish].eng:ENG[i.seed||k]||'';
   if(i.seed)note='Ripe in '+CROPS[i.seed].d+' days. Grows in '+CROPS[i.seed].in.map(q=>SEASONS[q]).join(' and ')+'.';
   else if(USE[k])note=USE[k];else if(bag){const d=Object.keys(DISH).filter(q=>DISH[q].need[k]).sort((a,b)=>DISH[a].after-DISH[b].after).map(q=>DISH[q].n);if(d.length)note='Cooks into: '+d.slice(0,2).join(', ')+(d.length>2?' and '+(d.length-2)+' more':'')+'.';}
   const pr=this.paraSa(k);
   if(i.e){const inom=k==='gatas'||i.dish&&DISH[i.dish].inom,busog=m=>i.e*m+(i.dish&&DISH[i.dish].ulam?20*Math.min(m,S.inv.kanin||0):0),kulang=S.max-S.en;let top=1;while(top<S.inv[k]&&busog(top)<kulang)top++;kain=Math.min(Math.max(1,kain),top);
    act=this.bilangan({n:kain,top,num:q=>{sfx('tap');kain=q;keepScroll(()=>this.bag(k));},act:m=>this.gawin((inom?'Drink ':'Eat ')+m,S.en>=S.max?'':'+'+Math.max(1,Math.round(Math.min(kulang,busog(m))))+' lakas',()=>{if(S.en>=S.max)return this.toast('You are already full of lakas.');
     let may=false,c=0;const en=S.en;while(c<m&&S.en<S.max){const r=st.eat(k);if(!r)break;c++;may=may||r.rice;}sfx('good');after();kain=1;keepScroll(()=>this.bag(S.inv[k]?k:undefined));this.abot(may?'With kanin!':i.dish&&DISH[i.dish].ulam?'With kanin it would fill you more.':'',{lakas:Math.max(1,Math.round(S.en-en))});},S.en>=S.max)});}
   else if((i.seed||k==='patubig')&&S.map==='farm')act=this.gawin(i.seed?'Plant':'Use','',()=>{close();this.itanim(i.seed||k);});
   note=[eng+(i.e?' · +'+i.e+' lakas each':''),note,i.e&&S.en>=S.max?'You are already full of lakas.':'',pr&&'Marked to cook later: '+pr].flat().filter(Boolean);}
  panel('Bayong',[h('div.tabs.bulsa',{role:'tablist'},BULSA.map((q,j)=>h('button',{type:'button',role:'tab','aria-selected':String(j===bag),class:laman(j).length?'':'wala',onclick:()=>{sfx('tap');this.bag('',j);}},pic(A.icon(q[2]),1.9),h('span',{},q[0]),h('small',{},q[1])))),
   l.length?h('div.laman.benta.puno',{},l.map(q=>{const d=inf(q);return h('button.cell',{type:'button','aria-pressed':String(q===k),'aria-label':d.name+', '+ilan(q),onclick:()=>go(q)},h('b',{},String(ilan(q))),!pal(q)&&st.paraSa(q).length?this.pako():null,larawan(q),h('span',{},d.seed?ITEMS[d.seed][0]:d.name),d.stars?stars(d.stars):null,!bag&&d.e?h('em',{},'+'+d.e):null);})):h('p.empty',{},BULSA[bag][3])],
   {side:h('span.gold',{'aria-label':'Money'},peso(S.gold)),foot:P?this.kahera(P.n,0,note,act?act.matches('.bilangan')?act:h('div.bilangan',{},act):null):i?this.kahera(i.name,i.stars,note,act?act.matches('.bilangan')?act:h('div.bilangan',{},act):null):this.kahera('Lakas '+Math.round(S.en)+' of '+S.max,0,[],null)});
 },
 itanim(k){if(this.tool()[0]!=='binhi')this.pickTool(2);const i=st.seedList().indexOf(k);if(i>=0)this.pickSeed(i);}
});
