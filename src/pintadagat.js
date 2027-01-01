// The beach and the ride on the wave, painted: stage 5 of the warm painterly change.
// Same names, sizes in dots and foot points as the pixel pictures in dagat.js and surf.js, so every shell, board and wave is where it was.
import{C,mix,dk,lt,N,P,S,E,B,Ln,T as Tr,pk,art,butilan,damo,banana,leaf,shadow,GRASS,lapat,likuran,lapit as lapitan}from'./pinta.js';
import{WHO}from'./art.js';
import{person,fig,mula}from'./pintatao.js';
import{tree}from'./pintabukid.js';
import{nipa}from'./pintagusali.js';
const SD='#ecd8a4',SD2='#dcc48c',SD3='#f7eac8',BU=lt(C.cr,.45),TU=['#74b3a9','#5fa39c','#468f89','#357f79','#2a6b69'],SW=156,SH=204;
export const KUL=[[C.oc,C.tc],[C.te,C.cr],[C.tc,C.oc]];
const taasan=y=>y<110?0:y<146?1:2;
// ---- one board, standing or lying: cx,cy = its middle
const tabla=(g,k,cx,cy,rx,ry)=>{const[a,b]=KUL[k];P(g,a,`M${cx} ${cy-ry}C${cx+rx*1.25} ${cy-ry*.45} ${cx+rx*1.2} ${cy+ry*.55} ${cx} ${cy+ry}C${cx-rx*1.2} ${cy+ry*.55} ${cx-rx*1.25} ${cy-ry*.45} ${cx} ${cy-ry}Z`);Ln(g,b,cx,cy-ry*.78,cx,cy+ry*.8,rx*.42);P(g,lt(a,.35),`M${cx-rx*.35} ${cy-ry*.72}C${cx-rx*.95} ${cy-ry*.3} ${cx-rx*.9} ${cy+ry*.1} ${cx-rx*.75} ${cy+ry*.3}C${cx-rx*.6} ${cy-ry*.1} ${cx-rx*.55} ${cy-ry*.4} ${cx-rx*.35} ${cy-ry*.72}Z`);};
const TAYO_T=i=>art('tbl'+i,()=>pk(14,38,g=>tabla(g,i,7,18.4,5,17.6)));
const KUBO=()=>art('dkubo',()=>pk(72,58,g=>{shadow(g,36,55.6,33,2.2);
 for(const x of[8.6,59.6]){B(g,C.br,x,24,3.8,31.6,1.2);B(g,lt(C.br,.2),x+.5,25,1,30,.5);}
 B(g,mix(C.br2,C.ink,.35),12,28,48,18);for(let i=0;i<8;i++){B(g,i%2?mix(C.br2,C.ink,.22):mix(C.br2,C.ink,.28),12+i*6,28,6,18);}
 // boards for hire leaning inside, a string of paper flags in front
 Tr(g,21,45,g=>tabla(g,0,0,-7,3,8),1,1,.12);Tr(g,30,45,g=>tabla(g,2,0,-7,3,8),1,1,-.08);E(g,C.lg,49,40,2.6,1.8,-.5);E(g,C.h3,52,39.4,2.6,1.8,.5);B(g,C.tc,48,40.6,5,3.6,[.4,.4,1.2,1.2]);
 B(g,C.wd,6.6,43.4,58.8,12.4,1.6);B(g,lt(C.wd,.28),6.6,43.4,58.8,2.8,1.2);for(let i=1;i<8;i++)Ln(g,C.wd2,6.6+i*7.35,47,6.6+i*7.35,55,.6);
 E(g,BU,36,51,5.2,3.2);S(g,C.te,'M31.8 51.8q2 -2.4 4.2 -.6t4.2 -.4',1);
 nipa(g,36,3,22,29.6,70,5);S(g,C.br2,'M10 32.6Q36 38.6 62 32.6',.5);for(let i=0;i<8;i++){const x=13+i*6.5,y=32.9+Math.sin((x-10)/52*3.14)*2.8;P(g,[C.tc,C.oc,C.te][i%3],`M${x-1.9} ${y-.2}h3.8l-1.9 4.2z`);}}));
