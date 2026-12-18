// The version players see in the menu. Raise N and change the words every time you publish.
export const N=32,ARAW='December 18, 2026';
export const BAGO=['Mang Ben digs a fish pond with you and brings the small fish. Ask him at his stall: Tungkol po sa palaisdaan.','Aling Puring gives you seedlings for fruit trees. Ask her at her stall: Mga punla po para sa lupa ko.','Friends of Mang Ben pay less for fish, and friends of Aling Puring get trees that bear fruit sooner.'];
export const DATI=['You now ask Kapitan Rey about new land. He is at the plaza in the bayan. Say: Tungkol po sa lupa.','Friends of the town pay less: every heart with Kapitan Rey takes 2% off the land.','Kapitan Rey comes to the bayanihan too.','A bigger farm! Three pieces of wild land are for sale below your farm. Look for the signs.','Clear new land yourself, or cook for the neighbors and they clear it: Bayanihan.','New land can be more field, six fruit trees you choose, or a fish pond.','Fences now cost 1 wood, join each other, and have a gate: Tarangkahan.'];
// Asks the website which version is newest and what is new in it. Gives 0 when there is no internet.
export let susunod=[];
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});if(!r.ok)return 0;const t=await r.text();try{susunod=JSON.parse((t.match(/^\/\/ BAGO=(.*)$/m)||[0,'[]'])[1]);}catch(e){susunod=[];}return+(t.match(/BERSYON=(\d+)/)||[0,0])[1];}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
