// Date received: from the job's last calibration day up to today – never a future date (Bishoy, 14 Dec 2026 – Novartis)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const t=new Date(),td=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');const fut=(t.getFullYear()+1)+'-01-15';
 const pr={id:'r',company:{id:'9',name:'Novartis'},info:{cal:'2026-08-25',iss:'2026-12-10',rec:fut,wo:'2026-08-18'},items:[],machines:[]};const inf=T.ensureInfo(pr);
 const o={healed:inf.rec,was:inf.recWas,ok26:T.recOk(inf,'2026-08-26',pr),okDec:T.recOk(inf,'2026-12-10',pr),okToday:T.recOk(inf,td,pr),fut:T.recOk(inf,fut,pr),before:T.recOk(inf,'2026-08-24',pr)};
 pr.items=[{calDate:'2026-12-05'}];o.afterItem=T.recOk(inf,'2026-11-01',pr);o.itemDay=T.recOk(inf,'2026-12-05',pr);
 const p2={id:'q',company:{id:'9',name:'X'},info:{cal:'2026-08-25',rec:'2026-08-25',recWas:'2026-12-01'},items:[],machines:[]};const i2=T.ensureInfo(p2);o.back=i2.rec;return JSON.stringify(o);});
console.log(r);const o=JSON.parse(r);console.log(o.healed==='2026-08-25'&&o.ok26&&o.okDec&&o.okToday&&!o.fut&&!o.before&&!o.afterItem&&o.itemDay&&o.back==='2026-12-01'?'PASS date-received':'FAIL date-received');console.log(errs.slice(0,3));await b.close()})()