const RAK=()=>art('drak',()=>pk(56,26,g=>{shadow(g,28,24.4,26,1.4);for(const x of[2,50.6]){B(g,C.br,x,4,3.4,20.6,1.3);B(g,lt(C.br,.2),x+.5,5,.9,19,.4);}B(g,C.wd,.6,16.6,54.8,4.2,1.6);B(g,lt(C.wd,.25),.6,16.6,54.8,1.3,.6);}));
const KAR=k=>art('dkar'+k,()=>pk(36,42,g=>{shadow(g,18,40.6,5,1.2);B(g,C.br2,16.2,20,3.8,20.6,1.2);B(g,C.br,1.4,1.4,33.2,22.4,2.4);B(g,C.cr,3,3,30,19.2,1.4);g.save();g.beginPath();g.roundRect(3,3,30,19.2,1.4);g.clip();E(g,C.sun,27,7,2.6);const h=[3,6,9][k],y=x=>14.6-Math.max(0,Math.sin((x-3)/4.8))*h*.9;let d=`M3 23V${y(3)}`;for(let x=4;x<=33;x+=1)d+=`L${x} ${y(x).toFixed(2)}`;P(g,C.te2,d+'V23Z');S(g,BU,d.slice(5).replace(/^V/,'M3 '),1.3);B(g,C.te,3,18.6,30,4);g.restore();}));
const KABIBE=()=>art('kabibe',()=>pk(12,11,g=>{E(g,'rgba(59,37,48,.14)',6,9.8,4.2,.9);P(g,C.pk,'M6 9.8L1.6 5.4Q1.6 1 6 .8Q10.4 1 10.4 5.4Z');for(const x of[2.9,4.5,6,7.5,9.1])Ln(g,'#c56a66',6+(x-6)*.25,8.6,x,2.6+Math.abs(x-6)*.5,.5);S(g,BU,'M1.8 5Q1.9 1.2 6 1Q10.1 1.2 10.2 5',.8);B(g,'#d98078',4,8.4,4,1.7,.8);}));
// ---- the ground: palms and thick green behind, warm sand, then the sea in three calm tones
const LUPA=()=>art('dlupa',()=>pk(320,448,g=>{const[g0,g1,g2]=GRASS[0];
 B(g,g0,0,0,320,130);for(let i=0;i<16;i++)E(g,g2,N(i,3)*320,20+N(i,7)*84,18+N(i,5)*22,7+N(5,i)*7,(N(i,1)-.5)*.5);
 for(let i=0;i<30;i++)E(g,i%2?C.h3:'#3f7a52',i*11,2+N(i,2)*8,9+N(i,4)*5,9+N(i,6)*4);for(let i=0;i<8;i++)banana(g,8+i*44+N(i,8)*10,42+N(i,9)*6,.34);
 for(let i=0;i<120;i++)damo(g,N(i,3)*316,44+N(i,7)*62,g1,.9);for(let i=0;i<10;i++){const a=8+N(i,12)*304,b=56+N(12,i)*46;for(let j=0;j<5;j++)E(g,i%2?C.cr:C.pk,a+Math.cos(j*1.257)*1.1,b+Math.sin(j*1.257)*1.1,.8);E(g,C.oc,a,b,.6);}
 for(let i=0;i<10;i++){const c=tree(i%3===1?'puno':'niyog',false),x=14+i*33,y=62+(i%2?14:0);E(g,'rgba(59,37,48,.15)',x,y-1.4,10,2.4);lapat(g,c,Math.round(x-c.width/8),y-c.height/4);}
 // the sand comes up to the grass in soft bays
 let d='M-2 460V108';for(let x=0;x<=324;x+=4)d+=`L${x} ${(107+Math.sin(x/11)*2.4+Math.sin(x/37)*2).toFixed(1)}`;P(g,SD,d+'V460Z');S(g,SD3,d.slice(6).replace(/^V108/,'M-2 108').replace(/L324.*/,''),1.6);
 for(let i=0;i<12;i++)E(g,'#f2e2b5',N(i,14)*320,126+N(14,i)*100,20+N(i,15)*22,5+N(i,16)*5,(N(i,17)-.5)*.3);
 for(let i=0;i<240;i++)E(g,i%2?SD2:SD3,N(i,4)*318,113+N(i,9)*124,.95,.4);for(let i=0;i<9;i++)S(g,SD2,`M${20+N(i,18)*280} ${128+N(18,i)*96}q5 -2 10 0t10 0`,.6);
 for(let i=0;i<14;i++)damo(g,4+N(i,31)*312,110+N(31,i)*5,g1,1.1);
 // a starfish, a crab and small pebbles nobody has to pick up
 for(const[x,y]of[[186,214],[58,206]]){for(let i=0;i<5;i++)leaf(g,x,y,3.4,1.3,i*72,C.tc);E(g,dk(C.tc,.12),x,y,.8);}
 E(g,C.tc,150,196,3,2);S(g,C.tc,'M147 195l-2.4 -2.2M153 195l2.4 -2.2M147.6 197.4l-2 1.2M152.4 197.4l2 1.2',.8);E(g,C.ink,149.2,194.6,.35);E(g,C.ink,150.8,194.6,.35);
 // the wet sand and the sea
 B(g,'#d3b988',0,236,320,12);B(g,TU[1],0,244,320,204);const dagat=(y,c,q)=>{let e=`M-2 460V${y}`;for(let x=0;x<=324;x+=6)e+=`L${x} ${(y+Math.sin(x/27+q)*4).toFixed(1)}`;P(g,c,e+'V460Z');};dagat(270,mix(TU[1],TU[2],.5),0);dagat(326,TU[2],1);dagat(392,TU[3],2);
 for(let i=0;i<56;i++){const x=18+N(i,5)*292,y=258+N(i,8)*184;Ln(g,i%2?'#a5cfc5':mix(TU[1],TU[3],.6),x,y,x+5+N(i,6)*5,y,.7);}
 // the wooden pier on the left
 for(let y=248;y<448;y+=26)B(g,C.br2,11,y,3.4,10,1.2);B(g,C.wd2,0,234,13.6,216);for(let y=236;y<448;y+=5){B(g,y%2?C.wd:lt(C.wd,.12),0,y,13.6,4.2,.7);B(g,lt(C.wd,.3),0,y,13.6,.9,.4);}
}));
const guhit=(f,w)=>{let d='';for(let x=-2;x<=w+2;x+=3)d+=(d?'L':'M')+x+' '+f(x).toFixed(2);return d;};
const banda=(f,h,w)=>{let d=guhit(f,w);for(let x=w+2;x>=-2;x-=3)d+=`L${x} ${h(x).toFixed(2)}`;return d+'Z';};
const GUHIT=(k,i)=>art('dalon'+k+i,()=>pk(330,30,g=>{const h=[4,7,11][k],y=x=>14+Math.sin(x/21+i*2)*3;P(g,TU[3],banda(x=>y(x)-h*.4,x=>y(x)+h*.6+1.4,330));P(g,'#8cc2b8',banda(x=>y(x)-h*.6,x=>y(x)+.6,330));S(g,BU,guhit(x=>y(x)-h*.6,330),1.4+k*.5);
 for(let j=0;j<26;j++){const x=N(j,i+2)*326;Ln(g,'#b9d9cd',x,y(x)+h*.25,x+4+N(j,3)*5,y(x+6)+h*.25,.6);}}));
