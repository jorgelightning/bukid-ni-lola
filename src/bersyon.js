// The version players see in the menu. Raise N and change the words every time you publish.
export const N=28,ARAW='December 17, 2026';
export const BAGO=['One small error can no longer freeze the whole game. It keeps going, and starts again by itself if it stops.','If something goes wrong: ☰, Settings, Report a problem. Copy the text and send it.'];
export const DATI=['When you bring something to Lola, you choose from 6 things, not your whole bayong, and each has its name.','If you do not have it yet, Lola tells you where to find it.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
