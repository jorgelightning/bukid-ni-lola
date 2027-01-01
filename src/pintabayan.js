// The bayan (the town), painted: stage 2 of the warm painterly change. The ground, every building outside, the plaza things and the festival pictures.
// Each picture has the name, the size in dots and the foot point of the pixel picture it replaces (src/bayan.js, src/gusali.js),
// so every door, person and tap stays where it was. The pictures are added to PB and PG; MAPA in pinta.js says the bayan is painted.
import{C,mix,dk,lt,N,P,S,E,B,Ln,pk,art,butilan,damo,banana,pot,shadow,GRASS}from'./pinta.js';
import{fig,mula}from'./pintatao.js';
import{KAL}from'./pintahayop.js';
import{titik}from'./pintagusali.js';
import{PB,PG,tree,cropArt}from'./pintabukid.js';
const BAKAL=mix(C.ink,C.te,.32),PADER='#ead9b6',PADER2='#dccaa2',PADER3='#f3e7cc',LOOB='#6a4a3c',LOOB2='#5b3d31';
// a roof of clay tiles in any colour: from a ridge a wide at y0 down to eaves b wide at y1
const bubong=(g,c,cx,y0,a,y1,b,rows=5)=>{P(g,c,`M${cx-a/2} ${y0}h${a}l${(b-a)/2} ${y1-y0}h${-b}z`);g.save();g.beginPath();g.moveTo(cx-a/2,y0);g.lineTo(cx+a/2,y0);g.lineTo(cx+b/2,y1);g.lineTo(cx-b/2,y1);g.closePath();g.clip();
 for(let j=1;j<=rows;j++){const y=y0+(y1-y0)*j/(rows+.3);for(let x=cx-b/2-2+(j%2)*2.6;x<cx+b/2;x+=5.2)S(g,dk(c,.2),`M${x} ${y}q2.6 2 5.2 0`,.55);}g.restore();B(g,dk(c,.22),cx-a/2-1.5,y0-2.8,a+3,3.8,1.8);B(g,dk(c,.3),cx-b/2-1,y1-1,b+2,3.2,1.2);};
// a roof of tin sheets (yero): the ribs run down the slope
const yero=(g,c,cx,y0,a,y1,b)=>{P(g,c,`M${cx-a/2} ${y0}h${a}l${(b-a)/2} ${y1-y0}h${-b}z`);for(let x=cx-b/2+2.4;x<cx+b/2-1;x+=3.6)Ln(g,dk(c,.13),cx+(x-cx)*a/b,y0+.6,x,y1-.6,.55);P(g,lt(c,.2),`M${cx-a/2} ${y0}h${a*.3}L${cx-b/2+b*.3} ${y1}H${cx-b/2}z`);for(let x=cx-b/2+2.4;x<cx-b/2+b*.3;x+=3.6)Ln(g,c,cx+(x-cx)*a/b,y0+.6,x,y1-.6,.5);B(g,dk(c,.2),cx-a/2-1,y0-2,a+2,3,1.4);B(g,dk(c,.26),cx-b/2-1,y1-1,b+2,2.8,1.1);};
// a window with a round top. x,y = the corner of its frame
const arko=(g,x,y,w,h,c=C.te)=>{B(g,C.br,x,y,w,h,[w/2,w/2,.8,.8]);B(g,c,x+1.2,y+1.2,w-2.4,h-2.2,[w/2-1.2,w/2-1.2,.4,.4]);P(g,lt(c,.28),`M${x+1.2} ${y+h*.45}q0 ${-h*.3} ${w/2-1.2} ${-h*.38}l${-w/2+1.2} ${h*.6}z`);};
// a flower of five petals
const bulak=(g,x,y,c,s=1)=>{for(let i=0;i<5;i++)E(g,c,x+Math.cos(i*1.257)*1.1*s,y+Math.sin(i*1.257)*1.1*s,.85*s);E(g,C.sun,x,y,.6*s);};
const BUL=[C.pk,lt(C.cr,.5),C.oc,'#c56a9a',C.tc];
// ---- the church: a cream front with a gable, the bell tower on the left, the convento on the right
const SIMBAHAN=()=>art('simb',()=>pk(124,122,g=>{
 B(g,PADER2,97,58,23,63.4);for(const y of[72,96])arko(g,104,y,9,15);P(g,C.tc,'M94.5 58.6l3 -11.6h23l3 11.6z');for(let x=97.4;x<116;x+=4.6)S(g,dk(C.tc,.2),`M${x} 53q2.3 1.8 4.6 0`,.55);B(g,dk(C.tc,.26),93.4,57,30.2,3,1.2);
 B(g,PADER2,4,36,23,85.4);B(g,PADER3,4,36,5.4,85.4);for(const y of[34,60,88])B(g,dk(PADER2,.12),2,y,27,3.2,1.2);
 B(g,C.mr,9.5,43,11,15.4,[5.5,5.5,0,0]);E(g,C.oc,15,50.2,3.2,3.4);B(g,C.oc,11.4,51.6,7.2,2.6,1.2);E(g,C.oc2,15,55,1,.9);arko(g,11.5,69,7,13);
 P(g,C.tc,'M2.4 34.4L15 17L27.6 34.4z');P(g,lt(C.tc,.2),'M2.4 34.4L15 17L10.6 34.4z');Ln(g,C.br,15,9.6,15,18,1.4);Ln(g,C.br,12.4,12.4,17.6,12.4,1.4);
 P(g,PADER,'M27 46.4L62 14L97 46.4z');B(g,PADER,30,44,64,77.4);for(let y=22;y<43;y+=7)Ln(g,PADER2,62-(y-14)*1.08+3,y,62+(y-14)*1.08-3,y,.6);
 for(const x of[31,44,77,90]){B(g,PADER3,x,48,4,72);B(g,PADER2,x+4,48,1,72);}B(g,PADER2,26,44,72,4,1.2);B(g,PADER2,26,74,72,3,1);
 S(g,dk(PADER2,.16),'M26 46.6L62 13.4L98 46.6',2.4);Ln(g,C.br,62,1.6,62,14,1.8);Ln(g,C.br,58,5.4,66,5.4,1.8);
 E(g,C.br,62,34,7.6);E(g,C.te,62,34,6);Ln(g,C.oc,62,28.4,62,39.6,1.2);Ln(g,C.oc,56.4,34,67.6,34,1.2);
 for(const x of[51,66]){arko(g,x,53,8,17);Ln(g,C.oc,x+4,55,x+4,68.6,.7);}
 B(g,dk(PADER2,.12),26,117.4,72,4.6,[1,1,0,0]);B(g,C.br,48.5,82,27,39.4,[13.5,13.5,0,0]);B(g,C.mr,51,84.6,22,36.8,[11,11,0,0]);Ln(g,dk(C.mr,.3),62,85,62,121.4,.7);Ln(g,dk(C.mr,.18),51.6,99,72.4,99,.6);E(g,C.oc,60,108,.9);E(g,C.oc,64,108,.9);}));
