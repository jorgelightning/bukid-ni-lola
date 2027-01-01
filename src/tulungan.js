// Screens for a neighbor who asks for help (bayanihan the other way) and for pasalubong. The rules are in state.js
import{A,G,emo,kambal,TULONG}from'./pintamenu.js';
import*as st from'./state.js';
import{FOLK,TAO,ALAGA,ITEMS}from'./data.js';
import{PAKI,SAGOT_TULONG as S_T,PASA,LESSON,USAP,greet,KUMUSTA_SAGOT,KUMUSTA_TUGON}from'./lang.js';
import{GAWAAN,BUWAN,DAYS}from'./petsa.js';
import{KAINAN}from'./kainan.js';
import{sfx}from'./audio.js';
const PAMAGAT={kubo:'Lipat-bahay: moving the nipa hut',ani:'Ani: the harvest',bakod:'Bakod: mending the fence'},
 GAWA={kubo:'You all lifted Mang Ben’s hut on bamboo poles and walked it to its new spot. Then everyone ate together.',ani:'You picked and filled the baskets until the field was done. Then everyone shared the kanin.',bakod:'You cut, tied and set the new posts. The barangay fence stands straight again.'},
 DALA={kubo:'1 kanin and 1 ulam, for merienda',ani:'2 kanin, for merienda',bakod:'3 kahoy, for the posts'};
// the neighbors at work
const{PALA}=G,larawan=k=>kambal(A.art('tulong'+k,()=>A.mk(176,92,g=>{const R=A.R,W=A.WHO,J=st.TULONG[k],p=(w,x,y,d='d',f=0,q='')=>g.drawImage(A.person(W[w],d,f,q),x,y);
 R(g,A.GRASS[0][0],0,0,176,92);for(let i=0;i<40;i++)R(g,A.GRASS[0][1],A.N(i,3)*172,A.N(3,i)*88,1,2);R(g,'#efd196',0,76,176,12);
 if(k==='kubo'){const c=A.KUBO();g.drawImage(c,Math.round(88-c.width/2),Math.max(0,56-c.height));R(g,'#c9974f',24,52,128,3);R(g,'#8a5a35',24,55,128,1);}
 else if(k==='ani'){for(let j=0;j<3;j++){R(g,'#a86f42',20,22+j*16,136,9);for(let i=0;i<11;i++)g.drawImage(A.cropArt('kamatis',3),22+i*12,12+j*16);}}
 else{for(let i=0;i<12;i++){R(g,'#7a4c2a',14+i*13,28,4,24);R(g,'#c08a58',15+i*13,28,2,22);}R(g,'#9a6c3a',12,33,152,3);R(g,'#9a6c3a',12,43,152,3);}
 const at=[[20,52,'r'],[134,52,'l'],[52,58,'u'],[104,58,'u']];J.may.forEach((w,i)=>p(w,at[i][0],at[i][1],at[i][2],i%2?1:3,'work'));p('me',78,62,'u',1,'work');})),()=>TULONG(k,st.TULONG[k].may));
// ---- version 128: everyone you talk to has the same menu, up to three tabs. What a person can do for you is worked out here,
// without any screen, so the rules can be tested. A row: k its name, n plain English, t the Tagalog you say, en what that means,
// sub a few words more, no the reason it must wait (then it is grey), hot needs you today, p its picture
const REGALO={andres:'the lost recipe of Nanay Ising',dong:'free jeepney rides, always',ben:'2 more casts every day',liza:'free itlog and malunggay every month',nena:'20% off all seeds',puring:'a good price for 20 of a kind',tonyo:'20% off all meat',rey:'₱1,000 and your name on the stone',joy:'5 free seeds every month',kai:'surfing uses no lakas'},
 ilan=(n,w)=>n+' '+w+(n===1?'':'s'),peso=n=>'₱'+n.toLocaleString('en'),pusoNg=id=>Math.min(10,st.S.hearts[id]||0);
