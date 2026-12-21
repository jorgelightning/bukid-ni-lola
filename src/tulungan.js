// Screens for a neighbor who asks for help (bayanihan the other way) and for pasalubong. The rules are in state.js
import*as A from'./art.js';
import*as st from'./state.js';
import{FOLK,TAO}from'./data.js';
import{PAKI,SAGOT_TULONG as S_T,PASA}from'./lang.js';
import{sfx}from'./audio.js';
const PAMAGAT={kubo:'Lipat-bahay: moving the nipa hut',ani:'Ani: the harvest',bakod:'Bakod: mending the fence'},
 GAWA={kubo:'You all lifted Mang Ben’s hut on bamboo poles and walked it to its new spot. Then everyone ate together.',ani:'You picked and filled the baskets until the field was done. Then everyone shared the kanin.',bakod:'You cut, tied and set the new posts. The barangay fence stands straight again.'},
 DALA={kubo:'1 kanin and 1 ulam, for merienda',ani:'2 kanin, for merienda',bakod:'3 kahoy, for the posts'};
// the neighbors at work
const larawan=k=>A.art('tulong'+k,()=>A.mk(176,92,g=>{const R=A.R,W=A.WHO,J=st.TULONG[k],p=(w,x,y,d='d',f=0,q='')=>g.drawImage(A.person(W[w],d,f,q),x,y);
 R(g,A.GRASS[0][0],0,0,176,92);for(let i=0;i<40;i++)R(g,A.GRASS[0][1],A.N(i,3)*172,A.N(3,i)*88,1,2);R(g,'#efd196',0,76,176,12);
 if(k==='kubo'){const c=A.KUBO();g.drawImage(c,Math.round(88-c.width/2),Math.max(0,56-c.height));R(g,'#c9974f',24,52,128,3);R(g,'#8a5a35',24,55,128,1);}
 else if(k==='ani'){for(let j=0;j<3;j++){R(g,'#a86f42',20,22+j*16,136,9);for(let i=0;i<11;i++)g.drawImage(A.cropArt('kamatis',3),22+i*12,12+j*16);}}
 else{for(let i=0;i<12;i++){R(g,'#7a4c2a',14+i*13,28,4,24);R(g,'#c08a58',15+i*13,28,2,22);}R(g,'#9a6c3a',12,33,152,3);R(g,'#9a6c3a',12,43,152,3);}
 const at=[[20,52,'r'],[134,52,'l'],[52,58,'u'],[104,58,'u']];J.may.forEach((w,i)=>p(w,at[i][0],at[i][1],at[i][2],i%2?1:3,'work'));p('me',78,62,'u',1,'work');}));
export const tulungan=({h,pic,btn,panel,close,after})=>{
 const ngalan=id=>(FOLK[id]||TAO[id]).n,go=(a,b,fn)=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>{sfx('tap');fn();}},h('strong',{},a),h('small',{},b));
 return{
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
  const q=st.tulongNgayon();if(!q)return;const k=q.k,J=st.TULONG[k],m=st.tulongGawin();if(m){sfx('no');return this.toast(m);}sfx('fanfare');after();this.scene.save();
  panel(PAMAGAT[k],[pic(larawan(k),1.9,'buo'),h('p',{},GAWA[k]),h('p.new',{},'+1 heart with '+J.may.map(ngalan).join(', ')+'.'),h('p.note',{},J.oras+' hours went by.')],{small:true,locked:true,foot:btn('OK',()=>this.speak({who:J.who,text:'['+S_T.salamat[0]+']',en:S_T.salamat[1],reps:[{t:PASA.anuman[0],en:PASA.anuman[1],go:after}]}))});
 },
 // on the screen of the one who asked
 tulongBtn(id){const q=st.tulongNgayon();return q&&st.TULONG[q.k].who===id?go(S_T.oo[0],'help with the work today',()=>{close();this.tawagTulong(true);}):null;},
 pasaBtn(id,back,small){if(!st.pasaKaya(id))return null;const fn=()=>{close();this.pasalubong(id,back);};return small?h('button.btn.plain',{type:'button',onclick:()=>{sfx('tap');fn();}},PASA.alay[0]):go(PASA.alay[0],'give something you brought home',fn);},
 pasalubong(id,back){
  const l=st.pasaList(),balik=()=>{after();if(back)back();};if(!st.pasaKaya(id))return balik();
  panel('Pasalubong for '+ngalan(id),[h('p',{},h('strong',{},'“Para po sa inyo.” '),'This is for you. What did you bring? One thing a day for each neighbor.'),h('div.menu',{},l.map(k=>go(st.info(k).name,'you have '+st.S.inv[k],()=>{const r=st.pasalubong(id,k);if(!r)return;sfx('goal');this.scene.save();after();close();
   const s=PASA[k]||(st.today()%2?PASA.iba:PASA.naalala);this.speak({who:id,text:'['+s[0]+']',en:s[1],note:r.gain?h('p.new',{},'+1 heart with '+ngalan(id)+'.'):null,reps:[{t:PASA.anuman[0],en:PASA.anuman[1],go:balik}]});})))],{small:true,onclose:balik,foot:btn('Not now',()=>{close();balik();},'plain')});
 }};};
