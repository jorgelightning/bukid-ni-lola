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
// ---- version 155a (stage 1 of the warm painted look): the farm is painted, and it plays exactly as it did.
// The same walk is done twice, once with the old pixel pictures (the LUMA switch) and once painted:
// walk, dig, plant, water, harvest, visit the coop. The pictures of both are saved side by side in o155.
await send('Network.enable');await send('Network.setBlockedURLs',{urls:['*workers.dev*']});
const kuha={},pic=async(m,n)=>{await w(350);kuha[m+n]=(await send('Page.captureScreenshot')).data;};
const hawak=async i=>{for(let n=0;n<4;n++){const r=await js(`const B=document.getElementById('belt'),b=B.querySelector('button[data-i="${i}"]'),p=B.querySelector('button[aria-pressed="true"]');if(p&&p.dataset.i==='${i}'&&!B.classList.contains('buka'))return 'ok';const t=b&&b.getBoundingClientRect().width>10&&(B.classList.contains('buka')||!B.classList.contains('tiklop'))?b:p,r=t.getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])`);if(r==='ok')return true;await at(...JSON.parse(r));await w(350);}return false;};
const pixel=()=>js(`const s=dbg.ui.scene,o={};let n=0;for(const i of s.children.list){const k=i.texture?.key;if(!k||k==='__DEFAULT'||k==='__WHITE'||!i.visible)continue;if(i.texture.getSourceImage()._s)n++;else o[k]=1;}return JSON.stringify([n,Object.keys(o)])`);
const U=c=>`(()=>{${SC}return ${c}})()`;
const lakad=async(m)=>{
 const tag_=m==='luma'?'old pixel':'painted';console.log('--',tag_);
 await set(`{min:600,gold:300}`);await stand('farm',200,230);await shut();
 const px=JSON.parse(await pixel());if(m==='luma')check(px[0]===0,'with the switch, the old pictures are shown: '+px[0]+' painted');else check(px[1].length===0&&px[0]>20,'every picture on the farm is painted ('+px[0]+'); still pixel: '+px[1].join(', '));
 await pic(m,'1-bukid');
 // walk: tap the grass, and you get there
 const p0=JSON.parse(await js(SC+'return JSON.stringify([s.p.x,s.p.y])'));
 const t=JSON.parse(await js(SC+`const c=s.cameras.main.worldView;let b=null,bd=1e9;for(let y=4;y<s.M.h;y++)for(let x=1;x<s.M.w-1;x++){if(!st.diggable(x,y)||!st.diggable(x+1,y)||S.grid[x+','+y])continue;const X=x*16+8,Y=y*16+8;if(X<c.x+40||X>c.right-40||Y<c.y+c.height*.42||Y>c.y+c.height*.7)continue;const d=Math.hypot(X-s.p.x,Y-(s.p.y+48));if(d<bd){bd=d;b=[x,y];}}return JSON.stringify(b)`));
 check(!!t,'a free tile of grass is on screen');if(!t)return;const[tx,ty]=t,k=tx+','+ty,WX=tx*16+8,WY=ty*16+8;
 await touch(WX+16,WY+34);const near=await until(U(`!s.cur&&!s.q.length&&Math.hypot(s.p.x-${WX+16},s.p.y-${WY+34})<14`),9000);const p1=JSON.parse(await js(SC+'return JSON.stringify([s.p.x,s.p.y])'));
 check(!!near&&Math.hypot(p1[0]-p0[0],p1[1]-p0[1])>20,'you walk to where you tap: from '+p0.map(Math.round)+' to '+p1.map(Math.round));
 // dig
 check(await hawak(1),'the asarol is in hand');await touch(WX,WY);check(!!await until(U(`S.grid['${k}']?.t==='soil'&&!s.act`)),'the asarol digs the tile: '+await S(`grid['${k}']`));await shut();
 // plant
 await js(SC+`if(!st.seedList().length)st.add('s_kamatis',3);dbg.ui.hud();return 1`);check(await hawak(2),'the seeds are in hand');await w(300);
 const tr=await js(`const b=[...document.querySelectorAll('#tray button:not(.hide):not(.off)')].find(b=>b.offsetParent);if(!b)return '';const r=b.getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height/2])`);check(!!tr,'the seed tray opens');if(tr)await at(...JSON.parse(tr));await w(300);
 await touch(WX,WY);check(!!await until(U(`S.grid['${k}']?.k&&!s.act`)),'a seed is planted: '+await S(`grid['${k}']`));await shut();
 // water
 check(await hawak(3),'the water is in hand');await touch(WX,WY);check(!!await until(U(`S.grid['${k}']?.wet&&!s.act`)),'the plant is watered: '+await S(`grid['${k}']`));await shut();const tabi=()=>js(SC+`s.stop();Object.assign(s.p,{x:${WX+17},y:${WY+9},d:'l',mv:false});return 1`);await tabi();await w(500);
 await pic(m,'2-tanim');
 // it grows (the days are skipped), and the hand picks it
 const crop=JSON.parse(await S(`grid['${k}'].k`)||'""');
 for(const a of[1,2]){await js(SC+`const o=S.grid['${k}'];o.age=${a===1?1:99};s.sprite('${k}');return 1`);await w(250);if(a===1)await pic(m,'3-usbong');}
 check(await js(SC+`return st.ripe(S.grid['${k}'])`)===true,'the plant is ripe');await pic(m,'4-hinog');
 check(await hawak(0),'the hand is free');await touch(WX,WY);check(!!await until(U(`!st.ripe(S.grid['${k}']||{})&&!s.act`)),'the ripe plant is picked');await shut();
 check(await js(SC+`return st.has('${crop}')`)===true,'the '+crop+' is in the bayong');
 // the coop
 const[cx_,cy_]=await tile('coop');await stand('farm',cx_,cy_+30);await pic(m,'5-kulungan');await touch(cx_,cy_-4);const pn=await until(`(document.querySelector('.panel')?.innerText||document.querySelector('.talk')?.getAttribute('aria-label')||document.getElementById('toast').textContent||document.getElementById('ulap').textContent||'')`,7000);
 check(/manok|hen|itlog|egg|coop|kulungan|feed|darak/i.test(pn),'the coop answers a tap: '+String(pn).replace(/\n+/g,' | ').slice(0,90));await pic(m,'6-kulungan-tap');await shut();
 const e=await js('return JSON.stringify(window.ERR||[])');check(e==='[]','no errors: '+e);
};
let sid=(await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.LUMA=1'})).identifier;await load();await lakad('luma');
await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:sid});await js('delete window.dbg;return 1');await load();check(await js('return typeof LUMA')==='undefined','the switch is off again');await lakad('bago');
// side by side: old on the left, painted on the right
await send('Page.navigate',{url:'about:blank'});await w(600);await send('Emulation.setDeviceMetricsOverride',{width:W*2+8,height:H,deviceScaleFactor:2,mobile:false});
for(const n of['1-bukid','2-tanim','3-usbong','4-hinog','5-kulungan','6-kulungan-tap']){if(!kuha['luma'+n]||!kuha['bago'+n])continue;await js(`document.body.style.cssText='margin:0;background:#3b2530;display:flex;gap:8px';document.body.innerHTML='';for(const d of ${JSON.stringify([kuha['luma'+n],kuha['bago'+n]])}){const i=new Image();i.src='data:image/png;base64,'+d;i.style.cssText='width:${W}px;height:${H}px';document.body.append(i);await i.decode();}return 1`);await w(200);writeFileSync(join(out,tag+'-tabi-'+n+'.png'),Buffer.from((await send('Page.captureScreenshot')).data,'base64'));}
console.log(bad?'FAILED '+bad:'ALL OK',ok,'checks; pictures: o155/'+tag+'-tabi-*.png');console.log(errs.slice(0,3).join(' | ').slice(0,400));
await finish(bad?1:0);
