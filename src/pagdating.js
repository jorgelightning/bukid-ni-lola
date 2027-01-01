// The arrival story (version 150). A brand-new player sees how they come home, before the farm: the plane lands, a tricycle takes them
// to town, the parked jeepney brings them to the province, and Lola is waiting. Four short steps, each with one easy Tagalog line whose
// words can be tapped, and one Skip button. It plays once on a device; after that it is in Menu, How to play. It changes nothing in the farm.
import*as A from'./art.js';
import*as B from'./bayan.js';
import{letters}from'./anyo.js';
import{sfx,sabiKusa,limotKusa,voiceReady,tinigPa}from'./audio.js';
import{bahagi,lambot,puso}from'./bungad.js';
import{PINTA,lona}from'./pintamenu.js';
import{GUHIT as PINTADO}from'./pintauwi.js';
const{R,O,L,N,mk,art,person,WHO}=A;
// HABA = seconds of one step, TIGIL = the still moment after it. W, H = the picture
export const HABA=8,TIGIL=1.2,W=176,H=132;
// k = the picture, s = what happens (English), t = the one Tagalog line, en = its English, iba = each word, tahan = the still picture for "reduce motion", tunog = sounds
export const YUGTO=[
 {k:'eroplano',s:'Your plane lands in the Philippines.',t:'[Mabuhay!]',en:'Welcome!',iba:{mabuhay:'welcome (long life!)'},tahan:1,tunog:[]},
 {k:'traysikel',s:'A tricycle takes you to town. You tell the driver:',t:'[Sa bayan po.]',en:'To the town, please.',iba:{sa:'to',bayan:'town',po:'please (a word of respect)'},tahan:.5,tunog:[]},
 {k:'dyip',s:'In town the jeepney is waiting. Kuya Dong calls:',t:'[Sakay na!]',en:'Hop on!',iba:{sakay:'ride, get on',na:'now'},tahan:.36,tunog:[[.08,'yapak'],[.18,'yapak'],[.72,'busina']]},
 {k:'bukid',s:'The farm, at last. Lola is waiting for you:',t:'[Magandang umaga, apo!]',en:'Good morning, grandchild!',iba:{magandang:'good, beautiful',umaga:'morning',apo:'grandchild'},tahan:1,tunog:[[.4,'yapak'],[.48,'yapak'],[.72,'good']]}];
// seen once on this device (kept on the phone, not in the farm, so an old save is never changed)
const SUSI='bukid-dating';
export const nakita=()=>{try{return localStorage.getItem(SUSI)==='1';}catch(e){return false;}};
const tandaan=()=>{try{localStorage.setItem(SUSI,'1');}catch(e){}};
// ---- small things the pictures share
const mula=(a,b,q)=>a+(b-a)*q,lakad=T=>[1,0,3,2][(T*7|0)%4],ikot=(x,n)=>((x%n)+n)%n;
const tayo=(g,o,d,fr,pose,x,y)=>g.drawImage(person(o,d,fr,pose),Math.round(x-13),Math.round(y-33));
const lagay=(g,c,x,y)=>g.drawImage(c,Math.round(x),Math.round(y-c.height));
const langit=(g,h)=>{R(g,'#8fd3ee',0,0,W,h);R(g,'#a9def2',0,h-24,W,12);R(g,'#c6ebf7',0,h-12,W,12);};
const ulap=(g,x,y)=>{x=Math.round(x);O(g,'#fffdf5',x,y,9,4);O(g,'#fffdf5',x+8,y-3,7,4);O(g,'#fffdf5',x-8,y+1,6,3);R(g,'#e3f3f8',x-10,y+4,24,1);};
const mgaUlap=(g,T,l)=>{for(const[x,y,v]of l)ulap(g,ikot(x+T*v,W+48)-24,y);};
const damo=(g,y0,y1,k,d=0)=>{R(g,'#86cf5a',0,y0,W,y1-y0);for(let i=0;i<Math.round((y1-y0)*1.2);i++)R(g,i%2?'#6dbb49':'#a5e374',ikot(N(i,k)*W-d,W),y0+N(k,i)*(y1-y0-2),1,2);};
const burol=(g,y,d=0)=>{for(const[x,rx,ry,c]of[[30,44,12,'#7fb98a'],[118,56,16,'#74b182'],[200,40,10,'#7fb98a']])O(g,c,Math.round(ikot(x-d,W+90)-45),y,rx,ry);};
const TSUPER={id:'tsuper',shirt:'#fbfbf6',trim:'#cfd8dc',pants:'#3b4f7a',hair:'#1f1512',skin:'#b97a48'};
// ---- the drawings made for this story
const EROPLANO=()=>art('dt-ero',()=>mk(60,27,g=>{
 for(let i=0;i<10;i++)R(g,i<3?'#e5503f':'#3f74b5',3+i,1+i,5,1);R(g,'#ffd257',9,6,2,2);
 R(g,'#f4f6f8',4,10,46,8);R(g,'#f4f6f8',2,11,3,5);O(g,'#f4f6f8',50,14,5,4);R(g,'#d5dde2',4,16,49,2);R(g,'#3f74b5',6,15,45,1);
 for(let x=14;x<46;x+=4)R(g,'#2f5f96',x,12,2,2);R(g,'#2b3a55',50,11,4,2);R(g,'#c9d1d6',1,10,8,2);
 R(g,'#aab4bd',20,17,17,2);R(g,'#8f9aa1',24,19,8,4);R(g,'#5a6068',31,20,1,2);
 for(const x of[17,41]){R(g,'#5a6068',x,18,1,5);O(g,'#1d2026',x,23,2);}}));
