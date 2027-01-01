// Mini games: pangingisda (fishing), tumbang preso (knock down the can) and sungka.
// Nothing here starts a clock before the player presses a button. Without p, a game first asks if you know it (turo.js);
// p is 'learn' for a free practice, or 'ready' to go straight in.
import{isulat}from'./titik.js';
import{A,PINTA,lona}from'./pintamenu.js';import*as PG5 from'./pintalaro.js';
import*as st from'./state.js';
import{ITEMS}from'./data.js';
import{ISDA}from'./pangarap.js';
import{sfx,sabiKusa}from'./audio.js';
import{tanghal,tagpo,LAKTAW,TIMBA,isdaSimula,isdaWakas,presoSimula,presoWakas,sungkaSimula,sungkaWakas}from'./bungad.js';
const{R,O,L,N}=A;
// ---- the fight on the line. The fish swims up and down a tall bar; you hold to lift your green box and let go to drop it.
// While the fish is inside the box the catch bar fills; outside, it drains. Full: you have it. Empty: it got away.
export const BOX=.32;
// version 108: every mini game is played with the hand, not a button. A swipe up is a throw, a cast or a pull. The swipe is measured from the lowest point, so moving down first is fine. One swipe for each touch
// version 109: in every mini game somebody calls the move in Tagalog, like Lola (Hintay, Bayo!) and Kai. sigaw(h) gives the line and a way to set it
export const sigaw=h=>{const el=h('p.res.sigaw',{},'');let was=null;return[el,(t,hot)=>{if(t!==was){was=t;isulat(el,t);sabiKusa(t);}el.style.color=hot?'#85300f':'';el.style.transform=hot?'scale(1.12)':'';}];};
// and every game has a trick now and then, like the wrong shapes in the pounding game. dalawa() picks the two throws of five that get one (never the first)
export const dalawa=()=>{const l=[1,2,3,4],a=l.splice(Math.random()*4|0,1)[0];return new Set([a,l[Math.random()*3|0]]);};
// version 127: a round is never the same twice.
// awit() makes one round of pounding: agwat = the seconds before each of the twelve beats, hugis = the shape of each beat, daya = the two trick shapes (before beat i, never the shape of its outline).
// As hard as the three songs of before: 5 to 7 quick gaps (never more than 3 in a row), 1 or 2 long breaths, the first gap steady, 14.5 to 16.5 seconds in all; every shape at least twice, never more than 3 in a row
export const awit=(r=Math.random)=>{const I=n=>Math.min(n-1,r()*n|0),halo=l=>{for(let i=l.length-1;i>0;i--){const j=I(i+1);[l[i],l[j]]=[l[j],l[i]];}return l;},sunod=(l,f)=>{let n=0,m=0;for(const x of l)m=Math.max(m,n=f(x)?n+1:0);return m;},n=12;
 let agwat=null,hugis=null;for(let k=0;k<400&&!agwat;k++){const b=5+I(3),h=1+I(2),l=halo([...Array(b).fill(1.05),...Array.from({length:h},()=>2.3+I(2)*.1),...Array.from({length:10-b-h},()=>[1.4,1.5,1.6,1.8][I(4)])]),a=[0,[1.5,1.6,1.8][I(3)],...l],s=a.reduce((x,y)=>x+y,0);
  const q=x=>x.filter(v=>v<1.2).length,dami=x=>x.reduce((u,v)=>u+v,0),l1=l.slice(0,5),l2=l.slice(5);
  // version 149: it gets livelier as it goes. The second half never has fewer quick beats than the first, and is never the slower half
  if(s>=14.5&&s<=16.5&&sunod(l,x=>x<1.2)<4&&sunod(l,x=>x>2.1)<2&&l.filter(x=>x>=1.5).length>1&&q(l2)>=q(l1)&&dami(l2)<=dami(l1))agwat=a;}
 for(let k=0;k<400&&!hugis;k++){const l=Array.from({length:n},()=>I(3));if([0,1,2].every(q=>l.filter(x=>x===q).length>1&&sunod(l,x=>x===q)<4))hugis=l;}
 agwat=agwat||[0,1.8,1.4,1.05,2.3,1.6,1.05,1.05,1.05,2.3,1.05,1.4];hugis=hugis||[0,2,1,0,1,2,2,0,1,0,2,1]; // only for a random source that is stuck
 const l=halo(agwat.map((x,i)=>i>1&&x>=1.5?i:0).filter(Boolean)).slice(0,2).sort((a,b)=>a-b);return{agwat,hugis,daya:l.map(i=>({i,k:(hugis[i]+1+I(2))%3}))};};
// tira() is one free throw: where the dots start (always below the ring) and how fast they swing, about a tenth more or less. The first of a round is a calm one
export const tira=(n,r=Math.random)=>({ph:n?-1.1+r()*1.7:-.7+r()*1.1,bilis:(1.15+n*.13)*(.9+r()*(n?.2:.1))});
// version 149: hagis() is one throw at the can, like tira(): the dots start at another point each time and swing about a tenth faster or slower. Later throws are quicker
// cx = where the can stands: the dots never start already pointing at it
export const hagis=(n,r=Math.random,cx=null)=>{let ph=0;for(let k=0;k<30;k++){ph=r()*6.283;if(cx==null||Math.abs(66+Math.tan(Math.sin(ph)*.72)*42-cx)>=14)break;}return{ph,bilis:(1.5+n*.14)*(.9+r()*.2)};};
// el = the picture of the game: once it is gone from the screen the listening stops by itself
export const kumpas=(f,el)=>{let k=null;const HABA=26,dati=document.documentElement.style.touchAction,
 baba=e=>{if(el&&!el.isConnected)return alis();if(e.target.closest?.('button'))return;k={id:e.pointerId,y:e.clientY,na:0};f('diin');},
 galaw=e=>{if(!k||e.pointerId!==k.id)return;if(e.clientY>k.y){k.y=e.clientY;return;}if(!k.na&&k.y-e.clientY>=HABA){k.na=1;f('taas');}},
 taas=e=>{if(k&&e.pointerId===k.id){k=null;f('bitaw');}},pigil=e=>{if(el&&!el.isConnected)return alis();if(e.cancelable)e.preventDefault();};
 addEventListener('pointerdown',baba,true);addEventListener('pointermove',galaw,true);addEventListener('pointerup',taas,true);addEventListener('pointercancel',taas,true);addEventListener('touchmove',pigil,{capture:true,passive:false});document.documentElement.style.touchAction='none';
 const alis=()=>{removeEventListener('pointerdown',baba,true);removeEventListener('pointermove',galaw,true);removeEventListener('pointerup',taas,true);removeEventListener('pointercancel',taas,true);removeEventListener('touchmove',pigil,{capture:true});document.documentElement.style.touchAction=dati;};return alis;};
