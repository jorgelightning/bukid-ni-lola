// The arrival story, painted: stage 6 of the warm painterly change. The same four pictures as in pagdating.js, twin for twin: everything stands
// at the same place, has the same size in dots and moves at the same moment (p goes 0 to 1 over one step, T = seconds). The canvas comes from lona(),
// so what stands still is painted once (likuran), and everything is let go of when the story closes.
import{C,mix,dk,lt,N,P,S,E,B,Ln,T as Tr,pk,damo,banana,pot,shadow,lapat,likuran,lapit}from'./pinta.js';
import{WHO}from'./art.js';
import{person}from'./pintatao.js';
import{tree,PA,PB}from'./pintabukid.js';
import{titik}from'./pintagusali.js';
import{tao,puso}from'./pintalaro.js';
const W=176,H=132,BU=lt(C.cr,.45),BAKAL='#8aa3a3',SALAMIN='#a9cfc8',SALA2='#d3e6d8',DA='#a9bf68',DA2='#bfd07e',DD='#73914a';
const bahagi=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),lambot=q=>q*q*(3-2*q),mula=(a,b,q)=>a+(b-a)*q,lakad=T=>[1,0,3,2][(T*7|0)%4],ikot=(x,n)=>((x%n)+n)%n;
const TSUPER={id:'tsuper',code:'tsuper',shirt:'#fbfbf6',trim:'#cfd8dc',pants:'#3b4f7a',hair:'#1f1512',skin:'#b97a48'};
const lagay=(g,c,x,y)=>lapat(g,c,x,y-c.height/c._s),puno=k=>lapit('uwi'+k,()=>tree(k,true)),bagay=(k,f)=>lapit('uwi'+k,f);
const tayo=(g,id,d,fr,pose,x,y)=>{shadow(g,x,y-.6,8,1.9);lapat(g,tao(id,d,fr,pose),x-13,y-33);};
const langit=(g,h,a,b)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,h);};
const araw=(g,x,y,r)=>{E(g,'rgba(251,227,164,.3)',x,y,r*2.1);E(g,'rgba(251,227,164,.45)',x,y,r*1.5);E(g,C.sun,x,y,r);};
const ulap=(g,T,l)=>{for(const[x0,y,v]of l){const x=ikot(x0+T*v,W+48)-24;P(g,'rgba(251,243,223,.82)',`M${x-14} ${y+5}q-2 -5 4 -5.6q1 -5.4 7 -4.6q5 -3.6 9 .8q6 -.6 6 4.4q4 1.4 2 5z`);}};
const burol=(g,w,y)=>{P(g,C.h1,`M0 ${y+2}V${y-7}`+Array.from({length:Math.ceil(w/44)},(_,i)=>`q11 ${i%2?-11:-15} 22 ${i%2?-2:1}t22 ${i%2?1:0}`).join('')+`V${y+2}z`);
 P(g,mix(C.h2,C.gd,.25),`M0 ${y+2}V${y-3}`+Array.from({length:Math.ceil(w/52)},(_,i)=>`q13 ${i%2?-8:-5} 26 0t26 0`).join('')+`V${y+2}z`);};
