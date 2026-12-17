// v1052: a price offer is kept as a draft while typed; View then Back returns to the same offer; the view has an e-mail draft button
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1365,height:760}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{const T=window.__T;T.S.me={id:'U01',name:'Bishoy Ghobrial',role:'admin'};const W=ms=>new Promise(r=>setTimeout(r,ms));
 T.offEdit({id:'oftest1',date:'2026-12-17',co:'Sanofi',subject:'Calibration Offer',emails:['a@sanofi.com'],items:[{t:'item',desc:'Calibration of Balance',qty:2,unit:'',price:500}]});await W(300);
 const s=document.querySelector('[data-ofo=subject]');s.value='Calibration Offer 2027';s.dispatchEvent(new Event('change',{bubbles:true}));await W(2000);
 const saved=T.offAll().filter(o=>o.id==='oftest1')[0];
 document.getElementById('ofPv').click();await W(800);const pvBtns=[...document.querySelectorAll('.sheet-f button')].map(b=>b.textContent);
 document.getElementById('pvC').click();await W(400);const back=document.querySelector('[data-ofo=subject]');
 return {wip:!!(saved&&saved.wip),subj:saved&&saved.subject,pvBtns,backVal:back&&back.value};});
const dlP=p.waitForEvent('download',{timeout:60000}).catch(()=>null);await p.evaluate(()=>{document.getElementById('ofPv').click();});await p.waitForTimeout(800);await p.evaluate(()=>{[...document.querySelectorAll('.sheet-f button')].filter(b=>/E-mail/.test(b.textContent))[0].click();});const dl=await dlP;let eml='';if(dl){const fp=await dl.path();eml=require('fs').readFileSync(fp,'utf8');}r.eml=/X-Unsent: 1/.test(eml)&&/To: a@sanofi.com/.test(eml)&&/application\/pdf/.test(eml)&&eml.length>3000;
console.log(JSON.stringify(r),errs.slice(0,2));const ok=r.eml&&r.wip&&r.subj==='Calibration Offer 2027'&&r.pvBtns.some(x=>/E-mail draft/.test(x))&&r.pvBtns.some(x=>/Back/.test(x))&&r.backVal==='Calibration Offer 2027';console.log(ok?'PASS offer-draft':'FAIL offer-draft');await b.close();process.exit(ok?0:1)})()
