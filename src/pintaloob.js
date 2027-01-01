// The rooms, painted (stage 3 of the warm painterly look): the hut of Lola, the stone house, its upstairs, and the classroom.
// Every picture has the size in dots and the foot point of the pixel picture of the same name (src/art.js, src/gusali.js, src/bayan.js),
// and everything that is painted into a room stands on the same tiles as before: nothing about walking, tapping or doors changes.
// A window is painted by day in the room itself; BINTANA gives the same window at dusk and at night, laid over it by the scene.
import{C,mix,dk,lt,N,P,S,E,B,Ln,pk,art,pot,limot}from'./pinta.js';
import{titik,sawali,bato}from'./pintagusali.js';
import{PA,PB,PG}from'./pintabukid.js';
// what lies outside the walls: a deep warm brown, never black
export const LABAS=C.ink;
const DILIM='#4a3038',LOOB='#472b2c',NARRA=['#ab6a40','#a05f38'],TABLA=['#c38d5a','#b98250'],SILID=['#cfa56e','#c69a62'],LILIM='rgba(59,37,48,.16)';
// a floor of long boards in two tones: seams and a little grain, no outline
const sahig=(g,x,y,w,h,[a,b],ph=6,z=1)=>{B(g,a,x,y,w,h);for(let j=0;j*ph<h;j++){const Y=y+j*ph,H=Math.min(ph,h-j*ph);if(j%2)B(g,b,x,Y,w,H);if(j)Ln(g,dk(a,.13),x+.3,Y,x+w-.3,Y,.32);
  for(let i=0;i<4;i++){const X=x+2+N(j*5+i,z)*(w-4);if(i<2)Ln(g,dk(a,.15),X,Y+.5,X,Y+H-.5,.32);else Ln(g,lt(a,.16),X,Y+H*.5,Math.min(x+w-1,X+5+N(i,j+z)*6),Y+H*.5,.3);}}};
// floor tiles of two colours
const baldosa=(g,x,y,nx,ny,a,b,s=8)=>{B(g,a,x,y,nx*s,ny*s);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if((i+j)%2===0)B(g,b,x+i*s+.5,y+j*s+.5,s-1,s-1,1);};
// ---- what is seen through a window. ph: 0 day, 1 dusk, 2 night
const grad=(g,x,y,h,a,b)=>{const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);return q;};
const tanaw=(g,x,y,w,h,ph)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=ph===1?grad(g,x,y,h,C.sky1,C.sky2):ph===2?grad(g,x,y,h,'#33284f','#5d4c7c'):grad(g,x,y,h,lt(C.te2,.42),lt(C.cr,.3));g.fillRect(x,y,w,h);
 if(ph===1)E(g,C.sun,x+w*.56,y+h*.62,w*.2);if(ph===2){E(g,C.sun,x+w*.7,y+h*.26,w*.11);for(const[a,b]of[[.2,.2],[.42,.42],[.3,.6],[.86,.52],[.55,.12]])E(g,C.cr,x+w*a,y+h*b,.32);}
 E(g,ph===1?C.h1:ph===2?'#2c2547':C.gd,x+w*.26,y+h,w*.55,h*.36);E(g,ph===1?C.h3:ph===2?'#233a3a':C.lg,x+w*.84,y+h,w*.5,h*.27);g.restore();};
// the glass of a hut window: the view, the bar down the middle, two small pots on the sill
const salamin=(g,x,y,w,ph)=>{tanaw(g,x,y,w,18,ph);Ln(g,C.mr,x+w/2,y,x+w/2,y+18,.9);pot(g,x+w*.26,y+18.3,.15,ph===2?dk(C.tc,.25):C.tc);pot(g,x+w*.76,y+18.3,.14,ph===2?dk(C.oc,.25):C.oc);};
// a hut window that opens outward: louvred teal shutters on each side, a maroon frame. X = the left edge, W = the whole width
const durungawan=(g,X,W)=>{const sw=W>20?4.6:3,gx=X+sw+1.4,gw=W-2*sw-2.8;for(const x of[X,X+W-sw]){B(g,C.te,x,11.6,sw,21.4,.8);for(let j=0;j<6;j++)Ln(g,C.te2,x+.8,13.6+j*3.4,x+sw-.8,13.6+j*3.4,.6);}
 B(g,C.mr,X+sw,12,W-2*sw,21,1);salamin(g,gx,13.4,gw,0);B(g,C.mr,X+sw-1,31.6,W-2*sw+2,2.6,.9);return[gx,13.4,gw];};