const damuhan=(g,x0,w,y0,y1,k)=>{B(g,DA,x0,y0,w,y1-y0);const n=w*(y1-y0);for(let i=0;i<n/170;i++)E(g,DA2,x0+N(i,k)*w,y0+2+N(k,i)*(y1-y0-3),6+N(i,k+1)*7,1.3);for(let i=0;i<n/60;i++){const y=y0+4+N(k+2,i)*(y1-y0-4);damo(g,x0+2+N(i,k+3)*(w-4),y,DD,.8);}};
const bulaklak=(g,x,y,c)=>{Ln(g,C.lg,x,y+4,x,y+1,.7);for(let i=0;i<5;i++)E(g,c,x+Math.cos(i*1.257)*1.3,y+Math.sin(i*1.257)*1.3,1);E(g,c===C.oc?C.tc:C.oc,x,y,.8);};
// ---- the drawings made for this story, the same sizes as the pixel ones
const EROPLANO=()=>bagay('ero',()=>pk(60,27,g=>{
 P(g,C.tc,'M2.6 .8h5.4l7.6 9.6h-10.6z');P(g,C.te,'M4 3.6h6l5.4 6.8h-10z');E(g,C.sun,7.4,5,1.5);
 P(g,'#e9dcc0','M2 11.4q.4 -1.6 3 -1.6h42q6.6 .6 8 4.2q-.4 3.8 -7 4h-39q-5.4 -.6 -7 -6.6z');P(g,'#cfbf9f','M3.6 14.8h51.2q-1.2 3 -6.8 3.2h-39q-4 -.4 -5.4 -3.2z');B(g,C.te,5,14.2,49.4,1.1);
 for(let x=14;x<46;x+=4)B(g,C.te,x,11.4,2.1,2.3,.8);P(g,C.ink,'M49.4 11.2h3.2q1.5 .8 1.9 2.1h-5.1z');P(g,C.tc,'M.8 10.2h8.6l1.6 1.7h-9.6z');
 P(g,'#b3a999','M18.6 16.6h17l-6.4 4.2h-7.2z');B(g,'#8f8779',23.6,18.8,8.6,4.2,2);E(g,C.ink,31.6,20.9,1,1.7);
 for(const x of[17.4,41.4]){B(g,'#8f8779',x-.5,17.6,1.1,5);E(g,C.hr,x,23.4,2.5);E(g,C.bato,x,23.4,1);}}));
// the airport hall: its door is taller than a person
const TERMINAL=()=>bagay('term',()=>pk(64,62,g=>{
 B(g,'#e8d5ab',51,9,8,52.4);B(g,dk('#e8d5ab',.1),56,9,3,52.4);B(g,C.te,48,5,14,7.4,1);B(g,SALA2,49.2,6.2,11.6,4.6,.6);B(g,C.tc,46.6,1.4,16.8,4,1.6);
 B(g,'#f0deb6',1,23,50,38.4);B(g,'#dcc593',1,56.6,50,4.8);P(g,C.tc,'M-.2 24.6l2.6 -6h47.2l2.6 6z');B(g,dk(C.tc,.2),0,23.8,52,1.3);
 B(g,C.br,3.6,30,14,31.4,[1.2,1.2,0,0]);for(const x of[5,11.2]){B(g,SALAMIN,x,31.6,5,29.8,.5);B(g,SALA2,x+.8,33,1.2,20,.6);}
 B(g,BU,19,27.4,31,9.8,1.2);titik(g,C.mr,'MABUHAY',34.5,32.5,6.4,28);
 for(const x of[19.4,30.4,41.4]){B(g,C.br,x,41.6,9.2,12.8,.9);B(g,SALAMIN,x+1,42.6,7.2,10.8,.4);B(g,SALA2,x+1.6,43.4,1.2,8.4,.6);}}));
