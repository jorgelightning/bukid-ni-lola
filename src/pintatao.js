// Second round: people are rounder and read larger: the body is drawn 1.24 times wider and the head 1.2 times bigger,
// on slightly shorter legs, inside the same 26 by 34 dots with the feet on the same spot.
// People, painted: rounded bodies, closed smiling eyes, a blush on the cheek, no outline (design-rules.md, section 10).
// The same sizes as the pixel people: 26 by 34 dots, feet at y=32, so everybody stands, walks and is tapped as before.
import{SKIN,HAIRC,CLOTH}from'./anyo.js';
import{WHO}from'./art.js';
import{C,dk,lt,warm,P,S,E,B,Ln,T,pk,art}from'./pinta.js';
// what a person looks like: from the parts of your own look, or from a neighbour's colours
const mula=o=>o.av?{sk:warm(SKIN[o.av.skin]),hc:warm(HAIRC[o.av.hairc]),H:o.av.hair,hat:o.av.hat,hatc:warm(CLOTH[o.av.hatc]),tp:o.av.top,c:warm(CLOTH[o.av.topc]),p:o.av.leg===4?C.mr:warm(CLOTH[o.av.legc]),G:o.av.leg,x:o.av.extra}
 :{sk:warm(o.skin||'#e0a070'),hc:warm(o.hair||'#3a2218'),H:o.bun?4:1,hat:o.hat?1:0,hatc:warm(o.trim),tp:9,c:warm(o.shirt),tr:warm(o.trim),p:warm(o.pants),G:o.skirt?5:0,x:0};
