// The farm, painted (stage 1 of the warm painterly change). Each picture has the name, the size in dots and the foot point of the pixel picture it replaces,
// so everything stands where it stood and is tapped where it was tapped. Only the look is new.
import{WHO,icon as A0icon}from'./art.js';
import{GAMIT}from'./pintagamit.js';
import{DISH}from'./data.js';
import{C,mix,dk,lt,warm,N,P,S,E,B,Ln,T,pk,art,leaf,drawTile,GRASS,SHADE}from'./pinta.js';
import{person,SEAT,UPO,FACE,fig,mula}from'./pintatao.js';
import{pintaGusali}from'./pintagusali.js';
import{pintaHayop}from'./pintahayop.js';
const G0=[C.h3,'#3f7a52',C.lg,'#8fb96a'];
// ---- crops: 20 by 30 dots, the soil is at the bottom. st: 0 seeds, 1 sprout, 2 grown, 3 ripe
const usbong=(g,x,y,s=1)=>S(g,'#cbd88c',`M${x} ${y}v${-3*s}M${x} ${y-2.6*s}q${-2.4*s} ${-.4*s} ${-2.6*s} ${-3.2*s}M${x} ${y-2.6*s}q${2.4*s} ${-.4*s} ${2.6*s} ${-3.2*s}`,.95*s);
const palumpong=(g,n=7,l=14,w=3.3)=>{const o=[...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2));for(const i of o){const r=(i-(n-1)/2)*(104/(n-1)),e=Math.abs(i-(n-1)/2)/((n-1)/2);leaf(g,10,27.5,(l+(i%2?1.5:-1))*(1-e*.3),w,r,i%2?C.h3:'#3f7a52',C.lg);}};
const cropArt=(k,st)=>art('c'+k+st,()=>pk(20,30,g=>{
 if(!st){for(const[a,b]of[[6,24.5],[12.5,25.5],[9.5,22],[14.5,22]])E(g,C.cr,a,b,.9,.65);return;}
 if(st===1){usbong(g,6,27.5);usbong(g,13.6,27.5);return;}
 const r=st===3;
 if(k==='palay'){for(let i=0;i<7;i++){const d=i-3,tx=10+d*2.5,ty=9+Math.abs(d)*1.3;S(g,r?(i%2?'#b99a44':'#c9ab52'):(i%2?C.lg:'#3f7a52'),`M${10+d*.4} 28Q${10+d*.9} 17 ${tx} ${ty}`,1);if(r)E(g,C.oc,tx+d*.25,ty+1.6,1,2.5,d*.12);else E(g,G0[3],tx,ty+.6,.7,1.6,d*.1);}return;}
 if(k==='sitaw'){Ln(g,C.wd,4.6,28,5.4,6,1.2);Ln(g,C.wd,15.4,28,14.6,6,1.2);Ln(g,C.wd,3.6,8,16.4,8,1.1);for(const[a,b,q]of[[6,13,-40],[13.5,12,35],[9.5,16,-10],[5.5,20,-55],[14.5,20,50],[10,10,10]])leaf(g,a,b+2,5.4,2.2,q,q>0?C.h3:'#3f7a52',C.lg);if(r)for(const x of[7.4,10.4,13.2])S(g,'#bcd070',`M${x} 14q.9 5 -.2 10.5`,1);return;}
 if(k==='gabi'){for(const[a,b,q]of[[6,16,-30],[14,15,30],[10,10,0]]){S(g,'#8a6b8a',`M10 28Q${(a+10)/2} 21 ${a} ${b+3}`,.9);leaf(g,a,b+5,8.6,3.9,q,q?C.h3:'#3f7a52',C.lg);}if(r)E(g,C.br,10,27.2,3.6,1.9);return;}
 if(k==='luya'){for(let i=0;i<4;i++){const a=4.5+i*3.7;Ln(g,'#3f7a52',9+i*.6,27.5,a,9,.8);for(let j=0;j<4;j++)leaf(g,a+(9+i*.6-a)*j/5.5,11+j*3.7,4.3,1.1,j%2?62:-62,j%2?C.lg:C.h3);}if(r){E(g,'#dcbb78',8,27,3.5,1.7);E(g,'#dcbb78',13,26.4,2.1,1.3);}return;}
 if(k==='labanos'){[-62,62,-30,30,0].forEach((q,i)=>leaf(g,10,26,i<2?10.5:14,2.7,q,i%2?C.h3:'#3f7a52',C.lg));if(r){E(g,C.cr,10,26.4,3.1,2.5);E(g,lt(C.pk,.5),9,25.4,1.2,.8);}return;}
 if(k==='sibuyas'||k==='bawang'){for(let i=0;i<5;i++){const d=i-2;S(g,i%2?C.lg:'#3f7a52',`M${10+d*.5} 26Q${10+d*1.4} 17 ${10+d*3.3} ${9+Math.abs(d)*2}`,1.3);}if(r){E(g,k==='sibuyas'?'#b5527a':'#e6dce2',10,26,3.7,2.8);E(g,k==='sibuyas'?'#cf7f9e':C.cr,8.8,25,1.3,.9);}return;}
 if(k==='kangkong'){for(const[a,b,q]of[[5,20,-50],[15,20,50],[9,15,-15],[5.5,12,-35],[13.5,11,30],[10.5,22,10]]){S(g,G0[3],`M10 28L${a} ${b+2}`,.7);leaf(g,a,b+3,6,2,q,q>0?C.h3:'#3f7a52',C.lg);}if(r){for(let i=0;i<5;i++)E(g,C.cr,9.5+Math.cos(i*1.257)*1.2,8.6+Math.sin(i*1.257)*1.2,.9);E(g,C.pk,9.5,8.6,.7);}return;}
 palumpong(g,7,k==='talong'?15:13.5,3.4);
 if(r)for(const[a,b]of[[5,16],[14.6,15],[8.6,21],[13,22.4]]){if(k==='talong'){E(g,'#6b3f7a',a,b+1.6,1.5,3.4,.25);E(g,'#8d5f9c',a-.5,b+.8,.5,1.4,.25);E(g,C.lg,a-.4,b-1.6,1.4,.8);}else{E(g,C.tc,a,b,2.1);E(g,'#e08a72',a-.7,b-.7,.7);}}
}));
// ---- trees: the trunk stands at the bottom middle
const KULAY_PUNO={sampalok:['#34624a','#6f9c5c','#9dbb76'],mangga:[C.h3,C.lg,'#8fb96a'],malunggay:['#4f8658','#86b06a','#b3cf8a'],puno:[C.dg,'#4c8355','#7fa862']};
const tree=(k,ready)=>art('t'+k+(ready?1:0),()=>k==='niyog'?pk(46,58,g=>{S(g,C.wd,'M21.5 56Q27.5 38 22.5 19',3.5,'butt');for(let i=0;i<6;i++){const t=i/6,x=21.5*(1-t)*(1-t)+2*27.5*t*(1-t)+22.5*t*t,y=56*(1-t)*(1-t)+2*38*t*(1-t)+19*t*t;Ln(g,C.wd2,x-1.5,y,x+1.5,y-.4,.6);}E(g,C.wd2,21.5,56,3.2,1.2);
  [-118,118,-78,78,-40,40,0].forEach((q,i)=>leaf(g,22.5,19.5,q?19:15,4.3,q,i%2?C.lg:C.h3,i%2?C.h3:C.lg));if(ready)for(const[a,b]of[[19.6,21.6],[25,22],[22.4,24.4]])E(g,C.br2,a,b,2.3);E(g,C.wd2,22.5,19.5,2,1.6);})
 :k==='papaya'?pk(34,50,g=>{B(g,'#a8966f',15.4,19,3.2,29.5,[1.6,1.6,.8,.8]);for(let i=0;i<6;i++)Ln(g,'#8d7b57',15.6,24+i*4,18.4,24+i*4-.3,.5);for(const[a,b]of[[5.5,14],[28.5,14],[9.5,6],[24.5,6],[17,3.5],[4.5,22],[29.5,22]]){Ln(g,'#7fa35a',17,19,a,b,.9);for(let i=0;i<5;i++)leaf(g,a,b,5,1.5,i*72+(a>17?20:-20),i%2?C.lg:C.h3);}if(ready)for(const[a,b]of[[13.6,23],[20.4,24],[17,27]]){E(g,'#9db35c',a,b,2,3.1);E(g,C.oc,a,b+1.3,1.5,1.6);}})
 :k==='kalamansi'?pk(30,34,g=>{P(g,C.br,'M13.2 32.5q1 -5 .4 -10h2.9q-.5 5 .6 10z');E(g,C.dg,15,14,11.5,10.5);E(g,C.dg,8.5,18,6,5.4);E(g,C.dg,21.5,18,6,5.4);E(g,'#4c8355',12.6,11,7,6.2);E(g,'#7fa862',10.6,8.6,3,2.2);if(ready)for(const[a,b]of[[9.6,13],[18,9.6],[21,17.6],[14.4,18.6],[7,19]]){E(g,'#c9d05e',a,b,1.5);E(g,'#e6eaa0',a-.4,b-.4,.5);}})
 :pk(44,54,g=>{const c=KULAY_PUNO[k];P(g,C.br,'M18.6 52.5q2.2 -8 1.2 -17h4.6q-1 9 1.2 17z');S(g,C.br,'M22 38Q25 33 30 31',2);
  if(k==='malunggay'){for(let i=0;i<38;i++){const a=N(i,3)*6.283,r=Math.sqrt(N(3,i))*15;E(g,c[i%3],22+Math.cos(a)*r,21+Math.sin(a)*r*.9,3.6-N(i,i)*1.4,2.4-N(i,2)*.8,a);}}
  else{E(g,c[0],22,21,16,15);E(g,c[0],11.6,28,9,8);E(g,c[0],32.4,28,9,8);E(g,c[1],18,17,10.5,9.5);E(g,c[1],30.6,25.6,6,5);E(g,c[2],14.6,12.6,4.6,3.2);}
  if(ready)for(const[a,b]of[[11,25],[19,30],[28,27],[33,20],[23,18],[14,15.5]]){if(k==='mangga')P(g,C.oc,`M${a} ${b-2.4}q2.6 2.6 1 4.8q-1.6 1.2 -2.6 -.6q-.8 -2 1.6 -4.2z`);else if(k==='sampalok')S(g,C.wd2,`M${a} ${b-1.5}q1.6 2 .2 4.6`,1.5);else if(k==='malunggay'){for(let i=0;i<4;i++)E(g,C.cr,a+Math.cos(i*1.57)*.9,b+Math.sin(i*1.57)*.9,.7);}}}));