// capiz: small panes of shell in a wooden lattice. They glow by day, warm at dusk, and are dull and cool at night
const KAPIS=[['#f8efd9','#f0e3c4'],['#f8cd8e','#f2b877'],['#958fb0','#8580a4']];
const kapis=(g,x,y,ph)=>{for(let a=0;a<4;a++)for(let b=0;b<3;b++)B(g,KAPIS[ph][(a+b)%2],x+a*6,y+b*6,5,5,.8);};
const bintanangKapis=(g,x,y,kurtina)=>{B(g,C.br2,x,y,28,21,1.2);kapis(g,x+2,y+2,0);for(const a of[x-3,x+26]){B(g,kurtina,a,y-1,5,23.4,[0,0,2.2,2.2]);Ln(g,lt(kurtina,.28),a+1.6,y+.4,a+1.6,y+20.6,.7);Ln(g,dk(kurtina,.14),a+3.5,y+.4,a+3.5,y+21,.6);}B(g,C.br2,x-4.4,y-2.2,36.8,1.9,.9);};
// jalousie: glass slats
const HALOS=[lt(C.te2,.5),'#f3bd84','#6d6690'];
const halos=(g,x,y,ph)=>{for(let j=0;j<6;j++)B(g,HALOS[ph],x,y+j*3,6,2,.5);};
// beyond the azotea: the sky and the tops of the trees of the farm
const tanawAzotea=(g,x,y,ph)=>{g.save();g.beginPath();g.rect(x,y,80,11.6);g.clip();g.fillStyle=ph===1?grad(g,x,y,11.6,C.sky1,C.sky2):ph===2?grad(g,x,y,11.6,'#33284f','#55467a'):grad(g,x,y,11.6,lt(C.te2,.42),lt(C.te2,.62));g.fillRect(x,y,80,11.6);
 if(ph===2)for(const[a,b]of[[6,2],[21,4.4],[39,1.6],[58,3.6],[72,2]])E(g,C.cr,x+a,y+b,.34);
 const[t0,t1]=ph===1?[C.h3,mix(C.h3,C.lg,.4)]:ph===2?['#22383a','#2c4646']:[C.h3,C.lg];for(const[a,r]of[[8,7],[24,9],[42,7],[58,10],[74,7]]){E(g,t0,x+a,y+12.6,r,r*.86);E(g,t1,x+a-1.6,y+11.6,r-3.2,(r-3.2)*.8);}g.restore();};
// the same window at dusk (ph 1) and at night (ph 2): a small picture that covers only the glass
const BINTANA=(k,w,ph)=>art('bint'+k+w+'_'+ph,()=>k==='k'?pk(w,18.6,g=>salamin(g,0,0,w,ph)):k==='c'?pk(23,17,g=>{B(g,C.br2,0,0,23,17);kapis(g,0,0,ph);}):k==='j'?pk(6,17,g=>{B(g,C.br,0,0,6,17);halos(g,0,0,ph);}):pk(80,11.6,g=>tanawAzotea(g,0,0,ph)));
// a framed frame round the room, in the colour of old wood, so the floor does not meet the dark with a hard corner
const kuwadra=(g,x,y,w,h,px,pw)=>{B(g,C.br2,x-2.4,y-1.6,w+4.8,h+4,2);B(g,C.br2,px-2.4,y+h,pw+4.8,200);};
// ---- the hut: sawali walls, board floor, shutters open to the hills, a banig under the low table
const ROOM=()=>art('room',()=>pk(192,144,g=>{
 B(g,LABAS,0,0,192,144);kuwadra(g,16,4,160,124,96,16);
 g.save();g.beginPath();g.rect(16,6,160,40);g.clip();sawali(g,16,6,160,40);g.restore();B(g,C.wd2,16,4,160,3.6);B(g,C.wd2,16,44.2,160,3.8);for(const x of[16,173])B(g,C.br,x,6,3,38.4);
 sahig(g,16,48,160,80,TABLA,5,2);B(g,TABLA[0],96,128,16,16);B(g,lt(TABLA[0],.18),96,128,16,1.6);
 // a round rag mat at the door
 E(g,C.te,104,137.6,6.4,3);E(g,C.oc,104,137.6,4.4,2);E(g,C.tc,104,137.6,2.2,1);
 durungawan(g,40,24);durungawan(g,132,17);
 // on the wall over the bed: a braid of garlic and a small oil lamp on its shelf
 Ln(g,C.br2,21.6,9,21.6,13,.5);for(const[x,y]of[[21.6,14.2],[20.6,17],[22.6,19.4],[21.4,22.2]])E(g,C.cr,x,y,1.7,1.5);
 B(g,C.br,26,28.4,10,1.5,.6);B(g,C.te,29,25.6,4,2.8,[.6,.6,1,1]);B(g,lt(C.cr,.4),29.7,21.4,2.6,4.4,[1.3,1.3,.3,.3]);E(g,C.oc,31,24,.8,1.3);
 // the banig: a woven mat with slanting stripes, under the low table
 B(g,C.tc,52,94,74,28,1.6);g.save();g.beginPath();g.roundRect(52,94,74,28,1.6);g.clip();for(let i=-4;i<12;i++)Ln(g,i%2?C.oc:lt(C.tc,.3),50+i*8,123,57+i*8,93,i%2?1.3:.7);g.restore();B(g,dk(C.tc,.16),52,94,74,1.4,.7);B(g,dk(C.tc,.16),52,120.6,74,1.4,.7);}));
// the bed: a papag with a striped blanket; in the stone house the bed of Lola is of narra, with a lilac blanket
const BED=malaki=>art('higaan'+(malaki?2:1),()=>pk(40,42,g=>{g.translate(1,0);const f=malaki?C.br2:C.br,k=malaki?C.lila:C.te;E(g,LILIM,19,40.4,17.5,1.6);
 B(g,f,2,4,34,36,1.8);B(g,malaki?dk(C.br2,.12):C.br2,2,2.6,34,4.4,[2,2,.6,.6]);if(malaki)for(let i=0;i<4;i++)E(g,C.wd,8+i*7.4,4.8,2,1.3);
 B(g,C.cr,4,7.4,30,30.4,1.4);B(g,malaki?lt(C.pk,.25):C.pk,6,9,12,7,3);B(g,malaki?C.cr:C.oc,20,9,12,7,3);if(malaki)B(g,dk(C.cr,.08),20,14.2,12,1.8,[0,0,3,3]);
 B(g,k,4,18.6,30,19.2,[0,0,1.4,1.4]);for(let i=0;i<6;i++)Ln(g,lt(k,.42),7+i*4.8,21.6,7+i*4.8,36.6,.9);B(g,lt(k,.3),4,18.6,30,2.2);B(g,dk(f,.1),2,37.6,34,2.6,1);}));
