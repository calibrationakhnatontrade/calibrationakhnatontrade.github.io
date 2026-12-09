const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;T.S.me={id:'u0',name:'Bishoy Ghobrial',role:'superadmin'};T.dsLibSheet('eq');});await p.waitForTimeout(600);
await p.screenshot({path:'/tmp/srv/eqx_tab.png',clip:{x:0,y:0,width:1300,height:200}});
await p.click('[data-eqx="xls"]');await p.waitForTimeout(2500);await p.screenshot({path:'/tmp/srv/eqx_pv.png'});
await p.evaluate(()=>{window.__T.S.lib=true;window.__T.renderLib();});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/srv/lib4.png'});
console.log(errs.slice(0,3));await b.close()})()
