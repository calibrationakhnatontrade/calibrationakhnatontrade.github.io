const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
console.log(await p.evaluate(()=>{const T=window.__T;const pr={id:'r',company:{id:'9',name:'Novartis'},info:{cal:'2026-08-25',iss:'2026-12-10',rec:'2026-12-27',wo:'2026-08-18'},items:[],machines:[]};const inf=T.ensureInfo(pr);return JSON.stringify({rec:inf.rec,was:inf.recWas,ok26:T.recOk(inf,'2026-08-26'),ok27:T.recOk(inf,'2026-08-27'),okDec:T.recOk(inf,'2026-12-27')});}));
console.log(errs.slice(0,3));await b.close()})()
