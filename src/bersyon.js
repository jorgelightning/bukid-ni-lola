// The version players see in the menu. Raise N and change the words every time you publish.
export const N=25,ARAW='December 16, 2026';
export const BAGO=['Lola can walk new players through the first steps on the farm, with arrows that show where to tap.','Lessons from Lola, with moving pictures: growing food, where to get seeds, earning pesos, lakas, the house and the animals. Tap ☰, then How to play, or ask Lola in the house.','Seeds come in paper packets now. The picture shows what will grow.'];
export const DATI=['Sakay! Ride the kalabaw around your farm once she has 6 hearts. Tap her, then Sakay.','Plow from her back: pick Araro, touch the field to see the row, and let go.','She is faster than walking. Tap Baba to get off.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
