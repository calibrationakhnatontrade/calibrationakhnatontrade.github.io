// Mars Egypt DP gauges: same code, different description (location) = different devices, not "entered twice" (Bishoy, 22 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const co={id:'60',name:'Mars Egypt'};const mk=(rows)=>({id:'n',company:co,info:{cal:'2026-12-15'},items:rows.map(r=>{const it=T.newItem({code:r[0],description:r[1]});it.calDate='2026-12-15';return it}),machines:[]});
 const a=mk([['Peanut Corridor /DP','Between Peanut Corridor and Scrap Corridor'],['Peanut Corridor/DP','Between Peanut Finished Store & Peanut Corridor'],['Hygiene/DP','Between Raw Peanut & Hygiene Rooms'],['Hygiene/DP','Between Raw Peanut & Hygiene Rooms']]);T.S.projects=[a];
 return T.dupFind(a).map(x=>x.it.code).join('|');});
const ok=r==='Hygiene/DP';console.log((ok?'PASS':'FAIL')+' dup same code diff desc: '+r,errs.slice(0,2));await b.close();process.exit(ok?0:1)})();
