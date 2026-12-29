// Version 146: ang Aklat ng Bukid. One book for every crop, fruit, fish, shell, animal and dish.
// Finding a thing draws its picture (grey, like pencil). Naming it in Tagalog gives it its colors. Nothing is ever lost from it.
// It took over the Cookbook, the book of wild animals and the fish half of Lola's baul. The rules are in state.js
import*as A from'./art.js';
import*as st from'./state.js';
import*as H from'./hayop.js';
import{ITEMS,ENG,DISH,ALAGA,ANTAS,TIER}from'./data.js';
import{W,LIGAW,NILALANG}from'./lang.js';
import{ISDA}from'./pangarap.js';
import{sfx}from'./audio.js';
import{shuffle}from'./kusina.js';
const GABI=['tarsier','kuwago','paniki'],hati=id=>[id.slice(0,1),id.slice(2)];
// [Tagalog, English] and the drawing the game already has for it
export const ngalan=id=>{const[c,k]=hati(id);return c==='i'?[ITEMS[k][0],(W[k]?.[1]||ENG[k]).split(',')[0]]:c==='u'?[DISH[k].n,DISH[k].eng]:c==='l'?LIGAW[k].slice(0,2):c==='n'?NILALANG[k].slice(0,2):k==='manok'?['Manok','chicken']:k==='kalabaw'?['Kalabaw','carabao']:[ALAGA[k].n,ALAGA[k].e];};
export const larawan=id=>{const[c,k]=hati(id);return c==='i'?A.icon(k):c==='u'?A.plate(k+(st.timpla(k)?'_'+st.timpla(k):'')):c==='l'?H.HAY[k](0):c==='n'?(k==='ramo'?H.RAMO(0):k==='duw'?H.DUW(0,1):H.KAPRE(0)):k==='manok'?A.HEN(0,false,0):k==='kalabaw'?A.KAL(0,true):A.HAYOP(k,0,false);};
// where to look for something that is not in the book yet
const saan=id=>{const[c,k]=hati(id);
 if(c==='u'){const r=st.recipe(k);return r.open?DISH[k].n+', not cooked yet.':r.lock?DISH[k].hint:'Not yet. Lola will teach you later.';}
 if(c==='l')return(GABI.includes(k)?'This one comes out after 6 pm.':'Look for this one before 6 pm.')+' Tap an animal in the gubat to meet it.';
 if(c==='n')return'It comes out in the gubat after 6 pm.';
 if(c==='h')return ALAGA[k]?.hint||'It lives on your farm.';
 if(ISDA[k])return'“'+ISDA[k].w+'” Lolo wrote that down. Fish at the pier in the bayan.';
 if(k==='kabibe')return'Look on the sand at the dagat.';
 return st.AKLAT[0][2][1][3].includes(k)?'Shake a tree when its fruit is ripe.':'Grow it from seed. Aling Nena sells seeds in their season.';};