const BULA=()=>art('dbula',()=>pk(330,14,g=>{const y=x=>5+Math.sin(x/17)*2;P(g,'#cdb27c',banda(x=>y(x)-3.4,x=>y(x)+1,330));P(g,'#a5cfc5',banda(y,x=>y(x)+4.4,330));S(g,BU,guhit(y,330),2);for(let j=0;j<60;j++){const x=N(j,3)*328;E(g,BU,x,y(x)+1.8+N(j,5)*1.4,.9+N(j,4)*.6,.6);}}));
export const PD={TAYO_T,KUBO,RAK,KAR,LUPA,GUHIT,BULA,KABIBE};
// ---- the ride (156 by 204 dots). Everything still comes from the numbers surf.js counts with
const put=(g,c,x,y)=>lapat(g,c,x-c.width/c._s/2,y-c.height/c._s),R=(g,c,x,y,w,h)=>B(g,c,x,y,w,h,Math.min(w,h)/2),tao=(o,d,f=0,p='')=>lapitan('t'+(o.id||'me')+(o.code||'')+d+f+p,()=>person(o,d,f,p)),me=(d,f,p)=>tao(WHO.me,d,f,p);
const sapa=(g,c,f,y1)=>{g.fillStyle=c;g.beginPath();g.moveTo(-1,y1);for(let q=-1;q<=SW+3;q+=4)g.lineTo(q,f(q));g.lineTo(SW+3,y1);g.closePath();g.fill();};
const linya=(g,c,w,f,x0=-1,x1=SW+3)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();for(let q=x0;q<=x1;q+=4)q===x0?g.moveTo(q,f(q)):g.lineTo(q,f(q));g.stroke();};
// the beach you start from and come back to, seen from above the sand
const BUHANGIN=()=>likuran('sbuh',()=>pk(SW,60,g=>{B(g,SD,0,0,SW,60);for(let i=0;i<4;i++)E(g,'#f2e2b5',N(i,14)*SW,10+N(14,i)*44,26,5);for(let i=0;i<70;i++)E(g,i%2?SD2:SD3,N(i,9)*SW,6+N(9,i)*52,1,.42);for(const[x,y,c]of[[14,44,C.pk],[140,26,C.pk]]){P(g,c,`M${x} ${y}l-2.4 -2.6q0 -2.4 2.4 -2.5q2.4 .1 2.4 2.5z`);}for(let i=0;i<5;i++)leaf(g,132,50,3.4,1.3,i*72,C.tc);}));
const tabing=(g,T)=>{const Y=148;B(g,TU[3],0,0,SW,Y);sapa(g,TU[2],q=>60+Math.sin(q/29+T*.6)*3,Y+4);sapa(g,TU[1],q=>112+Math.sin(q/23-T*.7)*3,Y+4);
 for(let i=0;i<22;i++){const x=(N(i,4)*(SW+20)+T*(6+i%3*3))%(SW+20)-10,y=8+N(4,i)*130;Ln(g,i%2?'#a5cfc5':TU[4],x,y,x+7,y,.8);}
 for(const yy of[34,78])linya(g,'rgba(251,243,223,.55)',1.8,q=>yy+Math.sin(q/11+T*1.6+yy)*3);
 lapat(g,BUHANGIN(),0,Y-4);const w=q=>Y-1+Math.sin(q/9+T*2)*2.4+Math.sin(T*1.3)*3;g.fillStyle=TU[1];g.beginPath();g.moveTo(-1,Y-12);for(let q=-1;q<=SW+3;q+=4)g.lineTo(q,w(q));g.lineTo(SW+3,Y-12);g.fill();linya(g,'#a5cfc5',3,q=>w(q)-2.4);linya(g,BU,3.4,w);};
