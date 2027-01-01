// The animals of the farm, painted. Same sizes, the same way round and the same steps as the pixel ones.
import{C,dk,lt,P,S,E,B,Ln,T,pk,art}from'./pinta.js';
const ink=C.ink,mata=(g,x,y,s=1)=>S(g,ink,`M${x-.9*s} ${y}q${.9*s} ${-1*s} ${1.8*s} 0`,.5*s);
// one hen each: [body, wing, tail, comb]
const MANOK=[[C.cr,'#e3d2ae','#e3d2ae',C.tc],['#b5573a','#964530','#5a3a34',C.tc],['#544c58','#3f3944',C.te,C.tc],[C.oc,C.oc2,'#8a5a3a',C.tc],['#bdb5ad','#9b938c','#7d766f',C.tc],['#ecd2a8','#d8b98a','#d8b98a','']];
// faces right; f turns her round. fr = which leg is forward
const HEN=(fr,f,i=0)=>art('hen'+fr+f+(i||''),()=>pk(18,17,g=>{const[c,w,t,comb]=MANOK[i]||MANOK[0];if(f){g.translate(18,0);g.scale(-1,1);}
 Ln(g,C.oc2,7.4+(fr?.8:0),12.6,7.4+(fr?1.4:0),16,.75);Ln(g,C.oc2,10-(fr?.8:0),12.6,10-(fr?1.4:0),16,.75);
 P(g,t,'M4.4 9.6q-3.6 -3.4 -2.2 -6.6q3.2 1 4.6 4.6z');
 g.save();g.translate(8.6,13.4);g.scale(.56,.56);P(g,c,'M-9 -4q0 -9 9 -9q3 0 5 -6q6 0 6 6q0 13 -11 13q-9 0 -9 -4z');g.restore();
 E(g,w,7.6,9.8,3.2,2,.2);if(i===4)for(const[a,b]of[[5,8],[7.4,7],[9.4,9.4],[11,6.4],[6,10.6],[12,8.6]])E(g,'#6f6861',a,b,.45);
 if(comb)P(g,comb,'M11 3q1.2 -2.6 2.6 0z');else E(g,lt(c,.5),12,2.8,2.2,1.5);P(g,C.oc,'M14.6 4.6l3 1.2l-3 1.1z');if(comb)E(g,comb,14.2,7.4,.7,1);mata(g,12.6,5.2,.75);}));
// the kalabaw: faces left; f turns her round. Her walk has four steps: 0 and 2 stand, 1 and 3 swing one pair of legs forward and lift it
const KAL=(fr,f)=>art('kal'+fr+f,()=>pk(46,34,g=>{if(f){g.translate(46,0);g.scale(-1,1);}const c='#6f5d6c',d='#5c4c5a',st=fr===1?1:fr===3?-1:0,by=st?-.7:0;
 S(g,d,`M37 ${13+by}Q41 ${16+by} ${40+st} 24`,1.2);E(g,d,40+st,25.4,1.4,1.9);
 for(const[x,k]of[[19,-1],[36,-1],[13,1],[30,1]]){const up=st&&k===st,dx=up?-3:st?2:0;B(g,k<0?d:dk(c,.08),x+dx-2,19,4,up?9:12.2,[0,0,1.4,1.4]);}
 E(g,c,25,16.6+by,14.2,8.8);E(g,'#847189',22,12+by,9,3.2);
 const hx=8.6+(st?-.6:0),hy=14.4+by+(st?.6:0);P(g,d,`M${hx+3} ${hy-4.6}q2.6 -1.6 4.6 .2q-2.2 1.4 -4.6 -.2z`);
 S(g,C.cr,`M${hx+2.4} ${hy-5}Q${hx+8.6} ${hy-11.6} ${hx+12} ${hy-8}`,1.9);S(g,C.cr,`M${hx-2.6} ${hy-4.6}Q${hx-7.6} ${hy-9} ${hx-6.6} ${hy-12}`,1.9);
 E(g,c,hx,hy,6.4,5.6);E(g,'#8d7a8a',hx-4.2,hy+2.6,3.5,2.8);E(g,d,hx-5.4,hy+2.4,.5);E(g,d,hx-3.6,hy+2.9,.5);mata(g,hx-.4,hy-1.2);}));
