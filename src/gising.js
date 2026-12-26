// Keeps the game awake. One error in one frame used to stop the picture for good; now the job that failed
// is dropped, the game goes on, and the error is written down on this device so a player can report it.
import*as ber from'./bersyon.js';
const K='bukid-mali',basa=()=>{try{return JSON.parse(localStorage.getItem(K))||[];}catch(e){return[];}};
let huli='',bilang=0;
export const tala=(e,saan='')=>{const t=((e&&(e.stack||e.message))||String(e)).replace(/https?:\/\/[^\s)]*\/(src|vendor)\//g,'').split('\n').slice(0,4).map(q=>q.trim()).join(' < ').slice(0,420);
 if(t===huli||bilang>30)return;huli=t;bilang++;console.error(e);
 try{localStorage.setItem(K,JSON.stringify([...basa(),{v:ber.N,w:new Date().toISOString().slice(0,16),s:saan,t}].slice(-5)));}catch(q){}};
// what a player can send: the version, the kind of phone and the last errors. No names, no farm
export const ulat=()=>['Bukid ni Lola, version '+ber.N,navigator.userAgent,innerWidth+' x '+innerHeight+', '+(devicePixelRatio||1),...(basa().length?basa().map(m=>'['+m.v+' '+m.w+'] '+m.s+': '+m.t):['No errors written down.'])].join('\n');
addEventListener('error',e=>e.error&&tala(e.error,'page'));addEventListener('unhandledrejection',e=>tala(e.reason,'later'));
// every frame goes through here
export const bantay=s=>{let sunod=0;
 const g=s.game,l=g.loop,f=l.callback;l.callback=(t,d)=>{try{f(t,d);}catch(e){tala(e,'engine '+s.map);}};
 // the picture should move at least every few seconds while the game is in front. If not, start the clock again
 let T=-1,n=0;setInterval(()=>{if(document.hidden){n=0;T=-1;return;}if(l.frame!==T){T=l.frame;n=0;return;}if(++n===3){n=0;tala(new Error('picture stopped, '+(g.renderer.contextLost?'graphics lost':'clock')),s.map);l.sleep();l.wake();}},1000);
 return(k,fn)=>{try{fn();if(k==='step')sunod=0;}catch(e){tala(e,k+' '+s.map);if(k!=='step')return;
  // let go of whatever the farmer was doing. If it keeps failing, put them back by the door of the same place
  s.act=null;s.cur=null;s.q=[];s.path=[];s.pend=[];s.row=null;s.hold=false;s.parts=[];if(++sunod===20){try{s.mode=null;s.nap=null;s.fade=null;s.lipatHuwag?.(true);s.go('farm',104,130,'d');}catch(q){tala(q,'door');}}}};};