const BANDILA=()=>bagay('flag',()=>pk(16,40,g=>{B(g,BAKAL,1,1,1.8,38.6,.9);E(g,C.oc,1.9,1.3,1.3);B(g,'#3f6486',2.8,2.2,12.4,4);B(g,C.tc,2.8,6.2,12.4,4);P(g,BU,'M2.8 2.2l5.6 4l-5.6 4z');E(g,C.oc,4.6,6.2,.9);}));
// a tricycle, from the side of its sidecar. The two openings are left clear for the rider and the driver
const TRAYSIKEL=()=>bagay('trike',()=>pk(67,46,g=>{
 B(g,'#c9a36a',11.6,.8,13,6.6,1);B(g,C.mr,11.6,3.2,13,1.2);B(g,C.cr,17.3,.8,1.5,6.6);
 P(g,C.tc,'M3.6 11.6q.2 -4.8 4 -4.8h45q3.6 .4 4 4.8z');B(g,lt(C.tc,.3),7,7.3,46,1,.5);B(g,C.oc,3.6,10.4,53,1.4,.6);for(let i=0;i<9;i++)E(g,i%2?C.cr:C.te,9+i*5.2,8.9,.9);
 for(const x of[6,27,47])B(g,BAKAL,x,11.4,1.8,14.6);Ln(g,SALA2,51.6,12.4,54.4,22.4,1.7);
 P(g,C.te,'M4.6 25h42.4v11.4h-38q-4.4 -1 -4.4 -5z');B(g,lt(C.te,.3),4.8,25,42,1.5,.7);B(g,C.oc,5,30,41.8,1.7);P(g,C.cr,'M20 33.9l3 -2.7l3 2.7l-3 2z');B(g,C.te,46,27,2.4,9,.6);
 P(g,C.tc,'M48.6 30.8q.4 -4.4 4 -4.2q3.2 .2 3.2 4.2z');B(g,'#8f8779',49,31,6.2,6,1.2);B(g,C.ink,50,33,4,1.2,.5);Ln(g,'#6b625a',56.4,23.4,60.4,39,1.7);Ln(g,C.ink,53.4,21.8,58.6,21.4,1.5);E(g,C.sun,60.4,25.2,1.9);S(g,C.tc,'M55 36q1.4 -3.6 5.6 -3.6t5 3',1.5);
 for(const x of[15,60]){E(g,C.hr,x,40.2,5.3);E(g,C.bato,x,40.2,2.3);E(g,C.bato2,x,40.2,.9);}}));
const KARATULA=()=>bagay('bayan',()=>pk(36,30,g=>{for(const x of[5,28])B(g,C.br,x,12,3,17.6,.6);B(g,C.br2,1,1,34,13.4,1.8);B(g,BU,2.2,2.2,31.6,11,1.1);titik(g,C.mr,'BAYAN',18,7.9,7.4,28);}));
// the traveller's blue suitcase, out of the painted luggage
const MALETA=()=>bagay('maleta',()=>pk(16,27,g=>{const c=PA.BAGAHE(),s=c._s;g.drawImage(c,29*s,0,15*s,27*s,0,0,15,27);}));
const sakay3=(g,x,y,T,galaw)=>{const b=galaw&&(T*9|0)%2?.6:0;y=y-46+b;shadow(g,x+36,y+45.4-b,32,2.6);
 for(const[c,a,w]of[[tao('me','r'),8,19],[lapit('tsuper',()=>person(TSUPER,'r',0)),29,18]]){g.save();g.beginPath();g.rect(x+a,y+11.8,w,13.8);g.clip();B(g,'rgba(59,37,48,.14)',x+a,y+11,w,15);lapat(g,c,x+a+(w-26)/2,y+4);g.restore();}
 lapat(g,TRAYSIKEL(),x,y);if(galaw)for(let i=0;i<3;i++){const q=(T*1.6+i/3)%1;E(g,'rgba(251,243,223,'+(.6-q*.6).toFixed(2)+')',x-3-q*14,y+42-q*5,1.2+q*2);}};
// ---- what stands still
const PALIPARAN=()=>likuran('uwi1',()=>pk(W,H,g=>{
 // an island far off, with a cone mountain, and the sea
 P(g,C.h1,'M8 74Q34 62 43 45.4h6Q58 62 84 74z');P(g,lt(C.h1,.45),'M43 45.4h6l2.2 4.4l-2.4 -1l-2.6 2l-2.8 -1.8l-2.6 1.2z');P(g,mix(C.h1,C.h2,.5),'M-2 74q10 -9 22 -3t24 1v3zM66 74q12 -11 30 -7t34 7z');
 B(g,'#4f9a96',0,72,W,15);for(let i=0;i<22;i++)Ln(g,i%3?'#6fb0aa':'#f0c98c',N(i,5)*W,74+N(5,i)*10,N(i,5)*W+5+N(i,2)*5,74+N(5,i)*10,.7);
 damuhan(g,0,W,86,98,3);B(g,'#938a93',0,98,W,22);for(let i=0;i<60;i++)E(g,i%2?'#a39aa1':'#857c86',N(i,9)*W,100+N(9,i)*18,1.6,.5);B(g,C.cr,0,99,W,1);B(g,C.cr,0,118,W,1);for(let x=4;x<W;x+=18)B(g,C.cr,x,108,9,1.8,.6);damuhan(g,0,W,120,H,4);
 for(const[x,y,c]of[[14,123,C.pk],[60,126,BU],[122,124,C.oc],[160,126,C.pk]])bulaklak(g,x,y,c);
 shadow(g,142,97.6,33,2);lagay(g,BANDILA(),90,98);lagay(g,TERMINAL(),110,98);}));