// the stove of the hut: two clay kalan on a wooden bench with a bed of ash, firewood under it, a palayok and a kawali on top
const apoy=(g,x,y,s=1)=>{P(g,C.sky1,`M${x-2.6*s} ${y}q${-.6*s} ${-3*s} ${1.2*s} ${-4.8*s}q${.2*s} ${1.6*s} ${1.4*s} ${1.8*s}q${.2*s} ${-1.6*s} ${1.4*s} ${-2.6*s}q${2*s} ${2.8*s} ${1.2*s} ${5.6*s}z`);E(g,C.sun,x,y-1.2*s,1.4*s,1.5*s);};
const palayok=(g,x,y,c=dk(C.tc,.42))=>{E(g,c,x,y,7.4,5);B(g,dk(c,.12),x-5.6,y-5.6,11.2,2.2,1.1);E(g,dk(c,.12),x,y-6.2,1.5,1.1);E(g,lt(c,.2),x-3.6,y-1.2,1.4,2);};
const kawali=(g,x,y)=>{P(g,'#54434c',`M${x-8} ${y-2.6}h16q-1 5.4-8 5.4t-8-5.4z`);E(g,'#3f3340',x,y-2.6,6.4,1.3);Ln(g,C.br2,x+7.6,y-2,x+11.6,y-3.2,1.4);};
const KALAN=()=>art('kalan',()=>pk(54,40,g=>{E(g,LILIM,27,38.6,25,1.5);for(const x of[5,45])B(g,C.br2,x,26,4,13,[0,0,1,1]);
 B(g,dk(C.br2,.1),7,32,40,2);for(let i=0;i<6;i++){E(g,C.wd,13+i*5.6,30.2,2.3);E(g,lt(C.wd,.3),13+i*5.6,30.2,1.1);}
 B(g,C.br,3,22,48,5.6,1.2);B(g,C.bato,4.4,20.4,45.2,3,1.2);
 for(const x of[16,38]){P(g,C.tc,`M${x-8.4} 21.4q0-9.6 8.4-9.6t8.4 9.6z`);B(g,dk(C.tc,.16),x-6.4,10.6,12.8,2.2,1.1);P(g,LOOB,`M${x-4.2} 21.4q0-6 4.2-6t4.2 6z`);apoy(g,x,21.2,.62);}
 palayok(g,16,6.4);kawali(g,37,10);}));
// the wardrobe of the hut: one door open on the clothes, one closed, a drawer
const damit=(g,l)=>{for(const[x,c,h]of l)B(g,c,x-.95,10,1.9,h,.8);};
const APARADOR=()=>art('aparador',()=>pk(26,50,g=>{E(g,LILIM,13,48.6,12,1.4);for(const x of[3,20])B(g,C.br2,x,45,3,4.2,.8);B(g,C.br,2,3,22,43.6,1.6);B(g,C.wd,1,1,24,3.8,1.6);
 B(g,LOOB,4,7,9,33,1);Ln(g,C.oc2,4.6,9.2,12.4,9.2,.7);damit(g,[[5.5,C.cr,18],[7.6,C.tc,22],[9.7,C.te,16],[11.7,C.lila,20]]);B(g,C.oc,4.6,36,7.6,3.4,.8);
 B(g,C.wd,13.6,7,8.6,33,1);B(g,lt(C.wd,.18),15,9,5.8,13,.8);B(g,lt(C.wd,.18),15,24,5.8,14,.8);E(g,C.oc,14.5,23.2,.8);B(g,C.wd,4,41.4,18,3.6,.8);E(g,C.oc,13,43.2,.8);}));
// the low table, with a plate of food
const TABLE=()=>art('tbl',()=>pk(38,24,g=>{E(g,LILIM,19,22.6,17,1.5);for(const x of[4.4,30.6])B(g,C.br2,x,13,3,9.4,[0,0,1,1]);B(g,C.br,2,4,34,10.4,1.6);B(g,C.wd,2,4,34,8.4,1.6);B(g,lt(C.wd,.24),2,4,34,2.6,[1.6,1.6,0,0]);
 E(g,C.lg,19,7.2,8.6,2.5);E(g,C.cr,19,6.8,6,2);E(g,C.oc,19,6.2,3.8,1.2);}));
