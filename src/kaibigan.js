// Friends by account name: ask, accept, visit the latest farm, leave a gift or water. No drawing here.
// The service (../bukid-imbakan) keeps who is friends with whom and the gifts waiting to arrive.
// A phone proves who it is with its save code, so only phones with an account can use this.
import*as st from'./state.js';
import{tawag,naka,bakitWala}from'./kodigo.js';
export const MAX=30;
const ako=()=>{const k=naka();return k?.acc&&k.code?k:null;};
export const may=()=>!!ako();
export const ako_ngalan=()=>ako()?.acc||'';
const t=(door,body)=>{const k=ako();return k?tawag(door,{code:k.code,...body}):Promise.resolve({s:0});};
export const listahan=()=>t('friends',{});
export const hingi=to=>t('ask',{to});
export const sagot=(from,yes)=>t('answer',{from,yes});
export const alisin=name=>t('unfriend',{name});
export const silip=name=>t('visit',{name});
export const bigay=(to,kind,item,n)=>t('give',{to,kind,...(kind==='gift'?{item,n}:{})});
export const dumating=()=>t('mail',{});
// version 130: gifts in two steps, so none is lost on the way. The service keeps them (keep) until this phone has them on the farm and saved, then "got" lets go.
// A service from before this knows only the one-step way (luma)
let luma=false,kumukuha=false;
export const kuninRegalo=async()=>{
 const k0=naka();if(kumukuha||!may()||k0.two||k0.newer)return[];kumukuha=true; // not while another farm may take this one's place
 try{const acc=ako_ngalan();let r=luma?await dumating():await t('mail',{keep:true});if(r.s===400&&!luma){luma=true;r=await dumating();}
  if(r.s!==200||!Array.isArray(r.j.mail)||!r.j.mail.length||ako_ngalan()!==acc)return[];
  const lines=tanggap(r.j.mail),S=st.ako(),ids=r.j.mail.map(m=>m?.id).filter(i=>S.koreo?.includes(i));
  if(ids.length&&st.saveAko())await t('got',{ids});return lines;}
 finally{kumukuha=false;}};
// only things the game knows can be given or received
// (a dish with 1 to 3 stars, in a way of cooking it that exists: anything else has no real price)
export const kilala=k=>typeof k==='string'&&!k.startsWith('s_')&&st.kilalaItem(k);
export const ngalanNg=k=>{try{return st.info(k).name;}catch(e){return k;}};
export const kaya=S=>Object.keys(S.inv||{}).filter(k=>S.inv[k]>0&&kilala(k));
// plants that still need water today
export const tuyo=S=>Object.values(S.grid||{}).filter(o=>o&&o.t==='soil'&&o.k&&!o.wet).length;
export const diligin=S=>{let n=0;for(const o of Object.values(S.grid||{}))if(o&&o.t==='soil'&&o.k&&!o.wet){o.wet=true;n++;}return n;};
export const LAKAS=n=>Math.min(10,n);
// what friends left, put on your own farm (never a farm you are visiting). Returns lines to show.
export const BIGAY_MAX=99;
// S.koreo: the numbers of the last gifts taken, so one that is sent again (its "got" was lost) is not counted twice.
// A gift this version does not know is left with the service, for after the update
export const tanggap=mail=>{
 const S=st.ako();if(!S||!Array.isArray(mail))return[];const out=[],na=Array.isArray(S.koreo)?S.koreo:[];let bago=false;
 for(const m of mail){if(!m||typeof m.from!=='string'||!/^[a-z0-9]{3,12}$/.test(m.from))continue;const id=Number.isInteger(m.id)?m.id:0;if(id&&na.includes(id))continue;const was=out.length;
  if(m.kind==='gift'&&kilala(m.item)&&Number.isInteger(m.n)&&m.n>=1&&m.n<=BIGAY_MAX){S.inv[m.item]=(S.inv[m.item]||0)+m.n;out.push([m.from,m.from+' left '+m.n+' '+ngalanNg(m.item),'now in your bayong']);}
  else if(m.kind==='water'){const n=diligin(S);out.push([m.from,m.from+' watered your plants',n?n+' plants watered for today':'your field was already watered']);}
  else if(m.kind==='salamat')out.push([m.from,m.from+' says salamat!','for your visit']);if(id&&out.length>was){na.push(id);bago=true;}}
 if(bago)S.koreo=na.slice(-120);if(out.length)st.saveAko();return out;};
export const SAGOT={noname:'No player has that name. Check each letter.',self:'That is your own name.',already:'You are already friends.',sent:'You already asked. They can accept it next time they play.',
 full:'You have '+MAX+' friends, the most. Remove one to add another.',today:'You sent 10 requests today. Try again tomorrow.',notfriend:'You are not friends any more.',acc:'Friends by name need an account.',many:'That is enough for one day. Try again tomorrow.'};
export const bakit=r=>r.s===0?bakitWala(r)+' Nothing was sent.':r.s===503?'Online saving rests until tomorrow. Try again then.':r.s===429&&r.j?.error==='wait'?'Too many tries. Wait a little.':SAGOT[r.j?.error]||'That did not work. Try again later.';
