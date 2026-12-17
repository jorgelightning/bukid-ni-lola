// The version players see in the menu. Raise N and change the words every time you publish.
export const N=23,ARAW='December 16, 2026';
export const BAGO=['The dagat: a beach past the pier in the bayan. Follow the sand to the sign with a wave on it.','Surf with Kai. Listen for left, middle, right and jump in Tagalog, and steer that way.','Pick a board color, and read the sign: the waves are small, just right or big each day.','Kabibe (seashells) to find, sell, or turn into a shell chime and a beach umbrella for your farm.'];
export const DATI=['The gubat: a wild forest past the edge of your farm. Follow the road to the sign with a tree on it.','Wood, stone, bamboo, mushrooms and honey that grow back, and 3 new dishes to cook with them.','Eight wild animals to meet. Learn their names, and some will visit your farm by day.','Night creatures after 6 pm, only in the gubat. You choose how many, or none.'];
// Asks the website which version is newest. Gives 0 when there is no internet.
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});return r.ok?+((await r.text()).match(/BERSYON=(\d+)/)||[0,0])[1]:0;}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
