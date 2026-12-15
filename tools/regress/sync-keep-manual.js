// a search result ("No old cert") from one device never wipes an item prepared on another (Horus Insulin – Bishoy, 15 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const mk=()=>({id:'j',company:{name:'X'},items:[{id:'a',code:'PR2-183/TS.01',src:'list',reqPts:['2','121','140']},{id:'b',code:'PR2-183/TS.02',src:'list'}],machines:[]});
 const base=mk(); const loc=mk(); loc._base=T.syncItemH(base); loc.items[0].old={status:'missing'}; loc.items[1].old={status:'missing'};
 const rem=mk(); rem.items[0].old={status:'manual',points:[{point:'2'},{point:'121'}]}; rem.items[0].manTried=1;
 const m=T.syncMerge(loc,rem); const a=m.items.find(x=>x.id==='a'),c=m.items.find(x=>x.id==='b');
 const loc2=mk(); loc2.items[0].old={status:'missing'}; const rem2=mk(); rem2.items[0].old={status:'manual',points:[{point:'2'}]}; const h=T.syncOldHeal(loc2,rem2);
 const lost={code:'X',src:'list',reqPts:['1','2'],manTried:1,old:{status:'missing'}};
 return JSON.stringify({a:a.old.status,aPts:(a.old.points||[]).length,man:a.manTried,b:c.old.status,heal:h&&loc2.items[0].old.status,autoOk:T.autoManOk(lost)});});
console.log(r);const o=JSON.parse(r);console.log(o.a==='manual'&&o.aPts===2&&o.b==='missing'&&o.heal==='manual'&&o.autoOk?'PASS sync-keep-manual':'FAIL sync-keep-manual');console.log(errs.slice(0,3));await b.close()})()
