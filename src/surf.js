// Surfing: you ride the face of a curling wave, seen from the side. Kai calls a direction in Tagalog and you steer there. Nobody falls, a wrong turn is only a wobble.
// The beach itself is in dagat.js, the rules are in state.js.
import*as A from'./art.js';
import*as st from'./state.js';
import{TAWAG,ALON}from'./lang.js';
import{sfx}from'./audio.js';
const{R,O,N,mk,art,tree,person,WHO}=A;
// version 110: the wave curls behind you (on the left) and you ride up and down its face. The calls: 0 Taas (up), 1 Gitna (middle), 2 Baba (down),
// 3 Kaliwa (left: a cutback, back toward the curl to slow down), 4 Kanan (right: race ahead of the curl). PUWESTO = where the shell of each call waits
export const SW=156,SH=204,HULI=12,PUWESTO=[[78,92],[78,128],[78,164],[30,128],[126,128]];
export const taasan=y=>y<110?0:y<146?1:2;
// the calls of one ride: three to the side at moments nobody can guess (never one of the first two calls, never two in a row), left and right taking turns, and the same height never comes twice in a row
export const tawagan=(n=HULI,r=Math.random)=>{const j=new Set();for(let k=0;j.size<3&&k<200;k++){const i=2+(r()*(n-2)|0);if(!j.has(i)&&!j.has(i-1)&&!j.has(i+1))j.add(i);}const l=[];let last=1,tabi=r()>.5?3:4;for(let i=0;i<n;i++){if(j.has(i)){l.push(tabi);tabi=7-tabi;continue;}last=(last+1+(r()>.5?1:0))%3;l.push(last);}return l;};
// how fast one call comes in: the ride gets faster toward the end, and every call has its own pace
export const tulin=([a,b],nr,r=Math.random)=>(a+(b+12-a)*(nr-1)/(HULI-1))*(.9+r()*.3);
export const bituin=n=>n>10?3:n>6?2:1;
export const tamaBa=(k,x,y)=>k<3?taasan(y)===k:k===3?x<56:x>100;
// ---- pictures. KULAY = the colors of the three boards
export const KULAY=[['#ffd257','#e5503f'],['#3f8fd0','#fffdf5'],['#e5503f','#ffd257']];
export const KABIBE=()=>art('kabibe',()=>mk(12,11,g=>{O(g,'#ffd9c9',6,5,4,3);R(g,'#f08a78',4,3,1,5);R(g,'#f08a78',6,2,1,6);R(g,'#f08a78',8,3,1,5);R(g,'#f2a48c',5,8,3,2);}));
const put=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));
// o: x, y = where you are, tx, ty = where your finger is, rows = the shells coming (k = which call, p = 0 far away, 1 = here), call = what Kai calls now, wob = wobbling, sc = how far the water moved, curl = how close the curl is (0 to 1)
export const alonan=(g,o)=>{
 const{T,x=78,y=128,rows=[],call=null,wob=false,sc=T*40,fx=[],ilaw=false,tx=x,ty=y,curl=0}=o;g.imageSmoothingEnabled=false;
 // sky, the far sea, and Kai on a sandbar
 R(g,'#a9def2',0,0,SW,60);O(g,'#ffd257',134,16,8,8);R(g,'#57b8e0',0,46,SW,14);for(let i=0;i<12;i++)R(g,'#8fd8f0',N(i,3)*150,48+N(i,7)*9,8,1);
 O(g,'#eed79a',28,50,30,6);R(g,'#dcc07c',6,52,44,1);put(g,tree('niyog',true),48,50);put(g,person(WHO.kai,'d',0,call!=null?'lift':''),20,50);
 // the face of the wave: lighter near the lip, darker at the foot, with streaks running back toward the curl
 for(const[c,a,b]of[['#6cc6e6',58,34],['#4fb0d8',92,36],['#3a9bd0',128,36],['#2f86bd',164,28]])R(g,c,0,a,SW,b);
 if(ilaw)R(g,'rgba(255,253,245,.15)',0,[74,110,146][taasan(y)],SW,36);
 for(let i=0;i<64;i++){const a=((N(i,3)*196-sc*1.6)%196+196)%196-20,b=66+N(i,7)*120;R(g,i%3?'#8fd8f0':'#57b8e0',a,b,6+N(i,5)*10,1);}
 for(let a=0;a<SW;a+=2){const l=60+Math.sin((a+sc)/19)*3;R(g,'#fffdf5',a,l-3,2,4);R(g,'#dff3f8',a,l+1,2,3);}
 R(g,'#2a78ad',0,190,SW,14);for(let a=0;a<SW;a+=2)R(g,'#dff3f8',a,190+Math.sin(a/11+T*3)*1.5,2,2);
 // the shells Kai is calling you to
 for(const r of rows){const[a,b]=PUWESTO[r.k],p=r.p,sx=p<1?170-(170-a)*p:a-(p-1)*150;if(sx<-8||(r.done&&r.ok))continue;put(g,KABIBE(),sx,b+5+Math.sin(T*4+r.s));}
 // the curl behind you: a dark tube with a white edge, and the lip throwing over it
 const lapit=-8+curl*36;for(let b=58;b<192;b++){const w=Math.round(24+Math.sin((b-58)/134*3.14)*20+lapit);if(w<1)continue;R(g,'#1f6a9c',0,b,w,1);R(g,'#2f86bd',0,b,Math.max(0,w-12),1);R(g,'#fffdf5',w-2+Math.round(Math.sin(b/6+T*10)*2),b,4,1);}
 O(g,'#fffdf5',lapit+22,62,24,7);O(g,'#dff3f8',lapit+16,66,16,4);for(let i=0;i<12;i++){const q=(T*1.7+i/12)%1;R(g,'#fffdf5',lapit+34+q*26+N(i,2)*8,66+q*q*40+N(i,9)*10,2,2);}
 // you, from the side, with spray behind the board
 for(let i=0;i<9;i++){const q=(T*2+i/9)%1;R(g,'#fffdf5',x-12-q*24,y+3-q*(i%2?9:3),2,2);}
 const w=wob?Math.sin(T*24)*3:0,[a,b]=KULAY[st.S?.alon?.kulay||0];g.save();g.translate(Math.round(x),Math.round(y+w));g.rotate(Math.max(-40,Math.min(40,ty-y))*.013+w*.03);O(g,'#2b1a12',0,2,14,3);O(g,a,0,2,13,2);R(g,b,-9,1,18,1);g.drawImage(person(WHO.me,'r',Math.abs(tx-x)+Math.abs(ty-y)>8?1:0,'work'),-13,-33);g.restore();
 for(const[p,q,t,d]of o.liko||[])for(let i=0;i<14;i++){const e=T-t,z=(i/13-.5)*1.5,v=30+N(i,4)*26;R(g,i%3?'#fffdf5':'#dff3f8',p-8-Math.cos(z)*v*e*1.3,q+d*(4+Math.cos(z)*v*e)-d*e*e*38+Math.sin(z)*10*e,3-(e>.35?1:0),2);}
 for(const[p,q,t]of fx)for(let i=0;i<9;i++){const z=i*.7,d=(T-t)*34;R(g,i%2?'#ffd257':'#fffdf5',p+Math.cos(z)*(5+d),q+Math.sin(z)*(4+d*.8),2,2);}};
