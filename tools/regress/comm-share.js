// v1015: commission without names (own share only), rates shared, collection fields, home figures can be hidden
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(2500);
const r=await p.evaluate(()=>{const o={},T=window.__T,{commCfg,commMine,commMineK,commCfgSheet,closeSheet,SH_KEYS}=T,LS=T.LSx;T.S.me={id:'U99',name:'Test User'};
 LS.set('commCfg',{svc:15,sale:6,tax:16,people:[{n:'Secret Name',p:8}]});
 const c=commCfg();o.noPeople=!('people' in c)&&!JSON.stringify(LS.get('commCfg')).includes('Secret');
 LS.set('commRates',{svc:20});o.rate=commCfg().svc===20;
 LS.set(commMineK(),7);o.mine=commMine()===7;
 commCfgSheet(null,1000);const sh=document.body.innerHTML;o.sheetNoName=!/placeholder="Name"/.test(sh)&&/you take 70/.test(sh)&&/before VAT/.test(sh);closeSheet();
 o.k=SH_KEYS.commRates===1;
 return o;});
console.log(JSON.stringify(r));const ok=Object.values(r).every(Boolean);console.log(ok?'PASS comm-share':'FAIL comm-share');await b.close();process.exit(ok?0:1);})();
