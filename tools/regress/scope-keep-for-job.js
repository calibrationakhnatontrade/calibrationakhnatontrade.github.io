const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;const its=['A','B','C'].map(c=>{const it=T.newItem({code:c,description:'Gauge'});return it});const pr={id:'f',company:{id:'65',name:'Jamjoom'},info:{cal:'2026-12-01'},items:its,machines:[]};T.S.projects=[pr];T.S.cur='f';window.__pr=pr;document.body.insertAdjacentHTML('beforeend','<div id="dlg-root"></div>');T.dfmtSet(pr,its[1],'day');});
await p.waitForTimeout(400);await p.screenshot({path:'/tmp/srv/dfm.png'});await p.check('#scRem');await p.click('[data-sco="it"]');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>window.__pr.items.map(i=>window.__T.calShow(window.__pr,i)).join(' | ')));
await p.evaluate(()=>window.__T.dfmtSet(window.__pr,window.__pr.items[0],'day'));await p.waitForTimeout(300);console.log('asked again',await p.evaluate(()=>!!document.querySelector('[data-sco]')));await p.waitForTimeout(300);
console.log(await p.evaluate(()=>window.__pr.items.map(i=>window.__T.calShow(window.__pr,i)).join(' | ')));
console.log(errs.slice(0,3));await b.close()})()
