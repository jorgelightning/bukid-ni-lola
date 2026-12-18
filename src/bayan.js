// Pictures for the bayan (the town) and the jeepney ride, drawn in code like the rest.
import{R,O,N,L,mk,art,person,WHO,tree,KUBO}from'./art.js';
import{letters}from'./anyo.js';
// your name is painted on the side
const JEEP=()=>art('jeep'+WHO.me.sign,()=>mk(66,36,g=>{R(g,'#d8382f',2,14,61,15);R(g,'#c9d1d6',3,5,47,10);R(g,'#eef3f5',1,3,51,3);for(let i=0;i<5;i++)R(g,'#8fd3ee',5+i*9,7,7,7);R(g,'#ffc857',2,20,61,2);R(g,'#3f8fd0',2,24,61,2);R(g,'#c9d1d6',52,15,11,11);R(g,'#8f9aa1',54,17,1,7);R(g,'#8f9aa1',57,17,1,7);R(g,'#fff6cf',60,19,3,3);for(let i=0;i<5;i++)R(g,['#ffd257','#5cb83f','#fff','#3f8fd0','#ffd257'][i],6+i*9,16,5,3);R(g,'#eef3f5',56,11,4,4);for(const a of[14,50]){O(g,'#1d2026',a,29,5,5);O(g,'#b5bcc2',a,29,2,2);}const n=WHO.me.sign,w=n.length*4+3;if(n){const x=27-(w>>1);R(g,'#ffd257',x-1,14,w+2,11);R(g,'#23407a',x,15,w,9);letters(g,R,'#fff6cf',n,x+2,17);}}));
const roof=(g,x,y,w,h,c)=>{for(let j=0;j<h;j++){const k=Math.round((h-j)*.5);R(g,c[j%5===4?1:0],x+k,y+j,w-2*k,1);}for(let i=4;i<w-4;i+=6)for(let j=2;j<h;j+=5)if(i>h/2-j/2+2&&i<w-(h/2-j/2)-3)R(g,c[2],x+i+(j%2)*3,y+j,1,3);};
const SIMBAHAN=()=>art('simb',()=>mk(124,122,g=>{
 R(g,'#e9d9b4',30,44,64,76);for(let j=0;j<30;j++){const w=Math.round(8+j*1.9);R(g,j%9===8?'#c9b384':'#f1e4c4',62-w/2,15+j,w,1);}
 R(g,'#c9b384',26,44,72,4);R(g,'#c9b384',26,74,72,3);for(const x of[31,44,77,90]){R(g,'#f8efd6',x,48,4,72);R(g,'#cdb98b',x+4,48,1,72);}
 R(g,'#8a5a35',61,2,2,13);R(g,'#8a5a35',58,5,8,2);
 O(g,'#8a6a48',62,36,7,7);O(g,'#4fa3cf',62,36,5,5);R(g,'#f3d372',61,31,2,11);R(g,'#f3d372',57,35,11,2);
 for(const x of[51,66]){R(g,'#8a6a48',x,53,8,16);R(g,'#5a86b8',x+1,54,6,14);R(g,'#f3d372',x+3,54,1,14);}
 O(g,'#8a6a48',62,92,13,12);R(g,'#8a6a48',49,92,27,28);O(g,'#6b3c22',62,93,11,10);R(g,'#6b3c22',51,93,23,27);R(g,'#8f5732',53,96,9,24);R(g,'#8f5732',64,96,9,24);R(g,'#f2cf6a',60,107,1,3);R(g,'#f2cf6a',65,107,1,3);
 // bell tower
 R(g,'#dfcda3',4,36,23,84);R(g,'#f1e4c4',4,36,5,84);for(const y of[34,60,88])R(g,'#b9a274',2,y,27,3);O(g,'#6a5a44',15,49,6,7);R(g,'#6a5a44',9,49,13,9);O(g,'#e0b040',15,50,3,3);R(g,'#e0b040',12,52,7,3);for(let j=0;j<15;j++){const w=24-j*1.5;R(g,j%4===3?'#8f3527':'#b8452f',15-w/2,33-j,w,1);}R(g,'#8a5a35',15,11,1,8);R(g,'#8a5a35',13,13,5,1);R(g,'#8a6a48',12,69,7,13);R(g,'#5a86b8',13,70,5,11);
 R(g,'#e9d9b4',97,58,23,62);for(let j=0;j<12;j++)R(g,j%4===3?'#8f3527':'#b8452f',95+j*.4,47+j,27-j*.2,1);for(const y of[72,96]){R(g,'#8a6a48',104,y,9,15);R(g,'#5a86b8',105,y+1,7,13);}
 R(g,'#b9a274',26,117,72,4);
}));
const PANADERYA=open=>art('pan'+open,()=>mk(88,76,g=>{R(g,open?'#f6d9a8':'#cdbb98',5,30,78,44);R(g,open?'#e0b97e':'#ac9b7c',5,68,78,6);roof(g,1,6,86,24,open?['#b8452f','#8f3527','#d9654c']:['#8d7a68','#75634f','#a0907f']);
 R(g,'#7a4a26',10,40,14,34);R(g,open?'#a86f3a':'#5a3a24',12,42,10,32);R(g,'#f2cf6a',19,57,2,2);R(g,'#7a4a26',30,38,48,26);
 if(open){R(g,'#fff1cf',32,40,44,22);for(let j=0;j<2;j++)for(let i=0;i<7;i++){O(g,'#c9823a',35+i*6,48+j*9,2,2);R(g,'#eab565',34+i*6,46+j*9,3,1);}R(g,'#8a5a35',32,51,44,1);for(let i=0;i<9;i++)R(g,i%2?'#fff6ec':'#e0913a',28+i*6,31,6,8);R(g,'#fff6df',32,12,24,11);O(g,'#c9823a',44,18,8,3);R(g,'#eab565',39,16,9,2);}
 else{R(g,'#3a2a20',32,40,44,22);for(const[a,b]of[[38,46],[60,52]])L(g,'#a9895c',30,a+4,77,b+2,4);}
}));
const ESKWELA=()=>art('esk',()=>mk(98,66,g=>{R(g,'#f4ecd2',4,28,86,36);R(g,'#4f9a68',4,52,86,12);roof(g,0,8,94,20,['#4a7fa8','#39658a','#6ba0c8']);for(const x of[9,27,55,73]){R(g,'#7a5a3a',x,34,14,13);R(g,'#8fd3ee',x+1,35,12,11);for(let i=1;i<4;i++)R(g,'#e8f6fb',x+1,35+i*3,12,1);}R(g,'#7a4a26',43,34,10,30);R(g,'#a86f3a',44,36,8,28);R(g,'#c9d1d6',94,2,2,62);R(g,'#3458a8',80,4,14,4);R(g,'#d0392e',80,8,14,4);R(g,'#fff6cf',90,4,4,8);}));
const MERKADO=()=>art('merk',()=>mk(188,74,g=>{R(g,'#5a3e2a',8,36,172,36);for(let i=0;i<172;i+=10)R(g,'#4c3322',8+i,36,1,36);for(const x of[6,62,120,177])R(g,'#8f9aa1',x,32,5,40);for(let j=0;j<32;j++)R(g,j%8===7?'#7d9a8f':'#9dbbae',2+(32-j)*.35,4+j,184-(32-j)*.7,1);for(let i=8;i<182;i+=6)R(g,'#86a498',i,5,1,30);R(g,'#b5563a',30,14,14,4);R(g,'#b5563a',118,22,18,5);for(let i=0;i<18;i++)R(g,['#e5503f','#ffd257','#3f8fd0','#5cb83f'][i%4],8+i*10,38,6,5);}));
const MESA=k=>art('mes'+k,()=>mk(52,26,g=>{R(g,k==='isda'?'#c9dbe2':'#b5763a',2,8,48,5);R(g,k==='isda'?'#9cb6c0':'#8f5732',2,13,48,11);
 if(k==='isda')for(let i=0;i<5;i++){O(g,'#7fa3b8',8+i*9,7,4,2);R(g,'#dcebf2',5+i*9,6,4,1);R(g,'#5b7d92',11+i*9,5,2,5);}
 if(k==='gulay')for(let i=0;i<6;i++)O(g,['#e5402f','#6a2c91','#3fa648','#f2a33a','#f4f4ee','#2f8f3a'][i],6+i*8,6,3,3);
 if(k==='karne')for(let i=0;i<4;i++){R(g,'#c84f4f',5+i*11,3,8,6);R(g,'#f7c9bd',5+i*11,3,8,1);}}));
