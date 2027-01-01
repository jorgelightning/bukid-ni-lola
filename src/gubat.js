// The gubat while you walk in it: what you can pick up, the animals, and the night. Mixed into the scene in play.js.
// The rules are in state.js, the screens in ligaw.js. Night creatures live here only: none of this ever runs on the farm.
import*as A0 from'./art.js';
import*as st from'./state.js';
import*as H0 from'./hayop.js';import{MAPA}from'./pinta.js';import{PA,PH}from'./pintabukid.js';import{PU}from'./pintagubat.js';import*as PM from'./pintagamit.js';
import{MAPS,SONA}from'./maps.js';
import{LIGAW,LUGAR_G,W}from'./lang.js';
import{ui}from'./ui.js';
import{sfx}from'./audio.js';
// the painted twin of a picture where there is one, on a painted map (stage 5). The animal that visits the farm is painted too
const pinta=()=>MAPA[ui.scene?.map],halili=(o,p)=>new Proxy({},{get:(_,k)=>pinta()&&k in p?p[k]:o[k]}),A=halili(A0,PA),H=halili(H0,{...PU,...PH,HAY:PM.HAY,RAMO:PM.RAMO,DUW:PM.DUW,KAPRE:PM.KAPRE,HIVE:PM.HIVE,KABU:PM.KABU});
const{R,O,L}=A0,hyp=Math.hypot,snapN=Math.round;
const GILID_A=8,GILID_B=344,TAAS=124,BABA=568; // how far creatures can go
const LIWANAG=46; // how far the light of an apoy reaches
export const gubat={
 // ---- leaving the farm and coming back
 tarangka(put){const g=this.M.gate;if(!g)return;const x=g.x*16+8,y=g.y*16;put(H.LILIM(g.kanan),g.kanan?this.M.w*16-12:12,y+33).setDepth(y+33).setAlpha(.96);put(H.KARATULA(g.kanan,'gubat'),g.kanan?x-9:x+9,y-1,5);},
 pasok(){
  if(st.S.goal<6&&!st.S.stat.tipon){sfx('no');return ui.toast('The gubat. Finish Lola’s first six things, then explore it.');}
  const k=this.M.gate.kanan,M=MAPS.gubat;this.hintW=3;this.sinabi=0;this.go('gubat',k?18:M.w*16-18,34*16+11,k?'r':'l');this.fade.end=()=>{this.after();this.unangGubat();};},
 uwiBukid(kanan){const g=MAPS.farm.gate;this.go('farm',g.x*16+8,g.y*16+11,g.kanan?'l':'r');this.fade.end=()=>this.after();},
 // walking off the edge with the keys works too
 sagilid(){const p=this.p,v=p.d==='l'?p.x<8:p.d==='r'&&p.x>this.M.w*16-8;if(!v)return;if(this.map==='dagat'){if(p.d==='l')this.saBayan();return;}if(this.map==='bayan'){if(p.d==='r'&&p.y>550)this.saDagat();return;}if(this.map==='gubat')this.uwiBukid();else if(this.map==='farm'&&this.M.gate&&Math.floor((p.y-4)/16)===this.M.gate.y&&(p.d==='r')===this.M.gate.kanan)this.pasok();},
 unangGubat(){const S=st.S;if(this.map!=='gubat')return;if(!S.alam.gubat){S.alam.gubat=1;st.learn(['gubat']);return ui.unangGubat(()=>this.gabiMuna());}this.gabiMuna();},
 gabiMuna(){if(this.map!=='gubat'||!st.gabiNa()||st.S.gabiKita)return false;this.stop();ui.gabiTuro(0);return true;},
 // ---- the place
 pintaGubat(put){
  const M=this.M;this.still.push(this.add.image(0,0,this.tex(H.LUPA(M))).setOrigin(0).setDepth(0));put(H.CAVE(),176,113);
  for(const[k,x,y]of M.puno)this.treeImg[x+','+y]=put(A.tree(k,false),x*16+8,y*16+15,13);for(const[x,k]of[[26,false],[326,true]])put(H.KARATULA(k,'bukid'),x,33*16+13,5);
  this.bagay={};M.things.forEach((_,i)=>this.lagyan(i));this.sona='';this.labas=true;this.sunod_=7;},
 // one thing on the ground, if it is there today
 lagyan(i){const[k,x,y]=this.M.things[i],o=this.bagay[i];if(o)for(const q of o)q.destroy();delete this.bagay[i];if(!st.naryan(i))return;
  const X=x*16+8,Y=y*16+14,hive=k==='pulot',c=hive?H.HIVE():k==='kawayan'?H.KAW():k==='kabute'?H.KABU():A.OBJ(k==='bato'?'rock':'stump'),l=[this.add.image(hive?X+10:X,hive?Y-13:Y+1,this.tex(c)).setOrigin(.5,1).setDepth(hive?Y+1.5:Y)];
  if(!hive&&k!=='kabute')l.push(this.add.image(X,Y-1,this.tex(A.SHADE(8,2))).setDepth(1));this.bagay[i]=l;this.still.push(...l);},
 bagayAt(t){let b=-1,bd=17;this.M.things.forEach(([k,x,y],i)=>{if(!this.bagay[i])return;const d=k==='pulot'?hyp(x*16+18-t.wx,y*16-5-t.wy):k==='kawayan'?hyp(x*16+8-t.wx,Math.max(0,Math.abs(y*16-3-t.wy)-9)):hyp(x*16+8-t.wx,y*16+7-t.wy);if(d<bd){bd=d;b=i;}});return b;},
 // ---- animals: in the forest, and one friendly visitor on the farm
 ligawin(){
  for(const q of this.ligaw||[]){q.img.destroy();q.sh.destroy();if(q.sanga)q.sanga.destroy();}this.ligaw=[];this.gabiBa=st.gabiNa();this.bisita='';let l=[];
  if(this.map==='gubat')l=st.mgaLigaw();else if(this.map==='farm'&&!st.visiting()&&st.S.intro){this.bisita=st.bisitaLigaw();const t=this.bisita&&st.tayoLigaw();if(t)l=[[this.bisita,...t]];}
  for(const[id,x,y]of l){const X=x*16+8,Y=y*16+13,s=H.SANGA_SA.includes(id);this.ligaw.push({id,x,y,X,Y,t:Math.random()*3,up:0,img:this.add.image(X,Y,this.tex(H.HAY[id](0))).setOrigin(.5,1).setDepth(Y),sh:this.add.image(X,Y-1,this.tex(A.SHADE(s?14:10,2))).setDepth(1),sanga:s?this.add.image(X,Y+1,this.tex(H.SANGA())).setOrigin(.5,1).setDepth(Y-.1):null});}},
 balitaLigaw(){const k=this.bisita;if(!k||!this.live||!this.ligaw.length||this.bisitaAraw===st.today())return;this.bisitaAraw=st.today();ui.ibalita({k:'ligaw',p:'hayop:'+k,t:LIGAW[k][0]+' is on your farm!',s:'The '+LIGAW[k][1]+' only came to say hello. Your plants and hens are safe.'},true);},
 ligawAt(t){let b=null,bd=19;for(const q of this.ligaw||[]){const d=hyp(q.X-t.wx,q.Y-11-t.wy);if(d<bd){bd=d;b=q;}}return b;},
 // ---- a tap in the gubat: a creature, then an animal, then a thing. false = only walk
 tapGubat(t){
  this.habol=null;let c=null,bd=24;for(const q of this.cr)if(!q.out){const d=hyp(q.x-t.wx,q.y-(q.k==='kapre'?24:9)-t.wy);if(d<bd){bd=d;c=q;}}
  if(c){this.stop();this.habol=c;this.habolT=0;return true;}
  const i=this.bagayAt(t);if(i>=0&&!(this.ligawAt(t)&&hyp(this.ligawAt(t).X-t.wx,this.ligawAt(t).Y-11-t.wy)<9)){this.stop();const[,x,y]=this.M.things[i];this.q=[{bagay:i,x,y}];sfx('tap');return true;}
  return this.tapLigaw(t);},
 tapLigaw(t){const q=this.ligawAt(t);if(!q)return false;this.stop();this.q=[{hayop:q.id,x:q.x,y:q.y}];sfx('tap');return true;},
 dating(q){
  this.face(q.x*16+8,q.y*16+11);if(q.hayop){const z=this.ligaw.find(a=>a.id===q.hayop);return z?ui.ligawan(q.hayop,z):null;}
  const i=q.bagay,[k,x,y]=this.M.things[i],b=st.BAGAY[k];if(!st.naryan(i))return;if(st.S.en<st.bayadLakas(k)){sfx('no');return ui.toast('Not enough lakas. Eat something, or go home and sleep.');}
  const X=x*16+8,Y=y*16+8,hit=()=>{const r=st.pitasin(i);if(!r.item)return;this.lagyan(i);const c={kahoy:['#e0b478','#8a5a35'],bato:['#e4e8ea','#8a8f98'],kawayan:['#b6dc6a','#4f7d2a'],kabute:['#fff6df','#c9743a'],pulot:['#ffdf8a','#d9982f']}[k];for(let j=0;j<12;j++)this.parts.push({x:X,y:Y,vx:(Math.random()-.5)*80,vy:-Math.random()*50-12,l:.5,c:c[j%2]});if(b.kind)this.shake=.12;ui.kuha(r.item,r.n);
   if(st.learn([k]).length)ui.toast(W[k][0]+' means '+W[k][1]+'.');this.after();};
  if(!b.kind)return this.lift(k,hit);sfx(b.kind);this.act={p:'work',t:0,d:st.mabilis(b.kind)?.45:.7,kind:b.kind,hit};},
 // ---- every frame
 gubatStep(dt){
  const p=this.p,S=st.S,gabi=st.gabiNa();for(const q of this.ligaw){q.t-=dt;if(q.t<0){q.up=q.up?0:1;q.t=q.up?.8:1.6+Math.random()*3;}}
  if(gabi!==this.gabiBa)this.ligawin();if(this.map!=='gubat')return;if(gabi&&!S.gabiKita&&!this.act)if(this.gabiMuna())return;
  // tonight's mood, once each time you are in the gubat at night, after the name of the place
  if(!gabi){this.sinabi=0;this.hintW=3;}else if(S.gabiKita&&!this.sinabi&&(this.hintW=(this.hintW??3)-dt)<0){this.sinabi=1;ui.gabiSabi();}
  const r=(p.y-4)/16,z=Object.keys(SONA).find(k=>r>=SONA[k][0]&&r<=SONA[k][1]+1)||'';if(z&&z!==this.sona&&!this.nakita.has(z)){this.nakita.add(z);ui.toast(LUGAR_G[z][0]+': '+LUGAR_G[z][1]);}if(z)this.sona=z;
  this.gabiStep(dt,gabi);},
 bisitaStep(dt){for(const q of this.ligaw){q.t-=dt;if(q.t<0){q.up=q.up?0:1;q.t=q.up?.8:1.6+Math.random()*3;}}if((this.bt=(this.bt||0)-dt)<0){this.bt=1;if(st.bisitaLigaw()!==this.bisita){for(const q of this.ligaw)for(let i=0;i<8;i++)this.parts.push({x:q.X,y:q.Y-8,vx:(Math.random()-.5)*60,vy:-Math.random()*30,l:.5,c:i%2?'#6fbf57':'#fffdf5'});this.ligawin();}this.balitaLigaw();}},
 // ---- the night
 ilaw(x,y){const f=this.siga;return!!f&&hyp(f.x-x,f.y-y)<LIWANAG;},
 tabi(){ // polite words
  if(this.map!=='gubat'||this.act)return;this.bula=this.T;sfx('good');this.gamit('tabi');let n=0,k=0;for(const c of this.cr)if(c.k==='duw'&&!c.out){c.out=this.T;n++;k+=c.got+1;c.got=0;}
  if(n){st.add('kahoy',k);st.count('taboy',n);ui.kuha('kahoy',k);ui.toast('The duwende bowed'+(k>1?', gave everything back':'')+' and left you a gift.');this.after();}else ui.toast('Good manners! No duwende is near right now.');},
 gamit(k){st.learn([k]);ui.grew(st.use([k]));},
 apoy(){const S=st.S,p=this.p;if(this.map!=='gubat'||this.act)return;if((S.inv.kahoy||0)<2){sfx('no');return ui.toast('A fire needs 2 kahoy. You have '+(S.inv.kahoy||0)+'.');}
  st.add('kahoy',-2);const d=this.free(p.x+16,p.y+2)?16:-16;this.siga={x:p.x+d,y:p.y+2,t:15};sfx('chop');this.gamit('apoy');ui.toast('Apoy means fire. Stay beside it.');this.after();},
 // version 162: what a duwende still holds when you faint comes home with you: the news says everything else is safe
 ibalikKahoy(){for(const c of this.cr||[])if(!c.out&&c.got){st.add('kahoy',c.got);c.got=0;}},
 aray(n,m,dx,dy){ // a creature reached you
  if(this.T-this.saktan<1.1||this.act&&this.act.fall)return;this.saktan=this.T;this.act=null;this.stop();this.habol=null;this.shake=.2;sfx('no');const p=this.p;for(let i=0;i<8;i++)if(this.free(p.x+dx*3,p.y+dy*3)){p.x+=dx*3;p.y+=dy*3;}
  if(st.nasaktan(n)){this.ibalikKahoy();for(const c of this.cr)c.out=this.T;const k=st.nahulog();return this.himatay(k);}ui.toast(m);ui.hud();},
 lumitaw(k){
  const p=this.p,W=this.scale.width/(this.cameras.main.zoom||1)/2+14,s=p.x>176?-1:1,x=Math.max(GILID_A,Math.min(GILID_B,p.x+s*Math.min(W,150))),y=Math.max(TAAS,Math.min(BABA-40,p.y+(Math.random()-.5)*60));
  const c={k,x,y,h:k==='ramo'?2:1,s:'lapit',q:k==='ramo'?1.6:0,got:0,f:0,l:s>0,age:0,img:this.add.image(x,y,this.tex(H.RAMO())).setOrigin(.5,1).setAlpha(0),sh:this.add.image(x,y,this.tex(A.SHADE(k==='kapre'?15:k==='duw'?7:11,2))).setDepth(1).setAlpha(0)};
  this.cr.push(c);this.still.push(c.img,c.sh);sfx(k==='ramo'?'ramo':k==='kapre'?'hilo':'pet');ui.toast(k==='ramo'?'Ingat! Careful! A baboy-ramo.':k==='duw'?'A duwende is after your kahoy!':'You smell smoke... a kapre!');},
 hampas(c){ // the walis
  if(this.T-this.palo<.45)return;this.palo=this.T;this.stop();this.face(c.x,c.y);sfx('cut');this.habol=null;if(c.k==='kapre')return ui.toast('The kapre only laughs. Light an apoy!');
  c.h--;const s=c.x<this.p.x?-1:1;c.x=Math.max(GILID_A,Math.min(GILID_B,c.x+s*14));c.s='hilo';c.q=.7;for(let i=0;i<8;i++)this.parts.push({x:c.x,y:c.y-10,vx:(Math.random()-.5)*90,vy:-Math.random()*40,l:.4,c:i%2?'#ffd257':'#fffdf5'});
  if(c.h<1){c.out=this.T;st.count('taboy');if(c.got){st.add('kahoy',c.got);ui.kuha('kahoy',c.got);c.got=0;}if(c.k==='ramo'){st.add('kabute');ui.kuha('kabute',1);this.gamit('takbo');ui.toast('It ran away. Takbo means run! It left a kabute.');}else ui.toast('The duwende ran off. Next time try kind words.');this.after();}},
 gabiStep(dt,gabi){
  const p=this.p,S=st.S,lv=gabi?st.antasGabi():0,T=this.T;if(this.siga&&(this.siga.t-=dt)<0)this.siga=null;
  if(!lv)for(const c of this.cr)if(!c.out)c.out=T;
  // the road home is always quiet
  const ligtas=p.y>33*16;this.sunod_-=dt;if(lv&&!ligtas&&!this.act&&this.sunod_<0&&this.cr.filter(c=>!c.out).length<lv){const q=st.nilalang(this.dati_,this.ilan=(this.ilan??-1)+1,lv);this.lumitaw(this.dati_=q.k);this.sunod_=q.hintay;}
  const h=this.habol;if(h){if(h.out)this.habol=null;else if(hyp(h.x-p.x,h.y-p.y)<27){this.cur=null;this.hampas(h);}else if((this.habolT-=dt)<0&&!this.act){this.habolT=.3;this.cur=null;this.q=[{walk:1,x:Math.floor(h.x/16),y:Math.floor((h.y-4)/16),px:h.x,py:h.y-6}];}}
  for(const c of this.cr){c.f+=dt*7;c.age+=dt;if(c.out)continue;if(ligtas&&c.s!=='sugod'){c.out=T;if(c.got){st.add('kahoy',c.got);ui.kuha('kahoy',c.got);c.got=0;}continue;}
   const a=p.x-c.x,b=p.y-c.y,d=hyp(a,b)||1,sol=(x,y)=>c.k==='ramo'&&st.solid('gubat',Math.floor(x/16),Math.floor((y-4)/16)),lakad=(v,x=a/d,y=b/d)=>{let nx=Math.max(GILID_A,Math.min(GILID_B,c.x+x*v*dt)),ny=Math.max(TAAS,Math.min(BABA,c.y+y*v*dt));c.l=x<0;if(this.ilaw(nx,ny)&&!this.ilaw(c.x,c.y))return false;if(sol(nx,ny)&&!sol(c.x,c.y)){if(!sol(nx,c.y))ny=c.y;else if(!sol(c.x,ny))nx=c.x;else return false;if(c.s==='sugod')return false;}c.x=nx;c.y=ny;return true;};
   if(this.ilaw(c.x,c.y)){const s=c.x<this.siga.x?-1:1;c.x+=s*70*dt;c.l=s<0;if(c.k!=='kapre')continue;}
   if(this.siga&&c.k==='kapre'&&hyp(c.x-this.siga.x,c.y-this.siga.y)<150){c.lt=(c.lt||0)+dt;if(c.lt>3){c.out=T;st.count('taboy');st.add('pulot');ui.kuha('pulot',1);ui.toast('The light was too much for the kapre. It left some pulot.');this.after();continue;}if(this.ilaw(c.x,c.y))continue;}
   if(c.s==='hilo'){if((c.q-=dt)<0){c.s='lapit';c.q=1;}continue;}
   if(c.k==='ramo'){
    if(c.s==='lapit'){if(d>56)lakad(44);if((c.q-=dt)<0&&d<110){c.s='tutok';c.q=lv>1?.8:1.15;c.vx=a/d;c.vy=b/d;c.l=a<0;}else if(c.q<-9)c.out=T;}
    else if(c.s==='tutok'){if((c.q-=dt)<0){c.s='sugod';c.q=.9;}}
    else{if(!lakad(155,c.vx,c.vy)||(c.q-=dt)<0){c.s='hilo';c.q=1.6;}else if(d<14){this.aray(lv>1?20:12,'Ouch! Step out of the red line.',c.vx,c.vy);c.s='hilo';c.q=1.7;}}}
   else if(c.k==='duw'){if(c.got){c.q+=dt;lakad(34,-a/d,-b/d*.4);if(c.q>10){c.out=T;ui.toast('The duwende got away with '+c.got+' kahoy.');}}else{lakad(54);if(d<13){const n=Math.min(2,S.inv.kahoy||0);if(n){c.got=n;c.q=0;st.add('kahoy',-n);sfx('no');ui.toast('It took '+n+' kahoy! Be polite: Tabi-tabi po!');this.after();}else{c.out=T;ui.toast('The duwende found no kahoy, and giggled.');}}}}
   else if(d>17)lakad(lv>1?36:27);else{this.aray(lv>1?24:15,'The kapre blew smoke at you. Light an apoy!',a/d,b/d);c.s='hilo';c.q=2.2;}}
  this.cr=this.cr.filter(c=>{if(!c.out||T-c.out<.8)return true;c.img.destroy();c.sh.destroy();return false;});},
 // ---- drawing
 // a tree you walk behind turns see-through, here and on the farm, so you never lose yourself
 silip(){const p=this.p;for(const k in this.treeImg){const i=this.treeImg[k],b=Math.abs(p.x-i.x)<i.width/2&&p.y<i.y-1&&p.y-12>i.y-i.height?.42:1;if(i.alpha!==b)i.setAlpha(Math.abs(i.alpha-b)<.09?b:i.alpha+Math.sign(b-i.alpha)*.08);}},
 ligawPaint(){for(const q of this.ligaw||[]){const fly=q.id==='paniki'?Math.sin(this.T*5)*2-4:0,hop=q.id==='palaka'&&q.up?-Math.abs(Math.sin(this.T*8))*4:0;q.img.setTexture(this.tex(H.HAY[q.id](q.up))).setPosition(q.X,snapN(q.Y+1+fly+hop-(q.sanga&&q.id!=='paniki'?5:0)));}},
 gubatPaint(u,v,cx,cy,W,Hh){
  const T=this.T,p=this.p;for(let i=0;i<16;i++){const x=(i*37+T*14)%372-12,y=342+i*7%22;if(x>cx-8&&x<cx+W&&(x<152||x>196))R(u,'#8fd0ee',x,y,6,1);}
  if(!this.gabiBa)for(let i=0;i<5;i++){const x=176+Math.sin(T*.4+i*2)*130,y=400+i*34+Math.cos(T*.7+i)*12;if(v.makinis){const w=.5+Math.abs(Math.sin(T*9+i))*.9;v.ell(i%2?'#d9b25f':'#f2a39b',x-w*.8,y,w,1.2);v.ell(i%2?'#d9b25f':'#f2a39b',x+w*.8,y,w,1.2);continue;}R(v,i%2?'#ffd257':'#fffdf5',x,y,2,1);R(v,i%2?'#ffd257':'#fffdf5',x+(Math.sin(T*18+i)>0?0:1),y-1,1,1);}
  else for(let i=0;i<16;i++){const b=Math.sin(T*2+i*1.9);if(b>.1)R(v,`rgba(230,255,138,${b.toFixed(2)})`,cx+A.N(i,3)*W+Math.sin(T+i)*6,cy+A.N(i,6)*Hh,2,2);}
  if(this.siga&&v.makinis){const{x,y}=this.siga;/* the painted fire: crossed logs and five tongues that rise and fall as before */v.ell('rgba(255,190,90,.2)',x,y-6,16,12);v.guhit('#6f4530',x-7,y-.5,x+7,y-3,2.6);v.guhit('#8a5a3a',x-7,y-3,x+7,y-.5,2.6);for(const[c,k]of[['#d9663f',1],['#e9a04a',.72],['#fbe3a4',.42]])for(let i=0;i<5;i++){const h=(6+Math.abs(Math.sin(T*7+i*1.7))*8)*k,a=x+(i-2)*2.3*k;v.kulay(c);v.g.fillTriangle(a-2.6*k,y-4,a+2.6*k,y-4,a,y-4-h*1.25);v.g.fillEllipse(a,y-4,5.2*k,3.4*k);}}
  else if(this.siga){const{x,y}=this.siga;R(v,'#5a3419',x-7,y-2,14,3);R(v,'#7a4a26',x-5,y-4,10,2);for(let i=0;i<5;i++){const h=5+Math.abs(Math.sin(T*7+i*1.7))*7;R(v,['#ff7a3a','#ffb03a','#ffe07a','#ffb03a','#ff7a3a'][i],x-5+i*2,y-4-h,2,h);}}
  for(const c of this.cr){const o=c.out?Math.max(0,1-(T-c.out)/.8):Math.min(1,c.age*2),f=c.f|0,i=c.k==='ramo'?H.RAMO(f%2):c.k==='duw'?H.DUW(f%2,c.got?1:0):H.KAPRE((f>>1)%2);
   c.img.setTexture(this.tex(i)).setFlipX(!c.l).setAlpha(o).setPosition(snapN(c.x+(c.s==='tutok'?Math.sin(T*50):0)),snapN(c.y)+1).setDepth(c.y);c.sh.setAlpha(o).setPosition(snapN(c.x),snapN(c.y)-1);
   if(c.out)continue;if(c.s==='tutok'){const q=T*10%2<1?'#ff5a4a':'#ffd257';for(let j=12;j<118;j+=5)R(v,q,c.x+c.vx*j-1,c.y-6+c.vy*j-1,3,3);}
   if(c.s==='hilo')for(let j=0;j<3;j++)R(v,'#ffd257',c.x+Math.cos(T*6+j*2)*9,c.y-(c.k==='kapre'?52:26)+Math.sin(T*6+j*2)*3,2,2);
   if(c.k==='kapre')for(let j=0;j<3;j++){const z=(T*.5+j/3)%1;R(v,`rgba(230,230,235,${(.6*(1-z)).toFixed(2)})`,c.x+(c.l?-15:13)+Math.sin(T*2+j)*2,c.y-36-z*18,3,3);}}
  const s=(T-this.palo)/.3;if(s<1){const lf=p.d==='l'?-1:1,a=-1.9+s*2.4,hx=p.x+lf*5,hy=p.y-11,X=hx+Math.cos(a)*lf*24,Y=hy+Math.sin(a)*24;L(v,'#3b2414',hx,hy,hx+(X-hx)*.4,hy+(Y-hy)*.4,3);L(v,'#e6c36a',hx+(X-hx)*.4,hy+(Y-hy)*.4,X,Y,5);L(v,'#b98a35',hx+(X-hx)*.6,hy+(Y-hy)*.6,X,Y,1);}
  if(this.T-this.saktan<1)this.me.setAlpha(T*14%2<1?.35:1);else this.me.setAlpha(1);
  if(this.bula!=null&&T-this.bula<1.4){const x=p.x-31,y=p.y-52;if(v.makinis){v.kulay('#f4e6c8');v.g.fillRoundedRect(x-2,y-1,66,14,5);v.g.fillTriangle(p.x-3,y+12,p.x+3,y+12,p.x,y+17);}else{R(v,'#3b2414',x-1,y-1,64,14);R(v,'#fffdf5',x,y,62,12);R(v,'#fffdf5',p.x-2,y+12,4,3);}this.tabiT.setVisible(true).setPosition(x+31,y+6);}else this.tabiT.setVisible(false);},
 // the dark, with a soft round light around you and around the fire. Rows of rectangles, so it is cheap on a phone
 dilim(k,cx,cy,W,Hh,n){
  const l=[[this.p.x-cx,this.p.y-12-cy,46]];if(this.siga)l.push([this.siga.x-cx,this.siga.y-6-cy,66+Math.sin(this.T*9)*1.5]);const c=`rgba(20,24,78,${(.2*n).toFixed(3)})`;if(!k.makinis)R(k,c,0,0,W,Hh);
  if(k.makinis){/* painted: fifteen faint rings that melt into one soft light, each edge a slanted line and not a stair, in the deep blue violet of a painted night */const c=`rgba(34,34,82,${(.0405*n).toFixed(4)})`,h=4,G=k.g;k.tuwid=true;R(k,`rgba(34,34,82,${(.2*n).toFixed(3)})`,0,0,W,Hh);k.fillStyle=c;const f=(x,y,w,h)=>{if(w>0&&h>0)G.fillRect(x,y,w,h);};
   for(let s=1.12;s>.5;s-=.0415){const y0=Math.max(0,Math.min(...l.map(q=>q[1]-q[2]*s))),y1=Math.min(Hh,Math.max(...l.map(q=>q[1]+q[2]*s)));if(y1<=y0){f(0,0,W,Hh);continue;}
    // the dark parts of one line across, between the lights: [from, to, from, to ...]
    const dilim=y=>{const g=[];for(const[a,q,r]of l){const z=(r*s)**2-(y-q)**2;if(z>0){const w=Math.sqrt(z);g.push([a-w,a+w]);}}g.sort((a,b)=>a[0]-b[0]);const o=[];let x=0;for(const[a,e]of g){if(a>x)o.push(x,a);x=Math.max(x,e);}if(x<W)o.push(x,W);return o;};
    f(0,0,W,y0);let y=y0,A_=dilim(y0+.01);for(;y<y1-.01;){const z=Math.min(y1,y+h),B_=dilim(z-(z===y1?.01:0));if(A_.length===B_.length)for(let i=0;i<A_.length;i+=2){const[a,b]=[A_[i],A_[i+1]],[p,q]=[B_[i],B_[i+1]];G.fillTriangle(a,y,b,y,q,z);G.fillTriangle(a,y,q,z,p,z);}else{const m=dilim((y+z)/2);for(let i=0;i<m.length;i+=2)f(m[i],y,m[i+1]-m[i],z-y);}y=z;A_=B_;}f(0,y1,W,Hh-y1);}
   k.tuwid=false;return;}
  for(const s of[1,.76,.54])for(let y=0;y<Hh;y+=4){const g=[];for(const[a,b,r]of l){const q=(r*s)**2-(y+2-b)**2;if(q>0){const w=Math.sqrt(q);g.push([Math.round(a-w),Math.round(a+w)]);}}g.sort((a,b)=>a[0]-b[0]);let x=0;for(const[a,b]of g){if(a>x)R(k,c,x,y,a-x,4);x=Math.max(x,b);}if(x<W)R(k,c,x,y,W-x,4);}}};