// ---- the bakery: open (after the town fixed it) or shut and boarded
const PANADERYA=open=>art('pan'+open,()=>pk(88,76,g=>{const w=open?'#f1d6a4':'#cfc0a2',w2=open?'#dcb87c':'#b3a488';
 if(open){B(g,C.bato2,64.5,3,7,14,[1.2,1.2,0,0]);B(g,dk(C.bato2,.2),63.5,2.4,9,3,1.2);}
 bubong(g,open?C.tc:'#9a8a7a',44,9,62,30.4,86,4);B(g,w,5,30,78,45.4);B(g,w2,5,68,78,7.4);
 B(g,C.br,9.4,39,15.2,36.4,[2,2,0,0]);B(g,open?C.mr:dk(C.br,.18),11.4,41,11.2,34.4,[1.4,1.4,0,0]);E(g,C.oc,20.4,58,.9);B(g,C.br,30,38,48,26,1.6);
 if(open){B(g,'#fbeccc',32,40,44,22,.8);Ln(g,C.br,32,51,76,51,.7);for(let j=0;j<2;j++)for(let i=0;i<7;i++){E(g,'#c98a44',35.4+i*6,48+j*10.6,2.5,1.9);E(g,'#e6b877',34.8+i*6,47.3+j*10.6,1.4,.8);}
  g.save();g.beginPath();g.roundRect(27,30,56,8,[1.6,1.6,0,0]);g.clip();for(let i=0;i<9;i++)B(g,i%2?C.cr:C.oc,27+i*6.25,30,6.25,8);g.restore();for(let i=0;i<9;i++)E(g,i%2?C.cr:C.oc,30.1+i*6.25,38,3.1,1.9);
  B(g,C.cr,31,12.6,26,11,2.2);E(g,'#c98a44',44,18.6,8,3.4);E(g,'#e6b877',42.6,17.6,4.8,1.5);for(const x of[40.6,44,47.4])Ln(g,'#a86a30',x,16.8,x+1.2,19.6,.6);}
 else{B(g,dk(C.br2,.3),32,40,44,22,.8);Ln(g,'#b39a6c',33,47,75,55,3.6);Ln(g,'#a38a5c',33,58,75,49,3.6);}}));
// ---- the schoolhouse: cream walls, a red base and trim, the raised front with its gable and sign, wide doors, steps
// the school: its wall comes down to the foot of the picture, as the church's and the bakery's do, with two low steps at the door
const ESKWELA=()=>art('esk',()=>pk(98,90,g=>{const W='#f0dfa6',W2='#dfc882',T_=dk(C.tc,.1);g.translate(0,8);
 yero(g,'#b9c4b2',49,21.4,76,38,98);B(g,T_,0,37.4,98,3.4,1);B(g,W,3,40.6,92,37.6);B(g,T_,3,70,92,8.2);B(g,dk(T_,.2),3,76.4,92,1.8);
 B(g,W,28,22,42,56.2);B(g,W2,28,22,2,48);B(g,W2,68,22,2,48);B(g,T_,28,70,9,8.2);B(g,T_,61,70,9,8.2);
 P(g,W,'M24 23.4L49 4L74 23.4z');S(g,T_,'M23 23.6L49 3.6L75 23.6',2.4);B(g,T_,25,21.8,48,2.4,1);E(g,T_,49,13.4,2.6);E(g,W2,49,13.4,1.4);
 B(g,T_,30.5,25,37,11,1.6);B(g,C.cr,31.7,26.2,34.6,8.6,1);titik(g,C.mr,'PAARALAN',49,30.8,6.2,32);
 for(const x of[5,17,72,84]){B(g,C.br,x-1,50,11,19,1.2);B(g,C.te2,x,51,9,17,.6);Ln(g,C.cr,x+4.5,51.2,x+4.5,67.8,.7);for(const j of[55.2,59.5,63.8])Ln(g,C.cr,x+.2,j,x+8.8,j,.55);}
 B(g,C.br,37,42,24,36.2,[2,2,0,0]);B(g,dk(C.br2,.38),40.6,45,16.8,33.2);for(const x of[38,55]){B(g,C.wd,x,45,5,33.2,.6);Ln(g,C.wd2,x+2.5,47,x+2.5,76,.6);}
 for(let j=0;j<2;j++){B(g,j%2?C.bato2:C.bato,35-j*3,78+j*2,28+j*6,2.2,.6);B(g,lt(C.bato,.35),35-j*3,78+j*2,28+j*6,.7,.3);}
 for(const x of[6,13,20,78,85,92]){E(g,C.h3,x,78.6,3.6,3.2);E(g,C.lg,x-.8,77.4,1.8,1.3);E(g,C.oc,x+1.2,76.8,.7);}}));
