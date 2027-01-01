// The forest, painted: stage 5 of the warm painterly change. The ground, the cave, the bamboo, and the close-up where you meet a wild animal.
// Same names, sizes in dots and foot points as the pixel pictures in hayop.js. The animals and the night creatures are in pintagamit.js.
import{C,mix,dk,lt,N,P,S,E,B,Ln,pk,art,damo,banana,leaf,shadow,GRASS,lapat}from'./pinta.js';
import{tree}from'./pintabukid.js';
const G0='#8fb258',G1='#5f8a42',G2='#a9c66f',DN='#d9b36a',DN2='#c79c54',DN3='#e8cb8f',TU=['#4f9a96','#6fb0aa','#3f8783'],BT='#8d8078',BT2='#75695f',BT3='#a3968c';
// ---- a stand of bamboo: four canes with their rings and long leaves
const KAW=()=>art('kaw',()=>pk(22,40,g=>{for(const[x,y,c]of[[5.5,6,'#7fa24c'],[15.5,5,'#86aa50'],[10.5,2,'#94b85c'],[19,10,'#7fa24c']]){B(g,c,x-1.5,y,3,40-y,[1.4,1.4,.6,.6]);B(g,lt(c,.35),x-1,y+.8,.8,38-y,.4);for(let j=y+7;j<39;j+=7.6)Ln(g,dk(c,.26),x-1.4,j,x+1.4,j,.7);}
 for(const[x,y,r]of[[5.5,9,-62],[5.5,13,58],[10.5,5,-40],[10.5,6,52],[15.5,9,66],[15.5,8,-30],[19,14,40],[19,17,-70],[5.5,20,-74],[10.5,14,70]])leaf(g,x,y,7,1.6,r,r>0?C.lg:C.h3);}));
// ---- the cave: rounded boulders, a dark way in, ferns
const CAVE=()=>art('cave',()=>pk(100,58,g=>{shadow(g,50,56.4,47,2);const bw=(c,x,y,rx,ry)=>{g.save();g.beginPath();g.rect(0,0,100,57.4);g.clip();E(g,c,x,y,rx,ry);g.restore();};
 bw(BT2,18,46,17,20);bw(BT2,84,47,15,18);bw(BT,50,40,38,36);bw(BT3,36,24,20,14);bw(BT3,68,30,15,11);bw(BT,16,50,14,13);bw(BT3,13,46,7,4.6);bw(BT,86,51,13,11);bw(BT3,83,47,6,3.6);
 bw(dk(BT2,.3),50,52,19,25);bw(mix(C.ink,'#4a3f52',.3),50,54,15.6,21.6);bw(C.hr,50,57,11,16);
 for(const[x,y]of[[26,13],[74,20],[40,7],[60,8]]){E(g,C.lg,x,y,6,2.4);E(g,'#8fb96a',x-1.4,y-.8,2.8,1);}
 for(const[x,y]of[[8,57],[29,57],[71,57],[93,57]])for(const r of[-58,-24,14,48])leaf(g,x,y,8.6,1.9,r,r%4?C.h3:C.lg,r%4?C.lg:C.h3);
 for(const x of[44,55])S(g,'#6f9c5c',`M${x} ${30+(x%2)*2}q1.6 3 .2 7`,.8);}));
