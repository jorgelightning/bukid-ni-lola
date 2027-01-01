// Surfing: you ride the face of a curling wave, seen from the side. Kai calls a direction in Tagalog and you steer there. Nobody falls, a wrong turn is only a wobble.
// The beach itself is in dagat.js, the rules are in state.js.
import{isulat}from'./titik.js';
import*as st from'./state.js';
import{TAWAG,ALON}from'./lang.js';
import{sfx,sabiKusa}from'./audio.js';
import{tanghal,LAKTAW}from'./bungad.js';
import{A,PINTA,lona}from'./pintamenu.js';import{pintaSurf as PS}from'./pintadagat.js';
const{R,O,N,mk,art,tree,person,WHO}=A;
// version 110: the wave curls behind you (on the left) and you ride up and down its face. The calls: 0 Taas (up), 1 Gitna (middle), 2 Baba (down),
// 3 Kaliwa (left: a cutback, back toward the curl to slow down), 4 Kanan (right: race ahead of the curl). PUWESTO = where the shell of each call waits
// the skin, sleeve and trouser colours of your own picture, read once from it
const KUL=new WeakMap(),kulayNg=P=>{if(!KUL.has(P)){const c=P.getContext('2d'),px=(x,y)=>{const q=c.getImageData(x,y,1,1).data;return'rgb('+q[0]+','+q[1]+','+q[2]+')';};KUL.set(P,[px(13,16),px(5,22),px(10,27)]);}return KUL.get(P);};
export const SW=156,SH=204,HULI=12,PUWESTO=[[78,92],[78,128],[78,164],[30,128],[126,128]];
export const taasan=y=>y<110?0:y<146?1:2;
// the calls of one ride: three to the side at moments nobody can guess (never one of the first two calls, never two in a row), left and right taking turns, and the same height never comes twice in a row
export const tawagan=(n=HULI,r=Math.random)=>{const j=new Set();for(let k=0;j.size<3&&k<200;k++){const i=2+(r()*(n-2)|0);if(!j.has(i)&&!j.has(i-1)&&!j.has(i+1))j.add(i);}const l=[];let last=1,tabi=r()>.5?3:4;for(let i=0;i<n;i++){if(j.has(i)){l.push(tabi);tabi=7-tabi;continue;}last=(last+1+(r()>.5?1:0))%3;l.push(last);}return l;};
// how fast one call comes in: the ride gets faster toward the end, and every call has its own pace
// version 149: now and then Kai changes his mind halfway: “Taas... ay, Baba!” bawi() says at which call (never the first four, never a side call) and what he calls first by mistake. About two rides of three have one
export const bawi=(l,r=Math.random)=>{if(r()>.66)return null;const c=[];l.forEach((k,i)=>{if(i>3&&k<3)c.push(i);});if(!c.length)return null;const i=c[Math.min(c.length-1,r()*c.length|0)];return{i,k:(l[i]+1+(r()>.5?1:0))%3};};
export const BAWI=.3; // how far the shell has come when he changes it: before anything counts (.35), with most of the way still to go
export const tulin=([a,b],nr,r=Math.random)=>(a+(b+12-a)*(nr-1)/(HULI-1))*(.9+r()*.3);
export const bituin=n=>n>10?3:n>6?2:1;
export const tamaBa=(k,x,y)=>k<3?taasan(y)===k:k===3?x<56:x>100;
// ---- pictures. KULAY = the colors of the three boards
export const KULAY=[['#ffd257','#e5503f'],['#3f8fd0','#fffdf5'],['#e5503f','#ffd257']];
// version 116: the ride begins on the beach (you paddle out) and ends there (you ride the white water in). p goes 0 to 1
const tabing=(g,T)=>{const B=148;R(g,'#3f9ed0',0,0,SW,B);R(g,'#58b6e0',0,60,SW,B-60);R(g,'#7fcbe4',0,112,SW,B-112);for(let i=0;i<22;i++)R(g,i%2?'#a9def2':'#2f86c0',(N(i,4)*(SW+20)+T*(6+i%3*3))%(SW+20)-10,8+N(4,i)*130,7,1);
 for(const yy of[34,78])for(let i=0;i<SW;i+=3)R(g,'rgba(255,255,255,.55)',i,yy+Math.round(Math.sin(i/11+T*1.6+yy)*3),3,2);
 R(g,'#ecd29a',0,B,SW,SH-B);for(let i=0;i<40;i++)R(g,i%2?'#d9b877':'#f6e3b4',N(i,9)*SW,B+6+N(9,i)*(SH-B-8),2,1);for(let i=0;i<SW;i+=2){const w=Math.round(Math.sin(i/9+T*2)*3+Math.sin(T*1.3)*3);R(g,'#fffdf5',i,B-3+w,2,5);R(g,'#bfe6f4',i,B-6+w,2,3);}};