export const aklat=({h,pic,btn,stars,panel,close,tabs,keepScroll,words,hearBtn,hearNa})=>{
 const laki=(c,px)=>pic(c,Math.max(.5,Math.floor(px/Math.max(c.width,c.height)*4)/4)),uri=id=>st.aklatAlam(id)?'alam':st.aklatNakita(id)?'nakita':'wala';
 return{
 aklat(tab,sel,back){
  if(!this.scene.live)return;const S=st.S,T=st.AKLAT.find(q=>q[0]===tab)||st.AKLAT[0];tab=T[0];const out=back||close,again=q=>{sfx('tap');keepScroll(()=>this.aklat(tab,q,back));};
  const secs=T[2].filter(q=>q[2]!=='n'||S.gabiKita),ids=secs.flatMap(q=>q[3].map(k=>q[2]+':'+k)),may=ids.filter(st.aklatNakita);
  if(!ids.includes(sel))sel=may.find(id=>!st.aklatAlam(id))||may[may.length-1]||ids[0];
  const cell=id=>{const u=uri(id),[tl,en]=ngalan(id);return h('button.'+u,{type:'button','aria-pressed':String(id===sel),'aria-label':u==='alam'?tl+', '+en:u==='nakita'?en+', found, not named yet':'Not found yet',onclick:()=>again(id)},h('span.kuha',{},laki(larawan(id),40)),h('small',{},u==='alam'?tl:u==='nakita'?en:'?'));};
  const n=st.nahuli(),u=uri(sel),[tl,en]=ngalan(sel),[c,k]=hati(sel),help=h('p.help',{role:'status'},'');let dagdag=null;
  // what the old books said about it: Lolo's fish notes, the stars of a dish, the sentence of a wild animal
  if(c==='i'&&ISDA[k])dagdag=[h('span',{},(S.baul[k]?'Caught '+S.baul[k]+'. ':'')+'“'+ISDA[k].w+'”'),u==='wala'?null:h('span'+(st.kagat().includes(k)?'.ok':''),{},st.kagat().includes(k)?'It can bite right now.':'Not at this hour and weather.')];
  else if(c==='u'&&S.best[k])dagdag=h('span',{},stars(S.best[k]),' '+ANTAS[st.lutoLv(k)][0]);
  else if(c==='l'&&u==='alam'){help.textContent=LIGAW[k][3];dagdag=[h('div.line',{},words('['+LIGAW[k][2]+']',help),hearBtn(LIGAW[k][2])),help];}
  else if(c==='l'&&u==='nakita')dagdag=h('span',{},LIGAW[k][3]);
  else if(c==='n'&&u!=='wala')dagdag=h('span',{},NILALANG[k][2]);
  const mga=tabs(st.AKLAT.map(q=>{const[a,b]=q[1].split(': ');return[q[0],[h('span',{},a),h('small',{},b)]];}),tab,t=>this.aklat(t,null,back));mga.classList.add('anyo');
  panel('Aklat ng Bukid',[mga,
   h('p.note',{},tab==='isda'?'Every fish comes to the pier in the bayan at its own hour and weather. Lolo wrote it all down.':tab==='hayop'&&may.some(id=>id[0]==='l')?'Animals you know sometimes visit your farm in the daytime. They only say hello.':'Find a thing and its picture is drawn here. Name it in Tagalog and it gets its colors.'),
   ...secs.map((q,i)=>{const left=tab==='ulam'?TIER[i].at-st.cooked():0;return[h('h3',{},q[0]+': '+q[1]),left>0?h('p.note',{},'Cook '+left+' more new '+(left>1?'dishes':'dish')+' and Lola will teach you '+(q[3].some(d=>st.recipe(d).open&&!DISH[d].lock)?'the rest of these.':'these.')):null,h('div.isda.aklat',{},q[3].map(d=>cell(q[2]+':'+d)))];}),
   tab==='isda'?h('ul.plain',{},h('li',{},'4 kinds of fish: Lolo’s hat. '+(n>3?'Yours! It is in the aparador at home.':(4-n)+' more to find.')),h('li',{},'8 kinds of fish: Lolo’s fishing rod. '+(n>7?'Yours! Two fish every cast.':(8-n)+' more to find.'))):null],
   {side:h('span',{},may.length+' of '+ids.length),onclose:out,foot:h('div.detail.hay.aklat1.'+u,{},laki(larawan(sel),56),h('div',{},h('strong',{},u==='alam'?tl+' = '+en:u==='nakita'?en:'???'),u==='wala'?h('span',{},saan(sel)):null,u==='wala'&&c==='i'&&ISDA[k]?null:dagdag,u==='nakita'?h('span',{},'Not named yet.'):null),u==='alam'?hearBtn(tl):null,u==='nakita'?btn('Name it',()=>this.aklatAno(sel,tab,back)):null)});},
 // one question, as often as you like: which of three Tagalog names is it? A wrong tap costs nothing
 aklatAno(id,tab,back){
  const[tl,en]=ngalan(id),iba=st.AKLAT.find(q=>q[0]===tab)[2].flatMap(q=>q[3].map(k=>ngalan(q[2]+':'+k)[0])).filter((x,i,l)=>x!==tl&&l.indexOf(x)===i),o=[tl];while(o.length<3&&iba.length)o.push(iba.splice(Math.floor(Math.random()*iba.length),1)[0]);o.splice(0,3,...shuffle(o));
  const balik=()=>this.aklat(tab,id,back),res=h('p.res',{role:'status'},'What is it called in Tagalog?'),img=h('div.aklat1.nakita',{},laki(larawan(id),96)),foot=h('div.menu',{},o.map(x=>btn(x,ev=>{
    if(x!==tl){sfx('no');const b=foot.children[o.indexOf(x)];b.disabled=true;b.classList.add('dim');res.textContent='Not that one. Try again.';return;}
    sfx('good');st.aklatPangalanan(id);this.scene.saveT=.8;img.className='aklat1 alam';res.textContent='Tama! '+tl+' has its colors now.';res.after(hearNa(tl,true));foot.replaceChildren(btn('Back to the book',balik));},'plain')));
  panel('Ano ito? What is it?',h('div.served.sulok',{},img,h('h3.word',{},en),res),{small:true,onclose:balik,foot});}};};
