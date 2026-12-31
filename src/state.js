// Rules and saving. No drawing here, so it can be tested on its own.
import{N as BERSYON}from'./bersyon.js';
import{CROPS,ITEMS,DISH,SEASONS,SEASON_SABI,SHELF,GOALS,STAR,WISH,FOLK,TAO,ALAGA,HENS,HUSAY,LUTO,PARAMI,DATING,GRUPO,MAIKLI,TIER}from'./data.js';
import{DAYS,TAON,BUWAN,TAMPOK,DAGDAG,HATING,TIANGGE,LIGA,GAWAAN,KAARAWAN,BIDA,lumangPetsa}from'./petsa.js';
import{PAGANDA,PROYEKTO,HILIG,LIKHA,KULAY,BANGA,ISDA,KUWENTO,PALAMUTI,ARAW_TINDA,PALMAX,BAKMAX,bakod,KATULONG,saan}from'./pangarap.js';
import{W,BRING,JOB,LESSON,ASK,NUM,NUMW,NUME,USAP,BILANG,PABAON,NILALANG,KUMUSTA}from'./lang.js';
import{MAPS,FRUIT,itakdaDaan,ilatag,itakda,loteRect,lumangLote,saLote,PRESYO,LW,LH,INAAYOS}from'./maps.js';
import{CLASSIC,SUIT,goodLook}from'./anyo.js';
import{ARALIN,SAKIT}from'./aralin.js';
import{umaga as umagaKainan,benta as kainanBenta,nagtanong,natupad}from'./kainan.js';
const KEY='bukid-ni-lola-1';
export let S=null;
// while you visit a friend, S is a copy of their farm and your own waits in HOME. Nothing is saved until you are back
let HOME=null;
export const ako=()=>HOME||S;
export const visiting=()=>HOME&&S.dalaw;
export const rng={f:Math.random};
const rnd=()=>rng.f(),N=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5;return s-Math.floor(s);};
export const COST={cut:1,chop:4,break:4,dig:2,plant:1,water:1,daan:2};
// fields added after the first release; old farms get them when they load
const fresh=()=>({pabaon:'',pabaonN:0,lutoin:[],bayan2:1,bilin:[],handaan:0,hingi:[],kain:{b:0,pangalan:'',araw:0,menu:[null,null,null],kita:0,d:-1,n:0,sold:0,pila:[],mali:0,tanghali:0},aral:{u:0,p:0},aral3:{luma:0,g:{}},iskolar:{n:0,m:'',hintay:null,sulat:[],bago:0},hanay:1,v100:1,puno:[],putol:[],punla:{},lawa:[],pondo:[],sakit:'',suri:-99,sine:0,tinda:{b:0,slot:[null,null,null],tin:0,d:-1,n:0,sold:0,st:[],ds:{}},lupaKulang:-1,max:100,trained:false,guest:[],served:false,called:false,hearts:{},told:{},soldToday:{},pig:'',bond:0,kfed:false,plowed:0,intro:false,lang:-1,words:{},utos:null,utosDay:0,lesson:{},lessonDay:{},mkt:{},tawad:{},gave:{},met:{},dasal:false,pets:{},isda:[0,0],presoDay:0,sungkaDay:0,seen:0,me:null,suit:'',suits:{},asked:false,alam:{},hilo:0,lastGuest:0,bukas:[],luto:{},timpla:{},husay:{},swipe:false,yaman:[0,0],
 gawa:0,proy:{},kwento:{},banga:[null,null,null],baul:{},ulan:null,darating:null,likha:{},likhaDay:0,liga:[0,0],larongLiga:0,salo:null,listahan:[0,0],
 daan:{},asoDito:null,damitBago:{},bagong:0,ufo:0,iskoBato:0,nagawa:{},laktaw:{},una:'',tabi:{},upa:{},buwanan:{},palamuti:[],gamit:{},palPili:'',ipatayo:0,yari:{},iskoKilala:0,sindi:0,hilingDay:-1,hilingN:0,usap:{},usapDay:{},gubat:{},ligaw:{},ligawDay:{},gabiKita:0,gabiN:0,gabiNgayon:{d:-1,lv:0},tabla:null,alon:{kulay:0,araw:0},dagat:{},gabay:0,salubong:0,unangAraw:0,ngalan:-1,malaki:false,tanda:false,maikli:false,bukid:0,buwan:0,lipat:0,balita:[],bago:0,lupa:[{k:0},{k:0},{k:0}],tulongLupa:{},tulong:null,dala:{},pasa:{}});
// farms from before the Tagalog story skip the arrival and only choose how much Tagalog to use
// before round 12 the cookbook opened faster. Whatever was open then stays open, and past cooking counts as practice
const DATI={sinangag:0,adobo:0,tinola:1,torta:1,sinigang:2,paksiw:2,halohalo:3,karekare:4,lechon:5};
export const REGALO100=150;
// nights a fed sheep needs to grow her wool back
export const LANA=2;
const goodDito=q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite);
// version 125: g = how much milk or wool waits on her, w = nights her wool has grown. Only the goat and the sheep have them, and a broken value is dropped
const ayosAni=o=>{if(!o.pets||typeof o.pets!=='object'||Array.isArray(o.pets)){o.pets={};return;}for(const k in ALAGA)if(k in o.pets&&(!o.pets[k]||typeof o.pets[k]!=='object'))delete o.pets[k];for(const k in ALAGA){const p=o.pets[k];if(!p||!ALAGA[k].ani)continue;if(!(Number.isFinite(p.b)&&p.b>=0&&p.b<=10))p.b=0;if('g'in p&&![1,2].includes(p.g))delete p.g;if('w'in p&&!(Number.isInteger(p.w)&&p.w>0&&p.w<LANA))delete p.w;}};
const upgrade=s=>{if(!s.bayan2&&s.map==='bayan')s={...s,x:MAPS.bayan.start[0],y:MAPS.bayan.start[1]};const o={...fresh(),intro:s.intro===undefined,...s,bayan2:1,hanay:s.hanay?1:0,v100:1,...(s.v100||BERSYON>=REGALO100?{}:{gamit:{...s.gamit,ginto:(s.gamit?.ginto|0)+1},v100msg:1})}, // version 100: a farm from before gets the golden carabao once, until version 150
 b=Object.keys(o.best||(o.best={}));if(!Array.isArray(o.lutoin))o.lutoin=[];
 // before version 65 one switch (mute) turned off music and sound effects together
 if(o.mute)o.walaMusika=o.walaEpekto=true;delete o.mute;
 if(!s.bukas){o.bukas=Object.keys(DATI).filter(k=>b.length>=DATI[k]);for(const k of b)o.luto[k]=Math.max(1,Math.min(9,Math.floor((o.stat.cook||0)/b.length)));}
 // fish caught before there was a book count as found
 if(!s.baul&&o.stat.isda){o.baul.tilapia=1;if(o.inv.hito)o.baul.hito=1;o.stat.uri=Object.keys(o.baul).length;}
 // before version 17 the list went in one line, so the first S.goal of it are done
 if(!s.nagawa)for(const k of DATING.slice(0,o.goal||0))o.nagawa[k]=1;
 // before version 18 a season had 10 days. The season stays, and lipat keeps every day already counted right
 if(s.buwan===undefined){const was=(s.year-1)*30+s.season*10+s.day,[b,d]=lumangPetsa(s.season,s.day);Object.assign(o,{buwan:b,day:d,lipat:was-((s.year-1)*TAON+b*DAYS+d),ulan:null,darating:null,fiesta:false});}
 // before version 45 the player chose how wild the night was. Having chosen means they already met the creatures
 if(s.antasGabi!==undefined){if(s.antasGabi>=0)o.gabiKita=1;delete o.antasGabi;}
 // version 121: clothes a farm had already earned before the wardrobe began to announce them stay quiet
 if(!s.damitBago||typeof s.damitBago!=='object'){o.damitBago={};o.suits={...o.suits};for(const k in SUIT)try{if(SUIT[k].have(o)>=SUIT[k].of)o.suits[k]=1;}catch(e){}}
 if(!goodDito(o.asoDito))o.asoDito=null;
 ayosAni(o);
 // before version 123 a unit had one class. What was finished stays finished: classes 2 and 3 of those units (up to luma) are extra, never in the way
 if(!s.aral3||typeof s.aral3!=='object'||!s.aral3.g||typeof s.aral3.g!=='object')o.aral3={luma:o.aral?.u|0,g:{}};
 // a new tree grows on 1,12: nobody should load the game inside it
 if(!o.bukid&&o.map==='farm'&&o.x<38&&o.y>190&&o.y<216)o.x=40;return o;};
// version 130: things only a newer version knows (or that no version knows) would stop this one. They wait in S.sobra and come back when the game knows them
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export const kilalaItem=k=>{if(typeof k!=='string')return false;if(k.startsWith('d_')){const m=/^d_([a-z]+)_([1-3])(?:_([1-9]))?$/.exec(k);return!!m&&own(DISH,m[1])&&(!m[3]||!!DISH[m[1]].tw?.[m[3]-1]);}const c=k.startsWith('s_')?k.slice(2):k;return own(ITEMS,c)&&(c===k||own(CROPS,c));};
const bilang=n=>Number.isFinite(n),ayosBago=o=>{const a=o.sobra||{},b={inv:{...a.inv},gamit:{...a.gamit},pal:[...(a.pal||[])],grid:{...a.grid}},alam=q=>Array.isArray(q)&&own(PALAMUTI,q[0])&&bilang(q[1])&&bilang(q[2]);
 for(const k in b.inv)if(kilalaItem(k)){o.inv[k]=(o.inv[k]||0)+b.inv[k];delete b.inv[k];}
 for(const k in o.inv)if(!bilang(o.inv[k]))delete o.inv[k];else if(!kilalaItem(k)){b.inv[k]=(b.inv[k]||0)+o.inv[k];delete o.inv[k];}
 if(!o.gamit||typeof o.gamit!=='object')o.gamit={};for(const k in b.gamit)if(own(PALAMUTI,k)){o.gamit[k]=(o.gamit[k]|0)+b.gamit[k];delete b.gamit[k];}
 for(const k in o.gamit)if(!own(PALAMUTI,k)){b.gamit[k]=(b.gamit[k]|0)+(o.gamit[k]|0);delete o.gamit[k];}
 b.pal=b.pal.filter(q=>{if(!alam(q))return true;o.gamit[q[0]]=(o.gamit[q[0]]|0)+1;return false;});
 if(!Array.isArray(o.palamuti))o.palamuti=[];if(!o.palamuti.every(alam)){b.pal.push(...o.palamuti.filter(q=>!alam(q)));o.palamuti=o.palamuti.filter(alam);}
 for(const k in b.grid)if(own(CROPS,b.grid[k]?.k)){if(o.grid[k]?.t==='soil'&&!o.grid[k].k)o.grid[k]=b.grid[k];delete b.grid[k];}
 for(const k in o.grid){const q=o.grid[k];if(!q||typeof q!=='object')delete o.grid[k];else if(q.k&&!own(CROPS,q.k)){b.grid[k]=q;o.grid[k]={t:'soil'};}}
 if(o.tinda){if(!bilang(o.tinda.tin))o.tinda.tin=0;if(Array.isArray(o.tinda.slot))o.tinda.slot=o.tinda.slot.map(q=>q&&!kilalaItem(q[0])?null:q);}
 if(!bilang(o.min))o.min=360;if(!bilang(o.max))o.max=100;if(!bilang(o.en))o.en=o.max;for(const k in o.stat)if(!bilang(o.stat[k]))o.stat[k]=0;
 if(['inv','gamit','grid'].some(k=>Object.keys(b[k]).length)||b.pal.length)o.sobra=b;else delete o.sobra;return o;};
// what stands on a farm nobody has worked on yet. It is always the same for the same farm
const unangGrid=()=>{
 const g={},F=MAPS.farm;if(F.simula)simula(g,F);else{
 for(let i=0;i<3;i++)g[(5+i)+',10']={t:'soil',k:'kangkong',age:2};for(let i=0;i<4;i++)g[(9+i)+',10']={t:'soil'};
 for(let y=10;y<20;y++)for(let x=4;x<26;x++){const k=x+','+y,r=N(x+3,y+9);if(g[k]||(x<14&&y<14))continue;if(r<.2)g[k]={t:'weed'};else if(r<.29)g[k]={t:'rock'};else if(r<.36)g[k]={t:'stump'};}}
 return g;};
const make=(bukid=0)=>{
 ilatag(bukid);const F=MAPS.farm;
 return{v:1,id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),name:'',day:1,season:0,year:1,min:360,gold:300,en:100,inv:{s_kamatis:4,s_kangkong:4,s_bawang:3,palay:2,bawang:1,darak:3},seed:'kamatis',grid:unangGrid(),hens:2,love:0,fed:false,petted:false,milk:false,rest:false,trees:{},rain:false,best:{},stat:{},goal:0,fiesta:false,ribbons:[],map:'farm',x:F.start[0],y:F.start[1],lola:0,walaMusika:false,walaEpekto:false,...fresh(),bukid:F.n};};
// a new farm: 3 ripe kangkong and 4 dug tiles in the row closest to the house, and wild things further away
const simula=(g,F)=>{const[a,b]=F.simula,n=F.n%89;for(let i=0;i<3;i++)g[(a+1+i)+','+b]={t:'soil',k:'kangkong',age:2};for(let i=0;i<4;i++)g[(a+5+i)+','+b]={t:'soil'};
 for(const[x,y]of F.cells){const k=x+','+y;let r=N(x+3+n,y+9+n*2);if(g[k]||Math.abs(y-b)<3||(x<a+11&&x>=a-3&&Math.abs(y-b)<4))continue;const m=N((x/3|0)+n,(y/3|0)+n*3)<.5?1.7:.3;r/=m;if(r<.2)g[k]={t:'weed'};else if(r<.29)g[k]={t:'rock'};else if(r<.36)g[k]={t:'stump'};}};
export const newGame=bukid=>{S=make(bukid);Object.assign(S,{bagong:1,ufo:1,pabaon:arawTotoo()});aklatAyos(S);ayosLupa();return S;};
// ---- paths, version 64. S.daan['x,y'] = 'l' a dirt path (lakas), 'b' stepping stones (bato from your bayong, version 121)
export const ayosDaan=()=>{if(!S.daan||typeof S.daan!=='object')S.daan={};itakdaDaan(S.daan,S.bagong);
 // version 121: a stone path is laid straight from your bato. Pieces Mang Isko made before turn back into the one bato each of them cost
 if((S.gamit?.batong|0)>0)add('bato',S.gamit.batong|0);if(S.gamit&&'batong'in S.gamit){const{batong:_,...g}=S.gamit;S.gamit=g;}
 // the jeep stop moved: whatever stood where it now waits goes into your bayong
 const F=MAPS.farm;if(!F.dyip&&!F.inilipat&&!F.pisaraDito)return;const ts=new Set([...(F.dyip?.tiles||[]),...(F.inilipat||[]),...(F.pisaraDito?[F.pisaraDito]:[])]);/* version 135: and where the notice board moved */ // version 85: the same where Aling Nena's stall moved
 if(S.palamuti?.some(q=>lapag(...q).some(k=>ts.has(k))))S.palamuti=S.palamuti.filter(q=>{const on=lapag(...q).some(k=>ts.has(k));if(on)S.gamit={...S.gamit,[q[0]]:(S.gamit?.[q[0]]|0)+1};return!on;});
 for(const k of ts){if(S.daan[k]==='b'||S.daan[k]==='d')add('bato');delete S.daan[k];const o=S.grid[k];if(o){if(o.t==='egg')add('itlog');delete S.grid[k];}}};
export const daanDito=(x,y)=>{const q=S.daan?.[x+','+y];return q==='l'||q==='b'?q:q==='d'?'b':'';};
// a ready-made road still in place. Clearing one leaves 'x' in S.daan; a dirt path laid there brings it back
export const handaDito=(x,y)=>MAPS.farm.handa(x,y)&&!S.daan?.[x+','+y];
export const bilis=(x,y)=>MAPS.farm.ground(x,y)==='s'||daanDito(x,y)?1.3:1;
// where a path can go: open ground, never the field, water, a tree, a building or a decoration
export const daanPuwede=(x,y)=>{const k=x+','+y,F=MAPS.farm;return x>=0&&y>=3&&x<F.w&&y<F.h&&F.ground(x,y)==='g'&&!F.field(x,y)&&!F.solid.has(k)&&!tindaDito(k)&&!daanDito(x,y)&&!S.grid[k]&&naroon(x,y)<0&&!(S.gawa<1&&F.tayo[0].includes(k))&&balonAt().join()!==k;};
export const WALANG_BATO='No bato (stone) left. Break rocks on your farm with the Itak, or pick some up in the gubat.';
export const daanLagay=(x,y,k)=>{if(!daanPuwede(x,y))return'A path goes on open grass.';
 if(k==='b'){if(!has('bato'))return WALANG_BATO;add('bato',-1);}else{if(S.en<COST.daan)return'You are too tired. Eat or sleep first.';S.en-=COST.daan;}
 S.daan={...S.daan,[x+','+y]:k};itakdaDaan(S.daan,S.bagong);S.stat.daan=(S.stat.daan||0)+1;return'';};
// version 126: a stone goes straight onto a dirt path or a ready-made road (it used to clear the road to grass first) and keeps what is under it.
// S.daan: 'l' dirt path, 'b' stone on the ground as it is, 'd' stone on a dirt path you laid, 'x' a ready-made road you cleared
export const batoSaLupa=(x,y)=>{const k=x+','+y,q=daanDito(x,y);if(q!=='l'&&!handaDito(x,y))return null;if(naroon(x,y)>=0)return'Your '+PALAMUTI[S.palamuti[naroon(x,y)][0]].n.toLowerCase()+' stands there. Put it away first.';if(!has('bato'))return WALANG_BATO;add('bato',-1);S.daan={...S.daan,[k]:q==='l'?'d':'b'};itakdaDaan(S.daan,S.bagong);S.stat.daan=(S.stat.daan||0)+1;return'';};
// only what you laid comes up. Stones go back in the bayong; the lakas of a dirt path was spent
export const daanAlis=(x,y)=>{const k=x+','+y,q=daanDito(x,y),h=MAPS.farm.handa(x,y);if(!q&&!handaDito(x,y)||naroon(x,y)>=0)return'';if(S.daan[k]==='d'){S.daan={...S.daan,[k]:'l'};itakdaDaan(S.daan,S.bagong);add('bato');return'b';}const{[k]:_,...d}=S.daan;if(h&&q!=='b')d[k]='x';S.daan=d;itakdaDaan(d,S.bagong);if(q==='b')add('bato');return q||'s';};
// roll another farm. version 133: a new player gets a farm right away and may roll another one that first day, until the
// first work on the land, so nothing is ever lost. What you carry, the task and the day stay, and what you picked stays picked
const walangGawa=()=>{const g=unangGrid(),a=Object.keys(g);return a.length===Object.keys(S.grid).length&&a.every(k=>{const o=S.grid[k];return o&&o.t===g[k].t&&o.k===g[k].k&&!o.wet;})
 &&!Object.keys(S.trees).length&&!Object.keys(S.daan).length&&!S.palamuti.length&&!S.puno.length&&!S.putol.length&&!S.lawa.length&&!S.gawa&&!S.ipatayo&&!S.tinda.b&&S.lupa.every(q=>!q.k)&&!['dig','plant','water','clear','hukay','lipat','tabas'].some(k=>S.stat[k]);};
export const puwedeIba=()=>!S.dalaw&&['farm','house','taas'].includes(S.map)&&(!S.intro||S.unangAraw===today())&&walangGawa();
export const ibangBukid=n=>{if(!puwedeIba())return false;const dati=Object.values(S.grid).filter(o=>o.k);ilatag(n);const F=MAPS.farm;Object.assign(S,{bukid:F.n,grid:unangGrid(),x:F.start[0],y:F.start[1],asoDito:null});Object.values(S.grid).filter(o=>o.k).forEach((o,i)=>{if(dati[i])o.age=dati[i].age;});ayosLupa();return true;};
export const visit=f=>{if(!HOME)HOME=S;S={...make(f.bukid),id:f.id,name:f.name,me:f.me,suit:f.suit,season:f.season,buwan:f.buwan,day:f.day,hens:f.hens,bond:f.bond,grid:{...f.grid},lupa:(f.lupa||[]).length===3?f.lupa.map(q=>({k:q.k,puno:q.puno,araw:-99,m:q.m,isda:q.k===4?{k:'tilapia',n:6,g:1,f:0}:null})):fresh().lupa,gawa:f.gawa||0,tinda:{...fresh().tinda,b:Array.isArray(f.tinda)?2:0},puno:(f.puno||[]).map(q=>[...q,-99]),putol:f.putol||[],lawa:(f.lawa||[]).map(([x,y,a])=>({x,y,a,isda:{k:'tilapia',n:6,g:1,f:0}})),puwesto:f.puwesto||null,pets:f.pets,inv:{},gold:0,min:600,goal:999,intro:true,asked:true,palamuti:f.palamuti||[],daan:f.daan||{},bagong:f.bagong|0,ufo:1,malaki:HOME.malaki,tanda:HOME.tanda,maikli:HOME.maikli,walaMusika:HOME.walaMusika,walaEpekto:HOME.walaEpekto,dalaw:f};ayosLupa();S.lupa.forEach((q,i)=>{if(q.k!==1)return;if(f.hanay){for(const c of sakop(i)){const o=f.hanay[c.join()];if(o&&(o.t!=='soil'||MAPS.farm.field(...c)))S.grid[c.join()]={...o};}}else if(q.m===2){for(const c of sakop(i))if(MAPS.farm.field(...c))S.grid[c.join()]={t:'soil'};}else for(const[t,x,y]of ligawLote(i))S.grid[x+','+y]={t};});if(S.gawa>2)kama();};
export const uwi=()=>{if(HOME){S=HOME;HOME=null;ilatag(S.bukid);ayosLupa();}};
export const add=(k,n=1)=>{if(n>0&&S.aklat&&SA_AKLAT.has(k))S.aklat.nakita[k]=1;S.inv[k]=(S.inv[k]||0)+n;if(S.inv[k]<=0)delete S.inv[k];};
export const has=(k,n=1)=>(S.inv[k]||0)>=n;
export const count=(k,n=1)=>{S.stat[k]=(S.stat[k]||0)+n;};
// an item id may be a crop, a seed (s_kamatis) or a cooked dish (d_sinigang_3)
export const info=k=>{if(k.startsWith('s_')){const c=k.slice(2);return{name:ITEMS[c][0]+' seeds',p:Math.floor(CROPS[c].seed/2),e:0,seed:c};}
 if(k.startsWith('d_')){const[,id,s,t]=k.split('_'),d=DISH[id],w=t&&d.tw[t-1];return{name:w?w[0]:d.n,p:Math.round(d.p*STAR[s]*(w?1.25:1)),e:Math.round(d.e*STAR[s]),dish:id,stars:+s,mine:!!w,pl:id+(w?'_'+t:'')};}
 const i=ITEMS[k];return{name:i[0],p:i[1],e:i[2]};};