// version 122: before you say Tara, you stand on the sand and talk with Kai. Nobody is on a wave yet
export const usapan=(g,T)=>{if(PINTA)return PS.usapan(g,T);tabing(g,T);const y=186,tayo=(x,k)=>{R(g,'#2b1a12',x-2,y-31,5,27);R(g,k[0],x-1,y-30,3,25);R(g,k[1],x,y-24,1,12);},sabi=Math.sin(T*3)>0;
 tayo(46,KULAY[0]);tayo(112,KULAY[1]);const ako=person(WHO.me,'r',0),kai=person(WHO.kai,'l',sabi?1:0);g.drawImage(ako,60-(ako.width>>1),y-ako.height);g.drawImage(kai,98-(kai.width>>1),y-kai.height);
 const by=y-kai.height-17+(sabi?0:1);R(g,'#2b1a12',85,by-1,28,13);R(g,'#fffdf5',86,by,26,11);R(g,'#2b1a12',96,by+12,3,2);R(g,'#fffdf5',96,by+11,3,2);for(let i=0;i<3;i++)R(g,'#2b1a12',91+i*7,by+4-((T*3|0)%3===i?1:0),3,3);};
export const dalampasigan=(g,p,uwi,T)=>{if(PINTA)return PS.dalampasigan(g,p,uwi,T);const B=148;tabing(g,T);
 const kul=KULAY[0],x=78,board=(y,ry)=>{O(g,'#2b1a12',x,y,7,ry+1);O(g,kul[0],x,y,6,ry);R(g,kul[1],x-1,y-ry+2,2,ry*2-4);};
 if(!uwi){if(p<.22){const y=Math.round(188-(188-B)*(p/.22)),im=person(WHO.me,'u',(T*8|0)%2,'lift');R(g,'#2b1a12',x+9,y-30,5,26);R(g,kul[0],x+10,y-29,3,24);g.drawImage(im,x-(im.width>>1),y-im.height);}
  else{const u=(p-.22)/.78,y=Math.round(B-6-(B-36)*u),s=Math.sin(T*9);board(y,13);const im=person(WHO.me,'u',0,'work');g.save();g.beginPath();g.rect(x-12,y-16,24,18);g.clip();g.drawImage(im,x-(im.width>>1),y-18);g.restore();for(const d of[-1,1]){const on=d*s>0;R(g,'#f2c79a',x+d*9,y-2+(on?3:-3),3,4);if(on)for(let i=0;i<3;i++)R(g,'#fff',x+d*(12+i*2),y+4+i*2,2,2);}}}
 else{const u=Math.min(1,p/.78),y=Math.round(36+(B-10-36)*u);if(p<.78){for(let i=0;i<SW;i+=2)R(g,'#fffdf5',i,y-26+Math.round(Math.sin(i/7+T*5)*3),2,10+Math.round(N(i,3)*5));for(let i=0;i<10;i++)R(g,'#fff',x-30+N(i,2)*60,y-12-((T*40+i*9)%14),2,2);board(y,13);const im=person(WHO.me,'d',0,'lift');g.drawImage(im,x-(im.width>>1),y+6-im.height);}
  else{const v=(p-.78)/.22,yy=Math.round(B+6+v*30),im=person(WHO.me,'d',(T*8|0)%2,'lift');R(g,'#2b1a12',x+9,yy-30,5,26);R(g,kul[0],x+10,yy-29,3,24);g.drawImage(im,x-(im.width>>1),yy-im.height);}}};
