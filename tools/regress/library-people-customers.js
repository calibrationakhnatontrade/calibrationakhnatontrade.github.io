const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;T.S.me={id:'u0',name:'Bishoy Ghobrial',role:'superadmin'};T.S.data={devices:[],companies:[{id:'C1',name:'ACDIMA',active:true}],users:[]};T.dsLibSheet('ppl');});
await p.waitForTimeout(600);await p.screenshot({path:'/tmp/srv/ppl.png'});
await p.fill('#pplN','Test Person');await p.fill('#pplJ','Calibration Engineer');await p.click('#pplA');await p.waitForTimeout(400);console.log('added',await p.evaluate(()=>document.body.innerText.includes('Test Person')));
await p.evaluate(()=>window.__T.dsLibSheet('co'));await p.waitForTimeout(500);await p.screenshot({path:'/tmp/srv/coadd.png',clip:{x:0,y:0,width:1300,height:260}});
console.log(errs.slice(0,3));await b.close()})()
