// The school screens: Ma'am Celia, the report card with all 24 units, a lesson and an exam. The rules are in state.js
import*as A from'./art.js';
import*as st from'./state.js';
import{ARALIN,SAKIT,NARS,SINE,SINE_TANONG,PANANDA}from'./aralin.js';
import{sfx}from'./audio.js';
// what Ma'am Celia says at the door
export const SIMULA=['Magandang araw! Ako si Ma’am Celia. Dahan-dahan lang tayo.','Good day! I am Ma’am Celia. We will take it slowly.'],TULOY=['Magandang araw, @! Tuloy tayo sa susunod na aralin.','Good day, @! Let us go on to the next lesson.'],TAPOS=['Ang husay mo! Natapos mo ang lahat ng aralin.','Well done! You finished all the lessons.'];
const halo=l=>{const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pangalan=t=>t.replaceAll('@',st.S.name||'Kit');
// tiles of a sentence. The first word loses its capital, so it does not give the order away
const tile=s=>s.replace(/[.?!]$/,'').split(' ').map((x,i)=>x==='@'?st.S.name||'Kit':i?x:x[0].toLowerCase()+x.slice(1));
const linis=t=>pangalan(t).replace(/[.?!,]/g,'').toLowerCase();
export const paaralan=({h,pic,btn,panel,close,after,hearBtn})=>{
 const celia=(tl,en)=>{const L=Math.max(0,st.S.lang),e=h('p.help',{hidden:L>0},en),line=pangalan(tl);
  return h('div.guro',{},h('div.speech',{},pic(A.FACE('celia'),2.6,'face'),h('div.line.aral-tl',{},line,hearBtn(line))),e,
   L===1?h('button.btn.plain.ano',{type:'button',onclick:ev=>{e.hidden=false;ev.currentTarget.remove();}},'Ano po? (in English)'):null);};
 const mga=()=>st.due().slice(0,5);
 // one question with choices. o = [[text, english]], the first is right
 const pili=(ask,o,sagot,{en,exam}={})=>{const L=Math.max(0,st.S.lang),l=halo(o.map((x,i)=>({x,i}))),box=h('div.menu',{});
  box.append(...l.map(({x,i})=>h('button.btn.plain.dalawa.pili-aral',{type:'button','data-tama':i?null:'1',onclick:e=>sagot(!i,e.currentTarget,box)},h('span',{},pangalan(x[0])),!exam&&en&&L<1&&x[1]?h('small',{},pangalan(x[1])):null)));
  return[ask,box];};
 return{
 paaralan(msg){
  const S=st.S,a=S.aral,n=a.u>a.p?a.u:Math.min(24,a.u+1),U=ARALIN[n-1],exam=a.u>a.p,may=a.p<24,due=mga();
  const[tl,en]=may&&msg||(!may?TAPOS:exam?['Handa ka na ba sa pagsusulit?','Are you ready for the exam?']:S.en<st.aralLakas(n)?['Pagod ka yata. Kumain ka muna o magpahinga, tapos bumalik ka.','You look tired. Eat or rest first, then come back.']:a.u?TULOY:SIMULA);
  const cost=exam?st.pagsusulitLakas():st.aralLakas(n),kulang=may&&S.en<(exam?st.pagsusulitMin():cost);
  panel('Paaralan',[celia(tl,en),
   may?h('div.kardo.ngayon',{},h('div.what',{},h('strong',{},'Aralin '+n+': '+U.t),h('span',{},U.e+'. '+U.goal),h('span',{},'When you pass: '+(U.gift||'')),this.premyo({piso:U.pera,puso:U.puso,gamit:U.binhi,max:2}))):null,
   h('div.menu',{},
    may?exam?[btn('Take the exam · '+cost+' lakas',()=>this.pagsusulit(),kulang?'plain.dim.pasulit':'pasulit'),btn('Practice the lesson again · free',()=>this.klase(n,true),'plain')]
     :btn('Start the lesson · '+cost+' lakas',()=>this.klase(n),kulang?'plain.dim.klase':'klase'):null,
    btn('My report card: all 24 units',()=>this.kardAral(n),'plain'),
    btn('Ang, ng, sa: the little words · free',()=>this.pananda(()=>this.paaralan()),'plain'),
    due.length?btn('Balik-aral: review '+due.length+(due.length>1?' words':' word')+' · free',()=>this.review(due),'plain'):null,
    st.tapos('esk')?null:btn('Help rebuild the school garden',()=>this.sigla('esk'),'plain')),
   may&&exam?h('p.note',{},'The exam costs half your lakas, and never less than '+st.pagsusulitMin()+'. 5 questions, pass with 4. Passing makes your lakas bar 2 bigger.'):may?h('p.note',{},'A class takes 1 hour. Finishing it makes your lakas bar 1 bigger.'):null],
   {onclose:()=>{close();after();}});
 },
 // version 82: the ang / ng / sa card. Two cards to read, then eight gentle tries. Free, any time, nothing to pass
 pananda(back,pg=0,i=0,tama=0,sagot=''){
  const out=back||close,go=(a,b=0,c=0,d='')=>this.pananda(back,a,b,c,d),Q=PANANDA.q;
  if(pg<2){const C=pg?PANANDA.b:PANANDA.a;
   return panel(C.t+': '+C.e,[h('ul.rows.pananda',{},C.m.map(([w,ano,tl,en])=>h('li',{},h('b.marka',{},w),h('div.what',{},h('span',{},ano),h('strong.aral-tl',{},tl),h('em',{},en)),hearBtn(tl)))),h('p.note',{},C.n)],
    {small:true,onclose:out,foot:[btn(pg?'Back':'Close',pg?()=>go(0):out,'plain'),btn(pg?'Try 8 sentences':'Next: si, ni, kay',()=>go(pg?2:1))]});}
  if(i>=Q.length)return panel('Ang, ng, sa',[h('p.state.ok',{},tama+' of '+Q.length+' right.'),h('p.note',{},tama===Q.length?'Ang galing! You can open this card again any time, from the Kwaderno or the school.':'These little words take time, even for people who grew up hearing them. Open the card again any time.')],{small:true,onclose:out,foot:[btn('Read the cards again',()=>go(0),'plain'),btn('Done',out)]});
  const[tl,ok,l,bakit,en]=Q[i],buo=tl.replace('___',ok),tapos=!!sagot;
  panel('Which little word? '+(i+1)+' of '+Q.length,[h('p.aral-tl.puwang',{},tapos?buo:tl,tapos?hearBtn(buo):null),h('p.help',{},en),
   h('div.chips.tatlo',{},l.map(w=>btn(w,()=>{if(tapos)return;sfx(w===ok?'good':'no');go(2,i,tama+(w===ok?1:0),w);},'plain.pili-aral'+(tapos&&w===ok?'.tama':tapos&&w===sagot?'.mali':'')))),
   h('p.aral-res',{role:'status'},tapos?(sagot===ok?'Tama! ':'It is “'+ok+'”. ')+bakit:'')],
   {small:true,onclose:out,foot:tapos?btn(i+1<Q.length?'Next':'See how I did',()=>go(2,i+1,tama)):btn('Read the cards again',()=>go(0),'plain')});
 },
 kardAral(sel){
  const S=st.S,a=S.aral,now=a.u>a.p?a.u:a.u+1,U=ARALIN[sel-1];
  const state=(i,u)=>i<=a.p?['done','★★']:i<=a.u?['now','★☆']:i===now?['now','open']:['lock','🔒'];
  const det=h('div.kardo.detalye',{},h('div.what',{},h('strong',{},sel+'. '+U.t),h('span',{},U.e+'. '+U.goal),
   h('span',{},sel<=a.p?'Passed ✓':sel<=a.u?'Lesson done. Pass the exam to move on.':'Class: '+st.aralLakas(sel)+' lakas.'+(sel>now?' Opens after unit '+(sel-1)+'.':'')),
   h('span',{},'Reward: '+(U.gift||'')),this.premyo({piso:U.pera,puso:U.puso,gamit:U.binhi,max:2})));
  panel('Kard: '+a.p+' of 24 passed',[h('p.note',{},'Lakas bar '+S.max+'. School has added '+(a.u+2*a.p)+'. Tap a unit.'),
   h('div.kardgrid',{},ARALIN.map((u,j)=>{const i=j+1,[c,s]=state(i,u);return h('button.sel.'+c,{type:'button','aria-pressed':String(i===sel),'aria-label':'Unit '+i+', '+u.t+', '+s,onclick:()=>{sfx('tap');this.kardAral(i);document.querySelector('.panel .detalye').scrollIntoView({block:'nearest'});}},h('b',{},i),h('small',{},s));})),det],
   {onclose:()=>this.paaralan(),foot:btn('Back',()=>this.paaralan())});
 },
 // ---- the lesson: new words, then meanings, sentences and answers. A wrong pick is explained and tried again
 klase(n,ulit){
  const U=ARALIN[n-1];if(!ulit){const m=st.klaseNote();if(m){sfx('no');return this.toast(m);}}
  const q=[{k:'bago'},...halo(U.w).slice(0,3).map(w=>({k:'salita',w})),...halo(U.s).slice(0,2).map(s=>({k:'ayos',s})),...halo(U.q).map(x=>({k:'sagot',x}))];
  this.hakbang(U,q,0,{title:'Aralin '+n,exam:false,end:()=>{
   if(ulit)return this.paaralan(['Magaling! Puwede ka nang kumuha ng pagsusulit.','Good! You can take the exam now.']);
   const r=st.tapusKlase();if(!r)return this.paaralan();sfx('goal');after();this.scene.save();
   panel('Tapos ang klase!',[celia('Magaling, @!','Very good, @!'),h('p.new',{},'★☆ Lesson '+n+' done.'),this.premyo({max:1,pagod:r.lakas}),h('p.note',{},'6 words are in your Kwaderno. Pass the exam to open the next unit.')],
    {small:true,locked:true,onclose:()=>this.paaralan(),foot:btn('Salamat po, Ma’am!',()=>this.paaralan())});}});
 },
 pagsusulit(){
  const S=st.S,n=S.aral.u,U=ARALIN[n-1];if(S.en<st.pagsusulitMin()){sfx('no');return this.toast('Too tired for an exam. You need '+st.pagsusulitMin()+' lakas.');}
  const c=st.pagsusulitLakas();
  this.ask('Take the exam for '+c+' lakas?','Start · '+c+' lakas',()=>{
   if(st.simulaPagsusulit()===null)return;after();this.scene.save();
   const w=halo(U.w),q=halo([{k:'salita',w:w[0]},{k:'salita',w:w[1]},{k:'tagalog',w:w[2]},{k:'ayos',s:halo(U.s)[0]},{k:'sagot',x:halo(U.q)[0]}]);
   this.hakbang(U,q,0,{title:'Pagsusulit '+n,exam:true,tama:0,end:o=>{
    const ok=o.tama>=4,r=ok?st.ipasa():null;sfx(ok?'goal':'no');after();this.scene.save();
    panel(ok?'Pasado ka!':'Hindi pa. Not yet',[ok?celia('Binabati kita, @! Ang galing mo!','Congratulations, @! You did so well!'):celia('Ayos lang iyan. Mag-aral at subukan ulit.','That is all right. Study and try again.'),
     h('p.'+(ok?'new':'note'),{},o.tama+' of 5 right.'+(ok?' ★★':' You need 4. Only the lakas was used.')),ok&&U.gift?h('p.note',{},U.gift):null,ok?this.premyo({piso:U.pera,puso:r.puso,gamit:U.binhi,max:2}):null],
     {small:true,locked:true,onclose:()=>this.paaralan(),foot:btn(ok?'Salamat po, Ma’am!':'Sige po',()=>ok?this.paaralan(['Hanggang sa susunod na aralin!','Until the next lesson!']):this.paaralan())});}});
  },'Not yet');
 },
 hakbang(U,q,i,o){
  if(i>=q.length)return o.end(o);
  const s=q[i],res=h('p.res.aral-res',{role:'status'},''),next=btn(i+1<q.length?'Next':'Finish',()=>this.hakbang(U,q,i+1,o),'sunod');next.hidden=true;
  // exam: one answer each. lesson: try until right
  const hatol=(ok,right,mark,lock)=>{sfx(ok?'good':'no');if(mark)mark.classList.add(ok?'tama':'mali');
   if(o.exam){if(ok)o.tama++;res.textContent=ok?'Tama!':'Hindi. '+right;}else res.textContent=ok?'Tama!':'Hindi pa. '+right+' Try again.';
   if(ok||o.exam){lock();next.hidden=false;}return ok;};
  const sagot=right=>(ok,b,box)=>{if(!next.hidden)return;hatol(ok,right,b,()=>{for(const x of box.children){x.disabled=true;if(x.dataset.tama)x.classList.add('tama');}});};
  const tanong=(t,...e)=>h('div.tanong',{},h('strong',{},t),...e);
  let body;
  if(s.k==='bago'){next.hidden=false;body=[h('p',{},'Six new words. Listen and say them.'),h('ul.rows',{},U.w.map(([,tl,en])=>h('li',{},h('div.what',{},h('strong',{},tl),h('span',{},en)),hearBtn(tl)))),h('p.note',{},U.gr)];}
  else if(s.k==='salita'){const[,tl,en]=s.w,iba=halo(U.w.filter(w=>w[2]!==en)).slice(0,2);
   body=pili(tanong('What does “'+tl+'” mean?',hearBtn(tl)),[[en],...iba.map(w=>[w[2]])],sagot('“'+tl+'” means '+en+'.'),o);}
  else if(s.k==='tagalog'){const[,tl,en]=s.w,iba=halo(U.w.filter(w=>w[1]!==tl)).slice(0,2);
   body=pili(tanong('Which word means “'+en+'”?'),[[tl],...iba.map(w=>[w[1]])],sagot('It is “'+tl+'”.'),o);}
  else if(s.k==='sagot'){const[tl,en,a,e]=s.x;
   body=pili(celia(tl,en),a.map((x,j)=>[x,e[j]]),sagot('The answer is “'+pangalan(a[0])+'”'),{en:true,exam:o.exam});}
  else{const[tl,en,...alt]=s.s,words=tile(tl),tama=[tl,...alt].map(linis);let got=[],order=halo(words.map((_,j)=>j));
   if(order.every((v,j)=>v===j))order.reverse();
   const line=h('div.sagutan',{role:'status'},'Tap the words in order'),tiles=h('div.salita',{});
   const draw=()=>{line.textContent=got.length?got.map(j=>words[j]).join(' '):'Tap the words in order';
    tiles.replaceChildren(...order.map(j=>h('button',{type:'button','data-w':words[j].toLowerCase(),disabled:got.includes(j),onclick:()=>{if(!next.hidden)return;got.push(j);sfx('tap');draw();if(got.length<words.length)return;
      const ok=tama.includes(linis(got.map(k=>words[k]).join(' ')));hatol(ok,'It is “'+pangalan(tl)+'”',null,()=>{for(const b of tiles.children)b.disabled=true;});if(!ok&&!o.exam){got=[];draw();}}},words[j])));};
   draw();body=[tanong('Say: '+pangalan(en)),line,tiles];}
  panel(o.title+' · '+(i+1)+' of '+q.length,[...body,res,next],{locked:true,x:true,onclose:()=>{if(o.exam)this.toast('You left the exam. The lakas is spent.');this.paaralan();}});
 },
 // ---- Lola's home remedy, the health center and movie night
 lunas(){
  const k=SAKIT[st.S.sakit];
  this.speak({who:'lola',text:'['+k.lola[0]+']',en:k.lola[1],note:h('p.note',{},'You have '+k.n+'. It costs nothing, and Lola knows what to do.'),reps:[{t:'Salamat po, Lola.',en:'thank you, Lola',go:()=>{const r=st.lunas();sfx('good');after();this.scene.save();this.abot('Lola’s remedy. You feel better.',{lakas:r?.gain});}}]});
 },
 health(){
  if(!st.healthBukas())return this.speak({who:'health',name:'Health Center',text:'['+NARS.sara[0]+']',en:NARS.sara[1],note:h('p.note',{},'It opens when you pass unit 14, Going to the doctor, at Ma’am Celia’s school.'),reps:[{t:'Sige po.',en:'okay',go:after}]});
  const sakit=SAKIT[st.S.sakit],libre=st.libreSuri(),tapos=(line)=>{const r=st.suri();sfx('good');after();this.scene.save();
   this.speak({who:'tess',name:'Nars Tess',text:'['+line[0]+']',en:line[1],note:r.gain?h('div',{},h('p.note',{},'Free weekly check.'),this.premyo({lakas:r.gain})):h('p.note',{},r.libre?'Your weekly check is done. You were already full of lakas.':'Your next free check with +10 lakas comes a week after the last one.'),reps:[{t:'Salamat po.',en:'thank you',go:after}]});};
  this.speak({who:'tess',name:'Nars Tess',text:'['+NARS.bati[0]+']',en:NARS.bati[1],note:h('p.note',{},sakit?'You have '+sakit.n+'.':libre?'Your free check of the week is ready.':'You had your free check this week.'),
   reps:[sakit?{t:sakit.a[0],en:sakit.a[1],go:()=>tapos(sakit.nars)}:{t:NARS.mabuti[0],en:NARS.mabuti[1],go:()=>tapos(NARS.ayos)},{t:'Mamaya na po.',en:'later',plain:true,go:after}]});
 },
 sine(){
  const m=st.sineNote();if(m)return this.toast(m==='maaga'?'Movie night starts at 5 pm. Come back this evening.':'You saw tonight’s movie. Another one tomorrow.');
  const f=SINE[st.today()%SINE.length],L=Math.max(0,st.S.lang);
  const eksena=i=>{const[tl,en]=f.l[i],e=h('p.help',{hidden:L>0},en),huli=i===f.l.length-1;
   panel(f.t+' · '+(i+1)+' of '+f.l.length,[h('div.speech',{},h('div.line.aral-tl',{},tl,hearBtn(tl))),e,
    L===1?h('button.btn.plain.ano',{type:'button',onclick:ev=>{e.hidden=false;ev.currentTarget.remove();}},'Ano po? (in English)'):null,L>1?null:h('p.note',{},f.e),
    btn(huli?'The end':'Next',()=>huli?dulo():eksena(i+1),'sunod')],{small:true,locked:true,x:true,onclose:()=>{close();after();}});};
  const dulo=()=>{const r=st.manood();after();this.scene.save();sfx('goal');
   this.speak({who:'lola',text:'['+SINE_TANONG[0]+']',en:SINE_TANONG[1],note:h('div',{},h('p.note',{},'A night at the movies.'),r?this.premyo({lakas:r.gain}):null),reps:SINE_TANONG[2].map(([t,en])=>({t,en,go:after}))});};
  panel('Sine sa plaza',[h('p',{},'A white sheet, a small projector, and half the town on mats. Tonight: '+f.t+' ('+f.e+').'),h('p.note',{},'Free. It takes 1 hour, one film a night.'),
   h('div.menu',{},btn('Manood tayo! (let us watch)',()=>eksena(0),'nood'),btn('Mamaya na po (later)',()=>{close();after();},'plain'))],{small:true,onclose:()=>{close();after();}});
 }};};
