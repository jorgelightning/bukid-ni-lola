// What is built or placed on the farm, painted: the hut and the stone house, the kitchens, the well, the plant house, the coop, the stalls, fences and decorations.
// Each has the size in dots and the foot point of the pixel picture of the same name (src/art.js, src/gusali.js, src/bayan.js). Windows stay where the night light is drawn.
import{WHO}from'./art.js';
import{DISH}from'./data.js';
import{KULAY}from'./pangarap.js';
import{C,mix,dk,lt,warm,N,P,S,E,B,Ln,T,pk,art,leaf,pot}from'./pinta.js';
import{fig,mula}from'./pintatao.js';
import{KAL}from'./pintahayop.js';
const SERIF='Georgia,"Times New Roman",serif';
// words inside a picture: maroon serif, squeezed if they would not fit in mw dots
export const titik=(g,c,t,cx,y,px,mw=1e9)=>{g.save();g.font='700 '+px+'px '+SERIF;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;const w=g.measureText(t).width,k=Math.min(1,mw/w);g.translate(cx,y);g.scale(k,1);g.fillText(t,0,0);g.restore();};
const ATIP='#c68f3c',ATIP2='#a56f2a',SAWALI='#e6cc98',SAWALI2='#d2b174',BATO1='#ddd3bd',BATO2='#c9bea5',BATO3='#ece4d0';
// a nipa roof: from a ridge a wide at y0 down to eaves b wide at y1, with thatch marks
const nipa=(g,cx,y0,a,y1,b,rows=5)=>{P(g,ATIP,`M${cx-a/2} ${y0}h${a}l${(b-a)/2} ${y1-y0}h${-b}z`);for(let j=0;j<rows;j++){const t=(j+.75)/(rows+.4),w=a+(b-a)*t,y=y0+(y1-y0)*t;for(let x=cx-w/2+2+(j%2)*2.4;x<cx+w/2-1.4;x+=4.8)Ln(g,ATIP2,x,y,x-.5,y+2.6,.55);}
 for(let x=cx-b/2;x<cx+b/2-1;x+=3.2)P(g,x/3.2%2<1?ATIP:dk(ATIP,.1),`M${x} ${y1-.4}h3.2l-.9 2.6h-1.5z`);B(g,ATIP2,cx-a/2-1,y0-2.6,a+2,3.6,1.6);};
// a clay tile roof
const tisa=(g,cx,y0,a,y1,b,rows=6)=>{P(g,C.tc,`M${cx-a/2} ${y0}h${a}l${(b-a)/2} ${y1-y0}h${-b}z`);g.save();g.beginPath();g.moveTo(cx-a/2,y0);g.lineTo(cx+a/2,y0);g.lineTo(cx+b/2,y1);g.lineTo(cx-b/2,y1);g.closePath();g.clip();for(let j=1;j<=rows;j++){const y=y0+(y1-y0)*j/(rows+.3);for(let x=cx-b/2-2+(j%2)*2.6;x<cx+b/2;x+=5.2)S(g,dk(C.tc,.2),`M${x} ${y}q2.6 2 5.2 0`,.55);}g.restore();B(g,dk(C.tc,.22),cx-a/2-1.5,y0-2.8,a+3,3.8,1.8);B(g,dk(C.tc,.3),cx-b/2-1,y1-1,b+2,3.2,1.2);};
// a wall of sawali (woven bamboo): short strokes that cross
const sawali=(g,x,y,w,h)=>{B(g,SAWALI,x,y,w,h);for(let j=0;j*3<h-1;j++)for(let i=0;i*6<w-2;i++)B(g,SAWALI2,x+1+i*6+(j%2)*3,y+1+j*3,3,1.2,.5);};
// a stone wall: blocks in three tones that meet without a line
const bato=(g,x,y,w,h,bw,bh,dark)=>{B(g,dark?BATO2:BATO1,x,y,w,h);for(let j=0;j*bh<h;j++)for(let i=-1;i*bw<w;i++){const a=x+i*bw+(j%2?bw/2:0),n=N(i+j*7,j*3+(dark?5:0));if(n<.36)continue;const x0=Math.max(x,a+.5),x1=Math.min(x+w,a+bw-.5);if(x1-x0<1.5)continue;B(g,n>.7?(dark?BATO1:BATO3):(dark?dk(BATO2,.08):BATO2),x0,y+j*bh+.5,x1-x0,Math.min(bh-1,h-j*bh-.5),.9);}};
// a window that opens outward, with its flower box. gx, gy = the corner of the glass (11 by 10 dots)
const bintana=(g,gx,gy,box=true)=>{B(g,C.br,gx-1.6,gy-1.6,14.2,13.2,1.2);B(g,C.te,gx,gy,11,10,.6);P(g,C.te2,`M${gx} ${gy}h11l-5.5 5.4z`);if(box){B(g,C.mr,gx-2.6,gy+11.4,16.2,2.8,.9);for(let i=0;i<5;i++)E(g,[C.pk,C.cr,C.oc,C.pk,C.cr][i],gx-.8+i*3.1,gy+10.8,1.3);}};
const KUBO=()=>art('kubo',()=>pk(104,98,g=>{
 for(const a of[17,36,64,83])B(g,C.br,a,76,4,19.4,[0,0,1,1]);B(g,C.br2,14,75,76,4.6,1);
 sawali(g,15,47,74,28.4);B(g,C.wd2,15,47,2.6,28.4);B(g,C.wd2,86.4,47,2.6,28.4);
 B(g,C.mr,43.6,48.8,16.8,26.6,[1.4,1.4,0,0]);Ln(g,dk(C.mr,.25),52,49.8,52,75,.5);E(g,C.oc,57.4,64.6,1);
 bintana(g,25,57);bintana(g,71,57);
 Ln(g,C.wd2,44.6,79,42.4,96.4,1.6);Ln(g,C.wd2,59.4,79,61.6,96.4,1.6);for(let j=0;j<4;j++)Ln(g,C.wd,43.8-j*.5,82+j*4,60.2+j*.5,82+j*4,1.5);
 nipa(g,52,6,30,49,102,7);}));