// the airport hall: its door is taller than a person
const TERMINAL=()=>art('dt-term',()=>mk(64,62,g=>{
 R(g,'#e9e2d0',51,8,8,53);R(g,'#8fd3ee',48,5,14,7);R(g,'#dff3f8',49,6,3,5);R(g,'#c9533a',47,1,16,4);
 R(g,'#f6e6c4',1,24,50,37);R(g,'#e0cfa8',1,56,50,5);R(g,'#c9533a',0,19,52,5);R(g,'#a8412d',0,23,52,1);
 R(g,'#6e4526',4,30,13,31);R(g,'#8fd3ee',5,31,5,29);R(g,'#8fd3ee',11,31,5,29);R(g,'#dff3f8',6,32,1,20);R(g,'#dff3f8',12,32,1,20);
 R(g,'#fff6df',19,28,31,9);letters(g,R,'#23407a','MABUHAY',21,30);
 for(const x of[20,31,42]){R(g,'#6e4526',x-1,42,9,12);R(g,'#8fd3ee',x,43,7,10);R(g,'#dff3f8',x+1,44,1,8);}}));
const BANDILA=()=>art('dt-flag',()=>mk(16,40,g=>{R(g,'#8f9aa1',1,1,2,38);R(g,'#3f74b5',3,2,12,4);R(g,'#d8382f',3,6,12,4);for(let i=0;i<4;i++)R(g,'#fffdf5',3,2+i,i+1,1),R(g,'#fffdf5',3,9-i,i+1,1);R(g,'#ffd257',4,5,1,2);}));
// a Philippine tricycle, from the sidecar side: a covered cab with the motorcycle behind it. The two openings are left clear for the rider and the driver
const TRAYSIKEL=()=>art('dt-trike',()=>mk(67,46,g=>{
 R(g,'#c99a5c',12,1,12,6);R(g,'#b0392e',12,3,12,1);R(g,'#f4ead0',17,1,2,6);
 R(g,'#d8382f',4,7,52,4);R(g,'#f0695e',4,7,52,1);R(g,'#ffd257',4,10,52,1);
 for(const x of[6,27,47])R(g,'#8f9aa1',x,11,2,14);L(g,'#bfe9ff',51,11,54,22,2);
 R(g,'#3f74b5',5,25,41,11);R(g,'#5b8fd0',5,25,41,2);R(g,'#ffd257',5,30,41,2);R(g,'#3f74b5',46,27,2,9);
 // the motorcycle: tank, engine, fork, handlebar, lamp, mudguard
 R(g,'#d8382f',49,27,6,4);R(g,'#8f9aa1',49,31,6,6);R(g,'#5a6068',50,33,4,2);L(g,'#5a6068',56,23,60,39,2);R(g,'#2b1a12',53,21,6,2);R(g,'#fff6cf',59,24,3,3);R(g,'#d8382f',56,33,9,2);
 for(const x of[15,60]){O(g,'#1d2026',x,40,5);O(g,'#b5bcc2',x,40,2);}}));
const KARATULA=()=>art('dt-bayan',()=>mk(36,30,g=>{for(const x of[5,28])R(g,'#8a5a35',x,12,3,17);R(g,'#6e4526',1,1,34,13);R(g,'#fff6df',2,2,32,11);letters(g,R,'#23407a','BAYAN',8,5);}));
// the blue suitcase, out of the luggage picture the game already has
const MALETA=()=>art('dt-maleta',()=>mk(16,27,g=>g.drawImage(A.BAGAHE(),29,0,15,27,0,0,15,27),null));
const sakay3=(g,x,y,T,galaw)=>{const s=TRAYSIKEL(),b=galaw&&(T*9|0)%2?1:0;x=Math.round(x);y=Math.round(y-46+b);
 for(const[o,a,w]of[[WHO.me,8,19],[TSUPER,29,18]]){g.save();g.beginPath();g.rect(x+a,y+11,w,14);g.clip();g.drawImage(person(o,'r',0),x+a+(w-26>>1),y+4);g.restore();}
 g.drawImage(s,x,y);if(galaw)for(let i=0;i<3;i++){const q=(T*1.6+i/3)%1;O(g,'rgba(255,253,245,'+(.6-q*.6).toFixed(2)+')',x-3-q*14,y+42-q*5,1+Math.round(q*2));}};
