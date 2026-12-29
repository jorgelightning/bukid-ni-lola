// Pictures for the things to hope for: what you build, the jars, the kalendaryo, the story scenes and the photos.
import*as A from'./art.js';
import{HAY}from'./hayop.js';
import*as B from'./bayan.js';
import{KULAY}from'./pangarap.js';
const{R,O,L,N,mk,art,person,WHO}=A;
const put=(g,c,x,y)=>g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));
const heart=(g,x,y,c='#e5503f')=>{R(g,c,x-3,y,3,3);R(g,c,x+1,y,3,3);R(g,c,x-2,y+3,5,1);R(g,c,x-1,y+4,3,1);};
export const usok=(g,x,y,T)=>{for(let i=0;i<3;i++){const q=(T*.5+i/3)%1;R(g,`rgba(255,253,245,${((1-q)*.75).toFixed(2)})`,x-4+i*4+Math.sin(T*3+i)*1.5,y-q*15,2+q*2|0,2+q*2|0);}};
// ---- on the farm
export const KUSINA=()=>art('kus',()=>mk(44,44,g=>{for(const x of[4,37])R(g,'#6e4526',x,16,3,27);for(let i=0;i<12;i++){const w=20+i*2;R(g,i%3?'#b98955':'#8f6436',22-w/2,5+i,w,1);}R(g,'#8a8f98',9,31,26,11);R(g,'#b3b9c0',9,29,26,4);for(const x of[12,24]){R(g,'#2b1a12',x,35,8,7);R(g,'#e5503f',x+2,38,4,3);R(g,'#ffc857',x+3,39,2,2);}O(g,'#2b1a12',16,26,5,3);R(g,'#5a5f68',25,25,8,4);R(g,'#8a8f98',33,26,4,1);}));
// a construction site (version 69): posts, planks, a lumber pile and a sign. bukas: the middle stays open (in front of the house)
const TITIK={G:['111','100','101','101','111'],A:['010','101','111','101','101'],W:['101','101','101','111','101']};
export const GAWAAN=(w,h,bukas)=>art('gawaan'+w+h+(bukas?1:0),()=>mk(w,h,g=>{
 const posts=bukas?[1,22,w-25,w-4]:[1,w-4],gilid=bukas?[[1,24],[w-25,24]]:[[1,w-2]];
 if(!bukas)R(g,'#b08a5a',3,h-6,w-6,5);
 for(const x of posts){R(g,'#8a5a35',x,4,3,h-5);R(g,'#c98f55',x,4,1,h-5);}
 for(const[x,n]of gilid){for(const y of[7,h/2|0]){R(g,'#d9a866',x,y,n,3);R(g,'#8f6436',x,y+3,n,1);}for(let i=0;i<n;i++)R(g,'#6e4526',x+i,10+Math.round(i/n*((h/2|0)-11)),1,1);}
 for(let i=0;i<3;i++){R(g,'#d9a866',4+i,h-4-i*3,17,2);R(g,'#8f6436',4+i,h-2-i*3,17,1);R(g,'#f0cf94',20+i,h-4-i*3,1,2);}
 const sx=w-24;R(g,'#6e4526',sx+4,h-6,2,6);R(g,'#6e4526',sx+15,h-6,2,6);R(g,'#2b1a12',sx,h-16,21,11);R(g,'#ffd257',sx+1,h-15,19,9);
 [...'GAWA'].forEach((c,i)=>TITIK[c].forEach((r,y)=>[...r].forEach((b,x)=>{if(b==='1')R(g,'#2b1a12',sx+3+i*4+x,h-13+y,1,1);})));}));
// the tindahan by the house (version 52): striped awning, a shelf with up to 3 dishes, and the coin tin when it has money
export const TINDAHAN=(l,tin,lola)=>art('tnd'+l.join()+(tin?1:0)+(lola?'L':''),()=>mk(36,40,g=>{for(const x of[2,31])R(g,'#6e4526',x,10,3,29);R(g,'#5a3a24',5,12,26,14);R(g,'#7a4c2e',5,12,26,2);
 for(let j=0;j<8;j++)for(let i=0;i<6;i++)R(g,i%2?'#fff1d8':'#e5503f',1+i*6-(j<2?0:0),2+j,6,1);R(g,'#b8392c',1,10,36,1);for(let i=0;i<6;i++)O(g,i%2?'#fff1d8':'#e5503f',4+i*6,11,3,1);
 R(g,'#c98a4a',3,26,30,3);R(g,'#e8b06a',3,26,30,1);R(g,'#965d2b',4,29,28,9);for(let x=8;x<32;x+=6)R(g,'#7a4a22',x,29,1,9);
 g.imageSmoothingEnabled=false;const w=l.length>3;
 // Lola at the window, behind the counter: then the plates sit lower, in front of her
 if(lola){const p=A.person(A.WHO.lola,'d');g.drawImage(p,0,3,p.width,15,18-(p.width>>1),11,p.width,15);R(g,'#c98a4a',3,26,30,3);R(g,'#e8b06a',3,26,30,1);}
 l.forEach((k,i)=>{if(k)g.drawImage(A.plate(k),w?4+i*5:5+i*9,lola?23:w?(i%2?19:17):17,w?9:10,w||lola?5:8);});
 if(tin){R(g,'#8f9aa1',26,30,6,7);R(g,'#c9d1d6',26,30,6,2);R(g,'#ffd257',27,28,4,2);R(g,'#f2a33a',28,28,2,1);}}));
export const BALON=()=>art('balon',()=>mk(30,40,g=>{R(g,'#8a5a35',4,8,3,24);R(g,'#8a5a35',23,8,3,24);for(let i=0;i<7;i++)R(g,i%2?'#b5763a':'#965d2b',2+i,7-i,26-i*2,1);R(g,'#6e4526',5,14,20,2);R(g,'#f4e2c0',14,15,1,8);R(g,'#8a5a35',12,22,6,5);O(g,'#8a8f98',15,32,11,5);O(g,'#3f8fd0',15,30,8,3);for(let i=0;i<5;i++)R(g,'#b3b9c0',6+i*4,33+(i%2),3,2);}));
// the plant house stands over 4 by 2 beds
export const PUNLAAN=()=>art('punlaan',()=>mk(74,54,g=>{for(const x of[2,36,69])R(g,'#8a5a35',x,14,3,39);R(g,'#b5763a',2,14,70,2);for(let j=0;j<13;j++)R(g,j%4?'rgba(246,252,255,.9)':'#cfe3ea',4+(12-j)*.8,2+j,66-(12-j)*1.6,1);for(let x=10;x<70;x+=13)R(g,'#a9c5cf',x,2,1,13);R(g,'#8a5a35',2,50,70,2);}));
export const // version 140: the stone house is one picture: the hut without its stilts and stairs, standing on the stone floor (before, the floor was drawn under the hut and the stilts and stairs lay over the stone wall)
BAHAY2=()=>art('bahay2',()=>mk(104,110,g=>{
 // the roof: clay tiles, a ridge on top, a chimney
 R(g,'#8f9aa1',70,2,9,12);R(g,'#6f7a81',70,2,9,3);R(g,'#b3b9c0',71,5,2,8);
 for(let j=0;j<38;j++){const w=40+j*1.6|0,x=52-w/2;R(g,j%6===5?'#8f3423':j%6===0?'#e07a55':j%6<3?'#c9553a':'#b5452e',x,6+j,w,1);}
 for(let j=0;j<6;j++)for(let i=0;i<20;i++){const w=40+(j*6+5)*1.6,x=52-w/2+i*6+(j%2)*3;if(x<52+w/2-2)R(g,'#8f3423',x,7+j*6,1,4);}
 R(g,'#8f3423',30,3,44,4);R(g,'#e07a55',31,3,42,1);R(g,'#7a2c1e',2,44,100,2);R(g,'#c9553a',1,42,102,2);
 // the upper floor: stone, three windows with shutters and flower boxes
 R(g,'#ddd5c3',16,46,72,31);for(let j=0;j<31;j+=5)for(let i=0;i<72;i+=10){const x=16+i+(j%10?5:0);if(x<87)R(g,(i/10+j/5)%2?'#cfc6b2':'#e8e1d1',x,46+j,Math.min(9,88-x),4);}R(g,'#a89c84',16,46,2,31);R(g,'#a89c84',86,46,2,31);
 for(const x of[21,44,67]){R(g,'#5a3419',x,51,16,16);R(g,'#8fd3ee',x+2,53,12,12);R(g,'#bfe9f7',x+3,54,4,4);R(g,'#5a3419',x+7,53,2,12);R(g,'#2f6f7c',x-3,52,3,14);R(g,'#2f6f7c',x+16,52,3,14);R(g,'#b5763a',x-2,67,20,3);for(let i=0;i<4;i++){R(g,'#4fae3f',x+1+i*4,66,2,1);R(g,i%2?'#f08ab0':'#ffd257',x+1+i*4,64,2,2);}}
 // a stone band between the floors, then the ground floor
 R(g,'#cfc6b2',16,79,72,30);for(let j=0;j<30;j+=6)for(let i=0;i<72;i+=12){const x=16+i+(j%12?4:0);R(g,(i/12+j/6)%2?'#bdb29a':'#ddd5c3',x,79+j,Math.min(11,88-x),5);}R(g,'#a89c84',16,79,2,30);R(g,'#a89c84',86,79,2,30);
 for(const x of[22,68]){R(g,'#5a3419',x,85,14,14);R(g,'#8fd3ee',x+2,87,10,10);R(g,'#5a3419',x+6,87,2,10);}R(g,'#5a3419',43,84,18,25);R(g,'#7a4a26',45,86,6,23);R(g,'#7a4a26',53,86,6,23);R(g,'#f2cf6a',55,97,2,2);R(g,'#a89c84',15,76,74,3);R(g,'#c9c0aa',15,76,74,1);})),
