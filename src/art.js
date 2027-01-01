import{DISH}from"./data.js";
import{CLASSIC,PARTS,SKIN,CLOTH,drawMe,signText}from"./anyo.js";
// All art is drawn in code: no image files to load.
// on a painted screen the scene's pen (g.makinis) draws these same marks smooth: see Pen in play.js
const R=(g,c,x,y,w=1,h=1)=>{if(g.makinis)return g.kahon(c,x,y,w,h);g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);};
const O=(g,c,cx,cy,rx,ry=rx)=>{if(g.makinis)return g.ell(c,cx+.5,cy+.5,rx+.5,ry+.5);for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(j*j)/((ry+.4)*(ry+.4)))));R(g,c,cx-w,cy+j,w*2+1,1);}};
const N=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5;return s-Math.floor(s);};
const L=(g,c,x0,y0,x1,y1,t=1)=>{if(g.makinis)return g.guhit(c,x0+t/2,y0+t/2,x1+t/2,y1+t/2,t);const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(g,c,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,t,t);};
const ICON={
kanin:g=>{O(g,'#4a6a9a',8,11,6,4);O(g,'#7fa3d0',8,9,6,3);O(g,'#ffffff',8,7,5,3);R(g,'#e6dfc8',5,7,2,1);R(g,'#e6dfc8',9,5,2,1);R(g,'#e6dfc8',8,8,2,1);R(g,'#f4d23a',6,12,4,1);},
bangus:g=>{O(g,'#8fa3b0',7,8,6,3);O(g,'#d5dfe5',7,9,5,2);R(g,'#5d7380',3,6,7,1);R(g,'#8fa3b0',12,5,3,2);R(g,'#8fa3b0',12,10,3,2);R(g,'#8fa3b0',12,7,2,3);R(g,'#1d2a33',3,7,1,1);R(g,'#b8c8d1',6,8,1,2);R(g,'#b8c8d1',9,8,1,2);},
bayo:g=>{L(g,'#8a5a35',4,1,9,9,3);L(g,'#c98d52',4,1,9,9,1);O(g,'#6e4526',9,12,5,3);O(g,'#c98d52',9,10,5,1);},
sibuyas:g=>{O(g,"#7d2350",8,10,6,5);O(g,"#b0447a",7,9,5,4);R(g,"#e39abf",4,7,2,3);R(g,"#8f2c5e",8,5,1,9);R(g,"#5cb83f",7,1,1,5);R(g,"#7fd04f",9,2,1,4);R(g,"#e8d9b0",7,15,3,1);},
palay:g=>{for(let i=0;i<5;i++){L(g,'#8d9a2d',8,15,3+i*2.5,5);R(g,'#f2c83f',2+i*2.6,2+Math.abs(i-2),2,5);}},
kamatis:g=>{O(g,'#b92b20',8,9,6,5);O(g,'#e5402f',7,8,5,4);R(g,'#ff9a83',4,6,2,2);R(g,'#2f8f3a',5,3,7,2);R(g,'#2f8f3a',8,1,1,3);},
talong:g=>{for(let i=0;i<10;i++)O(g,i>6?'#551f78':'#6a2c91',5+i*.6,5+i*.8,2+(i>3?1:0));R(g,'#a565c9',5,6,1,4);R(g,'#2f8f3a',2,2,5,3);R(g,'#2f8f3a',2,0,1,3);},
sitaw:g=>{for(let i=0;i<4;i++){L(g,i%2?'#3fa648':'#7fd04f',3+i*3,2,2+i*3.4,14,2);}R(g,'#c79a5a',2,7,13,2);},
kangkong:g=>{L(g,'#7fd04f',8,15,8,5);for(const[a,b]of[[4,5],[12,5],[8,3],[4,10],[12,10]]){O(g,'#2f8f3a',a,b,2,3);R(g,'#62bd54',a,b-2,1,4);}},
labanos:g=>{for(let i=0;i<9;i++)O(g,'#f4f4ee',8,6+i,i<5?3:Math.max(0,7-i));R(g,'#d3d8cf',10,6,1,5);O(g,'#3fa648',5,2,2,2);O(g,'#2f8f3a',10,2,2,2);},
gabi:g=>{O(g,'#6b4a35',8,9,6,5);O(g,'#8a634a',7,8,4,3);for(let i=0;i<3;i++)R(g,'#523626',4,6+i*3,9,1);},
sampalok:g=>{for(let i=0;i<11;i++)O(g,i%4===3?'#7d4c22':'#a86a32',3+i,5+Math.sin(i/3)*4+2,2);R(g,'#d69a5b',5,7,3,1);},
baboy:g=>{R(g,'#c84f4f',2,4,12,9);R(g,'#f7c9bd',2,4,12,2);R(g,'#f7c9bd',2,8,12,2);R(g,'#e98a80',2,6,12,2);R(g,'#8f2f30',2,13,12,1);},
manok:g=>{O(g,'#d98b3d',6,7,5,4);O(g,'#efae5f',5,6,3,2);L(g,'#f6f1e4',10,10,13,13,2);R(g,'#f6f1e4',13,14,2,1);},
tilapia:g=>{O(g,'#6f7f78',7,8,6,4);O(g,'#a9b8a8',7,9,5,3);R(g,'#4c5a55',4,4,7,1);for(const x of[5,8,11])R(g,'#5d6d66',x,6,1,5);R(g,'#6f7f78',12,5,3,7);R(g,'#1d2a33',3,7,1,1);R(g,'#e58a7a',5,11,4,1);},hito:g=>{O(g,'#4a4640',7,8,6,3);O(g,'#8b8272',6,10,5,1);R(g,'#4a4640',12,6,3,4);R(g,'#f4efe0',3,7,1,1);R(g,'#4a4640',0,9,3,1);R(g,'#4a4640',0,12,3,1);R(g,'#4a4640',1,11,2,1);},itlogitik:g=>{O(g,'#8fb6ac',8,9,5,6);O(g,'#c8e2d8',7,8,3,4);},
itlog:g=>{O(g,'#e8c49c',8,9,5,6);O(g,'#f8dfc0',7,8,3,4);},
bawang:g=>{O(g,'#e9e2ee',8,10,5,4);R(g,'#e9e2ee',7,3,3,5);R(g,'#b9a4c9',6,8,1,6);R(g,'#b9a4c9',10,8,1,6);},
luya:g=>{O(g,'#d7a75b',6,9,4,3);O(g,'#d7a75b',11,7,3,2);O(g,'#d7a75b',7,4,2,2);R(g,'#a97a35',4,9,5,1);}};
Object.assign(ICON,{
niyog:g=>{O(g,'#6e4526',8,9,6,5);O(g,'#8f6238',7,8,4,3);R(g,'#3d2413',6,6,1,2);R(g,'#3d2413',9,6,1,2);R(g,'#3d2413',7,9,2,1);},
papaya:g=>{O(g,'#4c9a3c',8,9,4,6);O(g,'#8cc94f',7,8,2,4);R(g,'#f2a33a',10,11,2,3);R(g,'#5a3a1c',7,1,2,2);},
kalamansi:g=>{for(const[a,b]of[[5,9],[11,8],[8,12]]){O(g,'#5f9f2c',a,b,3,3);O(g,'#a8d048',a-1,b-1,1,1);R(g,'#eef6a0',a-1,b-2,1,1);}L(g,'#3f7a2a',8,6,11,2,1);O(g,'#4c9f48',12,3,2,1);},
malunggay:g=>{L(g,'#5a8f35',8,15,8,3);for(let i=0;i<5;i++){O(g,i%2?'#4fae3f':'#2f8f3a',4,4+i*2.3,2,1);O(g,i%2?'#2f8f3a':'#4fae3f',12,4+i*2.3,2,1);}},
mangga:g=>{O(g,'#f2a33a',8,9,5,5);O(g,'#ffd257',7,8,3,3);R(g,'#5a3a1c',9,2,1,3);O(g,'#2f8f3a',12,3,2,1);},
gatas:g=>{R(g,'#dfe9ee',4,5,8,10);R(g,'#fff',5,6,3,8);R(g,'#b5c4cc',5,2,6,3);R(g,'#4a8fc0',4,9,8,3);},
toyo:g=>{R(g,'#3b1f12',5,5,6,10);R(g,'#e5402f',6,1,4,3);R(g,'#3b1f12',7,3,2,3);R(g,'#f2cf6a',5,9,6,3);},
suka:g=>{R(g,'#e9e3c4',5,5,6,10);R(g,'#2f8f3a',6,1,4,3);R(g,'#e9e3c4',7,3,2,3);R(g,'#8cc94f',5,9,6,3);},
buntot:g=>{for(const[a,b]of[[5,6],[11,7],[7,12]]){O(g,'#a53c38',a,b,3,3);O(g,'#f4e3cf',a,b,1,1);}},
mani:g=>{O(g,'#d2a066',6,5,3,3);O(g,'#d2a066',9,10,4,4);R(g,'#a9743f',5,5,1,1);R(g,'#a9743f',8,9,1,1);R(g,'#a9743f',10,11,1,1);},
yelo:g=>{R(g,'#a9dcf0',3,4,10,10);R(g,'#e2f6fd',4,5,5,4);R(g,'#7fbfdb',3,12,10,2);},
tanglad:g=>{for(let i=0;i<5;i++)L(g,i%2?'#8cc94f':'#4fae3f',7+i*.6,15,2+i*3,1);R(g,'#f0e6b8',6,11,4,4);},
litson:g=>{O(g,'#f2a6a0',8,9,6,4);O(g,'#f7c4bd',5,8,3,3);R(g,'#d9746e',2,8,3,2);R(g,'#2b1a12',5,6,1,1);R(g,'#f2a6a0',4,12,2,3);R(g,'#f2a6a0',11,12,2,3);},
darak:g=>{R(g,'#c9a56a',3,5,10,10);R(g,'#dcc08a',4,6,4,8);R(g,'#8f6728',5,3,6,2);R(g,'#f2c83f',7,9,3,3);},
bato:g=>{O(g,'#767f88',8,10,6,4);O(g,'#a4adb5',7,9,4,2);},
kahoy:g=>{R(g,'#8a5a35',2,6,12,4);R(g,'#6e4526',2,10,12,4);O(g,'#d2a066',13,8,1,2);O(g,'#d2a066',13,12,1,1);},
patubig:g=>{R(g,'#7fae45',7,4,3,11);R(g,'#5a8f35',7,8,3,1);L(g,'#62bcdb',8,3,2,6);L(g,'#62bcdb',8,3,14,6);R(g,'#bfe3f2',1,7,2,2);R(g,'#bfe3f2',13,7,2,2);},
itak:g=>{L(g,'#7a4a26',3,14,6,11,2);L(g,'#cfd8dd',7,10,13,3,3);L(g,'#fff',8,9,13,4);},
asarol:g=>{L(g,'#a9743f',3,14,11,4,2);R(g,'#8d969e',9,1,5,3);R(g,'#cfd8dd',12,3,3,4);},
palakol:g=>{L(g,'#a9743f',4,14,10,4,2);O(g,'#8d969e',11,5,3,3);R(g,'#e3e8eb',13,3,2,5);},
maso:g=>{L(g,'#a9743f',4,14,9,6,2);R(g,'#6f7880',5,2,9,5);R(g,'#a4adb5',5,2,9,2);},
regadera:g=>{R(g,'#4a8fc0',4,7,7,7);R(g,'#7fbfe4',5,8,2,5);L(g,'#4a8fc0',11,11,14,6,2);L(g,'#356d96',5,6,9,3);R(g,'#356d96',9,4,1,3);},
binhi:g=>{R(g,'#6e4526',2,0,12,16);R(g,'#f6e7c4',3,1,10,14);R(g,'#3f9a45',3,1,10,3);R(g,'#86d15c',3,3,10,1);R(g,'#dcc597',3,13,10,2);R(g,'#2f8f3d',7,8,2,4);R(g,'#55b84c',4,6,3,3);R(g,'#55b84c',9,5,3,3);}});
const dish=(g,o)=>{O(g,'rgba(0,0,0,.25)',16,21,13,2);if(o.leaf){O(g,'#2f8f3a',16,15,15,6);R(g,'#62bd54',2,15,28,1);}else if(!o.pot){O(g,'#c9d6dc',16,16,14,6);O(g,'#f4f8f8',16,14,14,5);}if(o.pot){O(g,'#7d3d22',16,15,14,7);O(g,'#a9552f',16,12,14,5);}O(g,o.base,16,13,11,o.tall?6:4);(o.bits||[]).forEach((c,i)=>{const a=i*2.4,x=16+Math.cos(a)*(3+i%3*3),y=13+Math.sin(a)*2.6-(o.tall?2:0);R(g,c,x-1,y-1,4,2);R(g,'rgba(255,255,255,.45)',x-1,y-1,1,1);});};
const mk=(w,h,f,ol='#2b1a12')=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});f(g);g.setTransform(1,0,0,1,0,0);
 if(ol){const d=g.getImageData(0,0,w,h).data,a=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>200;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))R(g,ol,x,y);}return c;};
