// Screens for the gubat: the first visit, getting close to a wild animal, the book of animals,
// who comes out at night, and the buttons at the bottom while you are there.
import{isulat}from'./titik.js';
import{A,H,PINTA,lona}from'./pintamenu.js';import*as PU from'./pintagubat.js';
import*as st from'./state.js';
import{ITEMS}from'./data.js';
import{LIGAW,NILALANG,GABI_HINT}from'./lang.js';
import{sfx}from'./audio.js';
import{tanghal,LAKTAW,bahagi,lambot,puso,DATING,HANDA}from'./bungad.js';
const nil=k=>k==='ramo'?H.RAMO(0):k==='duw'?H.DUW(0,1):H.KAPRE(0);
const{R,O,N,mk}=A,IDS=Object.keys(LIGAW),GABI=['tarsier','kuwago','paniki'],CW=156,CH=132;
// how you get close to each one the first time: soft steps, holding out food, watching where it hides, or holding your breath
// version 149: no meeting is the same twice, and each gets a little livelier as you come closer. These three make the plan; the screen only plays it.
// sulyap(): what the deer, lizard, tarsier or owl does next. look 0 = it looks away, 1 = it heard something, 2 = it stares. d = how close you are (0 to 2): the closer, the shorter it looks away. Now and then the warning is a false one and it looks away again
export const sulyap=(look,d=0,r=Math.random)=>look===0?{look:1,next:(.55+r()*.5)*(1-.08*d)}:look===1?(r()<.25?{look:0,next:(1+r()*.9)*(1-.12*d),daya:1}:{look:2,next:1.1+r()*.6}):{look:0,next:(1.8+r()*1.5)*(1-.12*d)};
export const unangTingin=(r=Math.random)=>1.3+r()*1.5;
// abot(): the monkey and the mango. tagal = seconds of holding still it takes in all, tigil = one or two moments where it stops and sniffs (sa = how far it has come, t = for how long)
export const abot=(r=Math.random)=>{const n=r()<.5?1:2,sa=n>1?[.25+r()*.2,.6+r()*.25]:[.3+r()*.5];return{tagal:3.3+r()*1.6,tigil:sa.map(x=>({sa:x,t:.7+r()*.7}))};};
// taguan(): one round of the hiding game. spot = where it is now, nahanap = how many times you found it. Each hop has its own beat, the number of hops changes, and now and then another bush shakes for a moment (daya) before the true one shakes again. The last bush that shakes is always the true one
export const taguan=(spot,nahanap=0,r=Math.random)=>{const I=n=>Math.min(n-1,r()*n|0),n=2+nahanap+I(3),b=nahanap?.5:.68,d=r()<.4?I(n):-1,l=[];for(let i=0;i<n;i++){spot=(spot+1+I(2))%3;l.push({s:spot,t:b*(.8+r()*.45)});if(i===d)l.push({s:(spot+1+I(2))%3,t:.34,daya:1},{s:spot,t:b*(.9+r()*.3)});}return l;};
export const ESTILO={usa:'hakbang',bayawak:'hakbang',unggoy:'abot',palaka:'lapag',kalaw:'lapag',paniki:'lapag',tarsier:'hinga',kuwago:'hinga'};
const put=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));
const linis=t=>t.replace(/\|[a-z]+/g,''),halo=l=>{const o=l.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]];}return o;};
// the forest behind the animal, drawn once for each visit
const likod=(id,gabi)=>PINTA?PU.likod(CW,CH,IDS.indexOf(id)*7,gabi):mk(CW,CH,g=>{const s=IDS.indexOf(id)*7;R(g,'#68b04c',0,0,CW,CH);for(let i=0;i<420;i++)R(g,i%3?'#569a40':'#86c862',N(i,3+s)*CW,N(i,7+s)*CH,1,2);for(const[x,y,k]of[[10,70,'mangga'],[52,62,'puno'],[148,76,'puno']])put(g,A.tree(k,false),x,y);put(g,H.KAW(),92,72);put(g,H.KAW(),75,68);
 R(g,'#c9a56a',0,101,CW,20);for(let i=0;i<22;i++)R(g,'#b08a50',N(i,4)*150,102+N(i,8)*17,4,1);if(gabi){R(g,'rgba(22,24,84,.5)',0,0,CW,CH);for(const r of[34,24])O(g,'rgba(255,250,210,.12)',118,86,r,r*.82);}},null);
