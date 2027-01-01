// Lola's guide: the first steps on the farm, one at a time with an arrow, and short picture lessons to open any time.
import{R,O,L,N}from'./art.js';import{A,PINTA}from'./pintamenu.js';import{damuhan}from'./pintalaro.js';import{MAPA}from'./pinta.js';import{PA}from'./pintabukid.js';
import*as st from'./state.js';
import{MAPS}from'./maps.js';
import{ui}from'./ui.js';
import{sfx}from'./audio.js';
const TAU=Math.PI*2;
// ---- the first steps. k = what is counted, n = how many, tool = the one you need, at = where the arrow points
const lapit=(s,ok,up=0)=>{let b=null,bd=1e9;const g=st.S.grid;for(const k in g){if(!ok(g[k]))continue;const[x,y]=k.split(',').map(Number),d=Math.hypot(x*16+8-s.p.x,y*16+8-s.p.y);if(d<bd){bd=d;b=[x*16+8,y*16-up,y*16+8];}}return b;},
 lugar=(id,up)=>{const q=MAPS.farm.spots.find(a=>a.id===id).hit;return[(q[0]+q[2]+1)*8,q[1]*16-up,(q[1]+q[3]+1)*8];},
 damo=s=>{const X=s.p.x/16|0,Y=s.p.y/16|0;let b=null,bd=99;for(let y=Y-9;y<Y+10;y++)for(let x=X-9;x<X+10;x++){const d=Math.hypot(x-X,y-Y);if(d>1.5&&d<bd&&st.diggable(x,y)&&!st.S.grid[x+','+y]){bd=d;b=[x*16+8,y*16,y*16+8];}}return b;};
export const HAKBANG=[
 {k:'pick',n:3,tool:'kamay',t:'Kamay: pick the ripe kangkong',s:'Tap [Kamay,] the hand, at the bottom. Then tap the 3 ripe [kangkong] by the arrow.',at:s=>lapit(s,st.ripe,8)},
 {k:'plant',n:3,tool:'binhi',t:'Binhi: plant 3 seeds',s:'[Binhi] are seeds. The picture on each packet shows what will grow. Tap [Binhi,] choose a packet, then tap 3 tiles of empty soil.',at:s=>lapit(s,o=>o.t==='soil'&&!o.k),una:()=>{if(!st.seedList().some(k=>k!=='patubig'))st.add('s_kangkong',3);}},
 {k:'water',n:3,tool:'tubig',t:'Tubig: water 3 plants',s:'Plants drink once a day. Tap [Tubig,] the water, then tap 3 plants. Wet soil turns dark.',at:s=>lapit(s,o=>o.k&&!o.wet&&!st.ripe(o),4)},
 {k:'dig',n:3,tool:'asarol',t:'Asarol: dig 3 tiles',s:'Do you want more room for plants? Tap [Asarol,] the hoe, then tap the grass 3 times. One tap digs one tile.',at:damo},
 {k:'clear',n:5,tool:'itak',t:'Itak: clear 5 things',s:'The farm grew wild. Tap [Itak,] the big knife, then clear 5 weeds, stones or stumps. You keep the wood and the stone.',at:s=>lapit(s,o=>/weed|rock|stump/.test(o.t),4)},
 {k:'bili',n:1,tool:'kamay',t:'Buy seeds from Aling Nena',s:'When your [binhi] run out, Aling Nena sells more. Her store has the red and white roof. Follow the arrow, tap the store, and buy one packet.',at:()=>lugar('store',6),una:()=>{if(st.S.gold<40)st.S.gold+=40;}},
 {k:'sold',n:1,tool:'kamay',t:'Sell something at the crate',s:'Now we earn some pesos. Here are 3 [kamatis] from my basket. Tap the crate by the house and sell one. It takes almost anything.',at:()=>lugar('crate',14),una:()=>{st.add('kamatis',3);ui.kuha('kamatis',3);}}];
