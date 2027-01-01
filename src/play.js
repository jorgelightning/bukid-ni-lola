// The scene: draws the current place, walks the farmer, and turns taps into jobs.
import{LETRA}from'./titik.js';
import*as A0 from'./art.js';
import*as B0 from'./bayan.js';
import*as G0 from'./gusali.js';
import{K as PK,MAPA,pino,warm}from'./pinta.js';
import{PA,PB,PG}from'./pintabukid.js';
import'./pintabayan.js';
import{PL}from'./pintaloob.js';
import*as st from'./state.js';
import*as kainan from'./kainan.js';
import{CROPS,FOLK,HUSAY,ANTAS}from'./data.js';
import{PALAMUTI,KATULONG,bakod,GAMIT_NG,KATABI}from'./pangarap.js';
import{MAPS,FRUIT,loteRect,tagoTanda,bahayLaki,tulugan,INAAYOS,karatulaSa,saKaratula,MANOK,MANOK_K}from'./maps.js';
import{HATING}from'./petsa.js';
import{ui,paikliin}from'./ui.js';
import{sfx,hush}from'./audio.js';
import{W}from'./lang.js';
import{SUIT}from'./anyo.js';
import{HELLO}from'./kalaro.js';
import{gubat}from'./gubat.js';
import{dagat}from'./dagat.js';
import{sakay,KALH,TAAS}from'./sakay.js';
import{gabayan}from'./gabay.js';
import{bantay}from'./gising.js';
import{lipatan}from'./lipat.js';
// the warm painterly change: on a painted map (MAPA) a picture that has been painted takes the place of the pixel one of the same name.
// A map that is not painted yet keeps every pixel picture, so the game runs while the screens are redrawn one stage at a time
let pinta=false;const halili=(o,p)=>new Proxy({},{get:(_,k)=>pinta&&k in p?p[k]:o[k]}),A=halili(A0,PA),B=halili(B0,PB),G=halili(G0,PG);
const{R,O,L}=A0,DIR={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},KEY={arrowleft:'l',a:'l',arrowright:'r',d:'r',arrowup:'u',w:'u',arrowdown:'d',s:'d'};
// the light of a lamp. Painted: eight thin layers, strongest in the middle and gone at the edge, so that no circle shows
const sinag=(k,c,a,x,y,rx,ry)=>{if(!k.makinis)return O(k,`rgba(${c},${a.toFixed(3)})`,x,y,rx,ry);for(let i=0;i<8;i++){const q=1.15-i*.13;O(k,`rgba(${c},${(a*.24).toFixed(4)})`,x,y,rx*q,ry*q);}};
// the light in an arched window of the painted stone house, 10 by 10 from x,y: four panes, the cross bars stay
const arko=(k,c,x,y)=>{const g=k.g;k.tuwid=true;k.fillStyle=c;for(let j=0;j<12;j++){const t=j/3,w=Math.sqrt(Math.max(0,25-(4.6-t)**2));g.fillRect(x+5-w,y+t,w-.5,1/3);g.fillRect(x+5.5,y+t,w-.5,1/3);}g.fillRect(x,y+4.9,4.5,5);g.fillRect(x+5.5,y+4.9,4.5,5);k.tuwid=false;};
const TOOL={cut:'itak',dig:'asarol',chop:'palakol',break:'maso',water:'regadera',plant:'binhi',fill:'asarol',pull:'itak'},SWING={pull:'#e3e8eb',cut:'#e3e8eb',fill:'#a4adb5',dig:'#a4adb5',chop:'#a4adb5',break:'#767f88'};
// lets the canvas drawing helpers draw on a Phaser Graphics
// where each animal lives on the farm, and how to draw it
// [block of the farm, x, y]: the block moves on a random farm
const HOME={aso:['B',128,152],pusa:['B',72,150],kambing:['T',222,334],tupa:['T',284,334],biik:['J',352,334],kal:['P',340,118]};
const dito=(b,x,y)=>{const F=MAPS.farm,o=F.o[b];return[b==='J'?F.J(x):x+o[0]*16,y+o[1]*16];},
 // your friend waits by the table, but never hidden behind a tree
 kaibigan=()=>{const l=[232,248,216,264,200].map(x=>dito('T',x,350));return l.find(([x,y])=>!MAPS.farm.trees.some(([,a,b])=>Math.abs(a*16+8-x)<26&&b*16+15>y&&b*16-30<y))||l[0];},bahayNg=k=>k==='itik'?MAPS.farm.itik:dito(...HOME[k]);
// the goat and the sheep graze around the farm like the kalabaw
const PASTOL=k=>k==='kambing'||k==='tupa';
const LOOK=(q,fr)=>q.k==='tupa'&&!st.handaAni('tupa')&&!st.visiting()?A.HAYOP('tupagupit',fr,!q.f):q.k==='kal'?A.KAL(fr,q.f):q.k==='hen'?A.HEN(fr,!q.f,+q.id[1]):A.HAYOP(q.k,fr,!q.f);
class Pen{constructor(g){this.g=g;}set fillStyle(c){let h,a=1;if(c[0]==='#')h=parseInt(c.length===4?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);else{const n=c.match(/[\d.]+/g).map(Number);h=n[0]<<16|n[1]<<8|n[2];a=n[3]??1;}this.g.fillStyle(h,a);}fillRect(x,y,w,h){if(w>0&&h>0)this.g.fillRect(x,y,w,h);}
 // ---- version 155, the painted screens: the same marks, drawn smooth and in the warm colours. A dark outline becomes a soft shadow.
 // tuwid = this pen keeps its plain boxes (the wipe between places)
 get makinis(){return pinta&&!this.tuwid;}
 kulay(c){let k=KP.get(c);if(!k){if(c[0]==='#'){const n=parseInt(c.length===4?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);k=Math.max(n>>16,n>>8&255,n&255)<64?'rgba(59,37,48,.32)':warm(c);KP.set(c,k);}else k=c;}this.fillStyle=k;}
 kahon(c,x,y,w,h){if(!(w>0&&h>0))return;this.kulay(c);x=Math.round(x);y=Math.round(y);const m=Math.min(w,h);if(m<1.5||m>8)this.g.fillRect(x,y,w,h);else this.g.fillRoundedRect(x,y,w,h,Math.min(1.5,m/2));}
 ell(c,x,y,rx,ry=rx){this.kulay(c);this.g.fillEllipse(x,y,rx*2,ry*2);}
 guhit(c,x0,y0,x1,y1,w=1){this.kulay(c);const d=Math.hypot(x1-x0,y1-y0),g=this.g,r=w/2;if(d>.01){const nx=-(y1-y0)/d*r,ny=(x1-x0)/d*r;g.fillTriangle(x0+nx,y0+ny,x1+nx,y1+ny,x1-nx,y1-ny);g.fillTriangle(x0+nx,y0+ny,x1-nx,y1-ny,x0-nx,y0-ny);g.fillCircle(x1,y1,r);}g.fillCircle(x0,y0,r);}}
