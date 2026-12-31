// Version 91: late in the game. A child you send to school each month writes back in Tagalog,
// and the town gains new places with your help. The rules are in state.js; the pictures are in bayan.js
import*as A from'./art.js';
import*as B from'./bayan.js';
import*as st from'./state.js';
import{sfx}from'./audio.js';
// the letters: short, in the words a child would use. [Tagalog, English]
export const SULAT=[
 [['Salamat po sa tulong ninyo.','Thank you for your help.'],['May bago na akong kuwaderno at lapis.','I have a new notebook and pencil now.'],['Mag-aaral po ako nang mabuti.','I will study hard.']],
 [['Natuto po akong magbasa ngayong buwan.','I learned to read this month.'],['Binasa ko ang isang kuwento kay Nanay.','I read a story to Mother.'],['Natuwa po siya.','She was happy.']],
 [['Mataas po ang marka ko sa Matematika.','My grade in Math is high.'],['Sabi ni Teacher Joy, magaling daw ako.','Teacher Joy said I am good at it.'],['Salamat po ulit.','Thank you again.']],
 [['Nagtanim po kami ng kangkong sa paaralan.','We planted kangkong at school.'],['Ako po ang nagdidilig tuwing umaga.','I am the one who waters it every morning.'],['Malaki na po ang mga halaman.','The plants are big now.']],
 [['Gusto ko pong maging guro paglaki ko.','I want to be a teacher when I grow up.'],['Tuturuan ko rin ang ibang bata.','I will teach other children too.'],['Kayo po ang nagturo sa akin nito.','You are the one who taught me this.']],
 [['Malapit na po ang pista.','The fiesta is near.'],['Sana po ay makita ko kayo sa plasa.','I hope to see you at the plaza.'],['Ingat po kayo palagi.','Take care always.']]];
