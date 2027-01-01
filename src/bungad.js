// The opening and the closing of every mini game (version 121). One clock for all of them, so each game starts and ends in the same rhythm:
// opening = you arrive, you get ready, you are set. Closing = the result, then you celebrate. A tap (or Space, Enter) skips it, and so does "reduce motion".
import{A,PINTA,lona}from'./pintamenu.js';import*as PG5 from'./pintalaro.js';import{C}from'./pinta.js';
import{sfx}from'./audio.js';
const{R,O,L,N,person,WHO}=A;
// HABA = seconds of one opening or closing. DATING = until when you walk in, HANDA = until when you get ready (0 to 1)
export const HABA=2.4,DATING=.5,HANDA=.85,LAKTAW='Tap to skip.';
export const bahagi=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a)));
export const lambot=q=>q*q*(3-2*q);
export const tahimik=()=>!!(globalThis.dbg?.tulin||globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches); // dbg.tulin: old play tests may switch the scenes off
const TUNOG={simula:[[.06,'yapak'],[.2,'yapak'],[.34,'yapak'],[.6,'pick']],wakas:[[.5,'good']]};
// the two dark bands that open when a game begins and close when it ends
const tabing=(g,W,H,k)=>{const n=PINTA?H*.06*k:Math.round(H*.06*k);if(PINTA){if(n>.2){g.fillStyle='#4a2c33';g.fillRect(0,0,W,n);g.fillRect(0,H-n,W,n);g.fillStyle=C.oc;g.fillRect(0,n,W,1);g.fillRect(0,H-n-1,W,1);}return;}if(n>0){R(g,'#2b1a12',0,0,W,n);R(g,'#2b1a12',0,H-n,W,n);R(g,'#ffd257',0,n,W,1);R(g,'#ffd257',0,H-n-1,W,1);}};
// one player for each game: an.simula(draw, then) or an.wakas(draw, then), and the loop of the game calls an.hakbang() first: true = a scene is on, draw nothing else.
// draw(g, p, T): p goes 0 to 1, T = seconds. then() is called once
export const tanghal=(cv,oras=()=>performance.now())=>{const g=cv._g||cv.getContext('2d'),z=cv._z||1;let k=null;
 const alis=()=>{for(const[n,f]of[['pointerdown',baba],['pointerup',taas],['keydown',pindot]])globalThis.removeEventListener?.(n,f,true);cv.dataset&&(cv.dataset.yugto='');},
  wala=()=>{if(cv.isConnected||!k||!k.kita)return false;k=null;alis();return true;},
  baba=e=>{if(!wala()&&k&&!e.target?.closest?.('button'))k.diin=e.pointerId;},
  // the skip waits a moment after the finger lifts, so the same tap never lands on a button that comes next
  taas=e=>{if(!wala()&&k&&k.diin===e.pointerId&&k.laktaw==null)k.laktaw=oras()+90;},
  pindot=e=>{if(wala()||!k||(e.key!==' '&&e.key!=='Enter')||e.repeat)return;e.preventDefault();e.stopPropagation();if(k.laktaw==null)k.laktaw=oras();},
  una=(uri,guhit,tapos)=>{if(k)alis();if(tahimik()){k=null;return tapos();}k={uri,guhit,tapos,t0:oras(),i:0};if(cv.dataset)cv.dataset.yugto=uri;for(const[n,f]of[['pointerdown',baba],['pointerup',taas],['keydown',pindot]])globalThis.addEventListener?.(n,f,true);};
 return{get uri(){return k?k.uri:'';},simula:(d,f)=>una('simula',d,f),wakas:(d,f)=>una('wakas',d,f),
  hakbang(){if(!k)return false;k.kita=k.kita||cv.isConnected;const n=oras(),T=Math.max(0,n-k.t0)/1000,p=Math.min(1,T/HABA),l=TUNOG[k.uri];while(k.i<l.length&&p>=l[k.i][0])sfx(l[k.i++][1]);
   if(p>=1||(k.laktaw!=null&&n>=k.laktaw)){const f=k.tapos;k=null;alis();f();return true;}
   g.imageSmoothingEnabled=false;k.guhit(g,p,T);tabing(g,cv.width/z,cv.height/z,k.uri==='simula'?1-bahagi(p,HANDA,1):bahagi(p,0,.12));return true;}};};
