// The version players see in the menu. Raise N and change the words every time you publish.
export const N=16,ARAW='December 16, 2026';
export const BAGO=['This version number, so you can see when the game is updated.','Fixed: on a new farm, the kalendaryo could show rain on a dry first day.'];
export const DATI=['The kalendaryo: tap the clock to see what is coming.','Pagandahin: build the dirty kitchen, balon, punlaan and bahay na bato.','Balik-sigla: help the town open again.','Story scenes at 10 hearts, clay jars, and Baul ni Lola with fish and photos.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
