// The cooking ladder after the tindahan: orders for tomorrow and party orders, the list of what people asked for,
// and the kainan in the bayan. Rules only, no drawing (the screens are in kainanui.js). All numbers are starting guesses.
import*as st from'./state.js';
import{DISH,CROPS,ITEMS,SHELF,FOLK}from'./data.js';
import{FRUIT}from'./maps.js';
const peso=n=>'₱'+n.toLocaleString('en');
const bayong=d=>Object.keys(st.S.inv).filter(k=>k.startsWith('d_'+d+'_')&&st.S.inv[k]>0);
export const meron=d=>bayong(d).reduce((s,k)=>s+st.S.inv[k],0);
// what a neighbor can ask for: a dish you can cook now. Never the whole pig, and nothing made with ice outside summer
const puwede=d=>st.recipe(d).open&&d!=='lechon'&&!(DISH[d].need.yelo&&st.S.season!==1);
const pumili=l=>l[Math.floor(st.rng.f()*l.length)];
const paboritoNg=(id,iwas)=>{const all=Object.keys(DISH).filter(d=>puwede(d)&&d!==iwas),luto=all.filter(d=>st.S.best[d]),mahal=st.person(id).love.filter(d=>all.includes(d));return mahal.length&&st.rng.f()<.7?pumili(mahal):pumili(luto.length?luto:all);};
// ---- orders. They come with the bigger tindahan (step 2). One for tomorrow holds up to 3; a party about once a week wants two dishes, 3 days ahead
export const BILIN={ilan:2,rate:1.2,handaan:1.3,pagitan:7,araw:3};
export const mayBilin=()=>!!st.S.tinda?.lv&&st.S.tinda.b>1;
const mgaTao=()=>st.SUKI.filter(id=>id!=='andres'||st.S.met?.andres);
export const OKASYON=['a baptism (binyag)','a birthday (kaarawan)','a goodbye party (despedida)'];
const bago=party=>{const S=st.S,taken=S.bilin.map(o=>o.id),free=mgaTao().filter(id=>!taken.includes(id));if(!free.length)return null;const id=pumili(free),a=paboritoNg(id);if(!a)return null;
 if(!party)return{id,need:{[a]:1+Math.floor(st.rng.f()*3)},got:{},halaga:0,due:st.today()+1};
 const b=paboritoNg(id,a);return{id,party:1+Math.floor(st.rng.f()*OKASYON.length),need:b?{[a]:4,[b]:3}:{[a]:5},got:{},halaga:0,due:st.today()+BILIN.araw};};
export const kulangSaBilin=(o,d)=>o.need[d]-Object.keys(o.got).filter(k=>k.startsWith('d_'+d+'_')).reduce((s,k)=>s+o.got[k],0);
// what it will pay: what is already in at its own price, the rest at the price of what you carry (or a 2-star one)
export const bayad=o=>Math.round(Object.keys(o.need).reduce((s,d)=>{const k=bayong(d)[0];return s+kulangSaBilin(o,d)*(k?st.info(k).p:DISH[d].p);},o.halaga)*(o.party?BILIN.handaan:BILIN.rate));
// give what you have of an order. It is paid when everything is in
export const ibigay=i=>{const S=st.S,o=S.bilin[i];if(!o||st.visiting())return null;let n=0;
 for(const d in o.need)for(const k of bayong(d).sort()){const m=Math.min(kulangSaBilin(o,d),S.inv[k]);if(m<1)continue;st.add(k,-m);o.got[k]=(o.got[k]||0)+m;o.halaga+=m*st.info(k).p;n+=m;}
 if(!n)return null;if(Object.keys(o.need).some(d=>kulangSaBilin(o,d)>0))return{n,tapos:false};
 const g=Math.round(o.halaga*(o.party?BILIN.handaan:BILIN.rate));S.bilin.splice(i,1);S.gold+=g;st.count('earned',g);st.count(o.party?'handaan':'bilin');
 const was=S.hearts[o.id]||0;S.hearts[o.id]=Math.min(10,was+1);return{n,tapos:true,g,puso:S.hearts[o.id]-was,id:o.id};};
