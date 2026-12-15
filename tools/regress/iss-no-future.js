// the date of issue is never a future date (Medical Packaging, 28 Dec for a calibration of 2 Dec – Bishoy, 15 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T;const t=new Date();const f=d=>d.toISOString().slice(0,10);const fut=new Date(t.getTime()+20*864e5),past=new Date(t.getTime()-10*864e5);
 const mk=(cal,iss)=>({id:'x'+Math.random(),company:{name:'X',code:'1'},info:{cal,iss,rec:cal,wo:cal,due:''},items:[],machines:[]});
 const a=mk(f(past),f(fut)); T.ensureInfo(a); const b2=mk(f(fut),f(fut)); T.ensureInfo(b2); const c=mk(f(past),f(past)); T.ensureInfo(c);
 return JSON.stringify({a:a.info.iss,aOk:a.info.iss<=f(t)&&a.info.iss>=f(past),b:b2.info.iss===f(fut),c:c.info.iss===f(past)});});
console.log(r);const o=JSON.parse(r);console.log(o.aOk&&o.b&&o.c?'PASS iss-no-future':'FAIL iss-no-future');console.log(errs.slice(0,3));await b.close()})()