const tayo=(g,x,y,k)=>{E(g,'rgba(59,37,48,.16)',x,y-3,5,1.2);tabla(g,k,x,y-19,3.6,15.6);};
const usapan=(g,T)=>{tabing(g,T);const y=186,sabi=Math.sin(T*3)>0;tayo(g,46,y,0);tayo(g,113,y,1);for(const x of[60,98])E(g,'rgba(59,37,48,.16)',x,y-2,8,1.8);
 lapat(g,me('r',0,''),47,y-34);lapat(g,tao(WHO.kai,'l',sabi?1:0),85,y-34);
 const by=y-51+(sabi?0:1);B(g,C.cr,84,by-1,30,13,5);P(g,C.cr,`M94 ${by+11}h6l-1.4 4.4z`);for(let i=0;i<3;i++)E(g,C.mr,92+i*7,by+5.5-((T*3|0)%3===i?1.2:0),1.6);};
const dalampasigan=(g,p,uwi,T)=>{const Y=148,x=78;tabing(g,T);const higa=(y,ry)=>tabla(g,0,x,y,6.4,ry),dala=y=>tabla(g,0,x+11.5,y-17,2.8,13);
 if(!uwi){if(p<.22){const y=188-(188-Y)*(p/.22);E(g,'rgba(59,37,48,.16)',x,y-2,8,1.8);dala(y);lapat(g,me('u',(T*8|0)%2,'lift'),x-13,y-34);}
  else{const u=(p-.22)/.78,y=Y-6-(Y-36)*u,s=Math.sin(T*9);higa(y,14);const L=mula(WHO.me);
   // lying on the board, paddling: back, head, and one arm after the other in the water
   g.save();g.beginPath();g.rect(x-13,y-18,26,18.4);g.clip();lapat(g,me('u',0,'work'),x-13,y-18);g.restore();B(g,L.p,x-3.6,y-.6,7.2,6.4,2);
   for(const d of[-1,1]){const on=d*s>0;S(g,L.sk,`M${x+d*4.6} ${y-2}q${d*4} -1 ${d*5.4} ${on?4.6:-2.6}`,2.4);if(on)for(let i=0;i<3;i++)E(g,BU,x+d*(13+i*2),y+5+i*2,1.2);}}}
 else{const u=Math.min(1,p/.78),y=36+(Y-46)*u;if(p<.78){sapa_(g,y,T);for(let i=0;i<10;i++)E(g,BU,x-30+N(i,2)*60,y-12-((T*40+i*9)%14),1.2);higa(y,14);lapat(g,me('d',0,'lift'),x-13,y+6-34);}
  else{const v=(p-.78)/.22,yy=Y+6+v*30;E(g,'rgba(59,37,48,.16)',x,yy-2,8,1.8);dala(yy);lapat(g,me('d',(T*8|0)%2,'lift'),x-13,yy-34);}}};
