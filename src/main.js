import{dice}from'./maps.js';
import*as st from'./state.js';
import{Play,view}from'./play.js';
import{ui}from'./ui.js';
import{simula,kapag,naka,Z,hilaw,gising,hindiPa,pagAlis,ipadala}from'./kodigo.js';
// The canvas is drawn at the screen's own sharpness. Each game pixel is a whole number of screen
// pixels (view.z), and movement steps by one screen pixel, so walking is smooth on any phone.
const size=()=>{const w=innerWidth,h=innerHeight,d=devicePixelRatio||1,t=Math.max(2,Math.min(4,Math.min(w,h)/156)),z=view.z=Math.max(1,Math.round(t*d));return{w:Math.ceil(w*d),h:Math.ceil(h*d),z:1/d};};
// version 118: drawing the picture is nearly all of the work the game does. Behind a menu or a mini game the farm is dimmed and nothing on it
// needs to move, so it is drawn only now and then (and hardly at all when the menu covers the screen). The game itself keeps running as before.
let pilit=0;const tipid=g=>{const V=document.getElementsByClassName('veil'),buo=g.step,wala=g.headlessStep;let n=0,v=null,k=6;
 g.step=function(t,d){const e=V[0];if(!e||e.classList.contains('low')||pilit>0){if(pilit>0)pilit--;v=null;return buo.call(this,t,d);}
  if(e!==v||n%30===0){if(e!==v)n=0;v=e;const r=e.querySelector('.panel')?.getBoundingClientRect();k=r&&r.width*r.height>=innerWidth*innerHeight*.8?30:6;}
  return(++n%k===0?buo:wala).call(this,t,d);};};
const start=()=>{
 st.angkinin();const iba=()=>{if(st.nasaIba())ui.ibangBintana();};addEventListener('storage',iba);document.addEventListener('visibilitychange',iba);setInterval(iba,1e4);
 const raw=hilaw();if(!st.load())st.newGame(dice());else gising(raw);const v=size();
 // a friend's farm arrives after the # in the link. It is taken out of the address once it is saved
 const link=()=>{const t=location.hash;if(!t.startsWith('#dalaw='))return;history.replaceState(null,'',location.pathname+location.search);ui.linkIn(t);};addEventListener('hashchange',link);link();
 const game=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:v.w,height:v.h,zoom:v.z,backgroundColor:'#1c120c',pixelArt:true,roundPixels:false,powerPreference:'high-performance',banner:false,audio:{noAudio:true},scale:{mode:Phaser.Scale.NONE},input:{activePointers:1},callbacks:{postBoot:tipid},scene:[Play]});
 // version 105, a safety net: when a new finger comes down, a finger the canvas still thinks is down but that is not on the glass any more is let go
 addEventListener('touchstart',e=>{const m=game.input?.manager,on=[...e.touches].map(t=>t.identifier);for(const p of m?.pointers||[])if(p.id>0&&p.active&&!on.includes(p.identifier)){p.active=false;p.isDown=false;p.buttons=0;}},true);
 const fit=()=>{const n=size();game.scale.setZoom(n.z);game.scale.resize(n.w,n.h);pilit=3;};addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));
 const keep=()=>{if(ui.scene?.live)ui.scene.save();};document.addEventListener('visibilitychange',()=>{if(document.hidden)keep();else if(ui.scene?.live&&!st.visiting()){ui.kodigoBumalik(st.away());setTimeout(()=>ui.kodigoSuri?.('focus'),1500);}});addEventListener('pagehide',keep);
 // is there a newer version? Asked at the start, when the player comes back, and now and then
 const tingnan=()=>ui.tingnan();setTimeout(tingnan,1500);setInterval(tingnan,6e5);addEventListener('online',tingnan);document.addEventListener('visibilitychange',tingnan);
 for(const k of['bag','ako','menu','balita'])document.getElementById(k).onclick=()=>ui.scene.nap||ui.scene.fade||st.visiting()||ui[k]();
 // the online copy (only when the service address is set in kodigo.js)
 simula();kapag(()=>{ui.kodigoDot?.(true);if(naka()?.two)ui.kodigoSuri?.('two');});addEventListener('focus',()=>ui.kodigoSuri?.('focus'));setInterval(()=>ui.kodigoSuri?.('timer'),6e4*Z);setInterval(()=>ui.kodigoDot?.(true),1e4);
 // version 122: leaving before the farm is online. Closing the window asks first (the browser's own question); going back warns once and saves, and a second back within a few seconds leaves anyway
 addEventListener('beforeunload',e=>{keep();if(hindiPa()){ipadala('alis');e.preventDefault();e.returnValue='';}});
 {let bitag=0,kusa=0,huli=0;const lagay=()=>{try{history.pushState({bukid:1},'');bitag=1;}catch(e){}},ayos=()=>{if(!ui.scene?.live)return;const d=hindiPa();if(d&&!bitag)lagay();else if(!d&&bitag&&Date.now()-huli>6000){kusa=1;bitag=0;history.back();}};
  setInterval(ayos,5000);addEventListener('popstate',()=>{if(kusa){kusa=0;return;}bitag=0;if(pagAlis(hindiPa(),huli)==='babala'){huli=Date.now();lagay();ipadala('alis');ui.toast('Sandali! Wait: your farm is not saved online yet. Saving now. Go back again to leave anyway.');}else history.back();});}
 document.getElementById('sd').onclick=()=>ui.scene.nap||ui.scene.fade||st.visiting()||ui.kodigoTip();
 if(['localhost','127.0.0.1'].includes(location.hostname))window.dbg={game,ui,st};
};
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='TEXTAREA')e.preventDefault();});document.addEventListener('gesturestart',e=>e.preventDefault());
Promise.race([document.fonts.load('20px "Bukid Tanda"','★'),new Promise(r=>setTimeout(r,1500))]).finally(start);
navigator.storage?.persist?.().catch(()=>{});
// Offline copy. "ready" means every file is stored on this device.
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{window.offlineReady=true;}).catch(()=>{});
