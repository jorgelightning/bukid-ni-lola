import{bantay}from'../../linis.mjs';import{spawn}from'node:child_process';import{existsSync,mkdtempSync,rmSync,writeFileSync}from'node:fs';import{join}from'node:path';
const out=process.argv[2],W=+(process.argv[3]||412),H=+(process.argv[4]||915),tag=W+'x'+H;
const exe=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync),dir=bantay(mkdtempSync(join(out,'prof-'))),port=+(process.env.TPORT||9381),w=ms=>new Promise(r=>setTimeout(r,ms));
const p=spawn(exe,['--headless=new','--mute-audio','--disable-extensions','--disable-features=CalculateNativeWinOcclusion','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','about:blank'],{stdio:'ignore'});let t;for(let i=0;i<120&&!t;i++){await w(300);try{t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const q={};const errs=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description);q[d.id]?.(d.result);};let huli='';const send=(method,params={})=>new Promise(r=>{q[++id]=r;huli=method+' '+(params.expression||'').slice(0,160);ws.send(JSON.stringify({id,method,params}));});
const js=async e=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${e}})()`,awaitPromise:true,returnByValue:true});return r.exceptionDetails?'ERR '+r.exceptionDetails.exception.description:r.result.value;};
let bad=0,ok=0;const check=(c,n)=>{if(c)ok++;else{bad++;console.log('  FAIL',n);}};
const finish=async code=>{try{ws.close();}catch{}p.kill();await w(1500);try{rmSync(dir,{recursive:true,force:true});}catch(e){console.log('could not delete',dir);}process.exit(code);};
process.on('uncaughtException',e=>{console.log('CRASH',e.message);finish(1);});setTimeout(async()=>{console.log('page alive:',await Promise.race([js('return 1+" frame "+dbg.game.loop.frame+" fade "+!!dbg.ui.scene.fade'),w(5000).then(()=>'NO ANSWER')]));console.log('TIMEOUT after',ok,'ok',bad,'failed; last',huli);finish(1);},+(process.env.TMAX||400000));
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:2.625,mobile:true});
await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.addEventListener("error",e=>(window.ERR=window.ERR||[]).push(e.message+" "+e.filename+":"+e.lineno))'});
const load=async()=>{await send('Page.navigate',{url:'http://127.0.0.1:'+(process.env.GAME||8812)+'/'});await w(3500);};
const shot=async n=>writeFileSync(join(out,tag+'-'+n+'.png'),Buffer.from((await send('Page.captureScreenshot')).data,'base64'));
const at=async(x,y)=>{await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await w(50);await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await w(350);};
const txt=()=>js(`return (document.querySelector('.panel')?.innerText||'(no panel)').replace(/\\n+/g,' | ')`);
const tap=async(t,nth=0)=>{const r=await js(`const l=[...document.querySelectorAll('.panel button')].filter(b=>b.offsetParent&&!b.disabled&&(${JSON.stringify(t)}[0]==='='?b.textContent===${JSON.stringify(t)}.slice(1):(b.textContent+(b.ariaLabel||'')).includes(${JSON.stringify(t)})));const b=l[${nth}];if(!b)return '';b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])`);if(!r){bad++;console.log('  NO BUTTON',t,'|',await txt());return false;}await at(...JSON.parse(r));return true;};
const fits=async n=>{const r=JSON.parse(await js(`const P=document.querySelector('.panel');if(!P)return '[]';const b=P.getBoundingClientRect(),o=[];if(b.left<-1||b.right>innerWidth+1||b.top<-1||b.bottom>innerHeight+1)o.push('panel '+[b.left,b.top,b.right,b.bottom].map(Math.round));if(document.documentElement.scrollWidth>innerWidth+1)o.push('page wide');for(const e of P.querySelectorAll('*')){const r=e.getBoundingClientRect();if(!r.width)continue;if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX!=='visible')o.push('scroll '+e.className);if(r.right>b.right+1||r.left<b.left-1)o.push('out '+(e.className||e.tagName)+' '+Math.round(r.left)+'-'+Math.round(r.right));}return JSON.stringify(o.slice(0,5))`));check(!r.length,n+' fits: '+r.join('; '));};
const set=async o=>{if((await js("return typeof dbg"))!=="object")await load();await js(`const st=dbg.st;st.newGame(0);st.count('begun');Object.assign(st.S,{intro:true,asked:true,lang:0,utosDay:99999,goal:9,name:'Kit'},${o});st.save();Storage.prototype.setItem=function(){};return 1`);await load();await tap('Continue');await w(2500);await js(`dbg.ui.closeAll();document.querySelector('.talkveil')?.click();return 1`);await w(400);};
const SC='const s=dbg.ui.scene,st=dbg.st,S=st.S;',talk=()=>js(`const t=document.querySelector('.talk');return t?t.getAttribute('aria-label'):''`),hush=async()=>{for(let i=0;i<4;i++){await js(`document.querySelector('.talkveil')?.click();return 1`);await w(200);}};
const xy=async(wx,wy)=>JSON.parse(await js(`const s=dbg.ui.scene,c=s.cameras.main,q=s.game.canvas.getBoundingClientRect(),z=c.zoom/devicePixelRatio;return JSON.stringify([q.x+(${wx}-c.worldView.x)*z,q.y+(${wy}-c.worldView.y)*z,z])`));
const clip=async(n,wx,wy,r)=>{const c=await xy(wx,wy);const d=await send('Page.captureScreenshot',{clip:{x:c[0]-r*c[2],y:c[1]-r*c[2],width:2*r*c[2],height:2*r*c[2],scale:1}});writeFileSync(join(out,tag+'-'+n+'.png'),Buffer.from(d.data,'base64'));};
const until=async(f,ms=9000)=>{const t0=Date.now();while(Date.now()-t0<ms){const v=await js('return '+f);if(v&&!String(v).startsWith('ERR'))return v;await w(60);}return'';};
const shut=async()=>{await js(`dbg.ui.closeAll();document.querySelector('.talkveil')?.click();for(const i of['toast','ulap']){const e=document.getElementById(i);e.hidden=true;e.textContent='';}return 1`);await w(300);};
const stand=async(map,x,y)=>{await shut();await js(`dbg.ui.scene.enter('${map}',${x},${y},'u');return 1`);await w(1100);};
const panel=()=>js(`return (document.querySelector('.panel')?.innerText||'').replace(/\\n+/g,' | ')`);
const tile=async(id,dx=0,dy=0)=>{const p=JSON.parse(await js(`const q=dbg.ui.scene.M.spots.find(q=>q.id==='${id}'),[a,b,c,e]=q.hit;return JSON.stringify([(a+c+1)*8+${dx},(b+e+1)*8+${dy}])`));return p;};
const touch=async(wx,wy)=>{const p=await xy(wx,wy);await at(p[0],p[1]);};
const S=k=>js(`return JSON.stringify(dbg.st.S.${k})`);
const kuha={},pic=async(m,n)=>{await w(350);kuha[m+n]=(await send('Page.captureScreenshot')).data;};
const pixel=()=>js(`const s=dbg.ui.scene,o={};let n=0;for(const i of s.children.list){const k=i.texture?.key;if(!k||k==='__DEFAULT'||k==='__WHITE'||!i.visible)continue;if(i.texture.getSourceImage()._s)n++;else o[k]=1;}return JSON.stringify([n,Object.keys(o)])`);
const U=c=>`(()=>{${SC}return ${c}})()`,dito=async()=>JSON.parse(await js(SC+`return JSON.stringify([Math.round(s.p.x),Math.round(s.p.y),s.map])`));
const sagot=()=>until(`(document.querySelector('.panel')?.innerText||document.querySelector('.talk')?.getAttribute('aria-label')||document.getElementById('toast').textContent||document.getElementById('ulap').textContent||'')`,8000);
// ---- version 155c (stage 3 of the warm painted look): the rooms are painted, and they play exactly as they did.
// The same visit is made twice, once with the old pixel pictures (the LUMA switch) and once painted: the hut, the stone house,
// its upstairs and the classroom. In each: no pixel picture is left, every picture stands where it stood, the things answer a tap, the doors lead out.
const G=`guest:[],utosDay:99999,salubong:0,gabay:0,goal:9,gold:300`;
const lugar=()=>js(SC+`return JSON.stringify(s.still.filter(i=>i.texture&&i.active&&i.depth!==.5).map(i=>[Math.round(i.x),Math.round(i.y),Math.round(i.displayWidth),Math.round(i.displayHeight),i.depth]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]||a[3]-b[3]||a[4]-b[4]))`);
const silid=async(m,n,dami)=>{const[k,px]=JSON.parse(await pixel());if(m==='luma')check(k===0,n+', old look: no painted picture ('+k+')');else{check(px.length===0,n+': no pixel picture is left: '+px.join());check(k>=dami,n+': the room is drawn ('+k+' pictures)');}
 const l=await lugar();if(m==='luma')kuha['l'+n]=l;else check(l===kuha['l'+n],n+': every picture has the place, the size and the depth of the pixel one ('+JSON.parse(l).length+' pictures)'+(l===kuha['l'+n]?'':' old '+kuha['l'+n]+' new '+l));await pic(m,n);};
const tapik=async(n,id,re)=>{const[x,y]=await tile(id);await touch(x,y);const t=String(await sagot());check(re.test(t),n+': '+id+' answers a tap: '+t.replace(/\n+/g,' | ').slice(0,70));await shut();};
const lakad=async m=>{
 console.log('--',m==='luma'?'old pixel':'painted');
 // the hut
 await set(`{gawa:0,min:600,${G}}`);await stand('house',104,126);await shut();await silid(m,'kubo',9);
 await touch(136,110);check(!!await until(U(`Math.abs(s.p.x-136)<10&&Math.abs(s.p.y-110)<12&&!s.p.mv`),9000),'kubo: a tap on the floor walks there: '+await dito());
 await tapik('kubo','aparador',/./);await tapik('kubo','kalan',/./);await tapik('kubo','baul',/./);await tapik('kubo','bed',/./);
 await stand('house',104,126);{const[x,y]=await tile('exit');await touch(x,134);check(!!await until(U(`s.map==='farm'`),9000),'kubo: the door leads out to the farm: '+await dito());}
 // the hut at night, with guests at the table and the pictures of the family on the wall
 await set(`{gawa:1,min:1290,utosDay:99999,salubong:0,gabay:0,guest:["dong","liza","ben"],called:true,served:true,kwento:{a:1,b:1,c:1}}`);await stand('house',120,118);await shut();await silid(m,'kubo-gabi',15);
 // the stone house, and up the stairs
 await set(`{gawa:4,min:600,${G}}`);await stand('house',152,174);await shut();await silid(m,'bato',9);
 await stand('house',232,110);await tapik('bato','aparador',/./);await tapik('bato','kalan',/./);
 await stand('house',152,174);{const[x,y]=await tile('hagdan');await touch(x,y);check(!!await until(U(`s.map==='taas'&&!s.fade`),12000),'bato: the stairs lead up: '+await dito());}await w(600);await shut();await silid(m,'taas',3);
 await stand('taas',168,90);await tapik('taas','aparador',/./);await stand('taas',112,90);await tapik('taas','bed',/./);
 await stand('taas',112,74);{const[x,y]=await tile('baba');await touch(x,y);check(!!await until(U(`s.map==='house'&&!s.fade`),12000),'taas: the stairs lead down: '+await dito());}await w(600);
 {const[x,y]=await tile('exit');await stand('house',152,174);await touch(x,182);check(!!await until(U(`s.map==='farm'`),9000),'bato: the door leads out to the farm: '+await dito());}
 // the classroom
 await set(`{gawa:0,min:540,${G}}`);await stand('klase',104,134);await shut();await silid(m,'klase',18);
 await tapik('klase','eskwela',/./);
 await stand('klase',104,134);await touch(104,150);check(!!await until(U(`s.map==='bayan'`),9000),'klase: the door leads out to the town: '+await dito());
 const e=await js('return JSON.stringify(window.ERR||[])');check(e==='[]','no errors: '+e);
};
let sid=(await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.LUMA=1'})).identifier;await load();await lakad('luma');
await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:sid});await js('delete window.dbg;return 1');await load();check(await js('return typeof LUMA')==='undefined','the switch is off again');await lakad('bago');
// painted only: the windows turn with the hour, and outside the walls it is never black
for(const[n,o,map,x,y,dami]of[['kubo','gawa:0','house',104,126,2],['bato','gawa:4','house',152,174,2],['taas','gawa:4','taas',112,74,3],['klase','gawa:0','klase',104,134,6]]){
 await set(`{${o},min:600,${G}}`);await stand(map,x,y);await w(300);
 const a=JSON.parse(await js(SC+`return JSON.stringify([s.bint.length,s.bint.map(q=>q[0].alpha+q[1].alpha).reduce((a,b)=>a+b,0),s.cameras.main.backgroundColor.rgba])`));check(a[0]===dami&&a[1]===0,n+': '+dami+' windows, plain by day: '+a);check(!/rgba\(28,18,12/.test(a[2]),n+': outside the walls is warm, not black: '+a[2]);
 await js(SC+`S.min=1035;return 1`);await w(300);const d=JSON.parse(await js(SC+`return JSON.stringify(s.bint.map(q=>[q[0].alpha,q[1].alpha]))`));check(d.every(q=>q[0]>.3&&q[1]===0),n+': the windows show the dusk at 5:15 pm: '+d[0]);
 await js(SC+`S.min=1290;return 1`);await w(300);const g=JSON.parse(await js(SC+`return JSON.stringify(s.bint.map(q=>[q[0].alpha,q[1].alpha]))`));check(g.every(q=>q[0]===0&&q[1]===1),n+': the windows show the night at 9:30 pm: '+g[0]);await pic('gabi',n);}
// side by side: old on the left, painted on the right
for(const n of['kubo','kubo-gabi','bato','taas','klase'])if(kuha['luma'+n]&&kuha['bago'+n]){writeFileSync(join(out,tag+'-L-'+n+'-DATI.png'),Buffer.from(kuha['luma'+n],'base64'));writeFileSync(join(out,tag+'-L-'+n+'-BAGO.png'),Buffer.from(kuha['bago'+n],'base64'));}
const e=await js('return JSON.stringify(window.ERR||[])');check(e==='[]','no errors at the end: '+e);check(!errs.length,'no exceptions: '+errs.join(' ; ').slice(0,300));
console.log(tag,ok,'ok',bad,'failed');await finish(bad?1:0);
