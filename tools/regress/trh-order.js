// v1067: temperature table before humidity on a T&RH certificate; an empty Range / Cal. Range is written N/A (Bishoy, 20 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T;const it=T.newItem({code:'QA-308',description:'Temperature & Humidity Data Logger',manufacturer:'EFENTO',src:'list'});it.reqQ=[{k:'t',pts:['-10','5'],lim:'1'},{k:'rh',pts:['10','40'],lim:'5'}];T.mqSetup(it);
 const ord=T.stdGenBlocks(it).map(bi=>it.qs.find(q=>q.bi===bi)).map(q=>q.short);
 const P={id:'x',company:{id:'C1',name:'T'},info:{cal:'2026-12-20'},items:[it],machines:[]};let rows=[];try{rows=T.dataRows(P,it,false);}catch(e){rows=[['ERR',e.message]]}
 const flat=JSON.stringify(rows);return {ord,range:/"Range","N\/A"/.test(flat),cal:/"Cal\. Range","N\/A"/.test(flat),flat:flat.slice(0,300)};});
const ok=r.ord.join()==="Temperature,Humidity"&&r.range&&/Cal\. Range","\(-10 : 5\) °C & \(10 : 40\) %R\.H\./.test(r.flat);console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS trh-order':'FAIL trh-order');await b.close();process.exit(ok?0:1)})()