const ilan=q=>Math.min(q.n,st.S.stat[q.k]||0);
// ---- small pictures for the lessons, 132 x 100
const W_=132,H_=100,bg=g=>{if(PINTA)return damuhan(g);R(g,'#86cf5a',0,0,W_,H_);for(let i=0;i<26;i++)R(g,i%3?'#6dbb49':'#a5e070',N(i,3)*W_,N(i,7)*H_,1,3);},
 put=(g,im,x,y,s=1)=>{g.imageSmoothingEnabled=false;const w=im.width*s,h=im.height*s;g.drawImage(im,Math.round(x-w/2),Math.round(y-h),w,h);},
 lupa=(g,x,y,wet)=>{R(g,wet?'#7d4c2b':'#a86f42',x,y,24,20);R(g,wet?'#64391f':'#8a5632',x,y+5,24,1);R(g,wet?'#64391f':'#8a5632',x,y+12,24,1);R(g,wet?'#925c36':'#c08a58',x,y+1,24,1);},
 tap=(g,x,y,q)=>{if(q>0&&q<1){g.globalAlpha=1-q;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(x,y,4+q*12,0,TAU);g.stroke();g.globalAlpha=1;}},
 X=[18,54,90],wave=(t,f)=>{const i=(t/1.1|0)%4;for(let j=0;j<3;j++)f(j,j<i||(j===i&&t%1.1>.45),j===i,(t%1.1-.45)/.5);};