const memo={},art=(k,f)=>{let c=memo[k];if(!c){c=memo[k]=f();c._k=k;}return c;};
// fish: [body, belly, fin, shape]
const ISDANG=(a,b,c,k)=>g=>{if(k==='ulang'){for(let i=0;i<5;i++)O(g,i%2?a:b,12-i*2,5+Math.round(i*1.6),3,2);L(g,c,13,4,15,0);L(g,c,11,4,10,0);R(g,c,2,12,3,2);R(g,'#2b1a12',13,4,1,1);for(let i=0;i<3;i++)R(g,c,7+i*2,11-i,1,3);return;}if(k==='igat'){for(let i=0;i<14;i++)R(g,i%3?a:b,1+i,7+Math.round(Math.sin(i*.7)*3),2,4);R(g,'#fff',2,8,1,1);return;}const h=k==='long'?2:5;O(g,a,6,8,6,h);O(g,b,6,9,5,Math.max(1,h-2));R(g,a,11,5,3,2);R(g,a,11,10,3,2);R(g,a,11,7,2,3);R(g,c,4,8-h,5,1);R(g,'#1d2a33',2,7,1,1);if(k==='long')for(let i=0;i<3;i++)R(g,c,4+i*3,8,1,1);};
Object.assign(ICON,{gurami:ISDANG('#d9a24a','#f2cf8a','#b5702a','tall'),biya:ISDANG('#a98a5a','#d9c08a','#6e5230','long'),dalag:ISDANG('#4f5a3a','#8a945a','#2b3320','long'),ulang:ISDANG('#7fa3b0','#a9c8d2','#4a6a8a','ulang'),igat:ISDANG('#3f4a4a','#5f6e6a','#2b3333','igat'),
pandesal:g=>{O(g,'#b5702a',8,10,6,4);O(g,'#e0a050',8,9,6,4);O(g,'#f2c98a',7,7,4,1);for(const[x,y]of[[5,9],[9,10],[11,8],[7,11]])R(g,'#fbe6b8',x,y,1,1);},
harina:g=>{R(g,'#d9c49a',3,4,10,11);R(g,'#f7efd8',3,6,10,8);R(g,'#d9c49a',5,2,6,2);R(g,'#b98955',4,4,8,1);R(g,'#5cb83f',7,8,2,5);R(g,'#5cb83f',5,9,6,1);R(g,'#5cb83f',5,11,6,1);},
atsara:g=>{R(g,'#cfe6ee',3,4,10,11);R(g,'#f2b93f',4,6,8,8);for(const[x,y,c]of[[5,7,'#e5503f'],[9,9,'#5cb83f'],[6,11,'#fff1c0'],[10,12,'#e5503f']])R(g,c,x,y,2,1);R(g,'#8a5a35',4,1,8,3);R(g,'#fffdf5',4,6,1,6);},
maalat:g=>{O(g,'#b02d4a',8,9,5,6);O(g,'#d8577a',7,8,3,4);R(g,'#f3a9bd',6,5,2,2);},
daing:g=>{O(g,'#b5702a',7,8,6,5);O(g,'#e0a050',7,8,5,4);R(g,'#8a4f1c',2,8,10,1);for(const x of[4,6,8,10])R(g,'#8a4f1c',x,5,1,7);R(g,'#b5702a',12,5,3,7);R(g,'#1d2a33',3,6,1,1);},
pamingwit:g=>{L(g,'#8a5a35',2,14,12,2,2);L(g,'#c98d52',2,13,11,2,1);R(g,'#cfd8dd',13,3,1,8);O(g,'#e5503f',13,12,1,1);R(g,'#fffdf5',13,11,1,1);R(g,'#5a6068',4,10,3,3);}});
ICON.kamay=g=>{const s='#e0a878',d='#2b1a12';for(const[x,y,h]of[[4,2,8],[7,1,9],[10,2,8]]){R(g,d,x-1,y-1,4,h);R(g,s,x,y,2,h);}R(g,d,1,6,3,5);R(g,s,2,7,2,3);R(g,d,3,8,10,7);R(g,s,3,8,9,6);R(g,'#f2c79c',4,9,3,3);R(g,'#3f74b5',4,14,7,2);};
Object.assign(ICON,{kawayan:g=>{for(const x of[2,6,10]){R(g,'#7fae3f',x,1,3,13);R(g,'#b6dc6a',x,1,1,13);R(g,'#4f7d2a',x,5+x%4,3,1);}R(g,'#c9a05c',1,7,13,2);},
kabute:g=>{R(g,'#fff6df',5,7,4,7);O(g,'#b5602c',7,5,6,4);O(g,'#d98a4a',6,4,4,2);R(g,'#f8e0b8',4,3,2,1);R(g,'#f8e0b8',9,5,2,1);R(g,'#f3d9a8',3,8,9,1);},
kabibe:g=>{O(g,'#ffd9c9',8,8,6,4);R(g,'#f08a78',4,5,1,6);R(g,'#f08a78',6,4,1,8);R(g,'#f08a78',8,4,1,8);R(g,'#f08a78',10,4,1,8);R(g,'#f08a78',12,6,1,5);R(g,'#f2a48c',6,12,5,2);},
lana:g=>{O(g,'#d8c8a4',8,8,6,6);O(g,'#fbf5e6',7,7,5,5);for(const[a,b,c,d]of[[3,8,8,3],[4,11,11,4],[7,12,13,6]])L(g,'#cbb88f',a,b,c,d,1);L(g,'#cbb88f',9,9,12,12,1);L(g,'#fbf5e6',11,13,15,14,1);R(g,'#fbf5e6',14,12,1,2);},
pulot:g=>{R(g,'#f2b93f',3,4,10,10);R(g,'#ffdf8a',4,5,2,7);R(g,'#fff6df',3,1,10,3);R(g,'#c98a1f',3,12,10,2);R(g,'#8a4f12',6,7,4,3);}});
// a seed packet: folded top in the color of the plant, and a full picture of what grows from it
const PAKETE={kangkong:'#3f9a45',kamatis:'#d8432f',talong:'#7a3aa3',sitaw:'#5aa83c',labanos:'#d66a94',gabi:'#8a5a3a',sibuyas:'#b0447a',bawang:'#8f86b8',luya:'#d1963a',palay:'#c99a1e'};
const pakete=k=>mk(22,25,g=>{const c=PAKETE[k]||'#3f9a45';R(g,'#4a2c17',0,0,22,25);R(g,'#fbf1d8',1,1,20,23);R(g,c,1,1,20,4);R(g,'rgba(255,255,255,.35)',1,1,20,1);for(let i=2;i<21;i+=3)R(g,'rgba(43,26,18,.35)',i,4,2,1);R(g,c,1,22,20,2);R(g,'#e6d3a6',20,5,1,17);g.drawImage(mk(18,18,q=>{q.translate(1,1);ICON[k](q);}),2,5);});
const icon=k=>k.startsWith('s_')?art('i_'+k,()=>pakete(k.slice(2))):art('i_'+k,()=>mk(18,18,g=>{g.translate(1,1);if(ICON[k])ICON[k](g);}));
// cup: 1 = a coconut, 2 = a glass, 3 = a mug. A key like adobo_2 is your own timpla: the same dish in another color
const cup=(g,o)=>{const c=o.base;O(g,'rgba(0,0,0,.25)',16,22,9,2);
 if(o.cup===1){O(g,'#3f8f3a',16,14,9,8);O(g,'#62bd54',13,12,4,5);O(g,'#fffdf5',16,7,6,2);O(g,c,16,7,4,1);L(g,'#e5503f',18,6,22,0,1);}
 else if(o.cup===2){R(g,'#cfe6ee',10,3,13,19);R(g,c,11,7,11,14);R(g,'rgba(255,255,255,.6)',12,8,2,11);R(g,'#eef6fa',15,8,4,3);L(g,'#e5503f',18,6,22,0,1);}
 else{R(g,'#e5503f',9,7,14,14);R(g,'#b0392e',9,18,14,3);R(g,'#f4f8f8',9,10,14,2);R(g,'#b0392e',23,10,4,2);R(g,'#b0392e',25,10,2,7);R(g,'#b0392e',23,15,4,2);R(g,c,10,6,12,2);}};
