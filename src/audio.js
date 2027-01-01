// Small synth sounds and a quiet tune. Nothing to download.
import{S}from'./state.js';
import{vid}from'./boses.js';
let ac=null,step=0,next=0,vol=1,aim=1;
// the tune fades out while you doze, and comes back when you wake
export const hush=q=>{aim=q?0:1;};
const note=(f,t,d,type='square',v=.05,to)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02);};
const F={huni:t=>{[1568,2093,1760,2349,1976].forEach((f,i)=>note(f,t+i*.11,.9,'sine',.035));},hiling:t=>{note(300,t,.12,'sine',.08,120);note(1320,t+.25,.6,'sine',.04);note(1760,t+.4,.7,'sine',.035);},ramo:t=>{note(130,t,.16,'sawtooth',.05,90);note(120,t+.2,.2,'sawtooth',.05,80);},busina:t=>{for(const d of[0,.24]){note(392,t+d,.16,'square',.035);note(494,t+d,.16,'square',.03);}},moo:t=>{note(150,t,.5,'sawtooth',.035,112);note(152,t+.02,.5,'triangle',.07,114);},yapak:t=>note(95,t,.06,'triangle',.06,55),hilo:t=>{note(500,t,.7,'triangle',.07,120);},bayo:t=>{note(150,t,.14,'triangle',.22,60);note(420,t,.04,'square',.03,200);},bayo2:t=>note(110,t,.13,'triangle',.14,55),tap:t=>note(700,t,.04,'sine',.04),cut:t=>note(900,t,.09,'sawtooth',.025,300),dig:t=>note(190,t+.15,.12,'triangle',.14,70),chop:t=>note(260,t+.15,.1,'square',.05,90),break:t=>note(420,t+.15,.09,'square',.05,140),water:t=>{for(let i=0;i<5;i++)note(900+Math.random()*700,t+i*.05,.05,'sine',.03);},plant:t=>note(520,t+.1,.08,'sine',.05,700),
pick:t=>{note(660,t,.08,'square',.04);note(990,t+.08,.14,'square',.04);},coin:t=>{note(988,t,.07,'square',.04);note(1319,t+.07,.22,'square',.04);},pet:t=>{note(780,t,.08,'sine',.06,980);note(980,t+.1,.12,'sine',.05,1200);},no:t=>note(200,t,.16,'square',.04,130),door:t=>note(330,t,.2,'triangle',.08,160),goal:t=>[523,659,784,1047].forEach((f,i)=>note(f,t+i*.09,.18,'square',.04)),morning:t=>[392,523,659,784,659,784].forEach((f,i)=>note(f,t+i*.13,.24,'triangle',.08)),good:t=>note(1047,t,.18,'triangle',.1),text:t=>note(440,t,.02,'square',.012)};
const TUNE=[67,0,69,71,74,0,71,69,67,0,64,67,69,0,0,0,71,0,74,76,74,0,71,69,67,0,69,64,62,0,0,0],BASS=[43,50,55,50,40,47,52,47,45,52,57,52,38,45,50,45],hz=m=>440*2**((m-69)/12);
export const sfx=k=>{try{if(!ac){ac=new(globalThis.AudioContext||globalThis.webkitAudioContext)();next=ac.currentTime+.6;setInterval(()=>{if(!ac||ac.state!=='running'||!S||S.walaMusika||document.hidden)return;vol+=(aim-vol)*.12;if(vol<.03){next=ac.currentTime+.3;return;}if(next<ac.currentTime)next=ac.currentTime+.05;while(next<ac.currentTime+.5){const m=TUNE[step%32];if(m)note(hz(m),next,.5,'triangle',.028*vol);if(step%2===0)note(hz(BASS[(step/2)%16]),next,.6,'sine',.04*vol);step++;next+=.27;}},200);}if(ac.state==='suspended')ac.resume();if(S&&S.walaEpekto)return;F[k]&&F[k](ac.currentTime);}catch(e){}};
// ---- Spoken Tagalog: audio/tl/<line>.mp3, listed in audio/tl/list.json. A file is fetched the first time it is played
// (the service worker keeps it for offline). list.json gives each file a short stamp; a remade file has a new stamp, so phones fetch it again. A line with no file has no speaker button.
let list=null,wait=null,vnow=null;const heard=new Map();
export const voiceOn=()=>{try{return localStorage.getItem('bukid-boses')!=='off';}catch(e){return true;}};
export const setVoice=on=>{if(!on)tahimik();try{localStorage.setItem('bukid-boses',on?'on':'off');}catch(e){}};
// version 138: a person's line is spoken by itself when it comes up, unless this is switched off in the menu
export const autoOn=()=>{try{return localStorage.getItem('bukid-kusa')!=='off';}catch(e){return true;}};
export const setAuto=on=>{try{localStorage.setItem('bukid-kusa',on?'on':'off');}catch(e){}};
export const voiceReady=()=>wait||(wait=fetch('audio/tl/list.json').then(r=>r.ok?r.json():[]).then(a=>{list=new Map(Array.isArray(a)?a.map(i=>[i,'']):Object.entries(a));}).catch(()=>{list=new Map();wait=null;}));
export const hasVoice=t=>!!list&&list.has(vid(t));
export const anyVoice=()=>!!list&&list.size>0;
// plays one line; says what happened: 'ok' or 'none' (no file, or it will not load). Voice follows only the Voice switch, never Music or Sound effects: sfx('') only starts the audio context, and makes no sound
const kuhaTinig=async t=>{const id=vid(t);let b=heard.get(id);if(!b){const v=list&&list.get(id),r=await fetch('audio/tl/'+id+'.mp3'+(v?'?v='+v:''));if(!r.ok)return null;b=await ac.decodeAudioData(await r.arrayBuffer());heard.set(id,b);}return b;};
// version 139: how long, in ms, the voice that is playing (or about to) still has to go, so the next speaker can wait for it
// version 153: only what you say yourself is waited for. Anyone else's old line is cut off by the new one, so two voices never sound together
let dulo=0,parating=0,akin=false,turno=0,ngayon=[];export const tinigPa=()=>!akin?0:parating>0?600:ac?Math.max(0,(dulo-ac.currentTime)*1000):0;
export const tumutunog=t=>ngayon.includes(vid(t));
// tells the speaker buttons which line is sounding now, so the button beside it shows it
const ipaalam=l=>{ngayon=l.map(vid);try{globalThis.document?.dispatchEvent(new CustomEvent('tinig',{detail:ngayon}));}catch(e){}};
const tigil=()=>{for(const s of vnow||[]){try{s.onended=null;s.stop();}catch(e){}}vnow=[];if(ngayon.length)ipaalam([]);};
export const tahimik=()=>{turno++;dulo=0;tigil();},tahimikIba=()=>{if(!akin)tahimik();};
// a line that finishes loading after a newer one was asked for stays silent
const tugtugin=async(l,ako)=>{const my=++turno;akin=ako;sfx('');parating++;try{const bs=(await Promise.all(l.map(t=>kuhaTinig(t).then(b=>b&&[t,b]).catch(()=>null)))).filter(Boolean);if(my!==turno)return'ok';if(!bs.length)return'none';tigil();let at=ac.currentTime+.03;for(const[,b]of bs){const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(at);vnow.push(s);at+=b.duration+.18;}dulo=at-.18;ipaalam(bs.map(q=>q[0]));vnow[vnow.length-1].onended=()=>{if(my===turno)tigil();};return'ok';}catch(e){return'none';}finally{parating--;}};
// version 153: a line heard in the last five minutes is not said by itself again when its screen is opened again
const narinig=new Map();export const bagoPa=(t,ngayonNa=Date.now())=>{const k=String(t),d=narinig.get(k);if(d!==undefined&&ngayonNa-d<300000)return false;narinig.set(k,ngayonNa);return true;};
// the one door for everything that is said by itself. pilit = the sound is the question itself (listening), so only the voice switch counts
export const kusaNa=(l,pilit=false)=>{l=[l].flat();if(!voiceOn()||!pilit&&!autoOn())return Promise.resolve('patay');try{globalThis.document?.dispatchEvent(new CustomEvent('kusa-sabi',{detail:l}));}catch(e){}return tugtugin(l,false);};
export const hear=(t,ako=false)=>tugtugin([t].flat(),ako);
// version 140: one line said by itself where people speak by themselves: the driver on the ride, the calls of the mini games. Only a new line is said, and only one that has a voice
let hulingKusa='';export const sabiKusa=t=>{t=String(t||'').replace(/\s*\([^)]*\)\s*$/,'');/* 'Hintay... (wait)' is said as Hintay */if(!t||t===hulingKusa)return false;hulingKusa=t;if(!voiceOn()||!autoOn()||!hasVoice(t))return false;kusaNa(t);return true;};export const limotKusa=()=>{hulingKusa='';};
