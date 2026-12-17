// The screens for friends who play: share your farm, add a friend, visit.
import*as A from'./art.js';
import*as st from'./state.js';
import*as D from'./dalaw.js';
import{petsaText}from'./petsa.js';
import{MAPS,WATER,bukid}from'./maps.js';
import{sfx}from'./audio.js';
export const when=at=>{const d=Math.round((new Date().setHours(0,0,0,0)-new Date(at).setHours(0,0,0,0))/864e5);return d<1?'sent today':d<2?'sent yesterday':'sent '+d+' days ago';};
export const HELLO=['Tuloy ka! = Come in!','Kumain ka na ba? = Have you eaten?','Salamat sa dalaw! = Thank you for visiting!'];
export const kalaro=({h,pic,btn,panel})=>({
 face:f=>{A.kalaro(st.lookOfFriend(f));return pic(A.FACE('kalaro'),2,'face');},
 kalaro(){
  const l=D.friends(),msg=h('p.note',{role:'status'},''),box=h('textarea',{rows:2,placeholder:'Paste your friend’s link','aria-label':'Paste your friend’s link'}),out=h('textarea',{readonly:true,rows:3,hidden:true,'aria-label':'Your farm link'});
  const copy=async()=>{const u=D.link(st.ako());try{await navigator.clipboard.writeText(u);msg.textContent='Link copied. Paste it in a message to your friend.';}catch(e){out.hidden=false;out.value=u;out.focus();out.select();msg.textContent='Press and hold the link to copy it.';}};
  const send=async()=>{if(!navigator.share)return copy();try{await navigator.share({title:'Bukid ni Lola',text:'Dalaw ka! Come visit my farm in Bukid ni Lola.',url:D.link(st.ako())});msg.textContent='Your friend can open the link to visit.';}catch(e){if(e.name!=='AbortError')copy();}};
  const add=()=>{const r=D.addFriend(box.value,st.ako().id);if(r.why){sfx('no');msg.textContent=D.WHY[r.why];return;}sfx('good');this.kalaro();this.toast(r.f.name+(r.isNew?' is now your friend.':'’s farm is up to date.'));};
  panel('Mga kalaro: friends who play',[h('p',{},'Send your farm to a friend. When they send theirs back, you can visit each other, even without internet.'),
   h('div.dalawahan',{},btn('Send my farm',send),navigator.share?btn('Copy link',copy,'plain'):null),out,msg,
   h('p.note',{},'The link holds your name in the game, your look, your farm and your animals, as they are right now. Anyone with the link can look. Nobody can change your farm.'),
   h('h3',{},l.length?'Visit a friend':'No friends yet'),l.length?h('ul.rows',{},l.map(f=>h('li',{},this.face(f),h('div.what',{},h('strong',{},f.name),h('span',{},petsaText(f.buwan,f.day)+' · '+WATER[bukid(f.bukid).water][1]+' · '+when(f.at))),btn('Visit',()=>this.dumalaw(f.id),'',{'aria-label':'Visit '+f.name}),h('button.x',{type:'button','aria-label':'Remove '+f.name,onclick:()=>{sfx('tap');this.ask('Remove '+f.name+' from your friends? You can add them again with a new link.','Remove',()=>{D.dropFriend(f.id);this.kalaro();},'Keep',true);}},'✕')))):h('p.note',{},'Open a link from a friend and their farm shows up here.'),
   l.length?h('p.note',{},'You see each farm as it was when they sent it. Ask for a new link to see what has grown.'):null,
   h('h3',{},'Add a friend'),h('p.note',{},'Open their link, or paste it here. If you play from an iPhone Home Screen icon, paste it.'),box,btn('Add friend',add,'plain')],{onclose:()=>this.ako()});
 },
 // ride to a friend's farm. Your own farm waits, saved, until you come back
 dumalaw(id){
  const f=D.friend(id),sc=this.scene;if(!f||sc.fade||st.visiting())return;const title=!sc.live;this.incoming=null;
  if(!title)sc.save();this.closeAll();sc.live=true;sc.fromTitle=title;document.body.classList.add('playing');
  sc.go('farm',0,0,'l',()=>{st.visit(f);const o=MAPS.farm.o.T;sc.fade.at=[296+o[0]*16,380+o[1]*16];A.kalaro(st.lookOfFriend(f));document.body.classList.add('dalaw');});
  sc.fade.end=()=>{this.hint('Visiting '+f.name,()=>this.uwi(),['Go home',()=>this.uwi()]);this.toast(f.name+': '+HELLO[0]);};
 },
 uwi(){
  const sc=this.scene,m=st.ako();if(!st.visiting()||sc.fade)return;this.hint('');
  sc.go(m.map,m.x,m.y,'d',()=>{st.uwi();document.body.classList.remove('dalaw');});
  sc.fade.end=()=>{if(sc.fromTitle){sc.live=false;document.body.classList.remove('playing');this.hud();this.title();}else this.toast('Home again.');};
 },
 // a link was opened: at the start, or while the game is running
 linkIn(text){
  const r=D.addFriend(text,st.ako().id);if(r.why){this.toast(D.WHY[r.why]);return;}
  if(!this.scene?.live){this.incoming=r.f.id;if(this.scene)this.title();return;}
  if(this.busy()||st.visiting()||this.scene.act||this.scene.fade)return this.toast(r.f.name+'’s farm is saved with your friends.');
  this.ask(r.f.name+' sent you a farm. Visit now?','Visit',()=>this.dumalaw(r.f.id),'Later');
 }
});
