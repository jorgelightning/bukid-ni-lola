// Screens for the gubat: the first visit, getting close to a wild animal, the book of animals,
// who comes out at night, and the buttons at the bottom while you are there.
import*as A from'./art.js';
import*as st from'./state.js';
import*as H from'./hayop.js';
import{ITEMS}from'./data.js';
import{LIGAW,NILALANG,ANTAS_GABI,W}from'./lang.js';
import{sfx}from'./audio.js';
const{R,O,N,mk}=A,IDS=Object.keys(LIGAW),GABI=['tarsier','kuwago','paniki'],CW=156,CH=132;
const put=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));
const linis=t=>t.replace(/\|[a-z]+/g,''),halo=l=>{const o=l.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]];}return o;};
// the forest behind the animal, drawn once for each visit
const likod=(id,gabi)=>mk(CW,CH,g=>{const s=IDS.indexOf(id)*7;R(g,'#68b04c',0,0,CW,CH);for(let i=0;i<420;i++)R(g,i%3?'#569a40':'#86c862',N(i,3+s)*CW,N(i,7+s)*CH,1,2);for(const[x,y,k]of[[10,70,'mangga'],[52,62,'puno'],[148,76,'puno']])put(g,A.tree(k,false),x,y);put(g,H.KAW(),92,72);put(g,H.KAW(),75,68);
 R(g,'#c9a56a',0,101,CW,20);for(let i=0;i<22;i++)R(g,'#b08a50',N(i,4)*150,102+N(i,8)*17,4,1);if(gabi){R(g,'rgba(22,24,84,.5)',0,0,CW,CH);for(const r of[34,24])O(g,'rgba(255,250,210,.12)',118,86,r,r*.82);}},null);
