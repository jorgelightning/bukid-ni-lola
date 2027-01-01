// The mini games, painted: stage 5 of the warm painterly change. Fishing, tumbang preso, free throws, pounding rice, sungka,
// and the opening and closing scenes of all of them. Every function takes the same numbers as its pixel twin (laro.js, gusali.js, art.js, bungad.js, turo.js),
// so whatever moves is at the same place, at the same size and at the same moment. What stands still is painted once, with the grain (likuran).
import{C,mix,dk,lt,N,P,S,E,B,Ln,T as Tr,pk,damo,banana,leaf,pot,shadow,lapat,likuran,lapit}from'./pinta.js';
import{WHO}from'./art.js';
import{person}from'./pintatao.js';
import{tree,PA}from'./pintabukid.js';
import{sawali}from'./pintagusali.js';
const BU=lt(C.cr,.45),TU=['#74b3a9','#5fa39c','#4b948d','#3a837d','#2a6b69'],BUH='#e6cd97',BUH2='#d3b578',BUH3='#f3e2b6',SK='rgba(59,37,48,.16)';
export const tao=(id,d,f=0,p='')=>{const o=WHO[id]||WHO.me;return lapit('t'+id+(o.code||'')+d+f+p,()=>person(o,d,f,p));};
const puno=k=>lapit('puno'+k,()=>tree(k.replace('+',''),k.includes('+')));
const im=(g,c,x,b,k=1)=>{const w=c.width/c._s*k,h=c.height/c._s*k;lapat(g,c,x-w/2,b-h,w,h);};
const langit=(g,w,h,a=C.sky1,b='#f9cf93')=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,w,h);};
const patak=(g,x,y,r=1.1,c=BU)=>E(g,c,x+1,y+1,r);
// ---- the shared small things
export const TIMBA=(g,x,y)=>{E(g,SK,x+4.5,y+.6,5.6,1.2);P(g,'#8aa3a3',`M${x-.4} ${y-9}h9.8l-1.2 9.6q-3.7 1 -7.4 0z`);P(g,'#b9cbc6',`M${x+1} ${y-8}h2l-.4 8h-1z`);E(g,'#6b8585',x+4.5,y-9,4.9,1.5);E(g,TU[2],x+4.5,y-8.8,3.9,1);};
const tikin=(g,a,b,c,d)=>{const q=1.1;g.strokeStyle=C.br;g.lineCap='round';g.lineWidth=2.3;g.beginPath();g.moveTo(a,b);g.lineTo((a+c)/2,(b+d)/2);g.stroke();g.lineWidth=q;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();Ln(g,C.wd,a,b,(a+c)/2,(b+d)/2,1);};
export const TSINELAS=(g,x,y)=>{B(g,C.te,x-3.9,y-5.6,8.2,11.6,3.6);B(g,lt(C.te,.22),x-2.7,y-4.4,5.8,9.2,2.7);S(g,C.oc,`M${x-2.6} ${y-.6}Q${x-1.4} ${y-3.4} ${x+.3} ${y-4}Q${x+1.8} ${y-3.4} ${x+3} ${y-.6}`,1.3);};
export const BOLA=(g,x,y)=>{E(g,'#d9773d',x,y,4.9);E(g,'#ea9a5c',x-1.4,y-1.6,2);S(g,C.mr,`M${x} ${y-4.8}V${y+4.8}M${x-4.8} ${y}H${x+4.8}M${x-3.4} ${y-3.4}q2.6 3.4 0 6.8M${x+3.4} ${y-3.4}q-2.6 3.4 0 6.8`,.6);};
export const poste=(g,x0,y0,x1,y1)=>{Ln(g,C.br,x0,y0,x1,y1,4);Ln(g,C.wd,x0-.7,y0,x1-.7,y1,1.2);E(g,dk(C.br,.15),x1,y1-1,2.4,2);E(g,dk(C.br,.15),x0,y0+1,2.4,2);};
export const PAMBAYO=(g,x,y,d=0)=>poste(g,x-d,y-34,x,y);
export const BILAO=(g,x,y)=>{E(g,C.wd2,x,y+.6,15,5);E(g,C.wd,x,y-.2,14.6,4.6);E(g,C.wd2,x,y-.8,12.4,3.4);E(g,BU,x,y-2,11,3);E(g,'#e9d9ae',x+2,y-1,7,1.2);for(let i=0;i<8;i++)Ln(g,C.wd2,x-13+i*3.7,y+2.6-Math.abs(i-3.5)*.4,x-12+i*3.7,y+4-Math.abs(i-3.5)*.5,.6);};
export const puso=(g,x,y)=>{const f=(c,s)=>P(g,c,`M${x} ${y+5*s}C${x-7*s} ${y} ${x-5.4*s} ${y-4.4*s} ${x-2.4*s} ${y-3.6*s}Q${x-.6*s} ${y-3.2*s} ${x} ${y-1.6*s}Q${x+.6*s} ${y-3.2*s} ${x+2.4*s} ${y-3.6*s}C${x+5.4*s} ${y-4.4*s} ${x+7*s} ${y} ${x} ${y+5*s}Z`);f(C.cr,1.18);f(C.tc,.92);E(g,lt(C.tc,.4),x-2.1,y-1.7,1,.8);};
// ---- fishing. The pier, or your own pond on the farm (o.lawa)
const PANTALAN=()=>likuran('pantalan',()=>pk(132,104,g=>{langit(g,132,32);E(g,'rgba(251,227,164,.4)',30,14,11);E(g,C.sun,30,14,7);
 P(g,C.h1,'M40 32Q62 14 84 21T134 16V32Z');P(g,C.h2,'M-2 30Q22 20 48 26T100 23T134 27V34H-2Z');for(const[x,k]of[[8,.26],[14,.22],[120,.24]])im(g,puno('niyog'),x,29,k);
 B(g,TU[1],0,29.6,132,75);for(const[y,c]of[[44,mix(TU[1],TU[2],.6)],[64,TU[2]],[86,mix(TU[2],TU[3],.6)]]){let d=`M-2 106V${y}`;for(let x=0;x<=136;x+=6)d+=`L${x} ${(y+Math.sin(x/19+y)*1.6).toFixed(1)}`;P(g,c,d+'V106Z');}
 P(g,C.cr,'M66 31.6h14l-2 2.6h-10z');P(g,C.tc,'M73 31V23.6l5 7z');}));
