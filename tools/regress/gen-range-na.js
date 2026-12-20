// v1069: Cal. Range from the points (30 : 140) °C when none is written; v1068: last year's layout (copied certificate) – an empty Range / Cal. Range cell is written N/A (Eva Horus Insulin PR2-195/TS.01, 20 Dec 2026)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const T=window.__T;const it=T.newItem({code:'PR2-195/TS.01',description:'TEMPRATURE SENSOR',manufacturer:'JUMO',unit:'°C'});it.old={status:'found',fields:{},points:[{point:'30',limit:'±1 °C'},{point:'121'},{point:'140'}],gen:{use:1,blocks:[{kind:'kv',h:'Data of item',rows:[['Range','','Procedure No.','SOP'],['Cal. Range','','Data Sheet Ref.','11/26'],['Model','','Received status',''],['Resolution','','Delivered status','']]}]}};
 const P={id:'g1',company:{id:'C1',name:'T'},info:{cal:'2026-12-20'},items:[it],machines:[]};T.S.projects=[P];T.S.cur='g1';
 it.res='0.1';return [T.genVal(it,0,0,1).v,T.genVal(it,0,1,1).v,T.genVal(it,0,2,1).v,T.genVal(it,0,3,1).v];});
const ok=r[0]==='N/A'&&/\(30 : 140\) °C/.test(r[1])&&r[2]==='N/A'&&/^0\.1 °C$/.test(r[3]);console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS gen-range-na':'FAIL gen-range-na');await b.close();process.exit(ok?0:1)})()
