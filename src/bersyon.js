// The version players see in the menu. Raise N and change the words every time you publish.
export const N=20,ARAW='December 16, 2026';
export const BAGO=['Selling is tidy now. The crate has the same pockets as your bayong, with a price on every picture.','Choose how many, see what you will earn, then sell.','Aling Puring shows the three things she wants today first.','Fixed: the game now tells you the right market days and liga days.'];
export const DATI=['A bell for news, and small notes instead of pop-ups.','A bayong with five pockets.','Cook with your hands, three steps for every dish.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
