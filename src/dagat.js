// The beach past the pier (Dalampasigan): its pictures, and what you can do while you walk on it. Mixed into the scene in play.js.
// The ride on the wave is in surf.js, the rules are in state.js.
import*as A from'./art.js';
import*as B from'./bayan.js';
import*as H from'./hayop.js';
import*as st from'./state.js';
import{KULAY,KABIBE}from'./surf.js';import{PD}from'./pintadagat.js';import{PA,PB}from'./pintabukid.js';
import{MAPA}from'./pinta.js';import{PH}from'./pintabukid.js';

import{TABLA,ALON}from'./lang.js';
import{ui}from'./ui.js';
import{sfx}from'./audio.js';
const{R,O,N,L,mk,art,tree}=A,hyp=Math.hypot;
// ---- pictures
// a surfboard standing up
export const TAYO_T=i=>art('tbl'+i,()=>mk(14,38,g=>{const[a,b]=KULAY[i];O(g,a,7,18,5,17);R(g,b,6,3,2,31);R(g,'#fffdf5',3,10,1,12);}));
const KUBO=()=>art('dkubo',()=>mk(72,58,g=>{R(g,'#7a5228',8,26,4,30);R(g,'#7a5228',60,26,4,30);R(g,'#c9974f',12,30,48,16);for(let i=0;i<9;i++)R(g,'#a87636',13+i*5,30,1,16);R(g,'#5a3419',18,30,36,12);R(g,'#8a5a2f',8,44,56,12);R(g,'#b07a42',8,44,56,3);for(let j=0;j<24;j++){const w=20+j*2;R(g,j%4===3?'#b98535':j%4===1?'#e3bd68':'#d0a24c',36-w/2,4+j,w,1);}for(let i=0;i<13;i++)R(g,'#b98535',3+i*5.2,28,2,3);for(let i=0;i<6;i++)R(g,['#e5503f','#ffd257','#3f8fd0'][i%3],12+i*8,33,5,4);}));
const RAK=()=>art('drak',()=>mk(56,26,g=>{R(g,'#7a5228',2,4,3,21);R(g,'#7a5228',51,4,3,21);R(g,'#9a6c3a',1,17,54,4);}));
const KAR=k=>art('dkar'+k,()=>mk(36,42,g=>{R(g,'#6e4526',16,20,4,21);R(g,'#8a5a35',2,2,32,21);R(g,'#fbeecb',3,3,30,19);for(let x=0;x<30;x++){const h=[3,6,9][k],y=Math.round(14-Math.max(0,Math.sin(x/4.8))*h*.9);R(g,'#8fd8f0',3+x,y,1,2);R(g,'#3f8fd0',3+x,y+2,1,20-y);}}));
// the ground, once: grass and trees behind, sand, then water
const LUPA=()=>art('dlupa',()=>mk(320,448,g=>{
 R(g,'#86cf5a',0,0,320,110);for(let i=0;i<900;i++){const x=N(i,3)*316,y=2+N(i,7)*104;R(g,'#6dbb49',x,y,1,2);R(g,'#a5e374',x+1,y-1,1,2);}
 for(let i=0;i<10;i++){const c=tree(i%3===1?'puno':'niyog',false);g.drawImage(c,Math.round(14+i*33-c.width/2),Math.round(62+(i%2?14:0)-c.height));}
 R(g,'#eed79a',0,108,320,150);for(let x=0;x<320;x+=3)R(g,'#f6e6b6',x,105+Math.sin(x/11)*3,3,5);for(let i=0;i<560;i++)R(g,i%2?'#dcc07c':'#f8e8bd',N(i,4)*317,112+N(i,9)*134,3,1);
 R(g,'#4fb0dc',0,244,320,204);R(g,'#459fce',0,330,320,118);R(g,'#3c90c2',0,396,320,52);for(let i=0;i<70;i++)R(g,i%2?'#7fcbe4':'#3fa0c6',N(i,5)*310,262+N(i,8)*180,8,1);
 for(let y=236;y<448;y+=5){R(g,'#c79a5a',0,y,14,4);R(g,'#dfb877',0,y,14,1);}for(let y=244;y<448;y+=26)R(g,'#5a3419',12,y,3,9);
},null));
// one wave as a strip, so moving it costs nothing. k = how big the waves are today
const GUHIT=(k,i)=>art('dalon'+k+i,()=>mk(330,30,g=>{const h=[4,7,11][k];for(let x=0;x<330;x+=2){const y=14+Math.round(Math.sin(x/21+i*2)*3);R(g,'#2f86bd',x,y,2,h*.6+2);R(g,'#8fd8f0',x,y-h*.6,2,h*.6+1);R(g,'#fffdf5',x,y-h*.6-1,2,(x%3?1:2)+(k>1?1:0));}},null));
const BULA=()=>art('dbula',()=>mk(330,14,g=>{for(let x=0;x<330;x+=2){const y=5+Math.round(Math.sin(x/17)*2);R(g,'#d9bf80',x,y-4,2,5);R(g,'#fffdf5',x,y,2,2);R(g,'#9fdcf0',x,y+2,2,3);}},null));
// ---- on the beach
const LAKAD=[396,36*16+11],DITO=[18,10*16+11];
const PIXEL={TAYO_T,KUBO,RAK,KAR,LUPA,GUHIT,BULA,KABIBE};
export const dagat={
 karatulaDagat(put){put((MAPA[this.map]?PH:H).KARATULA(true,'dagat'),380,589,5);},
 saDagat(){this.go('dagat',...DITO,'r');this.fade.end=()=>{this.after();if(this.map!=='dagat')return;const una=st.learn(['dagat']).length;ui.toast(una?'Dalampasigan, the beach! Dagat means sea. Tap Kai to surf.':ALON[st.alonNgayon()][2]);};},
 saBayan(){this.go('bayan',...LAKAD,'l');this.fade.end=()=>this.after();},
 pintaDagat(put){
  const pi=MAPA.dagat,{TAYO_T,KUBO,RAK,KAR,LUPA,GUHIT,BULA,KABIBE}=pi?PD:PIXEL,tree=(pi?PA:A).tree,person=(pi?PA:A).person,KARATULA=(pi?PH:H).KARATULA;
  const k=st.alonNgayon(),still=c=>{const i=this.add.image(0,0,this.tex(c)).setOrigin(0).setDepth(.2);this.still.push(i);return i;};still(LUPA()).setDepth(0);
  this.alonI=[0,1,2,3].map(i=>still(GUHIT(k,i)).setX(-5));this.bulaI=still(BULA()).setX(-5).setDepth(.4);
  put(KARATULA(false,'bayan'),24,164,5);for(const[x,y]of[[300,126],[132,122],[40,118]])put(tree('niyog',false),x,y,8);
  put(KUBO(),200,158,28);put(RAK(),88,146,0);for(let i=0;i<3;i++)put(TAYO_T(i),72+i*16,144).setDepth(146.5);put(KAR(k),264,158,4);put((pi?PB:B).BANGKA(),284,222);
  this.kaiI=[put(TAYO_T(1),228,194),put(person(A.WHO.kai,'d'),214,192,7),this.still[this.still.length-1]];this.kabibeI={};this.M.kabibe.forEach(([x,y],i)=>{if(st.mayKabibe(i))this.kabibeI[i]=put(KABIBE(),x*16+8,y*16+11);});},
 tapDagat(t){let b=-1,bd=13;for(const i in this.kabibeI){const[x,y]=this.M.kabibe[i],d=hyp(x*16+8-t.wx,y*16+6-t.wy);if(d<bd){bd=d;b=+i;}}if(b<0)return false;const[x,y]=this.M.kabibe[b];this.stop();this.q=[{walk:1,kabibe:b,x,y,px:x*16+8,py:y*16+8}];sfx('tap');return true;},
 pulotKabibe(i){if(!st.pulutin(i))return;this.kabibeI[i].destroy();delete this.kabibeI[i];this.lift('kabibe',()=>{ui.kuha('kabibe',1);if(st.learn(['kabibe']).length)ui.toast('Kabibe means seashell.');this.after();});},
 tabla(i){st.S.alon.kulay=i;sfx('good');const w=['dilaw','asul','pula'][i];st.learn([w]);ui.toast(TABLA[i][0]+' means '+TABLA[i][1]+'. This is your board now.');this.after();},
 // what a spot on the beach does
 dagatSpot(id){
  if(id==='uwi')return this.saBayan();if(id==='alon')return ui.sakayAlon();if(id==='karatula')return ui.toast(ALON[st.alonNgayon()][2]);
  if(id==='kubo')return ui.toast('Kai’s surf hut. Pick a board from the rack. They are free.');if(id==='bangka')return ui.toast('Bangka means boat. This one is drying in the sun.');
  if(id.startsWith('tabla'))return this.tabla(+id[5]);},
 dagatPaint(v,cx,cy,W,Hh){
  const T=this.T,up=st.gisingSiKai();this.alonI.forEach((m,i)=>{const q=(T*.07+i/4)%1;m.setY(Math.round((430-q*186)*4)/4).setAlpha(Math.min(1,q*5,(1-q)*5));});this.bulaI.setY(238+Math.round(Math.sin(T*1.1)*3*2)/2);
  for(const i of this.kaiI)i.setVisible(up);
  if(up&&(!st.S.alam.surf||st.lessonFor('kai')||st.kuwento('kai'))){const y=144+Math.round(Math.sin(T*4));this.tandang(v,214,y);}
  if(MAPA.dagat){const x=72+st.S.alon.kulay*16,y=103+Math.round(Math.sin(T*4));O(v,'#2b1a12',x,y+.6,3.2,3.2);O(v,'#ffd257',x,y,2.5,2.5);}else{R(v,'#2b1a12',69+st.S.alon.kulay*16,100+Math.round(Math.sin(T*4)),6,6);R(v,'#fffdf5',70+st.S.alon.kulay*16,101+Math.round(Math.sin(T*4)),4,4);}
  for(let i=0;i<2;i++){const x=(T*11+i*170)%370-20,y=90+i*22+Math.sin(T+i)*3,f=Math.sin(T*6+i)>0?1:0;L(v,'#fffdf5',x,y-f*2,x+4,y);L(v,'#fffdf5',x+4,y,x+8,y-f*2);}}};