const LAWA=()=>likuran('lawa',()=>pk(132,104,g=>{langit(g,132,18,'#f2a964','#fbe0ad');for(let i=0;i<12;i++)E(g,i%2?'#7f9a6a':'#6f8f62',i*12+N(i,3)*5,17,10,7);B(g,'#9dbb5f',0,16,132,24);for(let i=0;i<9;i++)E(g,'#b7cf78',N(i,3)*132,19+N(i,7)*14,14,2.6);
 im(g,puno('mangga'),58,31,.6);im(g,lapit('kubo',()=>PA.KUBO()),28,34,.5);im(g,puno('niyog'),122,31,.6);
 for(const y of[20.6,28.6]){B(g,'#8f5c3a',72,y,38,5,1.6);B(g,'#a36d45',72,y,38,3.6,1.4);for(let i=0;i<6;i++){const x=75.5+i*6;leaf(g,x,y+1.6,5.4,1.6,-36,C.h3);leaf(g,x,y+1.6,5.4,1.6,34,C.lg);if(i%2)E(g,C.tc,x+1.2,y-1,1);}}
 let d='M-2 106V35';for(let x=0;x<=136;x+=4)d+=`L${x} ${(35+Math.sin(x/9)*1.5+Math.sin(x/4)*.5).toFixed(1)}`;P(g,mix(BUH2,C.br,.35),d+'V106Z');P(g,TU[2],d.replace(/V35/,'V37.6').replace(/L(\d+) ([\d.]+)/g,(m,a,b)=>`L${a} ${+b+2.4}`)+'V106Z');E(g,TU[1],84,54,44,11);E(g,mix(TU[2],TU[3],.5),70,92,60,12);
 // the bank you stand on
 P(g,mix(BUH2,C.br,.35),'M-2 78Q26 77 42 82Q51 88 49 96Q52 101 60 106H-2Z');P(g,'#9dbb5f','M-2 80Q24 79 39 83.6Q47 88 45 96Q48 101 55 106H-2Z');E(g,'#b7cf78',18,90,16,4);for(let i=0;i<14;i++)damo(g,2+N(i,6)*38,87+N(6,i)*15,'#688f42',1.1);}));
