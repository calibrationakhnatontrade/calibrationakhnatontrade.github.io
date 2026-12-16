// v1022: tick several new invoices and save Excel + PDF of each into a chosen folder
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(2500);
const r=await p.evaluate(async()=>{const T=window.__T;T.S.me={id:'U01',name:'Bishoy Ghobrial'};const o={};
 const mk=(no)=>{const d=T.invNewDraft();d.no=no;d.custName='Test Co '+no;d.date='2026-12-16';d.lines=[{name:'Calibration for Balance',text:'Calibration for Balance',qty:2,price:330.75}];T.invDraftPut(d);return d;};
 const A=[mk('90001'),mk('90002')];
 const files={};window.showDirectoryPicker=async()=>({name:'Test folder',getFileHandle:async(n)=>({createWritable:async()=>({write:async(bl)=>{files[n]=bl.size},close:async()=>{}})})});
 T.invDraftsSheet();await new Promise(r=>setTimeout(r,300));o.boxes=document.querySelectorAll('[data-ids]').length>=2;
 await new Promise(res=>{T.invBulkExp(A,'both');const t=setInterval(()=>{if(Object.keys(files).length>=4){clearInterval(t);res();}},200);setTimeout(()=>{clearInterval(t);res();},60000);});
 o.files=Object.keys(files);o.ok=o.files.length===4&&o.files.every(n=>files[n]>500);return o;});
console.log(JSON.stringify(r));const ok=r.boxes&&r.ok;console.log(ok?'PASS inv-bulk':'FAIL inv-bulk');await b.close();process.exit(ok?0:1);})();