// what a price would be with n hearts, asked from the same rule the shop uses
const saPuso=(id,n,f)=>{const S=st.S,was=S.hearts[id];S.hearts[id]=n;try{return f();}finally{if(was===undefined)delete S.hearts[id];else S.hearts[id]=was;}};
const MURA={rey:['the land costs less',()=>st.ilanLupa()<3?st.presyoLupa():0],ben:['small fish cost less',()=>st.presyoSemilya('tilapia')],puring:['young trees cost less',()=>st.presyoPunla('mangga')]};
// the small line under the hearts: the nearest thing more hearts really bring
export const biyaya=id=>{const S=st.S,f=st.person(id);if(!f)return'';const h=pusoNg(id),l=[],sa=(n,t)=>{if(n>h)l.push([n,t]);};
 if(h>9)return S.kwento[id]?'10 of 10 hearts: '+REGALO[id]:(S.told[id]||0)<3?'10 of 10 hearts. Bring food to hear a story':'10 of 10 hearts';
 for(const k in ALAGA)if(ALAGA[k].who===id&&ALAGA[k].hearts&&!S.pets[k])sa(ALAGA[k].hearts,'a '+ALAGA[k].e+' for your farm');
 if(id==='rey'&&!S.kain.b)sa(KAINAN.puso,'a permit for a place to eat');
 if(id==='puring')sa(5,'young trees give fruit sooner');
 if(!st.naipasa(3))sa(3,'you learn their favorite food');
 const m=MURA[id];if(m){const p=saPuso(id,h,m[1]);for(let n=h+1;n<11;n++)if(saPuso(id,n,m[1])<p){sa(n,m[0]);break;}}
 sa(10,'a story, and '+REGALO[id]);
 const q=l.sort((a,b)=>a[0]-b[0])[0];return ilan(q[0]-h,'more heart')+': '+q[1];};
