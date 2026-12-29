// Places. A new area (the town) is another entry in MAPS.
const set=a=>new Set(a),block=(x0,y0,x1,y1)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)o.push(x+','+y);return o;};
// the first farm, and every farm from before version 18: number 0
const TREES=[['puno',1,3],['puno',10,3],['puno',16,3],['sampalok',19,5],['mangga',23,5],['papaya',26,6],['niyog',26,12],['niyog',26,18],['malunggay',1,16],['kalamansi',1,12],['puno',0,10],['puno',4,27],['puno',7,27],['puno',16,27],['puno',19,27],['puno',24,27]];
export const FRUIT={sampalok:'sampalok',mangga:'mangga',papaya:'papaya',niyog:'niyog',malunggay:'malunggay',kalamansi:'kalamansi'};
// hit = the tiles you can tap for a spot; at = the tile the farmer stands beside
// version 142: the room inside the house. MALIIT is the hut; MALAKI is the stone house, laid out like a Filipino home: you come in at the sala (sitting room, with the altar of the family), the komedor (dining table) is beside the kusina (kitchen) at the back, and the kuwarto (bedroom) is behind a partition.
// higa = where you wake up, lola = where Lola stands, mesa = the middle of the table (the guests stand behind it)
const BAHAY_MALIIT=Object.assign({w:12,h:9,ground:()=>'f',field:()=>false,trees:[],
 solid:set([...block(1,3,2,4),...block(5,3,7,3),'9,5','4,6','5,6','10,3','1,6']),inside:(x,y)=>x>=1&&x<=10&&y>=3&&(y<8||(y===8&&x===6)),
 spots:[{id:'bed',at:[2,4],hit:[1,2,2,4]},{id:'aparador',at:[10,3],hit:[9,0,10,3]},{id:'kalan',at:[6,3],hit:[5,1,7,3]},{id:'larawan',at:[6,3],hit:[5,0,7,0]},{id:'kalendaryo',at:[4,2],hit:[4,0,4,2]},{id:'baul',at:[1,6],hit:[1,5,1,6]},{id:'mesa',at:[4,6],hit:[4,5,5,6]},{id:'lola',at:[9,5],hit:[9,4,9,5]},{id:'exit',walk:[6,8],hit:[5,8,7,12]}],
 start:[104,126]},{higa:[52,74],lola:[152,92],mesa:[80,100,21]}),
BAHAY_MALAKI={malaki:1,w:18,h:12,ground:()=>'f',field:()=>false,trees:[],
 solid:set([...block(1,3,2,4),'5,3','3,3','6,3','6,4','7,3','8,3',...block(11,3,13,3),'14,3','16,3','14,5','16,5','1,6',...block(8,7,14,7),'1,9','1,10','3,8','4,8',...block(2,10,5,10),'6,10','16,7','16,8','16,10']),inside:(x,y)=>x>=1&&x<=16&&y>=3&&(y<11||(y===11&&x===9)),
 spots:[{id:'hagdan',at:[7,3],hit:[7,0,8,3]},{id:'aparador',at:[16,3],hit:[16,0,16,3]},{id:'kalan',at:[12,3],hit:[11,1,13,3]},{id:'larawan',at:[12,3],hit:[11,0,13,0]},{id:'kalendaryo',at:[9,2],hit:[9,0,9,2]},{id:'baul',at:[1,6],hit:[1,5,1,6]},{id:'mesa',at:[11,7],hit:[8,6,14,7]},{id:'lola',at:[14,5],hit:[14,4,14,5]},{id:'exit',walk:[9,11],hit:[8,11,10,15]}],
 start:[152,174],higa:[52,74],lola:[232,92],mesa:[188,116,22]};
// version 143: upstairs in the stone house: your own room, with a big bed, a wardrobe, a desk, and the azotea (a stone terrace) that looks out over the farm.
// The stairs of the room below lead here (spot hagdan), and the stairwell here leads back down (spot baba). You sleep and wake up here.
const TAAS={w:14,h:10,ground:()=>'f',field:()=>false,trees:[],
 solid:set([...block(1,3,3,4),'6,3','7,3','9,3','10,3','12,3','1,7','1,8','5,8','12,8']),inside:(x,y)=>x>=1&&x<=12&&y>=3&&y<=8,
 spots:[{id:'bed',at:[2,4],hit:[1,2,3,4]},{id:'aparador',at:[12,3],hit:[12,0,12,3]},{id:'baba',at:[6,3],hit:[6,1,7,3]}],
 start:[112,74],higa:[72,74]};