// a game made of buttons (sungka, the lunch counter) has no picture of its own: its opening and closing get a small one
export const tagpo=({h,panel},uri,o,guhit,tapos)=>{if(tahimik())return tapos();const cv=h('canvas',{width:132,height:100,role:'img','aria-label':o.t});lona(cv);const an=tanghal(cv);let raf=0;const go=()=>{raf=requestAnimationFrame(go);if(!cv.isConnected||!an.hakbang())cancelAnimationFrame(raf);};
 panel(o.n,h('div.cooking.laro',{},cv,h('div',{},h('h3',{},o.t),h('p.res',{role:'status'},o.s+' '+LAKTAW))),{small:true,locked:true});an[uri](guhit,()=>{cancelAnimationFrame(raf);tapos();});go();};
// ---- small things the scenes share
const lakad=T=>[1,0,3,2][(T*7|0)%4],mula=(a,b,q)=>a+(b-a)*q;
const tayo=(g,id,d,fr,pose,x,y,s=1)=>{const c=person(WHO[id]||WHO.me,d,fr,pose);g.drawImage(c,Math.round(x-c.width*s/2),Math.round(y-c.height*s),c.width*s,c.height*s);};
const lundag=(T,k=0,h=5)=>Math.abs(Math.round(Math.sin(T*8+k)*h));
export const tala=(g,x,y,q,r=26)=>{if(q>0&&q<1)for(let i=0;i<14;i++){const a=i*.45;R(g,i%2?'#ffd257':'#fffdf5',x+Math.cos(a)*(5+q*r),y+Math.sin(a)*(4+q*r*.8),2,2);}};
const papel=(g,W,H,T)=>{for(let i=0;i<22;i++)R(g,['#ffd257','#e5503f','#5cb83f','#6fc3e8','#fffdf5'][i%5],N(i,3)*W+Math.sin(T*3+i)*4,(N(3,i)*H+T*(24+i%4*7))%H,2,i%2?2:3);};
export const puso=(g,x,y)=>{if(PINTA)return PG5.puso(g,x,y);R(g,'#2b1a12',x-4,y-3,9,5);R(g,'#2b1a12',x-3,y+1,7,3);R(g,'#2b1a12',x-1,y+3,3,3);for(const[a,b,w,h]of[[-3,-2,3,3],[1,-2,3,3],[-2,0,5,2],[-1,2,3,1],[0,3,1,1]])R(g,'#e5503f',x+a,y+b,w,h);};
const usok=(g,x,y,T,n=4)=>{for(let i=0;i<n;i++){const q=(T*.7+i/n)%1;O(g,'rgba(255,253,245,'+(.7-q*.6).toFixed(2)+')',x+Math.sin(T*2+i*2)*4+(i-n/2)*5,y-q*26,2+q*3);}};
// you, a little sad: you shake your head, and a drop of sweat falls
const iling=(g,x,y,T)=>{const d=['d','l','d','r'][(T*4|0)%4];tayo(g,'me',d,0,'',x,y);const q=T*1.4%1;R(g,'#6fc3e8',x+10,y-28+q*9,2,3);R(g,'#dff3f8',x+10,y-28+q*9,1,1);};
// how you feel at the end: you jump when it went well, or shake your head
const damdam=(g,ok,x,y,T)=>ok?tayo(g,'me','d',0,'lift',x,y-lundag(T)):iling(g,x,y,T);
// ---- fishing. pond = the picture of the game; the scene draws you in it
export const TIMBA=(g,x,y)=>{if(PINTA)return PG5.TIMBA(g,x,y);R(g,'#2b1a12',x-1,y-10,11,11);R(g,'#8f9aa3',x,y-9,9,9);R(g,'#c9d1d6',x+1,y-9,2,9);O(g,'#2f86ab',x+4,y-9,4,1);};
const pamingwit=(g,a,b,c,d)=>{if(PINTA)return PG5.pamingwit(g,a,b,c,d);L(g,'#2b1a12',a,b,c,d,3);L(g,'#b98955',a,b,c,d,1);};
export const isdaSimula=(pond,g,p,T)=>pond(g,{T,mode:'ready',ako:()=>{const a=lambot(bahagi(p,0,DATING)),b=lambot(bahagi(p,DATING,HANDA)),x=mula(-24,25,a);
 if(a<1){pamingwit(g,x+6,82,x-20,54);tayo(g,'me','r',lakad(T),'',x,92);TIMBA(g,Math.round(x-14),88+(lakad(T)%2));return;}
 TIMBA(g,2,90);tayo(g,'me','r',0,'work',x,92);const z=mula(2.45,.83,b);pamingwit(g,31,78,31+Math.cos(z)*36,78-Math.sin(z)*36);}});
