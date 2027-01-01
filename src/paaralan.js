// The school screens: Ma'am Celia, the report card with all 24 units, a lesson and an exam. The rules are in state.js
import{A,larawanSalita}from'./pintamenu.js';
import*as st from'./state.js';
import{ARALIN,SAKIT,NARS,SINE,SINE_TANONG,PANANDA,KLASE,LINAW}from'./aralin.js';
import{sfx,hear,voiceOn,voiceReady,hasVoice,kusaNa}from'./audio.js';
import{vid}from'./boses.js';
// what Ma'am Celia says at the door
export const SIMULA=['Magandang araw! Ako si Ma’am Celia. Dahan-dahan lang tayo.','Good day! I am Ma’am Celia. We will take it slowly.'],TULOY=['Magandang araw, @! Tuloy tayo sa susunod na aralin.','Good day, @! Let us go on to the next lesson.'],TAPOS=['Ang husay mo! Natapos mo ang lahat ng aralin.','Well done! You finished all the lessons.'];
const halo=l=>{const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pangalan=t=>t.replaceAll('@',st.S.name||'Kit');
// tiles of a sentence. The first word loses its capital, so it does not give the order away
const tile=s=>s.replace(/[.?!]$/,'').split(' ').map((x,i)=>x==='@'?st.S.name||'Kit':i?x:x[0].toLowerCase()+x.slice(1));
const linis=t=>pangalan(t).replace(/[.?!,]/g,'').toLowerCase();
// version 125: what the words of this line mean when tapped: the player's name nothing, a word of the unit what the unit teaches
const susi=w=>w.toLowerCase().replace(/[^a-zñ-]/g,'');
export const kahulugan=(t,U)=>{const o={};if(t.includes('@'))for(const w of pangalan('@').split(' '))o[susi(w)]='';for(const w of[...U?.w||[],...U?.w2||[]])o[susi(w[1])]=w[2];for(const[w,q,en]of LINAW)if(q.test(t))o[w]=en;return o;};
const PINDUTIN='Tap a word to see what it means.';
// version 127: the eight tries of the ang / ng / sa card come in a new order each time: first the ones with ang, ng, sa, then the ones with a name
// version 149: a question's wrong replies are drawn fresh from every reply of the unit (its own wrong ones and those of the other questions),
// never one that reads the same as the right reply, in Tagalog or in English. Returns [[tl,en] right, wrong, wrong]
// version 149: the two wrong replies are drawn fresh each time, from the question's own wrong replies and from the replies of the other questions of the unit.
// A reply of another question is only used when it cannot also be right here: it shares no real word with the right reply, does not start the same way (two places, two times), and is not on the short list below of pairs a person looked at
const SALITA=s=>s.toLowerCase().replace(/[^a-zñ@ -]/g,'').split(/\s+/).filter(Boolean),MALIIT=new Set(['po','opo','ang','ng','sa','na','at','ay','ako','ko','siya','ito','iyan','si','mga','may','hindi','lang','pa','ho','kayo','mo','ka','natin','tayo','nang']);
const IWAS={'What do you like?':['Adobo is my favorite.'],'What is your favorite dish?':['I like mango.'],'How do you feel?':['My stomach hurts.','Yes, I am hot.'],'What hurts?':['Not well, I have a cold.'],'I have a cough. What should I do?':['Please rest for a while.'],'My head hurts.':['Please drink ginger tea.'],'What do we do first?':['Sauté it in oil.','Let us eat rice.'],'What do we do with the garlic?':['Slice the onion.'],'Where is the market?':['Turn right.'],'What are you feeling?':['Yes, medicine.'],'What is your hobby?':['At the sea.'],'Since when?':['At six.'],'Sing for us.':['Just a little.'],'What are you bringing?':['Half a kilo.'],'How was the movie?':['Comedy.'],'The water is boiling.':['Slice the onion.','Sauté it in oil.'],'Twenty a kilo, my friend.':['One kilo.'],'Twenty pesos each. Is it expensive?':['May I buy.'],'What is Lola like?':['Lola. She works hard.'],'This is Mang Isko.':['Good morning.'],'Where are you from?':['I live here.'],'Do you have a fever?':['Not well, I have a cold.']};
IWAS['What do we do first?'].push('I will put in the vegetables now.');IWAS['I have a cough. What should I do?'].push('Ginger and honey.');
const UNA=l=>(l[0]||'').split('-')[0].replace(/^nasa$/,'sa');
export const puwedeMali=(x,t,en)=>{const a=SALITA(x[2][0]),b=SALITA(t);return t!==x[2][0]&&en!==x[3][0]&&UNA(a)!==UNA(b)&&!b.some(w=>!MALIIT.has(w)&&w.length>2&&a.includes(w))&&!(IWAS[x[1]]||[]).includes(en);};
export const mgaSagot=(U,x,mix=halo)=>{const[, ,a,e]=x,tama=[a[0],e[0]],seen=new Set([a[0]]),ens=new Set([e[0]]),pool=[];for(const q of[x,...U.q.filter(q=>q!==x)])q[2].forEach((t,j)=>{if(seen.has(t)||ens.has(q[3][j])||(q!==x&&!puwedeMali(x,t,q[3][j])))return;seen.add(t);ens.add(q[3][j]);pool.push([t,q[3][j]]);});return[tama,...mix(pool).slice(0,2)];};
export const halongPananda=(mix=halo)=>{const l=PANANDA.q.map((_,i)=>i),una=i=>PANANDA.q[i][2][0]==='ang';return[...mix(l.filter(una)),...mix(l.filter(i=>!una(i)))];};
export const paaralan=({h,pic,btn,panel,close,after,hearBtn,hearNa,words})=>{
 let ayosP=PANANDA.q.map((_,i)=>i);
 const salita=(t,help,U)=>words('['+pangalan(t).replace(/[[\]|]/g,'')+']',help,kahulugan(t,U));
 // a finished sentence: its words can be tapped, as in a conversation
 const linya=(t,U)=>{const e=h('p.help',{role:'status'},PINDUTIN);return h('div.guro.tapos-tl',{},h('div.line.aral-tl',{},salita(t,e,U),hearNa(pangalan(t),true)),e);};
 // Ma'am Celia. With tanong it is a question: its words stay plain until buksan() is called, after the answer
 const celia=(tl,en,U,tanong)=>{const L=Math.max(0,st.S.lang),e=h('p.help',{role:'status',hidden:L>0},en),line=pangalan(tl),tinig=hearNa(line),d=h('div.line.aral-tl',{},words(line),tinig);
  const g=h('div.guro',{},h('div.speech',{},pic(A.FACE('celia'),2.6,'face'),d),e,
   L===1?h('button.btn.plain.ano',{type:'button',onclick:ev=>{e.textContent=en;e.hidden=false;ev.currentTarget.remove();}},'Ano po? (in English)'):null);
  g.buksan=()=>{d.replaceChildren(...salita(tl,e,U),tinig);if(e.hidden){e.textContent=PINDUTIN;e.hidden=false;}};if(!tanong)g.buksan();return g;};
 const mga=()=>st.due().slice(0,5);
 // one question with choices. o = [[text, english]], the first is right
 const pili=(ask,o,sagot,{en,exam}={})=>{const L=Math.max(0,st.S.lang),l=halo(o.map((x,i)=>({x,i}))),box=h('div.menu',{});
  box.append(...l.map(({x,i})=>h('button.btn.plain.dalawa.pili-aral',{type:'button','data-tama':i?null:'1',onclick:e=>sagot(!i,e.currentTarget,box)},h('span',{},pangalan(x[0])),!exam&&en&&L<1&&x[1]?h('small',{},pangalan(x[1])):null)));
  return[ask,box];};
 // version 123: the three classes of a unit, side by side. With pick they are buttons
 const tatlo=(n,sel,pick)=>h('div.tatlongklase',{},KLASE.map(([tl,en],i)=>{const k=i+1,ok=st.klaseTapos(n,k),sab=k+'. '+tl+' ('+en+'), '+(ok?'done':'not done yet');
  return h((pick?'button':'div')+(ok?'.tapos':''),pick?{type:'button','aria-pressed':String(k===sel),'aria-label':'Class '+sab,onclick:()=>{sfx('tap');pick(k);}}:{},h('b',{},ok?'✓':k),h('span',{},tl),h('small',{},en));}));
 const simula=(n,k)=>'Start class '+k+' · '+st.klaseLakas(n,k)+' lakas';
 return{
 paaralan(msg){
  const S=st.S,a=S.aral,n=a.u>a.p?a.u:Math.min(24,a.u+1),U=ARALIN[n-1],exam=st.handaExam(),k=st.sunodKlase(n),may=a.p<24,due=mga(),bago=st.bagongKlase();
  const[tl,en]=may&&msg||(!may?TAPOS:exam?['Handa ka na ba sa pagsusulit?','Are you ready for the exam?']:S.en<st.klaseLakas(n,k)?['Pagod ka yata. Kumain ka muna o magpahinga, tapos bumalik ka.','You look tired. Eat or rest first, then come back.']:a.u?TULOY:SIMULA);
  const cost=exam?st.pagsusulitLakas():st.klaseLakas(n,k),kulang=may&&S.en<(exam?st.pagsusulitMin():cost);
  panel('Paaralan',[celia(tl,en),
   may?h('div.kardo.ngayon',{},h('div.what',{},h('strong',{},'Aralin '+n+': '+U.t),h('span',{},U.e+'. '+U.goal),tatlo(n),h('span',{},'When you pass: '+(U.gift||'')),this.premyo({piso:U.pera,puso:U.puso,gamit:U.binhi,max:2}))):null,
   h('div.menu',{},
    may?exam?btn('Take the exam · '+cost+' lakas',()=>this.pagsusulit(),kulang?'plain.dim.pasulit':'pasulit')
     :btn(simula(n,k)+': '+KLASE[k-1][0],()=>this.klase(n,k),kulang?'plain.dim.klase':'klase'):null,
    btn(a.u?'My report card: practice any class · free':'My report card: all 24 units',()=>this.kardAral(n),'plain'),
    bago.length?btn('Bagong aralin: new classes in '+bago.length+(bago.length>1?' units':' unit')+' you know',()=>this.kardAral(bago[0]),'plain.bagoklase'):null,
    btn('Ang, ng, sa: the little words · free',()=>this.pananda(()=>this.paaralan()),'plain'),
    due.length?btn('Balik-aral: review '+due.length+(due.length>1?' words':' word')+' · free',()=>this.review(due),'plain'):null,
    st.tapos('esk')?null:btn('Help rebuild the school garden',()=>this.sigla('esk'),'plain')),
   may&&exam?h('p.note',{},'The exam costs half your lakas, and never less than '+st.pagsusulitMin()+'. 5 questions, pass with 4. Passing makes your lakas bar 2 bigger.'):may?h('p.note',{},k===1?'Class 1 takes 1 hour. Finishing it makes your lakas bar 1 bigger.':'Class '+k+' takes half an hour. The exam opens after class 3.'):null],
   {onclose:()=>{close();after();}});
 },
 // version 82: the ang / ng / sa card. Two cards to read, then eight gentle tries. Free, any time, nothing to pass
 pananda(back,pg=0,i=0,tama=0,sagot=''){
  const out=back||close,go=(a,b=0,c=0,d='')=>this.pananda(back,a,b,c,d),Q=PANANDA.q;
  if(pg<2){const C=pg?PANANDA.b:PANANDA.a,e=h('p.help',{role:'status'},PINDUTIN);
   return panel(C.t+': '+C.e,[h('ul.rows.pananda',{},C.m.map(([w,ano,tl,en])=>h('li',{},h('b.marka',{},w),h('div.what',{},h('span',{},ano),h('div.line',{},salita(tl,e)),h('em',{},en)),hearBtn(tl)))),e,h('p.note',{},C.n)],
    {small:true,onclose:out,foot:[btn(pg?'Back':'Close',pg?()=>go(0):out,'plain'),btn(pg?'Try 8 sentences':'Next: si, ni, kay',()=>{if(pg)ayosP=halongPananda();go(pg?2:1);})]});}
  if(i>=Q.length)return panel('Ang, ng, sa',[h('p.state.ok',{},tama+' of '+Q.length+' right.'),h('p.note',{},tama===Q.length?'Ang galing! You can open this card again any time, from the Kwaderno or the school.':'These little words take time, even for people who grew up hearing them. Open the card again any time.')],{small:true,onclose:out,foot:[btn('Read the cards again',()=>go(0),'plain'),btn('Done',out)]});
  const[tl,ok,l,bakit,en]=Q[ayosP[i]],buo=tl.replace('___',ok),tapos=!!sagot,e=h('p.help',{role:'status'},en);
  panel('Which little word? '+(i+1)+' of '+Q.length,[tapos?h('div.line.puwang',{},salita(buo,e),hearNa(buo,true)):h('p.aral-tl.puwang',{},tl),e,
   h('div.chips.tatlo',{},l.map(w=>btn(w,()=>{if(tapos)return;sfx(w===ok?'good':'no');go(2,i,tama+(w===ok?1:0),w);},'plain.pili-aral'+(tapos&&w===ok?'.tama':tapos&&w===sagot?'.mali':'')))),
   h('p.aral-res',{role:'status'},tapos?(sagot===ok?'Tama! ':'It is “'+ok+'”. ')+bakit:'')],
   {small:true,onclose:out,foot:tapos?btn(i+1<Q.length?'Next':'See how I did',()=>go(2,i+1,tama)):btn('Read the cards again',()=>go(0),'plain')});
 },
 // each unit shows three dots, one for each class, and a star once the exam is passed
 kardAral(sel,k=st.sunodKlase(sel)||1){
  const S=st.S,a=S.aral,now=a.u>a.p?a.u:a.u+1,U=ARALIN[sel-1],balik=()=>this.kardAral(sel);
  const state=i=>i<=a.p?'done':i<=now?'now':'lock',ilan=i=>[1,2,3].filter(c=>st.klaseTapos(i,c)).length;
  const tapos=st.klaseTapos(sel,k),harang=tapos?'':st.klaseHarang(sel,k);
  const det=h('div.kardo.detalye',{},h('div.what',{},h('strong',{},sel+'. '+U.t),h('span',{},U.e+'. '+U.goal),
   tatlo(sel,k,c=>{this.kardAral(sel,c);document.querySelector('.panel .detalye').scrollIntoView({block:'nearest'});}),
   h('span',{},sel<=a.p?'★ Passed.'+(st.sunodKlase(sel)?' The new classes are extra, only if you like.':''):sel>now?'Opens after unit '+(sel-1)+'.':st.handaExam()?'Pass the exam to move on.':'Finish the three classes, then take the exam.'),
   h('span',{},'Exam reward: '+(U.gift||'')),this.premyo({piso:U.pera,puso:U.puso,gamit:U.binhi,max:2})));
  panel('Kard: '+a.p+' of 24 passed',[h('p.note',{},'Lakas bar '+S.max+'. School has added '+(a.u+2*a.p)+'. Tap a unit.'),
   h('div.kardgrid',{},ARALIN.map((u,j)=>{const i=j+1,c=state(i),d=ilan(i),s=c==='lock'?'closed':d+' of 3 classes done'+(i<=a.p?', exam passed':'');return h('button.sel.'+c,{type:'button','aria-pressed':String(i===sel),'aria-label':'Unit '+i+', '+u.t+', '+s,onclick:()=>{sfx('tap');this.kardAral(i);document.querySelector('.panel .detalye').scrollIntoView({block:'nearest'});}},h('b',{},i),h('small',{},c==='lock'?h('i.kandado',{'aria-hidden':'true'}):h('span.tuldok',{},[1,2,3].map(q=>h('i'+(st.klaseTapos(i,q)?'.on':''),{}))),i<=a.p?'★':null));})),det],
   {onclose:()=>this.paaralan(),foot:[btn('Back',()=>this.paaralan(),'plain'),tapos?btn('Practice class '+k+' · free',()=>this.klase(sel,k,true,balik)):btn(simula(sel,k),()=>{if(harang){sfx('no');return this.toast(harang);}this.klase(sel,k,false,balik);},harang?'plain.dim':'')]});
 },
 // ---- the lesson: new words, then meanings, sentences and answers. A wrong pick is explained and tried again
 klase(n,k=1,ulit=false,balik=()=>this.paaralan()){
  const U=ARALIN[n-1];if(!ulit){const m=st.klaseHarang(n,k);if(m){sfx('no');return this.toast(m);}}
  // class 2: meet six more words, then hear them and tap the picture. class 3: build sentences, the shortest first
  const q=k===2?[{k:'bago',w:U.w2},...halo(U.w2).map(w=>({k:'dinig',w})),...halo(U.s3).slice(0,2).map(s=>({k:'dinig',s}))]:k===3?halo(U.s3).sort((a,b)=>tile(a[0]).length-tile(b[0]).length).map(s=>({k:'ayos',s})):[{k:'bago'},...halo(U.w).slice(0,3).map(w=>({k:'salita',w})),...halo(U.s).slice(0,2).map(s=>({k:'ayos',s})),...halo(U.q).map(x=>({k:'sagot',x}))];
  this.hakbang(U,q,0,{title:'Aralin '+n+' · '+KLASE[k-1][0],exam:false,balik,end:()=>{
   if(ulit)return balik();
   const r=k===1?st.tapusKlase():st.tapusDagdag(n,k);if(!r)return balik();const susunod=st.sunodKlase(n);sfx('goal');after();this.scene.save();
   panel('Tapos ang klase!',[celia('Magaling, @!','Very good, @!'),h('p.new',{},'✓ Class '+k+' of 3 done: '+KLASE[k-1][0]),this.premyo(k===1?{max:1,pagod:r.lakas}:{piso:r.piso,pagod:r.lakas}),h('p.note',{},(k<3?'6 words are in your Kwaderno. ':'')+(susunod?'Next is class '+susunod+': '+KLASE[susunod-1][0]+' ('+KLASE[susunod-1][1]+').':n<=st.S.aral.p?'All three classes of this unit are done.':'The exam is open now. Pass it to open the next unit.'))],
    {small:true,locked:true,onclose:balik,foot:btn('Salamat po, Ma’am!',balik)});}});
 },
 pagsusulit(){
  const S=st.S,n=S.aral.u,U=ARALIN[n-1];if(S.en<st.pagsusulitMin()){sfx('no');return this.toast('Too tired for an exam. You need '+st.pagsusulitMin()+' lakas.');}
  const c=st.pagsusulitLakas();
  this.ask('Take the exam for '+c+' lakas?','Start · '+c+' lakas',()=>{
   if(st.simulaPagsusulit()===null)return;after();this.scene.save();
   const q=st.tanongPagsusulit(n,halo);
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
   if(o.exam){if(ok)o.tama++;res.textContent=ok?'Tama!':'Hindi. '+right.replace(/ “[^”]*”\.?$/,':');}else res.textContent=ok?'Tama!':'Hindi pa. '+right+' Try again.';
   if(ok||o.exam){lock();next.hidden=false;}return ok;};
  // version 125: once the question is answered its sentence stands under the result, with words to tap. Never before: it would give the answer away.
  const ilabas=t=>{res.after(linya(t,U));requestAnimationFrame(()=>next.scrollIntoView({block:'nearest'}));};
  const sagot=(right,buksan)=>(ok,b,box)=>{if(!next.hidden)return;hatol(ok,right,b,()=>{for(const x of box.children){x.disabled=true;if(x.dataset.tama)x.classList.add('tama');}buksan();});};
  const tanong=(t,...e)=>h('div.tanong',{},h('strong',{},t),...e);
  let body;
  if(s.k==='bago'){next.hidden=false;body=[h('p',{},'Six new words. Listen and say them.'),h('ul.rows',{},(s.w||U.w).map(([k,tl,en,p])=>h('li',{},p?h('span.larawansalita',{'aria-hidden':'true'},larawanSalita(k)?pic(larawanSalita(k),2.3):p):null,h('div.what',{},h('strong',{},tl),h('span',{},en)),hearBtn(tl)))),h('p.note',{},s.w?'Next you hear them one by one. Tap the picture that matches.':U.gr)];}
  else if(s.k==='salita'){const[,tl,en]=s.w,iba=halo(U.w.filter(w=>w[2]!==en)).slice(0,2);
   body=pili(tanong('What does “'+tl+'” mean?',hearBtn(tl)),[[en],...iba.map(w=>[w[2]])],sagot('“'+tl+'” means '+en+'.',()=>ilabas(tl)),o);}
  // listening: the line is played and its words stay hidden. With no recording, or the voice off, the words are shown instead
  else if(s.k==='dinig'){const[tl,en]=s.s||s.w.slice(1),line=pangalan(tl),titik=h('strong.dinigtl',{},'“'+line+'”'),utos=h('strong',{},s.s?'What does it mean?':'Which one is it?');
   const ipakita=()=>{titik.hidden=false;basa.hidden=true;},tugtog=async kusa=>{const r=await(kusa===true?kusaNa(line,true):hear(line));if(r==='none')ipakita();};
   const tainga=h('button.tainga',{type:'button',hidden:true,'aria-label':'Hear it again','data-tinig':vid(line),onclick:tugtog},h('i.tinig',{'aria-hidden':'true'})),basa=btn('Show the words',ipakita,'plain');basa.hidden=true;
   voiceReady().then(()=>{if(!voiceOn()||!hasVoice(line)||!tainga.isConnected)return;tainga.hidden=false;if(next.hidden){titik.hidden=true;basa.hidden=false;}tugtog(true);});
   const bukas=()=>{ipakita();const e=h('p.help',{role:'status'},PINDUTIN);titik.classList.add('line');titik.replaceChildren(...salita(tl,e,U));titik.after(e);};
   const pasya=sagot('“'+line+'” means '+en+'.',bukas);
   const ulo=h('div.tanong.dinig',{},utos,tainga,titik,basa);
   if(s.s)body=pili(ulo,[[en],...halo(U.s3.filter(x=>x!==s.s)).slice(0,2).map(x=>[x[1]])],pasya,o);
   else{const box=h('div.larawanan',{});box.append(...halo([s.w,...halo(U.w2.filter(w=>w!==s.w)).slice(0,3)]).map(w=>h('button.pili-aral',{type:'button','data-tama':w===s.w?'1':null,onclick:e=>pasya(w===s.w,e.currentTarget,box)},h('span',{'aria-hidden':'true'},larawanSalita(w[0])?pic(larawanSalita(w[0]),3.4):w[3]),h('small',{},w[2]))));body=[ulo,box];}}
  else if(s.k==='tagalog'){const[,tl,en]=s.w,iba=halo(U.w.filter(w=>w[1]!==tl)).slice(0,2);
   body=pili(tanong('Which word means “'+en+'”?'),[[tl],...iba.map(w=>[w[1]])],sagot('It is “'+tl+'”.',()=>ilabas(tl)),o);}
  else if(s.k==='sagot'){const[tl,en,a,e]=s.x,guro=celia(tl,en,U,true);
   body=pili(guro,mgaSagot(U,s.x),sagot('The answer is “'+pangalan(a[0])+'”',()=>{guro.buksan();ilabas(a[0]);}),{en:true,exam:o.exam});}
  // build a sentence: drag a word to its place, or tap it to send it to the first empty one. A placed word goes back with a tap.
  // A full line is checked at once. In a class the right words stay and turn green, the others come back: never a fail
  else{const[tl,en,...alt]=s.s,words=tile(tl),ayon=[tl,...alt].map(t=>tile(t).map(linis)),lugar=words.map(()=>null),tiyak=new Set(),order=halo(words.map((_,j)=>j));let mali=0,ayos=null;
   if(order.every((v,j)=>v===j))order.reverse();
   const line=h('div.sagutan.mgalugar',{role:'group','aria-label':'Your sentence'}),tiles=h('div.salita',{});
   const suri=()=>{let m=[],n=-1,buo=tl;for(const[i,l]of ayon.entries()){const x=l.map((w,j)=>linis(words[lugar[j]])===w),c=x.filter(Boolean).length;if(c>n){m=x;n=c;buo=[tl,...alt][i];}}
    ayos=m;if(n===words.length||o.exam){hatol(n===words.length,'It is “'+pangalan(tl)+'”',null,()=>ilabas(n===words.length?buo:tl));return;}
    sfx('tap');mali++;m.forEach((x,j)=>{if(x)tiyak.add(j);else lugar[j]=null;});ayos=null;
    res.textContent=(n?'Malapit na! The green words are in the right place.':'Hindi pa. It starts with “'+pangalan(tl).split(' ')[0]+'”.')+(mali>1?' The sentence is “'+pangalan(tl)+'”':' Try the others again.');};
   const ilagay=(j,sa=lugar.indexOf(null))=>{if(sa<0||tiyak.has(sa))sa=lugar.indexOf(null);if(sa<0)return;const mula=lugar.indexOf(j),dati=lugar[sa];if(mula>=0)lugar[mula]=dati;lugar[sa]=j;sfx('tap');if(!lugar.includes(null))suri();draw();};
   const alisin=j=>{lugar[lugar.indexOf(j)]=null;sfx('tap');draw();};
   const pindot=j=>lugar.includes(j)?alisin(j):ilagay(j);
   // a tap counts when the finger lifts: a phone browser can drop the click that comes right after a drag. The click itself is for the keyboard
   // version 125: that late click is swallowed, or it would land on whatever came up under the finger: a word of the finished sentence, or Next
   const lunukin=()=>{const alis=()=>{document.removeEventListener('click',f,true);document.removeEventListener('pointerdown',alis,true);},f=e=>{alis();if(e.detail){e.stopPropagation();e.preventDefault();}};document.addEventListener('click',f,true);document.addEventListener('pointerdown',alis,true);};
   const hila=(b,j)=>b.addEventListener('pointerdown',e=>{if(!next.hidden||e.button)return;let galaw=false;const x=e.clientX,y=e.clientY;try{b.setPointerCapture(e.pointerId);}catch(z){}
    const sunod=v=>{const dx=v.clientX-x,dy=v.clientY-y;if(!galaw&&Math.hypot(dx,dy)<9)return;galaw=true;b.classList.add('hinihila');b.style.transform='translate('+dx+'px,'+dy+'px)';};
    const bitaw=v=>{b.removeEventListener('pointermove',sunod);b.removeEventListener('pointerup',bitaw);b.removeEventListener('pointercancel',bitaw);if(v.type!=='pointerup')return draw();lunukin();if(!galaw)return pindot(j);
     // the closest place that is not already right, when the finger lets go on or near the line
     const r=line.getBoundingClientRect(),near=[...line.children].map((c,n)=>{const q=c.getBoundingClientRect();return{n,d:Math.hypot(v.clientX-q.x-q.width/2,(v.clientY-q.y-q.height/2)*2)};}).filter(q=>!tiyak.has(q.n)).sort((q,z)=>q.d-z.d)[0];
     if(near&&v.clientY>r.top-24&&v.clientY<r.bottom+12)ilagay(j,near.n);else if(lugar.includes(j))alisin(j);else draw();};
    b.addEventListener('pointermove',sunod);b.addEventListener('pointerup',bitaw);b.addEventListener('pointercancel',bitaw);});
   const piraso=(j,sa)=>{const ok=sa>=0&&(tiyak.has(sa)||ayos?.[sa]),b=h('button'+(ok?'.tama':sa>=0&&ayos?'.mali':''),{type:'button','data-w':words[j].toLowerCase(),disabled:!next.hidden||tiyak.has(sa),onclick:e=>{if(next.hidden&&!e.detail)pindot(j);}},words[j]);if(!b.disabled)hila(b,j);return b;};
   const draw=()=>{line.replaceChildren(...lugar.map((j,sa)=>h('div.lugarsalita',{},j===null?null:piraso(j,sa))));
    tiles.replaceChildren(...order.map(j=>lugar.includes(j)?h('button.wala',{type:'button',disabled:true,'aria-hidden':'true'},words[j]):piraso(j,-1)));};
   draw();body=[tanong('Say: '+pangalan(en)),line,h('p.note',{},'Drag each word to its place, or tap the words in order.'),tiles];}
  panel(o.title+' · '+(i+1)+' of '+q.length,[...body,res,next],{locked:true,x:true,onclose:()=>{if(o.exam)this.toast('You left the exam. The lakas is spent.');(o.balik||(()=>this.paaralan()))();}});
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
  this.menuTao({who:pic(A.FACE('tess'),3,'face'),name:'Nars Tess',text:'['+NARS.bati[0]+']',en:NARS.bati[1],muli:()=>this.health(),tabs:[{k:'serbisyo',n:'Services',laman:()=>({body:this.hilera([{p:'💊',t:sakit?sakit.a[0]:NARS.mabuti[0],en:sakit?sakit.a[1]:NARS.mabuti[1],n:sakit?'Tell what is wrong':'Weekly check',
   sub:sakit?'you have '+sakit.n:libre?'free today, +10 lakas':'you had your free check this week',go:()=>tapos(sakit?sakit.nars:NARS.ayos)}])})}]});
 },
 sine(){
  const m=st.sineNote();if(m)return this.toast(m==='maaga'?'Movie night starts at 5 pm. Come back this evening.':'You saw tonight’s movie. Another one tomorrow.');
  const f=SINE[st.today()%SINE.length],L=Math.max(0,st.S.lang);
  const eksena=i=>{const[tl,en]=f.l[i],e=h('p.help',{hidden:L>0},en),k=h('p.help.sine-salita',{role:'status'},PINDUTIN),huli=i===f.l.length-1;
   panel(f.t+' · '+(i+1)+' of '+f.l.length,[h('div.speech',{},h('div.line.aral-tl',{},salita(tl,k),hearNa(tl))),k,e,
    L===1?h('button.btn.plain.ano',{type:'button',onclick:ev=>{e.hidden=false;ev.currentTarget.remove();}},'Ano po? (in English)'):null,L>1?null:h('p.note',{},f.e),
    btn(huli?'The end':'Next',()=>huli?dulo():eksena(i+1),'sunod')],{small:true,locked:true,x:true,onclose:()=>{close();after();}});};
  const dulo=()=>{const r=st.manood();after();this.scene.save();sfx('goal');
   this.speak({who:'lola',text:'['+SINE_TANONG[0]+']',en:SINE_TANONG[1],note:h('div',{},h('p.note',{},'A night at the movies.'),r?this.premyo({lakas:r.gain}):null),reps:SINE_TANONG[2].map(([t,en])=>({t,en,go:after}))});};
  panel('Sine sa plaza',[h('p',{},'A white sheet, a small projector, and half the town on mats. Tonight: '+f.t+' ('+f.e+').'),h('p.note',{},'Free. It takes 1 hour, one film a night.'),
   h('div.menu',{},btn('Manood tayo! (let us watch)',()=>eksena(0),'nood'),btn('Mamaya na po (later)',()=>{close();after();},'plain'))],{small:true,onclose:()=>{close();after();}});
 }};};