export const MAPS={
farm:{},
house:{},
taas:TAAS,
// the classroom in the school. You come in at the door at the bottom
klase:{w:12,h:10,ground:()=>'f',field:()=>false,trees:[],
 upuan:[[2,5],[4,5],[7,5],[9,5],[2,8],[4,8],[7,8],[9,8]],solid:set(['7,3','8,3','9,3','2,5','4,5','7,5','9,5','2,8','4,8','7,8','9,8']),inside:(x,y)=>x>=1&&x<=10&&y>=3&&(y<9||(y===9&&x===6)),
 spots:[{id:'eskwela',at:[7,4],hit:[6,1,8,3]},{id:'exit',walk:[6,9],hit:[5,9,7,12]}],
 start:[104,134]},
// who = a person, at pixel x,y. They are easy to tap: the closest one within a finger's width
// version 117: the bayan is wider and longer (26 by 42), with room between the school, the church and the bakery, and around the road and the market
bayan:{w:26,h:42,ground:()=>'t',field:()=>false,trees:[],town:true,
 solid:set(['12,12','13,12','12,13','13,13','3,21','4,21','5,21','6,21','8,20','1,25','2,25','3,25','4,25','5,25','6,25','7,25','8,25','9,25','10,25','11,25','12,25','1,26','2,26','3,26','4,26','5,26','6,26','7,26','8,26','9,26','10,26','11,26','12,26','1,27','2,27','3,27','4,27','5,27','6,27','7,27','8,27','9,27','10,27','11,27','12,27','1,28','2,28','3,28','4,28','5,28','6,28','7,28','8,28','9,28','10,28','11,28','12,28','1,29','2,29','3,29','4,29','5,29','6,29','7,29','8,29','9,29','10,29','11,29','12,29','20,29','21,29','22,29','23,29','24,29','5,12','6,12','19,12','20,12','2,16','23,15','7,17','19,17','21,16','20,10','10,10','4,10','3,37','7,39','8,39','16,36','25,35','23,36','22,10','23,10','24,10','22,11','23,11','24,11','10,17','13,17','6,15','7,15','15,16','24,26','0,25']),
 inside:(x,y)=>x>=0&&x<26&&y>=8&&y<41&&(y<37||x<11||(y===37&&x<12)||((x===20||x===21)&&y<40)),
 spots:[{id:'who',who:'dong',x:136,y:334,at:[8,20]},
  {id:'who',who:'puring',x:120,y:469,at:[7,29]},
  {id:'who',who:'ben',x:56,y:469,at:[3,29]},
  {id:'who',who:'tonyo',x:184,y:469,at:[11,29]},
  {id:'who',who:'rey',x:344,y:270,at:[21,16]},
  {id:'who',who:'andres',x:88,y:203,at:[5,12]},
  {id:'who',who:'liza',x:328,y:166,at:[20,10]},
  {id:'who',who:'joy',x:166,y:164,at:[10,11]},
  {id:'who',who:'dong',at:[8,20],hit:[3,18,6,21]},
  {id:'health',x:362,y:193,at:[22,12]},
  {id:'health',at:[22,12],hit:[22,8,24,11]},
  {id:'sine',at:[11,18],hit:[10,15,13,17]},
  {id:'simbahan',at:[13,7],hit:[7,0,16,7]},
  {id:'pasukan',at:[4,8],hit:[1,2,6,8]},
  {id:'panaderya',at:[20,7],hit:[19,3,24,7]},
  {id:'rizal',at:[13,13],hit:[12,10,13,13]},
  {id:'who',who:'ben',at:[3,29],hit:[1,24,4,29]},
  {id:'who',who:'puring',at:[7,29],hit:[5,24,9,29]},
  {id:'who',who:'tonyo',at:[11,29],hit:[10,24,12,29]},
  {id:'karpinterya',at:[22,29],hit:[20,25,24,29]},
  {id:'halamanan',at:[3,10],hit:[1,9,3,11],proy:'esk'},
  {id:'damuhan',at:[3,37],hit:[2,36,4,37]},
  {id:'buwanan',x:114,lapad:32,y:247,at:[7,16]},
  {id:'buwanan',at:[7,16],hit:[6,13,7,15]},
  {id:'preso',x:126,y:629,at:[7,39]},
  {id:'preso',at:[7,39],hit:[6,37,9,40]},
  {id:'kainan',kain:1,at:[7,34],hit:[5,31,10,34]},
  {id:'silungan',pondo:'silungan',at:[5,18],hit:[4,16,6,17]},
  {id:'sorbetes',pondo:'sorbetes',at:[16,28],hit:[16,25,17,27]},
  {id:'aklatan',pondo:'aklatan',at:[18,36],hit:[16,33,19,35]},
  {id:'pier',at:[20,40],hit:[20,38,25,41]},
  {id:'dagat',at:[24,36],hit:[23,34,25,36]}],
 klase:[72,142],dagat:[396,587],
 start:[160,350]},
// the beach past the pier. kabibe = where seashells wash up
dagat:{w:20,h:28,ground:()=>'t',field:()=>false,trees:[],town:true,kabibe:[[3,12],[7,13],[9,10],[11,12],[4,14],[18,11]],
 solid:set(['1,9',...block(3,8,7,8),...block(10,8,14,9),'16,8','16,9','13,11','14,11',...block(16,13,19,13)]),inside:(x,y)=>x>=0&&x<20&&y>=8&&y<15,
 spots:[{id:'who',who:'kai',x:214,y:192,at:[13,11],hit:[13,10,14,11]},{id:'kubo',at:[12,9],hit:[10,5,14,9]},...[0,1,2].map(i=>({id:'tabla'+i,at:[4+i,8],hit:[4+i,6,4+i,8]})),{id:'karatula',at:[16,9],hit:[15,7,17,9]},{id:'bangka',at:[17,13],hit:[16,12,19,13]},{id:'uwi',at:[0,10],hit:[0,7,1,11]},{id:'alon',at:[9,15],hit:[0,15,19,27]}],
 start:[40,171]}};
// ---- farms. One number makes one farm, always the same one. Number 0 is the old farm.
// version 152: buildings with no inside of their own yet. Each one gets the sign "INAAYOS PA" beside its door, and its door says so.
// x,y = where the sign stands (middle, ground). b = the farm block it moves with. When a building gets its inside, delete its line here
export const INAAYOS={
 simbahan:{map:'bayan',x:241,y:142},
 panaderya:{map:'bayan',x:297,y:143},
 health:{map:'bayan',x:329,y:192},
 aklatan:{map:'bayan',x:338,y:548},
 kainan:{map:'bayan',x:63,y:548},
 coop:{map:'farm',b:'K',x:228,y:118,taas:[108,105]}};
