// Version 153: how words are set. One way to show the English of a Tagalog word, wherever it stands: right after it,
// soft brown and one size smaller (.en in style.css). The words themselves do not change, only how they look.
// LETRA is the font for text drawn inside the game picture, the same as --pamagat in style.css
export const LETRA='"Bukid Tanda",Georgia,"Noto Serif","Times New Roman",serif,"Bukid Piso"';
const en=t=>{const e=document.createElement('span');e.className='en';e.textContent=t;return e;};
// "Hila na! (pull now!)" cut into [words, is it the meaning]
export const hati=t=>String(t).split(/(\((?:[a-z]|[A-Z][a-z]* )[^()]*\))/).filter(Boolean).map(x=>[x,/^\([a-z]|^\([A-Z][a-z]* .*\)$/.test(x)]);
// a title or a heading may also say it after a colon: "Balita: news". A long sentence or a question is left alone
export const hatiUlo=t=>{const l=hati(t);if(l.length>1)return l;const m=/^([^:?.]{1,34}: )(?!\d+$)([^?.]{1,34})$/.exec(t);return m?[[m[1],false],[m[2],true]]:l;};
// on a button only these, so that "Music: on" stays one colour
const hatiPindot=t=>{const m=/^((?:Mga [a-z]+|Pag-uwi|Ang, ng, sa): )(.+)$/.exec(t);return m?[[m[1],false],[m[2],true]]:hati(t);};
const gawa=f=>t=>f(t).map(([x,e])=>e?en(x):x);
export const may=gawa(hati),ulo=gawa(hatiUlo),pindot=gawa(hatiPindot);
// put a line in a heading that is already on the screen
export const isulat=(e,t)=>{e.replaceChildren(...ulo(t));};
