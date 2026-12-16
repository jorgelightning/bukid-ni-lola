// Rules and saving. No drawing here, so it can be tested on its own.
import{CROPS,ITEMS,DISH,SEASONS,DAYS,SHELF,GOALS,STAR}from'./data.js';
import{MAPS,FRUIT,fiestaTiles}from'./maps.js';
const KEY='bukid-ni-lola-1';
export let S=null;
export const rng={f:Math.random};
const rnd=()=>rng.f(),N=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5;return s-Math.floor(s);};
export const COST={cut:1,chop:4,break:4,dig:2,plant:1,water:1};
export const newGame=()=>{
 const g={},F=MAPS.farm;
 for(let i=0;i<3;i++)g[(5+i)+',10']={t:'soil',k:'kangkong',age:2};for(let i=0;i<4;i++)g[(9+i)+',10']={t:'soil'};
 for(let y=10;y<20;y++)for(let x=4;x<26;x++){const k=x+','+y,r=N(x+3,y+9);if(g[k]||(x<14&&y<14))continue;if(r<.2)g[k]={t:'weed'};else if(r<.29)g[k]={t:'rock'};else if(r<.36)g[k]={t:'stump'};}
 S={v:1,id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),name:'',day:1,season:0,year:1,min:360,gold:300,en:100,inv:{s_kamatis:4,s_kangkong:4,s_bawang:3,palay:2,bawang:1,darak:3},seed:'kamatis',grid:g,hens:2,love:0,fed:false,petted:false,milk:false,rest:false,trees:{},rain:false,best:{},stat:{},goal:0,fiesta:false,ribbons:[],map:'farm',x:F.start[0],y:F.start[1],lola:0,mute:false};
 return S;};
export const add=(k,n=1)=>{S.inv[k]=(S.inv[k]||0)+n;if(S.inv[k]<=0)delete S.inv[k];};
export const has=(k,n=1)=>(S.inv[k]||0)>=n;
export const count=(k,n=1)=>{S.stat[k]=(S.stat[k]||0)+n;};
// an item id may be a crop, a seed (s_kamatis) or a cooked dish (d_sinigang_3)
export const info=k=>{if(k.startsWith('s_')){const c=k.slice(2);return{name:ITEMS[c][0]+' seeds',p:Math.floor(CROPS[c].seed/2),e:0,seed:c};}
 if(k.startsWith('d_')){const[,id,s]=k.split('_'),d=DISH[id];return{name:d.n,p:Math.round(d.p*STAR[s]),e:Math.round(d.e*STAR[s]),dish:id,stars:+s};}
 const i=ITEMS[k];return{name:i[0],p:i[1],e:i[2]};};
export const isFiesta=()=>S.day===DAYS;
export const solid=(map,x,y)=>{const M=MAPS[map],k=x+','+y;if(M.inside)return!M.inside(x,y)||M.solid.has(k);
 if(x<0||y<3||x>=M.w||y>=M.h||M.ground(x,y)==='w'||M.solid.has(k)||(isFiesta()&&fiestaTiles.includes(k)))return true;const o=S.grid[k];return!!o&&(o.t==='rock'||o.t==='stump'||o.t==='patubig');};
export const ripe=o=>o.k&&o.age>=CROPS[o.k].d;
export const stage=o=>ripe(o)?3:!o.age?0:o.age<CROPS[o.k].d/2?1:2;
export const treeReady=(k,x,y)=>!!FRUIT[k]&&!S.trees[x+','+y]&&(k!=='mangga'||S.season===1);
// what a tap on this tile would do
export const can=(x,y)=>{const o=S.grid[x+','+y];if(!o)return null;
 return o.t==='weed'?'cut':o.t==='stump'?'chop':o.t==='rock'?'break':o.t==='egg'?'egg':o.t==='patubig'?'lift':!o.k?'plant':ripe(o)?'pick':o.wet?null:'water';};