// ---- the stone house: plaster over stone, narra floor, capiz windows, the kitchen on tiles, the long table, the sala with the family altar
const ROOM2=()=>art('room2',()=>pk(288,192,g=>{
 B(g,LABAS,0,0,288,192);kuwadra(g,16,4,256,172,144,16);
 B(g,C.cr,16,6,256,26);for(let i=0;i<40;i++)B(g,dk(C.cr,.05),18+N(i,4)*248,8+N(4,i)*21,4+N(i,i)*4,.9,.45);bato(g,16,32,256,12.6,12,4.2,false);
 B(g,C.br2,16,4,256,3.6);B(g,C.wd2,16,30,256,2);B(g,C.br2,16,44.4,256,3.6);for(const x of[16,67,169,220,269])B(g,C.br,x,6,3,38.4);
 sahig(g,16,48,256,128,NARRA,6,3);B(g,NARRA[0],144,176,16,16);B(g,lt(NARRA[0],.16),144,176,16,1.6);E(g,C.te,152,185.6,6.4,3);E(g,C.oc,152,185.6,4.4,2);E(g,C.mr,152,185.6,2.2,1);
 // the kitchen: tiles of clay and cream
 baldosa(g,160,48,14,6,'#efe0c2',lt(C.tc,.22));
 for(const x of[22,70])bintanangKapis(g,x,8,C.tc);
 // the partition of the bedroom, and a night table with a lamp beside the bed
 B(g,C.br2,104,4,7,76.6,[0,0,1,1]);B(g,C.br,105.8,4,2.2,75);B(g,dk(C.br2,.16),103,78,9,3,1);
 B(g,C.br2,54.8,52,7.6,11,1);B(g,C.br,56,53.4,5.2,2.8,.6);E(g,C.oc,58.6,58.8,.8);Ln(g,C.oc2,58.6,46.6,58.6,52,.9);P(g,C.sun,'M55 47l1.5-6.2h4.2l1.5 6.2z');
 B(g,C.te,44,84,56,10,2.2);B(g,C.te2,46,86,52,6,1.4);for(let i=0;i<6;i++)B(g,C.cr,49+i*8,88.2,4,1.6,.8);
 // a rocking chair beside the bed of Lola
 B(g,C.br2,81,43.6,14,4.6,[2.2,2.2,0,0]);B(g,C.br,82,48,12,10,.8);for(let i=0;i<3;i++)Ln(g,C.br2,84+i*4,49.4,84+i*4,57,.7);B(g,C.wd,81,57,14,5,1.4);E(g,C.oc,88,59.4,5,1.5);B(g,C.br2,80.4,61.6,2,3.2,.6);B(g,C.br2,93.6,61.6,2,3.2,.6);S(g,C.br2,'M78.6 64.4q9.4 2.4 18.8 0',1.2);
 // the stairs go up to the right, with a banister
 B(g,DILIM,131,5.6,15.4,19.4,[2,2,0,0]);for(let i=0;i<7;i++){B(g,i%2?C.wd:lt(C.wd,.14),114+i*3,59-i*6,30-i*3,6.2);B(g,C.wd2,114+i*3,63.6-i*6,30-i*3,1.6);}
 for(let i=0;i<5;i++)Ln(g,C.br2,114.6+i*4,52.4-i*8,114.6+i*4,61.6-i*8,.8);Ln(g,C.br2,113.6,49.6,132,12.4,1.8);B(g,C.br2,112,47,3.2,17.4,1);E(g,C.wd,113.6,46.6,2.2);
 // a clock on the wall
 E(g,C.br2,171,17,5.3);E(g,C.cr,171,17,3.9);Ln(g,C.ink,171,17,171,14.4,.6);Ln(g,C.ink,171,17,173,17.6,.6);
 // the kitchen counter, with shelves of plates and jars above it
 for(const y of[18,28])B(g,C.br,228.4,y,15.4,1.6,.6);for(const x of[232.4,239.6]){E(g,C.te2,x,14.6,2.1,3.3);E(g,C.cr,x,14.6,1.4,2.4);}for(const[x,c]of[[230.4,C.tc],[237.4,C.lg]]){B(g,c,x,23,4.2,5,1);B(g,C.oc,x,22.2,4.2,1.4,.6);}
 B(g,C.br,229,46,13,18,1);B(g,C.wd,230.6,49.6,9.8,12,.8);E(g,C.oc,235.5,54.6,.9);B(g,lt(C.bato,.4),228,43,15,4.4,1.2);E(g,C.oc2,235.5,41.6,4.4,1.9);for(const[x,c]of[[233.4,C.tc],[235.6,C.oc],[237.6,C.lg]])E(g,c,x,39.6,1.5);
 // the long rug under the dining table
 B(g,C.mr,122,102,132,40,2);B(g,C.oc,124,104,128,36,1.6);B(g,C.mr,126,106,124,32,1.2);B(g,'#8f3d48',129,109,118,26,1);for(let i=0;i<14;i++)for(const y of[112.5,131.5])P(g,C.oc,`M${135.5+i*8} ${y-1.8}l1.8 1.8l-1.8 1.8l-1.8-1.8z`);for(let i=0;i<33;i++){Ln(g,C.cr,123+i*4,100.4,123+i*4,101.8,.9);Ln(g,C.cr,123+i*4,142.2,123+i*4,143.6,.9);}
 // the sala, where you come in: a round rug, the sala set with cushions, a low table with flowers
 E(g,C.te,66,140,28,10);E(g,C.te2,66,140,24,8);E(g,C.te,66,140,18,5);E(g,C.oc,66,140,10,2);
 B(g,C.br2,40,153,50,7.6,[2.4,2.4,0,0]);B(g,C.br,40,160,50,15,1.6);B(g,C.wd,43,161,44,11,1.2);[C.tc,C.oc,C.te].forEach((c,i)=>{B(g,c,44+i*14,156,13,11,2.4);B(g,dk(c,.15),44+i*14,164.4,13,2.6,[0,0,2.4,2.4]);E(g,C.cr,50.5+i*14,160.2,1.5);});B(g,C.br2,40,158,4.4,17,1.2);B(g,C.br2,85.6,158,4.4,17,1.2);
 for(const x of[55,74.8])B(g,C.br2,x,138.4,2.2,3.8,.6);B(g,C.br,54,131,24,8,1.4);B(g,C.wd,54,131,24,2.6,[1.4,1.4,0,0]);E(g,C.cr,62,134.6,3.2,1.2);B(g,C.te,70,128.6,3,4.8,.8);E(g,C.pk,71.5,126.8,2.1);E(g,C.oc,71.5,126.8,.8);
 // the altar of the family in the sala, against the left wall: a santo, a candle on each side
 B(g,C.br2,16,140,16,36,[0,1.2,1.2,0]);B(g,C.br,17.2,142,13.6,14,.8);B(g,C.br,17.2,158,13.6,16,.8);E(g,C.oc,24,166,.9);B(g,C.wd,15.4,138,18.6,3,1);B(g,C.cr,16,137.4,17.4,1.3,.5);
 E(g,C.oc,24,125.8,3);P(g,C.cr,'M21.2 137.4q0-9.4 2.8-9.4t2.8 9.4z');P(g,C.te,'M20.4 137.4q.4-6.4 1.8-7.8l.9 7.8zM27.6 137.4q-.4-6.4-1.8-7.8l-.9 7.8z');E(g,'#c79a72',24,126.4,1.9);for(const x of[17.8,30.2]){B(g,C.cr,x-.9,132.2,1.8,5.4,.5);E(g,C.oc,x,130.6,.9,1.4);}
 // the tapayan, the clay jar of drinking water, in the corner of the kitchen
 E(g,LILIM,262,95,7,1.4);E(g,C.tc,262,88,7,7);E(g,lt(C.tc,.26),259.4,85.4,1.9,3);B(g,dk(C.tc,.2),257.4,79.4,9.2,3,1.2);B(g,C.br,258.2,77.4,7.6,2.2,1);
 // plants in clay pots
 pot(g,262,173,.4);pot(g,104,173,.4);
 // the platera, the cabinet of plates and glasses, beside the dining table
 B(g,C.br2,255.6,108,16,36,1.2);B(g,lt(C.te2,.5),257,110,13.2,14,.8);Ln(g,C.br2,257,117,270.2,117,.8);Ln(g,C.br2,263.6,110,263.6,124,.8);for(let i=0;i<3;i++)for(const y of[113.4,120.6])E(g,C.cr,259.4+(i>1?i*4+.6:i*2.4),y,1.1,2.1);
 B(g,C.br,257,126,13.2,16,.8);E(g,C.oc,263.6,133.6,.9);B(g,C.wd,254.4,106,18,2.8,1.2);E(g,C.oc2,263.6,104.6,5,1.9);for(const[x,c]of[[261,C.oc],[263.6,C.tc],[266.2,C.oc]])E(g,c,x,102.6,1.5);}));
