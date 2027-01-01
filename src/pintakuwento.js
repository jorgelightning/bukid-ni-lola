// Stage 4 of the painted look: the wide pictures inside the menus. The dinner table, the long table of everybody, the photos in the baul,
// the story scenes at 10 hearts, the neighbours helping, and the farm from above. The same sizes in dots as the pixel ones.
import{WHO}from'./art.js';
import{C,K,N,dk,lt,mix,warm,P,S,E,B,Ln,T,pk,art,lapat,leaf,pot,banana,shadow}from'./pinta.js';
import{PA,PB,PG}from'./pintabukid.js';
import{plate,puso,dahon,TANDA}from'./pintagamit.js';
const put=(g,c,x,y,s=1)=>{const w=c.width/c._s*s,h=c.height/c._s*s;g.drawImage(c,x-w/2,y-h,w,h);};
const tao=(g,o,x,y,d='d',p='',s=1)=>{E(g,'rgba(59,37,48,.18)',x,y-1.4*s,7.4*s,1.9*s);put(g,PA.person(o.id?o:WHO[o],d,0,p),x,y+1,s);};
const bituin=(g,w,h,n)=>{for(let i=0;i<n;i++)E(g,'rgba(250,235,200,.8)',N(i,1)*w,N(1,i)*h,.5+N(i,9)*.4);};
const gabi=(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#3b3552');q.addColorStop(1,'#7a5a70');g.fillStyle=q;g.fillRect(0,0,w,h);};
const dapit=(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,C.sky1);q.addColorStop(1,C.sky2);g.fillStyle=q;g.fillRect(0,0,w,h);};
const burol=(g,w,y)=>{P(g,C.h1,`M0 ${y+8}V${y}Q${w*.16} ${y-11} ${w*.36} ${y-1}Q${w*.56} ${y-13} ${w*.76} ${y-2}Q${w*.9} ${y-8} ${w} ${y-3}V${y+8}z`);};
const damuhan=(g,w,y,h)=>{B(g,C.gd,0,y,w,h);for(let i=0;i<w/14;i++)E(g,C.gd2,N(i,1)*w,y+4+N(1,i)*(h-6),10+N(i,4)*8,2.6);for(let i=0;i<w/7;i++)S(g,'#7f9145',`M${N(i,5)*w} ${y+4+N(5,i)*(h-6)}l.3 -2.4m1 2.4l.9 -2`,.5);};
// ---- the dinner table. who = guest ids
export const DINE=(who,dish,drink)=>pk(132,78,g=>{
 B(g,'#e6cc98',0,0,132,41);for(let j=0;j<11;j++)for(let i=0;i<14;i++)B(g,'#d9ba80',i*10+(j%2)*5,j*3.8+.8,5,1.8,.8);B(g,C.wd2,0,38,132,3.4);
 for(let y=41;y<78;y+=7.4)B(g,(y-41)/7.4%2<1?C.wd:'#a97043',0,y,132,7.4);
 B(g,C.br,49,3,34,24,1.6);g.save();g.beginPath();g.roundRect(51.4,5.2,29.2,19.6,.8);g.clip();g.translate(51,5);gabi(g,30,20);bituin(g,30,15,9);E(g,C.sun,22.6,6.2,2.6);P(g,C.dg,'M0 20v-4q6 -5 13 -1.4q8 -4 17 .6v4.8z');g.restore();Ln(g,C.br,66,5,66,25,1.1);
 pot(g,14,41,.42);B(g,C.mr,104,8,15,17,1);B(g,C.cr,105.4,9.4,12.2,14.2,.6);E(g,C.tc,111.5,14.6,3);S(g,C.h3,'M107.6 21.4q4 -3.6 7.8 0',1.2);
 const all=['lola',...who],w=all.length,X=i=>66+(i-(w-1)/2)*(w>3?25:34);all.forEach((id,i)=>put(g,PA.person(WHO[id],'d',0),X(i),58));
 for(const x of[18,110])B(g,C.br,x,60,4,12.6,.8);B(g,C.wd2,11,51,110,13.6,2.4);B(g,C.wd,11,48.4,110,12.6,2.4);
 P(g,C.lg,'M15 54q3 -4 8 -4h86q5 0 8 4q-3 5.4 -8 5.4h-86q-5 0 -8 -5.4z');S(g,'#86b26e','M18 54.4h96',.6);for(let i=0;i<15;i++)S(g,'#4c8355',`M${22+i*6.4} 50.6l-1.6 3.8l1.6 4`,.4);
 all.forEach((_,i)=>{E(g,C.te2,X(i),60.4,5.8,1.5);E(g,'#fbf3df',X(i),59.8,5.8,1.5);});lapat(g,PA.icon('kanin'),33,43,18,18);if(dish)lapat(g,plate(dish),79,39,36,27.5);if(drink)all.forEach((_,i)=>lapat(g,plate(drink),X(i)-17,46,17,13));put(g,PA.person(WHO.me,'u',0),66,90);});