// version 140: the stone house is one picture, two floors of stone under a roof of clay tiles
const BAHAY2=()=>art('bahay2',()=>pk(104,110,g=>{
 B(g,C.bato2,70,2,9,14,[1.4,1.4,0,0]);B(g,dk(C.bato2,.2),69,1.6,11,3.2,1.2);
 tisa(g,52,6,42,44,102,6);
 bato(g,16,46,72,32,10,5.4,false);B(g,C.bato2,16,46,2.4,32);B(g,C.bato2,85.6,46,2.4,32);
 for(const x of[25,48,71]){B(g,C.te,x-4.6,52,3.2,13,.8);B(g,C.te,x+12.4,52,3.2,13,.8);B(g,C.br,x-1.4,51.4,13.8,13.2,1.2);B(g,lt(C.te2,.35),x,53,11,10,.6);Ln(g,C.cr,x+5.5,53,x+5.5,63,.8);Ln(g,C.cr,x,58,x+11,58,.8);B(g,C.mr,x-2.6,65.2,16.2,2.8,.9);for(let i=0;i<5;i++)E(g,[C.pk,C.cr,C.oc,C.pk,C.cr][i],x-.8+i*3.1,64.6,1.3);}
 B(g,C.bato2,14.4,77.4,75.2,3.2,1.2);B(g,lt(C.bato2,.3),14.4,77.4,75.2,1.1,.5);
 bato(g,16,80.4,72,29.6,12,6,true);B(g,dk(C.bato2,.1),16,80.4,2.4,29.6);B(g,dk(C.bato2,.1),85.6,80.4,2.4,29.6);
 for(const x of[21,73]){B(g,C.br,x-1.6,85.4,13.2,13.2,[6,6,1,1]);B(g,lt(C.te2,.35),x,87,10,10,[4.6,4.6,.4,.4]);Ln(g,C.cr,x+5,87,x+5,97,.8);Ln(g,C.cr,x,92,x+10,92,.8);}
 B(g,C.br,41.6,82.4,20.8,27.6,[10,10,0,0]);B(g,C.mr,43.4,84.2,17.2,25.8,[8.6,8.6,0,0]);Ln(g,dk(C.mr,.3),52,84.4,52,110,.6);E(g,C.oc,50.2,98,.9);E(g,C.oc,53.8,98,.9);}));
