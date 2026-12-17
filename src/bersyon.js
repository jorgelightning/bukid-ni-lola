// The version players see in the menu. Raise N and change the words every time you publish.
export const N=29,ARAW='December 17, 2026';
export const BAGO=['The game tells you when a new version is ready: in the bell, on the ☰ menu and on the first screen. It also says what is new.'];
export const DATI=['One small error can no longer freeze the whole game. It keeps going, and starts again by itself if it stops.','If something goes wrong: ☰, Settings, Report a problem. Copy the text and send it.'];
// Asks the website which version is newest and what is new in it. Gives 0 when there is no internet.
export let susunod=[];
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});if(!r.ok)return 0;const t=await r.text();try{susunod=JSON.parse((t.match(/^\/\/ BAGO=(.*)$/m)||[0,'[]'])[1]);}catch(e){susunod=[];}return+(t.match(/BERSYON=(\d+)/)||[0,0])[1];}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