// the white water behind you when you ride in
const sapa_=(g,y,T)=>{const t=q=>y-25+Math.sin(q/7+T*5)*2.6;g.fillStyle='#a5cfc5';g.beginPath();g.moveTo(-1,t(0)+3);for(let q=0;q<=SW+4;q+=4)g.lineTo(q,t(q)+3);for(let q=SW+4;q>=-4;q-=6)g.lineTo(q,y-8+Math.sin(q/6+T*4)*2.4);g.fill();g.fillStyle=BU;g.beginPath();g.moveTo(-1,t(0));for(let q=0;q<=SW+4;q+=4)g.lineTo(q,t(q));for(let q=SW+4;q>=-4;q-=5)g.lineTo(q,y-13+N(q+9,3)*3+Math.sin(q/5+T*6)*1.4);g.fill();};
// the sky, the hills and the far sea stay still, so they are painted once, with the grain
const LANGIT=()=>likuran('slangit',()=>pk(SW,66,g=>{const q=g.createLinearGradient(0,0,0,48);q.addColorStop(0,C.sky1);q.addColorStop(1,C.sky2);g.fillStyle=q;g.fillRect(0,0,SW,66);E(g,'rgba(251,227,164,.35)',134,16,12);E(g,C.sun,134,16,8.6);
 for(const[x,y,w]of[[74,12,13],[98,22,9],[64,28,7]]){E(g,'rgba(251,235,205,.6)',x,y,w,1.7);E(g,'rgba(251,235,205,.6)',x+w*.4,y+2.2,w*.6,1.3);}
 P(g,C.h1,'M70 47Q92 30 116 36T158 32V50H70Z');P(g,C.h3,'M104 48Q126 37 158 43V50H104Z');B(g,TU[2],0,46,SW,20);for(let i=0;i<12;i++){const x=66+N(i,3)*84,y=48+N(i,7)*8;Ln(g,'#a5cfc5',x,y,x+7,y,.7);}
 // the small sailing boat of the mock-up, far away
 P(g,C.cr,'M112 50h13l-2.4 3h-8z');P(g,C.tc,'M118 49V40l5.4 8.4z');Ln(g,C.br,109,54,128,54,.6);
 E(g,SD2,28,51.4,31,6.4);E(g,SD,28,50,30,6);const c=tree('niyog',true),w=c.width/c._s,h=c.height/c._s,u=Math.min(1,49/h);lapat(g,c,48-w*u/2,51-h*u,w*u,h*u);}));