// the dirty kitchen beside the hut: a nipa roof on two posts, a stove of stones, a clay pot and a pan
const kalanBato=(g,x,y,w,h,n,dark)=>{B(g,dark?C.bato2:C.bato,x,y+2,w,h-2,[1,1,2,2]);B(g,lt(dark?C.bato2:C.bato,.3),x-.6,y,w+1.2,4,1.6);for(let i=0;i<n;i++){const a=x+(i+.5)*w/n;B(g,C.br2,a-3.6,y+6,7.2,h-6,[3.6,3.6,0,0]);P(g,C.tc,`M${a-2.4} ${y+h}q-.6 -3.4 2.4 -5.6q3 2.2 2.4 5.6z`);P(g,C.oc,`M${a-1.1} ${y+h}q-.2 -1.8 1.1 -3q1.3 1.2 1.1 3z`);}};
const KUSINA=()=>art('kus',()=>pk(44,44,g=>{for(const x of[4,37])B(g,C.br,x,15,3,28.4,[0,0,.8,.8]);E(g,'#7b4630',16.4,26.4,5.4,3.4);B(g,'#7b4630',12.6,22.4,7.6,2,1);E(g,C.hr,29.4,27.4,4.6,1.6);Ln(g,C.hr,33,27,37.4,26,1.1);kalanBato(g,9,29,26,13.6,2);nipa(g,22,6,20,17,43,2);}));
// the picture of the stone floor in the list of repairs: a wall of stone blocks, a door and two windows
const BATO=()=>art('bato1',()=>pk(88,32,g=>{bato(g,2,2,84,29,12,5.8,true);for(const x of[11,63]){B(g,C.br2,x-.6,7.4,15.2,15.2,1.4);B(g,C.te2,x+1.4,9.4,11.2,11.2,.7);P(g,'rgba(251,239,200,.35)',`M${x+2.4} 19l6-9h3l-6 9z`);B(g,C.br2,x+6.2,9.4,1.6,11.2);B(g,C.br2,x+1.4,14.2,11.2,1.6);}B(g,C.br2,35.4,6.4,17.2,24.6,[1.6,1.6,0,0]);B(g,C.mr,37.4,8.4,6.2,22.6,.6);B(g,C.mr,44.4,8.4,6.2,22.6,.6);E(g,C.oc,46.2,20.6,.9);E(g,C.oc,41.8,20.6,.9);}));
const KUSINA2=()=>art('kus2',()=>pk(44,44,g=>{for(const x of[3,36]){bato(g,x,15,5,28.4,5,4.4,true);}B(g,C.bato2,8,24.4,1.6,5);E(g,'#7b4630',15,26.2,5,3.2);B(g,'#7b4630',11.6,22.6,6.8,1.9,1);E(g,C.hr,23.4,27.4,3.8,1.4);E(g,C.oc2,31.4,26.6,3.6,2.6);B(g,C.oc2,28.6,23,5.6,1.6,.8);kalanBato(g,8,29,28,13.6,3,false);tisa(g,22,6,22,16.4,43,2);}));
// smoke over the kitchen: soft puffs that rise and fade (drawn on the scene, every frame)
const usok=(g,x,y,T_)=>{for(let i=0;i<3;i++){const q=(T_*.5+i/3)%1;g.ell(`rgba(244,230,200,${((1-q)*.6).toFixed(2)})`,x-3+i*4+Math.sin(T_*3+i)*1.5,y-q*15,1.4+q*1.8,1.2+q*1.5);}};
const BALON=()=>art('balon',()=>pk(30,40,g=>{B(g,C.br,4,8,3,24.6,.6);B(g,C.br,23,8,3,24.6,.6);B(g,C.br2,4.6,13.6,20.8,2,1);Ln(g,C.cr,14.6,15.4,14.6,22.4,.6);P(g,C.wd,'M12 22h6l-.8 5h-4.4z');E(g,C.bato2,15,32.4,11.6,5.6);E(g,C.bato,15,31.4,11.6,5);E(g,C.te,15,30.4,8.2,3);E(g,C.te2,13,29.8,3,.9);for(let i=0;i<5;i++)E(g,lt(C.bato,.35),6.6+i*4.2,34.4+(i%2)*.8,1.5,.9);nipa(g,15,3,10,8,28,1);}));
// the plant house stands over 4 by 2 beds
const PUNLAAN=()=>art('punlaan',()=>pk(74,54,g=>{for(const x of[2,36,69])B(g,C.br,x,14,3,39.4,[0,0,.8,.8]);B(g,C.wd2,2,49.6,70,2.2,1);P(g,'rgba(244,236,212,.82)','M13.6 2h46.8l9.6 13h-66z');for(let x=10;x<70;x+=13)Ln(g,'rgba(160,170,150,.7)',37+(x-37)*.72,2.4,x,14.6,.6);B(g,C.wd,1.4,13.6,71.2,2.4,1.2);B(g,C.wd,13,1,48,2,1);}));
// the jars on their shelf. q = {r: what is in it, n: how far along} or nothing
const LAMAN={atsara:C.oc,maalat:C.tc,daing:C.wd,sukaniyog:C.cr};
const banga=(g,x,y,q,s=1)=>T(g,x,y,g=>{E(g,'#b0623c',6,9,5.4,5.2);E(g,'#c98356',4.8,7.8,3.2,3.2);B(g,'#96502f',3.2,2.4,5.6,2.6,.8);B(g,'#c98356',2.6,1.4,6.8,1.6,.8);if(q){B(g,LAMAN[q.r]||C.oc,3.4,7,5.2,3.6,1.2);if(q.n<1){B(g,C.cr,2.4,.4,7.2,2.2,1);E(g,C.tc,6,.4,1.1,.7);}}},s);
const SALANSAN=l=>art('sl'+l.map(q=>q?q.r+(q.n<1):'-').join(),()=>pk(36,24,g=>{B(g,C.wd2,3,19,3,4.4,.6);B(g,C.wd2,30,19,3,4.4,.6);for(let i=0;i<3;i++)banga(g,1+i*11,2.6,l[i]||null);B(g,C.wd,1,16.6,34,3.2,1.2);}));
// the tindahan by the house: striped awning, a shelf with the dishes, the coin tin, and Lola at the window when she minds it
const ulam=(g,k,x,y,s=1)=>{const d=DISH[String(k).split('_')[0]],c=warm(d?.art?.base||'#8fb35a');E(g,C.cr,x,y+.6*s,4.2*s,1.7*s);E(g,c,x,y-.4*s,2.9*s,1.7*s);E(g,lt(c,.35),x-.8*s,y-.9*s,1*s,.6*s);};
const TINDAHAN=(l,tin,lola)=>art('tnd'+l.join()+(tin?1:0)+(lola?'L':''),()=>pk(36,40,g=>{for(const x of[2,31])B(g,C.br,x,9,3,30.4,[0,0,.8,.8]);B(g,C.br2,5,11,26,15.4);
 if(lola){g.save();g.beginPath();g.rect(5,11,26,15.4);g.clip();g.translate(5,7.6);fig(g,mula(WHO.lola),'d',0,'');g.restore();}
 const w=l.length>3;if(!lola)B(g,C.wd,5.6,w?24.4:25,24.8,1.2,.6);
 B(g,C.wd,3,26,30,3.2,1);B(g,lt(C.wd,.25),3,26,30,1.1,.5);B(g,C.wd2,4,29,28,10,[0,0,1,1]);for(let x=9;x<32;x+=6)Ln(g,dk(C.wd2,.18),x,29.6,x,38.6,.55);
 l.forEach((k,i)=>{if(k)ulam(g,k,w?8.5+i*5:10+i*9,lola?25.2:w?(i%2?22.6:20.6):21.6,w?.8:1);});
 g.save();g.beginPath();g.roundRect(.6,1.6,34.8,10.6,[2.4,2.4,0,0]);g.clip();for(let i=0;i<6;i++)B(g,i%2?C.cr:C.tc,.6+i*5.8,1.6,5.8,9.4);g.restore();for(let i=0;i<6;i++)E(g,i%2?C.cr:C.tc,3.5+i*5.8,10.9,2.9,1.8);
 if(tin){B(g,C.bato2,26,30,6,7.4,1);B(g,lt(C.bato2,.4),26,30,6,2,1);E(g,C.oc,29,28.8,2.2,1.1);}}));
