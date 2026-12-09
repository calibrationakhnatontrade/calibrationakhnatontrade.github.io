const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;T.LSx.set('scRem',{calDate:'job',interval:'job'});const its=['A','B','C','D'].map(c=>{const it=T.newItem({code:c,description:'Pressure Gauge'});it.certNo='65-0'+c;return it});const pr={id:'d',company:{id:'65',name:'Jamjoom'},info:{cal:'2026-12-01'},items:its,machines:[]};T.S.projects=[pr];T.S.cur='d';window.__pr=pr;T.selDatesSheet(pr,[its[0],its[1]]);});
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/srv/dates1.png'});
await p.fill('#sdD','2026-12-05');await p.selectOption('#sdI','Six Months');await p.click('#sdOk');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>JSON.stringify(window.__pr.items.map(i=>[i.code,i.calDate||'',i.interval||'']))));
await p.evaluate(()=>{const T=window.__T;T.pallDateSheet(window.__pr,window.__pr.items[2]);});await p.waitForTimeout(400);await p.fill('#pdC','2026-12-07');await p.dispatchEvent('#pdC','change');await p.waitForTimeout(400);
console.log('asked where',await p.evaluate(()=>!!document.querySelector('[data-sco]')));await p.screenshot({path:'/tmp/srv/dates2.png'});
console.log(errs.slice(0,3));await b.close()})()
