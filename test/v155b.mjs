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
// ---- version 155b (stage 2 of the warm painted look): the town is painted, and it plays exactly as it did.
// The same walk is done twice, once with the old pixel pictures (the LUMA switch) and once painted:
// stand in the plaza, walk, tap three doors (church, bakery, school) and one person. The pictures of both are saved side by side in o155.
await send('Network.enable');await send('Network.setBlockedURLs',{urls:['*workers.dev*']});
const kuha={},pic=async(m,n)=>{await w(350);kuha[m+n]=(await send('Page.captureScreenshot')).data;};
const pixel=()=>js(`const s=dbg.ui.scene,o={};let n=0;for(const i of s.children.list){const k=i.texture?.key;if(!k||k==='__DEFAULT'||k==='__WHITE'||!i.visible)continue;if(i.texture.getSourceImage()._s)n++;else o[k]=1;}return JSON.stringify([n,Object.keys(o)])`);
const U=c=>`(()=>{${SC}return ${c}})()`,dito=async()=>JSON.parse(await js(SC+`return JSON.stringify([Math.round(s.p.x),Math.round(s.p.y),s.map])`));
const sagot=()=>until(`(document.querySelector('.panel')?.innerText||document.querySelector('.talk')?.getAttribute('aria-label')||document.getElementById('toast').textContent||document.getElementById('ulap').textContent||'')`,8000);
const BUO=`S.aral.p=30;S.proy={...S.proy,pan:[1,1,1],esk:[1,1,1],kort:[1,1,1]};S.pondo=['silungan','sorbetes','aklatan'];Object.assign(S.kain,{b:3,pangalan:'Kainan'});`;
const lakad=async m=>{
 console.log('--',m==='luma'?'old pixel':'painted');
 await set(`{goal:9,min:600,guest:[],gold:300}`);await js(SC+BUO+'return 1');await stand('bayan',208,250);await shut();
 const[n,px]=JSON.parse(await pixel());
 if(m==='luma')check(n===0,'old look: no painted picture in town ('+n+')');else{check(px.length===0,'painted: no pixel picture is left in town: '+px.join());check(n>40,'painted: the town is drawn ('+n+' pictures)');}
 await pic(m,'1-plaza');
 // every picture stands where it stood: the same places and sizes in dots, old and new
 const lugar=await js(SC+`return JSON.stringify(s.still.filter(i=>i.texture&&i.active).map(i=>[Math.round(i.x),Math.round(i.y),Math.round(i.displayWidth),Math.round(i.displayHeight),i.depth]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]||a[3]-b[3]||a[4]-b[4]))`);
 if(m==='luma')kuha.lugar=lugar;else check(lugar===kuha.lugar,'every picture has the place, the size and the depth of the pixel one ('+JSON.parse(lugar).length+' pictures)');
 // walk across the plaza by a tap on the ground
 await touch(272,268);check(!!await until(U(`Math.abs(s.p.x-272)<10&&Math.abs(s.p.y-268)<12&&!s.p.mv`),9000),'a tap on the plaza walks there: '+await dito());await pic(m,'2-lakad');
 const dati=await js(SC+`return S.gold+' '+JSON.stringify(S.inv)`);
 // three doors: the church and the bakery answer at the door, the school door leads into the classroom
 for(const[id,sx,sy,dx,dy,re]of[['simbahan',208,185,208,112,/simbahan|church|inaayos|dasal|pray|padre/i],['panaderya',322,160,321,110,/panaderya|bakery|tinapay|bread|pandesal|inaayos/i]]){
  await stand('bayan',sx,sy);await touch(dx,dy);const t=await sagot();check(re.test(t),id+': the door answers a tap: '+String(t).replace(/\n+/g,' | ').slice(0,80));await pic(m,'3-'+id);await shut();}
 await stand('bayan',72,186);await pic(m,'4-paaralan');const[px_,py_]=await tile('pasukan');await touch(px_,py_);
 const pasok=await until(U(`s.map==='klase'||document.querySelector('.panel')?.innerText||document.querySelector('.talk')?.getAttribute('aria-label')||document.getElementById('toast').textContent`),9000);
 check(!!pasok,'the school door answers a tap: '+String(pasok).replace(/\n+/g,' | ').slice(0,80));await w(900);await pic(m,'5-pasukan');await shut();
 // one person: Mang Rey in the plaza
 await stand('bayan',330,290);await touch(344,258);const t=await sagot();check(/rey/i.test(t),'a person answers a tap: '+String(t).replace(/\n+/g,' | ').slice(0,80));await pic(m,'6-tao');await shut();
 check(await js(SC+`return S.gold+' '+JSON.stringify(S.inv)`)===dati,'nothing was paid or lost');
 // the market and the sea side, for the pictures
 await stand('bayan',150,505);await pic(m,'7-palengke');await stand('bayan',296,590);await pic(m,'8-dagat');
 const e=await js('return JSON.stringify(window.ERR||[])');check(e==='[]','no errors: '+e);
};
let sid=(await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.LUMA=1'})).identifier;await load();await lakad('luma');
await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:sid});await js('delete window.dbg;return 1');await load();check(await js('return typeof LUMA')==='undefined','the switch is off again');await lakad('bago');
// side by side: old on the left, painted on the right
await send('Page.navigate',{url:'about:blank'});await w(600);await send('Emulation.setDeviceMetricsOverride',{width:W*2+8,height:H,deviceScaleFactor:2,mobile:false});
for(const n of['1-plaza','2-lakad','3-simbahan','3-panaderya','4-paaralan','5-pasukan','6-tao','7-palengke','8-dagat']){if(!kuha['luma'+n]||!kuha['bago'+n])continue;await js(`document.body.style.cssText='margin:0;background:#3b2530;display:flex;gap:8px';document.body.innerHTML='';for(const d of ${JSON.stringify([kuha['luma'+n],kuha['bago'+n]])}){const i=new Image();i.src='data:image/png;base64,'+d;i.style.cssText='width:${W}px;height:${H}px';document.body.append(i);await i.decode();}return 1`);await w(200);writeFileSync(join(out,tag+'-tabib-'+n+'.png'),Buffer.from((await send('Page.captureScreenshot')).data,'base64'));}
console.log(bad?'FAILED '+bad:'ALL OK',ok,'checks; pictures: o155/'+tag+'-tabib-*.png');console.log(errs.slice(0,3).join(' | ').slice(0,400));
await finish(bad?1:0);
