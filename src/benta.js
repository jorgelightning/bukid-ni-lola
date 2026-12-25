// Selling, laid out like the bayong: pockets on top, a picture with its price for each thing, and one place below
// to choose how many. The crate at home, Aling Puring in town and the hungry liga teams all use it.
// Buying (bilihin, tindahan, tinda, tinapay) is the same screen the other way around
import*as A from'./art.js';
import*as st from'./state.js';
import{ITEMS,DISH,ENG,HENS,ALAGA}from'./data.js';
import{BULSA,bulsa}from'./balita.js';
import{TIANGGE,arawNg}from'./petsa.js';
import{sfx}from'./audio.js';
const PRUTAS=k=>bulsa(k)===1;
let pagkain='',dito='',pili='',ilan=1,lagay=0,dagdag=0;
export const benta=({h,pic,icon,item,btn,stars,panel,after,peso,keepScroll,bukas})=>({
 // money at the top of the menu. What you just earned shows beside it once, so no message covers the screen
 pera(){const d=dagdag;dagdag=0;return h('span.gold.pera',{},d?h('em'+(d<0?'.gastos':''),{role:'status'},(d<0?'−':'+')+peso(Math.abs(d))):null,peso(st.S.gold));},
 // minus, how many, plus, a quick button, and the button that does it
 bilang({top,num,quick,act}){return this.bilangan({n:ilan,top,num,quick,act});},
 // ks: what can be sold. one(k): pesos for the next one. all(k,n): pesos for n. sell(k,n). tag(k): why it pays extra, shown as a star
 paninda({saan,ks,one,all,sell,again,tag=()=>'',note=()=>'',max=k=>st.S.inv[k]}){
  if(!bukas()||dito!==saan){pili='';dito=saan;}
  if(!ks.includes(pili)){pili=ks[0]||'';ilan=1;}
  const S=st.S,k=pili,top=k?Math.max(1,max(k)):1;ilan=Math.min(Math.max(1,ilan),top);
  const go=f=>{f();keepScroll(again);},num=n=>go(()=>{sfx('tap');ilan=n;});
  const grid=l=>h('div.laman.benta.puno',{},l.map(q=>{const i=st.info(q),t=tag(q);return h('button.cell'+(t?'.may':''),{type:'button','aria-pressed':String(q===k),'aria-label':i.name+(i.stars?', '+i.stars+' stars':'')+', '+peso(one(q))+(t?', '+t:'')+', you have '+S.inv[q],onclick:()=>go(()=>{sfx('tap');if(pili!==q)ilan=1;pili=q;})},h('b',{},String(S.inv[q])),st.paraSa(q).length?this.pako():null,item(q),h('span',{},i.name),i.stars?stars(i.stars):null,h('em',{},t?'★ ':'',peso(one(q))));}));
  const i=k&&st.info(k);
  const foot=k?h('div.kahera',{},h('div.detail',{},h('div',{},h('strong',{},i.name,i.stars?[' ',stars(i.stars)]:null),[note(k),this.paraSa(k),S.utos?.k==='bring'&&S.utos.item===k?'Lola asked you for '+S.utos.n+' of these.':''].filter(Boolean).map(t=>h('span',{},t)))),
   this.bilang({top,num,quick:top>1?btn('All '+top,()=>num(top),ilan===top?'plain.dim':'plain',{'aria-label':'Choose all '+top}):null,
    act:btn([h('span',{},'Sell '+ilan),' ',h('span',{},'+'+peso(all(k,ilan)))],()=>go(()=>{const g=sell(k,ilan);if(!g)return;sfx('coin');dagdag=g;ilan=1;after();}),'bayad')})):null;
  return{grid,foot};
 },
 // ---- the crate by the house
 crate(no){
  const S=st.S,ks=Object.keys(S.inv).filter(k=>S.inv[k]>0&&!k.startsWith('s_')&&k!=='darak'&&k!=='patubig'&&!st.pagkain(k)),B=[0,1,2,4],laman=i=>ks.filter(k=>bulsa(k)===i).sort((a,b)=>i?st.info(a).name.localeCompare(st.info(b).name):st.price(b)-st.price(a));
  if(no!=null)lagay=no;else if(!laman(lagay).length)lagay=B.find(i=>laman(i).length)??0;
  const l=laman(lagay),p=this.paninda({saan:'crate',ks:l,one:k=>st.price(k),all:st.worth,sell:st.sell,again:()=>this.crate(),tag:k=>st.bida(k)?'star crop':'',
   note:k=>{const i=st.info(k);return k==='kabibe'?'Mang Isko the karpintero makes pretty things from it.':k==='kahoy'||k==='bato'||k==='kawayan'?'You also need these for building.':st.bida(k)?'★ Star crop: pays extra this month.':st.PRODUCE.includes(k)?'Aling Puring in town pays more.':Object.values(DISH).some(d=>d.need[k])?'You can cook with this too.':'';}});
  const ani=lagay===1&&l.length>1?l.filter(PRUTAS):[],g=ani.reduce((s,k)=>s+st.worth(k,S.inv[k]),0);
  panel('Benta: sell',[h('div.tabs.bulsa',{role:'tablist'},B.map(i=>{const q=BULSA[i];return h('button',{type:'button',role:'tab','aria-selected':String(i===lagay),class:laman(i).length?'':'wala',onclick:()=>{sfx('tap');this.crate(i);}},pic(icon(q[2]),1.9),h('span',{},q[0]),h('small',{},q[1]));})),
   lagay===0?this.pagkainDito():l.length?p.grid(l):h('p.empty',{},ks.length?BULSA[lagay][3]:'Nothing to sell yet. Ripe crops, eggs, fruit, fish and wood sell here.'),
   ani.length>1?btn('Sell this whole pocket +'+peso(g),()=>{const bumalik=()=>this.crate(1);panel('Sell everything in your Ani pocket?',h('p',{},ani.map(k=>S.inv[k]+' '+ITEMS[k][0].toLowerCase()).join(', ')+'. You earn '+peso(g)+'.'+(ani.some(k=>Object.values(DISH).some(d=>d.need[k]))?' Some of it is used in cooking.':'')+(S.utos?.k==='bring'&&ani.includes(S.utos.item)?' Lola asked you for '+S.utos.n+' '+ITEMS[S.utos.item][0].toLowerCase()+', so you would need to pick more.':'')),{small:true,onclose:bumalik,foot:[btn('Keep it',bumalik,'plain'),btn('Sell it all',()=>{let t=0;for(const k of ani)t+=st.sell(k,S.inv[k]);sfx('coin');dagdag=t;after();bumalik();})]});},'plain'):null],
   {side:this.pera(),foot:lagay===0?this.pagkainFoot():p.foot});
 },
 // the food pocket at the crate (version 56): food is for people. It points to eating, a neighbor and your tindahan
 pagkainDito(){const S=st.S,ks=Object.keys(S.inv).filter(k=>S.inv[k]>0&&st.pagkain(k)).sort((a,b)=>st.info(b).p-st.info(a).p);if(!ks.includes(pagkain))pagkain=ks[0]||'';
  return[h('p.note',{},'Cooked food does not sell here. The crate is for what you grow and gather. Food and drinks are for people.'),
   ks.length?this.luto(ks,pagkain,k=>{pagkain=k;this.crate(0);},{off:1}):h('p.empty',{},'No cooked food in your bayong. Cook at the kalan.')];},
 pagkainFoot(){const S=st.S,t=S.tinda||{},k=pagkain,shelf=t.b>1&&S.map==='farm'&&!st.visiting(),tin=btn('Your tindahan',()=>shelf?this.tindahan():this.tindaUsad(()=>this.crate(0)),'plain');
  if(!k)return h('div.kahera',{},this.bilangan({act:tin}));const i=st.info(k);
  return this.kahera(i.name,i.stars,['Eat it, bring it to a neighbor for ♥ and a gift back, or '+(shelf?'put it on your tindahan shelf.':t.b>1?'sell it at your tindahan at home.':'sell it from a tindahan of your own'+(t.b===1?': Mang Isko is building it.':st.tindaKaya()?': Mang Isko in the bayan can build it.':': cook '+(st.TINDA.luto-st.tindaLuto())+' more times, then see Mang Isko.'))],
   this.bilangan({quick:tin,act:this.gawin(i.dish&&DISH[i.dish].inom?'Drink it':'Eat it','',()=>this.bag(k),!i.e)}));},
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
 },
 // ---- buying. its: {k,p} from the shop, and if needed nm: its name, sub: what it is, star, one: only one at a time,
 // img: its picture, act: [word, what happens] for something you do not simply put in the bayong
 bilihin({saan,its,again,bought}){
  if(!bukas()||dito!==saan){pili='';dito=saan;}
  if(!its.some(i=>i.k===pili)){pili=its[0]?.k||'';ilan=1;}
  const S=st.S,it=its.find(i=>i.k===pili),nm=i=>i.nm||st.info(i.k).name,mats=Object.entries(it?.mat||{}),kaya=Math.floor(S.gold/(it?.p||1)),
   top=it?.one?1:Math.max(1,Math.min(99,kaya,...mats.map(([m,n])=>Math.floor((S.inv[m]||0)/n))));ilan=Math.min(Math.max(1,ilan),top);
  const kul=st.kulangMarkado(),go=f=>{f();keepScroll(again);},num=n=>go(()=>{sfx('tap');ilan=n;}),
   grid=h('div.laman.benta'+(its.length>4?'.puno':''),{},its.map(i=>h('button.cell'+(S.gold<i.p?'.mahal':''),{type:'button','aria-pressed':String(i===it),'aria-label':nm(i)+', '+peso(i.p)+(S.gold<i.p?', not enough money yet':'')+(S.inv[i.k]?', you have '+S.inv[i.k]:''),onclick:()=>go(()=>{sfx('tap');if(pili!==i.k)ilan=1;pili=i.k;})},(i.meron??S.inv[i.k])?h('b',{},String(i.meron??S.inv[i.k])):null,kul[i.k]?this.pako():null,i.img||item(i.k),h('span',{},(i.star?'★ ':'')+nm(i)),h('em',{},peso(i.p)))));
  if(!it)return{grid,foot:null};
  const wala=mats.filter(([m,n])=>(S.inv[m]||0)<n),kulang=S.gold<it.p?'You need '+peso(it.p-S.gold)+' more. Sell something first.':wala.length?'Clear '+wala.map(([m])=>m==='bato'?'rocks':'stumps').join(' and ')+' with the itak to get more.':'',lola=S.utos?.k==='bring'&&S.utos.item===it.k?'Lola asked you for '+S.utos.n+' of these.':'';
  return{grid,foot:h('div.kahera',{},h('div.detail',{},h('div',{},h('strong',{},nm(it)),[it.sub,mats.length?'Also needs '+mats.map(([m,n])=>n+' '+ITEMS[m][0].toLowerCase()+' (you have '+(S.inv[m]||0)+')').join(' and ')+'.':'',this.paraSa(it.k,true),lola,kulang].filter(Boolean).map((t,j,l)=>h('span'+(kulang&&j===l.length-1?'.red':''),{},t)))),
   it.act?h('div.bilangan',{},btn([h('span',{},it.act[0]),' ',h('span',{},'for '+peso(it.p))],it.act[1],'bayad'+(kulang?'.dim':''))):
   this.bilang({top,num,quick:!it.one&&top>1?btn('+5',()=>num(Math.min(top,ilan===1?5:ilan+5)),ilan===top?'plain.dim':'plain',{'aria-label':'Five'}):null,
    act:btn([h('span',{},'Buy '+ilan),' ',h('span',{},'for '+peso(it.p*ilan))],()=>{const n=ilan,e=it.bili?it.bili(n):st.buy(it,n);if(e){sfx('no');return this.toast(e);}sfx('coin');dagdag=-it.p*n;ilan=1;after();bought?.(it);keepScroll(again);},'bayad'+(kulang?'.dim':''))}))};
 },
 // ---- Aling Nena's store
 store(tab='seeds'){
  const S=st.S,luto=k=>{const d=Object.keys(DISH).filter(q=>DISH[q].need[k]).map(q=>DISH[q].n);return d.length?'For '+d.slice(0,2).join(', ')+(d.length>2?' and '+(d.length-2)+' more':'')+'.':'';},
   its=st.stock()[tab].map(i=>{const c=i.k.slice(2);
    if(i.k==='hen')return{...i,one:true,nm:HENS[S.hens].n,sub:HENS[S.hens].say.split('. ')[0].replace(/\.$/,'')+'. Lays an egg each morning when fed. You have '+S.hens+(S.hens===1?' hen.':' hens.')};
    if(tab==='seeds')return{...i,nm:ITEMS[c][0],img:item(i.k,1.8),star:st.bida(c),sub:ENG[c]+' seeds · ripe in '+i.d+' days'+(i.re?', fruits again':'')+'.'+(i.only?' Grows only in the punlaan now.':st.bida(c)?' ★ Star crop: sells for more this month.':'')};
    return{...i,one:i.k==='litson',sub:[ENG[i.k]+'.',tab==='kitchen'&&i.k!=='litson'?luto(i.k):i.k==='darak'?'Feed your hens with it at the coop.':i.k==='litson'?S.pig===S.year+'-'+S.buwan?'You already had one this month.':'For Lechon. Only one each month.':''].filter(Boolean).join(' ')};}),
   p=this.bilihin({saan:'store'+tab,its,again:()=>this.store(tab),bought:i=>{if(i.k!=='hen')return;this.toast(HENS[S.hens-1].n+' is settling in by the coop.');const q=this.scene.p;this.scene.enter('farm',q.x,q.y,'u');}});
  panel('Aling Nena',[this.kausapBtn('nena',()=>this.store(tab)),h('div.tabs.bulsa',{role:'tablist'},[['seeds','Binhi','seeds','s_kangkong'],['kitchen','Sangkap','to cook','toyo'],['farm','Bukid','farm','darak']].map(([k,a,e,i])=>h('button',{type:'button',role:'tab','aria-selected':String(k===tab),onclick:()=>{sfx('tap');this.store(k);}},pic(icon(i),1.9),h('span',{},a),h('small',{},e)))),p.grid],{side:this.pera(),foot:p.foot});
 },
 // ---- the sellers in town. Aling Puring has a goat who needs a home, too
 bilihinBayan(id,again){
  const S=st.S,k=ALAGA.kambing,its=st.tinda(id).map(i=>({...i,sub:ENG[i.k]+'.'}));
  if(id==='puring'&&!S.pets.kambing)its.push({k:'kambing',p:k.price,nm:'Kambing',img:this.petPic('kambing',1.5),sub:'A goat for your farm. When she is fed, she eats weeds overnight.',act:['Meet her',()=>{if(S.gold<k.price){sfx('no');return this.toast('Not enough money yet. She will wait for you.');}this.ampon('kambing',()=>this.tinda(id,'buy'));}]});
  return this.bilihin({saan:'bili'+id,its,again});
 },
 tinapay(){
  const p=this.bilihin({saan:'pan',its:st.TINAPAY.map(([k,q])=>({k,p:q,sub:k==='pandesal'?'warm bread, +'+ITEMS[k][2]+' lakas':'flour, for siopao and pan de coco'})),again:()=>this.tinapay()});
  panel('Panaderya',[h('div.handa',{},pic(A.FACE('tonyo'),2.4,'face'),h('p',{},'“Two at your door every morning, that is the deal. But if you want more, I will not stop you.”')),p.grid],{side:this.pera(),foot:p.foot});
 }
});
