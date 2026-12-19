// The name of the audio file for one Tagalog line: audio/tl/<vid(line)>.mp3
// Used by the game and by tools/voice.mjs, so both always agree.
export const vid=s=>String(s).replace(/\|[^\s\]\[]*/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,'').replace(/[^a-z0-9ñ -]+/g,' ').trim().replace(/\s+/g,'-').slice(0,70).replace(/-+$/,'');
// the words the voice should read: no |meaning notes, no [brackets]
export const say=s=>String(s).replace(/\|[^\s\]\[]*/g,'').replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim();
