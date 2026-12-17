// The gubat in pictures: what grows there, the eight wild animals, and who comes out at night.
import*as A from'./art.js';
const{R,O,L,N,mk,art}=A;
export const KAW=()=>art('kaw',()=>mk(22,40,g=>{for(const[x,y]of[[4,6],[9,2],[14,5],[18,10]]){R(g,'#7fae3f',x,y,3,40-y);R(g,'#a8cf5e',x,y,1,40-y);for(let j=y+6;j<40;j+=8)R(g,'#4f7d2a',x,j,3,1);}for(const[x,y]of[[1,4],[6,1],[12,2],[17,6],[0,12],[18,15]]){R(g,'#4f9a36',x,y,5,2);R(g,'#6fbf45',x+1,y-1,3,1);}}));
export const KABU=()=>art('kabu',()=>mk(16,12,g=>{R(g,'#fff6df',4,6,3,5);O(g,'#c9743a',5,5,4,3);R(g,'#f3d9a8',3,3,2,1);R(g,'#fff6df',11,8,2,3);O(g,'#c9743a',12,7,2,2);}));
export const HIVE=()=>art('hive',()=>mk(14,14,g=>{O(g,'#d9982f',7,7,5,5);for(let j=3;j<12;j+=3)R(g,'#a86a1c',2,j,10,1);R(g,'#4a2a12',6,8,3,3);}));
export const CAVE=()=>art('cave',()=>mk(100,58,g=>{O(g,'#8d8577',50,44,48,40);O(g,'#a69e8e',36,30,22,18);O(g,'#a69e8e',70,36,18,16);R(g,'#776f62',2,50,96,8);O(g,'#1b1422',50,50,17,22);O(g,'#2c2233',50,54,13,17);for(const[x,y]of[[14,40],[82,44],[30,18],[66,16]])R(g,'#6c6457',x,y,7,2);R(g,'#5f9a3a',24,10,12,3);R(g,'#5f9a3a',62,9,16,3);}));
const eye=(g,x,y,c='#1d1410')=>{R(g,c,x,y,2,2);R(g,'#fff',x,y,1,1);};
// each animal faces left, feet at the bottom. up = it heard you
export const HAY={
 unggoy:up=>art('unggoy'+up,()=>mk(26,26,g=>{L(g,'#7a4d28',20,20,24,12);L(g,'#7a4d28',24,12,21,7);O(g,'#8a5a2f',14,18,6,6);R(g,'#8a5a2f',9,21,3,5);R(g,'#8a5a2f',16,21,3,5);O(g,'#8a5a2f',9,10,6,6);O(g,'#8a5a2f',3,10,2,2);O(g,'#8a5a2f',15,10,2,2);O(g,'#eac59a',8,11,4,4);eye(g,5,9);eye(g,9,9);R(g,'#6b3a1a',6,14,4,1);O(g,'#d9ae7e',13,19,3,3);})),
 usa:up=>art('usa'+up,()=>mk(32,32,g=>{const y=up?0:6;R(g,'#a5672f',11,15,15,8);R(g,'#bd7d40',11,15,15,3);R(g,'#f0dcb8',12,22,12,1);for(const x of[11,14,21,24])R(g,'#7c4a20',x,22,2,9);R(g,'#fff2d8',26,15,2,4);R(g,'#a5672f',8,9+y/2,5,9);O(g,'#bd7d40',7,8+y,4,3);R(g,'#8a5326',2,8+y,3,2);R(g,'#1d1410',2,8+y,1,1);eye(g,6,7+y);R(g,'#e9c79a',10,4+y,3,3);L(g,'#e8d7b0',8,5+y,6,0+y);L(g,'#e8d7b0',10,4+y,13,0+y);R(g,'#e8d7b0',4,2+y,3,1);for(const[a,b]of[[15,18],[19,17],[22,19]])R(g,'#e9c79a',a,b,1,1);})),
 tarsier:up=>art('tars'+up,()=>mk(24,28,g=>{L(g,'#6b4a2c',12,18,19,27);R(g,'#7d5a35',18,2,4,26);R(g,'#94704a',18,2,1,26);O(g,'#b08a5c',12,18,5,6);O(g,'#b08a5c',10,9,7,6);O(g,'#b08a5c',3,4,2,3);O(g,'#b08a5c',17,4,2,3);O(g,'#f5b93a',6,9,3,3);O(g,'#f5b93a',13,9,3,3);O(g,'#1d1410',6,9,up?1:2,up?1:2);O(g,'#1d1410',13,9,up?1:2,up?1:2);R(g,'#6b4a2c',9,13,3,1);R(g,'#8a6a42',15,15,5,2);R(g,'#8a6a42',15,21,5,2);})),
 kalaw:up=>art('kalaw'+up,()=>mk(32,24,g=>{R(g,'#f4efe0',24,14,7,5);R(g,'#23252e',26,14,2,5);O(g,'#23252e',18,14,8,5);if(up)for(let i=0;i<6;i++)R(g,'#3a3d4a',14+i*2,2+i,3,10-i);else O(g,'#3a3d4a',20,13,5,3);O(g,'#d9772f',11,9,4,4);R(g,'#f2b93f',1,9,8,3);R(g,'#c9502f',2,7,7,2);R(g,'#e5803a',4,5,6,2);eye(g,10,7);R(g,'#7a5a3a',15,19,2,4);R(g,'#7a5a3a',20,19,2,4);})),
 bayawak:up=>art('baya'+up,()=>mk(40,16,g=>{L(g,'#5d7436',24,10,38,14);L(g,'#5d7436',24,11,38,14);L(g,'#5d7436',26,9,35,12);O(g,'#6e8a3f',18,9,9,4);for(let i=0;i<5;i++)R(g,'#c9c25a',11+i*3,7+i%2,1,2);R(g,'#6e8a3f',5,up?3:7,7,4);R(g,'#8aa652',2,up?4:8,4,3);eye(g,6,up?3:7);R(g,'#d8384f',0,up?6:10,2,1);for(const x of[12,22])R(g,'#4d622c',x,11,4,4);})),
 palaka:up=>art('pala'+up,()=>mk(22,18,g=>{const y=up?0:4;O(g,'#58a83a',11,9+y,8,5);O(g,'#cfe08a',10,11+y,5,3);O(g,'#58a83a',6,4+y,2,2);O(g,'#58a83a',14,4+y,2,2);eye(g,5,3+y);eye(g,13,3+y);R(g,'#2f6e22',6,9+y,8,1);R(g,'#3f8a2c',1,12+y,5,2);R(g,'#3f8a2c',16,12+y,5,2);})),
 kuwago:up=>art('kuwa'+up,()=>mk(22,26,g=>{O(g,'#8a6238',11,15,8,9);O(g,'#e6cfa2',11,17,5,6);for(let i=0;i<6;i++)R(g,'#8a6238',7+i%3*3,14+(i/3|0)*4,2,1);O(g,'#8a6238',11,7,8,5);R(g,'#6b4826',3,0,3,4);R(g,'#6b4826',16,0,3,4);O(g,'#f5d04a',7,7,3,3);O(g,'#f5d04a',15,7,3,3);R(g,'#1d1410',6,6,up?2:3,up?2:3);R(g,'#1d1410',14,6,up?2:3,up?2:3);R(g,'#e59a2f',10,9,2,3);R(g,'#e59a2f',7,23,3,2);R(g,'#e59a2f',12,23,3,2);})),
 paniki:up=>art('pani'+up,()=>mk(36,20,g=>{const y=up?0:5;for(let i=0;i<13;i++){R(g,'#4a3552',3+i,4+y-(i>>2)+(i%4===0?0:1),1,7);R(g,'#4a3552',32-i,4+y-(i>>2)+(i%4===0?0:1),1,7);}O(g,'#8a5a3a',18,10,4,6);O(g,'#b5763a',18,5,3,3);R(g,'#4a3552',15,0,2,3);R(g,'#4a3552',20,0,2,3);R(g,'#1d1410',16,4,1,2);R(g,'#1d1410',19,4,1,2);}))};
