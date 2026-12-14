// ±5 % F.S with no range: never judged as 5 % of the point; the item is Missing data and saving is stopped;
// a range written once is offered to the like instruments (same model and unit) still without one (Bishoy, 14 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{const m=await import('/pdfjs/pdf.min.mjs');m.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.mjs';window.pdfjsLib=m;const T=window.__T;const bl=await (await fetch('/glatt.pdf')).blob();const f=new File([bl],'g.pdf',{type:'application/pdf'});
 const R=T.impBuild(await T.impRead(f));const pr={id:'g',company:{id:'1',name:'GLATT test'},info:{cal:'2026-11-26'},items:[],machines:[],depts:[],gen:{start:'1'}};T.impAdd(pr,R,{},{});T.S.projects=[pr];T.S.cur='g';window.__p=pr;
 const lc=pr.items.find(i=>i.code==='PR2-187/LC.01');const o={};
 o.lvNoRange=T.limitVal('± 5 % F.S',20,21);o.lnNoRange=T.limNum(lc,20);o.issue=T.itemIssues(lc).filter(x=>/F\.S/.test(x)).length;o.mis=T.misList(lc).some(x=>/Range/.test(x.msg));
 lc.rMin='0';lc.rMax='400';o.lnRange=T.limNum(lc,20);o.issue2=T.itemIssues(lc).filter(x=>/F\.S/.test(x)).length;
 const ts=pr.items.find(i=>i.code==='PR2-185/TS.01');window.__ts=ts;o.sameModel=pr.items.filter(i=>i.model===ts.model&&i.unit===ts.unit).length;
 T.setField(pr,ts,'rMin','0',()=>{});T.setField(pr,ts,'rMax','150',()=>{});await new Promise(r=>setTimeout(r,200));o.dlg=!!document.querySelector('[data-sco="job"]');o.dlgTxt=(document.querySelector('.spd')||{}).innerText||'';return JSON.stringify(o);});
const o=JSON.parse(r);console.log(JSON.stringify(Object.assign({},o,{dlgTxt:o.dlgTxt.slice(0,260)})));await p.screenshot({path:'/tmp/srv/fs1.png'});
if(o.dlg){await p.click('[data-sco="job"]');await p.waitForTimeout(300);}
const r2=await p.evaluate(()=>{const pr=window.__p,ts=window.__ts;const L=pr.items.filter(i=>i.model===ts.model&&i.unit===ts.unit);return JSON.stringify({filled:L.filter(i=>i.rMin==='0'&&i.rMax==='150').length,of:L.length,other:pr.items.filter(i=>i.model!==ts.model&&i.unit===ts.unit&&i.rMax==='150').length});});
console.log(r2);const o2=JSON.parse(r2);
const ok=o.lvNoRange===null&&o.lnNoRange===null&&o.issue===1&&o.mis&&o.lnRange===20&&o.issue2===0&&o.dlg&&o2.filled===o2.of&&o2.other===0;console.log(ok?'PASS glatt-fs-range':'FAIL glatt-fs-range');console.log(errs.slice(0,3));await b.close()})()
