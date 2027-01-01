// "Do you know this game?" Every mini game asks once. If not, someone explains what it is and how it goes,
// one picture at a time, then you practice for free. "Paano?" in each game brings the lesson back.
import{isulat}from'./titik.js';
import*as st from'./state.js';
import{demo,HAKBANG,KW,KH}from'./kusina.js';
import{pond,court,board,sow}from'./laro.js';
import{alonan,PUWESTO}from'./surf.js';
import{ARAL}from'./gabay.js';
import{A,G,PINTA,lona}from'./pintamenu.js';import*as PG5 from'./pintalaro.js';
const{R,O,N}=A,hagis=G.hagis;
const tri=(t,d)=>{const q=t/d%2;return q<1?q:2-q;};
// the sungka board, small: his bahay on top, his seven houses, your seven, your bahay at the bottom
const tabla=(g,b,hot,glow)=>{if(PINTA)return PG5.tabla(g,b,hot,glow);R(g,'#86cf5a',0,0,132,100);R(g,'#2b1a12',3,4,126,92);R(g,'#8a5a35',5,6,122,88);R(g,'#a87245',5,6,122,2);
 const hole=(x,y,w,h,n,i,c)=>{R(g,i===hot?'#ffd257':c||'#4a2d1a',x-1,y-1,w+2,h+2);R(g,'#5f3b20',x,y,w,h);const per=Math.floor(w/4);for(let j=0;j<Math.min(n,per*Math.floor(h/4));j++)R(g,j%3?'#fffdf5':'#f3ddaa',x+1+(j%per)*4,y+1+Math.floor(j/per)*4,3,3);};
 g.imageSmoothingEnabled=false;hole(20,10,92,12,b[15],15);for(let i=0;i<7;i++){hole(9+i*17,29,13,17,b[14-i],14-i);hole(9+i*17,54,13,17,b[i],i,glow?'#ffd257':'');}hole(20,78,92,12,b[7],7,glow?'#ffd257':'');};