export const laban=(k,rnd=Math.random)=>{const g=k?ISDA[k].g:['banayad',.16,.3];return{k,way:g[0],sp:g[1],gain:g[2],z:k?.34:.3,v:0,f:.5,tf:.5,tt:.4,m:.3,t:0,box:k?BOX:.4,...(g[0]==='ahas'?{ah:[rnd()<.5?-1:1,1.9+rnd()*.4,rnd()*6.28]}:null)};}; // ah: the eel weaves up or down first, a little faster or slower each time
// version 149: the fish fights harder as the bar fills. sigla() is how much: 0 at the start of the fight, 1 when it is almost yours. It swims up to a third faster, changes its mind sooner, and now and then makes one sudden dash to the far side
export const sigla=q=>Math.max(0,Math.min(1,(q.m-.3)/.7));
export const hila=(q,dt,hold,rnd=Math.random)=>{const sg=sigla(q);q.t+=dt*(1+.2*sg);q.takbo=Math.max(0,(q.takbo||0)-dt);q.v+=(hold?3.2:-2.6)*dt;q.v*=1-Math.min(1,1.6*dt);q.z+=q.v*dt;if(q.z<0){q.z=0;q.v=0;}if(q.z>1-q.box){q.z=1-q.box;q.v=0;}
 q.tt-=dt;if(q.way==='ahas')q.tf=.5+.4*q.ah[0]*Math.sin(q.t*q.ah[1])+Math.sin(q.t*5.3+q.ah[2])*.06;
 else if(q.tt<0){const r=rnd(),u=rnd();if(q.way==='banayad'){q.tf=.5+(q.f-.5)*.6+(r-.5)*.55;q.tt=.9+u*.9;}else if(q.way==='sugod'){q.tf=r;q.tt=.55+u*1.1;}else if(q.way==='lubog'){q.tf=u<.55?.05+r*.4:.5+r*.45;q.tt=.7+r;}else{q.tf=u<.55?.95-r*.4:.5-r*.45;q.tt=.7+r;}
  q.tt*=1-.3*sg;if(sg>.25&&rnd()<.22*sg){q.tf=q.f<.5?.6+rnd()*.3:.1+rnd()*.3;q.takbo=.45;q.dash=(q.dash||0)+1;}}
 q.tf=Math.min(.95,Math.max(.05,q.tf));const d=q.tf-q.f,st=q.sp*(1+.33*sg)*(q.takbo?1.7:1)*dt;q.f+=Math.abs(d)<st?d:Math.sign(d)*st;
 q.in=q.f>=q.z-.02&&q.f<=q.z+q.box+.02;q.m=Math.min(1,Math.max(0,q.m+(q.in?q.gain:-.15)*dt));return q.m>=1?1:q.m<=0?-1:0;};
// ---- pictures
const anino=(g,x,y,n,a=.55)=>{const w=[5,9,13][n-1],hh=[2,3,4][n-1];O(g,'rgba(20,60,80,'+a+')',x,y,w,hh);R(g,'rgba(20,60,80,'+a+')',x+w,y-hh,3+n,hh*2);};
// your own pond (o.lawa): the hut, a tree and the rows of the farm behind, water with lily pads, and grass under your feet. Everything else in the picture is the same as at the pier
const dahonLawa=(g,x,y,b)=>{O(g,'#1f6b3a',x,y+1,8,4);O(g,'#4fae4a',x,y,8,3);O(g,'#7ccb5a',x-2,y-1,4,1);R(g,'#3fa0c6',x+3,y,6,1);if(b){O(g,'#f08ab0',x-1,y-4,4,3);O(g,'#ffd3e2',x-1,y-5,2,2);R(g,'#ffd257',x-1,y-5,1,1);}};
const talahib=(g,x,y,T)=>{for(let i=0;i<4;i++)L(g,i%2?'#3c8a34':'#4f9a36',x+i*3,y,x+i*3+Math.sin(T*1.4+i)*1.5,y-10-i%2*4,1);R(g,'#8a5a35',Math.round(x+3+Math.sin(T*1.4+1)*1.5)-1,y-17,2,5);};
const likodLawa=(g,T)=>{R(g,'#a9def2',0,0,132,16);R(g,'#86cf5a',0,14,132,22);for(let i=0;i<40;i++)R(g,i%2?'#6dbb49':'#a5e374',N(i,3)*130,16+N(i,7)*16,1,2);
 const im=(c,x,b,k)=>g.drawImage(c,Math.round(x-c.width*k/2),Math.round(b-c.height*k),Math.round(c.width*k),Math.round(c.height*k));im(A.tree('mangga',false),58,29,.6);im(A.KUBO(),28,33,.5);im(A.tree('niyog',false),122,29,.6);
 for(const y of[21,29]){R(g,'#a86f42',72,y,38,4);R(g,'#8a5a35',72,y+3,38,1);for(let i=0;i<6;i++){const x=75+i*6;R(g,'#3c8a34',x,y-4,1,5);R(g,'#5cb83f',x-1,y-4,3,2);if(i%2)R(g,'#e5402f',x+1,y-2,1,1);}}
 R(g,'#4fb3d6',0,37,132,67);for(let i=0;i<132;i+=2){const w=Math.round(Math.sin(i/9)*1.5+Math.sin(i/4));R(g,'#8a5a35',i,35+w,2,5);R(g,'#6dbb49',i,33+w,2,3);}talahib(g,66,38,T);talahib(g,111,39,T);};