// ---- the big day of each month. mesaOn = the long table is out on that date
const mesaOn=(b,d)=>!!TAMPOK[b].mesa&&TAMPOK[b].d===d;
export const tampok=()=>TAMPOK[S.buwan].d===S.day?TAMPOK[S.buwan].k:'';
export const isFiesta=()=>mesaOn(S.buwan,S.day);
// ---- version 154: Flores de Mayo and Bagong Taon. A missed one costs nothing, and comes back next year. S.flores and S.talon remember the year
export const flores=(b=S.buwan,d=S.day)=>b===4&&d===5;
export const bisperas=(b=S.buwan,d=S.day)=>b===11&&d===7;
export const unangEnero=()=>S.buwan===0&&S.day===1&&S.year>1; // a new farm's very first day is not a New Year
export const bagongTaon=()=>unangEnero()||bisperas()&&S.min>=HATING;
export const bagongAraw=()=>unangEnero()||bisperas();           // the town and the tables are dressed all day
export const mayMesa=()=>isFiesta()||unangEnero();
export const pistahan=()=>flores()||bagongAraw(); // the plaza is dressed: the movie screen comes down for the day
const taonNa=()=>bisperas()?S.year+1:S.year;
export const talonNa=()=>(S.talon||0)>=taonNa();
export const talon=()=>{if(!bagongTaon()||talonNa())return null;S.talon=taonNa();add('d_biko_3');S.gold+=50;const was=S.en;S.en=Math.min(S.max,S.en+30);count('talon');return{piso:50,gamit:{d_biko_3:1},lakas:Math.round(S.en-was)};};
export const floresNa=()=>S.flores===S.year;
export const alay=()=>{if(!flores()||floresNa())return null;S.flores=S.year;const was=S.en;S.en=Math.min(S.max,S.en+30);S.gamit.paso=(S.gamit.paso||0)+1;count('flores');return{lakas:Math.round(S.en-was),iba:[['bulaklak','+1 paso (flower pot) for your farm']]};};
// the next time the long table is out: how many days from now, and which day it is
export const susunodMesa=()=>{for(let i=0;i<TAON;i++){const[b,d]=petsa(today()+i);if(mesaOn(b,d))return{...TAMPOK[b],n:i,b,d};}};
// the place itself, without what has grown or been dug on it
export const solidAt=(map,x,y)=>{const M=MAPS[map];return x<0||y<3||x>=M.w||y>=M.h||M.ground(x,y)==='w'||M.solid.has(x+','+y);};
// version 152: does this building stand, with no inside yet? The library and the kainan only count once they are built
export const inaayos=id=>!!INAAYOS[id]&&(id!=='aklatan'||mayPondo('aklatan'))&&(id!=='kainan'||S.kain?.b>2);
// things you built, and the school garden, stand in the way too
const tayo=(map,x,y)=>map==='farm'?(S.gawa>0&&MAPS.farm.tayo[0].includes(x+','+y))||(S.gawa>1&&balonAt().join()===x+','+y):(map==='bayan'&&(mayPondo('silungan')&&y===17&&x>3&&x<7||mayPondo('sorbetes')&&y===27&&(x===16||x===17)||mayPondo('aklatan')&&x>15&&x<20&&y>32&&y<36||tapos('esk')&&x>0&&x<4&&y>8&&y<12||S.kain?.b>1&&x>4&&x<11&&y>32&&y<35));
export const solid=(map,x,y)=>{const M=MAPS[map],k=x+','+y;if(tayo(map,x,y)||(map==='farm'&&(harang().has(k)||tindaDito(k))))return true;if(M.inside)return!M.inside(x,y)||M.solid.has(k)||!!M.gubat&&hadlang(M,k);
 if(x<0||y<3||x>=M.w||y>=M.h||M.ground(x,y)==='w'||M.solid.has(k)||(mayMesa()&&MAPS.farm.mesa.includes(k)))return true;const o=S.grid[k];return!!o&&(o.t==='rock'||o.t==='stump');};
// ---- the gubat. n = how many you get, c = the lakas it takes, g = nights until it grows back
export const BAGAY={kahoy:{n:2,c:4,g:2,kind:'chop'},bato:{n:2,c:4,g:2,kind:'break'},kawayan:{n:2,c:3,g:2,kind:'cut'},kabute:{n:1,c:1,g:1},pulot:{n:1,c:2,g:3}};
// mushrooms come up in a different place every day
export const naryan=i=>{const q=MAPS.gubat.things[i];return!!q&&(S.gubat[i]||0)<=today()&&(q[0]!=='kabute'||N(today()*3+i,(S.bukid||0)%97+5)<.6);};
const hadlang=(M,k)=>{const i=M.nasa.get(k);return i!==undefined&&M.things[i][0]!=='kabute'&&naryan(i);};
export const bayadLakas=k=>BAGAY[k].kind&&antas('itak')?BAGAY[k].c/2:BAGAY[k].c;
export const pitasin=i=>{if(!naryan(i))return{};const k=MAPS.gubat.things[i][0],b=BAGAY[k],c=bayadLakas(k);if(S.en<c)return{msg:'Not enough lakas. Eat something, or go home and sleep.'};
 S.en-=c;S.gubat[i]=today()+b.g;const n=b.n*(b.kind&&antas('itak')>2?2:1);add(k,n);count('tipon');if(b.kind)count('clear');if(k==='kahoy'){if(S.tabla?.[0]!==today())S.tabla=[today(),0];S.tabla[1]+=n;}return{item:k,n};};
// ---- wild animals. ligaw[k] = how many times you have met it
const ARAW_H=['unggoy','usa','kalaw','palaka','bayawak'],GABI_H=['tarsier','kuwago','paniki'];
// ---- ang aklat ng bukid (version 146): one book of everything. [tab, its name, [[heading, English, kind, keys]]]
// kinds: i = a thing for the bayong, h = an animal of the farm, l = a wild animal, n = a creature of the night, u = a dish. An entry is kind:key
const PRUTAS=['niyog','mangga','sampalok','papaya','malunggay','kalamansi'];
export const AKLAT=[['ani','Ani: harvest',[['Mga tanim','crops','i',Object.keys(CROPS)],['Mga prutas','fruit','i',PRUTAS]]],
 ['isda','Isda: fish',[['Mga isda','fish','i',Object.keys(ISDA)],['Sa dagat','from the sea','i',['kabibe']]]],
 ['hayop','Hayop: animals',[['Sa bukid','on the farm','h',['manok','kalabaw',...Object.keys(ALAGA)]],['Sa gubat','in the forest','l',[...ARAW_H,...GABI_H]],['Sa gabi','at night','n',Object.keys(NILALANG)]]],
 ['ulam','Ulam: dishes',TIER.map(q=>[q.n,q.e,'u',Object.keys(DISH).filter(k=>DISH[k].after===q.at)])]];
const SA_AKLAT=new Set(AKLAT.flatMap(q=>q[2]).filter(q=>q[2]==='i').flatMap(q=>q[3]));
export const aklatLahat=()=>AKLAT.flatMap(q=>q[2].flatMap(z=>z[3].map(k=>z[2]+':'+k)));
// a farm from before version 146 gets credit for what it shows it once had: what is in the bayong, what it sold at the market or brought home,
// and what went into the dishes it cooked. Fish, dishes, animals and wild animals are read from the records the farm always kept
const aklatMula=o=>{const n={},put=k=>{if(SA_AKLAT.has(k))n[k]=1;};for(const m of[o.inv,o.mkt,o.dala])for(const k in m||{})if(m[k]>0)put(k);for(const d in o.best||{})for(const k in DISH[d]?.need||{})put(k);return{nakita:n,alam:{}};};
const aklatAyos=o=>{const a=o.aklat,ok=q=>q&&typeof q==='object'&&!Array.isArray(q);if(!ok(a)||!ok(a.nakita)||!ok(a.alam))o.aklat=aklatMula(o);return o;};
// found: its picture is drawn. Known: you named it in the book, or its word is ripe in the Kwaderno
const aklatSalita=id=>id[0]==='u'||id[0]==='n'?'':id.slice(2);
export const aklatNakita=id=>{const c=id[0],k=id.slice(2);return c==='i'?!!(S.aklat?.nakita[k]||S.baul[k]):c==='u'?!!S.best[k]:c==='l'?kilala(k):c==='n'?!!S.gabiKita:k==='manok'?S.hens>0:k==='kalabaw'?true:!!S.pets[k];};
export const aklatAlam=id=>aklatNakita(id)&&!!(S.aklat?.alam[id]||isRipe(aklatSalita(id)));
export const aklatPangalanan=id=>{if(!S.aklat||!aklatLahat().includes(id)||!aklatNakita(id))return false;S.aklat.alam[id]=1;const k=aklatSalita(id);if(W[k])use([k]);count('aklat');return true;};
export const GABI=1080,gabiNa=()=>S.min>=GABI,kilala=k=>!!S.ligaw[k],kilalaLahat=()=>[...ARAW_H,...GABI_H].filter(kilala).length;
// who is out now, and where: [animal, x, y]. One you have not met is always somewhere, so there is always something to find
export const mgaLigaw=()=>{const t=today(),l=gabiNa()?GABI_H:ARAW_H,bago=l.filter(k=>!kilala(k)),una=bago.length?bago[t%bago.length]:l[t%l.length];return l.filter((k,i)=>k===una||N(t,i+l.length)<.66).map((k,i)=>[k,...MAPS.gubat.hayop[k][(t+i)%2]]);};
export const regaloNgayon=k=>S.ligawDay[k]===today();
export const REGALO={unggoy:['mangga',1],usa:['kabute',2],kalaw:['papaya',1],palaka:['kangkong',2],bayawak:['itlog',1],tarsier:['pulot',1],kuwago:['kahoy',3],paniki:['sampalok',2]};
// you named it right: the first time it goes in your book, later it shows you where something good is, once a day
export const nakilala=k=>{const una=!kilala(k),r=regaloNgayon(k)?null:REGALO[k];S.ligaw[k]=(S.ligaw[k]||0)+1;S.ligawDay[k]=today();if(una)count('ligaw');else if(r)add(...r);return{una,r:una?null:r,lahat:una&&kilalaLahat()===8};};
// a friendly day animal you already know may come to the farm, from 7 in the morning to 5 in the afternoon. It never touches the plants or the hens
export const bisitaLigaw=()=>{const l=ARAW_H.filter(kilala),t=today();return S.dalaw||!l.length||S.min<420||S.min>=1020||N(t,71)>.62?'':l[Math.floor(N(t,37)*l.length)];};
// it stands on open grass, a short walk from your door
export const tayoLigaw=()=>{const F=MAPS.farm,[a,b]=F.pinto,o=[];for(let y=4;y<F.h-1;y++)for(let x=1;x<F.w-1;x++){const d=Math.abs(x-a)+Math.abs(y-b);if(d<4||d>13||!lupa(x,y)||naroon(x,y)>=0||!TABI.some(([p,q])=>!solid('farm',x+p,y+q)))continue;if(F.trees.some(t=>Math.abs(t[1]-x)<2&&t[2]>=y&&t[2]<y+4))continue;o.push([x,y]);}return o.length?o[Math.floor(N(today(),53)*o.length)]:null;};
// ---- the night. 0 = no creatures, 1 = just right, 2 = brave. They stay in the gubat
// how wild tonight is in the gubat: 0 quiet, 1 one or two at a time, 2 more and faster.
// Rolled by chance the first time it is needed in a night, then the same all night.
// The first nights are gentle (never wild). The numbers are where each level stops: quiet below the first.
export const TSANSA_GABI={una:3,baguhan:[.35,1,1],lagi:[.2,.8,1]};
export const antasGabi=()=>{if(!gabiNa())return 0;const d=today();if(!S.gabiNgayon||S.gabiNgayon.d!==d){const n=S.gabiN||0,c=n<TSANSA_GABI.una?TSANSA_GABI.baguhan:TSANSA_GABI.lagi,r=rng.f();S.gabiN=n+1;S.gabiNgayon={d,lv:c.findIndex(p=>r<p)};}return S.gabiNgayon.lv;};
// they caught you: only lakas, and at the end half of the wood you picked today
export const nasaktan=n=>{S.en=Math.max(0,S.en-n);return S.en<1;};
export const nahulog=()=>{const n=S.tabla?.[0]===today()?Math.min(S.inv.kahoy||0,S.tabla[1]>>1):0;if(n){add('kahoy',-n);S.tabla[1]=0;}return n;};
// ---- palamuti: [kind, x, y], x and y = the left and lowest tile it stands on
export const lapag=(k,x,y)=>{const p=PALAMUTI[k],o=[];for(let b=0;b<p.h;b++)for(let a=0;a<p.w;a++)o.push((x+a)+','+(y-b));return o;};
let HL=null,HS=new Set();const harang=()=>{if(HL!==S.palamuti){HL=S.palamuti;HS=new Set(HL.filter(q=>!PALAMUTI[q[0]].ok).flatMap(q=>lapag(...q)));}return HS;};
export const lupa=(x,y)=>{const k=x+','+y,F=MAPS.farm;return x>=0&&y>=3&&x<F.w&&y<F.h&&F.ground(x,y)==='g'&&!S?.daan?.[k]&&!F.field(x,y)&&!F.solid.has(k)&&!F.bukas.has(k)&&!tindaDito(k);};
// version 129: where a decoration may stand: open grass, a dirt road, or a path of dirt or stone you laid. The ground under it stays as it is.
// The field, water, the dike, the jeep's stop and the spots kept open are still no place for it. It does not ask what path lies there, so a friend's link reads the same
export const lapagan=(x,y)=>{const k=x+','+y,F=MAPS.farm;return x>=0&&y>=3&&x<F.w&&y<F.h&&(F.lupaLang(x,y)==='g'||F.handa(x,y))&&!F.field(x,y)&&!F.solid.has(k)&&!F.bukas.has(k)&&!tindaDito(k);};
// where you can walk from the door, on an empty farm or with things standing in the way
const lakad=(no,wala)=>{const F=MAPS.farm,from=F.spots[0].at,seen=new Set([from.join()]),Q=[from];for(const[x,y]of Q)for(const[a,b]of TABI){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||no.has(k)||X<0||Y<3||X>=F.w||Y>=F.h||F.ground(X,Y)==='w'||F.solid.has(k)&&!wala?.has(k))continue;seen.add(k);Q.push([X,Y]);}return seen;};
const TABI=[[0,1],[1,0],[-1,0],[0,-1]],beside=(s,x,y)=>TABI.some(([a,b])=>s.has((x+a)+','+(y+b)));
// everything you could reach on an empty farm must still be in reach, and no open ground may be walled in
// version 159: what is built (tindahan, balon, kusina) counts as a wall too, and what is asked is only whether this new thing cuts off something you can walk to now
const gusaliDito=()=>[...(S.tinda?.b>1?tindaTiles():[]),...(S.gawa>1?[balonAt().slice(0,2).join()]:[]),...(S.gawa>0?MAPS.farm.tayo[0]:[])];
const abot=extra=>{const F=MAPS.farm,na=[...harang(),...gusaliDito()],o=lakad(new Set(na)),no=new Set([...na,...extra]),s=lakad(no);for(const k of o)if(!s.has(k)&&!no.has(k))return false;
 if(S.tinda?.b>1){const{x,y}=tindaAt(),harap=[x+','+(y+2),(x+1)+','+(y+2)];if(harap.some(k=>o.has(k))&&!harap.some(k=>s.has(k)))return false;}
 return[...F.spots.map(q=>q.at),...F.trees.filter(t=>FRUIT[t[0]]).map(t=>[t[1],t[2]])].every(([x,y])=>!beside(o,x,y)||beside(s,x,y));};
// version 162: with someone standing on these tiles, can you still walk everywhere?
export const maiiwan=l=>{const F=MAPS.farm,na=[...harang(),...gusaliDito(),...F.mesa],o=lakad(new Set(na)),s=lakad(new Set([...na,...l]));for(const k of o)if(!s.has(k)&&!l.includes(k))return false;return true;};
export const naroon=(x,y)=>S.palamuti.findIndex(q=>lapag(...q).includes(x+','+y));
// '' when it can stand there, or why not. me = the tile you stand on
export const bakante=(k,x,y,me='')=>{const l=lapag(k,x,y);if(!l.every(t=>lapagan(...t.split(',').map(Number))))return'It needs open grass or a path'+(PALAMUTI[k].w>1?', '+PALAMUTI[k].w+' tiles wide':'')+'.';if(l.some(t=>{const c=t.split(',').map(Number);return naroon(...c)>=0||malaki(...c);}))return'Something already stands there.';if(PALAMUTI[k].ok)return'';if([].concat(me).some(t=>l.includes(t)))return'You are standing there.';return abot(l)?'':'That would block the way.';};
// made by Mang Isko: they wait in the bayong (S.gamit) until you place them with the Palamuti tool
export const gamitList=()=>Object.keys(PALAMUTI).filter(k=>k!=='batong'&&(S.gamit?.[k]|0)>0);
export const mayPalamuti=()=>true; // dirt paths need nothing but lakas, so the tool is always there
export const gawin=(k,n=1)=>{const p=PALAMUTI[k];if(!p||!Number.isInteger(n)||n<1)return'No such thing.';if(p.mat&&!Object.keys(p.mat).every(q=>has(q,p.mat[q]*n)))return p.n+' needs '+halagaNg(p,n)+'. '+(p.mat.lana?'Lana (wool) comes from a tupa, a sheep.':'Find them in the '+saan(p)+'.');
 if(S.gold<p.p*n)return'That is ₱'+(p.p*n).toLocaleString('en')+'. You have ₱'+S.gold.toLocaleString('en')+'.';S.gold-=p.p*n;for(const q in p.mat||{})add(q,-p.mat[q]*n);S.gamit={...S.gamit,[k]:(S.gamit?.[k]|0)+n};count('gumawa',n);return'';};
export const halagaNg=(p,n=1)=>p.mat?Object.keys(p.mat).map(k=>p.mat[k]*n+' '+k).join(', '):'₱'+(p.p*n).toLocaleString('en');
export const ilapag=(k,x,y,me)=>{const p=PALAMUTI[k];if(!p)return'No such thing.';if(k==='batong')return daanLagay(x,y,'b');if((S.gamit?.[k]|0)<1)return'No '+p.n+' left in your bayong. Mang Isko in the bayan makes more.';{const b=bakod(k),n=S.palamuti.filter(q=>bakod(q[0])===b).length;if(n>=(b?BAKMAX:PALMAX))return b?'That is all the fence one farm can hold: '+BAKMAX+' pieces.':'The farm is full. Put something away first.';}const m=bakante(k,x,y,me);if(m)return m;
 S.gamit={...S.gamit,[k]:S.gamit[k]-1};S.palamuti=[...S.palamuti,[k,x,y]];S.stat.palamuti=Math.max(S.stat.palamuti||0,S.palamuti.length);return'';};
// back into the bayong, ready to place again
export const iligpit=i=>{const q=S.palamuti[i];if(!q)return'';S.gamit={...S.gamit,[q[0]]:(S.gamit?.[q[0]]|0)+1};S.palamuti=S.palamuti.filter((_,j)=>j!==i);return q[0];};
// ---- new land. S.lupa[i] = {k: 0 not bought, 1 a field, 3 fruit trees, 4 a fish pond; puno: the six trees; araw: the day they were planted;
// isda: {k: which fish, n: how many, g: how grown (3 is big), f: the day they last ate}}
export const ayosLupa=()=>{if(!Array.isArray(S.lupa)||S.lupa.length!==3||!S.lupa.every(q=>q&&[0,1,3,4].includes(q.k)&&(q.k!==3||Array.isArray(q.puno))))S.lupa=fresh().lupa;if(!S.hanay)lipatHanay();ayosPuno(S.lupa.map(q=>[q.k,...(q.k===3?q.puno:[])]));ayosDaan();};
// version 95: the land was three square pieces, and is three rows now. A save from before moves over once: the pieces you own become the top rows,
// what grew on them goes onto the rows in the same order, and a tree, pond, path or decoration that stood down there comes back to the bayong
const lipatHanay=()=>{const F=MAPS.farm,dati=[];S.hanay=1;if(!S.lupa.some(q=>q.k))return;
 S.lupa.forEach((q,i)=>{const[a,b,c,d]=lumangLote(F,i),l=[];for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const k=x+','+y,o=S.grid[k];if(o){delete S.grid[k];if(q.k===1&&!DUMI.test(o.t))l.push(o);}}if(q.k)dati.push([q,l]);});
 const sa=(x,y)=>y>=F.h0+3&&y<=F.h0+8;
 for(const q of S.puno||[])if(sa(q[1],q[2]))S.punla={...S.punla,[q[0]]:(S.punla?.[q[0]]|0)+1};S.puno=(S.puno||[]).filter(q=>!sa(q[1],q[2]));
 for(const q of S.lawa||[])if(q.y+LH-1>=F.h0+3&&q.isda)add(q.isda.k,q.isda.n);S.lawa=(S.lawa||[]).filter(q=>q.y+LH-1<F.h0+3);
 for(const q of S.palamuti||[])if(lapag(...q).some(k=>sa(...k.split(',').map(Number))))S.gamit={...S.gamit,[q[0]]:(S.gamit?.[q[0]]|0)+1};S.palamuti=(S.palamuti||[]).filter(q=>!lapag(...q).some(k=>sa(...k.split(',').map(Number))));
 for(const k in S.daan||{})if(sa(...k.split(',').map(Number)))delete S.daan[k];for(const k in S.trees||{})if(sa(...k.split(',').map(Number)))delete S.trees[k];
 // a whole piece that was a pond or six trees is a plain row now: the fish go to the bayong, the trees come back as seedlings
 for(const[q]of dati){if(q.k===4&&q.isda)add(q.isda.k,q.isda.n);if(q.k===3)for(const t of q.puno||[])S.punla={...S.punla,[t]:(S.punla?.[t]|0)+1};}
 S.lupa=[0,1,2].map(j=>dati[j]?{k:1}:{k:0});
 dati.forEach(([q,l],j)=>{if(q.k!==1)return;const[a,b,c,d]=loteRect(F,j);let n=0;for(let y=b;y<=d&&n<l.length;y++)for(let x=a;x<=c&&n<l.length;x++)S.grid[x+','+y]=l[n++];});};
// version 93: the trees you planted, the trees you cut down and the ponds you placed. Anything that does not fit this farm is dropped
const lawaTiles=q=>{const o=[];for(let j=0;j<LH;j++)for(let i=0;i<LW;i++)o.push((q.x+i)+','+(q.y+j));return o;};
const ayosPuno=lote=>{itakda(lote);const F=MAPS.farm,int=Number.isInteger,t0=new Set(F.trees0.map(t=>t[1]+','+t[2])),putol=[...new Set((Array.isArray(S.putol)?S.putol:[]).filter(k=>t0.has(k)))],cut=new Set(putol);
 const ok=(x,y)=>int(x)&&int(y)&&x>=0&&x<F.w&&y>=3&&y<F.h-1&&F.lupaLang(x,y)==='g'&&(!F.solid.has(x+','+y)||cut.has(x+','+y));
 const lawa=(Array.isArray(S.lawa)?S.lawa:[]).filter(q=>q&&typeof q==='object'&&[1,2,-1,-2].includes(q.a)&&int(q.x)&&int(q.y)&&lawaTiles(q).every(k=>ok(...k.split(',').map(Number)))).slice(0,LAWA.max),basa=new Set(lawa.flatMap(lawaTiles)),seen=new Set();
 const puno=(Array.isArray(S.puno)?S.puno:[]).filter(q=>{if(!Array.isArray(q)||!FRUIT[q[0]]||!ok(q[1],q[2]))return false;const k=q[1]+','+q[2];if(basa.has(k)||seen.has(k))return false;seen.add(k);return true;}).slice(0,PUNO.max);
 S.lawa=lawa;S.puno=puno;S.putol=putol;if(!S.punla||typeof S.punla!=='object')S.punla={};
 const e={puno:puno.map(q=>[q[0],q[1],q[2]]),putol,lawa:lawa.map(q=>[q.x,q.y,q.a])};if(lawa.length||puno.length||putol.length)itakda(lote,e);
 // version 119: the poso (and the tap spot of a moved balon) stand where S.puwesto says. Asked once the trees and ponds are down
 ayosPuwesto();const poso=S.puwesto?.poso,bb=balonAt(),balon=S.puwesto?.balon&&(bb[0]!==3+F.o.B[0]||bb[1]!==9+F.o.B[1])?bb:null;if(poso||balon)itakda(lote,{...e,poso,balon});};
export const posoAt=()=>MAPS.farm.spots.find(q=>q.id==='poso').at;
export const ilanLupa=()=>S.lupa.filter(q=>q.k).length,buongPresyo=()=>PRESYO[Math.min(2,ilanLupa())],
 // the barangay asks less from a friend of the town: 2% less for every heart with Kapitan Rey
 presyoLupa=()=>Math.round(buongPresyo()*(1-.02*Math.min(10,S.hearts.rey||0))/50)*50;
