// v1019: Tab on an empty box takes a real suggestion, never an example
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:8791/c/index.html');await p.waitForTimeout(2000);
const r=await p.evaluate(()=>{const t=(ph,attrs)=>{const i=document.createElement('input');i.placeholder=ph;Object.entries(attrs||{}).forEach(([k,v])=>i.setAttribute(k,v));return window.sugOf(i);};
 return {a:t('31002.30',{inputmode:'decimal'})==='31002.30',b:t('22,064.70')==='22,064.70',c:t('e.g. 16000')===null,d:t('QNB')===null,e:t('PR2-183/TS.01')==='PR2-183/TS.01',f:t('Name')===null,g:t('120.3 °C',{inputmode:'decimal'})==='120.3',h:t('Search the file name or the year (2026-2027)')===null,i:t('%')===null,j:t('PO.22015648 / 24-08-2026',{'data-nosug':'1'})===null,k:t('Choose or type')===null,l:t('≈ 100')===null};});
console.log(JSON.stringify(r));const ok=Object.values(r).every(Boolean);console.log(ok?'PASS tab-sug':'FAIL tab-sug');await b.close();process.exit(ok?0:1);})();