const artOf=s=>{const[k,t]=s.split('_'),d=DISH[k];return d&&(t?{...d.art,base:d.tw[t-1][2]}:d.art);};
const plate=k=>art('p_'+k,()=>mk(34,26,g=>{g.translate(1,1);const o=artOf(k);if(o&&o.cup)return cup(g,o);dish(g,(o?{art:o}:{art:{base:'#8fb35a',bits:['#e5402f','#2f8f3a','#f2cf6a','#2f8f3a','#6a2c91','#5cb83f']}}).art);}));
// People: 26x34, feet at y=32
const person=(o,dir,fr=0,pose='')=>o.av?art('me'+o.code+dir+fr+pose,()=>mk(26,34,g=>drawMe(g,R,O,o.av,dir,fr,pose))):art('h'+o.id+dir+fr+pose,()=>mk(26,34,g=>{
 const b=fr%2,side=dir==='l'||dir==='r';if(dir==='l'){g.translate(26,0);g.scale(-1,1);}
 const sk=o.skin||'#e0a070',hi='#f2bd8d',hr=o.hair||'#3a2218',leg=(x,w,h)=>{R(g,o.pants,x,26,w,h-2);R(g,o.shoe||'#6e3b1e',x,24+h,w,2);};
 if(o.skirt){R(g,o.pants,8,24,10,6);R(g,o.pants,7,27,12,3);R(g,'#6e3b1e',9+(fr===1?-1:0),30,3,2);R(g,'#6e3b1e',14+(fr===3?1:0),30,3,2);}
 else if(side){if(fr===1){leg(7,4,5);leg(15,4,5);}else if(fr===3){leg(10,4,6);leg(13,3,4);}else{leg(10,3,6);leg(13,3,6);}}
 else{leg(9,3,fr===3?4:6);leg(14,3,fr===1?4:6);}
 const y=19+b;
 if(side){R(g,o.shirt,9,y,8,8-b);R(g,o.pants,9,y+5,8,3-b);R(g,o.trim,10,y,2,6);}
 else{R(g,o.shirt,8,y,10,8-b);R(g,o.pants,8,y+5,10,3-b);R(g,o.trim,9,y,2,6);R(g,o.trim,15,y,2,6);if(dir==='u')R(g,o.trim,9,y+3,8,2);}
 const arm=(x,yy,h)=>{R(g,o.shirt,x,yy,3,h-2);R(g,sk,x,yy+h-2,3,2);};
 if(pose==='lift'){for(const x of side?[8,15]:[5,18]){R(g,sk,x,7,3,5);R(g,o.shirt,x,12,3,9);}}
 else if(pose==='work'){if(side){R(g,o.shirt,13,y+1,5,3);R(g,sk,18,y+1,3,3);}else if(dir==='d'){R(g,o.shirt,7,y+1,3,4);R(g,o.shirt,16,y+1,3,4);R(g,sk,10,y+4,6,3);}else{R(g,o.shirt,6,y,3,3);R(g,o.shirt,17,y,3,3);}}
 else if(!side){arm(5,y+1-(fr===1?1:0),6);arm(18,y+1-(fr===3?1:0),6);}
 const h=7+b;
 R(g,dir==='u'?hr:sk,7,h,12,13);R(g,dir==='u'?hr:sk,6,h+2,14,9);
 if(dir==='d'){R(g,hi,8,h+5,8,3);R(g,hr,6,h,14,4);R(g,hr,6,h+4,2,4);R(g,hr,18,h+4,2,4);R(g,hr,9,h+4,3,1);R(g,hr,15,h+4,2,1);for(const x of[9,15]){R(g,'#2b1a12',x,h+6,2,4);R(g,'#fff',x,h+6,1,1);}R(g,'#f08a78',7,h+10,2,1);R(g,'#f08a78',17,h+10,2,1);R(g,'#b0513f',12,h+11,2,1);}
 if(side){R(g,hi,14,h+5,4,3);R(g,hr,6,h,13,4);R(g,hr,6,h+3,6,7);R(g,sk,10,h+7,2,3);R(g,'#2b1a12',15,h+6,2,4);R(g,'#fff',16,h+6,1,1);R(g,'#f08a78',14,h+10,2,1);R(g,sk,20,h+8,1,2);}
 if(dir==='u'){R(g,'rgba(255,255,255,.12)',9,h+2,6,2);R(g,sk,10,h+12,6,1);}
 if(o.bun){O(g,hr,side?7:13,h-2,4,3);R(g,'#fff',side?6:12,h-4,2,1);}
 if(o.hat){for(let j=0;j<9;j++){const w=3+j*2.5|0;R(g,j>7?'#b98535':j%3===2?'#d9a94c':'#f0cb72',13-w/2,h-7+j,w,1);}R(g,'#fbe6a6',10,h-3,2,4);R(g,o.trim,8,h,10,1);}
 if(!side||pose)return;const ax=fr===1?10:fr===3?14:12;arm(ax,y+1,6);
}));
const lookOf=l=>({av:l,code:PARTS.map(k=>l[k]).join('.')});
const WHO={me:{id:'me',sign:'',...lookOf(CLASSIC)},
lola:{id:'lola',shirt:'#b07ad0',trim:'#cda2e4',pants:'#8a56ad',hair:'#d9d6dc',bun:1,skirt:1,skin:'#d4966a'},
nena:{id:'nena',shirt:'#ef6f5e',trim:'#fff1d8',pants:'#3a9a7c',hair:'#2a1a16',bun:1,skirt:1},
v1:{id:'v1',shirt:'#f2b93f',trim:'#fff',pants:'#5a4636',hair:'#2a1a16'},v2:{id:'v2',shirt:'#5fb4dd',trim:'#fff',pants:'#d8574b',hair:'#5a3018',bun:1,skirt:1},v3:{id:'v3',shirt:'#7cc455',trim:'#e8ffd0',pants:'#3b4f7a',hair:'#1f1512',hat:1}};
Object.assign(WHO,{liza:{id:'liza',shirt:'#5fb4dd',trim:'#fff',pants:'#d8574b',hair:'#5a3018',bun:1,skirt:1},ben:{id:'ben',shirt:'#7cc455',trim:'#e8ffd0',pants:'#3b4f7a',hair:'#1f1512',hat:1},dong:{id:'dong',shirt:'#f2b93f',trim:'#fff',pants:'#5a4636',hair:'#2a1a16',skin:'#c98a58'}});
// school uniforms
for(const[i,hair,skin]of[[0,'#1f1512','#c98a58'],[1,'#2a1a16','#a8703f']]){WHO['bata'+i]={id:'bata'+i,shirt:'#fbfbf6',trim:'#cfd8dc',pants:'#b59a62',hair,skin};WHO['dalaga'+i]={id:'dalaga'+i,shirt:'#fbfbf6',trim:'#cfd8dc',pants:'#2f4f8a',hair,skin,skirt:1,bun:i};}
Object.assign(WHO,{obrero1:{id:'obrero1',shirt:'#e8782e',trim:'#ffd257',pants:'#4a5a78',hair:'#2a1a16',skin:'#c98a58'},obrero2:{id:'obrero2',shirt:'#4f9a58',trim:'#e8d9b0',pants:'#5a4630',hair:'#3a2218',skin:'#e0a070'},sorbetero:{id:'sorbetero',shirt:'#f6f1e2',trim:'#d0392e',pants:'#5a4a3a',hair:'#8a8a8a',skin:'#b97a4a'},tess:{id:'tess',shirt:'#f4f8f8',trim:'#4fb3a0',pants:'#f4f8f8',hair:'#2a1a16',bun:1,skirt:1,skin:'#c98a58'},celia:{id:'celia',shirt:'#c84f7a',trim:'#fff1d8',pants:'#3b4f7a',hair:'#5a5560',bun:1,skirt:1,skin:'#c98a58'},isko:{id:'isko',shirt:'#3f7fb0',trim:'#e8d9b0',pants:'#4a3a2c',hair:'#d8d4cc',skin:'#a8703f'},puring:{id:'puring',shirt:'#3fa08a',trim:'#d8f3e4',pants:'#e0913a',hair:'#2a1a16',bun:1,skirt:1,skin:'#c98a58'},tonyo:{id:'tonyo',shirt:'#f4f4ee',trim:'#c84f4f',pants:'#5a4636',hair:'#1f1512'},totoy:{id:'totoy',shirt:'#e5503f',trim:'#ffd257',pants:'#2f3b52',hair:'#2a1a16',skin:'#c98a58'},nene:{id:'nene',shirt:'#ffd257',trim:'#fff',pants:'#d8574b',hair:'#2a1a16',bun:1,skirt:1},rey:{id:'rey',shirt:'#f7f0dc',trim:'#d9c48e',pants:'#2f3b52',hair:'#6a6570'},joy:{id:'joy',shirt:'#4f78c4',trim:'#fff',pants:'#33508c',hair:'#2a1a16',skirt:1},kai:{id:'kai',shirt:'#2fb0a8',trim:'#ffd257',pants:'#e5503f',hair:'#5a3018',skin:'#b5764a'},andres:{id:'andres',shirt:'#b9a27a',trim:'#e6d7b0',pants:'#5a4636',hair:'#e2dfe4',skin:'#c98a58'}});
const tree=(k,ready)=>art('t'+k+ready,()=>k==='niyog'?mk(46,58,g=>{for(let i=0;i<34;i++)R(g,i%5?(i%5<3?'#b98955':'#a07142'):'#7d5430',21-Math.sin(i/11)*4,55-i,i<4?6:4,1);const cx=20,cy=19;for(const[dx,d]of[[-17,9],[-18,-1],[-9,-10],[9,-11],[19,-1],[19,10],[2,-14]])for(let i=0;i<=20;i++){const t=i/20,a=cx+2+dx*t,b=cy+d*t+t*t*7,w=i<15?4:2;R(g,'#2f8f3d',a,b+1,2,w);R(g,i%3?'#58b94e':'#8fdc68',a,b,2,2);}if(ready)for(const[a,b]of[[17,22],[23,23],[20,25]]){O(g,'#7a4d29',a,b,2,2);R(g,'#b98955',a-1,b-1,1,1);}})
:k==='papaya'?mk(34,50,g=>{R(g,'#a98d63',15,20,4,28);for(let i=0;i<7;i++)R(g,'#84693f',15,22+i*4,4,1);for(const[a,b]of[[6,13],[28,13],[10,5],[24,5],[17,3],[4,20],[30,20]]){L(g,'#6fae45',17,18,a,b);O(g,'#2f8f3d',a,b,4,2);O(g,'#63bd50',a-1,b-1,2,1);}if(ready)for(const[a,b]of[[13,23],[20,24],[17,27]]){O(g,'#8cc94f',a,b,2,3);R(g,'#f2a33a',a,b+1,2,2);}})
:k==='kalamansi'?mk(30,34,g=>{R(g,'#8a5a35',13,22,4,10);R(g,'#6e4526',11,30,8,2);for(const[a,b,r]of[[15,13,10],[9,17,6],[21,17,6]])O(g,'#1f7038',a,b,r,r-1);for(const[a,b,r]of[[14,11,7],[9,16,4],[20,15,4]])O(g,'#37974a',a,b,r,r-1);for(let i=0;i<9;i++)R(g,'#7cc563',6+N(i,2)*17,5+N(i,5)*15,2,1);if(ready)for(const[a,b]of[[10,12],[18,9],[21,17],[14,18],[7,18]]){O(g,'#b9d94a',a,b,1,1);R(g,'#eef6a0',a-1,b-1,1,1);}})
:mk(44,54,g=>{const C={sampalok:['#2f7a3a','#4c9f48','#7cc563'],mangga:['#1f7038','#37974a','#68bd5a'],malunggay:['#4c9a3c','#74bd4f','#a8e070'],puno:['#2a7d40','#45a852','#86d068']}[k];
 R(g,'#8a5a35',18,36,8,15);R(g,'#a9743f',19,36,3,15);R(g,'#6e4526',15,49,4,3);R(g,'#6e4526',25,49,4,3);
 for(const[a,b,r]of[[22,20,16],[12,27,10],[32,27,10],[22,30,11],[14,15,9],[30,15,9]])O(g,C[0],a,b,r,r-1);
 for(const[a,b,r]of[[20,17,13],[11,25,7],[31,24,7],[21,28,7]])O(g,C[1],a,b,r,r-2);
 for(let i=0;i<26;i++){const a=8+N(i,3)*27,b=6+N(3,i)*27;R(g,i%3?C[2]:C[0],a,b,3,1);R(g,i%3?C[2]:C[0],a+1,b-1,2,1);}O(g,C[2],15,11,5,3);
 if(ready)for(const[a,b]of[[11,24],[19,29],[28,26],[33,20],[22,18],[14,15]]){if(k==='mangga'){O(g,'#f9b233',a,b,2,2);R(g,'#ffe08a',a-1,b-1,1,1);}else if(k==='sampalok'){R(g,'#9a6231',a,b,2,5);R(g,'#c98a4d',a,b,1,4);}else if(k==='malunggay')R(g,'#fff6cf',a,b,2,2);}}));