const KP=new Map();
export const view={z:1};
const LOOKUP=15,SIT=30,DIM=120; // seconds without a touch
const snap=v=>Math.round(v*view.z)/view.z,CW=8,CH=7; // ground is kept in pieces of 8 by 7 tiles
export class Play extends Phaser.Scene{
 constructor(){super('play');}
 tex(c){if(!this.textures.exists(c._k)){const t=this.textures.addCanvas(c._k,c);if(c._s)pino(t,c);}return c._k;}
 pen(depth,fixed){const g=this.add.graphics().setDepth(depth);if(fixed)g.setScrollFactor(0);return Object.assign(new Pen(g),{clear(){g.clear();},depth(d){g.setDepth(d);}});}
 create(){
  this.p={x:104,y:126,d:'d',t:0,mv:false};this.keys=[];this.q=[];this.cur=null;this.path=[];this.parts=[];this.T=0;this.act=null;this.fade=null;this.live=false;this.mode=null;this.objs={};this.still=[];this.saveT=0;this.pend=[];this.idle=0;this.nap=null;this.pull=false;this.cr=[];this.ligaw=[];this.nakita=new Set();this.saktan=this.palo=-9;
  this.under=this.pen(1);this.toolG=this.pen(2);this.over=this.pen(8e5);this.sky=this.pen(9e5,true);this.iris=this.pen(1e6,true);this.iris.tuwid=true;
  this.me=this.add.image(0,0,this.tex(A.person(A.WHO.me,'d'))).setOrigin(.5,32/34);this.held=this.add.image(0,0,this.tex(A.icon('kamatis'))).setVisible(false);
  this.input.on('pointerdown',e=>{sfx('wake');this.down(e);});this.input.on('pointermove',e=>{if(this.lipatan)return this.lipatSunod(e);if(this.multo&&!this.multo.tray){if(e.isDown)this.multoGalaw(this.aim(e));return;}this.drag(e);});for(const n of['pointerup','pointerupoutside','gameout'])this.input.on(n,()=>{if(this.lipatan){if(n!=='gameout')this.lipatBitaw();return;}if(this.multo&&!this.multo.tray)this.multoBitaw(n!=='gameout');const r=this.row;this.row=null;if(this.mode==='plow'&&r&&this.hold&&n!=='gameout'){if(r.l)this.pickRow(r.l,r.y);else if(MAPS.farm.field(r.x,r.y)){sfx('no');ui.toast('She needs open grass or weeds here, with no rocks, stumps or plants.');}else{this.walk(r.t);}}this.hold=false;this.sw=null;});
  addEventListener('keydown',e=>{if(this.lipatan&&e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();return this.lipatHuwag();}if(ui.busy()||!this.live||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();this.run=e.shiftKey;if(KEY[k]){e.preventDefault();if(!this.keys.includes(KEY[k]))this.keys.push(KEY[k]);}else if(k===' '||k==='enter'||k==='e'){e.preventDefault();if(!e.repeat)this.front();}else if(st.visiting()){if(k==='escape')ui.uwi();}else if(/^[1-5]$/.test(k))this.sakayan?ui.kalPili(+k-1):ui.pickTool(+k-1);else if(k==='b')ui.bag();else if(k==='c')ui.ako();else if(k==='escape'){if(this.mode)this.plowMode(false);else if(this.sakayan)this.bumaba();else ui.menu();}});
  addEventListener('keyup',e=>{const k=e.key.toLowerCase();this.run=e.shiftKey;this.keys=this.keys.filter(z=>z!==KEY[k]);});addEventListener('blur',()=>{this.keys=[];});
  for(const n of['pointerdown','keydown'])addEventListener(n,()=>this.wake(),true);
  this.shade=this.add.image(0,0,this.tex(A.SHADE(7,2))).setDepth(1.5);this.tabiT=this.add.text(0,0,'Tabi-tabi po!',{fontFamily:LETRA,fontStyle:'bold',fontSize:'34px',color:'#6b2833'}).setOrigin(.5).setScale(.25).setDepth(8.1e5).setVisible(false);ui.scene=this;pinta=!!MAPA[st.S.map];this.warm();this.enter(st.S.map,st.S.x,st.S.y,'d');ui.title();
 }
 // draw every picture before it is needed, a few at a time, so nothing stalls mid-walk
 warm(){
  const J=[],me=A.WHO.me;for(const d of'dulr'){for(let f=0;f<4;f++)J.push(()=>A.person(me,d,f,''));for(const p of['work','lift'])J.push(()=>A.person(me,d,0,p));}
  for(let f=0;f<2;f++)for(const b of[true,false]){J.push(()=>A.KAL(f,b),()=>A.KAL(f+2,b),()=>(pinta?PA.KALH:KALH)(f+(b?2:0),'d'),()=>(pinta?PA.KALH:KALH)(f+(b?2:0),'u'));for(let i=0;i<6;i++)J.push(()=>A.HEN(f,b,i));}for(const k in CROPS){for(let i=0;i<4;i++)J.push(()=>A.cropArt(k,i));J.push(()=>{const c=A.icon(k);A.url(c);return c;});}
  for(const k of Object.values(TOOL))J.push(()=>A.icon(k));for(const k of['rock','stump','weed','itlog','patubig'])J.push(()=>A.OBJ(k));for(const k in FRUIT)J.push(()=>A.icon(FRUIT[k]),()=>A.tree(k,true),()=>A.tree(k,false));
  this.time.addEvent({delay:16,repeat:Math.ceil(J.length/3)-1,callback:()=>{for(const f of J.splice(0,3))this.tex(f());}});
 }
 ground(x,y){ // redraw one ground tile, return its piece
  const n=(x/CW|0)+'_'+(y/CH|0);let c=this.gr[n];if(!c){const v=document.createElement('canvas'),s=pinta?PK:1;v.width=CW*16*s;v.height=CH*16*s;if(pinta)v._s=s;const g=v.getContext('2d',{willReadFrequently:!pinta});g.scale(s,s);g.translate(-(x/CW|0)*CW*16,-(y/CH|0)*CH*16);c=this.gr[n]={v,g,x:(x/CW|0)*CW*16,y:(y/CH|0)*CH*16,k:'gr'+n};}
  A.drawTile(c.g,x,y,this.M,st.S.grid,st.S.season);return c;
 }
 // a painted room: its windows and lamps (src/pintaloob.js)
 loob(){const m=this.map;return pinta&&(m==='house'||m==='taas'||m==='klase')?PL.ILAW[m==='house'?(this.M.malaki?'bato':'kubo'):m]:null;}
 // ---- places
 enter(map,x,y,d){
  pinta=!!MAPA[map];this.shade.setTexture(this.tex(A.SHADE(7,2)));this.sila=null;this.tao=this.taoDito(map);A.wear(st.look(),st.ako().name);bahayLaki(st.S.gawa>3);   // version 142: the stone house is bigger inside
  if(this.sarado(map,Math.floor(x/16),Math.floor((y-4)/16)))[x,y]=MAPS[map].start; // something new was built where you stood
  if(this.map==='farm'&&map!=='farm'&&!st.visiting())st.tapusinNila();this.sakayan=this.tawag=null;this.came=false;if(this.live&&st.pabaonHanda())setTimeout(()=>ui.pabaonSilip(),1200);if(this.mode)this.plowMode(false);ui.hint('');for(const q of this.kids||[]){q.img.destroy();q.sh.destroy();}this.kids=[];for(const i of this.pal||[])i.destroy();this.pal=[];
  const S=st.S,M=this.M=MAPS[map];this.gawaan=[];this.map=map;S.map=this.lipatan?this.lipatan.mula[0]:map;/* placing a big thing: you only look at the farm, you are still in the bayan */Object.assign(this.p,{x,y,d,mv:false});this.stop();this.off=null;
  for(const i of this.still)i.destroy();this.still=[];PL.bitaw(this.textures,map);if(map!=='farm'&&pinta){for(const n in this.gr){const c=this.gr[n];if(this.textures.exists(c.k))this.textures.remove(c.k);c.v.width=c.v.height=0;}this.gr={};}/* the painted ground of the farm is only kept while you are on the farm */for(const k in this.objs)this.objs[k].destroy();this.objs={};this.pets=[];this.treeImg={};this.pend=[];this.cr=[];this.siga=this.habol=null;this.bula=null;this.tabiT.setVisible(false);this.me.setAlpha(1);if(map!=='gubat')this.nakita.clear();
  const put=(c,x,y,sh)=>{const i=this.add.image(x,y+1,this.tex(c)).setOrigin(.5,1).setDepth(y);this.still.push(i);if(sh)this.still.push(this.add.image(x,y-1,this.tex(A.SHADE(sh,Math.max(1,sh/4|0)))).setDepth(1));return i;};
  this.pull=false;this.nap=null;this.lola=null;if(map==='farm'){
   this.mode=null;this.gr=this.gr||{};for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)this.ground(x,y);
   for(const n in this.gr){const c=this.gr[n];if(this.textures.exists(c.k))this.textures.get(c.k).refresh();else{const t=this.textures.addCanvas(c.k,c.v);if(c.v._s)pino(t,c.v);}this.still.push(this.add.image(c.x,c.y,c.k).setOrigin(0).setDepth(0));}
   {const Y=M.h*16;this.still.push(this.add.rectangle(0,Y,M.w*16,140,parseInt(A.GRASS[S.season][0].slice(1),16)).setOrigin(0).setDepth(0));for(let i=0;i<19;i++)put(A.tree(i%3===1?'mangga':'puno',false),8+i*28,Y+30+(i%2)*9,13);for(let i=0;i<19;i++)put(A.tree(i%4===2?'mangga':'puno',false),22+i*28,Y+64+(i%2)*9,13);}
   const sa=(b,c,x,y,sh)=>put(c,...dito(b,x,y),sh),[kx,ky]=dito('B',104,112);for(const[k,x,y]of M.trees)this.treeImg[x+','+y]=put(A.tree(k,st.treeReady(k,x,y)),x*16+8,y*16+15,k==='niyog'||k==='papaya'||k==='kalamansi'?8:13);
   // the new land: young trees are small, and a piece nobody bought is wild. No sign: you tap the land itself
   for(const[,x,y]of M.trees)if(st.bataPa(x,y))this.treeImg[x+','+y].setScale(.55);
   S.lupa.forEach((q,i)=>{if(!q.k)for(const[t,x,y]of st.ligawLote(i))put(A.OBJ(t),x*16+8,y*16+16);});
   const up=S.gawa>3?16:0;sa('B',up?G.BAHAY2():A.KUBO(),104,113,up?0:40).setDepth(ky+1);if(up)this.still.push(this.add.image(kx,ky,this.tex(A.SHADE(44,9))).setDepth(1));
   this.tnd=null;this.malaki={};if(S.tinda?.b>1){const T=st.tindaAt();this.tnd=put(this.tindaPic(),T.x*16+(T.x-M.o.B[0]===9&&T.y-M.o.B[1]===4?10:16),T.y*16+31,16);this.malaki.tinda=this.tnd;}
   if(S.gawa>0)sa('B',up?G.KUSINA2():G.KUSINA(),24,111,18);if(S.gawa>1){const[bx,by]=st.balonAt();this.malaki.balon=put(G.BALON(),bx*16+8,by*16+15,10);}if(S.gawa>2){const K=st.kamaAt();this.malaki.punla=put(G.PUNLAAN(),K[0]*16+32,K[3]*16+18).setDepth(K[1]*16-1);}this.jars=sa('B',G.SALANSAN(S.banga||[]),176,127,12);
   {const k=S.likha||{};this.boat=null;if(k.parol)sa('B',G.LIKHANG('parol',k.parol),62,94-up).setDepth(ky+2);if(k.saranggola)sa('K',G.LIKHANG('saranggola',k.saranggola),262,62).setDepth(ky-18);if(k.bangka)this.boat=put(G.LIKHANG('bangka',k.bangka),...M.bangka).setDepth(2);}
   sa('K',A.COOP(),216,96,22);sa('B',A.LUSONG(),56,111,8);sa('K',A.POST(),248,95,4);{const[hx,hy]=dito('K',310,95);if(!M.trees.some(([,x,y])=>Math.abs(x*16+8-hx)<=14&&Math.abs(y*16+16-hy)<=24))sa('K',A.POST(),310,95,4);} // the other end of the duyan: a second post when there is no tree there, so it never hangs from nothing
   this.duyan=sa('K',A.DUYAN(false),280,102).setDepth(ky-16);this.still.push(this.add.image(...dito('K',280,102),this.tex(A.SHADE(20,2))).setDepth(1));sa('B',A.OBJ('crate'),152,127);{const[px,py]=st.posoAt();this.malaki.poso=put(A.OBJ('poso'),px*16+8,py*16+15);}sa('S',A.person(A.WHO.nena,'d'),160,354);sa('S',A.STALL(),160,367,24);sa('S',A.OBJ('board'),88,367-(M.pisara||0)*16,8);if(!tagoTanda())sa('J',A.OBJ('sign'),408,367,6);this.jeepImg=sa('J',B.JEEP(!!M.dyip?.flip),368,384,0);this.dongImg=[];if(!(st.guestsHere()&&S.guest.includes('dong'))){const d=sa('J',A.person(A.WHO.dong,'d'),328,382,7);this.dongImg=[d,this.still[this.still.length-1]];}this.dyipSimula();
   if(!S.intro){sa('B',A.BAGAHE(),72,132,18);sa('B',A.person(A.WHO.lola,'l'),126,127,7);}
   if(st.mayMesa()){const mesa=sa('T',A.OBJ('table'),272,367,28);sa('T',A.person(A.WHO.dong,'d'),250,350,7);sa('T',A.person(A.WHO.liza,'d'),272,348,7);sa('T',A.person(A.WHO.ben,'d'),295,350,7);
    if(st.bagongAraw()){sa('T',B.PRUTAS(),272,356).setDepth(mesa.depth+.5);sa('T',B.TOROTOT(0,true),219,366,7);sa('T',B.TOROTOT(3,false),326,362,7);}}
   if(!st.visiting())this.tayuan(put,dito);
   this.karatulaAyos(put);this.itaas(put);this.siitImg={};for(const[x,y]of M.halaman)if(st.maySiit(x,y))this.siitImg[x+','+y]=put(G.HALAMANG(),x*16+8,y*16+15);for(const k in S.grid)this.sprite(k);this.ayusin();this.bata();this.tarangka(put);if(st.visiting())put(A.person(A.WHO.kalaro,'d'),...kaibigan(),7);
   const HX=st.inaayos('coop')?MANOK_K:MANOK;
   for(let i=0;i<S.hens;i++){const[x,y]=dito('K',...HX[i]);this.pets.push({k:'hen',id:'h'+i,x,y});}for(const k of['kal',...st.mine()]){const[x,y]=k==='aso'&&S.asoDito?this.asoLugar(...S.asoDito):PASTOL(k)?this.asoLugar(...bahayNg(k)):bahayNg(k);this.pets.push({k,id:k,x,y});}
   for(const q of this.pets)Object.assign(q,{x0:q.x,y0:q.y,f:false,t:Math.random()*2,vx:0,vy:0,love:0,img:put(LOOK(q,0),q.x,q.y),sh:this.add.image(q.x,q.y,this.tex(q.k==='hen'?A.SHADE(5,1):q.k==='kal'?A.SHADE(16,4):A.SHADE(PASTOL(q.k)?11:8,2))).setDepth(1)});for(const q of this.pets)this.still.push(q.sh);
  }else if(map==='bayan'){
   this.still.push(this.add.image(-B.LEFT,-B.TOP,this.tex(B.GROUND())).setOrigin(0).setDepth(0));
   if(S.kain?.b>1)put(B.KAINAN(S.kain.b>2,kainan.pangalan()),128,560,40);if(st.mayPondo('silungan'))put(B.SILUNGAN(),88,288,22);if(st.mayPondo('sorbetes')){put(B.SORBETES(),262,448,10);put(A.person(A.WHO.sorbetero,'d'),283,450);}if(st.mayPondo('aklatan'))put(B.AKLATAN(),290,572,26);put(B.SIMBAHAN(),208,130);put(B.PANADERYA(st.tapos('pan')),348,130);if(st.tapos('esk'))put(G.HALAMANAN(),32,222).setDepth(221);const kort=st.tapos('kort');if(kort){this.still.push(this.add.image(98,608,this.tex(G.KORT())).setDepth(.5));put(G.RING(),56,607,6);put(G.POSTE(),24,591,4);put(G.POSTE(),168,591,4);}this.still.push(this.add.image(16,134,this.tex(B.BAKURAN())).setOrigin(0).setDepth(.6));/* the school stands in the row of the church and the bakery; its flag is beside the way to the door, its garden on the grass below */put(B.ESKWELA(),66,130);put(B.WATAWAT(),131,157);this.pilahan();this.hc=this.add.image(372,192,this.tex(B.HEALTH(st.healthBukas()))).setOrigin(.5,1).setDepth(191);this.nars=put(A.person(A.WHO.tess,'d'),362,193);this.tabing=this.add.image(192,289,this.tex(B.TABING())).setOrigin(.5,1).setDepth(288);this.still.push(this.hc,this.tabing);put(B.RIZAL(),208,218);put(B.MERKADO(),112,462);put(B.MESA('isda'),56,485);put(B.MESA('gulay'),120,485);put(B.MESA('karne'),178,485);put(B.KARPINTERYA(),360,484);put(A.person(A.WHO.isko,'d'),360,469).setDepth(485);put(B.KARP_HARAP(),360,484).setDepth(486);this.dyipBayan=put(B.JEEP(),80,350,0);this.karatulaAyos(put);
   put(A.tree('mangga',true),40,270,13);put(A.tree('puno',false),378,254,13);put(B.BANGKO(),96,207);put(B.BANGKO(),320,207);put(B.ILAW(),120,287,4);put(B.ILAW(),312,287,4);put(B.BANGKA(),384,646);this.pistaBayan(put);this.karatulaDagat(put);put(A.tree('niyog',false),264,588,8);put(A.tree('niyog',false),408,572,8);put(A.tree('puno',false),250,262,13);put(A.tree('niyog',false),396,430,8);put(A.tree('puno',false),14,404,13);
   if(!kort)put(A.OBJ('rock'),56,606);if(!kort)for(const[x,y]of[[30,500],[58,512],[80,498],[104,520],[126,506],[70,546],[112,556],[44,562]])put(A.OBJ('weed'),x+16,y+80);
   // Totoy and Nene wait at the plaza to be hired for a month; other children then play at the old court
   const sa=st.maySama();put(A.person(A.WHO[sa?'bata0':'totoy'],'r'),114,628,7);put(A.person(A.WHO[sa?'bata1':'nene'],'l'),138,628,7);this.sila={};if(sa)for(const[id,x]of[['totoy',102],['nene',124]])if(!st.natitiraBuwan(id))this.sila[id]=put(A.person(A.WHO[id],'d'),x,247,7);for(const s of M.spots)if(s.who&&s.x&&!(st.guestsHere()&&S.guest.includes(s.who)))put(A.person(A.WHO[s.who],s.who==='liza'?'l':s.who==='andres'?'r':'d'),s.x,s.y,s.y>458&&s.y<478?0:7);
  }else if(map==='taas'){
   this.still.push(this.add.image(0,0,this.tex(G.ROOM3())).setOrigin(0).setDepth(0));put(G.BED2(),41,78);put(G.APARADOR2(),197,66);
  }else if(map==='klase'){
   this.still.push(this.add.image(0,0,this.tex(B.KLASE())).setOrigin(0).setDepth(0));put(A.person(A.WHO.celia,'d'),120,62,7);put(B.LAMESA(),150,61);
   // some pupils are already in their seats
   MAPS.klase.upuan.forEach(([x,y],i)=>{if(i%3!==2)put(A.person(A.WHO[(i%2?'dalaga':'bata')+(i>3?1:0)],'u'),x*16+7,y*16+9);put(B.UPUAN(),x*16+9,y*16+15);});
  }else if(map==='gubat')this.pintaGubat(put);else if(map==='dagat')this.pintaDagat(put);
  else{
   const B=M.malaki,[mx,my,ms]=M.mesa;this.still.push(this.add.image(0,0,this.tex(B?G.ROOM2():A.ROOM())).setOrigin(0).setDepth(0));put(A.BED(B),33,78);put(B?G.KALAN2():A.KALAN(),B?200:104,64);put(B?G.APARADOR2():A.APARADOR(),B?262:163,66);put(G.PADER(),B?156:75,26).setDepth(1);put(G.BAUL(),25,110,11);for(let i=0;i<Math.min(3,Object.keys(S.kwento||{}).length+(S.salo?1:0));i++)put(G.KUWADRO(i),(B?188:90)+i*13,19).setDepth(1);B?put(G.MESA2(),188,128):put(A.TABLE(),80,111);if(st.bagongAraw())this.pistaPrutas(put,B);this.lolaLabas=st.lolaTinda();if(!this.lolaLabas)put(A.person(A.WHO.lola,'d'),...M.lola,7);if(st.guestsHere())S.guest.forEach((id,i)=>put(A.person(A.WHO[id],'d'),mx-(S.guest.length-1)*ms/2+i*ms,my));
  }
  this.bint=[];{const L=this.loob();this.cameras.main.setBackgroundColor(L?'#3e2832':'#1c120c');if(L)for(const[k,w,x,y]of L.bintana)this.bint.push([1,2].map(ph=>{const i=this.add.image(x,y,this.tex(PL.BINTANA(k,w,ph))).setOrigin(0).setDepth(.5).setAlpha(0);this.still.push(i);return i;}));}
  this.ligawin();this.cam();ui.hud();
  // Mang Isko was paid: the new part goes up as soon as you are home
  if(this.lipatan)return;
  if(map==='farm'&&!st.S.ufo&&!st.visiting()){const go=()=>{if(st.S.ufo||this.map!=='farm'||st.visiting())return;if(this.fade||ui.busy()||!this.live)return setTimeout(go,500);this.dyipGabi();};setTimeout(go,600);}
  if(map==='farm'&&st.yariNa('laki')&&!st.visiting()){const go=()=>{if(!st.yariNa('laki')||this.map!=='farm'||st.visiting())return;if(this.fade||ui.busy()||!this.live||st.yariNa('gawa'))return setTimeout(go,500);ui.tindaLaki();};setTimeout(go,900);}
  if(map==='farm'&&st.yariNa('tinda')&&!st.visiting()){const go=()=>{if(!st.yariNa('tinda')||this.map!=='farm'||st.visiting())return;if(this.fade||ui.busy()||!this.live||st.yariNa('gawa'))return setTimeout(go,500);ui.tindaItayo();};setTimeout(go,900);}
  if(map==='farm'&&st.S.v100msg&&st.S.intro&&!st.visiting()){const go=()=>{if(!st.S.v100msg||this.map!=='farm'||st.visiting())return;if(this.fade||ui.busy()||!this.live||st.S.gabay)return setTimeout(go,500);ui.ika100();};setTimeout(go,1200);}
  if(map==='farm'&&st.yariNa('gawa')&&!st.visiting()){const go=()=>{if(!st.yariNa('gawa')||this.map!=='farm'||st.visiting())return;if(this.fade||ui.busy()||!this.live)return setTimeout(go,500);ui.itayo();};setTimeout(go,800);}
 }
 // ---- version 154: the plaza on Flores de Mayo (the arch and Reyna Elena) and at New Year (the banner and the Media Noche table)
 pistaPrutas(put,malaki){put(malaki?B.PRUTAS():B.PRUTASITO(),malaki?188:80,malaki?113:99).setDepth(malaki?129:112);} // round fruits on the dining table
 pistaBayan(put){
  if(st.flores()){put(B.PLORERA(),186,134);put(B.ARKO(),196,280,30);put(B.REYNA(),184,279,7);put(B.KONSORTE(),209,279,7);for(const[i,x,y]of[[0,151,279],[1,161,pinta?312:310]/* painted: two dots down, clear of the child above */,[3,pinta?226:224,310]/* painted: two dots right, clear of the wider escort */,[2,246,296]])put(B.ALAYBATA(i),x,y,7);}
  else if(st.bagongAraw()){put(B.MEDYANOCHE(),196,290,30);for(const[i,x,y,k]of[[0,149,269,1],[1,149,pinta?302:304,1]/* painted people are a hair taller: two dots up, so the child's feet stay clear of Mang Dong's head */,[2,245,298,0],[3,275,298,0]])put(B.TOROTOT(i,!!k),x,y,7);}}
 // ---- building takes days: scaffolding, lumber and a sign where it will stand, and helpers at work
 tayuan(put,dito){
  const M=this.M,l=st.ginagawa();
  for(const q of l){let x,y,w,h;
   if(q.id==='kusina')[x,y]=dito('B',25,112),w=46,h=44;else if(q.id==='balon'){const[bx,by]=st.balonAt();x=bx*16+8;y=by*16+16;w=40;h=40;}
   else if(q.id==='punlaan'){const K=st.kamaAt();x=K[0]*16+32,y=K[3]*16+18,w=84,h=52;}else if(q.id==='bato')[x,y]=dito('B',104,115),w=108,h=52;
   else{const T=st.tindaAt();x=T.x*16+16,y=T.y*16+33,w=48,h=44;}
   put(G.GAWAAN(w,h,q.id==='bato'),x,y);
   for(let i=0;i<(w>48||q.id==='kusina'?2:1);i++){const o=A.WHO['obrero'+(i+1)],y1=y+5+i*3;
    this.gawaan.push({o,y:y1,x0:x-w/2+8,x1:x+w/2-8,off:i*3+(q.k==='gawa'?0:1.5),x:x,sh:put(A.SHADE(7,2),x,y1-2).setDepth(1),img:put(A.person(o,'d'),x,y1)});}}
  const q=l.find(q=>q.d);if(q&&this.sinabi!==q.k+st.today()){this.sinabi=q.k+st.today();ui.toast('Ginagawa pa! The '+q.n+' will be ready '+st.kailan(q.d)+'.');}}
 // each helper walks to one end, hammers, walks back, hammers
 trabaho(){for(const q of this.gawaan){const c=(this.T+q.off)%7,lakad=c<2||c>=3.5&&c<5.5,f=c<2?c/2:c<3.5?1:c<5.5?1-(c-3.5)/2:0,x=q.x0+(q.x1-q.x0)*f,pukpok=!lakad&&(this.T*5|0)%2;
   q.x=x;q.pukpok=pukpok;q.sh.setPosition(snap(x),snap(q.y-1));q.img.setTexture(this.tex(A.person(q.o,lakad?c<2?'r':'l':'u',lakad?[1,0,3,2][(this.T*7|0)%4]:0,lakad?'':'work'))).setPosition(snap(x),snap(q.y)+1-(pukpok?1:0));}}
 // a finished building: three rounds of sparkles
 pista(at){this.kislap(at);for(const[t,a]of[[350,-22],[700,22]])setTimeout(()=>{if(this.map==='farm')this.kislap([at[0]+a,at[1]-10]);},t);}
 // ---- palamuti on the ground, drawn again when one is placed or put away
 muli(){const p=this.p;this.enter('farm',p.x,p.y,p.d);this.save();}
 ayusin(){for(const i of this.pal)i.destroy();this.pal=[];const l=st.S.palamuti||[],bk=new Set(l.filter(q=>bakod(q[0])).map(q=>q[1]+','+q[2])),sama=(x,y)=>[[-1,0],[1,0],[0,-1],[0,1]].reduce((m,[a,b],i)=>m|(bk.has((x+a)+','+(y+b))?1<<i:0),0);
  for(const[k,x,y]of l){const p=PALAMUTI[k],X=x*16+p.w*8,Y=y*16+15;this.pal.push(this.add.image(X,Y+1,this.tex(bakod(k)?G.BAKOD(k==='pinto',sama(x,y)):G.PALA(k))).setOrigin(.5,1).setDepth(Y),this.add.image(X,Y-1,this.tex(A.SHADE(p.w*7,2))).setDepth(1));}}
 // ---- Totoy and Nene wait by the field until 6 pm, and work if you hire them
 bata(){if(!st.maySama())return;for(const id in KATULONG){const[x,y]=this.M.kids[+(id==='nene')];this.kids.push({id,x,y,d:'d',t:0,w:0,wait:0,go:null,on:false,img:this.add.image(x,y+1,this.tex(A.person(A.WHO[id],'d'))).setOrigin(.5,1).setDepth(y),sh:this.add.image(x,y-1,this.tex(A.SHADE(7,2))).setDepth(1.5)});}}
 bataStep(dt){
  const late=st.S.min>=1080,at=k=>k.split(',').map(Number);
  for(const q of this.kids){const up=st.upahan(q.id);q.on=up||!late;q.mv=false;if(!q.on)continue;
   q.wait-=dt;if(q.wait<=0&&!q.go){const l=st.gawain(q.id);q.many=l.length>5;q.wait=.6;if(up){let b=1e9;for(const k of l){const[x,y]=at(k),d=Math.hypot(x*16+8-q.x,y*16+12-q.y);if(d<b){b=d;q.go=k;}}}}
   if(q.w>0){if((q.w-=dt)<=0&&q.go){const k=q.go,[x,y]=at(k),r=st.tulungan(q.id,k);q.go=null;q.wait=0;if(r){this.tile(x,y);sfx(r==='tubig'?'water':'pick');for(let j=0;j<8;j++)this.parts.push({x:x*16+8,y:y*16+8,vx:(Math.random()-.5)*44,vy:-Math.random()*26-12,l:.45,c:r==='tubig'?(j%2?'#7fd0ee':'#bfe9f7'):j%2?'#ffd257':'#fffdf5'});
      this.saveT=.8;if(r!=='tubig')this.goal();ui.hud();if(q.id==='nene'&&r)ui.kuha(r,1);if(!st.gawain(q.id).length)ui.ibalita({k:'tapos'+q.id,p:'mukha:'+q.id,t:KATULONG[q.id].n+': Tapos na po!',s:'All done with the field.'});}}continue;}
   let to=this.M.kids[+(q.id==='nene')];if(q.go){if(!st.gawain(q.id).includes(q.go)){q.go=null;q.wait=0;continue;}const[x,y]=at(q.go);to=[x*16+(q.x<x*16+8?-1:17),y*16+13];}
   const dx=to[0]-q.x,dy=to[1]-q.y,m=Math.hypot(dx,dy),n=Math.min(m,92*dt);if(m>.6){q.x+=dx/m*n;q.y+=dy/m*n;q.mv=true;q.t+=dt*10;q.d=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):dy>0?'d':'u';}else if(q.go){q.d=at(q.go)[0]*16+8>q.x?'r':'l';q.w=.26;}else q.d='d';}}
 // the ! over somebody who has something for you: x = the middle, y = the top. Painted: a round badge like the speaker, and it waits while your own head is where it would be
 tandang(v,x,y){if(!v.makinis){x-=3;R(v,'#2b1a12',x-1,y-1,7,13);R(v,'#ffd257',x,y,5,11);R(v,'#8a3d1c',x+2,y+2,1,4);R(v,'#8a3d1c',x+2,y+8,1,1);return;}
  const p=this.p,c=y+5;if(this.me.visible&&Math.abs(p.x-x)<13&&c>p.y-46&&c<p.y+4)return;v.ell('rgba(59,37,48,.18)',x,c+.9,5.6);v.ell('#f4e6c8',x,c,5.6);v.ell('#d9b25f',x,c,4.7);v.guhit('#7a2f3a',x,c-2.3,x,c+.5,1.5);v.ell('#7a2f3a',x,c+2.6,.85);}
 bataPaint(v){for(const q of this.kids){q.img.setVisible(q.on);q.sh.setVisible(q.on);if(!q.on)continue;q.img.setTexture(this.tex(A.person(A.WHO[q.id],q.d,q.mv?[1,0,3,2][Math.floor(q.t)%4]:0,q.w>0?'work':''))).setPosition(snap(q.x),snap(q.y)+1).setDepth(q.y);q.sh.setPosition(snap(q.x),snap(q.y-1));
  if(this.live&&q.many&&!this.mode&&!st.upahan(q.id)&&!this.kids.some(a=>a!==q&&a.many&&a.y<q.y&&!st.upahan(a.id))){this.tandang(v,q.x,q.y-46+Math.round(Math.sin(this.T*4+q.y)));}}}
 // ---- decorating: tap the grass to place it, tap a placed thing to put it away, tap the path to walk there
 // which decoration is under the finger: its tiles, or the top of a tall one
 palAt(t){const l=st.S.palamuti;let i=st.naroon(t.x,t.y);if(i<0)i=l.findIndex(([k,a,b])=>{const c=G.PALA(k),z=c._s||1,X=a*16+PALAMUTI[k].w*8,Y=b*16+16;return c.height/z>20&&Math.abs(t.wx-X)<c.width/z/2&&t.wy<Y&&t.wy>Y-c.height/z;});return i;}
 // the Palamuti tool: like planting, pick one in the tray, then tap the grass. It never takes anything away
 // ---- version 103: drag a decoration. A see-through copy follows the finger, green where it fits and red where it does not; letting go places it
 multoPuwede(k){return k?.startsWith('punla_')?(st.S.punla?.[k.slice(6)]|0)>0:!!PALAMUTI[k]&&k!=='batong'&&(st.S.gamit[k]|0)>0;}
 // version 110: a tree seedling is dragged into place like a decoration
 multoSukat(k){return k.startsWith('punla_')?{w:1,h:1}:PALAMUTI[k];}
 multoSimula(k){this.multoAlis();const pu=k.startsWith('punla_'),c=pu?A.tree(k.slice(6),true):bakod(k)?G.BAKOD(k==='pinto',0):G.PALA(k),Q=this.multoSukat(k);this.multo={k,t:null,ok:false,img:this.add.image(0,0,this.tex(c)).setOrigin(.5,1).setAlpha(.78).setDepth(9e5).setVisible(false),kahon:this.add.rectangle(0,0,Q.w*16,Q.h*16,0x3fbf4f,.45).setOrigin(0).setDepth(9e5-1).setStrokeStyle(1,0xfffdf5,.9).setVisible(false)};}
 multoGalaw(t){const m=this.multo;if(!m)return;const q=this.multoSukat(m.k),a=t.x-(q.w-1>>1),p=this.p,me=this.tapak(),msg=m.k.startsWith('punla_')?st.tanimNote(m.k.slice(6),t.x,t.y,me):st.bakante(m.k,a,t.y,me);m.t=t;m.ok=!msg;m.msg=msg;m.img.setVisible(true).setPosition(a*16+q.w*8,t.y*16+16).setTint(msg?0xff8a7a:0xffffff);m.kahon.setVisible(true).setPosition(a*16,(t.y-q.h+1)*16).setFillStyle(msg?0xe5503f:0x3fbf4f,msg?.75:.45);}
 multoAlis(){const m=this.multo;if(!m)return;this.multo=null;m.img.destroy();m.kahon.destroy();}
 multoBitaw(lapag=true){const m=this.multo;if(!m)return;this.multoAlis();if(!lapag||!m.t)return;if(!m.ok){sfx('no');this.pula(m.t.x,m.t.y);return ui.toast(m.msg);}st.S.palPili=m.k;this.lagay(m.t,true);}
 // where a point of the browser window is on the farm (for a drag that starts on the tray)
 aimSa(cx,cy){const r=this.game.canvas.getBoundingClientRect();return this.aim({x:(cx-r.left)*this.scale.width/r.width,y:(cy-r.top)*this.scale.height/r.height});}
 lagay(t,tuwid){
  const S=st.S,{x,y}=t,p=this.p,k=S.palPili;
  {const pi=tuwid?-1:this.palAt(t);if(pi>=0){this.hold=false;return this.ligpit(pi);}}
  if(k==='batong'&&this.palAt(t)<0){const m=st.batoSaLupa(x,y);if(m!==null){if(m){this.hold=false;sfx('no');this.pula(x,y);return ui.toast(m);}this.sulyap(t.wx,t.wy);sfx('dig');this.face(x*16+8,y*16+8);this.tile(x,y);if(!st.has('bato')){S.palPili='';ui.toast('That was your last bato (stone).');}this.after();return ui.hud();}}
  if(!tuwid&&!(this.multoPuwede(k)&&!k.startsWith('punla_'))){const q=st.daanDito(x,y)||((!k||k==='daang'||k==='batong')&&st.handaDito(x,y)?'s':'');if(q&&this.palAt(t)<0){this.hold=false;st.daanAlis(x,y);sfx('pick');this.tile(x,y);this.after();ui.hud();return ui.toast(q==='b'?'Stone taken up. The bato is back in your bayong.':q==='s'?'Road cleared. Lay a Daang lupa here if you want it back.':'Path cleared. The lakas was already spent.');}}
  if(k==='daang'||k==='batong'){if(this.palAt(t)>=0){this.hold=false;this.sulyap(t.wx,t.wy);return this.ligpit(this.palAt(t));}if(MAPS.farm.field(x,y)){sfx('no');this.pula(x,y);return ui.toast('The field is for plants. Try the grass around it.');}if(!st.daanPuwede(x,y))return this.walk(t);const m=st.daanLagay(x,y,k==='batong'?'b':'l');if(m){sfx('no');this.pula(x,y);return ui.toast(m);}this.sulyap(t.wx,t.wy);
   sfx('dig');this.face(x*16+8,y*16+8);this.tile(x,y);for(let j=0;j<8;j++)this.parts.push({x:x*16+8,y:y*16+8,vx:(Math.random()-.5)*50,vy:-Math.random()*40,l:.45,c:j%2?'#efd196':'#fbe6b8'});if(k==='batong'&&!st.has('bato')){S.palPili='';ui.toast('That was your last bato (stone).');}else if(this.ganda!==k){this.ganda=k;ui.toast(k==='batong'?'Batong daan: a stone path. Each piece uses 1 bato from your bayong. You walk faster on a path. It can go on grass, a dirt path or a road, and keeps what is under it. Tap a stone to take it back.':'Daang lupa: a dirt path. Each piece uses 2 lakas. You walk faster on a path. Tap any path or road to clear it.');}this.after();return ui.hud();}
  if(k.startsWith('punla_')){const puno=k.slice(6),m=st.tanimPuno(puno,x,y,this.tapak());if(m){sfx('no');this.pula(x,y);return ui.toast(m);}this.sulyap(x*16+8,y*16+8);
   sfx('dig');if(!st.S.punla[puno])S.palPili='';this.muli();this.face(x*16+8,y*16+8);for(let j=0;j<10;j++)this.parts.push({x:x*16+8,y:y*16+8,vx:(Math.random()-.5)*50,vy:-Math.random()*40,l:.5,c:j%2?'#7fbf4f':'#efd196'});ui.hud();const d=st.bataAraw();return ui.toast('A young tree! It bears fruit in '+d+(d>1?' days':' day')+'. No watering.');}
  if(!st.lapagan(x,y)){if(MAPS.farm.field(x,y)){sfx('no');this.pula(x,y);return ui.toast('The field is for plants. Try the grass around it.');}return this.walk(t);}
  if(!k){sfx('no');return ui.toast(st.gamitList().length?'Pick one in the tray first.':'Nothing to place. Mang Isko in the bayan makes more.');}
  const q=PALAMUTI[k],a=x-(q.w-1>>1),m=st.ilapag(k,a,y,this.tapak());if(m){sfx('no');this.pula(x,y);return ui.toast(m);}this.sulyap(x*16+8,y*16+8);
  sfx('good');this.face(x*16+8,y*16+8);this.ayusin();for(let j=0;j<12;j++){const z=j*.52;this.parts.push({x:a*16+q.w*8,y:y*16+6,vx:Math.cos(z)*46,vy:Math.sin(z)*36-34,l:.7,c:j%2?'#ffd257':'#fffdf5'});}
  if(!S.gamit[k])S.palPili='';if(this.ganda!==k){this.ganda=k;ui.toast(q.n+' means '+q.e+'. Ang ganda! So pretty!');}this.after();ui.hud();}
 // a red flash on the tile that did not work
 pula(x,y){for(let j=0;j<8;j++){const z=j*.8;this.parts.push({x:x*16+8,y:y*16+8,vx:Math.cos(z)*30,vy:Math.sin(z)*30,l:.45,c:'#e5503f'});}}
 // Palamuti on a placed decoration: ask, then it goes back into the bayong (Kamay never does this)
 // sit on a bench or under the payong, or lie on the papag. Time passes, lakas comes back, and someone may join you
 // version 85: by day the kalabaw wanders the open grass of the farm, grazes a while, and walks on. It keeps off the field, the beds and
 // the water, walks around what is built, and goes home at dusk and in the rain. Gives true while it is out walking
 gala(q,dt){const S=st.S,F=this.M,libre=(x,y)=>{const a=Math.floor(x/16),b=Math.floor(y/16);return a>=1&&a<F.w-1&&b>=4&&b<F.h0-1&&F.lupaLang(a,b)!=='w'&&!F.field(a,b)&&!st.solid('farm',a,b)&&!S.grid[a+','+b]&&!st.punla(a,b);},puwede=(x,y)=>libre(x,y-3)&&libre(x-12,y-3)&&libre(x+12,y-3);
  if(S.min>=1080||S.min<420||S.rain){q.gala=null;if(Math.hypot(q.x-q.x0,q.y-q.y0)>30){q.home=true;return true;}return false;}
  if(q.gala){const dx=q.gala[0]-q.x,dy=q.gala[1]-q.y,m=Math.hypot(dx,dy),n=Math.min(m,15*dt),nx=q.x+dx/(m||1)*n,ny=q.y+dy/(m||1)*n;
   // starting from a tight spot she may step out, but never onto something
   if(m<2||!puwede(nx,ny)&&(puwede(q.x,q.y)||!libre(nx,ny-3))){q.gala=null;q.vx=0;q.t=4+Math.random()*7;}else{q.x=nx;q.y=ny;q.vx=dx||1;if(Math.abs(dx)>2)q.f=dx>0;}return true;}
  q.vx=0;if(q.t<0){q.t=2;for(let i=0;i<10;i++){const a=Math.random()*6.283,r=36+Math.random()*110,x=q.x+Math.cos(a)*r,y=q.y+Math.sin(a)*r*.7;if(puwede(x,y)){q.gala=[x,y];break;}}}
  return Math.hypot(q.x-q.x0,q.y-q.y0)>30;}
 upo(i,higa){const S=st.S,e=S.palamuti[i];if(!e)return;const[k,x,y]=e,q=PALAMUTI[k],p=this.p,mins=higa?(st.naps()[0]?.[1]||S.min+60)-S.min:60;this.stop();
  this.upoan={i,higa,k,from:S.min,to:Math.max(S.min,Math.min(S.min<1380?1380:1439,S.min+mins)),t:0,en:S.en,back:[p.x,p.y]};p.x=higa?x*16+16:k==='bangko'||k==='kumot'?x*16+15:x*16+q.w*8-7;p.y=higa?y*16+10:k==='bangko'||k==='kumot'?y*16+13:y*16+19;p.d='d';hush(true);ui.hud();}
 upoStep(dt){const u=this.upoan,S=st.S;if(u.done)return;u.t+=dt;const o=S.min,q=Math.min(1,u.t/(u.higa?3.4:2.4));st.doze(Math.max(0,u.from+(u.to-u.from)*q-o));if((o/10|0)!==(S.min/10|0))ui.hud();
  if(q<1)return;u.done=true;S.min=u.to;st.count(u.higa?'papag':'upo');hush(false);sfx('goal');const gain=Math.round(S.en-u.en),p=this.p;
  const g=st.guestsHere()?S.guest.find(w=>w!=='dong'&&A.WHO[w]):null,who=u.higa?null:g||(S.min<1260?'lola':null),end=()=>{if(this.katabi){this.katabi.destroy();this.katabi=null;}p.x=u.back[0];p.y=u.back[1];this.upoan=null;this.after();ui.hud();};
  if(!who)return ui.gumising(gain,u.higa,end);
  if(u.k==='bangko'||u.k==='kumot')p.x=S.palamuti[u.i][1]*16+9; // version 85: alone you sit in the middle of the bench; you slide over when somebody joins
  const l=KATABI[who==='lola'?'lola':'bisita'],n=(S.stat.upo|0)%l.length;this.katabi=this.add.image(p.x+(u.k==='bangko'?15:18),p.y+1,this.tex(A.person(A.WHO[who],u.k==='bangko'?'d':'l'))).setOrigin(.5,1).setDepth(p.y+(u.k==='bangko'||u.k==='kumot'?6.2:.2));this.still.push(this.katabi);ui.katabi(who,l[n],gain,end);}
 ligpit(i){const S=st.S,q=S.palamuti[i]&&PALAMUTI[S.palamuti[i][0]];if(!q)return;const[,a,b]=S.palamuti[i],may=st.lapag(S.palamuti[i][0],a,b).some(k=>{const[x,y]=k.split(',').map(Number);return st.daanDito(x,y)||st.handaDito(x,y);});ui.ask(q.n+' ('+q.e+'). Put it back in your bayong?'+(may?' It stands on a path. To change the path, put this away first.':''),'Put back in bayong',()=>{if(S.palamuti[i]&&PALAMUTI[S.palamuti[i][0]]===q){st.iligpit(i);sfx('coin');this.ayusin();this.after();ui.hud();ui.toast(q.n+' is back in your bayong.');}},'Leave it');}
 // signs over the plants you can see: a check is ripe, a drop is dry
 senyas(cx,cy,W,H){
  const S=st.S,l=this.signs=this.signs||[];let n=0;if(S.tanda&&this.map==='farm'&&this.live&&this.mode!=='plow')for(const k in S.grid){const o=S.grid[k];if(!o.k)continue;const r=st.ripe(o);if(!r&&o.wet)continue;const i=k.indexOf(','),X=+k.slice(0,i)*16+8,Y=+k.slice(i+1)*16;if(X<cx-16||X>cx+W+16||Y<cy-16||Y>cy+H+16)continue;
   const s=l[n]||(l[n]=this.add.image(0,0,this.tex(G.SENYAS('ok'))).setOrigin(.5,1).setDepth(7e5)),v=r?'ok':'uhaw';if(s._v!==v){s._v=v;s.setTexture(this.tex(G.SENYAS(v)));}s.setPosition(X,Y+(r?-1:7)+Math.round(Math.sin(this.T*3+X))).setVisible(true);n++;}
  for(;n<l.length;n++)if(l[n].visible)l[n].setVisible(false);}
 sprite(k){
  const o=st.S.grid[k],[x,y]=k.split(',').map(Number);let c=null,b=15;if(o){if(o.t==='soil'){if(o.k){c=A.cropArt(o.k,st.stage(o));b=14;}}else c=A.OBJ(o.t==='egg'?'itlog':o.t);}
  if(!c){if(this.objs[k]){this.objs[k].destroy();delete this.objs[k];}return;}
  const i=this.objs[k]||(this.objs[k]=this.add.image(0,0,this.tex(c)).setOrigin(.5,1));i.setTexture(this.tex(c)).setPosition(x*16+8,y*16+b+1).setDepth(y*16+b);
 }
 tile(x,y){if(this.map!=='farm')return;const hit=new Set();for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(x+a>=0&&y+b>=0&&x+a<this.M.w&&y+b<this.M.h)hit.add(this.ground(x+a,y+b).k);for(const k of hit)this.textures.get(k).refresh();this.sprite(x+','+y);}
 // room below the farm: the tool belt, and the seed tray too once there are beds down there
 baba(d){return this.map==='gubat'?90*d:this.map!=='farm'?0:(this.M.baba||st.S.gawa>2?175:90)*d;}
 cam(){const V=this.scale,c=this.cameras.main,z=view.z,f=(v,s,m)=>snap(m<s?(m-s)/2:Math.max(0,Math.min(m-s,v-s/2)));if(c.zoom!==z)c.setOrigin(0,0).setZoom(z);const w=this.M.w*16,h=this.M.h*16,W=V.width/z,H=V.height/z,d=(devicePixelRatio||1)/z,p=this.tutok||this.p,
   tx=this.map==='bayan'?f(p.x+B.LEFT,W,w+B.LEFT)-B.LEFT:f(p.x,W,w),TAAS_=this.map==='farm'?32:0,ty=this.map==='bayan'&&h>H?snap(Math.max(-B.TOP,Math.min(h-H,p.y-12-H/2))):snap(TAAS_&&H<h?Math.max(-TAAS_,Math.min(h+this.baba(d)-H,p.y-12-H/2)):f(p.y-12,H,h+this.baba(d))+0); // room below for the tool belt
  if(this.lipatan)return this.lipatCam(tx,ty,W,H,w,h+this.baba(d),z,d);
  // The view holds still while you work, so the field never slides under your finger.
  // It moves only when the farmer nears the edge, and catches up when you walk somewhere.
  const job=z=>z&&z.kind,still=this.M.grid&&this.live&&!this.keys.length&&!(this.act&&this.act.plow)&&(job(this.cur)||this.q.some(job)||(this.hold&&this.sw)||(this.multo&&!this.multo.tray)||(ui.tool()[0]!=='kamay'&&!(this.cur&&!this.cur.kind)));
  if(this.camW!==W+this.map){this.camW=W+this.map;this.off=null;}let x=tx,y=ty;
  if(this.off){
   if(still){const keep=(v,a,lo,hi)=>a-v<lo?a-lo:a-v>hi?a-hi:v,top=Math.min(90*d,H*.3),low=Math.min(175*d,H*.5);
    // version 100: hold a tool near the edge of the screen and the view slides that way, so you can keep working past what you saw.
    // While it slides the farmer may be off the screen; when you let go the view glides back to the farmer
    const e=this.input.activePointer,dt=this.dt||0;let fx=this.at.x,fy=this.at.y;
    const dala=this.multo&&!this.multo.tray;/* version 126: a decoration or seedling you are dragging slides the view at the edge too */if(e.isDown&&(dala||(this.hold&&(ui.tool()[0]!=='kamay'||this.sw)))&&!this.mode){/* version 137: the hand too, once it has begun picking */const ex=e.x/z,ey=e.y/z,m=Math.max(26,W*.15),ax=ex<m?-1:ex>W-m?1:0,ay=ey<top+m*.7?-1:ey>H-low-m*.7?1:0;
     if(ax||ay){this.panT=(this.panT||0)+dt;if(this.panT>.3){this.pan=true;const v=dala?110:72;fx+=ax*v*dt;fy+=ay*v*dt;if(dala)this.multoGalaw(this.aim(e));else this.drag(e);}}else this.panT=0;}
    else{this.pan=false;this.panT=0;}
    if(this.silipT>0&&!this.pan){this.silipT-=dt;const g=Math.max(1,220*dt);fx+=Math.max(-g,Math.min(g,this.silipX-fx));fy+=Math.max(-g,Math.min(g,this.silipY-fy));}
    else if(!this.pan){const g=Math.max(1,260*dt),mx=Math.max(30,Math.min(96,W*.22)),my=H-low-top-24>200?Math.min(64,H*.12):0,kx=keep(fx,p.x,mx,W-mx),ky=keep(fy,p.y,top+24+my,H-low-my);/* version 110: on a wide screen the view moves sooner, so there is always ground ahead of the farmer */fx+=Math.max(-g,Math.min(g,kx-fx));fy+=Math.max(-g,Math.min(g,ky-fy));}
    x=this.pan?Math.max(Math.min(0,tx),fx):snap(Math.max(Math.min(0,tx),fx));y=this.pan?fy:snap(fy);if(W<w)x=Math.min(x,w-W);if(H<h)y=Math.max(-TAAS_,Math.min(y,h+this.baba(d)-H));this.off={x:x-tx,y:y-ty};}
   else{/* version 137: a finger held at the edge with the hand keeps the farmer walking that way, and the view goes along */
    {const e=this.input.activePointer;if(e.isDown&&this.hold&&!this.sw&&!this.mode&&!this.multo&&this.M.grid&&this.live&&ui.tool()[0]==='kamay'){const ex=e.x/z,ey=e.y/z,m=Math.max(26,W*.15),top=Math.min(90*d,H*.3),low=Math.min(this.baba(d)||90*d,H*.5);if(ex<m||ex>W-m||ey<top+m*.7||ey>H-low-m*.7){this.panT=(this.panT||0)+(this.dt||0);if(this.panT>.3)this.drag(e);}else this.panT=0;}}
    const k=Math.exp(-(this.dt||0)*5),o=this.off;o.x*=k;o.y*=k;if(Math.abs(o.x)<.6)o.x=0;if(Math.abs(o.y)<.6)o.y=0;x=snap(tx+o.x);y=snap(ty+o.y);}
  }else this.off={x:0,y:0};
  this.at={x,y};c.setScroll(snap(x)+(this.shake>0?Math.round(Math.random()*2-1):0),snap(y));}
 // a spot you just worked on from afar comes in from the edge: the view makes room around it, and glides back to the farmer a few seconds after
 sulyap(wx,wy){if(!this.at||!this.M.grid)return;/* version 134: only when the spot is at the very edge or behind the top strip or the tray. Before, any tap in the top or bottom quarter of a phone slid the whole view */const c=this.cameras.main,W=c.width/c.zoom,H=c.height/c.zoom,d=(devicePixelRatio||1)/c.zoom,m=20,mt=Math.min(90*d,H*.3)+16,mb=Math.min(this.baba(d),H*.5)+16;let X=this.at.x,Y=this.at.y;if(wx<X+m)X=wx-m;else if(wx>X+W-m)X=wx-W+m;if(wy<Y+mt)Y=wy-mt;else if(wy>Y+H-mb)Y=wy-H+mb;if(X===this.at.x&&Y===this.at.y)return;this.silipX=X;this.silipY=Y;this.silipT=4;}
 // ---- version 64: two rows of grass and trees above the farm, so the roof clears the buttons
 itaas(put){const M=this.M,c=document.createElement('canvas'),g=c.getContext('2d');{const s=pinta?PK:1;c.width=M.w*16*s;c.height=32*s;if(pinta)c._s=s;g.scale(s,s);}g.translate(0,32);const P={ground:(x,y)=>M.ground(x,0)==='w'?'w':'g'};for(let y=-2;y<0;y++)for(let x=0;x<M.w;x++)A.drawTile(g,x,y,P,{},st.S.season);
  if(this.textures.exists('itaas'))this.textures.remove('itaas');{const t=this.textures.addCanvas('itaas',c);if(c._s)pino(t,c);}this.still.push(this.add.image(0,-32,'itaas').setOrigin(0).setDepth(0));
  for(let x=1;x<M.w;x+=2)if(P.ground(x,0)!=='w')put(A.tree(x%4===1?'puno':'mangga',false),x*16+((x>>1)%2?6:12),((x>>1)%3)*3-4,13);}
 // ---- the flag ceremony: in the morning the pupils stand in two lines, then march in. Only to look at: nothing waits for it
 pilahan(){this.pila=null;if(st.S.min>=600||this.martsa===st.today())return;const l=[['celia',69,147,'d']];[30,46,92,108].forEach((x,i)=>[154,170].forEach((y,j)=>l.push([(i<2?'bata':'dalaga')+(i+j)%2,x,y,'u'])));
  this.pila={t:0,l:l.map(([who,x,y,d])=>{const img=this.add.image(x,y+1,this.tex(A.person(A.WHO[who],d))).setOrigin(.5,1).setDepth(y);this.still.push(img);return{who,x,y,img};})};}
 pilaStep(dt){const P=this.pila;if(!P)return;const p=this.p;if(!P.t&&!(p.x<166&&p.y<240))return;P.t+=dt;let left=0;
  P.l.forEach((q,i)=>{if(!q.img.visible)return;left++;if(P.t<2+i*.3)return;const tx=Math.abs(q.x-66)>6&&q.y>140?q.x:66,ty=tx===66?132:140,dx=tx-q.x,dy=ty-q.y,m=Math.hypot(dx,dy),n=Math.min(m,40*dt);
   if(m<2&&ty===132){q.img.setVisible(false);return;}if(q.y<=141&&Math.abs(q.x-66)>1){q.x+=Math.sign(66-q.x)*Math.min(Math.abs(66-q.x),40*dt);}else if(m){q.x+=dx/m*n;q.y+=dy/m*n;}
   q.img.setPosition(q.x,q.y+1).setDepth(q.y).setTexture(this.tex(A.person(A.WHO[q.who],q.y<=141&&Math.abs(q.x-66)>1?(q.x<66?'r':'l'):'u',[1,0,3,2][Math.floor(P.t*8+i)%4])));});
  if(!left){this.martsa=st.today();this.pila=null;}}
 go(map,x,y,d,then){if(this.fade)return;this.stop();sfx('door');this.fade={t:0,mid:()=>{const r=then&&then(),q=this.fade.at;this.enter(map,...(q||[x,y]),d);this.save();return r;}};}
 sleep(late){let note;const una=st.S.goal<6;this.go(...tulugan(st.S.gawa>3),'d',()=>{note=st.nextDay(late);});this.fade.end=()=>{sfx('morning');if(una)this.goal();const l=st.singil();if(l.length){ui.kuha('piso',st.gantimpala()*l.length);ui.ibalita({k:'singil',p:'flag',t:'Lola saw what you already did',s:l.map(q=>'• '+q).join('\n')+'\n+₱'+st.gantimpala()*l.length},true);}const t=ui.umaga(note,paikliin);ui.hud();ui.say(t||'A new morning on the farm.','',una&&st.S.goal>5?()=>ui.listahan():null);};}
 save(){if(st.visiting())return;const S=st.S,[,x,y]=this.lipatan?this.lipatan.mula:['',this.p.x,this.p.y];S.x=Math.round(x);S.y=Math.round(y);if(!st.save())ui.warnSave();}
 stop(){this.q=[];this.cur=null;this.sw=null;}
 // ---- resting
 // After a while without a touch the farmer sits down and the day waits. The first touch only wakes you up
 get sit(){return this.idle>=SIT||!!this.upoan;}
 wake(){const was=this.sit;this.idle=0;if(!was)return;this.woke=performance.now();document.body.classList.remove('dim');hush(false);this.part();ui.hud();}
 // animals walk up to you, and later go back to what they were doing
 gather(l){const at=[[21,1],[-22,2],[34,-9],[-34,-8],[0,20]];this.pets.filter(q=>l.includes(q.k)&&!(q.k==='aso'&&st.S.asoDito)).forEach((q,i)=>{q.to=at[i];q.home=false;q.higa=false;});}
 // version 121: the dog comes along for a while, then wanders off, lies down, and comes back later. Told to stay, she keeps her place
 // this.aso: a = 'sama' with you, 'gala' on her own; t = how long still. It lives on the scene, so going in and out of the house does not start it over
 asoLugar(x,y){const ok=(a,b)=>!st.solid('farm',a,b),X=Math.floor(x/16),Y=Math.floor((y-3)/16);if(ok(X,Y))return[x,y];for(let r=1;r<9;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(Math.max(Math.abs(a),Math.abs(b))===r&&ok(X+a,Y+b))return[(X+a)*16+8,(Y+b)*16+12];return bahayNg('aso');}
 asoSabi(dito){const q=this.pets.find(z=>z.k==='aso');if(!q)return;q.to=q.pt=null;q.home=false;q.vx=0;if(dito){st.asoDito(this.asoLugar(q.x,q.y));}else{st.asoDito(null);q.higa=false;this.aso={a:'sama',t:90,tawag:1};}this.save();}
 asoStep(q,dt){
  const S=st.S,p=this.p,tiwala=S.pets.aso.b>=st.TIWALA,punta=(x,y,v)=>{const dx=x-q.x,dy=y-q.y,m=Math.hypot(dx,dy),n=Math.min(m,v*dt);if(m<1.5){q.vx=0;return true;}q.x+=dx/m*n;q.y+=dy/m*n;q.vx=dx||1;if(Math.abs(dx)>1)q.f=dx>0;q.higa=false;return false;};
  if(S.asoDito){q.pt=null;if(punta(...S.asoDito,70))q.higa=true;return true;}
  const A_=this.aso||(this.aso={a:'sama',t:25});if(!tiwala&&!A_.tawag)return false; // before she trusts you she only comes when called
  if(this.live&&!ui.busy())A_.t-=dt;
  if(A_.t<=0){A_.tawag=0;if(A_.a==='sama'){A_.a='gala';A_.t=45+Math.random()*40;q.pt=null;q.pag=0;if(!tiwala){q.vx=0;q.home=true;return true;}}else{A_.a='sama';A_.t=20+Math.random()*15;q.higa=false;q.pt=null;}}
  if(this.cur?.pet===q||this.q[0]?.pet===q){q.vx=0;q.pt=null;return true;} // you are on your way to pet her: she waits
  const dx=p.x-q.x,dy=p.y+3-q.y,m=Math.hypot(dx,dy);
  // you stand right on her for a moment: she makes room
  if(!q.pt&&m<24&&!p.mv&&!ui.busy()&&!q.love){if((q.sik=(q.sik||0)+dt)>.8){q.sik=0;q.pt=this.asoTabi(p.x,p.y,34,46,q);}}else q.sik=0;
  if(q.pt){if(punta(...q.pt,A_.a==='sama'?70:32))q.pt=null;return true;}
  if(A_.a==='sama'){if(m>(q.vx?36:58)){q.higa=false;punta(p.x,p.y+3,m>90?150:92);}else q.vx=0;return true;}
  // on her own: a short walk, then a long rest
  q.vx=0;if((q.pag-=dt)>0)return true;if(!q.higa&&Math.random()<.6){q.higa=true;q.pag=9+Math.random()*12;return true;}q.pag=2+Math.random()*3;q.pt=this.asoTabi(q.x,q.y,24,64);return true;}
 // an open spot near a place, or null. She keeps off the field, the water and whatever is built
 // away = the dog herself when she makes room: only spots on her side of you, so she never walks through you
 asoTabi(x,y,a,b,away){for(let i=0;i<14;i++){const z=Math.random()*6.28,r=a+Math.random()*(b-a),X=x+Math.cos(z)*r,Y=y+Math.sin(z)*r*.7,c=Math.floor(X/16),d=Math.floor((Y-3)/16);if(c>0&&d>3&&c<this.M.w-1&&d<this.M.h-1&&!st.solid('farm',c,d)&&!this.M.field(c,d)&&!st.S.grid[c+','+d]&&(!away||(X-x)*(away.x-x)+(Y-y)*(away.y-y)>=0)&&Math.hypot(X-this.p.x,Y-this.p.y)>30)return[X,Y];}return null;}
 part(){for(const q of this.pets)if(q.to){q.to=null;q.vx=0;if(q.k!=='aso'||st.S.pets.aso.b<st.TIWALA)q.home=true;}}
 rest(dt){
  if(this.fade||this.nap||!this.live||ui.busy()||this.act||this.cur||this.q.length||this.keys.length){if(!this.sit)this.idle=0;return;}
  const o=this.idle;this.idle+=dt;const past=n=>o<n&&this.idle>=n;
  if(past(SIT)){this.hold=false;this.sw=null;this.gather(['aso']);this.save();ui.hud();}if(past(DIM)){document.body.classList.add('dim');hush(true);}}
 lolaBy(x,y,d){if(this.lola)this.lola.destroy();this.lola=this.add.image(x,y+1,this.tex(A.person(A.WHO.lola,d))).setOrigin(.5,1).setDepth(y);this.still.push(this.lola);}
 lolaGoes(){if(this.lola){this.lola.destroy();this.still=this.still.filter(i=>i!==this.lola);this.lola=null;}}
 swing(id,to){this.stop();this.nap={id,from:st.S.min,to,t:0,en:st.S.en};this.duyan.setTexture(this.tex(A.DUYAN(true)));hush(true);ui.hud();}
 napStep(dt){const n=this.nap,S=st.S;if(n.done)return;n.t+=dt;const o=S.min,q=Math.min(1,n.t/3.4);st.doze(Math.max(0,n.from+(n.to-n.from)*q-o));if((o/10|0)!==(S.min/10|0))ui.hud();
  if(q>=1){n.done=true;S.min=n.to;st.count('duyan');hush(false);sfx('goal');this.lolaBy(...dito('K',298,113),'l');ui.gising(n.id,Math.round(S.en-n.en),()=>{this.duyan.setTexture(this.tex(A.DUYAN(false)));this.nap=null;this.p.d='d';this.lolaGoes();this.after();});}}
 greet(){if(this.map!=='farm'||st.visiting())return;this.gather(st.mine());const p=this.p;for(const[a,b,d]of[[0,-28,'d'],[26,0,'l'],[-26,0,'r'],[0,26,'u']])if(this.free(p.x+a,p.y+b)){this.lolaBy(p.x+a,p.y+b,d);break;}}
 // ---- taps
 spotAt(x,y){if(this.map==='farm'&&st.S.tinda?.b>1&&st.tindaTiles().includes(x+','+y)){const T=st.tindaAt();return{id:'tinda',at:T.at,hit:[T.x,T.y,T.x+1,T.y+1]};}return this.M.spots.find(s=>s.hit&&(!s.fiesta||st.mayMesa()||st.bagongTaon())&&(!s.gawa||st.S.gawa>=s.gawa)&&(!s.proy||st.tapos(s.proy))&&(!s.kain||st.S.kain?.b>1)&&(!s.pondo||st.mayPondo(s.pondo))&&x>=s.hit[0]&&y>=s.hit[1]&&x<=s.hit[2]&&y<=s.hit[3]);}
 // in the bayan: the person closest to the finger, then the building under it
 // version 128: every part of the jeep, and its driver, is the same spot, on the farm and in the bayan
 dyipTap(t){const sa=(i,m)=>i&&i.visible&&Math.abs(t.wx-i.x)<=i.displayWidth/2+m&&t.wy<=i.y+3&&t.wy>=i.y-i.displayHeight-m,farm=this.map==='farm';if(!farm&&this.map!=='bayan')return null;
  const sp=this.M.spots.find(s=>farm?s.id==='sakay':s.who==='dong'),l=farm?[this.jeepImg,this.dongImg?.[0]]:[this.dyipBayan,{visible:true,x:sp.x,y:sp.y,displayWidth:20,displayHeight:34}];return sa(l[0],0)||sa(l[1],3)?sp:null;}
 spotFor(t){const dy=this.dyipTap(t);if(dy)return dy;const k=this.karatulaTap(t);if(k)return k;if(this.M.town){let b=null,bd=19;for(const s of this.M.spots){const L=s.lapad&&st.maySama()?s.lapad-17:0,dx=Math.max(0,Math.abs(s.x-t.wx)-L);if(!s.x||dx>17||t.wy>s.y+7||t.wy<s.y-(L?30:40))continue;const d=dx+Math.max(0,s.y-34-t.wy);if(d<bd){bd=d;b=s;}}if(b)return b;}return this.spotAt(t.x,t.y);}
 // the renovation signs of this map, where they stand now. Tapping one is tapping its building
 /* version 155: the owner had the standing signs taken away (they took a lot of space). The door still says the line when tapped */karatulaAyos(){this.karatula=[];}
 karatulaNasa(){return[];}
 karatulaTap(t){const k=this.karatulaNasa().find(([,x,y])=>Math.abs(t.wx-x)<=17&&t.wy<=y+2&&t.wy>=y-20);return k?this.M.spots.find(s=>s.id===k[0]&&!s.who&&s.hit):null;}
 kind(x,y){return this.M.grid?st.can(x,y):null;}
 aim(e){const c=this.cameras.main,wx=e.x/view.z+c.scrollX,wy=e.y/view.z+c.scrollY,x=Math.floor(wx/16);let y=Math.floor(wy/16);
  if(this.M.grid&&ui.tool()[0]!=='asarol'&&!st.S.grid[x+','+y]){const n=st.S.grid[x+','+(y+1)];if(n&&n.k&&st.stage(n)>1&&wy-y*16>5)y++;}return{x,y,wx,wy};}
 add_(q){if(![this.cur,...this.q].some(z=>z&&z.kind&&z.x===q.x&&z.y===q.y))this.q.push(q);}
 // the job the tool in hand can do on a tile, or null
 fits(x,y){const t=ui.tool(),k=t[0]==='asarol'?(this.M.grid&&st.diggable(x,y)?'dig':null):t[0]==='itak'&&this.pull&&this.M.grid&&st.pullable(x,y)?'pull':this.kind(x,y);return t[3].includes(k)?k:null;}
 // a finger is wider than a tile: a near miss goes to the closest tile this tool works on. Digging is exact
 near(t){
  if(!this.M.grid||ui.tool()[0]==='asarol')return null;let best=null,bd=st.S.grid[t.x+','+t.y]?12:19;
  for(let y=t.y-1;y<t.y+3;y++)for(let x=t.x-1;x<t.x+2;x++){const k=this.fits(x,y);if(!k||k==='lift'||k==='pull')continue;const d=Math.hypot(x*16+8-t.wx,y*16+7-t.wy);if(d<bd){bd=d;best={x,y,kind:k};}}
  return best;}
 job(q){this.sw='job';if(q.kind==='plant'&&!ui.seedReady())this.wantSeed(q);else{this.add_(q);sfx('tap');}}
 down(e){
  if(this.lipatan)return this.lipatDown(e);if(!this.live||ui.busy()||this.fade||this.nap||this.upoan||this.putolan||this.tabasan)return;if(performance.now()-(this.woke||-1e9)<400){this.hold=false;return;}this.sw=null;const t=this.saPana(this.aim(e)),{x,y}=t;this.hold=true;this.last=x+','+y;this.q=this.q.filter(q=>q.kind);if(this.cur&&!this.cur.kind)this.cur=null;
  if(this.mode==='plow'){this.row=this.rowAt(t);return;}
  if(st.visiting())return this.tanaw(t);
  {const dy=this.dyipTap(t);if(dy){this.hold=false;this.stop();this.q=[{spot:dy.id,who:dy.who,x:dy.at[0],y:dy.at[1]}];return;}}
  if(this.map==='farm'&&ui.punlaPili()&&!this.sakayan){this.hold=false;const k='punla_'+ui.punlaPili();st.S.palPili=k;if(this.multoPuwede(k)){this.multoSimula(k);this.multoGalaw(t);return;}return this.lagay(t,true);}
  if(this.map==='farm'&&ui.tool()[0]==='palamuti'&&!this.sakayan){this.hold=false;const k=st.S.palPili;if(this.multoPuwede(k)&&this.palAt(t)<0&&(k.startsWith('punla_')?!st.daanDito(x,y)&&st.lupa(x,y):st.lapagan(x,y)||MAPS.farm.field(x,y))){this.multoSimula(k);this.multoGalaw(t);return;}return this.lagay(t);}
  const tr=this.M.trees.find(([n,a,b])=>FRUIT[n]&&Math.abs(a*16+8-t.wx)<15&&t.wy<b*16+16&&t.wy>b*16-34),sk=this.sakayan,pet=this.pets.find(q=>!(sk&&q.k==='kal')&&Math.hypot(q.x-t.wx,q.y-(q.k==='kal'?14:7)-t.wy)<(q.k==='kal'?20:q.k==='hen'?12:15)&&!(q.k==='kal'&&tr&&tr[0]!=='puno'&&tr[1]===x&&y<=tr[2])&&!(q.k==='aso'&&this.spotFor(t))),hand=!this.M.grid||ui.tool()[0]==='kamay',k=sk?null:this.fits(x,y),sp=this.spotFor(t),nb=k||sk?null:this.near(t);
  const putol=!k&&!sk&&this.map==='farm'&&ui.tool()[0]==='itak'?this.M.trees.find(([n,a,b])=>Math.abs(a*16+8-t.wx)<10&&t.wy<b*16+16&&t.wy>b*16-26):null;
  const kid=k?null:this.kids.find(q=>q.on&&Math.abs(q.x-t.wx)<11&&t.wy<q.y+4&&t.wy>q.y-32),pal=hand&&this.map==='farm'?this.palAt(t):-1;
  if(this.M.gubat&&this.tapGubat(t)){}
  else if(this.map==='dagat'&&this.tapDagat(t)){}
  else if(k)this.job({x,y,kind:k});
  else if(this.map==='farm'&&this.tapLola(t)){}
  else if(this.map==='farm'&&this.tapLigaw(t)){}
  else if(kid){this.stop();this.q=[{kid:kid.id,x:Math.floor(kid.x/16),y:Math.floor((kid.y-4)/16)}];}
  else if(this.M.grid&&ui.tool()[0]==='asarol'&&st.fillable(x,y)){if(this.dug!==x+','+y||this.T-this.dugT>1.5)this.job({x,y,kind:'fill'});} // a double tap never undoes the hole you just dug
  else if(pet&&hand){this.stop();pet.vx=pet.vy=0;pet.t=5;if(PASTOL(pet.k))pet.gala=null;this.q=[{pet}];}
  else if(sp&&!(sp.lupa&&(nb||(tr&&hand)||putol||pal>=0))){this.stop();this.q=[sp.walk?{walk:1,x:sp.walk[0],y:sp.walk[1],px:t.wx,py:t.wy}:{spot:sp.id,who:sp.who,x:sp.at[0],y:sp.at[1]}];}
  else if(nb)this.job(nb);
  // pulling out a plant asks once, then works on every plant until you change tools
  else if(putol){this.hold=false;this.stop();ui.putolPuno(...putol);}
  else if(!k&&this.map==='farm'&&!st.visiting()&&ui.tool()[0]==='itak'&&st.maySiit(x,y)){this.hold=false;this.stop();ui.tabasSiit(x,y);}
  else if(this.M.grid&&ui.tool()[0]==='itak'&&st.pullable(x,y)){this.hold=false;ui.bunot(x,y);}
  else if(tr&&hand){this.stop();this.q=[{tree:tr[0],x:tr[1],y:tr[2]}];}
  else if(!hand&&[this.cur,...this.q].some(z=>z&&z.kind&&Math.hypot(z.x*16+8-t.wx,z.y*16+8-t.wy)<36))return; // a miss while working does not call the work off
  else if(pal>=0&&!sk){this.stop();if(GAMIT_NG[st.S.palamuti[pal][0]])return ui.palGamit(pal);sfx('tap');const q=PALAMUTI[st.S.palamuti[pal][0]];return ui.toast(q.n+' ('+q.e+'). '+(q.d||'It is just for looks.'));}
  else{if(this.M.grid&&!sk){const o=this.kind(x,y);if(o)ui.wrongTool(o);}else if(sk&&/pick|egg/.test(this.kind(x,y))&&this.sabi!==x+','+y){this.sabi=x+','+y;ui.toast('Tap Baba to get off, then pick it.');}if(!hand)this.sw='job';this.walk(t);}
 }
 // ---- visiting a friend: look around, but change nothing
 tanaw(t){
  this.stop();const pet=this.pets.find(q=>Math.hypot(q.x-t.wx,q.y-(q.k==='kal'?14:7)-t.wy)<(q.k==='kal'?20:q.k==='hen'?12:15)),sp=this.dyipTap(t)||this.spotAt(t.x,t.y);
  if(Math.abs(t.wx-kaibigan()[0])<15&&t.wy>kaibigan()[1]-36&&t.wy<kaibigan()[1]+6)this.q=[{tingin:'kaibigan',x:14,y:21}];else if(pet)this.q=[{pet}];
  else if(sp&&(sp.id==='door'||sp.id==='sakay'))this.q=[{tingin:sp.id,x:sp.at[0],y:sp.at[1]}];else if(st.S.grid[t.x+','+t.y]?.k)this.q=[{tingin:'tanim',x:t.x,y:t.y}];else this.walk(t);}
 tingin(q){
  const f=st.visiting();if(q.pet){const z=q.pet,n=z.k==='kal'?f.bond:f.pets[z.id]?.b||0;this.face(z.x,z.y);z.love=1.3;z.t=1.6;z.vx=z.vy=0;sfx('pet');return ui.toast(st.petName(z.id)+': '+n+' of 10 hearts with '+f.name+'.',z);}
  this.face(q.x*16+8,q.y*16+11);if(q.tingin==='sakay')return ui.uwi();sfx('tap');
  if(q.tingin==='kaibigan'){this.hi=((this.hi||0)+1)%HELLO.length;return ui.toast(f.name+': '+HELLO[this.hi]);}
  if(q.tingin==='door')return ui.toast(f.name+'’s house. '+f.dishes+(f.dishes===1?' dish':' dishes')+' cooked'+(f.ribbons?', '+f.ribbons+(f.ribbons>1?' fiesta ribbons':' fiesta ribbon'):'')+'.');
  const o=st.S.grid[q.x+','+q.y];ui.toast(st.info(o.k).name+(st.ripe(o)?', ripe. ':', still growing. ')+'Only '+f.name+' can pick it.');}
 // ---- plowing from her back: touch the field to see the row, slide to move it, let go and she takes you there and plows
 plowMode(on){const was=this.mode;this.mode=on?'plow':null;this.row=this.best=null;this.stop();this.pend=[];if(on){const p=this.p;this.best=st.rowBest(p.x/16,p.y/16);}ui.hud();ui.hint(on?'Touch the field to see the row. Let go to plow.':'',()=>this.plowMode(false),on&&this.best?['She picks',()=>this.pickRow(this.best.l,this.best.y)]:null);}
 rowAt(t){return st.rowNear(t.wx/16,t.wy/16,this.p.x/16)||{no:1,x:t.x,y:t.y,t};}
 pickRow(l,y){this.plowMode(false);sfx('tap');this.q=[{plow:l,x:l[0],y}];}
 startPlow(q){const l=q.plow,kal=this.kal,m=st.plowNote();if(!kal||!this.sakayan||m||!l.every(x=>st.furrow(x,q.y).length)||!st.startRow())return ui.toast(m||'Something is in the way now.');const d=l.length>1?Math.sign(l[1]-l[0]):1;this.act={p:'',t:0,d:1e9,plow:{l,y:q.y,d,kal,go:false,i:0}};this.after();}
 plowStep(dt){
  const a=this.act.plow,{kal,d,l}=a,p=this.p,Y=a.y*16+12,x0=l[0]*16+8,x1=l[l.length-1]*16+8,pa=(x,s)=>{const dx=x-p.x,dy=Y-p.y,m=Math.hypot(dx,dy),n=Math.min(m,s*dt);if(m>.01){p.x+=dx/m*n;p.y+=dy/m*n;}return m-n<.5;};p.mv=true;p.d=d>0?'r':'l';
  if(!a.go){if(pa(x0,90))a.go=true;}
  else if(a.i<l.length){p.x+=d*46*dt;
   while(a.i<l.length&&(p.x-d*30-(l[a.i]*16+8))*d>=0){const x=l[a.i++];if(st.turn(x,a.y)){this.tile(x,a.y);sfx('dig');for(let j=0;j<7;j++)this.parts.push({x:x*16+8,y:Y-2,vx:(Math.random()-.5)*60,vy:-Math.random()*40-12,l:.5,c:j%2?'#a86f42':'#7a4c2a'});}}}
  // her front feet may be past a rock now: step back onto open ground
  else if(this.free(p.x,p.y)||pa(x1,70)){this.act=null;const n=st.rowsLeft();ui.toast(n>0?'Salamat, '+(st.named('kal')?st.petName('kal'):'kalabaw')+'! '+n+(n>1?' rows':' row')+' left today.':'Salamat! No more plowing today, but she can still carry you.');this.after();if(n>0&&!st.plowNote())this.plowMode(true);}
  kal.x=p.x;kal.y=p.y;kal.f=d>0;}
 // soil was chosen but no seed yet: mark it and ask. Nothing is planted until a seed is picked.
 wantSeed(q){if(!this.pend.some(z=>z.x===q.x&&z.y===q.y))this.pend.push({x:q.x,y:q.y});sfx('tap');if(!ui.askSeed())this.pend=[];}
 plantPend(){const l=this.pend;this.pend=[];for(const q of l)this.add_({x:q.x,y:q.y,kind:'plant'});}
 walk(t){this.cur=null;this.q=[{walk:1,x:t.x,y:t.y,px:t.wx,py:t.wy}];}
 drag(e){
  if(!this.hold||!e.isDown||this.fade||ui.busy())return;const t=this.aim(e),k=t.x+','+t.y;if(this.mode==='plow'){if(this.row)this.row=this.rowAt(t);return;}if(k===this.last)return;this.last=k;
  // one touch, one tile, so a wide finger never works on the tile next door. Swiping is a choice in the menu
  if(this.sw){if(!st.S.swipe)return;const kind=this.fits(t.x,t.y);if(!kind||kind==='lift')return;if(this.cur?.walk){this.cur=null;this.q=[];}if(kind==='plant'&&!ui.seedReady())this.wantSeed(t);else this.add_({x:t.x,y:t.y,kind});}
  else if(!this.cur||this.cur.walk)this.walk(t);
 }
 // version 159: every tile your body touches (the four corners free() checks). Nothing solid may go on any of them, or you could not walk away
 tapak(){const p=this.p;return[[-5,-6],[4,-6],[-5,-1],[4,-1]].map(([a,b])=>Math.floor((p.x+a)/16)+','+Math.floor((p.y+b)/16));}
 front(){ // keyboard: use whatever is in front of the farmer
  if(this.act||this.fade||st.visiting())return;if(this.sakayan){if(this.sakayan.up<1)return;if(this.mode!=='plow')return this.bumaba();const r=st.rowNear(this.p.x/16,(this.p.y-4)/16,this.p.x/16);return r?this.pickRow(r.l,r.y):ui.toast('Ride to open grass first.');}if(this.map==='dagat'&&this.tapDagat({wx:this.p.x,wy:this.p.y}))return;const p=this.p,d=DIR[p.d],x=Math.floor(p.x/16)+d[0],y=Math.floor((p.y-4)/16)+d[1];this.stop();
  const pet=this.pets.find(q=>Math.hypot(q.x-(x*16+8),q.y-(y*16+10))<(q.k==='kal'?24:13)),k=this.kind(x,y),sp=this.dyipTap({wx:x*16+8,wy:y*16+8})||this.spotAt(x,y),tr=this.M.trees.find(q=>q[1]===x&&q[2]===y&&FRUIT[q[0]]);
  const bg=this.M.gubat&&this.bagay?this.M.nasa.get(x+','+y):undefined,lw=this.ligaw.find(q=>q.x===x&&q.y===y);if(bg!==undefined&&this.bagay[bg])this.arrive({bagay:bg,x,y});else if(lw)this.arrive({hayop:lw.id,x,y});else if(k==='plant'&&!ui.seedReady())this.wantSeed({x,y});else if(k)this.arrive({x,y,kind:k});else if(pet)this.arrive({pet});else if(sp&&!sp.walk)this.arrive({spot:sp.id,who:sp.who,x:sp.at[0],y:sp.at[1]});else if(tr)this.arrive({tree:tr[0],x,y});else if(this.M.grid&&st.diggable(x,y))this.arrive({x,y,kind:'dig'});
 }
 // ---- walking
 // like st.solid, but the jeep stop is open ground while the jeep is away
 // version 162: who and what is drawn is what blocks you. The guests of a festival do; Totoy and Nene, and the jeep's sign, only while you see them
 taoDito(map){
  if(map==='bayan')return new Set(st.flores()?['10,17','11,17','13,17','9,17','10,19','14,19','15,18']:st.bagongAraw()?['10,18','11,18','12,18','13,18','9,16','9,18','15,18','17,18']:[]);
  if(map!=='farm'||!st.mayMesa())return new Set();const l=[[250,350],[272,350],[295,350],...(st.bagongAraw()?[[219,366],[326,362]]:[])].map(([x,y])=>dito('T',x,y)).map(([x,y])=>(x>>4)+','+((y-1)>>4));return new Set(st.maiiwan(l)?l:[]);}
 wala(map,k){if(map==='bayan'){const id={'6,15':'totoy','7,15':'nene'}[k];return!!id&&!(this.sila?this.sila[id]?.visible:st.maySama()&&!st.natitiraBuwan(id));}
  if(map!=='farm'||!tagoTanda())return false;const[x,y]=dito('J',408,366);return k===(x>>4)+','+(y>>4);}
 sarado(map,x,y){const k=x+','+y;if(this.tao?.has(k))return true;return st.solid(map,x,y)&&!this.wala(map,k)&&!(map==='farm'&&!st.dyipDito()&&MAPS.farm.paradahan?.has(x+','+y));}
 free(x,y){for(const[a,b]of[[-5,-6],[4,-6],[-5,-1],[4,-1]])if(this.sarado(this.map,Math.floor((x+a)/16),Math.floor((y+b)/16)))return false;return true;}
 clearTo(t){const p=this.p,dx=t[0]-p.x,dy=t[1]-p.y,n=Math.ceil(Math.hypot(dx,dy)/3);for(let i=1;i<=n;i++)if(!this.free(p.x+dx*i/n,p.y+dy*i/n))return false;return true;}
 // version 96: cutting down a tree. You walk beside it, swing the itak three times while the tree shakes, then it falls over and fades
 // clearing a bush: walk beside it, two swings, leaves fly, it shrinks away
 // version 160: the itak swings only when you got there. It waits for the whole walk; if the way is closed, nothing falls and no lakas is used
 malayo(X,Y){if(Math.hypot(X-this.p.x,Y-this.p.y)<=40)return false;this.tabasan=this.putolan=null;this.stop();sfx('no');ui.toast('You cannot reach that yet. Clear a way first.');return true;}
 tabasAnim(x,y,then){const im=this.siitImg?.[x+','+y];if(!im)return then();const p=this.p,l=[[x-1,y],[x+1,y],[x,y+1],[x,y-1]].filter(([a,b])=>!st.solid('farm',a,b)).sort((a,b)=>Math.hypot(a[0]*16+8-p.x,a[1]*16+8-p.y)-Math.hypot(b[0]*16+8-p.x,b[1]*16+8-p.y))[0];
  this.stop();this.hold=false;this.tabasan={im,X:x*16+8,Y:y*16+8,t:0,n:0,wait:l?15:0,then};if(l&&Math.hypot(l[0]*16+8-p.x,l[1]*16+8-p.y)>10)this.walk({x:l[0],y:l[1],wx:l[0]*16+8,wy:l[1]*16+8});else this.tabasan.wait=0;}
 tabasStep(dt){const a=this.tabasan;if(!a)return;this.keys=[];const p=this.p,dahon=n=>{for(let j=0;j<n;j++)this.parts.push({x:a.X+(Math.random()-.5)*10,y:a.Y,vx:(Math.random()-.5)*90,vy:-Math.random()*60-15,l:.55,c:['#2f6e2f','#3f8a3a','#5aa84a','#b9ee62'][j%4]});};
  if(a.wait>0){a.wait-=dt;if(a.wait>0&&(this.cur||this.q.length))return;a.wait=0;this.stop();}
  if(!a.f){if(this.malayo(a.X,a.Y))return;a.f=1;this.face(a.X,Math.abs(a.X-p.x)>6?p.y:a.Y);}a.t+=dt;a.j=Math.max(0,(a.j||0)-dt);
  if(a.n<2&&a.t>=a.n*.45){a.n++;sfx('chop');this.act={p:'work',t:0,d:.4,kind:'chop',hit:()=>{a.j=.2;dahon(8);}};}
  const f=(a.t-.85)/.3;
  if(f<=0)a.im.setAngle(a.j>0?Math.sin(a.j*60)*8:0);else{if(!a.down){a.down=1;sfx('dig');dahon(14);}a.im.setAngle(0).setScale(Math.max(0,1-f)).setAlpha(Math.max(0,1-f));if(f>=1){this.tabasan=null;a.then();}}}
 putolAnim(x,y,then){const im=this.treeImg[x+','+y];if(!im)return then();const X=x*16+8,p=this.p,l=[[x-1,y],[x+1,y],[x,y+1]].filter(([a,b])=>!st.solid('farm',a,b)).sort((a,b)=>Math.hypot(a[0]*16+8-p.x,a[1]*16+8-p.y)-Math.hypot(b[0]*16+8-p.x,b[1]*16+8-p.y))[0];
  this.stop();this.hold=false;this.putolan={im,X,Y:y*16+10,ty:y*16+8,t:0,n:0,j:0,wait:l?15:0,then};if(l&&Math.hypot(l[0]*16+8-p.x,l[1]*16+8-p.y)>10)this.walk({x:l[0],y:l[1],wx:l[0]*16+8,wy:l[1]*16+8});else this.putolan.wait=0;}
 putolStep(dt){const a=this.putolan;if(!a)return;this.keys=[];const im=a.im,p=this.p;
  if(a.wait>0){a.wait-=dt;if(a.wait>0&&(this.cur||this.q.length))return;a.wait=0;this.stop();this.face(a.X,Math.abs(a.X-p.x)>6?p.y:a.ty);a.dir=p.x<=a.X?1:-1;}
  if(!a.t&&this.malayo(a.X,a.ty))return;if(!a.dir){this.face(a.X,a.ty);a.dir=p.x<=a.X?1:-1;}a.t+=dt;a.j=Math.max(0,a.j-dt);
  if(a.n<3&&a.t>=a.n*.5){a.n++;sfx('chop');this.act={p:'work',t:0,d:.42,kind:'chop',hit:()=>{a.j=.22;this.shake=.1;for(let j=0;j<7;j++)this.parts.push({x:a.X-a.dir*5,y:a.Y,vx:-a.dir*Math.random()*50+(Math.random()-.5)*30,vy:-Math.random()*45-10,l:.5,c:['#a86f42','#d9a066','#7a4c2a'][j%3]});}};}
  const f=(a.t-1.5)/.55;
  if(f<=0)im.setAngle(a.j>0?Math.sin(a.j*55)*3*a.dir:0);else if(f<1)im.setAngle(a.dir*88*f*f);
  else{if(!a.down){a.down=1;sfx('break');this.shake=.2;for(let j=0;j<16;j++)this.parts.push({x:a.X+a.dir*(14+Math.random()*26),y:a.Y-4,vx:(Math.random()-.5)*70,vy:-Math.random()*50-10,l:.6,c:['#74c653','#3c9440','#b9ee62','#a86f42'][j%4]});}
   im.setAngle(a.dir*88).setAlpha(Math.max(0,1-(a.t-2.05)/.2));if(a.t>=2.3){this.putolan=null;a.then();}}}
 face(x,y){const dx=x-this.p.x,dy=y-this.p.y;this.p.d=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');}
 plan(q){
  const p=this.p,sx=Math.floor(p.x/16),sy=Math.floor((p.y-4)/16),tx=q.pet?Math.floor(q.pet.x/16):q.x,ty=q.pet?Math.floor((q.pet.y-4)/16):q.y,hot=!q.walk&&!q.pet&&!q.plow,from={[sx+','+sy]:null},Q=[[sx,sy]];let best=null,bd=1e9;
  for(let i=0;i<Q.length;i++){const[x,y]=Q[i],d=Math.abs(x-tx)+Math.abs(y-ty);if(hot?d===1&&!(this.M.town&&(ty>(this.map==='bayan'?23:20)?y<ty&&ty<(this.map==='bayan'?40:35):q.who&&y!==ty)):d<bd){best=[x,y];bd=d;if(hot||!d)break;}for(const[a,b]of[[0,1],[1,0],[-1,0],[0,-1]]){const n=(x+a)+','+(y+b);if(!(n in from)&&!this.sarado(this.map,x+a,y+b)){from[n]=x+','+y;Q.push([x+a,y+b]);}}}
  if(!best)return null;const out=[];let k=best.join();while(k){const[x,y]=k.split(',').map(Number);out.unshift([x*16+8,y*16+11]);k=from[k];}return out;
 }
 arrive(q){
  if(st.visiting()&&!q.walk)return this.tingin(q);if(this.sakayan&&!q.walk&&!q.plow)this.bumaba(true);
  if(q.pet){const z=q.pet;this.face(z.x,z.y);z.love=1.3;z.t=1.6;z.vx=z.vy=0;sfx('pet');if(z.k!=='kal'){const r=st.stroke(z.id),nm=st.petName(z.id);if(st.handaAni(z.id)){this.ani(z,r);this.after();return;}if(z.k==='hen')st.S.love++;if(z.k==='aso')ui.asoUsap(r);else if(!r)ui.hayop(z.id);else ui.abot(nm+': '+r.b+' of 10 hearts.'+(r.en?' What a warm lap.':''),{puso:{[z.id]:r.gain},lakas:r.en},z);}else{const r=st.petKal();if(r.item)this.lift(r.item,()=>ui.kuha(r.item,1));if(r.first)ui.toast(r.ready?'She trusts you now! Tap her again to ride her.':st.S.bond>=10?'She leans her big head on you.':st.petName('kal')+': '+st.S.bond+' of 10 hearts. Tap her again to feed her.',z);else if(!r.item)ui.kalabaw();}this.after();return;}
  if(q.bagay!=null||q.hayop)return this.dating(q);if(q.kabibe!=null)return this.pulotKabibe(q.kabibe);if(q.walk)return;if(q.kid){const z=this.kids.find(a=>a.id===q.kid);if(z)this.face(z.x,z.y);return ui.katulong();}if(q.plow)return this.startPlow(q);this.face(q.x*16+8,q.y*16+11);
  if(q.spot)return this.spot(q.spot,q.who);
  if(q.tree){if(!st.treeReady(q.tree,q.x,q.y)){ui.toast(st.bataPa(q.x,q.y)?'This tree is still young. It bears fruit in a few days.':q.tree==='mangga'&&st.S.season!==1?'Mangga ripens in Marso, Abril and Mayo.':'You already shook this tree today.');return;}const im=this.treeImg[q.x+','+q.y];this.tweens.add({targets:im,angle:{from:-3,to:3},duration:70,yoyo:true,repeat:2,onComplete:()=>im.setAngle(0)});sfx('cut');
   this.lift(FRUIT[q.tree],()=>{const r=st.shake(q.tree,q.x,q.y);im.setTexture(this.tex(A.tree(q.tree,false)));ui.kuha(r.item,r.n);});return;}
  this.work(q);
 }
 // the tindahan: its picture shows what is on the shelf and the tin. Buyers come at their hours, wherever you are
 tindaPic(){const t=st.S.tinda;if(st.visiting())return G.TINDAHAN(st.S.dalaw.tinda||[],false,false);return G.TINDAHAN(t.slot.map(q=>q?st.info(q[0]).dish:''),t.tin>0,st.lolaTinda());}
 tindaAyos(){if(this.tnd&&this.map==='farm'&&st.S.tinda?.b>1)this.tnd.setTexture(this.tex(this.tindaPic()));}
 tindaTick(){const b=st.tindaBenta();kainan.benta();
  // Lola goes out to the window and comes back in: the picture at the window and in the house follow her
  const l=st.lolaTinda();if(this.map==='house'&&l!==this.lolaLabas&&!this.act&&!this.fade&&!ui.busy()){const p=this.p;this.enter('house',p.x,p.y,p.d);}else if(!b.length)this.tindaAyos();
  if(!b.length)return;this.tindaAyos();const q=b[b.length-1];sfx('coin');ui.toast('Lola sold '+q.name+' to '+q.who+'. +'+'₱'+q.p+' in the tin.');if(this.map==='farm'){const T=st.tindaAt();this.kislap([T.x*16+16,T.y*16+8]);}this.save();}
 // version 152: a building with no inside yet still opens as before, and says the inside is being fixed
 spot(id,who){this.spotBukas(id,who);if(!who&&st.inaayos(id)&&!st.visiting())ui.inaayos();}
 spotBukas(id,who){
  const S=st.S;if(who==='kai'&&!st.gisingSiKai())return ui.toast('Kai went home for the night.');if(who)return st.guestsHere()&&S.guest.includes(who)&&who!=='dong'?ui.toast(FOLK[who].n+' is at your house for hapunan.'):ui.tao(who);if(id==='dagat')return this.saDagat();if(id==='pasukan'){this.martsa=st.today();return this.go('klase',104,134,'u');}if(this.map==='klase')return ui.lugar(id);if(this.map==='bayan')return ui.lugar(id);if(this.map==='dagat')return this.dagatSpot(id);if(id==='sakay')return ui.sakay();if(id==='gubat')return this.pasok();if(id==='uwi')return this.uwiBukid();if(id==='kweba')return ui.toast('Madilim. It is dark in there. You hear small wings.');
  if(id.startsWith('lote'))return ui.lote(+id.slice(4));if(id.startsWith('lawa'))return ui.palaisdaan(10+ +id.slice(4));
  if(id==='door')return this.go('house',...bahayLaki(st.S.gawa>3).start,'u');
  if(id==='tinda')return st.visiting()?ui.toast((S.name||'Your friend')+' sells cooked food from this window. Lola minds the tindahan.'):ui.tindahan();
  if(id==='bed')return ui.tulog(()=>{if(!st.bisperas()||st.talonNa())return this.sleep(false);st.S.min=Math.max(st.S.min,HATING);ui.medyaNoche(()=>this.sleep(false));});if(id==='hagdan')return this.go('taas',...MAPS.taas.start,'d');if(id==='baba')return this.go('house',120,74,'d');
  if(id==='kalendaryo')return ui.kalendaryo();if(id==='baul')return ui.baul();if(id==='larawan')return ui.baul('','larawan');if(id==='kusina')return ui.kitchen();if(id==='banga')return ui.mgaBanga();
  if(id==='balon'){sfx('water');return ui.toast('Cold, clean water. Watering plants takes no lakas now.');}
  if(id==='duyan')return ui.duyan();if(id==='lusong'){const m=st.canTrain();return m?ui.toast(m):ui.train();}if(id==='mesa')return ui.mesa();
  if(id==='aparador')return ui.aparador();if(id==='kalan')return ui.kitchen();if(id==='store')return ui.visit();if(id==='crate')return ui.crate();if(id==='table')return st.bagongTaon()&&!st.talonNa()?ui.medyaNoche(null,true):st.isFiesta()?ui.fiesta():ui.say('Manigong Bagong Taon, apo! Happy New Year. The table is full of round fruits.','lola');if(id==='board')return ui.board();
  if(id==='coop'){ui.toast(st.feedHens());sfx('pet');return this.after();}
  if(id==='poso'){if(S.rest)return ui.toast('You already cooled off today.');if(Math.round(S.en)>=S.max)return ui.toast('You are already full of lakas.');S.rest=true;const lakas=st.dagLakas(20);sfx('water');ui.abot('Cold water from the poso.',{lakas});return this.after();}
  if(id==='sign')return ui.sakay();
  if(id==='lola')return st.lolaTinda()?ui.toast('Nasa tindahan si Lola. She is minding the store: tap the window store.'):ui.lola();
 }
 // the jars changed; and a burst of light where something new stands
 hilera(){if(this.map==='farm'&&this.jars)this.jars.setTexture(this.tex(G.SALANSAN(st.S.banga)));}
 kislap([x,y]){for(let i=0;i<28;i++){const a=i*.45;this.parts.push({x,y,vx:Math.cos(a)*(50+i*2),vy:Math.sin(a)*50-50,l:1.2,c:i%2?'#ffd257':'#fffdf5'});}}
 // version 125: milk the goat or cut the sheep's wool, with one tap of the hand like the kalabaw's milk. r = the heart she just gave you, if any
 ani(z,r){const lana=z.k==='tupa',h=st.handaAni(z.id),nm=st.petName(z.id);if(lana){sfx('cut');for(let j=0;j<14;j++)this.parts.push({x:z.x+Math.random()*16-8,y:z.y-12,vx:(Math.random()-.5)*70,vy:-Math.random()*45-10,l:.6,c:j%2?'#fffaf0':'#e3d8c0'});}
  this.lift(h.k,()=>{const a=st.aniin(z.id);if(!a)return;ui.kuha(a.k,a.n);const bago=st.learn([lana?'gupitan':'gatasan',a.k]);ui.abot(lana?'Ginupitan mo si '+nm+'! You cut her wool.':'Ginatasan mo si '+nm+'! You milked her.',{puso:r?{[z.id]:r.gain}:{},gamit:{[a.k]:a.n},iba:bago.map(k=>['aklat','+1 word: '+W[k][0]+' = '+W[k][1]])},z);this.after();});}
 lift(item,hit){sfx('pick');this.act={p:'lift',t:0,d:.85,item,hit};}
 work(q){
  const{x,y,kind}=q;if(!st.fits(kind,x,y))return;if(kind==='lift'&&!q.ok){this.stop();return ui.patubig(x,y);}
  const done=()=>{const r=st.act(kind,x,y);if(!r.ok){if(r.msg){ui.toast(r.msg);this.stop();sfx('no');}if(r.tray)ui.hud();return;}
   if(r.gold){sfx('goal');ui.abot('Old coins in the soil!',{piso:r.gold});}if(r.back)ui.kuha(r.back,1);if(r.item)ui.kuha(r.item,r.n||1);
   const X=x*16+8,Y=y*16+10,puff=(c,n,v=40)=>{for(let j=0;j<n;j++)this.parts.push({x:X,y:Y,vx:(Math.random()-.5)*v*1.6,vy:-Math.random()*v-12,l:.5,c:c[j%c.length]});};
   if(r.wet!=null){puff(['#8fdcf2','#4fb3d6'],14,60);sfx('water');ui.toast(r.wet?'Patubig is on. '+r.wet+(r.wet>1?' tiles are':' tile is')+' wet now, and every morning.':'Patubig is on. Dig and plant on the 8 tiles around it.');}if(kind==='dig'){this.dug=x+','+y;this.dugT=this.T;}if(kind==='fill'){puff(['#86cf5a','#6dbb49','#a86f42'],8);ui.toast('Covered. Grass grows here again.');}if(kind==='pull'){puff(['#74c653','#3c9440','#a86f42'],9);}if(kind==='cut')puff(['#74c653','#3c9440','#b9ee62'],9);if(kind==='dig')puff(['#a86f42','#7a4c2a'],8);if(kind==='chop')puff(['#e0b478','#8a5a35'],r.broke?14:7,r.broke?60:40);if(kind==='break')puff(['#e4e8ea','#8a8f98'],r.broke?14:7,r.broke?60:40);if(kind==='water')puff(['#7fd0ee','#bfe9f7'],10,26);if(kind==='plant')puff(['#f2e3bd'],5,20);
   if(kind==='chop'||kind==='break'){this.shake=.12;if(!r.broke)this.q.unshift(q);}
   this.tile(x,y);this.after();};
  if(['pick','egg','lift'].includes(kind)){const o=st.S.grid[x+','+y];return this.lift(kind==='pick'?o.k:kind==='egg'?'itlog':'patubig',done);}
  if(kind==='plant'&&!ui.seedReady()){const l=[q,...this.q.filter(z=>z.kind==='plant')];this.q=this.q.filter(z=>z.kind!=='plant');this.pend=l.map(z=>({x:z.x,y:z.y}));if(!ui.askSeed())this.pend=[];return;}
  sfx(kind==='fill'?'dig':kind==='pull'?'cut':kind);this.act={p:'work',t:0,d:(kind==='water'||kind==='plant'?.46:.4)*(st.mabilis(kind)?.55:1),kind,hit:done};
 }
 // out of lakas: a warning, a second one halfway, then you faint
 pagod(m){const S=st.S;if(!st.ubos()){if(S.hilo){S.hilo=0;ui.hud();}return;}if(this.act||this.fade)return;const o=S.hilo;S.hilo+=m;
  if(!o){sfx('no');ui.toast('No lakas left. Eat something, rest in the duyan, or go to bed.');ui.hud();}else if(o<st.HILO/2&&S.hilo>=st.HILO/2){sfx('no');ui.toast('You feel dizzy. Eat or rest now, or you will faint.');}
  if(S.hilo>=st.HILO)this.himatay(0);}
 // n = wood you dropped on the way, only in the gubat
 himatay(n){this.ibalikKahoy?.();if(this.mode)this.plowMode(false);this.bumaba();this.hindiNa();this.stop();sfx('hilo');if(n)ui.ibalita({k:'nahulog',p:'kahoy',t:'You dropped '+n+' kahoy in the gubat',s:'Half of what you picked today. Everything else is safe.'},true);this.act={p:'',fall:1,t:0,d:1.9,hit:()=>{if(!st.faint())return this.sleep('hilo');this.go(...tulugan(st.S.gawa>3),'d',()=>{this.act=null;});this.fade.end=()=>{this.after();ui.nahimatay(n);};}};}
 goal(){if(this.live&&st.S.asked){const k=st.newSuit();if(k)ui.ibalita({k:'damit'+k,p:'mukha:me',t:'Bagong damit! New clothes: '+SUIT[k].n+' ('+SUIT[k].e+')',s:'Go home and tap the aparador to wear them.',g:'damit'},true);}const g=st.checkGoal();if(g){sfx('goal');ui.ibalita({k:'tapos:'+g,p:'flag',t:'Done: '+g,s:'+₱'+st.gantimpala()+(st.goalNow()||!st.mayGoal()?'':'. More from Lola tomorrow.')},true);ui.abot('Done! '+g,{piso:st.gantimpala()});return;}}
 after(){this.goal();ui.hud();this.saveT=.8;if(!this.up)this.up=st.newLevel();}
 // ---- every frame
 update(t){const dt=Math.min(.05,Math.max(0,(t-(this.t0||t))/1000));this.t0=t;const b=this.bantay||(this.bantay=bantay(this));b('step',()=>this.step(dt));b('paint',()=>this.paint());b('tago',()=>this.tago());}
 tago(){const v=this.cameras.main.worldView,a=v.x-56,b=v.y-72,c=v.right+56,d=v.bottom+72;for(const o of this.children.list){if(o.type!=='Image'||o.scrollFactorX!==1)continue;const w=o.displayWidth,h=o.displayHeight,x=o.x-w*o.originX,y=o.y-h*o.originY;if(x+w<a||x>c||y+h<b||y>d)o.renderFlags|=16;else o.renderFlags&=-17;}}
 step(dt){
  const S=st.S,p=this.p;p.mv=false;this.T+=dt;this.dt=dt;this.shake=Math.max(0,(this.shake||0)-dt);this.putolStep(dt);this.tabasStep(dt);
  if(this.fade){const f=this.fade;f.t+=dt;if(f.mid&&f.t>.38){const m=f.mid;f.mid=null;m();}if(f.t>.85){this.fade=null;f.end&&f.end();}}
  this.rest(dt);if(this.nap)this.napStep(dt);if(this.upoan)this.upoStep(dt);const busy=ui.busy()||!this.live||!!this.nap||!!this.upoan;if(busy)this.keys=[];
  if(this.act&&this.act.plow)this.plowStep(dt);
  else if(this.act){const a=this.act;a.t+=dt;if(a.hit&&a.t>a.d*.5){const h=a.hit;a.hit=null;h();}if(a.t>=a.d)this.act=null;}
  else if(!this.fade&&!busy&&!(this.sakayan&&this.sakayan.up<1)){
   let vx=0,vy=0,lim=99,run=this.run;for(const k of this.keys){vx+=DIR[k][0];vy+=DIR[k][1];}
   if(this.keys.length){this.q=[];this.cur=null;p.d=this.keys[this.keys.length-1];if(vx&&vy){vx*=.72;vy*=.72;}}
   else{
    if(!this.cur&&this.q.length){const q=this.q.shift();if(!q.kind||st.fits(q.kind,q.x,q.y)){const a=this.plan(q);if(a){this.cur=q;this.path=a;this.st=0;}else if(!q.walk)ui.toast('You cannot reach that yet. Clear a way first.');}}
    if(this.cur){const a=this.path,q=this.cur;while(a.length>1&&this.clearTo(a[1]))a.shift();if(q.pet&&Math.hypot(q.pet.x-p.x,q.pet.y-p.y)<(q.pet.k==='kal'?26:17))a.length=0;
     if(a.length){const dx=a[0][0]-p.x,dy=a[0][1]-p.y,m=Math.hypot(dx,dy);if(m<1)a.shift();else{vx=dx/m;vy=dy/m;lim=m;run=a.length>3||m>56;this.face(a[0][0],a[0][1]);}}
     if(!a.length){this.cur=null;vx=vy=0;this.arrive(q);}}
   }
   if(vx||vy){const s=Math.min(lim,(this.sakayan?(run?165:118):st.ubos()?38:run?122:82)*(this.map==='farm'&&!this.sakayan?st.bilis(Math.floor(p.x/16),Math.floor((p.y-4)/16)):1)*dt),ox=p.x,oy=p.y;if(this.free(p.x+vx*s,p.y))p.x+=vx*s;if(this.free(p.x,p.y+vy*s))p.y+=vy*s;const m=Math.hypot(p.x-ox,p.y-oy);if(this.cur&&m<s*.3&&(this.st+=dt)>.3)this.cur=null;p.mv=true;p.t+=dt*(st.ubos()?4:run?13:9);
    if(this.map==='farm'&&!st.visiting()&&this.keys.length&&vy<0&&m<s*.5&&Math.floor(p.x/16)===this.M.pinto[0]&&Math.floor((p.y-4)/16)===this.M.pinto[1])this.go('house',...bahayLaki(st.S.gawa>3).start,'u');
    if(this.keys.length&&!st.visiting()&&this.map!=='house'&&this.map!=='taas'&&this.map!=='klase')this.sagilid();if(this.map==='house'&&p.y>this.M.h*16-7)this.go('farm',...MAPS.farm.start,'d');if(this.map==='klase'&&p.y>153)this.go('bayan',72,142,'d');}else p.t=0;
  }
  if(!busy&&!this.fade&&!this.sit&&!st.visiting()){const o=S.min;S.min+=dt*1.8;this.pagod(dt*1.8);if((o/10|0)!==(S.min/10|0)){ui.hud();this.tindaTick();}if(!S.called&&st.guestsHere()){S.called=true;sfx('goal');ui.toast(st.sinoBisita()+(S.guest.length>1?' are':' is')+' at the house for hapunan.');if(this.map==='house')this.enter('house',p.x,p.y,p.d);}
   if(this.map==='house'&&this.live&&!this.act&&S.salubong&1){this.stop();ui.kainMuna();}else if(this.map==='house'&&this.una!==st.today()&&st.niLola()&&st.guestsHere()&&!S.served){this.una=st.today();this.stop();ui.unang();}if(S.min>=1440&&!this.act&&!this.lundag){S.min=1439;if(!st.bisperas()||st.talonNa())this.sleep(!st.bisperas()&&(this.map==='house'||this.map==='taas'?'bahay':true));else if(this.hating!==st.today()){this.hating=st.today();this.stop();ui.medyaNoche(()=>this.sleep(false));}else this.sleep(false);}}
  if(this.lundag&&(this.lundag.t-=dt)<=0){const go=this.lundag.go;this.lundag=null;go&&go();}
  if(!busy&&!this.fade&&!this.sit&&!st.visiting()&&!(this.act&&this.act.fall)){if(this.map==='gubat')this.gubatStep(dt);else if(this.map==='farm')this.bisitaStep(dt);else if(this.map==='bayan')this.pilaStep(dt);}
  if(this.live&&!this.fade&&!this.act&&!this.sit&&!this.sakayan&&(this.map==='farm'||this.map==='house')&&!ui.busy()&&st.tulongTawag())ui.tawagTulong();
  if(this.map==='farm')this.dyipStep(dt);if(this.sakayan)this.sakayStep(dt);if(this.map==='farm'){if(!this.sakayan)this.tawagStep(dt);if(this.live&&!this.fade&&!this.sit&&!ui.busy())this.bataStep(dt);this.trabaho();}
  this.gabayStep(dt,busy);
  // a new level waits until your hands are free
  if(this.up&&!busy&&!this.fade&&!this.act&&!this.cur&&!this.q.length&&!this.hold&&!this.mode&&!this.pend.length){const t=this.up;this.up=null;sfx('goal');for(let i=0;i<16;i++){const a=i*.4;this.parts.push({x:p.x,y:p.y-14,vx:Math.cos(a)*55,vy:Math.sin(a)*45-40,l:.9,c:i%2?'#ffd257':'#fffdf5'});}ui.ibalita({k:'husay'+t,p:t==='tubig'?'tubig':t,t:HUSAY[t].n+': '+ANTAS[st.antas(t)][0]+'!',s:'You got better at this. See what is new.',g:'husay:'+t});ui.ulap(HUSAY[t].n+': '+ANTAS[st.antas(t)][0]+'!');}
  // new clothes show themselves once your hands are free
  if(!busy&&!this.fade&&!this.act&&!this.up&&!this.sit&&!this.mode&&!st.visiting()&&!ui.damitBukas()){const k=st.damitLabas();if(k)ui.damitPakita(k);}
  for(const q of this.pets){q.t-=dt;q.love=Math.max(0,q.love-dt);if(q.busy||(q.k==='kal'&&this.came))continue;if(q.to){const dx=p.x+q.to[0]-q.x,dy=p.y+q.to[1]-q.y,m=Math.hypot(dx,dy),n=Math.min(m,120*dt);if(m>1){q.x+=dx/m*n;q.y+=dy/m*n;q.vx=dx||1;q.f=dx>0;}else if(q.vx){q.vx=0;q.f=q.to[0]<0;q.love=1.3;}continue;}if(q.home){const dx=q.x0-q.x,dy=q.y0-q.y,m=Math.hypot(dx,dy),n=Math.min(m,70*dt);if(m<1){q.home=false;q.vx=0;}else{q.x+=dx/m*n;q.y+=dy/m*n;q.vx=dx||1;q.f=dx>0;}continue;}if(q.k==='aso'&&this.live&&(q.love&&!q.vx||this.asoStep(q,dt)))continue;const big=q.k==='kal'||PASTOL(q.k);if(big&&this.map==='farm'&&this.gala(q,dt))continue;if(q.t<0){q.t=1+Math.random()*2;const g=Math.random()<.55;q.vx=g?(Math.random()-.5)*(big?14:34):0;q.vy=g?(Math.random()-.5)*14:0;}const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(Math.abs(nx-q.x0)<(big?26:34)&&Math.abs(ny-q.y0)<6&&!(q.k==='hen'&&this.karatula?.some(k=>saKaratula(nx,ny,[k.x,k.y])))){q.x=nx;q.y=ny;}if(q.vx)q.f=q.vx>0;}
  for(const q of this.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=170*dt;q.l-=dt;}this.parts=this.parts.filter(q=>q.l>0);
  // her steps follow the ground she covers, with dust and a soft thud from the hooves
  for(const q of this.pets)if(q.k==='kal'){const m=q.lx==null?0:Math.hypot(q.x-q.lx,q.y-q.ly),o=q.step||0;q.lx=q.x;q.ly=q.y;q.step=m>.01?o+m:0;q.fr=m>.01?(q.step/7|0)%4:0;if(m>.01&&(q.busy||this.came)&&(o/14|0)!==(q.step/14|0)){if(this.live)sfx('yapak');for(let j=0;j<3;j++)this.parts.push({x:q.x+(q.f?-14:14)+Math.random()*8-4,y:q.y,vx:(q.f?-1:1)*(8+Math.random()*22),vy:-Math.random()*26-8,l:.4,c:j%2?'#e6c88c':'#cfb27a'});}}
  if(this.saveT>0&&(this.saveT-=dt)<=0)this.save();
 }
 paint(){
  this.cam();ui.sunod();const c=this.cameras.main,cx=c.scrollX,cy=c.scrollY,W=Math.ceil(this.scale.width/view.z)+1,H=Math.ceil(this.scale.height/view.z)+1,S=st.S,p=this.p,a=this.act,u=this.under,v=this.over;u.clear();v.clear();this.toolG.clear();this.sky.clear();this.iris.clear();
  if(this.map==='farm')S.lupa.forEach((q,i)=>{if(q.k!==4)return;const[ra,rb]=loteRect(this.M,i),X0=ra*16,Y0=rb*16;if(X0>cx+W||X0+368<cx||Y0>cy+H||Y0+32<cy)return;for(const[a,b]of[[20,8],[120,22],[210,10],[300,20]])R(u,'#8fdcf2',X0+a+Math.sin(this.T+a)*3,Y0+b,6,1);
   const d=q.isda;for(let j=0;j<(d?d.n:0);j++){const a=this.T*(.22+A.N(j,i+3)*.2)+j*1.7,x=X0+184+Math.cos(a)*(150-j*9),y=Y0+16+Math.sin(a*1.3+j)*(9-j*.6),s=d.g>=3?2:1,t=Math.sin(a)<0?-1:1;R(u,'#2f6f9a',x-2*s,y,4*s,s+1);R(u,'#2f6f9a',x+t*3*s-(t<0?s:0),y-1,s,s+3);}});
  if(this.map==='farm')(st.S.lawa||[]).forEach((q,i)=>{const X0=q.x*16,Y0=q.y*16,u=this.under,d=q.isda;for(const[a,b]of[[10,8],[44,34],[26,22]])R(u,'#8fdcf2',X0+a+Math.sin(this.T+a)*3,Y0+b,6,1);
   for(let j=0;j<(d?d.n:0);j++){const a=this.T*(.22+A.N(j,i+7)*.2)+j*1.7,x=X0+32+Math.cos(a)*(22-j*1.5),y=Y0+24+Math.sin(a*1.3+j)*(15-j),s=d.g>=3?2:1,t=Math.sin(a)<0?-1:1;R(u,'#2f6f9a',x-2*s,y,4*s,s+1);R(u,'#2f6f9a',x+t*3*s-(t<0?s:0),y-1,s,s+3);}});
  if(this.map==='farm')for(const[x,y]of this.M.alon){const X=x*16,Y=y*16;if(X<cx-16||X>cx+W||Y<cy-16||Y>cy+H)continue;R(u,'#8fdcf2',X+A.N(y,x)*9,Y+2+(this.T*7+A.N(x,y)*40)%12,6,1);}
  for(const q of this.pets){const kal=q.k==='kal';q.sh.setPosition(snap(q.x),snap(q.y-1));q.img.setTexture(this.tex(kal&&this.sakayan?this.larawan(q):LOOK(q,kal?q.fr||0:q.higa&&!q.vx?2:q.vx?(this.T*(q.k==='aso'?10:6)|0)%2:0))).setPosition(snap(q.x),snap(q.y)+1).setDepth(q.y);
   if(q.love){const h=q.y-(q.k==='hen'?24:kal?42:32)-(1.3-q.love)*6;R(v,'#e5503f',q.x-3,h,3,3);R(v,'#e5503f',q.x+1,h,3,3);R(v,'#e5503f',q.x-2,h+3,5,1);R(v,'#e5503f',q.x-1,h+4,3,1);}
   // what waits on her: a drop of milk for the goat, a puff of wool for the sheep
   if(!kal&&PASTOL(q.k)&&!q.love&&st.handaAni(q.id)){const y=q.y-36+Math.round(Math.sin(this.T*4));if(q.k==='kambing'){R(v,'#ffffff',q.x-1,y+1,3,4);R(v,'#7fbfe4',q.x-1,y,3,1);}else{R(v,'#cdbf9f',q.x-3,y+1,7,4);R(v,'#fffaf0',q.x-3,y,6,4);R(v,'#fffaf0',q.x-1,y-1,3,1);}}
   if(kal&&S.milk)v.fillStyle='#fff',R(v,'#ffffff',q.x-1,q.y-40+Math.round(Math.sin(this.T*4)),3,4),R(v,'#7fbfe4',q.x-1,q.y-41+Math.round(Math.sin(this.T*4)),3,1);}
  this.shade.setPosition(snap(p.x),snap(p.y-1));
  const pose=a?a.p:'',fr=a?0:p.mv?[1,0,3,2][Math.floor(p.t)%4]:0,hop=this.lundag?-Math.round(Math.abs(Math.sin(this.lundag.t*Math.PI*2))*12):a&&a.p==='lift'?-Math.round(Math.sin(Math.min(1,a.t/.2)*Math.PI)*3):0;
  const sk=this.sakayan,taas=sk?Math.round(TAAS*sk.up+Math.sin(sk.up*Math.PI)*9)-(sk.up>=1&&p.mv&&sk.kal.fr%2?1:0):0,look=this.idle>=LOOKUP&&!this.sit&&!sk;if(this.map==='farm')this.duyan.setX(dito('K',280,0)[0]+(this.nap?Math.round(Math.sin(this.T*2.6)):0));this.me.setVisible(!this.nap&&!this.lipatan);this.shade.setVisible(!this.nap&&!sk&&!this.lipatan);
  if(look)for(let i=0;i<3;i++)if((this.T*2|0)%4>i){O(v,'#2b1a12',p.x-5+i*5,p.y-40,2,2);R(v,'#fffdf5',p.x-6+i*5,p.y-41,2,2);}
  if(this.nap||this.idle>=DIM){const [X,Y]=this.nap?dito('K',292,66):[p.x+9,p.y-30];for(let i=0;i<3;i++){const q=(this.T*.5+i/3)%1,s=2+i%2,a=X+q*12,b=Y-q*18,f=`rgba(255,253,245,${(1-q).toFixed(2)})`;R(v,f,a,b,s+2,1);R(v,f,a+s/2,b+s/2,1,1);R(v,f,a,b+s,s+2,1);}}
  this.me.setTexture(this.tex(this.upoan&&!['payong','kumot'].includes(this.upoan.k)?A.UPO(this.upoan.higa?'higa':'bangko'):this.sit&&!sk?A.SEAT(this.idle>=DIM):A.person(A.WHO.me,look?'dldr'[(this.T*1.2|0)%4]:p.d,sk?0:fr,pose))).setPosition(snap(p.x),snap(p.y)+hop-taas).setDepth(p.y+(this.upoan?.higa?8:this.upoan?.k==='bangko'||this.upoan?.k==='kumot'?6:0)+(sk?sk.up>=1&&(p.d==='u'||p.d==='d')?-.1:.1:0)).setAngle(a&&a.fall?Math.min(90,a.t*260):st.ubos()&&this.live&&!this.sit&&!sk?Math.round(Math.sin(this.T*2.4)*3):0);
  if(a&&a.fall&&a.t>.35)for(let i=0;i<3;i++){const z=this.T*4+i*2.1,X=p.x+24+Math.cos(z)*9,Y=p.y-12+Math.sin(z)*4;R(v,'#ffd257',X-1,Y,3,1);R(v,'#ffd257',X,Y-1,1,3);}
  else if(st.ubos()&&this.live&&!this.nap&&!this.sit)for(let i=0;i<2;i++){const z=(this.T*.9+i*.5)%1;R(v,'#8fdcf2',p.x+(i?8:-9),p.y-28+z*10,2,3);}
  this.held.setVisible(false).setAngle(0).setFlipX(false);
  if(a&&a.item)this.held.setVisible(true).setTexture(this.tex(A.icon(a.item))).setPosition(Math.round(p.x),Math.round(p.y)-39+hop-Math.round(Math.min(1,a.t/.18)*2)).setDepth(p.y+.2);
  else if(a&&!a.plow&&!a.fall){const d=DIR[p.d],q=a.t/a.d,g=this.toolG;g.depth(p.y+(p.d==='u'?-.1:.1));
   if(!SWING[a.kind]){this.held.setVisible(true).setTexture(this.tex(A.icon(a.kind==='plant'&&S.seed&&S.seed!=='patubig'?'s_'+S.seed:TOOL[a.kind]))).setPosition(Math.round(p.x+d[0]*13),Math.round(p.y-11+(d[1]>0?7:d[1]<0?-6:0))).setFlipX(d[0]<0).setAngle(q>.25?(d[0]<0?-20:20):0).setDepth(p.y+(p.d==='u'?-.2:.2));if(a.kind==='water'&&q>.25)for(let i=0;i<5;i++)R(g,'#8fdcf2',p.x+d[0]*(20+i)+(i-2)*2*(d[0]?0:1),p.y-9+(d[1]>0?10:0)+((a.t*60+i*5)%14),1,3);}
   else{const s=Math.max(0,Math.min(1,(q-.28)/.2)),e=s*s,up=-Math.PI/2,a0=up-(d[0]||.4)*.5,a1=d[0]>0?.35:d[1]>0?Math.PI/2:up+.9,an=d[0]<0?up+.5+e*(-Math.PI+.15):a0+(a1-a0)*e,hx=p.x+d[0]*5,hy=p.y-11,tx=hx+Math.cos(an)*15,ty=hy+Math.sin(an)*15,r=a.kind==='break'?4:3;
    L(g,'#2b1a12',hx-1,hy-1,tx-1,ty-1,4);L(g,'#b98955',hx,hy,tx,ty,2);O(g,'#2b1a12',tx,ty,r+1,r);O(g,SWING[a.kind],tx,ty,r,r-1);R(g,'#ffffff',tx-1,ty-1,2,1);if(s>0&&s<1)for(let i=1;i<5;i++){const z=an-(d[0]<0?-1:1)*i*.22;R(g,'rgba(255,255,255,.75)',hx+Math.cos(z)*18,hy+Math.sin(z)*18,2,2);}}}
  this.araroPaint();
  const bob=Math.round(Math.sin(this.T*7));this.senyas(cx,cy,W,H);
  if(this.map==='farm'){this.bataPaint(v);for(const q of this.gawaan)if(q.pukpok){R(v,'#ffd257',q.x+6,q.y-17,2,2);R(v,'#fffdf5',q.x+9,q.y-20,1,1);R(v,'#fffdf5',q.x-8,q.y-19,1,1);}for(const[k,x,y]of S.palamuti||[])if(k==='bukal')for(let i=0;i<6;i++){const a=(this.T*1.4+i/6)%1;R(v,'#d8f4ff',x*16+16+i*3,y*16-18+a*20,1,2);}}
  this.lipatPaint(u);
  // while decorating, a dot marks every tile that is free
  if(this.map==='farm'&&this.live&&!this.mode&&!st.visiting()&&!this.lipatan&&ui.tool()[0]==='asarol')for(let y=Math.max(3,cy/16|0);y<Math.min(this.M.h,(cy+H)/16+1);y++)for(let x=Math.max(0,cx/16|0);x<Math.min(this.M.w,(cx+W)/16+1);x++)if(st.diggable(x,y))R(u,'#fffdf5',x*16+7,y*16+7,2,2);
  if(this.map==='farm'&&this.live&&!this.mode&&!this.lipatan&&ui.tool()[0]==='palamuti'&&st.S.palPili)for(let y=Math.max(3,cy/16|0);y<Math.min(this.M.h,(cy+H)/16+1);y++)for(let x=Math.max(0,cx/16|0);x<Math.min(this.M.w,(cx+W)/16+1);x++)if(st.S.palPili.startsWith('punla_')?st.bakanteLupa(x,y):(['daang','batong'].includes(st.S.palPili)?st.lupa(x,y):st.lapagan(x,y))&&st.naroon(x,y)<0)R(u,'#fffdf5',x*16+7,y*16+7,2,2);
  for(const q of[this.cur,...this.q]){if(!q||q.pet)continue;if(q.walk){if(q===this.cur){const r=4+bob;O(v,'rgba(255,255,255,.5)',q.px,q.py,r+1,(r+1)/2|0);O(v,'rgba(255,255,255,.9)',q.px,q.py,2,1);}continue;}if(q.plow){const a=Math.min(...q.plow)*16,b=Math.max(...q.plow)*16+16,y=q.y*16;R(v,'#ffd257',a,y,b-a,1);R(v,'#ffd257',a,y+15,b-a,1);R(v,'#ffd257',a,y,1,16);R(v,'#ffd257',b-1,y,1,16);continue;}if(!q.kind)continue;const X=q.x*16,Y=q.y*16;for(const[m,n]of[[0,0],[1,0],[0,1],[1,1]]){const x=X+m*15,y=Y+n*15;R(v,'#ffffff',m?x-4:x,y,5,1);R(v,'#ffffff',x,n?y-4:y,1,5);}}
  // with water or seeds in hand, corners show where they can go
  if(this.map==='farm'&&this.live&&!this.mode&&!this.lipatan&&/tubig|binhi/.test(ui.tool()[0])){const c=ui.tool()[0]==='tubig'?'#8fdcf2':'#ffe9a8';for(const k in S.grid){const[x,y]=k.split(',').map(Number),X=x*16,Y=y*16;if(X<cx-16||X>cx+W||Y<cy-16||Y>cy+H||!this.fits(x,y))continue;for(const[m,n]of[[0,0],[1,0],[0,1],[1,1]]){const a=X+1+m*13,b=Y+1+n*13;R(u,c,m?a-2:a,b,3,1);R(u,c,a,n?b-2:b,1,3);}}}
  // how far each patubig reaches
  if(this.map==='farm'&&this.live&&!this.mode&&!this.lipatan&&(ui.tool()[0]==='tubig'||(ui.tool()[0]==='binhi'&&ui.seedReady()&&S.seed==='patubig')))for(const k in S.grid)if(S.grid[k].t==='patubig'){const[x,y]=k.split(',').map(Number),X=x*16-16,Y=y*16-16;for(let i=0;i<48;i+=6){R(u,'#bfeaff',X+i,Y,3,1);R(u,'#bfeaff',X+i+2,Y+47,3,1);R(u,'#bfeaff',X,Y+i+2,1,3);R(u,'#bfeaff',X+47,Y+i,1,3);}}
  if(this.mode==='plow'&&!this.cur){const r=this.row||this.best,on=!!this.row;if(r&&r.l){const a=Math.min(...r.l)*16,b=Math.max(...r.l)*16+16,y=r.y*16,d=r.l.length>1?Math.sign(r.l[1]-r.l[0]):1,c=on?'#ffd257':'#ffffff';R(v,on?'rgba(255,210,87,.5)':'rgba(255,255,255,.22)',a,y,b-a,16);for(let i=a;i<b;i+=6){const w=on?6:3;R(v,c,i,y,Math.min(w,b-i),1);R(v,c,i,y+15,Math.min(w,b-i),1);}R(v,c,a,y,1,16);R(v,c,b-1,y,1,16);const lit=(this.T*6|0)%r.l.length;r.l.forEach((t,i)=>{const x=t*16+8,k=i===lit?'#e5503f':c;for(let j=0;j<4;j++){R(v,k,x+d*(j-2),y+4+j,2,1);R(v,k,x+d*(j-2),y+11-j,2,1);}});}else if(r&&r.no){const X=r.x*16,Y=r.y*16;for(let i=0;i<12;i++){R(v,'#e5503f',X+2+i,Y+2+i,2,1);R(v,'#e5503f',X+13-i,Y+2+i,2,1);}}}
  for(const q of this.pend){const X=q.x*16,Y=q.y*16;for(const[m,n]of[[0,0],[1,0],[0,1],[1,1]]){const x=X+m*15,y=Y+n*15;R(v,'#ffd257',m?x-4:x,y,5,1);R(v,'#ffd257',x,n?y-4:y,1,5);}}
  if(this.map==='house'&&st.lolaWaits()){const[lx,ly]=this.M.lola,y=ly-49+Math.round(Math.sin(this.T*4));this.tandang(v,lx+1,y);}
  if(this.map==='bayan'){const b=st.healthBukas();this.hc.setTexture(this.tex(B.HEALTH(b)));this.nars.setVisible(b);this.tabing.setVisible(st.naipasa(23)&&!st.pistahan());}
  if(this.map==='bayan')for(const q of this.M.spots){if(!q.x||!q.who||!(st.lessonFor(q.who)||st.offerFrom(q.who)||st.kuwento(q.who)||(q.who==='joy'&&!st.likhaNote()))||(st.guestsHere()&&S.guest.includes(q.who)))continue;this.tandang(v,q.x,q.y-48+Math.round(Math.sin(this.T*4+q.x)));}
  if(this.map==='farm'&&!st.visiting())for(const[w,x,y]of[['nena',...dito('S',160,306)],['dong',...dito('J',328,334)]])if(this.live&&st.kuwento(w)){this.tandang(v,x,y+Math.round(Math.sin(this.T*4)));}
  if(this.map==='farm'&&S.gawa>0)G.usok(v,...dito('B',24,70),this.T);if(this.map==='bayan'&&st.tapos('pan'))G.usok(v,372,62,this.T);if(this.map==='farm'&&this.boat)this.boat.setY(this.M.bangka[1]+1+Math.round(Math.sin(this.T*1.6)*2));
  this.gabayPaint(v,cx,cy,W,H);this.silip();this.ligawPaint();if(this.map==='gubat')this.gubatPaint(u,v,cx,cy,W,H);if(this.map==='dagat')this.dagatPaint(v,cx,cy,W,H);
  for(const q of this.parts)R(v,q.c,q.x,q.y,2,2);
  const m=S.min,k=this.sky,n=(a,b)=>Math.max(0,Math.min(1,(m-a)/b)),dusk=n(990,90),night=n(1080,90);
  if(this.map!=='house'&&this.map!=='taas'&&this.map!=='klase'){
   if(pinta&&!S.rain&&!night)R(k,'rgba(255,196,110,.06)',0,0,W,H);
   if(S.rain){R(k,'rgba(50,70,110,.22)',0,0,W,H);for(let i=0;i<70;i++){const x=(A.N(i,1)*W+this.T*-40+9999)%W,y=(A.N(i,2)*H+this.T*(230+i%5*20))%H;R(k,'rgba(205,232,255,.65)',x,y,1,5);}}
   /* painted maps: a light golden evening, and the lamps and windows come on at dusk already, so the light is warm and not an even brown */
   const nl=pinta?Math.max(night,dusk*.9):night;
   if(dusk&&night<1)R(k,pinta?`rgba(255,150,70,${(.11*dusk*(1-night)).toFixed(3)})`:`rgba(240,120,40,${(.24*dusk*(1-night)).toFixed(3)})`,0,0,W,H);
   if(night&&this.map==='gubat')this.dilim(k,cx,cy,W,H,night);else if(nl){const up=S.gawa>3?16:0;R(k,pinta?`rgba(58,40,96,${(.46*night).toFixed(3)})`:`rgba(24,28,92,${(.5*night).toFixed(3)})`,0,0,W,H);if(this.map==='bayan'&&st.tapos('kort'))for(const x of[24,168]){R(k,`rgba(255,240,180,${nl.toFixed(2)})`,x-5-cx,546-cy,4,3);R(k,`rgba(255,240,180,${nl.toFixed(2)})`,x+1-cx,546-cy,4,3);sinag(k,'255,230,150',.13*nl,x-cx,580-cy,46,40);}const[bx,by]=this.map==='farm'?dito('B',0,0):[0,0];if(up&&this.map==='farm')for(const x of[78,130])if(pinta){/* the painted stone house: arched windows, and the bars stay to be seen */const c=`rgba(255,224,138,${(.72*nl).toFixed(2)})`;arko(k,c,bx+x-4.65-cx,by+90.6-cy);}else R(k,`rgba(255,224,138,${nl.toFixed(2)})`,bx+x-5-cx,by+91-cy,10,10);if(this.map==='bayan'&&pinta){/* the painted town: round lamp lights, and lit windows where somebody is in */for(const x of[120,312]){sinag(k,'255,220,120',.2*nl,x-cx,255-cy,20,18);k.ell(`rgba(255,240,180,${nl.toFixed(2)})`,x-cx,253-cy,4,4.2);}const c=`rgba(255,224,138,${(.9*nl).toFixed(2)})`;for(const[x,y,w,h,a]of B.GABI({pan:st.tapos('pan'),aklatan:st.mayPondo('aklatan')})){if(a)k.ell(c,x+w/2-cx,y+w/2-cy,w/2,w/2);R(k,c,x-cx,y+(a?w/2:0)-cy,w,h-(a?w/2:0));}}else if(this.map==='bayan')for(const x of[120,312]){R(k,`rgba(255,240,180,${nl.toFixed(2)})`,x-3-cx,251-cy,7,7);O(k,`rgba(255,220,120,${(.2*nl).toFixed(3)})`,x-cx,256-cy,20,18);}else if(this.map==='farm'){for(const[q,x,y]of S.palamuti||[])if(q==='parol'||q==='sulo'){const X=x*16+8-cx,Y=y*16-(q==='sulo'?12:8)-cy,on=st.sindi(),b=on?1+Math.sin(this.T*3+x)*.06:.35,r=on?34:22;sinag(k,'255,220,120',.16*nl*b,X,Y,r,r);sinag(k,'255,220,120',.24*nl*b,X,Y,r*.6,r*.6);O(k,`rgba(255,240,190,${(.8*nl*(on?1:.5)).toFixed(2)})`,X,Y,3,3);}for(const x of[81,127]){R(k,`rgba(255,224,138,${nl.toFixed(2)})`,bx+x-4-cx,by+73-up-cy,11,10);sinag(k,'255,210,87',.16*nl,bx+x+1-cx,by+80-up-cy,16,14);}if(pinta){for(let i=0;i<6;i++)O(k,`rgba(255,196,104,${(.04*nl).toFixed(3)})`,bx+104-cx,by+85-up-cy,66-i*9,44-i*6);if(S.gawa>0)for(let i=0;i<4;i++)O(k,`rgba(255,180,90,${(.06*nl).toFixed(3)})`,bx+24-cx,by+105-cy,26-i*5,19-i*4);}}}
  }
  /* painted rooms: the windows turn with the hour, and the lamps and the fire give a warm light from dusk */
  {const L=this.loob();if(L){const nl=Math.max(night,dusk*.9);for(const[d,g]of this.bint){d.setAlpha(dusk*(1-night));g.setAlpha(night);}if(nl){for(const[x,y,r,a,f]of L.ilaw){const b=f?1+Math.sin(this.T*3+x)*.07:1;for(let i=0;i<9;i++){const q=r*(1-i*.1);O(k,`rgba(255,196,104,${(.052*a*nl*b).toFixed(3)})`,x-cx,y-cy,q,q*.8);}}
    const[x0,y0,x1,y1,b0,b1]=L.kahon,c='rgb(62,40,50)';R(k,c,0,0,W,y0-cy);R(k,c,0,y0-cy,x0-cx,H);R(k,c,x1-cx,y0-cy,W,H);R(k,c,x0-cx,y1-cy,b0-x0,H);R(k,c,b1-cx,y1-cy,x1-b1,H);R(k,c,b0-cx,this.M.h*16-cy,b1-b0,H);}
   if(dusk&&night<1)R(k,`rgba(255,150,70,${(.09*dusk*(1-night)).toFixed(3)})`,0,0,W,H);if(night)R(k,`rgba(58,40,96,${(.19*night).toFixed(3)})`,0,0,W,H);}}
  if(this.idle>=DIM)R(k,`rgba(20,14,30,${(Math.min(1,(this.idle-DIM)/2)*.55).toFixed(3)})`,0,0,W,H);
  if(this.fade){const t=this.fade.t,r=t<.38?1-t/.38:Math.max(0,(t-.42)/.43),q=Math.pow(Math.max(0,r),1.3)*Math.hypot(W,H),X=p.x-cx,Y=p.y-14-cy;for(let j=0;j<H;j+=2){const d=j-Y,h=q*q-d*d;if(h<=0)R(this.iris,'#1c120c',0,j,W,2);else{const w=Math.sqrt(h);R(this.iris,'#1c120c',0,j,Math.max(0,Math.round(X-w)),2);const e=Math.max(0,Math.round(X+w));if(e<W)R(this.iris,'#1c120c',e,j,W-e,2);}}}
 }
}
Object.defineProperties(Play.prototype,Object.getOwnPropertyDescriptors(sakay));Object.assign(Play.prototype,dagat,gubat,gabayan,lipatan);
