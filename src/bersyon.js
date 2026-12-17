// The version players see in the menu. Raise N and change the words every time you publish.
export const N=18,ARAW='December 16, 2026';
export const BAGO=['Cook with your hands: crack, slice, squeeze, pour and stir. Every dish has its own three steps.','Kalendaryo: twelve real months. Each month is one week, with one big day, from Sinulog to Pasko.','A different farm for every new player. Visit your friends to see theirs.','Your own farm stays exactly as it is.'];
export const DATI=['Three goals at once, and Easy to see for big letters.','Totoy and Nene can help in the field, and eight decorations for your farm.','Make a Tagalog sentence with your neighbors.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