const sakop=i=>{const[a,b,c,d]=loteRect(MAPS.farm,i),o=[];for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)o.push([x,y]);return o;},DUMI=/^(weed|rock|stump)$/;
// what grows wild on a piece: always the same for the same farm
export const ligawLote=i=>sakop(i).map(([x,y])=>{const r=N(x*3+7+i,y*5+MAPS.farm.n%89);return r<.2?['weed',x,y]:r<.31?['rock',x,y]:r<.42?['stump',x,y]:null;}).filter(Boolean);
export const dumi=i=>sakop(i).filter(c=>DUMI.test(S.grid[c.join()]?.t)).length;
// Kapitan Rey sells the rows from the top down, so a row you own is never cut off
export const susunodLupa=()=>S.lupa.findIndex(q=>!q.k);
export const biliLupa=i=>{const q=S.lupa[i],p=presyoLupa();if(!q||q.k)return'This land is already yours.';if(S.gold<p)return'This land costs ₱'+p.toLocaleString('en')+'. You have ₱'+S.gold.toLocaleString('en')+'.';S.gold-=p;S.lupa[i]={k:1};S.lupaKulang=-1;count('lupa');ayosLupa();return'';};
// the goal line while you save for a piece of land: how much more, or that you have enough
export const lupaLayunin=()=>{const i=S.lupaKulang;if(!(i>=0)||!S.lupa?.[i]||S.lupa[i].k)return'';const m=presyoLupa()-S.gold,n=['first','second','third'][i];return m>0?'Goal: ₱'+m.toLocaleString('en')+' more for the '+n+' row of land':'You have enough for the '+n+' row of land. See Kapitan Rey';};
// bayanihan: the neighbors clear it in three hours, for rice and two ulam
export const KAPIT=['rey','dong','tonyo','ben','puring'];
const ulamIlan=()=>ulam().reduce((n,k)=>n+S.inv[k],0);
export const bayanihanKulang=()=>!has('kanin')?'Cook kanin (rice) for them first.':ulamIlan()<2?'Cook 2 ulam for them first. You have '+ulamIlan()+'.':S.min>840?'It is late. Ask them before 2 pm.':'';
export const bayanihan=i=>{const q=S.lupa[i];if(!q||q.k!==1||!dumi(i))return'There is nothing to clear.';const m=bayanihanKulang();if(m)return m;add('kanin',-1);for(let j=0;j<2;j++)add(ulam().sort((a,b)=>info(a).p-info(b).p)[0],-1);
 for(const c of sakop(i)){const k=c.join();if(DUMI.test(S.grid[k]?.t))delete S.grid[k];}for(const w of KAPIT)S.hearts[w]=Math.min(10,(S.hearts[w]||0)+1);pass(180);count('bayanihan');return'';};
// ---- bayanihan the other way: some mornings a neighbor asks you for help. dala = what you bring, may = everyone who is there
export const TULONG={kubo:{who:'ben',may:['ben','dong','tonyo','rey'],oras:3,dala:{kanin:1,ulam:1}},ani:{who:'puring',may:['puring','nena','liza'],oras:2,dala:{kanin:2}},bakod:{who:'rey',may:['rey','andres','dong'],oras:2,dala:{kahoy:3}}};
// not before the 4th day, then every 4 to 6 days, never on the morning of a big feast. The jobs take turns
const tulongUmaga=()=>{const t=today(),q=S.tulong;if(!S.intro||t<(q?q.sunod:4)||mesaOn(S.buwan,S.day))return;const n=q?q.n:0;S.tulong={k:Object.keys(TULONG)[n%3],d:t,n:n+1,sunod:t+4+Math.floor(N(t,91)*3),kita:0,tapos:0};};
export const tulongNgayon=()=>{const q=S.tulong;return q&&!HOME&&q.d===today()&&!q.tapos&&TULONG[q.k]?q:null;};
// has the neighbor still to knock? Once a day, and only while there is time
export const tulongTawag=()=>!!tulongNgayon()&&!S.tulong.kita&&S.min<=840;
export const tulongKita=()=>{if(S.tulong)S.tulong.kita=1;};
const dalaKulang=(k,n)=>k==='ulam'?ulamIlan()<n&&n+' ulam':!has(k,n)&&(k==='kanin'?n+' kanin (cooked rice)':n+' kahoy (wood)');
export const tulongKulang=()=>{const q=tulongNgayon();if(!q)return'Nobody needs help just now.';if(S.min>840)return'It is late. The work starts before 2 pm.';const l=Object.entries(TULONG[q.k].dala).map(([k,n])=>dalaKulang(k,n)).filter(Boolean);return l.length?'You still need '+l.join(' and ')+'.':'';};
export const tulongGawin=()=>{const m=tulongKulang();if(m)return m;const J=TULONG[S.tulong.k];for(const k in J.dala)for(let i=0;i<J.dala[k];i++)add(k==='ulam'?ulam().sort((a,b)=>info(a).p-info(b).p)[0]:k,-1);
 for(const w of J.may){S.hearts[w]=Math.min(10,(S.hearts[w]||0)+1);meet(w);}pass(J.oras*60);S.tulong.tapos=1;count('tulong');return'';};
// saying no costs nothing
export const tumanggi=()=>{if(tulongNgayon())S.tulong.tapos=2;};
// ---- pasalubong: something you brought home from the bayan or the dagat, once a day for each neighbor
const dinala=(k,n=1)=>{S.dala={...S.dala,[k]:Math.min(S.inv[k]||0,(S.dala?.[k]||0)+n)};};
// a shell from the dagat can be given anywhere but the beach. Things from the bayan are given once you are home
export const pasaList=()=>HOME?[]:Object.keys(S.dala||{}).filter(k=>S.dala[k]>0&&has(k)&&(k==='kabibe'?S.map!=='dagat':!['bayan','dagat','gubat'].includes(S.map)));
export const pasaKaya=id=>!!person(id)&&S.pasa?.[id]!==today()&&pasaList().length>0;
export const pasalubong=(id,k)=>{if(!pasaKaya(id)||!pasaList().includes(k))return null;add(k,-1);S.dala[k]--;S.pasa={...S.pasa,[id]:today()};const was=S.hearts[id]||0;S.hearts[id]=Math.min(10,was+1);meet(id);count('pasalubong');return{gain:S.hearts[id]-was};};
// what a clear piece becomes: 1 a field again, 3 fruit trees, 4 a fish pond
export const gawingLupa=(i,k,puno)=>{const q=S.lupa[i],l=sakop(i);if(!q||!q.k)return'Buy this land first.';
 if(q.k===1){if(dumi(i))return'Clear the land first.';if(l.some(c=>{const o=S.grid[c.join()];return o&&(o.k||o.t==='patubig');}))return'Pick or pull out the plants there first.';}
 if(q.k===4&&q.isda)return'Catch the fish first.';if(l.some(c=>naroon(...c)>=0))return'Put away the things standing there first.';
 if(k===3&&!(Array.isArray(puno)&&puno.length===6&&puno.every(t=>FRUIT[t])))return'Choose six trees.';
 for(const c of l)delete S.grid[c.join()];S.lupa[i]=k===3?{k:3,puno:puno.slice(),araw:today()}:k===4?{k:4,isda:null}:{k:1};ayosLupa();return'';};
// a new tree is young for 3 days
export const bataPa=(x,y)=>{const p=S.puno?.find(q=>q[1]===x&&q[2]===y);if(p)return today()-p[3]<3;const i=saLote(MAPS.farm,x,y),q=i>=0&&S.lupa?.[i];return!!q&&q.k===3&&today()-q.araw<3;};
export const SEMILYA={tilapia:[8,160],bangus:[6,240]};
// Mang Ben brings the small fish: 3% less for every heart with him
export const presyoSemilya=k=>{const s=SEMILYA[k];return s?Math.round(s[1]*(1-.03*Math.min(10,S.hearts.ben||0))/5)*5:0;};
export const lagyanIsda=(i,k)=>{const q=lawaNg(i),s=SEMILYA[k],p=presyoSemilya(k);if(!q||!s)return'There is no pond here.';if(q.isda)return'The pond already has fish.';if(S.gold<p)return'They cost ₱'+p+'. You have ₱'+S.gold.toLocaleString('en')+'.';S.gold-=p;q.isda={k,n:s[0],g:0,f:0};return'';};
export const pakainIsda=i=>{const d=lawaNg(i)?.isda;if(!d)return'There are no fish to feed.';if(d.f===today())return'They have eaten today.';if(!has('darak'))return'No darak left. Aling Nena sells it down the road.';add('darak',-1);d.f=today();return'';};
// catch m of the big ones (version 127: by hand, one at a time). The last one leaves the pond empty
export const hangoIsda=(i,m=99)=>{const q=lawaNg(i),d=q?.isda;if(!d||d.g<3)return null;const n=Math.min(m,d.n);add(d.k,n);count('hango',n);if((d.n-=n)<1)q.isda=null;return{item:d.k,n};};
// how long until fed fish are big, in words
export const ilangAraw=d=>{const n=Math.max(1,Math.ceil(3-d.g));return'about '+n+(n>1?' more days':' more day');};
// ---- a neighbor helps with the land. Mang Ben digs a pond with you, Aling Puring gives seedlings for the fruit trees
// the pieces each one can help with: a clear field, or an empty pond (Ben) or trees to change (Puring)
export const lupaPara=id=>S.lupa.map((q,i)=>i).filter(i=>{const q=S.lupa[i];return q.k===1?!dumi(i):id==='ben'?q.k===4&&!q.isda:id==='puring'&&q.k===3;});
// Aling Puring's seedlings are older when you are good friends: fruit in 3 days, 2 days with 5 hearts, 1 day with 10
export const bataAraw=()=>3-Math.floor(Math.min(10,S.hearts.puring||0)/5);
// +1 heart for the work done together, once a day for each neighbor
const salamatPuso=id=>{if(S.tulongLupa[id]===today()||(S.hearts[id]||0)>=10)return 0;S.tulongLupa[id]=today();S.hearts[id]=(S.hearts[id]||0)+1;return 1;};
export const hukayNiBen=i=>{if(S.lupa[i]?.k!==1)return'Only a clear field can be a pond.';const m=gawingLupa(i,4);if(m)return m;pass(60);count('hukay');return{puso:salamatPuso('ben')};};
export const punlaNiPuring=(i,puno)=>{const q=S.lupa[i];if(!q||(q.k!==1&&q.k!==3))return'Only a clear field can be planted.';const m=gawingLupa(i,3,puno);if(m)return m;S.lupa[i].araw=today()-(3-bataAraw());return{puso:salamatPuso('puring')};};
// ---- version 93: trees you plant and cut down yourself, and a small pond you place with Mang Ben
// a pond is numbered 0 to 2 when it is a whole piece of the new land (the old way), and 10 and up when you placed it
export const PUNO={lakas:150,itak:2,max:12,kahoy:3,en:10,p:{mangga:300,niyog:250,sampalok:200,papaya:150,kalamansi:150,malunggay:150}},LAWA={max:2,w:LW,h:LH};
export const lawaNg=i=>i>=10?S.lawa[i-10]||null:S.lupa[i]?.k===4?S.lupa[i]:null;
export const mgaLawa=()=>[...S.lupa.map((q,i)=>q.k===4?i:-1).filter(i=>i>=0),...S.lawa.map((q,n)=>10+n)];
// open ground for a tree or a pond: free grass, or a clear tile of your new land that is not dug
export const bakanteLupa=(x,y)=>{const k=x+','+y,F=MAPS.farm,i=saLote(F,x,y);return y<F.h-1&&(lupa(x,y)||(i>=0&&S.lupa[i]?.k===1&&F.field(x,y)))&&!S.grid[k]&&naroon(x,y)<0&&!malaki(x,y)&&!solid('farm',x,y);};
export const punlaList=()=>Object.keys(PUNO.p).filter(k=>(S.punla?.[k]|0)>0);
export const presyoPunla=k=>Math.round(PUNO.p[k]*(1-.03*Math.min(10,S.hearts.puring||0))/5)*5;
export const punoNote=()=>S.max<PUNO.lakas?'Planting a tree is heavy work. You need a top lakas of '+PUNO.lakas+'. Yours is '+S.max+'.':'';
export const biliPunla=k=>{if(!PUNO.p[k])return'No such seedling.';const m=punoNote();if(m)return m;const p=presyoPunla(k);if(S.gold<p)return'You need '+peso(p-S.gold)+' more.';S.gold-=p;S.punla={...S.punla,[k]:(S.punla?.[k]|0)+1};return'';};
export const punoPuwede=(x,y,me='')=>!bakanteLupa(x,y)?'A tree needs open, clear ground.':[].concat(me).includes(x+','+y)?'You are standing there.':abot([x+','+y])?'':'That would block the way.';
// a seedling is young for 3 days, less when you are good friends with Aling Puring
export const tanimNote=(k,x,y,me)=>(!(S.punla?.[k]>0)?punoNote()||'No seedling of that kind left. Aling Puring sells them.':S.puno.length>=PUNO.max?'Your farm has '+PUNO.max+' trees of your own. Cut one down first.':punoPuwede(x,y,me));
export const tanimPuno=(k,x,y,me)=>{const m=tanimNote(k,x,y,me);if(m)return m;
 S.punla={...S.punla,[k]:S.punla[k]-1};S.puno=[...S.puno,[k,x,y,today()-(3-bataAraw())]];delete S.trees[x+','+y];count('tanimPuno');ayosLupa();return'';};
const punoDito=(x,y)=>MAPS.farm.trees.find(t=>t[1]===x&&t[2]===y);
// cutting a tree down takes strength and skill with the itak
export const putolNote=(x,y)=>{const t=punoDito(x,y);if(!t)return'There is no tree here.';const akin=S.puno.some(q=>q[1]===x&&q[2]===y),i=saLote(MAPS.farm,x,y);
 const kulang=HUSAY.itak.at[PUNO.itak]-practice('itak');if(S.max<PUNO.lakas||kulang>0)return'Cutting down a tree takes strength and skill.'+(S.max<PUNO.lakas?' You need a top lakas of '+PUNO.lakas+'. Yours is '+S.max+'.':'')+(kulang>0?' Clear '+kulang+' more weeds, rocks or stumps with the Itak first.':'');
 return S.en<PUNO.en?'You are too tired. It takes '+PUNO.en+' lakas.':'';};
export const putolKahoy=()=>PUNO.kahoy*(antas('itak')>2?2:1);
// version 110: the round bushes by the coop and the kalabaw can be cleared with the itak. They do not grow back
export const TABAS=2;
export const maySiit=(x,y)=>MAPS.farm.halaman.some(q=>q[0]===x&&q[1]===y)&&!(S.tabas||[]).includes(x+','+y)&&!S.grid[x+','+y]&&naroon(x,y)<0&&!daanDito(x,y)&&!mayTayo(x,y);
const mayTayo=(x,y)=>{if(solid('farm',x,y))return true;const[a,b]=kamaAt();if(x>=a&&x<a+4&&y>=b&&y<b+2)return true;return(S.lupa||[]).some((q,i)=>{if(!q||!q.k)return false;const[c,d,e,f]=loteRect(MAPS.farm,i);return x>=c&&x<=e&&y>=d&&y<=f;});};
export const tabas=(x,y)=>{if(!maySiit(x,y))return'There is no bush here.';if(S.en<TABAS)return'You are too tired. Eat or rest first.';S.tabas=[...(S.tabas||[]),x+','+y];S.en-=TABAS;count('tabas');pass(10);return'';};
export const putol=(x,y)=>{const m=putolNote(x,y);if(m)return m;const k=x+','+y,n=putolKahoy(),t=punoDito(x,y)[0];if(S.puno.some(q=>q[1]===x&&q[2]===y))S.puno=S.puno.filter(q=>q[1]!==x||q[2]!==y);else S.putol=[...S.putol,k];
 delete S.trees[k];S.en-=PUNO.en;add('kahoy',n);count('putol');pass(30);ayosLupa();return{item:'kahoy',n,puno:t};};
// the kalabaw's resting place and shade stay free
const kalLugar=()=>{const[px,py]=MAPS.farm.o.P,o=[];for(let y=5+py;y<=9+py;y++)for(let x=18+px;x<=24+px;x++)o.push(x+','+y);return o;};
// version 125: a pond goes anywhere you drag it, like the big things of Mang Isko. One tile: '' when it can be dug, or why not
const sagabalLawa=(x,y)=>{const F=MAPS.farm,t=x+','+y,i=saLote(F,x,y);if(x<0||x>=F.w||y<4||y>=F.h-1)return'That is outside your farm.';if(i>=0&&!S.lupa[i].k)return'That land is not yours yet.';
 if(F.lupaLang(x,y)==='w')return'There is water there already.';if(F.trees.some(q=>q[1]===x&&q[2]===y))return'A tree stands there.';
 for(const q in LAKI)if(tilesNg(q,...saanNa(q)).includes(t))return gawaNa(q)?'The '+TAWAG[q]+' stands there.':'Keep that spot free. The '+TAWAG[q]+' goes there when you build it.';
 if(i<0&&F.field(x,y))return'The field is for plants. Try the grass around it.';const n=naroon(x,y);if(n>=0)return'Your '+PALAMUTI[S.palamuti[n][0]].n.toLowerCase()+' stands there. Put it away first.';if(daanDito(x,y))return'Your path is there. Clear it first.';
 const o=S.grid[t];if(o)return o.t==='egg'?'Pick up the egg there first.':o.t==='patubig'?'The patubig stands there. Pick it up first.':o.t!=='soil'?'Clear the weeds and rocks there first.':o.k?'Something is growing there.':'That soil is dug. Cover it with grass first.';
 if(F.solid.has(t))return'Something already stands there.';if(F.mesa.includes(t))return'Keep that spot free for the fiesta table.';if(F.ground(x,y)!=='g')return'That is the road.';if(kalLugar().includes(t))return'The kalabaw rests there.';
 if(S.tinda?.b>0&&tindaAt().at.join()===t)return'Keep the front of the tindahan open.';
 if(F.spots.some(s=>s.id.startsWith('lote')&&s.at.join()===t))return'Keep that spot free. It is the way to the wild land below.';
 return!bakanteLupa(x,y)||[...F.paradahan,...(F.dyip?.tiles||[]),...F.ugnay,F.pinto.join(),...F.spots.map(s=>s.at.join())].includes(t)?'Keep that spot free. People walk and stand there.':'';};
// where you stand to feed the fish: 1 or 2 = that many tiles from its left end, on the ground below it, minus = above it, 0 = you cannot get to it
const tabiLawa=(x,y)=>{const R=lakad(harang());return[1,2].find(a=>R.has((x+a)+','+(y+LH)))||-[1,2].find(a=>R.has((x+a)+','+(y-1)))||0;};
// can a pond go with its top left tile here? true, or a short reason
export const kasyaLawa=(x,y)=>{if(!Number.isInteger(x)||!Number.isInteger(y))return'A pond cannot go there.';const ts=lawaTiles({x,y});for(const t of ts){const m=sagabalLawa(...t.split(',').map(Number));if(m)return m;}
 if(MAPS.farm.trees.some(t=>t[1]>=x-1&&t[1]<=x+LW&&t[2]>=y+LH&&t[2]<=y+LH+2))return'The tree in front would hide it.';
 return!tabiLawa(x,y)?'You could not walk to it there.':abot(ts)?true:'That would block the way.';};
// the open place closest to the house, where the pond is first shown; null when the farm has no room for one
export const unaLawa=()=>{const F=MAPS.farm,[px,py]=F.spots[0].at,l=[];for(let y=4;y<F.h-LH;y++)for(let x=0;x<=F.w-LW;x++)l.push([x,y,Math.hypot(x+1-px,(y+1-py)*1.2)]);const c=l.sort((a,b)=>a[2]-b[2]).find(q=>kasyaLawa(q[0],q[1])===true);return c?[c[0],c[1]]:null;};
export const hukayLawa=(x,y)=>{if(S.lawa.length>=LAWA.max)return'Your farm already has '+LAWA.max+' ponds like this.';const m=kasyaLawa(x,y);if(m!==true)return m;
 S.lawa=[...S.lawa,{x,y,a:tabiLawa(x,y),isda:null}];count('hukay');pass(60);ayosLupa();return{i:9+S.lawa.length,puso:salamatPuso('ben')};};
export const tabunan=i=>{const q=i>=10&&S.lawa[i-10];if(!q)return'There is no pond here.';if(q.isda)return'Catch the fish first.';S.lawa=S.lawa.filter(o=>o!==q);ayosLupa();return'';};
// the patubig waters the 8 tiles around it: at once when you set it up, anything you plant there later, and every morning
export const around=(x,y)=>[-1,0,1].flatMap(a=>[-1,0,1].map(b=>[x+a,y+b])).filter(([a,b])=>a!==x||b!==y);
export const sprayed=(x,y)=>around(x,y).some(([a,b])=>S.grid[a+','+b]?.t==='patubig');
export const ripe=o=>o.k&&o.age>=CROPS[o.k].d;
export const stage=o=>ripe(o)?3:!o.age?0:o.age<CROPS[o.k].d/2?1:2;
export const treeReady=(k,x,y)=>!!FRUIT[k]&&!bataPa(x,y)&&!S.trees[x+','+y]&&(k!=='mangga'||S.season===1);
// what a tap on this tile would do
export const can=(x,y)=>{const o=S.grid[x+','+y];if(!o)return null;
 return o.t==='weed'?'cut':o.t==='stump'?'chop':o.t==='rock'?'break':o.t==='egg'?'egg':o.t==='patubig'?'lift':!o.k?'plant':ripe(o)?'pick':o.wet?null:'water';};
export const diggable=(x,y)=>MAPS.farm.field(x,y)&&!S.grid[x+','+y];
// empty dug soil can be covered with grass again, for free. Left alone for BARE nights it grows over by itself
export const BARE=5;
export const fillable=(x,y)=>{const o=S.grid[x+','+y];return!!o&&o.t==='soil'&&!o.k&&!punla(x,y);};
// the 8 beds of the punlaan: any crop, any season, always dug
// version 85: the punlaan can stand somewhere else. S.puwesto.punla = [x,y], the top left of its 8 beds
export const kamaAt=()=>{const F=MAPS.farm,p=S.puwesto?.punla;return tama('punla',p)?[p[0],p[1],p[0]+3,p[1]+1]:F.kama;};
export const punla=(x,y)=>{if(S.gawa<3)return false;const K=kamaAt();return x>=K[0]&&x<=K[2]&&y>=K[1]&&y<=K[3];};
const kama=()=>{const[a,b,c,d]=kamaAt();for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(S.grid[x+','+y]?.t!=='soil')S.grid[x+','+y]={t:'soil'};};
// any plant can be pulled out with the itak. A fresh seed comes back, a ripe crop is kept, the soil stays dug
export const pullable=(x,y)=>!!S.grid[x+','+y]?.k;
export const fits=(kind,x,y)=>kind==='dig'?diggable(x,y):kind==='fill'?fillable(x,y):kind==='pull'?pullable(x,y):can(x,y)===kind;
// ---- husay: the more you use a tool, the better you are with it. Levels 0 to 3 come from what you have already done
const TOOLOF={dig:'asarol',plant:'binhi',water:'tubig',cut:'itak',chop:'itak',break:'itak'};
export const practice=t=>S.stat[HUSAY[t].s]||0;
export const antas=t=>HUSAY[t].at.filter(n=>practice(t)>=n).length-1;
// skilled hands work faster
export const mabilis=kind=>{const t=TOOLOF[kind];return!!t&&t!=='itak'&&antas(t)>1;};
export const costOf=kind=>{if(kind==='water'&&S.gawa>1||kind==='plant'&&tampok()==='tanim')return 0;const t=TOOLOF[kind],c=COST[kind]||0;return t&&t!=='binhi'&&antas(t)?c/2:c;};
// a level you have reached but not been told about
export const newLevel=()=>{const t=Object.keys(HUSAY).find(k=>antas(k)>(S.husay[k]||0));if(t)S.husay[t]=antas(t);return t||null;};
// do it; returns {ok, msg, item, broke}
export const act=(kind,x,y)=>{
 const k=x+','+y,o=S.grid[k],c=costOf(kind);if(c&&S.en<c)return{ok:false,msg:'You are out of lakas. Eat something from your bayong, or go to bed.'};
 let r={ok:true};
 if(kind==='dig'){if(!diggable(x,y))return{ok:false};S.grid[k]={t:'soil',wet:S.rain||sprayed(x,y)};const ex=antas('asarol')>2;count('dig');if(ex&&rnd()<.06){if(S.yaman[0]!==today())S.yaman=[today(),0];if(S.yaman[1]<2){S.yaman[1]++;r.gold=25;S.gold+=25;}}}
 else if(kind==='fill'){if(!fillable(x,y))return{ok:false};delete S.grid[k];}
 else if(kind==='pull'){if(!pullable(x,y))return{ok:false};r.item=ripe(o)?o.k:o.age?null:'s_'+o.k;if(r.item)add(r.item);S.grid[k]={t:'soil',wet:o.wet};}
 else if(kind!==can(x,y))return{ok:false};
 else if(kind==='cut'){delete S.grid[k];count('clear');count('weed');r.broke=true;}
 else if(kind==='chop'||kind==='break'){o.h=(o.h||0)+1;const a=antas('itak');if(o.h>1||a>1){delete S.grid[k];count('clear');r.broke=true;r.item=kind==='chop'?'kahoy':'bato';r.n=(kind==='chop'?2:1)*(a>2?2:1);add(r.item,r.n);}}
 else if(kind==='plant'){const sd=S.seed;
  if(sd==='patubig'){if(!has('patubig'))return{ok:false,msg:'No patubig left.',tray:true};add('patubig',-1);S.grid[k]={t:'patubig'};r.wet=0;for(const[a,b]of around(x,y)){const q=S.grid[a+','+b];if(q&&q.t==='soil'){q.wet=true;r.wet++;}}}
  else{if(!has('s_'+sd))return{ok:false,msg:seedList().length?'Choose another seed below.':'No seeds left. Aling Nena sells them down the road.',tray:true};
   if(!CROPS[sd].in.includes(S.season)&&!punla(x,y))return{ok:false,msg:ITEMS[sd][0]+' will not grow in '+SEASONS[S.season]+(S.gawa>2?', only in the punlaan.':'.'),tray:true};add('s_'+sd,-1);Object.assign(o,{k:sd,age:0,wet:o.wet||S.rain||sprayed(x,y)});if(antas('binhi')&&rnd()<.2){add('s_'+sd);r.back='s_'+sd;}count('plant');}}
 else if(kind==='water'){o.wet=antas('tubig')>2?2:true;count('water');}
 else if(kind==='pick'){r.item=o.k;r.n=(antas('binhi')>2&&rnd()<.25?2:1)+(o.k==='palay'&&tampok()==='ani'?1:0);add(o.k,r.n);count('pick');const q=CROPS[o.k];if(q.re&&!o.huli)o.age=q.d-q.re;else{delete o.k;delete o.age;delete o.huli;}}
 else if(kind==='egg'){delete S.grid[k];add('itlog');count('egg');r.item='itlog';}
 else if(kind==='lift'){S.grid[k]={t:'soil',wet:false};add('patubig');r.item='patubig';}
 S.en-=c;return r;};