export const ligaw=({h,pic,btn,panel,close,after,words,keepScroll})=>{
 const aso=(k,n)=>{const c=k(0);return pic(c,n/Math.max(c.width,c.height));},laki=(c,n)=>pic(c,n/Math.max(c.width,c.height));
 return{
 unangGubat(then){panel('Ang gubat: the forest',h('ul.plain.gubat',{},
   h('li',{},laki(A.icon('kahoy'),36),h('span',{},h('strong',{},'Tap something to pick it up.'),' Wood, stone, bamboo, mushrooms and honey. They all grow back in a few nights.')),
   h('li',{},laki(H.HAY.unggoy(0),40),h('span',{},h('strong',{},'Tap a wild animal'),' to walk up to it softly and learn its name.')),
   h('li',{},laki(H.DUW(0),40),h('span',{},h('strong',{},'After 6 pm'),' night creatures come out. You choose how many, or none. They never come to your farm.'))),
  {small:true,onclose:()=>{close();then();},foot:btn('Tara! (Let’s go!)',()=>{close();then();})});},
 // ---- close to an animal. The first time: walk softly, then say what it is. Later: what does the sentence mean?
 ligawan(id,z){
  const L=LIGAW[id],una=!st.kilala(id);if(!una&&st.regaloNgayon(id)){sfx('pet');this.toast(linis(L[2])+(st.S.lang>1?'':' '+L[3]),{x:z.X,y:z.Y});return;}
  const gabi=GABI.includes(id),cv=h('canvas',{width:CW,height:CH,role:'img','aria-label':'A wild animal in the forest'}),g=cv.getContext('2d'),bg=likod(id,gabi),sabi=h('p.res',{role:'status'},''),foot=h('div.menu',{}),hd=()=>box.querySelector('h2');g.imageSmoothingEnabled=false;
  let fase=una?'lapit':'salita',d=una?0:3,look=0,next=2,me=una?14:62,run=-9,T=0,t0=performance.now(),last=t0,raf=0,note='';
  const stop=()=>{cancelAnimationFrame(raf);},tapos=()=>{stop();close();after();};
  const sulat=()=>{sabi.textContent=note||(fase==='lapit'?(look===2?'It is looking at you! Wait.':look===1?'It heard something...':'It is not looking. Take a step.'):'');};
  const hakbang=()=>{if(fase!=='lapit')return;if(look===2){run=T;look=0;next=2.4;d=Math.max(0,d-1);note='Huwag gumalaw! Do not move when it looks at you.';sfx('no');return sulat();}
   d++;sfx('yapak');if(d>3){d=3;fase='tanong';return tanong();}note=d===1?'Dahan-dahan means slowly. Keep going.':'';sulat();};
  const tanong=()=>{note='';hd().textContent='Ano ito? What is this?';const l=halo([id,...halo(IDS.filter(k=>k!==id)).slice(0,2)]);sabi.textContent='Take a guess. A wrong guess teaches you a word too.';foot.replaceChildren(h('div.tatlo',{},l.map(k=>btn(LIGAW[k][0],()=>{if(k!==id){sfx('no');sabi.textContent=LIGAW[k][0]+' is the '+LIGAW[k][1]+'. Try again.';return;}tama();},'plain'))));};
  const salita=()=>{const l=halo([id,...halo(IDS.filter(k=>k!==id)).slice(0,2)]);sabi.textContent='“'+linis(L[2])+'” What does it mean?';foot.replaceChildren(...l.map(k=>btn(LIGAW[k][3],()=>{if(k!==id){sfx('no');sabi.textContent='Not that one. “'+linis(L[2])+'” Try again.';return;}tama();},'plain')));};
  const tama=()=>{fase='kilala';run=T;const r=st.nakilala(id);sfx('goal');hd().textContent=L[0]+': '+L[1];const help=h('p.help',{role:'status'},L[3]);
   if(r.una){st.learn([id]);}else this.grew(st.use([id]));
   sabi.replaceChildren(...words('['+L[2]+']',help));foot.replaceChildren(help,h('p.note',{},r.una?(r.lahat?'You have met all eight wild animals!':'It is in your book now. '+st.kilalaLahat()+' of 8 found.'):r.r?'It showed you something good: '+r.r[1]+' '+ITEMS[r.r[0]][0].toLowerCase()+'.':'It is happy to see you.'),btn(r.lahat?'Ang galing!':'Paalam! (Goodbye!)',()=>{tapos();if(r.r)this.kuha(...r.r);if(r.una)this.ibalita({k:'ligaw'+id,p:'hayop:'+id,t:L[0]+' is in your book',s:st.kilalaLahat()+' of 8 wild animals found.',g:'libro'},true);}));after();};
  const draw=()=>{const got=fase==='kilala',q=T-run,up=look===2||got?1:0,c=H.HAY[id](up),sanga=H.SANGA_SA.includes(id);let x=118,y=sanga?92:100;g.drawImage(bg,0,0);
   if(sanga){R(g,'#5a3a1c',96,93,60,5);R(g,'#7a5228',96,93,60,2);R(g,'#4f9a36',100,90,8,3);}if(id==='paniki')y=88+Math.sin(T*5)*3;if(got&&['palaka','usa','kalaw','unggoy'].includes(id))y-=Math.abs(Math.sin(T*6))*5;
   if(!sanga)O(g,'rgba(40,60,30,.25)',x,101,14,3);if(!got&&q<.6)x+=Math.sin(q*40)*2;put(g,c,x,y);
   const b=y-c.height;if(fase==='lapit'&&look){const r=look===2;R(g,r?'#e5503f':'#fffdf5',x-4,b-15,9,12);const k=r?'#fff':'#b9772a';R(g,k,x-1,b-13,3,5);R(g,k,x-1,b-7,3,2);}
   const to=14+d*16,w=Math.abs(to-me)>.6;O(g,'rgba(40,60,30,.25)',me,117,9,2);put(g,A.person(A.WHO.me,'r',w?[1,0,3,2][(T*7|0)%4]:0),me,118);
   if(gabi)for(let i=0;i<9;i++){const b=Math.sin(T*2+i*1.9);if(b>0)R(g,`rgba(230,255,138,${b.toFixed(2)})`,N(i,3)*150+Math.sin(T+i)*6,24+N(i,6)*80,2,2);}
   if(got&&q<1.2)for(let i=0;i<16;i++){const a=i*.4;R(g,i%2?'#ffd257':'#fffdf5',x+Math.cos(a)*(8+q*34),y-12+Math.sin(a)*(8+q*28),2,2);}};
  const go=n=>{raf=requestAnimationFrame(go);const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;T=Math.max(0,(n-t0)/1000);if(fase==='lapit'&&(next-=dt)<0){look=look===2?0:look+1;next=look===0?1.8+Math.random()*1.5:look===1?.8:1.1+Math.random()*.6;note='';sulat();}const to=14+d*16;if(Math.abs(to-me)>.6)me+=Math.sign(to-me)*Math.min(Math.abs(to-me),dt*42);draw();};
  const box=panel(una?'Shh... an animal!':L[0]+' is here',h('div.ligaw',{},cv,sabi),{small:true,onclose:tapos,foot});box.classList.add('mini');
  if(una){foot.replaceChildren(btn([h('span',{},'Dahan-dahan'),h('small',{},'take a slow step')],hakbang,'big.dalawa'));note='Step only while it is not looking.';sulat();}else salita();raf=requestAnimationFrame(go);},
 // ---- the book of animals
 libro(back,sel){
  const S=st.S,l=IDS.filter(st.kilala),out=back||close;if(!sel||!IDS.includes(sel))sel=l[l.length-1]||IDS[0];const on=st.kilala(sel),L=LIGAW[sel],gabi=GABI.includes(sel),help=h('p.help',{role:'status'},on?L[3]:gabi?'This one comes out after 6 pm.':'Look for this one before 6 pm.');
  panel('Mga hayop sa gubat',[h('div.four.libro',{},IDS.map(k=>{const ok=st.kilala(k);return h('button',{type:'button','aria-pressed':String(k===sel),'aria-label':ok?LIGAW[k][0]+', '+LIGAW[k][1]:'An animal you have not met yet',onclick:()=>{sfx('tap');keepScroll(()=>this.libro(back,k));}},h('span.kuha',{},laki(ok?H.HAY[k](0):H.ANINO(k),44)),h('span',{},ok?LIGAW[k][0]:'???'));})),
   h('div.detail.hay',{},laki(on?H.HAY[sel](1):H.ANINO(sel),64),h('div',{},h('strong',{},on?L[0]+' = '+L[1]:'???'),on?h('div.line',{},words('['+L[2]+']',help)):null,help)),
   h('p.note',{},l.length?'Animals you know sometimes visit your farm in the daytime. They only say hello.':'Tap an animal in the gubat and walk up to it softly.')],{side:h('span',{},l.length+' of 8'),onclose:out,foot:btn('Got it',out)});},
 // ---- the first night: who is out there, then you choose
 gabiTuro(i=0,back){
  const ks=Object.keys(NILALANG),k=ks[i];if(!k)return this.gabiAntas(back);const[n,e,t]=NILALANG[k],p=k==='ramo'?H.RAMO(0):k==='duw'?H.DUW(0,1):H.KAPRE(0);
  panel(n+': '+e,h('div.served',{},h('div.gabi',{},laki(p,96)),h('p',{},t)),{small:true,locked:!back,onclose:back,foot:[h('span.ilan',{},(i+1)+' of 3'),btn(i<2?'Next':'How many?',()=>this.gabiTuro(i+1,back))]});},
 gabiAntas(back){
  const S=st.S,now=S.antasGabi;panel('Gabi sa gubat: night',[h('p',{},'How wild should the night be? You can change this any time in ☰, Settings.'),h('div.menu',{},ANTAS_GABI.map(([n,e,t],i)=>h('button.btn.dalawa.antasg'+(i===now?'':'.plain'),{type:'button','aria-pressed':String(i===now),onclick:()=>{sfx('tap');S.antasGabi=i;this.scene.save();if(back)back();else{close();this.hud();this.toast(i?'Gabi na. It is night. The road home is always safe.':'A quiet night. Only alitaptap, the fireflies, come out.');}}},h('span',{},n+': '+e),h('small',{},t)))),
   h('p.note',{},'They take lakas, never your life. If you faint, you wake up at home and lose half of the kahoy you picked that day.'),back?btn('Who comes out at night?',()=>this.gabiTuro(0,back),'plain'):null],{small:true,locked:!back,onclose:back});},
 // ---- the buttons at the bottom while you are in the gubat
 gubatBelt(el){
  const S=st.S,gabi=st.gabiNa()&&st.antasGabi()>0,ok=(S.inv.kahoy||0)>1,sig='gubat'+gabi+ok+st.kilalaLahat()+S.lang;el.hidden=false;if(el._sig===sig)return;el._sig=sig;const sc=this.scene,b=(c,t,e,f,cls='')=>h('button'+cls,{type:'button','aria-label':t+', '+e,onclick:()=>{if(this.busy()||!sc.live||sc.fade)return;f();}},laki(c,28),h('span',{},t),h('small',{},e));
  el.replaceChildren(b(H.HAY.unggoy(0),'Libro',st.kilalaLahat()+' of 8',()=>{sfx('tap');sc.stop();this.libro();}),...(gabi?[b(H.DUW(0),'Tabi po!','polite',()=>sc.tabi()),b(A.icon('kahoy'),'Apoy','2 kahoy',()=>sc.apoy(),ok?'':'.malabo')]:[]),b(H.KARATULA(false,'bukid'),'Uwi','go home',()=>{sfx('tap');sc.stop();sc.q=[{spot:'uwi',x:sc.p.x>176?21:0,y:34}];}));}};};