export const ligaw=({h,pic,btn,panel,close,after,words,keepScroll})=>{
 const gabiHanay=(NK,sel,pick)=>h('div.four.libro.gabihan',{},NK.map(k=>h('button',{type:'button','aria-pressed':String(k===sel),'aria-label':NILALANG[k][0]+', '+NILALANG[k][1],onclick:()=>pick(k)},h('span.kuha',{},pic(nil(k),44/Math.max(nil(k).width,nil(k).height))),h('span',{},NILALANG[k][0]))));
 const aso=(k,n)=>{const c=k(0);return pic(c,n/Math.max(c.width,c.height));},laki=(c,n)=>pic(c,n/Math.max(c.width,c.height));
 return{
 unangGubat(then){panel('Ang gubat: the forest',h('ul.plain.gubat',{},
   h('li',{},laki(A.icon('kahoy'),36),h('span',{},h('strong',{},'Tap something to pick it up.'),' Wood, stone, bamboo, mushrooms and honey. They all grow back in a few nights.')),
   h('li',{},laki(H.HAY.unggoy(0),40),h('span',{},h('strong',{},'Tap a wild animal'),' to walk up to it softly and learn its name.')),
   h('li',{},laki(H.DUW(0),40),h('span',{},h('strong',{},'After 6 pm'),' night creatures come out. Some nights are quiet and some are wild. They never come to your farm.'))),
  {small:true,onclose:()=>{close();then();},foot:btn('Tara! (Let’s go!)',()=>{close();then();})});},
 // ---- close to an animal. The first time: walk softly, then say what it is. Later: what does the sentence mean?
 ligawan(id,z){
  const L=LIGAW[id],una=!st.kilala(id);if(!una&&st.regaloNgayon(id)){sfx('pet');this.toast(linis(L[2])+(st.S.lang>1?'':' '+L[3]),{x:z.X,y:z.Y});return;}
  const gabi=GABI.includes(id),cv=h('canvas',{width:CW,height:CH,role:'img','aria-label':'A wild animal in the forest'}),g=lona(cv),bg=likod(id,gabi),sabi=h('p.res',{role:'status'},''),pili=h('div.tatlo.alin',{hidden:true}),foot=h('div.menu',{}),hd=()=>box.querySelector('h2'),E=ESTILO[id];g.imageSmoothingEnabled=false;
  let fase=una?'lapit':'salita',d=una?0:3,look=0,next=unangTingin(),plan=[],duda=false,me=una?14:62,run=-9,T=0,t0=performance.now(),last=t0,raf=0,note='',hold=false,pr=0,air=0,hingal=0,tutok=0,pigilT=0,lp='kita',lt=0,spot=Math.random()*3|0,yanig=-1,ilan=0,nahanap=0,mali=-1,lakad=false,kaway=false;const an=tanghal(cv),ab=abot(),tagoNa=()=>{lp='tago';lt=0;ilan=0;plan=taguan(spot,nahanap);plan.unshift({s:spot,t:nahanap?.5:.68});yanig=spot;};cv._t=()=>({spot,plan,look,d,pr,lp,tigil:ab.tigil}); // for the play tests
  const up=()=>{hold=false;},key=e=>{if(fase!=='lapit'||(E!=='abot'&&E!=='hinga')||(e.key!==' '&&e.key!=='Enter'))return;e.preventDefault();e.stopPropagation();if(e.type==='keydown'){if(!e.repeat)hold=true;}else hold=false;};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('keydown',key,true);addEventListener('keyup',key,true);
  const stop=()=>{cancelAnimationFrame(raf);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('keydown',key,true);removeEventListener('keyup',key,true);},tapos=()=>{stop();close();after();const f=paalam;paalam=null;f?.();};let paalam=null; // version 162: what it gave you is told however you leave
  const hintay=(l,ms)=>{for(const b of l){b.disabled=true;b.classList.add('dim');}setTimeout(()=>{for(const b of l){b.disabled=false;b.classList.remove('dim');}},ms);return l;}; // the answers wait a moment, so a tap meant for the game never lands on one
  const pigil=(a,b)=>{const q=btn([h('span',{},a),h('small',{},b)],()=>{},'big.dalawa');q.addEventListener('pointerdown',e=>{e.preventDefault();hold=true;});q.addEventListener('contextmenu',e=>e.preventDefault());return q;};
  const sulat=()=>{if(fase!=='lapit')return;isulat(sabi,note||(E==='hakbang'?(look===2?'It is looking at you! Wait.':look===1?'It heard something...':'It is not looking. Take a step.'):E==='abot'?(duda?'It stops and sniffs the air... do not move!':hold?'It is coming closer... keep still.':pr>.02?'It backs away. Hold out the mangga again.':'Hold out a mangga and keep still. Let go and it backs away.'):E==='hinga'?(hingal>0?'You ran out of breath! Breathe while it looks away.':look===2?'It is staring at you. Hold your breath!':look===1?'It heard something... get ready.':'It looks away. Breathe.'):lp==='hula'?'Nasaan? Where did it go?':lp==='tago'?'It hides! Watch the leaves move.':'Look, there it is...'));};
  // ---- each kind of animal is met its own way
  const hakbang=()=>{if(fase!=='lapit')return;if(look===2){run=T;look=0;next=1.9+Math.random();d=Math.max(0,d-1);note='Huwag gumalaw! Do not move when it looks at you.';sfx('no');return sulat();}
   d++;sfx('yapak');if(d>3){d=3;return pangalan();}note=d===1?'Dahan-dahan means slowly. Keep going.':'';sulat();};
  const SAAN=[['Kaliwa','left'],['Gitna','middle'],['Kanan','right']];
  const hula=()=>{lp='hula';foot.replaceChildren(h('div.tatlo',{},hintay(SAAN.map(([a,b],i)=>btn([h('span',{},a),h('small',{},b)],()=>{if(lp!=='hula')return;foot.replaceChildren();lt=0;if(i===spot){nahanap++;sfx('good');lp='labas';note=SAAN[i][0]+'! You found it.';}else{sfx('no');mali=i;lp='wala';note='Wala diyan. Not there. It was on the '+SAAN[spot][1]+': '+SAAN[spot][0].toLowerCase()+'.';}sulat();},'plain.dalawa')),450)));note='';sulat();};
  const simula=()=>{if(E==='hakbang'){foot.replaceChildren(btn([h('span',{},'Dahan-dahan'),h('small',{},'take a slow step')],hakbang,'big.dalawa'));note='Step only while it is not looking.';}
   else if(E==='abot'){me=34;foot.replaceChildren(pigil('Iabot','hold out the mangga'));}
   else if(E==='hinga'){foot.replaceChildren(pigil('Pigil-hininga','hold your breath'));note='Hold your breath only while it stares at you.';}
   else{me=14;foot.replaceChildren();}sulat();};
  // ---- its name comes first, then one check with pictures
  const pangalan=()=>{fase='pangalan';run=T;note='';hold=false;sfx('good');hd().textContent='Ito ang '+L[0].toLowerCase()+'.';const help=h('p.help',{role:'status'},'This is the '+L[0].toLowerCase()+(L[0].toLowerCase()===L[1]?'.':': the '+L[1]+'.'));sabi.replaceChildren(...words('[Ito ang '+L[0].toLowerCase()+'.]',help),help);foot.replaceChildren(...hintay([btn([h('span',{},L[0]+'!'),h('small',{},'say its name')],alin,'big.dalawa')],700));};
  const alin=()=>{fase='alin';hd().textContent='Alin ang '+L[0].toLowerCase()+'?';isulat(sabi,'Which one is the '+L[0].toLowerCase()+'? Tap its picture.');cv.hidden=true;foot.replaceChildren();const l=halo([id,...halo(IDS.filter(k=>k!==id)).slice(0,2)]);
   pili.hidden=false;pili.replaceChildren(...hintay(l.map(k=>h('button.btn.plain',{type:'button','aria-label':k===id?'This one':'Another animal',onclick:e=>{if(k!==id){sfx('no');e.currentTarget.disabled=true;e.currentTarget.classList.add('dim');isulat(sabi,'That one is the '+LIGAW[k][0].toLowerCase()+' ('+LIGAW[k][1]+'). Try again.');return;}pili.hidden=true;pili.replaceChildren();cv.hidden=false;tama();}},laki(H.HAY[k](0),60))),900));};
  const salita=()=>{const l=halo([id,...halo(IDS.filter(k=>k!==id)).slice(0,2)]);isulat(sabi,'“'+linis(L[2])+'” What does it mean?');foot.replaceChildren(...hintay(l.map(k=>btn(LIGAW[k][3],()=>{if(k!==id){sfx('no');isulat(sabi,'Not that one. “'+linis(L[2])+'” Try again.');return;}tama();},'plain')),600));};
  const tama=()=>{fase='kilala';run=T;const r=st.nakilala(id);paalam=()=>{if(r.r)this.kuha(...r.r);if(r.una)this.ibalita({k:'ligaw'+id,p:'hayop:'+id,t:L[0]+' is in your book',s:st.kilalaLahat()+' of 8 wild animals found.',g:'libro'},true);};sfx('goal');isulat(hd(),L[0]+': '+L[1]);
   if(r.una){st.learn([id]);}else this.grew(st.use([id]));
   foot.replaceChildren();isulat(sabi,'You wave to each other. '+LAKTAW);an.wakas((g,p)=>{kaway=p>.2&&(p*8|0)%3>0;draw();if(p>.45)for(const x of[me,E==='lapag'?SX[spot]:118])puso(g,Math.round(x),Math.round(70-(p-.45)*26));},()=>{kaway=false;const help=h('p.help',{role:'status'},L[3]);sabi.replaceChildren(...words('['+L[2]+']',help));foot.replaceChildren(help,h('p.note',{},r.una?(r.lahat?'You have met all eight wild animals!':'It is in your book now. '+st.kilalaLahat()+' of 8 found.'):r.r?'It showed you something good.':'It is happy to see you.'),...(r.r?[this.premyo({gamit:{[r.r[0]]:r.r[1]}})]:[]),btn(r.lahat?'Ang galing!':'Paalam! (Goodbye!)',()=>tapos()));after();});};
  const SX=[42,90,138],damo=(x,y,s)=>{x+=s?Math.round(Math.sin(T*42)*2):0;if(PINTA)return PU.palumpong(g,x,y);O(g,'#2f7a2c',x,y-6,14,9);O(g,'#4f9a36',x-5,y-10,7,5);O(g,'#4f9a36',x+6,y-9,6,5);O(g,'#86c862',x-2,y-12,3,2);};
  const draw=()=>{const got=fase==='kilala',kita=fase!=='lapit',q=T-run,up=look===2||kita?1:0,c=H.HAY[id](up),lapag=E==='lapag',sanga=H.SANGA_SA.includes(id)&&!lapag,taas=lapag&&id!=='palaka';let x=118,y=sanga?92:100;g.drawImage(bg,0,0);
   if(lapag){const by=taas?66:102;x=SX[spot];y=by-2;if(taas)for(const sx of SX){if(PINTA){PU.poste(g,sx,by);continue;}R(g,'#5a3a1c',sx-1,by,3,36);R(g,'#7a5228',sx-1,by,1,36);}
    const tago=fase==='lapit'&&(lp==='tago'||lp==='hula'||lp==='wala');if(!tago){if(id==='paniki')y+=Math.sin(T*5)*2;if(got)y-=Math.abs(Math.sin(T*6))*5;put(g,c,x,y-(fase==='lapit'&&lp==='labas'?6:taas?8:0));}
    SX.forEach((sx,i)=>{if(tago||i!==spot)damo(sx,by,tago&&i===yanig);if(lp==='wala'&&i===mali&&fase==='lapit'){R(g,'#e5503f',sx-4,by-22,9,2);}});
    if(fase==='lapit'&&lp==='wala'){const f=H.ANINO(id);g.globalAlpha=.8;put(g,f,SX[spot],by-12);g.globalAlpha=1;}}
   else{if(sanga&&PINTA)PU.sanga(g);else if(sanga){R(g,'#5a3a1c',96,93,60,5);R(g,'#7a5228',96,93,60,2);R(g,'#4f9a36',100,90,8,3);}
    if(E==='abot'&&una){const e=fase==='lapit'?pr:1,hop=Math.abs(Math.sin(e*9.42))*5*(e<1?1:0);x=118-(118-(me+24))*e;y=92+Math.min(1,e*4)*8-hop;}
    if(id==='paniki')y=88+Math.sin(T*5)*3;if(got&&['palaka','usa','kalaw','unggoy'].includes(id))y-=Math.abs(Math.sin(T*6))*5;
    if(!sanga||E==='abot')O(g,'rgba(40,60,30,.25)',x,101,14,3);if(!got&&q<.6&&fase==='lapit')x+=Math.sin(q*40)*2;put(g,c,x,y);}
   const b=y-c.height;if(fase==='lapit'&&look&&E!=='lapag'&&E!=='abot'){const r=look===2;R(g,r?'#e5503f':'#fffdf5',x-4,b-15,9,12);const k=r?'#fff':'#b9772a';R(g,k,x-1,b-13,3,5);R(g,k,x-1,b-7,3,2);}
   const to=E==='hakbang'||E==='hinga'||!una?14+d*16:me,w=lakad||Math.abs(to-me)>.6;O(g,'rgba(40,60,30,.25)',me,117,9,2);put(g,A.person(A.WHO.me,'r',w?[1,0,3,2][(T*7|0)%4]:0,kaway||E==='abot'&&una&&(hold||kita)?'lift':''),me,118);
   if(E==='abot'&&una&&(hold||kita)&&!got)g.drawImage(A.icon('mangga'),Math.round(me+6),88,12,12);
   if(E==='hinga'&&fase==='lapit'){R(g,'#2b1a12',me-11,84,22,5);R(g,'#fffdf5',me-10,85,20,3);R(g,hingal>0?'#e5503f':'#6fc3e8',me-10,85,Math.round(20*(1-air)),3);}
   if(gabi)for(let i=0;i<9;i++){const b=Math.sin(T*2+i*1.9);if(b>0)R(g,`rgba(230,255,138,${b.toFixed(2)})`,N(i,3)*150+Math.sin(T+i)*6,24+N(i,6)*80,2,2);}
   if(got&&q<1.2)for(let i=0;i<16;i++){const a=i*.4;R(g,i%2?'#ffd257':'#fffdf5',x+Math.cos(a)*(8+q*34),y-12+Math.sin(a)*(8+q*28),2,2);}};
  const tingin=dt=>{if((next-=dt)<0){const q=sulyap(look,Math.min(2,d));look=q.look;next=q.next;note=q.daya?'Only the wind. It looks away again.':'';return true;}return false;};
  const go=n=>{if(!cv.isConnected)return stop();raf=requestAnimationFrame(go);const dt=Math.min(.05,Math.max(0,(n-last)/1000));last=n;T=Math.max(0,(n-t0)/1000);if(an.hakbang())return;
   if(fase==='lapit'){
    if(E==='hakbang'){if(tingin(dt))sulat();}
    else if(E==='abot'){const was=pr>.02,tg=hold?ab.tigil.find(q=>!q.na&&pr>=q.sa):null,dd=!!tg;if(tg){if((tg.t-=dt)<=0)tg.na=1;}else{if(duda&&!hold){pr=Math.max(0,pr-.2);sfx('no');}pr=Math.min(1,Math.max(0,pr+(hold?dt/ab.tagal:-dt/3)));}
     if(pr>=1)pangalan();else if(hold!==go.h||was!==(pr>.02)||dd!==duda){go.h=hold;duda=dd;sulat();}}
    else if(E==='hinga'){const dati=look;if(hingal>0){hingal-=dt;hold=false;air=Math.max(0,air-dt*1.4);if(hingal<=0)sulat();}else{air=Math.min(1,Math.max(0,air+(hold?dt/3.4:-dt*1.2)));if(air>=1){hingal=1.1;sfx('no');note='';sulat();}}
     if(look===2){tutok+=dt;if(hold&&hingal<=0)pigilT+=dt;}
     if(tingin(dt)){if(dati===2){if(pigilT>=tutok*.7){d++;sfx('yapak');if(d>=3){d=3;pangalan();}else note='It did not notice you. You crept closer.';}else{run=T;d=Math.max(0,d-1);sfx('no');note='It heard you breathe! Hold your breath while it stares.';}tutok=pigilT=0;}if(fase==='lapit')sulat();}}
    else{lt+=dt;if(lp==='kita'&&lt>1.3){tagoNa();plan.shift();plan.unshift({s:spot,t:.68});sfx('yapak');sulat();}
     else if(lp==='tago'&&lt>plan[ilan].t){lt=0;const q=plan[++ilan];if(!q){yanig=-1;hula();}else{if(!q.daya)spot=q.s;yanig=q.s;sfx('yapak');}}
     else if(lp==='labas'&&lt>1.2){if(nahanap>=2)pangalan();else{tagoNa();note='';sulat();}}
     else if(lp==='wala'&&lt>1.8){tagoNa();mali=-1;note='';sulat();}}}
   const to=E==='hakbang'||E==='hinga'||!una?14+d*16:me;if(Math.abs(to-me)>.6)me+=Math.sign(to-me)*Math.min(Math.abs(to-me),dt*42);draw();};
  const box=panel(una?'Shh... an animal!':L[0]+' is here',h('div.ligaw',{},cv,sabi,pili),{small:true,onclose:tapos,foot});box.classList.add('mini');
  // you come in softly from the side, the leaves move, and there it is
  const dulo=!una?62:E==='abot'?34:14;isulat(sabi,'Dahan-dahan... you walk in softly. '+LAKTAW);raf=requestAnimationFrame(go);an.simula((g,p)=>{const a=bahagi(p,0,DATING),b=bahagi(p,DATING,HANDA);lakad=a<1;me=-14+(dulo+14)*lambot(a);draw();if(E!=='lapag'&&b<1){const by=(H.SANGA_SA.includes(id)?94:102)+Math.round(lambot(b)*14);g.globalAlpha=1-b*b;for(const q of[-11,0,11])damo(118+q,by-(q?0:9),a>.4);g.globalAlpha=1;}},()=>{lakad=false;me=dulo;una?simula():salita();});},
 // ---- the book of animals
 libro(back,sel){return this.aklat('hayop',LIGAW[sel]?'l:'+sel:NILALANG[sel]?'n:'+sel:null,back);},
 // ---- the first night: who is out there, then one check with pictures, then you choose
 gabiTuro(i=0,back){
  const ks=Object.keys(NILALANG);if(!back&&i>2&&i<6){const k=ks[i-3],[n,e]=NILALANG[k],sabi=h('p.res',{role:'status'},'Which one is the '+n.toLowerCase()+', the '+e+'? Tap its picture.'),l=halo(ks).map(q=>h('button.btn.plain',{type:'button','aria-label':q===k?'This one':'Another one',disabled:true,onclick:ev=>{if(q!==k){sfx('no');ev.currentTarget.disabled=true;ev.currentTarget.classList.add('dim');isulat(sabi,'That one is the '+NILALANG[q][0].toLowerCase()+' ('+NILALANG[q][1]+'). Try again.');return;}sfx('good');this.gabiTuro(i+1,back);}},laki(nil(q),60)));setTimeout(()=>{for(const b of l)b.disabled=false;},500);
   return panel('Alin ang '+n.toLowerCase()+'?',h('div.ligaw',{},sabi,h('div.tatlo.alin',{},l)),{small:true,locked:true,foot:h('span.ilan',{},(i-2)+' of 3')});}
  const k=back?ks[i]:i>5?null:ks[i];if(!k){st.S.gabiKita=1;this.scene.save();if(back)return back();close();this.hud();return this.gabiSabi();}const[n,e,t]=NILALANG[k],p=k==='ramo'?H.RAMO(0):k==='duw'?H.DUW(0,1):H.KAPRE(0);
  panel(n+': '+e,h('div.served',{},h('div.gabi',{},laki(p,96)),h('p',{},t),i===2?h('p.note',{},'They take lakas, never your life. If you faint, you wake up at home and lose half of the kahoy you picked that day.'):null),{small:true,locked:!back,onclose:back,foot:[h('span.ilan',{},(i+1)+' of 3'),btn(i<2?'Next':'Got it',()=>this.gabiTuro(i+1,back))]});},
 // one line about tonight, when you walk in at night (no menu: the night is chosen by chance)
 gabiSabi(){const[t,e]=GABI_HINT[st.antasGabi()];this.toast(t+' '+e);},
 // ---- the buttons at the bottom while you are in the gubat
 gubatBelt(el){
  const S=st.S,gabi=st.gabiNa()&&st.antasGabi()>0,ok=(S.inv.kahoy||0)>1,sig='gubat'+gabi+ok+st.kilalaLahat()+S.lang;el.hidden=false;if(el._sig===sig)return;el._sig=sig;const sc=this.scene,b=(c,t,e,f,cls='')=>h('button'+cls,{type:'button','aria-label':t+', '+e,onclick:()=>{if(this.busy()||!sc.live||sc.fade)return;f();}},laki(c,28),h('span',{},t),h('small',{},e));
  el.replaceChildren(b(H.HAY.unggoy(0),'Libro',st.kilalaLahat()+' of 8',()=>{sfx('tap');sc.stop();this.libro();}),...(gabi?[b(H.DUW(0),'Tabi po!','polite',()=>sc.tabi()),b(A.icon('kahoy'),'Apoy','2 kahoy',()=>sc.apoy(),ok?'':'.malabo')]:[]),b(H.KARATULA(false,'bukid'),'Uwi','go home',()=>{sfx('tap');sc.stop();sc.q=[{spot:'uwi',x:sc.p.x>176?21:0,y:34}];}));}};};