// ---- the four pictures. p goes 0 to 1 over one step, T = seconds
export const GUHIT={
 eroplano(g,p,T){
  langit(g,86);O(g,'#fff1b8',20,14,7);O(g,'#ffe07a',20,14,5);mgaUlap(g,T,[[70,18,2],[124,32,3],[176,48,1.5]]);
  // an island far off, with a cone mountain
  for(let j=0;j<27;j++){const w=Math.round(3+j*1.7);R(g,j<4?'#c3d0d8':'#6aa27a',46-(w>>1),45+j,w,1);}O(g,'#5f9a6e',96,73,30,8);O(g,'#6aa27a',10,73,20,6);
  R(g,'#3f9fc9',0,72,W,14);for(let i=0;i<12;i++)R(g,'#8fd3ee',ikot(N(i,5)*W+T*2,W),74+N(5,i)*10,6,1);
  damo(g,86,98,3);R(g,'#6b7078',0,98,W,22);R(g,'#fffdf5',0,99,W,1);R(g,'#fffdf5',0,118,W,1);for(let x=4;x<W;x+=18)R(g,'#fffdf5',x,108,9,2);damo(g,120,H,4);
  lagay(g,BANDILA(),90,98);lagay(g,TERMINAL(),110,98);
  const a=lambot(bahagi(p,0,.6)),b=lambot(bahagi(p,.6,.92)),x=mula(-62,4,a)+b*18,y=mula(4,86,a);
  O(g,'rgba(30,40,50,'+(.1+a*.16).toFixed(2)+')',Math.round(x+29),113,Math.round(8+a*16),2);g.drawImage(EROPLANO(),Math.round(x),Math.round(y));},
 traysikel(g,p,T){
  const LAYO=340,d=lambot(p)*LAYO,galaw=p>.03&&p<.96;
  langit(g,62);mgaUlap(g,T,[[40,16,1.5],[120,30,2]]);burol(g,62,d*.15);
  // rice fields with their dikes, a kalabaw, coconut trees
  R(g,'#7cc455',0,62,W,36);for(let y=66;y<98;y+=6)R(g,'#62ae48',0,y,W,1);for(let k=0;k<7;k++){const x=ikot(k*44-d,W+60)-20;L(g,'#4f8f3a',x,62,x-12,97,1);R(g,'#bfe9ff',x+12,74+(k%3)*7,7,1);}
  for(const x of[78,172,262,340])lagay(g,A.tree('niyog',true),x-d,82);lagay(g,A.KAL(0,true),214-d,92);
  lagay(g,TERMINAL(),-34-d,102);lagay(g,KARATULA(),LAYO+126-d,103);
  damo(g,98,104,6,d);R(g,'#8a8f98',0,104,W,20);R(g,'#70757e',0,123,W,1);for(let k=0;k<9;k++)R(g,'#ffd257',ikot(k*24-d,W+24)-12,113,11,2);damo(g,124,H,7,d);
  sakay3(g,mula(22,48,lambot(p)),122,T,galaw);},
 dyip(g,p,T){
  langit(g,92);mgaUlap(g,T,[[36,14,1.5],[130,26,2]]);burol(g,92);lagay(g,B.PANADERYA(true),2,92);lagay(g,B.ILAW(),97,92);lagay(g,B.SILUNGAN(),121,92);
  // the plaza floor
  R(g,'#d9c9a3',0,92,W,40);R(g,'#b7a58a',0,92,W,2);for(let y=102;y<H;y+=10)R(g,'#cbb98f',0,y,W,1);for(let i=0;i<9;i++)R(g,'#cbb98f',10+i*20,92,1,40);
  const a=lambot(bahagi(p,0,.3)),c=bahagi(p,.4,.52),e=bahagi(p,.5,.66),f=bahagi(p,.72,1),jx=108+Math.round(f*f*96);
  if(c<1)tayo(g,WHO.dong,c?'r':'l',c?lakad(T):0,!c&&p>.06&&(T*4|0)%2?'lift':'',mula(94,126,c),122);
  if(e<1)tayo(g,WHO.me,'r',a<1||e?lakad(T):0,'',e?mula(72,126,e):mula(-14,72,a),122);
  g.drawImage(B.JEEP(),jx,88+(f>0&&f<1&&(T*9|0)%2?1:0));},
 bukid(g,p,T){
  langit(g,40);mgaUlap(g,T,[[24,10,1.5],[60,22,2]]);burol(g,40);damo(g,34,114,9);
  for(const[x,y,c]of[[12,104,'#ffd257'],[60,62,'#fffdf5'],[152,110,'#ffd257'],[20,96,'#f08a78']]){R(g,'#3f8f3a',x,y+1,1,3);R(g,c,x-1,y-1,3,2);}
  R(g,'#c9a26b',0,114,W,18);R(g,'#a8824f',0,114,W,1);for(let i=0;i<22;i++)R(g,i%2?'#b98d55':'#dab880',N(i,11)*W,117+N(11,i)*13,3,1);
  lagay(g,A.tree('niyog',true),0,76);lagay(g,A.KUBO(),72,106);
  const a=lambot(bahagi(p,0,.3)),b=lambot(bahagi(p,.38,.56)),c=bahagi(p,.6,.86),jx=Math.round(mula(-70,106,a)+c*c*76),tapos=b>=1;
  tayo(g,WHO.lola,tapos?'r':'d',0,(!tapos||p<.8)&&p>.3&&(T*4|0)%2?'lift':'',36,113-(tapos&&p<.86?Math.abs(Math.round(Math.sin(T*8)*2)):0));
  if(p>=.38){const x=mula(92,58,b),y=mula(128,115,b);g.drawImage(MALETA(),Math.round(x+9),Math.round(y-27));tayo(g,WHO.me,'l',tapos?0:lakad(T),'',x,y);}
  if(c<1)g.drawImage(B.JEEP(),jx,94+((a<1||c>0)&&(T*9|0)%2?1:0));
  if(p>.72)puso(g,47,76-Math.round(Math.sin(T*4)*2));}};
