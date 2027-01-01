// The app icon, painted from the game's own pieces (version 155). It runs in the browser, because that is where the pens are:
// open the game, then  const{ikon}=await import('./tools/ikon.js');ikon(512).toDataURL()  and save it in icons/ (512; the 192 and 180 are made smaller from it).
// A phone may cut the icon to a circle 80% wide (maskable): the face and the hat stay inside that.
import{C,P,S,E,B,T,sapino,butilan,leaf,lt,dk}from'../src/pinta.js';
import{person}from'../src/pintatao.js';
import{WHO}from'../src/art.js';
const W=128;
export const ikon=n=>{const k=n/W,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.scale(k,k);
 const q=g.createLinearGradient(0,0,0,84);q.addColorStop(0,C.sky2);q.addColorStop(1,C.sun);g.fillStyle=q;g.fillRect(0,0,W,W);
 E(g,'rgba(251,239,200,.5)',64,60,54);E(g,C.sun,64,60,44);
 P(g,C.h1,'M0 78Q18 58 40 72Q60 84 84 70Q108 56 128 72V128H0Z');P(g,C.h3,'M0 88Q24 74 50 84Q84 96 128 80V128H0Z');
 P(g,C.gd,'M0 98Q40 86 76 94Q104 100 128 92V128H0Z');P(g,C.gd2,'M0 110Q34 100 70 106Q104 112 128 104V128H0Z');
 for(const[x,y,l,r,a]of[[8,128,46,-14,0],[2,122,40,22,1],[18,132,34,24,1],[120,128,46,14,0],[126,122,40,-22,1],[110,132,34,-24,1]])leaf(g,x,y,l,9,r,a?C.lg:C.h3,a?C.h3:C.lg);
 // the farmer, from the chest up
 const p=sapino(Math.max(8,Math.ceil(k*5)),()=>person(WHO.me,'d',0,'')),s=4.3;g.imageSmoothingQuality='high';
 g.drawImage(p,64-13*s,20,26*s,34*s);butilan(g,n,n);return c;};