export const diggable=(x,y)=>MAPS.farm.field(x,y)&&!S.grid[x+','+y];
// do it; returns {ok, msg, item, broke}
export const act=(kind,x,y)=>{
 const k=x+','+y,o=S.grid[k],c=COST[kind]||0;if(c&&S.en<c)return{ok:false,msg:'You are out of lakas. Eat something from your bayong, or go to bed.'};
 let r={ok:true};
 if(kind==='dig'){if(!diggable(x,y))return{ok:false};S.grid[k]={t:'soil',wet:S.rain};count('dig');}
 else if(kind!==can(x,y))return{ok:false};
 else if(kind==='cut'){delete S.grid[k];count('clear');r.broke=true;}
 else if(kind==='chop'||kind==='break'){o.h=(o.h||0)+1;if(o.h>1){delete S.grid[k];count('clear');r.broke=true;r.item=kind==='chop'?'kahoy':'bato';add(r.item,kind==='chop'?2:1);}}
 else if(kind==='plant'){const sd=S.seed;
  if(sd==='patubig'){if(!has('patubig'))return{ok:false,msg:'No patubig left.',tray:true};add('patubig',-1);S.grid[k]={t:'patubig'};}
  else{if(!has('s_'+sd))return{ok:false,msg:seedList().length?'Choose another seed below.':'No seeds left. Aling Nena sells them down the road.',tray:true};
   if(!CROPS[sd].in.includes(S.season))return{ok:false,msg:ITEMS[sd][0]+' will not grow in '+SEASONS[S.season]+'.',tray:true};add('s_'+sd,-1);Object.assign(o,{k:sd,age:0,wet:o.wet||S.rain});count('plant');}}
 else if(kind==='water'){o.wet=true;count('water');}
 else if(kind==='pick'){r.item=o.k;add(o.k);count('pick');const q=CROPS[o.k];if(q.re)o.age=q.d-q.re;else{delete o.k;delete o.age;}}
 else if(kind==='egg'){delete S.grid[k];add('itlog');count('egg');r.item='itlog';}
 else if(kind==='lift'){delete S.grid[k];add('patubig');r.item='patubig';}
 S.en-=c;return r;};
export const shake=(k,x,y)=>{if(!treeReady(k,x,y))return null;S.trees[x+','+y]=1;const n=k==='malunggay'?2:1+(rnd()<.35?1:0);add(FRUIT[k],n);count('tree');return{item:FRUIT[k],n};};
export const feedHens=()=>{if(S.fed)return'The hens have eaten today.';if(!has('darak'))return'No darak left. Aling Nena sells it down the road.';add('darak',-1);S.fed=true;return'The hens are fed. Look for eggs in the morning.';};
export const petKal=()=>{if(S.milk){S.milk=false;add('gatas');S.petted=true;return{item:'gatas'};}S.petted=true;return{};};
export const seedList=()=>[...Object.keys(CROPS).filter(k=>has('s_'+k)),...(has('patubig')?['patubig']:[])];
export const sell=(k,n)=>{n=Math.min(n,S.inv[k]||0);if(!n)return 0;const g=info(k).p*n;add(k,-n);S.gold+=g;count('sold',n);count('earned',g);return g;};
export const eat=k=>{const i=info(k);if(!has(k)||!i.e)return false;add(k,-1);S.en=Math.min(100,S.en+i.e);return true;};
export const stock=()=>({seeds:Object.keys(CROPS).filter(k=>CROPS[k].in.includes(S.season)).map(k=>({k:'s_'+k,p:CROPS[k].seed,d:CROPS[k].d,re:CROPS[k].re})),
 kitchen:SHELF.filter(s=>s[2]===undefined||s[2]===S.season).map(s=>({k:s[0],p:s[1]})),
 farm:[{k:'darak',p:10},{k:'patubig',p:150,mat:{bato:3,kahoy:2}},...(S.hens<6?[{k:'hen',p:300}]:[])]});
export const buy=(it,n=1)=>{if(S.gold<it.p*n)return'Not enough money.';for(const m in it.mat||{})if(!has(m,it.mat[m]*n))return'You need '+Object.entries(it.mat).map(([a,b])=>b+' '+ITEMS[a][0].toLowerCase()).join(' and ')+'.';
 S.gold-=it.p*n;for(const m in it.mat||{})add(m,-it.mat[m]*n);if(it.k==='hen')S.hens++;else add(it.k,n);return'';};
