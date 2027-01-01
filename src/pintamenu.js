// Stage 4 of the painted look: the one gate for every picture in a menu, a card or the top bar.
// The menu code asks for the same pictures as before (A.icon, G.tanda, H.HAY ...) and gets the pixel canvas, whose size in dots decides how large it is shown,
// so no box moves. The canvas carries the way to draw its painted twin, and uri() hands that twin to the page, as fine as this screen can show.
// The games that still draw pixel scenes (forest, sea, cooking) use the pixel canvas itself, until their own stage.
import*as A0 from'./art.js';
import*as B0 from'./bayan.js';
import*as G0 from'./gusali.js';
import*as H0 from'./hayop.js';
import{K,LZ,sapino,pk,lapat,warm,bitawLaro}from'./pinta.js';import*as PG5 from'./pintalaro.js';
import{PA,PB,PG,PH}from'./pintabukid.js';
import'./pintabayan.js';import'./pintaloob.js';
import*as M from'./pintagamit.js';
import*as W from'./pintakuwento.js';import{PU}from'./pintagubat.js';import{salita}from'./pintasalita.js';
export const PINTA=!globalThis.LUMA;
const{HAY,ANINO,RAMO,DUW,KAPRE,KABU,HIVE,BANGA1,plate}=M;
const tanda=k=>k.startsWith('mukha:')?PA.FACE(k.slice(6)):k.startsWith('hayop:')?HAY[k.slice(6)](0):k==='banga'?BANGA1({r:'atsara',n:0}):k==='weed'?PA.OBJ('weed'):k==='tubig'?PA.icon('regadera'):M.TANDA[k]?M.tandaArt(k):PA.icon(k);
// c = the pixel canvas, f draws its painted twin
export const kambal=(c,f)=>{if(PINTA&&c&&!c._s)c._p=f;return c;};
const balot=(o,p)=>{const r={...o};if(PINTA)for(const k in p)if(typeof o[k]==='function')r[k]=(...a)=>{const c=o[k](...a);return c?._p?c:kambal(c,()=>p[k](...a));};return r;};
const hay=l=>Object.fromEntries(Object.keys(l).map(k=>[k,u=>kambal(l[k](u),()=>HAY[k](u))]));
// how fine: enough for s css pixels a dot on this screen; a wide picture is never finer than about 1000 dots across
const pino_=(c,s)=>{const d=s*Math.min(3,globalThis.devicePixelRatio||1),k=[4,6,8,12].find(k=>k>=d)||12;return Math.max(c.width>100?3:4,Math.min(k,Math.floor(1100/c.width)));};
export const uri=(c,s=2)=>{if(c._s)return c._u||(c._u=c.toDataURL('image/webp',.92));if(!c._p)return A0.url(c);const k=pino_(c,s),u=c._ur||(c._ur={});return u[k]||(u[k]=sapino(k,c._p).toDataURL('image/webp',.92));};
export const A=balot(A0,{...PA,plate,DINE:W.DINE}),B=balot(B0,PB),G=balot(G0,{...PG,tanda,BANGA1,LARAWAN:W.LARAWAN,MESANG:W.MESANG}),
 H={...balot(H0,{KARATULA:PH.KARATULA,KAW:PU.KAW,SANGA:PU.SANGA,ANINO,RAMO,DUW,KAPRE,KABU,HIVE}),HAY:hay(H0.HAY)};
