// "Do you know this game?" Every mini game asks once. If not, someone explains what it is and how it goes,
// one picture at a time, then you practice for free. "Paano?" in each game brings the lesson back.
import*as A from'./art.js';
import*as st from'./state.js';
import{DISH}from'./data.js';
import{hagis}from'./gusali.js';
import{pond,court,board,sow}from'./laro.js';
const{R,O,N}=A;
const tri=(t,d)=>{const q=t/d%2;return q<1?q:2-q;};
// the sungka board, small: his bahay on top, his seven houses, your seven, your bahay at the bottom
const tabla=(g,b,hot,glow)=>{R(g,'#86cf5a',0,0,132,100);R(g,'#2b1a12',3,4,126,92);R(g,'#8a5a35',5,6,122,88);R(g,'#a87245',5,6,122,2);
 const hole=(x,y,w,h,n,i,c)=>{R(g,i===hot?'#ffd257':c||'#4a2d1a',x-1,y-1,w+2,h+2);R(g,'#5f3b20',x,y,w,h);const per=Math.floor(w/4);for(let j=0;j<Math.min(n,per*Math.floor(h/4));j++)R(g,j%3?'#fffdf5':'#f3ddaa',x+1+(j%per)*4,y+1+Math.floor(j/per)*4,3,3);};
 g.imageSmoothingEnabled=false;hole(20,10,92,12,b[15],15);for(let i=0;i<7;i++){hole(9+i*17,29,13,17,b[14-i],14-i);hole(9+i*17,54,13,17,b[i],i,glow?'#ffd257':'');}hole(20,78,92,12,b[7],7,glow?'#ffd257':'');};
const run=(b0,i)=>{const r=sow(b0,0,i);return(g,t)=>{const k=Math.floor(t/.32)-2;tabla(g,k<0?b0:r.steps[Math.min(k%(r.steps.length+6),r.steps.length-1)][0],k<0?i:r.steps[Math.min(k%(r.steps.length+6),r.steps.length-1)][1]);};};
const some=o=>{const b=Array(16).fill(0);for(const k in o)b[k]=o[k];return b;};
// the cooking bar
const kalan=(stop)=>(g,t)=>{R(g,'#c79a5a',0,0,132,100);for(let y=0;y<100;y+=12)R(g,'#b98955',0,y,132,1);const p=A.plate('adobo');g.imageSmoothingEnabled=false;g.drawImage(p,Math.round(66-p.width),18,p.width*2,p.height*2);
 R(g,'#2b1a12',10,70,112,14);R(g,'#fffdf5',12,72,108,10);R(g,'#7cc455',52,72,34,10);R(g,'#ffd257',68,72,2,10);const q=stop&&t%3.2>1.35?(69-12)/108:tri(stop?t%3.2:t,stop?2.55:1.6);R(g,'#2b1a12',11+q*106,67,4,20);R(g,'#e5503f',12+q*106,68,2,18);if(stop&&t%3.2>1.35)for(let i=0;i<6;i++)R(g,'#fff',54+i*6,62-Math.abs(Math.sin(t*6+i))*5,2,2);};
