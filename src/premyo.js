// Version 121: what you get, always as short lines with a small picture: +₱100, +1 heart with Kapitan Rey, +6 kamatis seeds.
// Every screen that gives something uses premyo (inside a panel) or abot (the short note), so they all read the same way.
// r: piso, puso (names of people, or {id:how many}), gamit ({item:how many}), lakas, max (the lakas bar, for good),
// pagod (lakas used up), iba (other lines, each [picture, words])
import{A,G,kambal,KIDLAT}from'./pintamenu.js';
import*as st from'./state.js';
const ILAN=(n,w)=>n+' '+w+(n===1?'':'s');
export const linya=r=>{const l=[],puso=Array.isArray(r.puso)?Object.fromEntries(r.puso.map(id=>[id,1])):r.puso||{};
 if(r.piso)l.push(['piso','+₱'+r.piso.toLocaleString('en')]);
 for(const id in puso)if(puso[id]>0)l.push(['puso','+'+ILAN(puso[id],'heart')+' with '+(id==='lola'?'Lola':st.person(id)?.n||st.petName(id))]);
 for(const k in r.gamit||{})if(r.gamit[k]>0){const n=st.info(k).name;l.push(['item:'+k,'+'+r.gamit[k]+' '+n[0].toLowerCase()+n.slice(1)]);}
 if(r.lakas>0)l.push(['lakas','+'+r.lakas+' lakas']);
 if(r.max>0)l.push(['lakas','+'+r.max+' lakas bar, for good']);
 for(const q of r.iba||[])if(q)l.push(q);
 if(r.pagod>0)l.push(['pagod','−'+r.pagod+' lakas']);
 return l;};
// the same lines as plain words, for the morning news
export const teksto=r=>linya(r).map(q=>q[1]).join(', ');
// what a finished story at 10 hearts leaves you with
export const KUHA={
andres:[['item:d_paksiw_3','+1 recipe: Paksiw ni Nanay Ising'],['larawan','+1 photo in the baul: Lola at 17']],
dong:[['item:kahoy','Free jeepney rides, always']],
ben:[['item:tilapia','+2 casts every day']],
liza:[['item:itlog','+3 itlog every month'],['item:malunggay','+3 malunggay every month']],
nena:[['item:s_kamatis','20% off all seeds, always']],
puring:[['piso','Good price for 20 of a kind, not 10']],
tonyo:[['item:manok','20% off all meat, always']],
rey:[['piso','+₱1,000'],['flag','Your name on the stone']],
joy:[['item:s_kamatis','+5 seeds every month']],
kai:[['lakas','Riding the waves no longer uses your lakas']]};
const kidlat=(k,c,d)=>()=>A.mk(18,18,g=>{for(const[x,y,w]of[[9,1,5],[8,3,5],[7,5,5],[6,7,8],[8,9,5],[7,11,4],[6,13,3],[5,15,2]]){A.R(g,d,x-1,y,w+2,3);}for(const[x,y,w]of[[9,1,5],[8,3,5],[7,5,5],[6,7,8],[8,9,5],[7,11,4],[6,13,3],[5,15,2]])A.R(g,c,x,y,w,2);});
const larawan=k=>k==='lakas'?kambal(A.art('prlakas',kidlat(k,'#5cb83f','#24582a')),()=>KIDLAT(k)):k==='pagod'?kambal(A.art('prpagod',kidlat(k,'#c9a98a','#7a4c2a')),()=>KIDLAT(k)):k.startsWith('item:d_')?A.plate(st.info(k.slice(5)).pl):k.startsWith('item:')?A.icon(k.slice(5)):G.tanda(k);
export const premyo=({h,pic})=>({
 // the list, for a panel or a talk
 premyo(r){const l=linya(r);return l.length?h('ul.premyo',{},l.map(([p,t])=>{const c=larawan(p);return h('li'+(p==='pagod'?'.pagod':''),{},pic(c,22/Math.max(c.width,c.height)),h('span',{},t));})):null;},
 // the short note: a few words, if any, and then the same lines
 abot(t,r,sa){this.toast(h('span.abot',{},t?h('span',{},t):null,this.premyo(r)),sa);}
});
