// The scene: draws the current place, walks the farmer, and turns taps into jobs.
import*as A from'./art.js';
import*as st from'./state.js';
import{CROPS}from'./data.js';
import{MAPS,FRUIT}from'./maps.js';
import{ui}from'./ui.js';
import{sfx}from'./audio.js';
const{R,O,L}=A,DIR={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},KEY={arrowleft:'l',a:'l',arrowright:'r',d:'r',arrowup:'u',w:'u',arrowdown:'d',s:'d'};
const TOOL={cut:'itak',dig:'asarol',chop:'palakol',break:'maso',water:'regadera',plant:'binhi'},SWING={cut:'#e3e8eb',dig:'#a4adb5',chop:'#a4adb5',break:'#767f88'};
// lets the canvas drawing helpers draw on a Phaser Graphics
class Pen{constructor(g){this.g=g;}set fillStyle(c){let h,a=1;if(c[0]==='#')h=parseInt(c.length===4?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);else{const n=c.match(/[\d.]+/g).map(Number);h=n[0]<<16|n[1]<<8|n[2];a=n[3]??1;}this.g.fillStyle(h,a);}fillRect(x,y,w,h){if(w>0&&h>0)this.g.fillRect(x,y,w,h);}}
export class Play extends Phaser.Scene{
 constructor(){super('play');}
 tex(c){if(!this.textures.exists(c._k))this.textures.addCanvas(c._k,c);return c._k;}
 pen(depth,fixed){const g=this.add.graphics().setDepth(depth);if(fixed)g.setScrollFactor(0);return Object.assign(new Pen(g),{clear(){g.clear();},depth(d){g.setDepth(d);}});}
 create(){
  this.p={x:104,y:126,d:'d',t:0,mv:false};this.keys=[];this.q=[];this.cur=null;this.path=[];this.parts=[];this.T=0;this.act=null;this.fade=null;this.live=false;this.objs={};this.still=[];this.saveT=0;
  this.under=this.pen(1);this.toolG=this.pen(2);this.over=this.pen(8e5);this.sky=this.pen(9e5,true);this.iris=this.pen(1e6,true);
  this.me=this.add.image(0,0,this.tex(A.person(A.WHO.me,'d'))).setOrigin(.5,32/34);this.held=this.add.image(0,0,this.tex(A.icon('kamatis'))).setVisible(false);
  this.input.on('pointerdown',e=>{sfx('wake');this.down(e);});this.input.on('pointermove',e=>this.drag(e));for(const n of['pointerup','pointerupoutside','gameout'])this.input.on(n,()=>{this.hold=false;this.press=null;this.sw=null;});
  addEventListener('keydown',e=>{if(ui.busy()||!this.live||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();this.run=e.shiftKey;if(KEY[k]){e.preventDefault();if(!this.keys.includes(KEY[k]))this.keys.push(KEY[k]);}else if(k===' '||k==='enter'||k==='e'){e.preventDefault();if(!e.repeat)this.front();}else if(k==='b')ui.bag();else if(k==='escape')ui.menu();});
  addEventListener('keyup',e=>{const k=e.key.toLowerCase();this.run=e.shiftKey;this.keys=this.keys.filter(z=>z!==KEY[k]);});addEventListener('blur',()=>{this.keys=[];});
  ui.scene=this;this.enter(st.S.map,st.S.x,st.S.y,'d');ui.title();
 }
 // ---- places
 enter(map,x,y,d){
  const S=st.S,M=this.M=MAPS[map];this.map=map;S.map=map;Object.assign(this.p,{x,y,d,mv:false});this.stop();
  for(const i of this.still)i.destroy();this.still=[];for(const k in this.objs)this.objs[k].destroy();this.objs={};this.pets=[];this.shadows=[];this.treeImg={};
  const put=(c,x,y,sh)=>{const i=this.add.image(x,y+1,this.tex(c)).setOrigin(.5,1).setDepth(y);this.still.push(i);if(sh)this.shadows.push([x,y-1,sh,Math.max(1,sh/4|0)]);return i;};
  if(map==='farm'){
   if(!this.gt)this.gt=this.textures.createCanvas('ground',M.w*16,M.h*16);
   for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)A.drawTile(this.gt.context,x,y,M,S.grid,S.season);this.gt.refresh();
   this.still.push(this.add.image(0,0,'ground').setOrigin(0).setDepth(0));
   for(const[k,x,y]of M.trees)this.treeImg[x+','+y]=put(A.tree(k,st.treeReady(k,x,y)),x*16+8,y*16+15,k==='niyog'||k==='papaya'?8:13);
   put(A.KUBO(),104,113,40);put(A.COOP(),216,96,22);put(A.OBJ('crate'),152,127);put(A.OBJ('poso'),168,159);put(A.person(A.WHO.nena,'d'),160,354);put(A.STALL(),160,367,24);put(A.OBJ('board'),88,367,8);put(A.OBJ('sign'),408,367,6);
   if(st.isFiesta()){put(A.OBJ('table'),272,367,28);put(A.person(A.WHO.v1,'d'),250,350,7);put(A.person(A.WHO.v2,'d'),272,348,7);put(A.person(A.WHO.v3,'d'),295,350,7);}
   for(const k in S.grid)this.sprite(k);
   const HX=[[200,119],[232,114],[256,121],[214,123],[244,119],[268,113]];
   for(let i=0;i<S.hens;i++)this.pets.push({k:'hen',x:HX[i][0],y:HX[i][1]});this.pets.push({k:'kal',x:340,y:118});
   for(const q of this.pets)Object.assign(q,{x0:q.x,y0:q.y,f:false,t:Math.random()*2,vx:0,vy:0,love:0,img:put(q.k==='hen'?A.HEN(0,true):A.KAL(0,false),q.x,q.y)});
  }else{
   this.still.push(this.add.image(0,0,this.tex(A.ROOM())).setOrigin(0).setDepth(0));put(A.BED(),33,78);put(A.KALAN(),104,64);put(A.TABLE(),80,111);put(A.person(A.WHO.lola,'d'),152,92,7);
  }
  this.cam();ui.hud();
 }
 sprite(k){
  const o=st.S.grid[k],[x,y]=k.split(',').map(Number);let c=null,b=15;if(o){if(o.t==='soil'){if(o.k){c=A.cropArt(o.k,st.stage(o));b=14;}}else c=A.OBJ(o.t==='egg'?'itlog':o.t);}
  if(!c){if(this.objs[k]){this.objs[k].destroy();delete this.objs[k];}return;}
  const i=this.objs[k]||(this.objs[k]=this.add.image(0,0,this.tex(c)).setOrigin(.5,1));i.setTexture(this.tex(c)).setPosition(x*16+8,y*16+b+1).setDepth(y*16+b);
 }
 tile(x,y){for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(x+a>=0&&y+b>=0&&x+a<this.M.w&&y+b<this.M.h)A.drawTile(this.gt.context,x+a,y+b,this.M,st.S.grid,st.S.season);this.gt.refresh();this.sprite(x+','+y);}
 cam(){const V=this.scale,c=this.cameras.main,f=(v,s,m)=>m<s?Math.round((m-s)/2):Math.round(Math.max(0,Math.min(m-s,v-s/2)));const w=this.M.w*16,h=this.M.h*16;c.setScroll(f(this.p.x,V.width,w)+(this.shake>0?Math.round(Math.random()*2-1):0),f(this.p.y-12,V.height,h));}
 go(map,x,y,d,then){if(this.fade)return;this.stop();sfx('door');this.fade={t:0,mid:()=>{const r=then&&then();this.enter(map,x,y,d);this.save();return r;}};}
 sleep(late){let note;this.go('house',52,74,'d',()=>{note=st.nextDay(late);});this.fade.end=()=>{sfx('morning');this.goal();ui.say((note.length?note.join(' '):'A new morning on the farm.'));};}
 save(){const S=st.S;S.x=Math.round(this.p.x);S.y=Math.round(this.p.y);if(!st.save())ui.warnSave();}
 stop(){this.q=[];this.cur=null;this.press=null;this.sw=null;}
 // ---- taps
 spotAt(x,y){return this.M.spots.find(s=>(!s.fiesta||st.isFiesta())&&x>=s.hit[0]&&y>=s.hit[1]&&x<=s.hit[2]&&y<=s.hit[3]);}
 kind(x,y){return this.M.grid?st.can(x,y):null;}
 aim(e){const c=this.cameras.main,wx=e.x+c.scrollX,wy=e.y+c.scrollY,x=Math.floor(wx/16);let y=Math.floor(wy/16);
  if(this.M.grid&&this.sw!=='dig'&&!st.S.grid[x+','+y]){const n=st.S.grid[x+','+(y+1)];if(n&&n.k&&st.stage(n)>1&&wy-y*16>5)y++;}return{x,y,wx,wy};}
 add_(q){if(![this.cur,...this.q].some(z=>z&&z.kind&&z.x===q.x&&z.y===q.y))this.q.push(q);}
 down(e){
  if(!this.live||ui.busy()||this.fade)return;this.sw=null;this.press=null;const t=this.aim(e),{x,y}=t;this.hold=true;this.last=x+','+y;this.q=this.q.filter(q=>q.kind);if(this.cur&&!this.cur.kind)this.cur=null;
  const pet=this.pets.find(q=>Math.hypot(q.x-t.wx,q.y-(q.k==='kal'?14:7)-t.wy)<(q.k==='kal'?20:12)),k=this.kind(x,y),sp=this.spotAt(x,y),tr=this.M.trees.find(([n,a,b])=>FRUIT[n]&&Math.abs(a*16+8-t.wx)<15&&t.wy<b*16+16&&t.wy>b*16-34);
  if(k){this.sw=k;this.add_({x,y,kind:k});sfx('tap');}
  else if(pet){this.stop();pet.vx=pet.vy=0;pet.t=5;this.q=[{pet}];}
  else if(sp){this.stop();this.q=[sp.walk?{walk:1,x:sp.walk[0],y:sp.walk[1],px:t.wx,py:t.wy}:{spot:sp.id,x:sp.at[0],y:sp.at[1]}];}
  else if(tr){this.stop();this.q=[{tree:tr[0],x:tr[1],y:tr[2]}];}
  else{this.walk(t);if(this.M.grid&&st.diggable(x,y))this.press={x,y,t:0};}
 }
 walk(t){this.cur=null;this.q=[{walk:1,x:t.x,y:t.y,px:t.wx,py:t.wy}];}
 drag(e){
  if(!this.hold||!e.isDown||this.fade||ui.busy())return;const t=this.aim(e),k=t.x+','+t.y;if(k===this.last)return;this.last=k;
  if(this.sw==='dig'){if(st.diggable(t.x,t.y))this.add_({x:t.x,y:t.y,kind:'dig'});}
  else if(this.sw){if(this.kind(t.x,t.y)===this.sw)this.add_({x:t.x,y:t.y,kind:this.sw});}
  else if(!this.cur||this.cur.walk){this.press=null;this.walk(t);}
 }
 front(){ // keyboard: use whatever is in front of the farmer
  if(this.act||this.fade)return;const p=this.p,d=DIR[p.d],x=Math.floor(p.x/16)+d[0],y=Math.floor((p.y-4)/16)+d[1];this.stop();
  const pet=this.pets.find(q=>Math.hypot(q.x-(x*16+8),q.y-(y*16+10))<(q.k==='kal'?24:13)),k=this.kind(x,y),sp=this.spotAt(x,y),tr=this.M.trees.find(q=>q[1]===x&&q[2]===y&&FRUIT[q[0]]);
  if(k)this.arrive({x,y,kind:k});else if(pet)this.arrive({pet});else if(sp&&!sp.walk)this.arrive({spot:sp.id,x:sp.at[0],y:sp.at[1]});else if(tr)this.arrive({tree:tr[0],x,y});else if(this.M.grid&&st.diggable(x,y))this.arrive({x,y,kind:'dig'});
 }
 // ---- walking
 free(x,y){for(const[a,b]of[[-5,-6],[4,-6],[-5,-1],[4,-1]])if(st.solid(this.map,Math.floor((x+a)/16),Math.floor((y+b)/16)))return false;return true;}
 clearTo(t){const p=this.p,dx=t[0]-p.x,dy=t[1]-p.y,n=Math.ceil(Math.hypot(dx,dy)/3);for(let i=1;i<=n;i++)if(!this.free(p.x+dx*i/n,p.y+dy*i/n))return false;return true;}
 face(x,y){const dx=x-this.p.x,dy=y-this.p.y;this.p.d=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');}
 plan(q){
  const p=this.p,sx=Math.floor(p.x/16),sy=Math.floor((p.y-4)/16),tx=q.pet?Math.floor(q.pet.x/16):q.x,ty=q.pet?Math.floor((q.pet.y-4)/16):q.y,hot=!q.walk&&!q.pet,from={[sx+','+sy]:null},Q=[[sx,sy]];let best=null,bd=1e9;
  for(let i=0;i<Q.length;i++){const[x,y]=Q[i],d=Math.abs(x-tx)+Math.abs(y-ty);if(hot?d===1:d<bd){best=[x,y];bd=d;if(hot||!d)break;}for(const[a,b]of[[0,1],[1,0],[-1,0],[0,-1]]){const n=(x+a)+','+(y+b);if(!(n in from)&&!st.solid(this.map,x+a,y+b)){from[n]=x+','+y;Q.push([x+a,y+b]);}}}
  if(!best)return null;const out=[];let k=best.join();while(k){const[x,y]=k.split(',').map(Number);out.unshift([x*16+8,y*16+11]);k=from[k];}return out;
 }
 arrive(q){
  if(q.pet){const z=q.pet;this.face(z.x,z.y);z.love=1.3;z.t=1.6;z.vx=z.vy=0;sfx('pet');if(z.k==='hen')st.S.love++;else{const r=st.petKal();if(r.item)this.lift(r.item,()=>{});}this.after();return;}
  if(q.walk)return;this.face(q.x*16+8,q.y*16+11);
  if(q.spot)return this.spot(q.spot);
  if(q.tree){if(!st.treeReady(q.tree,q.x,q.y)){ui.toast(q.tree==='mangga'&&st.S.season!==1?'Mangga ripens in Tag-init.':'You already shook this tree today.');return;}const im=this.treeImg[q.x+','+q.y];this.tweens.add({targets:im,angle:{from:-3,to:3},duration:70,yoyo:true,repeat:2,onComplete:()=>im.setAngle(0)});sfx('cut');
   this.lift(FRUIT[q.tree],()=>{const r=st.shake(q.tree,q.x,q.y);im.setTexture(this.tex(A.tree(q.tree,false)));ui.toast('+'+r.n+' '+st.info(r.item).name);});return;}
  this.work(q);
 }
 spot(id){
  const S=st.S;
  if(id==='door')return this.go('house',104,126,'u');
  if(id==='bed')return ui.ask(S.min<1080?'It is still early. Sleep until tomorrow?':'Sleep until tomorrow?','Sleep',()=>this.sleep(false));
  if(id==='kalan')return ui.kitchen();if(id==='store')return ui.store();if(id==='crate')return ui.crate();if(id==='table')return ui.fiesta();if(id==='board')return ui.board();
  if(id==='coop'){ui.toast(st.feedHens());sfx('pet');return this.after();}
  if(id==='poso'){if(S.rest)return ui.toast('You already cooled off today.');S.rest=true;S.en=Math.min(100,S.en+20);sfx('water');ui.toast('Cold water from the poso. +20 lakas');return this.after();}
  if(id==='sign')return ui.say('To the bayan. The bridge is still being fixed. The town opens in a later version.');
  if(id==='lola')return ui.lola();
 }
 lift(item,hit){sfx('pick');this.act={p:'lift',t:0,d:.85,item,hit};}
 work(q){
  const{x,y,kind}=q;if(kind==='dig'?!st.diggable(x,y):st.can(x,y)!==kind)return;
  const done=()=>{const r=st.act(kind,x,y);if(!r.ok){if(r.msg){ui.toast(r.msg);this.stop();sfx('no');}if(r.tray)ui.tray(true);return;}
   const X=x*16+8,Y=y*16+10,puff=(c,n,v=40)=>{for(let j=0;j<n;j++)this.parts.push({x:X,y:Y,vx:(Math.random()-.5)*v*1.6,vy:-Math.random()*v-12,l:.5,c:c[j%c.length]});};
   if(kind==='cut')puff(['#74c653','#3c9440','#b9ee62'],9);if(kind==='dig')puff(['#a86f42','#7a4c2a'],8);if(kind==='chop')puff(['#e0b478','#8a5a35'],r.broke?14:7,r.broke?60:40);if(kind==='break')puff(['#e4e8ea','#8a8f98'],r.broke?14:7,r.broke?60:40);if(kind==='water')puff(['#7fd0ee','#bfe9f7'],10,26);if(kind==='plant')puff(['#f2e3bd'],5,20);
   if(kind==='chop'||kind==='break'){this.shake=.12;if(!r.broke)this.q.unshift(q);else ui.toast('+'+(kind==='chop'?'2 Kahoy':'1 Bato'));}
   if(kind==='plant'||kind==='dig')ui.tray(true);else ui.tray(false);this.tile(x,y);this.after();};
  if(['pick','egg','lift'].includes(kind)){const o=st.S.grid[x+','+y];return this.lift(kind==='pick'?o.k:kind==='egg'?'itlog':'patubig',done);}
  if(kind==='plant'&&!st.seedList().includes(st.S.seed)){const l=st.seedList();if(l.length)st.S.seed=l[0];}
  sfx(kind);this.act={p:'work',t:0,d:kind==='water'||kind==='plant'?.46:.4,kind,hit:done};
 }
 goal(){const g=st.checkGoal();if(g){sfx('goal');ui.toast('Done: '+g+'. +₱40');}}
 after(){this.goal();ui.hud();this.saveT=.8;}
 // ---- every frame
 update(_,ms){const dt=Math.min(.05,ms/1000);this.step(dt);this.paint();}
 step(dt){
  const S=st.S,p=this.p;p.mv=false;this.T+=dt;this.shake=Math.max(0,(this.shake||0)-dt);
  if(this.fade){const f=this.fade;f.t+=dt;if(f.mid&&f.t>.38){const m=f.mid;f.mid=null;m();}if(f.t>.85){this.fade=null;f.end&&f.end();}}
  const busy=ui.busy()||!this.live;if(busy){this.keys=[];this.press=null;}
  if(this.press&&!this.fade&&(this.press.t+=dt)>.3){const{x,y}=this.press;this.press=null;this.sw='dig';this.cur=null;this.q=[{x,y,kind:'dig'}];sfx('tap');if(navigator.vibrate)navigator.vibrate(12);}
  if(this.act){const a=this.act;a.t+=dt;if(a.hit&&a.t>a.d*.5){const h=a.hit;a.hit=null;h();}if(a.t>=a.d)this.act=null;}
  else if(!this.fade&&!busy){
   let vx=0,vy=0,lim=99,run=this.run;for(const k of this.keys){vx+=DIR[k][0];vy+=DIR[k][1];}
   if(this.keys.length){this.q=[];this.cur=null;p.d=this.keys[this.keys.length-1];if(vx&&vy){vx*=.72;vy*=.72;}}
   else{
    if(!this.cur&&this.q.length){const q=this.q.shift();if(!q.kind||(q.kind==='dig'?st.diggable(q.x,q.y):st.can(q.x,q.y)===q.kind)){const a=this.plan(q);if(a){this.cur=q;this.path=a;this.st=0;}else if(!q.walk)ui.toast('You cannot reach that yet. Clear a way first.');}}
    if(this.cur){const a=this.path,q=this.cur;while(a.length>1&&this.clearTo(a[1]))a.shift();if(q.pet&&Math.hypot(q.pet.x-p.x,q.pet.y-p.y)<(q.pet.k==='kal'?26:17))a.length=0;
     if(a.length){const dx=a[0][0]-p.x,dy=a[0][1]-p.y,m=Math.hypot(dx,dy);if(m<1)a.shift();else{vx=dx/m;vy=dy/m;lim=m;run=a.length>3||m>56;this.face(a[0][0],a[0][1]);}}
     if(!a.length){this.cur=null;vx=vy=0;this.arrive(q);}}
   }
   if(vx||vy){const s=Math.min(lim,(run?122:82)*dt),ox=p.x,oy=p.y;if(this.free(p.x+vx*s,p.y))p.x+=vx*s;if(this.free(p.x,p.y+vy*s))p.y+=vy*s;const m=Math.hypot(p.x-ox,p.y-oy);if(this.cur&&m<s*.3&&(this.st+=dt)>.3)this.cur=null;p.mv=true;p.t+=dt*(run?13:9);
    if(this.map==='farm'&&this.keys.length&&vy<0&&m<s*.5&&Math.floor(p.x/16)===6&&Math.floor((p.y-4)/16)===7)this.go('house',104,126,'u');
    if(this.map==='house'&&p.y>137)this.go('farm',104,126,'d');}else p.t=0;
  }
  if(!busy&&!this.fade){const o=S.min;S.min+=dt*1.8;if((o/10|0)!==(S.min/10|0))ui.hud();if(S.min>=1440&&!this.act){S.min=1439;this.sleep(true);}}
  for(const q of this.pets){q.t-=dt;q.love=Math.max(0,q.love-dt);const big=q.k==='kal';if(q.t<0){q.t=1+Math.random()*2;const g=Math.random()<.55;q.vx=g?(Math.random()-.5)*(big?14:34):0;q.vy=g?(Math.random()-.5)*14:0;}const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(Math.abs(nx-q.x0)<(big?26:34)&&Math.abs(ny-q.y0)<6){q.x=nx;q.y=ny;}if(q.vx)q.f=q.vx>0;}
  for(const q of this.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=170*dt;q.l-=dt;}this.parts=this.parts.filter(q=>q.l>0);
  if(this.saveT>0&&(this.saveT-=dt)<=0)this.save();
 }
 paint(){
  this.cam();const c=this.cameras.main,cx=c.scrollX,cy=c.scrollY,W=this.scale.width,H=this.scale.height,S=st.S,p=this.p,a=this.act,u=this.under,v=this.over;u.clear();v.clear();this.toolG.clear();this.sky.clear();this.iris.clear();
  if(this.map==='farm')for(let y=0;y<this.M.h;y++)for(let i=0;i<2;i++){const q=(this.T*9+A.N(i,y)*40)%16;R(u,'#8fdcf2',480+A.N(y,i)*22,Math.min(y*16+q,this.M.h*16-1),6,1);}
  for(const s of this.shadows)O(u,'rgba(40,60,30,.28)',...s);
  for(const q of this.pets){const hen=q.k==='hen';O(u,'rgba(40,60,30,.28)',q.x,q.y-1,hen?5:16,hen?1:4);q.img.setTexture(this.tex((hen?A.HEN:A.KAL)(q.vx?(this.T*6|0)%2:0,hen?!q.f:q.f))).setPosition(Math.round(q.x),Math.round(q.y)+1).setDepth(q.y);
   if(q.love){const h=q.y-(hen?24:42)-(1.3-q.love)*6;R(v,'#e5503f',q.x-3,h,3,3);R(v,'#e5503f',q.x+1,h,3,3);R(v,'#e5503f',q.x-2,h+3,5,1);R(v,'#e5503f',q.x-1,h+4,3,1);}
   if(!hen&&S.milk)v.fillStyle='#fff',R(v,'#ffffff',q.x-1,q.y-40+Math.round(Math.sin(this.T*4)),3,4),R(v,'#7fbfe4',q.x-1,q.y-41+Math.round(Math.sin(this.T*4)),3,1);}
  O(u,'rgba(40,60,30,.3)',p.x,p.y-1,7,2);
  const pose=a?a.p:'',fr=a?0:p.mv?[1,0,3,2][Math.floor(p.t)%4]:0,hop=a&&a.p==='lift'?-Math.round(Math.sin(Math.min(1,a.t/.2)*Math.PI)*3):0;
  this.me.setTexture(this.tex(A.person(A.WHO.me,p.d,fr,pose))).setPosition(Math.round(p.x),Math.round(p.y)+hop).setDepth(p.y);
  this.held.setVisible(false).setAngle(0).setFlipX(false);
  if(a&&a.item)this.held.setVisible(true).setTexture(this.tex(A.icon(a.item))).setPosition(Math.round(p.x),Math.round(p.y)-39+hop-Math.round(Math.min(1,a.t/.18)*2)).setDepth(p.y+.2);
  else if(a){const d=DIR[p.d],q=a.t/a.d,g=this.toolG;g.depth(p.y+(p.d==='u'?-.1:.1));
   if(!SWING[a.kind]){this.held.setVisible(true).setTexture(this.tex(A.icon(TOOL[a.kind]))).setPosition(Math.round(p.x+d[0]*13),Math.round(p.y-11+(d[1]>0?7:d[1]<0?-6:0))).setFlipX(d[0]<0).setAngle(q>.25?(d[0]<0?-20:20):0).setDepth(p.y+(p.d==='u'?-.2:.2));if(a.kind==='water'&&q>.25)for(let i=0;i<5;i++)R(g,'#8fdcf2',p.x+d[0]*(20+i)+(i-2)*2*(d[0]?0:1),p.y-9+(d[1]>0?10:0)+((a.t*60+i*5)%14),1,3);}
   else{const s=Math.max(0,Math.min(1,(q-.28)/.2)),e=s*s,up=-Math.PI/2,a0=up-(d[0]||.4)*.5,a1=d[0]>0?.35:d[1]>0?Math.PI/2:up+.9,an=d[0]<0?up+.5+e*(-Math.PI+.15):a0+(a1-a0)*e,hx=p.x+d[0]*5,hy=p.y-11,tx=hx+Math.cos(an)*15,ty=hy+Math.sin(an)*15,r=a.kind==='break'?4:3;
    L(g,'#2b1a12',hx-1,hy-1,tx-1,ty-1,4);L(g,'#b98955',hx,hy,tx,ty,2);O(g,'#2b1a12',tx,ty,r+1,r);O(g,SWING[a.kind],tx,ty,r,r-1);R(g,'#ffffff',tx-1,ty-1,2,1);if(s>0&&s<1)for(let i=1;i<5;i++){const z=an-(d[0]<0?-1:1)*i*.22;R(g,'rgba(255,255,255,.75)',hx+Math.cos(z)*18,hy+Math.sin(z)*18,2,2);}}}
  const bob=Math.round(Math.sin(this.T*7));
  for(const q of[this.cur,...this.q]){if(!q||q.pet)continue;if(q.walk){if(q===this.cur){const r=4+bob;O(v,'rgba(255,255,255,.5)',q.px,q.py,r+1,(r+1)/2|0);O(v,'rgba(255,255,255,.9)',q.px,q.py,2,1);}continue;}if(!q.kind)continue;const X=q.x*16,Y=q.y*16;for(const[m,n]of[[0,0],[1,0],[0,1],[1,1]]){const x=X+m*15,y=Y+n*15;R(v,'#ffffff',m?x-4:x,y,5,1);R(v,'#ffffff',x,n?y-4:y,1,5);}}
  for(const q of this.parts)R(v,q.c,q.x,q.y,2,2);
  const m=S.min,k=this.sky,n=(a,b)=>Math.max(0,Math.min(1,(m-a)/b)),dusk=n(990,90),night=n(1080,90);
  if(this.map==='farm'){
   if(S.rain){R(k,'rgba(50,70,110,.22)',0,0,W,H);for(let i=0;i<70;i++){const x=(A.N(i,1)*W+this.T*-40+9999)%W,y=(A.N(i,2)*H+this.T*(230+i%5*20))%H;R(k,'rgba(205,232,255,.65)',x,y,1,5);}}
   if(dusk&&night<1)R(k,`rgba(240,120,40,${(.24*dusk*(1-night)).toFixed(3)})`,0,0,W,H);
   if(night){R(k,`rgba(24,28,92,${(.5*night).toFixed(3)})`,0,0,W,H);for(const x of[81,127]){R(k,`rgba(255,224,138,${night.toFixed(2)})`,x-4-cx,73-cy,11,10);O(k,`rgba(255,210,87,${(.16*night).toFixed(3)})`,x+1-cx,80-cy,16,14);}}
  }
  if(this.fade){const t=this.fade.t,r=t<.38?1-t/.38:Math.max(0,(t-.42)/.43),q=Math.pow(Math.max(0,r),1.3)*Math.hypot(W,H),X=p.x-cx,Y=p.y-14-cy;for(let j=0;j<H;j+=2){const d=j-Y,h=q*q-d*d;if(h<=0)R(this.iris,'#1c120c',0,j,W,2);else{const w=Math.sqrt(h);R(this.iris,'#1c120c',0,j,Math.max(0,Math.round(X-w)),2);const e=Math.max(0,Math.round(X+w));if(e<W)R(this.iris,'#1c120c',e,j,W-e,2);}}}
 }
}