const PUWESTO=b=>art('puw'+b,()=>b?mk(76,72,g=>{R(g,'#8a5a35',5,18,3,50);R(g,'#8a5a35',68,18,3,50);R(g,'#6b4630',8,22,60,26);R(g,'#e0913a',4,48,68,20);for(let i=0;i<68;i+=9)R(g,'#b96d27',4+i,50,1,18);R(g,'#f3cf8e',2,45,72,4);for(let i=0;i<11;i++){R(g,i%2?'#fff1d8':'#3fa08a',4+i*6+1,6,6,14);R(g,i%2?'#e0cfae':'#2f7f6d',5+i*6,20,6,2);}for(let i=0;i<4;i++){O(g,'#7d3d22',13+i*16,42,6,4);O(g,['#6b3418','#c98f4a','#e6d796','#f4f4ee'][i],13+i*16,40,5,2);}R(g,'#fff6df',24,53,28,10);R(g,'#e5503f',28,57,20,2);}):mk(76,40,g=>{for(const x of[5,66]){R(g,'#8a5a35',x,12,4,26);}R(g,'#d9b070',5,16,65,2);R(g,'#f3e2b8',25,6,26,18);R(g,'#8a5a35',29,11,18,1);R(g,'#8a5a35',29,15,14,1);R(g,'#8a5a35',36,24,3,14);}));
const RIZAL=()=>art('riz',()=>mk(34,62,g=>{R(g,'#b9b2a4',3,50,28,10);R(g,'#d8d1c2',3,50,28,2);R(g,'#c9c2b3',8,32,18,18);R(g,'#e6dfd0',8,32,4,18);R(g,'#b08d4a',12,38,10,6);R(g,'#6f7f78',12,12,10,20);R(g,'#8fa198',12,12,3,20);R(g,'#6f7f78',11,15,12,9);O(g,'#7d8d85',17,7,4,4);R(g,'#5c6a64',13,3,8,3);}));
const ILAW=()=>art('ilaw',()=>mk(16,44,g=>{R(g,'#3d4a52',7,14,3,28);R(g,'#3d4a52',5,40,7,2);O(g,'#ffe9a8',8,9,4,4);R(g,'#3d4a52',4,3,9,2);}));
const BANGKO=()=>art('bang',()=>mk(30,16,g=>{R(g,'#a9743f',2,4,26,3);R(g,'#8a5a35',2,9,26,3);R(g,'#5a3419',4,7,2,8);R(g,'#5a3419',24,7,2,8);}));
const BANGKA=()=>art('bka',()=>mk(60,26,g=>{R(g,'#d9b070',4,4,52,2);R(g,'#d9b070',4,20,52,2);for(const x of[14,42])R(g,'#b98955',x,4,2,18);for(let j=0;j<8;j++)R(g,j<2?'#fff6ec':j<5?'#3f8fd0':'#2d6ea6',4+j*1.5,9+j,52-j*3,1);R(g,'#5a3419',12,10,34,3);}));
// the whole town ground as one picture. It starts TOP pixels above the map, so the church roof has sky and trees behind it
const TW=320,TH=592,TOP=48;
const GROUND=()=>art('bayangr',()=>mk(TW,TH+TOP,g=>{
 R(g,'#86cf5a',0,0,TW,TH+TOP);for(let i=0;i<4400;i++){const x=N(i,3)*(TW-4),y=2+N(i,7)*(TH+TOP-4);R(g,'#6dbb49',x,y,1,2);R(g,'#6dbb49',x+2,y,1,2);R(g,'#a5e374',x+1,y-1,1,2);}
 for(let i=0;i<9;i++){const c=tree(i%3===1?'niyog':'puno',false);g.drawImage(c,16+i*37-(c.width>>1),TOP+(i%2?4:-2)-c.height+8);}
 g.translate(0,TOP);
 const pave=(x,y,w,h)=>{R(g,'#dcc79a',x,y,w,h);for(let j=0;j<h;j+=8)for(let i=0;i<w;i+=12){R(g,'#cbb383',x+i+(j/8%2)*6,y+j,1,8);R(g,'#cbb383',x+i,y+j+7,12,1);if(N(x+i,y+j)>.75)R(g,'#ead9b0',x+i+(j/8%2)*6+2,y+j+2,6,3);}};
 const dirt=(x,y,w,h)=>{R(g,'#e6c88c',x,y,w,h);for(let i=0;i<w*h/60;i++)R(g,i%2?'#d1ae6c':'#f3ddaa',x+N(i,x+5)*(w-3),y+N(y+5,i)*(h-1),3,1);};
 pave(40,132,240,146);R(g,'#b59f70',40,276,240,3);pave(0,132,40,24);pave(280,132,40,24);O(g,'#86cf5a',160,212,28,18);O(g,'#6dbb49',160,212,28,1);for(let i=0;i<12;i++){const a=i/12*6.28;R(g,i%2?'#f08ab0':'#ffd257',160+Math.cos(a)*23,212+Math.sin(a)*14,2,2);}
 R(g,'#b9b2a4',0,280,TW,6);R(g,'#8b929a',0,286,TW,46);R(g,'#7b828a',0,330,TW,2);for(let i=0;i<220;i++)R(g,i%2?'#969da5':'#80878f',N(i,9)*TW,287+N(9,i)*42,2,1);for(let i=0;i<TW;i+=24)R(g,'#f0e6c0',i+6,309,12,2);for(let i=0;i<5;i++)R(g,'#f4f0e0',196+i*6,288,3,42);R(g,'#b9b2a4',0,332,TW,5);
 dirt(0,337,TW,144);dirt(14,484,136,88);
 R(g,'#efdca6',164,506,156,86);for(let x=164;x<TW;x++){const y=516+Math.round(Math.sin(x/9)*2+Math.max(0,14-(x-164)*.8));R(g,'#e8f8fb',x,y-1,1,1);R(g,'#4fb3d6',x,y,1,TH-y);}for(let i=0;i<60;i++)R(g,i%2?'#7fcbe4':'#3fa0c6',182+N(i,4)*130,526+N(4,i)*62,6,1);
 R(g,'#6e4526',224,486,32,76);for(let y=486;y<562;y+=5){R(g,'#c79a5a',224,y,32,4);R(g,'#dfb877',224,y,32,1);}for(const y of[510,536,558])for(const x of[222,255])R(g,'#5a3419',x,y,3,8);
},null));
// ---- inside the jeepney, 156x214. o: k = seconds riding, leg = 0 1 2, near = how close the last stop is (0 to 1), home = going to the farm, coin = seconds since you paid, stop
const ride=(g,o)=>{
 g.imageSmoothingEnabled=false;const{k,leg,near=0,home,coin,stop}=o,j=stop?0:Math.round(Math.sin(k*9)*.6+Math.sin(k*4)*.6),big=(c,x,y)=>g.drawImage(c,Math.round(x-26),Math.round(y-68),52,68);
 // leg is counted from where you got on; place is what you see: 0 fields, 1 bridge, 2 town
 const place=home?2-leg:leg,end=leg===2;
 R(g,'#b23a2e',0,0,156,214);R(g,'#8d2c22',0,0,156,8);for(let i=0;i<10;i++)R(g,['#ffd257','#5cb83f','#3f8fd0','#fff6cf'][i%4],3+i*16,3,10,3);
 const x=24,y=11+j,w=108,h=50;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();R(g,'#a9def2',x,y,w,h);for(let i=0;i<3;i++)O(g,'#fff',x+12+i*30,y+8+i%2*4,7,2);
 const hz=y+24,cx=x+w/2;for(let i=0;i<w;i++)R(g,'#7fb58a',x+i,hz-6-Math.sin(i/11)*4-Math.sin(i/5)*2,1,14);R(g,place===1?'#4fb3d6':'#86cf5a',x,hz,w,h);
 for(let q=0;q<h;q++){const r=4+q*1.15;R(g,place===1?'#b98955':place===0&&home?'#e6c88c':'#8b929a',cx-r,hz+q,r*2,1);if(place===1){R(g,'#6e4526',cx-r-2,hz+q,2,1);R(g,'#6e4526',cx+r,hz+q,2,1);}else if((q*q*.05-k*9%8+800)%8<4)R(g,'#f0e6c0',cx-q*.05,hz+q,1+q*.08,1);}
 for(let i=0;i<5;i++){const z=(i/5+k*.16)%1,q=z*z,px=10+q*70,py=hz+q*30;for(const m of[-1,1])if(place===0){R(g,'#e8c14b',cx+m*px-3,py-2-q*8,6+q*4,3+q*8);R(g,'#3fa648',cx+m*px-3,py+1,6+q*4,1+q*2);}else if(place===1)R(g,'#8a5a35',cx+m*(6+q*34)-1,py-4-q*10,2,5+q*10);}
 if(end){const s=near,w2=24+s*8;if(home)g.drawImage(KUBO(),Math.round(cx-18-s*6),Math.round(hz-22-s*10),Math.round(36+s*12),Math.round(34+s*11));else{R(g,'#f1e4c4',cx-w2/2,hz-14-s*4,w2,18+s*5);for(let q=0;q<9;q++)R(g,'#b8452f',cx-q*1.6,hz-23-s*4+q,q*3.2+1,1);R(g,'#6b3c22',cx-3,hz-3,7,8);O(g,'#4fa3cf',cx,hz-9-Math.round(s*3),2,2);R(g,'#b8452f',cx-30,hz-8,11,4);R(g,'#f6d9a8',cx-30,hz-4,11,8);R(g,'#4a7fa8',cx+20,hz-8,13,4);R(g,'#f4ecd2',cx+20,hz-4,13,8);}}
 g.restore();R(g,'#c9d1d6',22,9,112,3);R(g,'#c9d1d6',22,9,3,54);R(g,'#c9d1d6',131,9,3,54);R(g,'#8f9aa1',77,11,2,50);R(g,'#7a2a22',20,61,116,12);R(g,'#ffc857',20,61,116,2);
 for(let i=0;i<9;i++){const sw=stop?0:Math.round(Math.sin(k*3+i));R(g,['#e5503f','#ffd257','#5cb83f'][i%3],28+i*12+sw,12,4,7);R(g,'#fff6cf',29+i*12+sw,19,2,2);}
 O(g,'#f4e2b0',104,55+j,4,4);R(g,'#b8452f',103,49+j,2,3);
 big(person(WHO.dong,'u',0),52,109+j);R(g,'#4a2018',26,85,52,28);R(g,'#6b3024',26,85,52,3);
 for(let q=113;q<214;q++){const r=(q-113)/188;R(g,(q>>2)%2?'#8f8a86':'#97928d',46-r*8,q,64+r*16,1);}
 for(const m of[0,1]){const wx=m?130:0;R(g,'#c9d1d6',m?112:0,67,44,147);g.save();g.beginPath();g.rect(wx,71,26,143);g.clip();R(g,place===1?'#4fb3d6':'#86cf5a',wx,71,26,143);R(g,'#a9def2',wx,71,26,20);
  for(let i=0;i<5;i++){const q=71+(i*34+k*60)%170-20;if(place===0){R(g,'#e8c14b',wx+2,q,20,7);R(g,'#3fa648',wx+2,q+7,20,3);}else if(place===1)R(g,'#8a5a35',wx+(m?4:18),q,4,26);else{R(g,['#f6d9a8','#f4ecd2'][i%2],wx+2,q,22,18);R(g,['#b8452f','#4a7fa8'][i%2],wx+1,q-4,24,5);}}
  g.restore();R(g,'#8f9aa1',m?128:26,67,2,147);R(g,'#4a2018',m?112:26,131,18,83);R(g,'#b8452f',m?110:28,129,18,85);R(g,'#d9654c',m?110:28,129,3,85);}
 for(const[id,m,q]of[['joy',0,160],['andres',1,160],['puring',0,212],['tonyo',1,212]])big(person(WHO[id],m?'l':'r',0),m?124:32,q+(m?j:-j));
 // your coin goes hand to hand to the driver, and the change comes back
 if(coin!=null&&coin<4.4){const P=[[78,206],[50,182],[106,150],[50,134],[58,92]],q=coin<2.2?coin/2.2*4:Math.max(0,4-(coin-2.2)/2.2*4),i=Math.min(3,Math.floor(q)),f=q-i,a=P[i][0]+(P[i+1][0]-P[i][0])*f,b=P[i][1]+(P[i+1][1]-P[i][1])*f-Math.sin(f*3.14)*10;O(g,'#2b1a12',a,b,5,5);O(g,'#f2c83f',a,b,4,4);R(g,'#fff0a0',a-2,b-2,2,3);}
};
// Mang Isko's karpinterya: a stall with a tin roof, planks, a saw and a bench he is making
const KARPINTERYA=()=>art('karp',()=>mk(76,72,g=>{
 for(const x of[5,68])R(g,'#8a5a35',x,16,3,52);R(g,'#5f4a3a',8,22,60,26);for(let i=0;i<60;i+=10)R(g,'#6e5644',8+i,22,1,26);
 for(let i=0;i<11;i++){R(g,i%2?'#c9d2d6':'#9aa6ac',3+i*6.5,6,7,12);R(g,'#7e8a90',3+i*6.5,17,7,2);}R(g,'#f3e2b8',22,9,32,7);for(let i=0;i<5;i++)R(g,'#8a5a35',25+i*6,11,4,3);
 R(g,'#d9b070',12,26,4,20);R(g,'#c79a5a',18,28,4,18);R(g,'#e0b97e',24,25,4,21);
 R(g,'#c8cdd0',46,28,16,5);for(let i=0;i<8;i++)R(g,'#8f979b',46+i*2,33,1,2);R(g,'#8a5a35',60,26,5,8);
 R(g,'#b5763a',16,38,26,4);R(g,'#8a5a35',18,42,3,4);R(g,'#8a5a35',37,42,3,4);
}));
// the front counter, drawn over Mang Isko so he stands behind it
const KARP_HARAP=()=>art('karph',()=>mk(76,24,g=>{R(g,'#c98d52',4,4,68,20);for(let i=0;i<68;i+=8)R(g,'#a86f3a',4+i,6,1,18);R(g,'#e8c586',2,1,72,4);for(let i=0;i<5;i++)R(g,'#f6e6c4',44+i*3,0,2,1);}));
export{KARPINTERYA,KARP_HARAP,JEEP,SIMBAHAN,PANADERYA,ESKWELA,MERKADO,MESA,PUWESTO,RIZAL,ILAW,BANGKO,BANGKA,GROUND,TOP,ride};