const SANGA=()=>art('sanga',()=>pk(40,16,g=>{S(g,C.br,'M2.6 8.4Q20 5.6 37 8.8',4.6);S(g,lt(C.br,.18),'M3.4 7.2Q20 4.6 36 7.6',1);S(g,C.br,'M10 9.4L11 15.4M30 9.4L29.4 15.4',2.6);for(const[x,y,r]of[[3,7,-70],[4,9,-120],[36,7.4,64],[35,9.4,116],[33,6.6,20]])leaf(g,x,y,6,1.9,r,r>0?C.lg:C.h3,r>0?C.h3:C.lg);}));
const BULAK=()=>art('bulak',()=>pk(10,10,g=>{Ln(g,C.lg,5,9.4,5,5,.9);leaf(g,5,9,3,1,50,C.lg);for(let i=0;i<5;i++)E(g,C.pk,5+Math.cos(i*1.257-1.57)*1.7,3.7+Math.sin(i*1.257-1.57)*1.7,1.35);E(g,C.oc,5,3.7,1.1);}));
// a fern on the ground, seen a little from above
const pako=(g,x,y,s=1)=>{for(const r of[-64,-34,-6,24,56])leaf(g,x,y,8.6*s,1.9*s,r,r%4?C.h3:'#3f7a52',C.lg);};
// a band of ground with a soft edge. up and low = its two edges as a function
const banda=(g,c,f,h,a,b,patayo)=>{g.fillStyle=c;g.beginPath();const p=(k,v,m)=>patayo?g[m](v,k):g[m](k,v);p(a,f(a),'moveTo');for(let k=a;k<=b;k+=4)p(k,f(k),'lineTo');for(let k=b;k>=a;k-=4)p(k,h(k),'lineTo');g.closePath();g.fill();};
const LUPA=M=>art('lupa'+M.n,()=>pk(352,780,g=>{
 B(g,G0,0,0,352,780);
 // light coming through the leaves: wide soft patches, then darker ones under the trees
 for(let i=0;i<44;i++)E(g,G2,N(i,3)*352,110+N(i,7)*480,20+N(i,5)*26,10+N(5,i)*10,(N(i,1)-.5)*.6);for(let i=0;i<20;i++)E(g,'rgba(63,122,82,.16)',N(i,13)*352,120+N(13,i)*440,24+N(i,6)*20,11+N(6,i)*8);
 // the cliff along the top, with grass leaning over its edge
 {const lo=x=>108+Math.sin(x/9)*2.6+Math.sin(x/31)*2;banda(g,'rgba(59,37,48,.2)',()=>90,x=>lo(x)+5,-2,354);banda(g,BT2,()=>0,lo,-2,354);for(let i=0;i<34;i++){const x=N(i,21)*352,y=24+N(i,23)*78;E(g,i%3?BT:BT3,x,y,11+N(i,5)*13,5+N(5,i)*6,(N(i,2)-.5)*.3);}
  for(let i=0;i<26;i++){const x=N(i,41)*340,y=24+N(i,43)*72;S(g,dk(BT2,.2),`M${x} ${y}q5 ${2+N(i,4)*4} ${11+N(i,6)*8} 1`,.8);}
  for(let i=0;i<13;i++){const x=6+N(i,51)*340;if(Math.abs(x-176)<50)continue;pako(g,x,lo(x)+3,.8+N(i,52)*.4);}
  const h=x=>14+Math.sin(x/17)*4+Math.sin(x/6)*1.6;banda(g,C.h3,()=>-2,x=>h(x)+3,-2,354);banda(g,C.lg,()=>-2,h,-2,354);for(let i=0;i<18;i++)S(g,C.h3,`M${i*20+N(i,3)*10} ${h(i*20)}q${2-N(i,4)*4} 6 0 ${8+N(i,5)*10}`,1.1);
  for(let i=0;i<14;i++){const x=i*27;E(g,i%2?C.h3:'#3f7a52',x,0,16,9);E(g,C.lg,x-3,-2,9,5);}}
 // the path down the middle and the road across
 const gitna=y=>Math.sin(y/21)*3;for(const[c,m]of[[DN2,1.6],[DN,0]]){banda(g,c,y=>160.5-m+gitna(y),y=>191.5+m+gitna(y),108,560,true);banda(g,c,x=>544.5-m+Math.sin(x/19)*2.6,x=>575.5+m+Math.sin(x/23)*2.6,-2,354);}
 for(let i=0;i<60;i++){const y=116+N(i,61)*430;E(g,i%2?DN3:DN2,166+N(61,i)*20+gitna(y),y,1.8+N(i,3)*1.6,.7);}for(let i=0;i<54;i++)E(g,i%2?DN3:DN2,4+N(i,63)*344,549+N(63,i)*22,1.8+N(i,3)*1.6,.7);
 // the river, with its wooden bridge
 {const a=x=>335.6+Math.sin(x/16)*1.4,b=x=>368.6+Math.sin(x/21+1)*1.4;banda(g,mix(DN2,C.br,.2),x=>a(x)-2,x=>b(x)+3,-2,354);banda(g,TU[2],a,b,-2,354);banda(g,TU[0],x=>a(x)+4,x=>b(x)-1.6,-2,354);for(let i=0;i<34;i++){const x=N(i,71)*346,y=341+N(71,i)*22;Ln(g,i%2?TU[1]:TU[2],x,y,x+6+N(i,4)*5,y,.7);}
  for(const[x,y]of[[34,362],[88,341],[232,363],[298,342],[326,360],[120,364]]){E(g,BT2,x,y+1,5.4,3);E(g,BT3,x,y,5,2.6);E(g,lt(BT3,.4),x-1.2,y-.8,2,.8);}
  for(const[x,y]of[[60,338],[214,339],[268,366],[14,366]])for(const d of[-3,0,3]){Ln(g,C.h3,x+d,y,x+d*1.5,y-9-Math.abs(d),.9);}
  E(g,'rgba(59,37,48,.2)',176,372,20,3);for(let y=329;y<374;y+=5){B(g,y%2?C.wd:lt(C.wd,.12),160,y,32,4.3,.8);B(g,lt(C.wd,.32),160,y,32,1,.5);}for(const x of[158.4,193.6]){B(g,C.br,x-1.6,325,3.2,51,1.4);B(g,lt(C.br,.22),x-1,326,.9,49,.4);for(const y of[325,350,374]){B(g,C.br2,x-2.2,y-1.6,4.4,5,1.2);}}}
 // tufts, ferns, flowers and little stones, never on the path, the road or the river
 const libre=(x,y,m=0)=>Math.abs(x-176)>22+m&&!(y>324-m&&y<380+m)&&!(y>536-m&&y<582+m);
 for(let i=0;i<520;i++){const x=N(i,3)*348,y=118+N(i,7)*466;if(libre(x,y))damo(g,x,y,i%4?G1:C.h3,1.1);}
 for(let i=0;i<60;i++){const x=N(i,31)*340+4,y=126+N(i,37)*404;if(!libre(x,y,4))continue;if(i%4===0)pako(g,x,y,.7);else if(i%4===1){E(g,C.lg,x,y,6,3.2);E(g,'#8fb96a',x-1.4,y-1.2,3.4,1.5);}else if(i%4===2)lapat(g,BULAK(),x-5,y-9);else{E(g,'rgba(59,37,48,.16)',x,y+1,3.4,1.2);E(g,BT3,x,y,3,1.9);E(g,lt(BT3,.4),x-.8,y-.7,1.2,.6);}}
 for(let i=0;i<40;i++){const x=N(i,81)*346,y=122+N(81,i)*410;if(libre(x,y))leaf(g,x,y,3,1.2,N(i,8)*360,i%2?C.oc:C.wd);}
 // the trees at the two sides, and the thick forest below the road
 const p=(x,y,k)=>{const c=tree(k,false);E(g,'rgba(59,37,48,.16)',x,y-1.6,11,2.6);lapat(g,c,x-c.width/8,y-c.height/4);};
 for(let i=0;i<8;i++){if(i===3||i===4)continue;p(-4,176+i*50,'puno');p(356,164+i*50,'puno');}
 {const c=mix(C.dg,C.h3,.5);banda(g,c,x=>606+Math.sin(x/15)*5,()=>784,-2,354);}for(let i=0;i<9;i++)banana(g,20+i*40,622,.42);
 for(let r=0;r<6;r++)for(let i=0;i<14;i++)p(i*28+(r%2)*14-4,616+r*26+(i%2)*8,(i+r)%4===2?'mangga':'puno');
}));
export const PU={KAW,CAVE,SANGA,BULAK,LUPA};
// ---- close to an animal (156 by 132 dots)
// the forest behind it, drawn once for each visit. s = another place for every animal
export const likod=(CW,CH,s,gabi)=>pk(CW,CH,g=>{const l=g.createLinearGradient(0,0,0,70);l.addColorStop(0,gabi?'#3d3a5c':'#e9b374');l.addColorStop(1,gabi?'#56537a':'#f2d79c');g.fillStyle=l;g.fillRect(0,0,CW,CH);
 if(gabi){E(g,'rgba(251,235,190,.16)',122,18,15);E(g,'#f3e6bd',122,18,8);for(let i=0;i<14;i++)E(g,C.cr,N(i,9)*CW,3+N(9,i)*26,.5);}else{E(g,'rgba(251,227,164,.45)',122,20,17);E(g,C.sun,122,20,9);}
 for(let i=0;i<11;i++){E(g,'#7f9a6a',i*16+N(i,s)*8,46+N(s,i)*6,13,15);}for(let i=0;i<13;i++)E(g,i%2?'#4f7f58':'#5c8c5c',i*13+N(i,s+2)*6,58+N(i,s)*4,10,12);
 B(g,G0,0,62,CW,CH-62);for(let i=0;i<9;i++)E(g,G2,N(i,s+4)*CW,72+N(s,i)*50,20+N(i,2)*14,5+N(2,i)*4);
 banana(g,(30+s*7)%60+20,70,.62);for(const[x,y,k]of[[10,72,'mangga'],[148,78,'puno'],[52,66,'puno']]){const c=tree(k,false);E(g,'rgba(59,37,48,.16)',x,y-1.4,12,2.6);lapat(g,c,x-c.width/8,y-c.height/4);}
 lapat(g,KAW(),81,34);lapat(g,KAW(),64,30);
 banda(g,DN2,x=>99.6+Math.sin(x/13)*1.2,x=>122.6+Math.sin(x/17)*1.2,-2,CW+2);banda(g,DN,x=>101+Math.sin(x/13)*1.2,x=>121+Math.sin(x/17)*1.2,-2,CW+2);for(let i=0;i<20;i++)E(g,i%2?DN2:DN3,N(i,4)*150+3,104+N(i,8)*15,2.2,.7);
 for(let i=0;i<40;i++){const y=74+N(i,s+7)*56;if(y>97&&y<124)continue;damo(g,N(i,s+3)*CW,y,G1,1.3);}for(const[x,y]of[[6,96],[70,95],[150,97],[30,131],[118,131]])pako(g,x,y,.9);
 if(gabi){B(g,'rgba(48,36,92,.46)',0,0,CW,CH);for(const r of[36,27,19])E(g,'rgba(255,240,190,.1)',118,88,r,r*.82);}});