const run=(b0,i)=>{const r=sow(b0,0,i);return(g,t)=>{const k=Math.floor(t/.32)-2;tabla(g,k<0?b0:r.steps[Math.min(k%(r.steps.length+6),r.steps.length-1)][0],k<0?i:r.steps[Math.min(k%(r.steps.length+6),r.steps.length-1)][1]);};};
const some=o=>{const b=Array(16).fill(0);for(const k in o)b[k]=o[k];return b;};
const fish=o=>(g,t)=>pond(g,{T:t,mode:'wait',...(typeof o==='function'?o(t):o)});
const can=o=>(g,t)=>court(g,{T:t,a:Math.sin(t*1.3)*.72,fly:null,hit:null,cx:66,cheer:false,...(o?o(t):{})});
export const TURO={
 bayo:{who:'lola',n:'Pagbabayo',e:'pounding rice',q:'[Marunong ka bang magbayo?]',en:'Do you know how to pound rice?',h:A.BH,pages:[
  ['What is it?','Palay comes in a hard husk. Before there were rice mills, families pounded it loose in a lusong, a big wooden bowl. Two people take turns, in a rhythm.',(g,t)=>{const q=t%2;A.bayuhan(g,Math.min(1,Math.abs(q-.5)*3),Math.min(1,Math.abs(q-1.5)*3),q>.5?Math.max(0,1-(q-.5)*3):0,{});}],
  ['Watch the shapes','Shapes slide along the top toward an outline: bilog (circle), parisukat (square), tatsulok (triangle). Just watch them come.',(g,t)=>{const q=t%2.2;A.bayuhan(g,1,1,0,{list:[{d:1.9-q*.7,k:0},{d:3-q*.7,k:2}]});}],
  ['Swipe down when it fits','Swipe your finger down, anywhere on the screen, the moment a shape sits inside its outline. It turns green when it fits. Watch out: now and then a shape comes that is not the shape of the outline. That one is a trick. Do not swipe, let it pass. Lola says Hintay (wait), then Bayo! (pound!). A fast swipe is a strong pound. The beat and the shapes are new every time: steady ones, quick ones, and now and then a long breath. Lola counts in Tagalog. Twelve pounds, and you get stronger for good.',(g,t)=>{const q=t%2.2;A.bayuhan(g,Math.min(1,Math.abs(q-1.5)*4),1,q>1.5?Math.max(0,1-(q-1.5)*2):0,{list:q<1.5?[{d:1.5-q,k:1}]:[],flash:q>1.5?[2,q-1.5,1]:null});}]]},
 kusina:{who:'lola',n:'Pagluluto',e:'cooking with your hands',q:'[Marunong ka bang magluto?]',en:'Do you know how to cook?',w:KW,h:KH,last:'Cook it',pages:[
  ['What is it?','Every dish has three or four steps, and you do each one with your finger. You crack, slice, squeeze, pour and stir, just like at a real kalan.',demo(HAKBANG.sinigang[0])],
  ['Follow the white hand','At each step a white hand shows you the move. Lola says it in Tagalog, with English under it.',demo(HAKBANG.adobo[2])],
  ['Take your time','Most steps wait for you, but what you flip keeps browning: swipe up on the green. You cannot ruin a dish. Careful hands give more stars.',demo(HAKBANG.pitlog[0])]]},
 isda:{who:'dong',n:'Pangingisda',e:'fishing',q:'[Marunong ka bang mangisda?]',en:'Do you know how to fish?',h:104,pages:[
  ['What is it?','Catch your dinner from the pier: tilapia, bangus (milkfish), even a river prawn. Other fish come out in the morning, at night and in the rain.',fish({mode:'ready'})],
  ['Cast, then wait','Swipe your finger up, anywhere on the screen, to cast the line, like throwing it out. The red float sits on the water. Do nothing yet.',fish({mode:'wait'})],
  ['Pull when it goes under','When a fish bites, the float goes under and you see a yellow mark. Now swipe up to pull: Hila! Careful: sometimes the float only twitches. That is a nibble, and Kuya Dong says Hindi pa (not yet). Wait for it to go all the way under.',fish(t=>({mode:t%3<1.2?'wait':'bite'}))],
  ['Finger down to lift, off to drop','The fish swims up and down. Keep your finger on the screen and your green box rises; lift it off and it sinks. Keep the fish inside the box and the bar on the right fills up. Every fish swims its own way.',fish(t=>{const f=.5+.3*Math.sin(t*1.3),z=Math.min(.6,Math.max(0,f-.16+.12*Math.sin(t*2.2)));return{mode:'reel',q:{z,box:.4,f,m:Math.min(.95,(t%8)/8+.1),in:f>=z&&f<=z+.4}};})]]},
 preso:{who:'totoy',name:'Totoy',n:'Tumbang preso',e:'knock down the can',q:'[Alam mo ba ang tumbang preso?]',en:'Do you know tumbang preso?',kid:true,h:100,pages:[
  ['What is it?','Filipino kids play this in the street with a lata (can) and their own tsinelas (slippers). Knock the can down with your slipper. Here it is just you and your aim.',can()],
  ['Find your aim','White dots show where your slipper will go. They swing side to side by themselves.',can()],
  ['Swipe up at the can','Swipe your finger up, anywhere on the screen, when the dots point at the can, like throwing your slipper. You get five throws, and the can moves each time. Totoy calls Bato! (throw!) when your aim is good. Now and then the wind turns the dots back: stay awake.',can(t=>{const q=t%3;return q<1.2?{a:Math.sin((1.2-q)*1.6)*.6}:{a:0,fly:Math.min(1,(q-1.2)*2.4),hit:q>1.62?q-1.62:null,cheer:q>1.62};})]]},
 bola:{who:'rey',n:'Liga',e:'basketball free throws',q:'[Marunong ka bang mag-basketbol?]',en:'Do you know how to play basketball?',h:100,pages:[
  ['What is it?','Every barangay has a court, and every court has a liga. You get five free throws for your team.',(g,t)=>hagis(g,{e:104,fly:null,good:false,T:t})],
  ['Watch the dots','White dots show where the ball will go. They reach out and come back by themselves.',(g,t)=>hagis(g,{e:93+Math.sin(t*1.2)*31,fly:null,good:false,T:t})],
  ['Shoot','Swipe your finger up, anywhere on the screen, when the last dot, the gold one, is in the ring, like a real shot. A miss costs nothing. The Kapitan calls Tira! (shoot!) when it lines up. Now and then the wind turns the dots back: stay awake.',(g,t)=>{const q=t%3.4;hagis(g,q<1.2?{e:104-(1.2-q)*30,fly:null,good:false,T:t}:{e:104,fly:(q-1.2)*1.5,good:true,T:t});}]]},
 surf:{who:'kai',n:'Surf',e:'ride the waves',q:'[Marunong ka bang mag-surf?]',en:'Do you know how to surf?',kid:true,w:156,h:204,tawag:(i,t)=>i===1?['Taas!','Gitna!','Baba!'][(t/1.6|0)%3]:i===2?(t%4<2?'Kaliwa!':'Kanan!'):'',pages:[
  ['What is it?','You ride the face of a wave while it curls behind you. Up near the lip, down at the foot, and Kai shouts from the sandbar where to go.',(g,t)=>alonan(g,{T:t,y:128+Math.sin(t*1.4)*30,ty:128+Math.sin(t*1.4+.5)*30})],
  ['Listen to Kai','“Taas!” is up, “Gitna!” is middle, “Baba!” is down. Put your thumb on the pad under the picture (on a computer, press the mouse anywhere) and slide that way. The board moves the way your thumb moves, and a shell waits where Kai calls. Drop to the foot and swing back up: that is a bottom turn. Snap off the lip and come back down: that is a top turn.',(g,t)=>{const k=(t/1.6|0)%3,q=Math.min(1,t%1.6*3),was=PUWESTO[(k+2)%3][1],y=was+(PUWESTO[k][1]-was)*q;alonan(g,{T:t,call:k,ilaw:true,y,ty:PUWESTO[k][1],rows:[{k,p:Math.min(1,t%1.6/1.5),s:0}]});}],
  ['“Kaliwa!” and “Kanan!”','“Kaliwa!” is left: a cutback. You turn back toward the curl to slow down. “Kanan!” is right: the curl is closing in, so race ahead of it. If you miss, you only wobble.',(g,t)=>{const q=t%4,k=q<2?3:4,p=Math.min(1,q%2/1.6),was=PUWESTO[7-k][0],x=was+(PUWESTO[k][0]-was)*Math.min(1,q%2*1.2);alonan(g,{T:t,call:k,x,tx:PUWESTO[k][0],curl:k===4?p:0,rows:[{k,p,s:0}]});}]]},
 sungka:{who:'andres',n:'Sungka',e:'the shell game',q:'[Marunong ka bang magsungka?]',en:'Do you know how to play sungka?',h:100,last:'Play with help',pages:[
  ['What is it?','An old Filipino board game for two, played with shells. Whoever collects more shells wins. There is no clock, so take your time. Sometimes you start, sometimes Lolo does.',g=>tabla(g,board(),-1)],
  ['Your side','The seven small houses in the lower row are yours. The long one at the bottom is your bahay, your home. Every shell in it is one point.',g=>tabla(g,board(),-1,true)],
  ['Drop the shells','Tap one of your houses. Its shells drop one by one to the right and around the board. You skip Lolo\u2019s bahay.',run(some({4:5,10:2,12:1,2:3}),4)],
  ['Land at home, go again','If your last shell lands in your bahay, you get another turn. That is the best trick in the game.',run(some({5:2,1:3,12:4,9:2}),5)],
  ['Keep going','If your last shell lands in a house that has shells, you pick them all up and keep dropping.',run(some({1:2,3:2,5:0,12:3,10:2}),1)],
  ['Catch','If your last shell lands in an empty house on your side, you catch the shells across from it. Anywhere else empty, your turn ends.',run(some({1:2,11:5,9:2,5:1}),1)]]}};
