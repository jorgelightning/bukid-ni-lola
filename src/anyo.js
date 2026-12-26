// Your own look: what you can choose, and how it is drawn. Nothing here belongs to one gender; everyone can wear everything.
export const SKIN=['#f3cba4','#e8b585','#e0a070','#bd7c4f','#965b38','#6d3f27'],HAIRC=['#1f1512','#4a2a18','#8a5a30','#d9a94c','#b0442f','#d9d6dc','#3f8fa0'],CLOTH=['#3f66b0','#e5503f','#3a9a6c','#f2b93f','#8a56ad','#f4efe0','#e88aa8','#4a4f5c'];
export const HAIR=['Buzz','Short','Bob','Long','Bun','Curly','Braid'],HATS=['None','Salakot','Cap','Bandana'],TOPS=['Overalls','T-shirt','Kamisa','Floral'],LEGS=['Pants','Shorts','Skirt','Malong'],EXTRA=['None','Glasses','Flower','Beard','Earrings'];
export const PARTS=['skin','hair','hairc','hat','hatc','top','topc','leg','legc','extra'];
const look=(...v)=>Object.fromEntries(PARTS.map((k,i)=>[k,v[i]]));
// the farmer everyone started with, then five more to pick from
export const CLASSIC=look(2,1,1,1,0,0,0,0,0,0);
export const READY=[CLASSIC,look(4,5,0,0,0,3,1,1,7,1),look(1,3,1,3,4,1,2,3,1,0),look(3,0,0,2,3,1,3,0,2,4),look(5,6,1,0,0,2,5,2,4,2),look(0,4,2,0,0,0,6,1,6,3)];
export const NAMES=['Sinag','Kit','Laya','Alon','Jo','Sam','Ulan','Tala'];
const MAX={skin:6,hair:7,hairc:7,hat:4,hatc:8,top:4,topc:8,leg:4,legc:8,extra:5};
export const anyLook=(rnd=Math.random)=>{const r=n=>Math.floor(rnd()*n),o=look(...PARTS.map(k=>r(MAX[k])));if(r(10)<6)o.hairc=r(3);if(r(10)<5)o.extra=0;return o;};
export const goodLook=o=>!!o&&PARTS.every(k=>Number.isInteger(o[k])&&o[k]>=0&&o[k]<MAX[k]);
// clothes you earn. have(S) is how far along you are, of n
export const SUIT={
 bayan:{n:'Pambayan',e:'town clothes',how:'Ride the jeepney to the bayan.',of:1,have:S=>S.stat.sakay||0,t:'[Bagay|suits sa iyo!]',te:'It suits you!',say:'A jacket in jeepney colors, from Kuya Dong.',o:{hat:2,hatc:1,top:4,leg:0,legc:7}},
 malong:{n:'Malong',e:'woven wrap',how:'Reach 5 hearts with Aling Puring.',of:5,have:S=>S.hearts.puring||0,t:'[Malambot ito.]',te:'This is soft.',say:'Aling Puring wove the gold in herself.',o:{hat:3,hatc:1,top:1,topc:5,leg:4}},
 barong:{n:'Barong',e:'for the fiesta',how:'Win first place at a fiesta.',of:1,have:S=>S.ribbons.filter(r=>r.place===1).length,t:'[Ang ganda!]',te:'So beautiful!',say:'Lola kept this safe for a day like that.',o:{hat:0,top:5,leg:0,legc:7}},
 handaan:{n:'Panghanda',e:'party clothes',how:'Cook 6 different dishes.',of:6,have:S=>Object.keys(S.best).length,t:'[Kain tayo!]',te:'Let us eat!',say:'Covered in banderitas, like the street at fiesta time.',o:{hat:0,top:7,leg:0,legc:1}},
 simba:{n:'Pansimba',e:'church clothes',how:'Light a candle at the simbahan on 9 days.',of:9,have:S=>S.stat.kandila||0,t:'[Malamig|cold ang umaga.]',te:'The morning is cold.',say:'A warm shawl and a sampaguita flower.',o:{hat:3,hatc:4,top:6,leg:0,legc:7,extra:2}},
 lolo:{n:'Kay Lolo',e:'Lolo’s fishing hat',how:'Find 4 kinds of fish at the pier.',of:4,have:S=>Object.keys(S.baul||{}).length,t:'[Sa Lolo mo iyan.]',te:'That was your Lolo’s.',say:'It still smells a little of the lake.',o:{hat:1,hatc:2,top:2,topc:2,leg:1,legc:7}},
 panlamig:{n:'Panlamig',e:'wool sweater',how:'Cut 6 lana (wool) from your tupa (sheep).',of:6,have:S=>S.stat.lana||0,t:'[Mainit at malambot.]',te:'Warm and soft.',say:'Aling Puring knitted it with wool from your own sheep.',o:{hat:0,top:8,leg:0,legc:7}}};
