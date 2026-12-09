const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;T.S.me={id:'u0',name:'Bishoy Ghobrial',role:'superadmin'};T.dsLibSheet('eq');});await p.waitForTimeout(700);
await p.screenshot({path:'/tmp/srv/eqf1.png'});
await p.click('#eqmD .msdB');await p.check('#eqmD input[value="ex"]');await p.check('#eqmD input[value="m1"]');await p.screenshot({path:'/tmp/srv/eqm.png'});await p.click('#eqmD [data-msok]');await p.waitForTimeout(500);console.log('shown ex+m1',await p.evaluate(()=>document.querySelector('.eqn').textContent));
await p.click('[data-eqdue="ex"]');await p.waitForTimeout(500);console.log('shown ex',await p.evaluate(()=>document.querySelector('.eqn').textContent));
await p.screenshot({path:'/tmp/srv/eqf2.png'});
await p.click('[data-eqbat]');await p.waitForTimeout(500);await p.screenshot({path:'/tmp/srv/eqf3.png'});
await p.evaluate(()=>window.__T.dsLibSheet('eq'));await p.waitForTimeout(400);await p.click('[data-eqrem]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/srv/eqf4.png'});
console.log(errs.slice(0,3));await b.close()})()