// ---- what people asked for: a neighbor who found none of their favorites says so
export const nagtanong=id=>{const S=st.S;if(S.hingi.some(q=>q.id===id))return;const d=st.person(id).love.find(puwede);if(!d)return;S.hingi=[...S.hingi,{id,dish:d,d:st.today()}].slice(-6);};
export const natupad=(id,dish)=>{st.S.hingi=st.S.hingi.filter(q=>q.id!==id||q.dish!==dish);};
export const mgaHingi=()=>st.S.hingi.filter(q=>st.today()-q.d<4);
// how to get one thing: the verb in Tagalog and English, and where
export const saanKuha=k=>{const S=st.S;
 if(k==='kanin')return['Magsaing','Cook rice','Cook rice at the kalan from palay.'];
 if(CROPS[k])return CROPS[k].in.includes(S.season)||S.gawa>2?['Magtanim','Plant','Seeds at Aling Nena, ripe in '+CROPS[k].d+' days.']:['Bumili','Buy','Not in season: Aling Puring in the bayan sells it.'];
 if(Object.values(FRUIT).includes(k))return['Mamitas','Pick','Shake the '+ITEMS[k][0].toLowerCase()+' tree on your farm.'];
 if(k==='kabute'||k==='pulot'||k==='kawayan')return['Mangalap','Gather',k==='pulot'?'Honey from the hives in the gubat.':k==='kabute'?'Mushrooms in the gubat.':'Bamboo in the gubat.'];
 if(k==='tilapia'||k==='hito')return['Mangisda','Catch','Fish at the pier in the bayan.'];
 if(k==='bangus')return['Bumili','Buy','Mang Ben in the bayan.'];
 if(k==='itlog')return['Mamulot','Gather','Feed your hens at the coop.'];
 if(k==='gatas')return['Maggatas','Milk',S.pets.kambing?'Pet your kalabaw and feed your kambing for milk tomorrow.':'Pet your kalabaw for milk tomorrow.'];
 if(k==='manok'||k==='baboy'||k==='buntot')return['Bumili','Buy','Aling Nena, or Mang Tonyo in the bayan.'];
 if(st.TINAPAY.some(s=>s[0]===k))return['Bumili','Buy','The panaderya in the bayan sells it.'];
 if(SHELF.some(s=>s[0]===k))return['Bumili','Buy','Aling Nena sells it.'];
 return['Maghanap','Find','Look around the farm and the bayan.'];};
// every dish asked for and still missing, and what to get for it. Orders first, then the neighbors who asked
export const hinahanap=()=>{const S=st.S,want={},sino={};
 const dagdag=(d,n,id)=>{if(n<1)return;want[d]=(want[d]||0)+n;(sino[d]||(sino[d]=new Set())).add(st.person(id).n);};
 for(const o of S.bilin)for(const d in o.need)dagdag(d,kulangSaBilin(o,d),o.id);
 for(const q of mgaHingi())dagdag(q.dish,1,q.id);
 const ulam=Object.entries(want).map(([d,n])=>({dish:d,n,meron:Math.min(n,meron(d)),sino:[...sino[d]]})),sangkap={};
 for(const q of ulam)for(const[k,m]of Object.entries(DISH[q.dish].need)){const c=q.n-q.meron;if(!c)continue;(sangkap[k]||(sangkap[k]={k,n:0,para:[]})).n+=c*m;sangkap[k].para.push(DISH[q.dish].n);}
 return{ulam,kuha:Object.values(sangkap).map(q=>({...q,meron:S.inv[q.k]||0,kulang:Math.max(0,q.n-(S.inv[q.k]||0)),saan:saanKuha(q.k)})).sort((a,b)=>(b.kulang>0)-(a.kulang>0)||a.saan[1].localeCompare(b.saan[1]))};};
// ---- the kainan in the bayan (step 3). b: 0 none, 1 permit from Kapitan Rey, 2 paid (Mang Isko builds it overnight), 3 open
export const KAINAN={abot:400,sold:150,sarap:2.7,puso:4,permit:500,p:6000,kahoy:40,bato:20,ulam:3,max:5,tip:.2,bisita:5,
 oras:[630,660,690,720,750,780,840,870,900,960,990,1020],tanghali:[660,840]};