const LB=1.24,LU=1.2;
const quad=(a,b,c,t)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;
// pose: '' | work | lift | sit (on the ground) | upo (on a bench)
const fig=(g,L,dir,fr,pose)=>{
 const side=dir==='l'||dir==='r',up=dir==='u',bob=fr%2?.5:0,{sk,hc,H,hat,hatc,tp,c,p,G,x}=L,ink=C.ink;
 const shirt=[C.cr,c,'#f2e6cf',c,C.tc,'#efe2c4',C.lila,'#f2e6cf','#ecdcbc',c][tp],long=tp===4||tp===5||tp===8;
 const dy=pose==='sit'?7.6:pose==='upo'?3.2:0,hip=-9.2+dy,top=-18.7+dy+bob,hy=top-5.8,w=side?3.7:4.4,cx=side?.5:0;
 g.save();g.translate(13,32);g.scale(dir==='l'?-.93:.93,.93);
 const ulo=()=>{g.translate(cx*LB,hy+5);g.scale(LU,LU);g.translate(-cx,-hy-5);};
 // hair that hangs behind the body
 if(!up){g.save();ulo();if(H===3)B(g,hc,side?-5.2:-5.9,hy-3,side?5.4:11.8,13.5,[4,4,2.5,2.5]);if(H===2)B(g,hc,side?-4.9:-5.5,hy-2,side?5:11,7.6,[3,3,2.2,2.2]);g.restore();}
 g.save();g.scale(LB,1);
 // legs
 const leg=(x0,xf,lift,col)=>{const yf=-1.3-lift;if(G===0){Ln(g,col,x0,hip,xf,yf,3.1);}else{Ln(g,sk,x0,hip,xf,yf,2.5);if(G===1)Ln(g,col,x0,hip,x0+(xf-x0)*.4,hip+(yf-hip)*.42,3.2);}E(g,G===0?dk(sk,.1):dk(sk,.06),xf+(side?1:0),yf+.9,side?2.1:1.7,1);};
 if(pose==='sit'){P(g,G>1?p:p,'M-7.6 -.4q-1 -4.4 4 -4.9h7.2q5 .5 4 4.9q-7.6 2.6 -15.2 0z');E(g,sk,-6.4,-.5,2.2,1.1);}
 else if(side){const a=fr===1?3:fr===3?-2.5:.7,l=fr===3?1:0;leg(0,-a,fr===1?0:l,dk(p,.14));leg(0,a,0,p);}
 else{leg(-2.1,-2.2,fr===1?1.8:0,p);leg(2.1,2.2,fr===3?1.8:0,p);}
 if(G>1&&pose!=='sit'){const h=G===2?5.4:G===5?6.6:8.3,e=side?.9:1.7;P(g,p,`M${-w} ${hip-.6}h${2*w}l${e} ${h}q${-w-e} 1.2 ${-2*w-2*e} 0z`);
  if(G===3||G===4){Ln(g,G===4?C.oc:dk(p,.2),-w-e*.5,hip+3,w+e*.5,hip+3,.7);Ln(g,C.oc,-w-e*.8,hip+5.6,w+e*.8,hip+5.6,.6);if(G===4)for(let i=-1;i<2;i++)E(g,C.lg,i*2.4,hip+1.4,.45);}}
 // the far arm, in side view, swings behind the body
 const arm=(sx,sy,qx,qy,hx,hy_,col=sk)=>{const f=long?.86:.44;S(g,col,`M${sx} ${sy}Q${qx} ${qy} ${hx} ${hy_}`,2.2);const mx=quad(sx,qx,hx,f),my=quad(sy,qy,hy_,f);S(g,col===sk?(tp===0?C.cr:shirt):dk(tp===0?C.cr:shirt,.12),`M${sx} ${sy}Q${quad(sx,qx,hx,f/2)} ${quad(sy,qy,hy_,f/2)+0} ${mx} ${my}`,2.8);};
 const sw=fr===1?-2.6:fr===3?2.6:0;
 if(side&&!pose&&sw)arm(.2,top+1.4,-sw*.5,top+5.4,-sw,top+9,dk(sk,.12));
 if(side&&pose==='lift')arm(-.6,top+1.2,-2.6,top-4,-1.2,top-10,dk(sk,.12));
 // body
 B(g,shirt,-w+cx*.4,top,2*w,hip+1.2-top,[3,3,1.2,1.2]);
 const X0=-w+cx*.4,W=2*w;
 if(tp===0){B(g,c,X0+(side?0:1.2),top+4,W-(side?0:2.4),hip+1.2-top-4,[1,1,1,1]);if(side)Ln(g,c,cx,top+.6,cx,top+4.4,1.3);else if(up){Ln(g,c,-2.4,top+.5,2,top+4.6,1.2);Ln(g,c,2.4,top+.5,-2,top+4.6,1.2);}else{Ln(g,c,-2.5,top+.6,-2.5,top+4.4,1.3);Ln(g,c,2.5,top+.6,2.5,top+4.4,1.3);E(g,C.oc,-2.5,top+4.5,.55);E(g,C.oc,2.5,top+4.5,.55);}}
 if(tp===1)Ln(g,lt(c,.5),X0+.6,top+3.4,X0+W-.6,top+3.4,.9);
 if(tp===2&&!up)P(g,c,`M${cx-1.7} ${top}l1.7 2.6l1.7 -2.6z`);
 if(tp===3)[[1.2,2.2],[W-1.6,3.4],[W/2,5],[1.8,7],[W-1.4,7.6]].forEach(([a,b_],i)=>E(g,i%2?C.cr:C.oc,X0+a,top+b_,.65));
 if(tp===4){Ln(g,C.oc,X0+.5,top+3.2,X0+W-.5,top+3.2,.9);Ln(g,C.te,X0+.5,top+5.4,X0+W-.5,top+5.4,.9);if(!up)Ln(g,C.cr,cx+(side?1.6:0),top+.4,cx+(side?1.6:0),hip,.5);}
 if(tp===5&&!up){Ln(g,C.oc2,cx+(side?1.4:0),top+.6,cx+(side?1.4:0),hip,.45);for(const b_ of[2.4,4.6,6.8])E(g,C.oc2,cx+(side?.4:-1.5),top+b_,.35);}
 if(tp===6){B(g,lt(C.lila,.25),X0,top,W,1.5,[3,3,0,0]);for(let a=.8;a<W;a+=1.7)E(g,C.oc,X0+a,top+6.2,.4);}
 if(tp===7)for(let i=0;i*2.1<W-1;i++)P(g,[C.tc,C.oc,C.te,C.lg][i%4],`M${X0+.5+i*2.1} ${top+2.6+(i%2)}h1.8l-.9 2.2z`);
 if(tp===8){S(g,C.tc,`M${X0+.4} ${top+3.2}`+'l1 -1l1 1'.repeat(Math.floor((W-.8)/2)),.55);S(g,C.te,`M${X0+.4} ${top+6}`+'l1 -1l1 1'.repeat(Math.floor((W-.8)/2)),.55);}
 if(tp===9&&L.tr){Ln(g,L.tr,X0+.7,top+3.3,X0+W-.7,top+3.3,.7);Ln(g,L.tr,X0+.6,top+5.6,X0+W-.6,top+5.6,.7);}
 // arms
 if(pose==='lift'){if(side)arm(.6,top+1.2,3,top-4,1.6,top-10);else{arm(-4.2,top+1.4,-6.6,top-3,-4.3,top-9.6);arm(4.2,top+1.4,6.6,top-3,4.3,top-9.6);}}
 else if(pose==='work'){if(side)arm(.4,top+1.6,2.6,top+6,7,top+4);else if(up){arm(-4.2,top+1.4,-7,top+3.4,-5.6,top+5.6);arm(4.2,top+1.4,7,top+3.4,5.6,top+5.6);}else{arm(-4.2,top+1.4,-6,top+6.4,-1.5,top+8.6);arm(4.2,top+1.4,6,top+6.4,1.5,top+8.6);}}
 else if(side)arm(.3,top+1.4,sw*.5+.3,top+5.4,sw+.5,top+9.2);
 else{const d=pose==='sit'||pose==='upo'?1.6:0;arm(-4.2,top+1.4,-6.3,top+5,-5.2+d,top+9.4-d-(fr===1?1:0));arm(4.2,top+1.4,6.3,top+5,5.2-d,top+9.4-d-(fr===3?1:0));}
 g.restore();g.save();ulo();
 // neck and head
 B(g,dk(sk,.07),cx-1.3,top-1.9,2.6,2.6);E(g,sk,cx,hy,4.7,5);
 // hair
 const hl=H===0?-3.9:-2.9;
 if(up){if(H===0)P(g,hc,`M-4.75 ${hy+1}q-.9 -7 4.75 -6.8q5.65 -.2 4.75 6.8q-4.75 2.4 -9.5 0z`);else E(g,hc,0,hy-.2,4.95,5.15);if(H===3)B(g,hc,-5.6,hy-1,11.2,12,[3,3,3,3]);if(H===2)B(g,hc,-5.5,hy-1,11,6.8,[3,3,2.4,2.4]);if(H===6){for(let i=0;i<4;i++)E(g,i%2?dk(hc,.12):hc,0,hy+5.5+i*2.5,1.7,1.6);E(g,C.oc,0,hy+14.6,1.1,.7);}}
 else if(side){P(g,hc,`M${cx+3.4} ${hy-3.7}q-3.4 -3.3 -7 -.5q-2.7 2.3 -1.3 6.9q1.2 1.3 2.5 .2q-.5 -2.5 .9 -3.3q2.7 -.4 4.9 ${H===0?-2.6:-3.3}z`);if(H===6){for(let i=0;i<4;i++)E(g,i%2?dk(hc,.12):hc,cx-4.4,hy+4+i*2.4,1.5,1.5);E(g,C.oc,cx-4.4,hy+13,1,.7);}}
 else{P(g,hc,`M-4.75 ${hy+.5}q-.9 -6.4 4.75 -6.2q5.65 -.2 4.75 6.2q-1.3 ${hl-.5} -4.75 ${hl-.5}q-3.45 0 -4.75 ${-hl+.5}z`);if(H===6){for(let i=0;i<4;i++)E(g,i%2?dk(hc,.12):hc,4.9,hy+4+i*2.3,1.5,1.5);E(g,C.oc,4.9,hy+12.8,1,.7);}}
 if(H===5)for(const[a,e]of side?[[-3,-4.6],[0,-5.6],[3,-4.4],[-4.9,-1.6],[-4.6,1.8]]:up?[[-4.4,-2.6],[-2,-5.2],[1.6,-5.4],[4.3,-2.8],[-4.9,1],[4.9,1],[-3,3.6],[0,4.4],[3,3.6]]:[[-4.4,-2.6],[-2,-5.2],[1.6,-5.4],[4.3,-2.8],[-5,.6],[5,.6]])E(g,hc,cx+a,hy+e,2);
 if(H===4&&hat!==1)E(g,hc,side?cx-3.4:up?0:-1.6,hy-(side?4.6:5.9),2.3);
 // face
 if(!up){const f=side?2.1:0,e=(a)=>S(g,ink,`M${cx+f+a-.95} ${hy+.9}q.95 -1.1 1.9 0`,.5);
  if(side){e(.3);E(g,sk,cx+4.7,hy+1.6,.9,.75);S(g,ink,`M${cx+2.2} ${hy+3.1}q.9 .6 1.7 -.1`,.45);E(g,'rgba(200,85,61,.3)',cx+1.6,hy+2.3,1.05);}
  else{e(-1.95);e(1.95);S(g,ink,`M-1.2 ${hy+2.9}q1.2 .95 2.4 0`,.48);E(g,'rgba(200,85,61,.3)',-3.1,hy+2.2,1.05);E(g,'rgba(200,85,61,.3)',3.1,hy+2.2,1.05);}
  if(x===1){const k='#4a4660';if(side){g.strokeStyle=k;g.lineWidth=.45;g.beginPath();g.arc(cx+2.4,hy+.7,1.45,0,6.3);g.stroke();Ln(g,k,cx+.9,hy+.5,cx-2.6,hy,.45);}else{for(const a of[-1.95,1.95]){g.strokeStyle=k;g.lineWidth=.45;g.beginPath();g.arc(a,hy+.7,1.45,0,6.3);g.stroke();}Ln(g,k,-.5,hy+.6,.5,hy+.6,.45);}}
  if(x===3){if(side)P(g,dk(hc,.05),`M${cx-.6} ${hy+2.6}q2 3.6 5 1.4q-.6 2.6 -3 2.4q-2 -.2 -2 -3.8z`);else P(g,dk(hc,.05),`M-4.4 ${hy+1.6}q.6 4.6 4.4 4.7q3.8 -.1 4.4 -4.7q-1.4 2.6 -2.6 2.2q-1.8 -1 -3.6 0q-1.2 .4 -2.6 -2.2z`);}
  if(x===4){E(g,C.oc,side?cx-1.4:-4.7,hy+2.6,.6);if(!side)E(g,C.oc,4.7,hy+2.6,.6);}}
 // hats
 if(hat===1){P(g,C.oc,`M${cx-8.6} ${hy-1.9}q8.6 -10.4 17.2 0q-8.6 2.7 -17.2 0z`);S(g,C.oc2,`M${cx-5.6} ${hy-2.9}q5.6 1.4 11.2 0`,.5);S(g,hatc,`M${cx-3.4} ${hy-5}q3.4 .9 6.8 0`,.7);}
 if(hat===2){P(g,hatc,`M${cx-4.9} ${hy-1.6}q-.4 -5.4 4.9 -5.3q5.3 -.1 4.9 5.3z`);if(side)B(g,dk(hatc,.2),cx+2.4,hy-2.7,5.2,1.4,.7);else if(!up)B(g,dk(hatc,.2),-4.4,hy-2.6,8.8,1.5,.7);}
 if(hat===3){P(g,hatc,`M${cx-4.9} ${hy-1.2}q-.5 -5.8 4.9 -5.7q5.4 -.1 4.9 5.7q-4.9 -1.6 -9.8 0z`);for(const[a,e]of[[-2.4,-3.4],[.4,-4.8],[2.8,-3]])E(g,C.cr,cx+a,hy+e,.45);if(side||up)P(g,hatc,`M${side?cx-4.4:-1.2} ${hy-1.6}l${side?-2.6:-.6} 3.4l2.4 -.6z`);}
 if(x===2){const a=side?cx-2.2:up?3.2:4.2,e=hy-(hat?1.2:2.8);for(let i=0;i<5;i++)E(g,C.cr,a+Math.cos(i*1.257)*1,e+Math.sin(i*1.257)*1,.7);E(g,C.oc,a,e,.55);}
 g.restore();g.restore();};