const dahon=(g,x,y,b)=>{E(g,'rgba(24,60,62,.35)',x+.6,y+1.4,8.4,3.4);P(g,C.lg,`M${x+7.6} ${y+.6}A8 3.4 0 1 1 ${x+7} ${y-1.8}L${x+1} ${y}Z`);E(g,'#8fb96a',x-2.4,y-1,3.4,1);if(b){for(const r of[-62,-30,0,30,62])leaf(g,x-1,y-1.4,5.4,1.7,r,r%60?C.pk:lt(C.pk,.35));E(g,C.oc,x-1,y-2.2,1.2,.9);}};
const talahib=(g,x,y,T)=>{for(let i=0;i<4;i++){const s=Math.sin(T*1.4+i)*1.5;S(g,i%2?C.h3:C.lg,`M${x+i*3} ${y}q0 -5 ${s} ${-10-i%2*4}`,1.1);}const s=Math.sin(T*1.4+1)*1.5;Tr(g,x+3+s,y-14.6,g=>B(g,C.br,-1.2,-2.6,2.4,5.4,1.2));};
const anino=(g,x,y,n,a=.55)=>{const w=[5,9,13][n-1],h=[2,3,4][n-1],c=`rgba(20,52,56,${a})`;E(g,c,x,y,w,h);P(g,c,`M${x+w-1.4} ${y}l${3.6+n} ${-h}q-1.4 ${h} 0 ${2*h}z`);};
const isdaIto=(g,x,y,laki)=>{const w=[4,5,6][laki-1],h=[2,3,3][laki-1];E(g,'#1d4a50',x,y,w,h);P(g,'#1d4a50',`M${x+w-1.4} ${y}l3.4 ${-h}v${2*h}z`);E(g,C.cr,x-w*.55,y-.6,.6);};
const saboy=(g,x,y,s,w0,w1,h,n)=>{g.strokeStyle='rgba(251,243,223,.85)';g.lineWidth=1.1;g.beginPath();g.ellipse(x,y,w0+s*w1,1.6+s*1.4,0,0,6.2832);g.stroke();for(let i=0;i<n;i++)patak(g,x-1+(i-(n-1)/2)*(3+s*5),y-2-Math.sin(s*3.14)*(h+i%2*5));};
const tandaan=(g,x,y,h=15)=>{B(g,C.mr,x-3.6,y-.6,8.2,h+1.2,3);B(g,C.oc,x-2.6,y+.4,6.2,h-.8,2.2);B(g,C.mr,x-.4,y+2.4,1.8,h*.42,.9);E(g,C.mr,x+.5,y+h-3.2,1.1);};
export const pond=(g,o)=>{const{T,mode,q,x=86,laki=2,lapit:lap=0,ic}=o,reel=mode==='reel',hg=o.hagis??9,b=mode==='bite',prog=reel&&q?q.m:0;lapat(g,o.lawa?LAWA():PANTALAN(),0,0);if(o.lawa){talahib(g,66,39,T);talahib(g,111,40,T);}
 for(let i=0;i<26;i++){const X=(N(i,4)*140+T*3)%140-8,Y=(o.lawa?43:35)+N(4,i)*(o.lawa?56:62);if(o.lawa&&X<48&&Y>78)continue;Ln(g,i%2?'#9fcfc6':TU[3],X,Y,X+5.4,Y,.8);}
 if(o.lawa){talahib(g,1,85,T);dahon(g,74,97,true);dahon(g,116,76,false);dahon(g,68,46,false);}
 const far=reel?1-prog*.8:1,bx=x-(x-58)*(1-far)+(reel?Math.sin(T*5)*4:0),by=50+(1-far)*26+(b?3+Math.sin(T*18)*2:Math.sin(T*2))+(o.kibot?Math.sin(T*26)*1.6:0);
 if(mode==='wait'&&lap>0&&hg>=1)anino(g,bx+4+(1-lap)*44,by+7+Math.sin(T*3)*2,laki,.2+lap*.3);
 if(reel||b)anino(g,bx+(reel?0:3),by+6,laki);
 if(!o.lawa){E(g,'rgba(20,52,56,.3)',22,104,30,3);for(const X of[7.5,39.5])B(g,C.br2,X-1.8,94,3.6,12,1.2);for(let i=0;i<5;i++){B(g,i%2?C.wd:lt(C.wd,.1),-2,84+i*4,48,3.5,1);B(g,lt(C.wd,.3),-2,84+i*4,48,.9,.4);}}
 if(o.ako)return o.ako();TIMBA(g,2,90);const cast=mode==='wait'&&hg<1,hl=mode==='huli';lapat(g,tao('me','r',0,reel||hl?'lift':'work'),12,58);let tx=reel?50:hl?46:56,ty=reel?46:hl?40:52,fx=bx,fy=by;
 if(cast){const a=hg<.4?hg/.4:1-Math.min(1,(hg-.4)/.2),u=Math.max(0,(hg-.4)/.6);tx=56-30*a;ty=52-10*a;fx=tx+(bx-tx)*u;fy=ty+(by-ty)*u-Math.sin(u*3.14)*24;}
 if(mode==='wait'&&hg>=1&&hg<1.6){const s=(hg-1)/.6;g.strokeStyle='rgba(251,243,223,.85)';g.lineWidth=1;g.beginPath();g.ellipse(bx,by+2.6,4+s*9,1.4+s*1.6,0,0,6.2832);g.stroke();for(const d of[-1,1])patak(g,bx+d*(3+s*9),by-Math.sin(s*3.14)*6);}
 if(hl){const u=o.huli||0,X=60+(36-60)*u,Y=76+(54-76)*u-Math.sin(u*3.14)*30;if(u<.5)saboy(g,60,79,u/.5,5,10,6,5);Ln(g,BU,tx+.6,ty,X,Y-4,.7);if(ic)g.drawImage(ic,X-8,Y-8,16,16);else isdaIto(g,X,Y,laki);}
 tikin(g,31,78,tx,ty);
 if(mode!=='ready'&&!hl&&!(cast&&hg<.4)){Ln(g,reel&&q&&!q.in?C.oc:BU,tx+.6,ty,fx,fy,.8);if(!reel){E(g,C.cr,fx,fy+.6,3);P(g,C.tc,`M${fx-3} ${fy+.4}a3 3 0 0 1 6 0z`);Ln(g,C.mr,fx,fy-2.6,fx,fy-4.4,.9);}}
 if(b){tandaan(g,bx,by-21);for(let i=0;i<6;i++)patak(g,bx+(i-3)*4,by-2-Math.abs(Math.sin(T*9+i))*5,1.2);}
 if(reel&&q){const X=98,Y=6,Hh=92,W=18,yy=v=>Y+Hh-v*Hh;B(g,C.cr,X-2.2,Y-2.2,W+15.6,Hh+4.4,4.6);B(g,TU[3],X,Y,W,Hh,2.4);for(let i=0;i<7;i++){const a=X+2+N(i,2)*10,c=Y+4+N(2,i)*84;Ln(g,TU[1],a,c,a+4,c,.8);}
  const zt=yy(q.z+q.box),zb=yy(q.z);B(g,q.in?'#a9cf6a':'#dccf98',X,zt,W,zb-zt,2.4);B(g,'rgba(251,243,223,.5)',X+1.2,zt+1.6,1.8,Math.max(0,zb-zt-3.2),.9);g.strokeStyle=q.in?C.h3:C.oc2;g.lineWidth=1;g.beginPath();g.roundRect(X+.5,zt+.5,W-1,zb-zt-1,2.2);g.stroke();
  const f=yy(q.f);if(ic)g.drawImage(ic,X+W/2-7,f-7,14,14);else isdaIto(g,X+W/2-1,f,laki);
  B(g,'#d8c49a',X+W+4,Y,6,Hh,2.4);const mh=Hh*q.m;if(mh>0)B(g,q.m>.3?C.lg:C.tc,X+W+4,Y+Hh-mh,6,mh,Math.min(2.4,mh/2));}};
