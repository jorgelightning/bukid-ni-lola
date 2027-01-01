// Draws the signs the reading letters may not have on every phone: ₱ ★ ♥ ✓ ✕ ☰ and arrows, as smooth shapes, and writes vendor/tanda.ttf.
// Run only when a sign changes: node tools/titik.mjs. 27 units are the size of a letter; a capital is about 18 high and stands on 0
import{writeFileSync}from'node:fs';
const U=50,ASC=1050,DES=-300,rnd=v=>Math.round(v*U)/U;
// every shape is a ring of points, clockwise; a hole goes the other way round
const cw=(l,hole)=>{const a=l.reduce((s,p,i)=>{const q=l[(i+1)%l.length];return s+p[0]*q[1]-q[0]*p[1];},0);return(a<0)===!hole?l:[...l].reverse();},
 poly=(l,hole)=>cw(l.map(p=>p.map(rnd)),hole),box=(x,y,w,h,r=Math.min(w,h)/2)=>{const l=[];for(const[cx,cy,a]of[[x+w-r,y+h-r,0],[x+r,y+h-r,90],[x+r,y+r,180],[x+w-r,y+r,270]])for(let i=0;i<=4;i++){const t=(a+i*22.5)*Math.PI/180;l.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r]);}return poly(l);},
 dot=(x,y,r)=>box(x-r,y-r,r*2,r*2,r),bar=(x0,y0,x1,y1,w)=>{const a=Math.atan2(y1-y0,x1-x0),r=w/2,l=[];for(let i=0;i<=8;i++){const t=a-Math.PI/2+i*Math.PI/8;l.push([x1+Math.cos(t)*r,y1+Math.sin(t)*r]);}for(let i=0;i<=8;i++){const t=a+Math.PI/2+i*Math.PI/8;l.push([x0+Math.cos(t)*r,y0+Math.sin(t)*r]);}return poly(l);},
 bilog=(l,r)=>{/* corners made round */const o=[];l.forEach((p,i)=>{const a=l[(i+l.length-1)%l.length],b=l[(i+1)%l.length],to=q=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]+(q[0]-p[0])*r/d,p[1]+(q[1]-p[1])*r/d];},A=to(a),B=to(b);for(let j=0;j<=4;j++){const t=j/4,u=1-t;o.push([u*u*A[0]+2*u*t*p[0]+t*t*B[0],u*u*A[1]+2*u*t*p[1]+t*t*B[1]]);}});return poly(o);},
 mangkok=(x,cy,rx,ry,hole)=>{const l=[];for(let i=0;i<=14;i++){const t=(90-i*180/14)*Math.PI/180;l.push([x+Math.cos(t)*rx,cy+Math.sin(t)*ry]);}return poly(l,hole);};