export const RAMO=(f=0)=>art('ramo'+f,()=>mk(32,20,g=>{O(g,'#5a4636',18,10,11,6);R(g,'#3d2f26',10,2,16,3);for(let i=0;i<7;i++)R(g,'#2e231c',10+i*2,1-i%2+1,1,3);O(g,'#6b5442',7,11,5,4);R(g,'#8a6a58',1,11,3,4);R(g,'#2e231c',1,12,1,1);R(g,'#fff6df',3,8,1,4);R(g,'#fff6df',5,9,1,3);R(g,'#ffd257',6,8,2,2);R(g,'#1d1410',6,8,1,1);for(const x of f?[9,14,21,26]:[11,13,23,25])R(g,'#3d2f26',x,14,3,5);L(g,'#3d2f26',29,8,31,5);}));
export const DUW=(f=0,got=0)=>art('duw'+f+got,()=>mk(18,26,g=>{R(g,'#d8382f',5,4,8,4);R(g,'#d8382f',6,1,5,3);R(g,'#d8382f',10,0,4,2);O(g,'#e0a070',9,10,5,3);eye(g,6,9);eye(g,11,9);R(g,'#f4efe0',5,12,8,5);R(g,'#f4efe0',6,17,6,2);R(g,'#3a9a6c',4,16,10,5);R(g,'#f4efe0',7,16,4,3);R(g,'#6e3b1e',f?4:5,21,3,4);R(g,'#6e3b1e',f?11:10,21,3,4);if(got)g.drawImage(A.icon('kahoy'),0,12);}));
export const KAPRE=(f=0)=>art('kapre'+f,()=>mk(36,52,g=>{O(g,'#4a3527',18,28,12,14);O(g,'#4a3527',18,12,9,10);R(g,'#2e1f16',9,3,18,6);R(g,'#2e1f16',8,8,3,8);R(g,'#2e1f16',25,8,3,8);R(g,'#ffcf4a',12,11,3,2);R(g,'#ffcf4a',21,11,3,2);R(g,'#2e1f16',14,18,9,1);R(g,'#8a5a2c',23,17,7,2);R(g,'#ff7a3a',30,17,2,2);R(g,'#4a3527',3,20+f,5,18);R(g,'#4a3527',28,20-f,5,18);R(g,'#6b4c38',12,26,12,9);R(g,'#8d3a2c',8,36,20,6);R(g,'#4a3527',10,41,6,10-f);R(g,'#4a3527',20,41,6,9+f);}));

