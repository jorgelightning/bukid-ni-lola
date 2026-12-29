// The mirror: pick a look, make your own, and the wardrobe at home.
import{say}from'./boses.js';
import*as A from'./art.js';
import*as B from'./bayan.js';
import*as st from'./state.js';
import{SKIN,HAIRC,CLOTH,HAIR,HATS,TOPS,LEGS,EXTRA,READY,NAMES,SUIT,anyLook}from'./anyo.js';
import{sfx}from'./audio.js';
export const mirror=({h,pic,btn,panel,close,after,words,hearBtn})=>{
 const man=(o,s,dir='d')=>pic(A.person(A.lookOf(o),dir),s);
 const nameBox=v=>{const i=h('input',{type:'text',maxlength:'12',autocomplete:'off',autocapitalize:'words',spellcheck:'false',enterkeyhint:'done','aria-label':'Your name',placeholder:'Your name'});i.value=v;i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();i.blur();}});return i;};
 const suggest=old=>{const l=NAMES.filter(n=>n!==old);return l[Math.floor(Math.random()*l.length)];};
 return{
 // put it on, and paint the name on the jeepney
 wear(o,name){const S=st.S,s=this.scene;st.setMe(o,name);s.enter(S.map,s.p.x,s.p.y,'d');sfx('good');after();},
 named(inp){if(st.cleanName(inp.value))return true;sfx('no');this.toast('Type a name first.');inp.focus();return false;},
 // the quick way: six people, or shuffle for six more
 pili(then,skip){
  const S=st.S;let six=[st.S.me||READY[0],...READY.slice(1)],at=0,typed=!!S.name;const inp=nameBox(S.name||suggest('')),grid=h('div.six',{role:'group','aria-label':'Looks'});inp.addEventListener('input',()=>{typed=true;});
  const draw=()=>grid.replaceChildren(...six.map((o,i)=>h('button',{type:'button','aria-label':'Look '+(i+1),'aria-pressed':String(i===at),onclick:()=>{sfx('tap');at=i;draw();}},man(o,2.6))));draw();
  panel('Sino ka?',[h('p.note',{},'Who are you? Pick one, or shuffle for more. You can change everything later.'),grid,h('div.pangalan',{},inp,btn('Shuffle',()=>{six=six.map(()=>anyLook());at=0;if(!typed)inp.value=suggest(inp.value);draw();},'plain'))],
   {small:true,locked:!skip,onclose:()=>{S.asked=true;close();this.scene.save();then();},foot:[btn('Change details',()=>this.sino({look:six[at],name:inp.value,back:()=>this.pili(then,skip),then}),'plain'),btn('Tara! Let’s go',()=>{if(!this.named(inp))return;const n=inp.value;close();this.wear(six[at],n);then();})]});
 },
 // the full maker
 sino({look,name,back,then}){
  let o={...(look||st.S.me||READY[0])},tab=0,part='top',dir=0;const D=['d','r','u','l'],inp=nameBox(name??st.S.name);
  const see=h('button.salamin',{type:'button','aria-label':'Turn around',onclick:()=>{sfx('tap');dir=(dir+1)%4;draw();}}),tabs=h('div.tabs.anyo',{role:'tablist'}),grid=h('div.four'),cols=h('div.kulay',{role:'group','aria-label':'Colors'});
  const T=[['Balat','skin',SKIN.map((_,i)=>['Skin '+(i+1),'skin',i])],['Buhok','hair',HAIR.map((t,i)=>[t,'hair',i]),HAIRC,()=>'hairc'],['Ulo','hat',HATS.map((t,i)=>[t,'hat',i]),CLOTH,()=>'hatc'],['Damit','clothes',[...TOPS.map((t,i)=>[t,'top',i]),...LEGS.map((t,i)=>[t,'leg',i])],CLOTH,()=>part==='leg'?'legc':'topc'],['Iba pa','more',EXTRA.map((t,i)=>[t,'extra',i])]];
  const draw=()=>{const t=T[tab],ck=t[4]&&t[4]();see.replaceChildren(man(o,4,D[dir]));
   tabs.replaceChildren(...T.map(([a,b],i)=>h('button',{type:'button',role:'tab','aria-selected':String(i===tab),onclick:()=>{sfx('tap');tab=i;part='top';draw();}},h('span',{},a),h('small',{},b))));
   grid.replaceChildren(...t[2].map(([n,k,i])=>h('button',{type:'button','aria-label':n,'aria-pressed':String(o[k]===i),onclick:()=>{sfx('tap');part=k;o={...o,[k]:i};draw();}},man({...o,...(k==='hair'?{hat:0}:{}),[k]:i},1.7),k==='skin'?null:h('span',{},n))));
   cols.hidden=!ck;if(ck)cols.replaceChildren(...t[3].map((c,i)=>h('button',{type:'button','aria-label':'Color '+(i+1),'aria-pressed':String(o[ck]===i),style:'background:'+c,onclick:()=>{sfx('tap');o={...o,[ck]:i};draw();}})));};draw();
  const leave=back||close;
  panel('Sino ka?',[h('div.harap',{},see,h('div',{},h('p.note',{},'Tap to turn around'),inp,btn('Shuffle',()=>{o=anyLook();draw();},'plain'))),tabs,grid,cols],{small:true,onclose:leave,foot:[btn('Back',leave,'plain'),btn('Ako ito! This is me',()=>{if(!this.named(inp))return;const n=inp.value;close();this.wear(o,n);then&&then();})]});
 },
 // version 121: new clothes. They pop up under your face with their name, then tuck themselves into it and leave a dot
 damitBukas:()=>!!document.getElementById('damitbago'),
 damitPakita(k){
  const u=SUIT[k],me=document.getElementById('avw'),ui=document.getElementById('ui'),S=st.S;if(!u||!me)return;const kita=()=>{st.damitIpinakita(k);this.hud();this.scene.saveT=.8;};
  const e=h('button',{id:'damitbago',type:'button','aria-label':'Bagong damit! New clothes: '+u.n+', '+u.e+'. Tap to see',onclick:()=>{alis();if(!this.busy()){sfx('tap');this.damitPunta();}}},h('span.ningning',{},man({...READY[0],...S.me,...u.o},2.6)),h('span.sabi',{},h('strong',{},'Bagong damit!'),h('small',{},'New clothes: '+u.n+', '+u.e))),r=me.getBoundingClientRect();
  let tapos=false;const alis=()=>{if(tapos)return;tapos=true;clearTimeout(tm);e.remove();kita();},tm=setTimeout(()=>{const b=e.getBoundingClientRect(),q=me.getBoundingClientRect();if(matchMedia('(prefers-reduced-motion: reduce)').matches||!e.animate)return alis();const a=e.animate([{transform:'none',opacity:1},{transform:`translate(${Math.round(q.x+q.width/2-b.x-b.width/2)}px,${Math.round(q.y+q.height/2-b.y-b.height/2)}px) scale(.15)`,opacity:.5}],{duration:420,easing:'ease-in'});a.onfinish=a.oncancel=alis;setTimeout(alis,900);},4200);
  e.style.left=Math.round(Math.max(8,r.left))+'px';e.style.top=Math.round(r.bottom+12)+'px';ui.append(e);sfx('goal');},
 // where the news and the pop-up lead: the wardrobe when you are home, your own page when you are not
 damitPunta(){if(!this.scene.live||st.visiting())return;return st.S.map==='house'||st.S.map==='taas'?this.aparador(st.S.suit):this.ako();},
 // the wardrobe at home: your own clothes, and the ones you earned
 aparador(k=st.S.suit,shut=close){
  const S=st.S,bago=Object.keys(S.damitBago).filter(q=>q!==k);if(Object.keys(S.damitBago).length){st.damitNakita(k);this.hud();this.scene.saveT=.8;}const u=SUIT[k],own={...READY[0],...S.me},on=S.suit===k,has=!k||st.earned(k),help=h('p.help',{role:'status'},u&&has?(S.lang>0?'Tap a word to see what it means.':u.te):'');
  const cell=(id,n)=>{const q=SUIT[id],ok=!id||st.earned(id);return h('button'+(ok?'':'.kulang'),{type:'button','aria-pressed':String(id===k),'aria-label':n+(ok?'':', not yet')+(bago.includes(id)?', bago (new)':''),onclick:()=>{sfx('tap');this.aparador(id,shut);}},man({...own,...(q?q.o:{})},1.8),h('span',{},n),bago.includes(id)?h('b.bagotag',{},'bago'):null,ok?null:h('small',{},Math.min(q.of,q.have(S))+' of '+q.of));};
  panel('Aparador: my clothes',[h('div.tabing',{},pic(B.JEEP(),2.6),man({...own,...(u?u.o:{})},3)),h('div.six.maliit',{},cell('','My own'),Object.keys(SUIT).map(id=>cell(id,SUIT[id].n))),
   u?h('div',{},has?h('div.line',{},words(u.t,help),hearBtn(say(u.t))):h('p',{},'Hindi pa. Not yet. '+u.how),has?help:null,has?h('p.note',{},u.say):h('p.note',{},'This is how it would look on you.')):h('p.note',{},'The look you made yourself.')],
   {small:true,onclose:shut,foot:[btn('Change my look',()=>this.sino({back:()=>this.aparador(k,shut),then:()=>this.aparador('',shut)}),'plain'),btn(on?'Wearing it':has?'Wear it':'Not yet',()=>{if(on)return shut();if(!has){sfx('no');return this.toast(u.how);}S.suit=k;A.wear(st.look(),S.name);sfx('good');after();this.aparador(k,shut);},has&&!on?'':'plain'+(has?'':'.dim'))]});
 }};
};
