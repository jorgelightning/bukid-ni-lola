// The version players see in the menu. Raise N and change the words every time you publish.
export const N=48,ARAW='December 19, 2026';
export const BAGO=["A little dot by your picture tells you if your farm is safely online. Green with a tick: saved. Yellow with three dots: new play is waiting to be sent. Red with a slash: it could not be sent for about a minute, so it is safe on this phone only for now. Grey with a dash: not signed in. Tap the dot to read one line, with a button such as Save now or Try again. The same dot shows on the first screen and at the top of Settings. The first time it turns red, Lola tells you not to worry."];
export const DATI=["Signing in is easier to find. The first screen has one Sign in button, and you can make an account from there. Settings starts with My account. After you sign out, the game remembers your account name, so next time you only type your password. New: Save my farm offline, on the first screen and in Settings. Tap it to copy a backup code of your whole farm and keep it in your notes. It works without internet."];
// Asks the website which version is newest and what is new in it. Gives 0 when there is no internet.
export let susunod=[];
export const latest=async()=>{try{const r=await fetch('./sw.js',{cache:'no-store'});if(!r.ok)return 0;const t=await r.text();try{susunod=JSON.parse((t.match(/^\/\/ BAGO=(.*)$/m)||[0,'[]'])[1]);}catch(e){susunod=[];}return+(t.match(/BERSYON=(\d+)/)||[0,0])[1];}catch(e){return 0;}};
// Waits until the new copy is fully saved on the device, so a lost signal cannot leave half a game.
export const kunin=async()=>{const g=await navigator.serviceWorker?.getRegistration();if(!g)return true;await g.update();const w=g.installing||g.waiting;
 if(w)await new Promise((ok,no)=>{const f=()=>w.state==='activated'?ok():w.state==='redundant'&&no(new Error('not saved'));w.addEventListener('statechange',f);setTimeout(()=>no(new Error('slow')),60000);f();});return true;};