// a bush something may hide in, a post to sit on, a branch from the side
export const palumpong=(g,x,y)=>{E(g,'rgba(59,37,48,.16)',x,y+1.4,14,2.2);E(g,C.h3,x,y-6,14,9);E(g,C.h3,x-7,y-3.6,7.6,5.6);E(g,C.h3,x+7,y-3.6,7.6,5.6);E(g,C.lg,x-4.6,y-9.4,7,5);E(g,C.lg,x+6,y-8,5.8,4.6);E(g,'#8fb96a',x-6,y-11,3.2,1.9);for(const[a,b]of[[-9,-3],[1,-3.4],[9,-2.6]])E(g,C.pk,x+a,y+b,1);};
export const poste=(g,x,y)=>{B(g,C.br,x-2,y,4,36,1.2);B(g,lt(C.br,.22),x-1.4,y+1,1,34,.5);for(let j=8;j<34;j+=9)Ln(g,dk(C.br,.2),x-1.6,y+j,x+1.6,y+j-.6,.6);};
export const sanga=g=>{S(g,C.br,'M97 96Q124 92 160 96',5.4,'butt');S(g,lt(C.br,.2),'M98 94.4Q124 90.8 160 94.6',1.1,'butt');leaf(g,99,96,8,2.4,-60,C.lg,C.h3);leaf(g,101,97,7,2.2,-118,C.h3,C.lg);leaf(g,106,93.6,6,2,-20,C.lg,C.h3);};