// ---- upstairs: your own room, and the azotea over the farm
const ROOM3=()=>art('room3',()=>pk(224,160,g=>{
 B(g,LABAS,0,0,224,160);B(g,C.br2,13.6,2.4,196.8,144,2);
 B(g,C.cr,16,6,192,26);for(let i=0;i<30;i++)B(g,dk(C.cr,.05),18+N(i,6)*184,8+N(6,i)*21,4+N(i,i)*4,.9,.45);B(g,C.wd,16,32,192,12.6);for(let x=16;x<208;x+=12)B(g,lt(C.wd,.16),x+2.6,34.4,6.8,8,1);
 B(g,C.br2,16,4,192,3.6);B(g,C.wd2,16,30,192,2);B(g,C.br2,16,44.4,192,3.6);for(const x of[16,76,138,205])B(g,C.br,x,6,3,38.4);
 sahig(g,16,48,192,96,NARRA,6,5);
 for(const x of[26,146])bintanangKapis(g,x,8,C.te);
 // the stairwell: the steps go down into the dark, a railing on each side
 B(g,DILIM,97,34,30,30.4,1.2);for(let i=0;i<5;i++){const w=Math.max(6,26-i*5);B(g,i%2?C.wd:lt(C.wd,.14),99+i*3,58-i*5,w,5.2);B(g,C.wd2,99+i*3,61.8-i*5,w,1.4);}
 for(const x of[94,127]){B(g,C.br2,x,36,3,30,[0,0,1,1]);B(g,C.wd,x-1,34,5,3,1.2);}B(g,C.br2,94,44,36,2,1);
 // the desk under the window: books, a lamp, a notebook
 for(const x of[147,171])B(g,C.br2,x,61,2.2,4.2,.6);B(g,C.br,146,48,28,14,1.2);B(g,C.wd,150,52.4,9,4,.8);E(g,C.oc,154.5,54.4,.8);B(g,C.wd,145,46,30,4,1.2);B(g,lt(C.wd,.26),145,46,30,1.2,.6);
 for(const[x,c]of[[148,C.tc],[151,C.te],[154,C.oc]])B(g,c,x,38.4,2.7,7.6,.6);B(g,C.cr,160,43.2,8,2.8,.6);B(g,C.tc,160,43.2,8,1,.5);Ln(g,C.oc2,171.5,41,171.5,46,.9);P(g,C.sun,'M167.8 41.2l1.5-6.2h4.4l1.5 6.2z');
 // a rug in the middle of the room
 E(g,C.mr,88,104,34,13);E(g,C.oc,88,104,31,11);E(g,'#8f3d48',88,104,28,9);E(g,C.mr,88,104,18,5);E(g,C.oc,88,104,8,2);
 // shelves of books against the left wall, a plant in a clay pot
 B(g,C.br2,16,104,16,40,[0,1.2,1.2,0]);for(let j=0;j<3;j++){B(g,LOOB,17.2,106+j*12,13.6,10,.6);for(let i=0;i<4;i++)B(g,[C.tc,C.te,C.oc,C.lg][(i+j)%4],18+i*3.1,108+j*12,2.5,8,.5);}B(g,C.wd,15.4,102,18.6,3,1);
 pot(g,88,143,.4);
 // the azotea: stone tiles, open to the outside. Beyond the balustrade, the sky and the tops of the trees
 baldosa(g,128,112,10,4,C.bato,lt(C.bato,.32));B(g,C.wd2,126.4,110,81.6,2,1);B(g,C.wd2,126.4,110,2.4,34);
 B(g,LABAS,126,144,84,16);tanawAzotea(g,128,148.4,0);B(g,C.bato2,126,139,82,8);for(let x=131;x<205;x+=6)B(g,lt(C.bato,.2),x,140.4,2.6,5.4,1);B(g,lt(C.bato,.4),126,137,82,3.2,1.2);B(g,lt(C.bato,.2),126,146,82,2.4,1);
 pot(g,199,135,.36);for(const[a,b,c]of[[-4,-17,C.pk],[3,-18,C.oc],[0,-13,C.pk],[6,-12,C.cr]])E(g,c,199+a,135+b,1.3);}));