BATO=()=>art('bato1',()=>mk(88,32,g=>{R(g,'#cfc6b2',2,2,84,29);for(let j=0;j<29;j+=6)for(let i=0;i<84;i+=12){const x=2+i+(j%12?4:0);R(g,(i/12+j/6)%2?'#bdb29a':'#ddd5c3',x,2+j,Math.min(11,86-x),5);}for(const x of[11,63]){R(g,'#5a3419',x,8,14,14);R(g,'#8fd3ee',x+2,10,10,10);R(g,'#5a3419',x+6,10,2,10);}R(g,'#5a3419',36,7,16,24);R(g,'#7a4a26',38,9,6,22);R(g,'#7a4a26',45,9,5,22);R(g,'#f2cf6a',47,20,2,2);}));
const LAMAN={atsara:'#f2b93f',maalat:'#d8574b',daing:'#c98a3e',sukaniyog:'#eef6fa'};
// one jar. q = {r, n} or null
export const BANGA1=q=>art('bn'+(q?q.r+(q.n<1):''),()=>mk(26,30,g=>{O(g,'#a4552c',13,18,10,10);O(g,'#c4703c',11,16,7,7);R(g,'#8a4320',8,5,11,5);R(g,'#c4703c',7,3,13,3);if(q){R(g,LAMAN[q.r],8,13,10,8);R(g,'#fffdf5',9,13,3,1);if(q.n<1){R(g,'#fffdf5',7,1,13,3);R(g,'#e5503f',12,0,3,2);}}R(g,'#8a4320',6,27,15,2);}));
export const SALANSAN=l=>art('sl'+l.map(q=>q?q.r+(q.n<1):'-').join(),()=>mk(36,24,g=>{R(g,'#b5763a',1,17,34,3);R(g,'#6e4526',3,20,3,3);R(g,'#6e4526',30,20,3,3);g.imageSmoothingEnabled=false;for(let i=0;i<3;i++)g.drawImage(BANGA1(l[i]||null),1+i*11,3,12,14);}));
// what you make with the children. c = three colors
const K=i=>KULAY[i][0];
export const LIKHANG=(k,c)=>art('lk'+k+c.join(),()=>k==='parol'?mk(26,34,g=>{L(g,'#5a3419',13,0,13,5);for(let i=0;i<5;i++){const a=-1.5708+i*1.2566,b=a+.6283,d=a-.6283;for(let q=0;q<11;q++){const x=13+Math.cos(a)*q,y=14+Math.sin(a)*q,w=(11-q)*.42;R(g,K(c[0]),x-w,y-w,w*2+1,w*2+1);}L(g,'rgba(255,255,255,.45)',13,14,13+Math.cos(a)*9,14+Math.sin(a)*9,1);}O(g,K(c[1]),13,14,4);O(g,'rgba(255,255,255,.6)',12,13,1);for(const x of[8,17]){R(g,K(c[2]),x,23,2,9);R(g,K(c[2]),x-1,26,4,1);R(g,K(c[2]),x-1,30,4,1);}})
 :k==='saranggola'?mk(26,40,g=>{for(let j=0;j<22;j++){const w=j<8?j*1.3:10.4-(j-8)*.75;R(g,K(c[0]),13-w,1+j,w*2+1,1);}R(g,K(c[1]),12,1,2,22);R(g,K(c[1]),4,8,19,2);for(let i=0;i<4;i++){R(g,K(c[2]),11+(i%2)*3,25+i*4,4,2);R(g,'#5a3419',13,23+i*4,1,4);}})
 :mk(34,26,g=>{for(let j=0;j<9;j++)R(g,j===3||j===4?K(c[1]):K(c[0]),2+j,15+j,30-j*2,1);for(let j=0;j<11;j++)R(g,K(c[0]),17-j*.8,5+j,j*1.6+1,1);R(g,'#5a3419',17,1,1,5);R(g,K(c[2]),18,1,7,4);}));