export const shake=(k,x,y)=>{if(!treeReady(k,x,y))return null;S.trees[x+','+y]=1;const n=k==='malunggay'||k==='kalamansi'?2:1+(rnd()<.35?1:0);const m=k==='mangga'&&tampok()==='mangga'?n*2:n;add(FRUIT[k],m);count('tree');return{item:FRUIT[k],n:m};};
export const feedHens=()=>{if(S.fed)return'The hens have eaten today.';if(!has('darak'))return'No darak left. Aling Nena sells it down the road.';add('darak',-1);S.fed=true;count('feed');return'The hens are fed. Look for eggs in the morning.';};
// ---- katulong: pay one for a day on the farm, or for a month (DAYS days) at the plaza, and that work is done for you.
// They never use your lakas. S.buwanan[id] = the first day the month no longer covers
export const gawain=id=>Object.keys(S.grid).filter(k=>{const o=S.grid[k];return o.k&&(id==='totoy'?!ripe(o)&&!o.wet:ripe(o));});
export const natitiraBuwan=id=>Math.max(0,(S.buwanan[id]||0)-today());
export const upahan=id=>S.upa[id]===today()||natitiraBuwan(id)>0;
// a month is 4 days' pay, and half a day more for each new land and for the punlaan (the most is 6 days' pay)
export const presyoBuwan=id=>KATULONG[id].p*(8+ilanLupa()+(S.gawa>2?1:0))/2;
export const upaBuwan=id=>{const q=KATULONG[id],p=presyoBuwan(id);if(natitiraBuwan(id))return q.n+' is already hired for the month.';if(S.gold<p)return'A month of '+q.n+' costs ₱'+p.toLocaleString('en')+'. You have ₱'+S.gold.toLocaleString('en')+'.';S.gold-=p;S.buwanan[id]=today()+DAYS;count('upa');return'';};
export const maySama=()=>S.goal>5&&S.intro&&!visiting();
export const upa=id=>{const q=KATULONG[id];if(upahan(id))return q.n+' is already helping today.';if(!gawain(id).length)return id==='totoy'?'No plant is dry right now.':'Nothing is ripe right now.';if(S.gold<q.p)return'Not enough money.';S.gold-=q.p;S.upa[id]=today();count('upa');return'';};
export const tulungan=(id,k)=>{const o=S.grid[k];if(!upahan(id)||!gawain(id).includes(k))return null;if(id==='totoy'){o.wet=true;return'tubig';}const c=o.k,q=CROPS[c];add(c,c==='palay'&&tampok()==='ani'?2:1);count('pick');if(q.re&&!o.huli)o.age=q.d-q.re;else{delete o.k;delete o.age;delete o.huli;}return c;};
// when you walk away they finish the rest without you
export const tapusinNila=()=>{let n=0;for(const id of['nene','totoy'])if(upahan(id))for(const k of gawain(id))if(tulungan(id,k))n++;return n;};
// ---- the kalabaw. One heart a day for petting, one for kangkong. At TRUST hearts she pulls the araro
export const TRUST=6,ROW=6,PLOW=4;
const bond=()=>{const was=S.bond;S.bond=Math.min(10,S.bond+1);return{gain:S.bond-was,ready:was<TRUST&&S.bond>=TRUST};};
export const petKal=()=>{const first=!S.petted,r=first?bond():{gain:0};S.petted=true;if(first)count('pet');r.first=first;if(S.milk){S.milk=false;add('gatas');r.item='gatas';}return r;};
export const feedKal=()=>{if(S.kfed||!has('kangkong'))return null;add('kangkong',-1);S.kfed=true;count('kal');return bond();};
export const rowsLeft=()=>S.bond<TRUST?0:(S.bond>=10?5:3)-S.plowed;
export const plowNote=()=>S.bond<TRUST?'She does not trust you enough yet.':rowsLeft()<1?'She is tired. Let her rest until tomorrow.':S.en<PLOW?'You are too tired to guide the araro.':'';
// one pass: up to ROW open tiles in a line around the tile you touch, most new soil first, starting at the end nearer to "from".
// She stops at plants, rocks and stumps
const open=(a,y)=>{const o=S.grid[a+','+y];return MAPS.farm.field(a,y)&&(!o||o.t==='weed'||(o.t==='soil'&&!o.k));},isNew=(a,y)=>S.grid[a+','+y]?.t!=='soil';
export const furrow=(x,y,from=x)=>{if(!open(x,y))return[];let a=x,b=x,best=null;while(open(a-1,y))a--;while(open(b+1,y))b++;
 for(let s=Math.max(a,x-ROW+1);s<=x;s++){const l=[];for(let i=s;i<=b&&l.length<ROW;i++)l.push(i);const q=l.filter(i=>isNew(i,y)).length*10-Math.abs(s+(l.length-1)/2-x);if(!best||q>best.q)best={q,l};}
 const l=best.l;while(l.length&&!isNew(l[0],y))l.shift();while(l.length&&!isNew(l[l.length-1],y))l.pop();return l.length&&Math.abs(l[0]-from)>Math.abs(l[l.length-1]-from)?l.reverse():l;};
// a finger covers several tiles, so a touch finds the closest row she can plow. px, py are in tiles
export const rowNear=(px,py,from)=>{let best=null;for(let y=Math.floor(py)-1;y<Math.floor(py)+2;y++)for(let x=Math.floor(px)-2;x<Math.floor(px)+3;x++){const d=Math.hypot(x+.5-px,(y+.5-py)*1.3);if(best&&d>=best.d)continue;const l=furrow(x,y,from);if(l.length)best={d,l,y};}return best;};
// the row she would choose: long, and not far from you
export const rowBest=(px,py)=>{let best=null;for(let y=0;y<MAPS.farm.h;y++)for(let x=0;x<MAPS.farm.w;x+=2){const l=furrow(x,y,px);if(!l.length)continue;const q=l.filter(i=>isNew(i,y)).length*3-Math.abs(l[0]-px)*.6-Math.abs(y-py);if(!best||q>best.q)best={q,l,y};}return best;};
export const startRow=()=>{if(plowNote())return false;S.en-=PLOW;S.plowed++;count('araro');return true;};
export const turn=(x,y)=>{const k=x+','+y,o=S.grid[k];if(!MAPS.farm.field(x,y)||(o&&o.t!=='weed'))return false;if(o)count('clear');S.grid[k]={t:'soil',wet:S.rain||sprayed(x,y)};count('dig');return true;};
export const seedList=()=>[...Object.keys(CROPS).filter(k=>has('s_'+k)),...(has('patubig')?['patubig']:[])];
// the same dish sells for 20% less each time you sell it in one day
export const bida=k=>k===BIDA[S.buwan];
export const price=(k,more=0)=>{const i=info(k);return i.dish?Math.round(i.p*Math.max(.4,1-.2*((S.soldToday[i.dish]||0)+more))):bida(k)?Math.round(i.p*1.4):i.p;};
export const worth=(k,n)=>{let g=0;for(let i=0;i<n;i++)g+=price(k,i);return g;};
// version 56: cooked food and drinks are for people, so the crate does not take them
export const PAGKAIN=['kanin','pandesal','atsara','maalat','daing'],pagkain=k=>k.startsWith('d_')||PAGKAIN.includes(k);
export const sell=(k,n)=>{n=Math.min(n,S.inv[k]||0);if(!n||pagkain(k))return 0;const g=worth(k,n),di=info(k).dish;add(k,-n);if(di)S.soldToday[di]=(S.soldToday[di]||0)+n;S.gold+=g;count('sold',n);count('earned',g);return g;};
// version 161: the notes say the lakas you really got, not the full number when the bar was nearly full
export const dagLakas=n=>{const was=S.en;S.en=Math.min(S.max,S.en+n);return Math.round(S.en-was);};
export const eat=k=>{const i=info(k);if(!has(k)||!i.e)return false;add(k,-1);let e=i.e;const rice=!!(i.dish&&DISH[i.dish].ulam&&has('kanin'));if(rice){add('kanin',-1);e+=20;}S.en=Math.min(S.max,S.en+e);return{e,rice};};
export const stock=()=>({seeds:Object.keys(CROPS).filter(k=>CROPS[k].in.includes(S.season)||S.gawa>2).sort((a,b)=>CROPS[b].in.includes(S.season)-CROPS[a].in.includes(S.season)).map(k=>({k:'s_'+k,p:Math.round(CROPS[k].seed*(S.kwento.nena?.8:1)),only:!CROPS[k].in.includes(S.season),d:CROPS[k].d,re:CROPS[k].re})),
 kitchen:SHELF.filter(s=>s[2]===undefined||s[2]===S.season).map(s=>({k:s[0],p:s[1]})),
 farm:[{k:'darak',p:10},{k:'patubig',p:150,mat:{bato:3,kahoy:2}},...(S.hens<6?[{k:'hen',p:300}]:[])]});
const monthKey=()=>S.year+'-'+S.buwan;
export const buy=(it,n=1)=>{if(it.k==='litson'&&S.pig===monthKey())return'Aling Nena can order only one whole pig each month.';if(it.k==='litson')n=1;if(S.gold<it.p*n)return'Not enough money.';for(const m in it.mat||{})if(!has(m,it.mat[m]*n))return'You need '+Object.entries(it.mat).map(([a,b])=>b+' '+ITEMS[a][0].toLowerCase()).join(' and ')+'.';
 S.gold-=it.p*n;for(const m in it.mat||{})add(m,-it.mat[m]*n);if(it.k==='litson')S.pig=monthKey();if(it.k==='hen')S.hens++;else add(it.k,n);if(S.map==='bayan'&&it.k!=='hen'&&!it.k.startsWith('s_')&&!['darak','patubig'].includes(it.k))dinala(it.k,n);if(it.k.startsWith('s_'))count('bili');return'';};
export const cooked=()=>Object.keys(S.best).length;
export const recipe=id=>{const d=DISH[id],lock=!!d.lock&&!(d.lock==='pan'?tapos('pan'):S.kwento[d.lock]),open=!lock&&(cooked()>=d.after||!!S.best[id]||S.bukas.includes(id));return{open,lock,ok:open&&Object.keys(d.need).every(k=>has(k,d.need[k])),left:d.after-cooked()};};
// cooking takes time and lakas. lechon is a whole day over the coals
export const COOK={en:6,min:30,by:720,done:1080};
// the same dish again and again: 3 times is easier, 6 makes two servings, 10 and you season it your own way
export const luto=id=>S.luto[id]||0;
export const lutoLv=id=>LUTO.at.filter(n=>luto(id)>=n).length-1;
export const serves=id=>lutoLv(id)>1?2:1;
export const timpla=id=>lutoLv(id)>2?S.timpla[id]||0:0; // 0 = Lola's way, 1 to 3 = yours
export const season=(id,n)=>{if(lutoLv(id)<3||!(n>=0&&n<=DISH[id].tw.length))return false;S.timpla[id]=n;return true;};
export const cookCost=id=>({en:(DISH[id].easy?3:COOK.en)/(lutoLv(id)?2:1),min:DISH[id].easy?10:COOK.min});
export const cookNote=id=>S.en<cookCost(id).en?'You are too tired to cook. Eat something or sleep first.':DISH[id].allDay&&S.min>=COOK.by?'Lechon turns over the coals all day. Start before noon.':'';
const pass=m=>{S.min=Math.max(S.min,Math.min(1435,S.min+m));}; // version 161: never back
export const cookRice=()=>{if(!has('palay'))return false;add('palay',-1);add('kanin',4);count('rice');return true;};
// version 158: a dish you started but never finished (the game closed, or another window took its place) gives everything back: the ingredients, the lakas and the time. q: only if it is still that same dish
export const ibalikLuto=q=>{const l=S.niluluto;if(!l||q&&q!==l)return false;delete S.niluluto;const d=DISH[l.id];if(!d)return false;for(const k in d.need)add(k,d.need[k]*(l.x===2?2:1));S.en=Math.min(S.max,S.en+(+l.en||0));if(l.m&&S.min===l.m[1])S.min=l.m[0];return true;};
export const spend=(id,x=1)=>{ibalikLuto();if(!recipe(id).ok||cookNote(id)||x>1&&!doble(id))return false;const c=cookCost(id),m=S.min;S.en-=c.en;if(DISH[id].allDay)S.min=COOK.done;else pass(c.min);for(const k in DISH[id].need)add(k,-DISH[id].need[k]*x);S.niluluto={id,x,en:c.en,m:[m,S.min]};return true;};
// the dirty kitchen: two fires make 2 portions of the same dish. Double the ingredients, the same time and lakas, one cook
export const doble=id=>S.gawa>=1&&!DISH[id].allDay&&recipe(id).open&&Object.keys(DISH[id].need).every(n=>has(n,DISH[id].need[n]*2));
export const finish=(id,stars,x=1)=>{delete S.niluluto;S.luto[id]=luto(id)+1;const t=timpla(id),k='d_'+id+'_'+stars+(t?'_'+t:'');add(k,serves(id)*x);count('cook');S.best[id]=Math.max(S.best[id]||0,stars);S.stat.dishes=cooked();S.lutoin=(S.lutoin||[]).filter(q=>q!==id);return k;};
// version 121: dishes marked to cook later. The mark comes off when the dish is cooked, or by tapping it again
export const markado=()=>S.dalaw?[]:(S.lutoin||[]).filter(k=>DISH[k]);
export const markahan=id=>{if(S.dalaw||!DISH[id])return false;const on=markado().includes(id);if(!on&&!recipe(id).open)return false;S.lutoin=on?markado().filter(k=>k!==id):[...markado(),id];return!on;};
export const kulangSa=id=>Object.keys(DISH[id].need).map(k=>[k,DISH[id].need[k]-(S.inv[k]||0)]).filter(q=>q[1]>0);
// what all the marked dishes together still need, with the seed of a crop and the palay for kanin
export const kulangMarkado=()=>{const l={},o={};for(const id of markado())for(const k in DISH[id].need)l[k]=(l[k]||0)+DISH[id].need[k];for(const k in l){const n=l[k]-(S.inv[k]||0);if(n<1)continue;o[k]=n;if(CROPS[k])o['s_'+k]=n;if(k==='kanin'&&!has('palay'))o.palay=o.s_palay=Math.ceil(n/4);}return o;};
export const paraSa=k=>{const q=k.startsWith('s_')?k.slice(2):k;return markado().filter(id=>DISH[id].need[q]||q==='palay'&&DISH[id].need.kanin&&!has('kanin'));};
export const judge=k=>{if(!isFiesta()||S.fiesta||!has(k)||!k.startsWith('d_'))return null;const i=info(k);add(k,-1);S.fiesta=true;const fits=WISH[S.season].d.includes(i.dish),again=S.ribbons.some(r=>r.dish===i.dish),score=i.stars*2+(fits?3:0)-(again?1:0),place=score>=8?1:score>=5?2:3,prize=(DISH[i.dish].p+[0,500,250,100][place])*(tampok()==='pista'?2:1);S.gold+=prize;S.ribbons.push({year:S.year,season:S.season,buwan:S.buwan,dish:i.dish,place});count('fiesta');return{place,prize,fits,again,name:i.name};};
// ---- dinner. Guests are chosen in the morning, so you can plan for them
export const OPEN=1020,CLOSE=1320;
// until you have served one dinner, Lola does the cooking and the guest is always someone she can please
export const unaPa=()=>!S.stat.dinner;
// version 81: the first day is not over at 10 am. Until the first hapunan is served (or it is too late for it), the chores are done and the time is yours
export const malaya=()=>S.goal===5&&S.intro&&!S.dalaw&&unaPa()&&S.guest.includes('dong')&&!S.served&&S.min<CLOSE;
export const niLola=()=>unaPa()&&S.guest.length?FOLK[S.guest[0]].love.find(d=>DISH[d].ulam)||'':'';
// whose birthday it is on a day, and who comes to your house to celebrate it
// a day number as [month, day]
export const petsa=d=>{const c=((d-(S.lipat||0)-1)%TAON+TAON)%TAON;return[Math.floor(c/DAYS),c%DAYS+1];};
export const kaarawan=(d=today())=>{const[s,n]=petsa(d);return Object.keys(KAARAWAN).find(k=>KAARAWAN[k][0]===s&&KAARAWAN[k][1]===n)||'';};
const handaan=d=>{const k=kaarawan(d);return k==='dong'||k==='nena'?k:'';};
const pickGuests=d=>{if(mesaOn(...petsa(d)))return[];if(unaPa())return['dong'];const host=handaan(d);if(!host&&(d-S.lastGuest<2||handaan(d+1)||rnd()>.8))return[];const known=k=>FOLK[k].love.some(d=>recipe(d).open),all=Object.keys(FOLK),l=all.filter(known);const a=host?[host]:[];if(host)l.splice(l.indexOf(host),l.includes(host)?1:0);const n=S.gawa>3?2+Math.floor(rnd()*3):cooked()>=4&&rnd()<.4?2:1;while(a.length<n&&l.length)a.push(l.splice(Math.floor(rnd()*l.length),1)[0]);return a;};
// tomorrow's guests are known the evening before, so Lola can tell you
export const bukasGuests=()=>{const d=today()+1;if(mesaOn(...petsa(d)))return[];if(unaPa())return['dong'];if(S.darating?.d!==d)S.darating={d,g:pickGuests(d)};return!handaan(d)&&d-S.lastGuest<2?[]:S.darating.g.filter(k=>FOLK[k]);};
export{BIDA,BANGA};
export const sinoBisita=()=>{const l=S.guest.map(k=>FOLK[k].n);return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];};
export const guestsHere=()=>S.guest.length>0&&S.min>=OPEN&&S.min<CLOSE;
export const ulam=()=>Object.keys(S.inv).filter(k=>k.startsWith('d_')&&DISH[info(k).dish].ulam);
// something to drink with it: +1 heart, whatever the drink
export const drinks=()=>Object.keys(S.inv).filter(k=>k.startsWith('d_')&&DISH[info(k).dish].inom);
export const bowls=()=>S.guest.length+2; // you, Lola and the guests
// Lola always has rice for guests. If there is enough of your own, they like you more for it
export const ownRice=()=>has('kanin',bowls());
// no ulam? Two vegetables (or eggs) make a plain ginisang gulay, so nobody leaves hungry
const GULAY=['kangkong','kamatis','talong','sitaw','labanos','gabi','malunggay','papaya','itlog'];
export const gulay=()=>{const l=[],left=k=>(S.inv[k]||0)-l.filter(q=>q===k).length;for(let n=0;n<2;n++){const k=GULAY.filter(left).sort((a,b)=>left(b)-left(a))[0];if(k)l.push(k);}return l.length===2?l:null;};
// what to cook for tonight: something a guest loves if it is unlocked, and the one you can have ready soonest
export const plan=()=>{const miss=k=>Object.keys(DISH[k].need).filter(n=>!has(n,DISH[k].need[n])),love=k=>S.guest.some(g=>FOLK[g].love.includes(k));
 return Object.keys(DISH).filter(k=>DISH[k].ulam&&!DISH[k].allDay&&recipe(k).open).map(k=>({k,love:love(k),miss:miss(k)})).map(q=>({...q,far:q.miss.reduce((s,n)=>s+(CROPS[n]?4:1),0)-(q.love?2:0)})).sort((a,b)=>a.far-b.far)[0];}; // a missing crop takes days, the store is down the road
// from the jars: +1 heart on the table, +2 next to the dish it goes with
export const kasama=()=>Object.keys(BANGA).filter(k=>BANGA[k].ok.length&&has(k));
export const dinner=(k,dr,ks)=>{
 const luto=k==='lola'&&niLola();if(!guestsHere()||S.served||(!luto&&k!=='gulay'&&(!has(k)||!ulam().includes(k))))return null;const g=k==='gulay'&&gulay();if(k==='gulay'&&!g)return null;const i=luto?{dish:luto,stars:3}:g?{dish:'gulay',stars:1}:info(k),own=!unaPa()&&ownRice()?1:0;if(g)for(const q of g)add(q,-1);else if(!luto)add(k,-1);const inom=dr&&has(dr)&&drinks().includes(dr)?1:0,mine=i.mine?1:0;if(inom)add(dr,-1);const side=ks&&kasama().includes(ks)?BANGA[ks].ok.includes(i.dish)?2:1:0,bd=kaarawan();if(side)add(ks,-1);if(own)add('kanin',-bowls());S.served=true;count('dinner');const lakas=dagLakas(50);pass(60);
 const res=S.guest.map(id=>{const f=FOLK[id],love=f.love.includes(i.dish),was=S.hearts[id]||0,now=Math.min(10,was+(love?2:1)+(i.stars===3?1:0)+own+inom+mine+side+(bd===id?2:0));S.hearts[id]=now;
  const seed=Object.keys(CROPS).filter(c=>CROPS[c].in.includes(S.season)),gift=f.gift.map(g=>g==='seeds'?'s_'+seed[Math.floor(rnd()*seed.length)]:g),n=f.gift[0]==='seeds'?3:1;for(const g of gift)add(g,n);
  const t=S.told[id]||0,story=t<3&&now>=(t+1)*3?f.story[t]:null;if(story)S.told[id]=t+1;return{id,love,hearts:now,gain:now-was,gift,n,story,own,inom,mine,side,bday:bd===id,line:love?f.yes:f.ok};});res.lakas=lakas;return res;};