// ---- the long table, everyone at it. 156 by 112
export const MESANG=()=>art('mesang'+WHO.me.code,()=>pk(156,112,g=>{
 gabi(g,156,56);bituin(g,156,32,30);P(g,C.dg,'M0 52v-10q14 -9 30 -3q12 -7 26 0v13zM156 52v-10q-14 -9 -30 -3q-12 -7 -26 0v13z');
 B(g,'#d8c49c',56,18,44,34);B(g,'#e6d4ae',71,6,14,16);P(g,C.tc,'M52 19l4 -6h44l4 6z');P(g,C.tc,'M69 7l9 -7l9 7z');E(g,C.sun,78,28,5);B(g,C.br,73,38,10,14,[5,5,0,0]);
 B(g,'#c9a56f',0,50,156,62);for(let y=58;y<112;y+=11)Ln(g,'#b8935c',0,y,156,y,.7);
 S(g,C.br2,'M0 14Q26 28 52 14T104 14T156 14',.8);for(let i=0;i<13;i++){const t=(i%4.333)/4.333,y=14+Math.sin(t*Math.PI)*6.6;E(g,'rgba(251,227,164,.35)',i*12+4,y+2,4);E(g,[C.oc,C.tc,C.sun][i%3],i*12+4,y+2,1.9);}
 const p=(w,x,y,d='d')=>put(g,PA.person(WHO[w],d,0),x,y);['puring','tonyo','ben','lola','andres','rey','joy'].forEach((w,i)=>p(w,15+i*21,78));
 B(g,C.br,6,82,144,13,2);B(g,C.wd,3,70.6,150,14.6,2.6);P(g,C.lg,'M7 77q3 -5 8 -5h126q5 0 8 5q-3 6 -8 6h-126q-5 0 -8 -6z');S(g,'#86b26e','M10 77.6h136',.7);for(let i=0;i<21;i++)S(g,'#4c8355',`M${14+i*6.4} 73l-1.8 4.4l1.8 4.6`,.45);
 ['sinigang','lechon','adobo','kanin','sinigang','lechon'].forEach((k,i)=>k==='kanin'?lapat(g,PA.icon('kanin'),14+i*23,65,18,18):lapat(g,plate(k),10+i*23,65,26,20));
 ['dong','liza','me','nena','totoy','nene'].forEach((w,i)=>p(w,22+i*22,110,'u'));B(g,'rgba(251,200,120,.1)',0,0,156,112);}));
