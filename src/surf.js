// Surfing: Kai stands on the beach and calls the way in Tagalog, you steer there. Nobody falls, a wrong turn is only a wobble.
// The beach itself is in dagat.js, the rules are in state.js.
import*as A from'./art.js';
import*as st from'./state.js';
import{TAWAG,ALON}from'./lang.js';
import{sfx}from'./audio.js';
const{R,O,N,mk,art,tree,person,WHO}=A;
export const SW=156,SH=204,X=[34,78,122],TINGIN=146,HULI=12; // where a call is checked, and how many calls in one ride
const LIGTAS=.95,DAAN=20; // how long a jump clears the log, how close to the middle of a lane is close enough
export const lane=x=>x<56?0:x<100?1:2;
// the calls of one ride: three jumps at moments nobody can guess (never one of the first two calls, never two in a row), and the same side never comes twice in a row
export const tawagan=(n=HULI,r=Math.random)=>{const j=new Set();for(let k=0;j.size<3&&k<200;k++){const i=2+(r()*(n-2)|0);if(!j.has(i)&&!j.has(i-1)&&!j.has(i+1))j.add(i);}const l=[];let last=1;for(let i=0;i<n;i++){if(j.has(i)){l.push(3);continue;}last=(last+1+(r()>.5?1:0))%3;l.push(last);}return l;};
// how fast one call comes in: the ride gets faster toward the end, and every call has its own pace
export const tulin=([a,b],nr,r=Math.random)=>(a+(b+12-a)*(nr-1)/(HULI-1))*(.9+r()*.3);
export const bituin=n=>n>10?3:n>6?2:1;
export const tamaBa=(k,x,talon)=>k===3?talon<LIGTAS:Math.abs(x-X[k])<DAAN;
// ---- pictures. KULAY = the colors of the three boards
export const KULAY=[['#ffd257','#e5503f'],['#3f8fd0','#fffdf5'],['#e5503f','#ffd257']];
export const KABIBE=()=>art('kabibe',()=>mk(12,11,g=>{O(g,'#ffd9c9',6,5,4,3);R(g,'#f08a78',4,3,1,5);R(g,'#f08a78',6,2,1,6);R(g,'#f08a78',8,3,1,5);R(g,'#f2a48c',5,8,3,2);}));
const LUMOT=()=>art('lumot',()=>mk(24,14,g=>{for(let i=0;i<5;i++)O(g,i%2?'#3f8a3a':'#5aa648',4+i*4,7+(i%2)*2-1,3,3);R(g,'#8fd36a',6,4,3,1);R(g,'#8fd36a',14,5,3,1);}));
const TROSO=w=>art('troso'+w,()=>mk(w,10,g=>{R(g,'#7a5228',2,2,w-4,6);R(g,'#a8713f',2,2,w-4,2);for(let i=0;i<w/14;i++)R(g,'#5a3a1c',8+i*14,5,5,1);}));
const put=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));
// o: x = where you are, to = the lane you steer to, rows, call = what Kai calls now, air = how high, wob = wobbling, o.sc = how far the water moved
export const alonan=(g,o)=>{
 const{T,x=78,to=1,rows=[],call=null,air=0,wob=false,sc=T*18,fx=[],ilaw=false,tx=X[to]}=o,h=62;g.imageSmoothingEnabled=false;
 R(g,'#3a9bd0',0,0,SW,SH);for(let i=0;i<70;i++)R(g,i%3?'#57b8e0':'#8fd8f0',N(i,3)*150,(N(i,7)*220+sc)%220-10,8+N(i,5)*8,1);for(const a of[56,100])for(let y=sc%16-16;y<SH;y+=16)R(g,'rgba(255,255,255,.25)',a,y,1,7);
 if(ilaw)R(g,'rgba(255,253,245,.16)',[0,57,101][to],56,[56,43,55][to],150);
 // the beach ahead, with Kai on it
 R(g,'#eed79a',0,0,SW,h);for(let i=0;i<50;i++)R(g,i%2?'#dcc07c':'#f8e8bd',N(i,3)*150,N(i,9)*(h-6),3,1);put(g,tree('niyog',true),132,54);for(let a=0;a<SW;a+=2){const y=h+Math.sin(a/14+T*1.4)*2;R(g,'#d9bf80',a,y-3,2,3);R(g,'#fffdf5',a,y,2,3);}
 put(g,person(WHO.kai,'d',0,call!=null?'lift':''),24,h-1);
 for(const r of rows)if(r.y>h+6){if(r.k===3)put(g,TROSO(150),78,r.y+5);else{for(const i of[0,1,2]){if(i===r.k)continue;const a=X[i],y=r.y+Math.sin(T*3+i)*1.2,k=(i+r.s)%3;
   if(k===0){O(g,'#2b1a12',a,y,8,7);O(g,'#e5503f',a,y,7,6);R(g,'#fffdf5',a-7,y-1,15,3);R(g,'#2b1a12',a,y-13,1,7);R(g,'#ffd257',a+1,y-13,5,3);}else if(k===1)put(g,LUMOT(),a,y+7);else put(g,TROSO(32),a,y+5);}
   if(!r.done)put(g,KABIBE(),X[r.k],r.y+5+Math.sin(T*4));}}
 // the wave under you, then you from behind
 for(let a=0;a<SW;a+=2){const y=178+Math.sin(a/13+T*3)*3;R(g,'#dff3f8',a,y,2,30);R(g,'#fffdf5',a,y-2,2,5+(a%6?0:3));}
 for(let i=0;i<10;i++){const q=(T*2+i/10)%1;R(g,'#fffdf5',x+(i%2?1:-1)*(5+q*16),160+q*18,2,2);}O(g,'rgba(20,60,100,.3)',Math.round(x),164,9-(air*.15|0),3);
 const w=wob?Math.sin(T*24)*3:0,[a,b]=KULAY[st.S?.alon?.kulay||0];g.save();g.translate(Math.round(x+w),Math.round(164-air));g.rotate(Math.max(-44,Math.min(44,tx-x))*.012+w*.03);O(g,'#2b1a12',0,-2,8,15);O(g,a,0,-2,7,14);R(g,b,-1,-14,2,24);g.drawImage(person(WHO.me,'u',Math.abs(tx-x)>6?1:0,'work'),-13,-33);g.restore();
 for(const[p,q,t]of fx)for(let i=0;i<9;i++){const z=i*.7,d=(T-t)*34;R(g,i%2?'#ffd257':'#fffdf5',p+Math.cos(z)*(5+d),q+Math.sin(z)*(4+d*.8),2,2);}};