// ---- in the town
export const HALAMANAN=()=>art('halamanan',()=>mk(48,50,g=>{R(g,'#7a4c2a',2,8,44,40);for(let r=0;r<3;r++){R(g,'#a06d40',3,10+r*13,42,11);R(g,'#c08a58',3,11+r*13,42,2);}for(let r=0;r<3;r++)for(let i=0;i<3;i++)g.drawImage(A.cropArt(['kangkong','talong','kamatis'][r],3),2+i*14,-4+r*13,15,24);}));
export const KORT=()=>art('kort',()=>mk(136,88,g=>{R(g,'#b7ab9a',0,0,136,88);for(let i=0;i<160;i++)R(g,i%2?'#ada18f':'#c3b8a8',N(i,3)*134,N(3,i)*86,2,1);const w='#fffdf5';R(g,w,3,3,130,1);R(g,w,3,84,130,1);R(g,w,3,3,1,82);R(g,w,132,3,1,82);R(g,w,68,3,1,82);R(g,'#d8574b',4,28,30,34);R(g,w,4,28,30,1);R(g,w,4,61,30,1);R(g,w,34,28,1,34);for(let i=0;i<40;i++){const a=i/40*6.283;R(g,w,68+Math.cos(a)*13,44+Math.sin(a)*13,1,1);if(Math.cos(a)>0)R(g,w,34+Math.cos(a)*12,45+Math.sin(a)*12,1,1);}},null));
export const RING=()=>art('ring',()=>mk(34,52,g=>{R(g,'#5a6068',8,10,3,41);R(g,'#5a6068',4,49,11,2);R(g,'#fffdf5',6,3,12,17);R(g,'#e5503f',8,9,8,1);R(g,'#e5503f',8,15,8,1);R(g,'#e5503f',8,9,1,7);R(g,'#e5503f',15,9,1,7);R(g,'#e0782a',17,17,13,2);for(let i=0;i<4;i++){L(g,'#fffdf5',18+i*3,19,19+i*2.4,26,1);}}));
export const POSTE=()=>art('poste',()=>mk(16,50,g=>{R(g,'#5a6068',7,9,3,40);R(g,'#3d4a52',2,3,12,6);R(g,'#fff6cf',3,5,4,3);R(g,'#fff6cf',9,5,4,3);R(g,'#3d4a52',5,47,7,2);}));
// ---- kalendaryo pictures
const TALA=c=>g=>{for(let i=0;i<5;i++){const a=-1.5708+i*1.2566;L(g,c,9,9,9+Math.cos(a)*7,9+Math.sin(a)*7,2);}};
const PIX={
lutuan:g=>{R(g,'#c8402f',2,1,14,16);R(g,'#8a2418',2,1,3,16);R(g,'#fffdf5',5,15,11,1);R(g,'#ffd257',7,7,7,4);R(g,'#ffd257',6,7,9,1);R(g,'#ffd257',8,5,5,1);R(g,'#ffd257',10,4,1,1);},
petsa:g=>{R(g,'#fffdf5',2,3,14,14);R(g,'#d8432f',2,3,14,4);R(g,'#5a3419',5,1,2,4);R(g,'#5a3419',11,1,2,4);for(let i=0;i<8;i++)R(g,i===5?'#d8432f':'#b98955',4+i%4*3,9+(i>>2)*4,2,2);},
laro:g=>{R(g,'#a8632c',1,4,16,11);R(g,'#c98445',1,4,16,2);for(let i=0;i<8;i++){R(g,'#5a3419',3+i%4*3,7+(i>>2)*4,2,3);if(i%3)R(g,'#fff3d6',3+i%4*3,8+(i>>2)*4,2,1);}},
ayos:g=>{O(g,'#8f9aa5',9,9,6);for(const[x,y]of[[8,1],[8,15],[1,8],[15,8],[3,3],[13,3],[3,13],[13,13]])R(g,'#8f9aa5',x,y,2,2);O(g,'#c3ccd3',9,8,4);O(g,'#4a3a30',9,9,2);},
puso:g=>{for(const x of[6,12])O(g,'#e5503f',x,6,3,3);for(let i=0;i<7;i++)R(g,'#e5503f',3+i,8+i,12-i*2,1);R(g,'#f7a79c',5,5,2,2);},
aklatan:g=>{R(g,'#4a2c17',2,1,14,16);R(g,'#4f9a3a',3,2,12,14);R(g,'#2f6b25',3,2,2,14);R(g,'#fffdf5',5,14,9,1);R(g,'#8fd06a',6,3,8,1);O(g,'#e5503f',10,9,3,3);R(g,'#2f6b25',9,5,3,1);R(g,'#ffb3a6',8,8,1,1);},
aklat:g=>{R(g,'#3f8fd0',3,2,12,14);R(g,'#fffdf5',5,4,8,4);R(g,'#23407a',3,2,2,14);R(g,'#fffdf5',5,14,9,1);},
toga:g=>{for(let i=0;i<4;i++)R(g,'#23407a',9-(i+1)*2,3+i,(i+1)*4,1);for(let i=0;i<4;i++)R(g,'#23407a',1+i*2,7+i,16-i*4,1);R(g,'#2f5aa0',5,9,8,4);R(g,'#ffd257',14,7,1,6);R(g,'#ffd257',13,12,3,3);},
kandila:g=>{R(g,'#fffaf0',7,7,4,8);R(g,'#ffd257',8,2,2,5);R(g,'#e5503f',8,4,2,2);R(g,'#b98955',4,15,10,2);},
cake:g=>{R(g,'#e9b8c8',3,8,12,7);R(g,'#fffdf5',3,8,12,3);R(g,'#d8574b',8,3,2,5);R(g,'#ffd257',8,1,2,2);},
flag:g=>{L(g,'#5a3419',0,3,17,5);for(let i=0;i<4;i++){const c=['#e5503f','#ffd257','#3f8fd0','#5cb83f'][i];R(g,c,1+i*4,5,3,3);R(g,c,2+i*4,8,1,2);}O(g,'#ffd257',9,14,3,2);},
parol:g=>{TALA('#ffd257')(g);O(g,'#e5503f',9,9,3);R(g,'#5cb83f',5,14,1,3);R(g,'#5cb83f',12,14,1,3);},
saranggola:g=>{for(let j=0;j<11;j++){const w=j<4?j*1.4:5.6-(j-4)*.8;R(g,'#3f8fd0',9-w,1+j,w*2+1,1);}R(g,'#ffd257',4,5,11,1);R(g,'#e5503f',8,12,3,2);R(g,'#e5503f',10,15,3,2);},
bangka:g=>{for(let j=0;j<5;j++)R(g,'#fffdf5',2+j,10+j,14-j*2,1);for(let j=0;j<7;j++)R(g,'#fffdf5',9-j*.7,3+j,j*1.4+1,1);R(g,'#3f8fd0',1,15,16,2);},
ulan:g=>{O(g,'#8fa3b0',9,6,6,4);O(g,'#d5dfe5',9,5,5,3);for(let i=0;i<4;i++)R(g,'#3f8fd0',4+i*3,12+i%2*2,1,3);},
bag:g=>{R(g,'#c99a5c',3,6,12,10);R(g,'#8a5a35',3,6,12,2);L(g,'#8a5a35',5,6,6,2);L(g,'#8a5a35',12,6,11,2);R(g,'#8a5a35',6,2,6,1);R(g,'#5cb83f',5,3,3,4);R(g,'#e5402f',10,4,3,3);},
bola:g=>{O(g,'#e0782a',9,9,7);R(g,'#5a3419',9,2,1,15);R(g,'#5a3419',2,9,15,1);for(let i=-5;i<6;i++){R(g,'#5a3419',5-Math.abs(i)*.4,9+i,1,1);R(g,'#5a3419',13+Math.abs(i)*.4,9+i,1,1);}},
kampana:g=>{O(g,'#4a2c17',9,8,6,6);R(g,'#4a2c17',3,8,12,6);R(g,'#4a2c17',1,13,16,2);O(g,'#e0a526',9,8,5,5);R(g,'#e0a526',4,8,10,5);R(g,'#ffe08a',6,5,2,6);R(g,'#4a2c17',8,1,2,2);R(g,'#4a2c17',7,15,4,2);},
araw:g=>{O(g,'#ffd257',9,9,4);for(let i=0;i<8;i++){const a=i*.785;R(g,'#e0913a',9+Math.cos(a)*7-.5,9+Math.sin(a)*7-.5,2,2);}},
// version 145: the cloth bundle Lola packs, tied at the top
pabaon:g=>{O(g,'#4a2c17',9,12,7,5);R(g,'#4a2c17',7,4,5,5);R(g,'#4a2c17',3,3,4,4);R(g,'#4a2c17',11,3,4,4);R(g,'#4a2c17',6,5,2,3);R(g,'#4a2c17',10,5,2,3);O(g,'#d8483a',9,12,6,4);R(g,'#d8483a',8,5,3,4);R(g,'#e9705f',4,4,2,2);R(g,'#d8483a',6,5,1,2);R(g,'#e9705f',12,4,2,2);R(g,'#d8483a',11,5,1,2);R(g,'#a52c22',8,7,3,1);R(g,'#a52c22',9,9,1,3);R(g,'#a52c22',6,9,1,2);R(g,'#a52c22',12,9,1,2);R(g,'#e9705f',4,11,2,1);R(g,'#a52c22',11,15,3,1);for(const[x,y]of[[5,13],[7,11],[8,14],[11,12],[13,13],[10,10]])R(g,'#fff3d6',x,y,1,1);},
larawan:g=>{R(g,'#fffdf5',2,2,14,14);R(g,'#8fd3ee',4,4,10,7);R(g,'#5cb83f',4,9,10,2);O(g,'#e5503f',9,8,2);},
piso:g=>{O(g,'#b98535',9,9,7);O(g,'#ffd257',9,9,5);R(g,'#8a5a1a',7,5,1,8);R(g,'#8a5a1a',8,5,3,1);R(g,'#8a5a1a',11,6,1,2);R(g,'#8a5a1a',8,8,3,1);R(g,'#8a5a1a',5,7,8,1);}};
Object.assign(PIX,{bulaklak:g=>{R(g,'#4f9a3a',8,10,2,7);R(g,'#4f9a3a',4,12,4,2);R(g,'#4f9a3a',10,12,4,2);for(const[x,y]of[[9,3],[4,7],[14,7],[6,12],[12,12]])O(g,'#f26a8d',x,y>10?y-1:y,3,3);O(g,'#ffd257',9,8,2,2);},torotot:g=>{for(let j=0;j<11;j++){const h=1+j*.45|0;R(g,j%4<2?'#e0402f':'#ffd257',3+j,10-h,1,h*2+1);}R(g,'#8a5a35',1,9,2,3);for(const[x,y]of[[15,3],[16,9],[15,15]])R(g,'#2b1a12',x-1,y,3,1);}});
export const tanda=k=>k.startsWith('mukha:')?A.FACE(k.slice(6)):k.startsWith('hayop:')?HAY[k.slice(6)](0):k==='banga'?BANGA1({r:'atsara',n:0}):k==='weed'?A.OBJ('weed'):k==='tubig'?A.icon('regadera'):PIX[k]?art('tn'+k,()=>mk(18,18,PIX[k])):A.icon(k);
export const // version 142: inside the stone house: plaster and dark posts above a stone base, capiz windows with curtains, a bedroom behind a partition,
// a tiled kitchen with a counter and shelves, a sitting corner, an altar cabinet, plants, stairs at the back, and a long rug for the dining table
ROOM2=()=>art('room2',()=>mk(288,192,g=>{
 R(g,'#1c120c',0,0,288,192);
 // the wall
 R(g,'#f1e3c4',16,6,256,26);for(let i=0;i<256;i+=4)R(g,'#e8d6b0',16+i,8+(i/4%3)*8,3,1);R(g,'#cfc6b2',16,32,256,13);for(let j=0;j<12;j+=4)for(let i=0;i<256;i+=12){const x=16+i+(j%8?6:0);R(g,(i/12+j/4)%2?'#bdb29a':'#ddd5c3',x,33+j,Math.min(11,272-x),3);}
 R(g,'#5a3419',16,4,256,4);R(g,'#8a5a35',16,30,256,2);R(g,'#5a3419',16,44,256,4);for(let x=16;x<272;x+=51)if(x<100||x>150){R(g,'#6e4526',x,6,3,38);R(g,'#8a5a35',x+1,6,1,38);}
 // the floor: polished narra
 for(let y=48;y<176;y+=6){R(g,y/6%2<1?'#a8653a':'#9c5a32',16,y,256,6);R(g,'#7d4526',16,y+5,256,1);}for(let i=0;i<34;i++){const x=16+N(i,3)*238,y=48+(N(3,i)*21|0)*6;R(g,'#7d4526',x,y,1,5);R(g,'#bd7a4a',x+6,y+1,9,1);}
 R(g,'#a8653a',144,176,16,16);R(g,'#5a3419',142,176,2,16);R(g,'#5a3419',160,176,2,16);
 // the kitchen: floor tiles
 for(let j=0;j<6;j++)for(let i=0;i<14;i++)R(g,(i+j)%2?'#f3e7cf':'#d98f5c',160+i*8,48+j*8,8,8);R(g,'#8a5a35',160,96,112,1);R(g,'#8a5a35',159,48,1,49);
 // capiz windows with curtains, over the beds
 for(const x of[22,70]){R(g,'#5a3419',x,8,28,21);for(let a=0;a<4;a++)for(let b=0;b<3;b++)R(g,(a+b)%2?'#fffaf0':'#f4ecd8',x+2+a*6,10+b*6,5,5);R(g,'#c9404a',x-3,7,5,23);R(g,'#e5606a',x-2,7,1,23);R(g,'#c9404a',x+26,7,5,23);R(g,'#e5606a',x+29,7,1,23);R(g,'#5a3419',x-4,6,36,2);}
 // the partition of the bedroom, and a night table with a lamp between the beds
 R(g,'#5a3419',104,4,7,76);R(g,'#8a5a35',106,4,2,76);R(g,'#6e4526',103,78,9,3);
 R(g,'#6e4526',55,52,7,11);R(g,'#8a5a35',56,53,5,2);R(g,'#f2cf6a',58,58,1,2);R(g,'#8a5a35',58,47,1,5);R(g,'#ffe9a8',55,41,7,6);R(g,'#ffd257',56,42,5,4);R(g,'#fff6d8',57,43,3,2);
 R(g,'#3f7f8c',44,84,56,10);R(g,'#5fa7b3',46,86,52,6);for(let i=0;i<6;i++)R(g,'#fdf6e3',49+i*8,88,4,2);
 // a rocking chair beside the bed of Lola
 R(g,'#5a3419',81,44,14,4);R(g,'#8a5a35',82,48,12,10);for(let i=0;i<3;i++)R(g,'#6e4526',84+i*4,49,1,8);R(g,'#b5763a',81,57,14,5);R(g,'#5a3419',80,62,2,3);R(g,'#5a3419',94,62,2,3);L(g,'#5a3419',79,65,96,65,1);
 // the stairs go up to the right, with a banister
 R(g,'#2b1a12',132,6,14,18);for(let i=0;i<7;i++){R(g,i%2?'#b5763a':'#c98d52',114+i*3,59-i*6,30-i*3,6);R(g,'#6e4526',114+i*3,64-i*6,30-i*3,1);}L(g,'#5a3419',113,50,132,12,2);for(let i=0;i<5;i++)R(g,'#5a3419',114+i*4,52-i*8,1,10);R(g,'#5a3419',112,48,3,16);
 // a clock on the wall
 O(g,'#5a3419',171,17,5);O(g,'#fdf6e3',171,17,3);R(g,'#2b1a12',171,15,1,3);R(g,'#2b1a12',171,17,2,1);
 // the kitchen counter, with shelves of plates and jars above it
 for(const y of[12,22])R(g,'#6e4526',231,y+6,16,2);for(let i=0;i<2;i++){O(g,'#f4f8f8',235+i*8,15,2,3);R(g,i%2?'#a9552f':'#3a9a6c',233+i*8,23,4,5);R(g,'#f2cf6a',233+i*8,22,4,1);}
 R(g,'#8a5a35',230,46,18,18);R(g,'#6e4526',230,62,18,2);R(g,'#e8d6b0',229,43,20,5);R(g,'#fdf6e3',229,43,20,2);R(g,'#f2cf6a',238,54,2,2);O(g,'#b98535',239,41,4,2);for(const[x,c]of[[237,'#e5503f'],[239,'#ffd257'],[241,'#3a9a6c']])O(g,c,x,39,1);
 // the long rug under the dining table
 R(g,'#7a2f3a',122,102,132,40);R(g,'#f2cf6a',124,104,128,36);R(g,'#7a2f3a',126,106,124,32);R(g,'#9c3f4b',129,109,118,26);for(let i=0;i<14;i++){R(g,'#f2cf6a',134+i*8,111,3,3);R(g,'#f2cf6a',134+i*8,130,3,3);}for(let i=0;i<33;i++){R(g,'#f4ecd8',122+i*4,100,2,2);R(g,'#f4ecd8',122+i*4,142,2,2);}
 // the sala, where you come in: a round rug, the sala set with cushions, a low table with flowers
 O(g,'#2f6f7c',66,140,28,10);O(g,'#5fa7b3',66,140,24,8);O(g,'#2f6f7c',66,140,18,5);O(g,'#f2cf6a',66,140,10,2);
 R(g,'#5a3419',40,153,50,7);R(g,'#8a5a35',41,154,48,2);R(g,'#6e4526',40,160,50,15);R(g,'#8a5a35',43,161,44,11);for(const[i,c,d]of[[0,'#e5503f','#c9404a'],[1,'#ffd257','#d9a93a'],[2,'#3a9a6c','#2c7a54']]){R(g,c,44+i*14,156,13,11);R(g,d,44+i*14,165,13,2);R(g,'#fff6d8',46+i*14,158,3,2);}R(g,'#5a3419',40,158,4,17);R(g,'#5a3419',86,158,4,17);
 R(g,'#8a5a35',54,131,24,8);R(g,'#d9a05c',54,131,24,2);R(g,'#5a3419',55,139,2,3);R(g,'#5a3419',75,139,2,3);O(g,'#f4f8f8',62,133,3,1);R(g,'#3f74b5',70,129,3,4);O(g,'#e5606a',71,127,2);
 // the altar of the family in the sala, against the left wall: a santo, a candle on each side, flowers
 R(g,'#5a3419',16,140,16,36);R(g,'#8a5a35',17,142,14,14);R(g,'#8a5a35',17,158,14,16);R(g,'#f2cf6a',23,165,2,2);R(g,'#6e4526',15,138,19,3);R(g,'#fdf6e3',22,127,4,10);R(g,'#3f74b5',21,131,6,6);O(g,'#f0c9a0',24,126,2);for(const x of[17,29]){R(g,'#fdf6e3',x,132,2,6);R(g,'#ffd257',x,129,2,2);R(g,'#e5503f',x,130,2,1);}
 // the tapayan, the clay jar of drinking water, in the corner of the kitchen
 O(g,'#8f4a2c',262,88,7,7);O(g,'#a9552f',261,87,6,6);O(g,'#c9744a',259,85,2,3);R(g,'#6b301a',257,79,10,3);R(g,'#8a5a35',258,77,8,2);
 // plants in clay pots
 for(const[x,y]of[[264,172],[104,172]]){R(g,'#a9552f',x-5,y-9,10,8);R(g,'#c9744a',x-6,y-10,12,2);O(g,'#2c7a34',x,y-16,7,6);O(g,'#4fae3f',x-3,y-18,3);O(g,'#4fae3f',x+3,y-15,3);O(g,'#7fd05a',x,y-20,2);}
 // the platera, the cabinet of plates and glasses, beside the dining table
 R(g,'#5a3419',256,108,16,36);R(g,'#bfe9f7',257,110,14,14);R(g,'#6e4526',257,116,14,1);for(let i=0;i<3;i++){O(g,'#fdf6e3',260+i*4,113,1,2);O(g,'#fdf6e3',260+i*4,120,1,2);}R(g,'#6e4526',263,110,1,14);R(g,'#8a5a35',257,126,14,16);R(g,'#f2cf6a',263,133,2,2);R(g,'#6e4526',254,106,20,3);O(g,'#b98535',264,104,5,2);for(const[x,c]of[[261,'#ffd257'],[264,'#e5503f'],[267,'#ffd257']])O(g,c,x,102,1);},null)),