export const TANDA={
'₱':{w:17,c:[box(3,0,3.6,18.4,.5),box(1,0,7.6,1.6,.5),box(1,16.8,6,1.6,.5),mangkok(6.4,12.6,8.6,5.8),mangkok(6.6,12.6,4.8,4.1,true),box(0,14.1,17,1.5,.6),box(0,10.8,17,1.5,.6)]},
'★':{w:19,c:[bilog(Array.from({length:10},(_,i)=>{const a=(90-i*36)*Math.PI/180,r=i%2?4.6:10;return[9.5+Math.cos(a)*r,8.6+Math.sin(a)*r];}),1)]},
'♥':{w:18,c:[poly(Array.from({length:36},(_,i)=>{const t=i/36*Math.PI*2;return[9+8.6*Math.sin(t)**3,9.6+.54*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))];}))]},
'✓':{w:17,c:[bar(2,8,6.6,3,3),bar(6.6,3,15,14.4,3)]},
'✕':{w:15,c:[bar(2.2,3,12.8,13.8,2.7),bar(2.2,13.8,12.8,3,2.7)]},
'☰':{w:18,c:[0,1,2].map(i=>box(0,2+i*5.9,18,2.6))},
'≡':{w:18,c:[0,1,2].map(i=>box(0,2+i*5.9,18,2.6))},
'▼':{w:14,c:[bilog([[0,13],[14,13],[7,3]],1.6)]},
'▾':{w:12,c:[bilog([[0,11.6],[12,11.6],[6,4]],1.4)]},
'▸':{w:9,c:[bilog([[.6,14],[8.6,8],[.6,2]],1.4)]},
'→':{w:19,c:[bar(1.4,8,16.6,8,2.4),bar(11.6,13,17.4,8,2.4),bar(11.6,3,17.4,8,2.4)]},
'⋯':{w:17,c:[2,8.5,15].map(x=>dot(x,8,1.9))},
'⋮':{w:4,c:[2,8,14].map(y=>dot(2,y,1.9))}};
const u16=n=>[n>>8&255,n&255],i16=n=>u16(n&65535),u32=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255];
export const gawin=()=>{
 const ks=Object.keys(TANDA).sort((a,b)=>a.codePointAt(0)-b.codePointAt(0)),G=[{c:[[[1,0],[1,15],[10,15],[10,0]]],w:11},...ks.map(k=>TANDA[k])],glyf=[],loca=[0],hmtx=[];let mp=0,mc=0,xM=0,yM=0,aw=0;
 for(const g of G){const P=g.c.flat().map(([x,y])=>[(x+1)*U,y*U]),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),b=[...i16(g.c.length),...i16(Math.min(...xs)),...i16(Math.min(...ys)),...i16(Math.max(...xs)),...i16(Math.max(...ys))];let e=-1;for(const c of g.c){e+=c.length;b.push(...u16(e));}b.push(0,0);
  for(const p of P)b.push(1);let q=0;for(const x of xs){b.push(...i16(x-q));q=x;}q=0;for(const y of ys){b.push(...i16(y-q));q=y;}while(b.length%4)b.push(0);
  glyf.push(...b);loca.push(glyf.length);const w=(g.w+2)*U;hmtx.push(...u16(w),...i16(Math.min(...xs)));mp=Math.max(mp,P.length);mc=Math.max(mc,g.c.length);xM=Math.max(xM,...xs);yM=Math.max(yM,...ys);aw=Math.max(aw,w);}
 const n=ks.length+1,seg=ks.map((k,i)=>[k.codePointAt(0),i+1]),sc=seg.length+1,sr=2*2**Math.floor(Math.log2(sc)),sub=[...u16(4),...u16(16+sc*8),...u16(0),...u16(sc*2),...u16(sr),...u16(Math.log2(sr/2)),...u16(sc*2-sr),...seg.flatMap(s=>u16(s[0])),255,255,0,0,...seg.flatMap(s=>u16(s[0])),255,255,...seg.flatMap(s=>i16(s[1]-s[0])),0,1,...seg.flatMap(()=>[0,0]),0,0];
 const N=[[1,'Bukid Tanda'],[2,'Regular'],[3,'Bukid Tanda 1'],[4,'Bukid Tanda'],[5,'Version 1.0'],[6,'BukidTanda-Regular']],str=[],rec=[];for(const[i,s]of N){const b=[...s].flatMap(c=>u16(c.charCodeAt(0)));rec.push(...u16(3),...u16(1),...u16(1033),...u16(i),...u16(b.length),...u16(str.length));str.push(...b);}
 const cp=ks.map(k=>k.codePointAt(0)),T={
 'OS/2':[...u16(4),...i16(700),...u16(400),...u16(5),...u16(0),...[650,600,0,75,650,600,0,350,50,300].flatMap(i16),...i16(0),...Array(10).fill(0),...u32(0),...u32(0),...u32(0),...u32(0),66,85,75,68,...u16(64),...u16(Math.min(...cp)),...u16(Math.max(...cp)),...i16(ASC),...i16(DES),...i16(0),...u16(ASC),...u16(-DES),...u32(1),...u32(0),...i16(550),...i16(750),...u16(0),...u16(32),...u16(1)],
 cmap:[...u16(0),...u16(1),...u16(3),...u16(1),...u32(12),...sub],glyf,
 head:[...u32(65536),...u32(65536),...u32(0),...u32(0x5F0F3CF5),...u16(11),...u16(1350),...Array(16).fill(0),...i16(0),...i16(0),...i16(xM),...i16(yM),...u16(0),...u16(8),...i16(2),...i16(1),...i16(0)],
 hhea:[...u32(65536),...i16(ASC),...i16(DES),...i16(0),...u16(aw),...i16(0),...i16(0),...i16(xM),...i16(1),...Array(14).fill(0),...u16(n)],
 hmtx,loca:loca.flatMap(u32),maxp:[...u32(65536),...u16(n),...u16(mp),...u16(mc),...[0,0,1,0,0,0,0,0,0,0,0].flatMap(u16)],
 name:[...u16(0),...u16(N.length),...u16(6+N.length*12),...rec,...str],post:[...u32(196608),...u32(0),...i16(-100),...i16(50),...Array(20).fill(0)]};
 const sum=b=>{let s=0;for(let i=0;i<b.length;i+=4)s=(s+((b[i]||0)*16777216+((b[i+1]||0)<<16)+((b[i+2]||0)<<8)+(b[i+3]||0)))>>>0;return s;},t=Object.keys(T).sort(),k=t.length,z=16*2**Math.floor(Math.log2(k)),H=[...u32(65536),...u16(k),...u16(z),...u16(Math.log2(z/16)),...u16(k*16-z)],B=[];let o=12+k*16,hp=0;
 for(const x of t){const b=T[x],l=b.length;if(x==='head')hp=o;H.push(...[...x].map(c=>c.charCodeAt(0)),...u32(sum(b)),...u32(o),...u32(l));for(const v of b)B.push(v);while(B.length%4)B.push(0);o=12+k*16+B.length;}
 const F=[...H,...B],a=(0xB1B0AFBA-sum(F))>>>0;F.splice(hp+8,4,...u32(a));return Buffer.from(F);};
if(process.argv[1]?.endsWith('titik.mjs')){const b=gawin();writeFileSync('vendor/tanda.ttf',b);console.log('vendor/tanda.ttf',b.length,'bytes,',Object.keys(TANDA).join(' '));}
