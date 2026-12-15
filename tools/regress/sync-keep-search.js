// a device that restarted (its "Searching" turned empty) never sends back an empty item over a finished search of another device (Horus – 15 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const mk=o=>({id:'j',company:{name:'X'},items:[{id:'a',code:'PR2-190/TS.01',src:'list',old:o}],machines:[]});
 const base=mk({status:'missing',at:1}); const loc=mk(null); loc._base=T.syncItemH(base); const rem=mk({status:'missing',at:1});
 const m1=T.syncMerge(loc,rem).items[0].old;
 const base2=mk(null); const loc2=mk({status:'searching',at:2}); loc2._base=T.syncItemH(base2); const rem2=mk({status:'missing',at:3});
 const m2=T.syncMerge(loc2,rem2).items[0].old;
 return JSON.stringify({m1:m1&&m1.status,m2:m2&&m2.status});});
console.log(r);const o=JSON.parse(r);console.log(o.m1==='missing'&&o.m2==='missing'?'PASS sync-keep-search':'FAIL sync-keep-search');console.log(errs.slice(0,3));await b.close()})()
