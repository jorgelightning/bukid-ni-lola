// version 155: the one speaker picture of the whole game: a round ochre button with a maroon speaker. No emoji, no letter from a font.
export const LAPAD=17,TAAS=14;
// kind: '' at rest, '1' with one wave (the playing one goes between these two), 'x' muted
const MAROON='#7a2f3a',PULA='#b3261e',guhit=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
export const svg=uri=>{const x=uri==='x',k=x?'#9b8573':MAROON;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LAPAD} ${TAAS}" width="${LAPAD*4}" height="${TAAS*4}"><circle cx="8.5" cy="7" r="7" fill="${x?'#e3d3ac':'#d9b25f'}"/><path d="M4 5.6h1.7L8.3 3.4q.6-.4.6.4v6.4q0 .8-.6.4L5.7 8.4H4q-.5 0-.5-.5V6.1q0-.5.5-.5z" fill="${k}"/>`+
  (x?guhit('M10.6 5.6l2.8 2.8M13.4 5.6l-2.8 2.8',PULA,1.1):guhit('M10.4 5.4q1 1.6 0 3.2',k,1)+(uri==='1'?'':guhit('M12.2 4.2q2 2.8 0 5.6',k,1)))+'</svg>';};
// the pictures are handed to style.css once, as --tinig, --tinig1 and --tinigx
export const ihandaTinig=(e=globalThis.document?.documentElement)=>{if(e)for(const u of['','1','x'])e.style.setProperty('--tinig'+u,`url("data:image/svg+xml,${encodeURIComponent(svg(u))}")`);};
