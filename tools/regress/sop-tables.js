// v1085: procedure, tables and reference match – SOP-TRH with a thermo-hygrometer gives a temperature table AND a humidity table (temperature points kept); back to SOP-TEMP by hand removes the humidity table; a temperature sensor with last year's TRH and a thermometer reference becomes SOP-TEMP (Bishoy, 22 Dec 2026, GQL-090)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;T.S.data=T.S.data||{};T.S.data.devices=(T.S.data.devices||[]).concat([{id:'hy',description:'Digital Thermo Hygrometer',manufacturer:'UNI-T',model:'UT333',active:true},{id:'th',description:'Digital thermometer & probe',manufacturer:'Fluke',model:'1524',active:true}]);
 const pr={id:'st',company:{id:'C1',name:'X'},items:[],machines:[],info:{}};
 const a=T.newItem({code:'GQL-090',description:'Data logger'});a.old={status:'manual',fields:{procedure:'SOP-TRH-7.2.1'},points:[{point:'-40',ref:'-40.0',reading:'-40.0'},{point:'20',ref:'20.0',reading:'19.8'}]};a.refs=['hy'];
 T.sopTables(pr,a,a.old.fields);T.mqSetup(a);const r1=(a.qs||[]).map(q=>q.short+':'+((q.old||{}).points||[]).filter(x=>x.point).length).join(',');
 a.old.fields.procedure='SOP-TEMP-7.2.1';T.sopTables(pr,a,a.old.fields);const r2=[(a.qs||[]).length,(a.old.points||[]).length,a.old.fields.procedure].join('|');
 const c=T.newItem({code:'TS-1',description:'Temperature sensor'});c.old={status:'manual',fields:{procedure:'SOP-TRH-7.2.1'},points:[]};c.refs=['th'];T.sopTables(pr,c,c.old.fields);const r3=c.old.fields.procedure+'|'+T.multiQty(c);
 return [r1,r2,r3];});
const want=['Humidity:0,Temperature:2','0|2|SOP-TEMP-7.2.1','SOP-TEMP-7.2.1|false'];const ok=JSON.stringify(r)===JSON.stringify(want);
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS sop-tables':'FAIL sop-tables');await b.close();process.exit(ok?0:1)})()
