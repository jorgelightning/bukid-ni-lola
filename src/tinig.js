// version 153: the one speaker picture of the whole game, drawn here pixel by pixel. No emoji, no letter from a font.
// K outline, L light, G gold, S shade, w the near wave, W the far wave, X the red cross of the muted one
const KATAWAN=['.......KK','......KLK','.....KLGK','KKKKKLGGK','KLLLLGGGK','KLGGGGGGK','KGGGGGGGK','KGGGGGGGK','KGGGGGSSK','KSSSSSSSK','KKKKKSSSK','.....KSSK','......KSK','.......KK'],
 ALON=['.......','....WW.','.....WW','.ww...W','..ww..W','...w..W','...w..W','...w..W','...w..W','..ww..W','.ww...W','.....WW','....WW.','.......'],
 EKIS=['.......','.......','.......','.......','XX...XX','.XX.XX.','..XXX..','..XXX..','.XX.XX.','XX...XX','.......','.......','.......','.......'];
const KULAY={K:'#4a2a17',L:'#fff3c4',G:'#ffcf56',S:'#e09a35',w:'#8a4b22',W:'#8a4b22',X:'#b3261e'},PATAY={...KULAY,L:'#f3e6c8',G:'#d9c6a0',S:'#bfa67c',K:'#7a5a40'};
export const LAPAD=17,TAAS=14;
// kind: '' at rest, '1' with one wave (the playing one goes between these two), 'x' muted
export const hilera=uri=>KATAWAN.map((r,y)=>r+'.'+(uri==='x'?EKIS:ALON)[y].replace(uri==='1'?/W/g:/$^/g,'.'));
export const svg=uri=>{const C=uri==='x'?PATAY:KULAY;let s='';hilera(uri).forEach((r,y)=>{for(let x=0;x<r.length;){let n=1;while(r[x+n]===r[x])n++;if(r[x]!=='.')s+=`<path fill="${C[r[x]]}" d="M${x} ${y}h${n}v1h-${n}z"/>`;x+=n;}});
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LAPAD} ${TAAS}" width="${LAPAD*4}" height="${TAAS*4}" shape-rendering="crispEdges">${s}</svg>`;};
// the pictures are handed to style.css once, as --tinig, --tinig1 and --tinigx
export const ihandaTinig=(e=globalThis.document?.documentElement)=>{if(e)for(const u of['','1','x'])e.style.setProperty('--tinig'+u,`url("data:image/svg+xml,${encodeURIComponent(svg(u))}")`);};