// ---- the screen that plays it
export const pagdating=({h,btn,panel,close,words})=>({
 // the first start of a new farm: the story, then the game's own first moments. Any other time it goes straight on
 pagdatingUna(then){if(nakita()||globalThis.dbg?.tulin)return then();this.pagdating(then);},
 pagdating(then){
  const calm=!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches,cv=h('canvas',{width:W,height:H,role:'img'}),g=lona(cv),larawan=PINTA?PINTADO:GUHIT,
   bilang=h('span.dt-n',{}),sabi=h('p.dt-s',{}),line=h('div.line',{}),en=h('p.dt-en',{}),help=h('p.help',{role:'status'});
  let i=-1,t0=0,raf=0,hintay=0,tapos=false,ti=0;
  const wakas=()=>{if(tapos)return;tapos=true;cancelAnimationFrame(raf);limotKusa();close();then&&then();},
   yugto=n=>{i=n;ti=0;hintay=0;t0=performance.now();const q=YUGTO[n];cv.setAttribute('aria-label',q.s);cv.dataset.yugto=q.k;bilang.textContent='coming home · '+(n+1)+' of '+YUGTO.length;sabi.textContent=q.s;line.replaceChildren(...words(q.t,help,q.iba));en.textContent=q.en;help.textContent='Tap a word to see what it means.';
    limotKusa();voiceReady().then(()=>setTimeout(()=>{if(i===n&&cv.isConnected)sabiKusa(q.t.slice(1,-1));},Math.min(1500,tinigPa()+600)));},
   hakbang=n=>{raf=requestAnimationFrame(hakbang);if(!cv.isConnected)return cancelAnimationFrame(raf);
    // for the play tests: data-tigil="dyip:.4" holds that step at that moment until it is taken away
    {const t=cv.dataset.tigil;if(t){const[a,b]=t.split(':'),j=YUGTO.findIndex(q=>q.k===a);if(j>=0){if(j!==i)yugto(j);t0=n-b*HABA*1000;}}}
    const q=YUGTO[i],T=Math.max(0,n-t0)/1000,p=Math.min(1,T/HABA);cv.dataset.p=p.toFixed(2);
    if(!calm)while(ti<q.tunog.length&&p>=q.tunog[ti][0])sfx(q.tunog[ti++][1]);g.imageSmoothingEnabled=false;larawan[q.k](g,calm?q.tahan:p,calm?0:T);
    // the next step waits for the line to be heard, and a little longer when a word was tapped
    if(T>=HABA+TIGIL&&n>=hintay&&(tinigPa()<=0||T>HABA+6)){if(i+1<YUGTO.length)yugto(i+1);else wakas();}};
  line.addEventListener('click',()=>{hintay=performance.now()+4000;},true);
  panel('Pag-uwi',[h('div.dating',{},cv),sabi,line,en,help],{small:true,locked:true,cls:'dtveil',side:bilang,foot:btn('Skip ›',wakas)});
  tandaan();yugto(0);raf=requestAnimationFrame(hakbang);}});