// a building site: posts, planks, a pile of lumber and the sign GAWA (work). bukas: the middle stays open, in front of the house
const GAWAAN=(w,h,bukas)=>art('gawaan'+w+h+(bukas?1:0),()=>pk(w,h,g=>{const posts=bukas?[1,22,w-25,w-4]:[1,w-4],gilid=bukas?[[1,24],[w-25,24]]:[[1,w-2]];
 if(!bukas)B(g,mix(C.wd,C.gd,.35),3,h-6,w-6,5,2);
 for(const[x,n]of gilid){for(const y of[7,h/2|0])B(g,lt(C.wd,.25),x,y,n,3.2,1);Ln(g,C.wd2,x+1.4,10.6,x+n-1.4,(h/2|0)-.6,.8);}
 for(const x of posts)B(g,C.wd2,x,4,3,h-5,[1,1,.6,.6]);
 for(let i=0;i<3;i++){B(g,lt(C.wd,.25),4+i,h-4.4-i*3,17,2.6,.8);E(g,lt(C.wd,.5),20.4+i,h-3.1-i*3,.7,1.1);}
 const sx=w-24;B(g,C.wd2,sx+4,h-6,2,6);B(g,C.wd2,sx+15,h-6,2,6);B(g,C.oc,sx,h-16,21,11,1.6);titik(g,C.mr,'GAWA',sx+10.5,h-10.2,6.6,18);}));