// version 153: the coop's sign stands on the grass in front, clear of its window and door. Where a tree of that farm would hide it there, it stands a little higher (taas)
export const PUNO_LAKI=k=>k==='niyog'?[46,54]:k==='papaya'?[34,47]:k==='kalamansi'?[30,31]:[44,50];
// where the hens live by the coop; while its sign stands they keep to its sides, never in front of its words
export const MANOK=[[200,126],[232,124],[256,127],[214,130],[244,128],[268,122]],MANOK_K=[[200,126],[276,126],[256,127],[194,131],[262,132],[268,122]];
export const saKaratula=(x,y,[a,b])=>Math.abs(x-a)<25&&y>b-2&&y<b+15;
export const karatulaSa=q=>{if(!q.b)return[q.x,q.y];const F=MAPS[q.map],[a,b]=F.o[q.b],x=q.x+a*16,l=[q.y,...q.taas||[]].map(y=>y+b*16);return[x,l.find(y=>!F.trees.some(([k,i,j])=>{const[w,h]=PUNO_LAKI(k);return x-16<i*16+8+w/2&&i*16+8-w/2<x+17&&y-19<j*16+16&&j*16+16-h<y+1;}))??l[l.length-1]];};
export const INAAYOS_SABI=['Inaayos pa ang loob.','The inside is still being fixed.','It will open later.'];
// The farm is four blocks that keep their shape: B the house, K the coop and the duyan, S the store, J the jeepney, T the fiesta table.
// Every tile below is where it stands on farm 0; o says how far a block has moved.
const SPOTS=[{id:'door',b:'B',at:[6,6],hit:[4,2,8,6]},{id:'coop',b:'K',at:[12,5],hit:[12,3,14,5]},{id:'duyan',b:'K',at:[16,5],hit:[15,4,17,5]},{id:'lusong',b:'B',at:[3,6],hit:[3,5,3,6]},{id:'crate',b:'B',at:[9,7],hit:[9,6,9,7]},{id:'banga',b:'B',at:[10,7],hit:[10,6,11,7]},{id:'kusina',b:'B',at:[1,6],hit:[0,4,2,6],gawa:1},{id:'balon',b:'B',at:[3,9],hit:[3,8,3,9],gawa:2},{id:'poso',b:'B',at:[10,9],hit:[10,8,10,9]},{id:'store',b:'S',at:[9,22],hit:[8,19,11,22]},{id:'board',b:'S',at:[5,22],hit:[5,21,5,22]},{id:'sign',b:'J',at:[25,22],hit:[25,21,25,22]},{id:'sakay',b:'J',at:[22,23],hit:[20,21,24,23]},{id:'table',b:'T',at:[16,22],hit:[15,21,18,22],fiesta:true}];
const SOLID={B:[...block(4,4,8,6),'9,7','10,7','11,7','10,9','3,6'],K:[...block(12,4,14,5),...block(15,5,18,5)],S:[...block(8,21,11,22),'5,22'],J:['25,22',...block(20,23,24,24)],T:[]};
// tiles that must stay open: what you can build later, where people stand, where eggs lie and where the fiesta table goes
const OPEN={B:[[0,4,2,6],[3,8,3,9],[6,7,6,7]],K:[[11,6,17,7]],T:[[14,21,18,22],[18,23,18,23]],J:[[19,21,22,25]],S:[]};
const move=(l,[x,y])=>l.map(k=>{const[a,b]=k.split(',').map(Number);return(a+x)+','+(b+y);}),box=([a,b,c,d],[x,y])=>block(a+x,b+y,c+x,d+y);
const mix=n=>{let a=Math.imul(n^0x9e3779b9,0x85ebca6b);a^=a>>>13;a=Math.imul(a,0xc2b2ae35);return(a^a>>>16)>>>0;};
export const WATER={kanan:['Sa tabi ng dagat','by the sea'],kaliwa:['Sa tabi ng dagat','by the sea'],ilog:['Sa tabi ng ilog','by the river'],lawa:['May lawa','with a pond']};
const buo=q=>{ // put the pieces together: q says where everything is
 const o=q.o,F=set(q.cells.map(c=>c.join())),sol=set([...Object.keys(SOLID).flatMap(b=>move(SOLID[b],o[b])),...q.trees.map(t=>t[1]+','+t[2])]),k=q.kama,path=set(q.path);
 const spots=SPOTS.map(({b,...s})=>{const[x,y]=o[b],[c,d,e,f]=s.hit;return{...s,at:[s.at[0]+x,s.at[1]+y],hit:[c+x,d+y,e+x,f+y]};}),B=o.B;
 return{w:32,h:q.h,grid:true,n:q.n,o,water:q.water,order:q.order,two:q.two,cells:q.cells,trees:q.trees,kama:k,kids:q.kids,itik:q.itik,bangka:q.bangka,baba:q.order==='HRF',alon:rect(1,0,31,q.h-1).filter(([x,y])=>(x*7+y*5)%5<2&&q.isW(x,y)&&q.isW(x-1,y)&&q.isW(x+1,y)),simula:q.simula,solid:sol,spots,
  ground:(x,y)=>q.isW(x,y)?'w':path.has(x+','+y)?'s':'g',field:(x,y)=>F.has(x+','+y),
  start:[104+B[0]*16,126+B[1]*16],pinto:[6+B[0],7+B[1]],mesa:box([15,22,18,22],o.T),itlog:[11+o.K[0],6+o.K[1]],tayo:[box([0,5,2,6],B),[(3+B[0])+','+(9+B[1])]],
  bukas:set([...Object.keys(OPEN).flatMap(b=>OPEN[b].flatMap(c=>box(c,o[b]))),...block(k[0]-1,k[1]-1,k[2]+1,k[3]+1),...q.kids.map(([x,y])=>(x>>4)+','+(y>>4)),(q.kids[0][0]>>4)+','+((q.kids[0][1]>>4)+1),...spots.flatMap(s=>[...block(...s.hit),s.at.join()])]),
  // version 124: the same, without the ground of what Mang Isko can move (the poso, the balon, the punlaan): nothing big may ever stand on these
  bawal:set([...Object.keys(OPEN).flatMap(b=>OPEN[b].filter(c=>b!=='B'||c[1]!==8).flatMap(c=>box(c,o[b]))),...q.kids.map(([x,y])=>(x>>4)+','+(y>>4)),(q.kids[0][0]>>4)+','+((q.kids[0][1]>>4)+1),...spots.filter(s=>s.id!=='poso'&&s.id!=='balon').flatMap(s=>[...block(...s.hit),s.at.join()])])};};
const rect=(a,b,c,d)=>block(a,b,c,d).map(k=>k.split(',').map(Number));
const DATI=()=>{const O=[0,0];return buo({n:0,h:28,water:'kanan',order:'HFR',two:false,o:{B:O,K:O,S:O,J:O,T:O,P:O},cells:rect(4,10,25,19),trees:TREES,kama:[10,25,13,26],kids:[[56,238],[56,270]],itik:[428,236],bangka:[490,262],simula:null,
 isW:(x,y)=>x>=28+(Math.sin(y/2.5)>.4?1:0),path:[...block(2,8,31,8),...block(2,8,2,24),...block(2,23,31,24),'6,7']});};
// a place you can walk everywhere in, even after everything is built
const ayos=(M,arrive)=>{
 const no=new Set([...M.solid,...M.tayo[0],...M.tayo[1],...M.mesa]),from=M.pinto,seen=new Set([from.join()]),Q=[from],T=[[0,1],[1,0],[-1,0],[0,-1]];
 if(no.has(from.join()))return false;for(const[x,y]of Q)for(const[a,b]of T){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||no.has(k)||X<0||Y<3||X>=M.w||Y>=M.h||M.ground(X,Y)==='w')continue;seen.add(k);Q.push([X,Y]);}
 const near=([x,y])=>T.some(([a,b])=>seen.has((x+a)+','+(y+b)));
 return M.cells.every(c=>seen.has(c.join()))&&rect(...M.kama).every(c=>seen.has(c.join()))&&M.spots.every(s=>near(s.at))&&M.trees.every(t=>!FRUIT[t[0]]||near([t[1],t[2]]))&&arrive.every(k=>seen.has(k));};
