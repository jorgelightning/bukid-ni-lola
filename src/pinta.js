// Warm painterly art (design-rules.md, section 10). Everything is still drawn in code: no image files.
// A painted picture is drawn K times finer than a pixel picture of the same size, with smooth shapes and no outline.
// The game keeps counting in the same dots as before (a tile is 16 dots): only the picture is finer.
// A screen that is not painted yet keeps its pixel pictures; MAPA says which maps are painted.
// LUMA is a switch for the play tests only: with it the old pixel pictures are shown, for before-and-after pictures.
export const K=4,MAPA=globalThis.LUMA?{}:{farm:1,bayan:1,house:1,taas:1,klase:1,dagat:1,gubat:1};
// the palette of mockups/warm-lib.js
export const C={ink:'#3b2530',sky1:'#ef8448',sky2:'#f7b77c',sun:'#fbe3a4',h1:'#8f6b90',h2:'#6f7f45',h3:'#2f5d48',gd:'#a9b866',gd2:'#bfc97a',oc:'#d9b25f',oc2:'#b88a3a',tc:'#c8553d',mr:'#7a2f3a',cr:'#f4e6c8',te:'#2f7f7a',te2:'#5fa39c',pk:'#f2a39b',dg:'#234a3a',lg:'#5f9a5a',br:'#8a5a3a',br2:'#6f4530',wd:'#b07a4a',wd2:'#9a6638',hr:'#2a2028',bato:'#b3a999',bato2:'#8f8779',lila:'#a88bb5'};
const rgb=c=>{c=c.slice(1);if(c.length===3)c=c.replace(/./g,'$&$&');const n=parseInt(c,16);return[n>>16,n>>8&255,n&255];};
export const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
export const dk=(c,t=.18)=>mix(c,C.ink,t),lt=(c,t=.22)=>mix(c,C.cr,t);
// any colour from the pixel game, brought into the warm family: a little toward ochre, never pure white or black
const WM={};export const warm=c=>WM[c]||(WM[c]=(()=>{const[r,g,b]=rgb(c),m=Math.max(r,g,b),n=Math.min(r,g,b);if(n>225)return C.cr;if(m<50)return C.hr;return mix(mix(c,'#c49a6a',.2),C.cr,m-n>150?.1:0);})());
export const N=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5;return s-Math.floor(s);};
// ---- shapes. g = the canvas, c = colour; all sizes in game dots
export const P=(g,c,d)=>{g.fillStyle=c;g.fill(new Path2D(d));};
export const S=(g,c,d,w=1,cap='round')=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.stroke(new Path2D(d));};
export const E=(g,c,x,y,rx,ry=rx,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,6.2832);g.fill();};
export const B=(g,c,x,y,w,h,r=0)=>{g.fillStyle=c;g.beginPath();if(r)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill();};
export const Ln=(g,c,x0,y0,x1,y1,w=1)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();};
// draw f moved to x,y, scaled and turned
export const T=(g,x,y,f,sx=1,sy=sx,rot=0)=>{g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(sx,sy);f(g);g.restore();};
export const shadow=(g,x,y,rx,ry=rx*.22)=>E(g,'rgba(59,37,48,.16)',x,y,rx,ry);
// the light paper grain
let butil;const grain=()=>{if(butil)return butil;const c=butil=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=g.createImageData(128,128);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<128*128;i++){const v=r(),o=i*4;if(v<.5){d.data[o]=70;d.data[o+1]=42;d.data[o+2]=40;d.data[o+3]=r()*24;}else{d.data[o]=255;d.data[o+1]=240;d.data[o+2]=205;d.data[o+3]=r()*15;}}g.putImageData(d,0,0);return c;};
export const butilan=(g,w,h)=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=g.createPattern(grain(),'repeat');g.fillRect(0,0,w,h);g.restore();};
// a painted picture of w by h dots
// sapino: while a menu picture is drawn, how fine it has to be (0 = the usual K). Such a picture is not kept: only its image goes to the page
let pinong=0;export const sapino=(k,f)=>{const dati=pinong;pinong=k;try{return f();}finally{pinong=dati;}};
export const pk=(w,h,f)=>{const k=pinong||K,c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const g=c.getContext('2d');g.scale(k,k);f(g);butilan(g,c.width,c.height);c._s=k;return c;};
// put a painted picture into another one, at its size in dots
export const lapat=(g,c,x,y,w=c.width/(c._s||1),h=c.height/(c._s||1))=>g.drawImage(c,x,y,w,h);
// limot: let go of a large picture that is not on screen (a room you have left); it is drawn again when needed
const memo={};export const limot=k=>{delete memo[k];};export const art=(k,f)=>{if(pinong)return f();let c=memo[k];if(!c){c=memo[k]=f();c._k='P'+k;}return c;};
// ---- the mini games. Their canvas is LZ times finer than its size in dots. lapit: a small picture as fine as that; likuran: a scene that stands still, painted once.
// Only the last few are kept, and all of them are let go of when the screen of the game is gone (bitawLaro, called by lona in pintamenu.js)
export const LZ=6;const LP=new Map(),LK=new Map(),tago=(m,n,k,f)=>{let c=m.get(k);if(c){m.delete(k);m.set(k,c);return c;}c=sapino(LZ,f);m.set(k,c);if(m.size>n)m.delete(m.keys().next().value);return c;};
export const lapit=(k,f)=>tago(LP,60,k,f),likuran=(k,f)=>tago(LK,3,k,f),bitawLaro=()=>{for(const m of[LP,LK]){for(const c of m.values())c.width=c.height=0;m.clear();}},sukatLaro=()=>{let n=0;for(const m of[LP,LK])for(const c of m.values())n+=c.width*c.height*4;return n;};
// tell Phaser that this picture is finer than its size in dots: it is placed, sized and tapped as before
export const pino=(t,c)=>{const s=c._s,f=t.get(),w=c.width/s,h=c.height/s,d=f.data;t.source[0].resolution=s;d.sourceSize.w=d.spriteSourceSize.w=w;d.sourceSize.h=d.spriteSourceSize.h=h;f.width=w;f.height=h;f.halfWidth=w/2;f.halfHeight=h/2;f.centerX=w/2;f.centerY=h/2;t.setFilter(Phaser.Textures.FilterMode.LINEAR);return t;};
// ---- plants
export const leaf=(g,x,y,l,w,r,c,c2)=>T(g,x,y,g=>{P(g,c,`M0 0C${w} ${-l*.3} ${w} ${-l*.8} 0 ${-l}C${-w} ${-l*.8} ${-w} ${-l*.3} 0 0Z`);if(c2){S(g,c2,`M0 0V${-l*.95}`,l*.03);for(const k of[.25,.45,.65,.8])S(g,c2,`M0 ${-l*k}l${w*.7} ${-l*.08}M0 ${-l*k}l${-w*.7} ${-l*.08}`,l*.02);}},1,1,r*Math.PI/180);
export const banana=(g,x,y,s=1)=>{P(g,'#7f9a52',`M${x-4*s} ${y}q${2*s} ${-40*s} 0 ${-70*s}h${8*s}q${-2*s} ${30*s} 0 ${70*s}z`);[-58,-28,0,30,60].forEach((r,i)=>leaf(g,x,y-66*s,(62+(i%2)*10)*s,13*s,r,i%2?C.lg:C.h3,i%2?C.h3:C.lg));};
export const pot=(g,x,y,s=1,c=C.tc)=>{[-40,-14,12,38].forEach((r,i)=>leaf(g,x,y-12*s,(30+(i%2)*8)*s,8*s,r,i%2?C.lg:C.h3,i%2?C.h3:C.lg));P(g,c,`M${x-11*s} ${y-14*s}h${22*s}l${-3*s} ${14*s}h${-16*s}z`);B(g,C.mr,x-12*s,y-16*s,24*s,4*s);};
// a grass tuft: two or three short dark blades
export const damo=(g,x,y,c,s=1)=>S(g,c,`M${x-1.2*s} ${y}l${.5*s} ${-2.6*s}M${x+.2*s} ${y}l${.2*s} ${-3.4*s}M${x+1.5*s} ${y}l${-.3*s} ${-2.2*s}`,.42*s);
// ---- the ground. Season tints: [grass, tuft, light patch]
// second round: a fresher green in two tones (wide lighter stretches, as in the mock-ups), not one olive everywhere
export const GRASS=[['#9dbb5f','#688f42','#b7cf78'],['#bcc066','#8e9548','#cfd180'],['#8dba5e','#5d8a43','#a9cc74']];
const LUPA=['#a36d45','#b98458','#8f5c3a'],BASA=['#6f4634','#84583f','#5c3829'],DAAN=['#e3bd6a','#d2a552','#eed192'],TUBIG=['#4f9a96','#6fb0aa','#3f8783'];
// a tile-wide patch whose outer corners are round where it does not meet its own kind. same(a,b): is the neighbour the same kind; m = how far it stays inside on an open side
const patse=(g,c,X,Y,same,r,m=0)=>{const l=same(-1,0),R_=same(1,0),u=same(0,-1),d=same(0,1),x0=X+(l?0:m),y0=Y+(u?0:m),x1=X+16-(R_?0:m),y1=Y+16-(d?0:m),q=(a,b)=>!a&&!b?r:0;g.fillStyle=c;g.beginPath();g.roundRect(x0,y0,x1-x0,y1-y0,[q(l,u),q(R_,u),q(R_,d),q(l,d)]);g.fill();
 // where two sides of its own kind meet round a corner of something else, the inside corner is filled so that the patch stays in one piece
};
export const drawTile=(g,x,y,M,grid,season)=>{const X=x*16,Y=y*16,gnd=M.ground,t=gnd(x,y),[g0,g1,g2]=GRASS[season],So=(a,b)=>(grid[a+','+b]||{}).t==='soil';
 g.save();g.beginPath();g.rect(X,Y,16,16);g.clip();B(g,g0,X,Y,16,16);
 // wide stretches of the lighter green, the same wherever a tile is drawn from
 {const u=Math.floor(x/5),v=Math.floor(y/5),c2=mix(g0,g2,.62);for(let a=u-1;a<=u+1;a++)for(let b=v-1;b<=v+1;b++)if(N(a*3+1,b*5+2)>.38)E(g,c2,(a*5+1+N(a,b*7)*3)*16,(b*5+1+N(b,a*7)*3)*16,26+N(a*2,b)*22,15+N(b*2,a)*13,(N(a,b)-.5)*.7);}
 // soft light patches and a few tufts, never the same on two tiles
 if(N(x*3,y*7)>.5)E(g,g2,X+5+N(x,y*5)*6,Y+4+N(y,x*3)*8,3+N(x,y)*2,1.6+N(y,x)*1.4);
 for(let i=0;i<2;i++)if(N(x+i*9,y*4+i)>.5)damo(g,X+2+N(x+i,y)*12,Y+5+N(y,x+i*5)*10,g1);
 if(N(x*5,y*3)>.93&&t==='g'){const a=X+5+N(x,y)*6,b=Y+5+N(y,x)*6;for(let i=0;i<5;i++)E(g,C.cr,a+Math.cos(i*1.257)*1.1,b+Math.sin(i*1.257)*1.1,.75);E(g,C.oc,a,b,.6);}
 if(t==='s'){const sm=(a,b)=>gnd(x+a,y+b)!=='g';patse(g,DAAN[0],X,Y,sm,5);for(let i=0;i<2;i++)E(g,i?DAAN[2]:DAAN[1],X+2+N(x+i,y)*12,Y+2+N(y+i,x)*12,2.2-i*.6,1-i*.3);}
 if(t==='w'){const W=(a,b)=>gnd(x+a,y+b)==='w',pond=M.lawa?.(x,y),l=!W(-1,0),r=!W(1,0),u=!W(0,-1),d=!W(0,1);
  patse(g,pond?mix(g0,TUBIG[1],.35):mix(DAAN[1],C.br,.25),X,Y,W,pond?6:3);patse(g,TUBIG[0],X,Y,W,pond?5:2.5,pond?1.6:2.6);
  if(N(x*7,y*3)>.45)Ln(g,TUBIG[1],X+3+N(x,y)*6,Y+4+N(y,x)*8,X+8+N(x,y)*6,Y+4+N(y,x)*8,.6);
  if(pond&&u&&!l&&!r&&N(x,y*9)>.4)for(const[a,h]of[[5,6],[8,9],[11,5]]){Ln(g,C.h3,X+a,Y+4,X+a+(a-8)*.15,Y+4-h+3,.7);}
  if(pond&&d&&!l&&!r&&!u&&N(x*5,y)>.55){E(g,C.lg,X+8,Y+7,3,1.8);E(g,C.pk,X+9,Y+6.6,.9);}}
 if(So(x,y)){const w=grid[x+','+y].wet,[a,b,c]=w?BASA:LUPA,sm=(p,q)=>So(x+p,y+q),l=sm(-1,0),r=sm(1,0),u=sm(0,-1),d=sm(0,1);
  // stage 7: a tilled bed, not a plank: nearly square corners, three broad dug furrows that run on into the next plot, a few crumbs, and loose earth along every open side
  for(let i=0;i<3;i++){const q=3.6+i*4.4+(N(x*2+i,y)-.5)*3,k=1+N(x+i,y*3)*1.1;if(N(x+i*2,y*5)>.3){if(!u)E(g,a,X+q,Y+1.9,k*1.7,.85);if(!d)E(g,a,X+16-q,Y+14.1,k*1.7,.85);if(!l)E(g,a,X+1.9,Y+q,.85,k*1.5);if(!r)E(g,a,X+14.1,Y+16-q,.85,k*1.5);}}
  patse(g,a,X,Y,sm,2.5,1.5);
  for(let j=0;j<3;j++){const y0=Y+1.9+j*5.333,x0=X+(l?-2:2.8+N(x,y*4+j)*1.2),x1=X+16-(r?-2:2.8+N(x*3,y*4+j)*1.2);B(g,mix(a,c,.62),x0,y0+.2,x1-x0,1.9,.95);B(g,c,x0+.3,y0+.2,x1-x0-.6,.7,.35);for(let i=0;i<3;i++){const q=X+2.6+i*5.3+(N(x*3+i,y*3+j)-.5)*3,k=.8+N(x+i,y*7+j)*.5;E(g,a,q,y0+((i+j+x)%2?2.5:-.1),k*1.5,k*.72);if((i+j)%2)E(g,b,q+.3,y0+((i+j+x)%2?3.1:-.9),k*1.1,.42);}}
  for(let i=0;i<4;i++)E(g,i%2?lt(b,.14):c,X+2.6+N(x+i*3,y)*10.8,Y+1.6+(i*3.4+N(y,x+i*2)*3)%12.6,.5+N(x,y+i)*.45,.42);
  if(w)for(let i=0;i<2;i++)E(g,'rgba(120,170,175,.28)',X+4+N(x+i,y)*8,Y+4+N(y,x+i)*8,1.6,.8);}
 if(M.bato?.(x,y))for(const[u,v,a,b]of[[4,4,3.2,2.2],[11,6,3,2],[5,11.5,3,2],[12,13,2.3,1.6]]){E(g,C.bato2,X+u,Y+v+.6,a,b);E(g,C.bato,X+u,Y+v,a,b);E(g,lt(C.bato,.35),X+u-.8,Y+v-.5,a*.45,b*.4);}
 g.restore();};
// the soft shadow under a thing: a wide, b high (as in the pixel game)
export const SHADE=(a,b)=>art('sh'+a+'_'+b,()=>{const c=pk(a*2+3,b*2+3,g=>E(g,'rgba(59,37,48,.2)',a+1.5,b+1.5,a+.5,b+.5));return c;});
