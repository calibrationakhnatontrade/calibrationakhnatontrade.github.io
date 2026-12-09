const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;T.S.me={id:'u0',name:'Bishoy Ghobrial',role:'superadmin'};T.S.lib=true;T.renderLib();});
await p.waitForTimeout(800);await p.screenshot({path:'/tmp/srv/libpg.png'});
await p.evaluate(()=>{window.__T.renderLaunch();});await p.waitForTimeout(800);console.log('pop after home',await p.evaluate(()=>!!document.getElementById('libPop')||!!document.getElementById('libPg')));
console.log(errs.slice(0,3));await b.close()})()