const bago=n=>{
 let s=mix(n);const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};for(let i=0;i<9;i++)r();
 const int=m=>Math.floor(r()*m),pick=l=>l[int(l.length)],water=pick(['kanan','kaliwa','ilog','lawa']),order=pick(['HFR','FHR','HRF']),two=r()<.5;
 const[by,fy,ry,h0]={HFR:[0,10,0,28],FHR:[14,4,4,32],HRF:[0,18,-10,29]}[order],h=h0+(water==='ilog'?3:0);
 // slide blocks along a line, with the spare room shared out between them
 const line=(l,x0,x1)=>{const q=l.slice();for(let i=q.length-1;i>0;i--){const j=int(i+1);[q[i],q[j]]=[q[j],q[i]];}let free=x1-x0+1-q.reduce((a,b)=>a+b[2],0),x=x0;const o={};for(const[k,a,w]of q){const g=int(Math.min(free,4)+1);free-=g;x+=g;o[k]=x-a;x+=w;}return o;};
 for(let go=0;go<4000;go++){
  const side=water==='lawa'?pick(['L','R']):water==='kanan'?'R':water==='kaliwa'?'L':'',x0=side==='L'?4:0,x1=side==='R'?27:31;
  const H=line([['B',0,12],['K',12,7],['P',19,5]],x0,x1),R=line([['S',5,7],['T',14,5],['J',19,7]],x0,x1),o={};for(const k in H)o[k]=[H[k],by];for(const k in R)o[k]=[R[k],ry];
  const wid=two?23:22,fx=x0+1+int(x1-x0-wid),cells=rect(fx,fy,fx+wid-1,fy+9).filter(c=>!two||c[0]!==fx+11);
  const lane=two?fx+11:pick([fx-2,fx+wid+1]);if(lane<x0||lane>x1)continue;
  const px=x0+1+int(x1-x0-4),kama=[px,25+ry,px+3,26+ry];if(px+4>=20+o.J[0]&&px-1<=23+o.J[0])continue;
  const kc=lane===fx-2||!two&&fx-1<x0?fx-1:fx+wid,kids=[[kc*16+8,(fy+4)*16+14],[kc*16+8,(fy+6)*16+14]];if(kc<x0||kc>x1)continue;
  let lw=null;if(water==='lawa'){const a=side==='L'?0:28,b=4+int(h-9);lw=[a,b,a+3,b+3+int(2)];}
  const isW=water==='kanan'?(x,y)=>x>=28+(Math.sin((y+n%9)/2.5)>.4?1:0):water==='kaliwa'?(x,y)=>x<=3-(Math.sin((y+n%9)/2.5)>.4?1:0):water==='ilog'?(x,y)=>y>=h-3+(Math.sin((x+n%9)/2.5)>.6?1:0):(x,y)=>x>=lw[0]&&x<=lw[2]&&y>=lw[1]&&y<=lw[3]&&!((y===lw[1]||y===lw[3])&&x===(side==='L'?lw[2]:lw[0]));
  const ya=Math.min(by+8,ry+23),yb=Math.max(by+8,ry+24),path=[...block(x0,by+8,x1,by+8),...block(x0,ry+23,x1,ry+24),...block(lane,Math.min(ya,fy),lane,Math.max(yb,fy+9)),(6+o.B[0])+','+(7+by)].filter(k=>!cells.some(c=>c.join()===k));
  if(water==='kanan')for(const y of[by+8,ry+23,ry+24])path.push('28,'+y);
  const q={n,h,water,order,two,o,cells,trees:[],kama,kids,itik:[0,0],bangka:[0,0],simula:null,isW,path},M=buo(q);
  // nothing may stand on the lane, on the water or on the field
  const bad=k=>{const[x,y]=k.split(',').map(Number);return isW(x,y)||M.field(x,y);};if([...M.solid].some(k=>bad(k)||k.split(',')[0]==lane&&+k.split(',')[1]>=ya&&+k.split(',')[1]<=yb))continue;
  if([...M.tayo[0],...M.tayo[1],...M.mesa,...rect(...kama).map(c=>c.join())].some(bad)||lane>=px&&lane<=px+3&&order==='HRF')continue;
  // trees: the seven that bear fruit, then shade trees. Never in front of a plant, a door or a person
  const ok=(x,y)=>{if(x<0||x>31||y<3||y>=h||M.ground(x,y)!=='g'||M.field(x,y)||M.solid.has(x+','+y)||M.bukas.has(x+','+y))return false;for(let j=1;j<4;j++)if(M.field(x,y-j)||M.spots.some(s=>x>=s.hit[0]&&x<=s.hit[2]&&y-j>=s.hit[1]&&y-j<=s.hit[3]))return false;
   const P=o.P;return!(Math.abs(x-21-P[0])<3&&Math.abs(y-7-P[1])<2)&&!(x>=px-1&&x<=px+4&&y>kama[3]&&y<kama[3]+3);};
  const sp=[];for(let y=3;y<h;y++)for(let x=0;x<32;x++)if(ok(x,y))sp.push([x,y]);for(let i=sp.length-1;i>0;i--){const j=int(i+1);[sp[i],sp[j]]=[sp[j],sp[i]];}
  const T=[],need=['sampalok','mangga','papaya','niyog','niyog','malunggay','kalamansi',...Array(5+int(5)).fill('puno')];
  for(const k of need){const i=sp.findIndex(([x,y])=>!T.some(t=>Math.hypot(t[1]-x,t[2]-y)<2.2));if(i<0)break;T.push([k,...sp[i]]);}if(T.length<9)continue;
  q.trees=T;
  // the duck lives by the water, and the paper boat floats on it
  const wet=rect(0,3,31,h-1).filter(([x,y])=>isW(x,y)),dry=rect(1,4,30,h-2).filter(([x,y])=>ok(x,y)&&!T.some(t=>Math.abs(t[1]-x)<2&&t[2]>=y&&t[2]<y+3||t[1]===x&&t[2]===y)),wd=([x,y])=>Math.min(...wet.map(w=>Math.hypot(w[0]-x,w[1]-y)));if(!dry.length)continue;
  const d=dry.map(c=>[wd(c)+r()*.8,c]).sort((a,b)=>a[0]-b[0])[0][1],w=wet.filter(([x,y])=>isW(x-1,y)&&isW(x+1,y)&&x>1&&x<30&&y>5&&y<h-1);if(!w.length)continue;const b=pick(w);q.itik=[d[0]*16+8,d[1]*16+14];q.bangka=[b[0]*16+8,b[1]*16+10];
  // your first plants are in the row closest to the house
  const doorX=6+o.B[0],a=two?(doorX<=fx+11?fx:fx+12):Math.max(fx,Math.min(fx+11,doorX-3));q.simula=[a,order==='FHR'?fy+9:fy];
  const out=buo(q);if(ayos(out,[(22+o.J[0])+','+(25+ry),(18+o.T[0])+','+(23+ry)])){out.q=q;return out;}
 }return null;};