// a fence piece joins the pieces beside it. m: 1 left, 2 right, 4 above, 8 below
const BAKOD=(gate,m)=>art('bkd2'+gate+m,()=>pk(16,24,g=>{const Y=8,rail=(a,w)=>{B(g,C.wd2,a,Y+1.2,w,2,.4);B(g,C.wd2,a,Y+9.2,w,2,.4);},post=a=>{B(g,C.wd,a,Y-4,3,19.6,[1.5,1.5,.6,.6]);B(g,lt(C.wd,.25),a,Y-4,1.1,19,[1.5,0,0,.6]);};
 if(gate){rail(1,14);for(let i=0;i<4;i++)B(g,i%2?lt(C.wd,.15):lt(C.wd,.35),1.4+i*3.4,Y-2,3,17.4,[1.4,1.4,.4,.4]);E(g,C.br2,11.6,Y+7,.9);post(.4);post(12.6);return;}
 if(m&4)B(g,C.wd2,6.6,0,2.8,Y+4);if(m&8)B(g,C.wd2,6.6,Y+10,2.8,6);
 if(m&1)rail(0,8);if(m&2)rail(8,8);post(6.5);if(!(m&12)){post(1);post(12);if(!(m&1))rail(1,6);if(!(m&2))rail(9,6);}}));