// version 143: upstairs: your own room. Plaster above wood panels, capiz windows, the stairwell with its railing, a desk under the window, shelves of books, a rug,
// and the azotea: a stone terrace with a balustrade, open to the sky and the trees of the farm
ROOM3=()=>art('room3',()=>mk(224,160,g=>{
 R(g,'#1c120c',0,0,224,160);
 R(g,'#f1e3c4',16,6,192,26);for(let i=0;i<192;i+=4)R(g,'#e8d6b0',16+i,8+(i/4%3)*8,3,1);R(g,'#b5763a',16,32,192,13);for(let x=16;x<208;x+=12){R(g,'#8a5a35',x,32,1,13);R(g,'#c98d52',x+3,35,6,7);}
 R(g,'#5a3419',16,4,192,4);R(g,'#8a5a35',16,30,192,2);R(g,'#5a3419',16,44,192,4);for(const x of[16,76,138,205]){R(g,'#6e4526',x,6,3,38);R(g,'#8a5a35',x+1,6,1,38);}
 for(let y=48;y<144;y+=6){R(g,y/6%2<1?'#a8653a':'#9c5a32',16,y,192,6);R(g,'#7d4526',16,y+5,192,1);}for(let i=0;i<24;i++){const x=16+N(i,5)*176,y=48+(N(5,i)*16|0)*6;R(g,'#7d4526',x,y,1,5);R(g,'#bd7a4a',x+6,y+1,9,1);}
 // capiz windows with curtains: over the bed and over the desk
 for(const x of[26,146]){R(g,'#5a3419',x,8,28,21);for(let a=0;a<4;a++)for(let b=0;b<3;b++)R(g,(a+b)%2?'#fffaf0':'#f4ecd8',x+2+a*6,10+b*6,5,5);R(g,'#2f6f7c',x-3,7,5,23);R(g,'#5fa7b3',x-2,7,1,23);R(g,'#2f6f7c',x+26,7,5,23);R(g,'#5fa7b3',x+29,7,1,23);R(g,'#5a3419',x-4,6,36,2);}
 // the stairwell: the steps go down into the dark, a railing on each side
 R(g,'#2b1a12',97,34,30,30);for(let i=0;i<5;i++){const w=Math.max(6,26-i*5);R(g,i%2?'#b5763a':'#c98d52',99+i*3,58-i*5,w,5);R(g,'#6e4526',99+i*3,62-i*5,w,1);}
 for(const x of[94,127]){R(g,'#5a3419',x,36,3,30);R(g,'#8a5a35',x+1,36,1,30);R(g,'#6e4526',x-1,34,5,3);}R(g,'#5a3419',94,44,36,2);
 // the desk under the window: books, a lamp, a notebook
 R(g,'#8a5a35',146,48,28,14);R(g,'#d9a05c',145,46,30,4);R(g,'#fdf6e3',145,46,30,1);R(g,'#5a3419',147,62,2,3);R(g,'#5a3419',171,62,2,3);
 for(const[x,c]of[[148,'#c9404a'],[151,'#3f74b5'],[154,'#3a9a6c']])R(g,c,x,38,3,8);R(g,'#fdf6e3',160,43,8,3);R(g,'#c9404a',160,43,8,1);R(g,'#8a5a35',171,40,1,6);R(g,'#ffe9a8',168,35,7,6);R(g,'#ffd257',169,36,5,4);
 // a rug in the middle of the room
 O(g,'#7a2f3a',88,104,34,13);O(g,'#f2cf6a',88,104,31,11);O(g,'#9c3f4b',88,104,28,9);O(g,'#7a2f3a',88,104,18,5);O(g,'#f2cf6a',88,104,8,2);
 // shelves of books against the left wall, a plant in a clay pot
 R(g,'#5a3419',16,104,16,40);for(let j=0;j<3;j++){R(g,'#8a5a35',17,106+j*12,14,10);for(let i=0;i<4;i++)R(g,['#c9404a','#3f74b5','#ffd257','#3a9a6c'][(i+j)%4],18+i*3,108+j*12,2,8);}R(g,'#6e4526',15,102,19,3);
 {const x=88,y=142;R(g,'#a9552f',x-5,y-9,10,8);R(g,'#c9744a',x-6,y-10,12,2);O(g,'#2c7a34',x,y-16,7,6);O(g,'#4fae3f',x-3,y-18,3);O(g,'#4fae3f',x+3,y-15,3);O(g,'#7fd05a',x,y-20,2);}
 // the azotea: stone tiles, open to the outside. Beyond the balustrade, the sky and the tops of the trees
 for(let j=0;j<4;j++)for(let i=0;i<10;i++)R(g,(i+j)%2?'#ddd5c3':'#c4baa3',128+i*8,112+j*8,8,8);R(g,'#5a3419',126,110,82,2);R(g,'#5a3419',126,108,3,36);
 R(g,'#9fd6ef',128,144,80,16);R(g,'#c8ecf9',128,144,80,5);for(const[x,r]of[[136,7],[152,9],[170,7],[186,10],[202,7]]){O(g,'#2f8a3e',x,160,r,r);O(g,'#4fae3f',x-2,158,r-3,r-3);}R(g,'#1c120c',208,144,16,16);R(g,'#1c120c',112,144,16,16);
 R(g,'#e8e1d1',126,137,82,3);R(g,'#a89c84',126,140,82,1);for(let x=131;x<205;x+=6){R(g,'#ddd5c3',x,141,2,5);R(g,'#bdb29a',x+2,141,1,5);}R(g,'#cfc6b2',126,146,82,2);
 {const x=199,y=134;R(g,'#a9552f',x-5,y-9,10,8);R(g,'#c9744a',x-6,y-10,12,2);O(g,'#2c7a34',x,y-15,6,5);for(const[a,b,c]of[[-3,-18,'#f08ab0'],[2,-19,'#ffd257'],[0,-15,'#f08ab0']])O(g,c,x+a,y+b,1);}},null)),