// an animal you have not met yet is only a shape
export const ANINO=k=>art('anino'+k,()=>{const c=HAY[k](0);return mk(c.width,c.height,g=>{g.drawImage(c,0,0);g.globalCompositeOperation='source-in';R(g,'#b99f74',0,0,c.width,c.height);g.globalCompositeOperation='source-over';},null);});
// these four sit on a branch
export const SANGA_SA=['kalaw','paniki','kuwago','unggoy'];
export const SANGA=()=>art('sanga',()=>mk(40,16,g=>{R(g,'#5a3a1c',3,6,34,5);R(g,'#7a5228',3,6,34,2);R(g,'#5a3a1c',8,10,4,6);R(g,'#5a3a1c',28,10,4,6);R(g,'#4f9a36',1,3,7,3);R(g,'#6fbf45',30,4,8,3);}));
// a post with a board: which way to go. The picture says where
export const KARATULA=(kanan,saan)=>art('krt'+kanan+saan,()=>mk(32,34,g=>{R(g,'#6e4526',14,16,4,18);R(g,'#8a5a35',2,3,28,15);R(g,'#d9ae6c',3,4,26,13);R(g,'#c4954f',3,10,26,1);const x=kanan?5:15;if(saan==='gubat'){R(g,'#6e4526',x+4,11,2,5);O(g,'#2a7d40',x+5,8,5,3);O(g,'#57b04f',x+4,7,3,2);}else{R(g,'#b5763a',x+1,10,9,6);for(let i=0;i<5;i++)R(g,'#8f4a26',x+i,9-i,11-i*2,1);R(g,'#4a2d1a',x+4,12,3,4);}
 const a=kanan?26:6,s=kanan?-1:1;for(let i=0;i<4;i++)R(g,'#8a2f1c',a+i*s,10-i,1,i*2+1);R(g,'#8a2f1c',kanan?18:9,9,6,3);}));