// your own bed upstairs: wide, with a carved headboard, two pillows and a woven blanket
const BED2=()=>art('bed2',()=>pk(50,44,g=>{E(g,LILIM,25,42.6,23,1.5);B(g,C.br2,1,1,48,10.4,[3.4,3.4,0,0]);B(g,C.br,3,3,44,6,1.6);for(let i=0;i<5;i++)E(g,C.wd,8.5+i*8.25,6,2.3,1.8);
 B(g,C.br,1,9,48,33,1.6);B(g,C.cr,3,11,44,28.4,1.2);for(const x of[6,28])B(g,lt(C.pk,.3),x,12,16,7.4,3);B(g,C.mr,3,21,44,18.4,[0,0,1.2,1.2]);for(let i=0;i<8;i++)B(g,i%2?C.tc:C.oc,4+i*5.5,23.4,2.6,15.6,.6);B(g,C.cr,3,21,44,2.2);B(g,C.br2,1,39.4,48,2.8,1);}));
// the stove of the stone house: glazed tiles under a dark stone top, the oven with its fire in the middle, a cupboard on each side
const KALAN2=()=>art('kalan2',()=>pk(54,42,g=>{E(g,LILIM,27,40.8,25.6,1.4);B(g,'#efe3c8',2,16,50,24,1.4);for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%2)B(g,lt(C.te2,.42),2.4+i*6.25,16.4+j*6,5.45,5.2,.8);
 B(g,'#5c4a54',1,12,52,4.8,1.4);B(g,'#78646f',1,12,52,1.3,.6);B(g,C.bato2,2,39,50,2.6,1);
 for(const x of[4,37]){B(g,C.br,x,23,13,15,1.2);B(g,C.wd,x+1.6,24.6,9.8,11.8,.8);E(g,C.oc,x+(x<20?10:3),30.6,.8);}
 B(g,'#54414a',19,20.4,16,18.6,[5,5,1,1]);B(g,LOOB,21.4,24,11.2,14.4,[4,4,0,0]);apoy(g,27,38.2,1.2);
 palayok(g,11,7.6,dk(C.tc,.2));B(g,C.oc2,22,5.4,10,6.8,1.6);B(g,dk(C.oc2,.2),21,4.4,12,1.9,.9);E(g,lt(C.oc2,.35),24.6,8.6,1,2);for(const x of[20.6,33.4])E(g,dk(C.oc2,.2),x,8,1.2);kawali(g,42,12);}));
// the wardrobe of the stone house: tall narra with a carved crown, a mirror on one door, drawers below
const APARADOR2=()=>art('aparador2',()=>pk(26,54,g=>{E(g,LILIM,13,52.8,12.4,1.3);for(const x of[2,20])B(g,C.br2,x,49.6,4,4,.8);P(g,C.br2,'M0 7.4q0-4.4 4-4.4h18q4 0 4 4.4z');E(g,C.wd,13,2.8,6,2.4);E(g,C.oc,13,2.8,2,1);B(g,C.br2,1,7,24,43.4,1.2);
 B(g,LOOB,3,9,9,29,.8);Ln(g,C.oc2,3.4,10.2,11.6,10.2,.7);for(const[x,c,h]of[[4.5,C.cr,19],[6.6,C.tc,23],[8.7,C.te,17],[10.7,C.oc,21]])B(g,c,x-.95,11,1.9,h,.8);
 B(g,C.wd,13,9,10,29,.8);B(g,lt(C.te2,.55),14.6,10.6,6.8,17.6,[3.4,3.4,.6,.6]);Ln(g,C.cr,16,13.6,17.4,19,.8);B(g,lt(C.wd,.18),14.8,30.4,6.4,5.8,.8);E(g,C.oc,13.9,24,.8);
 B(g,C.wd,3,39.6,20,4.2,.8);B(g,C.wd,3,44.8,20,4.2,.8);E(g,C.oc,13,41.7,.8);E(g,C.oc,13,46.9,.8);}));
