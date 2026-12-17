// The version players see in the menu. Raise N and change the words every time you publish.
export const N=19,ARAW='December 16, 2026';
export const BAGO=['Fewer pop-ups. Things you pick up fly into your bayong, and short notes float over your head.','A bell for news. Goals, guests, ripe words and big days wait there until you want to read them.','A tidier bayong with five pockets: food, harvest, cooking, seeds and things. Every item shows its name.','Tap a seed in the bayong to plant it right away.'];
export const DATI=['Cook with your hands, three steps for every dish.','Kalendaryo with twelve real months, one week each.','A different farm for every new player.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