export const isdaWakas=(pond,g,p,T,{ok,ic,laki})=>{const u=bahagi(p,0,.4),q=bahagi(p,.4,1);if(ok&&u<1)return pond(g,{T,mode:'huli',huli:u,laki,ic});
 pond(g,{T,mode:'ready',ako:()=>{TIMBA(g,2,90);if(!ok){
   // it got away: a splash far out, the line hangs loose
   const s=bahagi(p,0,.35);if(s<1){R(g,'rgba(255,255,255,.8)',86-Math.round(4+s*12),53,Math.round(8+s*24),1);for(let i=0;i<5;i++)R(g,'#fff',86+(i-2)*Math.round(3+s*5),52-Math.round(Math.sin(s*3.14)*(7+i%2*5)),2,2);O(g,'rgba(20,60,80,'+(.5-s*.5).toFixed(2)+')',98+s*26,60+s*8,9,3);tayo(g,'me','r',0,'lift',25,92);pamingwit(g,31,78,48,42);L(g,'#fffdf5',49,42,mula(80,53,s),mula(52,70,s),1);return;}
   pamingwit(g,42,92,47,48);L(g,'#fffdf5',48,48,50+Math.sin(T*3)*2,70,1);return iling(g,25,92,T);}
  // you hold it up, then it goes in the bucket
  const h=lundag(T),b=bahagi(p,.84,1);pamingwit(g,42,92,47,48);tayo(g,'me','d',0,b?'':'lift',25,92-(b?0:h));const X=mula(25,6,b),Y=b?mula(50,80,b)-Math.sin(b*3.14)*14:50-h;if(ic&&b<1)g.drawImage(ic,Math.round(X-10),Math.round(Y-10),20,20);tala(g,25,50,q*1.6%1);}});};
// ---- tumbang preso. court = the picture of the game
const TSINELAS=(g,x,y)=>{if(PINTA)return PG5.TSINELAS(g,x,y);R(g,'#2b1a12',x-4,y-6,9,12);R(g,'#3f8fd0',x-3,y-5,7,10);R(g,'#fff',x-2,y-3,2,2);R(g,'#fff',x+1,y-3,2,2);R(g,'#ffd257',x,y-5,1,3);};
export const presoSimula=(court,g,p,T,cx)=>{const a=lambot(bahagi(p,0,DATING)),l=bahagi(p,.3,DATING),b=bahagi(p,DATING,HANDA);court(g,{a:0,fly:null,hit:null,cx,T,cheer:false,bata:lambot(bahagi(p,0,.4)),lata:p<.3?null:Math.round(Math.abs(Math.cos(l*4.71))*24*(1-l)),ako:()=>{tayo(g,'me','u',a<1?lakad(T):0,b>0&&b<.45?'work':'',66,mula(136,100,a));if(b>=.3){const q=bahagi(b,.3,1);TSINELAS(g,66,Math.round(mula(92,70,q)-Math.sin(q*3.14)*16));}}});};
export const presoWakas=(court,g,p,T,{hits,cx})=>{court(g,{a:0,fly:null,hit:hits?.5:null,cx,T,cheer:hits>0,ako:()=>{damdam(g,hits>0,66,92,T);if(hits>0)TSINELAS(g,66,50-lundag(T));}});if(hits>2)papel(g,132,100,T);};
// ---- free throws. hagis = the picture of the game
const BOLA=(g,x,y)=>{if(PINTA)return PG5.BOLA(g,x,y);x=Math.round(x);y=Math.round(y);O(g,'#2b1a12',x,y,5);O(g,'#e0782a',x,y,4);R(g,'#8a3d1c',x,y-4,1,9);R(g,'#8a3d1c',x-4,y,9,1);};
export const bolaSimula=(hagis,g,p,T)=>hagis(g,{e:104,fly:null,good:false,T,ako:()=>{const a=lambot(bahagi(p,0,DATING)),b=bahagi(p,DATING,HANDA),x=mula(-16,26,a);tayo(g,'me','r',a<1?lakad(T):0,b>.1&&b<.75?'lift':a<1?'':'work',x,90);
 if(!b)BOLA(g,x+14,86-Math.abs(Math.sin(T*8))*20);else BOLA(g,mula(40,34,b),mula(72,64,b)-Math.sin(b*3.14)*34);}});