// the road to town. d = how far the tricycle has come; the far hills follow more slowly
const LAYO=340,LAPAD=W+LAYO,TAAS=112,Y0=H-TAAS;
const MALAYO=()=>likuran('uwi2a',()=>pk(W+54,64,g=>{burol(g,W+54,62);}));
const DAAN=()=>likuran('uwi2',()=>pk(LAPAD,TAAS,g=>{g.translate(0,-Y0);
 // rice fields with their dikes
 B(g,'#a9c05c',0,62,LAPAD,37);for(let k=0;k<13;k++){const x=k*44-8;P(g,k%3===1?'#c2cb66':k%3?'#98b655':'#b5c862',`M${x} 62h44l-12 36h-44z`);if(k%3===2)for(let i=0;i<5;i++)Ln(g,'#9ccabc',x+2-i*2,67+i*6,x+34-i*2,67+i*6,1.3);}
 for(let j=0;j<6;j++)for(let i=0;i<LAPAD/5;i++){const x=i*5+N(i,j)*3,y=66+j*6;Ln(g,j%2?'#7f9f48':'#8cab50',x,y,x+.4,y-2.2,.6);}for(let k=0;k<13;k++)S(g,'#7c8f45',`M${k*44-8} 62l-12 36`,1.3);
 damuhan(g,0,LAPAD,98,104,6);for(const x of[78,172,262,340]){shadow(g,x+22,81.6,7,1.6);lagay(g,puno('niyog'),x,82);}shadow(g,237,80.6,15,2);lagay(g,bagay('kal',()=>PA.KAL(0,true)),214,81.4);
 shadow(g,0,101.4,28,2);lagay(g,TERMINAL(),-34,102);lagay(g,KARATULA(),LAYO+126,103);
 B(g,'#938a93',0,104,LAPAD,20);for(let i=0;i<150;i++)E(g,i%2?'#a39aa1':'#857c86',N(i,9)*LAPAD,106+N(9,i)*16,1.6,.5);B(g,'#cdc3b0',0,103.4,LAPAD,1.3);B(g,'#cdc3b0',0,123,LAPAD,1.3);for(let x=4;x<LAPAD;x+=24)B(g,C.oc,x,113,11,1.7,.6);
 damuhan(g,0,LAPAD,124.2,H,7);for(let i=0;i<16;i++)bulaklak(g,10+i*32+N(i,4)*14,126.5,[C.pk,BU,C.oc][i%3]);}));
const PLASA=()=>likuran('uwi3',()=>pk(W,H,g=>{burol(g,W,92);B(g,'#e4d0a6',0,92,W,40);for(let j=0;j<5;j++)for(let i=-1;i<15;i++){const n=N(i,j+3);if(n>.2)B(g,n>.8?'#eddfbb':'#d8c192',i*13+(j%2)*6.5+1,93.4+j*8,11.4,6.6,1.6);}B(g,'#cdc3b0',0,91.4,W,1.6);
 shadow(g,46,92.6,42,2);shadow(g,105,92.4,6,1.5);shadow(g,147,92.4,24,1.8);lagay(g,bagay('pan',()=>PB.PANADERYA(true)),2,92);lagay(g,bagay('ilaw',()=>PB.ILAW()),97,92);lagay(g,bagay('silungan',()=>PB.SILUNGAN()),121,92);}));
