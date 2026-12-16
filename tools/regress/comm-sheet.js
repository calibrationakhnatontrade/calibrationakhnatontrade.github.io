// v1030: the commission sheet opens as a view first: three sections with the days each invoice took
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1365,height:760}});await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3000);
const r=await p.evaluate(async()=>{const T=window.__T;T.S.me={id:'U01',name:'Bishoy Ghobrial'};
 const mk=(no,inv,paid,days,type,un)=>({no,r:{invoice_date:inv,amount_untaxed:un,_tot:un*1.14,name:'INV/'+no},cust:'Cust '+no,po:'PO'+no,poD:'',cr:{type},paidD:paid,days,pays:[{d:paid,v:un*1.14,j:'Bank'}],ed:no==='33001'?{chq:'104522',amt:1140,way:'Cheque'}:null});
 window.__INVA=[mk('33001','2026-09-01','2026-10-10',39,'On Site',1000),mk('33002','2026-08-01','2026-11-10',101,'Lascar',2000),mk('33003','2026-05-01','2026-11-20',203,'On Site',3000),mk('33004','2026-05-01','2026-06-20',50,'On Site',3000)];
 T.commSheetX('Q4-2026');await new Promise(r=>setTimeout(r,800));const f=document.getElementById('ivF');const d=f&&f.contentDocument;const t=d?d.body.innerText:'';
 const btn=[...document.querySelectorAll('#ivw .ivwh button')].map(b=>b.textContent);
 document.getElementById('ivw').remove();T.commAbroadX('Q4-2026');await new Promise(r=>setTimeout(r,800));const f2=document.getElementById('ivF');const t2=f2&&f2.contentDocument?f2.contentDocument.body.innerText:'';const ab=/Scandens/.test(t2)&&/AKH2607/.test(t2)&&!/MS Pharma/.test(t2);
 return {ab,view:!!f,secs:(t.match(/Less Than 120 days|More Than 120 days/g)||[]).length,days:/203 days/.test(t)&&/39 days/.test(t),chq:/104522/.test(t),q3out:!/33004/.test(t),btn};});
console.log(JSON.stringify(r));await p.screenshot({path:'/tmp/cs.png'});const ok=r.ab&&r.view&&r.secs>=2&&r.days&&r.chq&&r.q3out&&r.btn.some(x=>/Excel/.test(x));console.log(ok?'PASS comm-sheet':'FAIL comm-sheet');await b.close();process.exit(ok?0:1);})();