export const bolaWakas=(hagis,g,p,T,{hits})=>{hagis(g,{e:104,fly:null,good:false,T,saya:hits>0,ako:()=>{damdam(g,hits>0,44,92,T);BOLA(g,hits?44:62,hits?46-lundag(T):87);}});if(hits>2)papel(g,132,100,T);};
// ---- pounding rice. bayuhan = the picture of the game; the scene draws the two of you (its own y is 26 lower)
const PAMBAYO=(g,x,y,d=0)=>{if(PINTA)return PG5.PAMBAYO(g,x,y,d);L(g,'#2b1a12',x-1-d,y-34,x-1,y,5);L(g,'#8a5a35',x-d,y-34,x,y,3);L(g,'#c98d52',x-d,y-34,x,y,1);};
export const bayoSimula=(bayuhan,g,p,T)=>bayuhan(g,1,1,0,{tao:()=>{const a=lambot(bahagi(p,0,DATING)),b=bahagi(p,DATING,HANDA),x=mula(-20,36,a),y=mula(152,96,a);if(a<1){PAMBAYO(g,x+9,72);PAMBAYO(g,y-7,72);tayo(g,'me','r',lakad(T),'work',x,76);tayo(g,'lola','l',lakad(T+.2),'work',y,76);return;}
 const t=b<.7;tayo(g,'me','r',0,t?'work':'lift',36,76);tayo(g,'lola','l',0,t?'lift':'lift',96,76);if(t){PAMBAYO(g,45,72);PAMBAYO(g,89,72);}
 // Lola pours the palay in
 },ibabaw:()=>{const b=bahagi(p,DATING,HANDA);if(b>0&&b<.8)for(let i=0;i<16;i++){const q=(b*3+i/16)%1;R(g,i%3?'#e0b85c':'#c98a2c',mula(84,66,q)+N(i,2)*6-3,mula(36,56,q)-Math.sin(q*3.14)*8,2,1);}if(b>=.7){const q=bahagi(b,.7,1);const pole=(x,d)=>{const h=q,y=58-h*13,z=x-d*(13+h*5);if(PINTA)return PG5.poste(g,z,y-30,x,y);L(g,'#2b1a12',z-1,y-30,x-1,y,5);L(g,'#8a5a35',z,y-30,x,y,3);L(g,'#c98d52',z,y-30,x,y,1);};pole(61,1);pole(71,-1);}}});
// a flat basket of white rice
const BILAO=(g,x,y)=>{if(PINTA)return PG5.BILAO(g,x,y);O(g,'#2b1a12',x,y,15,5);O(g,'#c98d52',x,y,14,4);O(g,'#fffdf5',x,y-2,11,3);O(g,'#f4e6c0',x,y-1,9,1);};
export const bayoWakas=(bayuhan,g,p,T,{ok})=>{const q=lambot(bahagi(p,0,.4));bayuhan(g,1,1,0,{tao:()=>{PAMBAYO(g,14,78,-6);PAMBAYO(g,118,78,6);const h=q<1?0:lundag(T);tayo(g,'me',q<1?'r':'d',0,q<1?'work':'lift',36,76-h);tayo(g,'lola',q<1?'l':'d',0,(T*5|0)%2||q<1?'work':'',96,76-(ok?lundag(T,1,3):0));},ibabaw:()=>{BILAO(g,mula(66,36,q),q<1?mula(56,38,q)-Math.sin(q*3.14)*10:38-lundag(T));if(ok&&q>=1)tala(g,36,34,(p*2.2)%1);}});};
// ---- cooking: Lola’s kitchen, seen from the door (156 by 192)
const kusina=(g,T,apoy)=>{if(PINTA)return PG5.kusina(g,T,apoy);for(let x=0;x<156;x+=12){R(g,x/12%2?'#e3bf7e':'#d9b16c',x,0,12,122);R(g,'#b98a4a',x,0,1,122);}R(g,'#6e4526',12,14,46,40);R(g,'#8fd8f0',15,17,40,34);O(g,'#fffdf5',28,27,6,3);R(g,'#5cb83f',15,43,40,8);R(g,'#6e4526',34,17,2,34);R(g,'#8a5a35',80,38,66,5);R(g,'#6e4526',80,43,66,2);for(const[x,c]of[[86,'#c96a3a'],[104,'#3b4048'],[124,'#3f8f5a']]){R(g,'#2b1a12',x-1,23,14,15);R(g,c,x,24,12,14);R(g,'rgba(255,255,255,.35)',x+1,25,2,11);}
 for(let y=122;y<192;y+=10){R(g,y/10%2<1?'#8f6034':'#99683a',0,y,156,10);R(g,'#75492a',0,y+9,156,1);}g.drawImage(A.KALAN(),24,62,108,80);if(apoy<1)for(const x of[42,86])R(g,'#2b1a12',x+2,112,20,23);else for(const x of[46,90])for(let i=0;i<3;i++){const z=10+Math.sin(T*11+i*2)*4;R(g,'#e5503f',x+i*5,132-z,5,z);R(g,'#ffd257',x+1+i*5,132-z*.5,3,z*.5);}};