// ---- things on the ground
const OBJ=k=>art('o'+k,()=>({
rock:()=>pk(18,18,g=>{E(g,C.bato2,9,11.4,7.2,5.6);E(g,C.bato,8.5,10.4,6.4,4.9);E(g,lt(C.bato,.4),6.6,8.4,2.7,1.6);}),
stump:()=>pk(18,18,g=>{B(g,C.br,3.4,6.6,11.2,9.6,[1,1,3,3]);E(g,'#dcbd8e',9,6.8,5.6,2.7);E(g,C.wd,9,6.8,2.9,1.3);E(g,'#dcbd8e',9,6.8,1.2,.5);leaf(g,3.4,16,4,1.4,-35,C.lg);}),
weed:()=>pk(18,18,g=>{for(let i=0;i<6;i++){const a=3.6+i*2.2;S(g,i%2?C.h2:C.lg,`M${9+(i-2.5)*.5} 16.5Q${a} 11 ${a+(i-2.5)*1.1} ${4.5+N(i,2)*5}`,1.1);}E(g,C.pk,5.6,5.6,1.1);E(g,C.cr,12.6,6.6,1.1);}),
itlog:()=>pk(18,18,g=>{E(g,C.cr,9,11,3,3.9);E(g,lt(C.cr,.6),8,9.6,1,1.3);}),
patubig:()=>pk(18,26,g=>{B(g,'#8fae5a',7.2,6,3.6,18.6,1.6);for(let i=0;i<3;i++)Ln(g,'#6f8c45',7.4,11+i*5,10.6,11+i*5,.6);B(g,'#8fae5a',2.6,4.6,12.8,3,1.5);E(g,C.te2,2,9.6,.8,1.2);E(g,C.te2,16,9.6,.8,1.2);}),
crate:()=>pk(22,22,g=>{E(g,C.tc,7,6,2.5);E(g,C.oc,12,5.6,2.5);E(g,C.lg,16,6.4,2);B(g,C.wd,2,7,18,13,1.5);B(g,lt(C.wd,.25),2,7,18,2.6,[1.5,1.5,0,0]);Ln(g,C.wd2,3,13.4,19,13.4,.7);B(g,C.wd2,2,7,2,13,[1.5,0,0,1.5]);B(g,C.wd2,18,7,2,13,[0,1.5,1.5,0]);}),
poso:()=>pk(22,30,g=>{B(g,C.bato,3,22,16,6.4,2.4);E(g,C.te2,11,23.6,5.6,1.5);B(g,C.te,8.8,8,5,15.4,[2.4,2.4,1,1]);B(g,dk(C.te,.2),4,12,6,2.6,1.3);S(g,dk(C.te,.3),'M11 7L18.6 11.4',1.6);E(g,dk(C.te,.3),11.2,6.6,2.6,1.8);}),
board:()=>pk(24,28,g=>{B(g,C.wd2,4.4,13,2.4,14,.8);B(g,C.wd2,17.2,13,2.4,14,.8);B(g,C.wd,2,3.6,20,13.6,1.6);B(g,C.cr,4.2,6,7,8.6,.6);B(g,C.oc,13,6,6.4,5.4,.6);Ln(g,C.mr,5.4,8.4,9.8,8.4,.6);Ln(g,C.mr,5.4,10.6,8.8,10.6,.6);}),
sign:()=>pk(24,24,g=>{B(g,C.wd2,10,8,2.6,15,.8);P(g,C.oc,'M2.6 4h15l4.4 4l-4.4 4h-15a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z');Ln(g,C.mr,5,7,14.6,7,.7);Ln(g,C.mr,5,9.4,11.6,9.4,.7);}),
trough:()=>pk(20,16,g=>{B(g,C.wd2,2,6,16,8,1.6);B(g,C.wd,2,6,16,2.4,[1.6,1.6,0,0]);B(g,C.br2,4,7,12,1.8,.9);}),
troughf:()=>pk(20,16,g=>{B(g,C.wd2,2,6,16,8,1.6);B(g,C.wd,2,6,16,2.4,[1.6,1.6,0,0]);E(g,C.oc,10,6.4,6.2,1.7);}),
table:()=>pk(68,30,g=>{B(g,C.wd2,5,19,3,9.4,1);B(g,C.wd2,60,19,3,9.4,1);B(g,C.cr,2,8,64,12.4,2);for(let i=0;i<11;i++)P(g,[C.tc,C.oc,C.te,C.lg][i%4],`M${3.4+i*5.7} 16.4h4.6l-2.3 3.6z`);for(let i=0;i<4;i++){E(g,C.lg,10+i*16,10.6,6.4,2.4);E(g,[C.wd2,C.oc,C.tc,lt(C.cr,.5)][i],10+i*16,9,4.2,2.2);}}),
}[k])());
// your suitcase and the balikbayan box
const BAGAHE=()=>art('bagahe',()=>pk(44,27,g=>{B(g,'#c9a36a',1,4,24,22,1.2);B(g,lt('#c9a36a',.3),1,4,24,5,[1.2,1.2,0,0]);B(g,C.tc,1,12,24,2.6);B(g,C.cr,11.4,4,3.4,22);B(g,C.te,30,9,11.4,17,2);B(g,C.te2,31.4,10.4,1.8,14,.9);S(g,C.ink,'M32.6 9v-4.4h6.2v4.4',1.3);B(g,C.oc,34.6,15,4,2.8,.6);}));
const LUSONG=()=>art('lusong',()=>pk(24,30,g=>{S(g,C.wd,'M5.4 2.4L13.6 17',2.6);P(g,C.br,'M4.6 17h14.8l-2 7.6h-10.8z');B(g,C.br2,8,24,8,3.6);B(g,C.br,5.6,26.6,12.8,2.8,1);E(g,C.wd,12,16.6,8,2.9);E(g,C.br2,12,16.6,6.2,2);E(g,C.cr,12,16.8,4.2,1.1);}));
const POST=()=>art('post',()=>pk(10,34,g=>{B(g,C.wd2,3,2,4,31,[1.6,1.6,.6,.6]);B(g,C.wd,3,2,1.6,31,[1.6,0,0,.6]);B(g,C.cr,2.2,8,5.6,1.8,.9);}));
// the duyan hangs from a post to the sampalok. full = you are in it
const DUYAN=full=>art('duyan'+(full?WHO.me.code:''),()=>pk(66,42,g=>{Ln(g,C.cr,2,14,12.4,21.6,.7);Ln(g,C.cr,62,17,51.6,21.6,.7);
 const Y=x=>21+Math.sin(Math.max(0,Math.min(1,(x-12)/40))*Math.PI)*8,band=()=>{g.beginPath();g.moveTo(12,Y(12));for(let x=12;x<=52;x+=2)g.lineTo(x,Y(x));for(let x=52;x>=12;x-=2)g.lineTo(x,Y(x)+7);g.closePath();};
 if(full){g.save();g.beginPath();g.moveTo(0,0);g.lineTo(66,0);g.lineTo(66,22);for(let x=56;x>=8;x-=2)g.lineTo(x,Y(x)+4);g.lineTo(0,22);g.closePath();g.clip();g.translate(45,24.5);g.rotate(-1.42);g.translate(-13,-32);fig(g,mula(WHO.me),'d',0,'');g.restore();}
 g.save();band();g.clip();B(g,C.tc,10,18,44,22);for(let x=15;x<52;x+=6)B(g,C.cr,x,18,3,22);g.restore();}));