// ---- tumbang preso
const LUMA_KORT=()=>likuran('bakuran',()=>pk(132,100,g=>{B(g,'#9dbb5f',0,0,132,100);for(let i=0;i<12;i++)E(g,i%2?C.h3:'#3f7a52',i*12.4,0,9,8+N(i,2)*3);for(let i=0;i<12;i++)E(g,C.lg,i*12.4-3,-1,5,4.6);for(let i=0;i<16;i++)damo(g,N(i,3)*130,13+N(i,7)*3,'#688f42',1);
 B(g,BUH2,2.4,13,127.2,90,9);B(g,BUH,4,14.6,124,90,8);for(let i=0;i<7;i++)E(g,BUH3,14+N(i,5)*104,24+N(5,i)*70,16+N(i,2)*8,4);for(let i=0;i<60;i++)E(g,i%2?BUH2:BUH3,7+N(i,5)*116,18+N(5,i)*80,1.4,.55);for(const[x,y]of[[12,62],[120,84],[20,95]]){E(g,SK,x,y+1,3,1);E(g,C.bato2,x,y,2.6,1.7);E(g,C.bato,x-.4,y-.5,1.6,.9);}}));
export const court=(g,o)=>{const{a,fly,hit,cx,T,cheer}=o;lapat(g,LUMA_KORT(),0,0);
 const hop=k=>cheer?-Math.abs(Math.sin(T*9+k)*5):0,bt=o.bata??1,la=bt<1?[1,0,3,2][(T*7|0)%4]:0,x0=1-(1-bt)*30,x1=105+(1-bt)*30;for(const x of[x0,x1])E(g,SK,x+13,42.4,7,1.6);
 lapat(g,tao('totoy',bt<1?'r':'d',la),x0,10+hop(0));lapat(g,tao('nene',bt<1?'l':'d',la),x1,10+hop(1));
 g.strokeStyle=BU;g.lineWidth=1.5;g.beginPath();g.ellipse(cx,32.4,11,5,0,0,6.2832);g.stroke();
 const k=hit==null?0:Math.min(1,hit*2.2),y=32-Math.sin(k*3.14)*16;
 if(k){E(g,'rgba(59,37,48,.2)',cx+k*13,34.4,6,1.4);Tr(g,cx+k*13,y-.6,g=>{B(g,'#9fb0ae',-6.4,-4.4,12.8,8.8,2);B(g,C.tc,-2.8,-4.4,5.6,8.8);E(g,'#c9d5cf',-6,0,1.7,4.2);E(g,'#8b9c9a',6,0,1.7,4.2);},1,1,k<1?k*6.28:0);}
 else if(o.lata!==null){const u=o.lata||0;E(g,'rgba(59,37,48,.2)',cx+.5,33.2,6.6,1.6);B(g,'#9fb0ae',cx-5,19.4-u,11,13.4,1.6);B(g,C.tc,cx-5,23-u,11,6.4);B(g,lt(C.tc,.35),cx-3.6,23-u,1.8,6.4);E(g,C.cr,cx+1.6,26.2-u,1.9);E(g,'#c9d5cf',cx+.5,20-u,5.4,1.6);E(g,'#8b9c9a',cx+.5,20-u,3.6,.9);}if(o.ako)return o.ako();
 const ox=66,oy=74,d=q=>[ox+Math.sin(a)*q,oy-Math.cos(a)*q];if(fly==null)for(let q=12;q<46;q+=6){const[x,yy]=d(q);E(g,C.mr,x+1,yy+1,2.3);E(g,BU,x+1,yy+1,1.4);}
 const[sx,sy]=d(fly==null?4:4+fly*42/Math.cos(a)),up=fly==null?0:Math.sin(fly*3.14)*12;E(g,SK,66,98.4,8,1.6);lapat(g,tao('me','u',0,fly!=null&&fly<.5?'lift':''),53,66);if(fly!=null&&fly<1)E(g,SK,sx,sy+2,4,1.4);if(fly==null||fly<1)TSINELAS(g,sx,sy-up);};
