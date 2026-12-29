// Pictures for the bayan (the town) and the jeepney ride, drawn in code like the rest.
import{R,O,N,L,mk,art,person,WHO,tree,KUBO}from'./art.js';
import{letters}from'./anyo.js';
// your name is painted on the side
// left = facing the other way; the name on the side still reads forwards
const JEEP=left=>art('jeep'+WHO.me.sign+(left?'L':''),()=>mk(66,36,g=>{g.save();if(left){g.translate(66,0);g.scale(-1,1);}R(g,'#d8382f',2,14,61,15);R(g,'#c9d1d6',3,5,47,10);R(g,'#eef3f5',1,3,51,3);for(let i=0;i<5;i++)R(g,'#8fd3ee',5+i*9,7,7,7);R(g,'#ffc857',2,20,61,2);R(g,'#3f8fd0',2,24,61,2);R(g,'#c9d1d6',52,15,11,11);R(g,'#8f9aa1',54,17,1,7);R(g,'#8f9aa1',57,17,1,7);R(g,'#fff6cf',60,19,3,3);for(let i=0;i<5;i++)R(g,['#ffd257','#5cb83f','#fff','#3f8fd0','#ffd257'][i],6+i*9,16,5,3);R(g,'#eef3f5',56,11,4,4);for(const a of[14,50]){O(g,'#1d2026',a,29,5,5);O(g,'#b5bcc2',a,29,2,2);}g.restore();const n=WHO.me.sign,w=n.length*4+3;if(n){const x=(left?39:27)-(w>>1);R(g,'#ffd257',x-1,14,w+2,11);R(g,'#23407a',x,15,w,9);letters(g,R,'#fff6cf',n,x+2,17);}}));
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
// the village schoolhouse: cream walls, red-brown base and trim, a raised front with a gable and a sign, wide doors, grille windows, steps
const ESKWELA=()=>art('esk',()=>mk(98,90,g=>{const W='#f6e3a1',T='#a8442f',M='#cfd9d2',m='#aebcb4';
 for(let j=0;j<18;j++){const k=Math.round((18-j)*.7);R(g,j%4===3?m:M,k,20+j,98-2*k,1);}for(let i=6;i<94;i+=5)R(g,m,i,28,1,10);
 R(g,T,0,38,98,3);R(g,W,3,41,92,37);R(g,T,3,70,92,8);R(g,'#8f3527',3,76,92,2);
 R(g,W,28,22,42,56);R(g,T,28,70,13,8);R(g,T,57,70,13,8);for(const x of[28,68])R(g,'#e3cb82',x,22,2,48);
 for(let j=0;j<17;j++){const w=2+j*3;R(g,W,49-(w>>1),5+j,w,1);R(g,T,49-(w>>1)-2,5+j,3,1);R(g,T,49+(w>>1)-1,5+j,3,1);}R(g,T,25,22,48,2);
 R(g,T,31,25,36,11);R(g,'#fff6df',32,26,34,9);letters(g,R,'#23407a','PAARALAN',33,28);
 letters(g,R,'#23407a','SIPAG AT',2,43);letters(g,R,'#23407a','TIYAGA',71,43);
 for(const x of[5,17,72,84]){R(g,'#7a4a26',x-1,50,11,19);R(g,'#8fd3ee',x,51,9,17);for(const i of[2,6])R(g,'#f4f8f8',x+i,51,1,17);for(const j of[55,60,65])R(g,'#f4f8f8',x,j,9,1);}
 R(g,'#7a4a26',37,42,24,36);R(g,'#3a2a20',41,45,16,33);for(const x of[38,55]){R(g,'#a86f3a',x,45,5,33);R(g,'#8a5a35',x+2,47,1,29);}
 for(let j=0;j<4;j++)R(g,j%2?'#a7a093':'#cfc8b8',37-j*3,78+j*3,24+j*6,3);
 for(const x of[4,11,18,78,85,91]){O(g,'#3f8f3a',x,83,3,3);R(g,'#ffd257',x,81,1,1);}
}));
// the quadrangle: plain concrete with a stone path to the steps
const BAKURAN=()=>art('bakuran',()=>mk(100,66,g=>{R(g,'#c9c5ba',0,0,100,66);for(let x=0;x<100;x+=25)R(g,'#bab6aa',x,0,1,66);for(let y=0;y<66;y+=22)R(g,'#bab6aa',0,y,100,1);for(let y=0;y<66;y+=8){R(g,'#dcd5c3',42,y+1,7,6);R(g,'#d3ccb9',50,y+1,8,6);}},null));
// the Philippine flag on its raised yellow base
const WATAWAT=()=>art('watawat',()=>mk(30,80,g=>{for(let j=0;j<3;j++)R(g,j%2?'#e0b84a':'#f2cf6a',4+(2-j)*3-2,70+j*3,26-(2-j)*6+0,3);R(g,'#b9c2c8',9,4,2,66);O(g,'#f2cf6a',10,3,1,1);
 R(g,'#1d4fb0',11,5,17,6);R(g,'#d0392e',11,11,17,6);for(let j=0;j<12;j++)R(g,'#fff',11,5+j,j<6?j+2:13-j,1);R(g,'#ffd257',12,10,2,2);}));