// the long table of the stone house: a runner, a place set for four, flowers, and a chair at each end
const MESA2=()=>art('mesa2',()=>pk(118,30,g=>{E(g,LILIM,59,28.4,50,1.6);for(const x of[2,104]){B(g,C.br2,x,2,12,6.6,1.8);B(g,C.br,x+1,8,10,12,1.2);B(g,C.oc,x+2.4,9.6,7.2,5,.9);B(g,C.br2,x+1,20,2.2,6,.6);B(g,C.br2,x+8.8,20,2.2,6,.6);}
 for(const x of[15,57,100])B(g,C.br2,x,18,3,10,[0,0,1,1]);B(g,C.br,12,6,94,13.4,1.8);B(g,C.wd,12,6,94,10.4,1.8);B(g,lt(C.wd,.22),12,6,94,2.4,[1.8,1.8,0,0]);
 B(g,C.cr,20,7.2,78,7.8,1);B(g,C.tc,20,7.2,78,1.1,.5);B(g,C.tc,20,13.9,78,1.1,.5);
 for(const i of[0,1,4,5]){const x=26+i*13.2;E(g,C.te2,x,11,5,2.1);E(g,lt(C.cr,.5),x,10.8,3.8,1.5);E(g,C.oc2,x,10.5,2.2,.9);}
 for(const[x,c]of[[52,C.oc],[66,C.lg]]){E(g,C.te,x,11,4.2,2);E(g,c,x,10.4,2.8,1.1);}B(g,C.te,57.2,5.6,3.6,6,1);E(g,C.pk,57,3.6,2);E(g,C.oc,61,3,1.8);E(g,C.lg,59.2,5.6,1.2);}));
// the chest of Lola
const BAUL=()=>art('baulni',()=>pk(30,24,g=>{E(g,LILIM,17.6,22.6,11.6,1.4);B(g,C.br,7,9,21.4,14,1.4);B(g,C.wd,7,3,21.4,8,[3.6,3.6,.6,.6]);B(g,lt(C.wd,.22),8.4,3.6,18.6,1.8,.9);for(const x of[10,23.2])B(g,C.oc2,x,3,2.2,20,.6);B(g,C.oc,15.7,8,4,5.6,1);E(g,C.br2,17.7,10.8,.9);}));
// the calendar on the wall, and the framed pictures of the family
const PADER=()=>art('kalwall',()=>pk(16,18,g=>{E(g,C.br2,8,1.3,1);B(g,C.cr,1.4,2,13.2,15,1.2);B(g,C.tc,1.4,2,13.2,4.4,[1.2,1.2,0,0]);for(let j=0;j<3;j++)for(let i=0;i<4;i++)E(g,(i+j)%5===3?C.tc:C.oc2,3.8+i*2.8,9.2+j*2.6,.7);}));
const KUWADRO=n=>art('kuw'+n,()=>pk(14,13,g=>{B(g,[C.mr,C.te,C.oc2][n%3],0,0,14,13,1.3);B(g,C.cr,2,2,10,9,.6);g.save();g.beginPath();g.rect(2,2,10,9);g.clip();P(g,[C.pk,C.lila,C.te2][n%3],'M3 12.4q0-4.4 4-4.4t4 4.4z');E(g,['#b98058','#a36c48','#c79a72'][n%3],7,5.9,2);E(g,n%3===1?C.bato:C.hr,7,4.7,2.1,1.2);g.restore();}));
// ---- the classroom: the board, the alphabet, the map of the Philippines, jalousie windows in the side walls
const KLASE=()=>art('klase',()=>pk(192,160,g=>{
 B(g,LABAS,0,0,192,160);B(g,C.br2,5,2.4,182,144,2);B(g,C.br2,91.6,144,24.8,16);
 B(g,lt(C.gd2,.5),14,6,164,42);B(g,dk(C.tc,.08),14,42,164,6);B(g,C.br,14,4,164,3);for(const x of[14,175])B(g,C.br,x,6,3,38);
 sahig(g,14,48,164,96,SILID,8,7);
 B(g,C.cr,58,7,76,9,1);titik(g,C.mr,'A B K D E G H I L',96,11.8,5.4,70);
 B(g,C.br,56,17,80,26,1.4);B(g,C.h3,58,19,76,22,.8);titik(g,C.cr,'MAGANDANG',83,25.6,6,44);titik(g,C.cr,'ARAW PO',83,33.6,6,44);B(g,C.cr,62,39.4,5,1.2,.5);B(g,C.oc,72,39.4,3.6,1.2,.5);
 // the map of the Philippines
 B(g,C.br,24,10,28,32,1.2);B(g,lt(C.te2,.38),26,12,24,28,.6);for(const[x,y,a,b,r]of[[37,17.2,3.6,3.4,0],[37.8,22,2.4,3.2,.2],[40.2,25.8,2,1.4,0],[35,28.4,2,1.3,0],[41,30.2,3,1.4,0],[42,35,4.8,2.6,0],[30.4,30,1,3.4,.6]])E(g,C.lg,x,y,a,b,r);
 // bulletin board and electric fan
 B(g,C.br,142,20,30,22,1.2);B(g,C.oc,144,22,26,18,.6);for(const[x,y,c]of[[146,24,C.cr],[155,25,C.pk],[163,23,C.sun],[149,32,C.te2],[160,33,C.cr]])B(g,c,x,y,6,6,.6);
 B(g,C.bato2,155,6.6,6,1.4,.6);E(g,C.bato2,158,13,6.3);E(g,lt(C.bato,.55),158,13,5);for(let i=0;i<3;i++)E(g,C.te2,158+Math.cos(i*2.094+.4)*2.4,13+Math.sin(i*2.094+.4)*2.4,2.4,1.3,i*2.094+.4);E(g,C.te,158,13,1.2);
 // jalousie windows in the side walls
 for(const y of[60,92,120])for(const x of[6,178]){B(g,C.br,x,y,8,20,1);halos(g,x+1,y+1.5,0);}
 B(g,SILID[0],96,144,16,16);B(g,C.tc,96.6,146,14.8,6.4,1.6);B(g,lt(C.tc,.25),98.4,147.6,11.2,3.2,1);}));