// ---- the way into the gubat: where a road meets the edge of the farm, on the side away from the water.
// It never moves anything, so farms from before version 22 get one too
const TABI=[[0,1],[1,0],[-1,0],[0,-1]];
const tarangkahan=(M,G)=>{
 const seen=new Set([M.pinto.join()]),Q=[M.pinto];for(const[x,y]of Q)for(const[a,b]of TABI){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||M.solid.has(k)||X<0||Y<3||X>=M.w||Y>=M.h||M.ground(X,Y)==='w')continue;seen.add(k);Q.push([X,Y]);}
 const l=[];for(const x of[0,M.w-1])for(const y of[23+M.o.S[1],24+M.o.S[1],8+M.o.B[1]])if(seen.has(x+','+y)){const d=x?-1:1;let s=0;
  for(const q of M.spots){const[a,b,c,e]=q.hit;if(x>=a-2&&x<=c+2&&y>=b-1&&y<=e+2)s+=9;}for(let i=0;i<4;i++)for(const j of[-2,-1,0,1])if(M.solid.has((x+d*i)+','+(y+j)))s+=j?1:3;for(const t of M.trees){if(Math.abs(t[1]-x)<3&&t[2]>y&&t[2]<y+4)s+=4;if(Math.abs(t[1]-x)<2&&t[2]===y-1)s+=2;}
  if(M.ground(x,y)!=='s'&&M.ground(x+d*2,y)!=='s')s+=6;if(y===8+M.o.B[1])s+=1;l.push([s,x,y]);}
 l.sort((a,b)=>a[0]-b[0]);if(G){if(!seen.has(G.x+','+G.y))return M;l.unshift([0,G.x,G.y]);}if(!l.length)return M;const[,x,y]=l[0];M.gate={x,y,kanan:x>0};M.bukas.add(x+','+y);M.bawal.add(x+','+y);M.spots.push({id:'gubat',at:[x,y],hit:[x,y-1,x,y]});return M;};
// ---- version 64: the jeep stops at the end of the road away from the water, facing out toward the town.
// Only the jeep, its sign and the two spots move. The way into the gubat was chosen before, so it stays
const hintuan=(M,pin)=>{
 const wet=x=>{let n=0;for(let y=3;y<M.h;y++)if(M.ground(x,y)==='w')n++;return n;},a=wet(0),b=wet(M.w-1),side=M.water==='ilog'?'':a>b?'R':b>a?'L':'';
 M.J=x=>x+M.o.J[0]*16;M.dagdag=new Set();M.lane=new Set();M.dyip=null;M.paradahan=new Set(move(block(20,23,24,24),M.o.J)); // the ground under the jeep and Kuya Dong
if(!side)return M;
 const[ox,oy]=M.o.J,luma=new Set(move(SOLID.J,M.o.J)),iba=new Set([...M.solid].filter(k=>!luma.has(k))),G=M.gate;
 const tiles=[[25,22],...rect(20,23,24,24)],hit=[...rect(20,21,24,23),...rect(25,21,25,22)];
 for(let i=pin??0;i<(pin==null?8:pin+1);i++){
  const A=side==='L'?25+i:0,dx=side==='R'?6-i:0,tx=x=>side==='L'?A-x:x+dx,y1=y=>y+oy;
  const sol=tiles.map(([x,y])=>[tx(x),y1(y)]),all=[...sol,...hit.map(([x,y])=>[tx(x),y1(y)])];
  if(!all.every(([x,y])=>x>=0&&x<M.w&&M.ground(x,y)!=='w'))continue;
  if(!sol.every(([x,y])=>!M.field(x,y)&&!iba.has(x+','+y)&&!(G&&Math.abs(x-G.x)<2&&y===G.y)))continue;
  const spots=M.spots.map(q=>{if(q.id!=='sakay'&&q.id!=='sign')return q;const[h0,h1,h2,h3]=q.hit,u=tx(h0-ox),v=tx(h2-ox);return{...q,at:[tx(q.at[0]-ox),q.at[1]],hit:[Math.min(u,v),h1,Math.max(u,v),h3]};});
  const solid=new Set([...iba,...sol.map(c=>c.join())]),N={...M,solid,spots};
  if(spots.some(q=>q.id!=='sakay'&&q.id!=='sign'&&q.id!=='gubat'&&!iba.has(q.at.join())&&sol.some(([x,y])=>x===q.at[0]&&y===q.at[1])))continue;
  if(!ayos(N,G?[G.x+','+G.y]:[]))continue;
  M.solid=solid;M.spots=spots;M.J=side==='L'?x=>(A+1)*16-x:x=>x+dx*16;M.dyip={flip:side==='L',tiles:sol.map(c=>c.join()),dati:[...luma]};M.hinto=i;M.paradahan=new Set(sol.slice(1).map(c=>c.join()));
  for(const c of[...rect(19,21,22,25)])for(const l of[M.bukas,M.bawal])l.add(tx(c[0])+','+(c[1]+oy));
  const xs=sol.map(c=>c[0]),lo=side==='L'?0:Math.min(...xs),hi=side==='L'?Math.max(...xs):M.w-1;for(let x=lo;x<=hi;x++)for(const y of[23,24]){if(M.ground(x,y+oy)==='g'&&!M.field(x,y+oy))M.dagdag.add(x+','+(y+oy));if(M.ground(x,y+oy)!=='w'&&!M.field(x,y+oy)&&!iba.has(x+','+(y+oy)))M.lane.add(x+','+(y+oy));}
  return M;
 }
 return M;};
// what a new farm starts with: a dirt path from the door to the jeep, to the coop and to the field. It follows the old roads where it can
const ugnay=M=>{
 const open=(x,y)=>x>=0&&y>=3&&x<M.w&&y<M.h&&M.ground(x,y)!=='w'&&!M.solid.has(x+','+y)&&!M.field(x,y),old=(x,y)=>M.ground(x,y)==='s'||M.dagdag.has(x+','+y);
 const gawa=goal=>{const from=M.pinto.join(),d=new Map([[from,0]]),back=new Map(),Q=[[0,M.pinto[0],M.pinto[1],-1]];
  while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[c,x,y,dir]=Q.splice(m,1)[0],k=x+','+y;if(c>d.get(k))continue;if(goal(x,y)){for(let t=k;t;t=back.get(t))M.ugnay.add(t);return;}
   TABI.forEach(([a,b],i)=>{const X=x+a,Y=y+b,K=X+','+Y;if(!open(X,Y))return;const n=c+(old(X,Y)||M.ugnay.has(K)?1:3)+(dir>=0&&i!==dir?.4:0);if(n<(d.get(K)??1e9)){d.set(K,n);back.set(K,k);Q.push([n,X,Y,i]);}});}};
 const by=id=>{const s=M.spots.find(q=>q.id===id),[a,b,c,e]=s.hit;return(x,y)=>x>=a-1&&x<=c+1&&y>=b&&y<=e+1&&!(x>=a&&x<=c&&y>=b&&y<=e&&M.solid.has(x+','+y));};
 M.ugnay=new Set();gawa(by('sakay'));gawa(by('coop'));gawa((x,y)=>TABI.some(([a,b])=>M.field(x+a,y+b)));return M;};