const me=(d,fr=0,p='')=>A.person(A.WHO.me,d,fr,p),ako=(g,x,y,t,d='d')=>put(g,me(d,[1,0,3,2][(t*6|0)%4]),x,y);
const hilera=(g,t,icon,before,after)=>{bg(g);wave(t,(j,done,now,q)=>{(done?after:before)(g,X[j],56);if(now){put(g,A.icon(icon),X[j]+12,48+(done?3:0),1.6);tap(g,X[j]+12,64,q);}});};
const halaman=(k,s,wet)=>(g,x,y)=>{lupa(g,x,y,wet);put(g,A.cropArt(k,s),x+12,y+16,1.2);};
export const ARAL={
tanim:{n:'Pagtatanim',e:'growing food',pages:[
 ['1. Dig','Tap Asarol (hoe), then tap the grass. One tap digs one tile of soil.',(g,t)=>hilera(g,t,'asarol',()=>{},(g,x,y)=>lupa(g,x,y))],
 ['2. Plant','Tap Binhi (seeds), choose a packet, then tap the soil.',(g,t)=>hilera(g,t,'s_kamatis',(g,x,y)=>lupa(g,x,y),halaman('kamatis',0))],
 ['3. Water','Tap Tubig (water), then tap every plant once a day. Wet soil is dark. Blue corners mean a plant is thirsty.',(g,t)=>hilera(g,t,'regadera',halaman('kamatis',1),halaman('kamatis',1,true))],
 ['4. Sleep','Plants you watered grow while you sleep. Most take 2 to 5 days. A dry plant just waits for you.',(g,t)=>{const q=t/1.6%4,i=q|0,gabi=q%1>.62;bg(g);for(let j=0;j<3;j++)halaman('kamatis',i,!gabi)(g,X[j],60);if(gabi){R(g,'rgba(24,28,92,.5)',0,0,W_,H_);O(g,'#fff3c4',106,18,8,8);}else O(g,'#ffd257',106,18,8,8);}],
 ['5. Pick','When it is ripe, tap Kamay (hand), then the plant. Kangkong, kamatis, talong and sitaw grow back, so leave them in the soil.',(g,t)=>{bg(g);wave(t,(j,done,now,q)=>{halaman('kamatis',done?2:3,true)(g,X[j],60);if(now&&done)put(g,A.icon('kamatis'),X[j]+12,52-q*22,1.6);if(now)tap(g,X[j]+12,66,q);});}]]},
binhi:{n:'Binhi',e:'where to get seeds',pages:[
 ['Aling Nena’s store','Her store is on your farm, by the road. Look for the red and white roof. Tap it, then look under Binhi.',(g,t)=>{bg(g);R(g,'#f0cf96',0,78,W_,14);put(g,A.STALL(),84,82,1.2);put(g,A.person(A.WHO.nena,'d'),84,62);put(g,A.STALL(),84,82,1.2);ako(g,10+Math.min(1,t%4/2)*28,92,t%4<2?t:0,'r');}],
 ['Read the packet','The picture on the packet is what grows from it. In the store you also see how many days it takes.',(g,t)=>{bg(g);['s_kamatis','s_talong','s_sitaw'].forEach((k,j)=>put(g,A.icon(k),24+j*42,70+Math.round(Math.sin(t*2+j)*2),1.6));}],
 ['Seeds have a season','Aling Nena sells what grows this month. A gray packet in your hand has to wait for its own months, until you have a punlaan.',(g,t)=>{bg(g);const i=(t/1.6|0)%3;['s_kamatis','s_talong','s_gabi'].forEach((k,j)=>{if(j!==i)g.globalAlpha=.4;put(g,A.icon(k),24+j*42,j===i?66:72,1.6);g.globalAlpha=1;});}],
 ['Free seeds','Lola gives you 3 seeds when you finish what she asks. Guests and friends bring some too.',(g,t)=>{bg(g);put(g,A.person(A.WHO.lola,'r'),34,84,1.6);put(g,me('l'),100,84,1.6);const q=Math.min(1,t%2.6/1.2);put(g,A.icon('s_kangkong'),50+q*34,56-Math.sin(q*3.14)*12);}]]},
pera:{n:'Pera',e:'earning pesos',pages:[
 ['The crate','Tap the crate by the house to sell what you grow and gather, at any hour. It does not take cooked food.',(g,t)=>{bg(g);put(g,A.OBJ('crate'),88,82,2.4);ako(g,34,84,0,'r');const q=t%1.8;if(q<1)put(g,A.icon('kamatis'),44+q*42,60-Math.sin(q*3.14)*20,1.4);}],
 ['Your tindahan','Cooked food is for people. Cook 5 times and Mang Isko can build you a tindahan at the house, for ₱300 and 10 kahoy: neighbors buy your dishes at their star price.',(g,t)=>{bg(g);put(g,A.icon('kamatis'),22,60,1.6);put(g,A.icon('itlog'),22,86,1.6);L(g,'#4a2c17',44,60,62,60,3);L(g,'#4a2c17',57,54,63,60,3);L(g,'#4a2c17',57,66,63,60,3);put(g,A.plate('torta'),98,78+Math.round(Math.sin(t*3)*2),1.8);}],
 ['The palengke','Ride Kuya Dong’s jeepney to the bayan. The sellers in the market buy too, and each one likes different things.',(g,t)=>{bg(g);R(g,'#9a9488',0,70,W_,22);put(g,A.person(A.WHO.puring,'d'),34,64);put(g,A.person(A.WHO.ben,'d'),66,64);put(g,A.person(A.WHO.tonyo,'d'),98,64);['talong','bangus','baboy'].forEach((k,j)=>put(g,A.icon(k),34+j*32,90+(j===(t|0)%3?-3:0),1.2));}]]},
lakas:{n:'Lakas',e:'your energy',pages:[
 ['The green bar','Work uses lakas. The bar is at the top, under the clock. When it is empty you walk slowly, and later you faint.',(g,t)=>{bg(g);ako(g,66,88,t);const q=1-t%4/4;R(g,'#2b1a12',26,16,80,12);R(g,'#f7e6bd',28,18,76,8);R(g,q<.25?'#e5503f':'#3f8f3a',28,18,76*q,8);}],
 ['Fill it up','Eat from your bayong, rest in the duyan (hammock), or wash your face at the poso (pump). Sleep fills it best.',(g,t)=>{bg(g);const i=(t/1.5|0)%3;if(i===0){put(g,me('d'),46,84,1.5);put(g,A.plate('adobo'),94,74,1.6);}else if(i===1)put(g,A.DUYAN(true),66,86,1.5);else{put(g,A.OBJ('poso'),86,84,1.6);put(g,me('r'),44,84,1.5);}}]]},
linis:{n:'Paglilinis',e:'clearing the land',pages:[
 ['Use the Itak','Tap Itak (farm knife), then weeds, stumps and stones. They turn into kahoy (wood) and bato (stone) for building.',(g,t)=>{bg(g);const ob=['weed','stump','rock'];wave(t,(j,done,now,q)=>{if(!done)put(g,A.OBJ(ob[j]),X[j]+12,78,1.5);else if(j)put(g,A.icon(j>1?'bato':'kahoy'),X[j]+12,76,1.5);if(now){put(g,A.icon('itak'),X[j]+20,52+(done?4:0),1.5);tap(g,X[j]+12,68,q);}});}]]},
bahay:{n:'Sa bahay',e:'cooking, guests and sleep',pages:[
 ['Cook','Tap the door to go in, then tap the kalan (stove). Every dish shows what it needs. Cook rice first, it goes with everything.',(g,t)=>{bg(g);put(g,A.KALAN(),46,86,1.4);put(g,A.plate('sinigang'),102,74+Math.round(Math.sin(t*3)*2),1.6);}],
 ['Hapunan','Some evenings a neighbor comes for dinner, from 5 to 10 pm. Tap the table and serve. They bring gifts and stories.',(g,t)=>{bg(g);put(g,A.person(A.WHO.dong,'d'),44,58);put(g,A.person(A.WHO.liza,'d'),88,58);put(g,A.TABLE(),66,88,1.5);}],
 ['Sleep','Tap the bed to end the day. If you stay up until midnight, you fall asleep outside and wake up tired.',(g,t)=>{bg(g);put(g,A.BED(),66,88,1.6);for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;g.globalAlpha=1-q;R(g,'#fffdf5',84+q*16,46-q*30,5,1);R(g,'#fffdf5',86+q*16,48-q*30,1,1);R(g,'#fffdf5',84+q*16,50-q*30,5,1);g.globalAlpha=1;}}]]},
