// the location on a cover belongs to that certificate only (Ashraf / Jamjoom – Bishoy, 15 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const pr={id:'cl',company:{id:'C008',name:'Jamjoom'},depts:['QC'],info:{cal:'2026-11-26',iss:'2026-11-30'},items:[],machines:[],gen:{loc:'QC Lab.'}};const a=T.newItem({code:'A-1',description:'Balance'}),c=T.newItem({code:'A-2',description:'Balance'});pr.items.push(a,c);T.S.projects=[pr];
 let e='';try{T.setField(pr,a,'itLoc','Sterile room',function(){})}catch(x){e=x.message}
 const g=T.genDefaults(pr);return JSON.stringify({e,a:T.itLoc(a,g),c:T.itLoc(c,g),g:g.loc});});
console.log(r);const o=JSON.parse(r);console.log(o.a==='Sterile room'&&o.c==='QC Lab.'&&o.g==='QC Lab.'?'PASS cover-loc-own':'FAIL cover-loc-own');console.log(errs.slice(0,3));await b.close()})()