// the next day the children make something
const susunodGawa=()=>{const S=st.S,l=GAWAAN.map(([b,d])=>[((b-S.buwan)*DAYS+d-S.day+12*DAYS)%(12*DAYS),b,d]).filter(q=>q[0]>0).sort((a,b)=>a[0]-b[0])[0];return'on '+BUWAN[l[1]][1]+' '+l[2];};
// Services: what only this person does
export const serbisyo=id=>{const S=st.S,lupa=!st.visiting(),l=[];
 if(id==='lola'){
  if(S.utos){const[a,b]=st.utosDone();l.push({k:'opo',p:ITEMS[S.utos.item]?'item:'+S.utos.item:'🧺',t:'Opo, Lola!',en:'yes, Lola!',n:'Do today’s task',sub:a>=b?'ready':b>1?'you have '+a+' of '+b:'not done yet',hot:1});}
  l.push({k:'turo',p:'📖',t:'Turuan po ninyo ako.',en:'please teach me',n:'Lessons',sub:'how to do everything'});
  if(st.puwedeIba())l.push({k:'iba',p:'🌾',t:'Patingin po.',en:'let me see it',n:'Roll another farm',sub:'today only, before you plant'});}
 if(id==='ben'&&lupa){
  const lahat=st.mgaLawa(),wala=lahat.filter(i=>!st.lawaNg(i).isda),malaki=lahat.some(i=>st.lawaNg(i).isda?.g>=3);
  const no=!st.ilanLupa()&&!S.lawa.length?'buy land from Kapitan Rey first':S.lawa.length>=st.LAWA.max?'you have '+st.LAWA.max+' ponds already':!st.unaLawa()?'no open place on your farm, 4 wide and 3 tall':'';
  const hukay=lahat.length?{k:'hukay',p:'🏞️',t:'Tara po, hukay tayo!',en:'come on, let us dig!',n:'Dig another fish pond',sub:'free, 1 hour',no}:{k:'hukay',p:'🏞️',t:'Tungkol po sa palaisdaan.',en:'about a fish pond',n:'Dig a fish pond',sub:'free, 1 hour',no};
  if(no.startsWith('no open'))hukay.bakit='A pond needs open ground, 4 tiles wide and 3 tall. Clear weeds and rocks, or put some things away, and ask again.';
  const isda={k:'isda',p:'item:tilapia',t:'Pabili po ng isda.',en:'may I buy fish?',n:'New fish for a pond',sub:'from '+peso(Math.min(...Object.keys(st.SEMILYA).map(st.presyoSemilya))),no:!lahat.length?'dig a pond first':wala.length?'':malaki?'catch the big fish in your pond first':'your fish are still growing'};
  l.push(...wala.length?[isda,hukay]:[hukay,isda]);}
 if(id==='puring'&&lupa)l.push({k:'punla',p:'puno:mangga',t:'Mga punla po para sa lupa ko.',en:'tree seedlings for my land',n:'Young trees to plant',sub:'from '+peso(Math.min(...Object.keys(st.PUNO.p).map(st.presyoPunla))),no:st.punoNote()?'you need a top lakas of '+st.PUNO.lakas+', yours is '+S.max:'',bakit:st.punoNote()+' Pounding rice with Lola makes you stronger.'});
 if(id==='rey'){
  const n=st.ilanLupa();l.push({k:'lupa',p:'🌾',t:'Tungkol po sa lupa.',en:'about the land below my farm',n:n?'Buy more land':'Buy land below your farm',sub:n>2?'':peso(st.presyoLupa()),no:n>2?'all three rows are yours':''});
  if(!S.kain.b)l.push({k:'permiso',p:'📜',t:'Tungkol po sa permiso.',en:'about a permit',n:'Permit for a place to eat',sub:'in the bayan',no:S.tinda?.lv?'':S.tinda?.b>1?'make your tindahan bigger first':'open a tindahan at home first'});
  if(!st.tapos('kort'))l.push({k:'kort',p:'🧱',t:'Tutulong po ako.',en:'I will help',n:'Help rebuild the town',sub:'the bakery, the school, the court'});
  const may=Object.keys(st.PONDO).every(st.mayPondo);if(!may)l.push({k:'bayan',p:'🏘️',t:'Para po sa bayan.',en:'for the town',n:'New places for the town',sub:'pay for something everyone uses',no:st.pondoBukas()?'':'open the bakery, school and court first'});}
 if(id==='joy'){
  const m=st.iskolarNote();l.push({k:'iskolar',p:'🎓',t:'Iskolar po.',en:'about a scholar',n:'Send a child to school',sub:S.iskolar?.bago?'a letter came!':peso(st.ISKOLAR.p)+' a month',hot:S.iskolar?.bago?1:0,no:st.iskolarBukas()?'':'help the school open first',bakit:m});
  if(!st.tapos('esk'))l.push({k:'esk',p:'🧱',t:'Tutulong po ako.',en:'I will help',n:'Help the school open',sub:'bring what it needs'});
  l.push({k:'likha',p:'✂️',t:'Gawa po tayo!',en:'let us make something',n:'Make something with the children',sub:'today only',no:!st.likhaNote()?'':S.likhaDay===st.today()&&st.likhaOn()?'you made one today':'the children do this '+susunodGawa()});}
 if(id==='andres')l.push({k:'sungka',p:'🎲',t:'Laro po tayo ng sungka!',en:'let us play sungka',n:'Play sungka',sub:'the shell game'});
 if(id==='kai')l.push({k:'surf',p:'🏄',t:'Surf tayo!',en:'let us surf',n:'Go surfing',sub:'ride the waves'});
 if(id==='dong'){const home=S.map==='bayan',been=(S.stat.sakay||0)>1,f=S.kwento.dong?'free':S.gold<st.FARE?'free today':peso(st.FARE);
  l.push({k:'sakay',p:'🚌',t:'Sakay po ako.',en:'I will ride',n:home?'Ride home':'Ride to the bayan',sub:f+', half an hour'},{k:'idlip',p:'😴',t:'Iidlip lang po ako.',en:'I will just nap',n:'Nap on the way',sub:f+', skip the ride',no:been?'':'after you have ridden twice'});}
 if(id==='isko'){
  const u=st.susunod(),t=S.tinda||{},hot=1;
  if(!t.b)l.push({k:'tindahan',p:'🏪',t:'Magpatayo po ng tindahan',en:'please build a store',n:'A store at Lola’s house',sub:peso(st.TINDA.p)+' and '+st.TINDA.kahoy+' kahoy',hot,no:st.tindaKaya()?'':'cook '+ilan(st.TINDA.luto-st.tindaLuto(),'more time')+' first'});
  else if(t.b===1)l.push({k:'tindahan',p:'🏪',t:'Magpatayo po ng tindahan',en:'please build a store',n:'A store at Lola’s house',no:'already being built'});
  else if(!t.lv)l.push({k:'palaki',p:'🏪',t:'Palakihin po ang tindahan',en:'please make the store bigger',n:'A bigger store',sub:'5 places on the shelf',hot,no:t.up?'already being built':st.tindaLaki()?'':t.sold<st.TINDA2.sold?'sell '+(st.TINDA2.sold-t.sold)+' more dishes first':'cook tastier food first (sarap '+st.TINDA2.sarap+')'});
  if(S.kain.b===1||S.kain.b===2||t.lv&&!S.kain.b)l.push({k:'kainan',p:'🍽️',t:'Magpatayo po ng kainan',en:'please build my place to eat',n:'Your place to eat in the bayan',sub:peso(KAINAN.p),hot,no:S.kain.b===1?'':S.kain.b?'already being built':'ask Kapitan Rey for a permit first'});
  l.push({k:'patayo',p:'🔨',t:'Magpatayo po',en:'please build',n:'Build or move things',sub:S.ipatayo?'he is building now':u?'next: '+u.n.toLowerCase()+', '+peso(u.p):'everything is built'});}
 return ayusin(l);};
