// Screens for orders, the list of what people asked for, and the kainan in the bayan. The rules are in kainan.js
import{A}from'./pintamenu.js';
import*as st from'./state.js';
import*as K from'./kainan.js';
import{DISH,ITEMS}from'./data.js';
import{sfx}from'./audio.js';
import{tagpo,kainSimula,kainWakas}from'./bungad.js';
const maliit=d=>DISH[d].n.toLowerCase();
export const PABILI=d=>'Pabili po ng '+maliit(d)+'.';
// version 125: the order as words to tap. Which dish it is, is the puzzle: its name stays plain until a pick was judged
export const PABILI_W=(d,hatol)=>hatol?'['+PABILI(d)+']':'[Pabili po ng] '+maliit(d)+'.';
export const kainanUI=({h,pic,item,btn,stars,panel,close,after,keepScroll,peso,gold,hearNa,words})=>{
 const sabi=(id,t)=>h('div.handa',{},pic(A.FACE(id),2.4,'face'),h('p',{},'“'+t+'”'));
 const tik=(on,t)=>h('li',{},h('span'+(on?'.ok':''),{},(on?'✓ ':'· ')+t));
 const itago=sc=>{after();sc.save();sc.tindaAyos?.();};
 let kumain=null,linya=null;const sino=()=>({tao:st.S.kain.pila.map(q=>q.id),ulam:st.S.kain.menu.filter(Boolean).map(q=>A.plate(st.info(q[0]).pl))});
 return{
 // ---- orders for tomorrow and party orders
 bilin(back,sel=0){
  const S=st.S,out=back||close,again=i=>keepScroll(()=>this.bilin(back,i)),kailan=d=>{const n=d-st.today();return n<1?'for today':n===1?'for bukas (tomorrow)':'in '+n+' days';},kulang=o=>Object.keys(o.need).reduce((s,d)=>s+K.kulangSaBilin(o,d),0),ngalan=o=>st.person(o.id).n;
  sel=Math.min(sel,S.bilin.length-1);const o=S.bilin[sel],may=o&&Object.keys(o.need).some(d=>K.kulangSaBilin(o,d)>0&&K.meron(d)>0);
  panel('Mga order',[sabi('lola',S.bilin.length?'May nagpabilin, apo. Somebody left an order. Bring me the food and I will hand it over.':K.mayBilin()?'No orders just now. Walang order. I write new ones down in the morning.':'When your tindahan is bigger, neighbors will leave orders with me.'),
   S.bilin.length?h('div.laman.benta.tinda',{},S.bilin.map((o,i)=>this.selda({k:'order'+i,img:pic(A.FACE(o.id),1.8,'face'),n:ngalan(o),b:kulang(o),on:i===sel,em:peso(K.bayad(o)),aria:'Order from '+ngalan(o)+', '+kulang(o)+' still to bring',go:()=>{sfx('tap');again(i);}}))):null,
   h('p.note',{},'An order pays 20% more than the star price, a party 30% more. A late order costs you nothing.'),btn('Hinahanap: what people asked for',()=>this.hinahanap(()=>this.bilin(back)),'plain')],
   {side:gold(),onclose:out,foot:o?this.kahera(ngalan(o)+(o.party?': handaan (party)':''),0,[(o.party?'For '+K.OKASYON[o.party-1]+', ':'')+kailan(o.due)+'. About '+peso(K.bayad(o))+'.',
     ...Object.entries(o.need).map(([d,q])=>DISH[d].n+': '+(q-K.kulangSaBilin(o,d))+' of '+q+' in. You have '+K.meron(d)+'.')],
     this.bilangan({act:this.gawin('Ibigay','(give)',()=>{const n=ngalan(o),r=K.ibigay(sel);if(!r){sfx('no');return this.toast('No '+Object.keys(o.need).map(maliit).join(' or ')+' in your bayong yet.');}sfx(r.tapos?'coin':'good');itago(this.scene);again(r.tapos?0:sel);if(r.tapos)this.abot('Salamat po!',{piso:r.g,puso:{[o.id]:r.puso}});else this.toast('Lola keeps '+r.n+' for '+n+'.');},!may)})):btn('Close',out,'plain')});
 },
 // ---- what people asked for, and what to plant, catch or pick for it
 hinahanap(back){
  const l=K.hinahanap(),out=back||close;
  panel('Hinahanap ng tao',[h('p.note',{},'What people asked for, and what to get for it.'),
   l.ulam.length?h('ul.rows',{},l.ulam.map(q=>h('li',{},item('d_'+q.dish+'_2'),h('div.what',{},h('strong',{},DISH[q.dish].n+' ×'+q.n),h('span',{},'Asked by '+q.sino.join(', ')+'.'),h('span'+(q.meron>=q.n?'.ok':''),{},q.meron>=q.n?'✓ You have enough cooked.':'You have '+q.meron+' cooked.'))))):h('p.empty',{},'Nobody has asked for anything yet.'),
   l.kuha.length?[h('h3',{},'What you need to cook them'),h('ul.rows',{},l.kuha.map(q=>h('li',{},item(q.k),h('div.what',{},h('strong',{},q.kulang?q.saan[0]+' ('+q.saan[1].toLowerCase()+'): '+ITEMS[q.k][0]+' ×'+q.kulang:'✓ '+ITEMS[q.k][0]+': you have enough'),h('span',{},'Need '+q.n+', you have '+q.meron+'. For '+[...new Set(q.para)].join(', ')+'.'),q.kulang?h('span',{},q.saan[2]):null))))]:null],
   {onclose:out,foot:btn(back?'Back':'Got it',out,back?'plain':'')});
 },
 // ---- Kapitan Rey's permit
 permiso(back){
  const S=st.S,t=S.tinda,P=K.KAINAN,sr=st.sarap(),ok=K.kayaNa(),kuha=n=>{const e=K.permiso(n);if(e){sfx('no');return this.toast(e);}sfx('goal');itago(this.scene);close();this.say('Heto na ang permiso mo. Si Mang Isko ang magtatayo.','rey');};
  panel('Permiso: a place to eat',[sabi('rey',ok?'Masarap daw ang luto mo! Kainan o kapihan? I will write it on the paper.':'A place to eat in the bayan? Sell well at home first, and let me taste your cooking.'),
   h('ul.plain',{},tik(t.sold>=P.sold,'Sell '+P.sold+' at your tindahan ('+t.sold+' so far)'),tik(sr>=P.sarap,'Sarap '+P.sarap+' or more (now '+(sr||'—')+')'),tik((S.hearts.rey||0)>=P.puso,P.puso+' hearts with Kapitan Rey ('+(S.hearts.rey||0)+' now)'),tik(S.gold>=P.permit,'The permit costs '+peso(P.permit)))],
   {side:gold(),onclose:back||close,foot:ok?[btn('Kainan · '+peso(P.permit),()=>kuha('Kainan'),S.gold>=P.permit?'':'plain.dim'),btn('Kapihan · '+peso(P.permit),()=>kuha('Kapihan'),S.gold>=P.permit?'plain':'plain.dim')]:btn('Got it',back||close)});
 },
 // ---- Mang Isko builds it
 iskoKainan(){
  const S=st.S,P=K.KAINAN,ngalan=K.pangalan().toLowerCase(),may=S.gold>=P.p&&st.has('kahoy',P.kahoy)&&st.has('bato',P.bato);
  panel('Magpatayo ng '+ngalan,[sabi('isko','A counter, a roof and your name on the sign, at the foot of the market. Bukas, tapos na: ready tomorrow.'),
   h('ul.plain',{},tik(S.gold>=P.p,peso(P.p)),tik(st.has('kahoy',P.kahoy),P.kahoy+' kahoy (you have '+(S.inv.kahoy||0)+')'),tik(st.has('bato',P.bato),P.bato+' bato (you have '+(S.inv.bato||0)+')'))],
   {side:gold(),onclose:close,foot:btn('Build it · '+peso(P.p),()=>{const e=K.patayo();if(e){sfx('no');return this.toast(e);}sfx('coin');itago(this.scene);close();this.say('Sige! Bukas, tapos na ang '+ngalan+' mo.','isko');},may?'':'plain.dim')});
 },
 // ---- the kainan: a menu of three, and the tin
 kainan(lagay=-1,pili=-1,ano='',n=99){
  const S=st.S,k=S.kain,P=K.KAINAN,ngalan=K.pangalan(),again=(a=-1,b=-1,c='',m=99)=>keepScroll(()=>this.kainan(a,b,c,m));
  if(k.b<2)return;if(k.b===2)return this.say('Ginagawa pa namin. Still building, apo. Come tomorrow.','isko');
  if(k.pila.length)return this.tanghalian();K.benta();
  const laman=Object.keys(S.inv).filter(q=>q.startsWith('d_')&&S.inv[q]>0&&!k.menu.some(m=>m&&m[0]===q)).sort((a,b)=>st.info(b).p-st.info(a).p);
  const ilagay=(i,q,m)=>{const n=K.ilagaySaMenu(i,q,m);if(!n)return;sfx('good');itago(this.scene);this.toast(n+' '+st.info(q).name+' on the menu.');again();};
  const cell=(q,i)=>{if(!q)return h('button.cell.wala',{type:'button','aria-pressed':String(lagay===i),'aria-label':'Menu place '+(i+1)+', tap to fill',onclick:()=>{sfx('tap');again(lagay===i?-1:i);}},h('span',{},'+'),h('span',{},'Empty'),h('em',{},'tap to fill'));
   const f=st.info(q[0]);return h('button.cell',{type:'button','aria-pressed':String(pili===i),'aria-label':f.name+', '+f.stars+' stars, '+q[1]+' left, '+peso(K.presyo(q[0]))+' each',onclick:()=>{sfx('tap');again(-1,pili===i?-1:i);}},h('b',{},String(q[1])),item(q[0]),h('span',{},f.name),stars(f.stars),h('em',{},peso(K.presyo(q[0]))));};
  const q=pili>=0&&k.menu[pili],may=K.tanghaliNote(),pumili=lagay>=0&&!k.menu[lagay];if(!laman.includes(ano))ano=laman[0]||'';
  const x=q?q[0]:pumili?ano:'',f=x&&st.info(x),dami=x?Math.min(P.max-(q?q[1]:0),S.inv[x]||0):0,ilan=Math.max(1,Math.min(n,dami));
  const tala=h('p.note',{},'Your menu: 3 dishes, up to '+P.max+' of each. It sells by itself from 10:30 to 5 pm, for up to '+peso(P.abot)+' a plate. At lunch, people pay the full price and tip.'+(k.sold?' Sold in all: '+k.sold+'.':''));
  panel(ngalan,[h('div.laman.benta.tinda',{},k.menu.map(cell)),
   pumili?[h('h3',{},'Put on the menu'),laman.length?this.luto(laman,ano,y=>this.kainan(lagay,-1,y),{em:y=>peso(K.presyo(y))}):h('p.empty',{},'No other cooked dishes in your bayong.')]:null,
   btn(may||'Tanghalian: serve lunch',()=>{if(may){sfx('no');return this.toast(may);}K.simulan();sfx('good');this.scene.save();kumain=sino();tagpo({h,panel},'simula',{n:'Tanghalian: lunch',t:'Bukas na! We are open',s:'You set out the food, and people line up.'},(g,p,T)=>kainSimula(g,p,T,kumain),()=>this.tanghalian());},may?'plain.dim':'big'),
   btn('Orders and what people asked for',()=>this.bilin(()=>this.kainan()),'plain'),tala],
   {side:gold(),onclose:close,foot:f?this.kahera(f.name,f.stars,[(q?q[1]+' on the menu. ':'')+(f.p>P.abot?'Sells by itself for '+peso(P.abot)+'; worth '+peso(f.p)+' at lunch.':peso(f.p)+' each.')+(q?dami<1?q[1]>=P.max?' The place is full.':' You have no more with you.':'':' Up to '+P.max+' in a place.')],
     this.bilangan({n:ilan,top:Math.max(1,dami),num:m=>{sfx('tap');again(lagay,pili,ano,m);},quick:q?btn('Take back',()=>{K.alisinSaMenu(pili);sfx('tap');itago(this.scene);again();},'plain'):null,
      act:n=>q?this.gawin('Add '+n,'',()=>dami<1?sfx('no'):ilagay(pili,x,n),dami<1):this.gawin('Put '+n,'on the menu',()=>ilagay(lagay,x,n))})):
    k.kita?btn('Kunin ang kita · '+peso(k.kita),()=>{const g=K.kunin();if(!g)return;sfx('coin');itago(this.scene);this.abot('Kinuha mo ang kita.',{piso:g});again();}):btn('Close',close,'plain')});
 },
 // ---- lunchtime: they order in Tagalog, you pick the dish. A wrong pick only makes them say it again, with English
 tanghalian(sel=''){
  const S=st.S,k=S.kain,c=k.pila[0];if(!c)return this.kainan();
  const t=PABILI(c.dish),n=st.person(c.id).n,hain=(d,key)=>{const r=K.ihain(d,key);if(!r)return;if(!r.ok){sfx('no');return keepScroll(()=>this.tanghalian(sel));}
    sfx(r.wala?'tap':'coin');after();this.scene.save();if(r.wala)this.toast(n+': “Sige po, sa susunod na lang.”');else this.abot(n+': “Salamat po! Ang sarap!”',{piso:r.p,iba:[r.tip?['piso','+'+peso(r.tip)+' tip']:null]});
    if(k.pila.length)return this.tanghalian();tagpo({h,panel},'wakas',{n:'Tanghalian: lunch',t:'Tapos na ang tanghalian',s:'Everyone has eaten. Salamat po!'},(g,p,T)=>kainWakas(g,p,T,kumain||{tao:[c.id],ulam:[]}),()=>this.kainan());};
  const L=k.menu.filter(Boolean),s=L.find(q=>q[0]===sel)||L[0],F=s&&st.info(s[0]);
  // the same line is kept while you look at the dishes, so a word you tapped stays in English
  const susi=[c.id,c.dish,k.pila.length,!!k.mali].join();if(sel===''||linya?.susi!==susi){const e=h('p.help',{role:'status'},k.mali?'Please, may I have '+maliit(c.dish)+'? Try again.':st.S.lang<2?'Pabili po ng … = may I buy …, please.':'Tap a word to see what it means.');
   linya={susi,l:[h('div.line',{'aria-live':'polite'},words(PABILI_W(c.dish,!!k.mali),e),hearNa(t,!k.mali)),e]};}
  panel('Tanghalian: lunch',[h('div.handa',{},pic(A.FACE(c.id),3,'face'),h('div',{},h('strong',{},n),linya.l)),
   h('p.note',{},k.pila.length+(k.pila.length>1?' people':' person')+' waiting. Give them what they ask for.'),
   h('div.laman.benta.tinda',{},L.map(q=>{const f=st.info(q[0]);return this.selda({k:q[0],n:f.name,b:q[1],star:f.stars,on:q===s,aria:f.name+', '+q[1]+' left',go:()=>{sfx('tap');keepScroll(()=>this.tanghalian(q[0]));}});}))],
   {side:gold(),onclose:close,foot:this.kahera(F?F.name:'Nothing left',F?.stars,[F?DISH[F.dish].eng:'The menu is empty.'],this.bilangan({quick:btn(['Wala na po, pasensya na.',h('small',{style:'display:block'},'sorry, there is none')],()=>hain(''),'plain'),act:F?this.gawin('Serve 1','',()=>hain(F.dish,s[0])):null}))});
 }
};};