// your own bed upstairs: wide, with a carved headboard, two pillows and a woven blanket
BED2=()=>art('bed2',()=>mk(50,44,g=>{R(g,'#5a3419',1,1,48,10);R(g,'#8a5a35',3,3,44,6);for(let i=0;i<5;i++)R(g,'#6e4526',6+i*9,4,5,4);R(g,'#8a5a35',1,9,48,33);R(g,'#fff6ec',3,11,44,10);R(g,'#f2e3bd',6,12,16,7);R(g,'#f2e3bd',28,12,16,7);R(g,'#c9404a',3,21,44,18);for(let i=0;i<8;i++)R(g,i%2?'#e5606a':'#ffd257',3+i*5.5,21,3,18);R(g,'#fdf6e3',3,21,44,2);R(g,'#5a3419',1,39,48,3);})),
// version 143: the kitchen and the wardrobe of the stone house are of the stone house too.
// The stove: glazed tiles under a dark stone top, an oven with its fire in the middle, a cupboard on each side, a clay pot, a copper pot and a pan on top
KALAN2=()=>art('kalan2',()=>mk(54,42,g=>{R(g,'#e9e2d0',2,16,50,24);for(let x=2;x<52;x+=6)R(g,'#cfc6b2',x,16,1,24);for(let y=22;y<40;y+=6)R(g,'#cfc6b2',2,y,50,1);R(g,'#c9744a',2,17,50,2);
 R(g,'#4a4f58',1,12,52,5);R(g,'#6b717c',1,12,52,1);R(g,'#a89c84',2,40,50,2);
 for(const x of[4,37]){R(g,'#8a5a35',x,23,13,15);R(g,'#b5763a',x+1,24,11,13);R(g,'#c98d52',x+3,26,7,9);R(g,'#f2cf6a',x+(x<20?10:2),30,1,3);}
 R(g,'#3b4048',19,21,16,18);R(g,'#2b1a12',21,24,12,14);R(g,'#2b1a12',23,22,8,2);R(g,'#e5503f',23,30,8,8);R(g,'#ff8a3d',24,32,6,6);R(g,'#ffd257',25,34,4,4);
 O(g,'#a9552f',11,8,8,5);O(g,'#c9744a',9,7,3,2);O(g,'#6b301a',11,3,6,2);R(g,'#6b301a',10,1,2,2);
 R(g,'#d98a3d',22,5,10,7);R(g,'#f2b266',23,6,2,5);R(g,'#b56a26',21,4,12,2);R(g,'#b56a26',20,7,2,2);R(g,'#b56a26',32,7,2,2);
 O(g,'#3b4048',43,10,8,3);O(g,'#23272d',43,9,6,1);R(g,'#8a5a35',49,7,5,2);})),
// The wardrobe: tall narra with a carved crown, a mirror on one door, clothes showing through the open one, drawers below
APARADOR2=()=>art('aparador2',()=>mk(26,54,g=>{R(g,'#5a3419',0,3,26,4);R(g,'#8a5a35',2,1,22,3);O(g,'#b5763a',13,2,6,2);O(g,'#f2cf6a',13,2,2,1);
 R(g,'#6e4526',1,7,24,43);R(g,'#2b1a12',3,9,9,29);for(const[x,c,l]of[[4,'#f7efd8',19],[6,'#e5503f',23],[8,'#3f74b5',17],[10,'#ffd257',21]])R(g,c,x,11,2,l);R(g,'#d9ae6c',3,10,9,1);
 R(g,'#b5763a',13,9,10,29);R(g,'#5a3419',14,10,8,19);R(g,'#bfe6ee',15,11,6,17);R(g,'#e9f7fa',16,12,2,8);R(g,'#c98d52',15,31,6,5);R(g,'#f2cf6a',13,22,1,4);
 R(g,'#8a5a35',3,39,20,10);R(g,'#b5763a',4,40,18,3);R(g,'#b5763a',4,45,18,3);R(g,'#f2cf6a',12,41,2,1);R(g,'#f2cf6a',12,46,2,1);R(g,'#5a3419',2,50,4,4);R(g,'#5a3419',20,50,4,4);})),
// version 144: the outdoor kitchen beside the stone house: stone posts, a clay-tile roof like the house, and a tiled stove like the one inside
KUSINA2=()=>art('kus2',()=>mk(44,44,g=>{for(const x of[3,36]){R(g,'#cfc8b8',x,16,5,27);R(g,'#a89c84',x+4,16,1,27);for(let y=20;y<43;y+=6)R(g,'#a89c84',x,y,5,1);}
 for(let i=0;i<12;i++){const w=20+i*2;R(g,i%3===2?'#8f3527':'#c9503a',22-w/2,5+i,w,1);if(i%3===0)for(let x=22-w/2+2;x<22+w/2-2;x+=5)R(g,'#e06a52',x,5+i,2,1);}R(g,'#8f3527',0,16,44,1);
 R(g,'#e9e2d0',9,31,26,11);for(let x=9;x<35;x+=5)R(g,'#cfc6b2',x,31,1,11);R(g,'#cfc6b2',9,36,26,1);R(g,'#c9744a',9,32,26,1);R(g,'#4a4f58',8,28,28,4);R(g,'#6b717c',8,28,28,1);
 for(const x of[12,24]){R(g,'#2b1a12',x,35,8,7);R(g,'#e5503f',x+2,38,4,4);R(g,'#ffc857',x+3,39,2,3);}O(g,'#a9552f',16,25,5,3);O(g,'#6b301a',16,22,4,1);R(g,'#d98a3d',25,23,7,5);R(g,'#b56a26',24,22,9,1);})),
// the long table of the stone house: a runner, a place set for six, flowers, and a chair at each end
MESA2=()=>art('mesa2',()=>mk(118,30,g=>{for(const x of[2,104]){R(g,'#6e4526',x,2,12,6);R(g,'#8a5a35',x+1,8,10,12);R(g,'#6e4526',x+1,20,2,6);R(g,'#6e4526',x+9,20,2,6);}
 R(g,'#8a5a35',12,6,94,13);R(g,'#b5763a',12,6,94,10);R(g,'#d9a05c',12,6,94,3);R(g,'#fdf6e3',20,7,78,8);R(g,'#c9404a',20,7,78,1);R(g,'#c9404a',20,14,78,1);for(const x of[15,57,100])R(g,'#5a3419',x,19,3,9);
 for(let i=0;i<6;i++){if(i===2||i===3)continue;O(g,'#f4f8f8',26+i*13.2,11,5,2);O(g,'#c98f4a',26+i*13.2,10,3,1);}O(g,'#f4f8f8',52,11,4,2);O(g,'#e0a24a',52,10,2,1);O(g,'#f4f8f8',66,11,4,2);O(g,'#7fb04a',66,10,2,1);R(g,'#3f74b5',57,6,4,6);O(g,'#e5606a',57,4,2);O(g,'#ffd257',61,3,2);O(g,'#4fae3f',59,6,1);})),