// ---- the screen
export const surf=({h,pic,btn,stars,panel,close,after})=>({
 sakayAlon(p){
  const S=st.S;if(!st.gisingSiKai()){sfx('no');return this.toast('Kai goes home at 6 pm. Nobody surfs in the dark. Come back in the morning.');}
  if(!S.met.kai)return this.tao('kai');if(!p&&!S.alam.surf)return this.alamin('surf',q=>this.sakayAlon(q));
  const cv=h('canvas',{width:SW,height:SH,role:'img','aria-label':'You ride a wave toward the beach. Kai calls the way.'}),g=cv.getContext('2d'),tawag=h('b.tawag',{'aria-hidden':'true',hidden:true},''),step=h('h3',{},''),res=h('p.res',{role:'status'},''),
   go=btn('',()=>simula(),'big'),out=btn('Not now',()=>quit(),'plain'),more=btn('Paano?',()=>{quit();this.turo('surf',()=>this.sakayAlon('learn'));},'plain'),ing=btn('',()=>{S.alon.eng=eng()?0:1;salin();if(call)sigaw(call.k);},'plain'),note=st.alonNote(),laki=st.alonNgayon(),bilis=[[34,41],[38,46],[42,51]][laki];
  const eng=()=>S.alon.eng??(S.lang<2?1:0),salin=()=>{ing.textContent='English: '+(eng()?'on':'off');ing.setAttribute('aria-pressed',String(!!eng()));};
  let mode='ready',T=0,x=78,to=1,tx=78,hawak=null,sc=0,rows=[],fx=[],l=[],i=0,call=null,wait=0,jump=-9,wob=-9,tama=0,kab=0,tapos=0,alam=[];
  const say=t=>{res.textContent=t;},quit=()=>{stop();removeEventListener('keydown',key,true);close();after();};
  const sigaw=k=>{const[w,e]=TAWAG[k];say('Kai: “'+w+'!”'+(mode==='learn'||eng()?' It means '+e+'.'+(k===3?' Flick your finger up, or tap, when the log is close.':''):''));};
  const ayos=()=>{out.hidden=false;out.textContent=mode==='ready'?'Not now':mode==='learn'?'Enough for now':'Stop';more.hidden=go.hidden=mode!=='ready';ing.hidden=mode!=='go';};
  const handa=f=>{mode='ready';rows=[];call=null;x=tx=78;to=1;if(f)S.alam.surf=1;step.textContent=f?'You have it!':'Sunod kay Kai: follow Kai';say(f?'Now the real wave: twelve calls, and shells on the way.':note||'First ride today: '+(S.kwento.kai?'no lakas on the traveler’s board, and you get stronger':'-'+st.SURF+' lakas, but you get stronger')+' and find kabibe (seashells). '+(laki>1?'Big waves: +10 kabibe.':laki?'Good waves: +5 kabibe.':'The waves are small and slow.'));go.textContent='Tara!';ayos();more.hidden=!!f||more.hidden;};
  const una=(m,k)=>{mode=m;l=k;i=0;rows=[];fx=[];call=null;wait=1.2;tama=kab=tapos=0;alam=[];x=tx=78;to=1;jump=wob=-9;ayos();};
  const learn=()=>{una('learn',[0,2,1,3]);step.textContent='Practice';say('Keep your finger on the water and slide to the side Kai calls. Nothing counts yet.');};
  const simula=()=>{sfx('water');una('go',tawagan());step.textContent='Kabibe: 0';say('Here we go! Listen to Kai.');};
  const talon=()=>{if(T-jump<.9)return;jump=T;sfx('cut');if(call.y<96)say('Nice hop, but the log is still far. Jump again when it is close.');};
  const tapik=k=>{if(mode!=='learn'&&mode!=='go')return;if(call&&call.k===3)return talon();if(k<3&&k!==to){to=k;tx=X[k];sfx('tap');}};
  // version 103: keep your finger on the water and slide. The board follows the finger anywhere, not only to three spots. A flick up is a jump
  const dito=e=>{const r=cv.getBoundingClientRect(),k=lane(tx=Math.max(12,Math.min(SW-12,(e.clientX-r.left)/r.width*SW)));if(k!==to){to=k;sfx('tap');}};
  const key=e=>{const k={ArrowLeft:0,ArrowDown:1,ArrowRight:2,ArrowUp:3,' ':3}[e.key];if(k==null||mode==='ready'||mode==='end')return;if(e.key===' '&&document.activeElement?.tagName==='BUTTON'&&document.activeElement!==go)return;e.preventDefault();e.stopPropagation();if(!e.repeat)tapik(k);};
  cv.style.touchAction='none';cv.addEventListener('pointerdown',e=>{e.preventDefault();if(mode!=='learn'&&mode!=='go')return;try{cv.setPointerCapture(e.pointerId);}catch{}hawak={id:e.pointerId,y:e.clientY};if(call&&call.k===3)talon();else dito(e);});
  cv.addEventListener('pointermove',e=>{if(!hawak||e.pointerId!==hawak.id||(mode!=='learn'&&mode!=='go'))return;dito(e);if(e.clientY>hawak.y)hawak.y=e.clientY;else if(hawak.y-e.clientY>22){hawak.y=e.clientY;if(call&&call.k===3)talon();}});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(hawak&&e.pointerId===hawak.id)hawak=null;});
  const tingnan=r=>{r.done=1;call=null;wait=mode==='learn'?.5:.2+Math.random()*.6;const[w,e]=TAWAG[r.k],ok=tamaBa(r.k,x,T-jump);
   if(ok){tama++;kab+=r.k===3?2:1;fx.push([x,140,T]);sfx('good');if(!alam.includes(w))alam.push(w);say(mode==='learn'?'Tama! Right! '+w+' means '+e+'.':r.k===3?'What a jump! +2 kabibe.':'Tama! Right! +1 kabibe.');}
   else{wob=T;sfx('no');say((r.k===3?'Bump! Talon means jump: flick up or tap when the log is close.':'Wobble! '+w+' means '+e+'.')+' You are still up.');if(mode==='learn')l.splice(i,0,r.k);}
   if(mode==='go')step.textContent='Kabibe: '+kab;};
  const end=()=>{mode='end';stop();removeEventListener('keydown',key,true);const s=bituin(tama),r=st.umalon(tama,kab);st.learn(['alon']);this.grew(st.use(alam.map(w=>w.toLowerCase())));sfx('goal');this.scene.goal();
   panel(s>2?'Ang galing! Amazing!':s>1?'Magaling! Great ride!':'You made it to the beach!',h('div.served',{},h('div.parade',{},pic(person(WHO.kai,'d',0,'lift'),3),pic(person(WHO.me,'d',0,'lift'),3)),stars(s),h('p',{},'You followed Kai '+tama+' of '+HULI+' times. '+['','“First waves are hard. You stayed up!”','“You listen well. One more?”','“Every single one! Who taught you? Ah, me.”'][tama>11?3:s>1?2:1]),
     r?h('p.new',{},'+'+r.n+' kabibe'+(r.dagdag?' ('+r.dagdag+' from the '+ALON[laki][1]+' waves)':'')+(r.puso?', and a heart from Kai':'')):h('p',{},'This one was just for fun, so the shells went back to the sea.'),r?h('p',{},(r.gain?'Your lakas bar now holds '+r.max+' (+'+r.gain+'). ':'')+(S.kwento.kai?'The traveler’s board did the work: no lakas used.':'Tired for today: -'+st.SURF+' lakas')):null),
    {small:true,foot:[btn('Isa pa! (One more!)',()=>{after();this.sakayAlon('ready');},'plain'),btn('Paalam!',()=>{close();after();})]});after();if(r&&r.n)this.kuha('kabibe',r.n);};
  let t0=performance.now(),last=t0,raf=0;const stop=()=>cancelAnimationFrame(raf);
  const galaw=n=>{raf=requestAnimationFrame(galaw);const dt=Math.min(.05,Math.max(0,(n-last)/1000)),on=mode==='go'||mode==='learn';last=n;T+=dt;x+=(tx-x)*Math.min(1,dt*(hawak?16:9));sc+=dt*(on?55:18);
   if(on){if(!call&&i<l.length&&(wait-=dt)<0){const k=l[i];call={k,y:20,s:i++,nr:i,v:tulin(bilis,i)};rows.push(call);sigaw(k);}
    for(const r of rows){r.y+=(mode==='learn'?34:r.v)*dt;if(!r.done&&r.y>TINGIN)tingnan(r);}rows=rows.filter(r=>r.y<230);
    if(!call&&i>=l.length&&(tapos+=dt)>1.5){if(mode==='learn'){if(l.length)handa(true);}else return end();}}
   fx=fx.filter(q=>T-q[2]<.8);const a=(T-jump)/.85,c=call?call.k:null;alonan(g,{T,x,to,tx,rows,call:c,air:a<1?Math.sin(a*3.14)*22:0,wob:T-wob<.9,sc,fx,ilaw:on});
   const t=call?TAWAG[c][0]+'!':'';if(tawag.textContent!==t){tawag.textContent=t;tawag.hidden=!t;tawag.classList.toggle('talon',c===3);}};
  raf=requestAnimationFrame(galaw);salin();panel('Surf kasama si Kai',h('div.cooking.laro.surf',{},h('div.dagatan',{},cv,tawag),h('div',{},step,res)),{small:true,locked:true,foot:[out,more,ing,go]});addEventListener('keydown',key,true);p==='learn'?learn():handa();}});