const dark=(c,k=.78)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
// 26x34, feet at y=32, the same as everyone else in the game
export const drawMe=(g,R,O,o,dir,fr,pose)=>{
 const b=fr%2,side=dir==='l'||dir==='r',up=dir==='u';if(dir==='l'){g.translate(26,0);g.scale(-1,1);}
 const sk=SKIN[o.skin],hr=HAIRC[o.hairc],c=CLOTH[o.topc],p=o.leg===4?'#8d2c3a':CLOTH[o.legc],H=o.hair,T=o.top,G=o.leg,y=19+b,h=7+b;
 const shirt=[CLOTH[5],c,'#fffaf0',c,'#d8382f','#f7efd8','#8a56ad','#f4efe0','#f3e6c8'][T],arms=T===0?CLOTH[5]:shirt;
 if(!up){if(H===3){if(side)R(g,hr,5,h+3,6,16);else{R(g,hr,3,h+3,4,18);R(g,hr,19,h+3,4,18);}}if(H===2){if(side)R(g,hr,5,h+3,6,10);else{R(g,hr,5,h+3,3,8);R(g,hr,18,h+3,3,8);}}}
 const leg=(x,w,l)=>{R(g,G===1?sk:p,x,26,w,l-2);if(G===1)R(g,p,x,26,w,2);R(g,'#6e3b1e',x,24+l,w,2);};
 if(G<2){if(side){if(fr===1){leg(7,4,5);leg(15,4,5);}else if(fr===3){leg(10,4,6);leg(13,3,4);}else{leg(10,3,6);leg(13,3,6);}}else{leg(9,3,fr===3?4:6);leg(14,3,fr===1?4:6);}}
 else{R(g,'#6e3b1e',9+(fr===1?-1:0),30,3,2);R(g,'#6e3b1e',14+(fr===3?1:0),30,3,2);if(G===2){R(g,p,8,24,10,4);R(g,p,7,26,12,3);R(g,dark(p),7,28,12,1);}else{R(g,p,8,24,10,7);for(let j=0;j<3;j++)R(g,j%2?'#ffd257':dark(p),8,25+j*2,10,1);if(G===4)for(let i=0;i<5;i++){R(g,'#ffd257',8+i*2,25+i%2,1,1);R(g,'#3a9a6c',9+i*2,29,1,1);}}}
 const bx=side?9:8,bw=side?8:10;R(g,shirt,bx,y,bw,8-b);R(g,p,bx,y+5,bw,3-b);
 if(T===0){R(g,c,bx,y+4,bw,4-b);if(side)R(g,c,10,y,2,6);else{R(g,c,9,y,2,6);R(g,c,15,y,2,6);R(g,c,9,y+3,8,2);if(!up){R(g,'#ffd257',9,y+2,1,1);R(g,'#ffd257',16,y+2,1,1);}}}
 if(T===1)R(g,'rgba(255,255,255,.55)',bx,y+2,bw,1);
 if(T===2&&!up){R(g,c,side?13:11,y,side?3:4,1);R(g,c,side?14:12,y+1,2,1);}
 if(T===3)for(const[i,j]of[[1,1],[4,3],[7,1],[6,4],[2,4]])if(i<bw)R(g,j%2?'#fff':'#ffd257',bx+i,y+j,1,1);
 if(T===4){R(g,'#ffd257',bx,y+2,bw,1);R(g,'#3f8fd0',bx,y+4,bw,1);if(!up)R(g,'#fff6cf',side?15:12,y,side?1:2,5);}
 if(T===5&&!up){R(g,'#cdb174',side?14:12,y,2,6);for(const i of[1,3,5]){R(g,'#cdb174',side?12:10,y+i,1,1);if(!side)R(g,'#cdb174',15,y+i,1,1);}}
 if(T===6){R(g,'#b48ad0',bx,y,bw,1);for(let i=0;i<bw;i+=2)R(g,'#ffd257',bx+i,y+4,1,2);}
 if(T===7)for(let i=0;i<bw;i++)R(g,['#e5503f','#ffd257','#3a9a6c','#3f8fd0'][i%4],bx+i,y+1+(i>>2)%2*2,1,2);
 if(T===8)for(let i=0;i<bw;i++){R(g,'#b5503a',bx+i,y+2+i%2,1,1);R(g,'#3f7a8a',bx+i,y+5-i%2,1,1);}
 const arm=(x,yy)=>{R(g,arms,x,yy,3,4);R(g,sk,x,yy+4,3,2);};
 if(pose==='lift')for(const x of side?[8,15]:[5,18]){R(g,sk,x,7,3,5);R(g,arms,x,12,3,9);}
 else if(pose==='work'){if(side){R(g,arms,13,y+1,5,3);R(g,sk,18,y+1,3,3);}else if(!up){R(g,arms,7,y+1,3,4);R(g,arms,16,y+1,3,4);R(g,sk,10,y+4,6,3);}else{R(g,arms,6,y,3,3);R(g,arms,17,y,3,3);}}
 else if(!side){arm(5,y+1-(fr===1?1:0));arm(18,y+1-(fr===3?1:0));}
 const back=up&&H>0;R(g,back?hr:sk,7,h,12,13);R(g,back?hr:sk,6,h+2,14,9);
 if(up){if(!H){R(g,hr,7,h,12,9);R(g,hr,6,h+2,14,6);}if(H===3)R(g,hr,5,h+8,16,12);if(H===2)R(g,hr,5,h+3,16,10);if(H<2||H>3)R(g,sk,10,h+12,6,1);if(H===6){R(g,hr,11,h+11,4,11);R(g,'#ffd257',11,h+20,4,1);}R(g,'rgba(255,255,255,.13)',9,h+2,6,2);}
 else{const lt=o.skin>0?SKIN[o.skin-1]:'#fbdcbc';
  if(!side){R(g,lt,8,h+5,8,3);R(g,hr,6,h,14,H?4:3);if(H){R(g,hr,6,h+4,2,4);R(g,hr,18,h+4,2,4);R(g,hr,9,h+4,3,1);R(g,hr,15,h+4,2,1);}for(const x of[9,15]){R(g,'#2b1a12',x,h+6,2,4);R(g,'#fff',x,h+6,1,1);}R(g,'#f08a78',7,h+10,2,1);R(g,'#f08a78',17,h+10,2,1);R(g,'#a5483a',12,h+11,2,1);if(H===6){R(g,hr,18,h+8,3,11);R(g,'#ffd257',18,h+17,3,1);}}
  else{R(g,lt,14,h+5,4,3);R(g,hr,6,h,13,H?4:3);R(g,hr,6,h+3,H?6:4,H?7:4);R(g,sk,10,h+7,2,3);R(g,'#2b1a12',15,h+6,2,4);R(g,'#fff',16,h+6,1,1);R(g,'#f08a78',14,h+10,2,1);R(g,sk,20,h+8,1,2);if(H===6){R(g,hr,6,h+9,3,10);R(g,'#ffd257',6,h+17,3,1);}}}
 if(H===5)for(const[a,e]of side?[[7,2],[11,-1],[16,-1],[6,7],[9,10]]:up?[[6,2],[10,-1],[16,-1],[20,2],[5,7],[21,7],[9,11],[13,12],[17,11]]:[[6,2],[10,-1],[16,-1],[20,2],[5,7],[21,7]])O(g,hr,a,h+e,3,3);
 if(H===4&&o.hat!==1)O(g,hr,side?8:13,h-2,4,3);
 if(!up){if(o.extra===1){const d='#33405c';if(side){R(g,d,13,h+5,5,1);R(g,d,13,h+10,5,1);R(g,d,13,h+6,1,4);R(g,d,9,h+6,4,1);}else{for(const x of[8,14]){R(g,d,x,h+5,4,1);R(g,d,x,h+10,4,1);R(g,d,x,h+6,1,4);R(g,d,x+3,h+6,1,4);}R(g,d,12,h+7,2,1);}}
  if(o.extra===3){const k=dark(hr,.9);if(side)R(g,k,11,h+11,8,2);else{R(g,k,7,h+10,2,2);R(g,k,17,h+10,2,2);R(g,k,8,h+12,10,1);R(g,k,10,h+10,6,1);}}
  if(o.extra===4){R(g,'#ffd257',side?10:6,h+10,1,2);if(!side)R(g,'#ffd257',19,h+10,1,2);}}
 if(o.hat===1){for(let j=0;j<9;j++){const w=3+j*2.5|0;R(g,j>7?'#b98535':j%3===2?'#d9a94c':'#f0cb72',13-w/2,h-7+j,w,1);}R(g,'#fbe6a6',10,h-3,2,4);R(g,CLOTH[o.hatc],8,h,10,1);}
 if(o.hat===2){const k=CLOTH[o.hatc];R(g,k,8,h-3,10,2);R(g,k,6,h-1,14,4);R(g,dark(k),up?6:side?14:5,h+2,up?14:side?9:16,2);}
 if(o.hat===3){const k=CLOTH[o.hatc];R(g,k,7,h-2,12,2);R(g,k,6,h,14,3);for(const x of[8,12,16])R(g,'#fff',x,h-1+x%3,1,1);if(side||up)R(g,k,side?4:11,h+2,3,4);}
 if(o.extra===2){const x=side?9:18,yy=h+(o.hat?3:1);O(g,'#fff',x,yy,2,2);R(g,'#ffd257',x,yy,1,1);}
 if(side&&!pose)arm(fr===1?10:fr===3?14:12,y+1);
};
// tiny letters, three by five, for the name on the jeepney. Each digit is one row
const F={A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247',0:'75557',1:'26227',2:'61247',3:'61216',4:'55711',5:'74616',6:'34652',7:'71122',8:'25252',9:'25316','-':'00700',' ':'00000','.':'00002',"'":'22000'};
export const signText=n=>[...String(n||'').normalize('NFD').toUpperCase()].filter(x=>F[x]).join('').trim().slice(0,12);
export const letters=(g,R,c,t,x,y)=>[...t].forEach((q,i)=>[...F[q]].forEach((v,j)=>{for(let k=0;k<3;k++)if(v&(4>>k))R(g,c,x+i*4+k,y+j,1,1);}));
