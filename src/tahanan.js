// Screens for the things to hope for: kalendaryo, pagandahin, balik-sigla, the jars, the baul, the story scenes,
// making things with the children, and liga. The rules are in state.js, the words in pangarap.js, the pictures in gusali.js
import*as A from'./art.js';
import*as B from'./bayan.js';
import*as G from'./gusali.js';
import*as st from'./state.js';
import*as K from'./kainan.js';
import{ITEMS,DISH,SEASONS,SEASON_NOTE,CROPS}from'./data.js';
import{DAYS,BUWAN,LINGGO,TAMPOK,BIDA,LIGA,arawNg,petsaText}from'./petsa.js';
import{MAPS}from'./maps.js';
import{PAGANDA,PROYEKTO,BANGA,ISDA,KUWENTO,KULAY,PALAMUTI,bakod}from'./pangarap.js';
import{sfx}from'./audio.js';
import{larawan}from'./bukid.js';import{KUHA as INIWAN}from'./premyo.js';
import{kumpas,sigaw,dalawa}from'./laro.js';
import{tanghal,LAKTAW,bolaSimula,bolaWakas}from'./bungad.js';
// goals you can tap, and the screen each one opens
export const BUKSAN={ligaw:'libro',kalendaryo:'kalendaryo',gawa:'pagandahin',palamuti:'gumawa',uri:'baul',likha:'kalendaryo',ambag:'sigla',proy:'sigla',salo:'sigla',banga:'mgaBanga',bukas:'mgaBanga',kwento:'kaibigan'};
// the name of the day is already in bold, so the line under it does not say it again
const wala=(n,t)=>{const r=t.startsWith(n+'! ')||t.startsWith(n+'. ')?t.slice(n.length+2):t;return r[0].toUpperCase()+r.slice(1);};
export const tahanan=({h,pic,item,btn,stars,panel,close,after,tabs,keepScroll,peso,at,gold})=>{
 const loop=f=>{let raf=0;const t0=performance.now();const go=n=>{raf=requestAnimationFrame(go);f(Math.max(0,(n-t0)/1000));};raf=requestAnimationFrame(go);return()=>cancelAnimationFrame(raf);};
 const row=(p,a,b,x,cls='')=>h('li'+cls,{},p,h('div.what',{},h('strong',{},a),b?h('span',{},b):null),x||null);
 const tanda=(k,s=2)=>{const c=G.tanda(k);return pic(c,s*18/Math.max(18,c.width,c.height));};
 const sc_ayos=sc=>sc?.tindaAyos?.(),oras=m=>{const h=m/60|0,mm=m%60;return(h%12||12)+':'+String(mm).padStart(2,'0')+(h<12?' am':' pm');},sabi=(id,t)=>h('div.handa',{},pic(A.FACE(id),2.4,'face'),h('p',{},'“'+t+'”'));
 const HINT={andres:'He likes slow food, made the way it was long ago.'};
 const KUHA={pan:()=>B.PANADERYA(true),esk:()=>B.ESKWELA(),kort:()=>G.RING(),salo:()=>G.LARAWAN('salo')};
 const GAWA=[G.KUSINA,G.BALON,G.PUNLAAN,G.BATO];
 const fit=(c,n)=>pic(c,n/Math.max(c.width,c.height));
 return{
 // ---- kalendaryo: a month is one week, and the year has twelve. b = the month you look at, taon = the whole year
 kalendaryo(sel,back,b=st.S.buwan,taon){
  const S=st.S,ngayon=b===S.buwan,d=sel||(ngayon?S.day:TAMPOK[b].d),M=BUWAN[b],out=back||close;if(!sel&&ngayon&&!taon){st.count('kalendaryo');after();}
  const punta=(q,m,y)=>{sfx('tap');keepScroll(()=>this.kalendaryo(q,back,m,y));},tab=(t,e,on,go)=>h('button',{type:'button',role:'tab','aria-selected':String(on),onclick:go},h('span',{},t),h('small',{},e)),
   tubo=Object.keys(CROPS).filter(k=>CROPS[k].in.includes(M[2])).map(k=>ITEMS[k][0].toLowerCase()).join(', ')+(M[2]===1?', mangga':''),layo=(b-S.buwan+12)%12,n=layo*DAYS+d-S.day,l=st.araw(d,b);
  panel('Kalendaryo',[h('div.tabs',{role:'tablist'},tab('Taon','the year',taon,()=>punta(0,b,true)),tab(M[0],ngayon?'this month':M[1],!taon,()=>punta(0,b))),
   taon?h('div.taon',{},BUWAN.map((q,i)=>h('button.s'+q[2],{type:'button','aria-pressed':String(i===b),...(i===S.buwan?{'aria-current':'date'}:{}),'aria-label':q[0]+', '+q[1]+', '+TAMPOK[i].n,onclick:()=>punta(0,i,true)},h('b',{},q[0]),tanda(TAMPOK[i].p,1.5),h('small',{},TAMPOK[i].n))))
   :h('div.araw',{},LINGGO.map((q,i)=>{const e=st.araw(i+1,b)[0],t=ngayon&&i+1===S.day;return h('button'+(ngayon&&i+1<S.day?'.lipas':''),{type:'button','aria-pressed':String(i+1===d),...(t?{'aria-current':'date'}:{}),'aria-label':petsaText(b,i+1)+(t?', today':'')+(e?', '+e[1]:''),onclick:()=>punta(i+1,b)},h('small',{},q[0].slice(0,3)),h('b',{},String(i+1)),e?tanda(e[0],1.5):h('i',{}));})),
   taon?[h('h3',{},M[0]+' is '+M[1]),h('p',{},SEASONS[M[2]]+': '+SEASON_NOTE[M[2]]+'.'+(layo?' '+(layo>1?layo+' months':'1 month')+' from now.':' This is now, year '+S.year+'.')),h('ul.rows',{},row(tanda(TAMPOK[b].p,1.7),TAMPOK[b].n+', '+M[0]+' '+TAMPOK[b].d,wala(TAMPOK[b].n,TAMPOK[b].t)))]
   :[h('h3',{},n===0?'Today, '+petsaText(b,d):n===1?'Bukas (tomorrow), '+petsaText(b,d):petsaText(b,d)+(n>1?', in '+n+' days':', past')),
   h('p.note.salin',{},LINGGO[d-1][0]+' is '+LINGGO[d-1][1]+'. '+M[0]+' is '+M[1]+'. '+SEASONS[M[2]]+': '+st.SEASON_SABI[M[2]]+(ngayon?', '+st.panahonNatitira()+' days left.':'.')),
   l.length?h('ul.rows',{},l.map(q=>row(tanda(q[0],1.7),q[1],wala(q[1],q[2])))):h('p',{},'Nothing special. A good day for the farm.')],
   h('p.note',{},'Grows in '+M[0]+': '+tubo+'. Buyers pay more for '+ITEMS[BIDA[b]][0].toLowerCase()+'.')],
   {small:true,onclose:out,foot:taon?[btn('See '+M[0],()=>punta(0,b),'plain'),btn('Got it',out)]:btn('Got it',out)});
 },
 // going to bed: Lola tells you what tomorrow brings
 tulog(go){
  const S=st.S,l=st.bukas();panel(S.min<1080?'It is still early. Sleep until tomorrow?':'Sleep until tomorrow?',[h('div.handa',{},pic(A.FACE('lola'),2.4,'face'),h('p',{},h('strong.red',{},'Bukas, apo:'),' this is what I know about tomorrow.')),h('ul.rows.bukas',{},l.map(q=>h('li',{},tanda(q[0],1.6),h('div.what',{},h('span',{},q[1])))))],{small:true,foot:[btn('Not yet',close,'plain'),btn('Sleep',()=>{close();go();})]});
 },
 // ---- pagandahin: one thing after the other, each one changes how you play
 // ---- Mang Isko's karpinterya in the bayan: build the farm bigger, make decorations for the bayong
 isko(tab,back){
  const S=st.S,here=S.map==='bayan';
  return[h('div.handa',{},pic(A.FACE('isko'),2.4,'face'),h('p',{},'“'+(!here?'I am Mang Isko, the karpintero (carpenter), at the palengke in the bayan. Ride the jeepney and come see me.':tab==='make'?'Pay me, or bring kahoy, kawayan, kabibe or lana. I make anything pretty.':S.gawa?'Your farm looks better every time I pass. What next?':'Your Lolo and I built that house, you know. What shall we add?')+'”')),
   tabs([['build','Magpatayo: build'],['make','Gumawa: make']],tab,k=>k==='make'?this.gumawa(back):this.pagandahin(back))];
 },
 // version 78: where should it stand? A picture of the farm with the marked spots; tap one. then(x,y) gets the choice
 puwesto(k,then,o={},pili=-1){
  const l=st.puwestoMga(k),F=MAPS.farm,w=k==='tinda'?2:k==='punla'?4:1,w2=k==='punla'?2:w,buo=larawan(),c=document.createElement('canvas'),n=k==='tinda'?'tindahan':k==='punla'?'punlaan':k==='poso'?'poso':'balon',again=i=>keepScroll(()=>this.puwesto(k,then,o,i));
  if(l.length<2)return then(...l[0]);c.width=buo.width;c.height=F.h0*16;c.getContext('2d').drawImage(buo,0,0);if(pili<0)pili=o.lipat?-1:0;
  const box=h('div.puwesto',{},c,...l.map(([x,y],i)=>h('button'+(o.lipat&&!i?'.dito':''),{type:'button','aria-pressed':String(i===pili),'aria-label':o.lipat&&!i?'Where it stands now':'Spot '+(o.lipat?i:i+1),style:'left:clamp(19px,'+((x+w/2)/F.w*100)+'%,calc(100% - 19px));top:clamp(19px,'+((y+w2/2)/F.h0*100)+'%,calc(100% - 19px))',onclick:()=>{sfx('tap');if(o.lipat&&!i)return this.toast('It stands here now.');again(i);}},o.lipat?(i?String(i):'●'):String(i+1))));
  c.setAttribute('role','img');c.setAttribute('aria-label','Your farm from above, with the spots marked');
  panel(o.lipat?'Ilipat: move the '+n:'Saan? Where should it stand?',[h('p.note',{},o.lipat?'The dot is where your '+n+' stands now. Tap a numbered spot to move it there.':'Tap a numbered spot on your farm for the '+n+'. Mang Isko can move it later for '+peso(st.LIPAT)+'.'),box],
   {small:true,side:gold(),onclose:o.back||close,foot:[btn('Back',o.back||close,'plain'),btn(pili<0?'Pick a spot':o.lipat?'Move it here · '+peso(st.LIPAT):'Build it here',()=>{if(pili<0||o.lipat&&!pili){sfx('no');return this.toast('Tap a numbered spot first.');}then(...l[pili]);},pili<0?'plain.dim':'')]});
 },
 ilipat(k,back){
  const n=k==='tinda'?'tindahan':k==='punla'?'punlaan':k==='poso'?'poso':'balon',muli=()=>this.pagandahin(back);
  if(st.puwestoMga(k).length<2){sfx('no');return this.toast('There is no other good spot for it on this farm.');}
  this.puwesto(k,(x,y)=>{const m=st.lipat(k,x,y);if(typeof m==='string'){sfx('no');return this.toast(m);}sfx('coin');after();this.scene.save();close();
   this.say('Sige! My helpers carry it over now. Your '+n+' will be in its new place when you get home, apo.'+(k==='punla'?' The plants in it come along.':''),'isko',()=>{if(m.length)this.toast('Your '+m.map(q=>PALAMUTI[q].n.toLowerCase()).join(', ')+' went back to your bayong to make room.');});},{lipat:true,back:muli});
 },
 pagandahin(back){
  const S=st.S,u=st.susunod(),here=S.map==='bayan',paid=!!S.ipatayo,ok=u&&!paid&&S.gold>=u.p;
  panel('Karpinterya ni Mang Isko',[...this.isko('build',back),h('p.note',{},!u?'Everything is built. Lolo would not believe his eyes.':paid?'Mang Isko is building the '+u.n.toLowerCase()+'. '+(st.natitira('gawa')?'It will be ready '+st.kailan(st.natitira('gawa'))+'.':'It is ready. Go home and see.'):'One at a time, in this order. Pay here, and the workers start on your farm. Small ones take 1 day, big ones 2 days.'),
   h('ul.rows.gawa',{},PAGANDA.map((q,i)=>h('li'+(i>S.gawa?'.mamaya':''),{},h('div.kuha',{},fit(GAWA[i](),54)),h('div.what',{},h('strong',{},q.n,h('em',{},' '+q.e)),h('span',{},q.b),i<S.gawa?h('span.ok',{},'Built ✓'):h('span',{},peso(q.p)+' · '+(q.araw>1?q.araw+' days':'1 day')))))),
   here?h('div.menu',{},h('p.note',{},'Not happy with where something stands? I can move it the same day.'),S.tinda?.b>1?btn('Move the tindahan · '+peso(st.LIPAT),()=>this.ilipat('tinda',back),'plain'):null,S.gawa>1?btn('Move the balon · '+peso(st.LIPAT),()=>this.ilipat('balon',back),'plain'):null,S.gawa>2?btn('Move the punlaan · '+peso(st.LIPAT),()=>this.ilipat('punla',back),'plain'):null,btn('Move the poso · '+peso(st.LIPAT),()=>this.ilipat('poso',back),'plain')):null],
   {side:gold(),onclose:back||close,foot:u&&!paid&&here?btn(ok?'Build: '+u.n+' · '+peso(u.p):u.n+': '+peso(u.p-S.gold)+' more',()=>{if(!ok){sfx('no');return this.toast('Not enough money yet. Cooked dishes earn the most.');}
    const bayad=()=>this.ask('Pay Mang Isko '+peso(u.p)+' for the '+u.n.toLowerCase()+'? It takes '+(u.araw>1?u.araw+' days.':'1 day.'),'Build it',()=>{if(!st.ipatayo())return;sfx('coin');after();this.scene.save();close();this.say('Sige! My helpers start today. The '+u.n.toLowerCase()+' will be ready '+st.kailan(u.araw)+', apo.','isko');},'Not yet');
    if(u.id==='balon'||u.id==='punlaan'){const k=u.id==='balon'?'balon':'punla';return this.puwesto(k,(x,y)=>{st.puwestoPili(k,x,y);this.pagandahin(back);bayad();},{back:()=>this.pagandahin(back)});}bayad();},ok?'':'plain.dim'):btn('Got it',back||close)});
 },
 gumawa(back,pili,n=1){
  const S=st.S,here=S.map==='bayan',ayos=['bakod','pinto',...Object.keys(PALAMUTI).filter(k=>!bakod(k)&&k!=='batong'&&!PALAMUTI[k].regalo)],cost=(q,m)=>q.mat?Object.keys(q.mat).map(k=>q.mat[k]*m+' '+k).join(', '):peso(q.p*m);
  const can=(k,m)=>{const q=PALAMUTI[k];return S.gold>=q.p*m&&Object.keys(q.mat||{}).every(x=>st.has(x,q.mat[x]*m));},again=(k,m)=>keepScroll(()=>this.gumawa(back,k,m));
  // version 110: how many is asked the way the shops ask it: Ilan? with a minus and a plus, as many as you can pay for (10 of a fence or a stepping stone, 5 of anything else)
  const q=pili&&PALAMUTI[pili];let top=1;if(q)for(let m=2;m<=(bakod(pili)||pili==='batong'?10:5)&&can(pili,m);m++)top=m;if(n>top||n<1)n=1;
  const isa=(t,l,off,m)=>h('button.btn.plain.isa'+(off?'.dim':''),{type:'button','aria-label':l,'aria-disabled':String(off),onclick:()=>{if(off)return;sfx('tap');again(pili,m);}},t);
  panel('Karpinterya ni Mang Isko',[...this.isko('make',back),h('p.note',{},'Pick one. What he makes goes into your bayong. Place it on your farm with the Palamuti tool.'),
   h('div.four.pal',{},ayos.map(k=>{const p=PALAMUTI[k],c=G.PALA(k);return h('button'+(can(k,1)?'':'.kulang'),{type:'button','aria-pressed':String(k===pili),'aria-label':p.n+', '+p.e+', '+cost(p,1)+(S.gamit[k]?', '+S.gamit[k]+' in your bayong':''),onclick:()=>{sfx('tap');again(k,1);}},S.gamit[k]?h('b',{},'×'+S.gamit[k]):null,pic(c,Math.min(2,36/c.height)),h('span',{},p.n),h('small',{},cost(p,1)));})),
   ],
   {side:gold(),onclose:back||close,foot:!here?btn('Got it',back||close):!q?btn('Pick one to make',()=>{},'plain.dim'):h('div.kahera',{},h('div.detail',{},h('div',{},h('strong',{},q.n+' ('+q.e+')'),[q.d,'Ilan? (how many?)',can(pili,1)?'':'You do not have enough for this yet.'].filter(Boolean).map((t,j,l)=>h('span'+(!can(pili,1)&&j===l.length-1?'.red':''),{},t)))),
    h('div.bilangan',{},isa('−','One less',n<2,n-1),h('output',{'aria-label':'How many'},String(n)),isa('+','One more',n>=top,n+1),btn([h('span',{},'Make '+n),' ',h('span',{},'for '+cost(q,n))],()=>{const m=st.gawin(pili,n);if(m){sfx('no');return this.toast(m);}sfx('coin');after();this.scene.save();this.toast('Gawa na! '+n+' '+q.n+' in your bayong.');again(pili,n);},'bayad'+(can(pili,n)?'':'.dim'))))});
 },
 itayo(){
  const u=st.itayo(),sc=this.scene;if(!u)return;const i=st.S.gawa-1,F=MAPS.farm,W=st.balonAt(),at=([x,y])=>i===2?[x+(st.kamaAt()[0]-10)*16,y+(st.kamaAt()[1]-25)*16]:i===1?[x+(W[0]-3)*16,y+(W[1]-9)*16]:[x+F.o.B[0]*16,y+F.o.B[1]*16],[x,y]=at([[30,128],[72,170],[192,396],[104,130]][i]),end=()=>{after();sc.pista(at([[24,96],[56,145],[192,412],[104,96]][i]));sfx('goal');this.say(u.w+' '+u.s,'lola',()=>this.toast(u.b+'. '+u.how));};
  sc.go('farm',x,y,i===2?'d':'u');sc.fade.end=end;
 },
 // ---- the tindahan (version 52): Mang Isko offers it once you cook well, builds it when you are home, and you stock its shelf
 tindaAlok(){
  const S=st.S,T=st.TINDA,bi=st.tindaLuto(),ok=st.tindaKaya(),here=S.map==='bayan',may=S.gold>=T.p&&st.has('kahoy',T.kahoy);
  const tik=(on,t)=>h('li',{},h('span'+(on?'.ok':''),{},(on?'✓ ':'· ')+t));
  panel('Tindahan sa bahay',[sabi('isko','A little window store on the side of Lola’s house. A sari-sari like Aling Nena’s, but with your food. The neighbors buy while you farm.'),
   h('ul.plain',{},tik(bi>=T.luto,'Cook '+T.luto+' times, any dishes ('+Math.min(bi,T.luto)+' so far)')),
   h('p.note',{},'3 places on the shelf, up to 3 of one dish in each. 4 neighbors come by each day, 7 am to 6 pm. Each dish sells at its star price, every time. The coins wait in a tin at the window.')],
   {side:gold(),onclose:close,foot:ok&&here&&!S.tinda.b?btn(may?'Build it · '+peso(T.p)+' and '+T.kahoy+' kahoy':'Build it: '+peso(T.p)+' and '+T.kahoy+' kahoy',()=>{const go=()=>{const e=st.tindaBayad();if(e){sfx('no');return this.toast(e);}sfx('coin');after();this.scene.save();close();this.say('Sige! My helpers start today. Your tindahan will be ready tomorrow, apo.','isko');};if(!may)return go();this.puwesto('tinda',(x,y)=>{st.puwestoPili('tinda',x,y);go();},{back:()=>this.tindaAlok()});},may?'':'plain.dim'):btn('Got it',close)});
 },
 tindaItayo(){
  const back=st.tindaTayo(),sc=this.scene;if(!back)return;const T=st.tindaAt(),[x,y]=T.at;
  sc.go('farm',x*16+8,y*16+12,'u');sc.fade.end=()=>{after();sc.pista([T.x*16+16,T.y*16+12]);sfx('goal');
   this.say('Ayan na ang tindahan mo, apo! Put your cooked dishes on the shelf. The neighbors will come by.','isko',()=>this.toast(back.length?'Your '+back.map(k=>PALAMUTI[k].n.toLowerCase()).join(', ')+' went back to your bayong to make room.':'Tap the window store to fill its shelf.'));};
 },
 tindahan(lagay=-1,pili=-1,ano='',n=99){
  const S=st.S,t=S.tinda,T=st.TINDA,again=(a=-1,b=-1,c='',m=99)=>keepScroll(()=>this.tindahan(a,b,c,m));if(!t||t.b<2)return;st.tindaBenta();sc_ayos(this.scene);
  const H=st.tindaOras(),sr=st.sarap(),came=t.d===st.today()?t.n:0,laman=Object.keys(S.inv).filter(k=>k.startsWith('d_')&&S.inv[k]>0&&!t.slot.some(q=>q&&q[0]===k)).sort((a,b)=>st.info(b).p-st.info(a).p);
  const cell=(q,i)=>{if(!q)return h('button.cell.wala',{type:'button','aria-pressed':String(lagay===i),'aria-label':'Empty place '+(i+1)+', tap to fill',onclick:()=>{sfx('tap');again(lagay===i?-1:i);}},h('span',{},'+'),h('span',{},'Empty'),h('em',{},'tap to fill'));
   const f=st.info(q[0]),e=t.lv&&t.esp===q[0],p=st.tindaPresyo(q[0]);return h('button.cell'+(e?'.esp':''),{type:'button','aria-pressed':String(pili===i),'aria-label':f.name+', '+f.stars+' stars, '+q[1]+' left, '+peso(p)+' each'+(e?', espesyal':''),onclick:()=>{sfx('tap');again(-1,pili===i?-1:i);}},h('b',{},String(q[1])),e?h('i.esp',{},'Espesyal'):null,item(q[0]),h('span',{},f.name),stars(f.stars),h('em',{},peso(p)));};
  if(!laman.includes(ano))ano=laman[0]||'';const g=lagay>=0&&ano&&!t.slot[lagay]&&st.info(ano),dami=g?Math.min(T.max,S.inv[ano]):1,ilan=Math.min(n,dami);
  const pick=lagay>=0&&!t.slot[lagay]?[h('h3',{},'Put on the shelf'),laman.length?this.luto(laman,ano,k=>this.tindahan(lagay,-1,k),{em:k=>peso(Math.min(st.info(k).p,st.tindaAbot()))}):h('p.empty',{},'No cooked dishes in your bayong. Cook at the kalan, then come back.')]:[];
  const ilagay=g&&this.kahera(g.name,g.stars,['Up to '+T.max+' of one dish in a place. '+peso(Math.min(g.p,st.tindaAbot()))+' each at the window.'],this.bilangan({n:ilan,top:dami,num:m=>{sfx('tap');again(lagay,-1,ano,m);},
   act:this.gawin('Put '+ilan,'on the shelf',()=>{const m=st.tindaLagay(lagay,ano,ilan);if(!m)return;sfx('good');after();this.scene.save();sc_ayos(this.scene);this.toast(m+' '+g.name+' on the shelf.');again();})}));
  const q=pili>=0&&t.slot[pili],f=q&&st.info(q[0]),e=q&&t.lv&&t.esp===q[0];
  panel('Tindahan',[h('div.handa',{},pic(A.FACE('lola'),2,'face'),h('p',{},h('strong',{},'Lola is your tindera. '),st.lolaTinda()?'“Ako ang bahala sa tindahan, apo.” She sells only what you put here.':t.slot.some(Boolean)?'She sits at the window from 7 am to 6 pm.':'“Walang laman, apo.” Put food on the shelf and she will mind the store.')),
   h('div.laman.benta.tinda',{},t.slot.map(cell)),...pick,
   st.lolaTinda()?btn('Kausapin si Lola (talk to Lola)',()=>{close();this.lola();},'plain'):null,
   t.lv||S.bilin.length?h('div.dalawahan',{},btn('Mga order ('+S.bilin.length+')',()=>this.bilin(()=>this.tindahan()),'plain'),btn('Hinahanap',()=>this.hinahanap(()=>this.tindahan()),'plain')):null,
   h('p.note',{},t.lv?'Neighbors come by '+H.length+' times today, 7 am to 6 pm. A suki buys a favorite first. Others take the espesyal, if you pick one.':'Neighbors come by '+H.length+' times a day, 7 am to 6 pm, even while you are away. Each dish sells at its star price, every time.'),
   h('p.note.abot',{},'A neighbor at the window pays up to '+peso(st.tindaAbot())+' a portion: this is for everyday food. Keep your dearest dishes for guests, orders and the liga'+(t.lv?', or the kainan.':'. A bigger shelf brings buyers who pay more.')),
   h('p',{},(came<H.length?'Next buyer: about '+oras(H[came])+'.':'No more buyers today. They come again tomorrow.')+(t.sold?' Sold in all: '+t.sold+'.':'')),
   h('button.tindaSarap',{type:'button',onclick:()=>{sfx('tap');this.tindaUsad(()=>this.tindahan());}},h('span',{},'Sarap: '+(sr?sr+' ★':'— (after 5 sold)')),h('span',{},(t.lv?'Mga suki':'How it is going')+' ›'))],
   {side:gold(),onclose:close,foot:ilagay?ilagay:q?this.kahera(f.name,f.stars,[q[1]+' on the shelf. '+peso(st.tindaPresyo(q[0]))+' each.'+(e?' Espesyal: 10% more.':'')+(st.tindaSobra(q[0])?' It is worth '+peso(f.p)+' to a guest or on an order.':'')],
     this.bilangan({quick:t.lv?btn(e?'Not espesyal':'Make it espesyal',()=>{const r=st.tindaEsp(pili);if(!r)return;sfx(r>0?'good':'tap');after();this.scene.save();if(r>0)this.toast('Espesyal ngayon: '+f.name+', '+peso(st.tindaPresyo(q[0]))+'.');again(-1,pili);},'plain'):null,
      act:this.gawin('Take '+q[1],'back',()=>{st.tindaKuha(pili);sfx('tap');after();this.scene.save();sc_ayos(this.scene);again();})})):
    t.tin?btn('Kunin ang kita · '+peso(t.tin),()=>{const g=st.tindaKita();if(!g)return;sfx('coin');after();this.scene.save();sc_ayos(this.scene);this.abot('Kinuha mo ang kita.',{piso:g});again();}):btn('Close',close,'plain')});
 },
 // ---- step 2 (version 54): Mang Isko makes it bigger once it sells well
 tindaPalaki(){
  const S=st.S,t=S.tinda,T2=st.TINDA2,sr=st.sarap(),here=S.map==='bayan',may=S.gold>=T2.p&&st.has('kahoy',T2.kahoy),ok=st.tindaLaki();
  const tik=(on,x)=>h('li',{},h('span'+(on?'.ok':''),{},(on?'✓ ':'· ')+x));
  panel('Mas malaking tindahan',[sabi('isko','Your tindahan is busy! I can make the shelf longer, with 5 places. More neighbors will come, and the ones who come often become your suki.'),
   h('ul.plain',{},tik(t.sold>=T2.sold,'Sell '+T2.sold+' at your tindahan ('+t.sold+' so far)'),tik(sr>=T2.sarap,'Sarap '+T2.sarap+' or more (now '+(sr||'—')+')')),
   h('p.note',{},'5 places. 6 buyers a day, up to 9 if masarap. They pay up to '+peso(st.TINDA2.abot)+' a portion, not '+peso(st.TINDA.abot)+'. Espesyal: pick a dish of the day, 10% more. Suki: sell a neighbor a favorite and they like you more, ♥ +1 once a day.')],
   {side:gold(),onclose:close,foot:ok&&here&&!t.up?btn(may?'Make it bigger · '+peso(T2.p)+' and '+T2.kahoy+' kahoy':'Make it bigger: '+peso(T2.p)+' and '+T2.kahoy+' kahoy',()=>{const e=st.tindaPalaki();if(e){sfx('no');return this.toast(e);}sfx('coin');after();this.scene.save();close();this.say('Sige! My helpers start today. Your longer shelf will be ready tomorrow.','isko');},may?'':'plain.dim'):btn('Got it',close)});
 },
 tindaLaki(){
  if(!st.tindaLakihan())return;const sc=this.scene,T=st.tindaAt();after();sc.save();sc.muli?.();sc.pista?.([T.x*16+16,T.y*16+12]);sfx('goal');
  this.say('Mas malaki na ang tindahan mo, apo! Five places now. Your suki will come for their favorites.','isko',()=>this.toast('Tap a dish on the shelf to make it the espesyal.'));
 },
 // Menu → Tindahan: the steps, how close the next one is, and the suki
 tindaUsad(back){
  const S=st.S,t=S.tinda||{},T=st.TINDA,T2=st.TINDA2,sr=st.sarap(),bi=st.tindaLuto(),at=!t.b||t.b<2?0:t.lv?2:1,k=S.kain,KN=K.KAINAN,may=at===2&&!k.b;
  const bar=(a,n,m,x)=>h('div.sukat',{},h('div',{},h('span',{},a),h('span'+(n>=m?'.ok':''),{},(n>=m?'✓ ':'')+(x||n+' of '+m))),h('div.guhit',{'aria-hidden':'true'},h('i',{style:'width:'+Math.min(100,Math.round(n/m*100))+'%'})));
  const rows=at===0?[bar('Times you cooked, any dishes',Math.min(bi,T.luto),T.luto)]:at===1?[bar('Sold at your tindahan',t.sold,T2.sold),bar('Sarap (need '+T2.sarap+')',sr,T2.sarap,sr?sr+' of '+T2.sarap:'after 5 sold')]:k.b?[h('p',{},'Sold at your tindahan: '+t.sold+'. At your '+K.pangalan().toLowerCase()+': '+k.sold+'. Sarap: '+(sr||'—')+'.')]:[bar('Sold at your tindahan',t.sold,KN.sold),bar('Sarap (need '+KN.sarap+')',sr,KN.sarap,sr?sr+' of '+KN.sarap:'after 5 sold'),bar('Hearts with Kapitan Rey',S.hearts.rey||0,KN.puso)];
  const next=at===0?(t.b===1?'Mang Isko is building it. '+(st.natitira('tinda')?'Ready '+st.kailan(st.natitira('tinda'))+'.':'Go home.'):'Mang Isko builds you a tindahan: '+peso(T.p)+' and '+T.kahoy+' kahoy.'):at===1?(t.up?'Mang Isko is making it bigger. '+(st.natitira('laki')?'Ready '+st.kailan(st.natitira('laki'))+'.':'Go home.'):'Mang Isko makes the shelf bigger: 5 places, suki and an espesyal. '+peso(T2.p)+' and '+T2.kahoy+' kahoy.'):!k.b?(K.kayaNa()?'Talk to Kapitan Rey at the plaza for a permit: '+peso(KN.permit)+'.':'A place to eat in the bayan. Kapitan Rey gives the permit, '+peso(KN.permit)+'. Orders come to your tindahan already.'):k.b===1?'Mang Isko builds it: '+peso(KN.p)+', '+KN.kahoy+' kahoy and '+KN.bato+' bato.':k.b===2?'Mang Isko is building it. Ready tomorrow.':'Your '+K.pangalan().toLowerCase()+' is open at the foot of the market. Set its menu and serve lunch.';
  const H=t.b>1?st.tindaOras():[],came=t.d===st.today()?t.n:0;
  const suki=at===2?[h('h3',{},'Mga suki'),h('p.note',{},'Sell a neighbor a favorite: ♥ +1, once a day each. This is apart from the food you bring them.'),h('ul.rows',{},st.SUKI.filter(id=>id!=='andres'||S.met?.andres).map(id=>{const p=st.person(id),k=st.sukiAlam(id),m=p.love.length-k.length;
    return h('li',{},pic(A.FACE(id),2,'face'),h('div.what',{},h('strong',{},p.n),h('span',{},'Loves: '+[...k.map(d=>DISH[d].n),...Array(m).fill('?')].join(', ')),m?h('span',{},HINT[id]||p.wish):null,this.heartRow(S.hearts[id]||0)));}))]:[];
  panel('Tindahan',[h('div.hagdan',{},['Tindahan sa bahay','Suki at espesyal','Kainan sa bayan'].map((x,i)=>h('div'+(i<at||i===2&&k.b>2?'.done':i===at?'.on':''),{},h('b',{},String(i+1)),' '+x,h('small',{},i<at||i===2&&k.b>2?'done ✓':i===at?'next':'later')))),
   ...rows,h('div.handa',{},pic(A.FACE('isko'),2,'face'),h('p',{},h('strong',{},'Next: '),next)),
   t.b>1?h('p.note',{},'Buyers today: '+Math.min(came,H.length)+' of '+H.length+'. Sarap is the average stars of your last 20 dishes sold. 2.5 or more: 1 more buyer. 2.8: 2 more'+(t.lv?'. 2.9: 3 more':'')+'. It never takes buyers away.'):null,at===2?h('div.dalawahan',{},btn('Mga order ('+S.bilin.length+')',()=>this.bilin(()=>this.tindaUsad(back)),'plain'),btn('Hinahanap',()=>this.hinahanap(()=>this.tindaUsad(back)),'plain')):null,...suki],
   {onclose:back===false?close:back||(()=>this.menu())});
 },
 // ---- balik-sigla: bring the town back to life
 sigla(id,back){
  const S=st.S,ids=Object.keys(PROYEKTO);if(!PROYEKTO[id])id=ids.find(k=>!st.tapos(k)&&st.bukasNa(k))||'salo';const p=PROYEKTO[id],l=S.proy[id]||[],done=st.tapos(id),open=st.bukasNa(id),here=S.map==='bayan',again=()=>keepScroll(()=>this.sigla(id,back));
  const name=k=>k==='piso'?'Pesos':k==='binhi'?'Seeds, any kind':DISH[k]?DISH[k].n+', cooked':ITEMS[k][0],ico=k=>k==='piso'?tanda('piso',2):DISH[k]?pic(A.plate(k),1.1):pic(A.icon(k),2),amt=(k,n)=>k==='piso'?peso(n):String(n);
  panel('Balik-sigla',[h('p.note',{},'Help the town come back to life. Each place needs any 3 of its 5 gifts.'),tabs([['pan','Bakery'],['esk','School'],['kort','Court'],['salo','Feast']],id,k=>this.sigla(k,back)),
   h('div.served',{},h('div.tanaw'+(done?'':'.luma'),{},fit(KUHA[id](),118)),h('h3',{},p.n+': '+p.e)),sabi(p.who,done?p.ok:p.w),
   h('p',{},h('strong.red',{},id==='salo'?'That night: ':done?'It is open: ':'When it opens: '),p.p),
   id==='salo'&&!done?this.handaan(again):!open?h('p.state',{},'This one starts after the bakery, the school and the court are open.'):done?null:[h('h3',{},l.length+' of 3 given'),h('ul.rows',{},p.need.map(([k,n],i)=>{const got=l.includes(i),has=st.dala(k),ok=has>=n;return row(ico(k),name(k)+' '+amt(k,n),got?'Given. Salamat!':'You have '+amt(k,has),got?h('span.ok',{},'✓'):btn('Give',()=>{
     if(!ok){sfx('no');return this.toast('You need '+(k==='piso'?peso(n-has)+' more.':(n-has)+' more.'));}if(!here){sfx('no');return this.toast('You have enough! Ride the jeepney and give it in the bayan.');}
     const r=st.ambag(id,i);if(!r)return;after();if(r.open){document.getElementById('toast').hidden=true;return this.bukasNaTo(id);}sfx('goal');this.toast('Salamat! '+(3-st.S.proy[id].length)+' more and it opens.');again();},ok&&here?'':'plain.dim',{'aria-label':'Give '+name(k)+' '+amt(k,n)}));}))],
   here||done||!open||id==='salo'?null:h('p.note.keep',{},'You give these in the bayan. Carry them in your bayong and ride with Kuya Dong.')],{onclose:back||close,foot:done&&id==='salo'?btn('See that night again',()=>this.salusalo()):null});
 },
 bukasNaTo(id){
  if(id==='salo')return this.salusalo(true);const p=PROYEKTO[id],S=st.S,sc=this.scene,q=sc.p;sc.enter('bayan',q.x,q.y,'u');sfx('goal');const left=['pan','esk','kort'].filter(k=>!st.tapos(k)).length;
  panel(p.n+': open!',h('div.served',{},fit(KUHA[id](),170),h('p',{},'“'+p.ok+'”'),h('p.new',{},p.p),h('p.note',{},left?left+(left>1?' more places':' more place')+' to bring back.':'All three are open. Now Lola has one last wish: the long table. See Balik-sigla, Feast.')),{small:true,foot:btn('Salamat po!',()=>{close();after();})});
 },
 // the ending of the story. The farm goes on afterwards
 salusalo(first){
  const q=st.S.salo;if(!q)return;const P=[['The long table','They carried tables out of every house and put them end to end in the plaza. Nobody asked whose chair was whose.'],['Everybody','Aling Nena brought the videoke. Mang Tonyo cut the lechon. Lolo Andres told the carabao story again, and this time Lola told it with him.'],['Lola','“'+PROYEKTO.salo.ok+'”'],['You came home','You have been home for '+q.d+' days. You picked '+q.ani.toLocaleString('en')+' crops, learned '+q.luto+' dishes, shared '+q.bisita+(q.bisita===1?' dinner':' dinners')+' and filled '+q.puso+(q.puso===1?' heart.':' hearts.')]];let i=0;
  const show=()=>{const[a,b]=P[i],end=i===P.length-1;sfx(i?'tap':'goal');panel('Salu-salo',h('div.served.kuwento',{},pic(end?G.LARAWAN('salo'):G.MESANG(),end?3:2,end?'':'scene'),h('h3',{},a),h('p',{},b.replace(/^“(Lola looked.*)”$/,'$1')),end?h('p.new',{},first?'The photo is in Lola’s baul now. The story ends here, but the farm goes on.':'The farm goes on.'):null),{small:true,locked:true,foot:btn(end?'Uwi na tayo (let us go home)':'Next',()=>{if(!end){i++;return show();}close();after();})});};show();
 },
 // ---- what the open places do
 liga(){
  const S=st.S,on=st.ligaNow(),q=on?this.pagkainNgLiga(()=>this.liga()):null;
  panel(on?'Liga today!':'The court',[sabi('rey',on?'Look at all these people! And not one of them has eaten.':'Practice any time, apo. Liga is every '+arawNg(LIGA)+'.'),
   q?q.list:null],
   {side:on?this.pera():null,foot:[q&&q.foot,btn('Goodbye',close,'plain'),btn(on?'Play: free throws':'Practice free throws',()=>this.bola())]});
 },
 // free throws: the dots reach out and come back. Tap when they end in the ring
 bola(p){
  if(!p&&!st.S.alam.bola)return this.alamin('bola',q=>this.bola(q));
  const cv=h('canvas',{width:132,height:100,role:'img','aria-label':'Throwing a ball at the ring'}),g=cv.getContext('2d'),step=h('h3',{},''),res=h('p.res',{role:'status'},''),go=btn('',()=>tap(),'big'),out=btn('Not now',()=>quit(),'plain'),more=btn('Paano?',()=>{quit();this.turo('bola',()=>this.bola('learn'));},'plain'),pay=st.ligaPays(),[sabi,sabihin]=sigaw(h),NG=st.person('rey').n;let mode='learn',e=70,ph=0,n=0,hits=0,fly=null,good=false,last=0,dir=1,daya=new Set(),lipat=0,tagal=0;const an=tanghal(cv);
  const alis=kumpas(k=>{if(k==='taas'&&(mode==='learn'||mode==='go'))tap();},cv);
  const quit=()=>{stop();alis();removeEventListener('keydown',key,true);close();after();},key=q=>{if((q.key===' '||q.key==='Enter')&&document.activeElement!==out&&document.activeElement!==more){q.preventDefault();q.stopPropagation();if(!q.repeat)tap();}};
  const learn=()=>{mode='learn';more.hidden=go.hidden=true;step.textContent='Practice';res.textContent='The dots reach out and come back. Swipe up anywhere to shoot when the last dot is in the ring.';go.textContent='Shoot';};
  const ready=f=>{mode='ready';if(f)st.S.alam.bola=1;more.hidden=!!f;fly=null;step.textContent=f?'You have it!':'Free throws';res.textContent='Five shots. '+(pay?'Your team gives you ₱30 for each one that goes in. Uses '+st.SHOOT+' lakas.':'Just for fun right now.')+' Swipe up to shoot.';go.textContent='Start';go.hidden=false;out.hidden=false;};
  const next=()=>{dir=1;tagal=0;lipat=daya.has(n)?.5+Math.random()*1.1:0;fly=null;step.textContent=`Shot ${n+1} of 5`;go.textContent='Shoot';res.textContent='';};
  const tap=()=>{if(mode==='ready'){mode='simula';n=hits=0;daya=dalawa();out.hidden=more.hidden=go.hidden=true;step.textContent='Papunta sa court: to the line';res.textContent='You dribble up to the line. '+LAKTAW;return an.simula((g,p,T)=>bolaSimula(G.hagis,g,p,T),()=>{mode='go';next();});}if(fly!=null||(mode!=='go'&&mode!=='learn'))return;fly=0;good=Math.abs(e-104)<8.5;sfx('cut');};
  const wakas=()=>{mode='wakas';step.textContent='Tapos na! '+hits+' of 5';res.textContent=(hits?'The whole court claps. ':'Next time! They clap anyway. ')+LAKTAW;an.wakas((g,p,T)=>bolaWakas(G.hagis,g,p,T,{hits}),end);};
  const end=()=>{mode='end';stop();alis();removeEventListener('keydown',key,true);const g2=st.larongLiga(hits);sfx('goal');panel('Free throws',h('div.served',{},pic(G.RING(),3),h('p',{},hits+' of 5. '+(hits>4?'“Import! Import!” They think you are a professional.':hits>2?'“Ang galing!” The whole bench is standing.':'“Next time, next time!” They clap anyway.')),this.premyo({piso:g2,pagod:g2?st.SHOOT:0})),{small:true,foot:[btn('Play again',()=>this.bola('ready'),'plain'),btn('Salamat!',()=>{close();after();})]});after();};
  const stop=loop(T=>{const dt=Math.min(.05,T-last);last=T;if(an.uri)sabihin('');if(an.hakbang())return;if(fly==null){if(mode!=='ready')ph+=dir*dt*(mode==='learn'?.9:1.15+n*.13);e=93+Math.sin(ph-1.5)*31;if(mode==='go'&&lipat&&(tagal+=dt)>lipat){lipat=0;dir=-1;sfx('tap');res.textContent='Hangin! (wind!) The dots turned back.';}}
   else{const was=fly;fly+=dt*1.5;if(was<1&&fly>=1){sfx(good?'good':'no');res.textContent=good?(Math.abs(e-104)<3?'Swak! Nothing but net.':'Pasok! It is in.'):e<104?'Too short.':'Too far.';}
    if(fly>=2.1){fly=null;if(mode==='learn'){if(good)return ready(true);res.textContent+=' Try again, this is practice.';}else{hits+=good?1:0;n++;if(n>4)return wakas();next();}}}
   const on=mode==='learn'||mode==='go',tama=on&&fly==null&&Math.abs(e-104)<8.5;sabihin(!on||fly!=null?'':NG+': '+(tama?'Tira! (shoot, swipe up!)':'Hintay... (wait)'),tama);
   if(mode!=='end')G.hagis(g,{e,fly,good,T});});
  panel('Liga: free throws',h('div.cooking.laro',{},cv,h('div',{},sabi,step,res)),{small:true,locked:true,foot:[out,more,go]});addEventListener('keydown',key,true);p==='learn'?learn():ready(false);
 },
 // ---- a day with the children: choose three colors
 likha(c=[0,1,4],part=0){
  const S=st.S,k=st.likhaOn(),no=st.likhaNote();if(no){sfx('no');return this.toast(no);}
  panel(k.n+': '+k.e,[sabi('joy',k.say),h('div.served',{},pic(G.LIKHANG(k.k,c),4)),k.parts.map((n,i)=>h('div',{},h('p.note',{},n),h('div.kulay',{role:'group','aria-label':n},KULAY.map(([x,w],j)=>h('button',{type:'button','aria-label':n+' '+w,'aria-pressed':String(c[i]===j),style:'background:'+x,onclick:()=>{sfx('tap');const q=c.slice();q[i]=j;keepScroll(()=>this.likha(q,i));}})))))],
   {small:true,foot:[btn('Later',()=>{close();after();},'plain'),btn('It is finished!',()=>{const was=st.S.hearts.joy||0;if(!st.likhain(c))return;sfx('goal');after();panel(k.n,h('div.served',{},h('div.parade',{},pic(A.person(A.WHO.totoy,'d'),2.4),pic(G.LIKHANG(k.k,c),4),pic(A.person(A.WHO.nene,'d'),2.4)),h('p',{},'“Ang ganda!” Forty children want one just like yours.'),this.premyo({puso:{joy:(st.S.hearts.joy||0)-was},lakas:20}),h('p.note',{},k.end)),{small:true,foot:btn('Salamat!',()=>{close();after();})});})]});
 },
 // ---- the jars
 mgaBanga(pili=-1,ano=''){
  const S=st.S,home=S.map==='farm',ks=Object.keys(BANGA),muli=(a,b)=>{sfx('tap');keepScroll(()=>this.mgaBanga(a,b));},may=k=>S.inv[BANGA[k].from]||0;
  if(!home)return this.say('The three clay jars stand by the house, next to the crate. Fill one and it works while you sleep.','lola');
  if(pili<0)pili=Math.max(0,S.banga.findIndex(b=>b&&b.n<1));const b=S.banga[pili],B=b&&BANGA[b.r];if(!ks.includes(ano))ano=ks.find(may)||ks[0];const q=BANGA[ano],[o,m]=q.out,from=ITEMS[q.from][0].toLowerCase();
  panel('Mga banga: clay jars',[sabi('lola',st.bangaReady()?'Smell that. Patience has a smell.':'Put something in, and let the nights do the work.'),
   h('div.laman.benta.tinda',{},S.banga.map((b,i)=>b?this.selda({k:'banga'+i,img:pic(G.BANGA1(b),1.7),n:BANGA[b.r].n,on:i===pili,cls:b.n<1?'.handa':'',em:b.n<1?'Ready!':b.n+(b.n>1?' nights':' night'),aria:'Jar '+(i+1)+': '+BANGA[b.r].n,go:()=>muli(i)}):this.selda({k:'banga'+i,img:h('span',{},'+'),n:'Empty jar',on:i===pili,cls:'.wala',em:'tap to fill',aria:'Jar '+(i+1)+', empty, tap to fill',go:()=>muli(i)}))),
   b?null:[h('h3',{},'What goes in?'),this.selda_(ks.map(k=>this.selda({k,img:pic(A.icon(BANGA[k].from),2),n:BANGA[k].n,b:may(k),on:k===ano,off:!may(k),em:BANGA[k].nights+' nights',go:()=>muli(pili,k)})))],
   h('p.note',{},'Serve atsara, itlog na maalat or daing next to your ulam at hapunan: +1 heart, or +2 with the right dish. Atsara goes with anything fried.')],
   {onclose:close,foot:b?this.kahera(B.n,0,[b.n<1?'Ready!':'It needs '+b.n+(b.n>1?' more nights.':' more night.')],b.n<1?this.bilangan({act:this.gawin('Open','',()=>{const r=st.buksan(pili);if(!r)return;sfx('goal');after();this.scene.hilera();this.mgaBanga(pili);this.abot('',{gamit:{[r.k]:r.n}});})}):null)
    :this.kahera(q.n,0,[q.e+'. '+q.nights+' nights. '+peso(st.info(q.from).p)+' → '+peso(ITEMS[o][1]*m)+(m>1?' (makes '+m+' suka)':'')+'.',may(ano)?'':{red:'You need 1 '+from+': '+{papaya:'shake the papaya tree',itlogitik:'from a duck, ask Mang Ben',tilapia:'fish at the pier',niyog:'shake a niyog tree'}[q.from]+'.'}],
     this.bilangan({act:this.gawin('Fill','with 1 '+from,()=>{if(!st.ilagay(pili,ano)){sfx('no');return this.toast('You need 1 '+from+'.');}sfx('good');after();this.scene.hilera();this.mgaBanga(pili);this.toast(q.n+': ready in '+q.nights+' nights.');},!may(ano))}))});
 },
 // ---- baul ni Lola: fish, photos and what you made
 baul(sel,tab='isda',back){
  const S=st.S,n=st.nahuli(),again=(q,t=tab)=>keepScroll(()=>this.baul(q,t,back)),out=back||close;
  if(tab==='larawan'){
   const ids=[...Object.keys(KUWENTO),'salo'],has=k=>k==='salo'?!!S.salo:!!S.kwento[k],q=ids.includes(sel)&&has(sel)?sel:ids.find(has),cap=k=>k==='salo'?'One table. Everybody.':KUWENTO[k].photo;
   return panel('Baul ni Lola',[tabs([['isda','Isda: fish'],['larawan','Larawan: photos']],tab,t=>this.baul('',t,back)),q?h('div.served',{},pic(G.LARAWAN(q),3),h('p',{},cap(q))):h('p',{},'No photos yet. Reach 10 hearts with someone, and they will have something to tell you.'),
    h('div.isda',{},ids.map(k=>h('button'+(has(k)?'':'.wala'),{type:'button','aria-pressed':String(k===q),'aria-label':has(k)?cap(k):'Not yet',onclick:()=>{sfx('tap');if(has(k))return again(k);this.toast(k==='salo'?'From the long table in the plaza.':st.person(k).n+': '+(S.hearts[k]||0)+' of 10 hearts.');}},has(k)?pic(G.LARAWAN(k),.72):h('span.tanong',{},'?'),h('small',{},k==='salo'?'Salu-salo':st.person(k).n.split(' ').pop()))))],{side:h('span',{},ids.filter(has).length+' of '+ids.length),onclose:out});}
  const ks=Object.keys(ISDA);if(!ISDA[sel])sel=ks.find(k=>!S.baul[k])||ks[0];const got=S.baul[sel],now=st.kagat().includes(sel);
  panel('Baul ni Lola',[tabs([['isda','Isda: fish'],['larawan','Larawan: photos']],tab,t=>this.baul('',t,back)),h('p.note',{},'Every fish comes to the pier in the bayan at its own hour and weather. Lolo wrote it all down.'),
   h('div.isda',{},ks.map(k=>h('button'+(S.baul[k]?'.ok':'.wala'),{type:'button','aria-pressed':String(k===sel),'aria-label':S.baul[k]?ITEMS[k][0]:'Not found yet',onclick:()=>{sfx('tap');again(k);}},pic(A.icon(k),2.5),h('small',{},S.baul[k]?ITEMS[k][0]:'?')))),
   h('div.served',{},h('h3',{},got?ITEMS[sel][0]+' · caught '+got:'Lolo’s note'),h('p',{},'“'+ISDA[sel].w+'”'),h('p.state'+(now?'.ok':''),{},now?'It can bite right now.':'Not at this hour and weather.')),
   h('ul.rows',{},row(pic(A.person({...A.WHO.me,av:{...A.WHO.me.av,hat:1,hatc:2},code:A.WHO.me.code+'sal'},'d'),1.2),'4 kinds: Lolo’s hat',n>3?'Yours! It is in the aparador at home.':(4-n)+' more to find'),row(pic(A.icon('pamingwit'),2),'8 kinds: Lolo’s fishing rod',n>7?'Yours! Two fish every cast.':'Two fish every cast. '+(8-n)+' more to find'))],{side:h('span',{},n+' of 8'),onclose:out});
 },
 // ---- a scene at 10 hearts
 kuwento(id,then){
  const K=KUWENTO[id],cv=h('canvas',{width:156,height:112,role:'img','aria-label':K.n}),g=cv.getContext('2d');let i=0;const stop=loop(T=>{g.imageSmoothingEnabled=false;G.eksena(g,id,i,T);});
  const ulam=k=>Object.keys(st.S.inv).find(q=>q.startsWith('d_'+k+'_')),body=h('div.kuwento',{},cv,h('div.handa',{})),foot=h('div.menu',{});
  const end=()=>{stop();st.tapusin(id);sfx('goal');after();panel(K.n,h('div.served',{},pic(G.LARAWAN(id),3.2),h('p',{},K.photo),this.premyo({iba:INIWAN[id]}),h('p.note',{},'Photos are kept in Baul ni Lola.')),{small:true,locked:true,foot:btn('Salamat po',()=>{close();after();then&&then();})});};
  const show=()=>{const q=K.steps[i];body.lastChild.replaceChildren(pic(A.FACE(q.w),2.6,'face'),h('p',{'aria-live':'polite'},h('strong.red',{},(q.w==='lola'?'Lola':st.person(q.w).n)+': '),q.raw?q.t:'“'+q.t+'”'));
   foot.replaceChildren(...q.o.filter(o=>o[0][0]!=='?'||ulam(o[2])).map(([t,to,dish],j,l)=>h('button.btn.sagot'+(l.length>1&&t[0]!=='?'?'.plain':''),{type:'button',onclick:()=>{sfx('tap');if(t[0]==='?'){const k=ulam(dish);if(k)st.alis(k);this.hud();}if(to>8)return end();i=to;show();}},dish?pic(A.plate(dish),1.3):null,h('span',{},t.replace(/^\?/,'')))));};
  panel(st.person(id).n+' · 10 hearts ♥',body,{small:true,locked:true,foot});show();
 },
 // a second dish with the first, once the dirty kitchen is built
 // Lola's birthday
 kaarawanNiLola(undas,sel){
  const ks=Object.keys(st.S.inv).some(k=>k.startsWith('d_')&&st.S.inv[k]>0);
  this.isangLuto({pamagat:undas?'Para kay Lolo':'Maligayang bati, Lola!',sel,again:k=>this.kaarawanNiLola(undas,k),sabi:'Give',wala:'You have no cooked dish yet. Tap the kalan to make one.',foot:btn('I will cook!',close),
   itaas:[sabi('lola',ks?undas?'We light a candle, and we eat what he loved. He loved everything I cooked. He said so, every time.':'My birthday? Ay, at my age we count dinners, not years. Sit down.':undas?'We light a candle for Lolo tonight. Cook something, and we will eat it together.':'My birthday? Ay, do not spend money. Just cook something, and we will eat it together.')],
   gawa:k=>{const en=st.S.en,r=st.paraKayLola(k);if(!r)return;sfx('goal');after();panel('Lola',h('div.served',{},pic(A.FACE('lola'),4,'face'),h('p',{},(undas?'“He would have asked for more.”':'“You cooked this? For me?”')+' She puts half of it on your plate.'),this.premyo({lakas:Math.round(st.S.en-en),max:r.gain})),{small:true,foot:btn(undas?'Para kay Lolo':'Happy birthday, Lola',()=>{close();after();})});}});
 }
};};