// the yard in front of it is part of the town ground now (the same paving as the plaza), so this picture is empty
const BAKURAN=()=>art('bakuran',()=>{const c=document.createElement('canvas');c.width=100*4;c.height=66*4;c._s=4;return c;});
// the flag on its raised yellow base
const WATAWAT=()=>art('watawat',()=>pk(30,80,g=>{for(let j=0;j<3;j++){B(g,j%2?C.oc2:C.oc,2+(2-j)*3,70+j*3,26-(2-j)*6,3.4,.8);B(g,lt(C.oc,.3),2+(2-j)*3,70+j*3,26-(2-j)*6,.9,.4);}B(g,C.bato,9,4,2,66.4,1);E(g,C.oc,10,3.4,1.5);
 P(g,'#3d6a8c','M11 5h15.4q1.6 0 1.6 1.4v4.6h-17z');P(g,C.tc,'M11 11h17v4.6q0 1.4 -1.6 1.4h-15.4z');P(g,C.cr,'M11 5l8.4 6l-8.4 6z');E(g,C.oc,13.8,11,1.3);}));
// the health centre (shut until unit 14)
const HEALTH=open=>art('health2'+open,()=>pk(56,60,g=>{const w=open?'#f1ece0':'#cfcbbd',c=open?C.te:'#8a9a94';
 bubong(g,c,28,4.6,34,23,56,3);B(g,w,3,22,50,38.4);for(let y=28;y<52;y+=6)Ln(g,dk(w,.08),3.6,y,52.4,y,.5);B(g,open?C.te2:'#a3aea8',3,52,50,8.4);
 B(g,C.br,35.4,25.4,15.2,35,[1.6,1.6,0,0]);B(g,open?C.wd:dk(C.wd2,.22),37,27,12,33.4,[1,1,0,0]);for(const[y,h]of[[30,11],[44,12.4]])B(g,open?lt(C.wd,.22):C.wd2,39,y,8,h,.8);E(g,C.oc,38.4,43,.8);B(g,C.bato,34,58,18,2.4,.8);
 B(g,C.br,6.4,29.4,23.2,17.2,1.2);B(g,open?lt(C.te2,.4):'#74827f',8,31,20,14,.6);Ln(g,C.cr,18,31.2,18,44.8,.8);Ln(g,C.cr,8.2,37.6,27.8,37.6,.7);B(g,open?C.mr:C.bato2,5.4,46.4,25.2,2.8,.9);if(open)for(let i=0;i<7;i++)E(g,[C.pk,C.cr,C.oc][i%3],7.6+i*3.5,45.8,1.3);
 B(g,C.cr,21.5,5.4,14,14,2.4);B(g,open?C.tc:'#9a8f86',27,7.4,3,10,.6);B(g,open?C.tc:'#9a8f86',23.5,10.9,10,3,.6);}));
// the white sheet for movie night
const TABING=()=>art('tabing',()=>pk(64,42,g=>{for(const x of[0,61])B(g,C.br,x,2,3,40,[1,1,.6,.6]);B(g,C.br2,0,3,64,2.2,1);for(const x of[6,57])Ln(g,C.br2,x,4,x,8,.6);B(g,lt(C.cr,.45),5,7,54,27,1);B(g,dk(C.cr,.08),5,31,54,3,[0,0,1,1]);
 g.save();g.beginPath();g.roundRect(10,11,44,18,.8);g.clip();B(g,C.sky2,10,11,44,13);E(g,C.sun,46,16,3.6);P(g,C.h1,'M10 24q10 -7.4 22 -1.4t22 -2.6v4h-44z');B(g,C.gd,10,23.4,44,6);const k=KAL(0,false);g.drawImage(k,17,13.4,20.6,15.2);g.restore();}));
// ---- the market hall, and the three tables in front of it
const MERKADO=()=>art('merk',()=>pk(188,74,g=>{B(g,LOOB,8,36,172,36.4);for(let i=10;i<172;i+=10)Ln(g,LOOB2,8+i,36.6,8+i,72,.6);B(g,mix(LOOB,C.wd,.3),8,66,172,6.4);
 for(const x of[6,62,120,177]){B(g,C.bato2,x,32,5,40.4,[0,0,.8,.8]);B(g,lt(C.bato2,.35),x,32,1.6,40.4);}
 yero(g,'#a3bbab',94,6,164,36,186);B(g,'#b9705a',30,14,14,4.4,1.4);B(g,'#b9705a',118,22,18,5,1.4);
 Ln(g,C.cr,8,38.6,180,38.6,.4);for(let i=0;i<18;i++)P(g,[C.tc,C.oc,C.te,C.lg][i%4],`M${8+i*10} 38.6h6l-3 5.6z`);}));
const MESA=k=>art('mes'+k,()=>pk(52,26,g=>{const isda=k==='isda';B(g,isda?'#9fb9bd':C.wd2,2,12,48,12.4,[0,0,1.4,1.4]);for(let x=10;x<50;x+=8)Ln(g,dk(isda?'#9fb9bd':C.wd2,.14),x,13.6,x,23.6,.55);B(g,isda?'#d2e2e0':lt(C.wd,.28),1,8,50,5,1.4);
 if(isda)for(let i=0;i<5;i++){const x=9+i*9;P(g,'#8fa9b3',`M${x+3} 7l3 -2.2v4.4z`);E(g,'#8fa9b3',x,7,4,1.9);E(g,lt('#8fa9b3',.5),x-.8,6.4,1.8,.6);E(g,C.ink,x-2.4,6.8,.35);}
 if(k==='gulay')for(let i=0;i<6;i++){const c=[C.tc,'#6b3f7a',C.lg,C.oc,lt(C.cr,.4),C.h3][i];E(g,c,6+i*8,6,3);E(g,lt(c,.35),5+i*8,5,1);}
 if(k==='karne')for(let i=0;i<4;i++){B(g,'#c0605a',5+i*11,3.4,8.4,5.6,1.6);B(g,'#f0c9b8',5+i*11,3.4,8.4,1.7,[1.6,1.6,0,0]);E(g,lt(C.cr,.4),9.2+i*11,6.6,.9);}}));
