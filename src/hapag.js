// Version 121: every menu with food in it is laid out like the store: cells to pick from on top, the one you picked
// described below, then how many, and the button that does it, always in the same place
import{A,kambal,PAKO as PINTANG_PAKO}from'./pintamenu.js';
import*as st from'./state.js';
import{ITEMS,DISH,ANTAS,LUTO}from'./data.js';
import{sfx}from'./audio.js';
const PAKO=()=>kambal(A.art('pako',()=>A.mk(14,16,g=>{A.R(g,'#6a1a10',3,0,8,2);A.R(g,'#6a1a10',2,2,10,6);A.R(g,'#6a1a10',1,7,12,3);A.R(g,'#e5503f',4,1,6,1);A.R(g,'#e5503f',4,2,6,5);A.R(g,'#e5503f',2,8,10,1);A.R(g,'#f7a79c',5,2,2,5);A.R(g,'#8a8f98',6,10,2,5);})),PINTANG_PAKO);
// version 129: the counter being held down, and when the last hold ended (the tap that comes after a hold does not count)
let diin=null,bitaw=-1e9;
export const hapag=({h,pic,item,btn,stars,panel,close,after,peso,keepScroll,gold,where})=>{
 const ulitin=(f,s='tap')=>{sfx(s);keepScroll(f);};
 return{
 // ---- the pieces
 // one thing to pick. b: the count in the corner. em: the small line at the bottom. tag: a red label. off: cannot be used now
 selda({k='',img,n,b,em,tag,star,on,off,cls='',pako,aria,go}){
  return h('button.cell'+(tag?'.may':'')+(off?'.mahal':'')+(pako?'.markado':'')+cls,{type:'button','data-k':k,'aria-pressed':String(!!on),'aria-label':aria||n+(star?', '+star+' stars':'')+(b?', you have '+b:'')+(tag?', '+tag:'')+(pako?', marked to cook later':''),onclick:go},b?h('b',{},String(b)):null,pako?this.pako():null,img||item(k),h('span',{},n),star?stars(star):null,tag||em?h('em',{},tag||em):null);},
 selda_(l){return h('div.laman.benta.puno',{},l);},
 // cooked dishes from your bayong
 luto(ks,sel,go,o={}){return this.selda_(ks.map(k=>{const f=st.info(k);return this.selda({k,n:f.name,b:st.S.inv[k],star:f.stars,on:k===sel,em:o.em?.(k),tag:o.tag?.(k),go:()=>ulitin(()=>go(k))});}));},
 // what you picked. notes: words, or {red:words} when something is missing. x: a button at the right
 kahera(n,star,notes,row,x){return h('div.kahera',{},h('div.detail',{},h('div',{},h('strong',{},n,star?[' ',stars(star)]:null),notes.filter(Boolean).map(t=>t.nodeType?t:h('span'+(t.red?'.red':''),{},t.red||t))),x||null),row);},
 // minus, how many, plus, a quick button, and the button that does it. The same counter in every shop.
 // version 129: ten at a time when there are 20 or more, Half and All from 4, and − or + held down keeps counting, faster and faster.
 // act: the button, or n => the button, so its words and price follow while you hold
 bilangan({n,top,num,quick,act}){
  if(!num)return h('div.bilangan',{},quick||null,act);
  const sa=m=>Math.max(1,Math.min(top,m)),gawa=m=>typeof act==='function'?act(m):act,ilan=h('output',{'aria-label':'How many',style:'min-width:calc('+String(top).length+'ch + 8px)'},String(n));let b=gawa(n);
  const hawak=(e,d)=>{if(diin||e.button)return;let m=n,i=0,t=0,tunog=0;const id=e.pointerId,l=['pointerup','pointercancel','blur'];
   const tapos=q=>{if(q&&q.type!=='blur'&&q.pointerId!==id)return;clearTimeout(t);diin=null;for(const k of l)removeEventListener(k,tapos,true);if(i){bitaw=performance.now();if(ilan.isConnected)num(m);}};
   const tik=()=>{if(!ilan.isConnected)return tapos();const q=sa(m+d*(i>40?5:1));if(q!==m){m=q;ilan.textContent=String(m);if(typeof act==='function'){const c=gawa(m);b.replaceWith(c);b=c;}if(performance.now()-tunog>90){tunog=performance.now();sfx('tap');}}i++;t=setTimeout(tik,Math.max(45,180*.9**i));};
   diin=tapos;for(const k of l)addEventListener(k,tapos,true);t=setTimeout(tik,400);};
  const isa=(t,l,d)=>{const off=sa(n+d)===n;return h('button.btn.plain.isa'+(off?'.dim':''),{type:'button','aria-label':l,'aria-disabled':String(off),oncontextmenu:e=>e.preventDefault(),onpointerdown:e=>{if(!off&&Math.abs(d)<2)hawak(e,d);},onclick:()=>{if(!off&&performance.now()-bitaw>350)num(sa(n+d));}},t);},
   agad=(t,l,m)=>btn(t,()=>{if(n!==m)num(m);},n===m?'plain.dim':'plain',{'aria-label':l}),apat=top>3,dami=top>19;
  return h('div.bilangan',{},h('div.ilang',{},dami?isa('−10','Ten less',-10):null,isa('−','One less',-1),ilan,isa('+','One more',1),dami?isa('+10','Ten more',10):null),
   apat||quick?h('div.mabilis',{},apat?[agad('Half','Choose half, '+(top>>1),top>>1),agad('All '+top,'Choose all '+top,top)]:null,quick||null):null,b);},
 gawin(a,b,fn,off){return btn([h('span',{},a),b?[' ',h('span',{},b)]:null],fn,'bayad'+(off?'.dim':''));},
 pako(){return h('i.pako',{'aria-hidden':'true'},pic(PAKO(),1.15));},
 // a thing a marked dish needs: the words for it, or nothing
 paraSa(k,kulang){const l=st.paraSa(k);if(!l.length)return'';const n=st.kulangMarkado()[k]||0,d=l.map(q=>DISH[q].n).join(', ');return n?'Still need '+n+' for '+d+'.':kulang?'':'Marked to cook later: '+d+'.';},
 // ---- Lola's kalan. Kanin is a cell like any dish. A dish you marked to cook later comes first
 kitchen(sel,tab,n=1){
  const S=st.S,all=Object.keys(DISH),kind=k=>k==='kanin'?'ulam':DISH[k].ulam?'ulam':DISH[k].inom?'inom':'iba',pins=st.markado(),ok=k=>st.recipe(k).ok;
  if(!sel){const l=tab?all.filter(k=>kind(k)===tab):all.filter(k=>kind(k)==='ulam'),p=tab?pins.filter(k=>kind(k)===tab):pins;
   sel=!tab&&st.goalNow()?.[1]==='rice'?'kanin':p.find(ok)||p[0]||l.find(ok)||l.find(k=>st.recipe(k).open)||l[0];}
  if(sel!=='kanin'||!tab)tab=kind(sel);
  const una=k=>pins.includes(k)?0:1,ids=all.filter(k=>kind(k)===tab).sort((a,b)=>una(a)-una(b)||DISH[a].after-DISH[b].after),far=ids.filter(k=>{const q=st.recipe(k);return!q.open&&!q.lock&&k!==sel;}),next=far.length?Math.min(...far.map(k=>st.recipe(k).left)):0;
  const go=(k,m)=>ulitin(()=>this.kitchen(k,tab,m)),may=k=>Object.keys(S.inv).filter(q=>q.startsWith('d_'+k+'_')).reduce((s,q)=>s+S.inv[q],0);
  const kanin=()=>this.selda({k:'kanin',n:'Kanin',b:S.inv.kanin,on:sel==='kanin',off:!S.inv.palay,em:S.inv.palay?'Ready':'Need 1',cls:S.inv.palay?'.handa':'',go:()=>go('kanin')});
  const isa=k=>{const q=st.recipe(k),w=st.timpla(k),p=pins.includes(k),kul=q.open?st.kulangSa(k):[];
   return this.selda({k,img:pic(A.plate(k+(w?'_'+w:'')),1.25),n:q.open?DISH[k].n:q.lock?DISH[k].hint:'Cook '+q.left+' more',b:q.open?may(k):0,star:S.best[k],on:k===sel,off:q.open&&!q.ok,pako:p,cls:q.open?q.ok?'.handa':'':'.sarado',
    em:!q.open?null:q.ok?'Ready':p?h('span.kulang',{},kul.map(([a])=>pic(A.icon(a),1))):'Need '+kul.reduce((s,a)=>s+a[1],0),go:()=>go(k)});};
  panel('Lola’s kalan',[h('div.tabs.bulsa.luto',{role:'tablist'},[['ulam','Ulam','with rice'],['inom','Inumin','drinks'],['iba','Iba pa','other']].map(([k,a,b])=>{const u=all.filter(q=>kind(q)===k).sort((x,y)=>DISH[x].after-DISH[y].after)[0];return h('button',{type:'button',role:'tab','aria-selected':String(k===tab),onclick:()=>{sfx('tap');this.kitchen('',k);}},pins.some(q=>kind(q)===k)?this.pako():null,u?pic(A.plate(u),1.25):null,h('span',{},a),h('small',{},b));})),
   tab==='inom'?h('p.note',{},'Serve a drink with dinner for +1 heart, or drink it yourself for lakas.'):null,
   this.selda_([...ids.filter(k=>una(k)<1).map(isa),tab==='inom'?null:kanin(),...ids.filter(k=>una(k)&&!far.includes(k)).map(isa)]),
   far.length?h('p.note.kd-later',{},h('i.kandado',{'aria-hidden':'true'}),' Cook '+next+' more new '+(next>1?'dishes':'dish')+' and Lola teaches you more. '+far.length+' '+(far.length>1?'dishes wait':'dish waits')+' here.'):null],
   {side:gold(),foot:sel==='kanin'?this.kaninFoot(n,go,tab):this.lutoFoot(sel,n,go,tab)});
 },
 kaninFoot(n,go,tab){
  const S=st.S,p=S.inv.palay||0,top=Math.max(1,p);n=Math.min(n,top);
  return this.kahera('Kanin',0,['cooked rice · you have '+(S.inv.kanin||0)+((S.inv.kanin||0)===1?' bowl':' bowls'),this.paraSa('kanin'),p?'One palay makes 4 bowls. You have '+p+' palay.':{red:'You need palay, the rice plant.'}],
   p?this.bilangan({n,top,num:m=>go('kanin',m),
     act:n=>this.gawin('Cook '+n,'+'+4*n+' bowls',()=>{let m=0;while(m<n&&st.cookRice())m++;if(!m)return;after();keepScroll(()=>this.kitchen('kanin',tab));sfx('good');this.abot('',{gamit:{kanin:4*m}});})})
    :h('div.bilangan',{},btn('How do I get it?',()=>this.bigas(()=>this.kitchen('kanin',tab)),'bayad')));
 },
 lutoFoot(sel,n,go){
  const S=st.S,d=DISH[sel],r=st.recipe(sel),lv=st.lutoLv(sel),m=st.luto(sel),t=st.timpla(sel),p=st.markado().includes(sel);
  if(!r.open)return this.kahera(d.n,0,[d.eng,{red:r.lock?d.hint+' to learn this.':'Lola will teach you this after '+r.left+' more new '+(r.left>1?'dishes':'dish')+'.'}],null);
  const top=st.doble(sel)?2:1,kul=st.kulangSa(sel),pagod=r.ok&&st.cookNote(sel);n=Math.min(n,top);
  return this.kahera(t?d.tw[t-1][0]:d.n,S.best[sel],[(t?d.tw[t-1][1]:d.eng)+' · sells for '+peso(Math.round(d.p*(t?1.25:1))),
    top>1?'Two fires: up to 2 at once.':'',pagod?{red:pagod}:''],[
    m?h('div.galing',{},h('span',{},ANTAS[lv][0]+(lv<3?' · '+(LUTO.at[lv+1]-m)+' more: '+LUTO.p[lv+1].replace(/\.$/,'').toLowerCase().split('. ')[0]:' · '+(t?'your timpla':'choose your timpla'))),this.antasBar(m,LUTO.at,lv)):null,
    h('ul.need',{},Object.keys(d.need).map(k=>{const q=kul.find(a=>a[0]===k),x=d.need[k]*n;return h('li'+(q?'':'.ok'),{},pic(A.icon(k),1.5),h('span',{},ITEMS[k][0]+(x>1?' ×'+x:'')),h('b',{},q?where(k):'✓'));})),
   this.bilangan({n,top,num:q=>go(sel,q),quick:lv>2?btn('Timpla',()=>this.timpla(sel,()=>this.kitchen(sel)),'plain'):null,
    act:n=>this.gawin('Cook '+n,'',()=>{if(kul.length){sfx('no');return this.toast('You still need '+kul.map(([k,q])=>q+' '+ITEMS[k][0].toLowerCase()).join(' and ')+'.');}const e=st.cookNote(sel);if(e){sfx('no');return this.toast(e);}this.cook(sel,null,n);},!r.ok||pagod)})],
   h('button.btn.plain.markahan'+(p?'.on':''),{type:'button','aria-pressed':String(p),'aria-label':(p?'Marked to cook later. Tap to take the mark off ':'Mark to cook later: ')+d.n,onclick:()=>{st.markahan(sel);after();ulitin(()=>this.kitchen(sel,'',n),p?'tap':'good');}},pic(PAKO(),1.5),h('small',{},p?'Marked':'Cook later')));
 },
 // your own way to season a dish you know by heart
 timpla(id,back,sel=st.timpla(id)){
  const d=DISH[id],now=st.timpla(id),L=[[0,d.n,'Lola’s way'],...d.tw.map((w,i)=>[i+1,w[0],w[1]])],q=L[sel];
  panel('Timpla mo: your own way',[h('p.note',{},'You have cooked '+d.n+' '+st.luto(id)+' times. Now season it your way. It sells for more, and gives +1 heart. You can change it any time.'),
   this.selda_(L.map(([i,n])=>this.selda({k:'t'+i,img:pic(A.plate(id+(i?'_'+i:'')),1.25),n,on:i===sel,em:i===now?'✓ now':null,aria:n+(i===now?', chosen':''),go:()=>ulitin(()=>this.timpla(id,back,i))})))],
   {small:true,onclose:back,foot:this.kahera(q[1],0,[q[2]],this.bilangan({act:this.gawin(sel===now?'Chosen':'Choose','',()=>{if(sel===now)return back();st.season(id,sel);sfx('good');after();back();this.toast(sel?'From now on you cook '+q[1]+'.':'Back to Lola’s way.');},sel===now)}))});
 },
 // ---- pick one dish and do one thing with it: a gift, the fiesta, a birthday
 isangLuto({pamagat,itaas,sel,again,sabi,note,gawa,tag,back,wala,foot}){
  const ks=Object.keys(st.S.inv).filter(k=>k.startsWith('d_')&&st.S.inv[k]>0).sort((a,b)=>st.info(b).p-st.info(a).p);if(!ks.includes(sel))sel=ks[0];const f=sel&&st.info(sel);
  panel(pamagat,[...itaas,ks.length?this.luto(ks,sel,again,{tag}):h('p.empty',{},wala)],{small:true,onclose:back||close,
   foot:f?this.kahera(f.name,f.stars,[DISH[f.dish].eng,note?.(sel)],this.bilangan({act:this.gawin(sabi+' 1','',()=>gawa(sel))})):foot||null});
 }
};};