// ---- pounding rice: once a day, makes you stronger for good
export const TRAIN=25,TOP=200;
// ---- the school. u = lessons finished, p = exams passed: always in order, and u is p or p+1.
// Each lesson makes the lakas bar 1 bigger and each passed exam 2 more, and the top of the bar rises by the same
export const top=()=>TOP+S.aral.u+2*S.aral.p;
export const aralLakas=n=>15+2*Math.floor((n-1)/6);
export const pagsusulitMin=()=>Math.round(S.max/4);
export const pagsusulitLakas=()=>Math.max(pagsusulitMin(),Math.round(S.en/2));
export const naipasa=n=>S.aral.p>=n;
export const klaseNote=()=>S.aral.u>S.aral.p?'Pass the exam first.':!ARALIN[S.aral.u]?'You finished all 24 units.':S.en<aralLakas(S.aral.u+1)?'Pagod ka yata. You are too tired to study. Eat or rest first.':'';
export const tapusKlase=()=>{if(klaseNote())return null;const n=S.aral.u+1,lakas=aralLakas(n);S.en-=lakas;S.aral={...S.aral,u:n};S.max+=1;pass(60);learn(ARALIN[n-1].w.map(w=>w[0]));count('klase');return{n,lakas,max:S.max};};
// version 123: classes 2 (listening) and 3 (sentences) of a unit. S.aral3.g[unit] = 1 for class 2 + 2 for class 3.
// Class 1 is the lesson above and still gives the lakas bar. Classes 2 and 3 take half the lakas and half an hour, and give a few pesos
export const klaseTapos=(n,k)=>k===1?n<=S.aral.u:!!((S.aral3.g[n]|0)&(k-1));
export const sunodKlase=n=>[1,2,3].find(k=>!klaseTapos(n,k))||0;
export const klaseLakas=(n,k)=>k===1?aralLakas(n):Math.round(aralLakas(n)/2);
export const KLASE_PISO=[0,0,20,30];
export const handaExam=()=>S.aral.u>S.aral.p&&(S.aral.u<=S.aral3.luma||!sunodKlase(S.aral.u));
// why a class cannot start yet, or ''
export const klaseHarang=(n,k)=>k===1&&!klaseTapos(n,1)&&n>S.aral.u+1?'Opens after unit '+(n-1)+'.':k===1&&!klaseTapos(n,1)&&S.aral.u>S.aral.p?'Pass the exam of unit '+S.aral.u+' first.':k>1&&!klaseTapos(n,1)?'Finish class 1 first.':k===3&&!klaseTapos(n,2)?'Finish class 2 first.':S.en<klaseLakas(n,k)?'Pagod ka yata. You are too tired to study. Eat or rest first.':'';
export const tapusDagdag=(n,k)=>{if(k!==2&&k!==3||klaseTapos(n,k)||klaseHarang(n,k))return null;const lakas=klaseLakas(n,k),piso=KLASE_PISO[k];S.en-=lakas;S.aral3={...S.aral3,g:{...S.aral3.g,[n]:(S.aral3.g[n]|0)|(k-1)}};S.gold+=piso;pass(30);if(k===2)learn(ARALIN[n-1].w2.map(w=>w[0]));count('klase');return{n,lakas,piso};};
// units finished before version 123 that still have a new class to try
export const bagongKlase=()=>ARALIN.map((u,i)=>i+1).filter(n=>n<=Math.min(S.aral.u,S.aral3.luma)&&sunodKlase(n));
// the 5 exam questions: words and an answer from class 1, a listening one from class 2, a sentence from class 3.
// An older farm that skipped the extra classes is asked only what it was taught. mix shuffles a list
export const tanongPagsusulit=(n,mix)=>{const U=ARALIN[n-1],w=mix(U.w),d=klaseTapos(n,2),b=klaseTapos(n,3);
 return mix([{k:'salita',w:w[0]},{k:'tagalog',w:w[1]},{k:'sagot',x:mix(U.q)[0]},d?{k:'dinig',w:mix(U.w2)[0]}:{k:'salita',w:w[2]},{k:'ayos',s:mix(b?U.s3:U.s)[0]}]);};
// the lakas is spent when the exam starts, pass or fail
export const simulaPagsusulit=()=>{if(!handaExam()||S.en<pagsusulitMin())return null;const c=pagsusulitLakas();S.en=Math.max(0,S.en-c);S.pagsusulit=S.aral.u;pass(30);return c;};
// Lola's home remedy, any time you are sick
export const lunas=()=>{if(!S.sakit)return null;const was=S.en;S.sakit='';S.en=Math.min(S.max,S.en+15);count('lunas');return{gain:Math.round(S.en-was)};};
// the health center opens with unit 14: a free check once a week, and the nurse helps any time you are sick
export const healthBukas=()=>naipasa(14),libreSuri=()=>today()-S.suri>=7;
export const suri=()=>{if(!healthBukas())return null;const sakit=S.sakit,libre=libreSuri(),was=S.en;S.sakit='';if(libre){S.suri=today();S.en=Math.min(S.max,S.en+10);count('suri');}pass(15);return{sakit,libre,gain:Math.round(S.en-was)};};
// movie night at the plaza opens with unit 23: from 5 pm, one film a day
export const SINE_ORAS=1020,sineNote=()=>!naipasa(23)?'locked':pistahan()?'pista':S.min<SINE_ORAS?'maaga':S.sine===today()?'napanood':'';
export const manood=()=>{if(sineNote())return null;const was=S.en;S.sine=today();S.en=Math.min(S.max,S.en+15);pass(60);count('sine');return{gain:Math.round(S.en-was)};};
export const ipasa=()=>{const n=S.aral.u;if(n<=S.aral.p||S.pagsusulit!==n)return null;const U=ARALIN[n-1],was={...S.hearts};S.pagsusulit=0;S.aral={...S.aral,p:n};S.max+=2;S.gold+=U.pera||0;for(const id of U.puso||[])S.hearts[id]=Math.min(10,(S.hearts[id]||0)+1);for(const k in U.binhi||{})add(k,U.binhi[k]);count('pasado');return{n,max:S.max,puso:Object.fromEntries((U.puso||[]).map(id=>[id,S.hearts[id]-(was[id]||0)]))};};
export const canTrain=()=>S.trained?'Your arms are still shaking from this morning. Again tomorrow.':S.en<TRAIN?'You are too tired to pound rice. Eat something first.':'';
export const train=stars=>{if(canTrain())return null;S.en-=TRAIN;S.trained=true;count('bayo');const was=S.max;S.max=Math.min(top(),S.max+[0,2,3,5][stars]);add('darak');pass(20);return{gain:S.max-was,max:S.max};};
// ---- alaga. Two hearts a day at most, one for petting and one for food. Nothing bad happens if you forget
// ids: kal, h0 to h5 for the hens, and the keys of ALAGA
export const TIWALA=3,LAMBING=8;
export const mine=()=>Object.keys(ALAGA).filter(k=>S.pets[k]);
// each hen is her own: a look, a nature and a favorite snack, always in this order
export const hen=id=>/^h\d$/.test(id)?HENS[id[1]]:null;
export const pet=id=>S.pets[id]||(S.pets[id]={n:'',b:0});
export const petName=id=>S.pets[id]&&S.pets[id].n||(id==='kal'?'Kalabaw':ALAGA[id]?ALAGA[id].n:hen(id)?hen(id).n:'Hen');
// a name is for good: once given it cannot be changed
export const named=id=>!!S.pets[id]?.n;
export const rename=(id,n)=>{if(named(id))return false;pet(id).n=String(n).replace(/\s+/g,' ').trim().slice(0,12).trim();return named(id);};
// version 121: where you told the dog to stay, in farm pixels, or null when she may come along
export const asoDito=q=>{S.asoDito=goodDito(q)?q.map(Math.round):null;};
export const offerFrom=who=>Object.keys(ALAGA).find(k=>{const a=ALAGA[k];return a.who===who&&!S.pets[k]&&!a.price&&(S.stat.sakay||0)>=(a.rides||0)&&(S.hearts[who]||0)>=(a.hearts||0);});
export const adopt=k=>{const a=ALAGA[k];if(S.pets[k])return'';if(a.price){if(S.gold<a.price)return'Not enough money.';S.gold-=a.price;}pet(k);count('alaga');return'';};
export const stroke=id=>{const p=pet(id);if(p.p===today())return null;p.p=today();const una=p.b;p.b=Math.min(10,p.b+1);count('lambing');const r={b:p.b,en:0,gain:p.b-una};if(id==='pusa'&&p.b>=TIWALA)r.en=dagLakas(p.b>=LAMBING?25:15);return r;};
export const treat=id=>(ALAGA[id]||hen(id)).eat.find(k=>has(k));
export const feed=id=>{const p=pet(id),k=treat(id);if(p.f===today()||!k)return null;add(k,-1);p.f=today();const una=p.b;p.b=Math.min(10,p.b+1);count('lambing');return{b:p.b,k,gain:p.b-una};};
// version 125: milk from the goat and wool from the sheep. It waits on her until you tap her, and does not pile up
export const handaAni=id=>{const k=ALAGA[id]?.ani,n=k&&S.pets[id]?.g;return n?{k,n}:null;};
export const aniin=id=>{const r=handaAni(id);if(!r)return null;delete S.pets[id].g;add(r.k,r.n);count(r.k,r.n);return r;};
// ---- games in the bayan
export const CAST=5,CASTS=6,PRESO=15;
const ilanHagis=()=>CASTS+(S.kwento.ben?2:0);
export const castsLeft=()=>S.isda[0]===today()?ilanHagis()-S.isda[1]:ilanHagis();
// what can bite right now: the hour and the rain decide
export const kagat=()=>Object.keys(ISDA).filter(k=>ISDA[k].on(S.min<720,S.min>=1080,S.rain));
export const nahuli=()=>Object.keys(ISDA).filter(k=>S.baul[k]).length;
export const castNote=()=>castsLeft()<1?'The fish have gone quiet. Come back tomorrow.':S.en<CAST?'You are too tired to fish. Eat something first.':'';
export const cast=()=>{if(castNote())return null;const l=kagat();S.isda=[today(),ilanHagis()-castsLeft()+1];S.en-=CAST;pass(10);let r=rnd()*l.reduce((s,k)=>s+ISDA[k].a,0);const k=l.find(q=>(r-=ISDA[q].a)<0)||l[0];return{k};};
// with Lolo's rod, two fish every cast
export const land=k=>{const n=nahuli()>7?2:1,bago=!S.baul[k];add(k,n);dinala(k,n);count('isda',n);S.baul[k]=(S.baul[k]||0)+n;if(bago)count('uri');return{n,bago,ilan:nahuli()};};
export const presoNote=()=>S.presoDay===today()?'You already trained today.':S.en<PRESO?'You are tired, so this one is gentle.':'';
export const preso=stars=>{count('preso');pass(15);if(presoNote())return null;S.presoDay=today();S.en-=PRESO;const was=S.max;S.max=Math.min(top(),S.max+stars);return{gain:S.max-was,max:S.max};};
// ---- the dagat: how big the waves are changes every day, 0 small to 2 big. Kai is on the beach until 6 pm
export const SURF=15,gisingSiKai=()=>S.min>=330&&S.min<1080,alonNgayon=()=>Math.floor(N(today()*3,5)*3);
export const alonNote=()=>S.alon.araw===today()?'You already brought home shells today, so this ride is just for fun.':!S.kwento.kai&&S.en<SURF?'You are tired, so this ride is just for fun.':'';
// the first ride of the day counts: shells, a heart, and a little stronger for good
export const umalon=(tama,kab)=>{count('alon');if(tama>11)count('sunod');const m=alonNote();pass(20);if(m)return null;S.alon.araw=today();S.en-=S.kwento.kai?0:SURF;const was=S.max,h=S.hearts.kai||0,dagdag=kab?[0,5,10][alonNgayon()]:0,n=kab+dagdag;S.max=Math.min(top(),S.max+1);S.hearts.kai=Math.min(10,h+1);if(n)add('kabibe',n);return{n,dagdag,puso:S.hearts.kai-h,gain:S.max-was,max:S.max};};
// seashells on the sand. New ones wash up after three nights
export const mayKabibe=i=>(S.dagat[i]||0)<=today();
export const pulutin=i=>{if(!MAPS.dagat.kabibe[i]||!mayKabibe(i))return false;S.dagat[i]=today()+3;add('kabibe');dinala('kabibe');return true;};
export const sungka=won=>{count('laro');pass(40);if(!won)return false;count('sungka');if(S.sungkaDay===today()||(S.hearts.andres||0)>=10)return false;S.sungkaDay=today();S.hearts.andres=(S.hearts.andres||0)+1;return true;};
// ---- the bayan. Kuya Dong drives there from 6 am to 6 pm, and waits to bring you home at any hour
export const FARE=15,LAST=1080;
// The jeep is at the farm from 6 am to 6 pm. When Kuya Dong is over for hapunan it waits until he goes home
export const dyipDito=()=>!!visiting()||(S.min>=360&&S.min<LAST)||(S.guest.includes('dong')&&S.min>=LAST&&S.min<CLOSE);
export const person=id=>FOLK[id]||TAO[id];
export const rideNote=()=>S.map==='farm'&&S.min>=LAST?dyipDito()?'Kuya Dong is here for hapunan tonight. He drives to the bayan again at 6 in the morning.':'The last jeepney to the bayan left at 6 pm. Kuya Dong comes back at 6 in the morning.':'';
export const ride=()=>{if(rideNote())return null;const free=S.kwento.dong||S.gold<FARE;if(!free)S.gold-=FARE;pass(30);if(S.map==='farm')count('sakay');return{free:!!free};};
export const meet=id=>{if(S.met[id])return false;S.met[id]=1;count('kilala');return true;};
export const marketDay=()=>TIANGGE.includes(S.day);
// what buyers hope for today: three things you could have in this season
export const PRODUCE=[...Object.keys(CROPS),'niyog','mangga','sampalok','papaya','malunggay','kalamansi','itlog','gatas','lana'];
export const wanted=()=>{const l=PRODUCE.filter(k=>CROPS[k]?CROPS[k].in.includes(S.season):k==='mangga'?S.season===1:k!=='lana'||S.pets?.tupa),o=[];for(let i=0;o.length<3;i++)o.push(l.splice(Math.floor(N(today()+i*7,S.year+i)*l.length),1)[0]);return o;};
// the first ten of a kind sell at the market price, the rest at the usual one
export const MANY=10,many=()=>S.kwento.puring?20:MANY;
export const offer=(k,more=0)=>{const p=ITEMS[k][1];return(S.mkt[k]||0)+more>=many()?price(k):Math.round(p*(wanted().includes(k)||bida(k)?1.5:1.1)*(marketDay()?1.25:1));};
export const offers=(k,n)=>{let g=0;for(let i=0;i<n;i++)g+=offer(k,i);return g;};
export const trade=(k,n)=>{n=Math.min(n,S.inv[k]||0);if(!n||!PRODUCE.includes(k))return 0;const g=offers(k,n);add(k,-n);S.mkt[k]=(S.mkt[k]||0)+n;S.gold+=g;count('sold',n);count('palengke',n);count('earned',g);return g;};
// what each seller has. A polite tawad takes 10% off for the rest of the day
export const tinda=id=>{const l=id==='puring'?Object.keys(CROPS).filter(k=>!CROPS[k].in.includes(S.season)).concat(S.season===1?[]:['mangga']).map(k=>[k,ITEMS[k][1]*2.2]):id==='ben'?[['bangus',95]]:id==='tonyo'?[['manok',65],['baboy',82],['buntot',115]]:[];return l.map(([k,p])=>({k,p:Math.round(p*(S.tawad[id]?.9:1)*(id==='tonyo'&&S.kwento.tonyo?.8:1))}));};
export const give=(id,k)=>{const f=person(id);if(!f||S.gave[id]||!has(k)||!k.startsWith('d_'))return null;S.bigayAraw={...S.bigayAraw,[id]:today()};const i=info(k),love=f.love.includes(i.dish),was=S.hearts[id]||0,now=Math.min(10,was+(love?2:1)+(i.stars===3?1:0)+(i.mine?1:0)+(kaarawan()===id?2:0)+(tampok()==='puso'?2:0));add(k,-1);S.gave[id]=true;S.hearts[id]=now;count('bigay');
 const seed=Object.keys(CROPS).filter(c=>CROPS[c].in.includes(S.season)),gift=f.gift.map(g=>g==='seeds'?'s_'+seed[Math.floor(rnd()*seed.length)]:g),n=f.gift[0]==='seeds'?3:1;for(const g of gift)add(g,n);
 const t=S.told[id]||0,story=t<3&&now>=(t+1)*3?f.story[t]:null;if(story)S.told[id]=t+1;return{love,hearts:now,gain:now-was,gift,n,story,bday:kaarawan()===id,line:love?f.yes:f.ok};};
// ---- words. Each is a plant: it grows one step a day when used, and is ripe after three
export const today=()=>(S.year-1)*TAON+S.buwan*DAYS+S.day+(S.lipat||0);
export const learn=l=>l.filter(k=>{if(!W[k]||S.words[k])return false;S.words[k]={n:0,d:today()};return true;});
export const use=l=>{const ripe=[];for(const k of l){const w=S.words[k];if(!w){learn([k]);continue;}if(w.n>2||w.d>=today())continue;w.n=Math.min(3,w.n+(tampok()==='wika'?2:1));w.d=today();if(w.n===3){count('ripe');ripe.push(k);w.r=tunayNaAraw();w.b=0;}}return ripe;};
// version 115: a ripe word comes back after real days, not game days: 3, then 7, 21, 60. It stays ripe; it only asks for water
export const BALIK=[3,7,21,60];
export const tunayNaAraw=()=>{const d=new Date();return Math.floor((Date.now()-d.getTimezoneOffset()*6e4)/864e5);};
// a farm from before version 115 has ripe words with no real date: their wait starts the first time we look
export const uhawBa=k=>{const w=S.words[k];if(!W[k]||!w||w.n!==3)return false;const t=tunayNaAraw();if(!(w.r<=t)){w.r=t;w.b=w.b||0;return false;}return t-w.r>=BALIK[Math.min(BALIK.length-1,w.b||0)];};
export const uhaw=()=>Object.keys(S.words).filter(uhawBa).sort((a,b)=>S.words[a].r-S.words[b].r);
// remembered: the next wait is longer. Forgotten: it comes back in 3 days. Either way it stays ripe
export const dilig=(k,ok)=>{const w=S.words[k];if(!w||w.n!==3)return;w.b=ok?Math.min(BALIK.length-1,(w.b||0)+1):0;w.r=tunayNaAraw();return BALIK[w.b];};
export const isRipe=k=>S.words[k]?.n===3;
export const due=()=>Object.keys(S.words).filter(k=>W[k]&&S.words[k].n<3&&S.words[k].d<today()).sort((a,b)=>S.words[a].d-S.words[b].d);
// ---- what Lola asks, once a day. Only things you can get now
export const newUtos=()=>{
 const can=new Set(BRING.filter(k=>has(k))),g=Object.values(S.grid);for(const o of g){if(o.k)can.add(o.k);if(o.t==='egg')can.add('itlog');if(o.t==='stump')can.add('kahoy');if(o.t==='rock')can.add('bato');}can.add('malunggay');can.add('sampalok');if(S.season===1)can.add('mangga');
 const jobs=[];if(g.filter(o=>o.k&&!ripe(o)&&!o.wet).length>2)jobs.push('dilig');if(g.filter(o=>o.t==='weed').length>2)jobs.push('damo');if(!S.fed&&has('darak'))jobs.push('manok');if(!S.petted)jobs.push('kalabaw');if(has('palay'))jobs.push('kanin');if(!S.trained)jobs.push('bayo');
 const any=l=>l[Math.floor(rnd()*l.length)];S.utosDay=today();
 if(jobs.length&&rnd()<.4){const j=any(jobs);S.utos={k:'do',j,from:S.stat[JOB[j].s]||0};}else{const item=any([...can]);S.utos={k:'bring',item,n:1+Math.floor(rnd()*Math.min(3,Math.max(2,S.inv[item]||0))),f:Math.floor(rnd()*ASK.length)};}
 learn(utosWords());return S.utos;};
export const utosWords=(u=S.utos)=>u.k==='do'?JOB[u.j].w:[ASK[u.f][2],NUMW[u.n],u.item];
export const utosText=(u=S.utos)=>u.k==='do'?{t:JOB[u.j].t,e:JOB[u.j].e}:{t:ASK[u.f][0]+' '+NUM[u.n]+' '+ITEMS[u.item][0].toLowerCase()+'.',e:ASK[u.f][1]+' '+NUME[u.n]+' '+(BILANG[u.item]?BILANG[u.item][u.n>1?1:0]:W[u.item][1])+'.'};
// where to find what Lola asks for, today
export const hanapan=k=>{const n=ITEMS[k][0],g=Object.values(S.grid).filter(o=>o.k===k);
 if(CROPS[k])return g.some(ripe)?n+' is ripe on your farm. Pick it with Kamay (hand).':g.length?n+' is growing on your farm. Water it and wait until it is ripe.':'Grow it. Aling Nena sells the seeds down the road, and it takes '+CROPS[k].d+' days.';
 if(k==='itlog')return g.length||Object.values(S.grid).some(o=>o.t==='egg')?'There is an egg by the coop. Pick it up with Kamay (hand).':'Feed the hens with darak, then look by the coop in the morning.';
 if(k==='kahoy')return'Clear a stump with the Itak (farm knife), or look in the gubat (forest).';
 if(k==='bato')return'Break a rock with the Itak (farm knife), or look in the gubat (forest).';
 const t=MAPS.farm.trees.filter(q=>q[0]===k);return!t.length?'Look for it in the bayan.':t.some(q=>treeReady(...q))?n+' is ready on a tree on your farm. Tap the tree with Kamay (hand).':t.some(q=>bataPa(q[1],q[2]))?'It grows on a tree on your farm, but the tree is still young. Look again in a few days.':k==='mangga'&&S.season!==1?'It grows on the mangga tree on your farm, but mangga ripens only in Marso, Abril and Mayo.':'It grows on a tree on your farm, but you already shook it today. Look again tomorrow.';};
// a few things to choose from: the right one and others from your bayong, the same ones until Lola asks for something else
// version 149: the tray is drawn fresh for each thing Lola asks for (it used to be the same all day) and stays as it is until that thing is given
export const pagpipilian=(u=S.utos,max=6,r=Math.random)=>{const meron=k=>S.inv[k]>0&&ITEMS[k]&&W[k];
  if(Array.isArray(u.tray)&&u.tray.includes(u.item)&&new Set(u.tray).size===u.tray.length){const l=u.tray.filter(k=>k===u.item||meron(k));if(l.length===u.tray.length)return l;}
  const iba=Object.keys(S.inv).filter(k=>meron(k)&&k!==u.item);for(let i=iba.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[iba[i],iba[j]]=[iba[j],iba[i]];}const l=iba.slice(0,max-1);l.splice(Math.floor(r()*(l.length+1)),0,u.item);u.tray=l;return l;};