// ---- free throws: the plaza court at dusk
const LIGA=()=>likuran('liga',()=>pk(132,100,g=>{langit(g,132,48,'#5c4f7c','#d98a66');for(let i=0;i<18;i++)E(g,C.cr,N(i,1)*130,N(1,i)*20,.45);P(g,'#4f4a6c','M-2 40Q20 28 44 34T96 30T134 34V50H-2Z');
 // a string of lights and small flags over the court
 S(g,'rgba(59,37,48,.5)','M0 6Q34 18 66 8Q100 18 132 6',.5);for(let i=0;i<12;i++){const x=5+i*11,y=8+Math.abs(Math.sin(x/66*3.14))*4;if(i%2)P(g,[C.tc,C.oc,C.te][i%3],`M${x-2} ${y}h4l-2 4.6z`);else{E(g,'rgba(251,227,164,.3)',x,y+1.4,3.4);E(g,C.sun,x,y+1.4,1.3);}}
 B(g,'#8a6a5c',0,46,132,3);B(g,'#c79a78',0,48,132,52);B(g,'#b98a6a',0,48,132,1.6);for(let i=0;i<6;i++)E(g,'#d3a986',10+N(i,3)*110,58+N(3,i)*36,20,4);for(let i=0;i<36;i++)E(g,i%2?'#b5876a':'#dbb594',N(i,3)*130,51+N(3,i)*46,1.2,.5);S(g,BU,'M0 90.4H132',1.2,'butt');S(g,BU,'M40.4 50V100',1.2,'butt');S(g,'rgba(251,243,223,.5)','M40.4 60a18 14 0 0 1 0 28',1);
 B(g,'#5c5560',119.6,24,4.4,66.4,1);B(g,'#7d7480',120.2,25,1.2,64,.5);E(g,SK,122,90.6,6,1.4);B(g,C.tc,112.8,8.8,6.6,28.4,1.6);B(g,C.cr,114,10,4.2,26,.8);}));
export const hagis=(g,o)=>{const{e,fly,good,T}=o;lapat(g,LIGA(),0,0);
 for(let i=0;i<13;i++){const h=o.saya||good&&fly>=1?Math.abs(Math.sin(T*9+i)*3):0,x=4+i*10,c=[C.tc,C.oc,C.te2,C.lg,C.pk][i%5];if(h>0&&i%2)for(const d of[-1,1])S(g,i%4===1?'#b97f55':'#d3a077',`M${x+d*3} ${43-h}q${d*1.6} -4 ${d*.8} -7`,1.3);B(g,c,x-4,40-h,8,8.4+h,[3.4,3.4,0,0]);E(g,i%2?'#b97f55':'#d3a077',x,37-h,2.7,2.9);P(g,i%3?C.hr:'#6b4a36',`M${x-2.8} ${36.8-h}q-.2 -3.4 2.8 -3.4t2.8 3.4q-2.8 -1.6 -5.6 0z`);}B(g,'#8a6a5c',0,46.4,132,2.2);
 const shake=good&&fly>=1&&fly<1.6?Math.sin(T*30):0;for(let i=0;i<5;i++)Ln(g,BU,96.5+i*4,34,98.5+i*3+shake,44,.7);for(const[y,k]of[[37.4,.35],[41,.7]])Ln(g,BU,96.5+2*k+shake*k,y,112.5-2*k+shake*k,y,.6);
 const ring=()=>{B(g,C.mr,95,32,19.4,3.2,1.6);B(g,'#e08a4a',95,31.6,19,2.2,1.1);};
 const x0=34,y0=58,Q=q=>[x0+(e-x0)*q,y0+(32-y0)*q-Math.sin(q*Math.PI)*34];if(o.ako){o.ako();ring();return;}if(fly==null)for(let q=.12;q<1.01;q+=.11){const[x,y]=Q(q),d=q>.97;E(g,C.mr,x+1,y+1,2.3);E(g,d?C.oc:BU,x+1,y+1,1.5);}
 E(g,SK,26,88.6,8,1.6);im(g,tao('me','r',0,fly!=null&&fly<.4?'lift':''),26,90);let b=[x0,y0+6];if(fly!=null){b=Q(Math.min(1,fly));if(fly>1)b=good?[104,32+(fly-1)*70]:[e+(fly-1)*(e<104?-26:20),32+(fly-1)*(fly-1)*110];}if(b[1]<92)BOLA(g,b[0],b[1]);ring();};
// ---- pounding rice
export const HK=[C.oc,'#7cc0b4',C.pk];
const LUSUNGAN=()=>likuran('lusungan',()=>pk(132,84,g=>{B(g,'#9dbb5f',0,0,132,84);
 // the back of the yard: a woven wall of the house, plants, washing on a line
 B(g,C.br,0,0,132,3);sawali(g,0,3,132,19);for(const x of[0,43,86,129])B(g,C.br,x,0,3.4,24,.6);B(g,C.br2,0,21,132,2.4);B(g,C.br,19,5,14,11.4,1);B(g,C.te,20.4,6.4,11.2,8.6,.6);P(g,C.te2,'M20.4 6.4h11.2l-5.6 4.8z');
 for(const x of[60,72,108])pot(g,x,27,.4,x===72?C.oc:C.tc);E(g,'#b7cf78',30,34,26,5);E(g,'#b7cf78',110,40,22,5);E(g,'#8fae55',66,80,60,7);
 E(g,BUH2,66,68,56,15);E(g,BUH,66,67.4,54,13.6);E(g,BUH3,58,62,28,5);for(let i=0;i<30;i++)E(g,i%2?BUH2:BUH3,18+N(i,3)*96,58+N(i,7)*18,1.3,.5);for(let i=0;i<26;i++){const x=N(i,3)*130,y=28+N(i,8)*54;if(Math.hypot((x-66)/58,(y-68)/16)>1)damo(g,x,y,'#688f42',1.1);}}));