BAUL=()=>art('baulni',()=>mk(30,24,g=>{R(g,'#8a5a35',2,9,26,14);R(g,'#a86f42',2,3,26,7);R(g,'#c98d52',3,3,24,2);R(g,'#5a3419',2,9,26,2);for(const x of[6,22]){R(g,'#d9ae3c',x,3,2,20);}R(g,'#ffd257',13,8,4,6);R(g,'#5a3419',14,10,2,2);}));
export const PADER=()=>art('kalwall',()=>mk(16,18,g=>{R(g,'#fffdf5',1,2,14,15);R(g,'#e5503f',1,2,14,4);R(g,'#5a3419',7,0,2,3);for(let j=0;j<3;j++)for(let i=0;i<4;i++)R(g,(i+j)%5===3?'#e5503f':'#c9b48a',3+i*3,8+j*3,2,1);}));
export const KUWADRO=n=>art('kuw'+n,()=>mk(14,13,g=>{R(g,'#8a5a35',0,0,14,13);R(g,'#f0dcb0',2,2,10,9);R(g,['#8fb35a','#f2a65a','#8fd3ee'][n%3],3,3,8,7);O(g,'#5a3419',7,7,2);}));
// ---- story scenes, 156 by 112. who = people from left to right, o = what else is going on
const langit=(g,a,b,c)=>{R(g,a,0,0,156,30);R(g,b,0,30,156,20);R(g,c,0,50,156,14);};
const LIKOD={
plaza:g=>{langit(g,'#f2a65a','#f6c27a','#ffe0a0');O(g,'#fff6cf',122,50,8);R(g,'#7a8f5a',0,62,156,6);R(g,'#cfb588',0,66,156,46);for(let y=70;y<112;y+=10)for(let x=(y/10%2|0)*9;x<156;x+=18)R(g,'#bda276',x,y,16,1);R(g,'#f4ead0',6,26,40,42);R(g,'#b0392e',4,22,44,5);R(g,'#f4ead0',20,6,12,18);R(g,'#b0392e',18,3,16,4);R(g,'#5a3419',20,48,12,20);O(g,'#3f8fd0',26,36,4);put(g,A.tree('mangga',false),140,90);R(g,'#6e4526',36,100,90,3);R(g,'#b5763a',32,90,98,5);R(g,'#b5763a',32,82,98,4);},
daan:g=>{langit(g,'#8fcdf0','#b5e2f5','#dff2e8');for(let i=0;i<156;i++)R(g,'#7fb58a',i,52-Math.sin(i/14)*6,1,16);R(g,'#86cf5a',0,62,156,12);R(g,'#e6c88c',0,74,156,38);for(let i=0;i<50;i++)R(g,i%2?'#d1ae6c':'#f3ddaa',N(i,2)*152,76+N(2,i)*34,3,1);const j=B.JEEP();g.imageSmoothingEnabled=false;g.drawImage(j,70,24,j.width*1.6,j.height*1.6);},
lawa:g=>{langit(g,'#f6c27a','#ffe0a0','#ffeec8');for(let i=0;i<156;i++)R(g,'#7a9f86',i,46-Math.sin(i/16)*7,1,18);R(g,'#5fb0d0',0,58,156,30);for(let i=0;i<24;i++)R(g,i%2?'#8fd0e6':'#4f9fc2',N(i,4)*150,60+N(4,i)*26,7,1);R(g,'#6e4526',0,90,156,22);for(let x=0;x<156;x+=9)R(g,x/9%2?'#c79a5a':'#d8ad6e',x,86,8,24);},
bahay:g=>{g.imageSmoothingEnabled=false;g.drawImage(A.ROOM(),16,4,156,108,0,0,156,108);R(g,'#c98d52',0,104,156,8);},
tindahan:g=>{R(g,'#1d2450',0,0,156,70);for(let i=0;i<20;i++)R(g,'#cfd8ff',N(i,1)*154,N(1,i)*40,1,1);R(g,'#5a4636',0,70,156,42);R(g,'#8a5a35',12,16,104,58);for(let i=0;i<13;i++)R(g,i%2?'#fff1d8':'#e5503f',12+i*8,14,8,9);R(g,'#ffe9a8',20,28,88,32);for(let i=0;i<11;i++)R(g,['#e5503f','#3f8fd0','#5cb83f','#ffd257'][i%4],22+i*8,32+(i%3),5,8);R(g,'#2b1a12',124,34,24,38);R(g,'#3f8fd0',127,38,18,13);R(g,'#ffd257',130,41,12,2);R(g,'#fffdf5',130,45,8,2);O(g,'#8a8f98',136,61,6);},
dagat:g=>{langit(g,'#f29a5a','#f6c27a','#ffe0a0');O(g,'#fff6cf',112,54,9);R(g,'#3f8fc0',0,58,156,22);for(let i=0;i<22;i++)R(g,i%2?'#8fd0e6':'#2f7fb0',N(i,7)*150,60+N(7,i)*18,8,1);R(g,'#f4f8f8',0,79,156,2);R(g,'#efd9a0',0,81,156,31);for(let i=0;i<44;i++)R(g,i%2?'#dcc184':'#fbeabb',N(i,8)*152,84+N(8,i)*26,3,1);R(g,'#6e4526',140,30,3,54);for(let k=0;k<5;k++){R(g,'#3c9440',128+k*5,24+Math.abs(k-2)*3,12,3);R(g,'#2f7f38',130+k*4,28+Math.abs(k-2)*2,8,2);}},
palengke:g=>{R(g,'#4c3322',0,0,156,64);for(let i=0;i<156;i+=8)R(g,'#5a3e2a',i,12,1,52);for(let i=0;i<16;i++)R(g,['#e5503f','#ffd257','#3f8fd0','#5cb83f'][i%4],i*10,8,7,5);R(g,'#8f9aa1',20,0,4,72);R(g,'#8f9aa1',132,0,4,72);R(g,'#b9a98c',0,64,156,48);for(let i=0;i<40;i++)R(g,'#ab9b7e',N(i,6)*150,66+N(6,i)*44,4,1);put(g,B.MESA('gulay'),34,78);put(g,B.MESA('karne'),122,78);}};
const bata=(g,x,y)=>{R(g,'#2b1a12',x-5,y-4,12,9);R(g,'#f7efd8',x-4,y-3,10,7);O(g,'#e0a878',x-1,y-1,2);R(g,'#2a1a16',x-2,y-3,3,1);};
export const eksena=(g,id,step,T)=>{
 const bg={andres:'plaza',dong:'daan',ben:'lawa',liza:'bahay',nena:'tindahan',puring:'palengke',tonyo:'palengke',rey:'plaza',joy:'plaza',kai:'dagat'}[id];g.clearRect(0,0,156,112);LIKOD[bg](g);
 const sway=k=>Math.floor(T*1.4+k)%5?0:1,tao=(w,x,y,d='d',p='')=>{O(g,'rgba(40,30,20,.28)',x,y-1,8,2);put(g,person(WHO[w],d,0,p),x,y+1);};
 if(id==='andres'){const lo=step>4;put(g,person(WHO.andres,'d',0),lo?60:66,102+sway(0));if(lo){put(g,person(WHO.lola,'d',0),82,102);for(let k=0;k<3;k++){const q=(T*.3+k/3)%1;heart(g,64+k*8+Math.sin(T+k)*3,64-q*22);}}put(g,person(WHO.me,'d',0),lo?106:96,102);if(step===4){put(g,A.plate('ising'),66,110);usok(g,66,92,T);}}
 else if(id==='ben'){tao('ben',60,98);tao('me',92,98,'l');const q=Math.sin(T*2);if(step>1)put(g,person(WHO.totoy,'d',0),126,100+Math.round(q));}
 else if(id==='liza'){put(g,A.BED(),28,82);tao('liza',70,96,'r');tao('me',98,96,'l');bata(g,step>0?92:78,84+sway(0));if(step>2)tao('lola',132,94,'l');if(step>1)for(let k=0;k<2;k++){const q=(T*.35+k/2)%1;R(g,'#8a56ad',100+k*8,60-q*14,2,5);R(g,'#8a56ad',101+k*8,60-q*14,3,1);}}
 else if(id==='nena'){tao('nena',70,102,step>1?'r':'d',step===2?'lift':'');tao('me',42,102,'r');if(step===2||step===1)for(let k=0;k<4;k++){const q=(T*.5+k/4)%1;R(g,'#ffd257',84+k*9,62-q*24,2,5);R(g,'#ffd257',85+k*9,62-q*24,3,1);}if(step===3){R(g,'#2b1a12',52,36,40,18);R(g,'#ffd257',54,38,36,14);R(g,'#8a3d1c',62,41,7,2);R(g,'#8a3d1c',62,41,2,4);R(g,'#8a3d1c',67,41,2,8);R(g,'#8a3d1c',62,44,7,1);R(g,'#8a3d1c',74,41,7,2);R(g,'#8a3d1c',79,41,2,8);}if(step>1){put(g,A.HAYOP('aso',Math.floor(T*2)%2,false),104,106);}}
 else if(id==='puring'){tao('puring',66,100);tao('me',92,100,step>2?'d':'l');R(g,'#8f9aa1',34,44,1,12);O(g,'#c9d1d6',34,62,9,2);O(g,'#f4f8f8',34,54,6);R(g,'#e5503f',34,50,1,4);}
 else if(id==='tonyo'){tao('tonyo',74,100,'d',step===1?'work':'');tao('me',48,100,'r');for(let i=0;i<3;i++)O(g,i%2?'#d9c49a':'#e6d4ae',118+i*11,104,9,5);g.save();g.translate(128,98);g.rotate(-1.5708);g.drawImage(person(WHO.v1,'d',0),-4,-12);g.restore();for(let k=0;k<3;k++){const q=(T*.4+k/3)%1;R(g,'#fffdf5',112+k*5,78-q*14,3,1);R(g,'#fffdf5',113+k*5,79-q*14,1,1);R(g,'#fffdf5',112+k*5,80-q*14,3,1);}}
 else if(id==='rey'){tao('rey',74,102);tao('me',100,102,'l');R(g,'#8d877a',16,66,22,38);R(g,'#b9b2a4',17,65,20,37);for(let i=0;i<7;i++)R(g,'#6e675a',20,69+i*4,11+N(i,2)*4,1);if(step>1&&Math.floor(T*2)%2)R(g,'#e5503f',20,97,12,1);}
 else if(id==='kai'){const huli=step>4; // the sign from the second line on, the old board standing in the sand, and at the end the board is in your hands
  if(step>0){R(g,'#6e4526',27,74,2,30);R(g,'#2b1a12',12,56,34,22);R(g,'#fbeabb',13,57,32,20);R(g,'#e5503f',16,60,step>1?18:0,2);for(let i=0;i<3;i++)R(g,'#3f8fc0',16,65+i*4,24-i*5,1);}
  tao('kai',66,102,step>0?'l':'d');tao('me',94,102,'l',huli?'lift':'');
  if(huli){O(g,'#2b1a12',94,74,13,4);O(g,'#f4f8f8',94,74,12,3);R(g,'#e5503f',84,74,20,1);for(let k=0;k<3;k++){const q=(T*.3+k/3)%1;heart(g,72+k*9+Math.sin(T+k)*3,62-q*20);}}
  else{O(g,'#2b1a12',122,84,4,19);O(g,'#f4f8f8',122,84,3,18);R(g,'#e5503f',122,68,1,32);}
  if(step===3){put(g,A.plate('bukojuice'),80,108);}}
 else if(id==='joy'){tao('joy',70,102);tao('me',98,102,'l');if(step>1){R(g,'#2b1a12',76,80,15,12);R(g,'#fffdf5',77,81,13,10);R(g,'#3f8fd0',80,83,3,5);R(g,'#ffd257',85,82,3,3);}tao('nene',126,100+sway(1),'l');tao('totoy',44,100+sway(2),'r');}
 else if(id==='dong'){tao('dong',52,104,'r');tao('me',step>2?84:28,106,step>2?'u':'r');if(step>1){for(let i=0;i<5;i++)R(g,['#e5503f','#3f8fd0','#5cb83f','#f08ab0','#ffd257'][i],96+i*4,50,3,14);if(Math.floor(T*2)%2)R(g,'#fffdf5',112,48,3,1);}}};
