import*as st from'./state.js';
import{Play,view}from'./play.js';
import{ui}from'./ui.js';
// The canvas is drawn at the screen's own sharpness. Each game pixel is a whole number of screen
// pixels (view.z), and movement steps by one screen pixel, so walking is smooth on any phone.
const size=()=>{const w=innerWidth,h=innerHeight,d=devicePixelRatio||1,t=Math.max(2,Math.min(4,Math.min(w,h)/156)),z=view.z=Math.max(1,Math.round(t*d));return{w:Math.ceil(w*d),h:Math.ceil(h*d),z:1/d};};
const start=()=>{
 if(!st.load())st.newGame();const v=size();
 const game=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:v.w,height:v.h,zoom:v.z,backgroundColor:'#1c120c',pixelArt:true,roundPixels:false,powerPreference:'high-performance',banner:false,audio:{noAudio:true},scale:{mode:Phaser.Scale.NONE},input:{activePointers:1},scene:[Play]});
 const fit=()=>{const n=size();game.scale.setZoom(n.z);game.scale.resize(n.w,n.h);};addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));
 const keep=()=>{if(ui.scene?.live)ui.scene.save();};document.addEventListener('visibilitychange',()=>{if(document.hidden)keep();else if(ui.scene?.live)ui.balik(st.away());});addEventListener('pagehide',keep);
 document.getElementById('bag').onclick=()=>ui.scene.nap||ui.bag();document.getElementById('ako').onclick=()=>ui.scene.nap||ui.ako();document.getElementById('menu').onclick=()=>ui.scene.nap||ui.menu();
 if(['localhost','127.0.0.1'].includes(location.hostname))window.dbg={game,ui,st};
};
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='TEXTAREA')e.preventDefault();});document.addEventListener('gesturestart',e=>e.preventDefault());
Promise.race([document.fonts.load('20px "Jersey 15"'),new Promise(r=>setTimeout(r,1500))]).finally(start);
navigator.storage?.persist?.().catch(()=>{});
// Offline copy. "ready" means every file is stored on this device.
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{window.offlineReady=true;}).catch(()=>{});