hayop:{n:'Mga hayop',e:'your animals',pages:[
 ['Love them every day','Tap an animal with Kamay to pet it, and feed it once a day. Each one has its own hearts and its own gift.',(g,t)=>{bg(g);put(g,A.HEN(t*3&1,true,1),34,80,1.6);put(g,A.HAYOP('aso',t*4&1,false),92,82,1.6);const y=34-Math.sin(t*3)*3;R(g,'#e5503f',30,y,4,4);R(g,'#e5503f',36,y,4,4);R(g,'#e5503f',31,y+4,8,2);R(g,'#e5503f',33,y+6,4,2);}],
 ['Feed the hens','Tap the coop to give darak. Fed hens lay eggs by morning.',(g,t)=>{bg(g);put(g,A.COOP(),48,84,1.1);put(g,A.HEN(t*3&1,true,0),100,84,1.5);put(g,A.OBJ('itlog'),116,90);}],
 ['Milk and wool','Aling Puring sells a kambing (goat) and a tupa (sheep). Feed them, and from 3 hearts they give gatas (milk) every day and lana (wool) every 2 days. Tap them with Kamay to collect it.',(g,t)=>{bg(g);put(g,A.HAYOP('kambing',t*3&1,false),34,84,1.5);put(g,A.HAYOP('tupa',t*3&1,true),98,84,1.5);const y=40-Math.sin(t*3)*3;put(g,A.icon('gatas'),34,y,1);put(g,A.icon('lana'),98,y,1);}],
 ['Ride the kalabaw','Pet her and bring kangkong. With 6 hearts you can ride her and plow a whole row.',(g,t)=>{bg(g);const x=t*26%190-30;put(g,A.KAL((t*6|0)%4,true),x,84,1.2);put(g,me('r'),x,64,1.2);}]]}};