// the animals you can earn, all facing right. fr: 0 and 1 walk; the dog also lies down (2)
const paa=(g,c,l,y0,y1,fr,w=2.4)=>l.forEach(([x,q])=>{const s=fr&&q?1:0;B(g,q?dk(c,.14):c,x+s-w/2,y0,w,(fr&&!q?y1-1.2:y1)-y0,[0,0,w/2,w/2]);});
const BODY={
aso:[30,24,(g,fr)=>{const c='#c99a5e',d='#a5743f';if(fr===2){S(g,c,'M6 20.4Q2.6 20.6 1.6 22',2);E(g,c,13,19.4,8.8,3.6);B(g,c,17,20.6,10,2.2,1.1);E(g,c,22,16.4,4.2,3.8);B(g,lt(c,.35),24,16.6,5,3,1.5);E(g,ink,28.4,17.2,.8);P(g,d,'M18.6 12.6q2.6 -.6 3 3.4q-2.4 1.2 -3.4 -.6z');mata(g,23.4,15.6);Ln(g,C.tc,18.6,18.2,20.4,20.6,1.1);return;}
 S(g,c,'M5.4 12.6Q2.6 10 3.4 5.6',2);paa(g,c,[[7.4,0],[11,1],[18,1],[21.6,0]],15,22.2,fr);E(g,c,13.4,14,8.4,4.5);E(g,lt(c,.4),14,17,5,1.3);E(g,c,22.4,9.2,4.3,4.1);B(g,lt(c,.2),24.2,9.2,5,3.4,1.6);E(g,ink,28.4,10.2,.85);P(g,d,'M18.4 4.6q3 -.8 3.4 3.8q-2.6 1.4 -3.6 -.8z');mata(g,23.6,8.4);Ln(g,C.tc,18.8,11.2,21,14.2,1.2);E(g,C.oc,20.8,15,.9);}],
pusa:[25,21,(g,fr)=>{const c=C.oc,d=C.oc2;S(g,c,'M4.4 13.4Q1.4 9 3.4 4.2',1.7);paa(g,c,[[6.6,0],[9.6,1],[14.6,1],[17.4,0]],13.6,19,fr,2);E(g,c,11.2,12.2,7.2,4.3);for(const x of[7.6,10.6,13.6])S(g,d,`M${x} 8.6q.8 1.6 .2 3.4`,.8);E(g,c,18.4,8.4,4.3,4);P(g,c,'M14.6 6.4l.4 -4.6l3.4 2.6zM22.4 6.2l-.2 -4.6l-3.4 2.6z');mata(g,16.9,8,.8);mata(g,20,8,.8);P(g,C.pk,'M17.9 9.6h1.2l-.6 .8z');}],
kambing:[32,29,(g,fr)=>{const c='#efe4c8',d='#b08a5e';paa(g,c,[[7.4,0],[11.4,1],[19.4,1],[23.4,0]],18,26.8,fr);for(const[x,q]of[[7.4,0],[11.4,1],[19.4,1],[23.4,0]])B(g,C.br2,x+(fr&&q?1:0)-1.2,(fr&&!q?24:25.2),2.4,1.8,.6);P(g,c,'M3 11.6l3.4 1.2v3z');E(g,c,14.4,16,10.2,5.3);E(g,d,10.4,14,5,3);S(g,'#8d8576',`M22.6 5.6Q20 3 19.4 .8`,1.5);S(g,'#8d8576',`M25.4 5.4Q24 2.6 23.6 .8`,1.5);E(g,c,24.6,10,4.2,4.1);B(g,c,25,10,5.4,3.6,1.6);P(g,d,'M21 7.4q-2.6 .2 -3 2.6q2.2 .6 3.4 -.8z');E(g,C.pk,29.6,12.2,.8,.6);mata(g,25.6,8.8);P(g,dk(c,.14),'M26.4 13.6q.8 3 -.2 4.6q-1.2 -1.8 -1 -4.4z');}],
// the sheep: full of wool, and tupagupit is the same sheep after you cut it
tupa:[32,28,(g,fr)=>{const c='#f1e7cf',d='#dccdaa',f='#6a5346';paa(g,f,[[7.4,0],[11.2,1],[18.2,1],[22,0]],18,25.6,fr);for(const[x,y,r]of[[6,14,4.2],[10,17.4,5],[16.4,17.4,5],[20.6,14,4.2]])E(g,d,x,y,r);E(g,c,13.2,13,9.4,6.2);for(const[x,y]of[[6,10.8],[10,8],[15,7.8],[19.4,10.6],[4.2,14]])E(g,c,x,y,3.2);for(const[x,y]of[[8.6,12.6],[13.4,10.4],[17.4,13.6],[11.4,15.6]])S(g,d,`M${x} ${y}q1.2 -1.2 2.4 0`,.6);E(g,f,25.6,11.2,4.1,4.2);B(g,f,26,11,4.2,4,1.6);E(g,c,23.6,7,3.8,2.7);P(g,dk(f,.15),'M22.6 9.4l-3 .6l2.6 1.4z');E(g,C.pk,29.2,14.2,.8,.5);S(g,C.cr,'M25.2 10.6q.9 -1 1.8 0',.5);}],
tupagupit:[32,28,(g,fr)=>{const c='#eadfc6',d='#d3c4a2',f='#6a5346';paa(g,f,[[8,0],[11,1],[18,1],[21,0]],18,25.6,fr);E(g,c,13.4,15,8.4,4.3);P(g,c,'M3.4 12.6l3 1v3z');for(const x of[9,13,17])Ln(g,d,x,12.6,x,16,.6);B(g,c,18,10.6,4.6,5.6,2);E(g,f,25.6,11.2,4.1,4.2);B(g,f,26,11,4.2,4,1.6);E(g,c,24.4,7.2,2.2,1.2);P(g,dk(f,.15),'M22.6 9.4l-3 .6l2.6 1.4z');E(g,C.pk,29.2,14.2,.8,.5);S(g,C.cr,'M25.2 10.6q.9 -1 1.8 0',.5);}],
itik:[25,21,(g,fr)=>{const c='#b08a5e',d='#8a6840';Ln(g,C.oc,9.8+(fr?1:0),16,9.8+(fr?1.6:0),19,1.1);Ln(g,C.oc,13.6-(fr?1:0),16,13.6-(fr?1.6:0),19,1.1);P(g,c,'M1.4 8.6l4 1.4v3.4z');E(g,c,10.4,12,8.2,4.4);E(g,d,9.4,11.2,5,2.3,.1);Ln(g,C.te2,7.4,13.4,11.4,13.2,.8);B(g,c,15,5,3.8,8.4,1.9);E(g,C.h3,17,5,3.1);Ln(g,C.cr,15.2,9,18.8,9,.9);B(g,C.oc,19.6,4.8,4.4,1.9,.9);mata(g,17.6,4.4,.7);}],
biik:[28,20,(g,fr)=>{const c=C.pk,d='#d98880';S(g,d,'M3.6 9q-2.6 -1 -1.6 -3q1.4 -.6 1.4 1',.8);paa(g,c,[[7.4,0],[11.2,1],[18.2,1],[21.4,0]],13,18.2,fr);E(g,c,13.2,11,9.2,5.2);E(g,'#5a4c56',9.4,9,4.2,2.9);E(g,c,21.4,9.2,4.3,4.2);P(g,'#5a4c56','M17.6 6.6l1.4 -3.8l2.6 3z');P(g,d,'M22.4 5.6l1.6 -3l1.6 3.6z');B(g,d,24,9,3.2,3.8,1.4);E(g,'#8a4a50',25.6,10.2,.45);E(g,'#8a4a50',25.6,11.8,.45);mata(g,22,8.2,.8);}]};
const HAYOP=(k,fr,f)=>art('hy'+k+fr+f,()=>pk(BODY[k][0],BODY[k][1],g=>{if(f){g.translate(BODY[k][0],0);g.scale(-1,1);}BODY[k][2](g,fr);}));
// her front (d) and back (u), for when you ride her up or down the screen. You sit behind her head, so these are drawn over you
const KALH=(fr,d)=>art('kalh'+fr+d,()=>pk(34,34,g=>{const c='#6f5d6c',k='#5c4c5a',s=fr===1?1:fr===3?-1:0;
 for(const[x,q]of[[9,1],[21,-1]]){const up=s===q;B(g,k,x,d==='d'?19:21,4,up?8.4:11.4,[0,0,1.4,1.4]);}
 if(d==='d'){E(g,c,17,17,9.6,8.4);E(g,'#847189',17,11.6,6,2.6);const y=s?1:0;S(g,C.cr,`M11.6 ${14+y}Q5 ${13+y} 4.4 ${6.4+y}`,1.9);S(g,C.cr,`M22.4 ${14+y}Q29 ${13+y} 29.6 ${6.4+y}`,1.9);
  P(g,k,`M11.6 ${16+y}q-3.4 -.8 -4.4 1.4q2.4 1.6 4.4 .6zM22.4 ${16+y}q3.4 -.8 4.4 1.4q-2.4 1.6 -4.4 .6z`);E(g,c,17,18.6+y,6.2,6.2);E(g,'#8d7a8a',17,23.6+y,4.4,3.2);E(g,k,15.4,24+y,.6);E(g,k,18.6,24+y,.6);mata(g,14,18+y);mata(g,20,18+y);}
 else{E(g,c,17,18,10.4,9.4);E(g,'#847189',17,12.4,7,2.8);S(g,k,`M17 13Q${17+s*1.4} 19 ${17+s*2} 24.4`,1.3);E(g,k,17+s*2,25.6,1.5,2);}}));
export const pintaHayop={A:{HEN,KAL,HAYOP,KALH}};
export{HEN,KAL,HAYOP,mata};
