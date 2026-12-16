// Places. A new area (the town) is another entry in MAPS.
const set=a=>new Set(a),block=(x0,y0,x1,y1)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)o.push(x+','+y);return o;};
const TREES=[['puno',1,3],['puno',10,3],['puno',16,3],['sampalok',19,5],['mangga',23,5],['papaya',26,6],['niyog',26,12],['niyog',26,18],['malunggay',1,16],['puno',0,10],['puno',4,27],['puno',9,27],['puno',14,27],['puno',19,27],['puno',24,27]];
export const FRUIT={sampalok:'sampalok',mangga:'mangga',papaya:'papaya',niyog:'niyog',malunggay:'malunggay'};
// hit = the tiles you can tap for a spot; at = the tile the farmer stands beside
export const MAPS={
farm:{w:32,h:28,grid:true,
 ground:(x,y)=>x>=28+(Math.sin(y/2.5)>.4?1:0)?'w':(y===8&&x>=2&&x<28)||(x===2&&y>=8&&y<25)||((y===23||y===24)&&x>=2)||(x===6&&y===7)?'s':'g',
 field:(x,y)=>x>3&&x<26&&y>9&&y<20,trees:TREES,
 solid:set([...block(4,4,8,6),...block(12,4,14,5),'9,7','10,9','3,6',...block(8,21,11,22),'5,22','25,22',...TREES.map(t=>t[1]+','+t[2])]),
 spots:[{id:'door',at:[6,6],hit:[4,2,8,6]},{id:'coop',at:[13,5],hit:[12,3,14,5]},{id:'lusong',at:[3,6],hit:[3,5,3,6]},{id:'crate',at:[9,7],hit:[9,6,9,7]},{id:'poso',at:[10,9],hit:[10,8,10,9]},{id:'store',at:[9,22],hit:[8,19,11,22]},{id:'board',at:[5,22],hit:[5,21,5,22]},{id:'sign',at:[25,22],hit:[25,21,25,22]},{id:'table',at:[16,22],hit:[15,21,18,22],fiesta:true}],
 start:[104,126]},
house:{w:12,h:9,ground:()=>'f',field:()=>false,trees:[],
 solid:set([...block(1,3,2,4),...block(5,3,7,3),'9,5','4,6','5,6']),inside:(x,y)=>x>=1&&x<=10&&y>=3&&(y<8||(y===8&&x===6)),
 spots:[{id:'bed',at:[2,4],hit:[1,2,2,4]},{id:'kalan',at:[6,3],hit:[5,1,7,3]},{id:'mesa',at:[4,6],hit:[4,5,5,6]},{id:'lola',at:[9,5],hit:[9,4,9,5]},{id:'exit',walk:[6,8],hit:[5,8,7,12]}],
 start:[104,126]}};
export const fiestaTiles=block(15,22,18,22);
export const FW=MAPS.farm.w,FH=MAPS.farm.h;
