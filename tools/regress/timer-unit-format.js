const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
await p.evaluate(()=>{const T=window.__T;const it=T.newItem({code:'R1-126/TM',description:'Timer',unit:'Hr:Min:Sec'});it.refU='Hr:Min:Sec';it.spUnit='Min';it.resUnit='Hr:Min:Sec';const pts=[5,10,15,20,30,60];it.old={status:'found',fields:{description:'Timer'},points:pts.map(x=>({point:String(x),ref:(x/60).toFixed(4),reading:String(x)}))};it.nv={};pts.forEach((x,i)=>it.nv[i]={ref:(x/60).toFixed(4),reading:String(x)});const pr={id:'x',company:{name:'Test',code:'1'},info:{cal:'2026-12-01'},items:[it],machines:[]};T.S.projects=[pr];T.S.cur='x';window.__it=it;T.readingsSheet(pr,it);});
await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>{const it=window.__it;return JSON.stringify({timer:window.__T.isTimer(it),unit:it.unit,refU:it.refU,sp:it.spUnit,tm:it.tm,nv0:it.nv[0],nv5:it.nv[5]})}));
await p.screenshot({path:'/tmp/srv/tm7.png'});
const s=await p.$$('select.tmhd');console.log('selects',await Promise.all(s.map(x=>x.evaluate(e=>e.dataset.tmh+':'+e.value))));
const r=s.find(async x=>1);await s[s.length>2?1:1].selectOption('Hr');await p.waitForTimeout(700);
console.log(await p.evaluate(()=>JSON.stringify({tm:window.__it.tm,nv0:window.__it.nv[0]})));await p.screenshot({path:'/tmp/srv/tm8.png'});
console.log(errs.slice(0,3));await b.close()})()