const pampang=(g,T)=>{for(let y=80;y<104;y++){const w=Math.round(46+Math.sin(y/3)*1.5-Math.max(0,86-y)*1.6+Math.max(0,y-94)*2.4);R(g,'#8a5a35',0,y,w+3,1);R(g,'#86cf5a',0,y,w,1);}for(let i=0;i<22;i++)R(g,i%2?'#6dbb49':'#a5e374',N(i,6)*42,84+N(6,i)*18,1,2);talahib(g,0,84,T);dahonLawa(g,74,97,true);dahonLawa(g,116,76,false);dahonLawa(g,68,46,false);};
export const pond=(g,o)=>{if(PINTA)return PG5.pond(g,o);const{T,mode,q,x=86,laki=2,lapit=0,ic}=o,reel=mode==='reel',hg=o.hagis??9,b=mode==='bite',prog=reel&&q?q.m:0;if(o.lawa)likodLawa(g,T);else{R(g,'#a9def2',0,0,132,30);for(let i=0;i<132;i++)R(g,'#6fa877',i,24-Math.sin(i/13)*4-Math.sin(i/5)*2,1,12);R(g,'#4fb3d6',0,30,132,74);}
 for(let i=0;i<26;i++)R(g,i%2?'#7fcbe4':'#3fa0c6',(N(i,4)*140+T*3)%140-8,(o.lawa?41:33)+N(4,i)*(o.lawa?56:62),6,1);if(o.lawa)pampang(g,T);
 const far=reel?1-prog*.8:1,bx=Math.round(x-(x-58)*(1-far)+(reel?Math.sin(T*5)*4:0)),by=Math.round(50+(1-far)*26+(b?3+Math.sin(T*18)*2:Math.sin(T*2))+(o.kibot?Math.sin(T*26)*1.6:0));
 if(mode==='wait'&&lapit>0&&hg>=1)anino(g,bx+4+(1-lapit)*44,by+7+Math.sin(T*3)*2,laki,.2+lapit*.3);
 if(reel||b)anino(g,bx+(reel?0:3),by+6,laki);
 if(!o.lawa){for(let i=0;i<5;i++){R(g,'#c79a5a',0,84+i*4,46,3);R(g,'#dfb877',0,84+i*4,46,1);}R(g,'#5a3419',6,96,3,6);R(g,'#5a3419',38,96,3,6);}
 if(o.ako)return o.ako();TIMBA(g,2,90);const cast=mode==='wait'&&hg<1,hl=mode==='huli';g.drawImage(A.person(A.WHO.me,'r',0,reel||hl?'lift':'work'),12,58);let tx=reel?50:hl?46:56,ty=reel?46:hl?40:52,fx=bx,fy=by;
 if(cast){const a=hg<.4?hg/.4:1-Math.min(1,(hg-.4)/.2),u=Math.max(0,(hg-.4)/.6);tx=Math.round(56-30*a);ty=Math.round(52-10*a);fx=Math.round(tx+(bx-tx)*u);fy=Math.round(ty+(by-ty)*u-Math.sin(u*3.14)*24);}
 if(mode==='wait'&&hg>=1&&hg<1.6){const s=(hg-1)/.6;R(g,'rgba(255,255,255,.75)',bx-Math.round(4+s*9),by+2,Math.round(8+s*18),1);for(const d of[-1,1])R(g,'#fff',bx+d*Math.round(3+s*9),by-Math.round(Math.sin(s*3.14)*6),2,2);}
 if(hl){const u=o.huli||0,X=Math.round(60+(36-60)*u),Y=Math.round(76+(54-76)*u-Math.sin(u*3.14)*30);if(u<.5){const s=u/.5;R(g,'rgba(255,255,255,.75)',60-Math.round(5+s*10),78,Math.round(10+s*20),1);for(let i=0;i<5;i++)R(g,'#fff',60+(i-2)*Math.round(3+s*4),76-Math.round(Math.sin(s*3.14)*(6+i%2*4)),2,2);}L(g,'#fffdf5',tx+1,ty,X,Y-4,1);if(ic)g.drawImage(ic,X-8,Y-8,16,16);else{O(g,'#12384a',X,Y,[4,5,6][laki-1],[2,3,3][laki-1]);R(g,'#12384a',X+4,Y-2,3,5);}}
 L(g,'#2b1a12',31,78,tx,ty,3);L(g,'#b98955',31,78,tx,ty,1);
 if(mode!=='ready'&&!hl&&!(cast&&hg<.4)){L(g,reel&&q&&!q.in?'#ffd257':'#fffdf5',tx+1,ty,fx,fy,1);if(!reel){O(g,'#2b1a12',fx,fy,3,3);O(g,'#e5503f',fx,fy,2,2);R(g,'#fff',fx-2,fy,5,1);}}
 if(b){R(g,'#2b1a12',bx-3,by-21,7,15);R(g,'#ffd257',bx-2,by-20,5,13);R(g,'#8a3d1c',bx,by-18,1,6);R(g,'#8a3d1c',bx,by-10,1,2);for(let i=0;i<6;i++)R(g,'#fff',bx+(i-3)*4,by-2-Math.abs(Math.sin(T*9+i))*5,2,2);}
 if(reel&&q){const X=98,Y=6,Hh=92,W=18,yy=v=>Y+Hh-v*Hh;R(g,'#2b1a12',X-1,Y-1,W+2,Hh+2);R(g,'#2f86ab',X,Y,W,Hh);for(let i=0;i<7;i++)R(g,'#3fa0c6',X+2+N(i,2)*12,Y+4+N(2,i)*84,4,1);
  const zt=Math.round(yy(q.z+q.box)),zb=Math.round(yy(q.z));R(g,q.in?'#8fe05c':'#c9e39a',X,zt,W,zb-zt);R(g,'#2b1a12',X,zt,W,1);R(g,'#2b1a12',X,zb-1,W,1);R(g,'rgba(255,255,255,.45)',X+1,zt+1,2,zb-zt-2);
  const fy=Math.round(yy(q.f));if(ic)g.drawImage(ic,X+W/2-7,fy-7,14,14);else{O(g,'#12384a',X+W/2-1,fy,[4,5,6][laki-1],[2,3,3][laki-1]);R(g,'#12384a',X+W/2+3,fy-2,3,5);}
  R(g,'#2b1a12',X+W+3,Y-1,8,Hh+2);R(g,'#8d6a42',X+W+4,Y,6,Hh);const mh=Math.round(Hh*q.m);R(g,q.m>.3?'#7cc455':'#e5503f',X+W+4,Y+Hh-mh,6,mh);}};