export const lessons=({h,pic,btn,panel,close,after})=>({
 // ask once, then play(how): 'learn' starts with practice, 'ready' goes straight in
 alamin(id,play){
  const L=TURO[id],yes=()=>{st.S.alam[id]=1;play('ready');};
  this.speak({who:L.who,name:L.name,text:L.q,en:L.en,note:h('p.note',{},L.n+': '+L.e),reps:[
   {t:L.kid?'Hindi pa. Turuan mo ako!':'Hindi pa po. Turuan ninyo ako!',en:'not yet, teach me',plain:true,go:()=>this.turo(id,()=>play('learn'))},
   {t:L.kid?'Oo, alam ko!':'Opo, alam ko po!',en:'yes, I know it',plain:true,go:yes}]});
 },
 turo(id,then,back){
  const L=TURO[id]||{w:132,h:100,...ARAL[id]},cv=h('canvas',{width:L.w||132,height:L.h,role:'img','aria-label':L.e}),g=lona(cv),a=h('h3',{},''),b=h('p.res',{role:'status'},''),num=h('span',{},''),prev=btn('Back',()=>turn(-1),'plain'),next=btn('Next',()=>turn(1));
  const tag=L.tawag&&h('b.tawag',{'aria-hidden':'true',hidden:true},'');let i=0,t0=0,raf=0,bad=false;const N_=L.pages.length,off=()=>cancelAnimationFrame(raf);
  const show=()=>{isulat(a,L.pages[i][0]);isulat(b,L.pages[i][1]);num.textContent=(i+1)+' of '+N_;t0=performance.now();next.textContent=i<N_-1?'Next':back?'Got it':L.last||'Practice';prev.textContent=i?'Back':'Not now';};
  const turn=d=>{i+=d;if(i<0){off();close();return back?back():after();}if(i>=N_){off();close();return back?back():then();}show();};
  const tick=n=>{raf=requestAnimationFrame(tick);if(!cv.isConnected&&bad)return off();bad=true;g.clearRect(0,0,cv.width,L.h);const q=Math.max(0,(n-t0)/1000);L.pages[i][2](g,q);if(tag){const w=L.tawag(i,q);if(tag.textContent!==w){tag.textContent=w;tag.hidden=!w;tag.classList.toggle('talon',i===2);}}};
  panel(L.n+': '+L.e,h('div.cooking.laro.turo',{},tag?h('div.dagatan',{},cv,tag):cv,h('div',{},a,b)),{small:true,locked:true,x:true,onclose:()=>{off();close();after();},side:num,foot:[prev,next]});show();raf=requestAnimationFrame(tick);
 },
 // all the lessons in one list, from the main menu
 mgaLaro(){const list=()=>this.mgaLaro();panel('Mga laro: mini games',[h('p.note',{},'Tap one to see what it is and how it goes.'),h('div.menu',{},Object.keys(TURO).map(k=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>this.turo(k,null,list)},h('span',{},TURO[k].n),h('small',{},TURO[k].e))))],{small:true,onclose:()=>{close();after();}});}
});