export const KABIBE=()=>art('kabibe',()=>mk(12,11,g=>{O(g,'#ffd9c9',6,5,4,3);R(g,'#f08a78',4,3,1,5);R(g,'#f08a78',6,2,1,6);R(g,'#f08a78',8,3,1,5);R(g,'#f2a48c',5,8,3,2);}));
const put=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));
// o: x, y = where you are, tx, ty = where your finger is, rows = the shells coming (k = which call, p = 0 far away, 1 = here), call = what Kai calls now, wob = wobbling, sc = how far the water moved, curl = how close the curl is (0 to 1)
export const alonan=(g,o)=>{if(PINTA)return PS.alonan(g,{k:st.S?.alon?.kulay||0,...o});
 const{T,x=78,y=128,rows=[],call=null,wob=false,sc=T*40,fx=[],ilaw=false,tx=x,ty=y,curl=0,vy=(ty-y)*4,bakas=[]}=o;g.imageSmoothingEnabled=false;
 // sky, the far sea, and Kai on a sandbar
 R(g,'#a9def2',0,0,SW,60);O(g,'#ffd257',134,16,8,8);R(g,'#57b8e0',0,46,SW,14);for(let i=0;i<12;i++)R(g,'#8fd8f0',N(i,3)*150,48+N(i,7)*9,8,1);
 O(g,'#eed79a',28,50,30,6);R(g,'#dcc07c',6,52,44,1);put(g,tree('niyog',true),48,50);put(g,person(WHO.kai,'d',0,call!=null?'lift':''),20,50);
 // version 112: one big wave fills the picture. Its face stands up from the flat water at the foot to the lip on top, and it rolls: the bands bend as it moves
 const lip=q=>58+Math.sin((q+sc*.5)/23)*3+Math.sin((q-sc*.3)/9)*1.5,alon=(q,n)=>Math.sin((q+sc*.35)/31+n)*4;
 for(let q=0;q<SW;q+=2){const l=Math.round(lip(q)),b1=96+alon(q,1),b2=132+alon(q,2),b3=166+alon(q,3);R(g,'#7fd0ea',q,l,2,b1-l);R(g,'#55b4dc',q,b1,2,b2-b1);R(g,'#3a9bd0',q,b2,2,b3-b2);R(g,'#2f86bd',q,b3,2,190-b3);}
 if(ilaw)R(g,'rgba(255,253,245,.13)',0,[74,110,146][taasan(y)],SW,36);
 // lines of water drawn up the face, leaning back toward the curl: they show how fast you go
 for(let i=0;i<46;i++){const q=((N(i,3)*210-sc*1.7)%210+210)%210-24,b=70+N(i,7)*112,n=7+N(i,5)*12;for(let j=0;j<n;j+=2)R(g,i%3?'#a6e2f4':'#6cc6e6',q+j,b-Math.round(j*.35),2,1);}
 // the lip: thick foam, and spray blown back off the top
 for(let q=0;q<SW;q+=2){const l=Math.round(lip(q));R(g,'#fffdf5',q,l-4,2,5);R(g,'#dff3f8',q,l+1,2,3);if((q/2+Math.floor(T*9))%5===0)R(g,'#fffdf5',q+1,l-7-N(q,T*9|0)*5,2,2);}
 for(let q=0;q<96;q+=2){const l=Math.round(lip(q)),k=1-q/96,t=Math.round(k*k*16);R(g,'#1f7d8f',q,l+4+t,2,Math.round(6+k*12));R(g,'#2b93a6',q,l+10+t+Math.round(k*12),2,3);R(g,'#fffdf5',q,l-4,2,6+t);R(g,'#dff3f8',q,l+2+t,2,2);if((q/2+Math.floor(T*11))%3===0)R(g,'#fffdf5',q,l+5+t+N(q,T*11|0)*6,2,2);}
 // the flat water at the foot of the wave
 R(g,'#2a78ad',0,190,SW,14);for(let q=0;q<SW;q+=2)R(g,'#dff3f8',q,190+Math.sin(q/11+T*3)*1.5,2,2);
 // the line your board cut into the face: it stays behind you and slides back with the wave
 for(const[p,q,t]of bakas){const e=T-t,px=p-e*74;if(px<-4||e>1.5)continue;R(g,e<.5?'#fffdf5':'#c9ecf7',px-10,q+3,e<.25?3:2,e<.8?2:1);}
 // the shells Kai is calling you to
 for(const r of rows){const[a,b]=PUWESTO[r.k],p=r.p,sx=p<1?170-(170-a)*p:a-(p-1)*150;if(sx<-8||(r.done&&r.ok))continue;put(g,KABIBE(),sx,b+5+Math.sin(T*4+r.s));}
 // the wave breaks behind you: a dark hollow under the lip, then white water crashing down and boiling along the foot
 const lapit=-10+curl*38;
 for(let b=60;b<190;b++){const w=Math.round(30+Math.sin((b-60)/130*3.14)*16+lapit);if(w>0){R(g,'#1f6a9c',0,b,w,1);R(g,'#17557f',0,b,Math.max(0,w-9),1);}}
 for(let i=0;i<34;i++){const q=(T*.9+N(i,2))%1,cx=lapit+4+N(i,5)*24+q*8,cy=60+((i/34+T*.55)%1)*132,r=5+N(i,8)*6+Math.sin(T*7+i)*1.5;O(g,i%4?'#fffdf5':'#dff3f8',cx,cy,r,r*.8);}
 for(let i=0;i<10;i++){const q=(T*1.3+i/10)%1;O(g,i%2?'#fffdf5':'#dff3f8',lapit+26+q*30,186-Math.sin(q*3.14)*7,6-q*3,4-q*2);}
 for(let i=0;i<14;i++){const q=(T*1.6+i/14)%1;R(g,'#fffdf5',lapit+30+q*30+N(i,2)*8,62+q*q*46+N(i,9)*12,2,2);}
 // you, from the side: bigger than before, leaning the board the way you are going, with spray off the tail
 const w=wob?Math.sin(T*24)*3:0,[ka,kb]=KULAY[st.S?.alon?.kulay||0],lean=Math.max(-.6,Math.min(.6,vy*.006))+w*.03;
 for(let i=0;i<10;i++){const q=(T*2.2+i/10)%1;R(g,'#fffdf5',x-16-q*26,y+4+Math.sin(lean)*-14-q*(i%2?10:3),2,2);}
 g.save();g.translate(Math.round(x),Math.round(y+w));g.rotate(lean);g.scale(1.4,1.4);O(g,'#2b1a12',0,2,19,3);O(g,ka,0,2,18,2);R(g,kb,-13,1,26,1);R(g,'#2b1a12',-16,3,3,3);R(g,'#2b1a12',16,-1,4,2);R(g,ka,16,0,3,1);R(g,'#fffdf5',-18,4,36,1);/* version 137: the surf stance, drawn again. You face us, as a surfer stands sideways on the board: feet wide apart, hips low between them, both arms out for balance */{const P=person(WHO.me,'d',0,''),d=Math.abs(vy)>60?1:0,[sk,ma,pa]=kulayNg(P),ol='#2b1a12';g.drawImage(P,5,28,8,6,-12,-5,8,6);g.drawImage(P,13,28,8,6,4,-5,8,6);R(g,ol,-9,-8+d,18,4);R(g,pa,-8,-8+d,16,3);g.drawImage(P,7,20,12,8,-6,-15+d,12,8);R(g,ol,-14,-15+d,9,4);R(g,ma,-9,-14+d,3,2);R(g,sk,-13,-14+d,4,2);R(g,ol,5,-13+d,9,4);R(g,ma,6,-12+d,3,2);R(g,sk,9,-12+d,4,2);g.drawImage(P,0,0,26,20,-13,-35+d,26,20);}g.restore();
 for(const[p,q,t,d]of o.liko||[])for(let i=0;i<18;i++){const e=T-t,z=(i/17-.5)*1.7,v=34+N(i,4)*30;R(g,i%3?'#fffdf5':'#dff3f8',p-8-Math.cos(z)*v*e*1.3,q+d*(4+Math.cos(z)*v*e)-d*e*e*38+Math.sin(z)*10*e,3-(e>.35?1:0),e<.2?3:2);}
 for(const[p,q,t]of fx)for(let i=0;i<9;i++){const z=i*.7,d=(T-t)*34;R(g,i%2?'#ffd257':'#fffdf5',p+Math.cos(z)*(5+d),q+Math.sin(z)*(4+d*.8),2,2);}};
