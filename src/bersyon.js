// The version players see in the menu. Raise N and change the words every time you publish.
export const N=21,ARAW='December 16, 2026';
export const BAGO=['Every shop looks like your bayong now: pictures, prices, and one place to choose how many.','The button shows what you will pay before you tap it.','Kitchen things at Aling Nena tell you which dishes they are for.'];
export const DATI=['Selling with pockets, and a price on every picture.','A bell for news, and small notes instead of pop-ups.','A bayong with five pockets.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
