// v1036: last year's "Unit under Test" row is read by its columns – Model and S/N apart, never "S.N" as the maker, never "1 …" in the description
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const T=window.__T,R=(txt,code,man)=>T.uutRegex(txt,{code,manufacturer:man||''});
 const a=R('Unit Under Test\nNo.\nManufacturer\nDescription\nModel\nS.N\nCode\nLocation\n1 JENWAY PH-Meter\nN/A\nN/A\n51353\nChemical lab\nItem(s) to be calibrated','51353');
 const b=R('Unit Under Test\nNo.\nManufacturer\nDescription\nModel\nS/N\nCode\nLocation\n1\nGrand Care\nVial oven SHGC V 16-2 N/A\nTHM 8\nProduction\nItem(s) to be calibrated','THM 80');
 const c=R('Unit Under Test\nNo. | Manufacturer | Description | Model | S/N | Code | Location\n1 | CAM Handels-und | Vial oven | FA365 | 28034 | THM 7 | Production\nItem(s) to be calibrated','THM 70');
 const d=R('Unit under Test\nNo. | Manufacturer | Description | Code | Location\n1 | Stilmas | Water station | WS-01 | Utilities\nItem(s) to be calibrated','WS-01/TS.01');
 return {a,b,c,d,ok:a.manufacturer==='JENWAY'&&a.name==='PH-Meter'&&a.code==='51353'&&a.location==='Chemical lab'&&b.name==='Vial oven'&&b.model==='SHGC V 16-2'&&b.code==='THM 8'&&c.model==='FA365'&&c.serial==='28034'&&c.name==='Vial oven'&&d.name==='Water station'&&d.manufacturer==='Stilmas'&&!d.model};});
console.log(JSON.stringify(r),errs.slice(0,2));console.log(r.ok?'PASS uut-read':'FAIL uut-read');await b.close();process.exit(r.ok?0:1)})()
