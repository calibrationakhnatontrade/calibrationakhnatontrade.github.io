// v1084: the procedure follows the reference – SOP-FL with a steam reference is wrong; an air-velocity reference gives the air-velocity SOP (Bishoy, 22 Dec 2026, air sampler GQL-070)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T;T.S.data=T.S.data||{};T.S.data.devices=(T.S.data.devices||[]).concat([{id:'sv1',description:'Portable Steam Quality Test Apparatus',manufacturer:'SVMS',model:'SVMS/B',active:true},{id:'av1',description:'Air velocity meter (anemometer)',manufacturer:'TSI',model:'9545',active:true},{id:'hd1',description:'Air capture hood',manufacturer:'TSI',model:'8380',active:true},{id:'tp1',description:'Digital thermometer & probe',manufacturer:'Fluke',model:'1524',active:true},{id:'hy1',description:'Hygrometer',manufacturer:'Rotronic',model:'HP32',active:true}]);
 const pr={id:'sr',company:{id:'C1',name:'X'},items:[],machines:[],info:{}};const mk=(proc,refs)=>{const it=T.newItem({code:'GQL-070',description:'Biological air sampler'});it.old={status:'found',fields:{procedure:proc}};it.refs=refs;return it;};
 const a=mk('SOP-FL-7.2.1',['sv1']),b2=mk('SOP-FL-7.2.1',['av1']),c=mk('SOP-FL-7.2.1',['hd1']),d=mk('SOP-TEMP-7.2.1',['tp1']),e=mk('SOP-TEMP-7.2.1',['tp1','hy1']),g=mk('SOP-FL-7.2.1',['zz']);
 [a,b2,c,d,e,g].forEach(it=>T.sopRefFix(pr,it,it.old.fields));
 return [a,b2,c,d,e,g].map(it=>it.old.fields.procedure);});
const want=['SOP-SQ-7.2.1','SOP-AV-7.2.1','SOP-AVF-7.2.1','SOP-TEMP-7.2.1','SOP-TRH-7.2.1','SOP-FL-7.2.1'];const ok=JSON.stringify(r)===JSON.stringify(want);
console.log(JSON.stringify(r),errs.slice(0,2));console.log(ok?'PASS sop-follows-ref':'FAIL sop-follows-ref');await b.close();process.exit(ok?0:1)})()