// ---- inside the classroom
const KLASE=()=>art('klase',()=>mk(192,160,g=>{
 R(g,'#1c120c',0,0,192,160);R(g,'#e3f0d4',14,6,164,42);R(g,'#a8442f',14,42,164,6);
 R(g,'#c99a63',14,48,164,96);for(let y=56;y<144;y+=8)R(g,'#b98a54',14,y,164,1);for(let y=48;y<144;y+=16)for(let x=30;x<176;x+=32)R(g,'#b98a54',x+(y%32?16:0),y,1,8);
 R(g,'#fff6df',58,7,76,9);letters(g,R,'#23407a','A B K D E G H I L',62,9);
 R(g,'#8a5a35',56,17,80,26);R(g,'#2f6b4a',58,19,76,22);letters(g,R,'#f4f8e8','MAGANDANG',62,23);letters(g,R,'#f4f8e8','ARAW PO',66,31);R(g,'#f4f8f8',62,39,6,1);R(g,'#ffd257',72,39,4,1);
 // the map of the Philippines
 R(g,'#7a5a3a',24,10,28,32);R(g,'#8fd3ee',26,12,24,28);for(const[x,y,w,h]of[[29,14,8,6],[31,19,5,6],[34,24,4,3],[29,27,4,3],[34,29,6,3],[33,33,10,5],[25,27,2,6]])R(g,'#5cb83f',x+4,y,w,h);
 // bulletin board and electric fan
 R(g,'#7a5a3a',142,20,30,22);R(g,'#d9b070',144,22,26,18);for(const[x,y,c]of[[146,24,'#fff'],[155,25,'#f8a8b8'],[163,23,'#ffd257'],[149,32,'#8fd3ee'],[160,33,'#fff']])R(g,c,x,y,6,6);
 R(g,'#5a6068',155,7,6,1);O(g,'#8a9298',158,13,6,6);O(g,'#dfe6ea',158,13,4,4);R(g,'#5a6068',157,8,2,10);R(g,'#5a6068',153,12,10,2);O(g,'#2b3238',158,13,1,1);
 R(g,'#7a5a3a',14,4,164,3);for(const x of[14,175]){R(g,'#7a5a3a',x,6,3,38);R(g,'#8a6a48',x+1,6,1,38);}
 // jalousie windows in the side walls
 for(const y of[60,92,120])for(const x of[6,178]){R(g,'#7a5a3a',x,y,8,20);for(let j=1;j<19;j+=3)R(g,'#bfeaff',x+1,y+j,6,2);}
 R(g,'#8a5a35',94,144,20,16);R(g,'#c99a63',96,144,16,16);R(g,'#8f3527',96,146,16,6);
}));
// a wooden armchair, the writing arm on the right
const UPUAN=()=>art('upuan',()=>mk(18,18,g=>{R(g,'#8a5a35',2,2,11,6);R(g,'#a9743f',2,3,11,2);R(g,'#8a5a35',2,9,11,3);R(g,'#c98d52',9,7,8,3);for(const x of[2,11])R(g,'#5a3419',x,12,2,5);R(g,'#5a3419',15,10,2,7);}));
const LAMESA=()=>art('lamesa',()=>mk(32,20,g=>{R(g,'#c98d52',1,2,30,5);R(g,'#8a5a35',2,7,28,9);R(g,'#5a3419',3,16,3,4);R(g,'#5a3419',26,16,3,4);R(g,'#d0392e',5,0,8,3);R(g,'#fff6df',20,1,7,2);}));
// the health center (shut until unit 14) and the white sheet for movie night
const HEALTH=open=>art('health2'+open,()=>mk(56,60,g=>{R(g,open?'#f4f8f4':'#cfd3cc',3,22,50,38);for(let y=28;y<52;y+=6)R(g,open?'#e3ebe5':'#bfc4bc',3,y,50,1);R(g,open?'#4fb3a0':'#8a9a94',3,52,50,8);roof(g,0,2,56,21,open?['#3f9a88','#2f7f70','#5cbca9']:['#8d9a94','#74807b','#9ba8a2']);
 R(g,'#7a5a3a',36,26,14,34);R(g,open?'#a86f3a':'#6a4a34',37,27,12,33);R(g,open?'#c98d52':'#7d5a44',39,30,8,11);R(g,open?'#c98d52':'#7d5a44',39,44,8,12);R(g,'#ffd257',38,43,1,3);R(g,'#b9b2a4',34,58,18,2);
 R(g,'#7a5a3a',7,30,22,16);R(g,open?'#8fd3ee':'#5a6a70',8,31,20,14);R(g,'#7a5a3a',17,31,2,14);R(g,'#7a5a3a',8,37,20,1);R(g,open?'#c9404a':'#8a8f88',6,46,24,2);
 R(g,'#fff',22,6,13,13);R(g,'#d0392e',27,7,3,11);R(g,'#d0392e',23,11,11,3);}));