// ---- the plaza: Rizal on his pedestal, the lamps, the benches
const RIZAL=()=>art('riz',()=>pk(34,62,g=>{const z='#6f8479',z2='#8aa093';B(g,C.bato2,3,50,28,10.4,1.2);B(g,lt(C.bato,.3),3,50,28,2.2,[1.2,1.2,0,0]);B(g,C.bato,8,32,18,18.4,.8);B(g,lt(C.bato,.35),8,32,4,18.4);B(g,C.oc2,12,38,10,6,.8);B(g,lt(C.bato,.2),6.6,30.6,20.8,2.4,1);
 B(g,z,13.6,23,3,8.6);B(g,z,17.4,23,3,8.6);P(g,z,'M11.6 13.4q5.4 -2.6 10.8 0l1 13.6h-12.8z');B(g,z2,11.8,13.8,2.3,9.6,1.1);B(g,z2,18.8,19,4,3,.5);B(g,z,15.6,10.4,2.8,3);E(g,z,17,7.8,3.5,3.9);P(g,dk(z,.22),'M13.4 7.4q.4 -4.4 3.8 -4.2q3.6 0 3.5 3.6q-3.5 -1.6 -7.3 .6z');E(g,z2,15.8,7.2,1,1.4);}));
const ILAW=()=>art('ilaw',()=>pk(16,44,g=>{B(g,BAKAL,6.8,13,2.4,29,[.6,.6,0,0]);B(g,BAKAL,4.6,40,6.8,2.4,1);B(g,BAKAL,5,12,6,2,1);E(g,C.sun,8,9,4.2,4.4);E(g,lt(C.sun,.55),6.8,7.6,1.4,1.6);B(g,BAKAL,3.6,3,8.8,2.2,1.1);E(g,BAKAL,8,2.6,1.2);}));
const BANGKO=()=>art('bang',()=>pk(30,16,g=>{for(const x of[4,23.4])B(g,C.wd2,x,3.6,2.6,12,.8);B(g,C.wd,2,3,26,3,1.2);B(g,C.wd,2,8.4,26,3.4,1.2);B(g,lt(C.wd,.28),2,8.4,26,1.1,.5);}));
// the outrigger boat at the pier
const BANGKA=()=>art('bka',()=>pk(60,26,g=>{B(g,'#d9b877',4,4,52,2,1);B(g,'#d9b877',4,20,52,2,1);for(const x of[14,42])B(g,C.wd,x,4,2,18,.6);P(g,C.tc,'M4 9h52q-3 8.6 -12 8.6h-28q-9 0 -12 -8.6z');P(g,C.oc,'M5.4 12h49.2l-.8 1.6h-47.6z');P(g,lt(C.cr,.3),'M4 9h52l-1.2 2.4h-49.6z');B(g,C.br2,12,10.6,34,2.4,1);}));
// ---- Mang Isko's karpinterya: a stall with a tin roof, planks, a saw and a bench he is making. The front counter is drawn over him
const KARPINTERYA=()=>art('karp',()=>pk(76,72,g=>{for(const x of[5,68])B(g,C.br,x,16,3,52.4,[0,0,.8,.8]);B(g,LOOB,8,22,60,26.4);for(let i=10;i<60;i+=10)Ln(g,LOOB2,8+i,22.6,8+i,48,.6);
 yero(g,'#b7c0bf',38,7,64,18.6,74);B(g,C.cr,22,8.4,32,7.6,1.4);for(let i=0;i<5;i++)B(g,i%2?C.wd:C.wd2,25+i*6,10.4,4,3.6,.6);
 B(g,'#d9b877',12,26,4,20.4,.6);B(g,C.wd,18,28,4,18.4,.6);B(g,lt(C.wd,.3),24,25,4,21.4,.6);
 P(g,C.bato,'M46 28h15v3.4l-15 2z');for(let i=0;i<7;i++)P(g,C.bato2,`M${46.4+i*2} ${33.2-i*.26}l1 1.6l1 -1.8z`);B(g,C.br,60,26,5,8.4,1.8);B(g,C.wd,16,38,26,3.6,1);B(g,C.wd2,18,41.6,3,5);B(g,C.wd2,37,41.6,3,5);}));
const KARP_HARAP=()=>art('karph',()=>pk(76,24,g=>{B(g,C.wd,4,4,68,20,[0,0,1.2,1.2]);for(let i=8;i<68;i+=8)Ln(g,C.wd2,4+i,6,4+i,22.6,.55);B(g,lt(C.wd,.38),2,1,72,4.4,1.4);for(let i=0;i<5;i++)E(g,C.cr,45+i*3,.9,1.1,.55);B(g,C.br2,3,21,70,2.6,1);}));
// your own place to eat: posts and a half roof while Mang Isko builds, then the counter and its sign
const KAINAN=(bukas,ngalan)=>art('kainan'+(bukas?ngalan:''),()=>pk(96,60,g=>{for(const x of[4,46,89])B(g,C.br,x,16,3,42.4,[0,0,.8,.8]);
 if(!bukas){B(g,C.wd,4,15.6,88,3,1);bubong(g,C.wd,26,6,34,16,48,2);for(let j=0;j<3;j++){B(g,lt(C.wd,.28),14+j*3,50-j*4,40,3.2,.8);E(g,lt(C.wd,.5),53.4+j*3,51.6-j*4,.7,1.2);}B(g,C.bato2,68,50,18,8.4,2.4);B(g,C.bato,71,45.6,12,5.4,2.2);return;}
 bubong(g,C.tc,48,5,72,20,96,3);B(g,C.cr,22,22,52,9,1.6);titik(g,C.mr,ngalan.toUpperCase(),48,26.8,6.4,48);
 B(g,LOOB,8,31,80,13.4);B(g,C.wd,6,48,84,10.4,[0,0,1.2,1.2]);for(let x=12;x<90;x+=8)Ln(g,C.wd2,x,49,x,57.6,.55);B(g,lt(C.wd,.34),4,44,88,4.2,1.3);
 for(const x of[16,40,64]){E(g,C.bato2,x+7,42,7,3);E(g,lt(C.bato,.4),x+7,40.2,6.2,2.3);E(g,BAKAL,x+7,37.6,1.3,1.1);}}));
