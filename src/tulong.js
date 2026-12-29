// Screens from the testers' ideas: the list of three cards, easy to see, the helpers, decorations,
// food set aside for the feast, and making a Tagalog sentence. The rules are in state.js, the Tagalog in lang.js
import*as A from'./art.js';
import*as G from'./gusali.js';
import*as st from'./state.js';
import{BUWAN,DAYS}from'./petsa.js';
import{ITEMS,DISH,CROPS,GRUPO,GOALS}from'./data.js';
import{KATULONG,PROYEKTO}from'./pangarap.js';
import{TULONG,LISTA}from'./lang.js';
import{BUKSAN}from'./tahanan.js';
import{sfx}from'./audio.js';
import{HAY}from'./hayop.js';
// a picture for each kind of goal
const IKON={sold:()=>G.tanda('piso'),egg:()=>A.icon('itlog'),bayo:()=>A.icon('palay'),tree:()=>A.icon('mangga'),alaga:()=>A.HAYOP('pusa',0,true),kal:()=>A.KAL(0,true),araro:()=>A.KAL(0,true),upa:()=>A.FACE('totoy'),utos:()=>A.FACE('lola'),ripe:()=>A.icon('binhi'),tipon:()=>A.icon('kawayan'),ligaw:()=>HAY.unggoy(0),palamuti:()=>G.PALA('paso'),kalendaryo:()=>G.PADER(),gawa:()=>A.icon('maso'),
 rice:()=>A.icon('kanin'),cook:()=>A.plate('sinangag'),dinner:()=>A.plate('tinola'),dishes:()=>A.plate('adobo'),fiesta:()=>G.tanda('flag'),banga:()=>G.tanda('banga'),bukas:()=>G.tanda('banga'),tabi:()=>A.plate('lechon'),
 sakay:()=>A.FACE('dong'),palengke:()=>A.FACE('puring'),isda:()=>A.icon('tilapia'),kilala:()=>A.FACE('rey'),laro:()=>A.FACE('andres'),usap:()=>A.FACE('joy'),ambag:()=>A.icon('pandesal'),proy:()=>A.icon('pandesal'),alon:()=>A.icon('kabibe'),sunod:()=>A.FACE('kai'),uri:()=>A.icon('hito'),likha:()=>G.PALA('parol'),kwento:()=>A.FACE('liza'),salo:()=>A.plate('lechon')};