const KUBO=()=>art('kubo',()=>mk(104,98,g=>{
 for(const a of[17,36,64,83])R(g,'#6e4526',a,76,4,19);R(g,'#4a2d1a',20,78,64,6);
 R(g,'#d9ae6c',15,48,74,30);for(let j=0;j<30;j+=3)for(let i=0;i<72;i+=6)R(g,(i/6+j/3)%2?'#c4954f':'#e8c586',15+i,48+j,6,2);
 R(g,'#8a5a35',15,75,74,4);R(g,'#8a5a35',15,48,3,30);R(g,'#8a5a35',86,48,3,30);
 R(g,'#8a5a35',43,50,18,28);R(g,'#5a3419',45,52,14,26);R(g,'#7a4a26',46,53,5,25);R(g,'#7a4a26',53,53,5,25);R(g,'#f2cf6a',56,65,2,2);
 for(const x of[22,68]){R(g,'#8a5a35',x,54,15,14);R(g,'#6fb7d6',x+2,56,11,10);R(g,'#bfe9f7',x+3,57,4,4);R(g,'#8a5a35',x+7,56,1,10);R(g,'#b5763a',x-2,67,19,3);for(let i=0;i<4;i++){O(g,'#4fae3f',x+1+i*4,66,2,1);R(g,i%2?'#f08ab0':'#ffd257',x+1+i*4,64,2,2);}}
 for(let j=0;j<44;j++){const w=22+j*1.75|0;R(g,j%7===6?'#8f6728':j%7===0?'#f0cb72':j%7<4?'#d6a54b':'#bf8c3a',52-w/2,5+j,w,1);}
 for(let j=0;j<6;j++)for(let i=0;i<16;i++){const w=22+(j*7+6)*1.75;if(i*6<w-3)R(g,'#8f6728',52-w/2+i*6+(j%2)*3,9+j*7,1,4);}
 for(let i=0;i<17;i++)R(g,i%2?'#bf8c3a':'#d6a54b',3+i*5.8,48,5,3+i%2*2);
 R(g,'#a87530',38,2,28,5);R(g,'#f0cb72',39,2,26,2);
 L(g,'#8a5a35',44,79,42,96,2);L(g,'#8a5a35',59,79,61,96,2);for(let j=0;j<4;j++){R(g,'#c79a5a',43,81+j*4,19,2);}
}));
const COOP=()=>art('coop',()=>mk(58,50,g=>{R(g,'#c98d52',6,22,46,26);for(let i=0;i<46;i+=6)R(g,'#a86f3a',6+i,22,1,26);R(g,'#4a2d1a',12,32,11,16);R(g,'#f2cf6a',14,43,7,4);R(g,'#8a5a35',30,28,16,11);for(let i=0;i<5;i++)R(g,'#f2e3bd',32+i*3,29,1,9);for(let j=0;j<20;j++){const w=26+j*1.5;R(g,j%5===4?'#9c3527':j%5?'#cf5340':'#ec7a62',29-w/2,3+j,w,1);}R(g,'#fff1d8',25,9,8,6);R(g,'#ef6f5e',27,11,4,3);}));
const STALL=()=>art('stall',()=>mk(58,56,g=>{R(g,'#8a5a35',4,14,3,40);R(g,'#8a5a35',51,14,3,40);R(g,'#b5763a',4,36,50,18);for(let i=0;i<50;i+=8)R(g,'#965d2b',4+i,38,1,16);R(g,'#e8c586',2,33,54,4);for(let i=0;i<9;i++){R(g,i%2?'#fff1d8':'#e5503f',2+i*6,4,6,12);R(g,i%2?'#e3d2b0':'#b8392c',2+i*6,14,6,3);}for(const[x,c]of[[7,'#e5402f'],[16,'#7a35a0'],[39,'#8cc94f'],[47,'#f2a33a']]){R(g,'#965d2b',x-2,30,8,4);O(g,c,x+2,29,3,1);R(g,'rgba(255,255,255,.6)',x+1,28,1,1);}}));
const OBJ=(k)=>art('o'+k,()=>({
rock:()=>mk(18,18,g=>{O(g,'#8a8f98',9,10,7,6);O(g,'#b3b9c0',8,8,5,4);R(g,'#e4e8ea',5,6,4,2);R(g,'#666c76',11,12,4,2);R(g,'#666c76',7,14,5,1);}),
stump:()=>mk(18,18,g=>{R(g,'#8a5a35',3,7,12,9);R(g,'#6e4526',3,13,3,4);R(g,'#6e4526',12,13,3,4);O(g,'#e0b478',9,6,6,3);O(g,'#b98455',9,6,3,1);R(g,'#63bd50',2,14,3,2);}),
weed:()=>mk(18,18,g=>{for(let i=0;i<6;i++){const a=3+i*2.3;L(g,i%2?'#3c9440':'#74c653',a+1,16,a+(i-2.5)*1.2,4+N(i,2)*5,2);}R(g,'#f08ab0',5,5,2,2);R(g,'#fff6cf',12,6,2,2);}),
itlog:()=>mk(18,18,g=>{O(g,'#f3dcc0',9,11,3,4);R(g,'#fff',8,9,1,2);}),
patubig:()=>mk(18,26,g=>{R(g,'#7fae45',7,6,4,18);R(g,'#a8d468',7,6,1,18);for(let i=0;i<3;i++)R(g,'#5a8f35',7,10+i*5,4,1);R(g,'#7fae45',3,5,12,3);}),
crate:()=>mk(22,22,g=>{R(g,'#b5763a',2,6,18,14);R(g,'#d9a05c',2,6,18,3);R(g,'#8a5a35',2,12,18,1);R(g,'#8a5a35',2,6,2,14);R(g,'#8a5a35',18,6,2,14);O(g,'#e5402f',7,5,2,2);O(g,'#f2c83f',12,5,2,2);O(g,'#4fae3f',16,5,1,2);}),
poso:()=>mk(22,30,g=>{R(g,'#8a8f98',3,22,16,6);R(g,'#4ba7cf',5,22,12,3);R(g,'#3f8f5a',9,8,5,15);R(g,'#6fc98a',9,8,2,15);R(g,'#3f8f5a',4,12,6,3);L(g,'#2d6b43',11,6,18,11,2);O(g,'#3f8f5a',11,6,3,2);}),
board:()=>mk(24,28,g=>{R(g,'#8a5a35',4,14,3,13);R(g,'#8a5a35',17,14,3,13);R(g,'#b5763a',2,4,20,13);R(g,'#8f6728',1,2,22,3);R(g,'#fff6df',4,7,7,8);R(g,'#ffd257',13,7,6,5);R(g,'#8a5a35',5,9,5,1);R(g,'#8a5a35',5,11,4,1);}),
sign:()=>mk(24,24,g=>{R(g,'#8a5a35',10,8,3,15);R(g,'#d9a05c',2,4,17,8);R(g,'#d9a05c',19,6,3,4);R(g,'#8a5a35',5,7,10,1);R(g,'#8a5a35',5,9,7,1);}),
trough:()=>mk(20,16,g=>{R(g,'#a86f3a',2,6,16,8);R(g,'#c98d52',2,6,16,2);R(g,'#5a3419',4,7,12,2);}),
troughf:()=>mk(20,16,g=>{R(g,'#a86f3a',2,6,16,8);R(g,'#c98d52',2,6,16,2);O(g,'#f2c83f',10,6,6,1);}),
table:()=>mk(68,30,g=>{R(g,'#fff6ec',2,8,64,12);R(g,'#f0d8c0',2,17,64,3);for(let i=0;i<11;i++)R(g,i%2?'#e5503f':'#ffd257',2+i*6,17,5,3);R(g,'#8a5a35',5,20,3,8);R(g,'#8a5a35',60,20,3,8);for(let i=0;i<4;i++){O(g,'#4fae3f',10+i*16,10,6,2);O(g,['#b5521f','#f2c83f','#e5402f','#f7edcf'][i],10+i*16,8,4,2);}}),
}[k])());
// one hen each: [body, shade, tail, comb, eye]
const MANOK=[['#fffaf0','#e9dcc4','#fffaf0','#e5402f','#2b1a12'],['#b9582c','#8e3f1c','#3a2418','#e5402f','#2b1a12'],['#45434f','#2c2a35','#4f7a66','#e5402f','#fff'],['#ecb84e','#c98d2e','#7a4a22','#e5402f','#2b1a12'],['#c3c6cd','#8d929c','#6a6f7a','#e5402f','#2b1a12'],['#f0cfa4','#d3a877','#d3a877','','#2b1a12']];
const HEN=(fr,f,i=0)=>art('hen'+fr+f+(i||''),()=>mk(18,17,g=>{const[c,s,t,comb,eye]=MANOK[i]||MANOK[0];if(f){g.translate(18,0);g.scale(-1,1);}O(g,c,8,9,5,3);R(g,c,10,3,5,7);R(g,s,4,10,6,2);R(g,t,3,5,3,4);R(g,c,6,6,5,3);if(i===3)R(g,s,10,7,5,2);if(i===4)for(const[x,y]of[[5,8],[7,7],[9,9],[11,6],[6,10],[12,8],[10,4]])R(g,'#5c616b',x,y,1,1);if(i===1)R(g,t,2,3,2,4);
 if(comb)R(g,comb,11,1,3,2);else{O(g,'#fff6e4',12,3,4,2);R(g,'#fff6e4',9,3,2,3);}R(g,'#f2a33a',15,5,2,2);R(g,eye,13,5,1,1);R(g,'#e5402f',14,7,1,2);R(g,'#f2a33a',6+(fr?1:0),13,1,3);R(g,'#f2a33a',9-(fr?1:0),13,1,3);}));
