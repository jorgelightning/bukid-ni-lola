// Voice lines for Bukid ni Lola.   node tools/voice.mjs            -> counts, and which audio files are missing
//                                  node tools/voice.mjs --list     -> every line (tier, id, text)
//                                  node tools/voice.mjs --make     -> makes the missing files (needs makeOne, see below)
// Tier 1 = what the player says or chooses (build these first). Tier 2 = other short Tagalog.
import{readFileSync,readdirSync,existsSync,mkdirSync,writeFileSync}from'node:fs';
import{fileURLToPath,pathToFileURL}from'node:url';
import{dirname,join}from'node:path';
import{createHash}from'node:crypto';
import{vid,say}from'../src/boses.js';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),src=join(root,'src'),out=join(root,'audio','tl');
const L=await import(pathToFileURL(join(src,'lang.js')).href);
const found=new Map();const add=(tier,t)=>{t=say(t);if(!t||!/[a-zA-Z]/.test(t))return;const id=vid(t);if(!id)return;const o=found.get(id);if(!o)found.set(id,{id,tier,text:t});else if(tier<o.tier)o.tier=tier;};
const files=readdirSync(src).filter(f=>f.endsWith('.js')&&f!=='boses.js').map(f=>[f,readFileSync(join(src,f),'utf8')]);
// ---- tier 1: what the player says
for(const[f,s]of files){
 for(const m of s.matchAll(/\bt:'([A-Z][^'\\]*)',en:/g))add(1,m[1]);                                   // reply choices
 for(const m of s.matchAll(/\bopt\('([^'\\]+)'/g))add(1,m[1]);                                    // jeepney and other options
 for(const m of s.matchAll(/Say: ([^'\\]+?)'/g))add(1,m[1]);                                      // "Say: Tungkol po sa lupa."
 for(const m of s.matchAll(/h\('span',\{\},(?:b\?'([^']+)':)?'([^']+)'\)/g))for(const x of[m[1],m[2]])if(x&&/\bpo\b/i.test(x))add(1,x);   // button labels such as Mga punla po para sa lupa ko.
 for(const m of s.matchAll(/\bt:b\?'([A-Z][^'\\]*)':'([A-Z][^'\\]*)',en:/g)){add(1,m[1]);add(1,m[2]);}   // a reply that differs by person: Mga punla po para sa lupa ko.
}
for(const id in L.LESSON)for(const q of L.LESSON[id])for(const r of q.r||[])add(1,r[0]);
for(const id in L.USAP)for(const u of L.USAP[id])add(1,u.s.map(x=>x[0]).join(' ')+'.');   // the sentence the player builds, word by word
// ---- tier 2: everything else
for(const id in L.LESSON)for(const q of L.LESSON[id]){add(2,q.l);if(q.a)add(2,q.a);}
for(const id in L.USAP)for(const u of L.USAP[id])add(2,u.l);
for(const k in L.W)add(2,L.W[k][0]);                                                                // the word lessons
for(const[f,s]of files)for(const m of s.matchAll(/\[([^\]\[']{2,90})\]/g))if(/^[A-Z][A-Za-zñÑ’|, !?.-]*$/.test(m[1])&&/[a-z]/.test(m[1])&&!/[A-Za-z][.,][A-Za-z]/.test(m[1])&&m[1]!=='Tagalog, English, word')add(2,m[1]);
// lines the game puts together while you play: greetings, Lola's requests, a pet that becomes yours
const{ITEMS}=await import(pathToFileURL(join(src,'data.js')).href);
for(const m of[0,800,1200]){const g=L.greet(m);add(2,g);add(2,g.replace(', apo',''));}
for(const a of L.ASK)for(const n of[1,2,3])for(const k of L.BRING)add(2,a[0]+' '+L.NUM[n]+' '+ITEMS[k][0].toLowerCase()+'.');
for(const k of['aso','pusa','itik','biik','kambing','tupa'])add(2,L.AMPON(k)[0]);add(2,'Pabili po ng');
for(const k in L.TAWAD)for(const q of L.TAWAD[k])add(1,q[0]);for(const k of[0,1,2])add(2,'Ay, '+L.TAWAG[k][0]+'!'); // version 149: haggling lines, and Kai changing a call   // version 149: the ways to ask for a discount
add(2,'Inaayos pa ang loob.');   // version 152: said at a door with no inside yet
add(2,'Ako muna, apo!');   // version 151: Lolo Andres starts the sungka game
for(const k in L.KUMUSTA_SAGOT)add(1,L.KUMUSTA_SAGOT[k][0]);add(1,'Kumusta po kayo?');add(1,'Sige po!');   // version 147: what you answer when a neighbor tells you how they are (their own lines are in [brackets] in lang.js)
for(const k in L.RIDE)add(2,L.RIDE[k][0]);for(const[f,s]of files)if(['laro.js','tahanan.js','surf.js'].includes(f))for(const m of s.matchAll(/'([A-Z][a-z]+(?: [a-z]+)?[!.…]*) \((?:[a-z]+[ ,!]*)+\)'/g))add(2,m[1]);   // and the calls of the mini games: 'Tira! (shoot, swipe up!)'   // version 140: what Kuya Dong and the riders say on the jeepney
// whole sentences a neighbor says that are shown with [Tagalog] parts inside (the speaker plays the whole sentence)
for(const t of['Naririnig ko, nagluluto ka na! Gusto mo ba ng maliit na tindahan sa bahay ni Lola?'])add(2,t);
// cooking: Lola asks for each ingredient ("Ilagay ang bawang.", the player taps it) and corrects a wrong pick ("Hindi iyan. Ito ang sibuyas.")
{const K=await import(pathToFileURL(join(src,'kusina.js')).href),ask=new Set(),pick=new Set(K.GAYA.flat());
 for(const id in K.HAKBANG)for(const s of K.HAKBANG[id])if(s[0]==='lagay')s[4].forEach(k=>ask.add(k));
 const old=new Set(Object.values(K.HAKBANG).flat().map(q=>q[2]));
 for(const id in K.RESEP)for(const s of K.RESEP[id]){if(s[0]==='lagay')s[4].forEach(k=>ask.add(k));if(s[0]!=='lagay'&&!old.has(s[2]))add(2,s[2]);}   // new step lines of the real recipes
 for(const k of ask){add(1,L.ILAGAY(k));pick.add(k);}
 for(const k of pick)add(2,L.HINDI(k));}
// the kainan and the orders: what a customer says for each dish, and the new lines of Lola, Kapitan Rey, Mang Isko and the neighbors
{const{DISH}=await import(pathToFileURL(join(src,'data.js')).href);for(const d in DISH)add(2,'Pabili po ng '+DISH[d].n.toLowerCase()+'.');
 for(const t of['Wala na po, pasensiya na.'])add(1,t);
 for(const t of['Ako ang bahala sa tindahan, apo.','Walang laman, apo.','May nagpabilin, apo.','Walang order.','Sige po, sa susunod na lang.','Salamat po! Ang sarap!','Masarap daw ang luto mo!','Heto na ang permiso mo. Si Mang Isko ang magtatayo.','Ginagawa pa namin.','Nasa tindahan si Lola.'])add(2,t);}
// the school: unit words, sentences and questions, Ma'am Celia, Lola's remedies, the nurse and movie night. Lines with the player's name stay text only
{const A=await import(pathToFileURL(join(src,'aralin.js')).href),P=[];const isa=(tier,t)=>{if(t&&!t.includes('@'))add(tier,t);};
 for(const u of A.ARALIN){for(const w of[...u.w,...u.w2])isa(2,w[1]);for(const s of[...u.s,...u.s3])isa(1,s[0]);for(const q of u.q){isa(2,q[0]);for(const x of q[2])isa(1,x);}}
 for(const k in A.SAKIT){const s=A.SAKIT[k];isa(1,s.a[0]);isa(2,s.lola[0]);isa(2,s.nars[0]);}
 for(const k in A.NARS)isa(k==='mabuti'?1:2,A.NARS[k][0]);
 for(const f of A.SINE){for(const l of f.l)isa(2,l[0]);}isa(2,A.SINE_TANONG[0]);for(const r of A.SINE_TANONG[2])isa(1,r[0]);
 for(const c of[A.PANANDA.a,A.PANANDA.b])for(const m of c.m)isa(2,m[2]);for(const q of A.PANANDA.q)isa(2,q[0].replace('___',q[1]));
 for(const t of['Magandang araw! Ako si Ma’am Celia. Dahan-dahan lang tayo.','Ang husay mo! Natapos mo ang lahat ng aralin.','Handa ka na ba sa pagsusulit?','Pagod ka yata. Kumain ka muna o magpahinga, tapos bumalik ka.','Magaling! Puwede ka nang kumuha ng pagsusulit.','Ayos lang iyan. Mag-aral at subukan ulit.','Hanggang sa susunod na aralin!'])isa(2,t);}
// neighbors asking for help, and pasalubong
for(const k in L.PAKI)add(2,L.PAKI[k][0]);
for(const k in L.SAGOT_TULONG)add(k==='oo'||k==='mamaya'||k==='hindi'?1:2,L.SAGOT_TULONG[k][0]);
for(const k in L.PASA)add(k==='alay'||k==='anuman'?1:2,L.PASA[k][0]);
export const lines=[...found.values()].sort((a,b)=>a.tier-b.tier||a.text.localeCompare(b.text));
export const have=id=>existsSync(join(out,id+'.mp3'));
// ---- THIS IS THE STEP TO FILL IN once the owner picks a voice service.
// Voice chosen by the owner: woman, fil-PH-BlessicaNeural (Azure AI Speech or the same-named Microsoft voice; Google fil-PH female if Azure is not used).
// Make out/<id>.mp3 for one line: send line.text to the service, save the sound it returns.
// Keep the files small: mono, about 32 kbps. Do not put keys in this file; read them from the environment.
// Words the voice reads wrongly: what it is told to read instead. The game still shows the real spelling.
// After adding one, delete that line's mp3 and run --make again.
const READ=[[/\bOo\b/g,'O o']];   // Oo (yes) is two sounds: o-o. Chosen by ear by the owner.
export async function makeOne(line,file){
 const key=process.env.AZURE_SPEECH_KEY,region=process.env.AZURE_SPEECH_REGION;
 if(!key||!region)throw new Error('Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in your own terminal first (never in a file or in chat).');
 if(!/^[a-z0-9]+$/.test(region)||key.length<20)throw new Error('The key or region still looks like the example text. The region is one word like southeastasia; the key is a long string from the Azure page.');
 const esc=READ.reduce((t,[a,b])=>t.replace(a,b),line.text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 let r;for(let i=0;i<8;i++){r=await fetch('https://'+region+'.tts.speech.microsoft.com/cognitiveservices/v1',{method:'POST',headers:{'Ocp-Apim-Subscription-Key':key,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3','User-Agent':'bukid-voice-tool'},
  body:'<speak version="1.0" xml:lang="fil-PH"><voice name="fil-PH-BlessicaNeural">'+esc+'</voice></speak>'});
  if(r.status!==429)break;await new Promise(z=>setTimeout(z,20000));}   // the free tier allows about 20 lines a minute: wait and try again
 if(!r.ok)throw new Error('Azure said '+r.status+' for '+line.id+': '+(await r.text()).slice(0,200));
 writeFileSync(file,Buffer.from(await r.arrayBuffer()));}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const a=process.argv.slice(2);
 if(a.includes('--list')){for(const l of lines)console.log(l.tier+'\t'+l.id+'\t'+l.text);}
 else if(a.includes('--make')){mkdirSync(out,{recursive:true});const only=a.includes('--tier1')?1:2;let n=0;for(const l of lines.filter(l=>l.tier<=only&&!have(l.id))){await makeOne(l,join(out,l.id+'.mp3'));n++;if(n%10===0)console.log(n+' made...');await new Promise(z=>setTimeout(z,3200));}console.log('made '+n+' files in audio/tl. Now run: node tools/voice.mjs --index');}
 else{
  for(const t of[1,2]){const q=lines.filter(l=>l.tier===t),miss=q.filter(l=>!have(l.id));console.log('Tier '+t+': '+q.length+' lines, '+q.reduce((n,l)=>n+l.text.length,0)+' characters, '+miss.length+' audio files missing');}
  const miss=lines.filter(l=>!have(l.id));if(miss.length&&a.includes('--missing'))for(const l of miss)console.log('  missing T'+l.tier+' '+l.id+'.mp3  '+l.text);
 }
 // the list the game reads, so a speaker button only shows when its file is there
 if(a.includes('--index')){mkdirSync(out,{recursive:true});writeFileSync(join(out,'list.json'),JSON.stringify(Object.fromEntries(lines.filter(l=>have(l.id)).map(l=>[l.id,createHash('md5').update(readFileSync(join(out,l.id+'.mp3'))).digest('hex').slice(0,6)]))));console.log('wrote audio/tl/list.json');}
}
