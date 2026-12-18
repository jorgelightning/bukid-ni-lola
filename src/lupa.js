// Screens for the new land below the farm: buying a piece, clearing it, and what it becomes. The rules are in state.js
import*as A from'./art.js';
import*as st from'./state.js';
import{FRUIT,PRESYO}from'./maps.js';
import{ITEMS}from'./data.js';
import{sfx}from'./audio.js';
const PUNO=Object.keys(FRUIT),ILAN=['first','second','third'];
// the neighbors at work, for the bayanihan
const larawan=()=>A.art('bayanihan',()=>A.mk(176,92,g=>{const R=A.R,W=A.WHO,p=(k,x,y,d='d',f=0,q='')=>g.drawImage(A.person(W[k],d,f,q),x,y);
 R(g,A.GRASS[0][0],0,0,176,92);for(let i=0;i<40;i++)R(g,A.GRASS[0][1],A.N(i,3)*172,A.N(3,i)*88,1,2);R(g,'#efd196',0,14,176,12);
 R(g,'#c08a58',34,36,108,48);for(let j=0;j<9;j++)R(g,'#a06d40',35,40+j*5,106,1);R(g,'#7a4c2a',34,36,108,1);R(g,'#7a4c2a',34,83,108,1);
 g.drawImage(A.TABLE(),18,2);p('lola',2,-6);p('rey',148,-4);p('puring',64,-6);g.drawImage(A.OBJ('weed'),146,50);g.drawImage(A.OBJ('rock'),150,66);g.drawImage(A.OBJ('stump'),12,62);
 p('dong',44,30,'r',1,'work');g.drawImage(A.KAL(1,false),62,46);p('tonyo',104,34,'l',3,'work');p('ben',112,52,'l',1,'work');p('me',40,54,'r',1,'work');}));