export const lutoSimula=(g,p,T)=>{const a=lambot(bahagi(p,0,DATING)),b=bahagi(p,DATING,HANDA),x=mula(-28,40,a);kusina(g,T,b>.35?1:0);if(b>.4)usok(g,54,82,T);tayo(g,'lola',a<1?'l':'d',0,a<1&&(T*5|0)%2?'lift':'',122,182,2);tayo(g,'me',a<1?'r':'u',a<1?lakad(T):0,a<1?'':b<.45?'work':'lift',x,184,2);
 if(b>.6&&PINTA)PG5.sandok(g,x);else if(b>.6){R(g,'#2b1a12',x+20,104,6,30);R(g,'#b98955',x+21,105,4,28);O(g,'#2b1a12',x+23,102,7,6);O(g,'#c9d1d6',x+23,102,5,4);}tala(g,98,122,bahagi(b,.35,1),20);};
export const lutoWakas=(g,p,T,{plato})=>{kusina(g,T,1);const q=lambot(bahagi(p,0,.45)),up=q>=1,Y=mula(84,78,q)-Math.sin(q*3.14)*26-(up?lundag(T,0,6):0),X=mula(54,56,q),s=1+q;usok(g,54,80,T);tayo(g,'lola','d',0,up&&(T*5|0)%2?'lift':'work',122,182-(up?lundag(T,1,4):0),2);tayo(g,'me',up?'d':'u',0,'lift',56,184-(up?lundag(T,0,6):0),2);if(up)tala(g,56,Y+4,(p*2.4)%1,44);
 const w=34*s,hh=26*s;g.drawImage(plato,Math.round(X-w/2),Math.round(Y-hh/2+14),Math.round(w),Math.round(hh));usok(g,X,Y,T,3);};
// ---- sungka under the mango tree
const lilim=g=>{if(PINTA)return PG5.lilim(g);R(g,'#86cf5a',0,0,132,100);for(let i=0;i<70;i++)R(g,i%2?'#6dbb49':'#a5e374',N(i,3)*130,N(i,7)*98,1,2);g.drawImage(A.tree('mangga',true),44,2);O(g,'rgba(40,60,30,.22)',66,72,60,18);R(g,'#c9824a',20,60,92,28);for(let x=20;x<112;x+=8)R(g,'#e0a868',x,60,4,28);R(g,'#8a4a2a',20,60,92,1);R(g,'#8a4a2a',20,87,92,1);};
const sungkaan=(g,n)=>{if(PINTA)return PG5.sungkaan(g,n);O(g,'#2b1a12',66,74,31,8);O(g,'#8a5a35',66,73,30,7);O(g,'#a87245',66,72,29,5);O(g,'#5f3b20',42,73,4,3);O(g,'#5f3b20',90,73,4,3);for(let i=0;i<7;i++)for(const y of[70,75]){R(g,'#5f3b20',49+i*5,y,4,3);if(i<n)R(g,'#fffdf5',50+i*5,y,2,2);}};
export const sungkaSimula=(g,p,T)=>{const a=lambot(bahagi(p,0,DATING)),b=bahagi(p,DATING,HANDA);lilim(g);sungkaan(g,Math.floor(b*7.9));tayo(g,'me','r',a<1?lakad(T):0,a<1?'':'work',mula(-16,24,a),88);tayo(g,'andres','l',a<1?lakad(T+.3):0,a<1?'':'work',mula(148,108,a),88);if(b>0&&b<1)for(let i=0;i<12;i++){const q=(b*3+i/12)%1;R(g,i%2?'#fffdf5':'#f3ddaa',48+b*30+N(i,4)*10,44+q*28,2,2);}};
export const sungkaWakas=(g,p,T,{panalo})=>{const q=bahagi(p,0,.4),up=q>=1,D=panalo>=0?42:90;lilim(g);sungkaan(g,Math.floor(7*(1-q)));for(let i=0;i<10;i++){const s=bahagi(q*1.6-i*.06,0,1);if(s>0&&s<1)R(g,'#fffdf5',mula(50+i*4,D,s),72-Math.sin(s*3.14)*18,2,2);}if(up)O(g,'#fffdf5',D,72,4,3);
 tayo(g,'me',up?'d':'r',0,up&&panalo>=0?'lift':'work',24,88-(up&&panalo>=0?lundag(T):0));tayo(g,'andres',up?'d':'l',0,up&&panalo<=0?'lift':'work',108,88-(up&&panalo<=0?lundag(T,1):0));if(up)tala(g,panalo>=0?24:108,60,(p*2.2)%1);};
