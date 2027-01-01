// Cooking with your hands. Every dish has three steps, and no two dishes have the same three.
// Nothing here has a clock, and nothing can be ruined: a dish always comes out.
// Careful hands give more stars. Misses, rushing and spills give fewer (sablay below).
import{A,PINTA}from'./pintamenu.js';import*as PL from'./pintaluto.js';
const{R,O,L,N,mk,art}=A,hyp=Math.hypot;
export const KW=156,KH=192;
// slips in one step: a free ones are forgiven, then 2 more give .7, more than that .4
export const sablay=(n,a=0)=>n<=a?1:n<=a+2?.7:.4;
// rubbing faster than this (canvas units a second) splashes; a careful rub is well under it
export const MABILIS=420;
// one scrape or peel faster than this (units a second, from touch to lift) is a rushed one
export const HAGOD=450;
const BILIS={piga:'Dahan-dahan! Slowly, the juice splashes out.',kayod:'Dahan-dahan! Slowly, or brown bits get in.',yelo:'Dahan-dahan! Slowly, the ice flies off.',balat:'Dahan-dahan! Slowly, or the skin tears.'};
// ---- the steps of each dish: [move, with what, in Tagalog, in English, what goes in (only for lagay)]
export const HAKBANG={
pitlog:[['basag','itlog','Basagin ang itlog','Crack the egg'],['baliktad','itlog','Baliktarin ang itlog','Flip the egg'],['budbod','itlog','Budburan ng asin','Sprinkle salt']],
akang:[['hiwa','kangkong','Hiwain ang kangkong','Cut the water spinach'],['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],['buhos','suka','Ibuhos ang suka','Pour the vinegar']],
ptilapia:[['budbod','isda','Budburan ng asin ang isda','Salt the fish'],['paypay','kawali','Paypayan ang apoy','Fan the fire'],['baliktad','isda','Baliktarin ang isda','Flip the fish']],
ensa:[['hiwa','kamatis','Hiwain ang kamatis','Slice the tomato'],['budbod','ensa','Budburan ng asin','Sprinkle salt'],['halo','ensa','Haluin','Mix it']],
bukojuice:[['basag','niyog','Biyakin ang niyog','Crack the coconut'],['buhos','buko','Ibuhos ang sabaw ng buko','Pour the coconut water'],['kayod','niyog','Kayurin ang laman','Scrape the soft meat']],
kape:[['halo','bigas','Isangag ang bigas','Toast the rice'],['dikdik','bigas','Dikdikin ang bigas','Pound the rice'],['buhos','tubig','Ibuhos ang kape','Pour the coffee']],
salabat:[['hiwa','luya','Hiwain ang luya','Slice the ginger'],['paypay','kaldero','Paypayan ang apoy','Fan the fire'],['halo','salabat','Haluin ang salabat','Stir the tea']],
kalamansijuice:[['hiwa','kalamansi','Hiwain ang kalamansi','Cut the kalamansi'],['piga','kalamansi','Pigain ang kalamansi','Squeeze the kalamansi'],['halo','kalamansi','Haluin','Stir it']],
sinangag:[['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],['halo','kanin','Isangag ang kanin','Fry the rice'],['baliktad','kanin','Ihagis ang kanin','Toss the rice']],
adobo:[['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],['buhos','toyo','Ibuhos ang toyo','Pour the soy sauce'],['halo','adobo','Haluin ang adobo','Stir the adobo']],
tinola:[['hiwa','papaya','Hiwain ang papaya','Slice the papaya'],['lagay','kaldero','Ilagay sa kaldero','Put it in the pot',['luya','manok','papaya','malunggay']],['paypay','kaldero','Paypayan ang apoy','Fan the fire']],
torta:[['paypay','talong','Ihawin ang talong','Grill the eggplant'],['basag','itlog','Basagin ang itlog','Crack the egg'],['baliktad','torta','Baliktarin ang torta','Flip the omelette']],
gsitaw:[['hiwa','sitaw','Hiwain ang sitaw','Cut the long beans'],['lagay','kawali','Ilagay sa kawali','Put it in the pan',['bawang','sibuyas','sitaw']],['halo','sitaw','Igisa ang sitaw','Sauté the beans']],
sinigang:[['hiwa','labanos','Hiwain ang labanos','Slice the radish'],['piga','sampalok','Pigain ang sampalok','Squeeze the tamarind'],['lagay','sinigang','Ilagay sa kaldero','Put it in the pot',['baboy','gabi','labanos','kangkong']]],
paksiw:[['lagay','palayok','Ilagay sa palayok','Put it in the clay pot',['luya','bawang','bangus']],['buhos','suka','Ibuhos ang suka','Pour the vinegar'],['huwag','haluin','Huwag haluin','Do not stir']],
halohalo:[['kayod','yelo','Kayurin ang yelo','Shave the ice'],['lagay','baso','Ilagay sa baso','Put it in the glass',['mangga','niyog','yelo']],['buhos','gatas','Ibuhos ang gatas','Pour the milk']],
mshake:[['balat','mangga','Balatan ang mangga','Peel the mango'],['dikdik','yelo','Durugin ang yelo','Crush the ice'],['halo','mangga','Haluin nang mabuti','Stir it well']],
karekare:[['dikdik','mani','Dikdikin ang mani','Crush the peanuts'],['lagay','karekare','Ilagay sa kaldero','Put it in the pot',['buntot','talong','sitaw','mani']],['halo','karekare','Haluin ang sarsa','Stir the sauce']],
lechon:[['lagay','baboy','Palamanan ang baboy','Stuff the pig',['tanglad','bawang','sibuyas']],['ikot','baboy','Ikutin ang lechon','Turn the lechon'],['paypay','lechon','Paypayan ang uling','Fan the coals']],
pandecoco:[['masa','masa','Masahin ang masa','Knead the dough'],['kayod','niyog','Kayurin ang niyog','Grate the coconut'],['paypay','pugon','Painitin ang pugon','Heat the oven']],
siopao:[['masa','masa','Masahin ang masa','Knead the dough'],['lagay','masa','Palamanan ang siopao','Fill the bun',['baboy','toyo','sibuyas']],['huwag','buksan','Huwag buksan','Do not open the lid']],
gkabute:[['hiwa','kabute','Hiwain ang kabute','Slice the mushrooms'],['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],['halo','kabute','Igisa ang kabute','Sauté the mushrooms']],
biko:[['kayod','niyog','Kayurin ang niyog','Grate the coconut'],['buhos','pulot','Ibuhos ang pulot','Pour the honey'],['halo','biko','Haluin ang biko','Stir the sticky rice']],
binakol:[['basag','niyog','Biyakin ang niyog','Crack the coconut'],['lagay','kawayan','Ilagay sa kawayan','Put it in the bamboo',['luya','tanglad','manok','niyog']],['paypay','kawayan','Paypayan ang apoy','Fan the fire']],
ising:[['hiwa','luya','Hiwain ang luya','Slice the ginger'],['buhos','suka','Ibuhos ang suka','Pour the vinegar'],['huwag','haluin','Huwag haluin','Do not stir']],
mgatas:[['paypay','kaldero','Painitin ang gatas','Warm the milk'],['buhos','pulot','Ibuhos ang pulot','Pour the honey'],['halo','gatas','Haluin ang gatas','Stir the milk']],
kesoputi:[['buhos','gatas','Ibuhos ang gatas','Pour the milk'],['paypay','kaldero','Painitin ang gatas','Warm the milk'],['huwag','haluin','Huwag haluin','Do not stir']],
lecheflan:[['basag','itlog','Basagin ang itlog','Crack the egg'],['buhos','gatas','Ibuhos ang gatas','Pour the milk'],['huwag','buksan','Huwag buksan','Do not open the lid']]};
// ---- variety: the same dish is not the same cook every time
export const shuffle=(l,r=Math.random)=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]];}return l;};
// food that looks a little alike. The ingredient tray takes its extra pictures from the same group first
export const GAYA=[['bawang','sibuyas','luya','gabi','labanos','kamatis'],['kangkong','malunggay','sitaw','tanglad','kalamansi'],['manok','baboy','buntot','bangus','tilapia'],['papaya','mangga','niyog','talong','sampalok'],['mani','toyo','suka','itlog','harina','pulot']];
// extra pictures for the tray: n of them, never an ingredient of the dish itself (avoid)
export const pangaw=(real,n,r=Math.random,avoid=[])=>{const no=new Set([...real,...avoid]),near=[...new Set(GAYA.filter(g=>g.some(k=>real.includes(k))).flat())].filter(k=>!no.has(k)),far=GAYA.flat().filter(k=>!no.has(k)&&!near.includes(k));return[...shuffle(near,r),...shuffle(far,r)].slice(0,n);};
// ---- the real recipe of each dish, in true cooking order (prep, saute, liquids, simmer...). Every ingredient the dish needs (DISH.need) is used somewhere:
// picked in a "lagay" step, or poured, cut, squeezed. A cook plays 3 or 4 of these steps, in their real order, and always at least one ingredient-picking step (buoin below).
const LG=(v,e,l)=>['lagay',v,'Ilagay sa '+e[0],'Put it in the '+e[1],l];
const KAW=['kawali','pan'],KAL=['kaldero','pot'],MAN=['mangkok','bowl'],BAS=['baso','glass'];
const PK=['paypay','kaldero','Pakuluan ang sabaw','Let it simmer. Fan the fire'];
export const RESEP={
pitlog:[LG('mangkok',MAN,['itlog']),['basag','itlog','Basagin ang itlog','Crack the egg'],['budbod','itlog','Budburan ng asin','Sprinkle salt'],['baliktad','itlog','Baliktarin ang itlog','Flip the egg']],
akang:[['hiwa','kangkong','Hiwain ang kangkong','Cut the water spinach'],['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('kawali',KAW,['bawang','kangkong']),['buhos','suka','Ibuhos ang suka','Pour the vinegar'],['buhos','toyo','Ibuhos ang toyo','Pour the soy sauce'],['halo','sitaw','Haluin ang kangkong','Stir the water spinach']],
ptilapia:[['budbod','isda','Budburan ng asin ang isda','Salt the fish'],LG('kawali',KAW,['tilapia']),['paypay','kawali','Paypayan ang apoy','Fan the fire'],['baliktad','isda','Baliktarin ang isda','Flip the fish']],
ensa:[['hiwa','kamatis','Hiwain ang kamatis','Slice the tomato'],LG('mangkok',MAN,['sibuyas','kamatis']),['budbod','ensa','Budburan ng asin','Sprinkle salt'],['halo','ensa','Haluin','Mix it']],
bukojuice:[['basag','niyog','Biyakin ang niyog','Crack the coconut'],['buhos','buko','Ibuhos ang sabaw ng buko','Pour the coconut water'],['kayod','niyog','Kayurin ang laman','Scrape the soft meat'],LG('baso',BAS,['niyog'])],
kape:[LG('kawali',KAW,['palay']),['halo','bigas','Isangag ang bigas','Toast the rice'],['dikdik','bigas','Dikdikin ang bigas','Pound the rice'],['buhos','tubig','Ibuhos ang kape','Pour the coffee']],
salabat:[['hiwa','luya','Hiwain ang luya','Slice the ginger'],LG('kaldero',KAL,['luya']),['paypay','kaldero','Paypayan ang apoy','Fan the fire'],['halo','salabat','Haluin ang salabat','Stir the tea']],
kalamansijuice:[['hiwa','kalamansi','Hiwain ang kalamansi','Cut the kalamansi'],['piga','kalamansi','Pigain ang kalamansi','Squeeze the kalamansi'],LG('baso',BAS,['kalamansi']),['halo','kalamansi','Haluin','Stir it']],
sinangag:[['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('kawali',KAW,['bawang','kanin']),['halo','kanin','Isangag ang kanin','Fry the rice'],['baliktad','kanin','Ihagis ang kanin','Toss the rice']],
adobo:[['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('kaldero',KAL,['manok','bawang']),['buhos','toyo','Ibuhos ang toyo','Pour the soy sauce'],['buhos','suka','Ibuhos ang suka','Pour the vinegar'],PK,['halo','adobo','Haluin ang adobo','Stir the adobo']],
tinola:[['hiwa','luya','Hiwain ang luya','Slice the ginger'],LG('kaldero',KAL,['luya','manok']),PK,['hiwa','papaya','Hiwain ang papaya','Slice the papaya'],LG('kaldero',KAL,['papaya','malunggay']),['paypay','kaldero','Paypayan ang apoy','Fan the fire']],
torta:[['paypay','talong','Ihawin ang talong','Grill the eggplant'],['basag','itlog','Basagin ang itlog','Crack the egg'],LG('mangkok',MAN,['talong','sibuyas','itlog']),['halo','ensa','Haluin','Mix it'],['baliktad','torta','Baliktarin ang torta','Flip the omelette']],
gsitaw:[['hiwa','sitaw','Hiwain ang sitaw','Cut the long beans'],['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('kawali',KAW,['bawang','sibuyas','sitaw']),['halo','sitaw','Igisa ang sitaw','Sauté the beans']],
sinigang:[LG('kaldero',KAL,['baboy','gabi']),PK,['piga','sampalok','Pigain ang sampalok','Squeeze the tamarind'],['hiwa','kamatis','Hiwain ang kamatis','Slice the tomato'],['hiwa','labanos','Hiwain ang labanos','Slice the radish'],LG('sinigang',KAL,['labanos','kamatis','kangkong']),['paypay','kaldero','Paypayan ang apoy','Fan the fire']],
paksiw:[['hiwa','luya','Hiwain ang luya','Slice the ginger'],['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('palayok',['palayok','clay pot'],['bangus','luya','bawang']),['buhos','suka','Ibuhos ang suka','Pour the vinegar'],PK,['huwag','haluin','Huwag haluin','Do not stir']],
halohalo:[['balat','mangga','Balatan ang mangga','Peel the mango'],['kayod','niyog','Kayurin ang niyog','Grate the coconut'],['kayod','yelo','Kayurin ang yelo','Shave the ice'],LG('baso',BAS,['mangga','niyog','yelo']),['buhos','gatas','Ibuhos ang gatas','Pour the milk'],['halo','mangga','Haluin nang mabuti','Stir it well']],
mshake:[['balat','mangga','Balatan ang mangga','Peel the mango'],['dikdik','yelo','Durugin ang yelo','Crush the ice'],LG('baso',BAS,['mangga','yelo']),['buhos','gatas','Ibuhos ang gatas','Pour the milk'],['halo','mangga','Haluin nang mabuti','Stir it well']],
karekare:[LG('kaldero',KAL,['buntot']),PK,['dikdik','mani','Dikdikin ang mani','Crush the peanuts'],['hiwa','sitaw','Hiwain ang sitaw','Cut the long beans'],LG('karekare',KAL,['mani','sitaw','talong']),['halo','karekare','Haluin ang sarsa','Stir the sauce']],
lechon:[['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('baboy',['baboy','pig'],['tanglad','bawang','sibuyas']),['ikot','baboy','Ikutin ang lechon','Turn the lechon'],['paypay','lechon','Paypayan ang uling','Fan the coals']],
pandecoco:[['kayod','niyog','Kayurin ang niyog','Grate the coconut'],LG('masa',['masa','dough'],['harina','niyog']),['masa','masa','Masahin ang masa','Knead the dough'],['paypay','pugon','Painitin ang pugon','Heat the oven']],
siopao:[LG('masa',['masa','dough'],['harina']),['masa','masa','Masahin ang masa','Knead the dough'],LG('kawali',KAW,['baboy','sibuyas']),['buhos','toyo','Ibuhos ang toyo','Pour the soy sauce'],['huwag','buksan','Huwag buksan','Do not open the lid']],
gkabute:[['hiwa','kabute','Hiwain ang kabute','Slice the mushrooms'],['dikdik','bawang','Dikdikin ang bawang','Crush the garlic'],LG('kawali',KAW,['bawang','sibuyas','kabute']),['halo','kabute','Igisa ang kabute','Sauté the mushrooms']],
biko:[['kayod','niyog','Kayurin ang niyog','Grate the coconut'],LG('kaldero',KAL,['kanin','niyog']),['buhos','pulot','Ibuhos ang pulot','Pour the honey'],['halo','biko','Haluin ang biko','Stir the sticky rice'],['paypay','kaldero','Paypayan ang apoy','Fan the fire']],
binakol:[['basag','niyog','Biyakin ang niyog','Crack the coconut'],['hiwa','luya','Hiwain ang luya','Slice the ginger'],LG('kawayan',['kawayan','bamboo'],['manok','tanglad','luya','niyog']),['paypay','kawayan','Paypayan ang apoy','Fan the fire'],['huwag','haluin','Huwag haluin','Do not stir']],
ising:[['hiwa','luya','Hiwain ang luya','Slice the ginger'],LG('palayok',['palayok','clay pot'],['bangus','luya','sibuyas']),['buhos','suka','Ibuhos ang suka','Pour the vinegar'],PK,['huwag','haluin','Huwag haluin','Do not stir']],
mgatas:[LG('kaldero',KAL,['gatas']),['paypay','kaldero','Painitin ang gatas','Warm the milk'],['buhos','pulot','Ibuhos ang pulot','Pour the honey'],['halo','gatas','Haluin ang gatas','Stir the milk']],
kesoputi:[LG('kaldero',KAL,['gatas']),['paypay','kaldero','Painitin ang gatas','Warm the milk'],['buhos','suka','Ibuhos ang suka','Pour the vinegar'],['huwag','haluin','Huwag haluin','Do not stir']],
lecheflan:[LG('mangkok',MAN,['itlog']),['basag','itlog','Basagin ang itlog','Crack the egg'],['buhos','gatas','Ibuhos ang gatas','Pour the milk'],['halo','flan','Haluin nang dahan-dahan','Stir it gently'],['buhos','pulot','Ibuhos ang pulot','Pour the honey'],['huwag','buksan','Huwag buksan','Do not open the lid']]};
// the steps for one cook: 3, or 4 more often at higher dish levels, taken from the real recipe and kept in its order; one ingredient-picking step is always in
export const buoin=(id,lv=0,r=Math.random)=>{const R=RESEP[id],n=Math.min(R.length,3+(r()<[0,.4,.6,.8][Math.min(3,lv)]?1:0)),g=R.map((x,i)=>x[0]==='lagay'?i:-1).filter(i=>i>=0),f=g[Math.floor(r()*g.length)],rest=shuffle(R.map((_,i)=>i).filter(i=>i!==f),r).slice(0,n-1);return[f,...rest].sort((a,b)=>a-b).map(i=>R[i]);};
// small changes inside a step, all within a fair range: counts, timings, where the red lines are
const U=(r,a,b)=>a+r()*(b-a),I=(r,a,b)=>Math.floor(U(r,a,b+1));
// version 149: h = how far into this cook the step is (0 the first step, 1 the last). A later step asks a little more: about a tenth more rubbing, turning and waiting, a slightly narrower green, and no head start on the piles.
// Also new each time: dik = how flat each pile already is (0 or 1 of 3), balat = how long a strip is, g0 to g1 = where the green of the flip bar is
export const vary=(r=Math.random,h=0)=>{const sh=U(r,-4,4),k=1+.12*h,g0=U(r,.46,.56),dik=[0,1,2,3].map(()=>r()<.3*(1-h)?1:0);if(dik.every(x=>x))dik[I(r,0,3)]=0;
 return{h,taps:r()<.4+.2*h?4:3,tuhog:U(r,.64,.8),turn:Math.round(I(r,18,26)*k),fire:U(r,2.2,3)*k,piga:Math.round(I(r,420,540)*k),kayod:Math.round(I(r,540,700)*k),masa:I(r,5,7),wait:U(r,4,6)*k,heat:U(r,.86,1.14),cx:[0,1,2,3,4].map(i=>44+i*16+sh+U(r,-2,2)),dik,balat:U(r,56,74)*k,g0,g1:g0+U(r,.3,.38)*(1-.12*h)};};
// what your finger does, in one short sentence
export const PAANO={basag:'Tap it until it cracks.',baliktad:'Wait for the green, then swipe up.',budbod:'Hold, and move your finger all over it.',hiwa:'Tap on each red line.',piga:'Rub left and right until the bar is full.',lagay:'Tap the food Lola asks for.',dikdik:'Tap each one until it is flat.',buhos:'Hold to pour. Let go at the red line.',halo:'Draw slow circles with your finger.',paypay:'Rub left and right. Keep the fire in the green.',ikot:'Draw circles to turn it.',masa:'Swipe across it until the bar is full.',kayod:'Swipe down, again and again.',balat:'Swipe down on each strip.',huwag:'Hands off! Just wait until the bar is full.'};
// ---- little pictures
const big=(g,c,x,y,s)=>g.drawImage(c,Math.round(x-c.width*s/2),Math.round(y-c.height*s),Math.round(c.width*s),Math.round(c.height*s));
const steam=(g,x,y,T)=>{for(let i=0;i<3;i++){const q=(T*.5+i/3)%1;for(let j=0;j<4;j++)R(g,`rgba(255,255,255,${(.7*(1-q)).toFixed(2)})`,x-14+i*14+Math.sin(T*2+i+j)*2,y-q*26-j*3,2,2);}};
const spark=(g,x,y,t,n)=>{if(t<0||t>1)return;for(let i=0;i<n;i++){const a=i*6.283/n,r=16+t*46;R(g,i%2?'#ffd257':'#fffdf5',x+Math.cos(a)*r,y+Math.sin(a)*r*.8,3,3);}};
const wood=g=>{R(g,'#cfe3df',0,0,156,58);for(let i=0;i<8;i++)R(g,'#b7d2cd',i*20,0,1,58);for(let i=0;i<4;i++)R(g,'#b7d2cd',0,i*18,156,1);R(g,'#8a5a35',0,56,156,4);R(g,'#c98d52',0,60,156,132);for(let i=0;i<8;i++){R(g,'#b57a42',0,74+i*17,156,1);R(g,'#dba468',(i*47)%120,66+i*17,30,1);}};
const HAND=()=>art('kam',()=>mk(18,24,g=>{const c='#ffffff';R(g,c,5,1,4,14);R(g,c,9,8,3,8);R(g,c,12,9,3,8);R(g,c,1,11,4,4);R(g,c,3,13,12,8);R(g,c,5,20,9,3);R(g,'#c9d1d6',9,9,1,5);R(g,'#c9d1d6',12,10,1,5);R(g,'#f3cba4',6,2,2,2);}));
const hand=(g,x,y)=>g.drawImage(HAND(),Math.round(x-9),Math.round(y),27,36);
const pan=(g,x,y,r)=>{R(g,'#2b1a12',x+r-4,y-4,44,9);R(g,'#8a5a35',x+r,y-2,38,5);O(g,'#1d2026',x,y+3,r,r*.62);O(g,'#4a4f58',x,y,r,r*.62);O(g,'#343942',x,y,r-4,r*.62-4);};
const pot=(g,x,y,r,c,k='#b98955',d='#8e6a3c')=>{R(g,'#2b1a12',x-r-5,y,r*2+10,5);O(g,d,x,y+14,r,r*.6);R(g,d,x-r,y,r*2,14);O(g,k,x,y,r,r*.6);O(g,c,x,y+1,r-4,r*.6-4);};
const bowl=(g,x,y,r,c)=>pot(g,x,y,r,c,'#fff6df','#d9c79a');
const glass=(g,c,k)=>{R(g,'#2b1a12',42,80,72,98);R(g,'#e8f4f8',44,82,68,94);const h=Math.round(k*88);R(g,c,46,174-h,64,h);R(g,'rgba(255,255,255,.6)',50,86,4,84);};
const bar=(g,p,y=180)=>{R(g,'#2b1a12',28,y,100,9);R(g,'#f3ddaa',30,y+2,96,5);R(g,'#3a9a6c',30,y+2,96*Math.min(1,p),5);};
const apoy=(g,x,y,w,h,T)=>{for(let i=0;i<w/7;i++){const z=h*(.6+.4*Math.sin(T*9+i*2.1))+2;R(g,'#e5503f',x+i*7,y-z,5,z);R(g,'#ffb13a',x+i*7+1,y-z*.65,3,z*.65);R(g,'#ffe9a0',x+i*7+2,y-z*.3,1,z*.3);}};
// what lies in the pan: b = how brown, 0 to 1
const kula=(b,l)=>l[b>.86?3:b>.5?2:b>.2?1:0];
const LAMAN={
 itlog:(g,x,y,b,k=1)=>{O(g,kula(b,['#fffdf5','#f3dfae','#e0a03a','#7a4a22']),x,y,36*k,23*k);O(g,'#fffdf5',x,y,31*k,18*k);O(g,'#f5a623',x+2,y-1,11*k,9*k);O(g,'#ffd257',x,y-3,6*k,4*k);},
 isda:(g,x,y,b,k=1)=>{const c=kula(b,['#9fb0ba','#c2a06a','#c9822f','#6b3f1c']),d=kula(b,['#6f828e','#a37f48','#a5611d','#4a2a12']);for(let i=0;i<12;i++)R(g,d,x+22*k+i,y-(i+2)*k,1,(i+2)*2*k);O(g,d,x-4,y,31*k,15*k);O(g,c,x-5,y-1,29*k,13*k);for(let i=0;i<3;i++)L(g,d,x-12+i*10,y-8*k,x-16+i*10,y+8*k,2);O(g,'#fffdf5',x-25*k,y-4*k,3,3);R(g,'#2b1a12',x-26*k,y-5*k,2,2);},
 torta:(g,x,y,b,k=1)=>{O(g,kula(b,['#f8dc7a','#f2c552','#d99a2c','#7a4a22']),x,y,38*k,20*k);O(g,kula(b,['#8a5a9a','#8a5a7a','#7a4a3c','#4a2a1c']),x-2,y,27*k,10*k);for(let i=0;i<4;i++)R(g,'#d9b27a',x-18+i*11,y-4+i%2*4,6,1);R(g,'#4f8f3a',x+30*k,y-4,12,5);},
 kanin:(g,x,y,b,k=1)=>{O(g,kula(b,['#fffaf0','#f7edcf','#ecd08a','#b98a4a']),x,y,36*k,20*k);for(let i=0;i<46;i++){const a=N(i,3)*6.283,r=Math.sqrt(N(3,i));R(g,i%4?'#fffdf5':i%8?'#d69a3a':'#8a5a2c',x+Math.cos(a)*r*32*k,y+Math.sin(a)*r*17*k,3,2);}}};
// the food you cut: [flesh, skin, height, shape]. shape: 0 long root, 1 round, 2 a bunch
const GULAY={kabute:['#fff3df','#b5602c',19,1],labanos:['#fffdf5','#dfe6d4',13,0],kamatis:['#ef6a50','#c8313a',25,1],luya:['#e9cf8e','#b98a4a',12,0],kalamansi:['#e9ec9a','#4f9a3a',22,1],papaya:['#cfe8a0','#5a9a3a',21,1],sitaw:['#7ccb5a','#3c8a34',11,2],kangkong:['#7ccb5a','#2f8f3a',13,2]};
// [in the glass, its top, the bottle, the label]
const LIKIDO={pulot:['#e0991f','#f6cf6a','#c98a1f','#fff6df'],suka:['#f1ead2','#e4dcb8','#f4f1e2','#3f8f5a'],toyo:['#5a2d14','#8e4f26','#4a2413','#e5503f'],gatas:['#fffdf5','#e8e4d6','#fffdf5','#3f8fd0'],buko:['#d6ebf0','#b9dbe3','#8a5a35','#8a5a35'],tubig:['#6b3f1f','#8e5a30','#b5bcc2','#767f88']};
// [the sauce, what floats in it, vessel: 0 pot, 1 bowl, 2 pan]
const SABAW={gatas:['#fffdf5',['#f3ead2','#f6cf6a'],0],flan:['#f6dc8a',['#fff3c4','#f2c95a'],1],kabute:['#3a3e46',['#e9d2ac','#c9743a','#fff3df'],2],biko:['#3a3e46',['#a8662c','#c98a3c','#e0b06a'],2],ensa:['#f1d9c8',['#e5402f','#b65a8a','#5cb83f'],1],bigas:['#3a3e46',['#d9a860','#b9772a','#8a5a2c'],2],salabat:['#d9963a',['#e9cf8e','#f6dc8a'],0],kalamansi:['#dfe07a',['#f4f4c0','#4f9a3a'],1],kanin:['#3a3e46',['#fffdf5','#f7edcf','#d69a3a'],2],adobo:['#6b3519',['#d99a5c','#f0bd80','#3f7a2f'],0],sitaw:['#3a3e46',['#2f8f3a','#5cb83f','#b65a8a'],2],mangga:['#f6b83a',['#ffd257','#fffdf5'],1],karekare:['#d08a3a',['#7a3f22','#6a2c91','#2f8f3a'],0]};
const PILE={bawang:['#fffaf0','#e3d3ae','#b9a58a'],bigas:['#c9954a','#8a5a2c','#6b3f1f'],mani:['#e0b478','#c08a4a','#8a5a35'],yelo:['#dff3fb','#ffffff','#8fc7de']};
const VES={kaldero:['#e6d796','#b98955','#8e6a3c'],sinigang:['#c98a3c','#b98955','#8e6a3c'],karekare:['#b5763a','#b98955','#8e6a3c'],palayok:['#8a5a35','#b5603a','#8a3f22']};
// a thick piece of bamboo lying down, open on top
const tubo=(g,y)=>{R(g,'#2b1a12',22,y-19,112,40);R(g,'#7fae3f',24,y-17,108,36);R(g,'#b6dc6a',24,y-17,108,5);R(g,'#4f7d2a',24,y+12,108,7);for(const x of[24,76,126]){R(g,'#4f7d2a',x,y-19,5,40);R(g,'#b6dc6a',x+1,y-17,1,34);}O(g,'#2b1a12',78,y-12,40,8);O(g,'#eef0d2',78,y-11,37,6);};
const SLOT=[[24,74],[132,74],[24,166],[132,166],[21,120],[135,120],[78,50]];
// how many little places salt has to reach
const ALL=(()=>{let n=0;for(let i=-5;i<6;i++)for(let j=-4;j<5;j++)if(hyp(i*9/34,j*8/21)<1)n++;return n;})();
// ---- one step. tell(v) is called once, with how well it went (0 to 1); say(text) is a word from Lola
export class Hakbang{
 constructor(step,{ulam='',bihasa=false,tell,say,sfx=()=>{},name=k=>k,tier=0,rng=Math.random,avoid=[],sagot=()=>{},hirap=0}){
  Object.assign(this,{m:step[0],k:step[1],list:step[4],ulam,bihasa,tell,say,sfx,name,sagot,tier,q:{},T:0,W:0,mv:[],down:false,x:0,y:0,done:0,V:vary(rng,hirap)});
  // ingredients: Lola asks for them in a shuffled order. The tray holds the real ones and a few look-alikes, in any places
  if(this.m==='lagay'){this.ask=shuffle(this.list,rng);const n=Math.min(SLOT.length-this.list.length,tier<1?1:tier<3?2:3);this.list=shuffle([...this.ask,...pangaw(this.ask,n,rng,avoid)],rng);this.spot=this.list.map((_,i)=>SLOT[i]);}}
 ok(v,wait=0){if(this.done)return;this.done=this.T+.001;this.v=v;setTimeout(()=>this.tell(v),wait);}
 // what Lola calls for now
 get tawag(){return this.m==='lagay'&&!this.done?this.ask[(this.q.in||[]).length]:'';}
 get kulay(){return Math.min(1,this.T/((this.bihasa?14:11)*this.V.heat));}
 // how fast the finger went in the last 0.3 s of real time, so a slow phone has the same rule
 rate(){const l=this.mv;while(l.length&&this.W-l[0][0]>.3)l.shift();return l.reduce((a,b)=>a+b[1],0)/.3;}
 press(x,y){this.x=this.sx=x;this.y=this.sy=y;this.down=true;this.act('down',0,0);}
 drag(x,y){if(!this.down)return;const dx=x-this.x,dy=y-this.y;this.x=x;this.y=y;this.act('move',dx,dy);}
 lift(){if(!this.down)return;this.down=false;this.act('up',0,0);}
 act(ev,dx,dy){
  if(this.done)return;const{q,x,y,T,m,k}=this,E=(this.bihasa?1.6:1)/(1+.1*this.V.h);q.used=true;
  if(m==='basag'&&ev==='down'&&!q.open&&hyp(x-78,y-110)<50){q.n=(q.n||0)+1;q.hit=T;this.sfx('break');if(q.n>=this.V.taps){q.open=T;setTimeout(()=>this.ok(sablay(q.miss||0,1)),800);}}
  if(m==='basag'&&ev==='down'&&!q.open&&hyp(x-78,y-110)>=50){q.miss=(q.miss||0)+1;this.sfx('no');this.say('Missed. Tap right on it.');}
  if(m==='baliktad'&&ev==='up'&&q.fly===undefined&&this.sy-y>16){const b=this.kulay;if(b<.35)return this.say('Not yet. It is still soft.');q.fly=T;q.b=b;this.sfx('cut');setTimeout(()=>this.ok(b<this.V.g0?.7:b<this.V.g1?1:.4),1000);}
  if(m==='budbod'&&ev!=='up'){q.c=q.c||{};const lab=hyp((x-78)/34,(y-112)/21)>1.15,s=hyp(dx,dy);if(lab){q.lab=(q.lab||0)+s;if(s&&T-(q.ls??-9)>1.5){q.ls=T;this.say('Salt on the table. Keep it on the food.');}}else q.loob=(q.loob||0)+s;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const i=Math.round((x-78)/9)+a,j=Math.round((y-112)/8)+b;if(hyp(i*9/34,j*8/21)<1)q.c[i+','+j]=1;}if(Object.keys(q.c).length>=ALL*.9){const r=(q.lab||0)/((q.lab||0)+(q.loob||0)+1);this.ok(r<.15?1:r<.35?.7:.4,300);}}
  if(m==='hiwa'&&ev==='down'){q.cut=q.cut||[];if(y<66||y>156)return;const l=[0,1,2,3,4].filter(i=>!q.cut.some(c=>c[0]===i)).map(i=>[i,Math.abs(x-this.V.cx[i]-this.tabi(i))]).sort((a,b)=>a[1]-b[1])[0];if(!l)return;q.kn=[x,T];this.sfx('cut');if(l[1]<10){q.cut.push(l);if(q.cut.length>4){const e=q.cut.reduce((a,c)=>a+c[1],0)/5/E;this.ok(Math.min(e<3.2?1:e<5.5?.7:.4,sablay(q.miss||0,1)),400);}}else{q.miss=(q.miss||0)+1;this.say('Cut on a red line.');}}
  if(m==='piga'&&ev==='move'){q.d=(q.d||0)+Math.min(30,Math.abs(dx));this.mv.push([this.W,Math.abs(dx)]);q.hx=Math.max(-16,Math.min(16,x-78));if(q.d>this.V.piga)this.ok(sablay(q.tapon||0),200);}
  if(m==='lagay'){q.in=q.in||[];if(ev==='down'){const i=this.spot.findIndex((p,j)=>hyp(x-p[0],y-p[1])<25&&!q.in.includes(j));q.h=i;if(i>=0)this.sfx('pick');}
   // a tap on the food, or dragging it to the pot: both pick it
   if(ev==='up'&&q.h>=0){const i=q.h;q.h=-1;if(hyp(x-78,(y-116)*1.2)<50||hyp(x-this.sx,y-this.sy)<14)this.pickIn(i);}}
  if(m==='dikdik'&&ev==='down'){q.f=q.f||[...this.V.dik];const i=q.f.findIndex((f,i)=>f<3&&Math.abs(x-(42+i*24))<13&&Math.abs(y-118)<30);if(i>=0){q.f[i]++;q.hit=[42+i*24,T];this.sfx('chop');if(q.f.every(f=>f>2))this.ok(sablay(q.miss||0,1),300);}else if(y>80&&y<160){q.miss=(q.miss||0)+1;this.say('Pound a pile that is not flat yet.');}}
  if(m==='buhos'&&ev==='up'&&(q.v||0)>.02){const e=Math.abs(q.v-this.V.tuhog)/E;if(q.v<this.V.tuhog-.1*E)return this.say('A little more. Hold again.');this.ok(e<.07?1:e<.15?.7:.4,300);}
  if((m==='halo'||m==='ikot')&&ev==='move'){const a=Math.atan2((y-112)*1.5,x-78),r=hyp(x-78,(y-112)*1.5);if(q.a!==undefined&&r>8){let d=a-q.a;if(d>3.14)d-=6.283;if(d<-3.14)d+=6.283;q.sw=(q.sw||0)+d;q.sp=(q.sp||0)+Math.abs(d);this.mv.push([this.W,Math.abs(d)]);}q.a=a;}
  if((m==='halo'||m==='ikot')&&ev==='up')q.a=undefined;
  if(m==='paypay'&&ev==='move'){q.h=Math.min(1,(q.h||0)+Math.min(24,Math.abs(dx))*.003);q.fx=Math.max(-26,Math.min(26,x-78));}
  if(m==='masa'&&ev==='up'){const a=x-this.sx,b=y-this.sy,h=Math.abs(a)>Math.abs(b);if(hyp(a,b)>22){if(hyp((this.sx-78)/48,(this.sy-121)/34)>1){q.miss=(q.miss||0)+1;this.say('Push the dough itself.');}q.n=(q.n||0)+1;q.push=[h?Math.sign(a):0,h?0:Math.sign(b),T];this.sfx('dig');if(q.n>=this.V.masa)this.ok(sablay(q.miss||0,1),500);}}
  if(m==='kayod'||m==='balat'){if(ev==='down'){q.s0=this.W;q.sd=0;}if(ev==='move'&&dy>0)q.sd=(q.sd||0)+dy;if(ev==='up'&&q.sd>30&&q.sd/Math.max(this.W-q.s0,1/30)>HAGOD*(this.bihasa?1.4:1))this.rush(.4);}
  if(m==='kayod'&&ev==='move'&&dy>0){q.d=(q.d||0)+Math.min(30,dy);this.mv.push([this.W,dy]);q.ky=T;if(q.d>this.V.kayod)this.ok(sablay(q.tapon||0),200);}
  if(m==='balat'){q.p=q.p||[0,0,0,0];if(ev==='down')q.i=[0,1,2,3].filter(i=>q.p[i]<1).sort((a,b)=>Math.abs(x-48-a*20)-Math.abs(x-48-b*20))[0];if(ev==='move'&&dy>0&&q.i!==undefined&&Math.abs(x-48-q.i*20)<18){this.mv.push([this.W,dy]);q.p[q.i]=Math.min(1,q.p[q.i]+dy/this.V.balat);if(q.p[q.i]>=1){q.i=undefined;this.sfx('cut');if(q.p.every(p=>p>=1))this.ok(sablay(q.tapon||0),400);}}}
  if(m==='huwag'&&ev==='down'&&T>.4){q.d=Math.max(0,(q.d||0)-.25);q.bad=(q.bad||0)+1;q.no=T;this.sfx('no');this.say(k==='buksan'?'Ay! Huwag buksan. The steam gets out.':'Ay! Huwag haluin. Hands off, apo.');}}
 // one picture picked from the tray: right = it goes in; wrong = one slip, a kind word, and Lola still waits (the dish never fails)
 pickIn(i){const q=this.q,k=this.list[i];if(k===this.tawag){q.in.push(i);q.sp=this.T;this.sfx('good');this.sagot(k,true);if(q.in.length===this.ask.length)this.ok(sablay(q.bad||0),500);else this.say('');}else{q.bad=(q.bad||0)+1;q.mali=1;this.sfx('no');this.say(this.name(k));}}
 // rushing: one slip, at most one each wait seconds
 rush(wait){const q=this.q;if(this.T-(q.tp??-9)<=wait)return;q.tp=this.T;q.tapon=(q.tapon||0)+1;this.sfx('no');this.say(BILIS[this.m==='kayod'&&this.k==='yelo'?'yelo':this.m]);}
 // cut pieces slide apart a little
 tabi(i){const c=this.q.cut||[];return c.filter(q=>q[0]<i).length*2-c.length;}
 step(dt,raw){
  this.T+=dt;this.W+=raw||dt;const q=this.q,m=this.m;if(this.done)return;
  if(m==='buhos'&&this.down){const o=q.v||0;q.v=Math.min(1,o+dt*(this.bihasa?.2:.26));if((q.v*12|0)!==(o*12|0))this.sfx('water');if(q.v>=1)this.ok(.4,200);}
  // stirring too fast spills a little
  if(m==='halo'||m==='ikot'){const s=(q.sp||0)/Math.max(dt,.001);q.sp=0;q.turn=(q.turn||0)+Math.min(s,9)*dt;if(q.turn>this.V.turn)this.ok(sablay(q.tapon||0,1),200);q.bilis=this.rate();if(q.bilis>(this.bihasa?22:16)&&this.T-(q.tp??-9)>.7){q.tp=this.T;q.tapon=(q.tapon||0)+1;this.say(m==='halo'?'Dahan-dahan! Slowly, it spills.':'Dahan-dahan! Slowly, so it cooks evenly.');}}
  if(m==='paypay'){q.h=Math.max(0,(q.h||0)-dt*.3);if(q.h>.4&&q.h<(this.bihasa?.94:.88))q.g=(q.g||0)+dt/this.V.fire;if(q.h>=.97&&this.T-(q.hp??-9)>1.4){q.hp=this.T;q.hot=(q.hot||0)+1;this.say('Too hot! Let it rest a little.');}if(q.g>=1)this.ok(sablay(q.hot||0,1),200);}
  if((m==='piga'||m==='kayod'||m==='balat')&&this.rate()>MABILIS*(this.bihasa?1.4:1))this.rush(.9);
  if(m==='huwag'){q.d=Math.min(1,(q.d||0)+dt/this.V.wait);if(q.d>=1)this.ok(sablay(q.bad||0),200);}}
 draw(g){const live=!this.done,H=live&&!this.q.used;if(PINTA){PL.saIkon(A.icon);return PL.hakbang(g,this,H,this.T*1.1%1,this.down&&live,live);}wood(g);GUHIT[this.m](g,this,H,this.T*1.1%1,this.down&&live,live);if(this.done)spark(g,78,110,this.T-this.done,16);}
}
// ---- how each step looks. H = nobody has touched it yet, so the white hand shows the move; c = its beat
const GUHIT={
basag(g,{T,k,q},H){
 const egg=k==='itlog',n=q.n||0,sh=T-(q.hit??-9)<.16?(T*60|0)%2*3-1:0,[C,D]=egg?['#f3d9b8','#fff1dc']:['#8a5a35','#a9764a'];O(g,'#fff6df',78,150,46,20);O(g,'#e6d5a8',78,151,39,15);
 if(q.open){const p=Math.min(1,(T-q.open)/.6),z=16+p*16;O(g,egg?'#f8f0da':'#d6ebf0',78,150,30*p,11*p);for(const s of[-1,1]){O(g,C,78+s*z,104-p*6,15,20);O(g,'#fffdf5',78+s*(z-4),104-p*6,9,15);}if(egg)O(g,'#f5a623',78,110+p*38,9,8);else for(let i=0;i<5;i++)R(g,'#bfe3ea',72+i*3,112+p*30+i%2*4,2,6);}
 else{O(g,'#2b1a12',78+sh,106,egg?25:31,32);O(g,C,78+sh,106,egg?23:29,30);O(g,D,70+sh,95,7,9);if(!egg)for(let i=0;i<14;i++)R(g,'#6b4022',60+N(i,2)*36+sh,88+N(2,i)*36,1,6);for(let i=0;i<n;i++)for(let j=0;j<5;j++)L(g,egg?'#7a4a22':'#fffdf5',60+j*8+sh,104+(j%2?-5:3)+i*7,68+j*8+sh,104+(j%2?3:-5)+i*7,2);}
 if(H)hand(g,80,106-Math.abs(Math.sin(T*4))*12);},
baliktad(g,S,H,c){
 const{T,k,q}=S;pan(g,70,124,56);const fl=q.fly!==undefined,b=fl?q.b:S.kulay,p=fl?Math.min(1,(T-q.fly)/.9):0;
 if(fl&&p<1){g.save();g.translate(70,124-Math.sin(p*3.14)*70);g.scale(1,Math.max(.14,Math.abs(Math.cos(p*6.28))));LAMAN[k](g,0,0,b,.95);g.restore();}else LAMAN[k](g,70,124,b);
 if(!fl)for(let i=0;i<5;i++){const z=(T*1.3+i/5)%1;R(g,'#ffe9b0',34+i*18,140-z*9,2,2);}
 R(g,'#2b1a12',17,170,122,14);const C=['#fffdf5','#f3dfae','#3a9a6c','#7a4a22'],W=[0,.2,S.V.g0,S.V.g1,1];C.forEach((c,i)=>R(g,c,19+W[i]*118,172,(W[i+1]-W[i])*118+1,10));const X=19+b*118;R(g,'#c0392b',X-2,166,5,20);R(g,'#fff6df',X-1,167,3,18);if(!fl&&b>S.V.g0&&b<.98)hand(g,112,108-c*46);},
budbod(g,S,H,c,down,live){
 const{T,k,q}=S;if(k==='itlog'){pan(g,78,112,58);LAMAN.itlog(g,78,112,.7,1.05);}else if(k==='isda'){O(g,'#d9c79a',78,114,62,40);O(g,'#fff6df',78,111,60,38);LAMAN.isda(g,80,112,0,1.25);}else{bowl(g,78,108,58,'#f1d9c8');for(let i=0;i<14;i++)O(g,['#e5402f','#b65a8a','#e5402f','#5cb83f'][i%4],78+Math.cos(i*2.4)*(10+i*2.4),110+Math.sin(i*2.4)*(6+i*1.2),6,4);}
 if(q.c)for(let i=-5;i<6;i++)for(let j=-4;j<5;j++)if(q.c[i+','+j])for(let z=0;z<3;z++)R(g,z%2?'#ffffff':'#b9c2c9',78+i*9+N(i,j+z)*9-4,112+j*8+N(j,i+z)*8-4,1,1);
 if(!live)return;const X=H?78+Math.sin(T*2.4)*26:down?S.x:78,Y=H?100:down?S.y-4:84;R(g,'#2b1a12',X-6,Y-26,13,18);R(g,'#eef3f5',X-5,Y-25,11,16);R(g,'#9aa5ad',X-5,Y-13,11,4);R(g,'#23407a',X-3,Y-22,7,5);if(down||H)for(let i=0;i<5;i++)R(g,'#ffffff',X-5+i*2+Math.random()*2,Y-7+((T*40+i*5)%12),1,1);if(H)hand(g,X+8,Y-12);},
hiwa(g,S,H){
 const{T,k,q}=S,[fl,sk,hh,sh]=GULAY[k],cu=(q.cut||[]).map(c=>c[0]);R(g,'#2b1a12',12,74,132,74);R(g,'#e6c48c',14,76,128,68);for(let i=0;i<4;i++)R(g,'#d1a866',14,90+i*14,128,1);
 for(let i=0;i<6;i++){const a=i?S.V.cx[i-1]:28,b=i<5?S.V.cx[i]:124,off=S.tabi(i);for(let x=a;x<b;x++){const z=(x-28)/96,X=x+off;
  if(sh===2){R(g,'#2b1a12',X,109-hh,1,hh*2+2);for(let j=0;j<5;j++){R(g,sk,X,110-hh+j*(hh*2/5),1,hh*2/5);R(g,fl,X,111-hh+j*(hh*2/5),1,2);}continue;}
  const h=sh===1?Math.sqrt(Math.max(0,1-(z*2-1)**2))*hh+1:(z<.08?hh*.6+z*60:z>.8?hh-(z-.8)*50:hh)+(k==='luya'?Math.sin(x*.35)*3:0);R(g,'#2b1a12',X,108-h,1,h*2+4);R(g,sk,X,109-h,1,h*2+2);R(g,fl,X,111-h,1,Math.max(1,h*2-3));if(sh===1&&h>10&&(x*7)%11<3)R(g,k==='papaya'?'#2b1a12':'#fff3c8',X,106+(x*13)%9,1,2);}
  if(i&&cu.includes(i-1))R(g,'rgba(43,26,18,.55)',a+off,110-hh,1,hh*2);}
 const lf=-cu.length;if(k==='labanos')for(const[a,b]of[[-3,-12],[-7,-3],[-3,8]])L(g,'#3f9a3f',27+lf,110,18+a+lf,110+b,4);if(k==='kangkong')for(const[a,b]of[[0,-14],[6,-4],[6,8],[0,16]]){O(g,'#1f6f2a',126+a-lf,110+b,9,5);O(g,'#2f8f3a',125+a-lf,109+b,8,4);}
 for(let i=0;i<5;i++)if(!cu.includes(i))for(let y=80;y<142;y+=6)R(g,'#c0392b',S.V.cx[i]-1+S.tabi(i),y,2,3);
 const K=q.kn&&T-q.kn[1]<.3?q.kn:null,x=K?K[0]:H?S.V.cx[0]:-99,y=K?96+Math.min(1,(T-K[1])*8)*24:72+Math.abs(Math.sin(T*3))*14;if(x>0){R(g,'#2b1a12',x-3,y-44,7,46);R(g,'#dfe6ea',x-2,y-43,5,44);R(g,'#b5bcc2',x+1,y-43,2,44);R(g,'#6e3b1e',x-3,y-64,7,20);}if(H)hand(g,S.V.cx[0]+6,112);},
piga(g,{T,k,q,V},H,c,down){
 const p=Math.min(1,(q.d||0)/V.piga),sam=k==='sampalok',X=78+(H?Math.sin(T*5)*14:q.hx||0);if(sam)pot(g,78,138,52,p>.75?'#c98a3c':p>.4?'#d9ab62':p>.1?'#e6cd96':'#eadfba');else bowl(g,78,138,50,p>.5?'#dfe07a':p>.1?'#eceba8':'#f6f3dc');
 O(g,'#2b1a12',78,92,38,15);O(g,'#c9d1d6',78,92,36,13);for(let i=0;i<9;i++)R(g,'#8f9aa1',46+i*8,84+(i%2)*6,2,8);if(sam){O(g,'#6e4526',X,88,17,10);O(g,'#8e5d33',X-4,85,8,4);O(g,'#8e5d33',X+8,90,4,3);}else{O(g,'#3c7a2c',X,88,15,11);O(g,'#e9ec9a',X,87,12,8);for(let i=0;i<6;i++)L(g,'#c9d060',X,87,X+Math.cos(i*1.047)*10,87+Math.sin(i*1.047)*7,1);}
 if(down||H)for(let i=0;i<4;i++)R(g,sam?'#8e5d33':'#c9d060',60+i*12,106+((T*70+i*9)%22),2,4);hand(g,X+4,84);bar(g,p);},
lagay(g,S,H,c){
 const{T,k,q}=S,inn=q.in||[];if(VES[k]){pot(g,78,110,44,...VES[k]);steam(g,78,92,T);}else if(k==='kawali')pan(g,70,116,48);else if(k==='kawayan')tubo(g,108);else if(k==='baso')glass(g,'#eef6fa',.3);else if(k==='mangkok')bowl(g,78,112,50,'#f1d9c8');else if(k==='masa'){O(g,'#d9c79a',78,122,48,29);O(g,'#fffaf0',78,118,46,27);O(g,'#efe3c8',78,117,30,15);}
 else{O(g,'#b98955',78,134,62,22);O(g,'#3f8f3a',78,131,58,19);O(g,'#2b1a12',78,112,48,25);O(g,'#f0b8a0',78,112,46,23);O(g,'#f0b8a0',32,108,17,15);O(g,'#e79a82',22,110,6,6);R(g,'#2b1a12',31,104,3,3);O(g,'#c9745a',82,114,25,12);}
 inn.forEach((i,n)=>k==='baso'?big(g,A.icon(S.list[i]),78,166-n*22,1.9):big(g,A.icon(S.list[i]),58+n*13,126+(n%2)*6+(VES[k]?Math.round(Math.sin(T*2+n)):0),1.4));
 S.spot.forEach((p,i)=>{O(g,'#2b1a12',p[0],p[1]+3,20,14);O(g,'#fff6df',p[0],p[1]+2,19,13);if(!inn.includes(i)&&q.h!==i)big(g,A.icon(S.list[i]),p[0],p[1]+14,1.8);});if(q.h>=0)big(g,A.icon(S.list[q.h]),S.x,S.y+8,2.2);if(q.sp!==undefined)spark(g,78,108,T-q.sp,8);
 if(H&&S.tier<2){const j=S.list.indexOf(S.ask[0]),p=S.spot[j],X=p[0]+c*(78-p[0]),Y=p[1]+c*(106-p[1]);big(g,A.icon(S.list[j]),X,Y+12,1.8);hand(g,X+2,Y+2);}},
dikdik(g,{T,k,q,V},H){
 const[a,b,e]=PILE[k],f=q.f||V.dik,butil=k==='bigas'||k==='mani';R(g,'#2b1a12',18,88,120,60);R(g,'#e6c48c',20,90,116,54);
 f.forEach((n,i)=>{const x=42+i*24;if(butil){for(let z=0;z<16;z++){const w=8+n*1.4,s=k==='mani'?4-n*.9:3-n*.6;R(g,z%3?a:e,x-w+N(i,z)*w*2,114+N(z,i+4)*14,Math.max(1,s),Math.max(1,s-1));}return;}
  if(n>2){for(let z=0;z<12;z++)R(g,z%2?a:b,x-11+N(i,z)*22,115+N(z,i)*11,3,2);return;}
  if(k==='yelo'){R(g,e,x-9-n,112+n*3,18+n*2,18-n*3);R(g,a,x-8-n,111+n*3,16+n*2,16-n*3);R(g,b,x-6,113+n*3,5,4);}else{O(g,e,x,122,9+n*1.5,10-n*2.6);O(g,a,x,121,8+n*1.5,9-n*2.6);R(g,'#d9b8c4',x-1,113+n*3,2,6-n);}});
 const h=q.hit&&T-q.hit[1]<.22?q.hit:null,X=h?h[0]:H?42:-99,Y=h?112:88-Math.abs(Math.sin(T*3))*16;if(X>0){R(g,'#2b1a12',X-8,Y-58,16,60);R(g,'#8a5a35',X-7,Y-57,14,58);R(g,'#b5763a',X-7,Y-57,5,58);}if(H)hand(g,48,118);},
buhos(g,{T,k,q,V},H,c,down,live){
 const[C,D,bt,lb]=LIKIDO[k],v=q.v||0,t=down||H&&T%2<1.2,h=Math.round(v*80);R(g,'#2b1a12',48,86,62,88);R(g,'#e8f4f8',50,88,58,84);R(g,C,50,172-h,58,h);if(h>2)R(g,D,50,172-h,58,2);R(g,'rgba(255,255,255,.5)',54,90,3,78);for(let i=1;i<5;i++)R(g,'#7a8d96',100,172-i*16,8,1);const ty=Math.round(172-V.tuhog*80)-3;R(g,'#2b1a12',42,ty,74,6);for(let x=44;x<114;x+=8)R(g,'#e5503f',x,ty+1,6,4);
 g.save();g.translate(104,54);g.rotate(t?-2.1:-.5);if(k==='buko'){O(g,'#2b1a12',0,8,19,17);O(g,bt,0,8,17,15);O(g,'#fffdf5',0,-3,10,5);}else{R(g,'#2b1a12',-9,-6,18,36);R(g,bt,-7,-4,14,32);R(g,lb,-7,8,14,10);R(g,'#2b1a12',-4,-16,8,10);R(g,lb,-3,-16,6,4);}g.restore();if(t&&live)R(g,{suka:'#d9cf9e',gatas:'#ffffff',buko:'#b9dbe3'}[k]||C,87,64,4,108-(H?0:h));if(H)hand(g,122,58);},
halo(g,{T,k,q,V},H){
 const[C,bits,v]=SABAW[k],a=H?T*2.4:q.a===undefined?q.la||0:q.a,w=H?T*2:(q.sw||0)*.8;q.la=a;if(v===2)pan(g,76,114,58);else(v?bowl:pot)(g,78,112,56,C);
 for(let i=0;i<22;i++){const b=i*2.4+w*(1-i*.02),r=6+i*1.75,X=78+Math.cos(b)*r,Y=113+Math.sin(b)*r*.55,z=bits[i%bits.length];if((k==='adobo'&&i%3<2)||(k==='karekare'&&i%3<1))O(g,z,X,Y,6,4);else R(g,z,X,Y,v===2?5:4,3);}
 const X=78+Math.cos(a)*30,Y=112+Math.sin(a)*17;L(g,'#2b1a12',X,Y,X+16,Y-58,6);L(g,'#c98d52',X,Y,X+16,Y-58,4);O(g,'#b5763a',X,Y,6,4);if(v!==1)steam(g,60,92,T);const s=T-(q.tp??-9);if(s<.5)for(let i=0;i<9;i++)R(g,v===2?bits[0]:C,78+Math.cos(i*.7)*(50+s*60),108+Math.sin(i*.7)*(30+s*40),3,3);if(H)hand(g,X+10,Y-30);bar(g,(q.turn||0)/V.turn);},
ikot(g,{T,q,V},H){
 const a=H?T*2.4:q.a===undefined?q.la||0:q.a,w=H?T*2:q.sw||0,y=Math.sin(w),p=Math.min(1,(q.turn||0)/V.turn),C=p>.7?'#b5521f':p>.35?'#d08a50':'#f0b8a0';q.la=a;apoy(g,24,166,92,16,T);R(g,'#4a2d1a',16,164,108,8);R(g,'#8a5a35',14,70,5,98);R(g,'#8a5a35',122,70,5,98);R(g,'#2b1a12',8,108,128,5);R(g,'#b98955',8,109,128,3);
 O(g,'#2b1a12',70,110,42,24);O(g,C,70,110,40,22);O(g,p>.35?'#e08a3f':'#f8cdb8',66,110+y*12,30,6);O(g,C,30,108,14,13);O(g,'#8f3a12',20,110,5,5);for(const s of[-1,1])R(g,'#8f3a12',70+s*24,110+Math.cos(w)*18,4,9);
 const X=140+Math.cos(a)*9,Y=110+Math.sin(a)*14;R(g,'#2b1a12',134,108,8,5);L(g,'#2b1a12',139,110,X,Y,5);L(g,'#c9d1d6',139,110,X,Y,3);O(g,'#e5503f',X,Y,4,4);steam(g,70,84,T);if(H)hand(g,78+Math.cos(a)*34,104+Math.sin(a)*24);bar(g,p);},
paypay(g,{T,k,q},H){
 const h=H?.35+Math.sin(T*2)*.1:q.h||0,X=H?Math.sin(T*6)*22:q.fx||0,luto=(q.g||0)>.5;
 if(k==='pugon'){R(g,'#8a3f22',22,62,112,88);O(g,'#b5603a',78,74,56,32);O(g,'#2b1a12',78,112,36,26);R(g,'#2b1a12',42,112,72,28);apoy(g,46,138,64,8+h*26,T);for(let i=0;i<3;i++){O(g,'#e6b45a',56+i*22,120,10,7);O(g,'#f2cf8a',54+i*22,117,5,3);}}
 else{apoy(g,40,140,76,6+h*32,T);R(g,'#4a2d1a',26,140,104,10);for(let i=0;i<9;i++)R(g,i%2?'#e5503f':'#2b1a12',30+i*11,142,7,5);R(g,'#2b1a12',24,106,108,4);
  if(k==='kaldero'){pot(g,78,78,38,'#e6d796');if(h>.4)steam(g,78,64,T);}else if(k==='kawayan'){tubo(g,86);if(h>.4)steam(g,78,66,T);}
  else if(k==='kawali'){pan(g,70,84,42);LAMAN.isda(g,70,84,luto?.4:0,.8);if(h>.4)for(let i=0;i<6;i++)R(g,'#ffe9b0',44+i*10,96-((T*1.6+i/6)%1)*9,2,2);}
  else if(k==='talong')for(let i=0;i<2;i++){O(g,luto?'#4a2a3c':'#6a2c91',70,88+i*13,34,6);O(g,luto?'#7a4a3c':'#8a4fb5',64,86+i*13,20,2);R(g,'#4f8f3a',102,85+i*13,10,5);}
  else{O(g,'#2b1a12',74,84,48,24);O(g,luto?'#a8421a':'#c96a2c',74,84,46,22);O(g,'#e08a3f',66,76,24,6);O(g,'#a8421a',26,82,13,12);}}
 if(h>.88)for(let i=0;i<5;i++)O(g,'rgba(80,80,80,.35)',50+i*14,62-((T*18+i*9)%30),7,5);g.save();g.translate(78+X,160);g.rotate(X/90);R(g,'#8a5a35',-2,0,4,24);O(g,'#2b1a12',0,-7,21,15);O(g,'#e8c586',0,-7,19,13);for(let i=-2;i<3;i++)L(g,'#c99a5c',0,4,i*7,-17,1);g.restore();
 R(g,'#2b1a12',140,64,12,104);R(g,'#8fc7de',142,66,8,100);R(g,'#e5503f',142,66,8,12);R(g,'#3a9a6c',142,78,8,48);const Y=166-h*100;R(g,'#2b1a12',136,Y-3,18,6);R(g,'#ffd257',137,Y-2,16,4);if(H)hand(g,82+X,152);bar(g,q.g||0,6);},
masa(g,{T,q,V},H,c){
 R(g,'rgba(255,253,245,.55)',18,84,120,74);for(let i=0;i<40;i++)R(g,'#fffdf5',18+N(i,1)*118,84+N(1,i)*72,2,1);const P=q.push,z=P?Math.max(0,1-(T-P[2])*2.2):0,n=q.n||0,ax=34+z*(P&&P[0]?20:-8)+n,ay=24+z*(P&&P[1]?16:-7),ox=P?P[0]*z*14:0,oy=P?P[1]*z*12:0;O(g,'#b98a4a',78+ox,124+oy,ax+2,ay+2);O(g,'#f6e6c4',78+ox,121+oy,ax,ay);O(g,'#fffaf0',70+ox,114+oy,ax*.5,ay*.35);for(let i=0;i<5-n;i++)R(g,'#d9b98a',60+i*9,120+i%2*8,5,2);
 if(H)hand(g,56+c*44,112);for(let i=0;i<V.masa;i++){O(g,'#2b1a12',38+i*16,180,5,5);O(g,i<n?'#3a9a6c':'#f3ddaa',38+i*16,180,4,4);}},
kayod(g,S,H,c,down){
 const{T,k,q,V}=S,p=Math.min(1,(q.d||0)/V.kayod),mv=T-(q.ky??-9)<.15||H,Y=H?70+c*44:down?Math.max(64,Math.min(116,S.y-20)):78;if(k==='yelo'){R(g,'#8fc7de',40,72,76,56-p*20);R(g,'#dff3fb',42,74,72,52-p*20);R(g,'#ffffff',46,78,10,30-p*14);}else{O(g,'#6b4022',78,104,44,32);O(g,'#fffdf5',78,102,38,27);O(g,p>.6?'#8a5a35':'#dcebe8',78,102,30-p*4,20-p*4);}
 O(g,'#d9c79a',78,162,44,14);O(g,'#fff6df',78,160,42,12);for(let i=0;i<p*60;i++)R(g,i%3?'#ffffff':'#cfe3e8',50+N(i,9)*56,162-N(9,i)*p*20,4,2);if(mv)for(let i=0;i<7;i++)R(g,'#ffffff',58+i*6,124+((T*60+i*7)%26),3,2);R(g,'#2b1a12',66,Y-6,26,14);R(g,'#c9d1d6',67,Y-5,24,12);for(let i=0;i<5;i++)R(g,'#767f88',70+i*4,Y-2,2,7);R(g,'#8a5a35',74,Y-26,10,21);if(H)hand(g,82,Y-16);bar(g,p);},
balat(g,{q},H,c){
 const P=q.p||[0,0,0,0];O(g,'#2b1a12',78,112,47,42);O(g,'#f6b83a',78,112,45,40);O(g,'#ffd257',66,100,14,16);
 for(let i=0;i<4;i++){const x=38+i*20,y0=78+P[i]*68;for(let a=0;a<20;a++){const X=x+a,w=Math.sqrt(Math.max(0,1-((X-78)/45)**2))*40,t=Math.max(112-w,y0),b=112+w;if(b>t)R(g,a<1&&i?'#3c7a2c':'#5a9a3a',X,t,1,b-t);}if(P[i]>0&&P[i]<1){O(g,'#3c7a2c',x+10,y0,10,5);O(g,'#8fc95a',x+10,y0-2,9,3);}if(!P[i])for(let y=94;y<132;y+=9)R(g,'#fffdf5',x+9,y,2,4);}
 for(let i=0;i<P.filter(p=>p>=1).length;i++){O(g,'#3c7a2c',30+i*32,172,12,5);O(g,'#5a9a3a',30+i*32,170,11,4);}R(g,'#5a3419',76,66,4,8);if(H)hand(g,50,78+c*46);},
huwag(g,{T,k,q},H,c,down,live){
 const no=T-(q.no??-9)<.5?Math.round(Math.sin(T*50)*2):0;apoy(g,44,176,66,9,T);
 if(k==='buksan'){pot(g,78+no,112,52,'#c9d1d6','#dfe6ea','#8f9aa1');O(g,'#8f9aa1',78+no,106,50,26);O(g,'#dfe6ea',78+no,103,48,24);O(g,'#ffffff',66+no,96,18,7);R(g,'#2b1a12',71+no,72,14,9);R(g,'#8a3d1c',73+no,74,10,5);for(const s of[-1,1])steam(g,78+s*44,90,T+s);}
 else{pot(g,78+no,112,52,'#d8c79a','#b5603a','#8a3f22');for(const[a,b,e]of[[-16,-4,1],[10,5,1],[14,-8,0],[-22,10,0]])O(g,e?'#9fb0ba':'#e0b23a',78+a+no,114+b,e?16:5,e?6:3);for(let i=0;i<8;i++){const z=(T*1.2+i*.37)%1;O(g,'#f1ead2',50+i*8,120-Math.sin(i*2)*10,3*(1-z)+1,2);}steam(g,78,88,T);L(g,'#2b1a12',120,150,146,92,6);L(g,'#c98d52',120,150,146,92,4);O(g,'#b5763a',120,151,7,5);}
 if(live){const b=Math.abs(Math.sin(T*2))*2;hand(g,22,30-b);R(g,'#2b1a12',6,44-b,40,9);R(g,'#e5503f',8,46-b,36,5);}bar(g,q.d||0);}};
export const puri=v=>v>.85?'Perpekto! Perfect!':v>.55?'Magaling! Well done!':'Puwede na. Good enough!';
// three steps, 0 to 1 each, as stars: every step good = 3, some slips = 2, mostly slips = 1
export const bituin=l=>{const v=l.reduce((a,b)=>a+b,0)/l.length;return v>.95?3:v>.55?2:1;};
// the same picture again and again, for the lesson
export const demo=step=>{let o=null,t0=0;return(g,t)=>{if(!o||t<t0)o=new Hakbang(step,{tell(){},say(){}});t0=t;o.T=t;o.draw(g);};};