export const court=(g,o)=>{if(PINTA)return PG5.court(g,o);const{a,fly,hit,cx,T,cheer}=o;R(g,'#86cf5a',0,0,132,100);for(let i=0;i<50;i++)R(g,i%2?'#6dbb49':'#a5e374',N(i,3)*130,N(i,7)*20,1,2);R(g,'#e6c88c',4,14,124,86);for(let i=0;i<90;i++)R(g,i%2?'#d1ae6c':'#f3ddaa',6+N(i,5)*118,16+N(5,i)*82,3,1);
 const hop=k=>cheer?-Math.abs(Math.round(Math.sin(T*9+k)*5)):0;const bt=o.bata??1,la=bt<1?[1,0,3,2][(T*7|0)%4]:0;g.drawImage(A.person(A.WHO.totoy,bt<1?'r':'d',la),Math.round(1-(1-bt)*30),10+hop(0));g.drawImage(A.person(A.WHO.nene,bt<1?'l':'d',la),Math.round(105+(1-bt)*30),10+hop(1));
 for(let i=0;i<36;i++){const t=i/36*6.283;R(g,'#fffdf5',cx+Math.cos(t)*11,32+Math.sin(t)*5,1,1);}
 const k=hit==null?0:Math.min(1,hit*2.2),y=32-Math.sin(k*3.14)*16;if(k){O(g,'rgba(40,60,30,.25)',cx+k*13,34,5,1);R(g,'#2b1a12',cx+k*13-6,y-5,13,9);R(g,'#c9d1d6',cx+k*13-5,y-4,11,7);R(g,'#e5503f',cx+k*13-2,y-4,5,7);}else if(o.lata!==null){const u=o.lata||0;O(g,'rgba(40,60,30,.25)',cx,33,6,2);R(g,'#2b1a12',cx-5,19-u,11,14);R(g,'#c9d1d6',cx-4,20-u,9,12);R(g,'#e5503f',cx-4,23-u,9,6);R(g,'#fff',cx-3,24-u,2,4);}if(o.ako)return o.ako();
 const ox=66,oy=74,d=q=>[ox+Math.sin(a)*q,oy-Math.cos(a)*q];if(fly==null)for(let q=12;q<46;q+=6){const[x,yy]=d(q);R(g,'#2b1a12',x-1,yy-1,4,4);R(g,'#fff',x,yy,2,2);}
 const[sx,sy]=d(fly==null?4:4+fly*42/Math.cos(a)),up=fly==null?0:Math.sin(fly*3.14)*12;g.drawImage(A.person(A.WHO.me,'u',0,fly!=null&&fly<.5?'lift':''),53,66);if(fly==null||fly<1){R(g,'#2b1a12',sx-4,sy-up-6,9,12);R(g,'#3f8fd0',sx-3,sy-up-5,7,10);R(g,'#fff',sx-2,sy-up-3,2,2);R(g,'#fff',sx+1,sy-up-3,2,2);R(g,'#ffd257',sx,sy-up-5,1,3);}};
// ---- sungka rules. 16 places in a ring: 0-6 your houses, 7 your bahay, 8-14 Lolo's houses, 15 his
export const board=()=>Array.from({length:16},(_,i)=>i%8===7?0:7);
export const own=(who,i)=>who?i>7&&i<15:i<7;
export const sow=(b0,who,i)=>{const b=b0.slice(),steps=[],head=who?15:7,skip=who?7:15;let n=b[i],p=i,caught=0;b[i]=0;steps.push([b.slice(),i]);
 for(let lap=0;lap<60;lap++){while(n>0){p=(p+1)%16;if(p===skip)continue;b[p]++;n--;steps.push([b.slice(),p]);}
  if(p===head)return{b,steps,again:true,caught};if(b[p]>1&&lap<59){n=b[p];b[p]=0;steps.push([b.slice(),p]);continue;}
  if(own(who,p)&&b[14-p]){caught=b[14-p]+b[p];b[head]+=caught;b[14-p]=b[p]=0;steps.push([b.slice(),head]);}break;}
 return{b,steps,again:false,caught};};