// her walk has four steps: 0 and 2 stand, 1 and 3 swing one pair of legs forward and lift it, and her body rocks
const KAL=(fr,f)=>art('kal'+fr+f,()=>mk(46,34,g=>{if(f){g.translate(46,0);g.scale(-1,1);}const st=fr===1?1:fr===3?-1:0;for(const[x,k]of[[17,-1],[34,-1],[11,1],[28,1]]){const up=st&&k===st,dx=up?-3:st?2:0;R(g,k<0?'#3f434f':'#4b4f5c',x+dx,21,4,up?8:11);R(g,'#2b2a33',x+dx,up?27:30,4,2);}
 if(st)g.translate(0,-1);O(g,'#6d7280',23,17,14,9);O(g,'#8b91a0',21,12,9,3);if(st)g.translate(-1,1);O(g,'#6d7280',8,14,7,6);R(g,'#a5aab6',2,16,6,5);R(g,'#4b4f5c',3,17,1,1);R(g,'#2b1a12',7,12,2,3);R(g,'#fff',7,12,1,1);L(g,'#f0e8d0',10,8,17,3,2);L(g,'#f0e8d0',5,8,1,3,2);R(g,'#f0a8a0',13,11,3,2);if(st)g.translate(1,-1);L(g,'#4b4f5c',37,13,40+st,24);R(g,'#4b4f5c',39+st,24,3,3);}));