const bituin=(g,c,x,y,R_,r,n=5)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=-1.5708+i*Math.PI/n,q=i%2?r:R_;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();g.fill();};
// decorations
const PAL={
kumot:()=>pk(34,16,g=>{B(g,C.cr,1,2,32,11.4,1.4);for(const[x,c]of[[4,C.tc],[10,C.te],[16,C.oc],[22,C.te],[28,C.tc]])B(g,c,x,2,2,11.4);for(let i=0;i<11;i++)Ln(g,C.cr,1.6+i*3.1,13.2,1.6+i*3.1,15,.6);E(g,lt(C.cr,.5),28,5.4,3.6,1.7);}),
ginto:()=>pk(48,42,g=>{const k=KAL(0,false);g.drawImage(k,1,0,46,34);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(217,178,95,.82)';g.fillRect(0,0,48,36);g.fillStyle='rgba(251,227,164,.5)';g.fillRect(0,0,48,10);g.globalCompositeOperation='destination-over';B(g,C.bato2,3,31,42,11,2);g.globalCompositeOperation='source-over';B(g,lt(C.bato2,.3),3,31,42,2.4,[2,2,0,0]);B(g,C.oc,17,34.6,14,5.6,1);titik(g,C.mr,'100',24,37.6,4.6,12);}),
batong:()=>pk(16,16,g=>{for(const[u,v,a,b]of[[4,4,3.2,2.2],[11,6,3,2],[5,11.5,3,2],[12,13,2.3,1.6]]){E(g,C.bato2,u,v+.6,a,b);E(g,C.bato,u,v,a,b);E(g,lt(C.bato,.35),u-.8,v-.5,a*.45,b*.4);}}),
daang:()=>pk(16,16,g=>{B(g,'#dcbd74',0,0,16,16,4);for(const[x,y]of[[3.6,3.6],[10.6,6.4],[5.6,11.4],[12.4,13]])E(g,'#cfae64',x,y,1.4,.7);}),
bakod:()=>BAKOD(false,0),pinto:()=>BAKOD(true,0),
paso:()=>pk(16,20,g=>pot(g,8,19.6,.46)),
bangko:()=>pk(30,18,g=>{for(const x of[4,23.4])B(g,C.wd2,x,2.6,2.6,14.6,.8);B(g,C.wd,2,2,26,3,1.2);B(g,C.wd,2,7.8,26,3.4,1.2);B(g,lt(C.wd,.25),2,7.8,26,1.1,.5);}),
parol:()=>pk(22,34,g=>{B(g,C.wd2,10,14,2,19.4,.8);bituin(g,C.tc,11,10,9.4,4.2);E(g,C.oc,11,10,3);B(g,C.te,3,18,2,5.4,1);B(g,C.lg,17,18,2,5.4,1);}),
banga:()=>pk(18,20,g=>{E(g,'#b0623c',9,12.4,7.2,6.8);E(g,'#c98356',7.2,10.6,4,4);B(g,'#96502f',5,2.2,8,3.8,1);B(g,'#c98356',4,1.6,10,2,1);}),
sampay:()=>pk(46,28,g=>{B(g,C.wd2,2,3,3,24.4,.8);B(g,C.wd2,41,3,3,24.4,.8);S(g,C.cr,'M4.6 6Q23 8.6 41.6 6',.6);B(g,C.tc,8,7,8,10,[.4,.4,1.2,1.2]);B(g,C.cr,18,7.6,6,7.6,[.4,.4,1.2,1.2]);B(g,C.te,25.4,7.6,6.6,11.6,[.4,.4,1.2,1.2]);B(g,C.pk,33.6,7,6,8.6,[.4,.4,1.2,1.2]);}),
bander:()=>pk(62,32,g=>{B(g,C.wd2,1,4,3,27.4,.8);B(g,C.wd2,58,4,3,27.4,.8);S(g,C.cr,'M4 6Q31 17 58 6',.6);for(let i=0;i<9;i++){const x=6.6+i*6,t=(x-4)/54,y=6+22*t*(1-t);P(g,[C.tc,C.oc,C.te,C.pk][i%4],`M${x-2.4} ${y}h4.8l-2.4 5.4z`);}}),
bukal:()=>pk(44,40,g=>{E(g,C.bato2,22,32,20.4,7.2);E(g,C.bato,22,30.8,20.4,6.6);E(g,C.te2,22,30,17,4.8);B(g,C.bato,19,13,6,18,1);E(g,C.bato2,22,15.2,10.4,3.4);E(g,C.bato,22,14.2,10.4,3);E(g,C.te2,22,13.4,8,1.9);B(g,C.bato,20,6,4,8,1);E(g,C.oc,22,5,2.3);}),
papag:()=>pk(34,20,g=>{for(const x of[3,28])B(g,'#7f9a52',x,8,3,11.4,.8);B(g,'#a9bb6c',1,4,32,6.4,1.4);for(let i=1;i<8;i++)Ln(g,'#8ea458',1+i*4,4.4,1+i*4,10,.5);B(g,'#7f9a52',1,10,32,2,.8);B(g,C.tc,3,1.6,8.4,4.2,1.8);Ln(g,C.oc,3.6,3.6,10.8,3.6,.7);}),
sulo:()=>pk(16,36,g=>{B(g,'#8fae5a',6,11,4,24.4,1.2);Ln(g,'#6f8c45',6,18.4,10,18.4,.6);Ln(g,'#6f8c45',6,27.4,10,27.4,.6);B(g,C.br2,4.8,9,6.4,4,1);P(g,C.tc,'M8 1q4.2 5 2.6 8.4q-2.6 2 -5.2 0q-1.6 -3.4 2.6 -8.4z');P(g,C.oc,'M8 4.6q2.2 2.8 1.2 4.8q-1.2 1 -2.4 0q-1 -2 1.2 -4.8z');}),
palawit:()=>pk(18,36,g=>{B(g,C.wd2,8,3,2,32.4,.8);B(g,C.wd2,3,2,12,2,1);for(const x of[4,13])for(let i=0;i<3;i++){Ln(g,C.cr,x,4+i*6,x,9+i*6,.45);E(g,i%2?lt(C.pk,.4):C.pk,x,9.4+i*6,1.9,1.6);}E(g,C.oc,9,21.6,2.6,1.8);}),
payong:()=>pk(36,40,g=>{B(g,C.wd2,17,8,2,31.4,.8);g.save();g.beginPath();g.ellipse(18,15,16.4,13.4,0,Math.PI,0);g.closePath();g.clip();for(let i=0;i<7;i++)B(g,[C.tc,C.cr,C.te,C.cr][i%4],1.6+i*4.7,1,4.7,15);g.restore();for(let i=0;i<7;i++)E(g,[C.tc,C.cr,C.te,C.cr][i%4],3.95+i*4.7,15,2.35,1.3);E(g,C.oc,18,1.8,1.6);})};
const PALA=k=>art('pal_'+k,PAL[k]);
// the sign in front of each piece of new land: for sale, field, fruit trees, fish pond
const KARATULA=k=>art('krt'+k,()=>pk(20,24,g=>{B(g,C.wd2,8.8,11,2.6,12.4,.8);B(g,C.wd,1,1,18,12,1.6);B(g,C.cr,2.2,2.2,15.6,9.6,1);
 if(!k){S(g,C.tc,'M8.6 10.4v-7h2.6a2 2 0 0 1 0 4h-2.6M6.6 4.8h7.4M6.6 6.6h7.4',1,'butt');}
 else if(k===1){for(let i=0;i<3;i++)Ln(g,C.br,4.4,4.4+i*2.6,15.6,4.4+i*2.6,1);leaf(g,7,5,2.6,.9,-30,C.lg);leaf(g,12,7.6,2.6,.9,30,C.lg);}
 else if(k===3){B(g,C.br,9.2,7.6,1.6,3.4);E(g,C.h3,10,6,4.2,3);E(g,C.oc,8.6,5.6,.9);E(g,C.oc,12,6.6,.8);}
 else{E(g,C.te2,10,7,6.2,3.4);P(g,C.te,'M7 7q2.4 -2 4.6 0q-2.2 2 -4.6 0zM11.4 7l2 -1.6v3.2z');}}));
// what you make with the children. c = three colours
const KK=i=>warm(KULAY[i][0]);
const LIKHANG=(k,c)=>art('lk'+k+c.join(),()=>k==='parol'?pk(26,34,g=>{Ln(g,C.br2,13,0,13,5,.7);bituin(g,KK(c[0]),13,14,9.8,4.2);for(let i=0;i<5;i++){const a=-1.5708+i*1.2566;Ln(g,'rgba(244,230,200,.5)',13,14,13+Math.cos(a)*9,14+Math.sin(a)*9,.5);}E(g,KK(c[1]),13,14,4);for(const x of[8.6,17.4]){B(g,KK(c[2]),x-1,23,2,9.4,1);Ln(g,KK(c[2]),x-2,26.4,x+2,26.4,.9);Ln(g,KK(c[2]),x-2,30.4,x+2,30.4,.9);}})
 :k==='saranggola'?pk(26,40,g=>{P(g,KK(c[0]),'M13 1l10.4 9l-10.4 13.4l-10.4 -13.4z');Ln(g,KK(c[1]),13,1.4,13,23,1.4);Ln(g,KK(c[1]),3.4,10,22.6,10,1.4);S(g,C.br2,'M13 23.4q2.6 4 0 8t0 8',.5);for(let i=0;i<4;i++)P(g,KK(c[2]),`M${11+(i%2)*3} ${25.4+i*4}l3.6 1l-3.6 1.4z`);})
 :pk(34,26,g=>{Ln(g,C.br2,17.4,1,17.4,6,.6);P(g,KK(c[2]),'M17.8 1h7l-2 2l2 2h-7z');P(g,KK(c[0]),'M17 5l8.6 11h-17.2z');P(g,KK(c[0]),'M2 15h30l-7.4 9.4h-15.2z');P(g,KK(c[1]),'M5.2 18.6h23.6l-1.8 2.4h-20z');}));
const KOOP=()=>art('coop',()=>pk(58,50,g=>{B(g,C.wd,6,22,46,26.4,[0,0,1.4,1.4]);for(let i=1;i<8;i++)Ln(g,C.wd2,6+i*5.75,23,6+i*5.75,48,.5);B(g,C.br2,12,32,11,16.4,[5.5,5.5,0,0]);B(g,C.oc,14,43.4,7,5,.6);for(let i=0;i<3;i++)Ln(g,C.oc2,14.4,44.6+i*1.4,20.6,44.6+i*1.4,.4);B(g,C.br,29,27,18,13,1.2);B(g,C.br2,30.6,28.6,14.8,9.8,.6);for(let i=0;i<5;i++)Ln(g,C.cr,32.4+i*2.8,29.2,32.4+i*2.8,37.8,.7);tisa(g,29,5,22,22,56,3);E(g,C.cr,29,12,4.2,3.4);E(g,C.tc,29,12.4,2,1.6);}));
const STALL=()=>art('stall',()=>pk(58,56,g=>{B(g,C.br,4,13,3,41.4,[0,0,.8,.8]);B(g,C.br,51,13,3,41.4,[0,0,.8,.8]);/* open in the middle: Aling Nena stands behind it */for(const[x,c]of[[9,C.tc],[18,'#6b3f7a'],[40,C.lg],[48,C.oc]]){B(g,C.wd2,x-3,29.6,8.4,4.4,1);E(g,c,x-.4,29,1.8);E(g,c,x+2.6,29.2,1.8);E(g,lt(c,.3),x+1,28,1.7);}B(g,lt(C.wd,.3),2,33,54,4,1.4);B(g,C.wd,4,36.6,50,17.8,[0,0,1.4,1.4]);for(let i=1;i<7;i++)Ln(g,C.wd2,4+i*7.1,38,4+i*7.1,54,.55);
 g.save();g.beginPath();g.roundRect(1,3,56,12.6,[3,3,0,0]);g.clip();for(let i=0;i<9;i++)B(g,i%2?C.cr:C.tc,1+i*6.25,3,6.25,12);g.restore();for(let i=0;i<9;i++)E(g,i%2?C.cr:C.tc,4.1+i*6.25,15,3.1,2.2);}));
// ---- the jeepney, with the name you gave it
const JEEP=left=>art('jeep'+WHO.me.sign+(left?'L':''),()=>pk(66,36,g=>{g.save();if(left){g.translate(66,0);g.scale(-1,1);}
 for(const a of[14,50]){E(g,C.ink,a,29.4,5.4);E(g,C.bato,a,29.4,2.2);}
 B(g,C.cr,3,4,47.4,12,[3,3,0,0]);B(g,lt(C.cr,.4),1.6,2.6,50.4,3,1.5);for(let i=0;i<5;i++)B(g,C.te2,5+i*9,7,7,7,1);
 B(g,C.tc,2,14,61,15,[1.4,3.4,2.4,2.4]);B(g,C.oc,2,20,61,2);B(g,C.te,2,24,61,2);B(g,lt(C.bato,.3),52,15,11,10.6,[1,3,1,1]);for(const x of[54.6,57.6])Ln(g,C.bato2,x,17,x,23.6,.7);E(g,C.sun,61.4,20.6,1.6,1.7);for(let i=0;i<5;i++)B(g,[C.oc,C.lg,C.cr,C.te2,C.oc][i],6+i*9,16,5,2.8,.6);B(g,lt(C.cr,.4),56,11,4,4,1);g.restore();
 const n=WHO.me.sign;if(n){const w=Math.min(34,n.length*3.5+4),x=(left?39:27)-w/2;B(g,C.oc,x-1,14.2,w+2,9.6,1.6);B(g,dk(C.te,.25),x,15.2,w,7.6,1);titik(g,C.cr,n,x+w/2,19.2,5.2,w-2.4);}}));
// round fruits for the New Year
const BILOG=[C.oc,C.tc,C.lg,'#e08a3c',C.mr,'#c9d05e','#e3a23c'];
const PRUTAS=()=>art('prutas',()=>pk(46,13,g=>{for(let i=0;i<5;i++)E(g,BILOG[(i+3)%7],10+i*6.4,4.6,3);for(let i=0;i<7;i++){E(g,BILOG[i],4+i*6.3,8.4,3);E(g,lt(BILOG[i],.4),3+i*6.3,7.4,.9);}B(g,C.wd2,1,11,44,1.6,.8);})),
PRUTASITO=()=>art('prutasito',()=>pk(30,11,g=>{for(let i=0;i<3;i++)E(g,BILOG[(i+3)%7],9+i*6,3.8,2.6);for(let i=0;i<4;i++)E(g,BILOG[i],6+i*6,7.2,2.6);B(g,C.wd2,2,9.4,26,1.4,.7);}));
// a child with a torotot (paper horn) at New Year
const TOROTOT=(i,kanan)=>art('torotot'+i+(kanan?1:0),()=>pk(40,34,g=>{const o=WHO[['bata0','dalaga1','bata1','dalaga0'][i]],c=[C.tc,C.te,C.lg,C.pk][i];if(!kanan){g.translate(40,0);g.scale(-1,1);}fig(g,mula(o),'r',0,'work');P(g,c,'M19.6 8.6l11 -3.4v7.4z');E(g,C.oc,30.6,8.9,1.1,3.7);}));
export const pintaGusali={A:{KUBO,COOP:KOOP,STALL},G:{BATO,BAHAY2,KUSINA,KUSINA2,usok,BALON,PUNLAAN,SALANSAN,TINDAHAN,GAWAAN,BAKOD,PALA,KARATULA,LIKHANG},B:{JEEP,PRUTAS,PRUTASITO,TOROTOT}};
export{nipa,tisa,sawali,bato,bintana,bituin,banga,ulam};