// ---- what the town gains late in the game: the waiting shed, the sorbetes cart, the library
const SILUNGAN=()=>art('silungan',()=>pk(52,38,g=>{for(const x of[5,44])B(g,C.br,x,12,3,25.4,[0,0,.8,.8]);B(g,C.wd,9,21,34,2.2,1);bubong(g,C.h3,26,3,38,12.6,52,2);B(g,C.cr,16.5,14.6,19,7,1.2);titik(g,C.mr,'PARA',26,18.4,5,16);
 B(g,C.wd,9,27,34,4,1.2);B(g,lt(C.wd,.3),9,27,34,1.2,.6);for(const x of[11,38])B(g,C.wd2,x,31,3,6.4,.6);}));
const SORBETES=()=>art('sorbetes',()=>pk(32,34,g=>{B(g,C.wd2,15.2,6,1.6,13);g.save();g.beginPath();g.ellipse(16,8,15.4,6.6,0,Math.PI,0);g.closePath();g.clip();for(let i=0;i<6;i++)B(g,[C.tc,C.cr,C.te][i%3],.6+i*5.14,1,5.14,8);g.restore();for(let i=0;i<6;i++)E(g,[C.tc,C.cr,C.te][i%3],3.2+i*5.14,8,2.57,1.2);E(g,C.oc,16,1.6,1.2);
 for(const x of[9,16,23]){B(g,C.bato,x-1.7,15.2,3.4,3,[1.5,1.5,0,0]);E(g,C.bato2,x,14.6,.7);}B(g,C.cr,4,18,24,10.4,1.6);B(g,C.tc,4,18,24,2.2,[1.6,1.6,0,0]);B(g,C.te,4,26.2,24,2.2,[0,0,1.6,1.6]);B(g,C.oc,7,21,5,4,1);B(g,C.lila,13.5,21,5,4,1);B(g,C.br,20,21,5,4,1);
 Ln(g,C.wd2,28,22.4,31.2,21.6,1.1);for(const x of[8,24]){E(g,C.ink,x,30.4,3.2);E(g,C.bato,x,30.4,1.2);}}));
// the door is as tall as the people who use it, so the name went up on the roof
const AKLATAN=()=>art('aklatan',()=>pk(58,56,g=>{const w='#f1e2bb';B(g,w,4,19,50,37.4);B(g,dk(w,.14),4,50,50,6.4);bubong(g,C.mr,29,4,36,19,58,3);B(g,C.cr,13,7,32,8.4,1.6);titik(g,C.mr,'AKLATAN',29,11.4,5.6,29);
 B(g,C.br,22.4,24.6,13.2,31.8,[2,2,0,0]);B(g,C.te,24,26.2,10,30.2,[1.2,1.2,0,0]);B(g,lt(C.te,.2),25.4,28,7.2,9,.8);B(g,lt(C.te,.2),25.4,39.6,7.2,12.4,.8);E(g,C.oc,32.6,39,.8);B(g,C.bato,21,54.2,16,2.2,.8);
 /* one window only: the palm by the path stands in front of the left half of the wall */for(const x of[38.6]){B(g,C.br,x,31,12,14,1.2);B(g,lt(C.te2,.42),x+1.2,32.2,9.6,11.6,.5);for(let j=0;j<2;j++)for(let i=0;i<4;i++)B(g,[C.tc,C.h3,C.oc,C.lila][(i+j)%4],x+2+i*2.1,33.5+j*5.2,1.5,3.6,.3);Ln(g,C.br,x+1.2,37.6,x+10.8,37.6,.6);Ln(g,C.br,x+1.2,42.8,x+10.8,42.8,.6);}}));
// ---- the school garden, the old court made new, its ring and its light posts
const HALAMANAN=()=>art('halamanan',()=>pk(48,50,g=>{B(g,C.br,2,8,44,40.4,1.6);for(let r=0;r<3;r++){B(g,'#8b5638',3.4,10+r*13,41.2,10.6,2);for(let j=0;j<3;j++)S(g,'#9d6846',`M${6+j*13} ${13.6+r*13}q4 -1.3 8 0`,.9);}
 for(let r=0;r<3;r++)for(let i=0;i<3;i++)g.drawImage(cropArt(['kangkong','talong','kamatis'][r],3),2+i*14,-3+r*13,15,22.5);}));
const KORT=()=>art('kort',()=>pk(136,88,g=>{B(g,'#c4b7a4',0,0,136,88,2);for(let i=0;i<130;i++)E(g,i%2?'#b9ab97':'#cfc3b2',2+N(i,3)*132,2+N(3,i)*84,1.3,.6);const w=lt(C.cr,.4);B(g,'#c96b55',4,28,30,34);
 S(g,w,'M3.5 3.5h129v81h-129z',1);Ln(g,w,68.5,3.5,68.5,84.5,1);S(g,w,'M4 28.5h30.5v33h-30.5',1);S(g,w,'M81.5 44a13 13 0 1 0 -26 0a13 13 0 1 0 26 0',1);S(g,w,'M34.5 33a12 12 0 0 1 0 24',1);}));