// the animals you can earn, all facing right
const BODY={
aso:[30,24,(g,fr)=>{const c='#c98d52',d='#a56c38',higa=fr===2;if(higa){L(g,c,5,19,1,21,3);R(g,d,6,20,8,2);R(g,c,18,20,9,2);g.translate(0,4);}else{L(g,c,4,12,2,6,3);L(g,c,2,6,5,4,2);}if(!higa)for(const[x,q]of[[6,0],[10,1],[17,1],[21,0]])R(g,q?d:c,x+(fr&&q?1:0),17,3,fr&&!q?4:5);O(g,c,13,14,8,4);if(!higa)O(g,'#f4e6cc',14,17,5,1);O(g,c,22,9,4,4);R(g,c,24,9,5,4);R(g,'#f4e6cc',25,11,4,2);R(g,'#2b1a12',27,9,2,2);R(g,d,18,3,3,5);R(g,d,23,3,2,3);R(g,'#2b1a12',23,8,2,2);R(g,'#fff',23,8,1,1);R(g,'#e5503f',18,13,5,2);R(g,'#ffd257',21,15,2,2);}],
pusa:[25,21,(g,fr)=>{const c='#f0a04a',d='#c97428';L(g,c,3,13,2,4,2);R(g,d,2,4,2,2);for(const[x,q]of[[6,0],[9,1],[14,1],[17,0]])R(g,q?d:c,x+(fr&&q?1:0),15,2,fr&&!q?3:4);O(g,c,11,12,7,4);for(const x of[7,10,13])R(g,d,x,8,1,4);O(g,'#fff1d8',12,15,4,1);O(g,c,18,8,4,4);R(g,c,14,2,3,4);R(g,c,20,2,3,4);R(g,'#f0a8a0',15,4,1,1);R(g,'#f0a8a0',21,4,1,1);R(g,'#2b1a12',17,7,1,2);R(g,'#2b1a12',21,7,1,2);R(g,'#f0a8a0',19,9,1,1);R(g,'#fff1d8',18,10,3,2);}],
kambing:[32,29,(g,fr)=>{const c='#f7f1e4',d='#d8cbb2';for(const[x,q]of[[6,0],[10,1],[18,1],[22,0]]){R(g,q?d:c,x+(fr&&q?1:0),19,3,fr&&!q?6:7);R(g,'#4a3a30',x+(fr&&q?1:0),fr&&!q?24:25,3,2);}O(g,c,14,16,10,5);O(g,'#b07a48',10,14,5,3);R(g,c,2,11,3,4);O(g,c,24,10,4,4);R(g,c,25,10,5,4);R(g,'#b07a48',21,6,4,3);R(g,'#f0a8a0',28,12,2,1);R(g,'#2b1a12',25,8,2,2);R(g,'#fff',25,8,1,1);L(g,'#8f8a7a',22,5,19,1,2);L(g,'#8f8a7a',25,5,23,1,2);R(g,d,19,9,3,3);R(g,d,26,14,2,4);}],
// the sheep: full of wool, and tupagupit is the same sheep after you cut it
tupa:[32,28,(g,fr)=>{const c='#fbf5e6',d='#ddd0b4',f='#6a5346';for(const[x,q]of[[6,0],[10,1],[17,1],[21,0]]){R(g,q?'#55433a':f,x+(fr&&q?1:0),19,3,fr&&!q?6:7);}for(const[x,y,r]of[[6,14,4],[10,17,5],[16,17,5],[20,14,4]])O(g,d,x,y,r,r);O(g,c,13,13,9,6);for(const[x,y]of[[6,11],[10,8],[15,8],[19,11],[4,14]])O(g,c,x,y,3,3);for(const[x,y]of[[8,12],[13,10],[17,13],[11,15],[15,17]]){R(g,d,x,y,3,1);R(g,d,x+2,y-1,1,1);}O(g,f,25,11,4,4);R(g,f,26,11,4,4);O(g,c,23,7,4,3);R(g,'#55433a',20,9,3,2);R(g,'#f0a8a0',28,14,2,1);R(g,'#fff',25,10,2,2);R(g,'#1d1410',26,10,1,2);}],
tupagupit:[32,28,(g,fr)=>{const c='#efe3cb',d='#d3c4a4',f='#6a5346';for(const[x,q]of[[7,0],[10,1],[17,1],[20,0]]){R(g,q?'#55433a':f,x+(fr&&q?1:0),19,3,fr&&!q?6:7);}O(g,c,13,15,8,4);R(g,d,7,18,13,1);R(g,c,3,13,3,3);for(const x of[9,13,17])R(g,d,x,13,1,3);R(g,c,18,11,4,5);O(g,f,25,11,4,4);R(g,f,26,11,4,4);O(g,c,24,7,2,1);R(g,'#55433a',20,9,3,2);R(g,'#f0a8a0',28,14,2,1);R(g,'#fff',25,10,2,2);R(g,'#1d1410',26,10,1,2);}],
itik:[25,21,(g,fr)=>{const c='#b98a5a',d='#8a6038';R(g,'#f2a33a',9+(fr?1:0),16,2,3);R(g,'#f2a33a',13-(fr?1:0),16,2,3);O(g,c,10,12,8,4);R(g,c,1,8,4,4);O(g,d,9,11,5,2);R(g,'#5f86c4',7,13,5,1);R(g,c,15,5,4,8);O(g,'#2f7a52',17,5,3,3);R(g,'#fff',15,9,5,1);R(g,'#f2c83f',20,5,4,2);R(g,'#2b1a12',18,4,1,1);}],
biik:[28,20,(g,fr)=>{const c='#f0aaa6',d='#d6857f';L(g,d,3,8,1,6,1);R(g,d,1,9,2,1);for(const[x,q]of[[6,0],[10,1],[17,1],[20,0]])R(g,q?d:c,x+(fr&&q?1:0),14,3,fr&&!q?3:4);O(g,c,13,11,9,5);O(g,'#4a4048',9,9,4,3);O(g,c,21,9,4,4);R(g,'#4a4048',17,3,4,4);R(g,d,22,3,3,3);R(g,d,24,9,3,4);R(g,'#8a4a48',25,10,1,1);R(g,'#8a4a48',25,12,1,1);R(g,'#2b1a12',22,8,1,2);}]};
const HAYOP=(k,fr,f)=>art('hy'+k+fr+f,()=>mk(BODY[k][0],BODY[k][1],g=>{if(f){g.translate(BODY[k][0],0);g.scale(-1,1);}BODY[k][2](g,fr);}));
const cropArt=(k,st)=>art('c'+k+st,()=>mk(20,30,g=>{
 const G=['#2f8f3d','#55b84c','#92de6a'],leaf=(a,b,r=3)=>{O(g,G[0],a,b+1,r,r-1);O(g,G[1],a,b,r,r-1);R(g,G[2],a-1,b-1,2,1);};
 if(!st){for(const[a,b]of[[6,24],[12,25],[9,21],[14,21]])R(g,'#f2e3bd',a,b,2,1);return;}
 if(st===1){for(const[a,b]of[[6,26],[13,26]]){R(g,G[1],a,b-5,1,5);R(g,G[2],a-2,b-7,2,2);R(g,G[2],a+1,b-7,2,2);}return;}
 const r=st===3;
 if(k==='palay'){for(let i=0;i<6;i++){const a=4+i*2.3;L(g,r?'#c9a637':i%2?G[1]:G[0],9+i*.4,28,a,10+i%3*2,1);R(g,r?'#f6cf4b':G[2],a-1,8+i%3*2,2,r?6:3);if(r)R(g,'#fff0a0',a,9+i%3*2,1,2);}return;}
 if(k==='sitaw'){R(g,'#c79a5a',4,6,2,22);R(g,'#c79a5a',14,6,2,22);R(g,'#c79a5a',3,7,14,2);for(const[a,b]of[[6,10],[13,9],[9,13],[5,17],[14,17]])leaf(a,b);if(r)for(const x of[7,10,13]){R(g,'#b9ee62',x,14,1,11);R(g,'#7cc442',x+1,14,1,10);}return;}
 if(k==='labanos'||k==='gabi'||k==='sibuyas'||k==='bawang'||k==='luya'){
  if(k==='gabi'){for(const[a,b]of[[5,13],[14,12],[10,8]]){L(g,'#8f5a8a',10,26,a,b);O(g,G[0],a,b,4,4);O(g,G[1],a-1,b-1,3,2);R(g,G[2],a-1,b-2,1,4);}if(r)O(g,'#8a634a',10,26,4,2);}
  else if(k==='luya'){for(let i=0;i<4;i++){const a=4+i*4;L(g,G[0],9+i*.6,26,a,9);for(let j=0;j<4;j++)R(g,j%2?G[2]:G[1],a-1+(j*(1.5-i)/3),11+j*4,4,1);}if(r){O(g,'#e0b468',8,26,4,2);O(g,'#e0b468',13,25,2,1);}}
  else if(k==='labanos'){for(const[a,b]of[[5,15],[14,15],[9,11],[7,19],[13,19]])leaf(a,b,3);if(r){R(g,'#fff',7,22,6,6);R(g,'#dfe6da',11,22,2,6);}}
  else{for(let i=0;i<5;i++)L(g,i%2?G[1]:G[0],9+i*.5,24,3+i*3.4,9+Math.abs(i-2)*2,2);if(r){O(g,k==='sibuyas'?'#c2517e':'#f3ecf4',10,25,4,3);R(g,'#fff',8,23,2,1);}}
  return;}
 if(k==='kangkong'){for(const[a,b]of[[5,20],[14,20],[9,16],[6,12],[13,12],[10,24]]){L(g,G[2],10,27,a,b);O(g,G[0],a,b,2,3);R(g,G[1],a-1,b-2,2,4);}if(r){R(g,'#fff',8,9,3,3);R(g,'#f3b0da',9,10,1,1);}return;}
 O(g,G[0],10,18,7,8);for(const[a,b]of[[6,13],[13,12],[9,9],[5,20],[14,19],[10,17]])leaf(a,b);
 if(r)for(const[a,b]of[[4,15],[13,14],[8,20],[14,22]]){if(k==='talong'){R(g,'#6a2c91',a,b,3,6);R(g,'#b07ad0',a,b+1,1,3);R(g,G[2],a,b-1,3,1);}else{O(g,'#e8412f',a+1,b+1,2,2);R(g,'#ffb3a0',a,b,1,1);}}
}));
const ROOM=()=>art('room',()=>mk(192,144,g=>{
 R(g,'#1c120c',0,0,192,144);R(g,'#d9ae6c',16,6,160,42);for(let j=0;j<42;j+=3)for(let i=0;i<160;i+=8)R(g,(i/8+j/3)%2?'#c89a54':'#e8c586',16+i,6+j,8,2);R(g,'#8a5a35',16,44,160,4);R(g,'#8a5a35',16,4,160,4);
 for(let y=48;y<128;y+=5){R(g,y/5%2<1?'#c98d52':'#d49a5e',16,y,160,5);R(g,'#a86f3a',16,y+4,160,1);}for(let i=0;i<14;i++)R(g,'#a86f3a',16+N(i,2)*156,48+(N(2,i)*16|0)*5,1,5);R(g,'#c98d52',96,128,16,16);R(g,'#8a5a35',94,128,2,16);R(g,'#8a5a35',112,128,2,16);
 for(const x of[16,173]){R(g,'#6e4526',x,6,3,42);R(g,'#8a5a35',x+1,6,1,42);}
 for(const[x,w]of[[40,24],[132,17]]){R(g,'#8a5a35',x,12,w,22);R(g,'#8fd3ee',x+2,14,w-4,18);R(g,'#86cf5a',x+2,26,w-4,6);R(g,'#8a5a35',x+(w>>1)-1,14,2,18);R(g,'#c9404a',x-1,11,w+2,3);R(g,'#e5606a',x-1,11,w+2,1);}
 R(g,'#e5503f',52,94,74,28);R(g,'#ffd257',55,97,68,22);R(g,'#e5503f',59,100,60,16);for(let i=0;i<7;i++)R(g,'#fff1d8',63+i*8,106,4,4);},null));
