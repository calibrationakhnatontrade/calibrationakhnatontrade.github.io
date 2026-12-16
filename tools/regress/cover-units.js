// v1031: a cover of several separate units has no "Unit under Test"; one location → LOCATION in the header, several → a column; a limit with no unit takes mm
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;const mk=(pr,code,man,loc,lu)=>{const it=T.newItem({code,description:'Vernier Caliper',manufacturer:man});it.unit='mm';it.rMin=0;it.rMax=150;it.lim={type:'abs',val:'0.05',unit:lu};it.loc=loc;it.uut={name:'Caliper',manufacturer:'Mitutoyo'};it.old={status:'manual',fields:{},points:[{point:'50',limit:''}]};pr.items.push(it);return it;};
 const pr={id:'mp',company:{id:'C101',name:'Medical Packaging',code:'183'},depts:['QC'],info:{cal:'2026-12-02',rec:'2026-12-02',iss:'2026-12-14',wo:'2026-11-25'},items:[],machines:[],gen:{}};
 mk(pr,'11170','Mitutoyo','Production','mm');const i2=mk(pr,'14319283','','Production','');mk(pr,'K21D132804','G Uengly','Production','mm');T.S.projects=[pr];
 const h1=T.printView(pr,{coverOnly:true,item:pr.items[0].id});
 pr.items[2].loc='QC';const h2=T.printView(pr,{coverOnly:true,item:pr.items[0].id});
 const pm={id:'mc',company:{id:'C1',name:'X'},depts:[],info:{cal:'2026-12-02',iss:'2026-12-03'},items:[],machines:[{id:'m1',name:'Water station',manufacturer:'Stilmas',model:'M1',serial:'S1',code:'WS-1'}],gen:{}};const a=T.newItem({code:'TS-1',description:'Temperature sensor'});a.machineId='m1';a.old={status:'manual',fields:{},points:[{point:'50'}]};const c=T.newItem({code:'TS-2',description:'Temperature sensor'});c.machineId='m1';c.old={status:'manual',fields:{},points:[{point:'50'}]};pm.items.push(a,c);T.S.projects=[pr,pm];
 const h3=T.printView(pm,{coverOnly:true,item:a.id});
 return {noUut:!/Unit under Test/i.test(h1),locHead:/LOCATION:[\s\S]{0,80}Production/.test(h1),noCol:!/<th[^>]*>Location<\/th>/i.test(h1)&&!/>Location</.test(h1.replace(/LOCATION:/g,'')),col:/>Location</.test(h2)&&!/LOCATION:/.test(h2),mach:/Unit under Test/i.test(h3)&&/Water station/.test(h3),mm:T.limitsText(i2)==='±0.05 mm'};});
console.log(JSON.stringify(r),errs.slice(0,2));const ok=Object.values(r).every(Boolean);console.log(ok?'PASS cover-units':'FAIL cover-units');await b.close();process.exit(ok?0:1)})()