const RING=()=>art('ring',()=>pk(34,52,g=>{B(g,BAKAL,8,10,3,41,.8);B(g,BAKAL,4,48.6,11,2.6,1.2);B(g,BAKAL,4.9,1.9,14.2,19.2,2);B(g,lt(C.cr,.4),6,3,12,17,1.4);S(g,C.tc,'M8.6 9.6h7v6.4h-7z',.9);B(g,'#d9793a',17,17,13,2,1);for(let i=0;i<4;i++)Ln(g,C.cr,18.4+i*3,19,19.6+i*2.4,26,.5);Ln(g,C.cr,18.8,22.6,28.4,22.6,.4);}));
const POSTE=()=>art('poste',()=>pk(16,50,g=>{B(g,BAKAL,7,9,3,40,.8);B(g,BAKAL,5,47,7,2.4,1);B(g,BAKAL,2,2.4,12,6.2,1.6);B(g,C.sun,3,4,4,3,.8);B(g,C.sun,9,4,4,3,.8);}));
// ---- Flores de Mayo: children in white with flowers, Reyna Elena, her escort, the arch, the vases at the church door
const PUTI={shirt:'#fbfbf6',trim:'#cfd8dc',pants:'#f4f4ee'};
const BATANG_PUTI=[['f0','#1f1512','#c98a58',1],['f1','#2a1a16','#a8703f',0],['f2','#3a2218','#e0a070',1],['f3','#1f1512','#c98a58',0]].map(([id,hair,skin,skirt],i)=>({id,...PUTI,hair,skin,skirt,bun:i===2?1:0}));
const ALAYBATA=i=>art('alay'+i,()=>pk(26,34,g=>{const L=mula(BATANG_PUTI[i]);fig(g,L,'d',0,'work');Ln(g,C.lg,12.2,19.4,12.8,24,.9);Ln(g,C.lg,13.8,19.4,13.2,24,.9);bulak(g,11.4,18.6,BUL[0],.9);bulak(g,14.6,18.6,BUL[2],.9);bulak(g,13,16.8,BUL[3],.9);E(g,L.sk,11.8,21.4,1);E(g,L.sk,14.2,21.4,1);}));
const REYNA=()=>art('reyna',()=>pk(26,34,g=>{const L={...mula({shirt:'#fbfbf6',trim:'#f3c23a',pants:'#fbfbf6',skirt:1,hair:'#1f1512',skin:'#d4966a'}),H:3,tr:C.oc};fig(g,L,'d',0,'');
 P(g,C.cr,'M8.6 21.4h8.8l2.8 9.4q-7.2 1.8 -14.4 0z');S(g,C.oc,'M6.2 29.6q6.8 1.6 13.6 0',.7);Ln(g,C.oc,9.4,13.6,16.8,21.6,1.3);
 P(g,C.oc,'M9.6 4.8l.5 -3.2l1.6 2l1.3 -2.8l1.3 2.8l1.6 -2l.5 3.2z');E(g,C.tc,13,3.8,.6);Ln(g,C.br,21.4,13,21.4,27.4,1.2);Ln(g,C.br,19,16.6,23.8,16.6,1.2);E(g,L.sk,20.6,23,1.1);}));
const KONSORTE=()=>art('konsorte',()=>pk(26,34,g=>fig(g,{...mula({shirt:'#f6f1e2',trim:'#d9cfa8',pants:'#2b2b33',hair:'#1f1512',skin:'#c98a58'}),tp:5},'d',0,'')));
const ARKO=()=>art('arko',()=>pk(64,52,g=>{for(const x of[3,58]){B(g,lt(C.cr,.3),x,20,3,31.4,[1,1,0,0]);B(g,C.br,x-2,49.6,7,2.4,1);}
 for(let i=0;i<=26;i++){const a=Math.PI*(1-i/26);E(g,i%2?C.h3:C.lg,32+Math.cos(a)*28,21-Math.sin(a)*16,3.3,2.5,-a);}
 for(const x of[3,58])for(let y=24;y<48;y+=6){E(g,C.lg,x+1.5,y,2.5,2);bulak(g,x+1.5,y,BUL[(y/6|0)%5],.95);}
 for(let i=0;i<=17;i++){const a=Math.PI*(1-i/17);bulak(g,32+Math.cos(a)*28,21-Math.sin(a)*16,BUL[i%5],1.2);}}));
const PLORERA=()=>art('plorera',()=>pk(18,16,g=>{for(const x of[1,10]){for(const[a,b]of[[2.2,6.6],[4.8,6.6],[3.5,5.4]])Ln(g,C.lg,x+3.5,9.4,x+a,b,.8);B(g,C.te2,x+1,9,5,6.6,[.8,.8,2,2]);B(g,C.te,x+.6,8.6,5.8,1.5,.7);[[1.6,5.4,0],[5.4,5.4,1],[3.5,3.4,2]].forEach(([a,b,c])=>bulak(g,x+a,b,BUL[(c+(x>5?2:0))%5],.9));}}));
// ---- Bagong Taon: the banner on bamboo poles, and under it the Media Noche table with twelve round fruits
const BILOG=[C.oc,C.tc,C.lg,'#e08a3c',C.mr,'#c9d05e','#e3a23c'];
const MEDYANOCHE=()=>art('medyanoche',()=>pk(56,52,g=>{for(const x of[2,52]){B(g,'#8fae5a',x,4,2,47.4,1);Ln(g,'#6f8c45',x,18.4,x+2,18.4,.6);Ln(g,'#6f8c45',x,34.4,x+2,34.4,.6);}
 B(g,C.mr,1,1,54,19,1.8);B(g,C.tc,2.2,2.2,51.6,16.6,1.2);titik(g,C.sun,'MANIGONG',28,7.4,5.8,46);titik(g,C.cr,'BAGONG TAON',28,14.2,5.8,48);
 B(g,C.wd2,9,42,3,9.4,.6);B(g,C.wd2,44,42,3,9.4,.6);for(let i=0;i<6;i++){E(g,BILOG[(i+3)%7],11+i*7,29.4,3);E(g,lt(BILOG[(i+3)%7],.4),10+i*7,28.4,.9);}
 B(g,C.cr,6,34,44,9,1.2);B(g,C.tc,6,41,44,2,[0,0,1.2,1.2]);for(let i=0;i<6;i++){E(g,BILOG[i],11+i*7,33.6,3);E(g,lt(BILOG[i],.4),10+i*7,32.6,.9);}}));