const BED=()=>art('bed',()=>mk(40,42,g=>{R(g,'#8a5a35',2,4,34,36);R(g,'#fff6ec',4,7,30,11);R(g,'#f2e3bd',8,9,22,7);R(g,'#4a8fc0',4,18,30,19);for(let i=0;i<5;i++)R(g,i%2?'#7fbfe4':'#ffd257',4+i*6,18,4,19);R(g,'#8a5a35',2,37,34,3);}));
const APARADOR=()=>art('aparador',()=>mk(26,50,g=>{R(g,'#8a5a35',2,3,22,44);R(g,'#b5763a',1,1,24,4);R(g,'#5a3419',4,7,9,33);R(g,'#c98d52',13,7,9,33);R(g,'#b5763a',14,9,7,13);R(g,'#b5763a',14,24,7,14);R(g,'#f2cf6a',14,22,1,3);R(g,'#d9ae6c',4,9,9,1);for(const[x,c,l]of[[5,'#f7efd8',18],[7,'#e5503f',22],[9,'#3a9a6c',16],[11,'#8a56ad',20]])R(g,c,x,10,2,l);R(g,'#b98535',4,36,8,3);R(g,'#6e4526',3,40,20,2);R(g,'#b5763a',4,42,18,4);R(g,'#6e4526',3,46,3,3);R(g,'#6e4526',20,46,3,3);}));
const KALAN=()=>art('kalan',()=>mk(54,40,g=>{R(g,'#8a8f98',3,18,48,20);R(g,'#b3b9c0',3,16,48,5);for(const x of[9,31]){R(g,'#2b1a12',x,25,12,11);R(g,'#e5503f',x+2,30,8,6);R(g,'#ffd257',x+4,32,4,4);}O(g,'#a9552f',15,12,9,6);O(g,'#6b301a',15,8,8,2);O(g,'#3b4048',37,13,10,3);R(g,'#8a5a35',46,10,6,2);}));
const TABLE=()=>art('tbl',()=>mk(38,24,g=>{R(g,'#b5763a',2,4,34,10);R(g,'#d9a05c',2,4,34,3);R(g,'#8a5a35',4,14,3,8);R(g,'#8a5a35',31,14,3,8);O(g,'#f4f8f8',19,6,7,2);O(g,'#c98f4a',19,5,5,1);}));
// your suitcase and the balikbayan box
const BAGAHE=()=>art('bagahe',()=>mk(44,27,g=>{R(g,'#c99a5c',1,4,24,22);R(g,'#e6c48c',1,4,24,5);R(g,'#b0392e',1,12,24,3);R(g,'#f4ead0',11,4,4,22);R(g,'#3f74b5',30,9,11,17);R(g,'#7fb0e0',31,10,2,15);R(g,'#4a3020',32,3,7,2);R(g,'#4a3020',32,3,2,6);R(g,'#4a3020',37,3,2,6);R(g,'#f2c83f',35,15,4,3);}));
const LUSONG=()=>art('lusong',()=>mk(24,30,g=>{L(g,'#8a5a35',5,2,13,17,3);L(g,'#c98d52',5,2,13,17,1);R(g,'#8a5a35',5,17,14,7);R(g,'#6e4526',8,23,8,5);R(g,'#8a5a35',6,26,12,3);O(g,'#b5763a',12,16,8,3);O(g,'#5a3820',12,16,6,2);O(g,'#f4e6c0',12,16,4,1);}));
// the duyan hangs from a post to the sampalok. full = you are in it
const DUYAN=full=>art('duyan'+(full?WHO.me.code:''),()=>{const c=mk(66,42,g=>{L(g,'#f4e2c0',2,14,12,22,1);L(g,'#f4e2c0',62,17,52,22,1);if(full){g.save();g.beginPath();for(let x=8;x<57;x++)g.rect(x,0,1,25+Math.sin(Math.max(0,Math.min(1,(x-12)/40))*Math.PI)*8);g.clip();g.imageSmoothingEnabled=false;g.translate(33,23);g.rotate(-1.42);g.drawImage(person(WHO.me,'r'),-13,-20);g.restore();}
 for(let i=0;i<41;i++){const y=Math.round(21+Math.sin(i/40*Math.PI)*8);R(g,i%6<3?'#e5503f':'#fff1d8',12+i,y,1,7);}});return c;});
const POST=()=>art('post',()=>mk(10,34,g=>{R(g,'#8a5a35',3,2,4,31);R(g,'#b5763a',3,2,2,31);R(g,'#f4e2c0',2,8,6,2);R(g,'#6e4526',2,30,6,3);}));
// sitting down to rest
const UPO=k=>art('upo'+k+WHO.me.code,()=>{const w=WHO.me,s=SKIN[w.av.skin],pl=w.av.leg===4?'#8d2c3a':CLOTH[w.av.legc],c=document.createElement('canvas'),P=person(w,'d');c.width=k==='higa'?34:26;c.height=34;const g=c.getContext('2d');
 if(k==='higa'){g.drawImage(P,0,0,26,19,-3,6,26,19);for(const x of[5,11]){R(g,s,x,19,4,3);R(g,'#4a2a18',x,21,4,1);}R(g,'#f4ead0',13,19,20,9);R(g,'#e5503f',13,19,20,2);for(let x=15;x<33;x+=4)R(g,'#d9c9a0',x,22,1,6);R(g,'#c9b98c',13,27,20,1);return c;}
 g.drawImage(P,0,0,26,25,0,3,26,25);for(const x of[7,14]){R(g,pl,x,26,5,w.av.leg===1?2:5);if(w.av.leg===1)R(g,s,x,28,5,3);R(g,'#4a2d1a',x-1,31,6,2);}return c;}),
SEAT=shut=>art('seat'+shut+WHO.me.code,()=>{const c=document.createElement('canvas');c.width=26;c.height=34;const g=c.getContext('2d'),w=WHO.me,s=SKIN[w.av.skin],pl=w.av.leg===4?'#8d2c3a':CLOTH[w.av.legc];g.drawImage(person(w,'d'),0,0,26,26,0,4,26,26);if(shut)for(const x of[8,14]){R(g,s,x,17,4,4);R(g,'#4a2a18',x,19,4,1);}R(g,'#2b1a12',4,28,18,6);for(const x of[5,14]){R(g,pl,x,28,7,w.av.leg===1?2:4);if(w.av.leg===1)R(g,s,x,30,7,2);R(g,'#4a2d1a',x,31,7,2);}return c;});
// the dinner table. who = guest ids
const DINE=(who,dish,drink)=>{const c=document.createElement('canvas');c.width=132;c.height=78;const g=c.getContext('2d');
 for(let j=0;j<40;j+=4)for(let i=0;i<132;i+=10)R(g,(i/10+j/4)%2?'#8a6238':'#9c7245',i,j,10,4);R(g,'#6e4526',0,38,132,3);for(let y=41;y<78;y+=6){R(g,y/6%2<1?'#8f6034':'#99683a',0,y,132,6);R(g,'#75492a',0,y+5,132,1);}
 R(g,'#5a3820',50,4,32,22);R(g,'#1d2450',52,6,28,18);R(g,'#fff3c9',71,9,4,4);R(g,'#1d2450',70,8,3,3);for(const[x,y]of[[55,9],[61,14],[66,19],[57,20]])R(g,'#cfd8ff',x,y,1,1);
 const put=(a,x,y)=>g.drawImage(a,Math.round(x-a.width/2),Math.round(y-a.height)),all=['lola',...who],w=all.length,X=i=>Math.round(66+(i-(w-1)/2)*(w>3?25:34));all.forEach((id,i)=>put(person(WHO[id],'d',0),X(i),58));
 R(g,'#6e4526',18,60,4,12);R(g,'#6e4526',110,60,4,12);R(g,'#8a5a35',12,50,108,14);R(g,'#b5763a',12,48,108,13);R(g,'#3f9b46',16,50,100,9);for(let i=0;i<100;i+=6)R(g,'#62bd54',16+i,50,1,9);
 all.forEach((_,i)=>O(g,'#f4f8f8',X(i),60,5,1));O(g,'#5a6068',42,56,9,3);O(g,'#fffdf2',42,53,8,3);if(dish)g.drawImage(plate(dish),80,40);if(drink)all.forEach((_,i)=>g.drawImage(plate(drink),X(i)-16,46,17,13));put(person(WHO.me,'u',0),66,90);return c;};
// you and Lola taking turns at the lusong. a, b = how high each pestle is (0 = in the rice)
const bayo=(g,a,b,ring,hit,o={})=>{R(g,'#86cf5a',0,0,132,84);for(let i=0;i<60;i++){const x=N(i,3)*130,y=N(i,7)*82;R(g,'#6dbb49',x,y,1,2);R(g,'#a5e374',x+1,y-1,1,2);}O(g,'rgba(40,60,30,.28)',66,74,16,3);O(g,'rgba(40,60,30,.28)',32,74,8,2);O(g,'rgba(40,60,30,.28)',100,74,8,2);
 if(o.tao)o.tao();else{g.drawImage(person(WHO.me,'r',0,a>.5?'lift':'work'),23,42);g.drawImage(person(WHO.lola,'l',0,b>.5?'lift':'work'),83,42);}
 const pole=(x,h,d)=>{const y=58-h*13,q=x-d*(13+h*5);L(g,'#2b1a12',q-1,y-30,x-1,y,5);L(g,'#8a5a35',q,y-30,x,y,3);L(g,'#c98d52',q,y-30,x,y,1);};if(!o.tao){pole(61,a,1);pole(71,b,-1);}
 R(g,'#2b1a12',53,57,26,14);R(g,'#8a5a35',54,57,24,13);R(g,'#6e4526',58,68,16,6);R(g,'#8a5a35',55,72,22,3);O(g,'#2b1a12',66,57,14,4);O(g,'#b5763a',66,57,13,3);O(g,'#5a3820',66,57,10,2);O(g,'#f4e6c0',66,57,8,1);R(g,'#b5763a',53,59,26,2);o.ibabaw?.();
 if(hit>0)for(let i=0;i<9;i++)R(g,i%2?'#fff6d8':'#f2c83f',66+(i-4)*3*(1.6-hit),52-Math.sin(i/8*Math.PI)*16*(1-hit)-2,2,2);
 if(ring!=null){for(let i=0;i<40;i++){const t=i/40*Math.PI*2;R(g,'#fff6d8',66+Math.cos(t)*15,57+Math.sin(t)*8,1,1);}const r=15+ring*26;for(let i=0;i<48;i++){const t=i/48*Math.PI*2;R(g,Math.abs(ring)<.2?'#ffffff':'#ffd257',66+Math.cos(t)*r-1,57+Math.sin(t)*r*.55-1,2,2);}}};