// signs over the plants: a tick on a ripe one, a drop on a dry one. The shape says it
const SENYAS=k=>art('sny'+k,()=>k==='ok'?pk(11,9,g=>{B(g,C.cr,0,0,11,9,3);S(g,C.te,'M2.6 4.6l2.2 2.2l3.8 -4.2',1.5);}):pk(8,11,g=>{P(g,C.cr,'M4 0q4 5.2 4 7.2a4 3.8 0 0 1 -8 0q0 -2 4 -7.2z');P(g,C.te2,'M4 1.6q3 4.2 3 5.8a3 2.8 0 0 1 -6 0q0 -1.6 3 -5.8z');E(g,lt(C.te2,.55),3,6.6,.8,1.2);}));
// the low hedge round the animals
const HALAMANG=()=>art('halamang',()=>pk(18,16,g=>{E(g,C.dg,9,10,8.4,5.6);E(g,'#3f7a52',8,8.6,6.2,4.6);E(g,C.lg,6,6.2,3,1.9);}));
// the edge of the forest beside the farm, and the sign that points to it (saan: gubat, dagat or bukid)
const LILIM=kanan=>art('lilim'+kanan,()=>pk(30,64,g=>{if(!kanan){g.translate(30,0);g.scale(-1,1);}for(const[x,y,r]of[[26,8,11],[30,20,9],[28,52,11],[21,59,7],[30,40,5]])E(g,C.dg,x+.5,y+.5,r+.5,r-.5);for(const[x,y,r]of[[27,6,7],[30,18,5],[29,50,7],[22,57,4]])E(g,'#4c8355',x+.5,y+.5,r+.5,r-.5);for(const[x,y]of[[24,3.6],[27.6,15.6],[26,47.6],[20.6,55.6]])E(g,'#7fa862',x,y,2.4,1.5);}));
const TURO=(kanan,saan)=>art('krt'+kanan+saan,()=>pk(32,34,g=>{B(g,C.wd2,14.4,15,3.2,18.4,.8);B(g,C.wd,2,3,28,15,1.8);B(g,C.cr,3.2,4.2,25.6,12.6,1.2);const x=kanan?5:15,ax=kanan?24:8,d=kanan?1:-1;
 if(saan==='dagat'){E(g,C.oc,x+5,8,2.6);S(g,C.te,`M${x-1.6} 12.6q2 -1.6 4 0t4 0t4 0`,1.5);}
 else if(saan==='gubat'){B(g,C.br,x+4.2,10.6,1.8,4.8);E(g,C.h3,x+5,8.4,4.8,3.6);E(g,C.lg,x+4,7.4,2.4,1.5);}
 else{P(g,ATIP_,`M${x-.4} 10.6l6 -4.6l6 4.6z`);B(g,'#e6cc98',x+1.4,10.6,8.4,5);B(g,C.mr,x+4.4,12,2.6,3.6,.4);}
 P(g,C.tc,`M${ax-d*3.4} 8.6h${d*3.4}v-2.4l${d*3.8} 4.2l${-d*3.8} 4.2v-2.4h${-d*3.4}z`);}));