A.url=c=>uri(c);
// a picture made in a menu file itself: drawn by the same code with painted or with pixel pieces. gawa(w,h,k,f): f gets the canvas and the two sets of pieces
export const gawa=(w,h,k,f)=>{if(PINTA)return sapino(k,()=>pk(w,h,g=>f(g,{...A0,...PA},{...B0,...PB})));const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),A0,B0);return c;};
export const KIDLAT=M.KIDLAT,PAKO=M.PAKO,TULONG=W.TULONG;
// the story scenes at 10 hearts: Z = how many canvas dots make one dot of the scene
export const Z=PINTA?K:1,eksena=PINTA?W.eksena:G0.eksena,KANDADO=()=>PINTA?M.tandaArt('kandado'):null;
export{lapat};
export const ride=PINTA?W.ride:B0.ride;
// the small emoji on an answer or a row, as a painted sign where there is one
const EMO={'👋':'kamay','🙏':'puso','📖':'aklat','🪙':'piso','🍲':'lutuan','🔨':'maso','🤝':'tulong','🌾':'palay','🎲':'laro','💊':'gamot','👍':'oo','💬':'usap','🧺':'bag','🎁':'pabaon','🍦':'sorbetes','🏞️':'lawa','📜':'kasulatan','🧱':'ladrilyo','🏘️':'bahayan','🎓':'toga','✂️':'gunting','🏄':'alon','🚌':'dyip','😴':'idlip','🏪':'tindahan','🍽️':'hain','🪨':'bato','🏡':'bahay','🐾':'bakas','🍚':'kanin','🎉':'torotot'};
// the picture of a school word
export const larawanSalita=k=>{if(!PINTA)return null;const c=document.createElement('canvas');c.width=c.height=18;return kambal(c,()=>salita(k)||tanda(k));};
export const emo=ch=>{const k=PINTA&&EMO[ch];if(!k)return null;const c=document.createElement('canvas');c.width=c.height=18;return kambal(c,()=>tanda(k));};
// a painted pen for the small moving lessons: the same marks (R, O, L in art.js) come out smooth and warm, and every picture is its painted twin.
// The canvas is Z times finer; the lesson keeps counting in its own dots
const KP={},kulay=c=>KP[c]||(KP[c]=c[0]!=='#'?c:/^#(2b1a12|1d1410|1c120c)$/.test(c)?'rgba(59,37,48,.32)':warm(c));
export const pluma=(cv,g=cv.getContext('2d'),z=Z)=>{if(!PINTA)return g;g.scale(z,z);const d=g.drawImage.bind(g);g.drawImage0=d;g.makinis=true;Object.defineProperty(g,'imageSmoothingEnabled',{set(){},get:()=>true});g.imageSmoothingQuality='high';
 g.kahon=(c,x,y,w,h)=>{if(!(w>0&&h>0))return;g.fillStyle=kulay(c);const m=Math.min(w,h);g.beginPath();if(m<1.5||w>100)g.rect(x,y,w,h);else g.roundRect(x,y,w,h,Math.min(2,m/2));g.fill();};
 g.ell=(c,x,y,rx,ry)=>{g.fillStyle=kulay(c);g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.2832);g.fill();};
 g.guhit=(c,x0,y0,x1,y1,w)=>{g.strokeStyle=kulay(c);g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();};
 g.drawImage=(c,x,y,w,h)=>{/* a mini game is finer than a lesson: its pictures are painted that fine once, and finer still when shown larger */const k=z>Z||w>c.width*1.3?Math.min(12,Math.ceil(z*Math.max(1,(w||0)/c.width))):0,q=c._p?(k?(c._f||(c._f={}))[k]||(c._f[k]=sapino(k,c._p)):c._p()):c,s=c._s||1;d(q,x,y,w??c.width/s,h??c.height/s);};return g;};

// lona: the canvas of a mini game. It becomes LZ times finer and gets the painted pen; the game keeps counting in its own dots.
// The size it has on the page comes from its shape, so it stays as large as it was. cv._z tells the others how fine it is.
// When the canvas has left the page, the scenes painted for it are let go of
let huling=null;const bantayan=cv=>{let n=0,nakita=false;const t=setInterval(()=>{if(cv.isConnected){nakita=true;return;}if(!nakita&&++n<8)return;clearInterval(t);if(huling===cv){huling=null;bitawLaro();}},700);t?.unref?.();};
export const lona=cv=>{if(PINTA&&!cv._z){cv._z=LZ;cv.width*=LZ;cv.height*=LZ;cv._g=pluma(cv,cv.getContext('2d'),LZ);huling=cv;bantayan(cv);}return cv._g||cv.getContext('2d');};
if(PINTA){A.bayuhan=PG5.bayuhan;G.hagis=PG5.hagis;}
// the light grain of the paper, for every card (--papel in style.css)
export const papel=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=g.createImageData(128,128);let r=7;for(let i=0;i<d.data.length;i+=4){r=(r*16807)%2147483647;const v=r/2147483647;d.data[i]=122;d.data[i+1]=70;d.data[i+2]=40;d.data[i+3]=v>.55?v*14:0;}g.putImageData(d,0,0);document.documentElement.style.setProperty('--papel','url('+c.toDataURL()+')');};

// the two signs of riding and plowing are made in sakay.js, which needs ui.js: ui.js brings them here
export const sakayNg=o=>({araro:()=>kambal(o.araro(),M.IKON.araro),baba:()=>kambal(o.baba(),M.IKON.baba)});