// ---- lunch at your kainan. o.tao = who is in line, o.ulam = the plates on the counter
const kainan=(g,T,ulam,n)=>{if(PINTA)return PG5.kainan(g,T,ulam,n);R(g,'#d9b16c',0,0,132,62);for(let x=0;x<132;x+=11)R(g,'#c99b56',x,0,1,62);R(g,'#b7a58a',0,62,132,38);for(let i=0;i<30;i++)R(g,i%2?'#a8967a':'#c6b69c',N(i,3)*130,66+N(3,i)*32,3,1);for(let x=0;x<132;x+=12){R(g,x/12%2?'#fffdf5':'#e5503f',x,0,12,10);O(g,x/12%2?'#fffdf5':'#e5503f',x+6,10,5,3);}return()=>{R(g,'#2b1a12',13,53,106,21);R(g,'#8a5a35',14,56,104,17);for(let x=14;x<118;x+=13)R(g,'#6e4526',x,58,1,15);R(g,'#c98d52',12,52,108,5);ulam.forEach((c,i)=>{if(i<n)g.drawImage(c,18+i*33,37,28,21);});};};
export const kainSimula=(g,p,T,{tao,ulam})=>{const a=lambot(bahagi(p,0,DATING)),b=bahagi(p,DATING,HANDA),mesa=kainan(g,T,ulam,Math.ceil(bahagi(p,.3,HANDA)*ulam.length));tayo(g,'me',a<1?'r':'d',a<1?lakad(T):0,b>.5&&(T*5|0)%2?'lift':a<1?'':'work',mula(-14,66,a),54);mesa();tao.slice(0,3).forEach((id,i)=>{const q=lambot(bahagi(p,.2+i*.1,.6+i*.12));tayo(g,id,q<1?'l':'u',q<1?lakad(T+i*.2):0,'',mula(150,38+i*28,q),94);});};
export const kainWakas=(g,p,T,{tao,ulam})=>{const mesa=kainan(g,T,ulam,ulam.length);tayo(g,'me','d',0,(T*4|0)%2?'lift':'',66,54-(p>.4?lundag(T,0,3):0));mesa();tao.slice(0,3).forEach((id,i)=>{const q=bahagi(p,.35+(2-i)*.08,1);tayo(g,id,q>0?'r':'u',q>0?lakad(T+i*.2):0,!q&&(T*5|0)%2?'lift':'',mula(38+i*28,160,q),94-(q?0:lundag(T,i,3)));if(q>0&&q<.6)puso(g,Math.round(mula(38+i*28,160,q)),62-Math.round(q*14));});for(let i=0;i<6;i++){const q=bahagi(p,.05+i*.05,.4+i*.05);if(q>0&&q<1){const x=mula(40+i*10,66,q),y=mula(74,40,q)-Math.sin(q*3.14)*22;if(PINTA)PG5.barya(g,x,y);else{O(g,'#2b1a12',x,y,3);O(g,'#ffd257',x,y,2);}}}};