const larawan={silungan:()=>B.SILUNGAN(),sorbetes:()=>B.SORBETES(),aklatan:()=>B.AKLATAN()};
export const lago=({h,pic,btn,panel,close,after,peso})=>{
 const hilera=(p,a,b,r)=>h('li',{},p,h('div.what',{},h('strong',{},a),h('span',{},b)),r);
 return{
 // Kapitan Rey: what the town could still use
 lago(back){
  const S=st.S,again=()=>this.lago(back);
  panel('Paglago ng bayan',[h('p.note',{},'The town grows. Each place is a gift from you to everyone, and it stays.'),
   h('ul.rows',{},Object.keys(st.PONDO).map(k=>{const p=st.PONDO[k],may=st.mayPondo(k),m=st.pondoNote(k);return hilera(pic(larawan[k](),k==='sorbetes'?1.4:.9),p.n+': '+p.e,may?'It stands in the bayan. Salamat!':p.s+' '+peso(p.p)+'.',may?h('span.ok',{},'✓'):btn('Give',()=>{
    if(m){sfx('no');return this.toast(m);}const r=st.pondoBayad(k);if(!r)return;after();this.scene.save();const q=this.scene.p;this.scene.enter('bayan',q.x,q.y,'u');sfx('goal');
    panel(p.n+': built!',h('div.served',{},pic(larawan[k](),k==='sorbetes'?3:2),h('p',{},'“'+p.ok+'”'),h('p.new',{},p.g),this.premyo({puso:r.dagdag})),{small:true,foot:btn('Walang anuman po!',()=>{close();after();})});},m?'plain.dim':'',{'aria-label':'Give '+peso(p.p)+' for the '+p.e}));}))],
   {side:h('span.gold',{},peso(S.gold)),onclose:back||close,foot:back?btn('Back',back,'plain'):null});
 },
 // Teacher Joy: send one child to school each month
 iskolar(back){
  const S=st.S,q=S.iskolar||{n:0,sulat:[]},m=st.iskolarNote(),again=()=>this.iskolar(back);if(q.bago){q.bago=0;}
  panel('Iskolar ng bayan',[h('div.speech',{},pic(A.FACE('joy'),3,'face'),h('div.line',{},'Some children here cannot pay for school. '+peso(st.ISKOLAR.p)+' keeps one of them in class for a month, and they will write to you.')),
   h('p.new',{},q.n?'You have sent '+q.n+(q.n>1?' children':' child')+' to school.':'One child each month.'),q.hintay?h('p.note',{},'A letter from '+st.ISKOLAR.bata[q.hintay[0]]+' will come tomorrow morning.'):null,
   q.sulat.length?h('h3',{},'Mga sulat: letters'):null,q.sulat.length?this.mgaSulat(again):null],
   {side:h('span.gold',{},peso(S.gold)),onclose:back||close,foot:btn(m&&st.iskolarBukas()&&S.gold>=st.ISKOLAR.p?'Done for this month':'Pag-aralin · '+peso(st.ISKOLAR.p),()=>{if(m){sfx('no');return this.toast(m);}const r=st.iskolarBayad();if(!r)return;sfx('goal');after();this.scene.save();
    this.speak({who:'joy',text:'[Maraming salamat!] '+r.bata+' can stay in school this month.',en:'Thank you very much!',note:h('div',{},h('p.note',{},r.bata+' will write to you tomorrow.'),this.premyo({puso:{joy:r.puso}})),reps:[{t:'Walang anuman po.',en:'you are welcome',go:again}]});},m?'plain.dim':'')});
 },
 mgaSulat(back){const q=st.S.iskolar;return h('div.menu',{},q.sulat.map((s,i)=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>{sfx('tap');this.sulat(i,back);}},h('strong',{},'Sulat ni '+st.ISKOLAR.bata[s[0]]),h('small',{},'letter '+(q.sulat.length-i)+(i?'':' · newest')))));},
 // one letter. English waits behind a button unless you asked for more English
 sulat(i,back){
  const S=st.S,q=S.iskolar,s=q&&q.sulat[i];if(!s)return back?back():null;q.bago=0;const bata=st.ISKOLAR.bata[s[0]],L=SULAT[s[1]%SULAT.length],lahat=[['Mahal kong '+(S.name||'kaibigan')+',','Dear '+(S.name||'friend')+','],...L,['Nagmamahal, '+bata,'With love, '+bata]],ing=S.lang<1;
  const en=lahat.map(([,e])=>h('small',{hidden:!ing},e)),bod=h('div.sulat',{},lahat.map(([t],j)=>h('p',{},h('span',{},t),en[j])));
  panel('Sulat ni '+bata,[bod],{small:true,onclose:back||close,foot:[ing?null:btn('Sa Ingles (in English)',()=>en.forEach(e=>{e.hidden=!e.hidden;}),'plain'),btn('Salamat, '+bata+'!',()=>{close();(back||after)();})]});
 },
 // the library keeps every letter
 aklatan(){const q=st.S.iskolar||{sulat:[]},again=()=>this.aklatan();
  panel('Aklatan: library',[h('div.served',{},pic(B.AKLATAN(),2),h('p',{},'The children read here after school. The letters they wrote to you are kept on the first shelf.')),q.sulat.length?this.mgaSulat(again):h('p.empty',{},'No letters yet. Ask Teacher Joy about the iskolar ng bayan.')],{small:true});},
 // sorbetes from the cart
 sorbetesan(){const S=st.S,B=st.SORBETES,no=S.gold<B.p?'you need '+peso(B.p):S.en>=S.max?'you are not tired, maybe later':'',muli=()=>this.sorbetesan();
  this.menuTao({who:pic(A.FACE('sorbetero'),3,'face'),name:'Mang Karding',text:'[Sorbetes!] Ube, keso, tsokolate. '+peso(B.p)+' a cone.',en:'Ice cream!',muli,tabs:[{k:'tinda',n:'Shop',laman:()=>({body:this.hilera([{p:'🍦',t:'Isa nga po.',en:'one, please',n:'An ice cream cone',sub:peso(B.p)+', +'+B.e+' lakas',no,go:()=>{const en=st.S.en,m=st.sorbetes();if(m){sfx('no');this.toast(m);return after();}sfx('good');this.hud();this.abot('Malamig at matamis.',{lakas:Math.max(1,Math.round(st.S.en-en))});after();this.scene.save();}}])})}]});}
 };};