export const utosDone=(u=S.utos)=>u.k==='do'?[Math.min(JOB[u.j].n,(S.stat[JOB[u.j].s]||0)-u.from),JOB[u.j].n]:[Math.min(u.n,S.inv[u.item]||0),u.n];
export const lolaWaits=()=>{if(!S.intro||S.lang<0)return false;if(!S.utos)return S.utosDay<today();const[a,b]=utosDone();return a>=b;};
export const finishUtos=()=>{const u=S.utos;if(!u)return null;const[a,b]=utosDone();if(a<b)return null;if(u.k==='bring')add(u.item,-u.n);const gone=use([...utosWords(),'salamat']),l=Object.keys(CROPS).filter(k=>CROPS[k].in.includes(S.season)),seed='s_'+l[Math.floor(rnd()*l.length)];add(seed,3);const lakas=dagLakas(15);S.utos=null;count('utos');return{seed,lakas,ripe:gone};};
export const lessonFor=id=>S.lang>=0&&S.lessonDay[id]!==today()?LESSON[id]?.[S.lesson[id]||0]||null:null;
// ---- usap: once a neighbor has taught you all they know, you answer in whole sentences. One a day with each of them
export const usapFor=id=>S.lang>=0&&USAP[id]&&(S.lesson[id]||0)>=LESSON[id].length&&S.usapDay[id]!==today()&&S.lessonDay[id]!==today()?USAP[id][(S.usap[id]||0)%USAP[id].length]:null;
// the second time around, the English starts hidden
export const usapUlit=id=>(S.usap[id]||0)>=USAP[id].length;
// is this the start of a right answer? Some sentences can be said in more than one order
// version 149: which night creature comes next and how long until then. Never the same one twice running; the wait changes each time and gets a little shorter as the night goes on (n = how many came already, lv = how deep the night is)
export const nilalang=(dati,n=0,lv=1,r=Math.random)=>{const l=['ramo','duw','kapre'].filter(k=>k!==dati);return{k:l[Math.min(l.length-1,r()*l.length|0)],hintay:(lv>1?5:9)*(.75+r()*.5)*Math.max(.7,1-.05*n)};};
export const haloUsap=(u,r=Math.random)=>{let o=u.s.map((_,i)=>i);if(o.length<2)return o;for(let n=0;n<30;n++){for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]];}if(!tamaBa(u,o))return o;}o=u.s.map((_,i)=>i).reverse();return tamaBa(u,o)?[...o.slice(1),o[0]]:o;};
export const tamaBa=(u,l)=>[u.s.map((_,i)=>i),...(u.o||[])].some(o=>l.every((i,n)=>u.s[i][0]===u.s[o[n]][0]));
export const nausap=id=>{const u=usapFor(id);if(!u)return null;S.usap[id]=(S.usap[id]||0)+1;S.usapDay[id]=today();count('usap');const was=S.hearts[id]||0;S.hearts[id]=Math.min(10,was+1);return{gain:S.hearts[id]-was,ripe:use(u.w||[])};};
export const endLesson=id=>{S.lesson[id]=(S.lesson[id]||0)+1;S.lessonDay[id]=today();};
// the first six come one after the other, because they teach. After that three cards are open, one from each group,
// and any of them can go to the back. Something you did without seeing its card counts too. Lola counts a few each day, so there is always something left for tomorrow
const ID=g=>g[1]+g[2],UNA=6,KAILANGAN={bukas:'banga1',salo:'proy3',tabi:'proy1'};
// ---- today at a glance (version 74), for the bell: who is where and when. on: ngayon (now), mamaya (later), tapos (over), araw (all day)
export const ngayon=()=>{const l=[],m=S.min,d=today(),T=(a,b)=>m<a?'mamaya':m<b?'ngayon':'tapos',o=(k,p,t,oras,on,s='')=>l.push({k,p,t,oras,on,s});if(!S.intro||S.dalaw)return l;{const n=panahonNatitira();o('panahon','araw',SEASONS[S.season]+': '+SEASON_SABI[S.season],n+(n>1?' days left':' day left'),'araw','Grows now: '+panahonTanim(S.season)+'.');}
 if(S.sakit)o('sakit','mukha:lola','You have '+SAKIT[S.sakit].n,'','ngayon','Talk to Lola at home: she has a remedy.');
 {const q=tulongNgayon();if(q)o('tulong','mukha:'+TULONG[q.k].who,person(TULONG[q.k].who).n+' asked for your help','before 2 pm',m>840?'tapos':'ngayon');}
 o('dyip','mukha:dong','Jeepney to the bayan','6 am to 6 pm',T(360,LAST),S.guest.includes('dong')&&m>=LAST&&m<CLOSE?'Kuya Dong stays for hapunan.':'Kuya Dong brings you home at any hour.');
 {const t=S.tinda;if(t?.b>1){const n=t.slot.reduce((a,q)=>a+(q?q[1]:0),0);o('tinda','mukha:lola','Lola minds your tindahan','7 am to 6 pm',T(420,1080),n?n+(n>1?' dishes':' dish')+' on the shelf.':'The shelf is empty.');}}
 {const k=S.kain;if(k?.b>2)o('kain','kanin','Lunch at your '+(k.pangalan||'kainan'),'11 am to 2 pm',k.tanghali===d&&!k.pila.length?'tapos':T(660,840),k.tanghali===d&&!k.pila.length?'Lunch is done for today.':m>=840?'Lunch is over. Come tomorrow.':'Be there to take the orders.');}
 if(S.guest.length)o('hapunan','mukha:'+S.guest[0],'Hapunan with '+sinoBisita(),'5 pm to 10 pm',S.served?'tapos':T(OPEN,CLOSE),S.served?'Served ✓':unaPa()?'Lola is cooking. Just be home.':'Serve an ulam at home.');
 if(naipasa(23)&&!pistahan())o('sine','flag','Movie night at the plaza','from 5 pm',S.sine===d?'tapos':T(SINE_ORAS,1440),S.sine===d?'Watched ✓':'');
 if(isFiesta())o('fiesta','araw','Fiesta: '+TAMPOK[S.buwan].n,'all day','araw','Bring a dish to the long table by the road.');
 if(flores())o('flores','bulaklak','Flores de Mayo','all day','araw',floresNa()?'You offered your flowers. ✓':'Offer flowers at the church in the bayan.');
 if(bisperas())o('taon','torotot','Bagong Taon tonight','from 6 pm',talonNa()?'tapos':T(HATING,1440),talonNa()?'You jumped ✓':'Jump at the long table, or at home before you sleep.');
 if(unangEnero())o('taon','torotot','Manigong Bagong Taon!','all day','araw',talonNa()?'You jumped ✓':'Happy New Year. Jump at the long table by the road.');
 if(marketDay())o('tiangge','piso','Market day in the bayan','all day','araw','Buyers there pay more today.');
 if(likhaOn())o('likha','mukha:joy',likhaOn().t,'all day','araw','With Teacher Joy in the bayan.');
 if(ligaNow())o('liga','flag','Liga at the court','all day','araw');
 {const b=kaarawan();if(b)o('kaarawan','mukha:'+b,(b==='lola'?'Lola':person(b).n)+'’s birthday','all day','araw','Bring a dish you cooked.');}
 for(const id in S.buwanan){const n=natitiraBuwan(id);if(n)o('katulong'+id,'mukha:'+id,KATULONG[id].n+' '+KATULONG[id].g+' for you','all day','araw',n+(n>1?' days':' day')+' left.');}
 for(const q of ginagawa())if(q.d)o('gawa'+q.k,'mukha:isko','Mang Isko is building the '+q.n,'','araw','Ready '+kailan(q.d)+'.');
 if(S.rain)o('ulan','tubig','Rain today','all day','araw','Your crops are watered.');
 const R={ngayon:0,araw:1,mamaya:2,tapos:3};return l.map((q,i)=>[R[q.on],i,q]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(q=>q[2]);};
// In the morning, what you already did before today is paid and crossed off, so no card starts the day full
// version 130: a finished goal pays more as the farm is built up: 40, then 20 more for each building
export const gantimpala=()=>40+20*Math.min(4,S.gawa||0);
export const singil=()=>{const l=[];if(S.dalaw||S.goal<UNA)return l;for(let g;g=Object.keys(GRUPO).flatMap(pila).find(q=>tapat(q)>=q[2]);){S.nagawa[ID(g)]=1;S.goal++;S.gold+=gantimpala();l.push(maikli(g));}return l;};
// ---- balita: news for the bell, newest first. One line a day for each kind, gone after two days
export const mgaBalita=()=>S.balita.filter(q=>today()-q.d<2);
export const ibalita=({k,p='',t,s='',g='',x})=>{if(S.dalaw)return;const i=S.balita.findIndex(q=>q.k===k&&q.d===today()),was=i<0?null:S.balita.splice(i,1)[0],unread=was&&i<S.bago,o={k,p,g,d:today(),m:S.min};
 if(x){o.x=[...new Set([...(was&&was.x||[]),...x])];s=o.x.join(', ');}
 S.balita=[{...o,t,s},...mgaBalita()].slice(0,12);S.bago=Math.min(S.balita.length,S.bago+(unread?0:1));};
export const maikli=g=>S.maikli&&MAIKLI[ID(g)]||g[0];
const tapat=g=>Math.min(g[2],S.stat[g[1]]||0);
const pila=k=>GOALS.slice(UNA).filter(g=>GRUPO[k][2].includes(g[1])&&!S.nagawa[ID(g)]&&(!KAILANGAN[g[1]]||S.nagawa[KAILANGAN[g[1]]])&&(k!=='bayan'||g[1]==='sakay'||S.nagawa.sakay1)&&!GOALS.some(q=>q[1]===g[1]&&q[2]<g[2]&&!S.nagawa[ID(q)])).sort((a,b)=>(S.laktaw[ID(a)]||0)-(S.laktaw[ID(b)]||0));
export const kard=()=>S.goal<UNA||S.dalaw?[]:Object.keys(GRUPO).map(k=>{const l=pila(k),g=l[0];return g&&{k,g,id:ID(g),n:tapat(g),iba:l.length>1};}).filter(Boolean);
export const palit=k=>{const l=pila(k);if(l.length<2)return false;S.laktaw[ID(l[0])]=Math.max(0,...Object.values(S.laktaw))+1;S.una=k;return true;};
export const ilanTapos=()=>Object.keys(S.nagawa).length;
export const pahingaLista=()=>S.goal>=UNA&&S.listahan[0]===today()&&S.listahan[1]>=PARAMI;
export const goalNow=()=>{if(S.dalaw)return null;if(S.goal<UNA)return GOALS[S.goal];if(pahingaLista())return null;const l=kard();return(l.find(q=>q.k===S.una)||l[0])?.g||null;};
export const mayGoal=()=>!S.dalaw&&ilanTapos()<GOALS.length;
export const checkGoal=()=>{const g=S.dalaw||pahingaLista()?null:(S.goal<UNA?[GOALS[S.goal]]:[...kard().map(q=>q.g),...Object.keys(GRUPO).flatMap(pila)]).find(q=>tapat(q)>=q[2]);if(g){S.nagawa[ID(g)]=1;S.goal++;S.listahan=[today(),S.listahan[0]===today()?S.listahan[1]+1:1];S.gold+=gantimpala();return maikli(g);}return null;};
export const nextDay=late=>{
 const note=[],dar=bukasGuests();{const q=S.iskolar;if(q?.hintay&&q.hintay[2]<=today()+1){q.sulat.unshift(q.hintay);if(q.sulat.length>24)q.sulat.length=24;const b=ISKOLAR.bata[q.hintay[0]];q.hintay=null;q.bago=1;note.push('A letter came from '+b+', the child you sent to school. Read it at Teacher Joy’s in the bayan.');}
  if(!S.alam.lago&&pondoBukas()){S.alam.lago=1;note.push('Kapitan Rey has new plans for the town, and Teacher Joy knows children who cannot pay for school. Talk to them in the bayan.');}}if(!S.alam.panahon&&S.intro&&today()<DAYS){S.alam.panahon=1;learn([PANAHON_W[S.season]]);const n=panahonNatitira()-1;note.push('Lola: “Each plant has its seasons, apo.” It is '+SEASONS[S.season]+' now, '+SEASON_SABI[S.season]+', for '+n+' more days. Each seed says when it grows, and a plant out of its season withers when the season changes. The bell shows the days left.');}kainanBenta(true);{const b=tindaBenta(true);if(b.length)note.push('Your tindahan sold '+b.length+' more today: '+peso(b.reduce((n,q)=>n+q.p,0))+' is in the tin.'+(b.some(q=>q.puso)?' Your suki '+b.filter(q=>q.puso).map(q=>q.who).join(' and ')+' ♥ +1.':''));if(!S.alam.tinda&&!S.tinda.b&&tindaKaya()){S.alam.tinda=1;note.push('Mang Isko heard about your cooking. He wants to see you at his karpinterya in the bayan.');}if(!S.alam.kahon&&S.stat.cook){S.alam.kahon=1;note.push('Lola: “Apo, ang luto mo ay para sa tao, hindi para sa kahon. Kainin mo, ibigay mo, o ilagay mo sa tindahan.” Your cooking is for people, not for the crate. Eat it, give it, or put it in your tindahan.'+(S.tinda.b?'':tindaKaya()?' Mang Isko in the bayan can build you one.':' Cook '+(TINDA.luto-tindaLuto())+' more times and Mang Isko in the bayan can build you one.'));}if(!S.alam.tinda2&&tindaLaki()&&!S.tinda.up){S.alam.tinda2=1;note.push('People in the bayan talk about your tindahan. Mang Isko wants to make it bigger: go and see him.');}}tapusinNila();count('sleep');const basa=S.rain;const fed=mine().filter(k=>S.pets[k].f===today()&&S.pets[k].b>=TIWALA),twice=k=>S.pets[k].b>=LAMBING?2:1,henFed=S.fed;
 for(const k in S.grid){const o=S.grid[k];if(o.t!=='soil')continue;if(o.k)delete o.z;else if(S.goal>3&&!punla(...k.split(',').map(Number))&&(o.z=(o.z||0)+1)>=BARE){delete S.grid[k];continue;}if(o.k&&o.wet)o.age=Math.min(CROPS[o.k].d,o.age+1);o.wet=o.wet===2;}
 for(const q of[...S.lupa,...(S.lawa||[])]){const d=q.isda;if(d&&d.g<3){d.g+=d.f===today()?1:.5;if(d.g>=3)note.push('The '+d.k+' in your pond are big. Tap the pond to catch them.');}}
 if(!S.alam.lupa&&S.gold>=PRESYO[0]&&!ilanLupa()){S.alam.lupa=1;note.push('Kapitan Rey says the wild land below your farm needs a farmer. Talk to him at the plaza in the bayan.');}
 S.day++;if(S.day>DAYS){S.day=1;S.buwan=(S.buwan+1)%12;if(!S.buwan)S.year++;S.fiesta=false;const was=S.season;S.season=BUWAN[S.buwan][2];note.push(BUWAN[S.buwan][0]+', '+BUWAN[S.buwan][1]+', has begun.'+(was===S.season?'':' It is '+SEASONS[S.season]+' now, '+SEASON_SABI[S.season]+'.'));if(was!==S.season)learn([PANAHON_W[S.season]]);
  // version 84: a new farm's first Amihan is only two weeks. That one time, what is in the ground may finish (huli): it ripens once more and does not grow back
  let dead=0,huli=0;const una=unangPalit();for(const k in S.grid){const o=S.grid[k];if(!o.k)continue;if(CROPS[o.k].in.includes(S.season)){delete o.huli;continue;}if(punla(...k.split(',').map(Number)))continue;if(una&&was!==S.season){o.huli=1;huli++;}else if(!o.huli||was!==S.season){S.grid[k]={t:'weed'};dead++;}}
  if(huli)note.push('Amihan, your first season, was short, so the '+huli+(huli>1?' plants':' plant')+' in the ground may finish this once. Keep watering and pick when ripe; they will not grow back. From now on, a plant out of its season withers.');if(dead)note.push(dead+' plants withered in the new season.');
  if(S.kwento.liza){add('itlog',3);add('malunggay',3);note.push('From Ate Liza and your inaanak: +3 itlog, +3 malunggay.');}
  if(S.kwento.joy){add('s_'+BIDA[S.buwan],5);note.push('From the children: +5 '+ITEMS[BIDA[S.buwan]][0].toLowerCase()+' seeds.');}}
 for(const id in S.buwanan)if(!natitiraBuwan(id)){delete S.buwanan[id];note.push(KATULONG[id].n+'\u2019s month of helping is done. You can hire again at the plaza in the bayan.');}
 S.rain=uulan(S.day,true);umagaKainan(note);tulongUmaga();
 // now and then a cold, a cough or a headache: mostly after rain or a night outside. It costs nothing and is gone by the next day
 S.sakit=S.sakit||!S.intro?'':late||rnd()<(basa?.35:.03)?Object.keys(SAKIT)[late==='hilo'?2:Math.floor(rnd()*3)]:'';if(S.sakit)note.push('You woke up with '+SAKIT[S.sakit].n+'. Talk to Lola at home: she has a remedy.');
 for(const k in S.grid){const o=S.grid[k];if(o.t==='patubig'){for(const[a,b]of around(...k.split(',').map(Number))){const q=S.grid[a+','+b];if(q&&q.t==='soil')q.wet=true;}}if(S.rain&&o.t==='soil')o.wet=true;}
 if(S.rain)note.push('It is raining. Your crops are watered.');
 if(tapos('esk')){let n=0;for(const k in S.grid){const o=S.grid[k];if(n<6&&o.k&&!o.wet&&!ripe(o)){o.wet=true;n++;}}if(n)note.push('The school children watered '+n+' of your plants.');}
 if(tapos('pan')){add('pandesal',2);note.push('2 hot pandesal are waiting at the door.');}
 {let n=0;for(const b of S.banga)if(b&&b.n>0&&--b.n<1)n++;if(n)note.push(n>1?n+' banga are ready to open.':'A banga is ready to open.');}
 let eggs=0;if(S.fed)for(let i=0;i<S.hens;i++){for(let t=0;t<12;t++){const[ex,ey]=MAPS.farm.itlog,k=(ex+Math.floor(rnd()*7))+','+(ey+(rnd()<.5?0:1));if(!S.grid[k]&&!MAPS.farm.solid.has(k)){S.grid[k]={t:'egg'};eggs++;break;}}}
 if(eggs)note.push(eggs+(eggs>1?' eggs are':' egg is')+' waiting by the coop.');
 if(henFed)for(let i=0;i<S.hens;i++)if((S.pets['h'+i]||{b:0}).b>=LAMBING&&rnd()<.35){add('itlog');note.push(petName('h'+i)+' left an extra egg in your bayong.');}
 for(const k of fed){const nm=petName(k),n=twice(k);
  if(k==='aso'){const seed=Object.keys(CROPS).filter(c=>CROPS[c].in.includes(S.season)),l=['kahoy','bato','niyog','luya','s_'+seed[Math.floor(rnd()*seed.length)]],g=l[Math.floor(rnd()*l.length)];add(g,n);note.push('From '+nm+': +'+n+' '+info(g).name.toLowerCase()+'.');}
  if(k==='itik'){add('itlogitik',n);note.push('From '+nm+': +'+n+(n>1?' duck eggs.':' duck egg.'));}
  if(k==='biik'){const g=rnd()<.5?'gabi':'luya';add(g,n);note.push('From '+nm+': +'+n+' '+g+'.');}
  if(k==='kambing'){let e=0;for(const q of Object.keys(S.grid))if(e<n*3&&S.grid[q].t==='weed'){delete S.grid[q];e++;}if(e)note.push(nm+' ate '+e+' weed'+(e>1?'s':'')+' in the field.');const p=S.pets[k];if(!p.g){p.g=n;note.push(nm+' has milk.');}}
  if(k==='tupa'){const p=S.pets[k];if(!p.g&&(p.w=(p.w||0)+1)>=LANA){delete p.w;p.g=n;note.push(nm+' is fluffy again. Her wool is ready to cut.');}}}
 if(S.petted){S.milk=true;note.push((petName('kal')==='Kalabaw'?'The kalabaw':petName('kal'))+' has milk.');}
 for(let i=0;i<3;i++){const k=MAPS.farm.cells[Math.floor(rnd()*220)].join();if(!S.grid[k])S.grid[k]={t:'weed'};}
 S.plowed=0;S.kfed=S.fed=S.petted=S.rest=S.trained=S.served=S.called=false;S.dasal=false;S.trees={};S.soldToday={};S.mkt={};S.tawad={};S.gave={};S.min=360;S.en=late?Math.round(S.max*.6):S.max;S.guest=dar;if(S.guest.length)S.lastGuest=today();S.hilo=0;
 if(S.guest.length)note.push(S.guest.map(k=>FOLK[k].n).join(' and ')+(S.guest.length>1?' are':' is')+' coming for hapunan at 5 pm. '+(unaPa()?'Lola is cooking this time. Just be home to serve it.':FOLK[S.guest[0]].wish+' Tap the bell to see what you need.'));
 {const b=kaarawan();if(b)note.push((b==='lola'?'It is Lola’s birthday! Bring her a dish you cooked.':'It is '+person(b).n+'’s birthday! A dish today is worth 2 more hearts.'));}
 if(tampok()&&!isFiesta())note.push(TAMPOK[S.buwan].t);if(tampok()==='pasko'){S.gold+=500;note.push('Maligayang Pasko! Aguinaldo from Lola: +₱500.');}
 for(const q of DAGDAG)if(q.b===S.buwan&&q.d===S.day&&(q.k!=='taon'||unangEnero()))note.push(q.t);
 if(likhaOn())note.push(likhaOn().t+', with Teacher Joy in the bayan.');if(ligaNow())note.push('Liga today at the court!');
 if(marketDay())note.push('Market day in the bayan! Buyers there pay more today. Kuya Dong waits by the sign down the road.');
 // a request that could not be done (the crop withered, say) is forgotten, with no harm
 if(S.utos&&today()-S.utosDay>3&&!lolaWaits())S.utos=null;
 if(S.intro&&S.lang>=0&&!S.utos)note.push('Lola has something to ask you.');
 for(const q of ginagawa())if(S.yari?.[q.k]===today())note.unshift('Tapos na, your '+q.n+' is finished: go outside and see!');
 if(late)note.unshift(late==='hilo'?'You fainted from tiredness. Kuya Dong carried you home, and you woke up still tired.':late==='bahay'?'You stayed up past midnight, fell asleep on the floor and woke up tired.':'You fell asleep outside and woke up tired.');if(isFiesta())note.push('Fiesta today: '+TAMPOK[S.buwan].n+'! Bring a dish to the long table by the road.');
 return note;};
// ---- no lakas left. You walk slowly, and after HILO minutes on your feet you faint. It costs you time, never money or things
export const HILO=90,ubos=()=>S.en<1;
export const faint=()=>{S.hilo=0;count('hilo');if(S.min>=1200)return false;S.min+=120;S.en=30;return true;}; // false: it is late, sleep until morning
// ---- resting. The duyan skips part of the day and gives lakas back while you swing
export const NAP=[['tanghali',720],['merienda',900],['gabi',1080]],SWING=8;
export const naps=()=>NAP.filter(n=>n[1]>S.min+10);
export const doze=m=>{S.min+=m;S.en=Math.min(S.max,S.en+m*SWING/60);};
// ---- coming back after time away. Nothing on the farm changes while the game is closed
// ---- kumusta ngayon (version 147): what a neighbor has to say today. The same person says the same thing all day; tomorrow, or when the rain
// starts or evening comes, it is something else. They remember the dish you brought (S.bigayAraw) and what was built (S.gawaAraw). Nothing is counted,
// and a day without asking loses nothing. It prefers a line with at most one word that is not in your Kwaderno yet
const kumustaSalita=tl=>tl.replace(/[\[\]]/g,'').split(' ').map(x=>x.split('|')[0].toLowerCase().replace(/[^a-zñ-]/g,'')).filter(k=>W[k]);
export const kumustaNi=id=>{const t=today(),g=S.bigayAraw?.[id],[b,d]=[S.buwan,S.day],bukas=petsa(t+1),T=TAMPOK[bukas[0]];let ks;
 if(kaarawan()===id)ks=['kaarawan'];else if(g===t)ks=['kanina'];else if(g===t-1)ks=['kahapon'];else if(S.gawaAraw>0&&t-S.gawaAraw<3&&id!=='lola'&&N(t,id.length)<.6)ks=['gawa'];
 else if(flores())ks=['flores'];else if(unangEnero())ks=['bagongtaon'];else if(TAMPOK[b].d===d)ks=['tampok'];else if(flores(...bukas))ks=['floresbukas'];else if(T.d===bukas[1])ks=[T.k==='pasko'?'pasko':T.k==='pista'?'pista':T.mesa?'handaan':'kahit'];
 else ks=[...(S.rain?['ulan','ulan']:S.season===1?['init']:S.season===0?['lamig']:['tagulan']),S.min<540?'umaga':S.min>=1080?'gabi':S.min>=660&&S.min<810?'tanghali':'kahit','kahit'];
 const m=S.kumusta?.[id];if(Array.isArray(m)&&m[0]===t&&ks.includes(m[1])&&KUMUSTA[m[1]][m[2]]){const q=KUMUSTA[m[1]][m[2]];return{k:m[1],i:m[2],tl:q[0],en:q[1],sagot:q[2]};}   // what they already told you today stays
 let l=ks.flatMap(k=>KUMUSTA[k].map((q,i)=>[k,i,kumustaSalita(q[0]).filter(w=>!S.words[w]).length]));const konti=l.filter(q=>q[2]<2);if(konti.length)l=konti;
 let h=t*7+3;for(const c of id)h+=c.charCodeAt(0);const[k,i]=l[h%l.length],q=KUMUSTA[k][i];return{k,i,tl:q[0],en:q[1],sagot:q[2]};};
// you asked: the words of their line join the Kwaderno and grow like any word you use
export const kumusta=id=>{const q=kumustaNi(id);S.kumusta={...S.kumusta,[id]:[today(),q.k,q.i]};count('kumusta');return{...q,hinog:use(kumustaSalita(q.tl))};};
// ---- pabaon ni Lola (version 145): one small thing from Lola on each real day you open the game. S.pabaon is the real date of the last one,
// S.pabaonN only picks the next note. Nothing counts the days away: a missed day changes nothing. A new farm gets its first one the day after it starts
export const arawTotoo=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
export const pabaonHanda=t=>!HOME&&!!S.intro&&S.lang>=0&&arawTotoo(t)>(typeof S.pabaon==='string'?S.pabaon:'');
export const pabaon=t=>{if(!pabaonHanda(t))return null;const i=((S.pabaonN|0)%PABAON.length+PABAON.length)%PABAON.length,[k,n,tl,en]=PABAON[i];S.pabaon=arawTotoo(t);S.pabaonN=i+1;if(k==='piso')S.gold+=n;else add(k,n);return{k,n,tl,en};};
export const away=()=>S.seen?Math.max(0,Date.now()-S.seen)/36e5:0; // hours
export const todo=()=>{const g=Object.values(S.grid).filter(o=>o.k),n=(l,a,b)=>a+' '+l+' '+b+(l>1?'s':''),a=[],r=g.filter(ripe).length,d=g.filter(o=>!ripe(o)&&!o.wet).length;
 if(S.utos&&S.lang>=0)a.push(lolaWaits()?'Lola is waiting for you inside':'Lola asked: '+utosText().e);if(r)a.push(n(r,'Pick','ripe plant'));if(d)a.push(n(d,'Water','dry plant'));
 if(S.guest.length&&!S.served&&S.min<CLOSE)a.push(S.guest.map(k=>FOLK[k].n).join(' and ')+(S.min<OPEN?(S.guest.length>1?' come':' comes')+' for hapunan at 5 pm':' at the house for hapunan'));if(!S.fed&&has('darak'))a.push('Feed the hens');if(!S.petted)a.push('Pet '+(petName('kal')==='Kalabaw'?'the kalabaw':petName('kal')));return a.slice(0,3);};
// ---- the weather of a whole month is decided on its first day, so the kalendaryo can show it
const AMBON=[.12,.05,.5];
// A list made in the middle of a day must agree with the sky that is already there. "umaga" means today is only starting.
export const uulan=(d,umaga=false)=>{if(S.ulan?.k!==monthKey()){S.ulan={k:monthKey(),l:Array.from({length:DAYS},(_,i)=>TAMPOK[S.buwan].k==='pasukan'&&i===1||!mesaOn(S.buwan,i+1)&&!flores(S.buwan,i+1)&&rnd()<AMBON[S.season]?1:0)};if(!umaga)S.ulan.l[S.day-1]=S.rain?1:0;}return!!S.ulan.l[d-1];};
// what the children make today, or on another date
export const likhaOn=(b=S.buwan,d=S.day)=>{const g=GAWAAN.find(q=>q[0]===b&&q[1]===d);return g?LIKHA[g[2]]:null;};
// ---- the kalendaryo. What is on each day of a month, the most special first: [kind, picture, short name, sentence]
export const ligaNow=(d=S.day)=>tapos('kort')&&LIGA.includes(d);
export const araw=(d,m=S.buwan)=>{
 const n=((m-S.buwan+12)%12)*DAYS+d-S.day,k=today()+n,a=[],b=kaarawan(k),T=TAMPOK[m],L=likhaOn(m,d);
 if(T.d===d)a.push([T.p,T.n,T.t+(T.mesa?' The judges hope for '+WISH[BUWAN[m][2]].t+'.':'')]);
 for(const q of DAGDAG)if(q.b===m&&q.d===d&&(q.k!=='taon'||S.year>1||m!==S.buwan||S.day>1))a.push([q.p,q.s,q.t]);
 if(L)a.push([L.k,{parol:'Parol',saranggola:'Kite',bangka:'Bangka'}[L.k],L.t+', in the bayan.']);
 if(b)a.push(['cake','Birthday',b==='lola'?'Lola’s birthday. She '+HILIG.lola+'.':person(b).n+' has a birthday, and '+HILIG[b]+'.'+(handaan(k)?' Coming to your house for hapunan.':'')]);
 if(TIANGGE.includes(d))a.push(['bag','Market','Market day: the palengke pays more.']);
 if(ligaNow(d))a.push(['bola','Liga','Liga at the court. Play, or sell food to the teams.']);
 if(m===S.buwan&&uulan(d)&&T.p+T.d!=='ulan'+d)a.push(['ulan','Rain','It will rain. No need to water.']);
 if(n>0){const l={};for(const k in S.grid){const o=S.grid[k];if(o.k&&!ripe(o)&&CROPS[o.k].d-o.age===n)l[o.k]=(l[o.k]||0)+1;}const ks=Object.keys(l).sort((x,y)=>l[y]-l[x]);
  if(ks.length)a.push([ks[0],'Ani',ks.slice(0,3).map(k=>l[k]+' '+ITEMS[k][0].toLowerCase()).join(', ')+' can be ripe, if you water every day.']);}
 return a;};
// at bedtime Lola tells you what tomorrow brings: [picture, sentence]
// the first change of season on a new farm: day 15
export{SEASON_SABI};
export const unangPalit=()=>today()<=DAYS*2+1;
// the season words in the Kwaderno, how many days the season still has (today counted), and what grows in it
export const PANAHON_W=['amihan','tag-init','tag-ulan'];
export const panahonNatitira=()=>{let n=DAYS-S.day+1;for(let b=(S.buwan+1)%12;BUWAN[b][2]===S.season&&n<TAON;b=(b+1)%12)n+=DAYS;return n;};
export const panahonTanim=s=>Object.keys(CROPS).filter(k=>CROPS[k].in.includes(s)).map(k=>ITEMS[k][0].toLowerCase()).join(', ');
export const bukas=()=>{
 const a=ginagawa().filter(q=>q.d===1).map(q=>['mukha:isko','Mang Isko finishes the '+q.n+' tomorrow.']),g=Object.keys(S.grid).map(k=>[S.grid[k],...k.split(',').map(Number)]).filter(([o])=>o.k),[tb,td]=petsa(today()+1),nx=BUWAN[tb][2],last=nx!==S.season,l={};
 if(last){a.push(['araw','A new season begins: '+SEASONS[nx]+'.']);const d=g.filter(([o,x,y])=>!CROPS[o.k].in.includes(nx)&&!punla(x,y)),r=d.filter(([o])=>ripe(o)).length;if(d.length)a.push(today()+1<=DAYS*2+1?['araw',d.length+(d.length>1?' plants are':' plant is')+' out of season tomorrow. This first time they may finish.']:['weed',d.length+(d.length>1?' plants':' plant')+' will wither tonight.'+(r?' Pick the '+r+' ripe first.':'')]);}
 for(const[o,x,y]of g)if(!ripe(o)&&o.wet&&CROPS[o.k].d-o.age===1&&(!last||CROPS[o.k].in.includes(nx)||punla(x,y)||today()+1<=DAYS*2+1))l[o.k]=(l[o.k]||0)+1;
 const ks=Object.keys(l).sort((x,y)=>l[y]-l[x]);if(ks.length)a.push([ks[0],ks.slice(0,3).map(k=>l[k]+' '+ITEMS[k][0].toLowerCase()).join(', ')+' will be ripe.']);
 const tuyo=g.filter(([o])=>!ripe(o)&&!o.wet).length;if(tuyo)a.push(['tubig',tuyo+(tuyo>1?' plants are':' plant is')+' still dry. No water, no growing tonight.']);
 const gs=bukasGuests();if(gs.length)a.push(['mukha:'+gs[0],gs.map(k=>FOLK[k].n).join(gs.length>2?', ':' and ')+(gs.length>1?' are':' is')+' coming for hapunan.']);
 for(const q of araw(td,tb))if(q[1]!=='Ani'||TAMPOK[tb].d===td&&q[2].startsWith(TAMPOK[tb].t))a.push([q[0],q[2]]);
 const b=S.banga.filter(q=>q&&q.n===1).length;if(b)a.push(['banga',b>1?b+' banga will be ready.':'A banga will be ready.']);
 if(S.fed&&a.length<4)a.push(['itlog','The hens are fed, so look for eggs.']);
 if(!a.length)a.push(['araw','A quiet day. Those are good too.']);return a.slice(0,6);};
// ---- Pagandahin
export const susunod=()=>PAGANDA[S.gawa]||null;
// ---- using the decorations
export const sindihan=()=>{if(S.min<1020)return 'Light them tonight, after 5 pm.';if(S.sindi===today())return 'They are already lit tonight.';S.sindi=today();count('sindi');return '';};
export const sindi=()=>S.sindi===today();
export const hiling=()=>{if(S.hilingDay===today())return 'One wish a day. Come back tomorrow.';if(S.gold<1)return 'You need ₱1 to toss in.';S.gold-=1;S.hilingDay=today();S.hilingN=(S.hilingN|0)+1;count('hiling');return '';};
export const ipatayo=()=>{const u=susunod();if(!u||S.ipatayo||S.gold<u.p)return null;S.gold-=u.p;S.ipatayo=1;simulan('gawa',u.araw);return u;};
// Building takes days (version 69). S.yari holds the day each job is finished: gawa (the list above), tinda, laki (the longer shelf).
// A save that paid before version 69 has no day, so its building is ready at once.
const simulan=(k,n)=>{(S.yari||(S.yari={}))[k]=today()+n;};
const binayaran=k=>k==='gawa'?!!S.ipatayo:k==='tinda'?S.tinda?.b===1:S.tinda?.up===1;
export const natitira=k=>Math.max(0,(S.yari?.[k]||0)-today());
export const yariNa=k=>binayaran(k)&&!natitira(k);
export const kailan=n=>n<2?'tomorrow':'in '+n+' days';
const tawag=k=>k==='gawa'?susunod().n.toLowerCase():k==='tinda'?'tindahan':'longer shelf';
export const ginagawa=()=>['gawa','tinda','laki'].filter(binayaran).map(k=>({k,id:k==='gawa'?susunod()?.id:k,n:tawag(k),d:natitira(k)}));
// the one Mang Isko was paid for is finished on its day, and shows when you are home
export const itayo=()=>{const u=susunod();if(!u||!yariNa('gawa'))return null;S.ipatayo=0;delete S.yari?.gawa;S.gawa++;S.gawaAraw=today();count('gawa');if(S.gawa===3){const[a,b,c,d]=kamaAt(),ts=new Set();for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(S.grid[x+','+y]?.t!=='soil')ts.add(x+','+y);linisin(ts);kama();}return u;};
// ---- the tindahan (version 52): a window store on the side of Lola's house. b: 0 none, 1 paid (Mang Isko builds it when you are home), 2 open.
// Neighbors buy at set hours, 7 am to 6 pm, at the dish's star price every time (no 20% drop like the crate). sold, st and ds are kept for later steps
// version 83, abot: the most a neighbor at the window pays for one portion. Dearer dishes are for guests, orders, the liga and the kainan
export const TINDA={abot:250,p:300,kahoy:10,luto:5,ilan:2,lugar:3,max:3,oras:[480,630,780,960],bili:['Kuya Dong','Mang Ben','Ate Liza','Aling Nena','Lolo Andres']};
const tt=()=>S.tinda||(S.tinda=fresh().tinda),peso=n=>'₱'+n.toLocaleString('en');
// where it stands: 2x2 tiles by the right wall of the house (tiles 9-10, 4-5 of the house block), or the nearest open grass to it on a farm where a tree grows there
const TCAND=[];for(let y=1;y<10;y++)for(let x=-3;x<15;x++)TCAND.push([x,y]);TCAND.sort((a,b)=>Math.hypot(a[0]-9,(a[1]-4)*1.5)-Math.hypot(b[0]-9,(b[1]-4)*1.5));
let TAT=null,TAK='';
export const tindaAt=()=>{const F=MAPS.farm,[bx,by]=F.o.B,p=S.puwesto?.tinda,key=F.n+':'+bx+','+by+':'+F.sig+':'+F.lupaLang(bx+9,by+4)+F.lupaLang(bx+10,by+5)+':'+(p||'');if(TAK===key)return TAT;
 const ok=(x,y)=>{const k=x+','+y;return y>=3&&x>=0&&x<F.w&&F.lupaLang(x,y)==='g'&&!F.field(x,y)&&!F.solid.has(k)&&!F.bukas.has(k);},ok4=([dx,dy])=>ok(bx+dx,by+dy)&&ok(bx+dx+1,by+dy)&&ok(bx+dx,by+dy+1)&&ok(bx+dx+1,by+dy+1),una=TCAND.find(ok4)||[9,4],c=tama('tinda',p)?[p[0]-bx,p[1]-by]:una;
 const x=bx+c[0],y=by+c[1],tabi=[[x,y+2],[x+1,y+2],[x-1,y+1],[x+2,y+1],[x-1,y],[x+2,y],[x,y-1]],at=tabi.find(c=>ok(...c))||tabi.find(([a,b])=>a>=0&&a<F.w&&b>=3&&F.lupaLang(a,b)!=='w'&&!F.solid.has(a+','+b))||[x,y+2];TAK=key;TAT={x,y,at,una:[bx+una[0],by+una[1]]};return TAT;};
// ---- version 78: Mang Isko moves the big things for a fee
export const LIPAT=200;
export const balonAt=()=>{const F=MAPS.farm,p=S.puwesto?.balon;return tama('balon',p)?[...p]:[3+F.o.B[0],9+F.o.B[1]];};
// ---- version 124: Mang Isko's helpers put it anywhere you drag it. Everything about the four big things that move is here.
// LAKI = tiles wide and tall. S.puwesto[k] = [x,y], the top left tile; nothing there means the place it had from the start
export const LAKI={poso:[1,1],balon:[1,1],punla:[4,2],tinda:[2,2]},TAWAG={poso:'poso',balon:'balon',punla:'punlaan',tinda:'tindahan'};
const tilesNg=(k,x,y)=>{const o=[];for(let j=0;j<LAKI[k][1];j++)for(let i=0;i<LAKI[k][0];i++)o.push((x+i)+','+(y+j));return o;};
// where it stands now, and whether it is built already
export const saanNa=k=>{if(k==='tinda'){const T=tindaAt();return[T.x,T.y];}return(k==='punla'?kamaAt():k==='poso'?posoAt():balonAt()).slice(0,2);};
// where it stood on the first day. It may always go back there while the ground is still empty, even beside a road
const unaNa=k=>{const[bx,by]=MAPS.farm.o.B;return k==='tinda'?tindaAt().una:k==='punla'?MAPS.farm.kama.slice(0,2):k==='poso'?[10+bx,9+by]:[3+bx,9+by];};
export const gawaNa=k=>k==='poso'||(k==='tinda'?S.tinda?.b>1:S.gawa>(k==='punla'?2:1));
// built, or paid for and on its way: a tree or a decoration keeps off its ground
const malaki=(x,y)=>['balon','punla','tinda'].some(k=>(gawaNa(k)||(k==='tinda'?S.tinda?.b>0:S.ipatayo&&S.gawa===(k==='punla'?2:1)))&&tilesNg(k,...saanNa(k)).includes(x+','+y));
// a saved place still good to stand on: your own open ground. A save or a friend's link with anything else goes back to the first place
const tama=(k,p)=>{const F=MAPS.farm;return Array.isArray(p)&&p.length===2&&p.every(Number.isInteger)&&tilesNg(k,...p).every(t=>{const[x,y]=t.split(',').map(Number);return x>=0&&x<F.w&&y>=4&&y<F.h-1&&!F.field(x,y)&&!F.solid.has(t)&&!F.bawal.has(t)&&(F.lupaLang(x,y)==='g'||F.handa(x,y));});};
// when a farm is laid down: places that are not good, or two things on one tile, are dropped
const ayosPuwesto=()=>{const P=S.puwesto;if(P==null)return;const o={};if(typeof P==='object')for(const k in LAKI)if(P[k]&&tama(k,P[k]))o[k]=[...P[k]];S.puwesto=o;
 const nasa=k=>tilesNg(k,...(o[k]||saanNa(k)));for(let i=0;i<2;i++)for(const k in LAKI)if(o[k]){const t=nasa(k);if(Object.keys(LAKI).some(q=>q!==k&&nasa(q).some(c=>t.includes(c))))delete o[k];}};
// one tile: '' when k could stand on it, or why not
export const sagabal=(k,x,y,una)=>{const F=MAPS.farm,t=x+','+y,i=saLote(F,x,y);if(una);else if(x<0||x>=F.w||y<4||y>=F.h-1)return'That is outside your farm.';if(i>=0&&!S.lupa[i].k)return'That land is not yours yet.';
 if(F.lupaLang(x,y)==='w')return'It cannot stand on water.';if(F.field(x,y))return'The field is for plants. Try the grass around it.';if(F.trees.some(q=>q[1]===x&&q[2]===y))return'A tree stands there.';
 for(const q in LAKI)if(q!==k&&tilesNg(q,...saanNa(q)).includes(t))return gawaNa(q)?'The '+TAWAG[q]+' stands there.':'Keep that spot free. The '+TAWAG[q]+' goes there when you build it.';
 if(F.solid.has(t)&&!(k==='poso'&&posoAt().join()===t))return'Something already stands there.';if(una);else if(F.mesa.includes(t))return'Keep that spot free for the fiesta table.';else if(F.bawal.has(t))return'Keep that spot free. People walk and stand there.';
 const n=naroon(x,y);if(n>=0)return'Your '+PALAMUTI[S.palamuti[n][0]].n.toLowerCase()+' stands there. Put it away first.';if(daanDito(x,y))return'Your path is there. Clear it first.';if(una)return'';if(F.ground(x,y)!=='g')return'That is the road.';
 if(kalLugar().includes(t))return'The kalabaw rests there.';if(k!=='tinda'&&S.tinda?.b>0&&tindaAt().at.join()===t)return'Keep the front of the tindahan open.';return'';};
// can it stand with its top left tile here? true, or a short reason. Nothing you can reach now may be cut off
export const kasya=(k,x,y)=>{const F=MAPS.farm;if(!LAKI[k]||!Number.isInteger(x)||!Number.isInteger(y))return'It cannot stand there.';const ngayon=saanNa(k);if(ngayon[0]===x&&ngayon[1]===y)return gawaNa(k)?'It already stands there.':true;
 const ts=tilesNg(k,x,y),una=unaNa(k).join()===x+','+y;for(const t of ts){const m=sagabal(k,...t.split(',').map(Number),una);if(m)return m;}if(una)return true;
 const wala=new Set(tilesNg(k,...ngayon)),iba=[...harang(),...F.tayo[0],...F.mesa,...['balon','tinda'].filter(q=>q!==k).flatMap(q=>tilesNg(q,...saanNa(q)))],R0=lakad(new Set(iba),wala),R=k==='punla'?R0:lakad(new Set([...iba,...ts]),wala);
 if(k==='tinda'?![[x,y+2],[x+1,y+2]].some(c=>R.has(c.join())):!ts.some(t=>beside(R,...t.split(',').map(Number))))return k==='tinda'?'Customers need open ground in front of its window.':'You could not walk to it there.';
 for(const q of R0)if(!R.has(q)&&!ts.includes(q))return'That would block the way.';
 return[...F.spots.filter(q=>q.id!==k).map(q=>q.at),...F.trees.filter(q=>FRUIT[q[0]]).map(q=>[q[1],q[2]])].every(([a,b])=>!beside(R0,a,b)||beside(R,a,b))?true:'That would block the way.';};
export const puwestoPili=(k,x,y)=>{if(kasya(k,x,y)!==true)return false;S.puwesto={...S.puwesto,[k]:[x,y]};if(k==='poso'||k==='balon')ayosLupa();return true;};
// what the hand can hold (lipat.js): the four big things, and a new pond
export const HAWAK={...Object.fromEntries(Object.keys(LAKI).map(k=>[k,{laki:LAKI[k],n:TAWAG[k],una:()=>saanNa(k),dati:()=>gawaNa(k)?saanNa(k):null,tile:(x,y)=>sagabal(k,x,y),kasya:(x,y)=>kasya(k,x,y)}])),
 lawa:{laki:[LW,LH],n:'pond',una:unaLawa,dati:()=>null,tile:sagabalLawa,kasya:kasyaLawa}};
// what lay on those tiles moves: a decoration back to the bayong, an egg into it, a path is lifted, weeds and rocks are cleared
const linisin=ts=>{const back=[];S.palamuti=S.palamuti.filter(q=>{const on=lapag(...q).some(k=>ts.has(k));if(on){S.gamit={...S.gamit,[q[0]]:(S.gamit?.[q[0]]|0)+1};back.push(q[0]);}return!on;});
 for(const k of ts){if(daanDito(...k.split(',').map(Number)))daanAlis(...k.split(',').map(Number));const o=S.grid[k];if(!o)continue;if(o.t==='egg')add('itlog');delete S.grid[k];}return back;};
// Mang Isko moves it the same day. Gives the list of decorations that went back to the bayong, or the words why not
export const lipat=(k,x,y)=>{if(!LAKI[k]||!gawaNa(k))return'It is not built yet.';const K=kamaAt(),m=kasya(k,x,y);if(m!==true)return m;
 if(S.gold<LIPAT)return'You need '+peso(LIPAT-S.gold)+' more.';if(!puwestoPili(k,x,y))return'It cannot stand there.';S.gold-=LIPAT;count('lipat');
 if(k==='punla'){const dala=[],ts=new Set(); // the plants travel with their beds
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){const o=(K[0]+i)+','+(K[1]+j);dala.push(['soil','patubig'].includes(S.grid[o]?.t)?S.grid[o]:{t:'soil'});delete S.grid[o];ts.add((x+i)+','+(y+j));}
  const back=linisin(ts);[...ts].forEach((q,i)=>{S.grid[q]=dala[i];});return back;}
 return linisin(new Set(k==='tinda'?tindaTiles():[x+','+y]));};