// a wooden armchair, the writing arm on the right; the desk of the teacher
const UPUAN=()=>art('upuan',()=>pk(18,18,g=>{for(const[x,y,h]of[[2,12,5],[11,12,5],[15,10,7]])B(g,C.br2,x,y,2,h,.6);B(g,C.br,2,2,11,6.4,1.4);B(g,C.wd,2.8,3,9.4,2,.8);B(g,C.br,2,9,11,3.2,1);B(g,C.wd,9,7,8,3,1);}));
const LAMESA=()=>art('lamesa',()=>pk(32,20,g=>{E(g,LILIM,16,19,14,1);for(const x of[3,26])B(g,C.br2,x,15.4,3,4.4,.7);B(g,C.br,2,7,28,9.4,1);B(g,C.wd,13,9,9,4,.7);E(g,C.oc,17.5,11,.7);B(g,C.wd,1,2,30,5.4,1.2);B(g,lt(C.wd,.26),1,2,30,1.4,.7);B(g,C.tc,5,.2,8,2.6,.6);B(g,C.cr,20,1,7,2,.4);}));
// ---- the light of each room at dusk and at night.
// kahon: the walls [x0, y0, x1, y1] and the opening at the bottom [from, to]: the light stays inside them.
// bintana: [kind, width, x, y] of every window glass; ilaw: [x, y, reach, strength, flickers] of every lamp and fire
export const ILAW={
 kubo:{kahon:[13.6,2.4,178.4,130.4,93.6,114.4],bintana:[['k',12,46,13.4],['k',8.2,136.4,13.4]],ilaw:[[31,24,46,1,1],[104,58,30,.8,1],[104,96,74,.5]]},
 bato:{kahon:[13.6,2.4,274.4,178.4,141.6,162.4],bintana:[['c',0,24,10],['c',0,72,10]],ilaw:[[58.6,44,40,1],[200,58,34,.8,1],[24,131,26,.7,1],[188,112,96,.6],[66,148,56,.45]]},
 taas:{kahon:[13.6,2.4,210.4,146.4,126,210],bintana:[['c',0,28,10],['c',0,148,10],['a',0,128,148.4]],ilaw:[[171.5,38,48,1],[88,100,84,.5]]},
 klase:{kahon:[5,2.4,187,146.4,91.6,116.4],bintana:[60,92,120].flatMap(y=>[6,178].map(x=>['j',0,x+1,y+1.5])),ilaw:[[96,84,96,.6]]}};
// the big picture of each room is kept only while you are in it: bitaw lets go of the others (t = the textures of the scene, map = where you are now)
const SILID_NG={room:'house',room2:'house',room3:'taas',klase:'klase'};
// the town, the beach and the forest are one large picture each, and their waves and signs come along: they go too when you leave
const LABAS_NG={dlupa:'dagat',dbula:'dagat',dkubo:'dagat',cave:'gubat',...Object.fromEntries([0,1,2].flatMap(k=>[0,1,2,3].map(i=>['dalon'+k+i,'dagat'])))},LAHAT_NG={bayangr4:'bayan',...SILID_NG,...LABAS_NG};
const bitaw=(t,map)=>{for(const k in LAHAT_NG)if(LAHAT_NG[k]!==map){if(t.exists('P'+k))t.remove('P'+k);limot(k);}
 if(map!=='gubat')for(const k of Object.keys(t.list))if(k.startsWith('Plupa')){t.remove(k);limot(k.slice(1));}};
export const PL={BINTANA,ILAW,LABAS,bitaw};
Object.assign(PA,{ROOM,BED,KALAN,APARADOR,TABLE});Object.assign(PG,{ROOM2,ROOM3,BED2,KALAN2,APARADOR2,MESA2,BAUL,PADER,KUWADRO});Object.assign(PB,{KLASE,UPUAN,LAMESA});