// ---- photos, 72 by 60 with a white border
export const LARAWAN=id=>art('lar'+id,()=>mk(80,74,g=>{
 R(g,'#fffdf5',1,1,78,72);g.save();g.beginPath();g.rect(5,5,70,56);g.clip();const tone=['andres','puring','rey'].includes(id);
 const grass=()=>{R(g,'#a9def2',5,5,70,30);R(g,'#86cf5a',5,34,70,28);for(let i=0;i<40;i++)R(g,'#6dbb49',6+N(i,1)*67,36+N(1,i)*24,1,2);},tao=(w,x,y,d='d',p='')=>put(g,person(w.id?w:WHO[w],d,0,p),x,y);g.imageSmoothingEnabled=false;
 if(id==='andres'){grass();put(g,A.KAL(0,true),34,62);tao({...WHO.lola,hair:'#2a1a16',id:'dalaga'},54,61);L(g,'#e5503f',12,18,44,16,2);}
 if(id==='dong'){R(g,'#d8382f',5,5,70,56);R(g,'#c9d1d6',5,5,70,12);for(let i=0;i<5;i++)R(g,['#e5503f','#3f8fd0','#5cb83f','#f08ab0','#ffd257'][i],12+i*12,24,10,28);R(g,'#8f9aa1',5,18,70,3);O(g,'rgba(255,255,255,.7)',65,40,2,3);}
 if(id==='ben'){R(g,'#a9def2',5,5,70,24);R(g,'#4fb3d6',5,29,70,20);R(g,'#c79a5a',5,48,70,14);tao('totoy',40,60,'d','lift');R(g,'#2b1a12',35,20,11,6);R(g,'#a98a5a',36,21,7,4);R(g,'#a98a5a',43,22,2,2);}
 if(id==='liza'){R(g,'#f4ead0',5,5,70,56);R(g,'#b98955',5,50,70,12);O(g,'#8fd3ee',20,20,7);tao('liza',28,60);tao('me',50,60);bata(g,50,47);}
 if(id==='nena'){R(g,'#1d2450',5,5,70,56);for(let i=0;i<16;i++)R(g,['#e5503f','#ffd257','#5cb83f'][i%3],7+N(i,8)*66,7+N(8,i)*30,2,2);tao('nena',30,60,'d','lift');R(g,'#2b1a12',45,22,26,20);R(g,'#ffd257',47,24,22,16);const b=(x,y,w,q)=>R(g,'#8a3d1c',x,y,w,q);b(50,27,6,2);b(50,27,2,5);b(50,30,6,2);b(54,27,2,10);b(60,27,6,2);b(64,27,2,10);}
 if(id==='puring'){R(g,'#e6d4ae',5,5,70,56);R(g,'#8a5a35',5,46,70,16);O(g,'#8f9aa1',40,24,13);O(g,'#f4f8f8',40,24,11);L(g,'#e5503f',40,24,46,17,1);R(g,'#8f9aa1',38,37,4,6);O(g,'#c9d1d6',40,45,16,3);}
 if(id==='tonyo'){R(g,'#5a3e2a',5,5,70,56);for(let i=0;i<5;i++)O(g,i%2?'#d9c49a':'#e6d4ae',12+i*14,52,10,7);for(const[w,x]of[['tonyo',26],['v1',56]]){g.save();g.translate(x,44);g.rotate(-1.5708);g.drawImage(person(WHO[w],'d',0),-8,-14);g.restore();}}
 if(id==='rey'){grass();R(g,'#8d877a',22,12,38,48);R(g,'#b9b2a4',24,10,34,48);for(let i=0;i<9;i++)R(g,'#6e675a',28,15+i*4,16+N(i,2)*9,1);R(g,'#e5503f',28,52,22,2);}
 if(id==='joy'){R(g,'#fffdf5',5,5,70,56);for(let i=0;i<70;i+=2)R(g,'#5cb83f',5+i,54+Math.sin(i)*2,2,4);O(g,'#ffd257',66,14,5);for(let i=0;i<8;i++)R(g,'#ffd257',66+Math.cos(i*.785)*9,14+Math.sin(i*.785)*9,1,2);O(g,'#8a5a30',34,22,5);R(g,'#3f66b0',27,27,14,11);L(g,'#3f66b0',41,28,52,22,2);L(g,'#3f66b0',27,30,17,36,2);R(g,'#e5503f',51,18,7,6);for(let i=0;i<4;i++)R(g,'#3f8fd0',56+i*2,27+i*5,1,3);L(g,'#e5503f',24,28,14,20,1);L(g,'#e5503f',14,20,14,40,1);L(g,'#e5503f',14,40,26,36,1);R(g,'#2b1a12',32,21,1,1);R(g,'#2b1a12',36,21,1,1);}
 if(id==='salo'){g.drawImage(MESANG(),6,0,144,112,5,5,70,56);}
 if(tone)R(g,'rgba(190,140,70,.3)',5,5,70,56);g.restore();}));
// the long table, everyone at it. 156 by 112
export const MESANG=()=>art('mesang'+WHO.me.code,()=>mk(156,112,g=>{
 R(g,'#1d2450',0,0,156,50);for(let i=0;i<26;i++)R(g,'#cfd8ff',N(i,1)*154,N(1,i)*30,1,1);R(g,'#5a6a4a',0,46,156,6);R(g,'#9a8560',0,50,156,62);for(let y=54;y<112;y+=10)R(g,'#8a7550',0,y,156,1);R(g,'#cfc09a',56,14,44,36);R(g,'#8f3527',53,10,50,5);R(g,'#cfc09a',71,0,14,14);O(g,'#ffe9a8',78,28,5);
 for(let i=0;i<=156;i+=3){const y=14+Math.sin(i/156*Math.PI*3)**2*8;R(g,'#5a3419',i,y,3,1);if(i%12===0)O(g,['#ffd257','#ff9a6a','#fff6cf'][i/12%3],i,y+3,2);}
 const p=(w,x,y,d='d')=>put(g,person(WHO[w],d,0),x,y);['puring','tonyo','ben','lola','andres','rey','joy'].forEach((w,i)=>p(w,15+i*21,78));
 R(g,'#6e4526',6,82,144,12);R(g,'#b5763a',4,72,148,13);R(g,'#3f9b46',8,73,140,10);for(let i=0;i<140;i+=6)R(g,'#62bd54',8+i,73,1,10);
 g.imageSmoothingEnabled=false;['sinigang','lechon','adobo','kanin','sinigang','lechon'].forEach((k,i)=>g.drawImage(k==='kanin'?A.icon('kanin'):A.plate(k),10+i*23,66,26,19));
 ['dong','liza','me','nena','totoy','nene'].forEach((w,i)=>p(w,22+i*22,110,'u'));R(g,'rgba(255,210,87,.12)',0,0,156,112);},null));
// ---- free throws. o: e = where the dots end (ring is at 104), fly 0 to 1, good, T
export const hagis=(g,o)=>{const{e,fly,good,T}=o;R(g,'#2a3560',0,0,132,46);for(let i=0;i<24;i++)R(g,'#cfd8ff',N(i,1)*130,N(1,i)*30,1,1);for(let i=0;i<13;i++){const h=o.saya||good&&fly>=1?Math.abs(Math.round(Math.sin(T*9+i)*3)):0;O(g,['#e5503f','#ffd257','#3f8fd0','#5cb83f','#f08ab0'][i%5],4+i*10,44-h,4,4);O(g,i%2?'#c98a58':'#e0a878',4+i*10,37-h,2,2);}
 R(g,'#b7ab9a',0,48,132,52);for(let i=0;i<60;i++)R(g,i%2?'#ada18f':'#c3b8a8',N(i,3)*130,49+N(3,i)*50,2,1);R(g,'#fffdf5',0,90,132,1);R(g,'#fffdf5',40,50,1,50);
 g.imageSmoothingEnabled=false;R(g,'#5a6068',120,24,4,66);R(g,'#fffdf5',114,10,4,26);R(g,'#e5503f',114,18,4,1);R(g,'#e5503f',114,28,4,1);const shake=good&&fly>=1&&fly<1.6?Math.round(Math.sin(T*30)):0;for(let i=0;i<5;i++)L(g,'#fffdf5',96+i*4,34,98+i*3+shake,44,1);
 const x0=34,y0=58,P=q=>[x0+(e-x0)*q,y0+(32-y0)*q-Math.sin(q*Math.PI)*34];if(o.ako){o.ako();R(g,'#2b1a12',95,32,19,3);R(g,'#e0782a',95,32,18,2);return;}if(fly==null)for(let q=.12;q<1.01;q+=.11){const[x,y]=P(q);R(g,'#2b1a12',x-1,y-1,4,4);R(g,q>.97?'#ffd257':'#fff',x,y,2,2);}
 put(g,person(WHO.me,'r',0,fly!=null&&fly<.4?'lift':''),26,90);let b=[x0,y0+6];if(fly!=null){b=P(Math.min(1,fly));if(fly>1)b=good?[104,32+(fly-1)*70]:[e+(fly-1)*(e<104?-26:20),32+(fly-1)*(fly-1)*110];}if(b[1]<92){O(g,'#2b1a12',b[0],b[1],5);O(g,'#e0782a',b[0],b[1],4);R(g,'#8a3d1c',b[0],b[1]-4,1,9);R(g,'#8a3d1c',b[0]-4,b[1],9,1);}
 R(g,'#2b1a12',95,32,19,3);R(g,'#e0782a',95,32,18,2);};