const kk=()=>st.S.kain;
export const pangalan=()=>kk().pangalan||'Kainan';
export const kayaNa=()=>{const t=st.S.tinda;return!!t?.lv&&t.sold>=KAINAN.sold&&st.sarap()>=KAINAN.sarap&&(st.S.hearts.rey||0)>=KAINAN.puso;};
export const permiso=ngalan=>{const S=st.S,k=kk();if(k.b)return'You already have the permit.';if(!kayaNa())return'Not yet. See Menu, Tindahan for what is left.';if(S.gold<KAINAN.permit)return'You need '+peso(KAINAN.permit-S.gold)+' more.';S.gold-=KAINAN.permit;k.b=1;k.pangalan=ngalan==='Kapihan'?'Kapihan':'Kainan';return'';};
export const patayo=()=>{const S=st.S,k=kk();if(k.b!==1)return k.b?'Mang Isko is already on it.':'Get the permit from Kapitan Rey first.';if(S.gold<KAINAN.p)return'You need '+peso(KAINAN.p-S.gold)+' more.';
 for(const m of['kahoy','bato'])if(!st.has(m,KAINAN[m]))return'You need '+(KAINAN[m]-(S.inv[m]||0))+' more '+m+'.';S.gold-=KAINAN.p;st.add('kahoy',-KAINAN.kahoy);st.add('bato',-KAINAN.bato);k.b=2;k.araw=st.today();return'';};
export const bukasKainan=()=>kk().b>2;
export const ilagaySaMenu=(i,key,m=99)=>{const S=st.S,k=kk();if(k.b<3||!(i>=0&&i<KAINAN.ulam)||!key?.startsWith('d_')||!st.has(key))return 0;const q=k.menu[i];if(q&&q[0]!==key||k.menu.some((m,j)=>j!==i&&m&&m[0]===key))return 0;
 const n=Math.min(KAINAN.max-(q?q[1]:0),S.inv[key],m);if(n<1)return 0;st.add(key,-n);k.menu[i]=[key,(q?q[1]:0)+n];return n;};
export const alisinSaMenu=i=>{const k=kk(),q=k.menu[i];if(!q)return 0;st.add(q[0],q[1]);k.menu[i]=null;return q[1];};
export const kunin=()=>{const S=st.S,k=kk(),g=k.kita;if(!g)return 0;S.gold+=g;k.kita=0;st.count('earned',g);return g;};
const nakaPila=(k,i)=>{const d=st.info(k.menu[i][0]).dish,n=k.pila.filter(q=>q.dish===d).length;return n>0&&k.menu.reduce((a,q)=>a+(q&&st.info(q[0]).dish===d?q[1]:0),0)<=n;};
const bawas=i=>{const k=kk(),q=k.menu[i];if(--q[1]<1)k.menu[i]=null;k.sold++;st.count('sold');};
// version 91: a plate that sells by itself pays up to KAINAN.abot. At lunch, when you take the order yourself, it pays in full
export const presyo=key=>Math.min(st.info(key).p,KAINAN.abot);
// it sells by itself all day. all: the rest of today's too (while you sleep)
// version 161: at lunch, the plates the people in line asked for are kept for them
export const benta=(all=false)=>{const k=kk();if(!k||k.b<3||st.visiting())return 0;if(k.d!==st.today()){k.d=st.today();k.n=0;}const due=all?KAINAN.oras.length:KAINAN.oras.filter(m=>m<=st.S.min).length;let g=0;
 while(k.n<due){const n=k.n++,l=[0,1,2].filter(i=>k.menu[i]&&(all||!nakaPila(k,i)));if(!l.length)continue;const i=l[(st.today()+n)%l.length],p=presyo(k.menu[i][0]);bawas(i);g+=p;}
 k.kita+=g;return g;};
