// Riding the kalabaw: calling her, getting on and off, the buttons while you ride, and her front and back.
import*as A from'./art.js';
import*as st from'./state.js';
import{ui}from'./ui.js';
import{sfx}from'./audio.js';
import*as B from'./bayan.js';
import{MAPA}from'./pinta.js';import{PA}from'./pintabukid.js';
const{mk,art,R,O,L}=A;
export const TAAS=17; // how high you sit
// her front (d) and back (u). You sit behind her head, so these are drawn over you
export const KALH=(fr,d)=>art('kalh'+fr+d,()=>mk(34,34,g=>{
 const s=fr===1?1:fr===3?-1:0,legs=(y,c)=>{for(const[x,k]of[[9,1],[21,-1]]){const up=s===k;R(g,c,x,y,4,up?8:11);R(g,'#2b2a33',x,y+(up?6:9),4,2);}};legs(d==='d'?19:21,'#3f434f');
 if(d==='d'){O(g,'#6d7280',17,17,9,8);O(g,'#8b91a0',17,12,6,3);L(g,'#f0e8d0',11,14,4,11,3);L(g,'#f0e8d0',4,11,3,6,2);L(g,'#f0e8d0',23,14,30,11,3);L(g,'#f0e8d0',30,11,31,6,2);const y=s?1:0;
  O(g,'#6d7280',17,18+y,6,6);R(g,'#6d7280',8,16+y,4,3);R(g,'#f0a8a0',9,17+y,2,1);R(g,'#6d7280',23,16+y,4,3);R(g,'#f0a8a0',24,17+y,2,1);R(g,'#a5aab6',13,21+y,8,6);R(g,'#4b4f5c',14,23+y,1,2);R(g,'#4b4f5c',19,23+y,1,2);for(const x of[12,20]){R(g,'#2b1a12',x,16+y,2,3);R(g,'#fff',x,16+y,1,1);}}
 else{O(g,'#6d7280',17,18,10,9);O(g,'#8b91a0',17,13,7,3);R(g,'#5c616e',16,19,2,7);L(g,'#4b4f5c',17,13,17+s*2,24,2);R(g,'#4b4f5c',16+s*2,24,3,4);}
}));
// the plow, and a foot stepping down
export const IKON={araro:()=>art('ikararo',()=>mk(24,24,g=>{L(g,'#2b1a12',2,6,15,16,4);L(g,'#b98955',2,6,15,16,2);L(g,'#2b1a12',13,16,20,3,4);L(g,'#b98955',13,16,20,3,2);R(g,'#2b1a12',8,14,10,8);R(g,'#a4adb5',9,15,8,6);R(g,'#e3e8eb',9,15,8,2);R(g,'#8a5a35',3,21,18,2);})),
 baba:()=>art('ikbaba',()=>mk(24,24,g=>{R(g,'#2b1a12',9,2,7,10);R(g,'#3b62a8',10,2,5,9);R(g,'#2b1a12',8,11,12,6);R(g,'#8a4a24',9,12,10,4);R(g,'#b9703c',9,12,6,1);for(const i of[0,1,2])R(g,'#e5503f',2+i,15+i*2,5-i*2,2);R(g,'#e5503f',3,8,3,7);R(g,'#6dbb49',2,20,20,3);}))};
// ---- version 64: the jeep stop moved on old farms. Version 163: the owner had the UFO scene taken out; the stop is simply at its new place
// the news the next morning, in Kapitan Rey's words
export const BALITA_DYIP=w=>{const tl=w==='lawa'?'lawa':'dagat',en=w==='lawa'?'pond':'sea';return['Apo, inilipat ng barangay ang hintuan ng dyip sa kabilang dulo ng bukid mo, malayo sa '+tl+'. Bumabaha kasi doon.',
 'Apo, the barangay moved the jeep stop to the other end of your farm, away from the '+en+'. It floods there.'];};