// version 160: on some farms the first place of the tindahan is closed in by the house, the crate and the trees. It then takes the nearest place you can walk to, free. A place you chose yourself stays
export const ayusTinda=()=>{const F=MAPS.farm;if(!(S.tinda?.b>0)||S.puwesto?.tinda)return false;const T=tindaAt(),R=lakad(new Set([...gusaliDito(),...tindaTiles()]));if(R.has(T.at.join())||beside(R,...T.at))return false;
 const l=[];for(let y=4;y<F.h-1;y++)for(let x=0;x<F.w;x++)if(x!==T.x||y!==T.y)l.push([x,y]);l.sort((a,b)=>Math.hypot(a[0]-T.x,(a[1]-T.y)*1.5)-Math.hypot(b[0]-T.x,(b[1]-T.y)*1.5));
 // first a spot with room around it, so its roof touches nothing and no tree stands in front of it; then any spot
 const puno=new Set(F.trees.map(q=>q[1]+','+q[2])),tigil=new Set([...gusaliDito(),...harang(),...F.spots.map(q=>q.at.join())]),luwag=(x,y)=>{for(let b=-2;b<5;b++)for(let a=-1;a<3;a++){const k=(x+a)+','+(y+b);if(b<2?F.solid.has(k)||tigil.has(k):puno.has(k))return false;}return true;};
 for(const[x,y]of[...l.filter(q=>luwag(...q)),...l])if(puwestoPili('tinda',x,y)){if(S.tinda.b>1)linisin(new Set(tindaTiles()));return true;}return false;};
