const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:420}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;const co={id:'65',name:'Al Jamjoom Pharma'};const mk=(id,cal,codes)=>({id,company:co,info:{cal},items:codes.map(c=>{const it=T.newItem({code:c,description:'Drain Temperature Probe'});it.calDate=cal;return it}),machines:[]});
 const old=mk('o','2026-04-15',['MI-193-T/1','MI-193-T/2','MI-193-T/3']);const nw=mk('n','2026-12-01',['MI-193-T/1','MI-193-T/2','MI-193-T/3']);T.S.projects=[old,nw];T.S.cur='n';window.__p=nw;
 window.__draw=()=>{document.body.innerHTML='<div id="pm" style="padding:20px;max-width:1200px"></div><div id="dlg-root"></div>';document.getElementById('pm').innerHTML=T.dupBanner(nw);};window.__draw();});
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/srv/dup1.png'});
console.log(await p.evaluate(()=>window.__T.dupFind(window.__p).length));
await p.evaluate(()=>{window.__p.dupLaterN=3;window.__draw();});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/srv/dup2.png',clip:{x:0,y:0,width:1300,height:80}});await b.close();console.log(errs.slice(0,3))})()
