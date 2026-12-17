// Selling, laid out like the bayong: pockets on top, a picture with its price for each thing, and one place below
// to choose how many. The crate at home, Aling Puring in town and the hungry liga teams all use it
import*as st from'./state.js';
import{ITEMS,DISH}from'./data.js';
import{BULSA,bulsa}from'./balita.js';
import{TIANGGE,arawNg}from'./petsa.js';
import{sfx}from'./audio.js';
const PRUTAS=k=>bulsa(k)===1;
let dito='',pili='',ilan=1,lagay=0,dagdag=0;
export const benta=({h,pic,icon,item,btn,stars,panel,after,peso,keepScroll,bukas})=>({
 // money at the top of the menu. What you just earned shows beside it once, so no message covers the screen
 pera(){const d=dagdag;dagdag=0;return h('span.gold.pera',{},d?h('em',{role:'status'},'+'+peso(d)):null,peso(st.S.gold));},
 // ks: what can be sold. one(k): pesos for the next one. all(k,n): pesos for n. sell(k,n). tag(k): why it pays extra, shown as a star
 paninda({saan,ks,one,all,sell,again,tag=()=>'',note=()=>'',max=k=>st.S.inv[k]}){
  if(!bukas()||dito!==saan){pili='';dito=saan;}
  if(!ks.includes(pili)){pili=ks[0]||'';ilan=1;}
  const S=st.S,k=pili,top=k?Math.max(1,max(k)):1;ilan=Math.min(Math.max(1,ilan),top);
  const go=f=>{f();keepScroll(again);},num=n=>go(()=>{sfx('tap');ilan=n;});
  const grid=l=>h('div.laman.benta',{},l.map(q=>{const i=st.info(q),t=tag(q);return h('button.cell'+(t?'.may':''),{type:'button','aria-pressed':String(q===k),'aria-label':i.name+(i.stars?', '+i.stars+' stars':'')+', '+peso(one(q))+(t?', '+t:'')+', you have '+S.inv[q],onclick:()=>go(()=>{sfx('tap');if(pili!==q)ilan=1;pili=q;})},h('b',{},String(S.inv[q])),item(q),h('span',{},i.name),i.stars?stars(i.stars):null,h('em',{},t?'★ ':'',peso(one(q))));}));
  const i=k&&st.info(k);
  const foot=k?h('div.kahera',{},h('div.detail',{},h('div',{},h('strong',{},i.name,i.stars?[' ',stars(i.stars)]:null),[note(k),S.utos?.k==='bring'&&S.utos.item===k?'Lola asked you for '+S.utos.n+' of these.':''].filter(Boolean).map(t=>h('span',{},t)))),
   h('div.bilangan',{},h('button.btn.plain.isa'+(ilan<2?'.dim':''),{type:'button','aria-label':'One less','aria-disabled':String(ilan<2),onclick:()=>num(ilan-1)},'−'),h('output',{'aria-label':'How many'},String(ilan)),h('button.btn.plain.isa'+(ilan>=top?'.dim':''),{type:'button','aria-label':'One more','aria-disabled':String(ilan>=top),onclick:()=>num(ilan+1)},'+'),
    top>1?btn('All '+top,()=>num(top),ilan===top?'plain.dim':'plain',{'aria-label':'Choose all '+top}):null,
    btn([h('span',{},'Sell '+ilan),' ',h('span',{},'+'+peso(all(k,ilan)))],()=>go(()=>{const g=sell(k,ilan);if(!g)return;sfx('coin');dagdag=g;ilan=1;after();}),'bayad'))):null;
  return{grid,foot};
 },
 // ---- the crate by the house
 crate(no){
  const S=st.S,ks=Object.keys(S.inv).filter(k=>S.inv[k]>0&&!k.startsWith('s_')&&k!=='darak'&&k!=='patubig'),B=[0,1,2,4],laman=i=>ks.filter(k=>bulsa(k)===i).sort((a,b)=>i?st.info(a).name.localeCompare(st.info(b).name):st.price(b)-st.price(a));
  if(no!=null)lagay=no;else if(!laman(lagay).length)lagay=B.find(i=>laman(i).length)??0;
  const l=laman(lagay),p=this.paninda({saan:'crate',ks:l,one:k=>st.price(k),all:st.worth,sell:st.sell,again:()=>this.crate(),tag:k=>st.bida(k)?'star crop':'',
   note:k=>{const i=st.info(k);return i.dish?'Pays a little less for each one you sell today.':k==='kahoy'||k==='bato'?'You also need these for building.':st.bida(k)?'★ Star crop: pays extra this month.':st.PRODUCE.includes(k)?'Aling Puring in town pays more.':Object.values(DISH).some(d=>d.need[k])?'You can cook with this too.':'';}});
  const ani=lagay===1&&l.length>1?l.filter(PRUTAS):[],g=ani.reduce((s,k)=>s+st.worth(k,S.inv[k]),0);
  panel('Benta: sell',[h('div.tabs.bulsa',{role:'tablist'},B.map(i=>{const q=BULSA[i];return h('button',{type:'button',role:'tab','aria-selected':String(i===lagay),class:laman(i).length?'':'wala',onclick:()=>{sfx('tap');this.crate(i);}},pic(icon(q[2]),1.9),h('span',{},q[0]),h('small',{},q[1]));})),
   l.length?p.grid(l):h('p.empty',{},ks.length?BULSA[lagay][3]:'Nothing to sell yet. Ripe crops, eggs, fruit and cooked dishes all sell here. Dishes sell for the most.'),
   ani.length>1?btn('Sell this whole pocket +'+peso(g),()=>{const bumalik=()=>this.crate(1);panel('Sell everything in your Ani pocket?',h('p',{},'You earn '+peso(g)+'.'+(S.utos?.k==='bring'&&ani.includes(S.utos.item)?' Lola asked you for '+S.utos.n+' '+ITEMS[S.utos.item][0].toLowerCase()+', so you would need to pick more.':'')),{small:true,onclose:bumalik,foot:[btn('Keep it',bumalik,'plain'),btn('Sell it all',()=>{let t=0;for(const k of ani)t+=st.sell(k,S.inv[k]);sfx('coin');dagdag=t;after();bumalik();})]});},'plain'):null],
   {side:this.pera(),foot:p.foot});
 },
 // ---- what Aling Puring buys. The three things she wants today come first
 bilihan(again){
  const S=st.S,w=st.wanted(),mine=Object.keys(S.inv).filter(k=>S.inv[k]>0&&st.PRODUCE.includes(k)).sort((a,b)=>st.info(a).name.localeCompare(st.info(b).name)),a=mine.filter(k=>w.includes(k)),b=mine.filter(k=>!w.includes(k));
  const p=this.paninda({saan:'puring',ks:[...a,...b],one:k=>st.offer(k),all:st.offers,sell:st.trade,again,tag:k=>w.includes(k)?'wanted':st.bida(k)?'star crop':'',note:k=>{const o=st.offer(k),m=st.price(k);return(w.includes(k)&&o>m?'★ Wanted today. ':'')+(o>m?'The crate at home pays '+peso(m)+'.':'She has enough of these today. Same price as home.');}});
  return{foot:p.foot,list:[h('div.hanap',{},h('strong',{},'Wanted today, pays more'),h('div',{},w.map(k=>h('span',{class:S.inv[k]?'':'wala'},item(k,1.4),ITEMS[k][0])))),a.length?p.grid(a):null,b.length?[a.length?h('h3',{},'She also buys'):null,p.grid(b)]:null,mine.length?null:h('p.empty',{},'You have no crops, fruit, eggs or milk with you.'),
   h('p.note',{},st.marketDay()?'It is market day, so everything pays more.':'Market day is every '+arawNg(TIANGGE)+'. Everything pays more then.')]};
 },
 // ---- dishes for the teams at the court. They can only eat so many
 pagkainNgLiga(again){
  const S=st.S,n=st.gutom(),ks=Object.keys(S.inv).filter(k=>S.inv[k]>0&&k.startsWith('d_')).sort((a,b)=>st.info(b).p-st.info(a).p);
  const p=this.paninda({saan:'liga',ks:n?ks:[],one:k=>st.info(k).p,all:(k,c)=>st.info(k).p*c,max:k=>Math.min(S.inv[k],n),again,sell:(k,c)=>{let g=0;while(c-->0)g+=st.pakain(k);return g;},note:()=>'Full price, even for the same dish.'});
  return{foot:p.foot,list:[h('h3',{},'Hungry teams'),h('p.note',{},n?'They can still eat '+n+' today.':'Everyone is full. Come back on the next liga day.'),n?ks.length?p.grid(ks):h('p.empty',{},'You have no cooked dish with you. Bring some next time.'):null]};
 }
});