// leaves that lean over the edge of the farm, where the gubat begins
export const LILIM=kanan=>art('lilim'+kanan,()=>mk(30,64,g=>{if(!kanan){g.translate(30,0);g.scale(-1,1);}for(const[x,y,r]of[[26,8,11],[30,20,9],[28,52,11],[21,59,7],[30,40,5]])O(g,'#1f6634',x,y,r,r-1);for(const[x,y,r]of[[27,6,7],[30,18,5],[29,50,7],[22,57,4]])O(g,'#37914a',x,y,r,r-1);for(let i=0;i<9;i++)R(g,'#6fbf57',18+N(i,3)*11,i<5?N(3,i)*18:46+N(3,i)*14,3,1);}));
export const BULAK=()=>art('bulak',()=>mk(10,10,g=>{R(g,'#3c9440',4,5,1,5);R(g,'#f08ab0',3,2,4,4);R(g,'#ffd257',4,3,2,2);}));
// the whole forest floor as one picture. It goes on below the road, so the trees fill the space behind the buttons
export const LUPA=M=>art('lupa'+M.n,()=>mk(352,780,g=>{
 R(g,'#68b04c',0,0,352,780);for(let i=0;i<4200;i++){const x=N(i,3)*350,y=N(i,7)*778;R(g,i%3?'#569a40':'#86c862',x,y,1,2);}for(let i=0;i<420;i++){const x=N(i,11)*350,y=N(i,17)*770;R(g,i%3?'#3f8a3a':'#8a6a3a',x,y,i%3?1:2,i%3?3:1);}
 R(g,'#5f574c',0,0,352,112);for(let i=0;i<180;i++){const x=N(i,21)*352,y=8+N(i,23)*98;R(g,i%2?'#6f675a':'#50493f',x,y,10+N(i,5)*12,3);}for(let x=0;x<352;x+=2){const h=14+Math.sin(x/17)*5+Math.sin(x/5)*2;R(g,'#4c8f3a',x,0,2,h);R(g,'#68b04c',x,0,2,h-4);R(g,'#4a4338',x,104+Math.sin(x/9)*3,2,9);}
 for(let i=0;i<6;i++)O(g,'rgba(50,44,62,.07)',176,118,120-i*10,40-i*4);
 const daan=(x,y,w,h)=>{R(g,'#c9a56a',x,y,w,h);for(let i=0;i<w*h/46;i++)R(g,i%2?'#b08a50':'#dcbd84',x+N(i,x+5)*(w-3),y+N(y+5,i)*(h-1),3,1);};
 daan(163,112,26,448);daan(0,547,352,26);for(let y=112;y<547;y+=3){const a=Math.sin(y/21)*3;R(g,'#c9a56a',160+a,y,8,3);R(g,'#c9a56a',184+a,y,8,3);}for(let x=0;x<352;x+=3){const a=Math.sin(x/19)*3;R(g,'#c9a56a',x,544+a,3,8);R(g,'#c9a56a',x,568+a,3,8);}
 R(g,'#2a5f34',0,334,352,3);R(g,'#2f7fb8',0,336,352,32);R(g,'#4fa3d4',0,340,352,24);R(g,'#c9b98a',0,368,352,3);
 R(g,'rgba(20,40,60,.3)',156,366,40,5);for(let y=330;y<374;y+=4){R(g,'#8a5a2f',160,y,32,4);R(g,'#a8713f',160,y,32,3);R(g,'#c08a52',160,y,32,1);}for(const x of[157,192]){R(g,'#5a3419',x,326,3,50);R(g,'#8a5a35',x,326,1,50);}
 for(let i=0;i<46;i++){const x=N(i,31)*340+4,y=120+N(i,37)*410;if(Math.abs(x-176)<22||(y>324&&y<380))continue;if(i%3)g.drawImage(BULAK(),x|0,y|0);else{O(g,'#4f9a3c',x,y,6,3);O(g,'#7cc455',x-1,y-1,4,2);}}
 const p=(x,y,k)=>{const c=A.tree(k,false);g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height));};
 for(let i=0;i<8;i++){if(i===3||i===4)continue;p(-4,176+i*50,'puno');p(356,164+i*50,'puno');}
 for(let r=0;r<6;r++)for(let i=0;i<14;i++)p(i*28+(r%2)*14-4,616+r*26+(i%2)*8,(i+r)%4===2?'mangga':'puno');
},null));