const lusong=g=>{E(g,'rgba(59,37,48,.2)',66,75,17,3);P(g,C.br,'M52.6 57h26.8q.6 9 -5.4 11.4v3q4 .6 4 3.6h-24q0 -3 4 -3.6v-3q-6 -2.4 -5.4 -11.4z');P(g,lt(C.br,.16),'M54.4 58.6q0 7 4.6 9v4l1.6 0v-5q-3 -3 -3 -8z');E(g,C.wd,66,57,13.6,4);E(g,C.br2,66,57.2,11,2.9);E(g,'#efe0b8',66,57.8,8.8,1.7);S(g,dk(C.br,.18),'M54 63.4q12 3 24 0',.8);};
const bayo=(g,a,b,hit,o)=>{lapat(g,LUSUNGAN(),0,0);for(const x of[32,100])E(g,SK,x,74.4,8.6,1.8);
 if(o.tao)o.tao();else{lapat(g,tao('me','r',0,a>.5?'lift':'work'),23,42);lapat(g,tao('lola','l',0,b>.5?'lift':'work'),83,42);}
 if(!o.tao){const poll=(x,h,d)=>{const y=58-h*13;poste(g,x-d*(13+h*5),y-30,x,y);};poll(61,a,1);poll(71,b,-1);}lusong(g);o.ibabaw?.();
 if(hit>0)for(let i=0;i<9;i++)E(g,i%2?BU:C.oc,67+(i-4)*3*(1.6-hit),51-Math.sin(i/8*Math.PI)*16*(1-hit),1.2);};
// the same circle, square and triangle, as large as before, with smooth sides
const hugis=(g,k,x,y,s,c)=>{if(k===0)E(g,c,x+.5,y+.5,s+.5);else if(k===1)B(g,c,x-s,y-s,2*s+1,2*s+1,Math.min(2,s*.22));else P(g,c,`M${x+.5} ${y-s-.4}L${x+s+1} ${y+s+.4}Q${x+s+1.2} ${y+s+1} ${x+s} ${y+s+1}H${x-s+1}Q${x-s-.2} ${y+s+1} ${x-s} ${y+s+.4}Z`);};
const DAAN=()=>likuran('daanhugis',()=>pk(132,26,g=>{B(g,C.br2,0,0,132,26);B(g,'#4d3029',0,1.6,132,21.4);for(let i=0;i<7;i++)Ln(g,'#5a3a30',N(i,3)*120,4+i*2.8,N(i,3)*120+20+N(i,4)*40,4+i*2.8+.4,.6);for(let x=4;x<132;x+=12)B(g,'#7a5446',x,12.6,6,1.4,.7);B(g,C.wd,0,23,132,3);B(g,lt(C.wd,.3),0,23,132,.9);}));
export const bayuhan=(g,a,b,hit,o={})=>{const BT=26,BX=22,BV=58,l=o.list||[],y=13;g.save();g.translate(0,BT);g.beginPath();g.rect(0,0,132,84);g.clip();bayo(g,a,b,hit,o);g.restore();lapat(g,DAAN(),0,0);
 const una=l.find(q=>!q.x),k0=una?una.k:o.flash?o.flash[2]:0,fit=una&&Math.abs(una.d)<.17,GR='#9ccc5e';hugis(g,k0,BX,y,10,fit?GR:C.cr);hugis(g,k0,BX,y+(k0===2?1:0),k0===2?7:8,'#4d3029');
 for(let i=l.length-1;i>=0;i--){const{d,k}=l[i],x=BX+d*BV;if(x>142||x<-10)continue;hugis(g,k,x,y,8,C.mr);hugis(g,k,x,y,6,l[i]===una&&Math.abs(d)<.17?GR:HK[k]);}
 if(o.flash&&o.flash[1]<.4){const[q,t]=o.flash,s=9+t*(q?22:6),c=q>1?GR:q?C.oc:C.tc;for(let j=0;j<10;j++){const z=j/10*6.2832;E(g,c,BX+Math.cos(z)*s,y+Math.sin(z)*s*.8,1.3);}}};
