// v1045: the items-of-a-cover table has the location of each item and one for all
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1365,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(async()=>{const T=window.__T;T.S.me={id:'U01',name:'Bishoy'};const pr={id:'cl2',company:{id:'C101',name:'Medical Packaging'},depts:[],info:{cal:'2026-12-02',iss:'2026-12-14'},items:[],machines:[],gen:{}};
 for(let i=0;i<3;i++){const x=T.newItem({code:'C'+i,description:'Vernier Caliper',manufacturer:'Mitutoyo'});x.unit='mm';x.lim={type:'abs',val:'0.05',unit:''};x.old={status:'manual',fields:{},points:[{point:'50'}]};pr.items.push(x);}T.S.projects=[pr];
 T.coverItemsSheet(pr,0);await new Promise(r=>setTimeout(r,300));document.getElementById('citLoc').value='Production';document.getElementById('citLocOk').click();await new Promise(r=>setTimeout(r,300));
 const cells=[...document.querySelectorAll('[data-ci$="|loc"]')].map(e=>e.value);const lim=document.querySelector('[data-ci$="|limits"]').value;return {cells,lim,all:pr.items.every(x=>x.loc==='Production')};});
await p.screenshot({path:'/tmp/cil.png'});console.log(JSON.stringify(r),errs.slice(0,2));const ok=r.all&&r.cells.length===3&&r.cells.every(v=>v==='Production')&&/mm/.test(r.lim);console.log(ok?'PASS cover-items-loc':'FAIL cover-items-loc');await b.close();process.exit(ok?0:1)})()