// you on the board: 0,0 = the middle of the board. The board and the stance keep the size they had
const sakay=(g,k,d)=>{const L=mula(WHO.me),{sk,p,c}=L,[ka,kb]=KUL[k],dd=(d?1:0);
 P(g,dk(ka,.3),'M-18.4 3.2Q-2 7.6 18.8 -.4Q8 7.4 -6 6.6Q-14.4 6 -18.4 3.2Z');P(g,ka,'M-18.6 3Q-10 .2 2 .2Q12 .2 19 -1Q11 5 -4 5.2Q-14 5.2 -18.6 3Z');S(g,kb,'M-13 2.8Q2 2.6 13 .8',1.1);
 // legs bent and wide, hips low
 const T_=-9+dd;S(g,p,`M-2.6 ${T_}Q-8.6 ${T_+3} -8.6 .6`,3.8);S(g,p,`M2.6 ${T_}Q8.6 ${T_+3} 8.4 -.2`,3.8);S(g,sk,'M-8.6 .4l-1.4 1M8.4 -.2l1.6 .8',2.2);
 if(L.G>1)P(g,p,`M-4.4 ${T_-2.4}h8.8l3.6 6q-8 2.6 -16 0z`);
 // the arms out for balance, the body, the head of your own look
 S(g,sk,`M-4 ${T_-7.4}Q-9 ${T_-3.4} -14 ${T_-7.4}`,2.6);S(g,sk,`M4 ${T_-7.4}Q9 ${T_-4.4} 13.6 ${T_-9}`,2.6);S(g,c,`M-3.6 ${T_-7.4}Q-5.6 ${T_-5.6} -7.6 ${T_-5.4}M3.6 ${T_-7.4}Q5.6 ${T_-6} 7.4 ${T_-5.8}`,3.2);
 if(L.H===3||L.H===2)B(g,L.hc,-6.8,T_-18,13.6,L.H===3?14:9,4);B(g,c,-5,T_-9.6,10,10.6,[3.4,3.4,2,2]);Ln(g,lt(c,.45),-4.4,T_-5,4.4,T_-5,.9);
 g.save();g.beginPath();g.rect(-14,T_-30,28,20.6);g.clip();g.translate(-13,T_-24.2);fig(g,L,'d',0,'');g.restore();};
