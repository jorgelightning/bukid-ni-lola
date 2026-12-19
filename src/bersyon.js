// The version players see in the menu. Raise N and change the words every time you publish.
export const N=50,ARAW='December 19, 2026';
export const BAGO=["Fixed: if your phone had a save code but no account, there was no way to sign in. Now Sign in shows on the first screen and in Settings whenever you are not signed in. Settings says what each button is for: Sign in if you already have an account, or Add a name and password to make one for this farm."]
export const DATI=["Buying land is easier to picture. When you ask Kapitan Rey, he shows your farm with the new piece in place, as a field, fruit trees or a fish pond, before you buy. Right after you buy, your new land shines in the picture. When you are short of money, he tells you how much more, and the line at the top counts it down. The wooden signs on your land are gone: tap the land itself to call the bayanihan, feed or catch the fish, or see your trees."];
// Asks the website which version is newest and what is new in it. Gives 0 when there is no internet.
export let susunod=[];
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});if(!r.ok)return 0;const t=await r.text();try{susunod=JSON.parse((t.match(/^\/\/ BAGO=(.*)$/m)||[0,'[]'])[1]);}catch(e){susunod=[];}return+(t.match(/BERSYON=(\d+)/)||[0,0])[1];}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
