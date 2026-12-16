// Places. A new area (the town) is another entry in MAPS.
const set=a=>new Set(a),block=(x0,y0,x1,y1)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)o.push(x+','+y);return o;};
const TREES=[['puno',1,3],['puno',10,3],['puno',16,3],['sampalok',19,5],['mangga',23,5],['papaya',26,6],['niyog',26,12],['niyog',26,18],['malunggay',1,16],['kalamansi',1,12],['puno',0,10],['puno',4,27],['puno',7,27],['puno',16,27],['puno',19,27],['puno',24,27]];
export const FRUIT={sampalok:'sampalok',mangga:'mangga',papaya:'papaya',niyog:'niyog',malunggay:'malunggay',kalamansi:'kalamansi'};
// hit = the tiles you can tap for a spot; at = the tile the farmer stands beside
export const MAPS={
farm:{w:32,h:28,grid:true,
 ground:(x,y)=>x>=28+(Math.sin(y/2.5)>.4?1:0)?'w':(y===8&&x>=2&&x<28)||(x===2&&y>=8&&y<25)||((y===23||y===24)&&x>=2)||(x===6&&y===7)?'s':'g',
 field:(x,y)=>x>3&&x<26&&y>9&&y<20,trees:TREES,
 solid:set([...block(4,4,8,6),...block(12,4,14,5),...block(15,5,18,5),'9,7','10,7','11,7','10,9','3,6',...block(8,21,11,22),'5,22','25,22',...block(20,23,24,23),...TREES.map(t=>t[1]+','+t[2])]),
 spots:[{id:'door',at:[6,6],hit:[4,2,8,6]},{id:'coop',at:[13,5],hit:[12,3,14,5]},{id:'duyan',at:[16,5],hit:[15,4,17,5]},{id:'lusong',at:[3,6],hit:[3,5,3,6]},{id:'crate',at:[9,7],hit:[9,6,9,7]},{id:'banga',at:[10,7],hit:[10,6,11,7]},{id:'kusina',at:[1,6],hit:[0,4,2,6],gawa:1},{id:'balon',at:[3,9],hit:[3,8,3,9],gawa:2},{id:'poso',at:[10,9],hit:[10,8,10,9]},{id:'store',at:[9,22],hit:[8,19,11,22]},{id:'board',at:[5,22],hit:[5,21,5,22]},{id:'sign',at:[25,22],hit:[25,21,25,22]},{id:'sakay',at:[22,23],hit:[20,21,24,23]},{id:'table',at:[16,22],hit:[15,21,18,22],fiesta:true}],
 start:[104,126]},
house:{w:12,h:9,ground:()=>'f',field:()=>false,trees:[],
 solid:set([...block(1,3,2,4),...block(5,3,7,3),'9,5','4,6','5,6','10,3','1,6']),inside:(x,y)=>x>=1&&x<=10&&y>=3&&(y<8||(y===8&&x===6)),
 spots:[{id:'bed',at:[2,4],hit:[1,2,2,4]},{id:'aparador',at:[10,3],hit:[9,0,10,3]},{id:'kalan',at:[6,3],hit:[5,1,7,3]},{id:'larawan',at:[6,3],hit:[5,0,7,0]},{id:'kalendaryo',at:[4,2],hit:[4,0,4,2]},{id:'baul',at:[1,6],hit:[1,5,1,6]},{id:'mesa',at:[4,6],hit:[4,5,5,6]},{id:'lola',at:[9,5],hit:[9,4,9,5]},{id:'exit',walk:[6,8],hit:[5,8,7,12]}],
 start:[104,126]},
// who = a person, at pixel x,y. They are easy to tap: the closest one within a finger's width
bayan:{w:20,h:37,ground:()=>'t',field:()=>false,trees:[],town:true,
 solid:set([...block(9,12,10,13),...block(2,19,5,19),'7,18',...block(0,22,11,26),...block(14,26,18,26),...block(4,12,5,12),...block(14,12,15,12),'1,15','18,14','6,16','14,16','12,15','15,10','4,9','2,32','6,34','7,34','10,31','19,30']),
 inside:(x,y)=>x>=0&&x<20&&y>=8&&y<36&&(y<32||x<10||(y===32&&x<11)||((x===14||x===15)&&y<35)),
 spots:[{id:'who',who:'dong',x:120,y:302,at:[7,18]},{id:'who',who:'puring',x:104,y:421,at:[6,26]},{id:'who',who:'ben',x:40,y:421,at:[2,26]},{id:'who',who:'tonyo',x:168,y:421,at:[10,26]},{id:'who',who:'rey',x:200,y:254,at:[12,15]},{id:'who',who:'andres',x:72,y:203,at:[4,12]},{id:'who',who:'liza',x:248,y:174,at:[15,10]},{id:'who',who:'joy',x:72,y:158,at:[4,9]},
  {id:'who',who:'dong',at:[7,18],hit:[2,17,5,19]},{id:'simbahan',at:[10,7],hit:[6,0,13,7]},{id:'eskwela',at:[3,7],hit:[0,3,5,7]},{id:'panaderya',at:[15,7],hit:[14,3,19,7]},{id:'rizal',at:[10,13],hit:[9,10,10,13]},{id:'who',who:'ben',at:[2,26],hit:[0,21,3,26]},{id:'who',who:'puring',at:[6,26],hit:[4,21,8,26]},{id:'who',who:'tonyo',at:[10,26],hit:[9,21,11,26]},{id:'lote',at:[16,26],hit:[14,24,18,26]},{id:'halamanan',at:[2,10],hit:[0,9,2,11],proy:'esk'},{id:'damuhan',at:[2,32],hit:[1,31,3,32]},{id:'preso',x:110,y:549,at:[6,34]},{id:'preso',at:[6,34],hit:[5,32,8,35]},{id:'pier',at:[14,35],hit:[14,33,19,36]}],
 start:[144,318]}};
export const fiestaTiles=block(15,22,18,22);
export const FW=MAPS.farm.w,FH=MAPS.farm.h;
