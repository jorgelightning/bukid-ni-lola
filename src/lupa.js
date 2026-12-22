// Screens for the new land below the farm: buying a piece, clearing it, and what it becomes. The rules are in state.js
import*as A from'./art.js';
import*as st from'./state.js';
import{FRUIT,PRESYO,MAPS,LX,loteRect,saLote,punoNg}from'./maps.js';
import{ITEMS}from'./data.js';
import{sfx}from'./audio.js';
import{larawan as buongBukid}from'./bukid.js';
const PUNO=Object.keys(FRUIT),ILAN=['first','second','third'],SAAN=[['Ang kaliwa po.','the piece on the left'],['Ang gitna po.','the piece in the middle'],['Ang kanan po.','the piece on the right']];
// the neighbors at work, for the bayanihan
const larawan=()=>A.art('bayanihan',()=>A.mk(176,92,g=>{const R=A.R,W=A.WHO,p=(k,x,y,d='d',f=0,q='')=>g.drawImage(A.person(W[k],d,f,q),x,y);
 R(g,A.GRASS[0][0],0,0,176,92);for(let i=0;i<40;i++)R(g,A.GRASS[0][1],A.N(i,3)*172,A.N(3,i)*88,1,2);R(g,'#efd196',0,14,176,12);
 R(g,'#c08a58',34,36,108,48);for(let j=0;j<9;j++)R(g,'#a06d40',35,40+j*5,106,1);R(g,'#7a4c2a',34,36,108,1);R(g,'#7a4c2a',34,83,108,1);
 g.drawImage(A.TABLE(),18,2);p('lola',2,-6);p('rey',148,-4);p('puring',64,-6);g.drawImage(A.OBJ('weed'),146,50);g.drawImage(A.OBJ('rock'),150,66);g.drawImage(A.OBJ('stump'),12,62);
 p('dong',44,30,'r',1,'work');g.drawImage(A.KAL(1,false),62,46);p('tonyo',104,34,'l',3,'work');p('ben',112,52,'l',1,'work');p('me',40,54,'r',1,'work');}));
const GILID=['left','middle','right'],TANIM=['mangga','kalamansi','papaya','kalamansi','niyog','sampalok'].map(k=>FRUIT[k]?k:'mangga');
// your farm's new land as a picture: every piece as it is now, and piece i as it would look (look 1 field, 3 trees, 4 pond; 0 as it is)
const larawanBukid=(i,look)=>{const F=MAPS.farm,S=st.S,x0=3,y0=F.h0,W=24,H=9,anyo=j=>j===i&&look?look:S.lupa[j].k,l=[],put=(c,x,b)=>l.push([b,c,x]),grid={};
 const M={...F,ground:(x,y)=>{const j=saLote(F,x,y);return j<0?F.ground(x,y):anyo(j)===4?'w':'g';}};
 for(let j=0;j<3;j++){const[a,b,c,d]=loteRect(F,j),k=anyo(j),bago=j===i&&!!look;
  for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const o=S.grid[x+','+y];if(bago){if(k===1)grid[x+','+y]={t:'soil'};}else if(o&&k===1)grid[x+','+y]=o;}
  if(k===0)for(const[t,x,y]of st.ligawLote(j))put(A.OBJ(t),x*16+8,y*16+16);
  if(k===3)punoNg(F,j).forEach(([x,y],n)=>put(A.tree(bago?TANIM[n]:FRUIT[S.lupa[j].puno?.[n]]?S.lupa[j].puno[n]:'mangga',bago),x*16+8,y*16+15));}
 for(const[t,x,y]of F.trees0)if(y>=y0&&y<=y0+H&&x>=x0-1&&x<=x0+W)put(A.tree(t,false),x*16+8,y*16+15);
 for(const k in grid){const o=grid[k],[x,y]=k.split(',').map(Number);if(o.t==='soil'){if(o.k)put(A.cropArt(o.k,st.stage(o)),x*16+8,y*16+14);}else put(A.OBJ(o.t==='egg'?'itlog':o.t),x*16+8,y*16+15);}
 const c=document.createElement('canvas');c.width=W*16;c.height=H*16;const g=c.getContext('2d');g.translate(-x0*16,-y0*16);
 for(let y=y0;y<y0+H;y++)for(let x=x0;x<x0+W;x++)A.drawTile(g,x,y,M,grid,S.season);
 for(const[b,im,x]of l.sort((p,q)=>p[0]-q[0]))g.drawImage(im,Math.round(x-im.width/2),Math.round(b+1-im.height));return c;};