const ATIP_='#c68f3c';
// ---- what you hold up or carry on the farm: 18 by 18 dots, as the pixel icons. A thing not painted yet keeps its old icon until stage 4
const IK={
kamatis:g=>{E(g,C.tc,9,10.4,5.6,5.2);E(g,'#e08a72',7,8.4,1.8,1.4);for(let i=0;i<5;i++)leaf(g,9,5.6,3.2,1.1,i*72,C.h3);},
talong:g=>{S(g,'#6b3f7a','M6.4 13.6Q9 12 11.6 5.6',5.2);S(g,'#8d5f9c','M6 12Q7.6 10.6 9 7.6',1.2);E(g,C.lg,12,4.6,2.6,1.7,-.5);Ln(g,C.h3,12.6,4,14.4,2.2,1.1);},
kangkong:g=>{for(const[q,l]of[[-34,11],[34,11],[-12,13],[12,13]])leaf(g,9,16,l,2.6,q,q>0?C.h3:'#3f7a52',C.lg);B(g,C.oc,6.4,12.2,5.2,1.8,.9);},
sitaw:g=>{for(let i=0;i<4;i++)S(g,i%2?'#8fb96a':C.lg,`M${5+i*2.4} 2.6q${1.6-i*.8} 7 ${.6-i*.4} 13`,1.5);B(g,C.oc,3.6,8,10.8,1.8,.9);},
labanos:g=>{for(const q of[-34,0,34])leaf(g,9,7.4,6.8,2.2,q,q?C.h3:'#3f7a52',C.lg);P(g,'#cdbb98','M4.6 8q4.4 -2.2 8.8 0q-.4 6.2 -4.4 9.4q-4 -3.2 -4.4 -9.4z');P(g,'#fbf3df','M5.2 8q3.2 -1.4 6.4 -.4q.2 5 -3 8.4q-3 -3 -3.4 -8z');Ln(g,'#cdbb98',6.4,10.6,8.4,10.4,.5);Ln(g,'#cdbb98',7.4,13,9,12.8,.5);},
gabi:g=>{E(g,C.br,9,10,5.6,5.2);for(let i=0;i<3;i++)S(g,C.br2,`M${4.6} ${7.6+i*2.6}q4.4 1.6 8.8 0`,.6);E(g,'#8a6b8a',9,4.8,1.6,1.2);},
sibuyas:g=>{P(g,'#b5527a','M9 3q1 2.4 4 4.4q2.6 3 0 6.4q-4 2.6 -8 0q-2.6 -3.4 0 -6.4q3 -2 4 -4.4z');S(g,'#cf7f9e','M7 8q-1.4 2.6 0 5',.8);Ln(g,C.oc,9,3.4,9,1.6,1);},
bawang:g=>{P(g,'#ece2d8','M9 3q1 2.4 4 4.4q2.6 3 0 6.4q-4 2.6 -8 0q-2.6 -3.4 0 -6.4q3 -2 4 -4.4z');S(g,'#cfc2b6','M9 5.6v9M6.4 8q-1 3 .2 5.6M11.6 8q1 3 -.2 5.6',.6);Ln(g,C.oc,9,3.4,9,1.6,1);},
luya:g=>{E(g,'#dcbb78',8,10.6,4.6,3);E(g,'#dcbb78',12.4,7.6,2.6,2.2);E(g,'#dcbb78',4.6,7.4,2,2.4);E(g,'#dcbb78',12.6,12.6,2.2,1.7);E(g,lt('#dcbb78',.4),7,9.6,2,1);},
palay:g=>{for(let i=0;i<5;i++){const d=i-2;S(g,'#c9ab52',`M${9+d*.4} 16Q${9+d} 10 ${9+d*2.6} ${4+Math.abs(d)}`,.9);E(g,C.oc,9+d*2.7,4.6+Math.abs(d)*1.1,1.1,2.4,d*.16);}B(g,C.tc,6.6,11.4,4.8,1.6,.8);},
mangga:g=>{P(g,C.oc,'M9.6 3q5.4 2.4 4.4 8q-1.6 4.6 -6 4.4q-4.6 -.8 -4.4 -5.6q.6 -5 6 -6.8z');E(g,lt(C.oc,.45),7,8,1.6,2.4,.3);leaf(g,10,3.6,4,1.4,60,C.h3);},
niyog:g=>{E(g,C.br2,9,9.6,6.2,6);E(g,C.br,8,8.4,4,3.6);for(const[x,y]of[[7.6,6.4],[10.6,6.6],[9,8.6]])E(g,C.hr,x,y,.7);},
sampalok:g=>{S(g,C.wd2,'M4 12.6q2 -5.6 5 -4.6t5 -4',4.2);S(g,C.wd,'M4.6 11.6q2 -4.6 4.6 -3.8',1.1);},
papaya:g=>{E(g,'#e0943c',9,9.4,4.8,6.6,.3);E(g,'#9db35c',7.6,6,2.6,2.4,.3);E(g,lt('#e0943c',.4),7.4,10.6,1.2,2.4,.3);},
malunggay:g=>{Ln(g,'#7fa35a',9,16,9,3,.8);for(let i=0;i<4;i++)for(const d of[-1,1])E(g,i%2?C.lg:'#4f8658',9+d*3.2,4.6+i*3,2.2,1.4,d*.4);},
kalamansi:g=>{E(g,'#a9bb4c',6.6,10.6,3.9);E(g,'#c9d05e',12,8,3.5);E(g,'#e6eaa0',5.4,9.4,1);leaf(g,9,6.6,3.6,1.3,-20,C.h3);},
itlog:g=>{E(g,'#cf9f72',9,9.7,4.9,6.1);E(g,'#e8c096',8.7,9.4,4.4,5.6);E(g,C.cr,7.2,7,1.4,2,.2);},
patubig:g=>{B(g,'#8fae5a',7.4,4.6,3.2,12,1.4);B(g,'#8fae5a',2.6,3,12.8,3,1.5);Ln(g,'#6f8c45',7.6,10,10.4,10,.6);E(g,C.te2,2.6,8,.8,1.2);E(g,C.te2,15.4,8,.8,1.2);},
gatas:g=>{B(g,lt(C.te2,.55),5.6,6,6.8,10.6,2);B(g,lt(C.te2,.55),7.2,2.6,3.6,4.6,.8);B(g,C.cr,6.2,9,5.6,7,1.4);B(g,C.tc,6.8,1.6,4.4,2,.8);},
lana:g=>{for(const[x,y,r]of[[5.6,10.4,3.9],[12.4,10.8,3.9],[9,6.8,3.9],[8.8,12.8,3.5]])E(g,'#cbb58c',x,y+.4,r);for(const[x,y,r]of[[5.8,9.8,3.3],[12,10,3.3],[9,6.6,3.4],[8.8,11.6,3]])E(g,'#fbf3df',x,y,r);S(g,'#cbb58c','M5 9.6q1.5 -1.6 3 0M9.8 8q1.5 -1.6 3 0M8.4 12.2q1.5 -1.6 3 0',.7);},
kahoy:g=>{for(const[y,c]of[[5.4,C.wd],[9.4,C.br],[13.4,C.wd]]){B(g,c,2.6,y-1.9,12.8,3.8,1.9);E(g,'#dcbd8e',14,y,1.4,1.9);}},
bato:g=>{E(g,C.bato2,9,10.6,6.4,4.8);E(g,C.bato,8.6,9.8,5.8,4.2);E(g,lt(C.bato,.4),6.8,8,2.2,1.2);},
regadera:g=>{B(g,C.te,4.6,7,8,8.4,1.6);S(g,C.te,'M12.4 10.6L16.4 6',1.7);E(g,dk(C.te,.2),16.2,5.6,1.6,1.1,-.8);S(g,dk(C.te,.25),'M5 8.6q-3.6 .4 -3 3.4q.6 2.4 3 2',1.3);B(g,lt(C.te,.3),5.6,8,1.6,6,.8);},
binhi:g=>{P(g,'#d8c08e','M5 6.6h8l1.6 8.4q-5.6 2 -11.2 0z');B(g,C.tc,5.6,5,6.8,1.8,.9);P(g,'#d8c08e','M6 5q3 -3.6 6 0z');leaf(g,9,13,4,1.6,-25,C.lg);leaf(g,9,13,4,1.6,25,C.h3);},
};
const PKT={kamatis:C.tc,talong:'#6b3f7a',kangkong:C.lg,sitaw:C.lg,labanos:C.pk,gabi:C.br,sibuyas:'#b5527a',bawang:C.bato,luya:C.oc,palay:C.oc2};
Object.assign(IK,GAMIT);
const icon=k=>{const s=k.startsWith('s_'),n=s?k.slice(2):k;if(!IK[n])return A0icon(k);return art('i_'+k,()=>s?pk(22,25,g=>{B(g,C.cr,.6,.6,20.8,23.8,2);g.save();g.beginPath();g.roundRect(.6,.6,20.8,23.8,2);g.clip();B(g,PKT[n]||C.lg,0,0,22,5);B(g,PKT[n]||C.lg,0,21.6,22,4);g.restore();g.translate(2,5);IK[n](g);}):pk(18,18,IK[n]));};
export const PH={LILIM,KARATULA:TURO};
export const PA={icon,drawTile,GRASS,SHADE,person,SEAT,UPO,FACE,cropArt,tree,OBJ,BAGAHE,LUSONG,POST,DUYAN,...pintaHayop.A,...pintaGusali.A},PB={...pintaGusali.B},PG={SENYAS,HALAMANG,...pintaGusali.G};
export{cropArt,tree,OBJ};