// ---- the whole town ground as one picture. It starts TOP dots above the map and LEFT dots to its left, as the pixel one does
const TW=416,TH=672,TOP=48,LEFT=40,PV='#e4d0a6',PV2='#d8c192',PV3='#eddfbb',DT='#d9b56c',DT2='#cba55a',DT3='#e6cb8c',SD='#ecd9a8',RD='#938a93',RD2='#a39aa1',RD3='#857c86',KRB='#cdc3b0';
const pkS=(w,h,s,f)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const g=c.getContext('2d');g.scale(s,s);f(g);butilan(g,c.width,c.height);c._s=s;return c;};
// GK: how fine the ground is drawn. It is the largest picture of the game by far
export const GK=4;
const GROUND=()=>art('bayangr4',()=>pkS(TW+LEFT,TH+TOP,GK,g=>{
 const[G0,G1,G2]=GRASS[0],W_=TW+LEFT,H_=TH+TOP;B(g,G0,0,0,W_,H_);
 for(let i=0;i<620;i++)E(g,G2,N(i,3)*W_,N(i,7)*H_,3+N(i,i)*2.4,1.6+N(i,5)*1.4);for(let i=0;i<1300;i++)damo(g,N(i,11)*W_,4+N(i,13)*(H_-4),G1);
 const puno=(k,x,y,s=1)=>{const c=tree(k,false),w=c.width/c._s*s,h=c.height/c._s*s;shadow(g,x,y-1,w*.3);g.drawImage(c,x-w/2,y-h,w,h);};
 for(let i=0;i<13;i++)puno(i%3===1?'niyog':'puno',16+i*36,TOP+(i%2?4:-2)+8);
 g.translate(LEFT,TOP);for(const[i,y]of[[0,250],[1,420],[2,560],[0,640]])puno(i===1?'niyog':i?'puno':'mangga',-22+i*3,y);banana(g,-27,318,.42);banana(g,-11,494,.4);banana(g,-30,126,.4);
 const sa=(l,x,y)=>l.some(([a,b,w,h])=>x>a&&x<a+w&&y>b&&y<b+h),
  // no ground ends in a ruler line: grass bites into the edge, crumbs of the fill spill out, tufts grow over it
  gilid=(l,c,k,dalas=1)=>l.forEach(([x,y,w,h],q)=>{const iba=l.filter((_,i)=>i!==q),isa=(px,py,ox,oy,pahiga)=>{if(px<3-LEFT||px>TW-3||sa(iba,px+ox*3,py+oy*3)||sa(iba,px-ox,py-oy))return;const n=N(px+k,py*3+k);
    if(n<.3*dalas)E(g,G0,px+ox*.6,py+oy*.6,pahiga?2.6+n*9:1.3+n*2,pahiga?1.3+n*2:2.6+n*9);else if(n>.8)E(g,c,px+ox*1.2,py+oy*1.2,pahiga?3:1.3,pahiga?1.3:3);else if(n>.56&&n<.66)damo(g,px+ox*.8,py+oy+1.4,G1);};
   for(let i=5;i<w-4;i+=4.6){isa(x+i,y,0,-1,1);isa(x+i,y+h,0,1,1);}for(let j=5;j<h-4;j+=4.6){isa(x,y+j,-1,0,0);isa(x+w,y+j,1,0,0);}}),
  lagay=(l,c)=>{const p=new Path2D();for(const[x,y,w,h,r]of l)p.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill(p);return p;},
  tanim=(x,y,i)=>{Ln(g,G1,x,y,x,y-2.2,.5);bulak(g,x,y-2.6,[C.pk,'#f3d98a',lt(C.cr,.5)][i%3],.72);};
 // the soft shadow of what always stands here
 for(const[x,y,r]of[[66,131,46],[208,131,58],[348,131,42],[372,192,27],[112,463,90],[360,485,36]])shadow(g,x,y,r,r*.1+2);
 // the street in front of the school, the church and the bakery, the plaza below it, and two paved ways down to the road
 const SEM=[[-LEFT+10,132,TW+LEFT,26,6],[12,150,110,26,6],[56,150,304,142,7],[136,286,48,27,3],[238,286,44,27,3]],daan=lagay(SEM,PV);
 g.save();g.clip(daan);for(let j=0;132+j*8<316;j++)for(let i=0;-36+i*12<TW+8;i++){const a=-36+i*12+(j%2)*6,b=132+j*8,n=N(a,b);if(n>.22)B(g,n>.82?PV3:PV2,a+.8,b+.8,10.4,6.4,1.6);}g.restore();gilid(SEM,PV,5,.6);
 const lawn=(x,y,w,h,k)=>{B(g,'#93a65a',x-1,y-1,w+2,h+2,7);B(g,G0,x,y,w,h,6);for(let i=0;i<w*h/90;i++)E(g,G2,x+5+N(i,k)*(w-10),y+4+N(k,i)*(h-8),2.6,1.3);for(let i=0;i<w*h/70;i++)damo(g,x+3+N(i,k+1)*(w-6),y+5+N(k+1,i)*(h-7),G1);for(let i=0;i<w/7-1;i++)tanim(x+5+i*7,i%2?y+5:y+h-2,i+k);};
 lawn(64,184,64,36,11);lawn(288,184,64,36,13);lawn(150,240,36,26,15);lawn(230,240,36,26,17);
 E(g,'#93a65a',208,212,29.4,19.4);E(g,G0,208,212,28,18);for(let i=0;i<12;i++){const a=i/12*6.283;tanim(208+Math.cos(a)*23,213.4+Math.sin(a)*14,i);}
 for(let i=0;i<50;i++){const x=-LEFT+6+N(i,61)*(402+LEFT),y=299+N(61,i)*10;if((x>130&&x<190)||(x>232&&x<288))continue;tanim(x,y,i);}
 // the road, with its kerbs, its middle line and the crossing
 B(g,KRB,-LEFT,311,W_,7);B(g,lt(KRB,.35),-LEFT,311,W_,1.6);B(g,RD,-LEFT,317,W_,47);B(g,KRB,-LEFT,363.4,W_,6);B(g,lt(KRB,.35),-LEFT,363.4,W_,1.4);
 for(let i=0;i<260;i++)E(g,i%2?RD2:RD3,-LEFT+N(i,9)*W_,320+N(9,i)*41,1.3,.5);for(let i=-48;i<TW;i+=24)B(g,C.cr,i+6,340,12,2,1);for(let i=0;i<6;i++)B(g,C.cr,244+i*6,320.4,3.4,41.4,1.2);
 for(let i=0;i<44;i++){const x=-LEFT+4+N(i,83)*(406+LEFT),y=374+N(83,i)*10;if(x>232&&x<290)continue;tanim(x,y,i);}
 // below the road: the path down to the market yard, the yard of worn earth, and the way to the old court
 const LUPA=[[6,474,404,56,10],[238,368,46,114,3],[232,524,50,60,8],[30,564,136,88,3],[60,526,40,44,6]];lagay(LUPA,DT);
 for(const[x,y,w,h]of LUPA)for(let i=0;i<w*h/75;i++){const a=x+3+N(i,x+5)*(w-6),b=y+2+N(y+5,i)*(h-4);E(g,i%2?DT2:DT3,a,b,1.6+N(i,b)*1.2,.6);}gilid(LUPA,DT,11);
 for(let i=0;i<26;i++)damo(g,10+N(i,71)*392,480+N(71,i)*46,G1);for(let i=0;i<22;i++)tanim(292+N(i,97)*50,386+N(97,i)*50,i);for(let i=0;i<14;i++)tanim(200+N(i,99)*30,394+N(99,i)*60,i);
 // the sand, the sea and the pier
 const BUHANGIN=[[168,586,TW-168+8,96,12]];lagay(BUHANGIN,SD);for(let i=0;i<150;i++)E(g,i%2?'#e0cb96':'#f5e7c0',172+N(i,91)*240,588+N(91,i)*82,1.3,.5);gilid(BUHANGIN,SD,19);
 const Y=x=>597+Math.sin(x/9)*2+Math.max(0,14-(x-178)*.8),alon=d=>{const p=new Path2D();p.moveTo(178,Y(178)+d);for(let x=181;x<=TW+4;x+=3)p.lineTo(x,Y(x)+d);return p;};
 g.beginPath();g.moveTo(183,TH+2);g.quadraticCurveTo(177,640,178,Y(178));for(let x=181;x<=TW+4;x+=3)g.lineTo(x,Y(x));g.lineTo(TW+4,TH+2);g.closePath();g.fillStyle='#4f9a96';g.fill();
 g.strokeStyle=lt(C.cr,.5);g.lineWidth=1.7;g.lineCap='round';g.stroke(alon(.2));g.strokeStyle='#8cc2bb';g.lineWidth=1;g.stroke(alon(3.6));
 for(let i=0;i<70;i++){const a=194+N(i,4)*208,b=610+N(4,i)*58;Ln(g,i%2?'#6fb0aa':'#3f8783',a,b,a+6,b,.7);}
 for(const y of[590,616,638])for(const x of[319,352])B(g,C.br2,x-1.6,y,3.2,9,1.2);B(g,C.wd2,320,566,32,76.4,1.6);for(let y=566;y<642;y+=5){B(g,y%2?C.wd:lt(C.wd,.12),320,y,32,4.2,.8);B(g,lt(C.wd,.3),320,y,32,1,.5);}
}));
// ---- the windows that are lit at night, in map dots: [x, y, wide, high, 1 = round top]. o: which buildings stand
const GABI=o=>[[198.2,63.2,5.6,14.6,1],[213.2,63.2,5.6,14.6,1],[158.7,79.2,4.6,10.8,1],[251.2,82.2,6.6,12.8,1],[251.2,106.2,6.6,12.8,1],...[22,34,89,101].map(x=>[x,100,9,17]),...(o.pan?[[336,95,44,22]]:[]),...(o.aklatan?[[300.8,549.2,9.6,11.6]]:[])];
Object.assign(PB,{GROUND,SIMBAHAN,PANADERYA,ESKWELA,BAKURAN,WATAWAT,HEALTH,TABING,MERKADO,MESA,RIZAL,ILAW,BANGKO,BANGKA,KARPINTERYA,KARP_HARAP,KAINAN,SILUNGAN,SORBETES,AKLATAN,ALAYBATA,REYNA,KONSORTE,ARKO,PLORERA,MEDYANOCHE,GABI});
Object.assign(PG,{HALAMANAN,KORT,RING,POSTE});
export const pintaBayan={GROUND,TW,TH,TOP,LEFT};
