// Your farm: a picture of the whole place, and rolling another one on the first day (from the menu, or from Lola).
import*as A from'./art.js';
import*as B from'./bayan.js';
import*as st from'./state.js';
import{MAPS,WATER,dice,tagoTanda}from'./maps.js';
import{sfx}from'./audio.js';
// the whole farm from above, drawn once. It shows the farm that is laid down now
export const larawan=()=>{
 const M=MAPS.farm,S=st.S,c=document.createElement('canvas');c.width=M.w*16;c.height=M.h*16;const g=c.getContext('2d'),l=[],at=(b,x,y)=>[b==='J'?M.J(x):x+M.o[b][0]*16,y+M.o[b][1]*16],put=(im,x,y)=>l.push([y,im,x]),sa=(b,im,x,y)=>put(im,...at(b,x,y));
 for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)A.drawTile(g,x,y,M,S.grid,S.season);
 for(const k in S.grid){const o=S.grid[k],[x,y]=k.split(',').map(Number);if(o.k)put(A.cropArt(o.k,st.stage(o)),x*16+8,y*16+15);else if(o.t!=='soil')put(A.OBJ(o.t==='egg'?'itlog':o.t),x*16+8,y*16+16);}
 for(const[k,x,y]of M.trees)put(A.tree(k,st.treeReady(k,x,y)),x*16+8,y*16+15);S.lupa?.forEach((q,i)=>{if(!q.k)for(const[t,x,y]of st.ligawLote(i))put(A.OBJ(t),x*16+8,y*16+16);});
 sa('B',A.KUBO(),104,113);sa('B',A.LUSONG(),56,111);sa('B',A.OBJ('crate'),152,127);{const[px,py]=st.posoAt();put(A.OBJ('poso'),px*16+8,py*16+15);}sa('K',A.COOP(),216,96);sa('K',A.DUYAN(false),280,102);sa('S',A.STALL(),160,367);sa('S',A.OBJ('board'),88,367-(M.pisara||0)*16);if(!tagoTanda())sa('J',A.OBJ('sign'),408,367);sa('J',B.JEEP(!!M.dyip?.flip),368,384);sa('P',A.KAL(0,true),340,118);sa('B',A.person(A.WHO.me,'d'),104,140);
 for(const[y,im,x]of l.sort((a,b)=>a[0]-b[0]))g.drawImage(im,Math.round(x-im.width/2),Math.round(y+1-im.height));return c;};
export const sabihin=M=>{const i={kanan:'The sea is on the right.',kaliwa:'The sea is on the left.',ilog:'A river runs below the farm.',lawa:'It has its own pond.'}[M.water];return i+' '+(M.two?'Two fields with a path between.':'One wide field.')+' '+{HFR:'The house is at the top.',FHR:'The house is below the field.',HRF:'The road passes the house.'}[M.order];};
export const bukid=({h,btn,panel,close,after})=>({
 bukidMo(then){
  const box=h('div.tanaw',{}),a=h('h3',{role:'status'},''),b=h('p',{},'');
  const draw=()=>{const M=MAPS.farm,c=larawan();c.setAttribute('role','img');c.setAttribute('aria-label','Your farm from above');box.replaceChildren(c);a.textContent=WATER[M.water][0]+': '+WATER[M.water][1];b.textContent=sabihin(M);};draw();
  let lumipat=false; // after a roll you stand on the new farm, so there is no screen to go back to
  const iba=()=>{if(!st.ibangBukid(dice()))return;lumipat=true;const S=st.S;this.scene.enter('farm',S.x,S.y,'d');this.scene.save();sfx('good');draw();};
  panel('Ang bukid ninyo ni Lola',[h('div.sabi',{},a,b),box,h('p.note',{},'Every new player gets a different farm. All of them have the same number of planting tiles and fruit trees. You can roll another one today, until you start to work on the land.')],
   {small:true,locked:true,foot:[btn('Roll another',iba,'plain'),btn('Dito ako! (here)',()=>{close();after();if(!lumipat)then?.();})]});
 }});