// ---- lunchtime: up to 5 neighbors come to your counter and order in Tagalog. Once a day, 11 am to 2 pm
export const tanghaliNote=()=>{const k=kk(),[a,b]=KAINAN.tanghali;return k.b<3?'Not open yet.':k.pila.length?'':k.tanghali===st.today()?'Lunch is done for today.':st.S.min<a?'Lunch starts at 11 am.':st.S.min>=b?'Lunch is over. Come tomorrow, 11 am to 2 pm.':k.menu.some(Boolean)?'':'Put food on the menu first.';};
export const simulan=()=>{const k=kk();if(tanghaliNote())return false;if(k.pila.length)return true;k.tanghali=st.today();
 const tao=[...Object.keys(FOLK),'puring','tonyo','rey','joy'].filter(id=>id!=='andres'||st.S.met?.andres),left={};for(const q of k.menu)if(q){const d=st.info(q[0]).dish;left[d]=(left[d]||0)+q[1];}
 while(k.pila.length<KAINAN.bisita&&tao.length){const id=tao.splice(Math.floor(st.rng.f()*tao.length),1)[0],may=Object.keys(left).filter(d=>left[d]>0);if(!may.length)break;
  // now and then someone asks for a favorite that is not on the menu
  const wala=st.person(id).love.filter(d=>puwede(d)&&!(d in left));if(k.pila.length&&wala.length&&st.rng.f()<.2){k.pila.push({id,dish:pumili(wala)});continue;}
  const mahal=st.person(id).love.filter(d=>may.includes(d)),dish=pumili(mahal.length?mahal:may);left[dish]--;k.pila.push({id,dish});}
 return k.pila.length>0;};
export const nasaMenu=d=>kk().menu.findIndex(q=>q&&st.info(q[0]).dish===d);
// give the first one in line a dish (or d='' to say it is all gone). Wrong: they ask again, nothing lost
// version 159: key = the very plate you picked, so two plates of one dish with different stars are not mixed up
export const ihain=(d,key)=>{const S=st.S,k=kk(),c=k.pila[0];if(!c)return null;const j=key?k.menu.findIndex(q=>q&&q[0]===key&&st.info(key).dish===c.dish):-1,i=j<0?nasaMenu(c.dish):j;
 if(i<0){if(d){k.mali=1;return{ok:false};}k.pila.shift();k.mali=0;nagtanong(c.id);S.min+=5;return{ok:true,wala:true,id:c.id};}
 if(d!==c.dish){k.mali=1;return{ok:false};}
 const p=st.info(k.menu[i][0]).p,tip=k.mali?0:Math.round(p*KAINAN.tip);bawas(i);natupad(c.id,c.dish);S.gold+=p+tip;st.count('earned',p+tip);st.count('pabili');k.pila.shift();k.mali=0;S.min+=10;return{ok:true,p,tip,id:c.id};};
// ---- every morning: what lapsed, what got built, and new orders
export const umaga=note=>{const S=st.S,k=kk();if(k.pila.length){k.pila=[];k.mali=0;}
 if(k.b===2&&st.today()>k.araw){k.b=3;note.push('Your '+pangalan().toLowerCase()+' in the bayan is built! Put up to 3 dishes on its menu.');}
 for(const o of S.bilin.filter(o=>o.due<st.today())){for(const q in o.got)st.add(q,o.got[q]);note.push(st.person(o.id).n+': “Okay lang, apo.” Their order has passed.'+(Object.keys(o.got).length?' The food you set aside is back in your bayong.':''));}
 S.bilin=S.bilin.filter(o=>o.due>=st.today());S.hingi=mgaHingi();
 if(!mayBilin()||st.visiting())return;
 if(S.bilin.filter(o=>!o.party).length<BILIN.ilan&&st.rng.f()<.7){const o=bago(false);if(o){S.bilin.push(o);const[d,n]=Object.entries(o.need)[0];note.push(st.person(o.id).n+' left an order with Lola for tomorrow: '+n+' '+DISH[d].n+'.');}}
 if(!S.bilin.some(o=>o.party)&&st.today()-S.handaan>=BILIN.pagitan){const o=bago(true);if(o){S.bilin.push(o);S.handaan=st.today();note.push(st.person(o.id).n+' has '+OKASYON[o.party-1]+' in 3 days and asks you to cook: '+Object.entries(o.need).map(([d,n])=>n+' '+DISH[d].n).join(' and ')+'.');}}};