// ---- what stands behind a story, 156 by 112
const LIKOD={
plaza:g=>{dapit(g,156,64);E(g,C.sun,122,46,9);burol(g,156,60);B(g,'#dcbd8e',0,64,156,48);for(let y=70;y<112;y+=9)for(let x=(y/9%2|0)*9;x<156;x+=18)Ln(g,'#c9a56f',x+1,y,x+14,y,.6);
 B(g,'#ecdcb8',6,28,40,40);P(g,C.tc,'M2 29l6 -7h36l6 7z');B(g,'#ecdcb8',19,8,14,20);P(g,C.tc,'M16 9l10 -8l10 8z');E(g,C.te,26,17,3.4);B(g,C.br,20,46,12,22,[6,6,0,0]);for(const x of[9,36]){B(g,C.te,x,40,7,11,[3.5,3.5,0,0]);}
 put(g,PA.tree('mangga',false),138,92);B(g,C.br,36,98,3.4,9,.8);B(g,C.br,122,98,3.4,9,.8);B(g,C.wd2,32,82,98,4,1.4);B(g,C.wd,32,91,98,6,1.6);},
daan:g=>{const q=g.createLinearGradient(0,0,0,62);q.addColorStop(0,'#8fc0bd');q.addColorStop(1,'#e9dcb0');g.fillStyle=q;g.fillRect(0,0,156,62);burol(g,156,56);damuhan(g,156,60,16);B(g,'#e3bd6a',0,75,156,37);for(let i=0;i<20;i++)E(g,i%2?'#d2a552':'#eed192',N(i,2)*156,79+N(2,i)*30,4,1.2);const j=PB.JEEP();lapat(g,j,56,24,66*1.6,36*1.6);},
lawa:g=>{dapit(g,156,60);E(g,C.sun,30,42,8);burol(g,156,54);B(g,'#4f9a96',0,58,156,32);for(let i=0;i<20;i++)Ln(g,i%2?'#6fb0aa':'#3f8783',N(i,4)*146,61+N(4,i)*26,N(i,4)*146+9,61+N(4,i)*26,.8);B(g,C.br2,0,96,156,16);for(let x=0;x<156;x+=9.75)B(g,x/9.75%2?C.wd:'#bd875a',x,86,9.2,26,.8);},
bahay:g=>{const r=PA.ROOM(),s=r._s;g.drawImage(r,16*s,4*s,156*s,108*s,0,0,156,108);B(g,C.wd2,0,104,156,8);},
tindahan:g=>{gabi(g,156,72);bituin(g,156,44,22);B(g,'#7a5a4a',0,70,156,42);B(g,C.br,12,18,104,56,1.6);B(g,'#fbe3a4',18,27,92,32,1.4);for(let i=0;i<11;i++)B(g,[C.tc,C.te,C.lg,C.oc][i%4],22+i*8,32+(i%3)*1.4,5,8.6,1.2);B(g,C.wd,14,58,100,3,1);for(let i=0;i<13;i++)B(g,i%2?C.cr:C.tc,12+i*8,14,8,9.4,[0,0,4,4]);
 B(g,C.te,124,34,24,38,2);B(g,C.cr,127,38,18,13,1.4);S(g,C.mr,'M130 43h12M130 46.6h8',1.2);E(g,C.bato,136,61,6);E(g,C.br2,136,61,3);},
dagat:g=>{dapit(g,156,60);E(g,C.sun,112,50,10);B(g,'#4f9a96',0,58,156,24);for(let i=0;i<20;i++)Ln(g,i%2?'#8cc3ba':'#3f8783',N(i,7)*146,61+N(7,i)*17,N(i,7)*146+8,61+N(7,i)*17,.8);P(g,'#fbf3df','M0 81q13 -4 26 0t26 0t26 0t26 0t26 0t26 0v5h-156z');P(g,'#e8cf92','M0 83q13 -3 26 0t26 0t26 0t26 0t26 0t26 0v29h-156z');for(let i=0;i<14;i++)E(g,i%2?'#d9ba78':'#f3e2b4',N(i,8)*152,89+N(8,i)*20,3,1);
 S(g,C.br,'M142 88q-5 -28 2 -52',3.4);for(const r of[-100,-60,-20,20,60,100])leaf(g,144,36,24,4,r,r%40?C.lg:C.h3);},
palengke:g=>{B(g,'#7a4f3a',0,0,156,66);for(let i=0;i<156;i+=13)B(g,'#6b4232',i,16,1.4,50);for(let i=0;i<13;i++)P(g,[C.tc,C.oc,C.te,C.lg][i%4],`M${i*12+1} 6h10l-5 9z`);Ln(g,C.cr,0,6,156,6,.6);for(const x of[20,132])B(g,C.bato,x,0,4,72);B(g,'#cdb48c',0,64,156,48);for(let i=0;i<16;i++)E(g,'#bda276',N(i,6)*150,68+N(6,i)*42,5,1.2);put(g,PB.MESA('gulay'),34,78);put(g,PB.MESA('karne'),122,78);}};
const likod=k=>art('likod_'+k,()=>pk(156,112,LIKOD[k]));
export const LIKODNG=['plaza','daan','lawa','bahay','tindahan','dagat','palengke'];
const bata=(g,x,y)=>{E(g,C.cr,x+1,y+1,6.4,4.6,.2);E(g,'#d9a57c',x-1.4,y-.6,2.9);P(g,C.hr,`M${x-4.2} ${y-.8}q.4 -3 3 -2.8q2.4 .2 2.8 2q-3 -.8 -5.8 .8z`);S(g,C.ink,`M${x-3} ${y+.2}q.6 -.6 1.2 0M${x-.8} ${y+.2}q.6 -.6 1.2 0`,.4);S(g,C.te2,`M${x-1.6} ${y+4.6}q4 1 7.6 -1.4`,.7);};
const nota=(g,c,x,y)=>{E(g,c,x,y+5,1.5,1.1,-.3);S(g,c,`M${x+1.3} ${y+5}v-5.4q2.4 .4 2.8 2.2`,.9);};
const usok=(g,x,y,T_)=>{for(let k=0;k<3;k++){const q=(T_*.4+k/3)%1;E(g,`rgba(250,240,218,${(.5*(1-q)).toFixed(2)})`,x+Math.sin(T_*2+k*2)*2,y-q*14,2+q*2);}};
const EDSA=(g,x,y,s=1)=>{g.save();g.font='700 '+13*s+'px Georgia,"Noto Serif",serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=C.mr;g.fillText('97',x,y);g.restore();};
export const eksena=(g,id,step,T_)=>{
 const bg={andres:'plaza',dong:'daan',ben:'lawa',liza:'bahay',nena:'tindahan',puring:'palengke',tonyo:'palengke',rey:'plaza',joy:'plaza',kai:'dagat'}[id];lapat(g,likod(bg),0,0);
 const sway=k=>Math.sin(T_*1.6+k)*.8,t=(w,x,y,d,p)=>tao(g,w,x,y,d,p);
 if(id==='andres'){const lo=step>4;put(g,PA.person(WHO.andres,'d',0),lo?60:66,102+sway(0));if(lo){put(g,PA.person(WHO.lola,'d',0),82,102);for(let k=0;k<3;k++){const q=(T_*.3+k/3)%1;puso(g,67+k*8+Math.sin(T_+k)*3,64-q*22,.34);}}put(g,PA.person(WHO.me,'d',0),lo?106:96,102);if(step===4){put(g,plate('ising'),66,110);usok(g,66,92,T_);}}
 else if(id==='ben'){t('ben',60,98);t('me',92,98,'l');if(step>1)put(g,PA.person(WHO.totoy,'d',0),126,100+Math.sin(T_*2));}
 else if(id==='liza'){put(g,PA.BED(),28,82);t('liza',70,96,'r');t('me',98,96,'l');bata(g,step>0?92:78,84+sway(0));if(step>2)t('lola',132,94,'l');if(step>1)for(let k=0;k<2;k++)nota(g,C.lila,100+k*8,56-((T_*.35+k/2)%1)*14);}
 else if(id==='nena'){t('nena',70,102,step>1?'r':'d',step===2?'lift':'');t('me',42,102,'r');if(step===2||step===1)for(let k=0;k<4;k++)nota(g,C.oc,84+k*9,60-((T_*.5+k/4)%1)*24);if(step===3){B(g,C.te,52,35,40,20,3);B(g,C.sun,54.4,37.4,35.2,15.2,1.6);EDSA(g,72,45.4);}if(step>1)put(g,PA.HAYOP('aso',Math.floor(T_*2)%2,false),104,106);}
 else if(id==='puring'){t('puring',66,100);t('me',92,100,step>2?'d':'l');Ln(g,C.bato,34,40,34,62,1.2);E(g,C.bato,34,62.4,10,2.2);E(g,C.bato,34,52,7.4);E(g,'#fbf3df',34,52,6);Ln(g,C.tc,34,52,34+Math.sin(T_)*1.4,47.6,.9);}
 else if(id==='tonyo'){t('tonyo',74,100,'d',step===1?'work':'');t('me',48,100,'r');for(let i=0;i<3;i++)E(g,i%2?'#d9c08e':'#e6d2a6',118+i*11,104,9,5.4);g.save();g.translate(128,98);g.rotate(-1.5708);lapat(g,PA.person(WHO.v1,'d',0),-4,-12);g.restore();for(let k=0;k<3;k++){const q=(T_*.4+k/3)%1;S(g,C.cr,`M${112+k*5} ${78-q*14}h3l-3 3.4h3`,.9);}}
 else if(id==='rey'){t('rey',74,102);t('me',100,102,'l');B(g,C.bato2,15,66,24,40,[8,8,1,1]);B(g,C.bato,16,64.6,20.6,40,[8,8,1,1]);for(let i=0;i<7;i++)Ln(g,C.bato2,20,71+i*4,30+N(i,2)*3,71+i*4,.9);if(step>1)Ln(g,Math.sin(T_*5)>0?C.tc:dk(C.tc,.2),20,99,32,99,1.4);}
 else if(id==='kai'){const huli=step>4;
  if(step>0){B(g,C.br,27,74,2.4,30,.8);B(g,C.wd,12,56,34,22,2);B(g,C.cr,13.6,57.4,30.8,19,1.4);if(step>1)Ln(g,C.tc,17,61.4,34,61.4,1.8);for(let i=0;i<3;i++)Ln(g,C.te,17,65.6+i*4,40-i*5,65.6+i*4,1);}
  t('kai',66,102,step>0?'l':'d');t('me',94,102,'l',huli?'lift':'');
  const tabla=()=>{E(g,'#fbf3df',0,0,3.8,18.4);Ln(g,C.tc,0,-16,0,16,1.2);E(g,C.te2,0,-9,2.4,3.4);};
  if(huli){g.save();g.translate(94,72);g.rotate(1.5708);g.scale(1,.74);tabla();g.restore();for(let k=0;k<3;k++){const q=(T_*.3+k/3)%1;puso(g,75+k*9+Math.sin(T_+k)*3,62-q*20,.34);}}else{g.save();g.translate(122,84);tabla();g.restore();}
  if(step===3)put(g,plate('bukojuice'),80,108);}
 else if(id==='joy'){t('joy',70,102);t('me',98,102,'l');if(step>1){B(g,'#fbf3df',76,80,14,11,1);B(g,C.te,79,82.6,3,5,.8);E(g,C.oc,86,84.4,2);}t('nene',126,100+sway(1),'l');t('totoy',44,100+sway(2),'r');}
 else if(id==='dong'){t('dong',52,104,'r');t('me',step>2?84:28,106,step>2?'u':'r');if(step>1)for(let i=0;i<5;i++)B(g,[C.tc,C.te,C.lg,C.pk,C.oc][i],96+i*4.4,52,3.6,13+Math.sin(T_*2+i)*.8,[0,0,1.6,1.6]);}};
// ---- photos, 80 by 74 with a cream border
export const LARAWAN=id=>art('lar'+id,()=>pk(80,74,g=>{
 B(g,'rgba(59,37,48,.16)',2,3,77,70,2);B(g,'#fbf3df',1,1,77.4,71,2);g.save();g.beginPath();g.roundRect(5,5,69.4,56,1);g.clip();g.translate(5,5);const w=69.4,t=(o,x,y,d,p)=>tao(g,o,x-5,y-5,d,p);
 const bukid=()=>{dapit(g,w,34);E(g,C.sun,56,18,5);burol(g,w,28);damuhan(g,w,30,28);};
 if(id==='andres'){bukid();put(g,PA.KAL(0,true),29,57);t({...WHO.lola,hair:'#2a1a16',id:'dalaga'},56,61);Ln(g,C.tc,8,12,40,10,1.8);}
 if(id==='dong'){B(g,C.tc,0,0,w,56);B(g,C.bato,0,0,w,11);B(g,C.te2,0,14,w,30);burol(g,w,42);B(g,C.gd,0,43,w,6);B(g,C.tc,0,48,w,10);for(let i=0;i<5;i++)B(g,[C.tc,C.te,C.lg,C.pk,C.oc][i],7+i*12,15,8,24,[0,0,4,4]);B(g,C.bato2,0,12,w,3.2);}
 if(id==='ben'){dapit(g,w,24);burol(g,w,22);B(g,'#4f9a96',0,24,w,20);for(let i=0;i<8;i++)Ln(g,'#6fb0aa',N(i,2)*56,27+N(2,i)*13,N(i,2)*56+8,27+N(2,i)*13,.8);for(let x=0;x<w;x+=9)B(g,x/9%2?C.wd:'#bd875a',x,42,8.6,16);t('totoy',40,61,'d','lift');lapat(g,PA.icon('biya'),25,11,20,20);}
 if(id==='liza'){B(g,'#ecdcb8',0,0,w,56);B(g,C.te,9,8,18,16,1);B(g,C.sky2,10.4,9.4,15.2,13.2,.6);Ln(g,C.te,18,9,18,23,1);pot(g,60,46,.5);B(g,C.wd,0,45,w,12);t('liza',28,60);t('me',50,60);bata(g,45,42);}
 if(id==='nena'){gabi(g,w,56);for(let i=0;i<14;i++)E(g,[C.tc,C.oc,C.lg][i%3],4+N(i,8)*60,3+N(8,i)*26,1.4);B(g,'#7a5a4a',0,48,w,9);t('nena',30,60,'d','lift');B(g,C.te,38,15,28,22,3);B(g,C.sun,40.4,17.4,23.2,17.2,1.6);EDSA(g,52,26.4);}
 if(id==='puring'){B(g,'#dcbd8e',0,0,w,56);for(let i=0;i<7;i++)P(g,[C.tc,C.oc,C.te][i%3],`M${i*10} 0h9l-4.5 7z`);B(g,C.wd2,0,42,w,15);E(g,C.bato,35,20,14);E(g,'#fbf3df',35,20,11.6);for(let i=0;i<8;i++){const a=i*.785;Ln(g,C.br,35+Math.cos(a)*8.6,20+Math.sin(a)*8.6,35+Math.cos(a)*10.4,20+Math.sin(a)*10.4,.8);}Ln(g,C.tc,35,20,41,13,1.4);E(g,C.mr,35,20,1.4);B(g,C.bato,33,33,4,7);E(g,BAKAL,35,40.4,17,3.4);E(g,C.tc,29,38,3);E(g,C.oc,36,37.6,3.2);E(g,C.lg,42,38,2.8);}
 if(id==='tonyo'){B(g,'#7a4f3a',0,0,w,56);for(let i=0;i<w;i+=12)B(g,'#6b4232',i,0,1.2,40);for(let i=0;i<5;i++)E(g,i%2?'#d9c08e':'#e6d2a6',7+i*14,49,10.4,8);for(const[o,x]of[['tonyo',21],['v1',51]]){g.save();g.translate(x,39);g.rotate(-1.5708);lapat(g,PA.person(WHO[o],'d',0),-8,-14);g.restore();}}
 if(id==='rey'){bukid();B(g,C.bato2,18,6,38,52,[14,14,1,1]);B(g,C.bato,18,4.6,34.6,52,[14,14,1,1]);for(let i=0;i<8;i++)Ln(g,C.bato2,25,13+i*4,39+N(i,2)*7,13+i*4,1);Ln(g,C.tc,25,47.4,46,47.4,2);}
 if(id==='joy'){B(g,'#fbf3df',0,0,w,56);S(g,C.lg,'M0 53'+'l2 -4l2 4'.repeat(18),1.4);E(g,C.oc,58,11,5.4);for(let i=0;i<8;i++){const a=i*.785;Ln(g,C.oc,58+Math.cos(a)*7.6,11+Math.sin(a)*7.6,58+Math.cos(a)*10,11+Math.sin(a)*10,1);}E(g,'#b9784e',29.6,17,5.6);S(g,C.ink,'M27 16.6q1 -1 1.8 0M30.8 16.6q1 -1 1.8 0M28 19.6q1.6 1.4 3.2 0',.7);S(g,C.te,'M22.6 24.4h13.4v12h-13.4z',3);S(g,C.te,'M36 25l10 -6M23 26l-9 5',2.4);P(g,C.tc,'M45 13h8l-1.4 6h-5.2z');for(let i=0;i<4;i++)Ln(g,C.te2,52+i*2.4,22+i*4.6,51.4+i*2.4,25+i*4.6,1.2);S(g,C.tc,'M20 24L9 15v20l12 -3.6',1.2);S(g,C.te,'M26 38v9M33 38v9',2.2);}
 if(id==='salo'){const c=MESANG(),s=c._s;g.drawImage(c,6*s,0,144*s,112*s,0,0,69.4,56);}
 if(['andres','puring','rey'].includes(id))B(g,'rgba(184,138,58,.26)',0,0,w,56);g.restore();}));
const BAKAL='#b9b2a6';
// ---- the neighbours at work, 176 by 92. may = who came
export const TULONG=(k,may)=>pk(176,92,g=>{
 damuhan(g,176,0,92);B(g,'#e3bd6a',0,76,176,12,3);for(let i=0;i<14;i++)E(g,i%2?'#d2a552':'#eed192',N(i,3)*170,79+N(3,i)*6,4,1);
 if(k==='kubo'){const c=PA.KUBO();lapat(g,c,36,56-98);for(const y of[52])B(g,'#9dbb5f',24,y,128,3.4,1.7);for(let i=0;i<6;i++)B(g,'#6f8c45',34+i*21,51.8,1.2,3.8,.5);}
 else if(k==='ani')for(let j=0;j<3;j++){B(g,'#a36d45',18,23+j*16,140,9.4,3);Ln(g,'#8f5c3a',22,28+j*16,154,28+j*16,.7);for(let i=0;i<11;i++){const c=PA.cropArt('kamatis',3);put(g,c,30+i*12,30+j*16,.8);}}
 else{for(let i=0;i<12;i++)B(g,i%2?C.wd:C.wd2,13+i*13,27,5,25,[2.4,2.4,.6,.6]);for(const y of[33,43])B(g,C.br,11,y,154,3,1.4);}
 const at=[[33,86,'r'],[147,86,'l'],[65,91,'u'],[117,91,'u']];may.forEach((w,i)=>tao(g,w,at[i][0],at[i][1]-1,at[i][2],'work'));tao(g,'me',91,94,'u','work');});
// ---- inside the jeepney, 156 by 214: the same things in the same places as the pixel one (ride in bayan.js)
export const ride=(g,o)=>{
 const{k,leg,near=0,home,coin,stop}=o,j=stop?0:Math.sin(k*9)*.5+Math.sin(k*4)*.5,big=(c,x,y)=>g.drawImage(c,x-26,y-68,52,68),place=home?2-leg:leg,end=leg===2;
 B(g,C.tc,0,0,156,214);B(g,dk(C.tc,.22),0,0,156,9);for(let i=0;i<10;i++)B(g,[C.oc,C.lg,C.te2,C.cr][i%4],3+i*16,2.4,10,4,2);
 const x=24,y=11+j,w=108,h=50,hz=y+24,cx=x+w/2;g.save();g.beginPath();g.roundRect(x,y,w,h,2);g.clip();{const q=g.createLinearGradient(0,y,0,hz);q.addColorStop(0,'#8fc0bd');q.addColorStop(1,'#e9dcb0');g.fillStyle=q;g.fillRect(x,y,w,h);}
 for(let i=0;i<3;i++)E(g,'rgba(250,240,218,.8)',x+12+i*32,y+8+i%2*4,8,2.2);g.save();g.translate(x,0);burol(g,w,hz-4);g.restore();
 B(g,place===1?'#4f9a96':C.gd,x,hz,w,h);const road=place===1?C.wd:place===0&&home?'#e3bd6a':'#a89f92';P(g,road,`M${cx-4} ${hz}h8l32 ${h-24}h-72z`);if(place===1){Ln(g,C.br,cx-5,hz,cx-37,hz+h-24,2);Ln(g,C.br,cx+5,hz,cx+37,hz+h-24,2);}else for(let i=0;i<4;i++){const q=((i/4+k*.3)%1)**2;Ln(g,C.cr,cx,hz+q*28,cx,hz+q*28+1+q*4,.6+q*1.4);}
 for(let i=0;i<5;i++){const z=(i/5+k*.16)%1,q=z*z,px=10+q*70,py=hz+q*30;for(const m of[-1,1])if(place===0){const a=cx+m*px;E(g,C.lg,a,py,4+q*3,2+q*4);E(g,C.oc,a,py-2-q*4,3+q*2.4,1.4+q*4);}else if(place===1)Ln(g,C.br,cx+m*(6+q*34),py-4-q*10,cx+m*(6+q*34),py+1,1+q*1.4);}
 if(end){const s=near;if(home){const c=PA.KUBO();lapat(g,c,cx-18-s*6,hz-22-s*10,36+s*12,34+s*11);}else{const w2=24+s*8,a=hz-14-s*4;B(g,'#ecdcb8',cx-w2/2,a,w2,18+s*5);P(g,C.tc,`M${cx-w2/2-2} ${a+.4}L${cx} ${a-10}L${cx+w2/2+2} ${a+.4}z`);B(g,C.br,cx-3.4,hz-4,6.8,9,[3.4,3.4,0,0]);E(g,C.te,cx,hz-9-s*3,2.2);for(const[u,c]of[[-30,C.tc],[20,C.te]]){B(g,'#ecdcb8',cx+u,hz-5,12,9);B(g,c,cx+u-1,hz-8,14,4,1);}}}
 g.restore();S(g,C.bato,`M23.4 63V10.4H132.6V63`,2.8);Ln(g,C.bato2,78,11,78,61,1.6);B(g,C.mr,20,61,116,12,2);B(g,C.oc,20,61,116,2,1);
 for(let i=0;i<9;i++){const sw=stop?0:Math.sin(k*3+i)*.9;Ln(g,C.wd2,30+i*12,11,30+i*12+sw,14,.6);E(g,[C.tc,C.oc,C.lg][i%3],30+i*12+sw,15.6,2.3,3);}
 {const yy=55+j;E(g,'#fbf3df',104,yy,4.4);E(g,C.oc,104,yy,1.8);Ln(g,C.tc,104,yy-4,104,yy-7,.9);}
 big(PA.person(WHO.dong,'u',0),52,109+j);B(g,'#5e2b30',26,85,52,29,[5,5,0,0]);B(g,C.mr,26,85,52,4,[5,5,0,0]);
 P(g,'#a99b8a','M46 113h64l8 101h-80z');for(let i=0;i<9;i++){const r=i*11/101;Ln(g,'#97897a',46-r*8+1,118+i*11,110+r*8-1,118+i*11,.8);}
 for(const m of[0,1]){const wx=m?130:0;B(g,C.bato,m?112:0,67,44,147,2);g.save();g.beginPath();g.rect(wx,71,26,143);g.clip();B(g,'#bfd6c2',wx,71,26,26);B(g,place===1?'#4f9a96':C.gd,wx,90,26,130);
  for(let i=0;i<5;i++){const q=71+(i*34+k*60)%170-20;if(place===0){E(g,C.lg,wx+13,q+7,11,4);E(g,C.oc,wx+13,q+3,10,4);}else if(place===1)B(g,C.br,wx+(m?4:18),q,4,26,1);else{B(g,['#ecdcb8','#e8c99a'][i%2],wx+2,q,22,18,1);P(g,[C.tc,C.te][i%2],`M${wx} ${q+.6}l4 -6h18l4 6z`);}}
  g.restore();B(g,C.bato2,m?128:26,67,2,147);B(g,'#5e2b30',m?112:26,131,18,83,3);B(g,C.mr,m?110:28,129,18,85,4);B(g,'#96434d',m?111.4:29.4,131,3,82,1.5);}
 for(const[id,m,q]of[['joy',0,160],['andres',1,160],['puring',0,212],['tonyo',1,212]])big(PA.person(WHO[id],m?'l':'r',0),m?124:32,q+(m?j:-j));
 if(coin!=null&&coin<4.4){const Q=[[78,206],[50,182],[106,150],[50,134],[58,92]],q=coin<2.2?coin/2.2*4:Math.max(0,4-(coin-2.2)/2.2*4),i=Math.min(3,Math.floor(q)),f=q-i,a=Q[i][0]+(Q[i+1][0]-Q[i][0])*f,b=Q[i][1]+(Q[i+1][1]-Q[i][1])*f-Math.sin(f*3.14)*10;E(g,C.oc2,a,b+.6,5);E(g,C.oc,a,b,5);E(g,'#ecd08c',a,b,3.4);}
};
