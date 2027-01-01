// Version 124: placing the big things Mang Isko moves or builds (poso, balon, punlaan, tindahan), and since version 125 the pond you dig with Mang Ben. You are still in the bayan; only the view
// goes to your farm. The thing hangs from your finger like a decoration does: green where it fits, red where it does not. The rules are in state.js
import{A,G,gawa}from'./pintamenu.js';
import*as st from'./state.js';
import{MAPS}from'./maps.js';
import{ui}from'./ui.js';
import{sfx}from'./audio.js';
const totoo=c=>c._p?c._p():c; // over the painted farm hangs the painted thing
// a pond of its real size, drawn as the farm draws one
const LAWA=()=>{const[w,h]=st.HAWAK.lawa.laki,sa=(x,y)=>x>=0&&y>=0&&x<w&&y<h,M={...MAPS.farm,ground:(x,y)=>sa(x,y)?'w':'g',lawa:sa},c=gawa(w*16,h*16,4,(g,A)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)A.drawTile(g,x,y,M,{},st.S.season);});c._k='hawak-lawa'+st.S.season;return c;};
export const lipatan={
 // o = {k: which one of st.HAWAK, tanong and oo: the question and its yes, gawin(x,y): pay and move, '' or why not, tapos: after it is done, balik: after changing your mind}
 lipatSimula(o){if(this.fade||this.lipatan)return;ui.closeAll();this.stop();this.keys=[];this.hold=false;sfx('door');const p=this.p;
  this.fade={t:0,mid:()=>{this.lipatan={...o,mula:[this.map,p.x,p.y,p.d],hawak:false,T:0};document.body.classList.add('lipatan');this.lipatPasok();
   ui.hint('Drag the '+st.HAWAK[o.k].n+' where you want it.',()=>this.lipatHuwag(),['Cancel',()=>this.lipatHuwag(),'plain']);}};},
 // the farm, with what you are moving in your hand and its old place faded
 lipatPasok(){const L=this.lipatan,k=L.k,q=st.HAWAK[k],[x,y]=q.una()||[1,4],[w,h]=q.laki,X=x*16+w*8,Y=(y+h)*16;this.enter('farm',X,Y,'d');Object.assign(this.p,{x:X,y:Y});this.off=null;L.cam=null;
  this.malaki[k]?.setAlpha(.3);L.libre=new Set();const F=MAPS.farm;for(let b=4;b<F.h-1;b++)for(let a=0;a<F.w;a++)if(!q.tile(a,b))L.libre.add(a+','+b);
  const c=k==='poso'?A.OBJ('poso'):k==='balon'?G.BALON():k==='punla'?G.PUNLAAN():k==='lawa'?LAWA():this.tindaPic();
  this.multoAlis();this.multo={k,t:null,ok:false,img:this.add.image(0,0,this.tex(totoo(c))).setOrigin(.5,1).setAlpha(.78).setDepth(9e5),kahon:this.add.rectangle(0,0,w*16,h*16,0x3fbf4f,.45).setOrigin(0).setDepth(k==='lawa'?9e5+1:9e5-1).setStrokeStyle(1,0xfffdf5,.9)};this.lipatLagay(x,y);},
 lipatLagay(x,y){const m=this.multo,q=st.HAWAK[m.k],[w,h]=q.laki;if(m.t&&m.t.x===x&&m.t.y===y)return;const r=q.kasya(x,y),dati=q.dati()?.join()===x+','+y;m.t={x,y};m.ok=r===true;m.msg=m.ok?'':r;
  m.img.setPosition(x*16+w*8,(y+h)*16+(m.k==='punla'?3:0)).setTint(m.ok||dati?0xffffff:0xff8a7a);m.kahon.setPosition(x*16,y*16).setFillStyle(m.ok?0x3fbf4f:dati?0xffd257:0xe5503f,m.ok||dati?m.k==='lawa'?.2:.45:.75);if(m.k==='lawa')m.kahon.setStrokeStyle(3,m.ok?0x2fd33f:0xc22a1c,1);},
 lipatAbala(){return!!this.fade||this.lipatan.tapos_||!!document.querySelector('.veil,.talkveil');},
 // the finger holds the lowest row of it, as with a decoration
 lipatDown(e){if(this.lipatAbala())return;this.lipatHawak(true);this.lipatan.T=0;const u=document.getElementById('ulap');if(u)u.hidden=true;this.lipatSunod(e);},
 lipatSunod(e){const L=this.lipatan;if(!L.hawak||!e.isDown||!this.multo||this.lipatAbala())return;const c=this.cameras.main,z=c.zoom,[w,h]=st.HAWAK[L.k].laki;this.lipatLagay(Math.floor((e.x/z+c.scrollX)/16)-(w-1>>1),Math.floor((e.y/z+c.scrollY)/16)-h+1);},
 // while it is held the bars let the finger through (style.css), or Phaser stops following it over them
 lipatHawak(v){this.lipatan.hawak=v;document.body.classList.toggle('lipathawak',v);},
 lipatBitaw(){const L=this.lipatan,m=this.multo;if(!L.hawak)return;this.lipatHawak(false);if(!m||this.lipatAbala())return;const{x,y}=m.t,[w,h]=st.HAWAK[L.k].laki,sa={x:x*16+w*8,y:y*16+h*16};
  if(!m.ok){sfx('no');for(let i=0;i<w;i++)this.pula(x+i,y+h-1);return ui.toast(m.msg,sa);}
  sfx('tap');ui.ask(L.tanong,L.oo,()=>{const r=L.gawin(x,y);if(r){sfx('no');return ui.toast(r,sa);}this.lipatTapos([x*16+w*8,y*16+h*8]);});document.querySelector('.veil')?.classList.add('low');},
 // it stands: look at it a moment, then back to the one you asked
 lipatTapos(at){const L=this.lipatan,c=L.cam;L.tapos_=true;ui.hint('');this.multoAlis();this.enter('farm',this.p.x,this.p.y,'d');Object.assign(this.p,{x:at[0],y:at[1]+8});this.off=null;L.cam=c;this.pista(at);sfx('good');setTimeout(()=>{if(this.lipatan===L)this.lipatUwi(L.tapos);},1900);},
 lipatHuwag(agad){const L=this.lipatan;if(!L||!agad&&this.lipatAbala())return;if(agad){this.lipatAlis();st.S.map=this.map;return;}this.lipatUwi(L.balik);},
 lipatAlis(){this.multoAlis();this.lipatan=null;document.body.classList.remove('lipatan','lipathawak');ui.hint('');this.off=null;},
 lipatUwi(then){const[m,x,y,d]=this.lipatan.mula;sfx('door');ui.hint('');this.fade={t:0,mid:()=>{this.lipatAlis();this.map='';this.enter(m,x,y,d);this.save();},end:then};},
 // the view is yours: hold near an edge and it slides that way, let go and it makes room around what you hold
 lipatCam(tx,ty,W,H,w,h,z,d){const L=this.lipatan,c=L.cam||(L.cam={x:tx,y:ty}),e=this.input.activePointer,dt=this.dt||0,top=Math.min(90*d,H*.3),low=Math.min(90*d,H*.3),t=this.multo?.t;let slid=false;if(L.hawak&&!e.isDown)this.lipatHawak(false);/* the touch was taken away (a call, a system swipe): just let go */
  if(L.hawak&&e.isDown){const ex=e.x/z,ey=e.y/z,m=Math.max(26,W*.15),ax=ex<m?-1:ex>W-m?1:0,ay=ey<top+m*.7?-1:ey>H-low-m*.7?1:0;if(ax||ay){if((L.T+=dt)>.3){c.x+=ax*110*dt;c.y+=ay*110*dt;slid=true;}}else L.T=0;}
  else if(t){const[a,b]=st.HAWAK[L.k].laki,keep=(v,p,lo,hi)=>p-v<lo?p-lo:p-v>hi?p-hi:v,mx=Math.min(W*.3,96),g=Math.max(1,220*dt),panel=document.querySelector('.veil')?H*.45:low+30,X=keep(c.x,t.x*16+a*8,mx,W-mx),Y=keep(c.y,t.y*16+b*8,top+40,H-panel);c.x+=Math.max(-g,Math.min(g,X-c.x));c.y+=Math.max(-g,Math.min(g,Y-c.y));}
  c.x=W<w?Math.max(0,Math.min(c.x,w-W)):tx;c.y=H<h?Math.max(-32,Math.min(c.y,h-H)):ty;const s=v=>Math.round(v*z)/z;this.at={x:s(c.x),y:s(c.y)};this.off={x:0,y:0};this.cameras.main.setScroll(this.at.x,this.at.y);if(slid)this.lipatSunod(e);},
 // a dot on every open tile, as with the Palamuti tool
 lipatPaint(g){const L=this.lipatan;if(!L?.libre||L.tapos_)return;for(const k of L.libre){const[x,y]=k.split(',').map(Number);A.R(g,'#fffdf5',x*16+7,y*16+7,2,2);}},
};