export const tindaTiles=()=>{const{x,y}=tindaAt();return[x+','+y,(x+1)+','+y,x+','+(y+1),(x+1)+','+(y+1)];};
const tindaDito=k=>S.tinda?.b>1&&tindaTiles().includes(k);
// version 56: it comes sooner, after 5 cooks of any dish, any stars (version 52: 2 dishes 6 times each and 3 stars once)
export const tindaLuto=()=>S.stat.cook||0;
export const tindaKaya=()=>tindaLuto()>=TINDA.luto;
export const tindaBayad=()=>{const t=tt();if(t.b)return'Mang Isko is already on it.';if(!tindaKaya())return'Cook '+(TINDA.luto-tindaLuto())+' more times first, any dishes.';if(S.gold<TINDA.p)return'You need '+peso(TINDA.p-S.gold)+' more.';if(!has('kahoy',TINDA.kahoy))return'You need '+(TINDA.kahoy-(S.inv.kahoy||0))+' more kahoy. Clear stumps with the itak.';S.gold-=TINDA.p;add('kahoy',-TINDA.kahoy);t.b=1;ayusTinda();simulan('tinda',ARAW_TINDA.tinda);return'';};
// it goes up when you are home. What stood there moves: a decoration back to the bayong, an egg into it, weeds and rocks are cleared
export const tindaTayo=()=>{const t=tt();if(!yariNa('tinda'))return null;delete S.yari?.tinda;t.b=2;t.d=today();t.k=tindaBilang();t.n=tindaOras().filter(m=>m<=S.min).length;const ts=new Set(tindaTiles()),back=[];
 S.palamuti=S.palamuti.filter(q=>{const on=lapag(...q).some(k=>ts.has(k));if(on){S.gamit[q[0]]=(S.gamit[q[0]]|0)+1;back.push(q[0]);}return!on;});
 for(const k of ts){if(daanDito(...k.split(',').map(Number)))daanAlis(...k.split(',').map(Number));const o=S.grid[k];if(!o)continue;if(o.t==='egg')add('itlog');delete S.grid[k];}count('tinda');return back;};
export const tindaLagay=(i,k,m=99)=>{const t=tt();if(t.b<2||!(i>=0&&i<tindaLugar())||t.slot[i]||!k?.startsWith('d_')||!has(k)||t.slot.some(q=>q&&q[0]===k))return 0;const n=Math.min(TINDA.max,S.inv[k],m);if(!(n>0))return 0;add(k,-n);t.slot[i]=[k,n];return n;};
export const tindaKuha=i=>{const t=tt(),q=t.slot[i];if(!q)return 0;add(q[0],q[1]);t.slot[i]=null;if(t.esp===q[0])t.esp=null;return q[1];};
export const tindaKita=()=>{const t=tt(),g=t.tin;if(!g)return 0;S.gold+=g;t.tin=0;count('earned',g);return g;};
// the buyers whose hour has come. all: the rest of today's too (the window stays open while you sleep). A buyer who finds the shelf empty just walks on
export const tindaBenta=(all=false)=>{const t=tt();if(t.b<2||visiting())return[];if(t.d!==today()){t.d=today();t.n=0;t.k=tindaBilang();}if(t.k==null)t.k=tindaBilang();const H=tindaOras(),due=all?H.length:H.filter(m=>m<=S.min).length,out=[];
 while(t.n<due){const n=t.n++,l=t.slot.map((q,i)=>q?i:-1).filter(i=>i>=0),r=(today()+n)%SUKI.length,id=SUKI[r],love=person(id).love;if(t.lv&&!l.some(j=>love.includes(info(t.slot[j][0]).dish)))nagtanong(id);if(!l.length)continue;
  // step 2: a suki takes a favorite if it is on the shelf, anyone else the espesyal. Step 1, or neither on the shelf: they go down the shelf as before
  let i=t.lv?l.find(j=>love.includes(info(t.slot[j][0]).dish)):undefined;const suki=i!==undefined;if(!suki&&t.lv)i=l.find(j=>t.slot[j][0]===t.esp);if(i===undefined)i=l[(today()+n)%l.length];
  const q=t.slot[i],f=info(q[0]),g=tindaPresyo(q[0]);natupad(id,f.dish);const esp=!!t.lv&&t.esp===q[0];
  if(--q[1]<1){t.slot[i]=null;if(t.esp===q[0])t.esp=null;}t.tin+=g;t.sold++;t.st.push(f.stars);if(t.st.length>20)t.st.shift();t.ds[f.dish]=(t.ds[f.dish]||0)+1;count('sold');
  let puso=0;if(suki){const a=(t.alam||(t.alam={}))[id]||(t.alam[id]=[]);if(!a.includes(f.dish))a.push(f.dish);const sk=t.suki||(t.suki={});if(sk[id]!==today()&&(S.hearts[id]||0)<10){sk[id]=today();S.hearts[id]=(S.hearts[id]||0)+1;puso=1;count('suki');}}
  out.push({who:TINDA.bili[r],id,k:q[0],name:f.name,p:g,stars:f.stars,suki,puso,esp});}
 return out;};
// ---- the tindahan, step 2 (version 54): suki at espesyal. All numbers are starting guesses.
// sarap: the average stars of the last 20 sold (shown after 5). It only ever adds buyers. lv 1: 5 places, 6 buyers, up to 9. up 1: paid, Mang Isko makes it bigger when you are home
export const TINDA2={abot:350,p:1500,kahoy:20,sold:40,sarap:2.5,lugar:5,bili:6,dagdag:1.1};
// the buyer hours, in the order they are added: step 1's four first, so a step 1 day is the same as before
export const ORAS=[480,630,780,960,540,870,720,1000,690],SUKI=['dong','ben','liza','nena','andres'];
export const sarap=()=>{const l=S.tinda?.st||[];return l.length<5?0:Math.round(l.reduce((a,b)=>a+b,0)/l.length*10)/10;};
export const tindaLugar=()=>S.tinda?.lv?TINDA2.lugar:TINDA.lugar;
export const tindaBilang=()=>{const t=tt(),s=sarap();return(t.lv?TINDA2.bili:TINDA.oras.length)+(s>=2.5?1:0)+(s>=2.8?1:0)+(t.lv&&s>=2.9?1:0);};
// today's hours: how many buyers is fixed when the day starts, so a good sale never sends someone at once
export const tindaOras=()=>{const t=tt();return ORAS.slice(0,t.k||tindaBilang()).sort((a,b)=>a-b);};
export const tindaAbot=()=>S.tinda?.lv?TINDA2.abot:TINDA.abot;
export const tindaSobra=k=>info(k).p>tindaAbot();
export const tindaPresyo=k=>Math.round(Math.min(info(k).p,tindaAbot())*(S.tinda?.lv&&S.tinda.esp===k?TINDA2.dagdag:1));
// the dish of the day: one dish on the shelf, 10% more. It stays until it sells out or you take it back. Tap it again to stop
export const tindaEsp=i=>{const t=tt(),q=t.slot[i];if(!t.lv||!q)return 0;t.esp=t.esp===q[0]?null:q[0];return t.esp?1:-1;};
export const tindaLaki=()=>{const t=S.tinda;return!!t&&t.b>1&&!t.lv&&t.sold>=TINDA2.sold&&sarap()>=TINDA2.sarap;};
export const tindaPalaki=()=>{const t=tt();if(t.lv||t.up)return'Mang Isko is already on it.';if(!tindaLaki())return'Sell '+TINDA2.sold+' at your tindahan with a sarap of '+TINDA2.sarap+'.';if(S.gold<TINDA2.p)return'You need '+peso(TINDA2.p-S.gold)+' more.';if(!has('kahoy',TINDA2.kahoy))return'You need '+(TINDA2.kahoy-(S.inv.kahoy||0))+' more kahoy. Clear stumps with the itak.';S.gold-=TINDA2.p;add('kahoy',-TINDA2.kahoy);t.up=1;simulan('laki',ARAW_TINDA.laki);return'';};
export const tindaLakihan=()=>{const t=tt();if(!yariNa('laki'))return false;delete S.yari?.laki;t.up=0;t.lv=1;while(t.slot.length<TINDA2.lugar)t.slot.push(null);count('tinda2');return true;};
// the goal line at the top, after Lola's first goals and after a land goal
export const tindaLayunin=()=>{const t=S.tinda;if(!t||t.b<2||t.lv||t.up||S.dalaw||S.goal<UNA)return'';const m=TINDA2.sold-t.sold,s=sarap();return m>0?'Goal: sell '+m+' more at your tindahan':s<TINDA2.sarap?'Goal: sarap '+TINDA2.sarap+' at your tindahan (now '+s+')':'Goal: ask Mang Isko for a bigger tindahan';};
// what a suki is known to love: found out by selling it to them
export const sukiAlam=id=>S.tinda?.alam?.[id]||[];
// Lola is the tindera: while there is food on the shelf, 7 am to 6 pm, she sits at the window. Company at the house calls her in
export const lolaTinda=()=>{const t=S.tinda;return!!t&&t.b>1&&!visiting()&&S.min>=420&&S.min<1080&&!guestsHere()&&t.slot.some(Boolean)&&!lolaWaits();};
// ---- Balik-sigla. What you carry of one thing, what is asked, and giving it
export const tapos=id=>(S.proy[id]||[]).length>2;
// ---- version 91: late in the game. One child a month goes to school on your money and writes back; the town gains places that stay
export const ISKOLAR={p:3000,sulat:6,bata:['Buboy','Maya','Junjun','Tala','Pepe','Ning','Dodong','Luz']};
export const SORBETES={p:20,e:12};
export const PONDO={
 silungan:{n:'Silungan',e:'waiting shed',p:4000,may:['dong','puring','andres'],s:'A roof and a bench by the road, for everyone who waits for the jeepney.',ok:'Now nobody stands in the sun, or in the rain.',g:'It stands at the edge of the plaza, by the jeepney stop.'},
 sorbetes:{n:'Sorbetes',e:'ice cream cart',p:6000,may:['liza','joy','tonyo'],s:'Mang Karding lost his old cart in the storm. Help him buy a new one.',ok:'Ube, keso, tsokolate! The first cone is for you.',g:'His cart stands by the palengke. A cone costs ₱20 and gives 12 lakas.'},
 aklatan:{n:'Aklatan',e:'library',p:12000,may:['joy','rey','andres'],s:'A small library below the palengke, where the children can read after school.',ok:'A whole room of books, and it is ours.',g:'It stands below the palengke. Every letter your iskolar writes is kept there.'}};
export const mayPondo=k=>!!S.pondo&&S.pondo.includes(k);
export const pondoBukas=()=>['pan','esk','kort'].every(tapos);
export const pondoNote=k=>!PONDO[k]?'There is no such place.':mayPondo(k)?'It already stands in the bayan.':!pondoBukas()?'First bring back the bakery, the school and the court. See Balik-sigla.':S.gold<PONDO[k].p?'You need ₱'+(PONDO[k].p-S.gold).toLocaleString('en')+' more.':'';
export const pondoBayad=k=>{if(S.dalaw||pondoNote(k))return null;const p=PONDO[k],was={...S.hearts};S.gold-=p.p;(S.pondo||(S.pondo=[])).push(k);for(const id of p.may){S.hearts[id]=Math.min(10,(S.hearts[id]||0)+1);}count('pondo');return{puso:p.may.map(id=>person(id).n),dagdag:Object.fromEntries(p.may.map(id=>[id,S.hearts[id]-(was[id]||0)]))};};
export const iskolarBukas=()=>tapos('esk');
export const iskolarNote=()=>{const q=S.iskolar||(S.iskolar={n:0,m:'',hintay:null,sulat:[],bago:0});return!iskolarBukas()?'First help the school open its garden. See Balik-sigla, School.':q.m===S.year+'-'+S.buwan?'You already sent a child to school this month. Come back next month.':S.gold<ISKOLAR.p?'You need ₱'+(ISKOLAR.p-S.gold).toLocaleString('en')+' more.':'';};
export const iskolarBayad=()=>{if(S.dalaw||iskolarNote())return null;const q=S.iskolar,b=q.n%ISKOLAR.bata.length;S.gold-=ISKOLAR.p;q.m=S.year+'-'+S.buwan;q.hintay=[b,q.n%ISKOLAR.sulat,today()+1];q.n++;const was=S.hearts.joy||0;S.hearts.joy=Math.min(10,was+1);count('iskolar');return{bata:ISKOLAR.bata[b],puso:S.hearts.joy-was};};
export const sorbetes=()=>{if(!mayPondo('sorbetes'))return'There is no sorbetes cart yet.';if(S.gold<SORBETES.p)return'You need ₱'+SORBETES.p+'.';if(S.en>=S.max)return'You are not tired. Maybe later.';S.gold-=SORBETES.p;S.en=Math.min(S.max,S.en+SORBETES.e);return'';};
const dishKeys=id=>Object.keys(S.inv).filter(k=>k.startsWith('d_'+id+'_'));
export const dala=k=>k==='piso'?S.gold:k==='binhi'?Object.keys(CROPS).reduce((s,c)=>s+(S.inv['s_'+c]||0),0):DISH[k]?dishKeys(k).reduce((s,q)=>s+S.inv[q],0):S.inv[k]||0;
export const bukasNa=id=>id!=='salo'||['pan','esk','kort'].every(tapos);
export const ambag=(id,i)=>{
 const p=PROYEKTO[id],l=S.proy[id]||[];if(!p||!p.need[i]||l.length>2||l.includes(i)||!bukasNa(id))return null;const[k,n]=p.need[i];if(dala(k)<n)return null;
 if(k==='piso')S.gold-=n;else{let left=n;for(const q of k==='binhi'?Object.keys(CROPS).map(c=>'s_'+c).filter(q=>has(q)):DISH[k]?dishKeys(k).sort():[k]){const m=Math.min(left,S.inv[q]);add(q,-m);left-=m;if(!left)break;}}
 S.proy[id]=[...l,i];count('ambag');if(!tapos(id))return{open:false};
 if(id==='salo'){count('salo');S.salo={d:today(),y:S.year,s:S.season,b:S.buwan,n:S.day,luto:cooked(),puso:Object.values(S.hearts).reduce((a,b)=>a+b,0),ani:S.stat.pick||0,bisita:S.stat.dinner||0};}else count('proy');return{open:true};};
// ---- para sa salu-salo: food set aside for the feast. It is out of your bag, so it cannot be sold, eaten or cooked
const HANDA=PROYEKTO.salo.need,susi=k=>DISH[k]?dishKeys(k).sort():[k];
export const nakatabi=k=>Object.keys(S.tabi).filter(q=>DISH[k]?q.startsWith('d_'+k+'_'):q===k).reduce((s,q)=>s+S.tabi[q],0);
export const kulang=i=>(S.proy.salo||[]).includes(i)?0:Math.max(0,HANDA[i][1]-nakatabi(HANDA[i][0]));
export const handaNa=()=>HANDA.filter((_,i)=>!kulang(i)).length;
export const itabi=i=>{const k=HANDA[i][0];let left=Math.min(kulang(i),dala(k)),n=0;for(const q of susi(k)){const m=Math.min(left,S.inv[q]||0);if(m<1)continue;add(q,-m);S.tabi[q]=(S.tabi[q]||0)+m;left-=m;n+=m;}if(n)count('tabi',n);return n;};
export const ibalik=i=>{const k=HANDA[i][0];let n=0;for(const q of Object.keys(S.tabi))if(DISH[k]?q.startsWith('d_'+k+'_'):q===k){add(q,S.tabi[q]);n+=S.tabi[q];delete S.tabi[q];}return n;};
// any three are ready: call everybody. What is left over goes back in your bag
export const tawagin=()=>{if(tapos('salo')||!bukasNa('salo')||handaNa()<3)return false;const l=HANDA.map((_,i)=>i).filter(i=>!kulang(i)&&!(S.proy.salo||[]).includes(i));for(const i of HANDA.keys())ibalik(i);for(const i of l)if(!tapos('salo'))ambag('salo',i);return tapos('salo');};
// the open bakery, once you can walk in
export const TINAPAY=[['pandesal',14],['harina',12]];
// ---- the jars
export const bangaReady=()=>S.banga.some(b=>b&&b.n<1);
export const ilagay=(i,r)=>{const q=BANGA[r];if(S.banga[i]||!q||!has(q.from))return false;add(q.from,-1);S.banga[i]={r,n:q.nights};count('banga');return true;};
export const buksan=i=>{const b=S.banga[i];if(!b||b.n>0)return null;const[k,n]=BANGA[b.r].out;add(k,n);S.banga[i]=null;count('bukas');return{k,n};};
// ---- day 7, with the children
export const likhaNote=()=>!likhaOn()?'The children do this on '+GAWAAN.map(([b,d])=>BUWAN[b][0]+' '+d).join(', ')+'.':S.likhaDay===today()?'You already made one today.':'';
export const likhain=c=>{if(likhaNote()||!Array.isArray(c)||c.length!==3||!c.every(q=>KULAY[q]))return false;S.likha[likhaOn().k]=c.slice();S.likhaDay=today();count('likha');S.hearts.joy=Math.min(10,(S.hearts.joy||0)+1);S.en=Math.min(S.max,S.en+20);return true;};
// ---- liga days: the teams pay the full price for 6 dishes. The first game you play each day pays a little
export const GUTOM=6,SHOOT=10;
export const gutom=()=>!ligaNow()?0:GUTOM-(S.liga[0]===today()?S.liga[1]:0);
export const pakain=k=>{if(gutom()<1||!has(k)||!info(k).dish)return 0;const g=info(k).p;S.liga=[today(),GUTOM-gutom()+1];add(k,-1);S.gold+=g;count('sold');count('earned',g);return g;};
export const ligaPays=()=>ligaNow()&&S.larongLiga!==today()&&S.en>=SHOOT;
export const alis=k=>{if(has(k))add(k,-1);};
export const larongLiga=hits=>{count('basket',hits);pass(20);if(!ligaPays())return 0;S.larongLiga=today();S.en-=SHOOT;const g=hits*30;S.gold+=g;return g;};
// ---- the scene at 10 hearts, once for each person
export const kuwento=id=>!!KUWENTO[id]&&(S.hearts[id]||0)>9&&(S.told[id]||0)>2&&!S.kwento[id];
export const tapusin=id=>{if(!kuwento(id))return false;S.kwento[id]=today();count('kwento');if(id==='rey')S.gold+=1000;return true;};
// Lola's birthday: any dish you cooked. You get stronger, because she makes you eat too
export const paraKayLola=k=>{if((kaarawan()!=='lola'&&tampok()!=='undas')||S.gave.lola||!has(k)||!info(k).dish)return null;add(k,-1);S.gave.lola=true;const was=S.max;S.max=Math.min(top(),S.max+3);S.en=S.max;count('bigay');return{gain:S.max-was};};
// ---- you: a name and a look, changed whenever you like, and clothes you earn
export const cleanName=n=>String(n||'').replace(/[\[\]|<>]/g,'').replace(/\s+/g,' ').trim().slice(0,12).trim();
export const setMe=(o,n)=>{if(goodLook(o))S.me={...o};S.name=cleanName(n)||S.name;S.suit='';S.asked=true;};
const dress=o=>({...CLASSIC,...(goodLook(o.me)?o.me:{}),...(SUIT[o.suit]?SUIT[o.suit].o:{})});
export const look=()=>dress(ako());
export const lookOfFriend=f=>dress(f);
export const earned=k=>!!SUIT[k]&&SUIT[k].have(S)>=SUIT[k].of;
export const newSuit=()=>{const k=Object.keys(SUIT).find(q=>!S.suits[q]&&earned(q));if(k){S.suits[k]=1;S.damitBago={...S.damitBago,[k]:1};}return k;};
// new clothes, version 121. S.damitBago[k]: 1 = not shown yet, 2 = shown, and a dot waits on your face, 3 = the wardrobe was opened, only the mark on the clothes is left
export const damitLabas=()=>S.dalaw?undefined:Object.keys(S.damitBago||{}).find(k=>SUIT[k]&&S.damitBago[k]===1);
export const damitTuldok=()=>S.dalaw?[]:Object.keys(S.damitBago||{}).filter(k=>SUIT[k]&&S.damitBago[k]<3);
export const damitIpinakita=k=>{if(S.damitBago[k]===1)S.damitBago={...S.damitBago,[k]:2};};
// the wardrobe is open, and k is the one on the mirror now
export const damitNakita=k=>{const o={};for(const q in S.damitBago)if(q!==k)o[q]=3;S.damitBago=o;};
const good=s=>s&&s.v===1&&s.grid&&s.inv&&s.stat&&Number.isFinite(s.day)&&Number.isFinite(s.gold)&&MAPS[s.map];
let store=null;try{store=globalThis.localStorage;}catch(e){}
const isulat=s=>{if(nasaIba())return true;s.seen=Date.now();s.ber=BERSYON;// inside the school is saved as its front step, so a phone still on an older version can open the farm
 try{store.setItem(KEY,JSON.stringify(s.map==='klase'?{...s,map:'bayan',x:72,y:142}:s));return true;}catch(e){return false;}};
export const save=()=>{if(HOME)return true;if(!S)return false;return isulat(S);};
// version 130: your own farm, also while you visit a friend (a gift that left or reached your bayong is written down at once)
export const saveAko=()=>!!ako()&&isulat(ako());
// version 130: the same farm in two windows. The one opened last has it; the others stop writing (their farm is old by then) and say so
const BINTANA='bukid-bintana';let bintana='';
export const angkinin=()=>{const b=Math.random().toString(36).slice(2);try{store.setItem(BINTANA,b);bintana=b;}catch(e){}};
export const nasaIba=()=>{if(!bintana)return false;try{const b=store.getItem(BINTANA);return!!b&&b!==bintana;}catch(e){return false;}};
// version 130: all or nothing. If anything in the new farm fails, the farm that was here stays
const palitan=o=>{const was=S;try{S=aklatAyos(ayosBago(upgrade(o)));ilatag(S.bukid);ayosLupa();ibalikLuto();ayusTinda();return true;}catch(e){S=was;try{if(was){ilatag(was.bukid);ayosLupa();}}catch(q){}return false;}};
// money that was once not a number was saved as nothing: the rest of the farm is still fine
const basahin=s=>{if(s&&s.v===1&&s.gold===null)s.gold=0;return!!good(s)&&palitan(s);};
// version 130: a farm this game cannot open is put aside as it is, never written over. sira: '' none, 'luma' it was saved by a newer version, 'sira' anything else, 'puno' it could not even be put aside
const ITABI='bukid-ni-lola-itinabi';let sira='';
export const hindiMabuksan=()=>sira;
export const itinabi=()=>{try{const l=JSON.parse(store.getItem(ITABI));return Array.isArray(l)?l.filter(q=>q&&typeof q.raw==='string'):[];}catch(e){return[];}};
const isantabi=raw=>{const l=itinabi();if(l.some(q=>q.raw===raw))return true;try{store.setItem(ITABI,JSON.stringify([{t:Date.now(),raw},...l].slice(0,3)));return true;}catch(e){return false;}};
export const load=()=>{let raw=null,s=null;sira='';try{raw=store.getItem(KEY);}catch(e){}if(raw==null)return false;try{s=JSON.parse(raw);if(basahin(s)){const l=itinabi();if(l.some(q=>q.raw===raw))store.setItem(ITABI,JSON.stringify(l.filter(q=>q.raw!==raw)));return true;}}catch(e){}sira=!isantabi(raw)?'puno':masBago(s)?'luma':'sira';return false;};
export const masBago=s=>Number.isFinite(s?.ber)&&s.ber>BERSYON;
// try again, for example after an update. The farm that opens leaves the shelf
export const buksanItinabi=()=>{if(HOME)return false;for(const q of itinabi())try{if(basahin(JSON.parse(q.raw))&&save()){store.setItem(ITABI,JSON.stringify(itinabi().filter(z=>z.raw!==q.raw)));sira='';return true;}}catch(e){}return false;};
// the backup also carries your saved friends
export const code=kalaro=>'BNL1.'+btoa(unescape(encodeURIComponent(JSON.stringify({...ako(),...(kalaro?{kalaro}:{})}))));
export const goodFarm=x=>!!good(x);
// a farm that came back from the online save (kodigo.js). Never while visiting a friend
export const fromFarm=o=>{try{if(HOME||!good(o)||!palitan(JSON.parse(JSON.stringify(o))))return false;sira='';save();return true;}catch(e){return false;}};
export const fromCode=t=>{try{t=t.trim();if(!t.startsWith('BNL1.'))return false;const s=JSON.parse(decodeURIComponent(escape(atob(t.slice(5)))));if(!good(s))return false;const{kalaro,...o}=s;if(!palitan(o))return false;sira='';save();return{kalaro};}catch(e){return false;}};