export const sakay={
 // ---- version 72: the jeep drives in at 6 am and leaves at 6 pm. dyipStep compares the picture with the clock
 // (st.dyipDito): a jeep that should be here drives in, one that should be gone drives off
 dyipSimula(){const S=st.S,d=st.dyipDito(),umaga=S.intro&&S.ufo&&S.min<420&&!st.visiting()&&this.dyipAraw!==st.today();
  this.biyahe=null;this.uwiGabi=!!this.hatid;this.jeepX=this.jeepImg.x;this.dyipLitaw(d?!umaga:this.uwiGabi);if(d)this.dyipAraw=st.today();this.hatid=false;},
 dyipLitaw(on){this.jeepImg.setVisible(on);for(const q of this.dongImg)q.setVisible(on);},
 dyipStep(dt){if(this.fade||!this.live||!this.jeepImg)return;const d=st.dyipDito(),B0=this.biyahe,im=this.jeepImg;
  if(!B0){if(d===im.visible||ui.busy())return;
   if(!d&&!this.uwiGabi)ui.toast('Umalis na ang dyip. The jeepney left. Back at 6 am.');this.uwiGabi=false;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return this.dyipLitaw(d);
   sfx('busina');this.biyahe={t:0,d};if(d)im.setVisible(true);else for(const q of this.dongImg)q.setVisible(false);}
  const b=this.biyahe,layo=this.M.dyip?.flip?-48-this.jeepX:this.M.w*16+48-this.jeepX;b.t+=dt;
  const q=Math.max(0,Math.min(1,(b.t-(b.d?0:.7))/3)),k=b.d?(1-q)*(1-q):q*q;im.setPosition(Math.round(this.jeepX+layo*k),im.y);
  if(q>=1){im.setPosition(this.jeepX,im.y);this.biyahe=null;this.dyipLitaw(b.d);}},
 dyipGabi(){const D=this.M.dyip;st.S.ufo=1;this.save();if(!D)return;
  const[tl,en]=BALITA_DYIP(this.M.water);ui.ibalita({k:'dyip',p:'mukha:rey',t:'Kapitan Rey: the jeep stop moved',s:'Your paths are the same. Only the stop is new.'},true);
  ui.speak({who:'rey',name:'Kapitan Rey',text:tl,en,reps:[{t:'Ay, salamat po!',en:'oh, thank you',w:['salamat']}]});},
 get kal(){return this.pets.find(q=>q.k==='kal');},
 // call her: she walks to you, then you hop on. araro = start with the plow already on
 tawagin(araro){if(this.sakayan||this.tawag||!this.kal)return;this.plowMode(false);this.tawag={araro};sfx('moo');ui.hud();ui.hint(st.petName('kal')+' is coming to you',()=>this.hindiNa());},
 hindiNa(){this.tawag=null;ui.hint('');ui.hud();},
 tawagStep(dt){
  const kal=this.kal,p=this.p;if(!kal)return;
  if(!this.tawag){if(this.came){this.came=false;kal.home=true;kal.vx=0;}return;}
  this.came=true;kal.home=false;kal.to=null;const x=p.x+(kal.x<p.x?-26:26),dx=x-kal.x,dy=p.y-kal.y,m=Math.hypot(dx,dy);
  if(m>3){const n=Math.min(m,(m>150?175:115)*dt);kal.x+=dx/m*n;kal.y+=dy/m*n;kal.vx=dx||1;if(Math.abs(dx)>3)kal.f=dx>0;return;}
  if(!this.cur&&!this.q.length&&!this.act&&!this.keys.length&&!ui.busy()&&!this.fade)this.akyat();},
 akyat(){const kal=this.kal,a=this.tawag;this.tawag=null;ui.hint('');this.stop();this.keys=[];ui.kamay();kal.busy=true;kal.vx=0;kal.f=kal.x<this.p.x;this.sakayan={kal,up:0,x:kal.x,y:kal.y,araro:a&&a.araro};sfx('pick');ui.hud();},
 // she stays under you all the time
 sakayStep(dt){
  const s=this.sakayan,p=this.p,k=s.kal;if(s.up<1){s.up=Math.min(1,s.up+dt/.42);k.x=s.x+(p.x-s.x)*s.up;k.y=s.y+(p.y-s.y)*s.up;p.d=k.f?'r':'l';
   if(s.up>=1){const una=st.learn(['sakay']).length;ui.toast(una?'Sakay = ride. Tap anywhere and she takes you there.':'Sakay na! Tap where you want to go.');if(s.araro)this.plowMode(true);ui.hud();}return;}
  k.x=p.x;k.y=p.y;if(p.d==='l'||p.d==='r')k.f=p.d==='r';},
 // step down next to her, on ground where you can stand. She walks home by herself
 bumaba(tahimik){
  const s=this.sakayan;if(!s)return;const p=this.p,k=s.kal;if(this.mode)this.plowMode(false);this.sakayan=null;k.busy=false;k.vx=k.vy=0;this.came=true;this.act=null;
  const a=p.d==='l'?1:-1;for(const[x,y]of[[a*24,0],[-a*24,0],[0,14],[0,-16],[a*16,13],[-a*16,13],[a*16,-14],[-a*16,-14]])if(this.free(p.x+x,p.y+y)&&this.clearTo([p.x+x,p.y+y])){p.x+=x;p.y+=y;break;}
  if(!tahimik){sfx('pick');this.stop();}ui.hud();},
 // the picture of her while you ride
 larawan(q){const p=this.p,s=this.sakayan;return s&&s.up>=1&&(p.d==='u'||p.d==='d')&&!(this.act&&this.act.plow)?(MAPA[this.map]?PA.KALH:KALH)(q.fr||0,p.d):(MAPA[this.map]?PA:A).KAL(q.fr||0,q.f);},
 // the araro behind her: up while you ride, in the soil while she pulls
 araroPaint(){
  const s=this.sakayan;if(!s||s.up<1||!(this.mode==='plow'||(this.act&&this.act.plow)))return;const g=this.toolG,p=this.p,on=!!this.act,d=p.d==='u'||p.d==='d'?0:p.d==='r'?1:-1,x=p.x,y=p.y;g.depth(p.y-.2);
  if(d){const b=x-d*34,z=on?y-2:y-6;L(g,'#2b1a12',x-d*18,y-12,b,z-1,4);L(g,'#b98955',x-d*18,y-11,b,z,2);L(g,'#2b1a12',b,z,b-d*7,z-13,4);L(g,'#b98955',b,z+1,b-d*7,z-12,2);R(g,'#2b1a12',b-3,z-1,7,6);R(g,'#a4adb5',b-2,z,5,on?3:4);}
  else if(p.d==='u'){g.depth(p.y+.3);L(g,'#b98955',x-4,y-8,x,y+3,2);L(g,'#b98955',x+4,y-8,x,y+3,2);R(g,'#2b1a12',x-4,y+2,8,6);R(g,'#a4adb5',x-3,y+3,6,4);}}
};