// version 106: pounding is a match-the-shape rhythm game. Shapes slide along a track on top toward an outline of the same shape. BH = how tall the picture is with the track, BX = where the outline is, BV = how fast a shape slides (dots per second)
const BH=110,BT=26,BX=22,BV=58,HK=['#ffd257','#6fc3e8','#f08a78'];
// k: 0 bilog (circle), 1 parisukat (square), 2 tatsulok (triangle)
const hugis=(g,k,x,y,s,c)=>{x=Math.round(x);y=Math.round(y);for(let j=-s;j<=s;j++){const w=k===0?Math.round(Math.sqrt(s*s-j*j)):k===1?s:Math.round((j+s)/2);R(g,c,x-w,y+j,w*2+1,1);}};
// o.list = [{d: seconds until it fits, k: shape}], o.flash = [how good, how long ago, shape]
const bayuhan=(g,a,b,hit,o={})=>{g.save();g.translate(0,BT);bayo(g,a,b,null,hit,o);g.restore();const l=o.list||[],y=13,tk='#4a2e1a';
 R(g,'#2b1a12',0,0,132,BT);R(g,tk,0,1,132,BT-3);R(g,'#6e4526',0,1,132,1);for(let x=4;x<132;x+=12)R(g,'#5a3820',x,y,6,1);
 const una=l.find(q=>!q.x),k0=una?una.k:o.flash?o.flash[2]:0,fit=una&&Math.abs(una.d)<.17;hugis(g,k0,BX,y,10,fit?'#4fd35f':'#fffdf5');hugis(g,k0,BX,y+(k0===2?1:0),k0===2?7:8,tk);
 for(let i=l.length-1;i>=0;i--){const{d,k}=l[i],x=BX+d*BV;if(x>142||x<-10)continue;hugis(g,k,x,y,8,'#2b1a12');hugis(g,k,x,y,6,l[i]===una&&Math.abs(d)<.17?'#4fd35f':HK[k]);}
 if(o.flash&&o.flash[1]<.4){const[q,t,k]=o.flash,s=Math.round(9+t*(q?22:6)),c=q>1?'#4fd35f':q?'#ffd257':'#e5503f';for(let j=0;j<10;j++){const z=j/10*6.2832;R(g,c,BX+Math.cos(z)*s-1,y+Math.sin(z)*s*.8-1,2,2);}}};
const SHADE=(a,b)=>art('sh'+a+'_'+b,()=>mk(a*2+3,b*2+3,g=>O(g,'rgba(40,60,30,.29)',a+1,b+1,a,b),null));
// change what you wear everywhere at once
const wear=(l,name)=>{Object.assign(WHO.me,lookOf(l),{sign:signText(name)});};
// the friend whose farm you visit
const kalaro=l=>{WHO.kalaro={id:'kalaro',...lookOf(l)};};
const FACE=id=>art('face'+id+(WHO[id].code||''),()=>mk(22,22,g=>g.drawImage(person(WHO[id],'d',0),-2,-1),null));
// season tints: [base, dark tuft, light tuft]
const GRASS=[['#86cf5a','#6dbb49','#a5e374'],['#c3cf5c','#a8b648','#dbe37c'],['#6fc05a','#54a646','#90d977']];
const drawTile=(g,x,y,M,grid,season)=>{const X=x*16,Y=y*16,gnd=M.ground,t=gnd(x,y),[g0,g1,g2]=GRASS[season],S=(a,b)=>(grid[a+','+b]||{}).t==='soil';
 R(g,g0,X,Y,16,16);for(let i=0;i<5;i++){const a=X+N(x+i,y)*13,b=Y+2+N(y,x+i*5)*11;R(g,g1,a,b,1,2);R(g,g1,a+2,b,1,2);R(g,g2,a+1,b-1,1,2);}
 if(N(x*5,y*3)>.93&&t==='g'){R(g,'#fff',X+6,Y+7,3,1);R(g,'#fff',X+7,Y+6,1,3);R(g,'#ffd257',X+7,Y+7,1,1);}
 if(t==='s'){R(g,'#efd196',X,Y,16,16);for(let i=0;i<4;i++)R(g,i%2?'#d9b573':'#fbe6b8',X+N(x+i,y)*14,Y+N(y+i,x)*14,2,1);for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]])if(gnd(x+a,y+b)==='g')for(let i=0;i<16;i+=2){const h=1+(N(x*16+i,y+a*3+b)*3|0);if(b)R(g,g1,X+i,b<0?Y:Y+16-h,2,h);else R(g,g1,a<0?X:X+16-h,Y+i,h,2);}}
 if(t==='w'&&M.lawa?.(x,y)){ // version 94: a pond has a soft shore: wet grass, a pale rim, rounded corners, and a few plants
  const W=(a,b)=>gnd(x+a,y+b)==='w',l=!W(-1,0),r=!W(1,0),u=!W(0,-1),d=!W(0,1),sh='#5f9d3c',rim='#bfe9f5',dp='#3f9ccb';R(g,'#4fb0dc',X,Y,16,16);
  if(l){R(g,sh,X,Y,2,16);R(g,rim,X+2,Y,1,16);}if(r){R(g,sh,X+14,Y,2,16);R(g,rim,X+13,Y,1,16);}if(u){R(g,sh,X,Y,16,2);R(g,rim,X,Y+2,16,1);}if(d){R(g,sh,X,Y+14,16,2);R(g,rim,X,Y+13,16,1);}
  for(const[c,e,cx,cy,sx,sy]of[[l,u,0,0,1,1],[r,u,15,0,-1,1],[l,d,0,15,1,-1],[r,d,15,15,-1,-1]])if(c&&e){const P=(i,j,k)=>R(g,k,X+cx+sx*i,Y+cy+sy*j,1,1);for(let i=0;i<5;i++)for(let j=0;j<5-i;j++)P(i,j,i+j<2?g0:sh);for(let i=0;i<6;i++)P(i,5-i,rim);}
  if(!l&&!r&&!u&&!d&&N(x*7,y*3)>.5){R(g,dp,X+4,Y+8,5,1);R(g,dp,X+10,Y+4,3,1);}
  if(u&&!l&&!r&&N(x,y*9)>.4){R(g,'#3d7a2c',X+5,Y-3,1,6);R(g,'#3d7a2c',X+8,Y-5,1,8);R(g,'#8a5a35',X+8,Y-6,1,3);R(g,'#3d7a2c',X+11,Y-2,1,5);}
  if(d&&!l&&!r&&N(x*5,y)>.55){O(g,'#3d8f3a',X+8,Y+7,3,2);R(g,'#4fb0dc',X+8,Y+5,1,2);R(g,'#f4a6c8',X+9,Y+7,1,1);}}
 else if(t==='w'){R(g,'#4fb0dc',X,Y,16,16);if(gnd(x-1,y)!=='w'){R(g,'#b98955',X,Y,3,16);R(g,'#8a5a35',X+3,Y,2,16);R(g,'#d6f3fb',X+5,Y,2,16);}if(y&&gnd(x,y-1)!=='w'){R(g,'#b98955',X,Y,16,4);R(g,'#8a5a35',X,Y+4,16,2);R(g,'#d6f3fb',X,Y+6,16,1);}if(gnd(x+1,y)!=='w'){R(g,'#b98955',X+13,Y,3,16);R(g,'#8a5a35',X+11,Y,2,16);R(g,'#d6f3fb',X+9,Y,2,16);}if(gnd(x,y+1)!=='w'){R(g,'#b98955',X,Y+13,16,3);R(g,'#8a5a35',X,Y+12,16,1);}}
 if(S(x,y)){const w=grid[x+','+y].wet,[a,b,c]=w?['#85583a','#6b432a','#98694a']:['#c08a58','#a06d40','#d9a873'];R(g,a,X,Y,16,16);for(let j=2;j<16;j+=5){R(g,b,X+1,Y+j+2,14,1);R(g,c,X+1,Y+j,14,1);}const e='#7a4c2a';if(!S(x,y-1))R(g,e,X,Y,16,1);if(!S(x,y+1))R(g,e,X,Y+15,16,1);if(!S(x-1,y))R(g,e,X,Y,1,16);if(!S(x+1,y))R(g,e,X+15,Y,1,16);}
 // stepping stones. Version 93: no bank round the field; the Asarol shows where you can dig
 if(M.bato?.(x,y))for(const[u,v,a,b]of[[4,4,3,2],[11,6,3,2],[5,11,3,2],[12,13,2,2]]){O(g,'#7d7f86',X+u,Y+v+1,a,b);O(g,'#b3b9c0',X+u,Y+v,a,b);O(g,'#d9dde2',X+u-1,Y+v-1,1,1);}
};
const url=c=>c._u||(c._u=c.toDataURL());
export{kalaro,wear,lookOf,APARADOR,mk,art,R,O,N,L,icon,plate,person,WHO,tree,KUBO,COOP,STALL,OBJ,HEN,KAL,HAYOP,cropArt,ROOM,BED,KALAN,TABLE,FACE,SHADE,BAGAHE,LUSONG,DUYAN,POST,SEAT,UPO,DINE,bayo,bayuhan,BH,drawTile,url,GRASS};
