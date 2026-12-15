// single units sharing one cover: every unit's row is editable and its location stays its own (Medical Packaging – Ashraf, 15 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>{if(!/splashDone/.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const T=window.__T,S=T.S;S.me={id:'U01',name:'Bishoy Ghobrial',role:'superadmin'};
 const its=['11170','11329422','23330288'].map(c=>{const it=T.newItem({code:c,description:'Vernier Caliper',unit:'mm',rMin:'0',rMax:'150'});it.res='0.02';return it;});
 its[2].src='list';its[2].note='New – from the field data sheet (Romany, 11-2026)';
 const pr={id:'cv',company:{id:'C101',name:'Medical Packaging',code:'183'},info:{cal:'2026-12-02',iss:'2026-12-14'},items:its,machines:[],stage:'done'};S.projects=[pr];S.cur='cv';
 const G=T.coverGroups(pr);const gi=G.findIndex(g=>g.items.length===3);T.coverTable(pr,gi);await new Promise(r=>setTimeout(r,600));
 const ins=[...document.querySelectorAll('input[data-ct$="|itLoc"]')];const before=ins.map(e=>e.value);
 ins[1].value='Production';ins[1].dispatchEvent(new Event('input',{bubbles:true}));
 const g=T.genDefaults(pr);const locs=its.map(i=>T.itLoc(i,g));
 document.getElementById('sheet-root').innerHTML='';T.coverSheet(pr,gi);await new Promise(r=>setTimeout(r,600));
 const all=document.querySelector('input[data-cv="all.loc"]');const rows=document.querySelectorAll('input[data-cvl]').length;all.value='Production';all.dispatchEvent(new Event('input',{bubbles:true}));
 const one=document.querySelector('input[data-cvl]');one.value='QC';one.dispatchEvent(new Event('input',{bubbles:true}));
 return JSON.stringify({gi,n:ins.length,before,locs,rows,after:its.map(i=>T.itLoc(i,g))});});
console.log(r);const o=JSON.parse(r);console.log(o.n===3&&o.locs[0]==='N/A'&&o.locs[1]==='Production'&&o.locs[2]==='N/A'&&o.before[2]===''&&o.rows===3&&o.after.join()==='QC,Production,Production'?'PASS cover-rows-edit':'FAIL cover-rows-edit');console.log(errs.slice(0,3));await b.close()})()