const BAHAY=()=>likuran('uwi4',()=>pk(W,H,g=>{burol(g,W,40);damuhan(g,0,W,39,115,9);E(g,'rgba(251,227,164,.28)',62,112,58,17);
 banana(g,167,76,.5);lagay(g,puno('niyog'),0,76);shadow(g,21,75.4,7,1.6);
 for(const[x,y,c]of[[12,104,C.oc],[60,62,BU],[152,110,C.oc],[20,96,C.pk],[8,86,BU],[108,111.5,C.pk]])bulaklak(g,x,y,c);
 B(g,'#e3bd6a',0,114,W,18);let d='M0 115.6';for(let x=0;x<=W;x+=8)d+=`L${x} ${113.6+N(x,2)*1.8}`;P(g,'#e3bd6a',d+`V118H0z`);for(let i=0;i<26;i++)E(g,i%2?'#d2a552':'#eed192',N(i,11)*W,118+N(11,i)*12,2.6,.8);
 shadow(g,124,105.4,42,2.6);lagay(g,bagay('kubo',()=>PA.KUBO()),72,106);}));
// ---- the four pictures
export const GUHIT={
 eroplano(g,p,T){langit(g,76,C.sky1,'#fbdca4');araw(g,24,20,7);ulap(g,T,[[70,18,2],[124,32,3],[176,48,1.5]]);lapat(g,PALIPARAN(),0,0);
  const a=lambot(bahagi(p,0,.6)),b=lambot(bahagi(p,.6,.92)),x=mula(-62,4,a)+b*18,y=mula(4,86,a);
  E(g,'rgba(59,37,48,'+(.1+a*.16).toFixed(2)+')',x+29,113,8+a*16,2);lapat(g,EROPLANO(),x,y);},
 traysikel(g,p,T){const d=lambot(p)*LAYO,galaw=p>.03&&p<.96;langit(g,64,'#f5b673','#fbe6b8');araw(g,138,22,6.5);ulap(g,T,[[40,16,1.5],[120,30,2]]);lapat(g,MALAYO(),-d*.15,0);lapat(g,DAAN(),-d,Y0);sakay3(g,mula(22,48,lambot(p)),122,T,galaw);},
 dyip(g,p,T){langit(g,92,'#8fc0bd','#f3e0b0');ulap(g,T,[[36,14,1.5],[130,18,2]]);lapat(g,PLASA(),0,0);
  const a=lambot(bahagi(p,0,.3)),c=bahagi(p,.4,.52),e=bahagi(p,.5,.66),f=bahagi(p,.72,1),jx=108+f*f*96;
  if(c<1)tayo(g,'dong',c?'r':'l',c?lakad(T):0,!c&&p>.06&&(T*4|0)%2?'lift':'',mula(94,126,c),122);
  if(e<1)tayo(g,'me','r',a<1||e?lakad(T):0,'',e?mula(72,126,e):mula(-14,72,a),122);
  shadow(g,jx+33,123.2,31,2.4);lapat(g,bagay('jeep',()=>PB.JEEP()),jx,88+(f>0&&f<1&&(T*9|0)%2?.6:0));},
 bukid(g,p,T){langit(g,44,'#f2a05c','#fbe3b0');araw(g,58,24,6.5);ulap(g,T,[[24,10,1.5],[60,22,2]]);lapat(g,BAHAY(),0,0);
  const a=lambot(bahagi(p,0,.3)),b=lambot(bahagi(p,.38,.56)),c=bahagi(p,.6,.86),jx=mula(-70,106,a)+c*c*76,tapos=b>=1;
  tayo(g,'lola',tapos?'r':'d',0,(!tapos||p<.8)&&p>.3&&(T*4|0)%2?'lift':'',36,113-(tapos&&p<.86?Math.abs(Math.sin(T*8)*2):0));
  if(p>=.38){const x=mula(92,58,b),y=mula(128,115,b);lapat(g,MALETA(),x+9,y-27);tayo(g,'me','l',tapos?0:lakad(T),'',x,y);}
  if(c<1){shadow(g,jx+33,129.2,31,2.4);lapat(g,bagay('jeep',()=>PB.JEEP()),jx,94+((a<1||c>0)&&(T*9|0)%2?.6:0));}
  if(p>.72)puso(g,47,74.6-Math.sin(T*4)*2);}};