export const lupa=({h,pic,btn,panel,close,after,peso,gold})=>({
 // after anything on the land changes: draw the farm again and save
 lupaBago(){this.scene.muli();after();},
 lote(i){
  if(st.visiting())return;const S=st.S,q=S.lupa[i],n=st.dumi(i),out=()=>{close();after();},go=(a,b,fn,ok=true)=>h('button.btn.dalawa'+(ok?'':'.plain.dim'),{type:'button',onclick:()=>{sfx('tap');fn();}},h('strong',{},a),h('small',{},b));
  const mali=m=>{sfx('no');this.toast(m);},bukid=()=>{const m=st.gawingLupa(i,1);if(m)return mali(m);sfx('good');close();this.lupaBago();this.toast('It is a field again.');};
  if(!q.k)return panel('Bagong lupa: new land',[h('div.handa',{},pic(A.person(A.WHO.rey,'d'),2),h('p',{},'Wild land. It belongs to the barangay, and nobody farms it.')),h('p',{},'Talk to Kapitan Rey about it. He is at the plaza in the bayan. Say: Tungkol po sa lupa.'),h('p.note',{},'Friends of the town pay less: every heart with Kapitan Rey takes 2% off.')],{small:true,onclose:out,foot:btn('Got it',out)});
  if(q.k===1&&n){const m=st.bayanihanKulang(i);
   return panel('Your new land',[h('p',{},'It is yours! But there '+(n>1?'are '+n+' things':'is 1 thing')+' to clear: tall grass, stumps and rocks.'),h('div.menu',{},
     go('Bayanihan po! Call the neighbors','Give them kanin and 2 ulam. It takes them 3 hours.',()=>{if(m)return mali(m);st.bayanihan(i);sfx('fanfare');this.lupaBago();this.scene.save();panel('Bayanihan!',[pic(larawan(),1.9,'buo'),h('p',{},'Kapitan Rey came with Kuya Dong, Mang Tonyo, Mang Ben and Aling Puring, and the kalabaw too. Lola served your food. All clear!'),h('p.new',{},'+1 heart with each of them. They took the wood home.')],{small:true,onclose:out,foot:btn('Salamat po!',()=>{close();this.lote(i);})});},!m),
     go('Ako na po: I will do it','Free. You keep the wood and stone.',()=>{close();after();this.toast('Tap Itak (clear), then tap each thing on your land.');}))],{small:true,onclose:out});}
  if(q.k===1)return panel('Taniman: planting field',[h('p',{},'42 tiles, ready to dig and plant. You can also make it something else, and change it back later.'),h('div.menu',{},
    go('Punuan: fruit trees','6 trees you choose. No watering.',()=>this.punuan(i)),
    go('Palaisdaan: fish pond','Raise fish and catch them when they are big.',()=>{const m=st.gawingLupa(i,4);if(m)return mali(m);sfx('good');this.lupaBago();this.lote(i);}))],{small:true,onclose:out,foot:btn('Keep it a field',out,'plain')});
  if(q.k===3){const d=3-(st.today()-q.araw);
   return panel('Punuan: fruit trees',[h('div.punuan',{},q.puno.map(k=>pic(A.tree(k,true),1))),h('p',{},d>0?'Just planted. They bear fruit in '+d+(d>1?' days.':' day.'):'Tap a tree with Kamay (hand) to shake it, once a day.'),h('div.menu',{},go('Change the trees','New trees are young again for 3 days.',()=>this.punuan(i)),go('Make it a field again','The trees go away.',bukid))],{small:true,onclose:out});}
  const d=q.isda;if(!d)return panel('Palaisdaan: fish pond',[h('p',{},'The pond is empty. Put in small fish, feed them darak, and catch them when they are big.'),h('div.menu',{},Object.keys(st.SEMILYA).map(k=>{const[m,p]=st.SEMILYA[k];return go(ITEMS[k][0]+': '+m+' small fish',peso(p),()=>{const e=st.lagyanIsda(i,k);if(e)return mali(e);sfx('water');this.lupaBago();this.lote(i);},S.gold>=p);}),go('Make it a field again','The water goes away.',bukid))],{small:true,side:gold(),onclose:out});
  const big=d.g>=3,fed=d.f===st.today(),nm=ITEMS[d.k][0].toLowerCase(),araw=Math.ceil(3-d.g);
  panel('Palaisdaan: fish pond',[h('p',{},big?'Your '+d.n+' '+nm+' are big!':d.n+' small '+nm+'. About '+araw+(araw>1?' more days':' more day')+' if you feed them every day.'),h('p.note',{},'Fed fish grow in 3 days. Hungry fish take twice as long, but nothing bad happens to them.')],
   {small:true,onclose:out,foot:big?btn('Catch them all',()=>{const r=st.hangoIsda(i);sfx('good');close();this.lupaBago();this.kuha(r.item,r.n);this.toast(r.n+' '+nm+' for your bayong!');},'big'):btn(fed?'They have eaten today ✓':'Feed them · 1 darak',()=>{const e=st.pakainIsda(i);if(e)return mali(e);sfx('good');after();this.scene.save();this.lote(i);},fed?'plain.dim':'big')});
 },
 // ---- Kapitan Rey: the land is the barangay's, so you ask him. Friends of the town pay less
 usapLupa(){
  const S=st.S,n=st.ilanLupa(),hp=Math.min(10,S.hearts.rey||0),p=st.presyoLupa(),less=st.buongPresyo()-p,back=()=>this.tao('rey',true),SAAN=[['Ang kaliwa po.','the piece on the left'],['Ang gitna po.','the piece in the middle'],['Ang kanan po.','the piece on the right']];
  if(n>2)return this.speak({who:'rey',text:'All three pieces are yours now. I walk past them when I can. It is good to see that land alive again.',reps:[{t:'Salamat po!',en:'thank you',go:back}]});
  const bili=i=>{const m=st.biliLupa(i);if(m){sfx('no');return this.speak({who:'rey',text:'It is '+peso(p)+', and you have '+peso(S.gold)+'. No hurry. The land has waited this long, it can wait for you.',reps:[{t:'Babalik po ako.',en:'I will come back',go:after}]});}
   sfx('fanfare');this.scene.save();after();this.speak({who:'rey',text:'Then it is yours! I will write your name in the barangay book. It is full of tall grass, stumps and rocks. When you want help, stand at the sign on your land and call us. Bayanihan!',note:h('p.new',{},'The land is yours. Go home and look below your farm.'),reps:[{t:'Salamat po, Kapitan!',en:'thank you, Captain',go:after}]});};
  this.speak({who:'rey',text:(n?'More land? Good. A full field feeds the whole barangay. ':'The wild land below your Lola’s farm? It belongs to the barangay, and nobody has worked it for years. I would be glad to see it planted. ')+'The barangay asks '+peso(p)+' for '+(n?'the next piece.':'the first piece.')+(less?' That is '+peso(less)+' less, because you are a friend of this town.':''),
   note:h('p.note',{},hp<10?'Every heart with Kapitan Rey takes 2% off. You have '+hp+' of 10.':'You have all 10 hearts with Kapitan Rey: 20% off.'),
   reps:[...S.lupa.map((q,i)=>q.k?null:{t:SAAN[i][0],en:SAAN[i][1]+', '+peso(p),go:()=>bili(i)}).filter(Boolean),{t:'Pag-iisipan ko po.',en:'I will think about it',go:back}]});
 },
 // six trees: tap one to change it
 punuan(i){
  const q=st.S.lupa[i],l=q.k===3?q.puno.slice():PUNO.slice(),box=h('div.four.puno',{}),draw=()=>box.replaceChildren(...l.map((k,j)=>h('button',{type:'button','aria-label':'Tree '+(j+1)+': '+ITEMS[FRUIT[k]][0]+'. Tap to change',onclick:()=>{sfx('tap');l[j]=PUNO[(PUNO.indexOf(k)+1)%PUNO.length];draw();}},h('span.kuha',{},pic(A.tree(k,true),.9)),h('span',{},ITEMS[FRUIT[k]][0]))));draw();
  panel('Choose 6 trees',[h('p',{},'Tap a tree to change it. They bear fruit after 3 days.'),box,h('p.note',{},'Mangga has fruit only in Marso, Abril and Mayo.')],{small:true,onclose:()=>this.lote(i),foot:btn('Plant them',()=>{const m=st.gawingLupa(i,3,l);if(m){sfx('no');return this.toast(m);}sfx('good');close();this.lupaBago();this.toast('Six young trees. Come back in 3 days.');},'big')});
 }});