// a hedge gives the coop and the kalabaw a corner. Only to look at, you walk through it
const bakod=M=>{
 const by=M.o.B[1],l=[],ok=(x,y)=>x>=0&&x<M.w&&M.ground(x,y)==='g'&&!M.field(x,y)&&!M.solid.has(x+','+y)&&!M.bukas.has(x+','+y)&&!M.ugnay.has(x+','+y)&&!M.trees.some(t=>t[1]===x&&t[2]===y);
 for(const[a,b]of[[11+M.o.K[0],18+M.o.K[0]],[20+(M.o.P||M.o.K)[0],24+(M.o.P||M.o.K)[0]]]){for(let x=a;x<=b;x++)if(ok(x,3+by))l.push([x,3+by]);for(let y=4+by;y<8+by;y++)for(const x of[a,b])if(ok(x,y)&&y!==6+by)l.push([x,y]);}
 M.halaman=l;return M;};
// paths the player laid (by tile: 'l' dirt, 'b' stones), and whether this farm began after version 64
let DAAN={},BAGONG=false;
export const itakdaDaan=(daan,bagong)=>{DAAN=daan||{};BAGONG=!!bagong;};
// ---- new land below every farm: a strip with three signs, a road, and three pieces of 7 by 6 tiles. Nothing above it moves.
// what a piece is now: [0] not bought, [1] yours, a field, [3, six trees] fruit trees, [4] a fish pond
export const LX=[4,12,20],PRESYO=[4000,9000,16000];const WALA=()=>[[0],[0],[0]];
let NGAYON=WALA();const loteNg=new Map();
// version 93: a pond you place is LW by LH tiles. LAWA = its water tiles, HINDI = tiles that are no field any more (a pond, a tree you planted)
export const LW=4,LH=3;let LAWA=new Set(),HINDI=new Set();
// version 95: the land is three rows, each 23 tiles wide and 2 deep, bought from the top down. LX and lumangLote are the square pieces of before, kept to move old saves over
export const HX=[4,26],loteRect=(M,i)=>[HX[0],M.h0+3+2*i,HX[1],M.h0+4+2*i],lumangLote=(M,i)=>[LX[i],M.h0+3,LX[i]+6,M.h0+8];
export const saLote=(M,x,y)=>y>=M.h0+3&&y<=M.h0+8&&x>=HX[0]&&x<=HX[1]?(y-M.h0-3)>>1:-1;
export const punoNg=(M,i)=>[5,9,13,17,21,25].map(x=>[x,M.h0+3+2*i]);
const palawak=M=>{
 const h0=M.h,g0=M.ground,f0=M.field,dagat=M.water==='kanan'||M.water==='kaliwa';let c=-1;
 // a farm with the river below gets a dike to walk across, two tiles wide
 if(M.water==='ilog'){const seen=new Set([M.pinto.join()]),Q=[M.pinto];for(const[x,y]of Q)for(const[a,b]of TABI){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||M.solid.has(k)||X<0||Y<3||X>=M.w||Y>=h0||g0(X,Y)==='w')continue;seen.add(k);Q.push([X,Y]);}
  const bx=M.bangka[0]>>4,ok=x=>!M.solid.has(x+','+(h0-4))&&seen.has(x+','+(h0-4));c=[13,9,17,5,21,25].find(x=>Math.abs(bx-x)>2&&ok(x)&&ok(x+1))??13;M.alon=M.alon.filter(([x])=>x!==c&&x!==c+1);}
 const dike=(x,y)=>c>=0&&(x===c||x===c+1)&&y>=h0-4&&y<=h0;
 return Object.assign(M,{h0,h:h0+11,tulay:c,solid0:M.solid,trees0:M.trees,spots0:M.spots,
  // lupaLang = the ground as the farm came, without what the player laid
  lupaLang:(x,y)=>{if(dike(x,y))return's';if(LAWA.has(x+','+y))return'w';if(y<h0){const t=g0(x,y),k=x+','+y;if(t==='w')return t;if(BAGONG)return M.ugnay.has(k)||M.lane.has(k)||M.paradahan.has(k)||M.dyip?.tiles.includes(k)?'s':t==='s'?'g':t;return M.dagdag.has(k)?'s':t;}if(dagat&&g0(x,y)==='w')return'w';if(y===h0+1&&x>=4&&x<=27)return BAGONG?'g':'s';const i=saLote(M,x,y);return i>=0&&NGAYON[i][0]===4?'w':'g';},
  ground:(x,y)=>{const t=M.lupaLang(x,y),q=DAAN[x+','+y];return t==='g'&&(q==='l'||q==='d')?'s':t==='s'&&q==='x'&&M.handa(x,y)?'g':t;},
  // a ready-made road you may clear (version 77): never a pond wall or the jeep's stop
  // a fish pond, a placed one or a whole piece of the new land: drawn without the brown bank
  lawa:(x,y)=>LAWA.has(x+','+y)||(y>=h0&&NGAYON[saLote(M,x,y)]?.[0]===4),
  handa:(x,y)=>{const k=x+','+y;return M.lupaLang(x,y)==='s'&&!dike(x,y)&&!M.paradahan.has(k)&&!(M.dyip?.tiles||[]).includes(k);},
  bato:(x,y)=>{const q=DAAN[x+','+y];return q==='b'||q==='d';},
  field:(x,y)=>!HINDI.has(x+','+y)&&(f0(x,y)||(y>=h0&&NGAYON[saLote(M,x,y)]?.[0]===1))});};
// say what the three pieces of the farm that is laid down are now
// e (version 93) = {puno: trees the player planted [kind,x,y], putol: 'x,y' of the farm's own trees cut down, lawa: placed ponds [x,y,a]}
export const itakda=(l,x)=>{const F=MAPS.farm;NGAYON=Array.isArray(l)&&l.length===3?l:WALA();const e={puno:x?.puno||[],putol:x?.putol||[],lawa:x?.lawa||[],...(x?.poso?{poso:x.poso}:{}),...(x?.balon?{balon:x.balon}:{})},cut=new Set(e.putol),pd=(10+F.o.B[0])+','+(9+F.o.B[1]),isa=(s,p)=>({...s,at:[p[0],p[1]],hit:[p[0],p[1]-1,p[0],p[1]]});loteNg.set(F.n,[NGAYON,e]);const tr=[],so=[],sp=[],lw=[];LAWA=new Set();HINDI=new Set();
 const una=NGAYON.findIndex(q=>!q[0]);NGAYON.forEach((q,i)=>{const sx=15,sy=F.h0+2+2*(q[0]?i:una);if(!q[0]){const[a,b,c,d]=loteRect(F,i);for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)so.push(x+','+y);}if(q[0]===3)punoNg(F,i).forEach(([x,y],j)=>{tr.push([FRUIT[q[1+j]]?q[1+j]:'mangga',x,y]);so.push(x+','+y);});
  if(q[0]!==1)sp.push({id:'lote'+i,at:[sx,sy],hit:loteRect(F,i),lupa:true});});
 e.lawa.forEach(([px,py,a],n)=>{for(let j=0;j<LH;j++)for(let i=0;i<LW;i++){LAWA.add((px+i)+','+(py+j));HINDI.add((px+i)+','+(py+j));}lw.push({id:'lawa'+n,at:a<0?[px-a,py]:[px+a,py+LH-1],hit:[px,py,px+LW-1,py+LH-1],lupa:true});});
 for(const[k,px,py]of e.puno){tr.push([k,px,py]);so.push(px+','+py);HINDI.add(px+','+py);}
 Object.assign(F,{trees:[...F.trees0.filter(t=>!cut.has(t[1]+','+t[2])),...tr],solid:new Set([...[...F.solid0].filter(k=>!cut.has(k)&&!(e.poso&&k===pd)),...so,...(e.poso?[e.poso.join()]:[])]),spots:[...F.spots0.map(s=>s.id==='poso'&&e.poso?isa(s,e.poso):s.id==='balon'&&e.balon?isa(s,e.balon):s),...lw,...sp],sig:JSON.stringify([NGAYON,e])});};
