// The version players see in the menu. Raise N and change the words every time you publish.
export const N=17,ARAW='December 16, 2026';
export const BAGO=['Listahan ni Lola: three goals are open, and you can swap any of them.','Easy to see: big letters, signs on plants, fewer words. Find it in the menu.','Totoy and Nene can water and pick for you. Tap them by the field.','Palamuti: eight decorations for your farm.','Set food aside safely for the big feast.','Usap po tayo: make a Tagalog sentence with your neighbors.'];
export const DATI=['This version number, so you can see when the game is updated.','Fixed: on a new farm, the kalendaryo could show rain on a dry first day.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
