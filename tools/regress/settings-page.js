const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;T.S.me={id:'u0',name:'Bishoy Ghobrial',role:'superadmin'};T.S.setPg=true;T.renderSetPage();});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/srv/setpg.png'});
await p.click('[data-st="bin"]');await p.waitForTimeout(500);console.log('bin opened',await p.evaluate(()=>document.querySelector('.sheet h2')&&document.querySelector('.sheet h2').textContent));
console.log(errs.slice(0,3));await b.close()})()