export const butil=(g,x,y,j)=>E(g,j%2?BU:'#ecd08a',x+1,y+.5,1.2,.7,j);
// ---- the kitchen, seen from the door, for the opening and closing of cooking (156 by 192)
const KUSINA=()=>likuran('kusinabungad',()=>pk(156,192,g=>{for(let x=0;x<156;x+=12)B(g,x/12%2?'#d2a873':'#c99d68',x,0,12,122);for(let x=0;x<156;x+=12)Ln(g,'#b08350',x,0,x,122,.7);
 B(g,C.br,10,12,50,44,2);g.save();g.beginPath();g.roundRect(14,16,42,36,1.4);g.clip();g.translate(14,16);langit(g,42,30,'#f0a066','#fbe0ad');E(g,C.sun,30,9,4.6);E(g,C.h1,10,28,16,9);E(g,'#7f9a52',30,33,26,9);E(g,C.lg,8,36,18,9);banana(g,34,42,.36);g.restore();B(g,C.br,33.6,16,2.8,36);B(g,C.br,14,33,42,2.2);B(g,C.br2,8,54.6,54,4,1.4);pot(g,22,55,.62);
 B(g,C.br,78,38,70,5.6,1.4);B(g,lt(C.br,.2),78,38,70,1.4,.7);for(const x of[84,138])P(g,C.br2,`M${x} 43.6h5l-2.5 6z`);
 for(const[x,c,d]of[[92,C.tc,C.mr],[111,C.te,C.oc],[130,C.oc,C.br]]){B(g,c,x-7,23.6,14,14.6,[3,3,2.4,2.4]);B(g,lt(c,.35),x-5.2,26,2,10,1);B(g,d,x-5.6,20.8,11.2,3.6,1.2);B(g,C.cr,x-3,29,6.6,5,1);}
 for(const[x,c]of[[72,'#e6d9b8'],[76.6,'#d9c79a']]){S(g,C.wd2,`M${x} 60v5`,.6);E(g,c,x,68,3,3.8);}
 for(let y=122;y<192;y+=10){B(g,y/10%2<1?'#a0673f':'#ab7147',0,y,156,10);Ln(g,'#875334',0,y+9.6,156,y+9.6,.8);}for(let i=0;i<14;i++){const x=N(i,3)*150,y=122+(i%7)*10;Ln(g,'#875334',x,y+.6,x,y+9,.7);}
 E(g,'rgba(59,37,48,.18)',78,145,60,5);E(g,'#c98a5a',80,184,62,7);E(g,C.tc,80,183,58,6);E(g,C.oc,80,183,48,4.6);E(g,C.tc,80,183,42,3.8);}));
const apuyan=(g,T,apoy)=>{for(const x of[46,90]){B(g,'#3f2a2c',x-4,112,21,23,[6,6,2,2]);if(apoy>=1){E(g,'rgba(240,150,70,.35)',x+6.5,128,10,8);for(let i=0;i<3;i++){const z=10+Math.sin(T*11+i*2)*4;for(const[c,k]of[['#d9663f',1],['#eaa24a',.66],[C.sun,.34]])P(g,c,`M${x+2.5+i*4-3.4*k} ${132.6}q${-.6*k} ${-z*.5*k} ${3.4*k} ${-z*1.15*k}q${4*k} ${z*.6*k} ${3.4*k} ${z*1.15*k}z`);}}else for(const d of[0,5,10])E(g,'#6a4a44',x+1.6+d,132,2.6,1.6);Ln(g,C.wd,x-2,133.6,x+15,133,2.2);}};
export const kusina=(g,T,apoy)=>{lapat(g,KUSINA(),0,0);const c=lapit('kalan',()=>PA.KALAN());lapat(g,c,24,62,108,80);apuyan(g,T,apoy);};
export const sandok=(g,x)=>{B(g,C.wd,x+21,106,3.6,28,1.6);B(g,lt(C.wd,.3),x+21.6,107,1,26,.5);E(g,C.wd,x+22.8,102.6,6.4,5.2);E(g,C.wd2,x+22.8,102.2,4.4,3.2);};
// ---- sungka under the mango tree
const LILIM=()=>likuran('lilimsungka',()=>pk(132,100,g=>{langit(g,132,34,'#f2a964','#fbe0ad');for(let i=0;i<12;i++)E(g,i%2?'#7f9a6a':'#6f8f62',i*12,32,10,9);B(g,'#9dbb5f',0,34,132,66);for(let i=0;i<8;i++)E(g,'#b7cf78',N(i,3)*132,44+N(i,7)*50,18,4);for(let i=0;i<24;i++)damo(g,N(i,3)*130,40+N(i,7)*58,'#688f42',1.1);
 E(g,'rgba(59,37,48,.15)',66,70,64,20);im(g,puno('mangga+'),66,60,1.24);
 // the banig, with its woven lines
 P(g,mix(C.tc,C.br,.12),'M18 60H114L122 90H10Z');g.save();g.beginPath();g.moveTo(18,60);g.lineTo(114,60);g.lineTo(122,90);g.lineTo(10,90);g.closePath();g.clip();for(let i=-3;i<22;i++){Ln(g,C.oc,i*8,58,i*8+13,92,1);Ln(g,C.mr,i*8+5,58,i*8+1,92,.7);}B(g,C.mr,8,60,116,1.8);B(g,C.mr,8,88,116,2);g.restore();}));
