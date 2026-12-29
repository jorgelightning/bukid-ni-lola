// Draws the signs the letter font (Jersey 15) does not have: ₱ ★ ♥ ✓ ✕ ☰ and arrows, on the same pixel grid, and writes vendor/tanda.ttf.
// Run only when a sign changes: node tools/titik.mjs. One # is one pixel of the font: 27 of them make the height of a line. The last row of # sits on the line
import{writeFileSync}from'node:fs';
export const TANDA={
'₱':['..########','..#########','##############','##############','..###....###','..###....###','##############','##############','..#########','..########','..###','..###','..###','..###','..###'],
'★':['......##','......##','.....####','.....####','##############','##############','.############','...########','...########','..##########','..####..####','.###......###','.##........##'],
'♥':['..###...###','.#####.#####','#############','#############','#############','.###########','..#########','...#######','....#####','.....###','......#',''],
'✓':['...........###','..........####','.........####','###.....####','####...####','.####.####','..#######','...#####','....###','',''],
'✕':['###.....###','####...####','.####.####','..#######','...#####','...#####','..#######','.####.####','####...####','###.....###',''],
'☰':['#############','#############','#############','','','#############','#############','#############','','','#############','#############','#############',''],
'≡':['#############','#############','#############','','','#############','#############','#############','','','#############','#############','#############',''],
'▼':['#############','#############','.###########','..#########','...#######','....#####','.....###','......#','',''],
'▾':['###########','###########','.#########','..#######','...#####','....###','.....#','','',''],
'▸':['##','####','#####','######','#######','########','#######','######','#####','####','##','',''],
'→':['.......##','.......####','........####','###############','###############','###############','........####','.......####','.......##','','',''],
'⋯':['###..###..###','###..###..###','###..###..###','','','',''],
'⋮':['###','###','###','','','###','###','###','','','###','###','###',''],
};
const U=50,ASC=1050,DES=-300;
// the outline of the filled pixels, so no seams show when the letters are drawn small
const balangkas=L=>{const H=L.length,on=(x,y)=>L[H-1-y]?.[x]==='#',E=new Map(),add=(a,b)=>{const k=a.join();E.has(k)?E.get(k).push(b):E.set(k,[b]);},W=Math.max(...L.map(r=>r.length));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(on(x,y)){if(!on(x-1,y))add([x,y],[x,y+1]);if(!on(x,y+1))add([x,y+1],[x+1,y+1]);if(!on(x+1,y))add([x+1,y+1],[x+1,y]);if(!on(x,y-1))add([x+1,y],[x,y]);}
 const out=[];while(E.size){const s=[...E.keys()][0].split(',').map(Number);let p=s,d=null;const c=[];do{const k=p.join(),l=E.get(k);let i=0;if(l.length>1&&d)i=l.findIndex(q=>(q[0]-p[0])*d[1]-(q[1]-p[1])*d[0]>0);if(i<0)i=0;const n=l.splice(i,1)[0];if(!l.length)E.delete(k);const nd=[n[0]-p[0],n[1]-p[1]];if(!d||nd[0]!==d[0]||nd[1]!==d[1])c.push(p);d=nd;p=n;}while(p.join()!==s.join());out.push(c);}
 return{c:out,w:W};};
const u16=n=>[n>>8&255,n&255],i16=n=>u16(n&65535),u32=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255];
export const gawin=()=>{
 const ks=Object.keys(TANDA).sort((a,b)=>a.codePointAt(0)-b.codePointAt(0)),G=[{c:[[[1,0],[1,15],[10,15],[10,0]]],w:11},...ks.map(k=>balangkas(TANDA[k]))],glyf=[],loca=[0],hmtx=[];let mp=0,mc=0,xM=0,yM=0,aw=0;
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