export const cooked=()=>Object.keys(S.best).length;
export const recipe=id=>{const d=DISH[id],open=cooked()>=d.after;return{open,ok:open&&Object.keys(d.need).every(k=>has(k,d.need[k])),left:d.after-cooked()};};
export const spend=id=>{if(!recipe(id).ok)return false;for(const k in DISH[id].need)add(k,-DISH[id].need[k]);return true;};
export const finish=(id,stars)=>{const k='d_'+id+'_'+stars;add(k);count('cook');S.best[id]=Math.max(S.best[id]||0,stars);S.stat.dishes=cooked();return k;};
export const judge=k=>{if(!isFiesta()||S.fiesta||!has(k)||!k.startsWith('d_'))return null;const i=info(k);add(k,-1);S.fiesta=true;const place=i.p>=500?1:i.p>=250?2:3,prize=Math.round(i.p*1.5)+[0,400,200,80][place];S.gold+=prize;S.ribbons.push({year:S.year,season:S.season,dish:i.dish,place});count('fiesta');return{place,prize,name:i.name};};
export const checkGoal=()=>{const g=GOALS[S.goal];if(g&&(S.stat[g[1]]||0)>=g[2]){S.goal++;S.gold+=40;return g[0];}return null;};
export const nextDay=late=>{
 const note=[];count('sleep');
 for(const k in S.grid){const o=S.grid[k];if(o.t!=='soil')continue;if(o.k&&o.wet)o.age=Math.min(CROPS[o.k].d,o.age+1);o.wet=false;}
 S.day++;if(S.day>DAYS){S.day=1;S.season=(S.season+1)%3;if(!S.season)S.year++;S.fiesta=false;note.push(SEASONS[S.season]+' has begun.');
  let dead=0;for(const k in S.grid){const o=S.grid[k];if(o.k&&!CROPS[o.k].in.includes(S.season)){S.grid[k]={t:'weed'};dead++;}}if(dead)note.push(dead+' plants withered in the new season.');}
 S.rain=!isFiesta()&&rnd()<[.12,.05,.5][S.season];
 for(const k in S.grid){const o=S.grid[k];if(o.t==='patubig'){const[x,y]=k.split(',').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const q=S.grid[(x+a)+','+(y+b)];if(q&&q.t==='soil')q.wet=true;}}if(S.rain&&o.t==='soil')o.wet=true;}
 if(S.rain)note.push('It is raining. Your crops are watered.');
 let eggs=0;if(S.fed)for(let i=0;i<S.hens;i++){for(let t=0;t<12;t++){const k=(11+Math.floor(rnd()*7))+','+(rnd()<.5?6:7);if(!S.grid[k]&&!MAPS.farm.solid.has(k)){S.grid[k]={t:'egg'};eggs++;break;}}}
 if(eggs)note.push(eggs+(eggs>1?' eggs are':' egg is')+' waiting by the coop.');
 if(S.petted){S.milk=true;note.push('The kalabaw has milk.');}
 for(let i=0;i<3;i++){const x=4+Math.floor(rnd()*22),y=10+Math.floor(rnd()*10);if(!S.grid[x+','+y])S.grid[x+','+y]={t:'weed'};}
 S.fed=S.petted=S.rest=false;S.trees={};S.min=360;S.en=late?60:100;
 if(late)note.unshift('You fell asleep outside and woke up tired.');if(isFiesta())note.push('Fiesta today! Bring a dish to the long table by the road.');
 return note;};
const good=s=>s&&s.v===1&&s.grid&&s.inv&&s.stat&&Number.isFinite(s.day)&&Number.isFinite(s.gold)&&MAPS[s.map];
let store=null;try{store=globalThis.localStorage;}catch(e){}
export const save=()=>{if(!S)return false;try{store.setItem(KEY,JSON.stringify(S));return true;}catch(e){return false;}};
export const load=()=>{try{const s=JSON.parse(store.getItem(KEY));if(good(s)){S=s;return true;}}catch(e){}return false;};
export const code=()=>'BNL1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
export const fromCode=t=>{try{t=t.trim();if(!t.startsWith('BNL1.'))return false;const s=JSON.parse(decodeURIComponent(escape(atob(t.slice(5)))));if(!good(s))return false;S=s;save();return true;}catch(e){return false;}};