export const canMove=(b,who)=>b.some((n,i)=>n&&own(who,i));
export const finish=b=>[0,1].map(w=>b.reduce((s,n,i)=>s+(i===(w?15:7)||own(w,i)?n:0),0));
export const lolo=(b,rnd=Math.random)=>{const l=[];for(let i=8;i<15;i++)if(b[i]){const r=sow(b,1,i);l.push([r.b[15]-b[15]+(r.again?3:0)+rnd()*9,i]);}return l.sort((x,y)=>y[0]-x[0])[0][1];}; // good, not perfect
// version 151: who sows first is drawn fresh each game, so no opening can be learned by heart (0 you, 1 Lolo)
export const sinoUna=(r=Math.random)=>r()<.5?1:0;
export const best=b=>{const l=[];for(let i=0;i<7;i++)if(b[i]){const r=sow(b,0,i);l.push([r.b[7]-b[7]+(r.again?3:0),i,r]);}return l.sort((x,y)=>y[0]-x[0])[0];}; // for the help button
// ---- screens
export const games=({h,pic,btn,stars,panel,close,after})=>{
 const canvas=(w,hh,label)=>{const cv=h('canvas',{width:w,height:hh,role:'img','aria-label':label});return[cv,lona(cv)];};
 // version 153: el is the picture of the game. When its screen is gone, whatever closed it, the loop ends and linis puts the listeners away
 const loop=(f,el,linis)=>{let raf=0,t0=performance.now(),last=t0;const go=n=>{if(!el.isConnected)return linis();raf=requestAnimationFrame(go);const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;f(dt,Math.max(0,(n-t0)/1000));};raf=requestAnimationFrame(go);return()=>cancelAnimationFrame(raf);};
 return{
 // ---- fishing at the pier. With lawa (the number of a pond on your farm) it is the same game at your own pond: its own fish, no lakas, no limit.
 // Small fish are only for fun: they go back in the water. Big ones go in your bayong, one for each catch
 isda(p,lawa){
  const sarili=lawa!=null,nasa=()=>st.lawaNg(lawa)?.isda,bawal=()=>!sarili?st.castNote():nasa()?'':'The pond is empty now. Mang Ben in the bayan has more small fish.',larawan=sarili?(g,o)=>pond(g,{...o,lawa:true}):pond;
  const no=bawal();if(no&&p!=='learn'){sfx('no');return this.toast(no);}
  if(!p&&!st.S.alam.isda)return this.alamin('isda',q=>this.isda(q,lawa));
  const bago=!p&&!st.S.alam.isda2;st.S.alam.isda2=1; // an old save meets the new fishing with one free practice
  const[cv,g]=canvas(132,104,sarili?'Fishing at your own pond':'Fishing from the pier'),step=h('h3',{},''),res=h('p.res',{role:'status'},''),ngayon=h('div.kagat',{}),go=btn('',()=>{},'big'),out=btn('Enough for now',()=>{if(!slip())quit();},'plain'),more=btn('Paano?',()=>{if(slip())return;quit();this.turo('isda',()=>this.isda('learn',lawa));},'plain');let mode='ready',t=0,fish=null,q=null,hold=false,T=0,drill=p==='learn'||bago,held=false,upT=-9e9,tapos=-9e9,hg=9;const an=tanghal(cv);const slip=()=>performance.now()-upT<350; // letting go of the line is not a tap on the button that just appeared there
  const NG=sarili?'Lola':st.person('dong').n;let kT=0,kib=false;
  const set=(m,a,b,c,hot)=>{mode=m;t=0;isulat(step,m==='ready'?a:NG+': '+a);step.style.color=m==='bite'?'#85300f':'';isulat(res,b);isulat(go,c);go.classList.toggle('plain',!hot);go.hidden=true;out.hidden=m!=='ready';more.hidden=drill||m!=='ready';ngayon.hidden=drill||m!=='ready';};
  // what is out right now. A fish you have not caught is a shadow, with one of Lolo's notes as a hint
  const lista=()=>{if(sarili){const d=nasa();return ngayon.replaceChildren(...(d?[h('p.note',{},h('strong',{},'In your pond: '),h('span.isda',{},pic(A.icon(d.k),1.25),d.n+' '+ITEMS[d.k][0]))]:[]));}const l=st.kagat(),B=st.S.baul,wala=Object.keys(ISDA).find(k=>!B[k]&&l.includes(k))||Object.keys(ISDA).find(k=>!B[k]);ngayon.replaceChildren(h('p.note',{},h('strong',{},'Biting now: '),l.map(k=>h('span.isda'+(B[k]?'':'.di'),{},pic(A.icon(k),1.25),B[k]?ITEMS[k][0]:'???'))),wala?h('p.note',{},'Lolo’s note on one you have not caught: “'+ISDA[wala].w+'”'):h('p.note',{},'You have caught every kind!'));};
  const ready=msg=>{if(drill)return set('ready',msg||(bago?'Fishing is new!':'Practice'),msg?'No harm done, this is practice. Keep your finger down to lift the green box, lift it off to drop it.':'This one is free, and the fish waits for you. Swipe up anywhere to cast the line.','Ihagis! (cast)',true);const n=bawal();lista();if(sarili)return set('ready',msg||'Palaisdaan',n||(nasa().g<3?'They are still small: big in '+st.ilangAraw(nasa())+' if you feed them every day. Swipe up to fish just for fun. What you catch goes back in the water.':'They are big! Swipe up anywhere to cast the line. Every one you catch is yours.'),'Ihagis! (cast)',!n);set('ready',msg||'Pangingisda',n||`Swipe up anywhere to cast the line, then wait for a bite. Uses ${st.CAST} lakas. Casts left today: ${st.castsLeft()}.`,n?'Done for today':'Ihagis! (cast)',!n);};
  const linis=()=>{alis();removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('keydown',key,true);removeEventListener('keyup',up);},quit=()=>{stop();linis();close();after();};
  const wait=m=>{kib=false;kT=!drill&&at>2.3&&Math.random()<.6?.7+Math.random()*(at-2):0;set('wait','Sandali lang... (just a moment)',m||'Watch the red float. Wait until it goes under.','Wait...',false);};
  const down=()=>{
   if(mode==='ready'){if(performance.now()-tapos<600)return; // a tap meant for the fight never casts the next line
    if(drill)fish={k:null};else{if(bawal())return quit();fish=sarili?{k:nasa().k,liit:nasa().g<3}:st.cast();}this.hud();sfx('tap');hg=0;setTimeout(()=>{if(mode==='wait'&&cv.isConnected)sfx('water');},520);wait();}
   else if(mode==='wait'&&kib)wait('Naku! Only a nibble (kagat-kagat lang). Wait until the float goes all the way under.');
   else if(mode==='wait'&&t>.5)wait('Too early, but no harm done. Wait for the float to go under.');
   else if(mode==='bite'){q=cv.q=laban(fish.k);hold=true;sfx('good');set('reel','Hila! (pull!)','Keep your finger down to lift the green box, lift it off to drop it. Keep the fish inside it.','Hold to lift',true);}
   else if(mode==='reel')hold=true;};
  const up=()=>{hold=false;if(held){held=false;upT=performance.now();}},key=e=>{if(e.key!==' '&&e.key!=='Enter')return;if((document.activeElement===out&&!out.hidden)||document.activeElement===more)return;e.preventDefault();e.stopPropagation();if(!e.repeat)down();};
  go.addEventListener('pointerdown',e=>{e.preventDefault();held=true;down();});go.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('keydown',key,true);addEventListener('keyup',up);
  const alis=kumpas(k=>{if(k==='taas'){if(mode==='ready'&&!drill&&bawal())return;if(mode!=='reel')down();}else if(k==='diin'){if(mode==='reel')hold=true;}else hold=false;},cv);
  const anino_=k=>!k?2:fish.liit?1:ISDA[k].l; // how big its shadow is
  const bite=()=>1.6+Math.random()*2.6;let at=bite();
  const stop=loop((dt,n)=>{T=n;t+=dt;if(an.hakbang())return;
   if(mode==='wait'){const k=!!kT&&t>kT&&t<kT+.8&&t<at-.3;if(k!==kib){kib=k;isulat(step,NG+': '+(k?'Hindi pa... (not yet)':'Sandali lang... (just a moment)'));if(k)sfx('tap');}}
   if(mode==='wait'&&t>at){kib=false;at=bite();sfx('pick');set('bite','Hila na! (pull now!)','It is biting! Swipe up!','Hila!',true);}
   if(mode==='bite'&&!drill&&t>2.6)wait('It took the bait and swam off. Another one will come.');
   if(mode==='reel'){let r=hila(q,dt,hold);if(drill&&r<0){q.m=.08;r=0;}
    if(r)tapos=performance.now();if(r<0){hold=false;sfx('no');mode='wala';isulat(step,NG+': Nakawala! (it got away)');isulat(res,'Sayang! So close. '+LAKTAW);an.wakas((g,p,T)=>isdaWakas(larawan,g,p,T,{ok:false}),()=>{tapos=performance.now();ready('It got away!');});}else if(r>0){hold=false;sfx('goal');sfx('water');isulat(step,NG+': Huli! (caught!)');step.style.color='';const dr=drill;mode='huli';t=0;isulat(res,'You pull it in and hold it up! '+LAKTAW);an.wakas((g,p,T)=>isdaWakas(larawan,g,p,T,{ok:true,ic:A.icon(fish.k||'tilapia'),laki:anino_(fish.k)}),()=>{tapos=performance.now();if(dr){drill=false;st.S.alam.isda=1;return ready('You have it!');}if(sarili){const r=fish.liit?null:st.hangoIsda(lawa,1);if(r){this.hud();this.scene.save();}ready('Huli!');if(r)step.append(this.premyo({gamit:{[r.item]:r.n}}));else isulat(res,'Maliit pa! Still small, so you let it go. '+res.textContent);return;}const r=st.land(fish.k);this.hud();ready('Huli!');step.append(this.premyo({gamit:{[fish.k]:r.n}}));if(r.bago)isulat(res,'New in Baul ni Lola: '+r.ilan+' of 8 fish. '+(r.ilan===4?'Lola left Lolo’s hat in your aparador!':r.ilan===8?'All of them! Lola gives you Lolo’s rod: two fish every cast.':''));});}}
   hg+=dt/.55;
   const k=fish&&fish.k;larawan(g,{T,mode,q,hagis:hg,laki:anino_(k),lapit:mode==='wait'?Math.min(1,t/at):0,kibot:mode==='wait'&&kib,ic:k&&(sarili||st.S.baul[k])?A.icon(k):null});},cv,linis);
  panel(sarili?'Palaisdaan: your fish pond':'Pangingisda: fishing',h('div.cooking.laro',{},cv,h('div',{},step,res,ngayon)),{small:true,locked:true,foot:[out,more,go]});
  if(drill)return ready();mode='simula';for(const b of[go,out,more,ngayon])b.hidden=true;isulat(step,'Papunta sa tubig: to the water');isulat(res,(sarili?'You walk down to your pond':'You walk out on the pier')+' and get your rod ready. '+LAKTAW);an.simula((g,p,T)=>isdaSimula(larawan,g,p,T),()=>ready());
 },
 // ---- tumbang preso with the kids at the old court. The first game each day makes you stronger
 preso(p){
  if(!p&&!st.S.alam.preso)return this.alamin('preso',q=>this.preso(q));
  const[cv,g]=canvas(132,100,'Throwing a slipper at a can'),step=h('h3',{},''),res=h('p.res',{role:'status'},''),go=btn('',()=>tap(),'big'),out=btn('Not now',()=>quit(),'plain'),more=btn('Paano?',()=>{quit();this.turo('preso',()=>this.preso('learn'));},'plain'),counts=!st.presoNote(),[sabi,sabihin]=sigaw(h);let mode='learn',a=0,n=0,hits=0,fly=null,hit=null,cx=66,T=0,ph=Math.random()*6.283,bilis=1.5,good=false,rest=0,dir=1,daya=new Set(),lipat=0,tagal=0;const an=tanghal(cv);
  const alis=kumpas(k=>{if(k==='taas'&&(mode==='learn'||mode==='go'))tap();},cv);
  const quit=()=>{stop();alis();removeEventListener('keydown',key,true);close();after();},key=e=>{if((e.key===' '||e.key==='Enter')&&document.activeElement!==out&&document.activeElement!==more){e.preventDefault();e.stopPropagation();if(!e.repeat)tap();}};
  const learn=()=>{mode='learn';more.hidden=go.hidden=true;isulat(step,'Practice');isulat(res,'The dots swing side to side. Swipe up anywhere to throw when they point at the lata (can).');go.textContent='Throw';};
  const ready=f=>{mode='ready';if(f)st.S.alam.preso=1;more.hidden=!!f;cx=66;fly=hit=null;isulat(step,f?'You have it!':'Tumbang preso');isulat(res,'Five throws of your tsinelas. '+(counts?`The first game today uses ${st.PRESO} lakas and makes you stronger.`:st.presoNote()+' Play just for fun.')+' Swipe up to throw.');go.textContent='Start';go.hidden=false;out.hidden=false;};
  const tap=()=>{if(mode==='ready'){mode='simula';n=hits=0;daya=dalawa();out.hidden=more.hidden=go.hidden=true;const x=cx=40+Math.round(Math.random()*52);isulat(step,'Papunta sa laro: to the game');isulat(res,'Totoy sets up the can. You take off a tsinelas. '+LAKTAW);an.simula((g,p,T)=>presoSimula(court,g,p,T,x),()=>{mode='go';next(x);isulat(res,'');});return;}if(fly!=null||(mode!=='go'&&mode!=='learn'))return;fly=0;rest=0;sfx('cut');const d=66+Math.tan(a)*42-cx;good=Math.abs(d)<9;isulat(res,good?(Math.abs(d)<3?'Sapul! Right in the middle.':'Tumba! The can is down.'):'Missed, a little to the '+(d<0?'left.':'right.'));};
  const next=(x0)=>{cx=x0??40+Math.round(Math.random()*52);({ph,bilis}=hagis(n,Math.random,cx));dir=1;tagal=0;lipat=daya.has(n)?.5+Math.random()*1.1:0;fly=hit=null;isulat(step,`Throw ${n+1} of 5`);go.textContent='Throw';isulat(res,'');};
  const wakas=()=>{mode='wakas';isulat(step,'Tapos na! '+hits+' of 5');isulat(res,(hits?'The kids jump with you. ':'Not today. The kids still want to play again. ')+LAKTAW);an.wakas((g,p,T)=>presoWakas(court,g,p,T,{hits,cx}),end);};
  const end=()=>{mode='end';stop();alis();removeEventListener('keydown',key,true);const s=hits>=5?3:hits>=3?2:1,r=st.preso(s);sfx('goal');this.scene.goal();panel('Tumbang preso',h('div.served',{},h('div.parade',{},pic(A.person(A.WHO.totoy,'d'),3),pic(A.person(A.WHO.nene,'d'),3)),stars(s),h('p',{},hits+' of 5. '+['','“One more game! One more!”','“Ang galing mo! Again tomorrow?”','“Nobody ever got all five!”'][s]),r?h('p.new',{},r.gain?`Your lakas bar now holds ${r.max}.`:'You are as strong as a kalabaw already.'):null,r?this.premyo({max:r.gain,pagod:st.PRESO}):null),{small:true,foot:[btn('Play again',()=>{after();this.preso();},'plain'),btn('Paalam!',()=>{close();after();})]});after();};
  const stop=loop((dt,t)=>{T=t;if(an.uri)sabihin('');if(an.hakbang())return;if(fly==null){ph+=dir*dt*(mode==='learn'?1.1:bilis);a=Math.sin(ph)*.72;if(mode==='go'&&lipat&&(tagal+=dt)>lipat){lipat=0;dir=-1;sfx('tap');isulat(res,'Hangin! (wind!) The dots turned back.');}}
   else{const was=fly;fly=Math.min(1,fly+dt*2.4);if(was<1&&fly>=1){if(good){hit=0;sfx('break');}else sfx('no');}
    if(fly>=1){if(good)hit+=dt;rest+=dt;if(rest>1.1){rest=0;if(mode==='learn'){if(good)ready(true);else fly=hit=null;}else if(mode==='go'){hits+=good?1:0;n++;n<5?next():wakas();}}}}
   const on=mode==='learn'||mode==='go',tama=on&&fly==null&&Math.abs(66+Math.tan(a)*42-cx)<9;sabihin(!on||fly!=null?'':'Totoy: '+(tama?'Bato! (throw, swipe up!)':'Hintay... (wait)'),tama);
   if(mode!=='end')court(g,{a,fly,hit,cx,T,cheer:hit!=null});},cv,()=>{alis();removeEventListener('keydown',key,true);});
  panel('Tumbang preso',h('div.cooking.laro',{},cv,h('div',{},sabi,step,res)),{small:true,locked:true,foot:[out,more,go]});addEventListener('keydown',key,true);p==='learn'?learn():ready();
 },
 // ---- sungka with Lolo Andres. No clock at all
 sungka(p){
  if(!p&&!st.S.alam.sungka)return this.alamin('sungka',q=>this.sungka(q));st.S.alam.sungka=1;
  let tulong=p==='learn',b=board(),turn=0,live=true,busy=false,tm=0;const pilit=globalThis.dbg?.una,una=tulong?0:pilit!=null?+pilit:sinoUna();/* the first game after the lesson is yours to start; dbg.una: a play test asks for one start or the other */const who=h('h3',{},''),msg=h('p.res',{role:'status'},'');
  const shell=n=>h('span.sigay',{'aria-hidden':'true'},...Array.from({length:Math.min(n,9)},()=>h('i',{}))),cell=i=>h('button.bahay',{type:'button',onclick:()=>move(i)}),C=b.map((_,i)=>i%8===7?h('div.ulo'+(i>7?'.his':''),{}):cell(i));
  const draw=hot=>{C.forEach((e,i)=>{const n=b[i];if(i%8===7)e.replaceChildren(h('span',{},i>7?'Lolo Andres':'Your bahay'),shell(n),h('b',{},String(n)));else{e.replaceChildren(shell(n),h('b',{},String(n)));e.disabled=busy||turn!==0||i>7||!n;e.setAttribute('aria-label',(i>7?'Lolo’s house ':'Your house ')+(i%8+1)+', '+n+' shells');}e.classList.toggle('hot',i===hot);e.classList.remove('tip');});};
  // help: the best house glows, with the reason
  const tip=()=>{if(!tulong||busy||turn)return'';const[,i,r]=best(b);C[i].classList.add('tip');return'Try the glowing one. '+(r.again?'Its last shell lands in your bahay, so you go again.':r.caught?`It ends in an empty house and catches ${r.caught} shells.`:'It puts the most shells in your bahay.');},help=btn(tulong?'Stop helping':'Help me',()=>{tulong=!tulong;help.textContent=tulong?'Stop helping':'Help me';if(busy||turn)return;draw();msg.textContent=tip()||'Choose one of your houses.';},'plain');
  const say=(a,c)=>{isulat(who,a);if(c!=null)msg.textContent=c;};
  const quit=()=>{live=false;clearTimeout(tm);close();after();};
  const mine=t=>{busy=false;turn=0;if(!canMove(b,0)||!canMove(b,1))return end();draw();say('Ikaw na! (your turn)',[t,tip()].filter(Boolean).join(' '));};
  const his=t=>{busy=true;turn=1;if(!canMove(b,0)||!canMove(b,1))return end();say('Lolo Andres is thinking...',t);draw();tm=setTimeout(()=>play(1,lolo(b)),1300);};
  const muna=()=>{busy=true;turn=1;say('Ako muna, apo! (me first, grandchild)','Lolo Andres starts this time. Watch where his shells go.');sabiKusa('Ako muna, apo!');draw();tm=setTimeout(()=>play(1,lolo(b)),2400);};
  const play=(w,i)=>{if(!live||!who.isConnected)return;busy=true;const r=sow(b,w,i);let k=0;const tick=()=>{if(!live||!who.isConnected)return;b=r.steps[k][0];sfx('text');draw(r.steps[k][1]);k++;if(k<r.steps.length){tm=setTimeout(tick,k<14?190:95);return;}
    tm=setTimeout(()=>{if(!who.isConnected)return;const g=r.caught?` ${w?'He':'You'} caught ${r.caught} shells.`:'';if(r.again){sfx('good');(w?his:mine)(w?'His last shell landed in his bahay, so he goes again.':'Your last shell landed in your bahay. Go again!');}else(w?mine:his)((w?'Lolo is done.':'Your last shell landed in an empty house.')+g);},500);};tick();};
  const move=i=>{if(busy||turn!==0||!b[i])return;sfx('tap');play(0,i);};
  const end=()=>{live=false;const[m,l]=finish(b);tagpo({h,panel},'wakas',{n:'Sungka',t:'Tapos na: '+m+' to '+l,s:'The last shells go home.'},(g,p,T)=>sungkaWakas(g,p,T,{panalo:Math.sign(m-l)}),()=>resulta(m,l));};
  const resulta=(m,l)=>{const r=st.sungka(m>l);sfx('goal');this.scene.goal();panel('Sungka',h('div.served',{},pic(A.FACE('andres'),4,'face'),h('h3',{},m>l?'You win!':m===l?'A tie!':'Lolo wins!'),h('p',{},`You ${m}, Lolo Andres ${l}.`),h('p',{},m>l?'“Ay! Who taught you that? It was your Lola, I know it.”':'“Sixty years of practice, apo. Sit, sit. One more.”'),r?this.premyo({puso:['andres']}):null),{small:true,foot:[btn('Play again',()=>{after();this.sungka();},'plain'),btn('Salamat po, Lolo',()=>{close();after();})]});after();};
  const laro=()=>{panel('Sungka',[h('div.sungka',{},C[15],h('div.hanay',{},[14,13,12,11,10,9,8].map(i=>C[i])),h('div.hanay.akin',{},[0,1,2,3,4,5,6].map(i=>C[i])),C[7]),h('div.sabi',{},who,msg)],{small:true,locked:true,foot:[btn('Leave the game',quit,'plain'),help]});
  una?muna():mine(tulong?'':'You start this time. Choose one of your houses.');};
  if(tulong)laro();else tagpo({h,panel},'simula',{n:'Sungka',t:'Papunta kay Lolo: to Lolo Andres',s:'You sit down under the mango tree and fill the houses with shells.'},sungkaSimula,laro);
 }};
};