// ---- version 85: on some rolled farms the jeep parked right under Aling Nena's stall. There the stall slides along the road
// until two tiles lie between them. Nothing else moves: the same jeep stop, the same way into the gubat
const STALL=block(8,21,11,22),agwat=M=>{const J=(M.dyip?.tiles||[...M.paradahan]).map(k=>k.split(',').map(Number)),T=move(STALL,M.o.S).map(k=>k.split(',').map(Number));let d=99;for(const[x,y]of J)for(const[a,b]of T)d=Math.min(d,Math.max(Math.abs(x-a),Math.abs(y-b)));return d;};
const hiwalay=M0=>{const q=M0.q,M=hintuan(tarangkahan(M0));M.inilipat=null;M.q=q||null;if(!q||agwat(M)>1)return M;
 const tanda=m=>JSON.stringify([m.gate,m.dyip&&m.dyip.tiles,[...m.paradahan]]),k0=tanda(M),[sx,sy]=q.o.S,[tx,ty]=q.o.T,path=new Set(q.path),F=new Set(q.cells.map(c=>c.join())),k=q.kama;
 // the fiesta table may step aside to make room. The jeep's old place stays empty: the map still treats those tiles as the jeep's
 const iba=new Set([...Object.keys(SOLID).filter(b=>b!=='S'&&b!=='T').flatMap(b=>[...move(SOLID[b],q.o[b]),...(b==='J'&&M.dyip?[]:OPEN[b].flatMap(c=>box(c,q.o[b])))]),...(M.dyip?.tiles||[]),...M.paradahan,...block(k[0]-1,k[1]-1,k[2]+1,k[3]+1),...q.kids.flatMap(([x,y])=>[(x>>4)+','+(y>>4),(x>>4)+','+((y>>4)+1)]),...(M.gate?[M.gate.x+','+M.gate.y]:[])]);
 const libre=l=>l.every(([x,y])=>{const c=x+','+y;return x>=0&&x<32&&y>=3&&!q.isW(x,y)&&!path.has(c)&&!F.has(c)&&!iba.has(c);}),puno=(a,b,c,d)=>q.trees.some(([,x,y])=>x>=a&&x<=c&&y>=b&&y<=d);
 // version 90: on some farms the jeep followed the stall wherever it slid. There the jeep is held at its stop while the stall moves.
 // The first pass is the old search, so farms that were put right before stay as they were
 for(const[pin,dy]of M.hinto==null?[[null,0]]:[[null,0],[M.hinto,0],[M.hinto,-1],[M.hinto,1],[M.hinto,-2],[M.hinto,2],[M.hinto,-3]]){const sY=sy+dy;if(21+sY<4)continue;
  const S1=[],T1=[];for(let i=0;i<=14;i++)for(const s of i?[i,-i]:[0]){const X=sx+s,Y=tx+s;if(libre(rect(5+X,21+sY,11+X,22+sY))&&!puno(5+X,20+sY,11+X,25+sY))S1.push(X);if(!s||libre(rect(14+Y,21+ty,18+Y,22+ty))&&!puno(14+Y,21+ty,18+Y,23+ty))T1.push(Y);}
  let n=0;for(const Y of T1)for(const X of S1){if(X===sx&&Y===tx&&!dy||(dy>-3&&dy<3&&X+11>=Y+14&&Y+18>=X+5)||++n>(pin==null?400:120))continue;
   const o={...q.o,S:[X,sY],T:[Y,ty]},N=hintuan(tarangkahan(buo({...q,o}),pin==null?null:M.gate),pin);if(tanda(N)!==k0||agwat(N)<3||!ayos(N,[...(N.gate?[N.gate.x+','+N.gate.y]:[]),(18+Y)+','+(23+ty)]))continue;
   N.q=q;N.inilipat=move(SOLID.S,o.S);return N;}}
 return M;};
// ---- version 135: where the jeep or Kuya Dong stand right in front of the notice board, the board stands one tile further up,
// on the ground that was always kept free for it, so it shows over the jeep's roof. Its tile and where you tap it go with it
const pisara=M=>{const[sx,sy]=M.o.S,y=22+sy,x=5+sx,c=x+','+(y-1),J=(M.dyip?.tiles||[...M.paradahan]).map(k=>k.split(',').map(Number));M.pisara=0;M.pisaraDito=null;
 if(!J.some(([a,b])=>b>y&&b<=y+2&&Math.abs(a-x)<=1)||y-2<3||M.ground(x,y-1)==='w'||M.field(x,y-1)||M.solid.has(c))return M;
 const solid=new Set([...M.solid].filter(k=>k!==x+','+y));solid.add(c);const spots=M.spots.map(q=>q.id==='board'?{...q,at:[x,y-1],hit:[x,y-2,x,y-1]}:q);if(!ayos({...M,solid,spots},M.gate?[M.gate.x+','+M.gate.y]:[]))return M;
 M.solid=solid;M.spots=spots;M.bawal.add(c);M.pisara=1;M.pisaraDito=c;if(M.inilipat)M.inilipat=M.inilipat.map(k=>k===x+','+y?c:k);return M;};