// ---- the screen
export const surf=({h,pic,btn,stars,panel,close,after})=>({
 sakayAlon(p){
  const S=st.S;if(!st.gisingSiKai()){sfx('no');return this.toast('Kai goes home at 6 pm. Nobody surfs in the dark. Come back in the morning.');}
  if(!S.met.kai)return this.tao('kai');if(!p&&!S.alam.surf)return this.alamin('surf',q=>this.sakayAlon(q));
  const cv=h('canvas',{width:SW,height:SH,role:'img','aria-label':'You ride a curling wave. Kai calls the way.'}),g=lona(cv),z=cv._z||1,tawag=h('b.tawag',{'aria-hidden':'true',hidden:true},''),step=h('h3',{},''),tatak=h('b.tatak',{'aria-hidden':'true'},''),tabi=h('div.sakaytabi',{}),hakbang=t=>{isulat(step,t);isulat(tatak,t);},res=h('p.res',{role:'status'},''),
   go=btn('',()=>simula(),'big'),out=btn('Not now',()=>quit(),'plain'),more=btn('Paano?',()=>{quit();this.turo('surf',()=>this.sakayAlon('learn'));},'plain'),ing=btn('',()=>{S.alon.eng=eng()?0:1;salin();if(call)sigaw(call.k);},'plain'),note=st.alonNote(),laki=st.alonNgayon(),bilis=[[34,41],[38,46],[42,51]][laki];
  const eng=()=>S.alon.eng??(S.lang<2?1:0),salin=()=>{ing.textContent='English: '+(eng()?'on':'off');ing.setAttribute('aria-pressed',String(!!eng()));};
  let mode='ready',T=0,x=78,y=128,tx=78,ty=128,dako=1,hawak=null,sc=0,rows=[],fx=[],l=[],i=0,call=null,wait=0,wob=-9,tama=0,kab=0,tapos=0,alam=[],curl=0,liko=[],dati=128,dy=0,ikot=0,vx=0,vy=0,bakas=[],bT=0,mali=null;const an=tanghal(cv);
  const say=t=>{isulat(res,t);},quit=()=>{stop();removeEventListener('keydown',key,true);close();after();};
  const sigaw=(k,ay)=>{const[w,e]=TAWAG[k];say('Kai: “'+(ay?'Ay, ':'')+w+'!”'+(ay?' He changed his mind!':'')+(mode==='learn'||eng()?' It means '+e+'.'+(k===3?' A cutback: turn back toward the curl to slow down.':k===4?' The curl is coming: race ahead!':''):''));};
  const ayos=()=>{out.hidden=false;out.textContent=mode==='ready'?'Not now':mode==='learn'?'Enough for now':'Stop';more.hidden=go.hidden=mode!=='ready';ing.hidden=mode!=='go';
   // version 129: on a phone the buttons move up into the title bar once you leave the beach, so the bar below gives its room to the thumb pad. The picture keeps its size
   const P=lugar.closest('.panel'),ph=mode!=='ready'&&matchMedia('(max-width:700px),(pointer:coarse)').matches;P?.classList.toggle('sakay',ph);if(ph)tabi.append(out,ing);else if(out.parentNode===tabi){more.before(out);more.after(ing);}};
  const gitnaNa=()=>{x=tx=78;y=ty=128;dako=1;vx=vy=0;bakas=[];};
  const handa=f=>{mode='ready';rows=[];call=null;gitnaNa();if(f)S.alam.surf=1;hakbang(f?'You have it!':'Sunod kay Kai: follow Kai');say(f?'Now the real wave: twelve calls, and shells on the way.':note||'First ride today: '+(S.kwento.kai?'no lakas on the traveler’s board, and you get stronger':'-'+st.SURF+' lakas, but you get stronger')+' and find kabibe (seashells). '+(laki>1?'Big waves: +10 kabibe.':laki?'Good waves: +5 kabibe.':'The waves are small and slow.'));go.textContent='Tara!';ayos();more.hidden=!!f||more.hidden;};
  const una=(m,k)=>{liko=[];dy=ikot=0;dati=128;mode=m;l=k;i=0;rows=[];fx=[];call=null;wait=1.2;tama=kab=tapos=0;alam=[];gitnaNa();wob=-9;curl=0;ayos();};
  const learn=()=>{mali=null;una('learn',[0,2,1,3,4]);hakbang('Practice');say((pad()?'Slide on the pad':'Press anywhere and slide')+': the board moves the way your thumb moves. Nothing counts yet.');};
  const tunay=()=>{una('go',tawagan());mali=bawi(l,globalThis.dbg?.bawi?()=>.5:undefined);/* dbg.bawi: a play test asks for a ride with the change in it */hakbang('Kabibe: 0');say('Here we go! Listen to Kai.');};
  const simula=()=>{sfx('water');mode='labas';hawak=null;ayos();hakbang('Palabas: paddling out');say('From the beach, out past the white water. '+LAKTAW);an.simula((g,p,T)=>dalampasigan(g,p,false,T),tunay);};
  // which part of the wave the finger is in: a new part makes a small sound
  const saan=()=>taasan(ty)+(tx<56?10:tx>100?20:0),lipat=f=>{const was=saan();f();if(saan()!==was)sfx('tap');};
  const tapik=k=>{if(mode!=='learn'&&mode!=='go')return;lipat(()=>{if(k<3)ty=PUWESTO[k][1];else tx=PUWESTO[k][0];});};
  // keep your finger on the wave and slide: the board follows the finger anywhere on the face
  // version 113: the thumb can rest anywhere, also under the picture. The board moves the way the thumb moves (a little further), so the thumb never covers the surfer
  // version 121: on a phone there is a drawn pad under the picture for the thumb. Its little board shows where you steer. A thumb on the wave itself still works: then a round window beside it shows the surfer under it
  const HILA=1.4,kapit=e=>{const r=cv.getBoundingClientRect();hawak={id:e.pointerId,x:e.clientX,y:e.clientY,tx,ty,daliri:e.pointerType==='touch'&&e.clientY<r.bottom&&e.clientX>r.left&&e.clientX<r.right?[0,0]:null};saanDaliri(e);},saanDaliri=e=>{if(!hawak.daliri)return;const r=cv.getBoundingClientRect(),k=SW/r.width;hawak.daliri=[(e.clientX-r.left)*k,(e.clientY-r.top)*k];};
  const pad=()=>!!hila.offsetParent,galawPad=()=>{pato.style.left=(tx-14)/(SW-28)*100+'%';pato.style.top=(ty-80)/96*100+'%';hila.classList.toggle('hawak',!!hawak&&!hawak.daliri);};
  const silip=()=>{const[a,b]=hawak?.daliri||[];if(a==null||Math.hypot(a-x,b-y)>34)return;const q=b>112?[Math.max(27,Math.min(SW-27,x)),b-62]:[a<SW/2?a+58:a-58,Math.max(28,b)],n=25;g.save();O(g,'#2b1a12',q[0],q[1],n+2);O(g,'#ffd257',q[0],q[1],n+1);g.beginPath();g.arc(Math.round(q[0]),Math.round(q[1]),n,0,7);g.clip();(z>1?g.drawImage0:g.drawImage).call(g,cv,Math.round((x-n)*z),Math.round((y-n-12)*z),n*2*z,n*2*z,Math.round(q[0]-n),Math.round(q[1]-n),n*2,n*2);g.restore();};
  const dito=e=>{saanDaliri(e);const r=cv.getBoundingClientRect(),k=SW/r.width*HILA;lipat(()=>{tx=Math.max(14,Math.min(SW-14,hawak.tx+(e.clientX-hawak.x)*k));ty=Math.max(80,Math.min(176,hawak.ty+(e.clientY-hawak.y)*k));});if(tx<=14||tx>=SW-14){hawak.x=e.clientX;hawak.tx=tx;}if(ty<=80||ty>=176){hawak.y=e.clientY;hawak.ty=ty;}};
  const key=e=>{const k={ArrowUp:0,' ':1,ArrowDown:2,ArrowLeft:3,ArrowRight:4}[e.key];if(k==null||mode==='ready'||mode==='end')return;if(e.key===' '&&document.activeElement?.tagName==='BUTTON'&&document.activeElement!==go)return;e.preventDefault();e.stopPropagation();if(!e.repeat)tapik(k);};
  const pato=h('i',{}),hila=h('div.hila',{'aria-hidden':'true'},h('span',{},'Dito ang hinlalaki: thumb here'),h('div',{},pato)),lugar=h('div.cooking.laro.surf',{},h('div.dagatan',{},cv,tawag,tatak),h('div',{},step,res),hila);lugar.style.touchAction='none';lugar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();if(mode!=='learn'&&mode!=='go')return;try{lugar.setPointerCapture(e.pointerId);}catch{}kapit(e);});
  lugar.addEventListener('pointermove',e=>{if(mode!=='learn'&&mode!=='go')return;if(!hawak&&e.pointerType==='touch'&&e.buttons)return kapit(e);if(!hawak||e.pointerId!==hawak.id)return;dito(e);});
  for(const n of['pointerup','pointercancel'])lugar.addEventListener(n,e=>{if(hawak&&e.pointerId===hawak.id)hawak=null;});
  const tingnan=r=>{r.done=1;call=null;wait=mode==='learn'?.5:.2+Math.random()*.6;const[w,e]=TAWAG[r.k],ok=r.ok=tamaBa(r.k,x,y),lik=ok&&r.k===0&&ikot>0?'Bottom turn! ':ok&&r.k===2&&ikot<0?'Top turn! ':'';ikot=0;
   if(ok){tama++;kab+=r.k>2?2:1;fx.push([x,y-18,T]);sfx('good');if(!alam.includes(w))alam.push(w);say(mode==='learn'?'Tama! Right! '+w+' means '+e+'.':r.k===3?'Nice cutback! +2 kabibe.':r.k===4?'You outran the curl! +2 kabibe.':lik+'Tama! Right! +1 kabibe.');}
   else{wob=T;sfx('no');say('Wobble! '+w+' means '+e+'. You are still up.');if(mode==='learn')l.splice(i,0,r.k);}
   if(mode==='go')hakbang('Kabibe: '+kab);};
  const end=()=>{mode='end';stop();removeEventListener('keydown',key,true);const s=bituin(tama),r=st.umalon(tama,kab);st.learn(['alon']);this.grew(st.use(alam.map(w=>w.toLowerCase())));sfx('goal');this.scene.goal();
   panel(s>2?'Ang galing! Amazing!':s>1?'Magaling! Great ride!':'You made it to the beach!',h('div.served',{},h('div.parade',{},pic(person(WHO.kai,'d',0,'lift'),3),pic(person(WHO.me,'d',0,'lift'),3)),stars(s),h('p',{},'You followed Kai '+tama+' of '+HULI+' times. '+['','“First waves are hard. You stayed up!”','“You listen well. One more?”','“Every single one! Who taught you? Ah, me.”'][tama>11?3:s>1?2:1]),
     r?this.premyo({puso:{kai:r.puso},gamit:{kabibe:r.n},max:r.gain,pagod:S.kwento.kai?0:st.SURF}):h('p',{},'This one was just for fun, so the shells went back to the sea.'),r&&(r.dagdag||S.kwento.kai)?h('p.note',{},[r.dagdag?r.dagdag+' of the kabibe are from the '+ALON[laki][1]+' waves.':'',S.kwento.kai?'The traveler’s board did the work: no lakas used.':''].filter(Boolean).join(' ')):null),
    {small:true,foot:[btn('Isa pa! (One more!)',()=>{after();this.sakayAlon('ready');},'plain'),btn('Paalam!',()=>{close();after();})]});after();if(r&&r.n)this.kuha('kabibe',r.n);};
  let t0=performance.now(),last=t0,raf=0;const stop=()=>cancelAnimationFrame(raf);
  const galaw=n=>{/* version 153: the ride ends with its screen, whatever closed it: no more calls */if(!cv.isConnected){mode='end';removeEventListener('keydown',key,true);return;}raf=requestAnimationFrame(galaw);const dt=Math.min(.05,Math.max(0,(n-last)/1000)),on=mode==='go'||mode==='learn',K=hawak?110:70,C=hawak?15:12;last=n;T+=dt;if(an.hakbang())return;vx+=((tx-x)*K-vx*C)*dt;vy+=((ty-y)*K-vy*C)*dt;x=Math.max(10,Math.min(SW-10,x+vx*dt));y=Math.max(76,Math.min(180,y+vy*dt));if(on&&(bT+=dt)>.035){bT=0;bakas.push([x,y,T]);if(bakas.length>44)bakas.shift();}
   if(on&&dt){const v=(y-dati)/dt;if(dy>40&&v<-40&&y>140){liko.push([x,y,T,1]);ikot=1;sfx('water');}else if(dy<-40&&v>40&&y<116){liko.push([x,y,T,-1]);ikot=-1;sfx('water');}if(Math.abs(v)>40)dy=v;}dati=y;liko=liko.filter(q=>T-q[2]<.6);sc+=dt*(on?70:26);
   if(on){if(!call&&i<l.length&&(wait-=dt)<0){const k=l[i],m=mode==='go'&&mali&&mali.i===i?mali.k:null;call={k:m??k,p:0,s:i++,nr:i,v:tulin(bilis,i)*(m==null?1:.85)};if(m!=null)call.to=k;rows.push(call);sigaw(call.k);}
    if(call&&call.to!=null&&call.p>=BAWI){call.k=call.to;call.to=null;call.ay=1;sfx('tap');sigaw(call.k,1);}
    for(const r of rows){r.p+=(mode==='learn'?34:r.v)*dt/126;if(r.done)continue;const[pa,pb]=PUWESTO[r.k],sx=170-(170-pa)*r.p;if(r.p>=1||(r.p>.35&&sx-x<16&&Math.abs(pb-y)<22&&tamaBa(r.k,x,y)))tingnan(r);}rows=rows.filter(r=>r.p<1.8);
    if(!call&&i>=l.length&&(tapos+=dt)>1.5){if(mode==='learn'){if(l.length)handa(true);}else{mode='uwi';out.hidden=true;hawak=null;tawag.hidden=true;hakbang('Pauwi: riding in');say('The white water carries you back to the beach. '+LAKTAW);sfx('water');an.wakas((g,p,T)=>dalampasigan(g,p,true,T),end);return;}}}
   // the curl closes in while Kai calls Kanan, and falls back after
   const c=call?call.k:null;curl+=((c===4?Math.min(1,call.p*1.15):0)-curl)*Math.min(1,dt*5);
   fx=fx.filter(q=>T-q[2]<.8);if(mode==='ready'){usapan(g,T);silip();galawPad();if(!tawag.hidden)tawag.hidden=true;return;}alonan(g,{T,x,y,tx,ty,rows,call:c,wob:T-wob<.9,sc,fx,ilaw:on,curl,liko,vy,bakas});silip();galawPad();
   const t=call?(call.ay?'Ay, ':'')+TAWAG[c][0]+(call.to!=null?'...':'!'):'';if(tawag.textContent!==t){tawag.textContent=t;sabiKusa(t);tawag.hidden=!t;tawag.classList.toggle('talon',c>2);}};
  raf=requestAnimationFrame(galaw);salin();panel('Surf kasama si Kai',lugar,{small:true,locked:true,side:tabi,foot:[out,more,ing,go]});addEventListener('keydown',key,true);p==='learn'?learn():handa();}});