const piraso=i=>'left:'+((LX[i]-3)/24*100).toFixed(2)+'%;top:33.33%;width:'+(7/24*100).toFixed(2)+'%;height:66.67%';
export const lupa=({h,pic,btn,panel,close,after,peso,gold,hearBtn})=>({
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
  const sino=(k,a,b)=>h('div.handa',{},pic(A.person(A.WHO[k],'d'),2),h('p',{},h('strong',{},a),' '+b));
  if(q.k===1)return panel('Taniman: planting field',[h('p',{},'42 tiles, ready to dig and plant. It is open land, so it can hold other things too:'),
    sino('puring','Mga puno: fruit trees.','Aling Puring sells seedlings. Plant them where you like.'),sino('ben','Palaisdaan: fish pond.','Mang Ben digs a small one with you, where you choose.')],{small:true,onclose:out,foot:btn('Got it',out)});
  if(q.k===3){const d=3-(st.today()-q.araw);
   return panel('Punuan: fruit trees',[h('div.punuan',{},q.puno.map(k=>pic(A.tree(k,true),1))),h('p',{},d>0?'Just planted. They bear fruit in '+d+(d>1?' days.':' day.'):'Tap a tree with Kamay (hand) to shake it, once a day.'),h('p.note',{},'For other trees, make it a field again. Then plant your own: Aling Puring sells seedlings.'),h('div.menu',{},go('Make it a field again','The trees go away.',bukid))],{small:true,onclose:out});}
  return this.palaisdaan(i);
 },
 // a fish pond: a whole piece of the new land (0 to 2, the old way), or one you placed with Mang Ben (10 and up)
 palaisdaan(i){
  if(st.visiting())return;const q=st.lawaNg(i);if(!q)return;const sarili=i>=10,out=()=>{close();after();},mali=m=>{sfx('no');this.toast(m);},d=q.isda;
  if(!d){const alis=()=>{sfx('tap');const m=sarili?st.tabunan(i):st.gawingLupa(i,1);if(m)return mali(m);sfx('good');close();this.lupaBago();this.toast(sarili?'The pond is filled in. It is open ground again.':'It is a field again.');};
   return panel('Palaisdaan: fish pond',[h('div.handa',{},pic(A.person(A.WHO.ben,'d'),2),h('p',{},h('strong',{},'The pond is empty.'),' Mang Ben brings small fish. Ask him at his stall in the bayan: Tungkol po sa palaisdaan.')),
    h('div.menu',{},h('button.btn.dalawa',{type:'button',onclick:alis},h('strong',{},sarili?'Fill it in again':'Make it a field again'),h('small',{},'The water goes away.')))],{small:true,onclose:out});}
  const big=d.g>=3,fed=d.f===st.today(),nm=ITEMS[d.k][0].toLowerCase(),araw=Math.ceil(3-d.g);
  panel('Palaisdaan: fish pond',[h('p',{},big?'Your '+d.n+' '+nm+' are big!':d.n+' small '+nm+'. About '+araw+(araw>1?' more days':' more day')+' if you feed them every day.'),h('p.note',{},'Fed fish grow in 3 days. Hungry fish take twice as long, but nothing bad happens to them.')],
   {small:true,onclose:out,foot:big?btn('Catch them all',()=>{const r=st.hangoIsda(i);sfx('good');close();this.lupaBago();this.kuha(r.item,r.n);this.toast(r.n+' '+nm+' for your bayong!');},'big'):btn(fed?'They have eaten today ✓':'Feed them · 1 darak',()=>{const e=st.pakainIsda(i);if(e)return mali(e);sfx('good');after();this.scene.save();this.palaisdaan(i);},fed?'plain.dim':'big')});
 },
 // ---- Kapitan Rey: the land is the barangay's, so you ask him. Friends of the town pay less
 usapLupa(){
  const S=st.S,n=st.ilanLupa(),hp=Math.min(10,S.hearts.rey||0),p=st.presyoLupa(),less=st.buongPresyo()-p,back=()=>this.tao('rey',true);
  if(n>2)return this.speak({who:'rey',text:'All three pieces are yours now. I walk past them when I can. It is good to see that land alive again.',reps:[{t:'Salamat po!',en:'thank you',go:back}]});
  this.speak({who:'rey',text:(n?'More land? Good. A full field feeds the whole barangay. ':'The wild land below your Lola’s farm? It belongs to the barangay, and nobody has worked it for years. I would be glad to see it planted. ')+'The barangay asks '+peso(p)+' for '+(n?'the next piece.':'the first piece.')+(less?' That is '+peso(less)+' less, because you are a friend of this town.':''),
   note:h('p.note',{},hp<10?'Every heart with Kapitan Rey takes 2% off. You have '+hp+' of 10.':'You have all 10 hearts with Kapitan Rey: 20% off.'),
   reps:[...S.lupa.map((q,i)=>q.k?null:{t:SAAN[i][0],en:SAAN[i][1]+', '+peso(p),go:()=>this.lupaLarawan(i)}).filter(Boolean),{t:'Pag-iisipan ko po.',en:'I will think about it',go:back}]});
 },
 // ---- before you buy: your farm with the new piece in place, as a field, fruit trees or a fish pond
 lupaLarawan(i,look=1){
  const S=st.S,p=st.presyoLupa(),back=()=>this.tao('rey',true),libre=S.lupa.map((q,j)=>q.k?-1:j).filter(j=>j>=0),
   SABI={1:'More land: 42 tiles to dig and plant. You can plant trees on it too, or ask Mang Ben to dig a small pond.',3:'Fruit trees: Aling Puring gives you 6 seedlings. No watering. Shake them once a day.',4:'A fish pond: Mang Ben digs it with you. Feed the fish darak, then catch them big.'},
   b=(on,a,s,fn)=>h('button.btn.plain',{type:'button','aria-pressed':String(on),onclick:()=>{sfx('tap');fn();}},h('span',{},a),s?h('small',{},s):null);
  panel('Land for sale',h('div.lupapil',{},h('div.lupapic',{},pic(larawanBukid(i,look),1,''),h('span.piraso',{style:piraso(i)})),
    libre.length>1?h('div.tatlo',{},libre.map(j=>b(j===i,GILID[j][0].toUpperCase()+GILID[j].slice(1),'',()=>this.lupaLarawan(j,look)))):null,
    h('p',{role:'status'},SABI[look]),h('p.note',{},'It comes wild: tall grass, stumps and rocks. The neighbors help you clear it.')),
   {small:true,onclose:back,foot:[btn('Not now',back,'plain'),btn('Buy it · '+peso(p),()=>this.biliLote(i),'big')]});},
 // buying: not enough money gives a goal to save for; bought land shines in the picture
 biliLote(i){const S=st.S,p=st.presyoLupa(),m=st.biliLupa(i);
  if(m){sfx('no');S.lupaKulang=i;after();
   return this.speak({who:'rey',text:'The '+GILID[i]+' land is '+peso(p)+'. You have '+peso(S.gold)+', so '+peso(p-S.gold)+' more. I will keep it for you.',note:h('p.note',{},'The line at the top counts it down as you sell.'),reps:[{t:'Sige po, babalik ako.',en:'okay, I will come back',go:after}]});}
  sfx('fanfare');this.scene.save();after();
  panel('Your new land',[h('div.lupapic.kinang',{},pic(larawanBukid(i,0),1,''),h('span.piraso',{style:piraso(i)},h('span.bagong',{},'Your new land'))),h('p',{},'It is yours, and wild for now. At home, tap it to call the neighbors.')],
   {small:true,locked:true,foot:btn('OK',()=>this.speak({who:'rey',text:'Then it is yours! I will write your name in the barangay book. When you want help, tap your land and call us. Bayanihan!',note:h('p.new',{},'The land is yours. Go home and look below your farm.'),reps:[{t:'Salamat po, Kapitan!',en:'thank you, Captain',go:after}]}),'big')});},
 // ---- the stall button for Mang Ben and Aling Puring, once you have land
 lupaBtn(id){if(st.visiting()||!['ben','puring'].includes(id)||!st.ilanLupa())return null;const b=id==='ben';return h('div.vrow',{},h('button.btn.plain.dalawa',{type:'button',onclick:()=>{sfx('tap');this.usapKapit(id);}},h('span',{},b?'Tungkol po sa palaisdaan.':'Mga punla po para sa lupa ko.'),h('small',{},b?'about a fish pond on my land':'seedlings for my land')),hearBtn(b?'Tungkol po sa palaisdaan.':'Mga punla po para sa lupa ko.'));},
 // version 93: Aling Puring sells tree seedlings, and Mang Ben digs a small pond where you choose
 usapKapit(id){
  if(id==='puring')return this.punlaan();
  const S=st.S,back=()=>this.tinda('ben'),ok={t:'Salamat po!',en:'thank you',go:back},lahat=st.mgaLawa(),wala=lahat.filter(i=>!st.lawaNg(i).isda);
  if(wala.length)return this.isdaNiBen(wala[0]);
  if(S.lawa.length>=st.LAWA.max)return this.speak({who:'ben',text:'Your fish are still in the pond. Feed them darak every day, and catch them when they are big. Then come back, and I will bring you new ones.',reps:[ok]});
  const l=st.lawaMga();
  if(!l.length)return this.speak({who:'ben',text:(lahat.length?'Another pond? ':'A fish pond? ')+'I know your farm, and there is no open place big enough for one now. A pond needs clear ground, 4 tiles wide and 3 tall. Clear the weeds and rocks, or put some things away, and ask me again.',reps:[ok]});
  this.speak({who:'ben',text:(lahat.length?'Another pond? Good! ':'A fish pond? Good! Fish in your own water, a few steps from Lola’s kitchen. ')+'Show me where you want it. I will bring my pala, and we dig it together. It takes about an hour.',note:h('p.note',{},'Mang Ben brings the small fish too. Friends of Mang Ben pay less for them.'),
   reps:[{t:'Tara po, hukay tayo!',en:'come on, let us dig!',go:()=>this.saanLawa((x,y)=>{const r=st.hukayLawa(x,y);if(typeof r==='string'){sfx('no');return this.toast(r);}sfx('fanfare');close();this.scene.save();after();this.isdaNiBen(r.i,r.puso);},()=>{close();this.usapKapit('ben');},l)},{t:'Mamaya na po.',en:'later',go:back}]});
 },
 // where should the pond go? Your farm from above with the free places marked; tap one
 saanLawa(then,back,l,pili=0){
  const F=MAPS.farm,c=buongBukid(),g=c.getContext('2d'),W=st.LAWA.w*16,H=st.LAWA.h*16;
  l.forEach(([x,y],i)=>{g.fillStyle=i===pili?'rgba(74,163,223,.85)':'rgba(255,253,245,.5)';g.fillRect(x*16,y*16,W,H);g.strokeStyle=i===pili?'#fffdf5':'#4a2d1a';g.lineWidth=2;g.strokeRect(x*16+1,y*16+1,W-2,H-2);});
  c.setAttribute('role','img');c.setAttribute('aria-label','Your farm from above, with the free places for a pond marked');
  const box=h('div.puwesto',{},c,...l.map(([x,y],i)=>h('button',{type:'button','aria-pressed':String(i===pili),'aria-label':'Place '+(i+1),style:'left:clamp(19px,'+((x+st.LAWA.w/2)/F.w*100)+'%,calc(100% - 19px));top:clamp(19px,'+((y+st.LAWA.h/2)/F.h*100)+'%,calc(100% - 19px))',onclick:()=>{sfx('tap');this.saanLawa(then,back,l,i);}},String(i+1))));
  panel('Saan? Where should the pond go?',[h('p.note',{},'Tap a numbered place on your farm. The pond is 4 tiles wide and 3 tall. You can fill it in again later, when it is empty.'),box],
   {small:true,onclose:back,foot:[btn('Back',back,'plain'),btn('Dig it here',()=>then(l[pili][0],l[pili][1]))]});
 },
 punlaan(){
  const S=st.S,back=()=>this.tinda('puring'),m=st.punoNote(),hp=Math.min(10,S.hearts.puring||0),y=st.bataAraw();
  if(m)return this.speak({who:'puring',text:'Tree seedlings? I have them, anak. But planting a tree is heavy work: a deep hole, and water carried from the poso. Come back when you are stronger.',note:h('p.note',{},'You need a top lakas of '+st.PUNO.lakas+'. Yours is '+S.max+'. Pounding rice with Lola makes you stronger.'),reps:[{t:'Sige po, babalik ako.',en:'okay, I will come back',go:back}]});
  const row=k=>h('button.btn.plain.dalawa.punla',{type:'button','aria-label':ITEMS[FRUIT[k]][0]+' seedling, '+peso(st.presyoPunla(k))+'. You have '+(S.punla[k]|0),onclick:()=>{const e=st.biliPunla(k);if(e){sfx('no');return this.toast(e);}sfx('coin');this.scene.save();after();this.punlaan();}},pic(A.tree(k,true),.6),h('strong',{},ITEMS[FRUIT[k]][0]),h('small',{},peso(st.presyoPunla(k))+((S.punla[k]|0)?' · you have '+S.punla[k]:'')));
  panel('Mga punla: tree seedlings',[h('div.handa',{},pic(A.person(A.WHO.puring,'d'),2),h('p',{},'“I grow them behind the stall. Plant one on any open ground. No watering, and fruit after '+y+(y>1?' days.”':' day.”'))),h('div.punlaan',{},Object.keys(st.PUNO.p).map(row)),
    h('p.note',{},'To plant: at home, tap Palamuti, pick the seedling, then tap open ground. You can have '+st.PUNO.max+' trees of your own. Now: '+S.puno.length+'.'),h('p.note',{},'Mangga has fruit only in Marso, Abril and Mayo. '+(hp<10?'Every heart with Aling Puring takes 3% off. You have '+hp+' of 10.':'You have all 10 hearts with Aling Puring: 30% off.'))],
   {small:true,side:gold(),onclose:back,foot:btn('Tapos na po',back)});
 },
 // the itak on a tree: cut it down for kahoy, and the ground is open again
 putolPuno(k,x,y){
  const m=st.putolNote(x,y);if(m){sfx('no');return this.toast(m);}const nm=FRUIT[k]?ITEMS[FRUIT[k]][0].toLowerCase()+' tree':'shade tree',n=st.putolKahoy();
  this.ask('Cut down this '+nm+'? You get '+n+' kahoy, and the ground is open again. It uses '+st.PUNO.en+' lakas.','Cut it down',()=>{const r=st.putol(x,y);if(typeof r==='string'){sfx('no');return this.toast(r);}sfx('cut');this.scene.muli();this.kuha('kahoy',r.n);this.toast('The '+nm+' is down. +'+r.n+' kahoy.');});
 },
 // Mang Ben's small fish: 3% less for every heart with him
 isdaNiBen(i,puso){
  const S=st.S,back=()=>this.tinda('ben'),hp=Math.min(10,S.hearts.ben||0),SABI={tilapia:'Tilapia po.',bangus:'Bangus po.'};
  this.speak({who:'ben',text:(puso!==undefined?'There! Your pond is full of water. ':'')+'Now the small fish. I have tilapia and bangus. Fed every day, they are big in 3 days.',
   note:h('div',{},puso?h('p.new',{},'You dug it together. +1 heart with Mang Ben.'):null,h('p.note',{},hp<10?'Every heart with Mang Ben takes 3% off the fish. You have '+hp+' of 10.':'You have all 10 hearts with Mang Ben: 30% off the fish.')),
   reps:[...Object.keys(st.SEMILYA).map(k=>({t:SABI[k],en:st.SEMILYA[k][0]+' small '+ITEMS[k][0].toLowerCase()+', '+peso(st.presyoSemilya(k)),go:()=>{const p=st.presyoSemilya(k),e=st.lagyanIsda(i,k);
     if(e){sfx('no');return this.speak({who:'ben',text:'They are '+peso(p)+', and you have '+peso(S.gold)+'. The pond can wait. Come back after you sell your harvest.',reps:[{t:'Babalik po ako.',en:'I will come back',go:back}]});}
     sfx('water');this.scene.save();after();this.speak({who:'ben',text:'I will bring them to your farm this afternoon. Feed them darak every morning. Aling Nena sells it. When they are big, tap the pond to catch them.',note:h('p.new',{},'The '+ITEMS[k][0].toLowerCase()+' are in your pond.'),reps:[{t:'Salamat po, Mang Ben!',en:'thank you, Mang Ben',go:back}]});}})),{t:'Mamaya na po.',en:'later',go:back}]});
 }});