export const sungkaan=(g,n)=>{E(g,'rgba(59,37,48,.25)',66,80,33,5);P(g,C.wd2,'M35 74Q37 81.6 66 81.6T97 74Z');E(g,C.wd,66,73.4,31,7.2);E(g,lt(C.wd,.18),66,72.6,28.6,5.8);for(const x of[42.6,89.6]){E(g,C.br2,x,73.2,4.2,3.2);E(g,'#5a382a',x,73.6,3.2,2.3);}
 for(let i=0;i<7;i++)for(const y of[70.6,76]){const x=51.2+i*5;E(g,C.br2,x,y,2.2,1.6);E(g,'#5a382a',x,y+.2,1.6,1.1);if(i<n){E(g,BU,x-.5,y,.9,.7);E(g,C.pk,x+.7,y+.3,.8,.6);}}};
export const lilim=g=>lapat(g,LILIM(),0,0);
export const sigay=(g,x,y,i=0)=>E(g,i%2?BU:lt(C.pk,.3),x+1,y+1,1.5,1.1,i);
// the board of the sungka lesson: the same houses at the same places as in the pixel lesson
const TABLA=()=>likuran('tablasungka',()=>pk(132,100,g=>{B(g,mix(C.tc,C.br,.12),0,0,132,100);for(let i=-6;i<22;i++){Ln(g,C.oc,i*9,-2,i*9+36,102,1);Ln(g,C.mr,i*9+5,-2,i*9-8,102,.7);}B(g,'rgba(59,37,48,.25)',3,6.4,126,92,15);B(g,C.wd2,3,4,126,92.6,15);B(g,C.wd,3,4,126,89.6,15);B(g,lt(C.wd,.14),5.6,6,120.8,84.6,13);}));
export const tabla=(g,b,hot,glow)=>{lapat(g,TABLA(),0,0);const hole=(x,y,w,h,n,i,c)=>{const r=Math.min(6.4,h/2);if(i===hot)B(g,C.sun,x-2.4,y-2.4,w+4.8,h+4.8,r+2);else if(c)B(g,C.sun,x-1.6,y-1.6,w+3.2,h+3.2,r+1.4);B(g,C.br2,x-.6,y-.6,w+1.2,h+1.2,r+.4);B(g,'#5a382a',x,y+.8,w,h-.8,r);const per=Math.floor(w/4);for(let j=0;j<Math.min(n,per*Math.floor(h/4));j++)E(g,j%3===1?C.pk:BU,x+2.4+(j%per)*4+(N(j,i)-.5)*.8,y+3+Math.floor(j/per)*4+(N(i,j)-.5)*.6,1.75,1.35,N(j,i+3)*3);};
 hole(20,10,92,12,b[15],15);for(let i=0;i<7;i++){hole(9+i*17,29,13,17,b[14-i],14-i);hole(9+i*17,54,13,17,b[i],i,glow);}hole(20,78,92,12,b[7],7,glow);};
// ---- lunch at your kainan
const KAINAN=()=>likuran('kainanbungad',()=>pk(132,100,g=>{B(g,'#e2c08a',0,0,132,64);sawali(g,0,12,132,50);for(const x of[0,63,129])B(g,C.br,x,8,3.4,56,.8);for(const[x,c]of[[14,C.te],[88,C.tc]]){B(g,C.br,x,18,30,17,1.4);B(g,C.cr,x+1.6,19.6,26.8,13.8,.8);E(g,c,x+10,26.6,5,3.4);E(g,C.lg,x+20,25,3.4,2);Ln(g,C.br2,x+6,31.6,x+24,31.6,.8);}
 B(g,'#b98a62',0,62,132,38);for(let j=0;j<4;j++)for(let i=0;i<9;i++)if((i+j)%2)B(g,'#c79a70',i*15,62+j*10,15,10);B(g,C.br2,0,61,132,2.4);
 for(let x=0,i=0;x<132;x+=12,i++){B(g,i%2?C.cr:C.tc,x,0,12,10);E(g,i%2?C.cr:C.tc,x+6,10,6,3.4);}B(g,dk(C.br,.1),0,0,132,1.6);}));
export const kainan=(g,T,ulam,n)=>{lapat(g,KAINAN(),0,0);return()=>{E(g,'rgba(59,37,48,.2)',66,75,56,2.6);B(g,C.br,13.6,56,104.8,18,1.4);for(let x=14;x<116;x+=13)Ln(g,dk(C.br,.2),x+.6,58,x+.6,73,.8);B(g,C.wd,11,51.6,110,5.8,2);B(g,lt(C.wd,.28),11,51.6,110,1.6,.8);ulam.forEach((c,i)=>{if(i<n)g.drawImage(c,18+i*33,37,28,21);});};};
export const barya=(g,x,y)=>{E(g,C.oc2,x,y+.4,2.8);E(g,C.oc,x,y,2.6);E(g,C.sun,x-.5,y-.5,1.2);};
export const pamingwit=tikin;
// the grass behind the pictures of the farm lessons
const DAMUHAN=()=>likuran('damuhan',()=>pk(132,100,g=>{B(g,'#9dbb5f',0,0,132,100);for(let i=0;i<9;i++)E(g,'#b7cf78',N(i,3)*132,N(i,7)*100,18,4.6);for(let i=0;i<34;i++)damo(g,N(i,5)*130,4+N(i,9)*94,'#688f42',1.2);for(let i=0;i<7;i++)E(g,i%2?C.cr:C.pk,N(i,11)*130,N(i,13)*98,.9);}));
export const damuhan=g=>lapat(g,DAMUHAN(),0,0);