const fish=o=>(g,t)=>pond(g,{T:t,mode:'wait',prog:0,tens:0,...(typeof o==='function'?o(t):o)});
const can=o=>(g,t)=>court(g,{T:t,a:Math.sin(t*1.3)*.72,fly:null,hit:null,cx:66,cheer:false,...(o?o(t):{})});
export const TURO={
 bayo:{who:'lola',n:'Pagbabayo',e:'pounding rice',q:'[Marunong ka bang magbayo?]',en:'Do you know how to pound rice?',h:84,pages:[
  ['What is it?','Palay comes in a hard husk. Before there were rice mills, families pounded it loose in a lusong, a big wooden bowl. Two people take turns, in a rhythm.',(g,t)=>{const q=t%2;A.bayo(g,Math.min(1,Math.abs(q-.5)*3),Math.min(1,Math.abs(q-1.5)*3),null,q>.5?Math.max(0,1-(q-.5)*3):0);}],
  ['Watch the ring','A gold ring shrinks toward the lusong. Just wait for it.',(g,t)=>A.bayo(g,1,1,Math.max(.25,1.3-t%2.2*.6),0)],
  ['Tap when it touches','Tap the moment the ring touches the lusong. Then Lola pounds, and it is your turn again. Ten times, and you get stronger for good.',(g,t)=>{const q=t%2.2;A.bayo(g,Math.min(1,Math.abs(q-1.5)*4),1,q<1.5?1.3-q*.87:null,q>1.5?Math.max(0,1-(q-1.5)*2):0);}]]},
 luto:{who:'lola',n:'Pagluluto',e:'cooking',q:'[Marunong ka bang magluto?]',en:'Do you know how to cook?',h:100,pages:[
  ['What is it?','Good cooking is good timing. Every dish has three steps, and you stop each one at the right moment.',kalan(false)],
  ['Stop in the green','A marker slides side to side. Tap Stop when it is in the green part. The gold line in the middle is perfect.',kalan(true)],
  ['More stars','You cannot burn the dish. Better timing gives more stars, and more stars means more lakas and a better price.',(g,t)=>{kalan(true)(g,1.5+t%1.6);}]]},
 isda:{who:'dong',n:'Pangingisda',e:'fishing',q:'[Marunong ka bang mangisda?]',en:'Do you know how to fish?',h:104,pages:[
  ['What is it?','Catch your dinner from the pier: tilapia, bangus (milkfish), even a river prawn. Other fish come out in the morning, at night and in the rain.',fish({mode:'ready'})],
  ['Cast, then wait','Tap Ihagis to cast the line. The red float sits on the water. Do nothing yet.',fish({mode:'wait'})],
  ['Pull when it goes under','When a fish bites, the float goes under and you see a yellow mark. Now tap Hila!',fish(t=>({mode:t%3<1.2?'wait':'bite'}))],
  ['Hold, and let go','Hold the button to pull the fish in. The green bar fills up. When the lower bar turns red, let go for a moment, or the line snaps.',fish(t=>{const q=t%2.4,u=q<1.5?q/1.5:1-(q-1.5)/.9;return{mode:'reel',prog:Math.min(.95,(t%9.6)/9.6+u*.04),tens:u*.88};})]]},
 preso:{who:'totoy',name:'Totoy',n:'Tumbang preso',e:'knock down the can',q:'[Alam mo ba ang tumbang preso?]',en:'Do you know tumbang preso?',kid:true,h:100,pages:[
  ['What is it?','Filipino kids play this in the street with a lata (can) and their own tsinelas (slippers). Knock the can down with your slipper. Here it is just you and your aim.',can()],
  ['Find your aim','White dots show where your slipper will go. They swing side to side by themselves.',can()],
  ['Tap at the can','Tap Throw when the dots point at the can. You get five throws, and the can moves each time.',can(t=>{const q=t%3;return q<1.2?{a:Math.sin((1.2-q)*1.6)*.6}:{a:0,fly:Math.min(1,(q-1.2)*2.4),hit:q>1.62?q-1.62:null,cheer:q>1.62};})]]},
 bola:{who:'rey',n:'Liga',e:'basketball free throws',q:'[Marunong ka bang mag-basketbol?]',en:'Do you know how to play basketball?',h:100,pages:[
  ['What is it?','Every barangay has a court, and every court has a liga. You get five free throws for your team.',(g,t)=>hagis(g,{e:104,fly:null,good:false,T:t})],
  ['Watch the dots','White dots show where the ball will go. They reach out and come back by themselves.',(g,t)=>hagis(g,{e:93+Math.sin(t*1.2)*31,fly:null,good:false,T:t})],
  ['Shoot','Tap Shoot when the last dot, the gold one, is in the ring. A miss costs nothing.',(g,t)=>{const q=t%3.4;hagis(g,q<1.2?{e:104-(1.2-q)*30,fly:null,good:false,T:t}:{e:104,fly:(q-1.2)*1.5,good:true,T:t});}]]},
 sungka:{who:'andres',n:'Sungka',e:'the shell game',q:'[Marunong ka bang magsungka?]',en:'Do you know how to play sungka?',h:100,last:'Play with help',pages:[
  ['What is it?','An old Filipino board game for two, played with shells. Whoever collects more shells wins. There is no clock, so take your time.',g=>tabla(g,board(),-1)],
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
  const L=TURO[id],cv=h('canvas',{width:132,height:L.h,role:'img','aria-label':L.e}),g=cv.getContext('2d'),a=h('h3',{},''),b=h('p.res',{role:'status'},''),num=h('span',{},''),prev=btn('Back',()=>turn(-1),'plain'),next=btn('Next',()=>turn(1));
  let i=0,t0=0,raf=0,bad=false;const N_=L.pages.length,off=()=>cancelAnimationFrame(raf);
  const show=()=>{[a.textContent,b.textContent]=L.pages[i];num.textContent=(i+1)+' of '+N_;t0=performance.now();next.textContent=i<N_-1?'Next':back?'Got it':L.last||'Practice';prev.textContent=i?'Back':'Not now';};
  const turn=d=>{i+=d;if(i<0){off();close();return back?back():after();}if(i>=N_){off();close();return back?back():then();}show();};
  const tick=n=>{raf=requestAnimationFrame(tick);if(!cv.isConnected&&bad)return off();bad=true;g.clearRect(0,0,132,L.h);L.pages[i][2](g,Math.max(0,(n-t0)/1000));};
  panel(L.n+': '+L.e,h('div.cooking.laro.turo',{},cv,h('div',{},a,b)),{small:true,locked:true,side:num,foot:[prev,next]});show();raf=requestAnimationFrame(tick);
 },
 // all the lessons in one list, from the main menu
 mgaLaro(){const list=()=>this.mgaLaro();panel('Mga laro: mini games',[h('p.note',{},'Tap one to see what it is and how it goes.'),h('div.menu',{},Object.keys(TURO).map(k=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>this.turo(k,null,list)},h('span',{},TURO[k].n),h('small',{},TURO[k].e))))],{small:true,onclose:()=>this.menu()});}
});