const TABING=()=>art('tabing',()=>mk(64,42,g=>{for(const x of[0,61]){R(g,'#6b4630',x,2,3,40);}R(g,'#4a3322',0,3,64,2);R(g,'#f4f4ee',5,7,54,27);R(g,'#dfe0d8',5,31,54,3);for(const x of[5,56]){R(g,'#4a3322',x,4,1,4);R(g,'#4a3322',x+2,4,1,4);}R(g,'#8fd3ee',10,11,44,12);R(g,'#5cb83f',10,23,44,6);O(g,'#ffd257',46,16,4,4);R(g,'#6f5a4a',18,21,13,7);O(g,'#6f5a4a',31,20,4,4);R(g,'#2b1a12',20,27,2,3);R(g,'#2b1a12',27,27,2,3);}));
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
const TW=416,TH=672,TOP=48,LEFT=40;
const GROUND=()=>art('bayangr3',()=>mk(TW+LEFT,TH+TOP,g=>{
 const G1='#86cf5a',G2='#6dbb49',PV='#dcc79a',DT='#e6c88c',SD='#efdca6';
 R(g,G1,0,0,TW+LEFT,TH+TOP);for(let i=0;i<7000;i++){const x=N(i,3)*(TW+LEFT-4),y=2+N(i,7)*(TH+TOP-4);R(g,G2,x,y,1,2);R(g,G2,x+2,y,1,2);R(g,'#a5e374',x+1,y-1,1,2);}
 for(let i=0;i<13;i++){const c=tree(i%3===1?'niyog':'puno',false);g.drawImage(c,16+i*36-(c.width>>1),TOP+(i%2?4:-2)-c.height+8);}
 g.translate(LEFT,TOP);for(const[i,y]of[[0,250],[1,420],[2,560],[0,640]]){const c=tree(i===1?'niyog':i?'puno':'mangga',false);g.drawImage(c,-22-(c.width>>1)+i*3,y-c.height);}
 const pave=(x,y,w,h)=>{R(g,PV,x,y,w,h);for(let j=0;j<h;j+=8)for(let i=0;i<w;i+=12){R(g,'#cbb383',x+i+(j/8%2)*6,y+j,1,Math.min(8,h-j));R(g,'#cbb383',x+i,y+j+7,Math.min(12,w-i),1);if(N(x+i,y+j)>.75&&i+8<w)R(g,'#ead9b0',x+i+(j/8%2)*6+2,y+j+2,6,3);}};
 const dirt=(x,y,w,h)=>{R(g,DT,x,y,w,h);for(let i=0;i<w*h/60;i++)R(g,i%2?'#d1ae6c':'#f3ddaa',x+N(i,x+5)*(w-3),y+N(y+5,i)*(h-1),3,1);};
 // no ground ends in a ruler line. gilid breaks an edge: the corners are cut, grass bites in, crumbs of the fill spill out
 const gilid=(x,y,w,h,c,k=0,bg=G1)=>{const L=x>0,Rt=x+w<TW;
  for(let j=0;j<5;j++){if(L){R(g,bg,x,y+j,5-j,1);R(g,bg,x,y+h-1-j,5-j,1);}if(Rt){R(g,bg,x+w-5+j,y+j,5-j,1);R(g,bg,x+w-5+j,y+h-1-j,5-j,1);}}
  for(let i=L?5:0;i<w-(Rt?5:0);i+=3)for(const[yy,s]of[[y,1],[y+h-1,-1]]){const n=N(i+k,yy+x);if(n<.3)R(g,bg,x+i,s>0?yy:yy-(n<.1?1:0),3,n<.1?2:1);else if(n>.72)R(g,c,x+i,yy-s*(n>.9?2:1),3,n>.9?2:1);if(n<.07&&bg===G1)R(g,G2,x+i+1,yy-1,1,2);}
  for(let j=5;j<h-5;j+=3)for(const[xx,s]of[[x,1],[x+w-1,-1]]){if(s>0?!L:!Rt)continue;const n=N(xx+k,j+y);if(n<.3)R(g,bg,s>0?xx:xx-(n<.1?1:0),y+j,n<.1?2:1,3);else if(n>.72)R(g,c,xx-s*(n>.9?2:1),y+j,n>.9?2:1,3);}},
  bulak=(x,y,i)=>{R(g,G2,x,y,1,3);R(g,G2,x+2,y+1,1,2);R(g,['#f08ab0','#ffd257','#fff6cf'][i%3],x,y-1,2,2);},
  damo=(x,y)=>{R(g,G1,x,y,3,2);R(g,G2,x+1,y,1,2);},
  lawn=(x,y,w,h,k)=>{R(g,G1,x,y,w,h);for(let i=0;i<w*h/55;i++){const a=x+2+N(i,k)*(w-6),b=y+2+N(k,i)*(h-5);R(g,G2,a,b,1,2);R(g,'#a5e374',a+1,b-1,1,2);}gilid(x,y,w,h,G1,k,PV);for(let i=0;i<w/7-1;i++)bulak(x+5+i*7,i%2?y+3:y+h-5,i+k);};
 // the street in front of the school, the church and the bakery, and the plaza below it
 pave(-LEFT+10,132,TW+LEFT-10,26);gilid(-LEFT+10,132,TW+LEFT,26,PV,5);pave(56,156,304,136);gilid(56,156,304,136,PV,3);pave(56,148,304,16);
 lawn(64,184,64,36,11);lawn(288,184,64,36,13);lawn(150,240,36,26,15);lawn(230,240,36,26,17);
 O(g,G1,208,212,28,18);O(g,G2,208,212,28,1);for(let i=0;i<12;i++){const a=i/12*6.28;R(g,i%2?'#f08ab0':'#ffd257',208+Math.cos(a)*23,212+Math.sin(a)*14,2,2);}
 // grass and flowers between the plaza and the road, with two paved ways across
 for(const[x,w]of[[136,48],[238,44]]){pave(x,290,w,22);R(g,'#cbb383',x,290,1,22);R(g,'#cbb383',x+w-1,290,1,22);}for(let i=0;i<50;i++){const x=-LEFT+6+N(i,61)*(402+LEFT),y=297+N(61,i)*10;if((x>130&&x<188)||(x>232&&x<286))continue;bulak(x,y,i);}
 // the road
 R(g,'#b9b2a4',-LEFT,312,TW+LEFT,6);R(g,'#8b929a',-LEFT,318,TW+LEFT,46);R(g,'#7b828a',-LEFT,362,TW+LEFT,2);for(let i=0;i<310;i++)R(g,i%2?'#969da5':'#80878f',-LEFT+N(i,9)*(TW+LEFT),319+N(9,i)*42,2,1);for(let i=-48;i<TW;i+=24)R(g,'#f0e6c0',i+6,341,12,2);for(let i=0;i<6;i++)R(g,'#f4f0e0',244+i*6,320,3,42);R(g,'#b9b2a4',-LEFT,364,TW+LEFT,5);
 // below the road: flowers, then a path down to the market yard. The yard is worn earth in the grass
 for(let i=0;i<44;i++){const x=-LEFT+4+N(i,83)*(406+LEFT),y=372+N(83,i)*10;if(x>232&&x<290)continue;bulak(x,y,i);}
 dirt(6,474,404,56);gilid(6,474,404,56,DT,11);dirt(238,368,46,112);for(let j=372;j<470;j+=3)for(const[xx,s]of[[238,1],[283,-1]]){const n=N(xx,j);if(n<.3)R(g,G1,xx-(s<0&&n<.1?1:0),j,n<.1?2:1,3);else if(n>.72)R(g,DT,xx-s*(n>.9?2:1),j,n>.9?2:1,3);}
 for(let i=0;i<26;i++)damo(10+N(i,71)*392,478+N(71,i)*48);for(let i=0;i<22;i++)bulak(292+N(i,97)*50,384+N(97,i)*50,i);for(let i=0;i<14;i++)bulak(200+N(i,99)*30,392+N(99,i)*60,i);
 // down to the old court and the sea
 dirt(232,524,50,58);for(let j=532;j<578;j+=3)for(const[xx,s]of[[232,1],[281,-1]]){const n=N(xx,j);if(n<.3)R(g,G1,xx-(s<0&&n<.1?1:0),j,n<.1?2:1,3);else if(n>.72)R(g,DT,xx-s*(n>.9?2:1),j,n>.9?2:1,3);}
 dirt(30,564,136,88);gilid(30,564,136,88,DT,17);dirt(60,526,40,42);
 R(g,SD,176,586,240,86);gilid(176,586,240,86,SD,19);for(let i=0;i<16;i++)damo(182+N(i,91)*224,587+N(91,i)*5);
 for(let x=176;x<TW;x++){const y=597+Math.round(Math.sin(x/9)*2+Math.max(0,14-(x-176)*.8));R(g,'#e8f8fb',x,y-1,1,1);R(g,'#4fb3d6',x,y,1,TH-y);}for(let i=0;i<90;i++)R(g,i%2?'#7fcbe4':'#3fa0c6',194+N(i,4)*214,607+N(4,i)*60,6,1);
 R(g,'#6e4526',320,566,32,76);for(let y=566;y<642;y+=5){R(g,'#c79a5a',320,y,32,4);R(g,'#dfb877',320,y,32,1);}for(const y of[590,616,638])for(const x of[318,351])R(g,'#5a3419',x,y,3,8);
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
const KARP_HARAP=()=>art('karph',()=>mk(76,24,g=>{R(g,'#c98d52',4,4,68,20);for(let i=0;i<68;i+=8)R(g,'#a86f3a',4+i,6,1,18);R(g,'#e8c586',2,1,72,4);for(let i=0;i<5;i++)R(g,'#f6e6c4',44+i*3,0,2,1);R(g,'#8a5a35',3,20,70,3);R(g,'#5a3419',3,23,70,1);}));
// your own place to eat, at the foot of the market: posts and a half roof while Mang Isko builds, then the counter and its sign
const KAINAN=(bukas,ngalan)=>art('kainan'+(bukas?ngalan:''),()=>mk(96,60,g=>{for(const x of[4,46,89])R(g,'#8a5a35',x,16,3,42);
 if(!bukas){R(g,'#b5763a',4,16,88,3);roof(g,2,4,48,12,['#c98a4a','#965d2b','#e8b06a']);for(let j=0;j<3;j++)R(g,'#b98a54',14+j*3,50-j*4,40,3);R(g,'#8a8f98',68,50,18,8);R(g,'#b3b9c0',71,46,12,5);return;}
 roof(g,0,2,96,18,['#b8452f','#8f3527','#d9654c']);R(g,'#fff6df',22,22,52,9);letters(g,R,'#23407a',ngalan.toUpperCase(),48-(ngalan.length*4-1>>1),24);
 R(g,'#5a3a24',8,32,80,12);R(g,'#c98a4a',4,44,88,4);R(g,'#e8b06a',4,44,88,1);R(g,'#965d2b',6,48,84,10);for(let x=12;x<90;x+=8)R(g,'#7a4a22',x,48,1,10);
 for(const x of[16,40,64]){O(g,'#8a8f98',x+7,42,7,3);O(g,'#c9d1d6',x+7,40,6,2);R(g,'#5a6068',x+6,36,2,2);}}));
// ---- version 91: places the town gains late in the game
const SILUNGAN=()=>art('silungan',()=>mk(52,38,g=>{for(const x of[5,44])R(g,'#6e4526',x,12,3,25);R(g,'#8a5a35',8,14,36,1);roof(g,0,0,52,13,['#3f8f6a','#2f7355','#5bb089']);R(g,'#f6e6c4',17,15,18,6);letters(g,R,'#23407a','PARA',18,16);R(g,'#c98d52',9,27,34,4);R(g,'#a86f3a',9,31,34,1);for(const x of[11,38])R(g,'#8a5a35',x,32,3,5);R(g,'#b5763a',9,21,34,2);}));
const SORBETES=()=>art('sorbetes',()=>mk(32,34,g=>{R(g,'#8a5a35',15,6,2,14);for(let i=0;i<6;i++)R(g,['#e85d4a','#ffd257','#4a9ad0','#e85d4a','#ffd257','#4a9ad0'][i],1+i*5,2+(i===0||i===5?2:i===1||i===4?1:0),5,5-(i===0||i===5?2:i===1||i===4?1:0));R(g,'#f6f1e2',1,7,30,1);
 R(g,'#fff6cf',4,18,24,10);R(g,'#e85d4a',4,18,24,2);R(g,'#4a9ad0',4,26,24,2);R(g,'#ffd257',7,21,5,4);R(g,'#b784d8',14,21,5,4);R(g,'#7a4a2a',21,21,5,4);for(const x of[9,16,23]){R(g,'#c8cdd0',x-1,15,3,3);R(g,'#9aa6ac',x,13,1,2);}
 for(const x of[8,24]){O(g,'#3a2a22',x,30,3);O(g,'#c8cdd0',x,30,1);}R(g,'#8a5a35',28,22,4,1);}));
const AKLATAN=()=>art('aklatan',()=>mk(58,56,g=>{R(g,'#f3e2b8',4,20,50,36);R(g,'#d9c08a',4,50,50,6);roof(g,0,2,58,19,['#3b6ea8','#2c5686','#6a9bd0']);R(g,'#fff6cf',13,23,32,8);letters(g,R,'#23407a','AKLATAN',15,24);
 R(g,'#7a5a3a',24,35,11,21);R(g,'#a86f3a',25,36,9,20);R(g,'#ffd257',32,46,1,2);for(const x of[8,39]){R(g,'#7a5a3a',x,34,12,13);R(g,'#8fd3ee',x+1,35,10,11);for(let j=0;j<3;j++)for(let i=0;i<4;i++)R(g,['#d0392e','#3f8f6a','#ffd257','#b784d8'][(i+j)%4],x+2+i*2,37+j*3,1,2);R(g,'#7a5a3a',x+1,39+0,10,0);}
 R(g,'#b9b2a4',22,54,15,2);}));
// version 152: a hand-painted board on a sawhorse, the pail of paint under it
const INAAYOS_KARATULA=()=>art('inaayos',()=>mk(33,20,g=>{for(const x of[4,27]){R(g,'#8a5a35',x,14,2,6);R(g,'#8a5a35',x-2,18,6,1);}
 R(g,'#c98d52',1,1,31,15);R(g,'#f6e6c4',2,2,29,13);letters(g,R,'#23407a','INAAYOS',3,3);letters(g,R,'#a8442f','PA',13,9);
 R(g,'#8a8f98',14,16,5,3);R(g,'#c9d1d6',14,16,5,1);R(g,'#a8442f',16,17,1,1);}));
// ---- version 154: Flores de Mayo and Bagong Taon
const PUTI={shirt:'#fbfbf6',trim:'#cfd8dc',pants:'#f4f4ee'};
const BATANG_PUTI=[['f0','#1f1512','#c98a58',1],['f1','#2a1a16','#a8703f',0],['f2','#3a2218','#e0a070',1],['f3','#1f1512','#c98a58',0]].map(([id,hair,skin,skirt],i)=>({id,...PUTI,hair,skin,skirt,bun:i===2?1:0}));
const bulaklak=(g,x,y,c)=>{R(g,c,x-1,y,3,1);R(g,c,x,y-1,1,3);R(g,'#ffd257',x,y,1,1);};
const KULAY_B=['#f26a8d','#fffdf5','#ffb13b','#d95cc0','#ef5b4c'];
// a child in white with a little bunch of flowers
const ALAYBATA=i=>art('alay'+i,()=>mk(26,34,g=>{g.drawImage(person(BATANG_PUTI[i],'d'),0,0);R(g,'#4f9a3a',11,25,4,5);for(const[x,y,c]of[[11,23,0],[14,23,2],[13,21,3]])bulaklak(g,x,y,KULAY_B[c]);R(g,BATANG_PUTI[i].skin,10,27,2,2);R(g,BATANG_PUTI[i].skin,14,27,2,2);}));
// Reyna Elena: a long white gown, a gold sash and crown, and the small cross she carries
const REYNA=()=>art('reyna',()=>mk(26,34,g=>{g.drawImage(person({id:'reyna',shirt:'#fbfbf6',trim:'#f3c23a',pants:'#fbfbf6',skirt:1,hair:'#1f1512',skin:'#d4966a'},'d'),0,0);
 R(g,'#fbfbf6',6,28,14,3);R(g,'#dfe6ea',6,30,14,1);R(g,'#c98a1f',8,6,10,2);R(g,'#f3c23a',8,4,10,2);for(const x of[8,12,17])R(g,'#f3c23a',x,2,1,2);R(g,'#e5503f',12,4,2,1);
 R(g,'#8a5a35',20,14,2,14);R(g,'#8a5a35',18,17,6,2);R(g,'#d4966a',19,24,3,2);}));
// the escort in a barong
const KONSORTE=()=>art('konsorte',()=>mk(26,34,g=>{g.drawImage(person({id:'konsorte',shirt:'#f6f1e2',trim:'#d9cfa8',pants:'#2b2b33',hair:'#1f1512',skin:'#c98a58'},'d'),0,0);}));
// the arch of flowers she walks under
const ARKO=()=>art('arko',()=>mk(64,52,g=>{for(const x of[3,58]){R(g,'#e9e4d0',x,20,3,31);R(g,'#b9b2a4',x+2,20,1,31);R(g,'#8a5a35',x-2,50,7,2);for(let y=23;y<48;y+=6){O(g,'#4f9a3a',x+1,y,2,2);bulaklak(g,x+(y%12?0:2),y,KULAY_B[(y/6|0)%5]);}}
 for(let i=0;i<=26;i++){const a=Math.PI*(1-i/26),x=32+Math.cos(a)*28,y=21-Math.sin(a)*16;O(g,'#3f8f3a',x,y,3,3);}
 for(let i=0;i<=17;i++){const a=Math.PI*(1-i/17),x=32+Math.cos(a)*28,y=21-Math.sin(a)*16;O(g,KULAY_B[i%5],x,y,2,2);R(g,'#ffd257',x,y,1,1);}}));
// two little vases of flowers beside the church door
const PLORERA=()=>art('plorera',()=>mk(18,16,g=>{for(const x of[1,10]){R(g,'#7fa9c9',x+1,9,5,6);R(g,'#5a86a8',x+1,14,5,1);R(g,'#4f9a3a',x+2,5,3,4);for(const[a,b,c]of[[1,4,0],[5,4,1],[3,2,2]])bulaklak(g,x+a,b+1,KULAY_B[(c+(x>5?2:0))%5]);}}));
// round fruits for the New Year
const BILOG=['#f28c28','#e0402f','#f2cf3a','#8fc43a','#7a3f8f','#f2a23a'];
const prutas=(g,x,y,i)=>{O(g,'#2b1a12',x,y,3,3);O(g,BILOG[i%6],x,y,2,2);R(g,'#fff6df',x-1,y-1,1,1);};
const PRUTAS=()=>art('prutas',()=>mk(46,13,g=>{for(let i=0;i<7;i++)prutas(g,4+i*6+(i>3?0:0),8,i);for(let i=0;i<5;i++)prutas(g,10+i*6,4,i+3);R(g,'#8a5a35',1,11,44,1);}));
// the banner, and under it the Media Noche table: twelve round fruits, pancit and biko
const MEDYANOCHE=()=>art('medyanoche',()=>mk(56,52,g=>{for(const x of[2,52]){R(g,'#7fae3f',x,4,2,47);R(g,'#4f7d2a',x,18,2,1);R(g,'#4f7d2a',x,34,2,1);}
 R(g,'#a8442f',1,1,54,19);R(g,'#c8402f',2,2,52,17);letters(g,R,'#ffe27a','MANIGONG',13,4);letters(g,R,'#fff6df','BAGONG TAON',7,12);
 R(g,'#8a5a35',9,42,3,9);R(g,'#8a5a35',44,42,3,9);R(g,'#f6f1e2',6,34,44,9);R(g,'#c8402f',6,41,44,2);
 for(let i=0;i<6;i++){prutas(g,11+i*7,29,i);prutas(g,11+i*7,35,i+2);}}));
// a child blowing a torotot: a small paper horn. The child stands in the middle of the picture, whichever way they face
const TOROTOT=(i,kanan)=>art('torotot'+i+(kanan?1:0),()=>mk(40,34,g=>{const o=WHO[['bata0','dalaga1','bata1','dalaga0'][i]],c=['#e0402f','#3f8fd0','#8fc43a','#d95cc0'][i];g.save();if(!kanan){g.translate(40,0);g.scale(-1,1);}
 g.drawImage(person(o,'r'),7,0);for(let j=0;j<8;j++){const h=j/3|0;R(g,j%4<2?c:'#ffd257',28+j,18-h,1,h*2+1);}R(g,o.skin||'#e0a070',27,18,2,2);g.restore();}));
const PRUTASITO=()=>art('prutasito',()=>mk(30,11,g=>{for(const y of[3,7])for(let i=0;i<6;i++){const x=4+i*4+(y<5?1:0);O(g,'#2b1a12',x,y,2,2);O(g,BILOG[(i+(y<5?3:0))%6],x,y,1,1);R(g,'#fff6df',x,y-1,1,1);}R(g,'#8a5a35',1,10,28,1);}));
export{PRUTASITO,ALAYBATA,REYNA,KONSORTE,ARKO,PLORERA,PRUTAS,MEDYANOCHE,TOROTOT};
export{INAAYOS_KARATULA,SILUNGAN,SORBETES,AKLATAN,KAINAN,KARPINTERYA,KARP_HARAP,JEEP,SIMBAHAN,PANADERYA,ESKWELA,BAKURAN,WATAWAT,KLASE,UPUAN,LAMESA,HEALTH,TABING,MERKADO,MESA,PUWESTO,RIZAL,ILAW,BANGKO,BANGKA,GROUND,TOP,LEFT,ride};
