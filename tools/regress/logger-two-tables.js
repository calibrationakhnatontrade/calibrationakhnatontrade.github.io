// v1062: customer list "Data Logger EFENTO Model: X" with "( -10, 5, 10, 20, 40) °C (10, 40, 70, 90) %R.H" and "±1 °C ±5 %R.H" – maker, model, and two tables each with its points and limit (Eva Pharma, 17 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T;const R=T.impBuild([{code:'QA-308',name:'Data Logger EFENTO\nModel: 5906660327042',sn:'282C0240DB5F',pts:'( -10, 5, 10, 20, 40) °C \n(10, 40, 70, 90) %R.H',crit:' ±1 °C\n ±5 %R.H',man:'',model:'',range:'',loc:''}]);const it=R.units[0];
 const x=T.newItem({code:it.code,description:it.description,manufacturer:it.manufacturer,model:it.model,serial:it.serial,src:'list'});x.reqQ=it.reqQ;T.mqSetup(x);
 return {d:it.description,m:it.manufacturer,mo:it.model,q:(x.qs||[]).map(q=>q.short+':'+q.old.points.map(z=>z.point).join(',')+'±'+(q.lim||{}).val)};});
const ok=r.d==='Temperature & Humidity Data Logger'&&r.m==='EFENTO'&&r.mo==='5906660327042'&&r.q.join('|')==='Humidity:10,40,70,90±5|Temperature:-10,5,10,20,40±1';
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS logger-two-tables':'FAIL logger-two-tables');await b.close();process.exit(ok?0:1)})()
