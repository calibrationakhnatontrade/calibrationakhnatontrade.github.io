// Mars Egypt DP 60-498-2026: unit "Pa Acceptance Limits Measured" made the item kind-less → conductivity solutions, range (84:1413), Resolution N/A. The unit, kind, refs, range, limits and resolution are repaired (Bishoy, 23 Dec 2026). Fixture: /tmp/srv/mars-dp.json (customer data, not in the repo)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{const it=await (await fetch('/mars-dp.json')).json();const T=window.__T;const pr={id:'x',company:{id:'60',name:'Mars Egypt'},info:{},items:[it],machines:[]};T.unitKindFix(pr,it);
 return JSON.stringify({u:it.unit,ru:it.resUnit,k:T.itKind(it),refs:it.refs,r:[it.rMin,it.rMax],res:it.res,lim:it.old.fields.limits,lm:it.lim,cr:it.old.fields.calRange,sop:it.sopAuto||'',cn:it.cnMode||''});});
const o=JSON.parse(r),ok=o.u==='Pa'&&o.ru==='Pa'&&/pressure/i.test(o.k)&&o.refs.indexOf('sol-ec84')<0&&o.r.join('')===''&&o.res==='0.1'&&o.lim==='Measured'&&o.cr==='(-4.4) Pa'&&!o.cn;
console.log((ok?'PASS':'FAIL')+' unit noise Mars DP '+r,errs.slice(0,2));await b.close();process.exit(ok?0:1)})();