// ---- palamuti: the pretty things you can put on the farm
const PAL={
kumot:()=>mk(34,16,g=>{R(g,'#f3e6c8',1,2,32,11);for(const[x,c]of[[4,'#b5503a'],[10,'#3f7a8a'],[16,'#e0a93a'],[22,'#3f7a8a'],[28,'#b5503a']])R(g,c,x,2,2,11);R(g,'#fffaf0',1,2,32,1);R(g,'#d8c6a0',1,12,32,1);for(let i=0;i<11;i++)R(g,'#f3e6c8',1+i*3,13,1,2);O(g,'#fffaf0',28,5,4,2);}),
ginto:()=>mk(48,42,g=>{g.drawImage(A.KAL(0,false),1,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,196,40,.58)';g.fillRect(0,0,48,36);g.fillStyle='rgba(255,246,190,.55)';g.fillRect(0,0,48,9);g.globalCompositeOperation='destination-over';R(g,'#6e675a',3,31,42,11);g.globalCompositeOperation='source-over';R(g,'#b9b2a4',4,32,40,3);R(g,'#8d877a',4,35,40,6);R(g,'#2b1a12',17,35,14,6);R(g,'#ffd257',18,36,12,4);R(g,'#8a3d1c',20,37,1,2);R(g,'#8a3d1c',22,37,3,2);R(g,'#ffd257',23,37.5,1,1);R(g,'#8a3d1c',26,37,3,2);R(g,'#ffd257',27,37.5,1,1);for(const[a,b]of[[8,4],[40,8],[30,2]]){R(g,'#fffdf5',a,b,1,3);R(g,'#fffdf5',a-1,b+1,3,1);}}),
batong:()=>mk(16,16,g=>{for(const[x,y,a,b]of[[4,4,3,2],[11,6,3,2],[5,11,3,2],[12,13,2,2]]){O(g,'#7d7f86',x,y+1,a,b);O(g,'#b3b9c0',x,y,a,b);}}),daang:()=>mk(16,16,g=>{R(g,'#efd196',0,0,16,16);for(const[x,y]of[[3,3],[10,6],[5,11],[12,13]])R(g,'#d9b573',x,y,2,1);}),
bakod:()=>BAKOD(false,0),pinto:()=>BAKOD(true,0),
paso:()=>mk(16,20,g=>{R(g,'#c96a3a',4,12,8,7);R(g,'#e08a55',3,11,10,2);O(g,'#3f9a3f',8,8,4,3);for(const[x,y,c]of[[5,5,'#ff7aa8'],[9,3,'#ffd257'],[11,7,'#ff7aa8']]){R(g,c,x-1,y,3,1);R(g,c,x,y-1,1,3);}}),
bangko:()=>mk(30,18,g=>{R(g,'#b5763a',2,2,26,3);R(g,'#d9a05c',2,8,26,3);for(const x of[4,23])R(g,'#8a5a35',x,3,3,14);}),
parol:()=>mk(22,34,g=>{R(g,'#8a5a35',10,14,2,19);const p=[];for(let i=0;i<10;i++){const a=-1.571+i*.628,r=i%2?4:9;p.push([11+Math.cos(a)*r,10+Math.sin(a)*r]);}g.fillStyle='#e5503f';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill();O(g,'#ffd257',11,10,3,3);R(g,'#3f8fd0',3,18,2,5);R(g,'#5cb83f',17,18,2,5);}),
banga:()=>mk(18,20,g=>{O(g,'#a8552c',9,12,7,7);O(g,'#c9743f',7,10,4,4);R(g,'#8a4322',5,2,8,4);R(g,'#c9743f',4,2,10,2);}),
sampay:()=>mk(46,28,g=>{R(g,'#8a5a35',2,3,3,24);R(g,'#8a5a35',41,3,3,24);R(g,'#fff6df',5,6,36,1);R(g,'#e5503f',8,7,8,10);R(g,'#3f8fd0',19,7,7,12);R(g,'#ffd257',29,7,8,9);}),
bander:()=>mk(62,32,g=>{R(g,'#8a5a35',1,4,3,27);R(g,'#8a5a35',58,4,3,27);for(let i=0;i<9;i++){const y=6+Math.round(Math.sin(i/8*3.14)*5),c=['#e5503f','#ffd257','#3a9a6c','#3f8fd0'][i%4];R(g,'#fff6df',4+i*6,y,6,1);for(let j=0;j<5;j++)R(g,c,5+i*6+(j>>1),y+1+j,5-(j>>1)*2,1);}}),
bukal:()=>mk(44,40,g=>{O(g,'#9aa0a8',22,31,20,7);O(g,'#5fb4dd',22,30,17,5);R(g,'#b3b9c0',19,13,6,18);O(g,'#b3b9c0',22,14,10,3);O(g,'#8fdcff',22,13,8,2);R(g,'#b3b9c0',20,6,4,8);O(g,'#ffd257',22,5,2,2);}),
papag:()=>mk(34,20,g=>{for(const x of[3,28])R(g,'#4f7d2a',x,8,3,11);R(g,'#7fae3f',1,4,32,6);for(let i=0;i<8;i++)R(g,'#c9dd8a',2+i*4,4,3,5);R(g,'#4f7d2a',1,10,32,2);R(g,'#e5503f',3,2,8,4);R(g,'#ffd257',3,3,8,1);}),
sulo:()=>mk(16,36,g=>{R(g,'#7fae3f',6,11,4,24);R(g,'#b6dc6a',6,11,1,24);R(g,'#4f7d2a',6,18,4,1);R(g,'#4f7d2a',6,27,4,1);R(g,'#5a3419',5,9,6,4);O(g,'#ff7a3a',8,6,3,5);O(g,'#ffd257',8,7,2,3);}),
palawit:()=>mk(18,36,g=>{R(g,'#8a5a35',3,2,12,2);R(g,'#8a5a35',8,3,2,32);for(const[x,n]of[[3,3],[12,3]])for(let i=0;i<n;i++){R(g,'#fffdf5',x+1,4+i*6,1,6);O(g,i%2?'#ffd9c9':'#f2a48c',x+1,8+i*6,2,2);}O(g,'#ffd257',8,21,3,2);}),
payong:()=>mk(36,40,g=>{R(g,'#8a5a35',17,8,2,31);for(let j=0;j<13;j++){const w=Math.round(Math.sqrt(1-((12-j)/13)**2)*16);for(let x=-w;x<w;x++)R(g,['#e5503f','#fffdf5','#3f8fd0','#fffdf5'][((x+18)/5|0)%4],18+x,2+j,1,1);}O(g,'#ffd257',18,2,2,1);})};
// the low hedge round the animals
export const HALAMANG=()=>art('halamang',()=>mk(18,16,g=>{O(g,'#2f6e2f',9,9,8,6);O(g,'#3f8a3a',8,8,6,5);O(g,'#5aa84a',6,5,3,2);}));
export const PALA=k=>art('pal_'+k,PAL[k]);
// a fence piece joins the pieces beside it. m: 1 left, 2 right, 4 above, 8 below
export const BAKOD=(gate,m)=>art('bkd2'+gate+m,()=>mk(16,24,g=>{const Y=8,rail=(a,w)=>{R(g,'#b5763a',a,Y+1,w,2);R(g,'#7a4a22',a,Y+3,w,1);R(g,'#b5763a',a,Y+9,w,2);R(g,'#7a4a22',a,Y+11,w,1);},post=a=>{R(g,'#7a4a22',a-1,Y-4,5,20);R(g,'#d9a05c',a,Y-4,3,19);R(g,'#f0c78a',a,Y-4,1,19);};
 if(gate){rail(1,14);for(let i=0;i<4;i++)R(g,i%2?'#c98f4a':'#e8b878',1+i*4,Y-2,3,17);R(g,'#7a4a22',11,Y+6,2,2);post(1);post(12);return;}
 if(m&4){R(g,'#7a4a22',6,0,4,Y+4);R(g,'#b5763a',7,0,2,Y+3);}if(m&8){R(g,'#7a4a22',6,Y+10,4,6);R(g,'#b5763a',7,Y+10,2,6);}
 if(m&1)rail(0,8);if(m&2)rail(8,8);post(6);if(!(m&12)){post(1);post(11);if(!(m&1))rail(1,6);if(!(m&2))rail(9,6);}}));
// the sign in front of each piece of new land: for sale, field, fruit trees, fish pond
export const KARATULA=k=>art('krt'+k,()=>mk(20,24,g=>{R(g,'#8a5a35',9,11,3,12);R(g,'#7a4a22',1,1,18,12);R(g,'#f0d9a0',2,2,16,10);
 if(!k){R(g,'#b3271b',8,3,2,8);R(g,'#b3271b',10,3,3,1);R(g,'#b3271b',12,4,1,2);R(g,'#b3271b',10,6,3,1);R(g,'#b3271b',6,4,8,1);R(g,'#b3271b',6,6,8,1);}
 else if(k===1)for(let i=0;i<3;i++){R(g,'#8a5632',4,4+i*3,12,1);R(g,'#3f9a45',6+i*3,3+i*3,1,1);}
 else if(k===3){O(g,'#3f9a45',10,6,4,3);R(g,'#8a5a35',9,8,2,3);R(g,'#ffb13a',8,5,2,2);R(g,'#ffb13a',12,6,1,1);}
 else{O(g,'#4fb0dc',10,7,6,3);R(g,'#2f6f9a',7,6,5,2);R(g,'#2f6f9a',12,5,1,4);}}));
// signs over plants: a check on a ripe one, a drop on a dry one. The shape says it, not the color
export const SENYAS=k=>art('sny'+k,()=>k==='ok'?mk(11,9,g=>{R(g,'#3b2414',1,0,9,9);R(g,'#3b2414',0,1,11,7);R(g,'#fffdf5',1,1,9,7);for(const[i,j]of[[0,3],[1,4],[2,5],[3,4],[4,3],[5,2],[6,1]])R(g,'#1f7a35',i+2,j,1,2);}):mk(8,11,g=>{R(g,'#1d1410',3,0,2,11);R(g,'#1d1410',2,2,4,8);R(g,'#1d1410',1,4,6,5);R(g,'#8fdcff',3,2,2,7);R(g,'#8fdcff',2,5,4,3);R(g,'#ffffff',3,5,1,2);}));