const susi=o=>o.av?'me'+o.code:'h'+o.id;
// the person picture the game asks for: who, which way, which step, which pose
export const person=(o,dir,fr=0,pose='')=>art(susi(o)+dir+fr+pose,()=>pk(26,34,g=>fig(g,mula(o),dir,fr,pose)));
// sitting on the ground to rest (the eyes are closed in this style already), and sitting on a bench or lying on the papag
export const SEAT=shut=>art('seat'+WHO.me.code,()=>pk(26,34,g=>fig(g,mula(WHO.me),'d',0,'sit')));
export const UPO=k=>art('upo'+k+WHO.me.code,()=>k==='higa'?pk(34,34,g=>{const L=mula(WHO.me);g.save();g.translate(32,25);g.rotate(-Math.PI/2);g.translate(-13,-32);fig(g,L,'d',0,'');g.restore();B(g,C.cr,11,18.5,22,11.5,[3,3,3,3]);B(g,C.tc,11,18.5,3,11.5,[3,0,0,3]);for(let a=17;a<32;a+=4.5)Ln(g,dk(C.cr,.14),a,21,a,28,.5);})
 :pk(26,34,g=>fig(g,mula(WHO.me),'d',0,'upo')));
// a face for small pictures
export const FACE=id=>art('face'+id+(WHO[id].code||''),()=>pk(22,22,g=>{g.translate(-2,-1);fig(g,mula(WHO[id]),'d',0,'');}));
export{fig,mula};