// what you can do now first, and what needs you today before that. The grey ones wait at the end
const ayusin=l=>l.map(r=>r.no?{...r,hot:0}:r).map((r,i)=>[r,(r.no?2:r.hot?0:1)*100+i]).sort((a,b)=>a[1]-b[1]).map(q=>q[0]);
// Talk: help today, a lesson, a sentence, something to give
const KUM={k:'kumusta',p:'👋',t:'Kumusta po kayo?',en:'how are you?',n:'Ask how they are',sub:'something new each day'};
export const usapin=id=>{const S=st.S,l=[],f=st.person(id);if(id==='lola')return[{k:'salamat',p:'🙏',t:'Salamat po!',en:'thank you',n:'Say thank you',sub:'say it often and the word grows'},KUM];if(!f)return id==='isko'?[KUM,{k:'bato',p:'🪨',t:'Paano po ang batong daan?',en:'how do I make a stone path?',n:'How to make a stone path',sub:'you can do it yourself'}]:l;
 const q=st.tulongNgayon();if(q&&st.TULONG[q.k].who===id)l.push({k:'tulong',p:'🤝',t:'Opo, tutulong po ako.',en:'yes, I will help',n:'Help '+f.n+' today',sub:'until 2 pm',hot:1});
 l.push(KUM);if(st.lessonFor(id))l.push({k:'aral',p:'📖',t:'Turuan po ninyo ako.',en:'please teach me',n:'Learn a new phrase',sub:'one a day'});
 if(USAP[id]){const kulang=LESSON[id].length-(S.lesson[id]||0);l.push({k:'usap',p:'💬',t:'Usap po tayo.',en:'let us talk',n:'Talk: make a sentence',sub:pusoNg(id)<10?'+1 heart, once a day':'once a day',no:st.usapFor(id)?'':S.lang<0?'tell Lola how much Tagalog you know first':kulang>0?'learn '+ilan(kulang,'more phrase')+' first, one a day':S.usapDay[id]===st.today()?'you talked today, again tomorrow':'you had a lesson today, again tomorrow'});}
 const pasa=st.pasaKaya(id),hapunan=id==='nena'||id==='dong';
 l.push({k:'bigay',p:'🎁',t:'Para po sa inyo.',en:'this is for you',n:'Give something',sub:hapunan||S.gave[id]?'from your trip':'a dish or something from a trip',no:pasa||!hapunan&&!S.gave[id]?'':hapunan?'cook for '+f.n+' at a dinner at home':'you gave food today, again tomorrow'});
 return ayusin(l);};