const alonan=(g,o)=>{
 const{T,x=78,y=128,rows=[],call=null,wob=false,sc=T*40,fx=[],ilaw=false,tx=x,ty=y,curl=0,vy=(ty-y)*4,bakas=[],k=0}=o;
 lapat(g,LANGIT(),0,0);put(g,tao(WHO.kai,'d',0,call!=null?'lift':''),20,50);
 const lip=q=>58+Math.sin((q+sc*.5)/23)*3+Math.sin((q-sc*.3)/9)*1.5,alon=(q,n)=>Math.sin((q+sc*.35)/31+n)*4;
 sapa(g,'#86bdb1',lip,192);sapa(g,TU[1],q=>96+alon(q,1),192);sapa(g,TU[2],q=>132+alon(q,2),192);sapa(g,TU[3],q=>166+alon(q,3),192);
 if(ilaw){B(g,'rgba(251,243,223,.15)',-4,[74,110,146][taasan(y)],SW+8,36);}
 // lines of water drawn up the face, leaning back toward the curl: they show how fast you go
 for(let i=0;i<46;i++){const q=((N(i,3)*210-sc*1.7)%210+210)%210-24,b=70+N(i,7)*112,n=7+N(i,5)*12;g.strokeStyle=i%3?'#a5cfc5':'#6aaba1';g.lineWidth=.9;g.lineCap='round';g.beginPath();g.moveTo(q,b);g.quadraticCurveTo(q+n*.6,b-n*.1,q+n,b-n*.35);g.stroke();}
 // the lip: thick foam, and spray blown back off the top
 linya(g,'#c4e0d4',3.4,q=>lip(q)+1.6);linya(g,BU,4.6,q=>lip(q)-1.6);for(let q=0;q<SW;q+=10){const s=(T*3+N(q,4))%1;E(g,BU,q+N(q,2)*8+3-s*6,lip(q)-5-s*6,1.3-s*.6);}
 // the throwing curl at the left: it hangs over a dark hollow
 {const t=q=>Math.pow(1-q/96,2)*16;g.fillStyle=TU[4];g.beginPath();for(let q=-2;q<=96;q+=4)q<0?g.moveTo(q,lip(q)):g.lineTo(q,lip(q));for(let q=96;q>=-2;q-=4){const k=Math.max(0,1-q/96);g.lineTo(q,lip(q)+(4+t(q)+6+k*12)*Math.min(1,k*3));}g.fill();
  g.fillStyle=BU;g.beginPath();for(let q=-2;q<=96;q+=4)q<0?g.moveTo(q,lip(q)-4):g.lineTo(q,lip(q)-4);for(let q=96;q>=-2;q-=4)g.lineTo(q,lip(q)+(2+t(q))*Math.min(1,(1-q/96)*5)-1+Math.sin(q*.9+T*6)*.8);g.fill();for(let q=0;q<96;q+=7){const s=(T*2.4+N(q,6))%1;E(g,BU,q,lip(q)+4+t(q)+s*7,1.4-s*.8);}}
 // the flat water at the foot of the wave
 sapa(g,TU[4],()=>190,SH+1);linya(g,'#c4e0d4',2,q=>190.6+Math.sin(q/11+T*3)*1.5);
 // the line your board cut into the face
 for(const[p,q,t]of bakas){const e=T-t,px=p-e*74;if(px<-4||e>1.5)continue;R(g,e<.5?BU:'#c4e0d4',px-10,q+3,5,e<.25?3:e<.8?2:1.2);}
 for(const r of rows){const[a,b]=[[78,92],[78,128],[78,164],[30,128],[126,128]][r.k],p=r.p,sx=p<1?170-(170-a)*p:a-(p-1)*150;if(sx<-8||(r.done&&r.ok))continue;put(g,lapitan('kabibe',KABIBE),sx,b+5+Math.sin(T*4+r.s));}
 // the wave breaks behind you: a dark hollow under the lip, then white water crashing down and boiling along the foot
 const lapit=-10+curl*38,ho=(n,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(-2,62);for(let b=62;b<=190;b+=4)g.lineTo(Math.max(-2,(30+Math.sin((b-60)/130*3.14)*16+lapit-n)*Math.sqrt(Math.min(1,(b-62)/22))),b);g.lineTo(-2,190);g.fill();};ho(0,TU[4]);ho(9,mix(TU[4],C.ink,.28));
 for(const m of[1,0])for(let i=m;i<34;i+=2){const q=(T*.9+N(i,2))%1,cx=lapit+4+N(i,5)*24+q*8,cy=60+((i/34+T*.55)%1)*132,r=5+N(i,8)*6+Math.sin(T*7+i)*1.5;E(g,m?'#cfe3d6':BU,cx,cy,r,r*.85);}
 for(let i=0;i<10;i++){const q=(T*1.3+i/10)%1;E(g,i%2?BU:'#c4e0d4',lapit+26+q*30,186-Math.sin(q*3.14)*7,6-q*3,4-q*2);}
 for(let i=0;i<14;i++){const q=(T*1.6+i/14)%1;E(g,BU,lapit+31+q*30+N(i,2)*8,63+q*q*46+N(i,9)*12,1.2);}
 // you, from the side, leaning the board the way you are going, with spray off the tail
 const w=wob?Math.sin(T*24)*3:0,lean=Math.max(-.6,Math.min(.6,vy*.006))+w*.03;
 for(let i=0;i<10;i++){const q=(T*2.2+i/10)%1;E(g,BU,x-15-q*26,y+5+Math.sin(lean)*-14-q*(i%2?10:3),1.4-q*.5);}
 g.save();g.translate(x,y+w);g.rotate(lean);g.scale(1.4,1.4);E(g,'rgba(251,243,223,.8)',0,5.4,18,1);sakay(g,k,Math.abs(vy)>60);g.restore();
 for(const[p,q,t,d]of o.liko||[])for(let i=0;i<18;i++){const e=T-t,z=(i/17-.5)*1.7,v=34+N(i,4)*30;E(g,i%3?BU:'#c4e0d4',p-7-Math.cos(z)*v*e*1.3,q+1+d*(4+Math.cos(z)*v*e)-d*e*e*38+Math.sin(z)*10*e,e>.35?1.1:1.6);}
 for(const[p,q,t]of fx)for(let i=0;i<9;i++){const z=i*.7,d=(T-t)*34;E(g,i%2?C.oc:BU,p+1+Math.cos(z)*(5+d),q+1+Math.sin(z)*(4+d*.8),1.3);}};
export const pintaSurf={usapan,dalampasigan,alonan,sakay};