// ---- the screen
export const surf=({h,pic,btn,stars,panel,close,after})=>({
 sakayAlon(p){
  const S=st.S;if(!st.gisingSiKai()){sfx('no');return this.toast('Kai goes home at 6 pm. Nobody surfs in the dark. Come back in the morning.');}
  if(!S.met.kai)return this.tao('kai');if(!p&&!S.alam.surf)return this.alamin('surf',q=>this.sakayAlon(q));
  const cv=h('canvas',{width:SW,height:SH,role:'img','aria-label':'You ride a curling wave. Kai calls the way.'}),g=cv.getContext('2d'),tawag=h('b.tawag',{'aria-hidden':'true',hidden:true},''),step=h('h3',{},''),res=h('p.res',{role:'status'},''),
   go=btn('',()=>simula(),'big'),out=btn('Not now',()=>quit(),'plain'),more=btn('Paano?',()=>{quit();this.turo('surf',()=>this.sakayAlon('learn'));},'plain'),ing=btn('',()=>{S.alon.eng=eng()?0:1;salin();if(call)sigaw(call.k);},'plain'),note=st.alonNote(),laki=st.alonNgayon(),bilis=[[34,41],[38,46],[42,51]][laki];
  const eng=()=>S.alon.eng??(S.lang<2?1:0),salin=()=>{ing.textContent='English: '+(eng()?'on':'off');ing.setAttribute('aria-pressed',String(!!eng()));};
  let mode='ready',T=0,x=78,y=128,tx=78,ty=128,dako=1,hawak=null,sc=0,rows=[],fx=[],l=[],i=0,call=null,wait=0,wob=-9,tama=0,kab=0,tapos=0,alam=[],curl=0,liko=[],dati=128,dy=0,ikot=0;
  const say=t=>{res.textContent=t;},quit=()=>{stop();removeEventListener('keydown',key,true);close();after();};
  const sigaw=k=>{const[w,e]=TAWAG[k];say('Kai: “'+w+'!”'+(mode==='learn'||eng()?' It means '+e+'.'+(k===3?' A cutback: turn back toward the curl to slow down.':k===4?' The curl is coming: race ahead!':''):''));};
  const ayos=()=>{out.hidden=false;out.textContent=mode==='ready'?'Not now':mode==='learn'?'Enough for now':'Stop';more.hidden=go.hidden=mode!=='ready';ing.hidden=mode!=='go';};
  const gitnaNa=()=>{x=tx=78;y=ty=128;dako=1;};
  const handa=f=>{mode='ready';rows=[];call=null;gitnaNa();if(f)S.alam.surf=1;step.textContent=f?'You have it!':'Sunod kay Kai: follow Kai';say(f?'Now the real wave: twelve calls, and shells on the way.':note||'First ride today: '+(S.kwento.kai?'no lakas on the traveler’s board, and you get stronger':'-'+st.SURF+' lakas, but you get stronger')+' and find kabibe (seashells). '+(laki>1?'Big waves: +10 kabibe.':laki?'Good waves: +5 kabibe.':'The waves are small and slow.'));go.textContent='Tara!';ayos();more.hidden=!!f||more.hidden;};
  const una=(m,k)=>{liko=[];dy=ikot=0;dati=128;mode=m;l=k;i=0;rows=[];fx=[];call=null;wait=1.2;tama=kab=tapos=0;alam=[];gitnaNa();wob=-9;curl=0;ayos();};
  const learn=()=>{una('learn',[0,2,1,3,4]);step.textContent='Practice';say('Keep your finger on the wave and slide to where Kai calls. Nothing counts yet.');};
  const simula=()=>{sfx('water');una('go',tawagan());step.textContent='Kabibe: 0';say('Here we go! Listen to Kai.');};
  // which part of the wave the finger is in: a new part makes a small sound
  const saan=()=>taasan(ty)+(tx<56?10:tx>100?20:0),lipat=f=>{const was=saan();f();if(saan()!==was)sfx('tap');};
  const tapik=k=>{if(mode!=='learn'&&mode!=='go')return;lipat(()=>{if(k<3)ty=PUWESTO[k][1];else tx=PUWESTO[k][0];});};
  // keep your finger on the wave and slide: the board follows the finger anywhere on the face
  const dito=e=>{const r=cv.getBoundingClientRect();lipat(()=>{tx=Math.max(14,Math.min(SW-14,(e.clientX-r.left)/r.width*SW));ty=Math.max(80,Math.min(176,(e.clientY-r.top)/r.height*SH));});};
  const key=e=>{const k={ArrowUp:0,' ':1,ArrowDown:2,ArrowLeft:3,ArrowRight:4}[e.key];if(k==null||mode==='ready'||mode==='end')return;if(e.key===' '&&document.activeElement?.tagName==='BUTTON'&&document.activeElement!==go)return;e.preventDefault();e.stopPropagation();if(!e.repeat)tapik(k);};
  cv.style.touchAction='none';cv.addEventListener('pointerdown',e=>{e.preventDefault();if(mode!=='learn'&&mode!=='go')return;try{cv.setPointerCapture(e.pointerId);}catch{}hawak={id:e.pointerId};dito(e);});
  cv.addEventListener('pointermove',e=>{if(!hawak||e.pointerId!==hawak.id||(mode!=='learn'&&mode!=='go'))return;dito(e);});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(hawak&&e.pointerId===hawak.id)hawak=null;});
  const tingnan=r=>{r.done=1;call=null;wait=mode==='learn'?.5:.2+Math.random()*.6;const[w,e]=TAWAG[r.k],ok=r.ok=tamaBa(r.k,x,y),lik=ok&&r.k===0&&ikot>0?'Bottom turn! ':ok&&r.k===2&&ikot<0?'Top turn! ':'';ikot=0;
   if(ok){tama++;kab+=r.k>2?2:1;fx.push([x,y-18,T]);sfx('good');if(!alam.includes(w))alam.push(w);say(mode==='learn'?'Tama! Right! '+w+' means '+e+'.':r.k===3?'Nice cutback! +2 kabibe.':r.k===4?'You outran the curl! +2 kabibe.':lik+'Tama! Right! +1 kabibe.');}
   else{wob=T;sfx('no');say('Wobble! '+w+' means '+e+'. You are still up.');if(mode==='learn')l.splice(i,0,r.k);}
   if(mode==='go')step.textContent='Kabibe: '+kab;};
  const end=()=>{mode='end';stop();removeEventListener('keydown',key,true);const s=bituin(tama),r=st.umalon(tama,kab);st.learn(['alon']);this.grew(st.use(alam.map(w=>w.toLowerCase())));sfx('goal');this.scene.goal();
   panel(s>2?'Ang galing! Amazing!':s>1?'Magaling! Great ride!':'You made it to the beach!',h('div.served',{},h('div.parade',{},pic(person(WHO.kai,'d',0,'lift'),3),pic(person(WHO.me,'d',0,'lift'),3)),stars(s),h('p',{},'You followed Kai '+tama+' of '+HULI+' times. '+['','“First waves are hard. You stayed up!”','“You listen well. One more?”','“Every single one! Who taught you? Ah, me.”'][tama>11?3:s>1?2:1]),
     r?h('p.new',{},'+'+r.n+' kabibe'+(r.dagdag?' ('+r.dagdag+' from the '+ALON[laki][1]+' waves)':'')+(r.puso?', and a heart from Kai':'')):h('p',{},'This one was just for fun, so the shells went back to the sea.'),r?h('p',{},(r.gain?'Your lakas bar now holds '+r.max+' (+'+r.gain+'). ':'')+(S.kwento.kai?'The traveler’s board did the work: no lakas used.':'Tired for today: -'+st.SURF+' lakas')):null),
    {small:true,foot:[btn('Isa pa! (One more!)',()=>{after();this.sakayAlon('ready');},'plain'),btn('Paalam!',()=>{close();after();})]});after();if(r&&r.n)this.kuha('kabibe',r.n);};
  let t0=performance.now(),last=t0,raf=0;const stop=()=>cancelAnimationFrame(raf);
  const galaw=n=>{raf=requestAnimationFrame(galaw);const dt=Math.min(.05,Math.max(0,(n-last)/1000)),on=mode==='go'||mode==='learn',bil=Math.min(1,dt*(hawak?16:9));last=n;T+=dt;x+=(tx-x)*bil;y+=(ty-y)*bil;
   if(on&&dt){const v=(y-dati)/dt;if(dy>40&&v<-40&&y>140){liko.push([x,y,T,1]);ikot=1;sfx('water');}else if(dy<-40&&v>40&&y<116){liko.push([x,y,T,-1]);ikot=-1;sfx('water');}if(Math.abs(v)>40)dy=v;}dati=y;liko=liko.filter(q=>T-q[2]<.6);sc+=dt*(on?70:26);
   if(on){if(!call&&i<l.length&&(wait-=dt)<0){const k=l[i];call={k,p:0,s:i++,nr:i,v:tulin(bilis,i)};rows.push(call);sigaw(k);}
    for(const r of rows){r.p+=(mode==='learn'?34:r.v)*dt/126;if(!r.done&&r.p>=1)tingnan(r);}rows=rows.filter(r=>r.p<1.8);
    if(!call&&i>=l.length&&(tapos+=dt)>1.5){if(mode==='learn'){if(l.length)handa(true);}else return end();}}
   // the curl closes in while Kai calls Kanan, and falls back after
   const c=call?call.k:null;curl+=((c===4?Math.min(1,call.p*1.15):0)-curl)*Math.min(1,dt*5);
   fx=fx.filter(q=>T-q[2]<.8);alonan(g,{T,x,y,tx,ty,rows,call:c,wob:T-wob<.9,sc,fx,ilaw:on,curl,liko});
   const t=call?TAWAG[c][0]+'!':'';if(tawag.textContent!==t){tawag.textContent=t;tawag.hidden=!t;tawag.classList.toggle('talon',c>2);}};
  raf=requestAnimationFrame(galaw);salin();panel('Surf kasama si Kai',h('div.cooking.laro.surf',{},h('div.dagatan',{},cv,tawag),h('div',{},step,res)),{small:true,locked:true,foot:[out,more,ing,go]});addEventListener('keydown',key,true);p==='learn'?learn():handa();}});