const PANINDA={puring:'item:talong',ben:'item:bangus',tonyo:'item:baboy',nena:'item:s_kangkong',isko:'pala:parol'};
export const tulungan=({h,pic,btn,panel,close,after,tabs,hearBtn,sabiKo=()=>{},wholeHear,words})=>{
 const ngalan=id=>(FOLK[id]||TAO[id]).n,go=(a,b,fn)=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>{sfx('tap');fn();}},h('strong',{},a),h('small',{},b));
 return{
 // ---- version 128: the one menu for everyone. Name and hearts on top, what the next hearts bring, the greeting, then up to three
 // folder tabs: Services, Shop, Talk. T: {k,n,p,hot,laman()} for each tab, muli(k) opens another one
 menuTao({who,name,text,en,note,hint,id,tabs:T,tab,muli,sara}){
  const S=st.S,may=T.filter(Boolean),cur=may.find(q=>q.k===tab)||may[0],show=S.lang<1&&!!en,help=h('p.help',{role:'status'},show?en:''),{body,foot}=cur.laman(),labas=sara||(()=>{close();after();});
  const ano=en&&!show?h('div.anopo',{},btn('Ano po?',()=>{sabiKo('Ano po?');help.textContent=en;help.hidden=false;ano.remove();},'plain',{'aria-label':'Ano po? What was that?'}),hearBtn('Ano po?')):null;
  panel(name,[h('div.speech',{},who,h('div.line',{},words(text,help),wholeHear(text,true))),ano,help,note||null,
   may.length>1?h('div.tabs.bulsa.tatlo',{role:'tablist'},may.map(q=>h('button',{type:'button',role:'tab','aria-selected':String(q===cur),'aria-label':q.n+(q.hot?', something for you today':''),onclick:()=>{sfx('tap');muli(q.k);}},this.larawanNg(q.p,28),h('span',{},q.n),q.hot?h('b.pulatuldok',{'aria-hidden':'true'}):null))):null,
   body],{cls:'kausap',tabi:id?this.hearts(id):null,ilalim:hint?h('p.biyaya',{},hint):null,onclose:labas,foot});
 },
 larawanNg(p,n){const[k,x]=String(p||'💬').split(':'),c=k==='item'?A.icon(x):k==='puno'?A.tree(x,true):k==='pala'?PALA(x):k==='mukha'?A.FACE(x):emo(p||'💬');return c?pic(c,n/Math.max(c.width,c.height)):h('i',{'aria-hidden':'true',style:'font-size:var(--emo'+(n<24?1:n<44?2:3)+')'},p||'💬');},
 // one row for each thing you can say: a picture, plain English in big letters, and the Tagalog you say, with its speaker
 hilera(l,gawa){const una=l.find(r=>!r.no);
  return h('div.hilera',{},l.map(r=>h('div.sabihin'+(r===una?'.una':'')+(r.no?'.wala':''),{},h('button',{type:'button','aria-disabled':r.no?'true':null,onclick:()=>{if(r.no){sfx('no');return this.toast(r.bakit||r.no[0].toUpperCase()+r.no.slice(1)+'.');}sfx('tap');sabiKo(r.t);close();r.go?r.go():gawa(r.k);}},
   h('span.kuha',{},this.larawanNg(r.p,r===una?42:34)),h('span.what',{},h('strong',{},r.n),h('small',{},h('span.tl',{},'“'+r.t+'”'),r.sub&&!r.no?' · '+r.sub:''),r.no?h('small.dahil',{},r.no):null),r.hot?h('b.pulatuldok',{'aria-hidden':'true'}):null),hearBtn(r.t))));},
 // what a person says when you walk up
 batiNi(id){const S=st.S;
  if(id==='isko')return this.batiIsko();
  if(id==='dong')return S.map==='bayan'?{text:'[Sakay na!] Ready to go home?',en:'Hop on! Ready to go home?'}:{text:'[Sakay na!] Going to the [bayan?]',en:'Hop on! Going to the town?'};
  const f=st.person(id);return{text:greet(S.min).replace(', apo','')+(st.naipasa(1)&&S.name?' '+S.name+'!':'')+' '+(id==='rey'&&st.tapos('pan')?st.tapos('kort')?'Bread in the morning, basketball at night. I sleep very well now.':'The bakery is open again! I walk past it three times a day.':f.talk||(id==='liza'?'I come to see my nanay here. The baby likes the jeepney.':id==='ben'?'Bangus from this morning. Good for paksiw and sinigang.':''))};},
 // the menu of one person. sabi keeps the same greeting while you go from tab to tab
 menuNi(id,tab,sub,sabi){
  const S=st.S,f=st.person(id),q=sabi||this.batiNi(id),muli=(k,s)=>this.menuNi(id,k,s,q),A1=serbisyo(id),C=usapin(id),shop=['puring','ben','tonyo','nena','isko'].includes(id),hot=l=>l.some(r=>r.hot);
  const note=q.note||(f&&st.kaarawan()===id?h('p.new',{},'It is their birthday! A dish today is worth 2 more hearts.'):f&&id!=='dong'&&st.tampok()==='puso'?h('p.new',{},'Hearts day! A dish today is worth 2 more hearts.'):null);
  this.menuTao({who:pic(A.FACE(id),3,'face'),name:id==='lola'?'Lola':f?f.n:'Mang Isko',text:q.text,en:q.en,note,id:f?id:'',muli,tab,
   hint:id==='lola'?S.utos?'Finish her task: +3 seeds, +15 lakas':'She has a new task for you every morning':biyaya(id),
   tabs:[A1.length?{k:'serbisyo',n:'Services',p:A1[0].p,hot:hot(A1),laman:()=>({body:this.hilera(A1,k=>this.gawaNi(id,k,'serbisyo',q))})}:null,
    shop?{k:'tinda',n:'Shop',p:PANINDA[id],laman:()=>this.panindaNi(id,sub,s=>muli('tinda',s))}:null,
    C.length?{k:'usap',n:'Talk',p:'💬',hot:hot(C),laman:()=>({body:this.hilera(C,k=>this.gawaNi(id,k,'usap',q))})}:null]});
 },
 // the goods, inside the Shop tab
 panindaNi(id,sub,muli){
  const S=st.S,hanay=x=>h('div.hanay',{},x,this.pera());
  if(id==='isko')return{body:this.hilera([{k:'gumawa',p:'pala:parol',t:'Gumawa po ng palamuti',en:'please make a decoration',n:'Decorations for your farm',sub:'fences, lanterns, pots',go:()=>this.gumawa(()=>this.menuNi('isko','tinda'))}])};
  if(id==='nena'){sub=['seeds','kitchen','farm'].includes(sub)?sub:'seeds';const p=this.binhian(sub,()=>muli(sub));return{body:[hanay(tabs([['seeds','Seeds'],['kitchen','To cook'],['farm','Farm']],sub,muli)),p.grid],foot:p.foot};}
  const sells=id==='puring',sell=sells&&sub!=='buy',again=()=>muli(sell?'sell':'buy'),q=sell?this.bilihan(again):this.bilihinBayan(id,again);
  return{body:[hanay(sells?tabs([['sell','Sell'],['buy','Buy']],sell?'sell':'buy',muli):h('strong',{},id==='ben'?'Fresh fish':'Fresh meat')),sell?q.list:[sells?h('p.paki',{},'Vegetables that do not grow on your farm this season.'):null,q.grid]],
   foot:sell?q.foot:[q.foot,btn(S.tawad[id]?'10% off today':'Ask for a lower price',()=>S.tawad[id]?this.toast('You already have a discount today.'):this.tawad(id),S.tawad[id]?'plain.dim':'plain')]};
 },
 // what happens when you say it. Every screen comes back to the tab it was opened from
 gawaNi(id,k,tab,q){
  const S=st.S,back=()=>this.menuNi(id,tab,'',id==='lola'?q:undefined),G={
   hukay:()=>this.hukayDito(),isda:()=>this.isdaNiBen(),punla:()=>this.punlaan(),
   lupa:()=>this.usapLupa(),permiso:()=>this.permiso(back),kort:()=>this.sigla('kort',back),esk:()=>this.sigla('esk',back),bayan:()=>this.lago(back),
   iskolar:()=>this.iskolar(back),likha:()=>this.likha(),sungka:()=>{st.learn(['laro']);this.sungka();},surf:()=>this.sakayAlon(),
   sakay:()=>this.ride(S.map==='bayan'),idlip:()=>{const home=S.map==='bayan';st.ride();this.arriveAt(home);},
   tindahan:()=>this.tindaAlok(),palaki:()=>this.tindaPalaki(),kainan:()=>this.iskoKainan(),patayo:()=>this.pagandahin(back),
   bato:()=>this.speak({who:'isko',name:'Mang Isko',text:'[Kaya mo na iyan, apo!]',en:'You can do that yourself now, apo!',note:h('p.note',{},'On your farm, pick Palamuti on your belt, then Batong daan, and tap where the path should go: grass, a dirt path or a road. Each piece uses 1 bato (stone) from your bayong.'),reps:[{t:'Salamat po!',en:'thank you',w:['salamat'],go:back}]}),
   /* version 137: these two only closed the menu, so they looked broken. Now the task is handed in when it is ready, or named when it is not, and Lola answers a thank you */
   opo:()=>{const r=st.use(['opo']),u=S.utos;if(u){const[a,b]=st.utosDone();if(a>=b){this.grew(r);return u.k==='bring'?this.give():this.thanks();}}this.grew(r);after();if(u)this.toast('Today’s task: '+st.utosText().e);},turo:()=>this.aralan(back),
   salamat:()=>{const r=st.use(['salamat']);if(id!=='lola'){this.grew(r);return after();}this.speak({who:'lola',text:'[Walang anuman, apo!]',en:'You are welcome, dear!',reps:[{t:'Opo, Lola!',en:'yes, Lola!',w:['opo'],go:()=>{this.grew(r);after();}}]});},
   kumusta:()=>this.kumusta(id,back),tulong:()=>this.tawagTulong(true),aral:()=>this.teach(id,back),usap:()=>this.usapan(id,back),bigay:()=>S.gave[id]||id==='nena'||id==='dong'?this.pasalubong(id,back):this.bigay(id)};
  if(k==='iba')return this.bukidMo(back);G[k]();
 },
 // version 147: kumusta ngayon. They tell you one thing that fits today, you choose an answer, and they answer back
 kumusta(id,back){
  const q=st.kumusta(id),name=id==='lola'?'Lola':id==='isko'?'Mang Isko':ngalan(id),tapos=()=>{this.grew(q.hinog);back?back():after();};this.scene.saveT=.8;
  this.speak({who:id,name,text:q.tl,en:q.en,sara:tapos,reps:q.sagot.map(([s,t])=>({t:KUMUSTA_SAGOT[s][0],en:KUMUSTA_SAGOT[s][1],go:()=>this.speak({who:id,name,text:KUMUSTA_TUGON[t][0],en:KUMUSTA_TUGON[t][1],sara:tapos,reps:[{t:'Sige po!',en:'all right',go:tapos}]})}))});},
 // a neighbor is at the door, or you have found them again to say yes
 tawagTulong(ulit){
  const q=st.tulongNgayon();if(!q)return;const J=st.TULONG[q.k],m=st.tulongKulang(),una=!q.kita;st.tulongKita();if(una){sfx('door');this.scene.stop();this.scene.save();}
  this.speak({who:J.who,text:'['+PAKI[q.k][0]+']',en:PAKI[q.k][1],
   note:h('div',{},h('p.note',{},'Bring '+DALA[q.k]+'. It takes '+J.oras+' hours. +1 heart with everyone there.'),m?h('p.new',{},m+(ulit?'':' You can find '+ngalan(J.who)+' in the bayan until 2 pm.')):null),
   reps:[m?null:{t:S_T.oo[0],en:S_T.oo[1],go:()=>this.gawinTulong()},
    {t:S_T.mamaya[0],en:S_T.mamaya[1],plain:true,go:()=>{this.toast(ngalan(J.who)+' waits in the bayan until 2 pm.');after();}},
    {t:S_T.hindi[0],en:S_T.hindi[1],plain:true,go:()=>{st.tumanggi();this.scene.save();this.speak({who:J.who,text:'['+S_T.ayos[0]+']',en:S_T.ayos[1],reps:[{t:'Salamat po!',en:'thank you',go:after}]});}}].filter(Boolean)});
 },
 gawinTulong(){
  const q=st.tulongNgayon();if(!q)return;const k=q.k,J=st.TULONG[k],was={...st.S.hearts},m=st.tulongGawin();if(m){sfx('no');return this.toast(m);}sfx('fanfare');after();this.scene.save();
  panel(PAMAGAT[k],[pic(larawan(k),1.9,'buo'),h('p',{},GAWA[k]),this.premyo({puso:Object.fromEntries(J.may.map(w=>[w,(st.S.hearts[w]||0)-(was[w]||0)]))}),h('p.note',{},J.oras+' hours went by.')],{small:true,locked:true,foot:btn('OK',()=>this.speak({who:J.who,text:'['+S_T.salamat[0]+']',en:S_T.salamat[1],reps:[{t:PASA.anuman[0],en:PASA.anuman[1],go:after}]}))});
 },
 // on the screen of the one who asked
 pasaBtn(id,back,small){if(!st.pasaKaya(id))return null;const fn=()=>{close();this.pasalubong(id,back);};return small?h('button.btn.plain',{type:'button',onclick:()=>{sfx('tap');fn();}},PASA.alay[0]):go(PASA.alay[0],'give something you brought home',fn);},
 pasalubong(id,back,sel){
  const l=st.pasaList(),k=l.includes(sel)?sel:l[0],balik=()=>{after();if(back)back();};if(!st.pasaKaya(id))return balik();
  panel('Pasalubong for '+ngalan(id),[h('p',{},h('strong',{},'“Para po sa inyo.” '),'This is for you. What did you bring? One thing a day for each neighbor.'),this.luto(l,k,q=>this.pasalubong(id,back,q))],{small:true,onclose:balik,foot:this.kahera(st.info(k).name,st.info(k).stars,['From your trip. You have '+st.S.inv[k]+'.'],this.bilangan({act:this.gawin('Give 1','',()=>{const r=st.pasalubong(id,k);if(!r)return;sfx('goal');this.scene.save();after();close();
   const s=PASA[k]||(st.today()%2?PASA.iba:PASA.naalala);this.speak({who:id,text:'['+s[0]+']',en:s[1],note:this.premyo({puso:{[id]:r.gain}}),reps:[{t:PASA.anuman[0],en:PASA.anuman[1],go:balik}]});})}))});
 }};};
