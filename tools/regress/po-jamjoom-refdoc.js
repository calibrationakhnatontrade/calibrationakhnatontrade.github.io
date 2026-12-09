const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/PG/.test(m.text()))console.log(m.text())});
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{const m=await import('/pdfjs/pdf.min.mjs');m.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.mjs';window.pdfjsLib=m;const T=window.__T;const bl=await (await fetch('po266.pdf')).blob();const f=new File([bl],'5215000266.pdf',{type:'application/pdf'});
 const pg=await T.anyPages(f);console.log('PG '+JSON.stringify(pg).slice(0,4000));const r=await T.poRead(f);return JSON.stringify({n:r.lines.length,lines:r.lines.map(l=>[l.desc,l.qty,l.price,l.total]),num:r.number});});
console.log(r);console.log(errs.slice(0,3));await b.close()})()