const memo=new Map();
export const bukid=n=>{n=Number.isInteger(n)&&n>0&&n<1e6?n:0;if(!memo.has(n)){if(memo.size>60)memo.clear();memo.set(n,palawak(bakod(ugnay(pisara(hiwalay(n?bago(n)||DATI():DATI()))))));}return memo.get(n);};
// ---- the gubat behind each farm. The same number always grows the same forest.
// From the top: the cave and its rocks, the deep forest, the river with one bridge, the edge of the forest, and the road home
export const SONA={kweba:[7,12],loob:[13,20],gilid:[23,33]};
const BAGAY_SA={gilid:[['kahoy',6],['bato',4],['kabute',5]],loob:[['kawayan',5],['kahoy',3],['bato',2],['kabute',4]],kweba:[['bato',5],['kahoy',1],['kabute',3]]};
const HAYOP_SA={unggoy:'loob',usa:'gilid',kalaw:'loob',palaka:'ilog',bayawak:'gilid',tarsier:'loob',kuwago:'gilid',paniki:'kweba'};
const tanimGubat=n=>{
 let s=mix(n+7717);const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};for(let i=0;i<9;i++)r();
 const W=22,daan=(x,y)=>x===10||x===11||y===34||y===35,inside=(x,y)=>y>=7&&y<=35&&(y===34||y===35?x>=0&&x<W:x>0&&x<W-1)&&(y!==21&&y!==22||x===10||x===11);
 const shuffle=l=>{for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]];}return l;},lahat=([a,b])=>shuffle(rect(1,a,W-2,b).filter(([x,y])=>inside(x,y)&&!daan(x,y)));
 for(let go=0;go<400;go++){
  const puno=[],solid=new Set(),taken=new Set(),layo=(l,x,y,d)=>l.every(t=>Math.hypot(t[1]-x,t[2]-y)>=d);
  for(const[z,n]of[['kweba',5],['loob',12],['gilid',14]])for(const[x,y]of lahat(SONA[z])){if(puno.filter(t=>t[3]===z).length>=n)break;if(x>8&&x<13||y<9||!layo(puno,x,y,2.5))continue;puno.push([r()<.35?'mangga':'puno',x,y,z]);solid.add(x+','+y);taken.add(x+','+y);}
  // a thing behind a tree could not be seen or tapped
  const kita=(x,y)=>!puno.some(t=>Math.abs(t[1]-x)<2&&t[2]>y&&t[2]<y+4);
  const things=[],hive=shuffle(puno.filter(t=>t[3]==='loob'&&t[2]>14&&t[2]<20&&!puno.some(q=>q!==t&&Math.abs(q[1]-t[1])<3&&q[2]>t[2]&&q[2]<t[2]+3))).slice(0,3);for(const t of hive)things.push(['pulot',t[1],t[2]]);
  let bad=hive.length<3;for(const z in BAGAY_SA)for(const[k,n]of BAGAY_SA[z]){let m=0;for(const[x,y]of lahat(SONA[z])){if(m>=n)break;if(taken.has(x+','+y)||!kita(x,y)||!layo(things,x,y,k==='kabute'?1.5:2))continue;things.push([k,x,y]);taken.add(x+','+y);m++;}if(m<n)bad=true;}
  const hayop={};for(const k in HAYOP_SA){const z=HAYOP_SA[k],l=z==='ilog'?shuffle([...lahat([20,20]),...lahat([23,23])]):lahat(z==='gilid'?[24,32]:SONA[z]),o=[];for(const[x,y]of l){if(o.length>1)break;if(x<2||x>W-3||taken.has(x+','+y)||!kita(x,y)||o.some(q=>Math.hypot(q[0]-x,q[1]-y)<5)||Object.values(hayop).flat().some(q=>Math.hypot(q[0]-x,q[1]-y)<2.5))continue;o.push([x,y]);}for(const q of o)taken.add(q.join());if(o.length<2)bad=true;hayop[k]=o;}
  if(bad)continue;
  // everything can be reached, even when every rock and stump is there
  const no=new Set([...solid,...things.filter(t=>t[0]!=='kabute').map(t=>t[1]+','+t[2])]),seen=new Set(['10,34']),Q=[[10,34]];for(const[x,y]of Q)for(const[a,b]of TABI){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||no.has(k)||!inside(X,Y))continue;seen.add(k);Q.push([X,Y]);}
  const abot=([x,y])=>TABI.some(([a,b])=>seen.has((x+a)+','+(y+b)));if(!things.every(t=>abot([t[1],t[2]]))||!Object.values(hayop).flat().every(q=>seen.has(q.join())))continue;
  return{w:W,h:40,n,ground:()=>'t',field:()=>false,trees:[],gubat:true,inside,solid,puno,things,nasa:new Map(things.map((t,i)=>[t[1]+','+t[2],i])),hayop,spots:[{id:'uwi',at:[0,34],hit:[0,33,1,37]},{id:'uwi',at:[W-1,34],hit:[W-2,33,W-1,37]},{id:'kweba',at:[10,7],hit:[8,3,13,6]}],start:[176,34*16+11]};}
 return n?tanimGubat(0):null;};
const gmemo=new Map();
export const gubatNg=n=>{n=Number.isInteger(n)&&n>0&&n<1e6?n:0;if(!gmemo.has(n)){if(gmemo.size>20)gmemo.clear();gmemo.set(n,tanimGubat(n));}return gmemo.get(n);};
// lay a farm down: from now on MAPS.farm is farm n, and the gubat is the one behind it
export const ilatag=n=>{Object.assign(MAPS.farm,bukid(n));{const m=loteNg.get(MAPS.farm.n);itakda(m?.[0],m?.[1]);}Object.defineProperty(MAPS,'gubat',{configurable:true,enumerable:true,get:()=>gubatNg(MAPS.farm.n)});return MAPS.farm;};
export const sa=(n,f)=>{const was=MAPS.farm.n;ilatag(n);try{return f();}finally{ilatag(was);}};
// a new roll never gives a farm where the jeep still parks against Aling Nena's stall (version 85)
export const layo=n=>agwat(bukid(n));export const dikit=n=>layo(n)<2;
export const dice=(rnd=Math.random)=>{let n=1+Math.floor(rnd()*99999);for(let i=0;i<20&&dikit(n);i++)n=1+Math.floor(rnd()*99999);return n;};
ilatag(0);
// version 134: the jeep's arrow sign is not drawn where it would be off the map, on the notice board, or on the sign of the gubat gate
export const tagoTanda=()=>{const F=MAPS.farm,g=F.gate,x=F.J(408),y=367+F.o.J[1]*16,bx=88+F.o.S[0]*16,by=367+(F.o.S[1]-(F.pisara||0))*16;return x<4||x>F.w*16-4||(Math.abs(bx-x)<20&&Math.abs(by-y)<20)||(!!g&&Math.abs((g.kanan?g.x*16-1:g.x*16+17)-x)<28&&Math.abs(g.y*16-1-y)<30);};

// which room is inside the house: the hut, or the stone house once it is built
// where you sleep and wake up: upstairs in the stone house, beside the bed in the hut
export const tulugan=b=>b?['taas',...TAAS.higa]:['house',...BAHAY_MALIIT.higa];
export const bahayLaki=b=>{const M=MAPS.house;for(const k in M)delete M[k];return Object.assign(M,b?BAHAY_MALAKI:BAHAY_MALIIT);};bahayLaki(false);