export const tulong=({h,pic,btn,panel,close,after,keepScroll,peso,gold,words,hearNa})=>{
 const fit=(c,n)=>pic(c,n/Math.max(c.width,c.height)),sabi=(id,t)=>h('div.handa',{},pic(A.FACE(id),2.4,'face'),h('p',{},t));
 return{
 // ---- Lola's list: three cards, do them in any order
 listahan(back,msg){
  const S=st.S,l=st.kard(),una=l.some(q=>q.k===S.una)?S.una:l[0]?.k,again=m=>keepScroll(()=>this.listahan(back,m)),out=back||close;
  if(S.goal<6)return panel('Listahan ni Lola',[sabi('lola','First the small things, apo. Then you choose.'),h('p',{},h('strong.red',{},'Now: '),st.malaya()?'Your time. Look around, and be home for hapunan at 5 pm. Then sleep.':st.maikli(GOALS[S.goal])),h('p.note',{},(6-S.goal)+' more and Lola opens her whole list.')],{small:true,onclose:out,foot:btn('Got it',out)});
  panel('Listahan ni Lola',[sabi('lola',msg||(l.length?LISTA.una:'You did everything I wrote down, apo. I have no more paper!')),
   h('div.kards',{},l.map(q=>{const on=q.k===una,n=GRUPO[q.k],go=BUKSAN[q.g[1]],t=st.maikli(q.g);return h('div.kard'+(on?'.on':''),{},
    h('button.kardo',{type:'button','aria-pressed':String(on),'aria-label':n[0]+', '+n[1]+': '+t+', '+q.n+' of '+q.g[2],onclick:()=>{sfx('tap');S.una=q.k;this.hud();this.scene.save();again();}},h('span.kuha',{},fit(IKON[q.g[1]](),44)),h('span.what',{},h('span',{},n[0]+' · '+n[1]),h('strong',{},t),h('span.antas',{},h('i',{style:'width:'+q.n/q.g[2]*100+'%'}))),h('b',{},q.n+'/'+q.g[2])),
    go||q.iba?h('div.pili',{},go?btn('Open',()=>{close();this[go]();},'plain',{'aria-label':'Open the place for: '+t}):null,q.iba?btn('Swap',()=>{st.palit(q.k);this.hud();this.scene.save();again(LISTA.palit);},'plain',{'aria-label':'Swap this card for another one: '+t}):null):null);})),
   l.length?h('p.note.keep',{},st.pahingaLista()?'That is 3 done today. Keep going if you like: Lola adds it up tomorrow.':'Tap a card to keep it first in the bell. Each one you finish gives ₱'+st.gantimpala()+', up to 3 a day.'):null],
   {side:h('span',{},st.ilanTapos()+' of '+GOALS.length),onclose:out,foot:btn('Got it',out)});
 },
 // ---- easy to see. Kept with the farm, and you can turn it on from the title too
 hitsura(){const c=document.documentElement.classList;c.toggle('malaki',!!st.S.malaki);c.toggle('maikli',!!st.S.maikli);},
 makita(back){
  const S=st.S,sw=(k,t,e)=>h('button.btn.dalawa.sw'+(S[k]?'':'.plain'),{type:'button',role:'switch','aria-checked':String(!!S[k]),onclick:()=>{sfx('tap');S[k]=!S[k];this.hitsura();this.scene.save();this.makita(back);}},h('span',{},t,h('small',{},e)),h('b',{},S[k]?'on ✓':'off'));
  panel('Easy to see',[h('div.menu',{},sw('malaki','Big letters','all words are larger'),sw('tanda','Signs on plants','see what is ripe or dry'),sw('maikli','Fewer words','short goals, no small notes')),
   h('div.tanim',{role:'img','aria-label':'Two ripe plants and two dry ones'},[['kamatis',3,'ok'],['talong',1,'uhaw'],['sitaw',3,'ok'],['labanos',1,'uhaw']].map(([k,s,g])=>h('div',{},S.tanda?pic(G.SENYAS(g),2):null,pic(A.cropArt(k,s),2)))),
   h('p',{},S.tanda?'A check means ripe: pick it. A drop means dry: water it.':'Two of these are ripe and two are dry. With signs you can tell right away.')],{small:true,onclose:back,foot:btn('Got it',back)});
 },
 // ---- hiring for a month: a short chat with Totoy and Nene at the plaza. The rules are in state.js
 buwanan(){
  const ids=Object.keys(KATULONG),libre=ids.filter(id=>!st.natitiraBuwan(id));
  if(!libre.length)return this.say('Totoy and Nene are already working on your farm this month.');
  this.menuTao({who:pic(A.FACE(libre[0]),3,'face'),name:libre.map(id=>KATULONG[id].n).join(' at '),text:'[Magandang araw po! Naghahanap po kami ng trabaho.]',en:'Good day! We are looking for work.',muli:()=>this.buwanan(),
   note:h('p.note',{},'Hire for a whole month ('+DAYS+' days), and they work on your farm every day.'),
   tabs:[{k:'serbisyo',n:'Services',laman:()=>({body:this.hilera(libre.map(id=>({p:'mukha:'+id,t:'Si '+KATULONG[id].n+'.',n:'Hire '+KATULONG[id].n+' for a month',sub:(id==='totoy'?'waters every dry plant':'picks every ripe one')+', '+peso(st.presyoBuwan(id)),go:()=>this.isangBuwan(id)})))})}]});
 },
 isangBuwan(id){
  const q=KATULONG[id],p=st.presyoBuwan(id);
  this.speak({who:id,name:q.n,text:'[Isang buwan po? Opo, kaya ko po!]',en:'A whole month? Yes, I can!',
   note:h('p.note',{},h('strong',{},peso(p)+' for '+DAYS+' days. '),(id==='totoy'?'Totoy waters every dry plant.':'Nene picks every ripe one.')+' The pay grows as your farm grows. You have '+peso(st.S.gold)+'.'),
   reps:[{t:'Sige, isang buwan.',en:'all right, one month',go:()=>{const m=st.upaBuwan(id);if(m){sfx('no');after();return this.toast(m);}sfx('coin');this.scene.sila?.[id]?.setVisible(false);after();this.scene.save();
     this.speak({who:id,name:q.n,text:'[Salamat po! Pupunta na po ako sa bukid.]',en:'Thank you! I am going to your farm now.',reps:[{t:'Sige, ingat.',en:'all right, take care',go:after}]});}},{t:'Sa susunod na.',en:'next time',go:()=>this.buwanan()}]});
 },
 // ---- the two helpers
 katulong(){
  const S=st.S,ids=Object.keys(KATULONG),t=TULONG[ids.some(st.upahan)?'ako':'alok'],help=h('p.help',{role:'status'},t[1]),out=()=>{close();after();};
  panel('Katulong: a helper',[h('div.handa',{},pic(A.person(A.WHO.totoy,'d'),2),pic(A.person(A.WHO.nene,'d'),2),h('div.line',{},words(t[0],help),hearNa(t[0].replace(/[[\]]/g,'')))),help,
   h('p',{},'They help in the field for one day. You pay their baon, which is pocket money.'),
   h('ul.rows',{},ids.map(id=>{const q=KATULONG[id],n=st.gawain(id).length,up=st.upahan(id),ok=n>0&&S.gold>=q.p;return h('li',{},h('div.what',{},h('strong',{},q.n+' '+q.g,h('em',{},' '+peso(q.p))),h('span',{},up?(n?n+' to go':'All done for now'):id==='totoy'?(n?n+(n>1?' dry plants':' dry plant')+' now':'no dry plants now'):n?n+' ripe now, for your bag':'nothing is ripe now')),
     up?h('span.ok',{},st.natitiraBuwan(id)?'Month ✓ '+st.natitiraBuwan(id)+(st.natitiraBuwan(id)>1?' days':' day'):'Helping ✓'):btn('Hire',()=>{const m=st.upa(id);if(m){sfx('no');return this.toast(m);}sfx('coin');after();this.scene.save();this.katulong();this.toast(q.n+': Ako na po! Let me do it!');},ok?'':'plain.dim',{'aria-label':'Hire '+q.n+' for '+peso(q.p)}));})),
   h('p.note',{},'They use none of your lakas. If you go home or ride to the bayan, they finish without you. Tomorrow you choose again.')],{small:true,side:gold(),onclose:out,foot:btn('Got it',out)});
 },
 // ---- para sa salu-salo: what to do next for each food
 pahiwatig(k){
  const S=st.S,ilan=f=>{for(let i=0;i<12;i++)if(f(BUWAN[(S.buwan+i)%12][2]))return i;};
  if(DISH[k]&&!st.recipe(k).open){const n=Math.max(1,DISH[k].after-st.cooked());return'Cook '+n+' more new '+(n>1?'dishes':'dish')+' to learn it.';}
  if(k==='kanin')return'One palay makes 4. Cook it at the kalan.';
  if(k==='mangga'){const n=ilan(s=>s===1);return n?'Ripe on the tree in Marso, '+(n>1?n+' months':'1 month')+' from now. Aling Puring sells it now.':'Ripe now! Shake the mangga tree every day.';}
  if(k==='palay')return CROPS.palay.in.includes(S.season)?'Grows now. Plant it before '+BUWAN[(S.buwan+ilan(s=>s===1))%12][0]+'.':'Grows again in Hunyo. Aling Puring sells it now.';
  if(k==='lechon')return'Order the pig from Aling Nena, start before noon.';
  return S.season===1?'Aling Puring sells labanos and gabi now.':'Labanos and gabi for it grow now.';
 },
 handaan(again){
  const S=st.S,need=PROYEKTO.salo.need,ready=st.handaNa(),open=st.bukasNa('salo'),name=k=>DISH[k]?DISH[k].n:ITEMS[k][0],here=S.map==='bayan';
  return[h('h3',{},'Set aside for the feast: '+Math.min(3,ready)+' of 3'),h('p',{},'Any 3 of these 5. What you set aside is safe. It will not be sold, eaten or cooked by accident.'),
   h('ul.rows',{},need.map(([k,n],i)=>{const left=st.kulang(i),can=Math.min(left,st.dala(k)),nm=name(k);return h('li',{},h('span.kuha',{},DISH[k]?fit(A.plate(k),42):pic(A.icon(k),2)),h('div.what',{},h('strong',{},nm+' ',h('em',{},(n-left)+'/'+n)),left?h('span',{},this.pahiwatig(k)):h('span.ok',{},'Ready for the table ✓')),
    can||st.nakatabi(k)?h('div.pili',{},can?btn('Save '+can,()=>{st.itabi(i);sfx('pick');after();this.toast(st.kulang(i)?'Saved. '+st.kulang(i)+' more to go.':nm+' is ready for the table!');again();},'',{'aria-label':'Set aside '+can+' '+nm.toLowerCase()}):null,st.nakatabi(k)?btn('Take back',()=>{st.ibalik(i);after();again();},'plain',{'aria-label':'Take back the '+nm.toLowerCase()}):null):null);})),
   ready<3?null:[open?this.tawagNiLola():null,btn(!open?'Next: open the 3 places in town':here?'Call everyone to the table':'Ride to the bayan to call them',()=>{if(!open){sfx('no');return this.toast('The food is ready! First open the bakery, the school and the court.');}if(!here){sfx('no');return this.toast('Everything is ready! Ride the jeepney and call them in the bayan.');}
     if(!st.tawagin())return;after();document.getElementById('toast').hidden=true;this.salusalo(true);},open&&here?'big':'plain.dim')]];
 },
 tawagNiLola(){const help=h('p.help',{role:'status'},LISTA.tawag[1]);return[h('div.handa',{},pic(A.FACE('lola'),2.4,'face'),h('div.line',{},words(LISTA.tawag[0],help),hearNa(LISTA.tawag[0].replace(/[[\]]/g,'')))),help];},
 // ---- make the sentence: tap the words in order. What is right stays, a wrong word costs nothing
 usapan(id,then){
  const u=st.usapFor(id);if(!u)return then();const S=st.S,f=st.person(id);let got=[],bad=false,show=!st.usapUlit(id)&&S.lang<2,done=null;
  // version 149: mixed up fresh each time the screen opens (once, so the words do not jump while you tap), and never already in a right order
  const ord=st.haloUsap(u);
  const draw=()=>{
   const help=h('p.help',{role:'status'},show||done?u.e:'Tap a word to see what it means.'),ans=got.map(i=>u.s[i][0]).join(' ');
   panel(f.n,[h('div.speech',{},pic(A.FACE(id),3,'face'),h('div.line',{},words('['+u.l+']',help),hearNa(u.l))),help,
    h('div.sagutan'+(done?'.ok':bad?'.mali':''),{role:'status'},done?ans+'.':ans?ans+' ...':bad?'Almost. Try a different word first.':'Tap the words in order'),
    h('p.ibig',{},bad&&ans?'Almost. Try a different word next.':'Say: '+u.m),
    done?h('div.served',{},this.hearts(id),h('div.line',{},words(LISTA.tama,help),hearNa(LISTA.tama.replace(/[[\]]/g,''),true)),done.gain?this.premyo({puso:{[id]:done.gain}}):h('p.new',{},'You are already as close as can be.')):h('div.salita',{},ord.map(i=>{const on=got.includes(i);return h('button'+(on?'.on':''),{type:'button',disabled:on,onclick:()=>{
      if(!st.tamaBa(u,[...got,i])){sfx('no');bad=true;return draw();}
      bad=false;got=[...got,i];sfx('pick');if(got.length===u.s.length){done=st.nausap(id);sfx('goal');after();}draw();if(done)this.grew(done.ripe);}},h('span',{},u.s[i][0].replace(/,$/,'')),h('small',{},show?u.s[i][1]:'?'));}))],
    {small:true,onclose:then,foot:done?btn('Salamat po!',then):[btn(show?'Hide the English':'Show the English',()=>{show=!show;draw();},'plain'),btn('Later',then,'plain')]}).classList.add('low');};
  draw();
 }};};
