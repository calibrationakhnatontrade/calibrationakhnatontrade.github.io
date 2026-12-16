// v1032: a pH meter of (4 : 10) gets the 4, 7 and 10 buffers; "S.N" is never the maker of the unit under test
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const pr={id:'ph',company:{id:'C101',name:'Medical Packaging',code:'183'},depts:[],info:{cal:'2026-12-02',iss:'2026-12-14'},items:[],machines:[],gen:{}};
 const it=T.newItem({code:'51353',description:'PH-Sensor',manufacturer:'JENWAY'});it.unit='pH';it.rMin=4;it.rMax=10;it.cMin=4;it.cMax=10;it.old={status:'manual',fields:{},points:[{point:'7.01'}]};pr.items.push(it);T.S.projects=[pr];
 T.autoRefs(pr,false);const exp=(it.solExp||[]).join();pr.info.cal='2026-11-20';T.autoRefs(pr,false);const refs=(it.refs||[]).slice().sort();
 const u=T.uutClean({name:'1 JENWAY PH-Meter',manufacturer:'S.N',model:'N/A',serial:'N/A',code:'51353'},it);
 const u2=T.uutClean({name:'1 Binder Oven',manufacturer:'S.N',model:'N/A',serial:'N/A',code:'13020305'},{manufacturer:'N/A'});
 const u3=T.uutClean({name:'Vial oven SHGC V 16-2 N/A',manufacturer:'Grand Care',model:'N/A',serial:'N/A',code:'THM 8'},{}),u4=T.uutClean({name:'Vial oven FA365 28034',manufacturer:'CAM Handels-und',code:'THM 7'},{});
 const u5=T.uutClean({name:'Hardness Tester PTBA211E',manufacturer:'Pharmatest',model:'N/A',serial:'N/A',code:'29665'},{description:'Hardness Tester'});
 return {u5,h:u5.name==='Hardness Tester'&&u5.model==='PTBA211E',u3,u4,c:u3.name==='Vial oven'&&u3.model==='SHGC V 16-2'&&!u3.serial&&u4.model==='FA365'&&u4.serial==='28034'&&u4.name==='Vial oven',u2,b:u2.manufacturer==='Binder'&&u2.name==='Oven',exp,refs,ok:/4.00/.test(exp)&&refs.indexOf('sol-ph4')>=0&&refs.indexOf('sol-ph7')>=0&&refs.indexOf('sol-ph10')>=0&&refs.indexOf('sol-ph12')<0,u,uok:u.manufacturer==='JENWAY'&&u.name==='PH-Meter'&&!u.model};});
console.log(JSON.stringify(r),errs.slice(0,2));const ok=r.ok&&r.uok&&r.b&&r.c&&r.h;console.log(ok?'PASS ph-refs':'FAIL ph-refs');await b.close();process.exit(ok?0:1)})()