export const gabay=({h,pic,btn,panel,close,after})=>({
 // after your first harvest: do you know how to farm?
 tanongGabay(){this.speak({who:'lola',text:'[Marunong ka bang magtanim?]',en:'Do you know how to grow plants?',note:h('p.note',{},'Lola can walk with you and show you each step.'+(st.puwedeIba()?' If you want a different farm, roll it before you plant: tap ☰, then Roll another.':'')),reps:[
  {t:'Hindi pa po. Turuan ninyo ako!',en:'not yet, teach me',plain:true,go:()=>this.simulaGabay()},
  {t:'Opo, alam ko po!',en:'yes, I know it',plain:true,go:()=>{st.S.gabay=0;st.S.salubong&=~4;this.scene.lolaGoes();after();this.toast('If you forget, tap ☰, then How to play.');}}]});},
 simulaGabay(){st.S.gabay=0;st.S.salubong&=~4;this.susunod();},
 // go to the next step that still has something to do. Steps you already did are skipped
 susunod(){
  const S=st.S,s=this.scene;if(S.salubong&4)return this.tanongGabay();let i=S.gabay;while(i<HAKBANG.length&&(ilan(HAKBANG[i])>=HAKBANG[i].n||(s.map==='farm'&&!HAKBANG[i].at(s))))i++;
  if(i>=HAKBANG.length){S.gabay=0;after();sfx('goal');return this.speak({who:'lola',text:st.malaya()?'[Ang galing mo, apo!] You know the farm now. The rest of the day is yours: look around, pick what is ripe. Kuya Dong comes for hapunan at 5 pm, and I will cook. After that, the bed.':'[Ang galing mo, apo!] You know the farm now. When you are tired, go home and tap the bed. What you watered grows while you sleep.',en:'You did so well, dear!',note:h('p.note',{},'Want to see it again? Ask Lola in the house, or tap ☰, then How to play.'),reps:[{t:'Salamat po, Lola!',en:'thank you, Lola',go:()=>{this.scene.lolaGoes();after();}}]});}
  S.gabay=i+1;HAKBANG[i].una?.();after();this.gabaySabi();},
 gabaySabi(){const q=HAKBANG[st.S.gabay-1];if(!q)return;this.speak({who:'lola',text:q.s,note:h('p.note',{},'Step '+st.S.gabay+' of '+HAKBANG.length),top:true,reps:[{t:'Opo, Lola!',en:'yes, Lola!',go:after},{t:'Kaya ko na po.',en:'I can do it alone now',plain:true,go:()=>{st.S.gabay=0;st.S.salubong&=~4;this.scene.lolaGoes();after();this.toast('If you forget, tap ☰, then How to play.');}}]});},
 gabayBanner(){const q=HAKBANG[st.S.gabay-1];return q?q.t+(q.n>1?'  '+ilan(q)+'/'+q.n:'')+' ›':'';},
 // the tool you need next glows until it is in your hand
 gabayIlaw(){const q=st.S.gabay&&this.scene?.map==='farm'&&!this.scene.sakayan&&HAKBANG[st.S.gabay-1],i=q&&q.tool!==this.tool()[0]?['kamay','asarol','binhi','tubig','itak'].indexOf(q.tool):-1;[...document.getElementById('belt').children].forEach((b,j)=>b.classList.toggle('dito',j===i));},
 // ---- the picture lessons
 aralan(back){const again=()=>this.aralan(back),S=st.S;
  panel('Turo ni Lola: lessons',[h('p.note',{},'Short lessons with pictures. Tap one.'),h('div.menu',{},S.gabay||S.goal>5||!S.intro||this.scene.map!=='farm'?null:btn('Show me on the farm',()=>{close();this.simulaGabay();}),...Object.keys(ARAL).map(k=>h('button.btn.plain.dalawa',{type:'button',onclick:()=>{sfx('tap');this.turo(k,null,again);}},h('span',{},ARAL[k].n),h('small',{},ARAL[k].e))),btn('Mga laro: mini games',()=>this.mgaLaro(),'plain'),btn('Everything, in words',()=>this.help(again),'plain'),btn('Pag-uwi: the arrival story',()=>this.pagdating(again),'plain'))],{small:true,onclose:()=>{close();after();}});}
});
// ---- on the farm: Lola walks with you, and an arrow shows the place
export const gabayan={
 gabayStep(dt,busy){
  const S=st.S;if(!S.gabay||this.map!=='farm'||st.visiting()||!S.intro)return;const p=this.p;
  if(!this.lola)this.lolaBy(p.x+26,p.y,'l');const l=this.lola,q=this.lo||(this.lo={});if(q.l!==l){q.l=l;q.x=l.x;q.y=l.y-1;q.t=0;q.to=null;}
  const d=Math.hypot(p.x-q.x,p.y-q.y);if(!q.to&&(d>64||d<13)){const c=[[28,4],[-28,4],[24,20],[-24,20],[0,30],[0,-30]].map(([a,b])=>[p.x+a,p.y+b]).filter(([x,y])=>this.free(x,y)&&!S.grid[Math.floor(x/16)+','+Math.floor((y-4)/16)]).sort((a,b)=>Math.hypot(a[0]-q.x,a[1]-q.y)-Math.hypot(b[0]-q.x,b[1]-q.y));if(c[0]&&(d>64||this.T%2<.1))q.to=c[0];}
  let fr=0;if(q.to){const x=q.to[0]-q.x,y=q.to[1]-q.y,m=Math.hypot(x,y),n=Math.min(m,(m>140?170:96)*dt);if(m<1)q.to=null;else{q.x+=x/m*n;q.y+=y/m*n;q.t+=dt*8;fr=[1,0,3,2][(q.t|0)%4];q.d=Math.abs(x)>Math.abs(y)?(x>0?'r':'l'):y>0?'d':'u';}}
  if(!q.to)q.d=Math.abs(p.x-q.x)>Math.abs(p.y-q.y)?(p.x>q.x?'r':'l'):p.y>q.y?'d':'u';
  l.setTexture(this.tex((MAPA[this.map]?PA:A).person(A.WHO.lola,q.d,fr))).setPosition(Math.round(q.x),Math.round(q.y)+1).setDepth(q.y);
  if((this.gT=(this.gT||0)-dt)<0){this.gT=.3;this.dito=HAKBANG[S.gabay-1]?.at(this);ui.gabayIlaw();
   const k=HAKBANG[S.gabay-1];if(!busy&&!this.act&&!this.cur&&!this.q.length&&!this.fade&&!this.hold&&!this.pend.length&&(!k||ilan(k)>=k.n||!this.dito)){sfx('good');ui.susunod();}}},
 // a tap on the arrow counts as a tap on the thing it points at, also when that is off the screen
 saPana(t){const a=this.pana,d=this.dito;if(!st.S.gabay||!a||!d||this.map!=='farm'||this.sakayan||Math.abs(t.wx-a[0])>13||Math.abs(t.wy-a[1])>14)return t;return{x:Math.floor(d[0]/16),y:Math.floor(d[2]/16),wx:d[0],wy:d[2]};},
 tapLola(t){const q=this.lo;if(!st.S.gabay||!this.lola||!q||Math.abs(t.wx-q.x)>11||t.wy>q.y+3||t.wy<q.y-33)return false;this.stop();sfx('tap');const[a,b]=st.S.utos?st.utosDone():[0,1];a>=b?ui.lola():ui.gabaySabi();return true;},
 gabayPaint(v,cx,cy,W,H){
  if(!st.S.gabay||!this.live||ui.busy()||this.fade||!['farm','house'].includes(this.map))return this.pana=null;const a=this.map==='house'?[MAPS.house.start[0],MAPS.house.start[1]+6]:this.dito;if(!a)return this.pana=null;
  const bob=Math.round(Math.sin(this.T*6)*2),m=22,x0=cx+m,x1=cx+W-m,y0=cy+H*.23,y1=cy+H*.8,on=a[0]>cx+6&&a[0]<cx+W-6&&a[1]>y0-10&&a[1]<y1+20;
  let x=a[0],y=a[1]-9+bob,dx=0,dy=1;if(!on){x=Math.max(x0,Math.min(x1,a[0]));y=Math.max(y0,Math.min(y1,a[1]));/* the arrow at the edge points from where it is to the place itself, not from where you stand: a place straight to the right reads as straight right */const X=a[0]-x,Y=(a[2]??a[1])-y,n=Math.hypot(X,Y)||1;dx=X/n;dy=Y/n;x+=dx*bob;y+=dy*bob;}
  this.pana=[x,y];
  if(v.makinis){/* painted: one soft gold arrow with a cream edge and a shadow, no dark line; the place itself glows while it is in view */
   const P=(f,s)=>[x+dx*f-dy*s,y+dy*f+dx*s],tri=(a,b,c)=>v.g.fillTriangle(a[0],a[1],b[0],b[1],c[0],c[1]),
    hugis=(c,k,oy)=>{v.fillStyle=c;y+=oy;tri(P(10+k*1.6,0),P(-.5-k,7.5+k),P(-.5-k,-7.5-k));tri(P(0,3+k),P(0,-3-k),P(-10,3+k));tri(P(0,-3-k),P(-10,3+k),P(-10,-3-k));const e=P(-10,0);v.g.fillCircle(e[0],e[1],3+k);y-=oy;};
   if(on){const q=.5+.5*Math.sin(this.T*6);v.fillStyle='rgba(255,232,150,'+(.2+.22*q).toFixed(2)+')';v.g.fillEllipse(a[0],(a[2]??a[1]+8),19+q*5,11+q*3);}
   hugis('rgba(59,37,48,.26)',1.4,1.6);hugis('#fff4d8',1.4,0);hugis('#eea736',0,0);v.fillStyle='#f8c860';tri(P(8,0),P(1,5),P(1,-1));return;}
  const ln=(c,a,b,e,f,w)=>L(v,c,a-w/2,b-w/2,e-w/2,f-w/2,w),tri=(c,s)=>{for(let i=0;i<=8+s;i++){const w=(8+s-i)*.95,qx=x+dx*(i-s*.4),qy=y+dy*(i-s*.4);ln(c,qx-dy*w,qy+dx*w,qx+dy*w,qy-dx*w,2);}ln(c,x-dx*(9+s/3),y-dy*(9+s/3),x,y,s?9:5);};tri('#2b1a12',3);tri('#ffd257',0);}
};
